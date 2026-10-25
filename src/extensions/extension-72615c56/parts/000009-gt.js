async function gt(t, e, n) {
    const r = t.actionType ?? "hoverAndWait",
      o = await rt(t.viewId, n);
    if (!o) return ft({
      actionType: r,
      targetDescription: t.ref,
      attempts: 1,
      outcome: "failure",
      error: "No browser tab available"
    }), {
      content: [{
        type: "text",
        text: "No browser tab available. Please navigate to a page first."
      }]
    };
    try {
      await G("browser_hover", o, n), await ot(o, t.headless, l, n);
      const s = W(t.ref),
        i = t.element || "",
        a = t.maxWaitMs ?? 3e3,
        c = t.pollIntervalMs ?? 200,
        d = t.waitForSelector ?? null,
        u = t.waitForText ?? null,
        p = t.fullSnapshot ?? !1,
        f = t.verifyHoverContent ?? !1,
        m = `\n\t\t\t${U}\n\t\t\t${l}\n\t\t\t${ut}\n\t\t\t\nconst HOVER_WAIT_INTERVALS = [100, 200, 300];\n\nconst DEFAULT_HOVER_SELECTORS = [\n\t'[role="tooltip"]',\n\t'[role="menu"]',\n\t'[role="listbox"]',\n\t'.tooltip',\n\t'.dropdown-menu',\n\t'.popover',\n\t'.submenu',\n\t'[data-tooltip]',\n\t'[aria-describedby]',\n\t'[data-state="open"]',\n\t'[data-radix-popper-content-wrapper]'\n];\n\nfunction isElementVisibleAndSized(el) {\n\tif (!el) return false;\n\tconst style = window.getComputedStyle(el);\n\tif (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {\n\t\treturn false;\n\t}\n\tconst rect = el.getBoundingClientRect();\n\treturn rect.width > 0 && rect.height > 0;\n}\n\nfunction findNewlyVisibleElements(selectors, previouslyFound) {\n\tconst found = [];\n\tfor (const selector of selectors) {\n\t\ttry {\n\t\t\tconst elements = document.querySelectorAll(selector);\n\t\t\tfor (const el of elements) {\n\t\t\t\tif (isElementVisibleAndSized(el)) {\n\t\t\t\t\tconst ref = el.getAttribute('data-cursor-ref');\n\t\t\t\t\tconst role = el.getAttribute('role') || '';\n\t\t\t\t\tconst tag = el.tagName?.toLowerCase() || '';\n\t\t\t\t\tconst classes = el.className && typeof el.className === 'string'\n\t\t\t\t\t\t? el.className.trim().split(/\\s+/).slice(0, 2).join(' ')\n\t\t\t\t\t\t: '';\n\t\t\t\t\tconst desc = '<' + tag + (role ? ' role="' + role + '"' : '') + (ref ? ' ref="' + ref + '"' : '') + (classes ? ' class="' + classes + '"' : '') + '>';\n\t\t\t\t\tif (!previouslyFound.has(desc)) {\n\t\t\t\t\t\tfound.push({ desc, ref, tag, role });\n\t\t\t\t\t\tpreviouslyFound.add(desc);\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t} catch (e) {}\n\t}\n\treturn found;\n}\n\nasync function verifyHoverContentAsync(options) {\n\tconst waitIntervals = HOVER_WAIT_INTERVALS;\n\tconst maxChecks = options.maxChecks || 3;\n\tconst selectors = options.selectors && options.selectors.length > 0\n\t\t? options.selectors\n\t\t: DEFAULT_HOVER_SELECTORS;\n\tconst textPatterns = options.textPatterns || [];\n\n\tconst result = {\n\t\tverified: false,\n\t\tchecksPassed: 0,\n\t\ttotalChecks: maxChecks,\n\t\tfoundElements: [],\n\t\twaitIntervals: [],\n\t\ttotalWaitMs: 0,\n\t\tsnapshotsChecked: 0\n\t};\n\n\tconst previouslyFound = new Set();\n\n\tfor (let i = 0; i < maxChecks; i++) {\n\t\tconst waitMs = waitIntervals[i] || waitIntervals[waitIntervals.length - 1];\n\t\tresult.waitIntervals.push(waitMs);\n\t\tresult.totalWaitMs += waitMs;\n\n\t\tawait new Promise(r => setTimeout(r, waitMs));\n\t\tresult.checksPassed++;\n\t\tresult.snapshotsChecked++;\n\n\t\tconst newElements = findNewlyVisibleElements(selectors, previouslyFound);\n\t\tfor (const el of newElements) {\n\t\t\tresult.foundElements.push(el.desc);\n\t\t\tresult.verified = true;\n\t\t}\n\n\t\tif (textPatterns.length > 0) {\n\t\t\tconst bodyText = document.body.innerText || '';\n\t\t\tfor (const pattern of textPatterns) {\n\t\t\t\tconst patternKey = 'text: "' + pattern.substring(0, 30) + '"';\n\t\t\t\tif (bodyText.includes(pattern) && !previouslyFound.has(patternKey)) {\n\t\t\t\t\tresult.verified = true;\n\t\t\t\t\tresult.foundElements.push(patternKey);\n\t\t\t\t\tpreviouslyFound.add(patternKey);\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\tif (result.verified) {\n\t\t\tbreak;\n\t\t}\n\t}\n\n\treturn result;\n}\n\n\t\t\t(async function() {\n\t\t\t\tconst ref = ${JSON.stringify(s)};\n\t\t\t\tconst expectedDescription = ${JSON.stringify(i)};\n\t\t\t\tconst maxWaitMs = ${a};\n\t\t\t\tconst pollIntervalMs = ${c};\n\t\t\t\tconst waitForSelector = ${JSON.stringify(d)};\n\t\t\t\tconst waitForText = ${JSON.stringify(u)};\n\t\t\t\tconst useFullSnapshot = ${p};\n\t\t\t\tconst shouldVerifyHover = ${f};\n\n\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\tif (!element) {\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: 'Element not found: ' + ref + '. Take a snapshot to get updated refs.'\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\ttry {\n\t\t\t\t\tvalidateElementForInteraction(element, ref, 'hover', expectedDescription);\n\t\t\t\t} catch (e) {\n\t\t\t\t\treturn { success: false, error: e.message };\n\t\t\t\t}\n\n\t\t\t\tconst scrollResult = await ensureElementInView(element, 3);\n\t\t\t\tif (!scrollResult.success) {\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: 'Could not scroll element into view.'\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\tconst cx = Math.round(rect.left + rect.width / 2);\n\t\t\t\tconst cy = Math.round(rect.top + rect.height / 2);\n\n\t\t\t\tconst hitCheck = expectHitTarget({ x: cx, y: cy }, element, ref);\n\t\t\t\tif (!hitCheck.hit) {\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\thitTargetFailed: true,\n\t\t\t\t\t\terror: hitCheck.error || 'Hover would not reach the intended element.',\n\t\t\t\t\t\tinterceptedBy: hitCheck.interceptedBy,\n\t\t\t\t\t\tinterceptedRef: hitCheck.interceptedRef,\n\t\t\t\t\t\tsuggestion: hitCheck.suggestion\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tconst eventOptions = {\n\t\t\t\t\tbubbles: true,\n\t\t\t\t\tcancelable: true,\n\t\t\t\t\tview: window,\n\t\t\t\t\tclientX: cx,\n\t\t\t\t\tclientY: cy,\n\t\t\t\t\tpointerId: 1,\n\t\t\t\t\tpointerType: 'mouse',\n\t\t\t\t\tisPrimary: true\n\t\t\t\t};\n\n\t\t\t\telement.dispatchEvent(new PointerEvent('pointerover', eventOptions));\n\t\t\t\telement.dispatchEvent(new PointerEvent('pointerenter', { ...eventOptions, bubbles: false }));\n\t\t\t\telement.dispatchEvent(new MouseEvent('mouseover', eventOptions));\n\t\t\t\telement.dispatchEvent(new MouseEvent('mouseenter', { ...eventOptions, bubbles: false }));\n\t\t\t\telement.dispatchEvent(new PointerEvent('pointermove', eventOptions));\n\t\t\t\telement.dispatchEvent(new MouseEvent('mousemove', eventOptions));\n\n\t\t\t\tlet waitedMs = 0;\n\t\t\t\tlet foundTarget = false;\n\t\t\t\tlet waitIterations = 0;\n\t\t\t\tlet verificationResult = null;\n\n\t\t\t\tif (shouldVerifyHover) {\n\t\t\t\t\tconst intervals = HOVER_WAIT_INTERVALS;\n\t\t\t\t\tlet totalMs = 0;\n\t\t\t\t\tlet checksNeeded = 0;\n\t\t\t\t\tfor (let i = 0; totalMs < maxWaitMs; i++) {\n\t\t\t\t\t\tconst interval = intervals[Math.min(i, intervals.length - 1)];\n\t\t\t\t\t\ttotalMs += interval;\n\t\t\t\t\t\tchecksNeeded++;\n\t\t\t\t\t}\n\t\t\t\t\tchecksNeeded = Math.max(checksNeeded, 1);\n\n\t\t\t\t\tconst verifyOptions = {\n\t\t\t\t\t\tmaxChecks: checksNeeded,\n\t\t\t\t\t\tselectors: waitForSelector ? [waitForSelector] : undefined,\n\t\t\t\t\t\ttextPatterns: waitForText ? [waitForText] : undefined\n\t\t\t\t\t};\n\t\t\t\t\tverificationResult = await verifyHoverContentAsync(verifyOptions);\n\t\t\t\t\tfoundTarget = verificationResult.verified;\n\t\t\t\t\twaitedMs = verificationResult.totalWaitMs;\n\t\t\t\t\twaitIterations = verificationResult.checksPassed;\n\t\t\t\t} else if (waitForSelector || waitForText) {\n\t\t\t\t\tconst startTime = Date.now();\n\n\t\t\t\t\twhile (waitedMs < maxWaitMs) {\n\t\t\t\t\t\twaitIterations++;\n\n\t\t\t\t\t\tif (waitForSelector) {\n\t\t\t\t\t\t\tconst target = document.querySelector(waitForSelector);\n\t\t\t\t\t\t\tif (target) {\n\t\t\t\t\t\t\t\tconst style = window.getComputedStyle(target);\n\t\t\t\t\t\t\t\tif (style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity) > 0) {\n\t\t\t\t\t\t\t\t\tfoundTarget = true;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (waitForText) {\n\t\t\t\t\t\t\tconst bodyText = document.body.innerText || '';\n\t\t\t\t\t\t\tif (bodyText.includes(waitForText)) {\n\t\t\t\t\t\t\t\tfoundTarget = true;\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst currentInterval = Math.min(pollIntervalMs * Math.pow(1.5, waitIterations - 1), 500);\n\t\t\t\t\t\tawait new Promise(r => setTimeout(r, currentInterval));\n\t\t\t\t\t\twaitedMs = Date.now() - startTime;\n\t\t\t\t\t}\n\t\t\t\t} else {\n\t\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t\t\tfoundTarget = true;\n\t\t\t\t}\n\n\t\t\t\tconst snapshotResult = buildPageSnapshot({ compact: !useFullSnapshot });\n\t\t\t\treturn {\n\t\t\t\t\tsuccess: true,\n\t\t\t\t\twaitedMs,\n\t\t\t\t\twaitIterations,\n\t\t\t\t\tfoundTarget,\n\t\t\t\t\twaitCondition: waitForSelector ? 'selector: ' + waitForSelector : (waitForText ? 'text: ' + waitForText : 'none'),\n\t\t\t\t\tsnapshotMode: useFullSnapshot ? 'full' : 'compact',\n\t\t\t\t\tverificationResult: verificationResult,\n\t\t\t\t\tpageState: {\n\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t})();\n\t\t`,
        h = et(await e(m, o, t.headless, n), []);
      if (!h.success) {
        ft({
          actionType: r,
          targetDescription: s,
          attempts: 1,
          outcome: "failure",
          error: h.error
        });
        return {
          content: [{
            type: "text",
            text: z(J(h.error || "Hover failed", {
              ref: t.ref,
              action: r
            }))
          }]
        };
      }
      const g = [];
      g.push(`- Hovered over element: ${s}`), h.waitCondition && "none" !== h.waitCondition && (g.push(`- Wait condition: ${h.waitCondition}`), g.push("- Target found: " + (h.foundTarget ? "yes" : "no")), g.push(`- Waited: ${h.waitedMs}ms (${h.waitIterations} iterations)`)), h.snapshotMode && g.push(`- Snapshot mode: ${h.snapshotMode}`), h.verificationResult && (g.push("- Hover verification: " + (h.verificationResult.verified ? "passed" : "failed")), g.push(`- Checks: ${h.verificationResult.checksPassed}/${h.verificationResult.totalChecks}`), h.verificationResult.foundElements.length > 0 && g.push(`- Found elements: ${h.verificationResult.foundElements.join(", ")}`), g.push(`- Wait intervals: [${h.verificationResult.waitIntervals.join("ms, ")}ms]`), h.verificationResult.verified || (g.push(""), g.push("Hover content verification failed:"), g.push(`  - Checked ${h.verificationResult.snapshotsChecked || h.verificationResult.checksPassed} snapshots at intervals [100ms, 200ms, 300ms]`), g.push("  - No tooltip, menu, or submenu elements appeared"), g.push(`  - Snapshot mode used: ${h.snapshotMode || "compact"}`), g.push(""), g.push("Suggestions:"), g.push("  - Try using fullSnapshot: true for more detailed element detection"), g.push("  - The hover target may not have hover-triggered content"), g.push("  - Check if the element requires a longer hover duration")));
      const w = h.verificationResult ? h.verificationResult.verified : h.foundTarget;
      ft({
        actionType: r,
        targetDescription: s,
        attempts: 1,
        outcome: w ? "success" : "failure",
        error: w ? void 0 : "Hover content not detected after verification"
      }), j.set(o, Date.now());
      return lt(await nt({
        action: r,
        detailLines: g,
        pageState: h.pageState,
        viewId: o,
        context: n
      }), o, t.take_screenshot_afterwards ?? !1, n);
    } catch (e) {
      const n = J(e instanceof Error ? e : new Error(String(e)), {
        ref: t.ref,
        action: r
      });
      return ft({
        actionType: r,
        targetDescription: t.ref,
        attempts: 1,
        outcome: "failure",
        error: n.message
      }), {
        content: [{
          type: "text",
          text: z(n)
        }]
      };
    }
  }
  function wt(t) {
    return {
      async navigate(e, n) {
        await async function (t) {
          await o.commands.executeCommand("cursor.browserOriginAllowlist.ensureNavigationAllowed", {
            url: t
          });
        }(e.url), e.headless && !e.viewId && n?.ownerAgentId && (e = {
          ...e,
          viewId: `${n.ownerAgentId}:headless`
        }), i.info(`Navigating to ${e.url}${e.headless ? " (headless)" : ""}`);
        const r = {
            ownerAgentId: n?.ownerAgentId
          },
          s = await o.commands.executeCommand("cursor.browserView.listTabs", r),
          a = s?.tabs ?? [],
          l = new Set(s?.headlessTabs ?? []);
        let c = !1;
        if (e.viewId) {
          const r = a.includes(e.viewId);
          if (!r && e.headless) {
            i.info(`Creating headless tab with viewId: ${e.viewId}`);
            const r = await o.commands.executeCommand("cursor.browserView.newHeadlessTab", e.url, e.viewId, n?.ownerAgentId);
            return r?.browserId ? t.snapshot({
              viewId: r.browserId,
              headless: !0,
              take_screenshot_afterwards: e.take_screenshot_afterwards
            }, n) : {
              content: [{
                type: "text",
                text: "Failed to create headless browser tab"
              }]
            };
          }
          if (!r) return {
            content: [{
              type: "text",
              text: `Browser view not found: ${e.viewId}. Use browser_navigate without a viewId to create a new tab.`
            }]
          };
          let s;
          try {
            j.delete(e.viewId), await o.commands.executeCommand("cursor.browserView.navigate", e.url, e.viewId, {
              headless: e.headless,
              preserveFocus: !0,
              trackingId: "mcp_tool",
              ownerAgentId: n?.ownerAgentId
            }), s = e.viewId;
          } catch (t) {
            if (e.headless) throw t;
            i.warn(`Navigate to viewId ${e.viewId} failed, creating a new tab: ${t instanceof Error ? t.message : String(t)}`), c = !0;
          }
          if (s) return await t.snapshot({
            viewId: s,
            headless: e.headless,
            take_screenshot_afterwards: e.take_screenshot_afterwards
          }, n);
        }
        if (!c && a.length > 0 && !e.headless && !e.newTab) {
          const r = a.find(t => !l.has(t));
          if (r) {
            let s = !1;
            try {
              j.delete(r), await o.commands.executeCommand("cursor.browserView.navigate", e.url, r, {
                preserveFocus: !0,
                trackingId: "mcp_tool",
                ownerAgentId: n?.ownerAgentId
              }), s = !0;
            } catch (t) {
              i.warn(`Reuse of tab ${r} failed, creating a new tab: ${t instanceof Error ? t.message : String(t)}`);
            }
            if (s) return await t.snapshot({
              viewId: r,
              take_screenshot_afterwards: e.take_screenshot_afterwards
            }, n);
          }
        }
        if (e.headless) {
          const r = await o.commands.executeCommand("cursor.browserView.newHeadlessTab", e.url, void 0, n?.ownerAgentId);
          return r?.browserId ? t.snapshot({
            viewId: r.browserId,
            headless: !0,
            take_screenshot_afterwards: e.take_screenshot_afterwards
          }, n) : {
            content: [{
              type: "text",
              text: "Failed to create headless browser tab"
            }]
          };
        }
        const d = {
          preserveFocus: void 0 === e.position,
          trackingId: "mcp_tool",
          agentId: n?.ownerAgentId
        };
        e.position && (d.position = e.position);
        const u = await o.commands.executeCommand("cursor.browserView.newTab", e.url, d);
        return u?.browserId ? t.snapshot({
          viewId: u.browserId,
          take_screenshot_afterwards: e.take_screenshot_afterwards
        }, n) : {
          content: [{
            type: "text",
            text: "Failed to create new browser tab"
          }]
        };
      },
      async tabs(e, n) {
        const r = {
          ownerAgentId: n?.ownerAgentId
        };
        switch (e.action) {
          case "list":
            {
              const t = await o.commands.executeCommand("cursor.browserView.listTabs", r);
              if (!t || !t.tabs) return {
                content: [{
                  type: "text",
                  text: "Open tabs:\n(none)"
                }]
              };
              return {
                content: [{
                  type: "text",
                  text: `Open tabs:\n${(await Promise.all(t.tabs.map(async (t, e) => {
                    const [n, s] = await Promise.all([o.commands.executeCommand("cursor.browserView.getURL", t, r), o.commands.executeCommand("cursor.browserView.getTitle", t, r)]);
                    return `[${e}] "${s || "New Tab"}" - ${n || "about:blank"} (viewId: ${t})`;
                  }))).join("\n")}`
                }]
              };
            }
          case "new":
            {
              const t = {
                preserveFocus: void 0 === e.position,
                trackingId: "mcp_tool",
                agentId: n?.ownerAgentId
              };
              e.position && (t.position = e.position);
              const r = await o.commands.executeCommand("cursor.browserView.newTab", void 0, t),
                s = r?.browserId,
                i = [{
                  type: "text",
                  text: "Created new tab" + ("side" === e.position ? " on the side" : "")
                }];
              return s && i.push({
                type: "metadata",
                viewId: s,
                title: "New Tab",
                url: "about:blank"
              }), {
                content: i
              };
            }
          case "close":
            {
              const s = await o.commands.executeCommand("cursor.browserView.listTabs", r),
                i = s?.tabs ?? [],
                a = void 0 !== e.index ? i[e.index] : void 0;
              let l = "Tab",
                c = "";
              if (a) {
                const [t, e] = await Promise.all([o.commands.executeCommand("cursor.browserView.getTitle", a, r), o.commands.executeCommand("cursor.browserView.getURL", a, r)]);
                l = t || "Tab", c = e || "";
              }
              await o.commands.executeCommand("cursor.browserView.closeTab", a, r);
              const d = await o.commands.executeCommand("cursor.browserView.listTabs", r),
                u = d?.activeTab ?? d?.lastInteractedTab;
              return u ? t.snapshot({
                viewId: u
              }, n) : {
                content: [{
                  type: "text",
                  text: "Tab closed. No remaining tabs."
                }, {
                  type: "metadata",
                  viewId: a || "",
                  title: l,
                  url: c
                }]
              };
            }
          case "select":
            {
              if (void 0 === e.index) throw new Error("Tab index is required");
              const s = await o.commands.executeCommand("cursor.browserView.listTabs", r),
                i = (s?.tabs ?? [])[e.index];
              if (!i) throw new Error(`Tab ${e.index} not found`);
              await o.commands.executeCommand("cursor.browserView.selectTab", i, {
                preserveFocus: !0,
                ownerAgentId: n?.ownerAgentId
              });
              const [a, l] = await Promise.all([o.commands.executeCommand("cursor.browserView.getTitle", i, r), o.commands.executeCommand("cursor.browserView.getURL", i, r)]),
                c = await t.snapshot({
                  viewId: i
                }, n),
                d = c.content?.find(t => "metadata" === t.type);
              return d && "metadata" === d.type && (d.title = a || "New Tab", d.url = l || "about:blank"), c;
            }
          default:
            throw new Error(`Unknown action: ${e.action}`);
        }
      }
    };
  }
  function bt(t) {
    return {
      async snapshot(t, e) {
        const n = await rt(t.viewId, e);
        if (!n) return {
          content: [{
            type: "text",
            text: "No browser tab available. Please navigate to a page first."
          }]
        };
        await G("browser_snapshot", n, e);
        const r = {
            interactive: t.interactive ?? !1,
            maxDepth: t.maxDepth ?? 20,
            compact: t.compact ?? !1,
            selector: t.selector ?? null
          },
          o = `\n\t\t\t\t${l}\n\t\t\t\t(function() {\n\t\t\t\t\tconst options = ${JSON.stringify(r)};\n\t\t\t\t\tconst result = buildPageSnapshot(options);\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\tsnapshot: result.tree\n\t\t\t\t\t\t},\n\t\t\t\t\t\tstats: result.stats\n\t\t\t\t\t};\n\t\t\t\t})();\n\t\t\t`,
          s = await tt(o, n, t.headless, e);
        if (!s?.pageState || !s.stats) throw new Error("Browser tab is detached or unresponsive. Retry browser_navigate to recreate it.");
        j.set(n, Date.now());
        const i = [];
        s.stats && (i.push(`- Total refs: ${s.stats.totalRefs}`), i.push(`- Interactive refs: ${s.stats.interactiveRefs}`), t.interactive && i.push("- Filter: interactive only"), t.compact && i.push("- Filter: compact mode"), t.selector && i.push(`- Selector: ${t.selector}`));
        const a = Z(s.pageState.snapshot),
          c = await nt({
            action: "snapshot",
            detailLines: i.length > 0 ? i : void 0,
            pageState: s.pageState,
            viewId: n,
            snapshotYaml: a,
            includeSnapshotDiff: t.includeDiff ?? !1,
            context: e
          });
        return function (t, e) {
          H.set(t, e);
        }(n, a), lt(c, n, t.take_screenshot_afterwards ?? !1, e);
      }
    };
  }
  const yt = d.join(u.homedir(), ".cursor", "browser-logs");
  async function vt(t, e) {
    await c.mkdir(yt, {
      recursive: !0
    });
    const n = d.join(yt, function (t) {
      const e = new Date().toISOString().replace(/[:.]/g, "-"),
        n = t.replace(/[^a-zA-Z0-9.-]/g, "_");
      return `${"Profiler.stop" === t ? "cdp-profile" : "cdp-response"}-${n}-${e}.json`;
    }(t));
    return await c.writeFile(n, e, "utf8"), {
      filePath: n,
      sizeBytes: Buffer.byteLength(e, "utf8")
    };
  }