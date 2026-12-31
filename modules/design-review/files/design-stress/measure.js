// Measures the page from inside it. Plain JavaScript with no module syntax, so that a test can
// evaluate it in any page. It defines window.__designStress once, and stress.ts calls it.
;(() => {
  if (window.__designStress) return

  const settleLimit = 5000
  const listLimit = 10
  const root = document.documentElement

  const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()))
  const frames = async () => {
    await frame()
    await frame()
  }

  // A short selector that matches only this element where possible.
  const nameOf = (element) => {
    if (element.id) return `#${CSS.escape(element.id)}`
    const slot = element.getAttribute("data-slot")
    if (slot) return `[data-slot="${slot}"]`
    const plain = [...element.classList].filter((name) => /^[A-Za-z][\w-]*$/.test(name))
    return [element.localName, ...plain.slice(0, 2)].join(".")
  }
  const matchesOne = (selector) => document.querySelectorAll(selector).length === 1
  const selectorOf = (element) => {
    let selector = nameOf(element)
    let ancestor = element.parentElement
    for (let depth = 0; depth < 3 && ancestor && !matchesOne(selector); depth += 1) {
      if (ancestor !== document.body && ancestor !== root) {
        selector = `${nameOf(ancestor)} ${selector}`
      }
      ancestor = ancestor.parentElement
    }
    const same = [...document.querySelectorAll(selector)]
    return same.length > 1 ? `${selector} (${same.indexOf(element) + 1} of ${same.length})` : selector
  }

  const isRendered = (element) => element.getClientRects().length > 0
  const hidesOverflow = (style) => style.overflowX === "hidden" || style.overflowX === "clip"

  // Fixed elements and the content of a scroller or a clipping box cannot widen the page.
  const canWidenPage = (element) => {
    for (let node = element; node && node !== root; node = node.parentElement) {
      const style = getComputedStyle(node)
      if (style.position === "fixed") return false
      if (node !== element && node !== document.body && style.overflowX !== "visible") return false
    }
    return true
  }

  const findOffenders = () => {
    const width = root.clientWidth
    const scrollsLeft = getComputedStyle(root).direction === "rtl"
    const found = new Map()
    for (const element of document.body.querySelectorAll("*")) {
      if (!isRendered(element)) continue
      const { left, right } = element.getBoundingClientRect()
      const past = { left: -left, right: right - width }
      if (past.left <= 1 && past.right <= 1) continue
      if (!canWidenPage(element)) continue
      // Only one side scrolls. A skip link parked off the other side is not the cause.
      const scrolls = (scrollsLeft ? past.left : past.right) > 1
      found.set(element, { left, right, scrolls, overflow: Math.max(past.left, past.right) })
    }
    return [...found]
      .filter(([element]) => ![...element.children].some((child) => found.has(child)))
      .sort(([, a], [, b]) => Number(b.scrolls) - Number(a.scrolls) || b.overflow - a.overflow)
      .slice(0, listLimit)
      .map(([element, { left, right, overflow }]) => ({
        selector: selectorOf(element),
        left: Math.round(left),
        right: Math.round(right),
        overflow: Math.round(overflow),
      }))
  }

  const hasOwnText = (element) =>
    [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "",
    )

  const measure = async () => {
    await frames()
    const scroller = document.scrollingElement ?? root
    const overflowX = Math.max(0, scroller.scrollWidth - root.clientWidth)
    const clipped = []
    const containers = []
    for (const element of document.body.querySelectorAll("*")) {
      if (!isRendered(element)) continue
      const style = getComputedStyle(element)
      if (/size/.test(style.containerType)) {
        const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
        containers.push({
          key: `${selectorOf(element)} ${style.containerName}`,
          name: style.containerName === "none" ? "" : style.containerName,
          inlineSize: element.clientWidth - padding,
        })
      }
      // Text for screen readers only is one pixel wide, and it is cut on purpose.
      const isForReaders = element.clientWidth <= 1 || element.clientHeight <= 1
      if (
        clipped.length < listLimit &&
        !isForReaders &&
        hidesOverflow(style) &&
        element.scrollWidth > element.clientWidth + 1 &&
        hasOwnText(element)
      ) {
        clipped.push({
          selector: selectorOf(element),
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          ellipsis: style.textOverflow === "ellipsis",
          title: element.hasAttribute("title"),
        })
      }
    }
    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      overflowX,
      offenders: overflowX > 1 ? findOffenders() : [],
      clipped,
      containers,
    }
  }

  const collectConditions = () => {
    const media = []
    const container = []
    const walk = (sheet) => {
      let rules
      try {
        rules = sheet.cssRules
      } catch {
        return // A stylesheet from another origin cannot be read.
      }
      for (const rule of rules ?? []) {
        if (rule instanceof CSSMediaRule) media.push(rule.conditionText)
        else if (rule instanceof CSSContainerRule) {
          container.push({ name: rule.containerName, query: rule.containerQuery })
        } else if (rule instanceof CSSImportRule && rule.styleSheet) {
          if (rule.media.mediaText) media.push(rule.media.mediaText)
          walk(rule.styleSheet)
        }
        if (rule.cssRules) walk(rule)
      }
    }
    for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) {
      if (sheet.media?.mediaText) media.push(sheet.media.mediaText)
      walk(sheet)
    }
    return { media, container }
  }

  const loadImages = () => {
    const pending = [...document.images].map((image) => {
      image.loading = "eager"
      if (image.complete) return undefined
      return new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true })
        image.addEventListener("error", resolve, { once: true })
      })
    })
    return Promise.all(pending)
  }

  const stopMotion = () => {
    const still = new CSSStyleSheet()
    still.replaceSync(
      "*, *::before, *::after { transition: none !important; animation-delay: 0s !important; " +
        "animation-duration: 0s !important; scroll-behavior: auto !important; }",
    )
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, still]
    for (const animation of document.getAnimations()) {
      try {
        animation.finish()
      } catch {
        animation.cancel() // An endless animation has no end to jump to.
      }
    }
  }

  const settle = async () => {
    const work = async () => {
      await document.fonts.ready
      stopMotion()
      for (let top = 0; top < root.scrollHeight; top += window.innerHeight) {
        window.scrollTo(0, top)
        await frame()
      }
      window.scrollTo(0, 0)
      await loadImages()
      await frames()
      return true
    }
    const limit = new Promise((resolve) => setTimeout(() => resolve(false), settleLimit))
    return Promise.race([work(), limit])
  }

  let observer
  const shifts = []
  const keep = (entries) => {
    for (const entry of entries) {
      shifts.push({
        value: entry.value,
        hadRecentInput: entry.hadRecentInput,
        startTime: Math.round(entry.startTime),
        // Described now, because the node may be gone when the shifts are collected.
        sources: entry.sources.map(({ node, previousRect, currentRect }) => {
          const element = node instanceof Element ? node : node?.parentElement
          const place = ({ left, top, width, height }) => ({
            left: Math.round(left),
            top: Math.round(top),
            width: Math.round(width),
            height: Math.round(height),
          })
          return {
            selector: element ? selectorOf(element) : "removed node",
            previous: place(previousRect),
            current: place(currentRect),
          }
        }),
      })
    }
  }
  const startShiftObserver = () => {
    if (observer) return
    observer = new PerformanceObserver((list) => keep(list.getEntries()))
    observer.observe({ type: "layout-shift", buffered: true })
  }
  const collectShifts = () => {
    if (observer) keep(observer.takeRecords())
    return shifts
  }

  window.__designStress = {
    settle,
    collectConditions,
    measure,
    startShiftObserver,
    collectShifts,
  }
})()
