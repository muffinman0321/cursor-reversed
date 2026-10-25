
(function() {
	'use strict';

	if (window.__cursorElementPickerInjected) return;
	window.__cursorElementPickerInjected = true;

	if (window !== window.top) return;

	// Element identity is tracked off-DOM via WeakMap to avoid leaking
	// 'data-cursor-element-id' attributes onto the host page. The attribute
	// previously broke Next.js fast-refresh / HMR on customer apps because
	// React reconciliation saw foreign attributes on tracked nodes.
	const elementIdPrefix = 'cursor-el-' + Math.random().toString(36).slice(2, 7) + '-';
	let elementIdCounter = 0;
	const cursorElementIdMap = new WeakMap();
	let selectionMode = false;
	// The element under a region still being noted, so the host can follow it
	// when a resize reflows the page. Held weakly: nothing clears it when the
	// draft ends.
	let trackedRegionAnchor = null;
	let frozen = false;
	// Default true so the first hover shows the hint even if the overlay's
	// initial 'set-show-hint' arrives before this script is injected.
	let hintMode = true;
	// Annotate mode: the hover pill names the element in the annotation chip's words, with no
	// gesture hint; a selection keeps a quiet chip; boxes snap instead of easing.
	let annotating = false;
	let cursorStyleOverride = null;
	let highlightBox = null;
	let identityPill = null;
	let hoverPreviewBox = null;
	// Identity-pill content cache, keyed on what the content depends on. The pill
	// also renders mutable state (innerText suffix, id/class), so this
	// deliberately accepts a stale label while the cursor stays within one
	// element: re-reading innerText is a forced layout on every hover RAF
	// tick, which is the cost this cache exists to remove.
	let pillContentElement = null;
	let pillContentHintMode = null;
	let pillContentAnchor = null;
	let pillContentAnnotating = null;
	let lastHoveredElement = null;
	// ArrowUp/ArrowDown walk the hover target along [element under the pointer,
	// ...ancestors climbed from it], so ArrowDown retraces the same path. The
	// last entry is the target.
	let hoverPath = null;
	let lastSentHoveredUid = null;
	let rafPending = false;
	let lastMouseX = 0;
	let lastMouseY = 0;
	let altHeld = false;
	let hoverSuppressed = false;
	// True while any capture's hide-picker-highlight waits for its
	// restore-picker-highlight. All deferred visual updates (hover RAFs,
	// geometry-refresh RAFs) must no-op while set, or a callback armed before
	// the hide re-shows picker chrome and it gets captured into the submitted
	// screenshot.
	let hiddenForScreenshot = false;
	// Captures can overlap (a text edit's and a region's), so each hide is
	// kept by its token until its own restore.
	const screenshotHideTokens = new Set();
	let frozenSelectionHueIndex = 0;

	const multiSelectBoxes = new Map();
	const multiSelectElements = new Map();
	const multiSelectHueIndices = new Map();
	// Fingerprint (tag/id/class/innerText/tagPositions) captured at pick time
	// and on every in-place edit or rebind, keyed by element; tagPositions
	// also refresh whenever siblings shift. After an in-place DOM swap
	// (hot-module replacement) it re-attaches the pick to the equivalent
	// fresh element. WeakMap keys let replaced elements be collected.
	const selectionFingerprints = new WeakMap();
	// Tracked elements whose subtree mutated in place; their fingerprints
	// re-capture on the next reconcile while still rendered.
	const dirtyFingerprintElements = new Set();
	// uid -> deadline (ms epoch) for a disconnected pick waiting to
	// re-resolve before it is pruned.
	const pendingReconnects = new Map();
	const RECONNECT_GRACE_MS = ${t.reconnectGraceMs ?? 400};
	let reconcileRetryTimer = 0;
	// True when a mutation batch added nodes since the last resolution
	// attempt: only then can a pending disconnect resolve differently.
	let reconcileHasNewCandidates = false;
	// Roots of subtrees inserted since the last reconcile that left no pick
	// waiting to reconnect. A swap's replacement sits under one; a row that
	// only slid into a gone pick's slot does not.
	const insertedRoots = new Set();
	// A rebind or prune happened but the settle notification is still owed
	// (deferred while other disconnects are mid-grace).
	let selectionSettleDirty = false;
	let domMutationObserver = null;
	let domMutationObserverActive = false;

	function sendToHost(channel, data) {
		const bridge = ${e};
		if (bridge) bridge.send(channel, data);
	}

	// Build-time seam: extension builds substitute a predicate that recognizes
	// their own isolated-world UI host. See BrowserElementPickerScriptOptions.
	const isInjectedUiEvent = ${n};
	const isTrustedEvent = ${i};

	const HUE_COLORS = ${CZv};
	function getHueColor(idx) {
		return HUE_COLORS[((idx % HUE_COLORS.length) + HUE_COLORS.length) % HUE_COLORS.length];
	}

	const scrollByAt = ${lWC.toString()};

	const APPEND_HUE_INDICES = ${TZv};
	function currentPickedCount() {
		if (multiSelectElements.size > 0) {
			return multiSelectElements.size;
		}
		if (frozen && lastHoveredElement) {
			return 1;
		}
		return 0;
	}
	function nextPickHueIndex() {
		const count = currentPickedCount();
		if (count <= 0) return 0;
		return APPEND_HUE_INDICES[(count - 1) % APPEND_HUE_INDICES.length];
	}

	function hueIndexForElement(el) {
		const uid = getOrAssignElementId(el);
		if (uid && multiSelectHueIndices.has(uid)) {
			return multiSelectHueIndices.get(uid);
		}
		return frozenSelectionHueIndex;
	}

	function getHoverHueIndex() {
		return altHeld ? nextPickHueIndex() : 0;
	}

	function paintHoverBox(box) {
		const c = getHueColor(getHoverHueIndex());
		box.style.border = '2px solid ' + c.hoverBorder;
		box.style.background = c.hoverBg;
	}

	function refreshHoverHues() {
		if (hoverPreviewBox && hoverPreviewBox.style.display !== 'none') {
			paintHoverBox(hoverPreviewBox);
		}
		if (!frozen && highlightBox && highlightBox.style.display !== 'none') {
			paintHoverBox(highlightBox);
		}
	}

	const SVG_SKIP = new Set([
		'svg', 'path', 'circle', 'rect', 'line', 'polyline',
		'polygon', 'g', 'use', 'defs', 'clippath', 'mask',
	]);

	const INLINE_SKIP = new Set([
		'span', 'em', 'strong', 'b', 'i', 'u', 'small',
		'sub', 'sup', 'br', 'wbr',
	]);

	const STRUCTURAL_SKIP = new Set([
		'html', 'head', 'script', 'style', 'link', 'meta',
		'title', 'base', 'noscript', 'template',
	]);

	const INTERACTIVE_TAGS = new Set([
		'button', 'a', 'input', 'select', 'textarea', 'label',
	]);

	const INTERACTIVE_ROLES = new Set([
		'button', 'link', 'tab', 'menuitem',
		'checkbox', 'radio', 'switch',
	]);

	const IDENTITY_INTERACTIVE_TAGS = new Set([
		'button', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'th', 'td',
	]);

	${Yv_}

	function getOrAssignElementId(element) {
		if (!element || element.nodeType !== Node.ELEMENT_NODE) return null;
		let id = cursorElementIdMap.get(element);
		if (!id) {
			id = elementIdPrefix + (++elementIdCounter);
			cursorElementIdMap.set(element, id);
		}
		return id;
	}

	const getElementPathBase = ${rWC.toString()};
	function getElementPath(element) {
		return getElementPathBase(element, isPickerOverlayNode);
	}

	const getElementTagPositionsBase = ${sWC.toString()};

	const resolveRestoreItemsBase = ${oWC.toString()};
	function resolveRestoreItems(items, options) {
		return resolveRestoreItemsBase(document, items, {
			isPickerNode: isPickerOverlayNode,
			...options,
		});
	}

	function isInserted(element) {
		for (let el = element; el; el = el.parentElement) {
			if (insertedRoots.has(el)) return true;
		}
		return false;
	}

	function isInteractiveOverride(el, tag) {
		if (INTERACTIVE_TAGS.has(tag)) return true;
		const role = el.getAttribute && el.getAttribute('role');
		if (role && INTERACTIVE_ROLES.has(role)) return true;
		if (el.hasAttribute && el.hasAttribute('onclick')) return true;
		if (el.id) return true;
		return false;
	}

	function bubbleToMeaningfulElement(raw) {
		let el = raw;
		let depth = 0;
		while (el && depth < 5) {
			const tag = el.tagName.toLowerCase();
			if (isInteractiveOverride(el, tag)) return el;
			if (!SVG_SKIP.has(tag) && !INLINE_SKIP.has(tag)) return el;
			el = el.parentElement;
			depth++;
		}
		return raw;
	}

	function isPickerOverlayNode(node) {
		if (node === highlightBox || node === identityPill || node === hoverPreviewBox) return true;
		if (node && node.getAttribute && node.getAttribute('data-cursor-picker-multiselect') === 'true') return true;
		if (node && node.getAttribute && node.getAttribute('data-cursor-picker-shimmer') === 'true') return true;
		if (node && node.getAttribute && node.getAttribute('data-cursor-picker-shimmer-sweep') === 'true') return true;
		if (node && node.getAttribute && node.getAttribute('data-cursor-picker-shimmer-styles') === 'true') return true;
		return false;
	}

	function isMeaningfulCandidate(el) {
		if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
		if (isPickerOverlayNode(el)) return false;
		const tag = el.tagName.toLowerCase();
		if (STRUCTURAL_SKIP.has(tag)) return false;
		if (isInteractiveOverride(el, tag)) return true;
		if (SVG_SKIP.has(tag)) return false;
		if (INLINE_SKIP.has(tag)) return false;
		return true;
	}

	function findMeaningfulAncestor(el) {
		if (!el || el === document.body) return null;
		let parent = el.parentElement;
		let depth = 0;
		while (parent && parent !== document.body && depth < 32) {
			if (isPickerOverlayNode(parent)) {
				parent = parent.parentElement;
				depth++;
				continue;
			}
			const tag = parent.tagName.toLowerCase();
			if (STRUCTURAL_SKIP.has(tag)) {
				parent = parent.parentElement;
				depth++;
				continue;
			}
			if (isInteractiveOverride(parent, tag)) return parent;
			if (!SVG_SKIP.has(tag) && !INLINE_SKIP.has(tag)) return parent;
			parent = parent.parentElement;
			depth++;
		}
		if (parent === document.body) return parent;
		return null;
	}

	function findFirstMeaningfulChild(el) {
		if (!el || !el.children || el.children.length === 0) return null;
		for (let i = 0; i < el.children.length; i++) {
			const child = el.children[i];
			if (isPickerOverlayNode(child)) continue;
			if (isMeaningfulCandidate(child)) return child;
			const deeper = findFirstMeaningfulChild(child);
			if (deeper) return deeper;
		}
		return null;
	}

	function findMeaningfulSibling(el, direction) {
		if (!el || !el.parentElement) return null;
		const siblings = [];
		let currentIndex = -1;
		const children = el.parentElement.children;
		for (let i = 0; i < children.length; i++) {
			const child = children[i];
			if (isPickerOverlayNode(child)) continue;
			if (!isMeaningfulCandidate(child)) continue;
			if (child === el) {
				currentIndex = siblings.length;
			}
			siblings.push(child);
		}
		if (siblings.length === 0 || currentIndex === -1) return null;
		if (siblings.length === 1) return null;
		const offset = direction === 'next' ? 1 : -1;
		const nextIndex =
			(currentIndex + offset + siblings.length) % siblings.length;
		return siblings[nextIndex];
	}

	const NAVIGATION_TARGETS = new Map([
		['cursor-design-select-parent', findMeaningfulAncestor],
		['cursor-design-select-first-child', findFirstMeaningfulChild],
		['cursor-design-select-next-sibling', el => findMeaningfulSibling(el, 'next')],
		['cursor-design-select-previous-sibling', el => findMeaningfulSibling(el, 'previous')],
	]);

	function buildIdentityParts(element) {
		const tag = element.tagName.toLowerCase();
		const fwInfo = detectFrameworkInfoCached(element);
		let boldPart = '';
		let lightPart = '';
		if (fwInfo && fwInfo.name) {
			boldPart = fwInfo.name + ' \\u00B7 ';
			lightPart = tag;
		} else if (element.id) {
			lightPart = tag;
			boldPart = '#' + element.id;
		} else if (element.className && typeof element.className === 'string') {
			const first = element.className.trim().split(/\\s+/)[0];
			if (first) {
				lightPart = tag;
				boldPart = '.' + first;
			} else {
				lightPart = tag;
			}
		} else {
			lightPart = tag;
		}

		let suffix = '';
		if (IDENTITY_INTERACTIVE_TAGS.has(tag) || (element.getAttribute && element.getAttribute('role') === 'button')) {
			const innerText = (element.innerText || '').trim();
			if (innerText.length > 0 && innerText.length <= 30) {
				suffix = ' "' + innerText + '"';
			} else if (innerText.length > 30) {
				suffix = ' "' + innerText.substring(0, 27) + '..."';
			}
		}
		return { boldPart, lightPart, suffix };
	}

	// [text, opacity] segments: the component and tag, or the tag then its
	// id or first class.
	function buildAnnotationLabelSegments(element) {
		const tag = element.tagName.toLowerCase();
		const fwInfo = detectFrameworkInfoCached(element);
		if (fwInfo && fwInfo.name) return [[fwInfo.name, 1], ['\\u00B7', 0.55], [tag, 0.75]];
		const firstClass = typeof element.className === 'string'
			? element.className.trim().split(/\\s+/)[0]
			: '';
		const token = element.id ? '#' + element.id : firstClass ? '.' + firstClass : '';
		return token ? [[tag, 0.75], [token, 1]] : [[tag, 0.75]];
	}

	// Write-only: callers pass precomputed identity parts so the layout
	// reads in buildIdentityParts stay ahead of any style writes.
	function renderPillContent(parts, showHint) {
		while (identityPill.firstChild) identityPill.firstChild.remove();

		const line = document.createElement('div');
		line.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
		if (Array.isArray(parts)) {
			parts.forEach(([text, opacity], index) => {
				const segment = document.createElement('span');
				segment.textContent = text;
				segment.style.opacity = String(opacity);
				if (index > 0) segment.style.marginLeft = '4px';
				line.appendChild(segment);
			});
		} else {
			for (const [text, fontWeight] of [[parts.boldPart, '500'], [parts.lightPart, '400'], [parts.suffix, '400']]) {
				if (!text) continue;
				const segment = document.createElement('span');
				segment.style.fontWeight = fontWeight;
				segment.textContent = text;
				line.appendChild(segment);
			}
		}
		identityPill.appendChild(line);

		if (showHint) {
			const hint = document.createElement('div');
			hint.style.cssText = 'font-weight:400;margin-top:4px;opacity:0.85;white-space:nowrap;';
			hint.textContent = 'Click to select, drag to draw';
			identityPill.appendChild(hint);
		}
	}

	// The identity fields the reconnect matcher compares. tagPositions stays
	// in the page: buildPayload copies only the other fields to the host.
	function fingerprintOf(element) {
		const className = typeof element.className === 'string'
			? element.className
			: (element.className && element.className.baseVal) || '';
		return {
			tagName: String(element.tagName).substring(0, ${CUl}),
			id: String(element.id || '').substring(0, ${xUl}),
			className: String(className).substring(0, ${AUl}),
			innerText: element.innerText ? element.innerText.substring(0, 200) : '',
			tagPositions: getElementTagPositionsBase(element, isPickerOverlayNode),
		};
	}

	function buildPayload(element, hueIndex) {
		const rect = element.getBoundingClientRect();
		const cs = window.getComputedStyle(element);
		const fingerprint = fingerprintOf(element);
		const fwInfo = detectFrameworkInfoCached(element);
		const payload = {
			tagName: fingerprint.tagName,
			id: fingerprint.id,
			uniqueId: String(getOrAssignElementId(element) || '').substring(0, ${C6i}),
			className: fingerprint.className,
			innerText: fingerprint.innerText,
			path: getElementPath(element).substring(0, ${RUl}),
			// Keep page payloads within the host validator's ceilings.
			attributes: Array.from(element.attributes || [])
				.slice(0, ${IUl})
				.map(a => ({
					name: String(a.name).substring(0, ${TUl}),
					value: String(a.value).substring(0, ${EUl}),
				})),
			rect: plainRect(rect),
			styles: {
				color: String(cs.color).substring(0, ${wBe}),
				backgroundColor: String(cs.backgroundColor).substring(0, ${wBe}),
				fontSize: String(cs.fontSize).substring(0, ${wBe}),
				fontFamily: String(cs.fontFamily).substring(0, ${PUl}),
				display: String(cs.display).substring(0, ${wBe}),
				position: String(cs.position).substring(0, ${wBe})
			},
			component: fwInfo ? String(fwInfo.name).substring(0, ${T6i}) : undefined,
			componentStack: fwInfo && fwInfo.stack.length > 0
				? fwInfo.stack.map(name => String(name).substring(0, ${T6i}))
				: undefined,
			framework: fwInfo ? fwInfo.framework : undefined,
			componentPropsJson: undefined,
		};
		if (typeof hueIndex === 'number') {
			payload.hueIndex = hueIndex;
		}
		if (element.isConnected) {
			selectionFingerprints.set(element, fingerprint);
		}
		return payload;
	}

	// Lighter-weight capture than buildPayload for fingerprint refreshes.
	function captureSelectionFingerprint(element) {
		if (element.isConnected) selectionFingerprints.set(element, fingerprintOf(element));
	}

	const PILL_MAX_WIDTH = 320;
	const PILL_HEIGHT = 28;
	const HOVER_BORDER_DEFAULT = '2px solid rgba(58,150,221,0.5)';
	const HOVER_BG_DEFAULT = 'transparent';
	const SELECTED_BORDER_DEFAULT = '2px solid #3a96dd';
	const SELECTED_BG_DEFAULT = 'rgba(58,150,221,0.08)';
	const TEXT_LAYER_SELECTION_PAD = 5;
	const HIGHLIGHT_GEOMETRY_TRANSITION = 'left 0.08s ease,top 0.08s ease,width 0.08s ease,height 0.08s ease';
	const VIVID_PILL_CHIP = {
		padding: '6px 12px',
		borderRadius: '8px',
		font: '500 13px system-ui,-apple-system,sans-serif',
		background: 'rgba(58,150,221,0.9)',
		boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
		backdropFilter: '',
	};
	// Placement measures the quiet chip: a 16px line plus 2px padding above and below.
	const QUIET_CHIP_HEIGHT = 20;
	const QUIET_CHIP_PADDING_X = 16;
	const QUIET_CHIP_GAP = 2;
	const QUIET_PILL_CHIP = {
		padding: '2px ' + QUIET_CHIP_PADDING_X / 2 + 'px',
		borderRadius: '6px',
		font: '500 11px/16px system-ui,-apple-system,sans-serif',
		background: 'rgba(58,150,221,0.75)',
		boxShadow: 'none',
		backdropFilter: 'blur(8px) saturate(1.4)',
	};

	// Annotate mode snaps the hover boxes between elements instead of easing them.
	function highlightGeometryTransition() {
		return annotating ? 'none' : HIGHLIGHT_GEOMETRY_TRANSITION;
	}

	function createHighlightElements() {
		if (highlightBox) return;
		highlightBox = document.createElement('div');
		highlightBox.setAttribute('data-cursor-picker-highlight', 'true');
		highlightBox.style.cssText =
			'position:fixed;border:' + HOVER_BORDER_DEFAULT + ';background:' + HOVER_BG_DEFAULT + ';' +
			'border-radius:${ELn}px;pointer-events:none;z-index:2147483647;transition:' + HIGHLIGHT_GEOMETRY_TRANSITION + ';display:none;';
		document.body.appendChild(highlightBox);

		identityPill = document.createElement('div');
		identityPill.setAttribute('data-cursor-picker-pill', 'true');
		identityPill.style.cssText =
			'position:fixed;color:#fff;pointer-events:none;white-space:nowrap;z-index:2147483647;' +
			'max-width:' + PILL_MAX_WIDTH + 'px;overflow:hidden;text-overflow:ellipsis;display:none;';
		document.body.appendChild(identityPill);

		hoverPreviewBox = document.createElement('div');
		hoverPreviewBox.setAttribute('data-cursor-picker-hover-preview', 'true');
		hoverPreviewBox.style.cssText =
			'position:fixed;border:' + HOVER_BORDER_DEFAULT + ';background:' + HOVER_BG_DEFAULT + ';' +
			'border-radius:${ELn}px;pointer-events:none;z-index:2147483645;transition:' + HIGHLIGHT_GEOMETRY_TRANSITION + ';display:none;';
		document.body.appendChild(hoverPreviewBox);
	}

	function removeHighlightElements() {
		if (highlightBox) { highlightBox.remove(); highlightBox = null; }
		if (identityPill) { identityPill.remove(); identityPill = null; }
		if (hoverPreviewBox) { hoverPreviewBox.remove(); hoverPreviewBox = null; }
		pillContentElement = null;
	}

	function createMultiSelectBox(hueIndex) {
		const color = getHueColor(hueIndex || 0);
		const box = document.createElement('div');
		box.setAttribute('data-cursor-picker-multiselect', 'true');
		box.style.cssText =
			'position:fixed;border:2px solid ' + color.border + ';background:' + color.bg + ';' +
			'border-radius:${ELn}px;pointer-events:none;z-index:2147483646;display:none;';
		document.body.appendChild(box);
		return box;
	}

	function plainRect(rect) {
		return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
	}

	function applyBoxRect(box, rect) {
		box.style.display = '';
		box.style.left = rect.left + 'px';
		box.style.top = rect.top + 'px';
		box.style.width = rect.width + 'px';
		box.style.height = rect.height + 'px';
	}

	function updateMultiSelectBox(box, element) {
		applyBoxRect(box, element.getBoundingClientRect());
	}

	function refreshAllMultiSelectBoxes() {
		// Read every rect before writing any box style: the boxes live in the
		// same layout tree, so interleaved read/write would force one reflow
		// per selected element. Disconnected elements are skipped: their rect
		// is all zeros and their box is hidden while reconciliation waits for
		// the element to come back.
		const updates = [];
		for (const [uid, box] of multiSelectBoxes) {
			const el = multiSelectElements.get(uid);
			if (el && el.isConnected) updates.push([box, el.getBoundingClientRect()]);
		}
		for (const [box, rect] of updates) {
			applyBoxRect(box, rect);
		}
	}

	function currentSelectionEntries() {
		const entries = [];
		const seenUids = new Set();
		if (frozen && lastHoveredElement) {
			const uid = getOrAssignElementId(lastHoveredElement);
			if (uid) {
				seenUids.add(uid);
				entries.push({ uid, el: lastHoveredElement });
			}
		}
		for (const [uid, el] of multiSelectElements.entries()) {
			if (!seenUids.has(uid)) entries.push({ uid, el });
		}
		return entries;
	}

	// Reconciliation is keyed by logical uid, not by visual owner. A selection
	// box and a launch shimmer may intentionally own the same uid at once; HMR
	// must rebind both to the same replacement rather than making them compete
	// for it as independent restore items.
	function trackedSelectionEntries() {
		const byUid = new Map(
			currentSelectionEntries().map(entry => [entry.uid, entry.el])
		);
		for (const [uid, membership] of launchMemberships) {
			trackPreferringConnected(byUid, uid, membership.element);
		}
		mergeAnchorTrackedEntries(byUid);
		return Array.from(byUid, ([uid, el]) => ({ uid, el }));
	}

	function trackPreferringConnected(byUid, uid, element) {
		const existing = byUid.get(uid);
		if (!existing || (!existing.isConnected && element.isConnected)) {
			byUid.set(uid, element);
		}
	}

	function ownsSelectionUid(uid) {
		return multiSelectElements.has(uid) || !!(
			frozen &&
			lastHoveredElement &&
			cursorElementIdMap.get(lastHoveredElement) === uid
		);
	}

	function rebindTrackedUid(uid, replacement) {
		cursorElementIdMap.set(replacement, uid);
		if (multiSelectElements.has(uid)) {
			multiSelectElements.set(uid, replacement);
		}
		if (
			frozen &&
			lastHoveredElement &&
			cursorElementIdMap.get(lastHoveredElement) === uid
		) {
			lastHoveredElement = replacement;
		}
		const membership = launchMemberships.get(uid);
		if (membership) membership.element = replacement;
		const displaced = launchDisplacedStacks.get(uid);
		if (displaced) {
			for (const snapshot of displaced) snapshot.element = replacement;
		}
		rebindAnchorMembers(uid, replacement);
	}

${Qv_}

	function removeSelectionForUid(uid) {
		dropMultiSelect(uid);
		if (
			frozen &&
			lastHoveredElement &&
			cursorElementIdMap.get(lastHoveredElement) === uid
		) {
			frozen = false;
			lastHoveredElement = null;
			updateHighlight(null);
		}
	}

	function scheduleReconcileRetry() {
		clearTimeout(reconcileRetryTimer);
		reconcileRetryTimer = 0;
		if (pendingReconnects.size === 0) return;
		const delay = Math.max(
			0,
			Math.min(...pendingReconnects.values()) - Date.now()
		);
		reconcileRetryTimer = setTimeout(function () {
			reconcileRetryTimer = 0;
			// A capture in progress defers visual work; restore-picker-highlight
			// re-runs refreshSelectionGeometry and picks the pending work up.
			if (!selectionMode || hiddenForScreenshot) return;
			refreshSelectionGeometry();
			refreshLaunchGroupBoxes();
		}, delay);
	}

	// A settle replaces the host's payloads wholesale through the same
	// element-picked/isNavigation shape the resize resend already uses, so
	// path/attributes/rects stay truthful for whichever elements the picks
	// are now bound to. Only a fully emptied selection goes out as a bare
	// resync: retaining nothing is what moves the open draft to the composer.
	function notifySelectionSettled() {
		const connected = currentSelectionEntries().filter(entry => entry.el.isConnected);
		if (connected.length === 0) {
			sendToHost('selection-resynced', { multiSelectPayloads: [] });
			return;
		}
		const payloads = connected.map(entry =>
			buildPayload(entry.el, hueIndexForElement(entry.el))
		);
		if (payloads.length === 1) {
			sendToHost('element-picked', {
				element: payloads[0],
				altKey: false,
				isNavigation: true,
			});
			return;
		}
		sendToHost('element-picked', {
			element: payloads[payloads.length - 1],
			altKey: false,
			isNavigation: true,
			shiftKey: true,
			multiSelectPayloads: payloads,
		});
	}

	// HMR frameworks (Vite, Next.js fast refresh) replace DOM subtrees in
	// place without a navigation, so the tracked element objects disconnect
	// while their logical elements re-render. Re-attach each disconnected
	// pick to the element its fingerprint resolves to (its kept slot, or a
	// unique match), keeping the host-visible uid stable so chips, mentions,
	// and the open draft survive. Unresolved picks get a short grace window
	// (a React remount settles within a frame or two); only after it do they
	// prune.
	// The host hears one settle notification once every disconnect has
	// settled \u2014 notifying earlier would evict a pick about to re-resolve.
	function reconcileDisconnectedSelections() {
		retryMissingAnchors();
		const entries = trackedSelectionEntries();
		if (dirtyFingerprintElements.size > 0) {
			// In-place text/class edits mutate identity fields without a
			// disconnect; refresh those fingerprints while the elements are
			// still rendered so a later swap can still match.
			for (const entry of entries) {
				if (entry.el.isConnected && dirtyFingerprintElements.has(entry.el)) {
					captureSelectionFingerprint(entry.el);
				}
			}
			dirtyFingerprintElements.clear();
		}
		const disconnected = entries.filter(entry => !entry.el.isConnected);
		const disconnectedUids = new Set(disconnected.map(entry => entry.uid));
		for (const uid of Array.from(pendingReconnects.keys())) {
			if (!disconnectedUids.has(uid)) pendingReconnects.delete(uid);
		}
		if (disconnected.length === 0) {
			insertedRoots.clear();
			if (pendingReconnects.size === 0 && selectionSettleDirty) {
				selectionSettleDirty = false;
				notifySelectionSettled();
			}
			return;
		}
		const now = Date.now();
		const hasNewDisconnects = disconnected.some(
			entry => !pendingReconnects.has(entry.uid)
		);
		const deadlineReached = disconnected.some(entry => {
			const deadline = pendingReconnects.get(entry.uid);
			return deadline !== undefined && now >= deadline;
		});
		// Resolution scans same-tag elements and reads innerText on prefix
		// matches, so run it only when its answer can have changed: a fresh
		// disconnect, new nodes since the last attempt, or a due deadline.
		const attemptResolve =
			hasNewDisconnects || reconcileHasNewCandidates || deadlineReached;
		reconcileHasNewCandidates = false;
		// One element can sit under several tracked uids (a pin re-attached by
		// fingerprint keeps its own uid on an element the draft owns), so
		// resolve each element once and give its replacement to every uid on
		// it; the replacement keeps the uid the element itself carried.
		let replacementFor = null;
		if (attemptResolve) {
			const disconnectedEls = Array.from(new Set(disconnected.map(entry => entry.el)));
			const items = disconnectedEls.map(el => selectionFingerprints.get(el) || null);
			// An element already backing a connected tracked pick or shimmer
			// is spoken for: it neither counts toward ambiguity nor can be
			// stolen by a disconnected pick with the same fingerprint.
			const reserved = new Set();
			for (const entry of entries) {
				if (entry.el.isConnected) reserved.add(entry.el);
			}
			const resolvedEls = resolveRestoreItems(items, {
				isReserved: el => reserved.has(el),
				isInserted,
			});
			// A slot match may have changed class or text, so the next swap
			// compares against each replacement as it is now.
			for (const el of resolvedEls) {
				if (el) captureSelectionFingerprint(el);
			}
			replacementFor = new Map(disconnectedEls.map((el, i) => [el, resolvedEls[i]]));
		}
		const rebound = [];
		for (const entry of disconnected) {
			const replacement = replacementFor ? replacementFor.get(entry.el) : null;
			if (replacement) {
				pendingReconnects.delete(entry.uid);
				rebindTrackedUid(entry.uid, replacement);
				rebound.push(entry.uid);
				const ownerUid = cursorElementIdMap.get(entry.el);
				if (ownerUid && ownerUid !== entry.uid && disconnectedUids.has(ownerUid)) {
					cursorElementIdMap.set(replacement, ownerUid);
				}
				if (ownsSelectionUid(entry.uid)) selectionSettleDirty = true;
				continue;
			}
			const deadline = pendingReconnects.get(entry.uid);
			if (deadline === undefined) {
				pendingReconnects.set(entry.uid, now + RECONNECT_GRACE_MS);
				// Hide the stale box while the pick waits: a box floating at
				// the pre-swap rect points at nothing either way. (The frozen
				// highlight hides through updateHighlight's disconnect guard.)
				const selectionBox = multiSelectBoxes.get(entry.uid);
				if (selectionBox) selectionBox.style.display = 'none';
				const membership = launchMemberships.get(entry.uid);
				if (membership) membership.box.style.display = 'none';
				continue;
			}
			if (now < deadline) continue;
			// Grace expired: the element is really gone.
			pendingReconnects.delete(entry.uid);
			if (ownsSelectionUid(entry.uid)) {
				removeSelectionForUid(entry.uid);
				selectionSettleDirty = true;
			}
			if (launchMemberships.has(entry.uid)) {
				removeLaunchMembership(entry.uid);
			}
			detachAnnotationAnchorUid(entry.uid);
		}
		if (rebound.length > 0) renderQueuePreviews(rebound);
		if (pendingReconnects.size > 0) {
			scheduleReconcileRetry();
			return;
		}
		insertedRoots.clear();
		refreshDomMutationObserver();
		if (selectionSettleDirty) {
			selectionSettleDirty = false;
			notifySelectionSettled();
		}
	}

	// The queue's CSS and text previews, rendered again once a pin binds or
	// rebinds.
	function renderQueuePreviews(uids) {
		renderPreview();
		reapplyTextPreview(uids);
	}

	// Geometry refresh plus DOM-disconnect reconciliation. Rebinds and
	// evictions are reported to the host once settled, as fresh payloads or
	// an empty resync.
	// Pin rects go out only from the once-per-frame refresh, so a timer, a
	// resize or a host set never adds a second annotation-anchors in a frame.
	function refreshSelectionGeometry(isFrame) {
		reconcileDisconnectedSelections();
		const anchorRects = isFrame ? measureAnnotationAnchors() : null;
		refreshAllMultiSelectBoxes();
		if (frozen && lastHoveredElement) {
			updateHighlight(lastHoveredElement);
		}
		if (isFrame) {
			sendAnnotationAnchors(anchorRects);
		} else if (hasAnnotationAnchors()) {
			scheduleGeometryRefresh();
		}
	}

	function addMultiSelect(uid, element, hueIndex) {
		multiSelectElements.set(uid, element);
		multiSelectHueIndices.set(uid, hueIndex);
		const box = createMultiSelectBox(hueIndex);
		updateMultiSelectBox(box, element);
		multiSelectBoxes.set(uid, box);
	}

	function dropMultiSelect(uid) {
		const box = multiSelectBoxes.get(uid);
		if (box) box.remove();
		multiSelectBoxes.delete(uid);
		multiSelectElements.delete(uid);
		multiSelectHueIndices.delete(uid);
	}

	function toggleMultiSelect(element, hueIndex) {
		const uid = getOrAssignElementId(element);
		if (!uid) return false;
		if (multiSelectElements.has(uid)) {
			dropMultiSelect(uid);
			refreshHoverHues();
			return false;
		}
		addMultiSelect(uid, element, typeof hueIndex === 'number' ? hueIndex : multiSelectElements.size);
		refreshHoverHues();
		return true;
	}

	function freezeOn(element, hueIndex) {
		clearAllMultiSelect();
		lastHoveredElement = element;
		frozen = true;
		frozenSelectionHueIndex = hueIndex;
		updateHighlight(element);
		updateHoverPreview(null);
		refreshDomMutationObserver();
	}

	// The multi-select clears first: its hue refresh reads the old frozen flag.
	function dropSelection() {
		clearAllMultiSelect();
		frozen = false;
		frozenSelectionHueIndex = 0;
		lastHoveredElement = null;
		updateHighlight(null);
		updateHoverPreview(null);
	}

	function clearAllMultiSelect() {
		for (const box of multiSelectBoxes.values()) box.remove();
		multiSelectBoxes.clear();
		multiSelectElements.clear();
		multiSelectHueIndices.clear();
		refreshHoverHues();
	}

	function getMultiSelectPayloads() {
		const payloads = [];
		for (const [uid, el] of multiSelectElements.entries()) {
			payloads.push(buildPayload(el, multiSelectHueIndices.get(uid)));
		}
		return payloads;
	}

${Jv_