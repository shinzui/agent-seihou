// The viewport sweep and the layout-shift measurement that stress.spec.ts runs.
// It imports nothing, so it type-checks in any project and runs against a fake page in a test.
// The browser side is measure.js, which defines window.__designStress.

export interface PageLike {
  setViewportSize(size: { width: number; height: number }): Promise<void>
  viewportSize(): { width: number; height: number } | null
  evaluate<T>(expression: string): Promise<T>
}

export interface Measurement {
  viewport: { width: number; height: number }
  overflowX: number
  offenders: Array<{ selector: string; left: number; right: number; overflow: number }>
  clipped: Array<{
    selector: string
    scrollWidth: number
    clientWidth: number
    ellipsis: boolean
    title: boolean
  }>
  containers: Array<{ key: string; name: string; inlineSize: number }>
}

export interface Conditions {
  media: string[]
  container: Array<{ name: string; query: string }>
}

export interface SweepOptions {
  measureSource: string
  min?: number
  max?: number
  step?: number
  height?: number
  extraWidths?: number[]
  rootFontPx?: number
}

export interface FailureRun {
  kind: "overflow" | "clipped"
  from: number
  to: number
  worstWidth: number
  worstPx: number
  offenders: string[]
}

export interface SweepReport {
  url: string
  measured: number[]
  breakpoints: number[]
  crossings: number[]
  failures: FailureRun[]
  truncated: Array<{ selector: string; widths: number[]; title: boolean }>
  notes: string[]
}

export interface ShiftReport {
  total: number
  budget: number
  exceeded: boolean
  entries: Array<{ value: number; hadRecentInput: boolean; startTime: number; sources: string[] }>
}

export interface BannedFix {
  rule:
    | "hide-overflow"
    | "hide-content"
    | "shrink-text"
    | "device-breakpoint"
    | "block-zoom"
    | "viewport-width-unit"
    | "important"
  file: string
  line: number
  text: string
}

type Containers = Measurement["containers"]

const fixedWidths = [390, 1440]
const landscapePhone = { width: 844, height: 390 }
const maxContainers = 20
const maxThresholds = 20
const maxProbes = 120
const maxStepsPastThreshold = 8
const maxOffenders = 10

const ascending = (values: Iterable<number>): number[] => [...new Set(values)].sort((a, b) => a - b)

/** The pixel thresholds of the width tests in a media or container condition. */
export function parseWidthConditions(condition: string, rootFontPx = 16): number[] {
  const length = "(\\d*\\.?\\d+)(px|rem|em)"
  const feature = "(?<![\\w-])(?:width|inline-size)"
  const forms = [
    `(?<![\\w-])(?:min|max)-(?:width|inline-size)\\s*:\\s*${length}`,
    `${feature}\\s*(?:<=|>=|<|>|=)\\s*${length}`,
    `${length}\\s*(?:<=|>=|<|>|=)\\s*${feature}`,
  ]
  const found: number[] = []
  for (const form of forms) {
    for (const match of condition.matchAll(new RegExp(form, "gi"))) {
      const amount = Number(match[1])
      found.push(Math.round(match[2]?.toLowerCase() === "px" ? amount : amount * rootFontPx))
    }
  }
  return ascending(found)
}

/** The widths to measure: a grid, two fixed widths, and both sides of every breakpoint. */
export function planWidths(input: {
  breakpoints: number[]
  min?: number
  max?: number
  step?: number
  extraWidths?: number[]
}): number[] {
  const { breakpoints, min = 320, max = 1920, step = 40, extraWidths = [] } = input
  const widths = [min, max]
  for (let width = min; width < max; width += step) widths.push(width)
  widths.push(...[...fixedWidths, ...extraWidths].filter((width) => width >= min && width <= max))
  for (const breakpoint of breakpoints) {
    if (breakpoint > min && breakpoint < max) {
      widths.push(breakpoint - 1, breakpoint, breakpoint + 1)
    }
  }
  return ascending(widths)
}

/**
 * The viewport widths at which a container passes a threshold of an `@container` rule.
 * Each crossing gives three widths: on both sides of the threshold, and the first past it, because
 * a minimum changes between the first two and a maximum between the last two.
 */
export async function findCrossings(
  samples: Array<{ width: number; containers: Containers }>,
  thresholds: Array<{ name: string; px: number }>,
  probe: (width: number) => Promise<Containers>,
): Promise<{ widths: number[]; notes: string[] }> {
  const ordered = [...samples].sort((a, b) => a.width - b.width)
  const known = new Map(ordered.map((sample) => [sample.width, sample.containers]))
  const first = ordered[0]?.width ?? 0
  const last = ordered[ordered.length - 1]?.width ?? 0
  const widths: number[] = []
  const notes: string[] = []
  let probes = 0

  const containers = new Map<string, string>()
  for (const sample of ordered) {
    for (const container of sample.containers) containers.set(container.key, container.name)
  }
  if (containers.size > maxContainers) {
    notes.push(`Only the first ${maxContainers} of ${containers.size} containers were followed.`)
  }
  if (thresholds.length > maxThresholds) {
    notes.push(
      `Only the first ${maxThresholds} of ${thresholds.length} container thresholds were followed.`,
    )
  }

  // Undefined when the container is not on the page at that width, or when no probe is left.
  const sizeAt = async (key: string, width: number): Promise<number | undefined> => {
    let measured = known.get(width)
    if (measured === undefined) {
      if (probes >= maxProbes) return undefined
      probes += 1
      measured = await probe(width)
      known.set(width, measured)
    }
    return measured.find((container) => container.key === key)?.inlineSize
  }

  for (const threshold of thresholds.slice(0, maxThresholds)) {
    for (const [key, name] of [...containers].slice(0, maxContainers)) {
      if (threshold.name !== "" && !name.split(/\s+/).includes(threshold.name)) continue
      for (let index = 1; index < ordered.length; index += 1) {
        let low = ordered[index - 1]?.width ?? 0
        let high = ordered[index]?.width ?? 0
        const lowSize = await sizeAt(key, low)
        const highSize = await sizeAt(key, high)
        if (lowSize === undefined || highSize === undefined) continue
        const lowReaches = lowSize >= threshold.px
        if (lowReaches === highSize >= threshold.px) continue

        while (high - low > 1) {
          const middle = Math.floor((low + high) / 2)
          const size = await sizeAt(key, middle)
          if (size === undefined) break
          if (size >= threshold.px === lowReaches) low = middle
          else high = middle
        }
        if (high - low > 1) continue
        widths.push(low, high)

        // A container can also shrink as the viewport grows, for example when a sidebar appears.
        const direction = lowReaches ? -1 : 1
        let past = lowReaches ? low : high
        for (let step = 0; step <= maxStepsPastThreshold; step += 1) {
          if (past < first || past > last) break
          const size = await sizeAt(key, past)
          if (size === undefined) break
          if (size > threshold.px) {
            widths.push(past)
            break
          }
          past += direction
        }
      }
    }
  }
  if (probes >= maxProbes) {
    notes.push(`The search for container crossings stopped at ${maxProbes} probes.`)
  }
  return { widths: ascending(widths), notes }
}

type Failure = { kind: FailureRun["kind"]; px: number; offenders: string[] }

function failuresOf(measurement: Measurement): Failure[] {
  const failures: Failure[] = []
  if (measurement.overflowX > 1) {
    failures.push({
      kind: "overflow",
      px: measurement.overflowX,
      offenders: measurement.offenders.map((offender) => offender.selector),
    })
  }
  const cut = measurement.clipped.filter((element) => !element.ellipsis)
  if (cut.length > 0) {
    failures.push({
      kind: "clipped",
      px: Math.max(...cut.map((element) => element.scrollWidth - element.clientWidth)),
      offenders: cut.map((element) => element.selector),
    })
  }
  return failures
}

const combine = (left: string[], right: string[]): string[] =>
  [...new Set([...left, ...right])].slice(0, maxOffenders)

function mergeRuns(measurements: Array<[number, Measurement]>): FailureRun[] {
  const runs: FailureRun[] = []
  for (const kind of ["overflow", "clipped"] as const) {
    let open: FailureRun | undefined
    for (const [width, measurement] of measurements) {
      const failure = failuresOf(measurement).find((candidate) => candidate.kind === kind)
      if (failure === undefined) {
        open = undefined
        continue
      }
      if (open === undefined || open.offenders[0] !== failure.offenders[0]) {
        const { px } = failure
        open = { kind, from: width, to: width, worstWidth: width, worstPx: px, offenders: [] }
        runs.push(open)
      }
      open.to = width
      open.offenders = combine(open.offenders, failure.offenders)
      if (failure.px > open.worstPx) {
        open.worstPx = failure.px
        open.worstWidth = width
      }
    }
  }
  return runs
}

/** Measures the page at every planned width and wherever a container query changes. */
export async function sweep(page: PageLike, options: SweepOptions): Promise<SweepReport> {
  const { measureSource, min = 320, max = 1920, height = 800, rootFontPx = 16 } = options
  const original = page.viewportSize()
  const measurements = new Map<number, Measurement>()
  const measure = () => page.evaluate<Measurement>("window.__designStress.measure()")
  const measureAt = async (width: number): Promise<Measurement> => {
    const done = measurements.get(width)
    if (done !== undefined) return done
    await page.setViewportSize({ width, height })
    const measurement = await measure()
    measurements.set(width, measurement)
    return measurement
  }

  // measure.js does nothing when the page already has it.
  await page.evaluate<unknown>(measureSource)
  try {
    const notes: string[] = []
    if (!(await page.evaluate<boolean>("window.__designStress.settle()"))) {
      notes.push("The page did not settle within five seconds, so it was measured as it was.")
    }
    const conditions = await page.evaluate<Conditions>("window.__designStress.collectConditions()")
    const breakpoints = ascending(
      conditions.media.flatMap((condition) => parseWidthConditions(condition, rootFontPx)),
    )
    const thresholds = new Map<string, { name: string; px: number }>()
    for (const { name, query } of conditions.container) {
      for (const px of parseWidthConditions(query, rootFontPx)) {
        thresholds.set(`${name} ${px}`, { name, px })
      }
    }

    const samples: Array<{ width: number; containers: Containers }> = []
    for (const width of planWidths({ ...options, min, max, breakpoints })) {
      samples.push({ width, containers: (await measureAt(width)).containers })
    }
    const crossings = await findCrossings(
      samples,
      [...thresholds.values()],
      async (width) => (await measureAt(width)).containers,
    )
    for (const width of crossings.widths) await measureAt(width)
    notes.push(...crossings.notes)

    const ordered = [...measurements].sort(([a], [b]) => a - b)
    const failures = mergeRuns(ordered)

    await page.setViewportSize(landscapePhone)
    const landscape = await measure()
    for (const run of mergeRuns([[landscapePhone.width, landscape]])) {
      const covered = failures.some(
        (other) =>
          other.kind === run.kind &&
          other.offenders[0] === run.offenders[0] &&
          other.from <= run.from &&
          other.to >= run.to,
      )
      if (covered) continue
      failures.push(run)
      notes.push(`The ${run.kind} at 844 pixels was found on a landscape phone, 844 by 390.`)
    }

    const truncated = new Map<string, SweepReport["truncated"][number]>()
    for (const [width, measurement] of ordered) {
      for (const element of measurement.clipped) {
        if (!element.ellipsis) continue
        const lead = truncated.get(element.selector)
        if (lead === undefined) {
          const { selector, title } = element
          truncated.set(selector, { selector, widths: [width], title })
        } else if (!lead.widths.includes(width)) lead.widths.push(width)
      }
    }

    return {
      url: await page.evaluate<string>("location.href"),
      measured: ordered.map(([width]) => width),
      breakpoints,
      crossings: crossings.widths,
      failures,
      truncated: [...truncated.values()],
      notes,
    }
  } finally {
    if (original !== null) await page.setViewportSize(original)
  }
}

const between = (from: number, to: number): string =>
  from === to ? `at ${from}` : `from ${from} to ${to}`

/** A few plain lines, one for each failing run. */
export function renderReport(report: SweepReport): string {
  const { measured, breakpoints, crossings, failures, truncated, notes } = report
  const lines = [
    `${report.url}: ${measured.length} widths ${between(measured[0] ?? 0, measured[measured.length - 1] ?? 0)} pixels, ` +
      `${breakpoints.length} breakpoints, ${crossings.length} widths around container queries.`,
  ]
  if (failures.length === 0) lines.push("No width failed.")
  for (const run of failures) {
    lines.push(
      `${run.kind} ${between(run.from, run.to)}: worst ${run.worstPx} pixels at ${run.worstWidth}, ` +
        `first ${run.offenders[0] ?? "offender unknown"}`,
    )
  }
  for (const lead of truncated) {
    const range = between(lead.widths[0] ?? 0, lead.widths[lead.widths.length - 1] ?? 0)
    lines.push(
      `lead, truncated ${range}: ${lead.selector}${lead.title ? ", which has a title" : ""}`,
    )
  }
  return [...lines, ...notes].join("\n")
}

type RawShift = {
  value: number
  hadRecentInput: boolean
  startTime: number
  sources: Array<{
    selector: string
    previous: { left: number; top: number }
    current: { left: number; top: number }
  }>
}

/** Records layout shifts since the page loaded. The page must already have measure.js. */
export async function recordShifts(
  page: PageLike,
  action?: () => Promise<void>,
  options: { settleMs?: number; budget?: number } = {},
): Promise<ShiftReport> {
  const { settleMs = 3000, budget = 0.01 } = options
  await page.evaluate<unknown>("window.__designStress.startShiftObserver()")
  if (action !== undefined) await action()
  await new Promise<void>((resolve) => setTimeout(resolve, settleMs))
  const shifts = await page.evaluate<RawShift[]>("window.__designStress.collectShifts()")
  const total = shifts
    .filter((shift) => !shift.hadRecentInput)
    .reduce((sum, shift) => sum + shift.value, 0)
  return {
    total,
    budget,
    exceeded: total > budget,
    entries: shifts.map((shift) => ({
      value: shift.value,
      hadRecentInput: shift.hadRecentInput,
      startTime: shift.startTime,
      sources: shift.sources.map(
        ({ selector, previous, current }) =>
          `${selector} moved from ${previous.left},${previous.top} to ${current.left},${current.top}`,
      ),
    })),
  }
}

/** The utilities in the quoted strings of a line, and after `@apply`. */
function utilitiesOf(line: string): string[] {
  const texts: string[] = []
  for (const match of line.matchAll(/(["'`])(.*?)\1/g)) {
    // A quoted value of the overflow property, or an input's type, is not a list of classes.
    if (!/(?:overflow\w*["']?\s*:|type=)\s*$/.test(line.slice(0, match.index))) {
      texts.push(match[2] ?? "")
    }
  }
  const applied = /@apply\s+([^;]*)/.exec(line)
  if (applied) texts.push(applied[1] ?? "")
  return texts.flatMap((text) => text.split(/\s+/)).filter((utility) => utility !== "")
}

function bannedRules(line: string, breakpoints: number[]): BannedFix["rule"][] {
  const rules: BannedFix["rule"][] = []
  if (
    /\boverflow(?:-?[xy]|-inline|-block)?["']?\s*:\s*["']?(?:hidden|clip)\b/i.test(line) ||
    /(?<![\w-])overflow(?:-[xy])?-(?:hidden|clip)(?![\w-])/.test(line)
  ) {
    rules.push("hide-overflow")
  }
  if (
    /\bdisplay["']?\s*:\s*["']?none\b/.test(line) ||
    utilitiesOf(line).some((utility) => /^(?:.*:)?hidden$/.test(utility))
  ) {
    rules.push("hide-content")
  }
  if (
    /\bfont-size\s*:|\bfontSize["']?\s*:/.test(line) ||
    /(?<![\w-])text-(?:\[(?:length:|[\d.]|clamp\(|calc\(|min\(|max\()|\(length:)/.test(line)
  ) {
    rules.push("shrink-text")
  }
  const widths = line.includes("@media") ? parseWidthConditions(line) : []
  for (const match of line.matchAll(/(?<![\w@-])(?:min|max)-\[([^\]]+)\]:/g)) {
    // A value that is not a plain length is not one of the project's breakpoints.
    const [px = Number.NaN] = parseWidthConditions(`width >= ${match[1] ?? ""}`)
    widths.push(px)
  }
  if (widths.some((width) => !breakpoints.includes(width))) rules.push("device-breakpoint")
  if (
    /user-?scalable["']?\s*[=:]\s*["']?(?:no|0|false)\b/i.test(line) ||
    /maximum-?scale["']?\s*[=:]\s*["']?1(?:\.0*)?(?![\d.])/i.test(line)
  ) {
    rules.push("block-zoom")
  }
  if (
    /(?<![\d.])100[sld]?vw\b/.test(line) ||
    /(?<![\w-])(?:m(?:in|ax)-)?w-screen(?![\w-])/.test(line)
  ) {
    rules.push("viewport-width-unit")
  }
  if (/!\s*important\b/.test(line)) rules.push("important")
  return rules
}

/** The banned fixes in the added lines of a unified diff. */
export function bannedFixes(diff: string, options: { breakpoints?: number[] } = {}): BannedFix[] {
  const { breakpoints = [] } = options
  const found: BannedFix[] = []
  let file = ""
  let line = 0
  let oldLeft = 0
  let newLeft = 0
  for (const text of diff.split("\n")) {
    if (oldLeft <= 0 && newLeft <= 0) {
      const header = /^\+\+\+ (?:[bciw]\/)?([^\t]*)/.exec(text)
      if (header) file = header[1] ?? ""
      const hunk = /^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(text)
      if (hunk) {
        oldLeft = Number(hunk[1] ?? 1)
        line = Number(hunk[2])
        newLeft = Number(hunk[3] ?? 1)
      }
      continue
    }
    if (text.startsWith("\\")) continue
    if (text.startsWith("-")) {
      oldLeft -= 1
      continue
    }
    if (text.startsWith("+")) {
      const added = text.slice(1)
      for (const rule of bannedRules(added, breakpoints)) {
        found.push({ rule, file, line, text: added.trim() })
      }
    } else oldLeft -= 1
    newLeft -= 1
    line += 1
  }
  return found
}
