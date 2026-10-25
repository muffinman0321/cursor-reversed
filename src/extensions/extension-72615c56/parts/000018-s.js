s = {
        async type(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          try {
            await G("browser_type", n, e), await ot(n, t.headless, l, e);
            const r = W(t.ref),
              o = t.element || "",
              s = `\n\t\t\t\t\t${U}\n\t\t\t\t\t${l}\n\t\t\t\t\t${ct}\n\t\t\t\t\t(async function() {\n\t\t\t\t\t\tconst ref = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst expectedDescription = ${JSON.stringify(o)};\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tvalidateElementForInteraction(element, ref, 'type', expectedDescription);\n\n\t\t\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\t\t\tconst scrollPadding = 50;\n\t\t\t\t\t\tconst needsScroll = rect.top < scrollPadding || rect.left < scrollPadding ||\n\t\t\t\t\t\t\trect.bottom > window.innerHeight - scrollPadding || rect.right > window.innerWidth - scrollPadding;\n\t\t\t\t\t\tif (needsScroll) {\n\t\t\t\t\t\t\telement.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 300));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst tagName = element.tagName.toUpperCase();\n\t\t\t\t\t\tconst isContentEditable = element.isContentEditable;\n\n\t\t\t\t\t\tconst valueBefore = isContentEditable ? element.textContent : element.value;\n\n\t\t\t\t\t\tconst previousActiveElement = document.activeElement;\n\t\t\t\t\t\tif (previousActiveElement && previousActiveElement !== element && previousActiveElement !== document.body) {\n\t\t\t\t\t\t\tif (typeof previousActiveElement.blur === 'function') {\n\t\t\t\t\t\t\t\tpreviousActiveElement.blur();\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\telement.focus();\n\n\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 0));\n\n\t\t\t\t\t\tif (document.activeElement !== element) {\n\t\t\t\t\t\t\telement.click();\n\t\t\t\t\t\t\telement.focus();\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 0));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (document.activeElement !== element) {\n\t\t\t\t\t\t\tconst elementTag = element.tagName?.toLowerCase() || 'element';\n\t\t\t\t\t\t\tconst focusBlockers = [];\n\n\t\t\t\t\t\t\tconst style = window.getComputedStyle(element);\n\t\t\t\t\t\t\tif (element.tabIndex < 0) focusBlockers.push('negative tabindex');\n\t\t\t\t\t\t\tif (style.display === 'none') focusBlockers.push('display: none');\n\t\t\t\t\t\t\tif (style.visibility === 'hidden') focusBlockers.push('visibility: hidden');\n\t\t\t\t\t\t\tif (element.disabled) focusBlockers.push('disabled attribute');\n\n\t\t\t\t\t\t\tconst hitCheck = document.elementFromPoint(\n\t\t\t\t\t\t\t\trect.left + rect.width / 2,\n\t\t\t\t\t\t\t\trect.top + rect.height / 2\n\t\t\t\t\t\t\t);\n\t\t\t\t\t\t\tif (hitCheck && hitCheck !== element && !element.contains(hitCheck)) {\n\t\t\t\t\t\t\t\tconst hitPreview = hitCheck.tagName?.toLowerCase() + (hitCheck.getAttribute('data-cursor-ref') ? ' (ref: ' + hitCheck.getAttribute('data-cursor-ref') + ')' : '');\n\t\t\t\t\t\t\t\tfocusBlockers.push('another element at position: ' + hitPreview);\n\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\tconst reason = focusBlockers.length > 0\n\t\t\t\t\t\t\t\t? ' Possible reasons: ' + focusBlockers.join(', ') + '.'\n\t\t\t\t\t\t\t\t: ' The element may not be focusable, or another element may be intercepting focus.';\n\t\t\t\t\t\t\tthrow new Error('Failed to focus ' + elementTag + ' ' + ref + '.' + reason + ' Try taking a fresh snapshot to verify the element state.');\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst text = ${JSON.stringify(t.text)};\n\t\t\t\t\t\tconst clearFirst = ${JSON.stringify(t.clear)} || false;\n\t\t\t\t\t\tconst slowly = ${JSON.stringify(t.slowly)} || false;\n\t\t\t\t\t\tconst submit = ${JSON.stringify(t.submit)} || false;\n\n\t\t\t\t\t\tfunction dispatchInputEvent(el) {\n\t\t\t\t\t\t\tconst inputEvent = new InputEvent('input', { bubbles: true, cancelable: true, inputType: 'insertText', data: text });\n\t\t\t\t\t\t\tel.dispatchEvent(inputEvent);\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (clearFirst) {\n\t\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\t\telement.textContent = '';\n\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\tsetNativeValue(element, '');\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\telement.dispatchEvent(new Event('input', { bubbles: true }));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (slowly) {\n\t\t\t\t\t\t\tconst delay = 50;\n\t\t\t\t\t\t\tconst existingValue = clearFirst ? '' : (isContentEditable ? (element.textContent || '') : (element.value || ''));\n\t\t\t\t\t\t\tfor (let i = 0; i < text.length; i++) {\n\t\t\t\t\t\t\t\tconst char = text[i];\n\t\t\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\t\t\tconst selection = window.getSelection();\n\t\t\t\t\t\t\t\t\tconst range = document.createRange();\n\t\t\t\t\t\t\t\t\trange.selectNodeContents(element);\n\t\t\t\t\t\t\t\t\trange.collapse(false);\n\t\t\t\t\t\t\t\t\tselection.removeAllRanges();\n\t\t\t\t\t\t\t\t\tselection.addRange(range);\n\t\t\t\t\t\t\t\t\tdocument.execCommand('insertText', false, char);\n\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\tsetNativeValue(element, existingValue + text.substring(0, i + 1));\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\telement.dispatchEvent(new KeyboardEvent('keydown', { key: char, bubbles: true, cancelable: true }));\n\t\t\t\t\t\t\t\tdispatchInputEvent(element);\n\t\t\t\t\t\t\t\telement.dispatchEvent(new KeyboardEvent('keyup', { key: char, bubbles: true, cancelable: true }));\n\t\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, delay));\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\t\tconst existingContent = clearFirst ? '' : (element.textContent || '');\n\t\t\t\t\t\t\t\telement.textContent = existingContent + text;\n\t\t\t\t\t\t\t\telement.dispatchEvent(new Event('input', { bubbles: true }));\n\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\tconst existingValue = clearFirst ? '' : (element.value || '');\n\t\t\t\t\t\t\t\tsetNativeValue(element, existingValue + text);\n\t\t\t\t\t\t\t\tdispatchInputEvent(element);\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\telement.dispatchEvent(new Event('change', { bubbles: true }));\n\n\t\t\t\t\t\tif (submit) {\n\t\t\t\t\t\t\telement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, code: 'Enter', which: 13, bubbles: true, cancelable: true }));\n\t\t\t\t\t\t\telement.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', keyCode: 13, code: 'Enter', which: 13, bubbles: true, cancelable: true }));\n\t\t\t\t\t\t\telement.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', keyCode: 13, code: 'Enter', which: 13, bubbles: true, cancelable: true }));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst valueAfter = isContentEditable ? element.textContent : element.value;\n\t\t\t\t\t\tconst valueChanged = valueBefore !== valueAfter;\n\t\t\t\t\t\tconst valueMatchesExpected = isContentEditable\n\t\t\t\t\t\t\t? (element.textContent || '').includes(text)\n\t\t\t\t\t\t\t: element.value === text || element.value.endsWith(text);\n\n\t\t\t\t\t\tconst maxLength = element.maxLength;\n\t\t\t\t\t\tconst hasMaxLength = maxLength > 0 && maxLength !== 2147483647;\n\t\t\t\t\t\tconst exceedsMaxLength = hasMaxLength && (valueAfter?.length || 0) > maxLength;\n\n\t\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\tslowly,\n\t\t\t\t\t\t\tsubmitted: submit,\n\t\t\t\t\t\t\ttextLength: text.length,\n\t\t\t\t\t\t\tvalueChanged,\n\t\t\t\t\t\t\tvalueMatchesExpected,\n\t\t\t\t\t\t\tactualValue: valueAfter ? String(valueAfter).substring(0, 100) : '',\n\t\t\t\t\t\t\tmaxLength: hasMaxLength ? maxLength : null,\n\t\t\t\t\t\t\texceedsMaxLength,\n\t\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t})();\n\t\t\t\t`,
              i = await tt(s, n, t.headless, e),
              a = [];
            return a.push(`- Characters typed: ${i.textLength}`), a.push("- Typing mode: " + (i.slowly ? "slow (character-by-character)" : "fast")), t.clear && a.push("- Cleared existing content: yes"), i.submitted && a.push("- Form submitted: yes (Enter key pressed)"), i.valueChanged || a.push("- WARNING: Value did not change after typing"), !i.valueMatchesExpected && i.valueChanged && a.push(`- Note: Final value differs from input (actual: "${i.actualValue}")`), i.exceedsMaxLength && null !== i.maxLength && a.push(`- Note: Input exceeds maxlength attribute (${i.maxLength}). Browser automation bypasses maxlength validation. Server-side validation may still reject this value.`), j.set(n, Date.now()), lt(await nt({
              action: "type",
              detailLines: a,
              pageState: i.pageState,
              viewId: n,
              context: e
            }), n, t.take_screenshot_afterwards ?? !1, e);
          } catch (e) {
            return {
              content: [{
                type: "text",
                text: z(J(e instanceof Error ? e : new Error(String(e)), {
                  ref: t.ref,
                  action: "type"
                }))
              }]
            };
          }
        },
        async fill(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          try {
            await G("browser_fill", n, e), await ot(n, t.headless, l, e);
            const r = W(t.ref),
              o = t.element || "",
              s = `\n\t\t\t\t\t${U}\n\t\t\t\t\t${l}\n\t\t\t\t\t${ct}\n\t\t\t\t\t(async function() {\n\t\t\t\t\t\tconst ref = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst expectedDescription = ${JSON.stringify(o)};\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tvalidateElementForInteraction(element, ref, 'fill', expectedDescription);\n\n\t\t\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\t\t\tconst scrollPadding = 50;\n\t\t\t\t\t\tconst needsScroll = rect.top < scrollPadding || rect.left < scrollPadding ||\n\t\t\t\t\t\t\trect.bottom > window.innerHeight - scrollPadding || rect.right > window.innerWidth - scrollPadding;\n\t\t\t\t\t\tif (needsScroll) {\n\t\t\t\t\t\t\telement.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 300));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst tagName = element.tagName.toUpperCase();\n\t\t\t\t\t\tconst isContentEditable = element.isContentEditable;\n\n\t\t\t\t\t\tconst previousActiveElement = document.activeElement;\n\t\t\t\t\t\tif (previousActiveElement && previousActiveElement !== element && previousActiveElement !== document.body) {\n\t\t\t\t\t\t\tif (typeof previousActiveElement.blur === 'function') {\n\t\t\t\t\t\t\t\tpreviousActiveElement.blur();\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\telement.focus();\n\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 0));\n\n\t\t\t\t\t\tif (document.activeElement !== element) {\n\t\t\t\t\t\t\telement.click();\n\t\t\t\t\t\t\telement.focus();\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 0));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst value = ${JSON.stringify(t.value)};\n\n\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\telement.textContent = '';\n\t\t\t\t\t\t\telement.textContent = value;\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tsetNativeValue(element, '');\n\t\t\t\t\t\t\tsetNativeValue(element, value);\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\telement.dispatchEvent(new Event('input', { bubbles: true }));\n\t\t\t\t\t\telement.dispatchEvent(new Event('change', { bubbles: true }));\n\n\t\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\tvalue: value,\n\t\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t})();\n\t\t\t\t`,
              i = await tt(s, n, t.headless, e);
            return j.set(n, Date.now()), lt(await nt({
              action: "fill",
              detailLines: [`- Filled with value: "${i.value.substring(0, 50)}${i.value.length > 50 ? "..." : ""}"`],
              pageState: i.pageState,
              viewId: n,
              context: e
            }), n, t.take_screenshot_afterwards ?? !1, e);
          } catch (e) {
            return {
              content: [{
                type: "text",
                text: z(J(e instanceof Error ? e : new Error(String(e)), {
                  ref: t.ref,
                  action: "fill"
                }))
              }]
            };
          }
        },
        async fillForm(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          if (!t.fields || !Array.isArray(t.fields)) return {
            content: [{
              type: "text",
              text: 'Error: Missing required "fields" parameter.\n\nThe browser_fill_form tool requires a "fields" array containing the fields to fill.\n\nExample usage:\n{ fields: [{ ref: "e123", value: "John Doe" }, { ref: "e456", value: "john@example.com" }] }\n\nEach field should have a "ref" (element reference) and "value" (text to fill).'
            }]
          };
          if (0 === t.fields.length) return {
            content: [{
              type: "text",
              text: 'Error: Empty "fields" array provided.\n\nProvide at least one field to fill. Take a snapshot to identify the form fields and their refs.'
            }]
          };
          try {
            await G("browser_fill_form", n, e), await ot(n, t.headless, l, e);
            const r = t.fields.map(t => ({
                ref: W(t.ref),
                value: t.value,
                element: t.element || "",
                clear: t.clear
              })),
              o = `\n\t\t\t\t\t${U}\n\t\t\t\t\t${l}\n\t\t\t\t\t${ct}\n\t\t\t\t\t(async function() {\n\t\t\t\t\t\tconst fields = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst filled = [];\n\t\t\t\t\t\tconst failed = [];\n\n\t\t\t\t\t\tfor (const field of fields) {\n\t\t\t\t\t\t\tconst ref = field.ref;\n\t\t\t\t\t\t\tconst expectedDescription = field.element || '';\n\t\t\t\t\t\t\ttry {\n\t\t\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\t\t\tvalidateElementForInteraction(element, ref, 'fill', expectedDescription);\n\n\t\t\t\t\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\t\t\t\t\tconst scrollPadding = 50;\n\t\t\t\t\t\t\t\tconst needsScroll = rect.top < scrollPadding || rect.left < scrollPadding ||\n\t\t\t\t\t\t\t\t\trect.bottom > window.innerHeight - scrollPadding || rect.right > window.innerWidth - scrollPadding;\n\t\t\t\t\t\t\t\tif (needsScroll) {\n\t\t\t\t\t\t\t\t\telement.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });\n\t\t\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 300));\n\t\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\t\tconst isContentEditable = element.isContentEditable;\n\t\t\t\t\t\t\t\tconst clearFirst = field.clear !== undefined ? field.clear : true;\n\t\t\t\t\t\t\t\tconst value = String(field.value);\n\n\t\t\t\t\t\t\t\tif (clearFirst) {\n\t\t\t\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\t\t\t\telement.textContent = '';\n\t\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\t\tsetNativeValue(element, '');\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\t\tif (isContentEditable) {\n\t\t\t\t\t\t\t\t\tconst existingContent = clearFirst ? '' : (element.textContent || '');\n\t\t\t\t\t\t\t\t\telement.textContent = existingContent + value;\n\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\tconst existingValue = clearFirst ? '' : (element.value || '');\n\t\t\t\t\t\t\t\t\tsetNativeValue(element, existingValue + value);\n\t\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\t\telement.dispatchEvent(new Event('input', { bubbles: true }));\n\t\t\t\t\t\t\t\telement.dispatchEvent(new Event('change', { bubbles: true }));\n\n\t\t\t\t\t\t\t\tconst preview = value.length > 60 ? value.substring(0, 60) + '...' : value;\n\t\t\t\t\t\t\t\tfilled.push({ ref, valuePreview: preview });\n\t\t\t\t\t\t\t} catch (err) {\n\t\t\t\t\t\t\t\tconst message = err instanceof Error ? err.message : String(err);\n\t\t\t\t\t\t\t\tfailed.push({ ref, error: message });\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: failed.length === 0,\n\t\t\t\t\t\t\tfilled,\n\t\t\t\t\t\t\tfailed,\n\t\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t})();\n\t\t\t\t`,
              s = et(await tt(o, n, t.headless, e), ["filled", "failed", "pageState"]),
              i = [];
            if (i.push(`- Fields filled: ${s.filled.length}`), s.failed.length > 0) {
              i.push(`- Fields failed: ${s.failed.length}`);
              const t = s.failed.slice(0, 5).map(t => `${t.ref}: ${t.error}`);
              i.push(`- Failed refs: ${t.join("; ")}`);
            }
            return j.set(n, Date.now()), lt(await nt({
              action: "fill_form",
              detailLines: i,
              pageState: s.pageState,
              viewId: n,
              context: e
            }), n, t.take_screenshot_afterwards ?? !1, e);
          } catch (t) {
            return {
              content: [{
                type: "text",
                text: z(J(t instanceof Error ? t : new Error(String(t)), {
                  action: "fill_form"
                }))
              }]
            };
          }
        },
        async selectOption(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          if (!t.values || !Array.isArray(t.values)) return {
            content: [{
              type: "text",
              text: 'Error: Missing required "values" parameter.\n\nThe browser_select_option tool requires a "values" array containing the option(s) to select.\n\nExample usage:\n- Single select: { ref: "e123", values: ["optionValue"] }\n- Multi-select: { ref: "e123", values: ["value1", "value2"] }\n\nValues can be option values or labels. Take a snapshot to see available options.'
            }]
          };
          if (0 === t.values.length) return {
            content: [{
              type: "text",
              text: 'Error: Empty "values" array provided.\n\nProvide at least one value to select. Take a snapshot to see available options for this select element.'
            }]
          };
          try {
            await G("browser_select_option", n, e), await ot(n, t.headless, l, e);
            const r = W(t.ref),
              o = `\n\t\t\t\t\t${U}\n\t\t\t\t\t${l}\n\t\t\t\t\t(async function() {\n\t\t\t\t\t\tconst ref = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst { element } = findElementByRef(ref);\n\t\t\t\t\t\tif (!element) throw new Error('Element not found: ' + ref + '. Take a snapshot to get updated refs.');\n\n\t\t\t\t\t\tconst selectElement = element;\n\t\t\t\t\t\tif (selectElement.tagName.toUpperCase() !== 'SELECT') {\n\t\t\t\t\t\t\tthrow new Error('Element ' + ref + ' is not a select element (found: ' + selectElement.tagName.toLowerCase() + ').');\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (selectElement.disabled) {\n\t\t\t\t\t\t\tthrow new Error('Select element ' + ref + ' is disabled and cannot be interacted with.');\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst rect = selectElement.getBoundingClientRect();\n\t\t\t\t\t\tconst scrollPadding = 50;\n\t\t\t\t\t\tconst needsScroll = rect.top < scrollPadding || rect.left < scrollPadding ||\n\t\t\t\t\t\t\trect.bottom > window.innerHeight - scrollPadding || rect.right > window.innerWidth - scrollPadding;\n\t\t\t\t\t\tif (needsScroll) {\n\t\t\t\t\t\t\tselectElement.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 300));\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tselectElement.focus();\n\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 0));\n\n\t\t\t\t\t\tconst values = ${JSON.stringify(t.values)};\n\n\t\t\t\t\t\tconst availableOptions = Array.from(selectElement.options).map(o => ({\n\t\t\t\t\t\t\tvalue: o.value,\n\t\t\t\t\t\t\tlabel: o.textContent?.trim() || o.label || '',\n\t\t\t\t\t\t\tdisabled: o.disabled\n\t\t\t\t\t\t}));\n\n\t\t\t\t\t\tif (values.length > 1 && !selectElement.multiple) {\n\t\t\t\t\t\t\tthrow new Error('Cannot select multiple values on a single-select dropdown. The select element does not have the "multiple" attribute. Use a single value instead, or interact with the correct multi-select element.');\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (!selectElement.multiple) {\n\t\t\t\t\t\t\tselectElement.value = '';\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tArray.from(selectElement.options).forEach(option => {\n\t\t\t\t\t\t\t\toption.selected = false;\n\t\t\t\t\t\t\t});\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst selectedValues = [];\n\t\t\t\t\t\tconst matchedBy = [];\n\t\t\t\t\t\tfor (const value of values) {\n\t\t\t\t\t\t\tlet optionFound = false;\n\t\t\t\t\t\t\tfor (const option of selectElement.options) {\n\t\t\t\t\t\t\t\tif (option.value === value) {\n\t\t\t\t\t\t\t\t\tif (option.disabled) {\n\t\t\t\t\t\t\t\t\t\tthrow new Error('Option "' + value + '" is disabled and cannot be selected.');\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\toption.selected = true;\n\t\t\t\t\t\t\t\t\tselectedValues.push(option.value);\n\t\t\t\t\t\t\t\t\tmatchedBy.push('value');\n\t\t\t\t\t\t\t\t\toptionFound = true;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tif (!optionFound) {\n\t\t\t\t\t\t\t\tfor (const option of selectElement.options) {\n\t\t\t\t\t\t\t\t\tconst labelText = (option.textContent?.trim() || option.label || '').toLowerCase();\n\t\t\t\t\t\t\t\t\tif (labelText === value.toLowerCase()) {\n\t\t\t\t\t\t\t\t\t\tif (option.disabled) {\n\t\t\t\t\t\t\t\t\t\t\tthrow new Error('Option with label "' + value + '" is disabled and cannot be selected.');\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\toption.selected = true;\n\t\t\t\t\t\t\t\t\t\tselectedValues.push(option.value);\n\t\t\t\t\t\t\t\t\t\tmatchedBy.push('label');\n\t\t\t\t\t\t\t\t\t\toptionFound = true;\n\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tif (!optionFound) {\n\t\t\t\t\t\t\t\tfor (const option of selectElement.options) {\n\t\t\t\t\t\t\t\t\tconst labelText = (option.textContent?.trim() || option.label || '').toLowerCase();\n\t\t\t\t\t\t\t\t\tif (labelText.includes(value.toLowerCase())) {\n\t\t\t\t\t\t\t\t\t\tif (option.disabled) {\n\t\t\t\t\t\t\t\t\t\t\tthrow new Error('Option containing "' + value + '" is disabled and cannot be selected.');\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\toption.selected = true;\n\t\t\t\t\t\t\t\t\t\tselectedValues.push(option.value);\n\t\t\t\t\t\t\t\t\t\tmatchedBy.push('partial label');\n\t\t\t\t\t\t\t\t\t\toptionFound = true;\n\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tif (!optionFound) {\n\t\t\t\t\t\t\t\tconst optionList = availableOptions.slice(0, 8).map(o =>\n\t\t\t\t\t\t\t\t\t'"' + o.label + '"' + (o.value !== o.label ? ' (value: ' + o.value + ')' : '') + (o.disabled ? ' [disabled]' : '')\n\t\t\t\t\t\t\t\t).join(', ');\n\t\t\t\t\t\t\t\tconst isMultiple = selectElement.multiple ? ' (multi-select)' : ' (single-select)';\n\t\t\t\t\t\t\t\tthrow new Error('Option "' + value + '" not found in select element' + isMultiple + '. Available options: ' + optionList + (availableOptions.length > 8 ? '...' : '') + '. Try using the exact option value or label.');\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tselectElement.dispatchEvent(new Event('input', { bubbles: true }));\n\t\t\t\t\t\tselectElement.dispatchEvent(new Event('change', { bubbles: true }));\n\n\t\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\tselectedValues,\n\t\t\t\t\t\t\tmatchedBy,\n\t\t\t\t\t\t\tavailableOptions: availableOptions.slice(0, 10),\n\t\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t})();\n\t\t\t\t`,
              s = et(await tt(o, n, t.headless, e), ["selectedValues", "matchedBy", "pageState"]),
              i = [];
            if (s.selectedValues.length > 0) {
              const t = s.selectedValues.map((t, e) => `${t} (matched by ${s.matchedBy[e] || "value"})`);
              i.push(`- Selected: ${t.join(", ")}`);
            } else i.push("- Selected values: (none)");
            return j.set(n, Date.now()), lt(await nt({
              action: "select_option",
              detailLines: i,
              pageState: s.pageState,
              viewId: n,
              context: e
            }), n, t.take_screenshot_afterwards ?? !1, e);
          } catch (e) {
            return {
              content: [{
                type: "text",
                text: z(J(e instanceof Error ? e : new Error(String(e)), {
                  ref: t.ref,
                  action: "selectOption"
                }))
              }]
            };
          }
        },
        async pressKey(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          await G("browser_press_key", n, e);
          const r = `\n\t\t\t\t(function() {\n\t\t\t\t\tconst keyInput = ${JSON.stringify(t.key)};\n\n\t\t\t\t\tconst keyCodeMap = {\n\t\t\t\t\t\t'PageDown': 34, 'PageUp': 33, 'End': 35, 'Home': 36,\n\t\t\t\t\t\t'ArrowLeft': 37, 'ArrowUp': 38, 'ArrowRight': 39, 'ArrowDown': 40,\n\t\t\t\t\t\t'Enter': 13, 'Escape': 27, 'Tab': 9, 'Backspace': 8, 'Delete': 46,\n\t\t\t\t\t\t'Space': 32, ' ': 32, 'F1': 112, 'F2': 113, 'F3': 114, 'F4': 115,\n\t\t\t\t\t\t'F5': 116, 'F6': 117, 'F7': 118, 'F8': 119, 'F9': 120, 'F10': 121,\n\t\t\t\t\t\t'F11': 122, 'F12': 123, 'Insert': 45, 'NumLock': 144, 'ScrollLock': 145,\n\t\t\t\t\t\t'Pause': 19, 'CapsLock': 20\n\t\t\t\t\t};\n\n\t\t\t\t\tconst codeMap = {\n\t\t\t\t\t\t'a': 'KeyA', 'b': 'KeyB', 'c': 'KeyC', 'd': 'KeyD', 'e': 'KeyE',\n\t\t\t\t\t\t'f': 'KeyF', 'g': 'KeyG', 'h': 'KeyH', 'i': 'KeyI', 'j': 'KeyJ',\n\t\t\t\t\t\t'k': 'KeyK', 'l': 'KeyL', 'm': 'KeyM', 'n': 'KeyN', 'o': 'KeyO',\n\t\t\t\t\t\t'p': 'KeyP', 'q': 'KeyQ', 'r': 'KeyR', 's': 'KeyS', 't': 'KeyT',\n\t\t\t\t\t\t'u': 'KeyU', 'v': 'KeyV', 'w': 'KeyW', 'x': 'KeyX', 'y': 'KeyY', 'z': 'KeyZ',\n\t\t\t\t\t\t'0': 'Digit0', '1': 'Digit1', '2': 'Digit2', '3': 'Digit3', '4': 'Digit4',\n\t\t\t\t\t\t'5': 'Digit5', '6': 'Digit6', '7': 'Digit7', '8': 'Digit8', '9': 'Digit9',\n\t\t\t\t\t\t' ': 'Space', 'Space': 'Space',\n\t\t\t\t\t\t'Enter': 'Enter', 'Tab': 'Tab', 'Escape': 'Escape', 'Backspace': 'Backspace',\n\t\t\t\t\t\t'Delete': 'Delete', 'Insert': 'Insert',\n\t\t\t\t\t\t'ArrowUp': 'ArrowUp', 'ArrowDown': 'ArrowDown', 'ArrowLeft': 'ArrowLeft', 'ArrowRight': 'ArrowRight',\n\t\t\t\t\t\t'Home': 'Home', 'End': 'End', 'PageUp': 'PageUp', 'PageDown': 'PageDown',\n\t\t\t\t\t\t'F1': 'F1', 'F2': 'F2', 'F3': 'F3', 'F4': 'F4', 'F5': 'F5', 'F6': 'F6',\n\t\t\t\t\t\t'F7': 'F7', 'F8': 'F8', 'F9': 'F9', 'F10': 'F10', 'F11': 'F11', 'F12': 'F12',\n\t\t\t\t\t\t'-': 'Minus', '=': 'Equal', '[': 'BracketLeft', ']': 'BracketRight',\n\t\t\t\t\t\t'\\\\': 'Backslash', ';': 'Semicolon', "'": 'Quote', ',': 'Comma',\n\t\t\t\t\t\t'.': 'Period', '/': 'Slash', '\`': 'Backquote'\n\t\t\t\t\t};\n\n\t\t\t\t\tconst scrollAmounts = {\n\t\t\t\t\t\t'PageDown': { x: 0, y: window.innerHeight * 0.8 },\n\t\t\t\t\t\t'PageUp': { x: 0, y: -window.innerHeight * 0.8 },\n\t\t\t\t\t\t'ArrowDown': { x: 0, y: 40 },\n\t\t\t\t\t\t'ArrowUp': { x: 0, y: -40 },\n\t\t\t\t\t\t'End': { x: 0, y: document.documentElement.scrollHeight - window.scrollY },\n\t\t\t\t\t\t'Home': { x: 0, y: -window.scrollY },\n\t\t\t\t\t\t'Space': { x: 0, y: window.innerHeight * 0.8 },\n\t\t\t\t\t\t' ': { x: 0, y: window.innerHeight * 0.8 },\n\t\t\t\t\t};\n\n\t\t\t\t\tconst modifierAliases = {\n\t\t\t\t\t\t'Control': ['Control', 'Ctrl', 'control', 'ctrl'],\n\t\t\t\t\t\t'Shift': ['Shift', 'shift'],\n\t\t\t\t\t\t'Alt': ['Alt', 'alt', 'Option', 'option'],\n\t\t\t\t\t\t'Meta': ['Meta', 'meta', 'Command', 'command', 'Cmd', 'cmd', 'Win', 'win']\n\t\t\t\t\t};\n\n\t\t\t\t\tfunction parseKeyCombo(input) {\n\t\t\t\t\t\tconst parts = input.split('+').map(p => p.trim());\n\t\t\t\t\t\tconst modifiers = { ctrlKey: false, shiftKey: false, altKey: false, metaKey: false };\n\t\t\t\t\t\tlet mainKey = '';\n\n\t\t\t\t\t\tfor (const part of parts) {\n\t\t\t\t\t\t\tlet isModifier = false;\n\t\t\t\t\t\t\tfor (const [mod, aliases] of Object.entries(modifierAliases)) {\n\t\t\t\t\t\t\t\tif (aliases.includes(part)) {\n\t\t\t\t\t\t\t\t\tif (mod === 'Control') modifiers.ctrlKey = true;\n\t\t\t\t\t\t\t\t\telse if (mod === 'Shift') modifiers.shiftKey = true;\n\t\t\t\t\t\t\t\t\telse if (mod === 'Alt') modifiers.altKey = true;\n\t\t\t\t\t\t\t\t\telse if (mod === 'Meta') modifiers.metaKey = true;\n\t\t\t\t\t\t\t\t\tisModifier = true;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tif (!isModifier) {\n\t\t\t\t\t\t\t\tmainKey = part;\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\treturn { modifiers, mainKey };\n\t\t\t\t\t}\n\n\t\t\t\t\tconst { modifiers, mainKey } = parseKeyCombo(keyInput);\n\t\t\t\t\tconst key = mainKey || keyInput;\n\n\t\t\t\t\tconst keyLower = key.toLowerCase();\n\t\t\t\t\tconst code = codeMap[key] || codeMap[keyLower] || (key.length === 1 ? 'Key' + key.toUpperCase() : key);\n\t\t\t\t\tconst keyCode = keyCodeMap[key] || (key.length === 1 ? key.toUpperCase().charCodeAt(0) : 0);\n\n\t\t\t\t\tconst activeElement = document.activeElement || document.body;\n\n\t\t\t\t\tconst scrollKeys = ['PageDown', 'PageUp', 'Home', 'End'];\n\t\t\t\t\tif (scrollKeys.includes(key) && !modifiers.ctrlKey && !modifiers.altKey && !modifiers.metaKey) {\n\t\t\t\t\t\tconst isScrollable = (el) => {\n\t\t\t\t\t\t\tif (!el || !(el instanceof HTMLElement)) return false;\n\t\t\t\t\t\t\tconst style = getComputedStyle(el);\n\t\t\t\t\t\t\tconst overflowY = style.overflowY;\n\t\t\t\t\t\t\treturn (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight;\n\t\t\t\t\t\t};\n\n\t\t\t\t\t\tlet scrollable = null;\n\t\t\t\t\t\tlet current = activeElement;\n\t\t\t\t\t\twhile (current && current !== document.body) {\n\t\t\t\t\t\t\tif (isScrollable(current)) {\n\t\t\t\t\t\t\t\tscrollable = current;\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tcurrent = current.parentElement;\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tif (!scrollable) {\n\t\t\t\t\t\t\tscrollable = document.scrollingElement || document.documentElement;\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst viewportHeight = scrollable.clientHeight;\n\n\t\t\t\t\t\tswitch (key) {\n\t\t\t\t\t\t\tcase 'PageDown':\n\t\t\t\t\t\t\t\tscrollable.scrollBy({ top: viewportHeight, behavior: 'instant' });\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\tcase 'PageUp':\n\t\t\t\t\t\t\t\tscrollable.scrollBy({ top: -viewportHeight, behavior: 'instant' });\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\tcase 'Home':\n\t\t\t\t\t\t\t\tscrollable.scrollTo({ top: 0, behavior: 'instant' });\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\tcase 'End':\n\t\t\t\t\t\t\t\tscrollable.scrollTo({ top: scrollable.scrollHeight, behavior: 'instant' });\n\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t}\n\t\t\t\t\t} else if (scrollAmounts[key] && !modifiers.ctrlKey && !modifiers.altKey && !modifiers.metaKey) {\n\t\t\t\t\t\twindow.scrollBy({ left: scrollAmounts[key].x, top: scrollAmounts[key].y, behavior: 'smooth' });\n\t\t\t\t\t}\n\n\t\t\t\t\tconst eventInit = {\n\t\t\t\t\t\tkey: key,\n\t\t\t\t\t\tcode: code,\n\t\t\t\t\t\tkeyCode: keyCode,\n\t\t\t\t\t\twhich: keyCode,\n\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\tctrlKey: modifiers.ctrlKey,\n\t\t\t\t\t\tshiftKey: modifiers.shiftKey,\n\t\t\t\t\t\taltKey: modifiers.altKey,\n\t\t\t\t\t\tmetaKey: modifiers.metaKey\n\t\t\t\t\t};\n\n\t\t\t\t\tactiveElement.dispatchEvent(new KeyboardEvent('keydown', eventInit));\n\n\t\t\t\t\tif (key.length === 1 && !modifiers.ctrlKey && !modifiers.altKey && !modifiers.metaKey) {\n\t\t\t\t\t\tactiveElement.dispatchEvent(new KeyboardEvent('keypress', eventInit));\n\n\t\t\t\t\t\tif (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable) {\n\t\t\t\t\t\t\tconst inputEvent = new InputEvent('beforeinput', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tinputType: 'insertText',\n\t\t\t\t\t\t\t\tdata: key\n\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\tactiveElement.dispatchEvent(inputEvent);\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\n\t\t\t\t\tactiveElement.dispatchEvent(new KeyboardEvent('keyup', eventInit));\n\n\t\t\t\t\tconst modifierStr = [\n\t\t\t\t\t\tmodifiers.ctrlKey ? 'Ctrl' : '',\n\t\t\t\t\t\tmodifiers.shiftKey ? 'Shift' : '',\n\t\t\t\t\t\tmodifiers.altKey ? 'Alt' : '',\n\t\t\t\t\t\tmodifiers.metaKey ? 'Meta' : ''\n\t\t\t\t\t].filter(Boolean).join('+');\n\n\t\t\t\t\treturn {\n\t\t\t\t\t\taction: 'press_key',\n\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\tkey: key,\n\t\t\t\t\t\tcode: code,\n\t\t\t\t\t\tmodifiers: modifierStr || 'none',\n\t\t\t\t\t\tfullCombo: modifierStr ? modifierStr + '+' + key : key\n\t\t\t\t\t};\n\t\t\t\t})();\n\t\t\t`,
            o = et(await tt(r, n, t.headless, e), ["key", "code", "fullCombo"]);
          return o.success ? lt({
            content: [{
              type: "text",
              text: `Successfully pressed key: ${o.fullCombo} (code: ${o.code})`
            }, {
              type: "metadata",
              viewId: n
            }]
          }, n, t.take_screenshot_afterwards ?? !1, e) : {
            content: [{
              type: "text",
              text: `Failed to press key: ${o.key}`
            }]
          };
        }
      }