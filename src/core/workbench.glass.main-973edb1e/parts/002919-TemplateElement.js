

	function sendHoveredRect(meaningful) {
		if (!meaningful) {
			if (lastSentHoveredUid === null) return;
			lastSentHoveredUid = null;
			sendToHost('element-hovered', { rect: null });
			return;
		}
		const uid = getOrAssignElementId(meaningful);
		if (uid === lastSentHoveredUid) return;
		lastSentHoveredUid = uid;
		sendToHost('element-hovered', { rect: plainRect(meaningful.getBoundingClientRect()) });
	}

	// An annotate selection on text stands its ring off the glyphs, including
	// text the page wraps in inline elements.
	function padsSelectionRing(element) {
		if (!frozen || !annotating) return false;
		// An in-progress edit keeps its pad even after the text is cleared.
		if (textEdit && textEdit.element === element) return true;
		return (element.textContent || '').trim().length > 0 &&
			!element.matches(TEXT_EDIT_EMBEDDED_SELECTOR) &&
			flowsAsInlineText(element);
	}

	function selectionRingRect(element) {
		const rect = element.getBoundingClientRect();
		if (!padsSelectionRing(element)) return rect;
		const pad = TEXT_LAYER_SELECTION_PAD;
		return new DOMRect(rect.x - pad, rect.y - pad, rect.width + 2 * pad, rect.height + 2 * pad);
	}

	function updateHighlight(element) {
		if (!highlightBox || !identityPill) return;
		// A disconnected element has an all-zero rect; hide rather than paint
		// a collapsed box at the origin while reconciliation waits for its
		// replacement.
		if (!element || !element.isConnected) {
			highlightBox.style.display = 'none';
			identityPill.style.display = 'none';
			pillContentElement = null;
			return;
		}
		// Layout reads (rect, identity text, viewport) happen before any style
		// write below so the browser resolves layout at most once per update.
		const rect = selectionRingRect(element);
		const pillAnchor = frozen ? (annotating ? 'selection' : null) : 'cursor';
		const pillHint = hintMode && !annotating && !frozen;
		const needsPillContent =
			pillAnchor !== null &&
			(pillContentElement !== element ||
				pillContentHintMode !== pillHint ||
				pillContentAnchor !== pillAnchor ||
				pillContentAnnotating !== annotating);
		const pillParts = !needsPillContent
			? null
			: annotating
				? buildAnnotationLabelSegments(element)
				: buildIdentityParts(element);
		// The selection pill clears classic scrollbars. The scrolling element
		// reports the visible area: the root in standards mode, body in quirks
		// mode. Without one, the root may report only its own box, so fall back
		// to the inner size.
		const visibleBox = document.scrollingElement;
		const viewportWidth = pillAnchor === 'selection'
			? Math.min(window.innerWidth, (visibleBox ? visibleBox.clientWidth : 0) || window.innerWidth)
			: window.innerWidth;
		const viewportHeight = pillAnchor === 'selection'
			? Math.min(window.innerHeight, (visibleBox ? visibleBox.clientHeight : 0) || window.innerHeight)
			: window.innerHeight;

		highlightBox.style.transition = highlightGeometryTransition();
		applyBoxRect(highlightBox, rect);
		if (frozen) {
			const selColor = getHueColor(frozenSelectionHueIndex);
			highlightBox.style.border = '2px solid ' + selColor.border;
			highlightBox.style.background = textEdit && textEdit.element === element
				? 'rgba(58, 150, 221, 0.05)'
				: selColor.bg;
		} else {
			paintHoverBox(highlightBox);
		}

		if (pillAnchor === null) {
			identityPill.style.display = 'none';
			pillContentElement = null;
			return;
		}
		identityPill.style.display = '';
		if (pillParts) {
			renderPillContent(pillParts, pillHint);
			Object.assign(identityPill.style, pillAnchor === 'selection' ? QUIET_PILL_CHIP : VIVID_PILL_CHIP);
			pillContentElement = element;
			pillContentHintMode = pillHint;
			pillContentAnchor = pillAnchor;
			pillContentAnnotating = annotating;
		}

		if (pillAnchor === 'selection') {
			if (rect.bottom <= 0 || rect.top >= viewportHeight) {
				identityPill.style.display = 'none';
				return;
			}
			// Outer width: max-width sizes the content box inside the padding.
			const pillMaxWidth = Math.max(QUIET_CHIP_PADDING_X, Math.min(PILL_MAX_WIDTH, viewportWidth - 8));
			identityPill.style.maxWidth = pillMaxWidth - QUIET_CHIP_PADDING_X + 'px';
			// Right-align to the selection unless a full-width pill would cross the
			// viewport's left edge; then left-align, clamped to the right edge.
			if (rect.right >= pillMaxWidth + 4) {
				identityPill.style.left = '';
				identityPill.style.right = Math.max(4, viewportWidth - rect.right) + 'px';
			} else {
				identityPill.style.right = '';
				identityPill.style.left =
					Math.max(4, Math.min(rect.left, viewportWidth - pillMaxWidth - 4)) + 'px';
			}
			const anchorTop = Math.max(0, rect.top);
			if (anchorTop >= QUIET_CHIP_HEIGHT + QUIET_CHIP_GAP) {
				identityPill.style.top = anchorTop - QUIET_CHIP_GAP + 'px';
				identityPill.style.transform = 'translateY(-100%)';
			} else {
				identityPill.style.top =
					Math.max(0, Math.min(anchorTop + 6, viewportHeight - QUIET_CHIP_HEIGHT)) + 'px';
				identityPill.style.transform = '';
			}
			return;
		}

		identityPill.style.maxWidth = PILL_MAX_WIDTH + 'px';
		identityPill.style.transform = '';
		const pillLeft = lastMouseX + 12;
		const pillTop = lastMouseY + 20;
		identityPill.style.right = '';
		if (pillLeft + PILL_MAX_WIDTH > viewportWidth) {
			identityPill.style.left = '';
			identityPill.style.right = '4px';
		} else {
			identityPill.style.left = pillLeft + 'px';
		}
		identityPill.style.top = Math.min(pillTop, viewportHeight - PILL_HEIGHT) + 'px';
	}

	function updateHoverPreview(element) {
		if (!hoverPreviewBox) return;
		if (!element) {
			hoverPreviewBox.style.display = 'none';
			return;
		}
		const uid = cursorElementIdMap.get(element);
		if ((uid && multiSelectElements.has(uid)) || (element === lastHoveredElement && padsSelectionRing(element))) {
			hoverPreviewBox.style.display = 'none';
			return;
		}
		if (!frozen && multiSelectElements.size === 0) {
			hoverPreviewBox.style.display = 'none';
			return;
		}
		const rect = element.getBoundingClientRect();
		hoverPreviewBox.style.transition = highlightGeometryTransition();
		applyBoxRect(hoverPreviewBox, rect);
		paintHoverBox(hoverPreviewBox);
	}

	function hideHighlightForScreenshot(token) {
		hiddenForScreenshot = true;
		screenshotHideTokens.add(typeof token === 'number' ? token : null);
		if (identityPill) identityPill.style.display = 'none';
		if (hoverPreviewBox) hoverPreviewBox.style.display = 'none';
		for (const box of multiSelectBoxes.values()) box.style.display = 'none';
		for (const membership of launchMemberships.values()) membership.box.style.display = 'none';
	}

	function restoreHighlight(token) {
		screenshotHideTokens.delete(typeof token === 'number' ? token : null);
		if (screenshotHideTokens.size > 0) return;
		hiddenForScreenshot = false;
		refreshSelectionGeometry();
		refreshLaunchGroupBoxes();
	}

	// The pointer staying on the path's first element keeps the climbed target.
	function resolveHoverTarget(underPointer) {
		if (hoverPath && hoverPath[0] === underPointer) return hoverPath[hoverPath.length - 1];
		hoverPath = null;
		return underPointer;
	}

	function canTraverseHover() {
		return selectionMode && !hoverSuppressed && !hiddenForScreenshot && !frozen
			&& multiSelectElements.size === 0 && !textEdit && !!lastHoveredElement;
	}

	function traverseHover(direction) {
		if (!canTraverseHover()) return;
		if (!hoverPath || hoverPath[hoverPath.length - 1] !== lastHoveredElement) {
			hoverPath = [lastHoveredElement];
		}
		if (direction === 'up') {
			const parent = findMeaningfulAncestor(lastHoveredElement);
			if (!parent || parent === document.body) return;
			hoverPath.push(parent);
		} else {
			if (hoverPath.length === 1) return;
			hoverPath.pop();
		}
		lastHoveredElement = hoverPath[hoverPath.length - 1];
		updateHighlight(lastHoveredElement);
		sendHoveredRect(lastHoveredElement);
	}

	function updateHoverAt(x, y) {
		if (!selectionMode || hoverSuppressed || hiddenForScreenshot || textEdit) return;
		const el = document.elementFromPoint(x, y);
		if (el && !isPickerOverlayNode(el)) {
			const meaningful = resolveHoverTarget(bubbleToMeaningfulElement(el));
			sendHoveredRect(meaningful);
			if (!frozen && multiSelectElements.size === 0) {
				lastHoveredElement = meaningful;
				updateHighlight(meaningful);
				updateHoverPreview(null);
			} else {
				updateHoverPreview(meaningful);
			}
		}
	}

	function onMouseMove(e) {
		if (!selectionMode || hoverSuppressed || textEdit || isInjectedUiEvent(e)) return;
		scheduleHoverUpdateAt(e.clientX, e.clientY);
	}

	function scheduleHoverUpdateAt(x, y) {
		lastMouseX = x;
		lastMouseY = y;
		if (rafPending) return;
		rafPending = true;
		requestAnimationFrame(() => {
			rafPending = false;
			updateHoverAt(lastMouseX, lastMouseY);
		});
	}

	function seedMultiSelectFromFrozen() {
		if (frozen && lastHoveredElement && multiSelectElements.size === 0) {
			toggleMultiSelect(lastHoveredElement);
			frozen = false;
		}
	}

	// Set when the page's press went to the host to pick with: that press's
	// click must not pick again.
	let swallowTextEditPressClick = false;

	function swallowEvent(e) {
		e.preventDefault();
		e.stopPropagation();
		e.stopImmediatePropagation();
	}

	function onClick(e) {
		if (!selectionMode || isInjectedUiEvent(e)) return;
		if (swallowTextEditPressClick && isTrustedEvent(e)) {
			swallowTextEditPressClick = false;
			swallowEvent(e);
			return;
		}
		if (isInsideTextEdit(e.target)) {
			swallowEvent(e);
			return;
		}
		if (!isTrustedEvent(e)) {
			blockEvent(e);
			return;
		}
		if (e.shiftKey !== true) {
			const groupId = hitTestReadyLaunchGroup(e.clientX, e.clientY);
			if (groupId) {
				swallowEvent(e);
				sendToHost('group-activated', {
					groupId,
					clientX: e.clientX,
					clientY: e.clientY,
				});
				return;
			}
		}
		swallowEvent(e);

		const el = document.elementFromPoint(e.clientX, e.clientY);
		if (!el || isPickerOverlayNode(el)) return;
		const meaningful = bubbleToMeaningfulElement(el);

		if (e.shiftKey === true) {
			seedMultiSelectFromFrozen();
			toggleMultiSelect(meaningful);
			if (multiSelectElements.size === 0) {
				frozen = true;
				frozenSelectionHueIndex = 0;
				lastHoveredElement = meaningful;
				updateHighlight(meaningful);
				updateHoverPreview(null);
				refreshDomMutationObserver();
				return;
			}
			lastHoveredElement = meaningful;
			updateHighlight(null);
			updateHoverPreview(null);
			refreshDomMutationObserver();
			sendToHost('element-picked', {
				element: buildPayload(meaningful, hueIndexForElement(meaningful)),
				altKey: e.altKey === true,
				shiftKey: true,
				multiSelectPayloads: getMultiSelectPayloads(),
			});
			return;
		}

		freezeOn(meaningful, 0);

		sendToHost('element-picked', {
			element: buildPayload(meaningful, hueIndexForElement(meaningful)),
			altKey: e.altKey === true,
		});
	}

	function blockEvent(e) {
		if (!selectionMode || isInjectedUiEvent(e)) return;
		if (e.type === 'pointerdown' && isTrustedEvent(e)) swallowTextEditPressClick = false;
		if (textEdit) {
			// The browser places the caret by default; the page's own handlers
			// (a button's action, a link) must not run.
			if (isInsideTextEdit(e.target)) {
				e.stopPropagation();
				e.stopImmediatePropagation();
				return;
			}
			// The host picks at the press, as it would have without the edit.
			if ((e.type === 'pointerdown' || e.type === 'mousedown') && isTrustedEvent(e)) {
				endTextEdit('commit', {
					kind: 'leave',
					press: { x: e.clientX, y: e.clientY, ctrlKey: e.ctrlKey, metaKey: e.metaKey },
				});
				swallowTextEditPressClick = true;
			}
		} else if (endedTextEditRequestId !== null && e.type === 'pointerdown' && isTrustedEvent(e)) {
			// The host lets pointer input through while it treats the page as
			// editing, so this press is one it has not seen: it picks with it
			// once it has the edit's end.
			sendToHost('text-edit', {
				state: 'pressed',
				requestId: endedTextEditRequestId,
				press: { x: e.clientX, y: e.clientY, ctrlKey: e.ctrlKey, metaKey: e.metaKey },
			});
			endedTextEditRequestId = null;
			swallowTextEditPressClick = true;
		}
		swallowEvent(e);
	}

	let resizeTimer = 0;
	// Scroll fires per scrolled element (capture listener) and mutations can
	// arrive several times per frame. One geometry refresh per frame is
	// enough, and it still lands before that frame's paint because scroll
	// handlers and mutation callbacks run ahead of rAF callbacks.
	let geometryRefreshRafPending = false;
	function scheduleGeometryRefresh() {
		if (geometryRefreshRafPending) return;
		geometryRefreshRafPending = true;
		requestAnimationFrame(() => {
			geometryRefreshRafPending = false;
			// Applying box rects sets display:'' and would undo an
			// intervening hide-picker-highlight mid-capture.
			if (!selectionMode || hiddenForScreenshot) return;
			refreshSelectionGeometry(true);
			refreshLaunchGroupBoxes();
		});
	}
	function onScrollGeometryChanged() {
		if (!selectionMode) return;
		scheduleGeometryRefresh();
	}

	const PICKER_CHROME_SELECTOR = ${JSON.stringify([...lSc, "[data-cursor-picker-shimmer-styles]"].join(","))};
	function isPickerChromeNode(node) {
		return !!node
			&& node.nodeType === Node.ELEMENT_NODE
			&& typeof node.matches === 'function'
			&& node.matches(PICKER_CHROME_SELECTOR);
	}
	// The observer must ignore the picker's own DOM writes (box styles, pill
	// content, box mount/unmount) or every geometry refresh would schedule
	// the next one forever.
	function isPickerChromeMutation(record) {
		const target = record.target;
		const scope = target.nodeType === Node.ELEMENT_NODE
			? target
			: target.parentElement;
		if (scope && typeof scope.closest === 'function' && scope.closest(PICKER_CHROME_SELECTOR)) {
			return true;
		}
		if (record.type === 'attributes') return record.attributeName === ${JSON.stringify(WLs)};
		if (record.type !== 'childList') return false;
		const added = record.addedNodes;
		const removed = record.removedNodes;
		if (added.length === 0 && removed.length === 0) return false;
		for (let i = 0; i < added.length; i++) {
			if (!isPickerChromeNode(added[i])) return false;
		}
		for (let i = 0; i < removed.length; i++) {
			if (!isPickerChromeNode(removed[i])) return false;
		}
		return true;
	}
	// Page DOM churn (hot-module replacement swaps, streaming agent edits,
	// text updates) moves or replaces selected elements without any scroll
	// or resize. Watch for it so selection boxes track layout and
	// reconciliation notices disconnected picks promptly.
	function onDomMutations(records) {
		if (!selectionMode) return;
		const tracked = trackedSelectionEntries();
		if (tracked.length === 0 && !hasAnnotationAnchors()) return;
		const connectedTrackedElements = new Set(
			tracked.filter(entry => entry.el.isConnected).map(entry => entry.el)
		);
		let sawPageMutation = false;
		const addedNodeLists = [];
		const childListTargets = new Set();
		for (let i = 0; i < records.length; i++) {
			const record = records[i];
			if (isPickerChromeMutation(record)) continue;
			sawPageMutation = true;
			if (record.type === 'childList' && record.addedNodes.length > 0) {
				reconcileHasNewCandidates = true;
				addedNodeLists.push(record.addedNodes);
				for (const node of record.addedNodes) {
					if (node.nodeType === Node.ELEMENT_NODE) insertedRoots.add(node);
				}
			}
			const target = record.target.nodeType === Node.ELEMENT_NODE
				? record.target
				: record.target.parentElement;
			// An in-place edit inside a tracked element changes the identity
			// fields its fingerprint records.
			let ancestor = target;
			while (ancestor) {
				if (connectedTrackedElements.has(ancestor)) {
					dirtyFingerprintElements.add(ancestor);
				}
				ancestor = ancestor.parentElement;
			}
			if (record.type === 'childList' && target) childListTargets.add(target);
		}
		// Adding or removing children can shift the tagPositions of tracked
		// elements below the target. They refresh now rather than on the next
		// frame: a swap in a later batch must compare against the shifted slot.
		if (childListTargets.size > 0) {
			for (const element of connectedTrackedElements) {
				const fingerprint = selectionFingerprints.get(element);
				if (!fingerprint) continue;
				for (let el = element.parentElement; el; el = el.parentElement) {
					if (childListTargets.has(el)) {
						fingerprint.tagPositions = getElementTagPositionsBase(element, isPickerOverlayNode);
						break;
					}
				}
			}
		}
		noteAddedAnchorCandidates(addedNodeLists);
		if (sawPageMutation) scheduleGeometryRefresh();
	}

	function refreshDomMutationObserver() {
		const shouldObserve =
			selectionMode && (
				multiSelectElements.size > 0 ||
				launchMemberships.size > 0 ||
				hasAnnotationAnchors() ||
				(frozen && !!lastHoveredElement)
			);
		if (shouldObserve === domMutationObserverActive) return;
		if (shouldObserve) {
			domMutationObserver ||= new MutationObserver(onDomMutations);
			domMutationObserver.observe(document.documentElement, {
				childList: true,
				subtree: true,
				attributes: true,
				characterData: true,
			});
		} else {
			domMutationObserver.disconnect();
			insertedRoots.clear();
		}
		domMutationObserverActive = shouldObserve;
	}

	function onViewportGeometryChanged() {
		if (!selectionMode || hiddenForScreenshot) return;
		var isMulti = multiSelectElements.size > 0;
		var hasSelection = (frozen && lastHoveredElement) || isMulti;
		refreshSelectionGeometry();
		refreshLaunchGroupBoxes();
		if (!hasSelection) return;
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(function() {
			if (!selectionMode || hiddenForScreenshot) return;
			refreshSelectionGeometry();
			refreshLaunchGroupBoxes();
			if (lastHoveredElement) {
				var isM = multiSelectElements.size > 0;
				sendToHost('element-picked', {
					element: buildPayload(lastHoveredElement, hueIndexForElement(lastHoveredElement)),
					altKey: false,
					isNavigation: true,
					shiftKey: isM,
					multiSelectPayloads: isM ? getMultiSelectPayloads() : undefined,
				});
			}
		}, 150);
	}

	function onAltKeyDown(ev) {
		if (ev.key === 'Alt' && !altHeld) {
			altHeld = true;
			refreshHoverHues();
		}
	}

	// The preload still forwards the key to Glass, which drives the walk; this
	// only keeps the focused page from also scrolling under the highlight.
	function onArrowKeyDown(ev) {
		if ((ev.key === 'ArrowUp' || ev.key === 'ArrowDown')
			&& !ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && canTraverseHover()) {
			ev.preventDefault();
		}
	}

	function onAltKeyUp(ev) {
		if (ev.key === 'Alt' && altHeld) {
			altHeld = false;
			refreshHoverHues();
		}
	}

	function onWindowBlur() {
		if (altHeld) {
			altHeld = false;
			refreshHoverHues();
		}
	}

	// [target, type, handler, capture] in registration order.
	function selectionListeners() {
		return [
			[document, 'mousemove', onMouseMove, false],
			[document, 'click', onClick, true],
			...['mousedown', 'mouseup', 'pointerdown', 'pointerup'].map(type => [document, type, blockEvent, true]),
			[document, 'keydown', onAltKeyDown, true],
			[document, 'keydown', onArrowKeyDown, true],
			[document, 'keyup', onAltKeyUp, true],
			[window, 'blur', onWindowBlur, false],
			[window, 'resize', onViewportGeometryChanged, false],
			// Registered with selection rather than with an edit, so window capture
			// listeners the page adds after the picker still run after this one.
			...TEXT_EDIT_ISOLATED_EVENTS.map(type => [window, type, onTextEditEvent, true]),
			[document, 'scroll', onScrollGeometryChanged, true],
		];
	}

	function enableSelection() {
		if (selectionMode) return;
		selectionMode = true;
		endedTextEditRequestId = null;
		swallowTextEditPressClick = false;
		frozen = false;
		createHighlightElements();

		if (!cursorStyleOverride) {
			cursorStyleOverride = document.createElement('style');
			cursorStyleOverride.textContent = ${JSON.stringify(r)};
			document.head.appendChild(cursorStyleOverride);
		}

		for (const [target, type, handler, capture] of selectionListeners()) {
			target.addEventListener(type, handler, capture);
		}
		if (hasAnnotationAnchors()) {
			// A set that arrived while selection was off has not been
			// measured against the live page yet.
			markAnchorsForRetry();
			refreshDomMutationObserver();
			scheduleGeometryRefresh();
		}
	}

	function disableSelection() {
		// Closing design mode leaves the edit, keeping the typed text.
		endTextEdit('commit', { kind: 'leave', press: null });
		endedTextEditRequestId = null;
		swallowTextEditPressClick = false;
		clearTimeout(resizeTimer);
		clearTimeout(reconcileRetryTimer);
		reconcileRetryTimer = 0;
		pendingReconnects.clear();
		dirtyFingerprintElements.clear();
		insertedRoots.clear();
		reconcileHasNewCandidates = false;
		selectionSettleDirty = false;
		clearAnnotationAnchors();
		trackedRegionAnchor = null;
		if (domMutationObserver) domMutationObserver.disconnect();
		domMutationObserverActive = false;
		selectionMode = false;
		frozen = false;
		frozenSelectionHueIndex = 0;
		altHeld = false;
		hoverSuppressed = false;
		annotating = false;
		hiddenForScreenshot = false;
		screenshotHideTokens.clear();
		lastHoveredElement = null;
		hoverPath = null;
		sendHoveredRect(null);
		clearAllMultiSelect();
		clearLaunchGroups();

		if (cursorStyleOverride) {
			cursorStyleOverride.remove();
			cursorStyleOverride = null;
		}

		removeHighlightElements();

		for (const [target, type, handler, capture] of selectionListeners()) {
			target.removeEventListener(type, handler, capture);
		}
	}

	function unfreezeSelection() {
		frozen = false;
		refreshSelectionGeometry();
		refreshDomMutationObserver();
	}

	// Null when the point hits nothing more specific than the document.
	function regionAnchorElementAt(x, y) {
		const hit = document.elementFromPoint(x, y);
		const el = hit && !isPickerOverlayNode(hit) ? bubbleToMeaningfulElement(hit) : null;
		return !el || el === document.body || el === document.documentElement ? null : el;
	}

	function regionAnchorAt(x, y) {
		return buildPayload(regionAnchorElementAt(x, y) || document.documentElement, 0);
	}

	function trackRegionAnchorAt(x, y) {
		const anchor = regionAnchorElementAt(x, y);
		trackedRegionAnchor = anchor ? new WeakRef(anchor) : null;
		return trackedRegionAnchorRect();
	}

	function trackedRegionAnchorRect() {
		const anchor = trackedRegionAnchor?.deref();
		return anchor && anchor.isConnected ? plainRect(anchor.getBoundingClientRect()) : null;
	}

${Zv_}

	window.__cursorPicker = {
		bubbleToMeaningfulElement,
		getElementPath,
		buildPayload,
		regionAnchorAt,
		trackRegionAnchorAt,
		trackedRegionAnchorRect,
		markCss,
		unmarkCss,
		readCss,
		previewCss,
		previewText,
	};

	// The keydown never reaches the preload's own listener, so the preload's
	// shortcut table decides here whether Glass takes the chord.
	function forwardBrowserShortcut(ev) {
		const bridge = ${e};
		if (!bridge || typeof bridge.forwardKeydown !== 'function') return false;
		return bridge.forwardKeydown({
			key: ev.key,
			code: ev.code,
			keyCode: ev.keyCode,
			shiftKey: ev.shiftKey,
			altKey: ev.altKey,
			ctrlKey: ev.ctrlKey,
			metaKey: ev.metaKey,
			repeat: ev.repeat,
		}) === true;
	}

${e__}

	function repaintHoverHighlight() {
		pillContentElement = null;
		// A multi-select leaves lastHoveredElement set with no hover box;
		// repainting it would strand a hover box over that pick. A frozen pick
		// keeps its box even after alt-appended picks.
		if (!hiddenForScreenshot && lastHoveredElement && (frozen || multiSelectElements.size === 0)) {
			updateHighlight(lastHoveredElement);
		}
	}

	function onPickerCommand(data) {
		if (!data || typeof data !== 'object') return;
		// The host sends these from its own pointer handlers, so its overlay is
		// taking pointer input again and no later page press is one it missed.
		if (data.type === 'hover-at' || data.type === 'scroll-by-at' || data.type === 'pick-element-at') {
			endedTextEditRequestId = null;
		}
		if (data.type === 'enable-element-selection') {
			enableSelection();
		} else if (data.type === 'disable-element-selection') {
			disableSelection();
		} else if (data.type === 'unfreeze-element-selection') {
			unfreezeSelection();
		} else if (data.type === 'hide-picker-highlight') {
			hideHighlightForScreenshot(data.token);
		} else if (data.type === 'restore-picker-highlight') {
			restoreHighlight(data.token);
		} else if (data.type === 'set-show-hint') {
			hintMode = !!data.value;
			repaintHoverHighlight();
		} else if (data.type === 'set-annotating') {
			annotating = !!data.value;
			repaintHoverHighlight();
			// The selection ring may have gained or lost its pad; the next hover redraws the preview.
			updateHoverPreview(null);
		} else if (data.type === 'clear-hover') {
			lastHoveredElement = null;
			hoverPath = null;
			updateHighlight(null);
			updateHoverPreview(null);
			sendHoveredRect(null);
			refreshDomMutationObserver();
		} else if (data.type === 'set-picker-hover-suppressed') {
			hoverSuppressed = !!data.value;
			if (hoverSuppressed) {
				hoverPath = null;
				updateHoverPreview(null);
				sendHoveredRect(null);
				if (!frozen && multiSelectElements.size === 0) {
					lastHoveredElement = null;
					updateHighlight(null);
				}
			} else if (!hiddenForScreenshot) {
				// Only restore-picker-highlight may clear the screenshot
				// hide; an unsuppress mid-capture (pointer leaving the
				// comment input during submit) must not redraw the boxes
				// into the capture.
				restoreHighlight();
			}
		} else if (data.type === 'clear-multi-select') {
			clearAllMultiSelect();
			updateHoverPreview(null);
			refreshDomMutationObserver();
		} else if (data.type === 'promote-selection-to-group') {
			promoteSelectionToGroup(data.groupId, data.uids);
		} else if (data.type === 'mark-group-ready') {
			markLaunchGroupReady(data.groupId);
		} else if (data.type === 'demote-group-to-selection') {
			demoteGroupToSelection(
				data.groupId,
				data.restoreSelection === true
			);
		} else if (data.type === 'remove-picked-element') {
			const uid = typeof data.uid === 'string' ? data.uid : null;
			if (!uid) return;
			removeSelectionForUid(uid);
			updateHoverPreview(null);
			refreshDomMutationObserver();
		} else if (data.type === 'hover-at') {
			if (!selectionMode || hoverSuppressed) return;
			lastMouseX = data.x;
			lastMouseY = data.y;
			// The host already sends at most one hover per frame. Apply it
			// immediately instead of waiting for a second renderer's RAF.
			if (!rafPending) updateHoverAt(data.x, data.y);
		} else if (data.type === 'traverse-hover') {
			traverseHover(data.direction);
		} else if (data.type === 'scroll-by-at') {
			// Scrolling mid-capture would shift the content out from under
			// the element crop computed at pick time.
			if (!selectionMode || hiddenForScreenshot) return;
			scrollByAt(document, data.x, data.y, data.deltaX, data.deltaY);
			if (!hoverSuppressed) {
				// The content under the cursor moved. Clearing the dedupe uid
				// forces a rect resend to the host even when the same element
				// stays under the cursor (its viewport rect changed).
				lastSentHoveredUid = null;
				scheduleHoverUpdateAt(data.x, data.y);
			}
		} else if (data.type === 'cancel-design-overlay') {
			endTextEdit('revert');
			dropSelection();
			hoverSuppressed = false;
			hiddenForScreenshot = false;
			screenshotHideTokens.clear();
			sendHoveredRect(null);
			// Cancel ends the current selection protocol. Keep reconnects that
			// belong to persistent launch shimmers and annotation anchors, but
			// discard every deferred selection settle so it cannot publish
			// into the next draft.
			for (const uid of Array.from(pendingReconnects.keys())) {
				if (!outlivesDraft(uid)) {
					pendingReconnects.delete(uid);
				}
			}
			for (const element of Array.from(dirtyFingerprintElements)) {
				const uid = cursorElementIdMap.get(element);
				if (!uid || !outlivesDraft(uid)) {
					dirtyFingerprintElements.delete(element);
				}
			}
			selectionSettleDirty = false;
			reconcileHasNewCandidates =
				reconcileHasNewCandidates && pendingReconnects.size > 0;
			scheduleReconcileRetry();
			refreshDomMutationObserver();
		} else if (data.type === 'restore-selection') {
			if (!selectionMode) {
				sendToHost('selection-restored', {
					requestId: data.requestId,
					multiSelectPayloads: [],
				});
				return;
			}
			const items = Array.isArray(data.elements)
				? data.elements.slice(0, ${yut})
				: [];
			const resolvedEls = resolveRestoreItems(items);
			dropSelection();
			const resolved = [];
			for (let i = 0; i < items.length; i++) {
				const el = resolvedEls[i];
				if (!el) continue;
				const item = items[i];
				const hueIdx = typeof item.hueIndex === 'number'
					? item.hueIndex
					: resolved.length;
				resolved.push({ el, hueIdx });
			}
			const payloads = resolved.map(({ el, hueIdx }) => buildPayload(el, hueIdx));
			if (resolved.length === 1) {
				const { el, hueIdx } = resolved[0];
				frozen = true;
				frozenSelectionHueIndex = hueIdx;
				lastHoveredElement = el;
				updateHighlight(el);
			} else if (resolved.length > 1) {
				for (const { el, hueIdx } of resolved) {
					const uid = getOrAssignElementId(el);
					if (uid) addMultiSelect(uid, el, hueIdx);
				}
				lastHoveredElement = resolved[resolved.length - 1].el;
				frozen = false;
				updateHighlight(null);
			}
			refreshDomMutationObserver();
			sendToHost('selection-restored', {
				requestId: data.requestId,
				multiSelectPayloads: payloads,
			});
		} else if (data.type === 'begin-text-edit') {
			if (typeof data.x === 'number' && typeof data.y === 'number') {
				beginTextEdit(data.x, data.y, data.requestId);
			}
		} else if (data.type === 'revert-text-edit') {
			if (textEdit && data.requestId === textEdit.requestId) endTextEdit('revert');
		} else if (data.type === 'end-text-edit') {
			if (textEdit && data.requestId === textEdit.requestId) {
				endTextEdit('commit', { kind: 'leave', press: null });
			}
		} else if (data.type === 'set-annotation-anchors') {
			setAnnotationAnchors(Array.isArray(data.anchors) ? data.anchors : []);
		} else if (data.type === 'scroll-annotation-into-view') {
			if (typeof data.id === 'string') scrollAnnotationIntoView(data.id, data.behavior, data.regionOffset);
		} else if (data.type === 'pick-element-at') {
			if (!selectionMode) return;
			const el = document.elementFromPoint(data.x, data.y);
			if (!el || isPickerOverlayNode(el)) return;
			const underPointer = bubbleToMeaningfulElement(el);
			const meaningful = resolveHoverTarget(underPointer);
			hoverPath = null;

			if (data.appendToOverlay === true) {
				const uid = getOrAssignElementId(meaningful);
				const hueIdx = typeof data.hueIndex === 'number'
					? data.hueIndex
					: multiSelectElements.size;
				if (uid && !multiSelectElements.has(uid)) addMultiSelect(uid, meaningful, hueIdx);
				refreshDomMutationObserver();
				updateHoverPreview(null);
				sendToHost('element-picked', {
					element: buildPayload(meaningful, hueIdx),
					altKey: true,
					appendToOverlay: true,
					requestId: data.requestId,
				});
				return;
			}

			if (data.shiftKey === true) {
				seedMultiSelectFromFrozen();
				const startHueIdx = typeof data.hueIndex === 'number'
					? data.hueIndex
					: 0;
				toggleMultiSelect(meaningful, startHueIdx + Math.max(0, multiSelectElements.size));
				if (multiSelectElements.size === 0) {
					// Shift-deselected the last element. Reply as a plain
					// single-pick so the host's pending request gate clears;
					// otherwise submit stays disabled.
					frozen = true;
					frozenSelectionHueIndex = startHueIdx;
					lastHoveredElement = meaningful;
					updateHighlight(meaningful);
					refreshDomMutationObserver();
					sendToHost('element-picked', {
						element: buildPayload(meaningful),
						altKey: data.altKey === true,
						requestId: data.requestId,
					});
					return;
				}
				lastHoveredElement = meaningful;
				updateHighlight(null);
				refreshDomMutationObserver();
				sendToHost('element-picked', {
					element: buildPayload(meaningful, hueIndexForElement(meaningful)),
					altKey: data.altKey === true,
					requestId: data.requestId,
					shiftKey: true,
					multiSelectPayloads: getMultiSelectPayloads(),
				});
				return;
			}

			freezeOn(meaningful, typeof data.hueIndex === 'number' ? data.hueIndex : 0);
			sendToHost('element-picked', {
				element: buildPayload(meaningful, hueIndexForElement(meaningful)),
				altKey: data.altKey === true,
				requestId: data.requestId,
				textEditable: meaningful === underPointer && editableTextLayerAt(data.x, data.y) !== null,
			});
		} else if (NAVIGATION_TARGETS.has(data.type)) {
			if (!selectionMode || !lastHoveredElement) return;
			clearAllMultiSelect();
			const target = NAVIGATION_TARGETS.get(data.type)(lastHoveredElement);
			if (!target) return;
			lastHoveredElement = target;
			frozen = true;
			updateHighlight(target);
			// The preview was placed against the old selection; the next hover redraws it.
			updateHoverPreview(null);
			refreshDomMutationObserver();
			sendToHost('element-picked', {
				element: buildPayload(target, frozenSelectionHueIndex),
				altKey: false,
				isNavigation: true,
			});
		}
	}

	${s}
})();
