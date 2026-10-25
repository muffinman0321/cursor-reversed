async function mt(t, e, n) {
    const r = t.actionType ?? "safeClick",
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
      await G("browser_click", o, n), await ot(o, t.headless, l, n);
      const s = W(t.ref),
        i = t.element || "",
        a = t.maxScrollAttempts ?? 5,
        c = t.retryOnStaleRef ?? !0,
        d = t.autoCloseDropdowns ?? !0,
        u = t.retryWithOffset ?? !0,
        p = `\n\t\t\t${U}\n\t\t\t${l}\n\t\t\t${ut}\n\t\t\t\nfunction isDropdownElement(el) {\n\tif (!el) return false;\n\tconst tag = el.tagName?.toLowerCase() || '';\n\tconst role = el.getAttribute?.('role') || '';\n\n\tconst dropdownRoles = ['listbox', 'menu', 'combobox', 'tree', 'grid'];\n\tconst dropdownClasses = ['dropdown', 'select-options', 'autocomplete', 'suggestions', 'popover', 'menu-list', 'option-list'];\n\n\tif (dropdownRoles.includes(role)) return true;\n\tif (tag === 'select' || tag === 'datalist') return true;\n\n\tconst ariaHaspopup = el.getAttribute?.('aria-haspopup');\n\tconst ariaExpanded = el.getAttribute?.('aria-expanded');\n\tif (ariaHaspopup && ariaHaspopup !== 'false') return true;\n\tif (ariaExpanded === 'true') return true;\n\n\tconst classList = el.className && typeof el.className === 'string' ? el.className.toLowerCase() : '';\n\tif (dropdownClasses.some(cls => classList.includes(cls))) return true;\n\n\tconst style = window.getComputedStyle(el);\n\tconst isAbsoluteOrFixed = style.position === 'absolute' || style.position === 'fixed';\n\tconst hasHighZIndex = parseInt(style.zIndex, 10) > 10;\n\tconst hasOptions = el.querySelectorAll('[role="option"], [role="menuitem"], option, li').length > 0;\n\n\tif (isAbsoluteOrFixed && hasHighZIndex && hasOptions) return true;\n\n\treturn false;\n}\n\nfunction findDropdownAncestor(el) {\n\tlet current = el;\n\twhile (current && current !== document.body) {\n\t\tif (isDropdownElement(current)) {\n\t\t\treturn current;\n\t\t}\n\t\tcurrent = current.parentElement;\n\t}\n\treturn null;\n}\n\nasync function attemptDropdownClose(dropdownEl) {\n\tconst result = {\n\t\tattempted: true,\n\t\tmethod: null,\n\t\tsuccess: false\n\t};\n\n\tdocument.body.dispatchEvent(new MouseEvent('click', {\n\t\tbubbles: true,\n\t\tcancelable: true,\n\t\tview: window,\n\t\tclientX: 0,\n\t\tclientY: 0\n\t}));\n\tresult.method = 'click-body';\n\n\tawait new Promise(r => setTimeout(r, 100));\n\n\tconst style = window.getComputedStyle(dropdownEl);\n\tif (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {\n\t\tresult.success = true;\n\t\treturn result;\n\t}\n\n\tdocument.dispatchEvent(new KeyboardEvent('keydown', {\n\t\tkey: 'Escape',\n\t\tcode: 'Escape',\n\t\tkeyCode: 27,\n\t\tbubbles: true,\n\t\tcancelable: true\n\t}));\n\tresult.method = 'press-escape';\n\n\tawait new Promise(r => setTimeout(r, 100));\n\n\tconst styleAfterEsc = window.getComputedStyle(dropdownEl);\n\tif (styleAfterEsc.display === 'none' || styleAfterEsc.visibility === 'hidden' || parseFloat(styleAfterEsc.opacity) === 0) {\n\t\tresult.success = true;\n\t}\n\n\treturn result;\n}\n\n\t\t\t\nfunction getBlockingElementInfo(hitElement, targetElement) {\n\tif (!hitElement) {\n\t\treturn null;\n\t}\n\n\tconst tag = hitElement.tagName?.toLowerCase() || '';\n\tconst id = hitElement.id || null;\n\tconst classes = hitElement.className && typeof hitElement.className === 'string'\n\t\t? hitElement.className.trim().split(/\\s+/).filter(Boolean)\n\t\t: [];\n\tconst role = hitElement.getAttribute?.('role') || null;\n\tconst rect = hitElement.getBoundingClientRect();\n\tconst ref = hitElement.getAttribute?.('data-cursor-ref') || null;\n\n\tconst nonInteractiveTags = ['p', 'span', 'div', 'label', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'caption', 'figcaption', 'legend', 'small', 'strong', 'em', 'b', 'i', 'u', 'mark', 'del', 'ins', 'sub', 'sup', 'code', 'pre', 'blockquote', 'cite', 'q', 'abbr', 'address', 'time'];\n\tconst interactiveRoles = ['button', 'link', 'checkbox', 'radio', 'textbox', 'combobox', 'listbox', 'menuitem', 'tab', 'switch', 'slider', 'spinbutton', 'option'];\n\tconst dropdownRoles = ['listbox', 'menu', 'combobox', 'tree', 'grid'];\n\n\tconst isNonInteractive = (\n\t\tnonInteractiveTags.includes(tag) &&\n\t\t!role &&\n\t\t!hitElement.onclick &&\n\t\t!hitElement.hasAttribute('tabindex') &&\n\t\thitElement.getAttribute('contenteditable') !== 'true'\n\t);\n\n\tconst isInteractiveByRole = role && interactiveRoles.includes(role);\n\tconst isInteractiveByTag = ['a', 'button', 'input', 'select', 'textarea', 'summary'].includes(tag);\n\n\tconst dropdownAncestor = findDropdownAncestor ? findDropdownAncestor(hitElement) : null;\n\tconst isDropdownOption = role === 'option' || role === 'menuitem' || tag === 'option' ||\n\t\t(dropdownAncestor && dropdownAncestor !== hitElement);\n\n\tconst info = {\n\t\ttag,\n\t\tid,\n\t\tclasses,\n\t\trole,\n\t\tref,\n\t\tisNonInteractiveText: isNonInteractive && !isInteractiveByRole && !isInteractiveByTag,\n\t\tisDropdownOption: isDropdownOption,\n\t\tdropdownAncestorRef: dropdownAncestor ? (dropdownAncestor.getAttribute?.('data-cursor-ref') || null) : null,\n\t\tboundingBox: {\n\t\t\ttop: Math.round(rect.top),\n\t\t\tleft: Math.round(rect.left),\n\t\t\twidth: Math.round(rect.width),\n\t\t\theight: Math.round(rect.height),\n\t\t\tbottom: Math.round(rect.bottom),\n\t\t\tright: Math.round(rect.right)\n\t\t}\n\t};\n\n\tif (tag === 'iframe') {\n\t\tinfo.iframe = getIframeInfo(hitElement);\n\t}\n\n\tif (isNonInteractive && targetElement) {\n\t\tconst targetRect = targetElement.getBoundingClientRect();\n\t\tconst hitRect = rect;\n\n\t\tinfo.clickOffsetSuggestion = null;\n\n\t\tif (hitRect.bottom <= targetRect.bottom && hitRect.top >= targetRect.top) {\n\t\t\tif (hitRect.right < targetRect.right - 10) {\n\t\t\t\tinfo.clickOffsetSuggestion = { offsetX: Math.round(targetRect.width - 5), description: 'right edge' };\n\t\t\t} else if (hitRect.left > targetRect.left + 10) {\n\t\t\t\tinfo.clickOffsetSuggestion = { offsetX: 5, description: 'left edge' };\n\t\t\t}\n\t\t}\n\t\tif (!info.clickOffsetSuggestion) {\n\t\t\tif (hitRect.bottom < targetRect.bottom - 10) {\n\t\t\t\tinfo.clickOffsetSuggestion = { offsetY: Math.round(targetRect.height - 5), description: 'bottom edge' };\n\t\t\t} else if (hitRect.top > targetRect.top + 10) {\n\t\t\t\tinfo.clickOffsetSuggestion = { offsetY: 5, description: 'top edge' };\n\t\t\t}\n\t\t}\n\t}\n\n\treturn info;\n}\n\nfunction getIframeInfo(iframe) {\n\tif (!iframe || iframe.tagName?.toLowerCase() !== 'iframe') {\n\t\treturn null;\n\t}\n\n\tconst src = iframe.getAttribute('src') || null;\n\tconst sandbox = iframe.getAttribute('sandbox') || null;\n\tconst title = iframe.getAttribute('title') || null;\n\tconst name = iframe.getAttribute('name') || null;\n\tconst allow = iframe.getAttribute('allow') || null;\n\n\tlet isSameOrigin = false;\n\ttry {\n\t\tif (src) {\n\t\t\tconst iframeUrl = new URL(src, window.location.href);\n\t\t\tisSameOrigin = iframeUrl.origin === window.location.origin;\n\t\t}\n\t} catch (e) {\n\t\tisSameOrigin = false;\n\t}\n\n\treturn {\n\t\tsrc,\n\t\tsandbox,\n\t\ttitle,\n\t\tname,\n\t\tallow,\n\t\tisSameOrigin\n\t};\n}\n\n\t\t\t\nfunction attemptRefRecovery(ref, expectedRole, expectedName) {\n\tconst allElements = querySelectorAllIncludingOpenShadowRoots('[data-cursor-ref]');\n\tlet bestMatch = null;\n\tlet bestScore = 0;\n\n\tfor (const el of allElements) {\n\t\tconst elRole = el.getAttribute('role') || getImplicitRole(el);\n\t\tconst elName = computeAccessibleName(el, elRole);\n\n\t\tlet score = 0;\n\n\t\tif (expectedRole && elRole === expectedRole) {\n\t\t\tscore += 50;\n\t\t}\n\n\t\tif (expectedName && elName) {\n\t\t\tconst expectedLower = expectedName.toLowerCase();\n\t\t\tconst actualLower = elName.toLowerCase();\n\n\t\t\tif (actualLower === expectedLower) {\n\t\t\t\tscore += 50;\n\t\t\t} else if (actualLower.includes(expectedLower) || expectedLower.includes(actualLower)) {\n\t\t\t\tscore += 25;\n\t\t\t}\n\t\t}\n\n\t\tif (score > bestScore) {\n\t\t\tbestScore = score;\n\t\t\tbestMatch = el;\n\t\t}\n\t}\n\n\tif (bestMatch && bestScore >= 50) {\n\t\treturn {\n\t\t\tsuccess: true,\n\t\t\telement: bestMatch,\n\t\t\tnewRef: bestMatch.getAttribute('data-cursor-ref'),\n\t\t\tmatchScore: bestScore\n\t\t};\n\t}\n\n\treturn { success: false };\n}\n\nfunction parseExpectedDescription(description) {\n\tif (!description) return { role: null, name: null };\n\n\tconst desc = description.toLowerCase();\n\tlet role = null;\n\tlet name = null;\n\n\tconst rolePatterns = [\n\t\t/role=["']?([^"',)]+)/,\n\t\t/^(button|link|textbox|checkbox|radio|combobox|listbox|menuitem|option|slider|switch|tab)/\n\t];\n\n\tfor (const pattern of rolePatterns) {\n\t\tconst match = desc.match(pattern);\n\t\tif (match) {\n\t\t\trole = match[1].trim();\n\t\t\tbreak;\n\t\t}\n\t}\n\n\tconst namePatterns = [\n\t\t/(?:aria-label|text|name)=["']?([^"']+)["']?/,\n\t\t/["']([^"']+)["']/\n\t];\n\n\tfor (const pattern of namePatterns) {\n\t\tconst match = description.match(pattern);\n\t\tif (match) {\n\t\t\tname = match[1].trim();\n\t\t\tbreak;\n\t\t}\n\t}\n\n\tif (!name && description) {\n\t\tname = description.replace(/(.*)/, '').trim();\n\t}\n\n\treturn { role, name };\n}\n\n\t\t\t${dt}\n\t\t\t(async function() {\n\t\t\t\tconst ref = ${JSON.stringify(s)};\n\t\t\t\tconst expectedDescription = ${JSON.stringify(i)};\n\t\t\t\tconst maxScrollAttempts = ${a};\n\t\t\t\tconst retryOnStaleRef = ${c};\n\t\t\t\tconst autoCloseDropdowns = ${d};\n\t\t\t\tconst retryWithOffset = ${u};\n\t\t\t\tlet offsetX = ${t.offsetX ?? "null"};\n\t\t\t\tlet offsetY = ${t.offsetY ?? "null"};\n\t\t\t\tconst holdDurationMs = ${t.holdDurationMs ?? 0};\n\n\t\t\t\tlet element = null;\n\t\t\t\tlet usedRef = ref;\n\t\t\t\tlet recoveryAttempted = false;\n\t\t\t\tlet dropdownRecovery = null;\n\t\t\t\tlet offsetRetry = null;\n\n\t\t\t\tconst findResult = findElementByRef(ref);\n\t\t\t\telement = findResult.element;\n\n\t\t\t\tif (!element && retryOnStaleRef && expectedDescription) {\n\t\t\t\t\tconst { role: expectedRole, name: expectedName } = parseExpectedDescription(expectedDescription);\n\t\t\t\t\tconst recovery = attemptRefRecovery(ref, expectedRole, expectedName);\n\n\t\t\t\t\tif (recovery.success) {\n\t\t\t\t\t\telement = recovery.element;\n\t\t\t\t\t\tusedRef = recovery.newRef;\n\t\t\t\t\t\trecoveryAttempted = true;\n\t\t\t\t\t}\n\t\t\t\t}\n\n\t\t\t\tif (!element) {\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: 'Element not found: ' + ref + '. Take a snapshot to get updated refs.',\n\t\t\t\t\t\tstaleRef: true,\n\t\t\t\t\t\trecoveryAttempted: recoveryAttempted\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\ttry {\n\t\t\t\t\tvalidateElementForInteraction(element, usedRef, 'click', expectedDescription);\n\t\t\t\t} catch (validationError) {\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: validationError.message,\n\t\t\t\t\t\tvalidationFailed: true\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tconst scrollResult = await ensureElementInView(element, maxScrollAttempts);\n\n\t\t\t\tif (!scrollResult.success) {\n\t\t\t\t\tlet errorMsg = 'Could not scroll element into view after ' + scrollResult.attempts + ' attempts.';\n\t\t\t\t\tif (scrollResult.containerCount > 0) {\n\t\t\t\t\t\terrorMsg += ' Found ' + scrollResult.containerCount + ' scroll container(s).';\n\t\t\t\t\t}\n\t\t\t\t\tif (scrollResult.rect) {\n\t\t\t\t\t\tconst r = scrollResult.rect;\n\t\t\t\t\t\tconst vp = scrollResult.viewportSize;\n\t\t\t\t\t\tconst belowBy = r.bottom - vp.height;\n\t\t\t\t\t\tconst aboveBy = -r.top;\n\t\t\t\t\t\tif (Number.isFinite(belowBy) && belowBy > 0) {\n\t\t\t\t\t\t\terrorMsg += ' Element is ' + Math.round(belowBy) + 'px below viewport.';\n\t\t\t\t\t\t} else if (Number.isFinite(aboveBy) && aboveBy > 0) {\n\t\t\t\t\t\t\terrorMsg += ' Element is ' + Math.round(aboveBy) + 'px above viewport.';\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: errorMsg,\n\t\t\t\t\t\tscrollFailed: true,\n\t\t\t\t\t\telementRect: scrollResult.rect,\n\t\t\t\t\t\tviewportSize: scrollResult.viewportSize,\n\t\t\t\t\t\tscrollContainers: scrollResult.scrollContainers,\n\t\t\t\t\t\tscrolledContainers: scrollResult.scrolledContainers,\n\t\t\t\t\t\tcontainerCount: scrollResult.containerCount\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tconst rect = element.getBoundingClientRect();\n\t\t\t\tlet cx, cy;\n\n\t\t\t\tfunction computeClickCoords(oX, oY) {\n\t\t\t\t\tlet x, y;\n\t\t\t\t\tif (oX !== null && oY !== null) {\n\t\t\t\t\t\tx = Math.round(rect.left + oX);\n\t\t\t\t\t\ty = Math.round(rect.top + oY);\n\t\t\t\t\t} else if (oX !== null) {\n\t\t\t\t\t\tx = Math.round(rect.left + oX);\n\t\t\t\t\t\ty = Math.round(rect.top + rect.height / 2);\n\t\t\t\t\t} else if (oY !== null) {\n\t\t\t\t\t\tx = Math.round(rect.left + rect.width / 2);\n\t\t\t\t\t\ty = Math.round(rect.top + oY);\n\t\t\t\t\t} else {\n\t\t\t\t\t\tx = Math.round(rect.left + rect.width / 2);\n\t\t\t\t\t\ty = Math.round(rect.top + rect.height / 2);\n\t\t\t\t\t}\n\t\t\t\t\treturn { x, y };\n\t\t\t\t}\n\n\t\t\t\tconst coords = computeClickCoords(offsetX, offsetY);\n\t\t\t\tcx = coords.x;\n\t\t\t\tcy = coords.y;\n\n\t\t\t\tlet hitCheck = expectHitTarget({ x: cx, y: cy }, element, usedRef);\n\n\t\t\t\tif (!hitCheck.hit) {\n\t\t\t\t\tconst doc = document;\n\t\t\t\t\tconst hitElement = getDeepElementFromPoint(doc, cx, cy);\n\t\t\t\t\tconst blockingInfo = getBlockingElementInfo(hitElement, element);\n\n\t\t\t\t\tif (autoCloseDropdowns && blockingInfo && (blockingInfo.isDropdownOption || blockingInfo.dropdownAncestorRef)) {\n\t\t\t\t\t\tconst dropdownEl = blockingInfo.dropdownAncestorRef\n\t\t\t\t\t\t\t? findElementByRef(blockingInfo.dropdownAncestorRef).element\n\t\t\t\t\t\t\t: findDropdownAncestor(hitElement);\n\n\t\t\t\t\t\tif (dropdownEl) {\n\t\t\t\t\t\t\tdropdownRecovery = {\n\t\t\t\t\t\t\t\tdetected: true,\n\t\t\t\t\t\t\t\tdropdownRef: dropdownEl.getAttribute('data-cursor-ref') || null,\n\t\t\t\t\t\t\t\tdropdownTag: dropdownEl.tagName?.toLowerCase() || '',\n\t\t\t\t\t\t\t\tdropdownRole: dropdownEl.getAttribute('role') || null,\n\t\t\t\t\t\t\t\trecoveryAttempted: true,\n\t\t\t\t\t\t\t\trecoverySucceeded: false\n\t\t\t\t\t\t\t};\n\n\t\t\t\t\t\t\tconst closeResult = await attemptDropdownClose(dropdownEl);\n\t\t\t\t\t\t\tdropdownRecovery.recoveryAction = closeResult.method;\n\t\t\t\t\t\t\tdropdownRecovery.recoverySucceeded = closeResult.success;\n\n\t\t\t\t\t\t\tif (closeResult.success) {\n\t\t\t\t\t\t\t\tawait new Promise(r => setTimeout(r, 50));\n\t\t\t\t\t\t\t\thitCheck = expectHitTarget({ x: cx, y: cy }, element, usedRef);\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\n\t\t\t\t\tif (!hitCheck.hit && retryWithOffset && blockingInfo && blockingInfo.isNonInteractiveText && blockingInfo.clickOffsetSuggestion) {\n\t\t\t\t\t\tconst suggestion = blockingInfo.clickOffsetSuggestion;\n\t\t\t\t\t\toffsetRetry = {\n\t\t\t\t\t\t\tattempted: true,\n\t\t\t\t\t\t\tsuggestedOffset: { x: suggestion.offsetX, y: suggestion.offsetY },\n\t\t\t\t\t\t\tretrySucceeded: false\n\t\t\t\t\t\t};\n\n\t\t\t\t\t\tconst newOffsetX = suggestion.offsetX !== undefined ? suggestion.offsetX : offsetX;\n\t\t\t\t\t\tconst newOffsetY = suggestion.offsetY !== undefined ? suggestion.offsetY : offsetY;\n\t\t\t\t\t\tconst newCoords = computeClickCoords(newOffsetX, newOffsetY);\n\n\t\t\t\t\t\tconst retryHitCheck = expectHitTarget({ x: newCoords.x, y: newCoords.y }, element, usedRef);\n\t\t\t\t\t\tif (retryHitCheck.hit) {\n\t\t\t\t\t\t\tcx = newCoords.x;\n\t\t\t\t\t\t\tcy = newCoords.y;\n\t\t\t\t\t\t\toffsetX = newOffsetX;\n\t\t\t\t\t\t\toffsetY = newOffsetY;\n\t\t\t\t\t\t\thitCheck = retryHitCheck;\n\t\t\t\t\t\t\toffsetRetry.retrySucceeded = true;\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\n\t\t\t\tif (!hitCheck.hit) {\n\t\t\t\t\tconst doc = document;\n\t\t\t\t\tconst hitElement = getDeepElementFromPoint(doc, cx, cy);\n\t\t\t\t\tconst blockingInfo = getBlockingElementInfo(hitElement, element);\n\n\t\t\t\t\tlet blockingType = hitCheck.blockingType;\n\t\t\t\t\tif (blockingInfo && (blockingInfo.isDropdownOption || blockingInfo.dropdownAncestorRef)) {\n\t\t\t\t\t\tblockingType = 'dropdown';\n\t\t\t\t\t}\n\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\thitTargetFailed: true,\n\t\t\t\t\t\terror: hitCheck.error || 'Click would not reach the intended element.',\n\t\t\t\t\t\tinterceptedBy: hitCheck.interceptedBy,\n\t\t\t\t\t\tinterceptedRef: hitCheck.interceptedRef,\n\t\t\t\t\t\tblockingType: blockingType,\n\t\t\t\t\t\tblockingElementInfo: blockingInfo,\n\t\t\t\t\t\tsuggestion: hitCheck.suggestion,\n\t\t\t\t\t\ttargetRef: usedRef,\n\t\t\t\t\t\ttargetPreview: previewNode(element),\n\t\t\t\t\t\tscrollAttempts: scrollResult.attempts,\n\t\t\t\t\t\tdropdownRecovery: dropdownRecovery,\n\t\t\t\t\t\toffsetRetry: offsetRetry,\n\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\tsnapshot: buildPageSnapshot().tree\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tawait dispatchMouseClickSequenceInBrowser(element, {\n\t\t\t\t\tx: cx,\n\t\t\t\t\ty: cy,\n\t\t\t\t\tbutton: ${JSON.stringify(t.button ?? "left")},\n\t\t\t\t\tmodifiers: ${JSON.stringify(t.modifiers || [])},\n\t\t\t\t\tdoubleClick: ${JSON.stringify(t.doubleClick ?? !1)},\n\t\t\t\t\tholdDurationMs: holdDurationMs\n\t\t\t\t});\n\n\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\treturn {\n\t\t\t\t\tsuccess: true,\n\t\t\t\t\tusedRef: usedRef,\n\t\t\t\t\trefRecovered: recoveryAttempted,\n\t\t\t\t\tscrollAttempts: scrollResult.attempts,\n\t\t\t\t\tscrolledContainers: scrollResult.scrolledContainers || 0,\n\t\t\t\t\tdoubleClick: ${JSON.stringify(t.doubleClick)} || false,\n\t\t\t\t\tbutton: ${JSON.stringify(t.button)} || 'left',\n\t\t\t\t\toffsetUsed: offsetX !== null || offsetY !== null,\n\t\t\t\t\tholdDuration: holdDurationMs,\n\t\t\t\t\tdropdownRecovery: dropdownRecovery,\n\t\t\t\t\toffsetRetry: offsetRetry,\n\t\t\t\t\tpageState: {\n\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t})();\n\t\t`,
        f = et(await e(p, o, t.headless, n), []);
      if (!f.success) {
        const e = [];
        if (f.hitTargetFailed && f.blockingElementInfo) e.push("Error: Click target intercepted"), e.push(""), e.push(function (t) {
          const e = [];
          t.isNonInteractiveText ? e.push(`Click intercepted by non-interactive text element: <${t.tag}>`) : (e.push(`Click intercepted by: <${t.tag}`), t.id && (e[e.length - 1] += ` id="${t.id}"`), t.classes && t.classes.length > 0 && (e[e.length - 1] += ` class="${t.classes.slice(0, 3).join(" ")}"`), t.role && (e[e.length - 1] += ` role="${t.role}"`), e[e.length - 1] += ">");
          t.boundingBox && e.push(`Position: top=${t.boundingBox.top}, left=${t.boundingBox.left}, ${t.boundingBox.width}x${t.boundingBox.height}`);
          t.ref && e.push(`Blocking element ref: ${t.ref}`);
          if (t.isNonInteractiveText && t.clickOffsetSuggestion) {
            e.push("");
            const n = t.clickOffsetSuggestion;
            void 0 !== n.offsetX ? e.push(`Suggestion: Use offsetX=${n.offsetX} to click the ${n.description} of the target element.`) : void 0 !== n.offsetY && e.push(`Suggestion: Use offsetY=${n.offsetY} to click the ${n.description} of the target element.`);
          }
          if (t.iframe) {
            const n = t.iframe;
            e.push(""), e.push("Iframe details:"), e.push(`  src: ${n.src || "(none)"}`), e.push(`  title: ${n.title || "(none)"}`), e.push(`  sandbox: ${n.sandbox || "(none)"}`), e.push(`  same-origin: ${n.isSameOrigin}`), n.name && e.push(`  name: ${n.name}`), n.allow && e.push(`  allow: ${n.allow}`), n.isSameOrigin && n.src && (e.push(""), e.push(`Suggestion: This iframe is same-origin. You can navigate directly to: ${n.src}`));
          }
          return e.join("\n");
        }(f.blockingElementInfo));else if (f.scrollFailed) {
          if (e.push(`Error: ${f.error}`), f.scrollContainers && f.scrollContainers.length > 0) {
            e.push(""), e.push("Scroll containers found:");
            for (const t of f.scrollContainers) {
              const n = t.ref ? `ref="${t.ref}"` : `<${t.tag}${t.id ? ` id="${t.id}"` : ""}${t.classes ? ` class="${t.classes}"` : ""}>`,
                r = [];
              t.canScrollDown && r.push("can scroll down"), t.canScrollUp && r.push("can scroll up"), e.push(`  - ${n} (${r.length > 0 ? r.join(", ") : "at scroll limit"})`);
            }
          }
          f.elementRect && f.viewportSize && (e.push(""), e.push(`Element position: top=${Math.round(f.elementRect.top)}, bottom=${Math.round(f.elementRect.bottom)}`), e.push(`Viewport: ${f.viewportSize.width}x${f.viewportSize.height}`));
        } else f.error && e.push(`Error: ${f.error}`);
        if (f.dropdownRecovery && f.dropdownRecovery.detected && (e.push(""), e.push("Dropdown recovery attempted:"), e.push(`  - Dropdown element: <${f.dropdownRecovery.dropdownTag}${f.dropdownRecovery.dropdownRole ? ` role="${f.dropdownRecovery.dropdownRole}"` : ""}>`), f.dropdownRecovery.dropdownRef && e.push(`  - Dropdown ref: ${f.dropdownRecovery.dropdownRef}`), e.push(`  - Recovery action: ${f.dropdownRecovery.recoveryAction}`), e.push("  - Recovery result: " + (f.dropdownRecovery.recoverySucceeded ? "succeeded but click still blocked" : "failed"))), f.offsetRetry && f.offsetRetry.attempted) {
          if (e.push(""), e.push("Offset click retry attempted:"), f.offsetRetry.suggestedOffset) {
            const t = f.offsetRetry.suggestedOffset;
            e.push(`  - Suggested offset: (${t.x ?? "center"}, ${t.y ?? "center"})`);
          }
          e.push("  - Retry result: " + (f.offsetRetry.retrySucceeded ? "succeeded" : "failed"));
        }
        f.suggestion && (e.push(""), e.push(`Suggestion: ${f.suggestion}`));
        let i = "browser_snapshot to see current element positions";
        if (f.scrollFailed && f.scrollContainers && f.scrollContainers.length > 0) {
          const t = f.scrollContainers.find(t => t.canScrollDown || t.canScrollUp);
          i = t && t.ref ? `browser_scroll with ref="${t.ref}" and direction="down" to scroll the container, then retry click` : "browser_scroll with target ref and scrollIntoView: true, or manually scroll the nearest container";
        } else "modal" === f.blockingType ? i = 'browser_press_key with key "Escape" to close modal, or browser_snapshot to find close button' : "offscreen" === f.blockingType || "scroll-container" === f.blockingType ? i = "browser_scroll with ref and scrollIntoView: true" : "dropdown" === f.blockingType ? i = 'browser_press_key with key "Escape" to close dropdown, or browser_click outside the dropdown area' : "iframe" === f.blockingType ? i = f.blockingElementInfo?.iframe?.isSameOrigin && f.blockingElementInfo?.iframe?.src ? `browser_navigate to ${f.blockingElementInfo.iframe.src}` : "browser_navigate to iframe URL if accessible, or browser_snapshot to see alternative elements" : f.interceptedRef && (i = `browser_click with ref "${f.interceptedRef}" if that is the target, or browser_snapshot`);
        if (e.push(""), e.push(`Recovery action: ${i}`), ft({
          actionType: r,
          targetDescription: `${s}${t.element ? ` (${t.element})` : ""}`,
          attempts: f.scrollAttempts ?? 1,
          outcome: "failure",
          error: f.error,
          blockingInfo: f.blockingElementInfo
        }), f.pageState) {
          j.set(o, Date.now());
          return lt(await nt({
            action: `${r} (failed)`,
            detailLines: e,
            pageState: f.pageState,
            viewId: o,
            context: n
          }), o, t.take_screenshot_afterwards ?? !1, n);
        }
        return {
          content: [{
            type: "text",
            text: e.join("\n")
          }]
        };
      }
      const m = [];
      if (m.push("- Click type: " + (f.doubleClick ? "double-click" : "single-click")), m.push(`- Button: ${f.button || "left"}`), f.refRecovered && m.push(`- Ref recovered: original "${s}" -> used "${f.usedRef}"`), f.scrollAttempts && f.scrollAttempts > 1 && m.push(`- Scroll attempts: ${f.scrollAttempts}`), f.scrolledContainers && f.scrolledContainers > 0 && m.push(`- Scrolled ${f.scrolledContainers} nested container(s)`), f.offsetUsed && m.push(`- Position: offset (${t.offsetX ?? "center"}, ${t.offsetY ?? "center"})`), f.holdDuration && f.holdDuration > 0 && m.push(`- Hold duration: ${f.holdDuration}ms`), f.dropdownRecovery && f.dropdownRecovery.detected && (m.push("- Dropdown recovery: " + (f.dropdownRecovery.recoverySucceeded ? "succeeded" : "attempted")), f.dropdownRecovery.dropdownRef && m.push(`  - Dropdown ref: ${f.dropdownRecovery.dropdownRef}`), m.push(`  - Recovery action: ${f.dropdownRecovery.recoveryAction}`)), f.offsetRetry && f.offsetRetry.attempted && (m.push("- Offset retry: " + (f.offsetRetry.retrySucceeded ? "succeeded" : "attempted")), f.offsetRetry.suggestedOffset)) {
        const t = f.offsetRetry.suggestedOffset;
        m.push(`  - Used offset: (${t.x ?? "center"}, ${t.y ?? "center"})`);
      }
      ft({
        actionType: r,
        targetDescription: `${f.usedRef || s}${t.element ? ` (${t.element})` : ""}`,
        attempts: f.scrollAttempts ?? 1,
        outcome: "success"
      }), j.set(o, Date.now());
      return lt(await nt({
        action: r,
        detailLines: m,
        pageState: f.pageState,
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
  async function ht(t, e, n) {
    const r = "click at position",
      o = Math.round(t.x),
      s = Math.round(t.y),
      i = `(${o}, ${s})`;
    if (!Number.isFinite(o) || !Number.isFinite(s)) return {
      content: [{
        type: "text",
        text: "Error: x and y must be finite numbers.\n\nUse coordinates from a fresh viewport screenshot."
      }]
    };
    const a = await rt(t.viewId, n);
    if (!a) return ft({
      actionType: r,
      targetDescription: `(${o}, ${s})`,
      attempts: 1,
      outcome: "failure",
      error: "No browser tab available"
    }), {
      content: [{
        type: "text",
        text: "No browser tab available. Please navigate to a page first."
      }]
    };
    const c = function (t) {
      return N.get(t);
    }(a);
    if (!c) return ft({
      actionType: r,
      targetDescription: i,
      attempts: 1,
      outcome: "failure",
      error: "No recent viewport screenshot available"
    }), {
      content: [{
        type: "text",
        text: "Error: browser_mouse_click_xy needs a fresh screenshot for this tab.\n\nTake a screenshot right before this call. Other browser tool calls clear the cache."
      }]
    };
    const d = function (t, e, n) {
      const r = n.viewportCssWidth / n.sentImageWidth,
        o = n.viewportCssHeight / n.sentImageHeight;
      return {
        mappedX: Math.round(t * r),
        mappedY: Math.round(e * o),
        scaleX: r,
        scaleY: o
      };
    }(o, s, c);
    try {
      await G("browser_mouse_click_xy", a, n);
      const u = `\n\t\t\t${U}\n\t\t\t${l}\n\t\t\t${dt}\n\t\t\t(async function() {\n\t\t\t\tconst screenshotX = ${o};\n\t\t\t\tconst screenshotY = ${s};\n\t\t\t\tconst mappedX = ${d.mappedX};\n\t\t\t\tconst mappedY = ${d.mappedY};\n\t\t\t\tconst cachedUrl = ${JSON.stringify(c.url)};\n\t\t\t\tconst sentImageWidth = ${c.sentImageWidth};\n\t\t\t\tconst sentImageHeight = ${c.sentImageHeight};\n\n\t\t\t\tif (window.location.href !== cachedUrl) {\n\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\tstaleScreenshot: true,\n\t\t\t\t\t\terror: 'browser_mouse_click_xy needs a fresh screenshot. The page changed since the last one.',\n\t\t\t\t\t\tsuggestion: 'Take a new screenshot for this tab, then retry with coordinates from it.',\n\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tconst targetElement = getDeepElementFromPoint(document, mappedX, mappedY);\n\n\t\t\t\tif (!targetElement) {\n\t\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\t\treturn {\n\t\t\t\t\t\tsuccess: false,\n\t\t\t\t\t\terror: 'The coordinates are outside the visible viewport.',\n\t\t\t\t\t\tsuggestion: 'Take a new screenshot for this tab, then retry with coordinates from it.',\n\t\t\t\t\t\tscreenshotCoordinates: { x: screenshotX, y: screenshotY },\n\t\t\t\t\t\tmappedCoordinates: { x: mappedX, y: mappedY },\n\t\t\t\t\t\tscreenshotSize: { width: sentImageWidth, height: sentImageHeight },\n\t\t\t\t\t\tpageState: {\n\t\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t}\n\n\t\t\t\tawait dispatchMouseClickSequenceInBrowser(targetElement, {\n\t\t\t\t\tx: mappedX,\n\t\t\t\t\ty: mappedY,\n\t\t\t\t\tbutton: ${JSON.stringify(t.button ?? "left")}\n\t\t\t\t});\n\n\t\t\t\tconst snapshotResult = buildPageSnapshot();\n\t\t\t\treturn {\n\t\t\t\t\tsuccess: true,\n\t\t\t\t\tbutton: ${JSON.stringify(t.button ?? "left")},\n\t\t\t\t\tscreenshotCoordinates: { x: screenshotX, y: screenshotY },\n\t\t\t\t\tmappedCoordinates: { x: mappedX, y: mappedY },\n\t\t\t\t\tscreenshotSize: { width: sentImageWidth, height: sentImageHeight },\n\t\t\t\t\ttargetPreview: previewNode(targetElement),\n\t\t\t\t\ttargetRef: targetElement.getAttribute ? (targetElement.getAttribute('data-cursor-ref') || undefined) : undefined,\n\t\t\t\t\tpageState: {\n\t\t\t\t\t\turl: window.location.href,\n\t\t\t\t\t\ttitle: document.title,\n\t\t\t\t\t\tsnapshot: snapshotResult.tree\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t})();\n\t\t`,
        p = et(await e(u, a, t.headless, n), []);
      if (!p.success) {
        const e = [`Error: ${p.error || `Failed to click at coordinates (${o}, ${s}).`}`];
        if (p.screenshotCoordinates && p.mappedCoordinates && (e.push(`- Screenshot position: (${p.screenshotCoordinates.x}, ${p.screenshotCoordinates.y})`), e.push(`- Mapped viewport position: (${p.mappedCoordinates.x}, ${p.mappedCoordinates.y})`)), p.screenshotSize && e.push(`- Screenshot size: ${p.screenshotSize.width}x${p.screenshotSize.height}`), p.suggestion && e.push("", `Suggestion: ${p.suggestion}`), p.staleScreenshot && F(a), ft({
          actionType: r,
          targetDescription: i,
          attempts: 1,
          outcome: "failure",
          error: p.error
        }), p.pageState) {
          j.set(a, Date.now());
          return lt(await nt({
            action: `${r} (failed)`,
            detailLines: e,
            pageState: p.pageState,
            viewId: a,
            context: n
          }), a, t.take_screenshot_afterwards ?? !1, n);
        }
        return {
          content: [{
            type: "text",
            text: e.join("\n")
          }]
        };
      }
      const f = [`- Screenshot position: (${o}, ${s})`];
      d.mappedX === o && d.mappedY === s || f.push(`- Viewport position: (${d.mappedX}, ${d.mappedY})`), p.targetPreview && f.push(`- Target: ${p.targetPreview}`), p.targetRef && f.push(`- Target ref: ${p.targetRef}`), ft({
        actionType: r,
        targetDescription: p.targetPreview ?? `${i} -> (${d.mappedX}, ${d.mappedY})`,
        attempts: 1,
        outcome: "success"
      }), F(a), j.set(a, Date.now());
      return lt(await nt({
        action: r,
        detailLines: f,
        pageState: p.pageState,
        viewId: a,
        context: n
      }), a, t.take_screenshot_afterwards ?? !1, n);
    } catch (t) {
      const e = J(t instanceof Error ? t : new Error(String(t)), {
        action: r
      });
      return ft({
        actionType: r,
        targetDescription: `(${o}, ${s})`,
        attempts: 1,
        outcome: "failure",
        error: e.message
      }), {
        content: [{
          type: "text",
          text: z(e)
        }]
      };
    }
  }