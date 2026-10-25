i = {
        click: async (t, e) => mt({
          ...t,
          retryWithOffset: !1,
          actionType: "click"
        }, tt, e),
        safeClick: async (t, e) => mt(t, tt, e),
        mouseClickXY: async (t, e) => ht(t, tt, e),
        hover: async (t, e) => gt({
          ...t,
          actionType: "hover"
        }, tt, e),
        hoverAndWait: async (t, e) => gt(t, tt, e),
        async drag(t, e) {
          const n = await rt(t.viewId, e);
          if (!n) return {
            content: [{
              type: "text",
              text: "No browser tab available. Please navigate to a page first."
            }]
          };
          try {
            await G("browser_drag", n, e), await ot(n, t.headless, l, e);
            const r = W(t.sourceRef),
              o = t.targetRef ? W(t.targetRef) : void 0;
            if (!o && (void 0 === t.targetX || void 0 === t.targetY)) return {
              content: [{
                type: "text",
                text: "Error: Either targetRef or both targetX and targetY must be provided for drag operation.\n\nSuggestion: Specify where to drop the element using targetRef (for element-to-element drag) or targetX/targetY coordinates."
              }]
            };
            const s = `\n\t\t\t\t\t(async function() {\n\t\t\t\t\t\t${U}\n\n\t\t\t\t\t\tconst sourceRef = ${JSON.stringify(r)};\n\t\t\t\t\t\tconst targetRef = ${JSON.stringify(o)};\n\t\t\t\t\t\tconst targetX = ${t.targetX ?? "null"};\n\t\t\t\t\t\tconst targetY = ${t.targetY ?? "null"};\n\n\t\t\t\t\t\tconst { element: sourceElement } = findElementByRef(sourceRef);\n\t\t\t\t\t\tif (!sourceElement) {\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\terror: 'Source element not found: ' + sourceRef + '. Take a snapshot to get updated refs.',\n\t\t\t\t\t\t\t\tsuggestion: 'The source element reference may be stale. Take a new snapshot to get current element refs.'\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst sourceStyle = window.getComputedStyle(sourceElement);\n\t\t\t\t\t\tconst isDraggable = sourceElement.draggable || sourceElement.getAttribute('draggable') === 'true';\n\t\t\t\t\t\tif (!isDraggable && sourceStyle.cursor !== 'grab' && sourceStyle.cursor !== 'move') {\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\terror: 'Source element ' + sourceRef + ' does not appear to be draggable. It lacks the draggable attribute.',\n\t\t\t\t\t\t\t\tsuggestion: 'Verify the element is meant to be dragged. Check if it has draggable="true" attribute or is part of a drag-and-drop library that uses different mechanisms.'\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tlet targetElement = null;\n\t\t\t\t\t\tif (targetRef) {\n\t\t\t\t\t\t\tconst targetResult = findElementByRef(targetRef);\n\t\t\t\t\t\t\ttargetElement = targetResult.element;\n\t\t\t\t\t\t\tif (!targetElement) {\n\t\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\t\terror: 'Target element not found: ' + targetRef + '. Take a snapshot to get updated refs.',\n\t\t\t\t\t\t\t\t\tsuggestion: 'The target element reference may be stale. Take a new snapshot to get current element refs.'\n\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\tconst sourceRect = sourceElement.getBoundingClientRect();\n\t\t\t\t\t\tconst startX = Math.round(sourceRect.left + sourceRect.width / 2);\n\t\t\t\t\t\tconst startY = Math.round(sourceRect.top + sourceRect.height / 2);\n\n\t\t\t\t\t\tlet dropX, dropY;\n\t\t\t\t\t\tif (targetElement) {\n\t\t\t\t\t\t\tconst targetRect = targetElement.getBoundingClientRect();\n\t\t\t\t\t\t\tdropX = Math.round(targetRect.left + targetRect.width / 2);\n\t\t\t\t\t\t\tdropY = Math.round(targetRect.top + targetRect.height / 2);\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tdropX = targetX;\n\t\t\t\t\t\t\tdropY = targetY;\n\t\t\t\t\t\t}\n\n\t\t\t\t\t\ttry {\n\t\t\t\t\t\t\tconst dataTransfer = new DataTransfer();\n\t\t\t\t\t\t\tdataTransfer.effectAllowed = 'all';\n\n\t\t\t\t\t\t\tconst pointerOpts = {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tview: window,\n\t\t\t\t\t\t\t\tpointerId: 1,\n\t\t\t\t\t\t\t\tpointerType: 'mouse',\n\t\t\t\t\t\t\t\tisPrimary: true,\n\t\t\t\t\t\t\t\tbutton: 0,\n\t\t\t\t\t\t\t\tbuttons: 1\n\t\t\t\t\t\t\t};\n\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new PointerEvent('pointerover', { ...pointerOpts, clientX: startX, clientY: startY }));\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new PointerEvent('pointerenter', { ...pointerOpts, clientX: startX, clientY: startY, bubbles: false }));\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, clientX: startX, clientY: startY }));\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false, clientX: startX, clientY: startY }));\n\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new PointerEvent('pointerdown', { ...pointerOpts, clientX: startX, clientY: startY }));\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, clientX: startX, clientY: startY, button: 0 }));\n\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 50));\n\n\t\t\t\t\t\t\tconst dragStartEvent = new DragEvent('dragstart', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tclientX: startX,\n\t\t\t\t\t\t\t\tclientY: startY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\tconst dragStarted = sourceElement.dispatchEvent(dragStartEvent);\n\n\t\t\t\t\t\t\tif (!dragStarted) {\n\t\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\t\terror: 'Drag start was prevented by the page.',\n\t\t\t\t\t\t\t\t\tsuggestion: 'The page may have event handlers preventing drag. Try using browser_evaluate to trigger the drag programmatically.'\n\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new DragEvent('drag', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tclientX: startX,\n\t\t\t\t\t\t\t\tclientY: startY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t}));\n\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 50));\n\n\t\t\t\t\t\t\tconst dropTarget = targetElement || document.elementFromPoint(dropX, dropY);\n\t\t\t\t\t\t\tif (!dropTarget) {\n\t\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\t\terror: 'No element found at drop coordinates (' + dropX + ', ' + dropY + ').',\n\t\t\t\t\t\t\t\t\tsuggestion: 'Verify the target coordinates are within the viewport and point to a valid drop zone.'\n\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t}\n\n\t\t\t\t\t\t\tdropTarget.dispatchEvent(new DragEvent('dragenter', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tclientX: dropX,\n\t\t\t\t\t\t\t\tclientY: dropY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t}));\n\n\t\t\t\t\t\t\tconst dragOverEvent = new DragEvent('dragover', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tclientX: dropX,\n\t\t\t\t\t\t\t\tclientY: dropY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\tdropTarget.dispatchEvent(dragOverEvent);\n\n\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 50));\n\n\t\t\t\t\t\t\tconst dropEvent = new DragEvent('drop', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: true,\n\t\t\t\t\t\t\t\tclientX: dropX,\n\t\t\t\t\t\t\t\tclientY: dropY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\tconst dropAccepted = dropTarget.dispatchEvent(dropEvent);\n\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new DragEvent('dragend', {\n\t\t\t\t\t\t\t\tbubbles: true,\n\t\t\t\t\t\t\t\tcancelable: false,\n\t\t\t\t\t\t\t\tclientX: dropX,\n\t\t\t\t\t\t\t\tclientY: dropY,\n\t\t\t\t\t\t\t\tdataTransfer: dataTransfer\n\t\t\t\t\t\t\t}));\n\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new PointerEvent('pointerup', { ...pointerOpts, clientX: dropX, clientY: dropY }));\n\t\t\t\t\t\t\tsourceElement.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: dropX, clientY: dropY }));\n\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: true,\n\t\t\t\t\t\t\t\taction: 'drag',\n\t\t\t\t\t\t\t\tsource: sourceRef,\n\t\t\t\t\t\t\t\ttarget: targetRef || ('(' + dropX + ', ' + dropY + ')'),\n\t\t\t\t\t\t\t\tdropAccepted: dropAccepted,\n\t\t\t\t\t\t\t\tmessage: 'Drag completed from ' + sourceRef + ' to ' + (targetRef || 'coordinates (' + dropX + ', ' + dropY + ')') + (dropAccepted ? '' : ' (drop may not have been accepted by target)')\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t} catch (err) {\n\t\t\t\t\t\t\treturn {\n\t\t\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\t\t\terror: 'Drag operation failed: ' + (err instanceof Error ? err.message : String(err)),\n\t\t\t\t\t\t\t\tsuggestion: 'The drag-and-drop may use a library (like react-dnd or sortablejs) that requires specific event sequences. Try using browser_evaluate to interact with the library directly.'\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t}\n\t\t\t\t\t})();\n\t\t\t\t`,
              i = et(await tt(s, n, t.headless, e), []);
            return i.success ? lt({
              content: [{
                type: "text",
                text: `### Action: drag\n- ${i.message}\n- Source: ${i.source}\n- Target: ${i.target}`
              }, {
                type: "metadata",
                viewId: n
              }]
            }, n, t.take_screenshot_afterwards ?? !1, e) : {
              content: [{
                type: "text",
                text: `Error: ${i.error || "Unknown drag error"}\n\nSuggestion: ${i.suggestion || "Take a snapshot to verify the elements are draggable."}\n\nRecovery action: browser_snapshot`
              }]
            };
          } catch (e) {
            return {
              content: [{
                type: "text",
                text: z(J(e instanceof Error ? e : new Error(String(e)), {
                  ref: t.sourceRef,
                  action: "drag"
                }))
              }]
            };
          }
        }
      }