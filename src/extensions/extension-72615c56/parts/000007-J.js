function J(t, e) {
    const n = "string" == typeof t ? t : t.message,
      r = n.toLowerCase();
    if (r.includes("strict mode violation") || r.includes("resolved to") && r.includes("elements")) {
      const t = n.match(/resolved to (\d+) elements/i);
      return {
        message: `Selector matched ${t ? t[1] : "multiple"} elements${e?.selector ? ` (${e.selector})` : ""}`,
        suggestion: "Take a snapshot to get specific refs for each element, then use the ref directly instead of the selector.",
        recovery: "browser_snapshot to get specific refs with nth disambiguation"
      };
    }
    if (r.includes("intercepted") || r.includes("would hit") || r.includes("instead of target")) {
      const t = n.match(/ref:\s*(\w+)/),
        e = t ? t[1] : null,
        o = r.includes("overflow") || r.includes("scroll") || r.includes("container");
      let s = e ? `Click the intercepting element (ref: ${e}) directly if that is the intended target, or take a snapshot to see the updated element positions.` : "Take a snapshot to see which element is at the click position and use that ref instead.";
      return o && (s += " The element may be inside a scrollable container - try using browser_cdp to scroll the target into view first."), {
        message: "Click was intercepted by another element" + (e ? ` (ref: ${e})` : ""),
        suggestion: s,
        recovery: o ? "browser_cdp to scroll target ref, or browser_snapshot" : e ? `browser_cdp with DOM/Input for ref ${e}` : "browser_snapshot"
      };
    }
    if (r.includes("option") && r.includes("disabled") && r.includes("cannot be selected")) {
      const t = n.match(/"([^"]+)".*disabled/i);
      return {
        message: `Option "${t ? t[1] : "the requested option"}" is disabled and cannot be selected`,
        suggestion: "The specific option you tried to select is disabled. Check the snapshot for available (non-disabled) options, or wait for the option to become enabled.",
        recovery: "browser_snapshot to see available options, or select a different option"
      };
    }
    for (const t of q) {
      if (t.allRequired ? t.patterns.every(t => r.includes(t)) : t.patterns.some(t => r.includes(t))) return {
        message: t.getMessage(e, n),
        suggestion: t.suggestion,
        recovery: t.recovery
      };
    }
    return {
      message: n,
      suggestion: "An unexpected error occurred. Try taking a snapshot to understand the current page state.",
      recovery: "browser_snapshot"
    };
  }
  function z(t) {
    const e = [`Error: ${t.message}`];
    return e.push(`\nSuggestion: ${t.suggestion}`), t.recovery && e.push(`\nRecovery action: ${t.recovery}`), e.join("");
  }
  async function G(t, e, n) {
    const r = await o.commands.executeCommand(V, e, {
      ownerAgentId: n?.ownerAgentId
    });
    await o.commands.executeCommand("cursor.browserOriginAllowlist.ensurePageOriginAllowed", {
      toolName: t,
      url: r
    });
  }
  function Z(t, e = 0) {
    const n = "  ".repeat(e),
      r = [];
    if (t.role && r.push(`${n}- role: ${t.role}`), t.name) {
      const e = String(t.name).replace(/\n/g, " ").trim();
      e.includes(":") || e.includes('"') || e.includes("[") ? r.push(`${n}  name: "${e.replace(/"/g, '\\"')}"`) : r.push(`${n}  name: ${e}`);
    }
    if (t.ref && r.push(`${n}  ref: ${t.ref}`), void 0 !== t.nth && t.nth > 0 && r.push(`${n}  nth: ${t.nth}`), void 0 !== t.value && "" !== t.value) {
      const e = String(t.value).replace(/\n/g, "\\n").substring(0, 100);
      e.includes(":") || e.includes('"') || e.includes("[") ? r.push(`${n}  value: "${e.replace(/"/g, '\\"')}"`) : r.push(`${n}  value: ${e}`);
    }
    if (void 0 !== t.placeholder && "" !== t.placeholder && r.push(`${n}  placeholder: ${t.placeholder}`), void 0 !== t.options && "" !== t.options) {
      const e = String(t.options).replace(/\n/g, " ").substring(0, 300);
      e.includes(":") || e.includes('"') ? r.push(`${n}  options: "${e.replace(/"/g, '\\"')}"`) : r.push(`${n}  options: [${e}]`);
    }
    if (void 0 !== t.level && r.push(`${n}  level: ${t.level}`), t.states && t.states.length > 0 && r.push(`${n}  states: [${t.states.join(", ")}]`), t.children && t.children.length > 0) {
      r.push(`${n}  children:`);
      for (const n of t.children) r.push(Z(n, e + 2));
    }
    return r.join("\n");
  }
  async function Q(t) {
    await c.mkdir(X, {
      recursive: !0
    });
    const e = `snapshot-${new Date().toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}.log`,
      n = d.join(X, e),
      r = t.split("\n"),
      o = r.length,
      s = r.slice(0, Math.min(50, o));
    return await c.writeFile(n, t, "utf8"), i.info(`Large snapshot redirected to: ${n} (${o} lines, ${s.length} preview lines)`), {
      filePath: n,
      previewLines: s,
      totalLines: o
    };
  }
  async function tt(t, e, n, r) {
    try {
      return await o.commands.executeCommand("cursor.browserView.executeJavaScript", t, e, {
        headless: n,
        ownerAgentId: r?.ownerAgentId
      });
    } catch (t) {
      throw i.error("Failed to execute JavaScript in browser:", t), t;
    }
  }
  function et(t, e) {
    if (null == t) throw new Error("Browser execution returned null or undefined");
    if ("object" != typeof t) throw new Error("Browser execution returned non-object: " + typeof t);
    const n = t;
    if ("boolean" != typeof n.success) throw new Error('Browser result missing required "success" field');
    for (const t of e) if (!(t in n)) throw new Error(`Browser result missing required field: ${String(t)}`);
    return t;
  }
  async function nt(t) {
    const {
      action: e,
      detailLines: n,
      pageState: r,
      viewId: o,
      snapshotYaml: s,
      includeSnapshotDiff: a,
      context: l
    } = t;
    if (r?.snapshot) {
      const t = s ?? Z(r.snapshot),
        c = r.url,
        d = r.title,
        u = o ? H.get(o) : void 0;
      o && (!function (t, e, n) {
        K.set(t, {
          url: e,
          title: n
        });
      }(o, c, d), H.set(o, t));
      const p = function (t, e, n, r) {
          if (t) return {
            viewId: t,
            postUrl: e,
            postTitle: n,
            postSnapshotYaml: r
          };
        }(o, c, d, t),
        f = Boolean(a && u && u !== t),
        m = f && u ? A("snapshot", u, t, "previous", "current", {
          context: 2
        }) : void 0,
        h = m ? Buffer.byteLength(m, "utf8") : 0,
        g = void 0 !== m && h > 0 && h <= Y,
        w = Buffer.byteLength(t, "utf8");
      if (w > 25600) try {
        const {
            filePath: r,
            previewLines: s,
            totalLines: i
          } = await Q(t),
          a = [];
        a.push(`### Action: ${e}`), n && n.length > 0 && a.push(...n), o && a.push(`- Browser View ID: ${o}`), a.push("\n### Page state", `- Page URL: ${c}`, `- Page Title: ${d}`, `- Page Snapshot: Large snapshot (${w} bytes, ${i} lines) written to file`, `- Snapshot File: [${r}](file://${r})`, `- Preview (first ${s.length} lines):`, "```yaml", s.join("\n"), "```", `\n... (${i - s.length} more lines in file)`), g && m ? a.push("\n### Snapshot diff (previous vs current)", "```diff", m, "```") : f && h > Y && a.push("\n### Snapshot diff (previous vs current)", `- Diff too large to include inline (${h} bytes).`);
        const u = [{
          type: "text",
          text: a.join("\n")
        }];
        return o && u.push(await at(o, {
          title: d,
          url: c
        }, l)), {
          content: u,
          browserTelemetry: p
        };
      } catch (t) {
        i.error("Failed to write snapshot to file, returning inline:", t);
      }
      const b = [];
      b.push(`### Action: ${e}`), n && n.length > 0 && b.push(...n), o && b.push(`- Browser View ID: ${o}`), b.push("\n### Page state", `- Page URL: ${c}`, `- Page Title: ${d}`, "- Page Snapshot:", "```yaml", t, "```"), g && m ? b.push("\n### Snapshot diff (previous vs current)", "```diff", m, "```") : f && h > Y && b.push("\n### Snapshot diff (previous vs current)", `- Diff too large to include inline (${h} bytes).`);
      const y = [{
        type: "text",
        text: b.join("\n")
      }];
      return o && y.push(await at(o, {
        title: d,
        url: c
      }, l)), {
        content: y,
        browserTelemetry: p
      };
    }
    const c = [{
      type: "text",
      text: JSON.stringify(t)
    }];
    return o && c.push(await at(o, void 0, l)), {
      content: c
    };
  }
  async function rt(t, e) {
    const n = await o.commands.executeCommand("cursor.browserView.listTabs", {
      ownerAgentId: e?.ownerAgentId
    });
    let r;
    return r = t ? n?.tabs?.includes(t) ? t : void 0 : n?.lastInteractedTab ?? n?.activeTab ?? n?.tabs?.[0], r;
  }
  async function ot(t, e, n, r) {
    if (function (t) {
      const e = j.get(t);
      return !e || Date.now() - e > 1e4;
    }(t)) {
      if (i.info(`Auto-snapshotting view ${t} (stale or missing)`), !n) throw new Error("browserUtils must be provided for ensureFreshSnapshot");
      const o = `${n} buildPageSnapshot();`;
      await tt(o, t, e, r), j.set(t, Date.now());
    }
  }
  async function st(t, e) {
    try {
      const n = await o.commands.executeCommand(V, t);
      await o.commands.executeCommand("cursor.browserView.updateScreenshot", t, e, n);
    } catch (t) {
      i.warn(`Failed to update screenshot service: ${t}`);
    }
  }
  async function it(t, e, n) {
    if (F(t), !n?.cacheViewportScreenshot) return L(e);
    try {
      const r = await tt("\n\t(() => ({\n\t\tviewportCssWidth: window.innerWidth,\n\t\tviewportCssHeight: window.innerHeight,\n\t\turl: window.location.href,\n\t}))();\n", t, n.headless, n.context),
        o = Number(r.viewportCssWidth),
        s = Number(r.viewportCssHeight),
        i = "string" == typeof r.url ? r.url : "";
      if (!Number.isFinite(o) || !Number.isFinite(s) || 0 === i.length) throw new Error("Viewport screenshot metrics were incomplete");
      const a = await B(e, {
        viewportCssWidth: Math.round(o),
        viewportCssHeight: Math.round(s),
        url: i
      });
      if (!a) throw new Error("Viewport screenshot could not be normalized");
      return function (t, e) {
        N.set(t, e);
      }(t, a.metadata), a.imageContent;
    } catch (t) {
      return i.warn(`Failed to normalize viewport screenshot: ${t}`), L(e);
    }
  }
  async function at(t, e, n) {
    const r = await o.commands.executeCommand("cursor.browserView.isLocked", t, {
      ownerAgentId: n?.ownerAgentId
    });
    return {
      type: "metadata",
      viewId: t,
      title: e?.title,
      url: e?.url,
      locked: r ?? !1
    };
  }
  async function lt(t, e, n, r) {
    if (!n) return t;
    const s = await async function (t, e) {
      try {
        i.info(`[getScreenshot] viewId=${t}, taking screenshot`);
        const n = await o.commands.executeCommand("cursor.browserView.takeScreenshot", {
          viewId: t,
          type: "png",
          fullPage: !1,
          ownerAgentId: e?.ownerAgentId
        });
        return n.success && n.dataUrl ? (await st(t, n.dataUrl), it(t, n.dataUrl, {
          cacheViewportScreenshot: !0,
          context: e
        })) : void i.warn(`Failed to take screenshot: ${n.error}`);
      } catch (t) {
        return void i.warn(`Error taking screenshot: ${t}`);
      }
    }(e, r);
    return s && t.content.push(s), t;
  }
  const ct = "\nfunction setNativeValue(el, val) {\n\tconst elTagName = el.tagName.toUpperCase();\n\tlet valueSetter = null;\n\n\tif (elTagName === 'INPUT') {\n\t\tvalueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;\n\t} else if (elTagName === 'TEXTAREA') {\n\t\tvalueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;\n\t}\n\n\tif (valueSetter) {\n\t\tvalueSetter.call(el, val);\n\t} else {\n\t\tel.value = val;\n\t}\n}\n";
  const dt = "\nasync function dispatchMouseClickSequenceInBrowser(element, options) {\n\tconst globals = globalThis;\n\tconst browserDocument = globals.document;\n\tconst button = options.button ?? 'left';\n\tconst modifiers = options.modifiers ?? [];\n\n\tlet buttonValue = 0;\n\tlet buttonsValue = 1;\n\tlet clickEventType = 'click';\n\tif (button === 'right') {\n\t\tbuttonValue = 2;\n\t\tbuttonsValue = 2;\n\t\tclickEventType = 'contextmenu';\n\t} else if (button === 'middle') {\n\t\tbuttonValue = 1;\n\t\tbuttonsValue = 4;\n\t\tclickEventType = 'auxclick';\n\t}\n\n\tconst pointerEventOptions = {\n\t\tbubbles: true,\n\t\tcancelable: true,\n\t\tview: globals.window,\n\t\tbutton: buttonValue,\n\t\tbuttons: buttonsValue,\n\t\tctrlKey: modifiers.includes('Control') || modifiers.includes('ControlOrMeta'),\n\t\tshiftKey: modifiers.includes('Shift'),\n\t\taltKey: modifiers.includes('Alt'),\n\t\tmetaKey: modifiers.includes('Meta') || modifiers.includes('ControlOrMeta'),\n\t\tclientX: options.x,\n\t\tclientY: options.y,\n\t\tpointerId: 1,\n\t\tpointerType: 'mouse',\n\t\tisPrimary: true,\n\t};\n\n\tconst mouseEventOptions = {\n\t\tbubbles: true,\n\t\tcancelable: true,\n\t\tview: globals.window,\n\t\tbutton: buttonValue,\n\t\tbuttons: buttonsValue,\n\t\tctrlKey: modifiers.includes('Control') || modifiers.includes('ControlOrMeta'),\n\t\tshiftKey: modifiers.includes('Shift'),\n\t\taltKey: modifiers.includes('Alt'),\n\t\tmetaKey: modifiers.includes('Meta') || modifiers.includes('ControlOrMeta'),\n\t\tclientX: options.x,\n\t\tclientY: options.y,\n\t};\n\n\tconst previousActiveElement = browserDocument?.activeElement;\n\tif (previousActiveElement && previousActiveElement !== element && previousActiveElement !== browserDocument?.body) {\n\t\tif (typeof previousActiveElement.blur === 'function') {\n\t\t\tpreviousActiveElement.blur();\n\t\t}\n\t}\n\n\tif (typeof element.focus === 'function') {\n\t\telement.focus();\n\t}\n\n\tawait new Promise((resolve) => {\n\t\tglobals.setTimeout(resolve, 0);\n\t});\n\n\telement.dispatchEvent(new globals.PointerEvent('pointerover', pointerEventOptions));\n\telement.dispatchEvent(new globals.PointerEvent('pointerenter', { ...pointerEventOptions, bubbles: false }));\n\telement.dispatchEvent(new globals.MouseEvent('mouseover', mouseEventOptions));\n\telement.dispatchEvent(new globals.MouseEvent('mouseenter', { ...mouseEventOptions, bubbles: false }));\n\telement.dispatchEvent(new globals.PointerEvent('pointermove', pointerEventOptions));\n\telement.dispatchEvent(new globals.MouseEvent('mousemove', mouseEventOptions));\n\telement.dispatchEvent(new globals.PointerEvent('pointerdown', pointerEventOptions));\n\telement.dispatchEvent(new globals.MouseEvent('mousedown', mouseEventOptions));\n\n\tif (typeof element.focus === 'function') {\n\t\telement.focus();\n\t}\n\n\tif ((options.holdDurationMs ?? 0) > 0) {\n\t\tawait new Promise((resolve) => {\n\t\t\tglobals.setTimeout(resolve, options.holdDurationMs);\n\t\t});\n\t}\n\n\telement.dispatchEvent(new globals.PointerEvent('pointerup', pointerEventOptions));\n\telement.dispatchEvent(new globals.MouseEvent('mouseup', mouseEventOptions));\n\telement.dispatchEvent(new globals.MouseEvent(clickEventType, mouseEventOptions));\n\n\tif (options.doubleClick) {\n\t\telement.dispatchEvent(new globals.PointerEvent('pointerdown', pointerEventOptions));\n\t\telement.dispatchEvent(new globals.MouseEvent('mousedown', mouseEventOptions));\n\t\telement.dispatchEvent(new globals.PointerEvent('pointerup', pointerEventOptions));\n\t\telement.dispatchEvent(new globals.MouseEvent('mouseup', mouseEventOptions));\n\t\telement.dispatchEvent(new globals.MouseEvent(clickEventType, mouseEventOptions));\n\t\tif (clickEventType === 'click') {\n\t\t\telement.dispatchEvent(new globals.MouseEvent('dblclick', mouseEventOptions));\n\t\t}\n\t}\n\n\tawait new Promise((resolve) => {\n\t\tglobals.setTimeout(resolve, 0);\n\t});\n}\n",
    ut = "\nfunction getScrollableAncestors(el) {\n\tconst ancestors = [];\n\tlet current = el.parentElement;\n\twhile (current && current !== document.body && current !== document.documentElement) {\n\t\tconst style = window.getComputedStyle(current);\n\t\tconst overflowY = style.overflowY;\n\t\tconst overflowX = style.overflowX;\n\t\tconst isScrollable = (\n\t\t\t(overflowY === 'auto' || overflowY === 'scroll' || overflowX === 'auto' || overflowX === 'scroll') &&\n\t\t\t(current.scrollHeight > current.clientHeight || current.scrollWidth > current.clientWidth)\n\t\t);\n\t\tif (isScrollable) {\n\t\t\tancestors.push(current);\n\t\t}\n\t\tcurrent = current.parentElement;\n\t}\n\tif (document.scrollingElement && (document.scrollingElement.scrollHeight > window.innerHeight || document.scrollingElement.scrollWidth > window.innerWidth)) {\n\t\tancestors.push(document.scrollingElement);\n\t}\n\treturn ancestors;\n}\n\nfunction safeRound(val) {\n\tif (typeof val !== 'number' || !Number.isFinite(val)) return 0;\n\treturn Math.round(val);\n}\n\nfunction getScrollContainerInfo(container) {\n\tconst rect = container.getBoundingClientRect();\n\tconst ref = container.getAttribute ? (container.getAttribute('data-cursor-ref') || null) : null;\n\tconst tag = container.tagName?.toLowerCase() || '';\n\tconst id = container.id || null;\n\tconst classes = container.className && typeof container.className === 'string'\n\t\t? container.className.trim().split(/\\s+/).slice(0, 2).join(' ')\n\t\t: '';\n\treturn {\n\t\tref,\n\t\ttag,\n\t\tid,\n\t\tclasses,\n\t\tscrollTop: safeRound(container.scrollTop),\n\t\tscrollLeft: safeRound(container.scrollLeft),\n\t\tscrollHeight: safeRound(container.scrollHeight),\n\t\tscrollWidth: safeRound(container.scrollWidth),\n\t\tclientHeight: safeRound(container.clientHeight),\n\t\tclientWidth: safeRound(container.clientWidth),\n\t\tcanScrollDown: container.scrollTop + container.clientHeight < container.scrollHeight - 5,\n\t\tcanScrollUp: container.scrollTop > 5,\n\t\tcanScrollRight: container.scrollLeft + container.clientWidth < container.scrollWidth - 5,\n\t\tcanScrollLeft: container.scrollLeft > 5,\n\t\tboundingBox: {\n\t\t\ttop: safeRound(rect.top),\n\t\t\tleft: safeRound(rect.left),\n\t\t\twidth: safeRound(rect.width),\n\t\t\theight: safeRound(rect.height)\n\t\t}\n\t};\n}\n\nfunction isElementVisibleInContainer(el, container) {\n\tconst elRect = el.getBoundingClientRect();\n\tconst containerRect = container === document.scrollingElement\n\t\t? { top: 0, left: 0, bottom: window.innerHeight, right: window.innerWidth }\n\t\t: container.getBoundingClientRect();\n\tconst padding = 10;\n\treturn (\n\t\telRect.top >= containerRect.top - padding &&\n\t\telRect.bottom <= containerRect.bottom + padding &&\n\t\telRect.left >= containerRect.left - padding &&\n\t\telRect.right <= containerRect.right + padding\n\t);\n}\n\nfunction scrollElementIntoContainer(el, container) {\n\tconst elRect = el.getBoundingClientRect();\n\tconst containerRect = container === document.scrollingElement\n\t\t? { top: 0, left: 0, bottom: window.innerHeight, right: window.innerWidth, width: window.innerWidth, height: window.innerHeight }\n\t\t: container.getBoundingClientRect();\n\n\tlet scrollTopDelta = 0;\n\tlet scrollLeftDelta = 0;\n\n\tif (elRect.bottom > containerRect.bottom) {\n\t\tscrollTopDelta = elRect.bottom - containerRect.bottom + 20;\n\t} else if (elRect.top < containerRect.top) {\n\t\tscrollTopDelta = elRect.top - containerRect.top - 20;\n\t}\n\n\tif (elRect.right > containerRect.right) {\n\t\tscrollLeftDelta = elRect.right - containerRect.right + 20;\n\t} else if (elRect.left < containerRect.left) {\n\t\tscrollLeftDelta = elRect.left - containerRect.left - 20;\n\t}\n\n\tif (Math.abs(scrollTopDelta) > 5 || Math.abs(scrollLeftDelta) > 5) {\n\t\tcontainer.scrollBy({ top: scrollTopDelta, left: scrollLeftDelta, behavior: 'instant' });\n\t\treturn { scrolled: true, deltaY: safeRound(scrollTopDelta), deltaX: safeRound(scrollLeftDelta) };\n\t}\n\treturn { scrolled: false, deltaY: 0, deltaX: 0 };\n}\n\nfunction isInViewport(rect) {\n\tif (!rect || !Number.isFinite(rect.top) || !Number.isFinite(rect.bottom)) return false;\n\tconst padding = 10;\n\treturn (\n\t\trect.top >= -padding &&\n\t\trect.left >= -padding &&\n\t\trect.bottom <= window.innerHeight + padding &&\n\t\trect.right <= window.innerWidth + padding\n\t);\n}\n\nfunction getSafeRect(element) {\n\tconst rect = element.getBoundingClientRect();\n\treturn {\n\t\ttop: safeRound(rect.top),\n\t\tleft: safeRound(rect.left),\n\t\tbottom: safeRound(rect.bottom),\n\t\tright: safeRound(rect.right),\n\t\twidth: safeRound(rect.width),\n\t\theight: safeRound(rect.height)\n\t};\n}\n\nasync function ensureElementInView(element, maxAttempts) {\n\tconst attempts = maxAttempts || 5;\n\tconst scrollableAncestors = getScrollableAncestors(element);\n\tlet totalScrolledContainers = 0;\n\n\tfor (let attempt = 0; attempt < attempts; attempt++) {\n\t\tconst rect = getSafeRect(element);\n\n\t\tif (isInViewport(rect)) {\n\t\t\treturn {\n\t\t\t\tsuccess: true,\n\t\t\t\tattempts: attempt + 1,\n\t\t\t\tscrolledContainers: totalScrolledContainers,\n\t\t\t\tcontainerCount: scrollableAncestors.length\n\t\t\t};\n\t\t}\n\n\t\tlet didScroll = false;\n\n\t\tfor (let i = 0; i < scrollableAncestors.length; i++) {\n\t\t\tconst container = scrollableAncestors[i];\n\t\t\tif (!isElementVisibleInContainer(element, container)) {\n\t\t\t\tconst scrollResult = scrollElementIntoContainer(element, container);\n\t\t\t\tif (scrollResult.scrolled) {\n\t\t\t\t\ttotalScrolledContainers++;\n\t\t\t\t\tdidScroll = true;\n\t\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\tif (didScroll) {\n\t\t\tawait new Promise(r => setTimeout(r, 50));\n\t\t\tcontinue;\n\t\t}\n\n\t\tconst newRect = getSafeRect(element);\n\t\tif (!isInViewport(newRect)) {\n\t\t\ttry {\n\t\t\t\telement.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });\n\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t} catch (e) {\n\t\t\t\telement.scrollIntoView(true);\n\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t}\n\t\t}\n\n\t\tconst finalRect = getSafeRect(element);\n\t\tif (isInViewport(finalRect)) {\n\t\t\treturn {\n\t\t\t\tsuccess: true,\n\t\t\t\tattempts: attempt + 1,\n\t\t\t\tscrolledContainers: totalScrolledContainers,\n\t\t\t\tcontainerCount: scrollableAncestors.length\n\t\t\t};\n\t\t}\n\n\t\tfor (let i = scrollableAncestors.length - 1; i >= 0; i--) {\n\t\t\tconst container = scrollableAncestors[i];\n\t\t\tconst scrollResult = scrollElementIntoContainer(element, container);\n\t\t\tif (scrollResult.scrolled) {\n\t\t\t\ttotalScrolledContainers++;\n\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t}\n\t\t}\n\t}\n\n\tconst finalRect = getSafeRect(element);\n\tconst finalContainerInfos = scrollableAncestors.map(c => getScrollContainerInfo(c));\n\n\treturn {\n\t\tsuccess: false,\n\t\tattempts: attempts,\n\t\trect: finalRect,\n\t\tviewportSize: { width: window.innerWidth, height: window.innerHeight },\n\t\tscrollContainers: finalContainerInfos,\n\t\tscrolledContainers: totalScrolledContainers,\n\t\tcontainerCount: scrollableAncestors.length\n\t};\n}\n",
    pt = [];
  function ft(t) {
    pt.push({
      ...t,
      timestamp: Date.now()
    }), pt.length > 100 && pt.shift();
    const e = "success" === t.outcome ? "[OK]" : "retry" === t.outcome ? "[RETRY]" : "[FAIL]",
      n = t.attempts > 1 ? ` (attempt ${t.attempts})` : "",
      r = `${e} ${t.actionType}: ${t.targetDescription}${n}`;
    "failure" === t.outcome ? i.warn(r + (t.error ? ` - ${t.error}` : "")) : i.info(r);
  }