t = {},
      e = wt(t),
      n = bt(),
      r = function (t) {
        return {
          async cdp(e, n) {
            const r = await rt(e.viewId, n);
            if (!r) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            await G("browser_cdp", r, n);
            const s = await o.commands.executeCommand("cursor.browserView.sendCDPCommand", e.method, e.params ?? {}, r, {
                ownerAgentId: n?.ownerAgentId
              }),
              i = JSON.stringify(s ?? {}, null, 2);
            let a;
            if (function (t, e) {
              return "Profiler.stop" === t || e.length > 25e3;
            }(e.method, i)) {
              const {
                filePath: t,
                sizeBytes: n
              } = await vt(e.method, i);
              a = {
                content: [{
                  type: "text",
                  text: `${"Profiler.stop" === e.method ? "Profile data can be large, so it was saved to a file instead of being inlined." : "CDP response exceeded 25000 characters, so it was saved to a file instead of being inlined."}\nFile: ${t}`
                }, {
                  type: "log_file",
                  file: t,
                  size: n
                }, {
                  type: "metadata",
                  viewId: r
                }]
              };
            } else a = {
              content: [{
                type: "text",
                text: i
              }, {
                type: "metadata",
                viewId: r
              }]
            };
            if (!e.take_screenshot_afterwards) return a;
            const l = await t.takeScreenshot({
              viewId: r,
              headless: e.headless
            }, n);
            return {
              content: [...a.content, ...l.content]
            };
          },
          async takeScreenshot(t, e) {
            const n = await rt(t.viewId, e);
            if (!n) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            await G("browser_take_screenshot", n, e);
            let r = {
              ...t,
              viewId: n,
              headless: t.headless,
              ownerAgentId: e?.ownerAgentId
            };
            if (t.filename && !/\.[a-zA-Z0-9]+$/.test(t.filename)) {
              const e = t.type || "png";
              r = {
                ...r,
                filename: `${t.filename}.${e}`
              };
            }
            const s = new Promise(t => {
                setTimeout(() => {
                  t({
                    success: !1,
                    error: "screen shot timed out, please try again"
                  });
                }, 5e3);
              }),
              i = o.commands.executeCommand("cursor.browserView.takeScreenshot", r),
              a = await Promise.race([i, s]);
            if (!a.success || a.error) return {
              content: [{
                type: "text",
                text: `Screenshot failed: ${a.error || "Unknown error"}`
              }]
            };
            if (a.dataUrl) {
              await st(n, a.dataUrl);
              const o = await it(n, a.dataUrl, {
                cacheViewportScreenshot: (l = r, !l.fullPage && !l.ref && !l.element),
                headless: t.headless,
                context: e
              });
              if (o) {
                const t = ["Screenshot captured successfully"];
                return a.filename && t.push(`Filename: ${a.filename}`), a.savedPath && t.push(`Saved to: ${a.savedPath}`), {
                  content: [{
                    type: "text",
                    text: t.join("\n")
                  }, o, {
                    type: "metadata",
                    viewId: n
                  }]
                };
              }
            }
            var l;
            return {
              content: [{
                type: "text",
                text: a.savedPath ? `Screenshot saved to: ${a.savedPath}` : "Screenshot captured but no image data available"
              }, {
                type: "metadata",
                viewId: n
              }]
            };
          },
          async scroll(t, e) {
            const n = await rt(t.viewId, e);
            if (!n) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            await G("browser_scroll", n, e);
            let r = t.deltaX ?? 0,
              o = t.deltaY ?? 0;
            const s = t.amount ?? 300;
            if (t.direction) switch (t.direction) {
              case "up":
                o = -s;
                break;
              case "down":
                o = s;
                break;
              case "left":
                r = -s;
                break;
              case "right":
                r = s;
            }
            const i = t.scrollIntoView ?? (t.ref && 0 === r && 0 === o),
              a = t.ref ? W(t.ref) : void 0,
              l = `\n\t\t\t\t(async function() {\n\t\t\t\t\t${U}\n\n\t\t\t\t\tconst ref = ${JSON.stringify(a)};\n\t\t\t\t\tconst deltaX = ${r};\n\t\t\t\t\tconst deltaY = ${o};\n\t\t\t\t\tconst scrollIntoView = ${i};\n\n\t\t\t\t\tfunction getScrollableAncestors(el) {\n\t\t\t\t\t\tconst ancestors = [];\n\t\t\t\t\t\tlet current = el.parentElement;\n\t\t\t\t\t\twhile (current && current !== document.body && current !== document.documentElement) {\n\t\t\t\t\t\t\tconst style = window.getComputedStyle(current);\n\t\t\t\t\t\t\tconst overflowY = style.overflowY;\n\t\t\t\t\t\t\tconst overflowX = style.overflowX;\n\t\t\t\t\t\t\tconst isScrollable = (\n\t\t\t\t\t\t\t\t(overflowY === 'auto' || overflowY === 'scroll' || overflowX === 'auto' || overflowX === 'scroll') &&\n\t\t\t\t\t\t\t\t(current.scrollHeight > current.clientHeight || current.scrollWidth > current.clientWidth)\n\t\t\t\t\t\t\t);\n\t\t\t\t\t\t\tif (isScrollable) {\n\t\t\t\t\t\t\t\tancestors.push(current);\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tcurrent = current.parentElement;\n\t\t\t\t\t\t}\n\t\t\t\t\t\treturn ancestors;\n\t\t\t\t\t}\n\n\t\t\t\t\tfunction isElementVisibleInContainer(el, container) {\n\t\t\t\t\t\tconst elRect = el.getBoundingClientRect();\n\t\t\t\t\t\tconst containerRect = container.getBoundingClientRect();\n\t\t\t\t\t\tconst padding = 10;\n\t\t\t\t\t\treturn (\n\t\t\t\t\t\t\telRect.top >= containerRect.top - padding &&\n\t\t\t\t\t\t\telRect.bottom <= containerRect.bottom + padding &&\n\t\t\t\t\t\t\telRect.left >= containerRect.left - padding &&\n\t\t\t\t\t\t\telRect.right <= containerRect.right + padding\n\t\t\t\t\t\t);\n\t\t\t\t\t}\n\n\t\t\t\t\tfunction scrollElementIntoContainer(el, container) {\n\t\t\t\t\t\tconst elRect = el.getBoundingClientRect();\n\t\t\t\t\t\tconst containerRect = container.getBoundingClientRect();\n\n\t\t\t\t\t\tlet scrollTopDelta = 0;\n\t\t\t\t\t\tlet scrollLeftDelta = 0;\n\n\t\t\t\t\t\tconst elCenterY = elRect.top + elRect.height / 2;\n\t\t\t\t\t\tconst containerCenterY = containerRect.top + containerRect.height / 2;\n\t\t\t\t\t\tconst elCenterX = elRect.left + elRect.width / 2;\n\t\t\t\t\t\tconst containerCenterX = containerRect.left + containerRect.width / 2;\n\n\t\t\t\t\t\tscrollTopDelta = elCenterY - containerCenterY;\n\t\t\t\t\t\tscrollLeftDelta = elCenterX - containerCenterX;\n\n\t\t\t\t\t\tif (Math.abs(scrollTopDelta) > 5 || Math.abs(scrollLeftDelta) > 5) {\n\t\t\t\t\t\t\tcontainer.scrollBy({ top: scrollTopDelta, left: scrollLeftDelta, behavior: 'instant' });\n\t\t\t\t\t\t\treturn true;\n\t\t\t\t\t\t}\n\t\t\t\t\t\treturn false;\n\t\t\t\t\t}\n\n\t\t\t\t\tif (ref) {\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tif (!element) {\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\terror: 'Element not found: ' + ref + '. Take a snapshot to get updated refs.'\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (scrollIntoView) {\n\t\t\t\t\t\t\tconst scrollableAncestors = getScrollableAncestors(element);\n\t\t\t\t\t\t\tlet scrolledContainers = 0;\n\n\t\t\t\t\t\t\tfor (const container of scrollableAncestors) {\n\t\t\t\t\t\t\t\tif (!isElementVisibleInContainer(element, container)) {\n\t\t\t\t\t\t\t\t\tscrollElementIntoContainer(element, container);\n\t\t\t\t\t\t\t\t\tscrolledContainers++;\n\t\t\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 100));\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\telement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 200));\n\n\t\t\t\t\t\t\tconst finalRect = element.getBoundingClientRect();\n\t\t\t\t\t\t\tconst isVisible = finalRect.top >= 0 && finalRect.bottom <= window.innerHeight &&\n\t\t\t\t\t\t\t\tfinalRect.left >= 0 && finalRect.right <= window.innerWidth;\n\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\t\taction: 'scrollIntoView',\n\t\t\t\t\t\t\t\tref: ref,\n\t\t\t\t\t\t\t\tscrolledContainers: scrolledContainers,\n\t\t\t\t\t\t\t\tisNowVisible: isVisible,\n\t\t\t\t\t\t\t\tmessage: 'Scrolled element into view' + (scrolledContainers > 0 ? ' (scrolled ' + scrolledContainers + ' nested container(s))' : '') + (isVisible ? '' : ' (element may still be partially obscured)')\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tconst scrollableParent = getScrollableAncestors(element)[0];\n\n\t\t\t\t\t\t\tif (scrollableParent) {\n\t\t\t\t\t\t\t\tconst beforeX = scrollableParent.scrollLeft;\n\t\t\t\t\t\t\t\tconst beforeY = scrollableParent.scrollTop;\n\t\t\t\t\t\t\t\tscrollableParent.scrollBy({ left: deltaX, top: deltaY, behavior: 'smooth' });\n\t\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 200));\n\t\t\t\t\t\t\t\tconst actualDeltaX = scrollableParent.scrollLeft - beforeX;\n\t\t\t\t\t\t\t\tconst actualDeltaY = scrollableParent.scrollTop - beforeY;\n\n\t\t\t\t\t\t\t\tconst containerRef = scrollableParent.getAttribute('data-cursor-ref');\n\t\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\t\t\taction: 'scrollContainer',\n\t\t\t\t\t\t\t\t\tref: ref,\n\t\t\t\t\t\t\t\t\tcontainerRef: containerRef || undefined,\n\t\t\t\t\t\t\t\t\tscrolled: { deltaX: actualDeltaX, deltaY: actualDeltaY },\n\t\t\t\t\t\t\t\t\tmessage: 'Scrolled container by (' + actualDeltaX + ', ' + actualDeltaY + ') pixels'\n\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\t\terror: 'Element ' + ref + ' is not inside a scrollable container.',\n\t\t\t\t\t\t\t\t\tsuggestion: 'Use scrollIntoView: true to scroll the element into view using the standard scrollIntoView method, or omit the ref to scroll the main page.'\n\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t} else {\n\t\t\t\t\t\tconst beforeX = window.scrollX;\n\t\t\t\t\t\tconst beforeY = window.scrollY;\n\t\t\t\t\t\twindow.scrollBy({ left: deltaX, top: deltaY, behavior: 'smooth' });\n\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 200));\n\t\t\t\t\t\tconst actualDeltaX = window.scrollX - beforeX;\n\t\t\t\t\t\tconst actualDeltaY = window.scrollY - beforeY;\n\n\t\t\t\t\t\tif (actualDeltaX === 0 && actualDeltaY === 0 && (deltaX !== 0 || deltaY !== 0)) {\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\t\taction: 'scroll',\n\t\t\t\t\t\t\t\twarning: 'Page may have reached scroll boundary',\n\t\t\t\t\t\t\t\tmessage: 'Attempted to scroll page, but no scroll occurred (may be at edge)'\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\taction: 'scroll',\n\t\t\t\t\t\t\tscrolled: { deltaX: actualDeltaX, deltaY: actualDeltaY },\n\t\t\t\t\t\t\tmessage: 'Scrolled page by (' + actualDeltaX + ', ' + actualDeltaY + ') pixels'\n\t\t\t\t\t\t};\n\t\t\t\t\t}\n\t\t\t\t})();\n\t\t\t`,
              c = et(await tt(l, n, t.headless, e), []);
            if (!c.success) return {
              content: [{
                type: "text",
                text: z(J(c.error || "Unknown scroll error", {
                  ref: t.ref
                }))
              }]
            };
            const d = ["### Action: scroll"];
            return d.push(`- ${c.message}`), c.scrolled && d.push(`- Actual scroll: (${c.scrolled.deltaX}px, ${c.scrolled.deltaY}px)`), c.warning && d.push(`- Warning: ${c.warning}`), lt({
              content: [{
                type: "text",
                text: d.join("\n")
              }, {
                type: "metadata",
                viewId: n
              }]
            }, n, t.take_screenshot_afterwards ?? !1, e);
          },
          async getBoundingBox(t, e) {
            const n = await rt(t.viewId, e);
            if (!n) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            try {
              await G("browser_get_bounding_box", n, e), await ot(n, t.headless, l, e);
              const r = W(t.ref),
                o = t.element || "",
                s = `\n\t\t\t\t\t${U}\n\t\t\t\t\t(function() {\n\t\t\t\t\t\tconst ref = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst expectedDescription = ${JSON.stringify(o)};\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tif (!element) {\n\t\t\t\t\t\t\treturn { success: false, error: 'Element not found: ' + ref + '. Take a snapshot to get updated refs.' };\n\t\t\t\t\t\t}\n\t\t\t\t\t\tassertDescriptionMatches(element, ref, expectedDescription);\n\t\t\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\t\t\tconst x = rect.left + window.scrollX;\n\t\t\t\t\t\tconst y = rect.top + window.scrollY;\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\tbox: {\n\t\t\t\t\t\t\t\tx,\n\t\t\t\t\t\t\t\ty,\n\t\t\t\t\t\t\t\twidth: rect.width,\n\t\t\t\t\t\t\t\theight: rect.height,\n\t\t\t\t\t\t\t\ttop: rect.top,\n\t\t\t\t\t\t\t\tleft: rect.left,\n\t\t\t\t\t\t\t\tright: rect.right,\n\t\t\t\t\t\t\t\tbottom: rect.bottom\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t})();\n\t\t\t\t`,
                i = et(await tt(s, n, t.headless, e), ["box"]).box;
              return {
                content: [{
                  type: "text",
                  text: `Bounding box: x=${Math.round(i.x)}, y=${Math.round(i.y)}, w=${Math.round(i.width)}, h=${Math.round(i.height)}`
                }, {
                  type: "metadata",
                  viewId: n
                }]
              };
            } catch (e) {
              return {
                content: [{
                  type: "text",
                  text: z(J(e instanceof Error ? e : new Error(String(e)), {
                    ref: t.ref,
                    action: "get_bounding_box"
                  }))
                }]
              };
            }
          },
          async highlight(t, e) {
            const n = await rt(t.viewId, e);
            if (!n) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            try {
              await G("browser_highlight", n, e), await ot(n, t.headless, l, e);
              const r = W(t.ref),
                o = t.element || "",
                s = t.durationMs ?? 2e3,
                i = `\n\t\t\t\t\t${U}\n\t\t\t\t\t(function() {\n\t\t\t\t\t\tconst ref = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst expectedDescription = ${JSON.stringify(o)};\n\t\t\t\t\t\tconst durationMs = ${s};\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tif (!element) {\n\t\t\t\t\t\t\treturn { success: false, error: 'Element not found: ' + ref + '. Take a snapshot to get updated refs.' };\n\t\t\t\t\t\t}\n\t\t\t\t\t\tassertDescriptionMatches(element, ref, expectedDescription);\n\n\t\t\t\t\t\tconst styleId = 'cursor-highlight-style';\n\t\t\t\t\t\tif (!document.getElementById(styleId)) {\n\t\t\t\t\t\t\tconst style = document.createElement('style');\n\t\t\t\t\t\t\tstyle.id = styleId;\n\t\t\t\t\t\t\tstyle.textContent = '.cursor-highlighted { outline: 2px solid #ff6a00; box-shadow: 0 0 0 2px rgba(255, 106, 0, 0.4); }';\n\t\t\t\t\t\t\tdocument.head.appendChild(style);\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\telement.classList.add('cursor-highlighted');\n\t\t\t\t\t\tsetTimeout(() => {\n\t\t\t\t\t\t\telement.classList.remove('cursor-highlighted');\n\t\t\t\t\t\t}, durationMs);\n\n\t\t\t\t\t\treturn { success: true, durationMs };\n\t\t\t\t\t})();\n\t\t\t\t`;
              return {
                content: [{
                  type: "text",
                  text: `Highlighted element for ${et(await tt(i, n, t.headless, e), ["durationMs"]).durationMs}ms`
                }, {
                  type: "metadata",
                  viewId: n
                }]
              };
            } catch (e) {
              return {
                content: [{
                  type: "text",
                  text: z(J(e instanceof Error ? e : new Error(String(e)), {
                    ref: t.ref,
                    action: "highlight"
                  }))
                }]
              };
            }
          },
          async lock(t, e) {
            const n = await rt(t.viewId, e);
            if (!n) return {
              content: [{
                type: "text",
                text: "No browser tab available. Please navigate to a page first."
              }]
            };
            const r = "unlock" === t.action,
              s = await o.commands.executeCommand("cursor.browserView.setLocked", n, !r, {
                ownerAgentId: e?.ownerAgentId
              });
            return s?.success ? {
              content: [{
                type: "text",
                text: r ? "Browser unlocked." : "Browser locked."
              }, await at(n, void 0, e)]
            } : {
              content: [{
                type: "text",
                text: r ? "Failed to unlock browser." : "Failed to lock browser."
              }]
            };
          }
        };
      }(t)