import { expect, test } from "bun:test";
import {
  bannedFixes, findCrossings, parseWidthConditions, planWidths, recordShifts, renderReport, sweep,
  type Conditions, type Measurement, type PageLike,
} from "../modules/design-review/files/design-stress/stress";

test("parseWidthConditions reads every form of a width test, and nothing else", () => {
  for (const [condition, expected] of [
    ["(min-width: 640px)", [640]],
    ["(max-width: 639.98px)", [640]],
    ["(min-width: 48rem)", [768]],
    ["(min-inline-size: 30em)", [480]],
    ["(max-inline-size: 500px)", [500]],
    ["(width >= 48rem)", [768]],
    ["(width<40rem)", [640]],
    ["(inline-size > 400px)", [400]],
    ["(40rem <= width)", [640]],
    ["(40rem <= width < 64rem)", [640, 1024]],
    ["screen and (min-width: 40rem) and (max-width: 64rem)", [640, 1024]],
    ["(min-height: 600px)", []],
    ["(height >= 600px) and (width >= 320px)", [320]],
    ["(min-device-width: 700px)", []],
    ["(prefers-reduced-motion: reduce)", []],
    ["style(--size: 40px)", []],
  ] as Array<[string, number[]]>) expect({ condition, widths: parseWidthConditions(condition) }).toEqual({ condition, widths: expected });
  expect(parseWidthConditions("(width >= 48rem)", 20)).toEqual([960]);
});

test("planWidths covers the grid, the two fixed widths and both sides of a breakpoint", () => {
  const widths = planWidths({ breakpoints: [768, 320, 2000] });
  for (const width of [320, 360, 680, 720, 1880, 1920, 390, 1440, 767, 768, 769]) expect(widths).toContain(width);
  for (const width of [319, 321, 1999, 2000, 2001]) expect(widths).not.toContain(width);
  expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b));
  expect(planWidths({ breakpoints: [], min: 400, max: 500, step: 50, extraWidths: [433, 900] })).toEqual([400, 433, 450, 500]);
});

type Model = { conditions: Conditions; measure: (width: number, height: number) => Partial<Measurement> };

function fakePage(model: Model, settled = true) {
  let viewport = { width: 1280, height: 720 };
  const visited: number[] = [];
  const page: PageLike = {
    async setViewportSize(size) { viewport = size; visited.push(size.width); },
    viewportSize: () => viewport,
    async evaluate<T>(expression: string): Promise<T> {
      const answers: Record<string, () => unknown> = {
        "/* measure.js */": () => undefined,
        "window.__designStress.settle()": () => settled,
        "window.__designStress.collectConditions()": () => model.conditions,
        "window.__designStress.measure()": () => ({
          viewport, overflowX: 0, offenders: [], clipped: [], containers: [], ...model.measure(viewport.width, viewport.height),
        }),
        "location.href": () => "http://localhost/fake",
      };
      const answer = answers[expression];
      if (!answer) throw new Error(`Unexpected expression: ${expression}`);
      return answer() as T;
    },
  };
  return { page, visited, viewport: () => viewport };
}

const windowModel: Model = {
  conditions: { media: ["(min-width: 768px)"], container: [{ name: "", query: "(min-width: 500px)" }] },
  measure: (width) => {
    const overflowX = width >= 700 && width <= 709 ? 710 - width : 0;
    return {
      overflowX,
      offenders: overflowX > 1 ? [{ selector: "#row", left: 0, right: 710, overflow: overflowX }] : [],
      containers: [{ key: "main", name: "", inlineSize: width - 200 }],
    };
  },
};

test("sweep finds a defect that only a container crossing can reveal", async () => {
  const fake = fakePage(windowModel);
  const report = await sweep(fake.page, { measureSource: "/* measure.js */" });
  for (const width of [767, 768, 769]) expect(report.measured).toContain(width);
  expect(report.breakpoints).toEqual([768]);
  expect(report.crossings).toEqual([699, 700, 701]);
  expect(report.failures).toEqual([
    { kind: "overflow", from: 700, to: 701, worstWidth: 700, worstPx: 10, offenders: ["#row"] },
  ]);
  expect(report.notes).toEqual([]);
  expect(fake.viewport()).toEqual({ width: 1280, height: 720 });
  expect(renderReport(report)).toContain("overflow from 700 to 701: worst 10 pixels at 700, first #row");
});

test("the third width of a crossing is the first that exceeds the threshold", async () => {
  const containers = (width: number) => [{ key: "half", name: "panel", inlineSize: Math.floor(width / 2) }];
  const samples = [680, 720].map((width) => ({ width, containers: containers(width) }));
  const probe = async (width: number) => containers(width);
  expect((await findCrossings(samples, [{ name: "", px: 350 }], probe)).widths).toEqual([699, 700, 702]);
  expect((await findCrossings(samples, [{ name: "panel", px: 350 }], probe)).widths).toEqual([699, 700, 702]);
  expect((await findCrossings(samples, [{ name: "other", px: 350 }], probe)).widths).toEqual([]);
});

test("a container that shrinks as the viewport grows is followed too", async () => {
  const containers = (width: number) => [{ key: "main", name: "", inlineSize: width < 700 ? width : width - 300 }];
  const samples = [680, 720].map((width) => ({ width, containers: containers(width) }));
  expect((await findCrossings(samples, [{ name: "", px: 600 }], async (width) => containers(width))).widths).toEqual([699, 700]);
});

test("reaching a cap adds a note", async () => {
  const containers = (width: number) => Array.from({ length: 25 }, (_, index) => ({ key: `c${index}`, name: "", inlineSize: width - index * 7 }));
  const samples = planWidths({ breakpoints: [] }).map((width) => ({ width, containers: containers(width) }));
  const thresholds = Array.from({ length: 21 }, (_, index) => ({ name: "", px: 400 + index * 60 }));
  let probes = 0;
  const { notes } = await findCrossings(samples, thresholds, async (width) => { probes += 1; return containers(width); });
  expect(probes).toBe(120);
  expect(notes).toHaveLength(3);
});

test("clipping fails, truncation is a lead, and a landscape phone is measured", async () => {
  const clipped = (selector: string, ellipsis: boolean) => ({ selector, scrollWidth: 300, clientWidth: 100, ellipsis, title: false });
  const fake = fakePage({
    conditions: { media: [], container: [] },
    measure: (width, height) => ({
      clipped: [...(width < 400 ? [clipped(".label", false)] : []), clipped(".name", true)],
      ...(height === 390 ? { overflowX: 40, offenders: [{ selector: ".bar", left: 0, right: 884, overflow: 40 }] } : {}),
    }),
  }, false);
  const report = await sweep(fake.page, { measureSource: "/* measure.js */" });
  expect(report.failures.map(({ kind, from, to, worstPx }) => ({ kind, from, to, worstPx }))).toEqual([
    { kind: "clipped", from: 320, to: 390, worstPx: 200 },
    { kind: "overflow", from: 844, to: 844, worstPx: 40 },
  ]);
  expect(report.truncated.map((lead) => lead.selector)).toEqual([".name"]);
  expect(report.notes).toHaveLength(2);
});

test("recordShifts leaves out shifts that follow input, and compares the rest with the budget", async () => {
  const shift = (value: number, hadRecentInput = false) => ({
    value, hadRecentInput, startTime: 300,
    sources: [{ selector: "#content", previous: { left: 0, top: 0 }, current: { left: 0, top: 40 } }],
  });
  const record = (shifts: unknown[], action?: () => Promise<void>) => {
    const expressions: string[] = [];
    const page: PageLike = {
      setViewportSize: async () => {}, viewportSize: () => null,
      evaluate: async <T>(expression: string) => { expressions.push(expression); return (expression.includes("collect") ? shifts : undefined) as T; },
    };
    return recordShifts(page, action, { settleMs: 0 }).then((report) => ({ report, expressions }));
  };
  let acted = false;
  const over = await record([shift(0.008), shift(0.004), shift(0.5, true)], async () => { acted = true; });
  expect(acted).toBe(true);
  expect(over.expressions).toEqual(["window.__designStress.startShiftObserver()", "window.__designStress.collectShifts()"]);
  expect(over.report.total).toBeCloseTo(0.012);
  expect(over.report.exceeded).toBe(true);
  expect(over.report.entries).toHaveLength(3);
  expect(over.report.entries[0]!.sources).toEqual(["#content moved from 0,0 to 0,40"]);
  expect((await record([shift(0.008), shift(0.5, true)])).report.exceeded).toBe(false);
});

test("bannedFixes reports each pattern on added lines only", () => {
  const added = [
    '<main className="overflow-x-hidden p-4">', "  overflow: clip;", '<p className="hidden md:block">', "  display: none;",
    "  font-size: 11px;", '<p className="text-[11px]">', "@media (max-width: 393px) {", '<p className="max-[393px]:p-2">',
    '<meta name="viewport" content="width=device-width, user-scalable=no">', '<meta content="maximum-scale=1">',
    "  width: 100vw;", "  margin: 0 !important;",
  ];
  const diff = [
    "diff --git a/src/a.tsx b/src/a.tsx", "--- a/src/a.tsx", "+++ b/src/a.tsx",
    `@@ -10,2 +10,${added.length + 1} @@ export function A() {`, " context", "-  overflow: hidden;", ...added.map((line) => `+${line}`),
    "diff --git a/src/b.css b/src/b.css", "--- a/src/b.css", "+++ b/src/b.css", "@@ -1 +1 @@", "-a", "+  color: red !important;", "",
  ].join("\n");
  const found = bannedFixes(diff);
  expect(found.map(({ rule, file, line }) => `${file}:${line} ${rule}`)).toEqual([
    "src/a.tsx:11 hide-overflow", "src/a.tsx:12 hide-overflow", "src/a.tsx:13 hide-content", "src/a.tsx:14 hide-content",
    "src/a.tsx:15 shrink-text", "src/a.tsx:16 shrink-text", "src/a.tsx:17 device-breakpoint", "src/a.tsx:18 device-breakpoint",
    "src/a.tsx:19 block-zoom", "src/a.tsx:20 block-zoom", "src/a.tsx:21 viewport-width-unit", "src/a.tsx:22 important",
    "src/b.css:1 important",
  ]);
  expect(found[0]!.text).toBe('<main className="overflow-x-hidden p-4">');
  expect(bannedFixes("")).toEqual([]);
});

test("bannedFixes accepts what is not a banned fix", () => {
  const lines = [
    '<span aria-hidden="true" className="text-sm min-w-0">', '<input type="hidden" name="id" />', '<div style={{ overflowX: "auto" }}>',
    '<p className="text-[color:var(--x)] md:flex">', "@media (min-width: 640px) {", '<p className="@min-[400px]:p-2 min-[640px]:p-4">',
    '<meta content="maximum-scale=10">', "  width: 50vw;",
  ];
  const diff = ["+++ b/a.tsx", `@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n");
  expect(bannedFixes(diff, { breakpoints: [640] })).toEqual([]);
});
