JHC = L({
    "use-browser-device-inspection.react.js"() {
      "use strict";

      E(), Wv_();
    }
  }),
  cSc,
  uSc,
  dSc,
  hSc,
  zv_,
  Vv_,
  Kv_,
  Yv_,
  Xv_ = L({
    "browser-element-picker-framework-detection.js"() {
      "use strict";

      E(), cSc = "cursor-picker-component-query", uSc = "cursor-picker-component-result", dSc = "__cursorPickerComponentProbe", hSc = 5, zv_ = JSON.stringify(["react", "vue", "svelte"]), Vv_ = `
	const NON_COMPONENT_PREFIXES = ['_', '$', 'Primitive.', 'Slot.'];

	const FRAMEWORK_INTERNAL_NAMES = new Set([
		'Suspense', 'Fragment', 'StrictMode', 'Profiler', 'SuspenseList',
		'InnerLayoutRouter', 'RedirectErrorBoundary', 'RedirectBoundary',
		'HTTPAccessFallbackErrorBoundary', 'HTTPAccessFallbackBoundary',
		'LoadingBoundary', 'ErrorBoundary', 'InnerScrollAndFocusHandler',
		'ScrollAndFocusHandler', 'RenderFromTemplateContext', 'OuterLayoutRouter',
		'DevRootHTTPAccessFallbackBoundary', 'AppDevOverlayErrorBoundary',
		'AppDevOverlay', 'HotReload', 'Router', 'ErrorBoundaryHandler',
		'AppRouter', 'ServerRoot', 'SegmentStateProvider', 'RootErrorBoundary',
		'LoadableComponent', 'MotionDOMComponent', 'SlotClone',
	]);

	const MAX_COMPONENT_STACK_DEPTH = ${hSc};

	function isUserComponentName(name) {
		if (!name || name.length <= 1) return false;
		if (name[0] !== name[0].toUpperCase()) return false;
		if (FRAMEWORK_INTERNAL_NAMES.has(name)) return false;
		if (name.endsWith('Provider') || name.endsWith('Context')) return false;
		for (let i = 0; i < NON_COMPONENT_PREFIXES.length; i++) {
			if (name.startsWith(NON_COMPONENT_PREFIXES[i])) return false;
		}
		return true;
	}

	function extractFiberComponentName(fiber) {
		const typeToCheck = fiber.elementType || fiber.type;
		if (!typeToCheck || typeof typeToCheck === 'string') return null;
		let name = null;
		if (typeof typeToCheck === 'function') {
			name = typeToCheck.displayName || typeToCheck.name || null;
		} else if (typeof typeToCheck === 'object' && typeToCheck.$$typeof) {
			if (typeToCheck.render) {
				name = typeToCheck.render.displayName || typeToCheck.render.name || null;
			} else if (typeToCheck.type) {
				const inner = typeToCheck.type;
				name = (typeof inner === 'function' ? (inner.displayName || inner.name) : null) || null;
			}
		}
		return name;
	}

	function getReactFiber(element) {
		if (!element || typeof element !== 'object') return null;
		try {
			const reactKey = Object.keys(element).find(k =>
				k.startsWith('__reactFiber$') || k.startsWith('__reactInternalInstance$')
			);
			if (!reactKey) return null;
			return element[reactKey] || null;
		} catch { return null; }
	}

	function getReactComponentStack(element) {
		const stack = [];
		try {
			let fiber = getReactFiber(element);
			if (!fiber) return stack;
			while (fiber && stack.length < MAX_COMPONENT_STACK_DEPTH) {
				const name = extractFiberComponentName(fiber);
				if (name && isUserComponentName(name)) {
					stack.push(name);
				}
				fiber = fiber.return;
			}
		} catch {}
		return stack;
	}

	function getVueComponentStack(element) {
		const stack = [];
		try {
			let current = element;
			while (current) {
				const component = Reflect.get(current, '__vueParentComponent');
				if (component && typeof component === 'object') {
					let comp = component;
					while (comp && stack.length < MAX_COMPONENT_STACK_DEPTH) {
						const type = comp.type;
						if (type && typeof type === 'object') {
							const name = type.__name || type.name || null;
							if (name && typeof name === 'string') {
								stack.push(name);
							}
						}
						comp = comp.parent;
					}
					break;
				}
				current = current.parentElement;
			}
		} catch {}
		return stack;
	}

	function getSvelteComponentStack(element) {
		const stack = [];
		try {
			let current = element;
			while (current) {
				const meta = Reflect.get(current, '__svelte_meta');
				if (meta && typeof meta === 'object') {
					let m = meta.parent;
					while (m && typeof m === 'object' && stack.length < MAX_COMPONENT_STACK_DEPTH) {
						if (m.componentTag && typeof m.componentTag === 'string') {
							stack.push(m.componentTag);
						}
						m = m.parent;
					}
					break;
				}
				current = current.parentElement;
			}
		} catch {}
		return stack;
	}

	function detectFrameworkInfo(element) {
		const reactStack = getReactComponentStack(element);
		if (reactStack.length > 0) return { framework: 'react', stack: reactStack };
		const vueStack = getVueComponentStack(element);
		if (vueStack.length > 0) return { framework: 'vue', stack: vueStack };
		const svelteStack = getSvelteComponentStack(element);
		if (svelteStack.length > 0) return { framework: 'svelte', stack: svelteStack };
		return null;
	}
`, Kv_ = `
(function() {
	'use strict';
	${Vv_}

	const previous = window.${dSc};
	if (previous && typeof previous.abort === 'function') previous.abort();
	const controller = new AbortController();
	Object.defineProperty(window, '${dSc}', { value: controller, configurable: true });

	window.addEventListener('${cSc}', (event) => {
		event.stopImmediatePropagation();
		const element = event.composedPath()[0];
		const info = element instanceof Element ? detectFrameworkInfo(element) : null;
		window.dispatchEvent(new CustomEvent('${uSc}', {
			detail: JSON.stringify(info),
		}));
	}, { capture: true, signal: controller.signal });
})();
`, Yv_ = `
	const COMPONENT_FRAMEWORKS = new Set(${zv_});
	let componentProbeReply = null;
	window.addEventListener('${uSc}', (event) => {
		componentProbeReply = event.detail;
	});

	function parseComponentProbeReply(reply) {
		if (typeof reply !== 'string') return null;
		let info;
		try { info = JSON.parse(reply); } catch { return null; }
		if (!info || typeof info !== 'object' || !COMPONENT_FRAMEWORKS.has(info.framework)) return null;
		if (!Array.isArray(info.stack)) return null;
		const stack = info.stack
			.filter(name => typeof name === 'string' && name.length > 0)
			.slice(0, ${hSc});
		if (stack.length === 0) return null;
		return { framework: info.framework, name: stack[0], stack };
	}

	function queryComponentProbe(element) {
		componentProbeReply = null;
		element.dispatchEvent(new CustomEvent('${cSc}', { composed: true }));
		const reply = componentProbeReply;
		componentProbeReply = null;
		return parseComponentProbeReply(reply);
	}

	let _cachedFwInfoElement = null;
	let _cachedFwInfoResult = null;

	// Only answers with a name are cached: the probe may not be listening
	// yet, or the framework may not have hydrated the element.
	function detectFrameworkInfoCached(element) {
		if (element === _cachedFwInfoElement) {
			return _cachedFwInfoResult;
		}
		const result = queryComponentProbe(element);
		if (result) {
			_cachedFwInfoElement = element;
			_cachedFwInfoResult = result;
		}
		return result;
	}
`;
    }
  }),
  Qv_,
  eWC = L({
    "browser-element-picker-annotation-anchors.js"() {
      "use strict";

      E(), ice(), Buc(), Qv_ = `
	// id -> { members: [{ uid, element, fingerprint }] }. A member whose
	// element is gone holds element null and reports a null rect. The host
	// sends the whole set again on every overlay mount, so turning selection
	// off drops it.
	const annotationAnchors = new Map();
	// uid -> where that element was last seen, in page coordinates. Outlives
	// the registry so a pin seen earlier in this document keeps its place
	// across a design mode re-entry.
	const lastSeenPageRects = new Map();
	// annotation id -> uid of the element its badge last sat on, so a stacked
	// badge holds that spot once none of its elements is on screen.
	const lastBadgeUids = new Map();
	// Added nodes might hold a missing member since it last tried to
	// re-resolve. Kept apart from reconcileHasNewCandidates so a missing
	// member never re-arms the grace-window retry timer.
	let anchorsHaveNewCandidates = false;
	let lastSentAnchorsJson = null;
	let lastSentDevicePixelRatio = null;
	// A set is answered even when nothing moved: a remounted overlay starts
	// with an empty store.
	let anchorsAnswerOwed = false;

	function hasAnnotationAnchors() {
		return annotationAnchors.size > 0;
	}

	function clearAnnotationAnchors() {
		annotationAnchors.clear();
		anchorsHaveNewCandidates = false;
		lastSentAnchorsJson = null;
		anchorsAnswerOwed = false;
	}

	function markAnchorsForRetry() {
		anchorsHaveNewCandidates = true;
	}

	function* anchorMembers() {
		for (const anchor of annotationAnchors.values()) yield* anchor.members;
	}

	// A missing pin re-resolves only when an added subtree could hold its
	// tag, so a page that streams unrelated DOM does not rescan every frame.
	function noteAddedAnchorCandidates(addedNodeLists) {
		if (anchorsHaveNewCandidates || addedNodeLists.length === 0) return;
		const tags = new Set();
		for (const member of anchorMembers()) {
			if (!member.element && member.fingerprint) {
				tags.add(member.fingerprint.tagName.toLowerCase());
			}
		}
		if (tags.size === 0) return;
		for (const nodes of addedNodeLists) {
			for (const node of nodes) {
				if (node.nodeType !== Node.ELEMENT_NODE) continue;
				for (const tag of tags) {
					if (node.tagName.toLowerCase() === tag || node.getElementsByTagName(tag).length > 0) {
						anchorsHaveNewCandidates = true;
						return;
					}
				}
			}
		}
	}

	// A pin that turns up after the page loaded gets the queue's preview too.
	function retryMissingAnchors() {
		if (!anchorsHaveNewCandidates) return;
		anchorsHaveNewCandidates = false;
		const bound = resolveAnchorMembersByFingerprint([...anchorMembers()]);
		if (bound.length > 0) renderQueuePreviews(bound);
	}

	// Adds each pinned element to the uid -> element map the reconcile walks.
	function mergeAnchorTrackedEntries(byUid) {
		for (const member of anchorMembers()) {
			if (member.uid && member.element) trackPreferringConnected(byUid, member.uid, member.element);
		}
	}

	function rebindAnchorMembers(uid, replacement) {
		const fingerprint = selectionFingerprints.get(replacement);
		for (const member of anchorMembers()) {
			if (member.uid !== uid) continue;
			member.element = replacement;
			if (fingerprint) member.fingerprint = fingerprint;
		}
	}

	function outlivesDraft(uid) {
		return launchMemberships.has(uid) || annotationAnchorsOwnUid(uid);
	}

	function annotationAnchorsOwnUid(uid) {
		for (const member of anchorMembers()) {
			if (member.uid === uid) return true;
		}
		return false;
	}

	// The pinned element is really gone. Its badge stays at the last known
	// place, so the member keeps its latest fingerprint to re-resolve later.
	// It drops the slot: once the element is gone, whatever later fills its
	// position is a different element.
	function detachAnnotationAnchorUid(uid) {
		for (const member of anchorMembers()) {
			if (member.uid !== uid || !member.element) continue;
			member.fingerprint = anchorFingerprintOf(
				selectionFingerprints.get(member.element) || member.fingerprint
			);
			member.element = null;
		}
	}

	// Never carries tagPositions; detach relies on that to drop the slot.
	function anchorFingerprintOf(item) {
		if (!item || typeof item.tagName !== 'string' || !item.tagName) return null;
		return {
			tagName: item.tagName,
			id: typeof item.id === 'string' ? item.id : '',
			className: typeof item.className === 'string' ? item.className : '',
			innerText: typeof item.innerText === 'string' ? item.innerText : '',
		};
	}

	function findConnectedElementByUid(uid, tagName, trackedByUid) {
		if (!uid) return null;
		const tracked = trackedByUid.get(uid);
		if (tracked && tracked.isConnected) return tracked;
		if (!tagName) return null;
		const candidates = document.getElementsByTagName(tagName);
		for (let i = 0; i < candidates.length; i++) {
			if (cursorElementIdMap.get(candidates[i]) === uid) return candidates[i];
		}
		return null;
	}

	function bindAnnotationMember(member, element) {
		member.element = element;
		captureSelectionFingerprint(element);
		member.fingerprint = selectionFingerprints.get(element) || member.fingerprint;
	}

	// Fingerprint fallback for members their uid no longer names: a reload
	// mints fresh uids, and a detached member waits for its element to come
	// back. Members sharing a uid (two notes on one element) resolve together
	// instead of competing for it, and an element another pin already holds
	// is never a candidate. The element takes the member's uid unless the
	// live selection or a launch group already owns it under another, so a
	// later pick of it reports the uid the host stored for the pin. Returns
	// the uids that found their element.
	function resolveAnchorMembersByFingerprint(members) {
		const groups = new Map();
		const bound = new Set();
		for (const member of members) {
			if (member.element) {
				bound.add(member.element);
				continue;
			}
			if (!member.fingerprint) continue;
			const key = member.uid || member;
			const group = groups.get(key);
			if (group) group.push(member);
			else groups.set(key, [member]);
		}
		if (groups.size === 0) return [];
		const grouped = Array.from(groups.values());
		const resolved = resolveRestoreItems(
			grouped.map(group => group[0].fingerprint),
			{ isReserved: el => bound.has(el) }
		);
		const found = [];
		for (let i = 0; i < grouped.length; i++) {
			const element = resolved[i];
			if (!element) continue;
			const uid = grouped[i][0].uid;
			if (uid) found.push(uid);
			const currentUid = cursorElementIdMap.get(element);
			if (
				uid &&
				currentUid !== uid &&
				!(currentUid && (ownsSelectionUid(currentUid) || launchMemberships.has(currentUid)))
			) {
				cursorElementIdMap.set(element, uid);
			}
			for (const member of grouped[i]) bindAnnotationMember(member, element);
		}
		return found;
	}

	function setAnnotationAnchors(rawAnchors) {
		const trackedByUid = new Map(
			trackedSelectionEntries().map(entry => [entry.uid, entry.el])
		);
		const next = new Map();
		// Fresh members, plus kept bound ones so no fresh member takes their
		// elements. Kept members that are still missing wait for an added
		// subtree that could hold them, like between sets.
		const resolving = [];
		for (const raw of rawAnchors.slice(0, ${MUl})) {
			if (
				!raw ||
				typeof raw.id !== 'string' ||
				!raw.id ||
				raw.id.length > ${C6i} ||
				next.has(raw.id)
			) {
				continue;
			}
			const items = Array.isArray(raw.elements)
				? raw.elements.slice(0, ${yut})
				: [];
			const uids = items.map(item => item && typeof item.uid === 'string' ? item.uid : '');
			const existing = annotationAnchors.get(raw.id);
			if (
				existing &&
				existing.members.length === uids.length &&
				existing.members.every((member, i) => member.uid === uids[i])
			) {
				for (const member of existing.members) if (member.element) resolving.push(member);
				next.set(raw.id, existing);
				continue;
			}
			const members = items.map((item, i) => {
				const fingerprint = anchorFingerprintOf(item);
				const member = { uid: uids[i], element: null, fingerprint };
				const element = findConnectedElementByUid(
					uids[i],
					fingerprint ? fingerprint.tagName : '',
					trackedByUid
				);
				if (element) bindAnnotationMember(member, element);
				resolving.push(member);
				return member;
			});
			next.set(raw.id, { members });
		}
		resolveAnchorMembersByFingerprint(resolving);
		annotationAnchors.clear();
		for (const [id, anchor] of next) annotationAnchors.set(id, anchor);
		refreshDomMutationObserver();
		anchorsAnswerOwed = true;
		scheduleGeometryRefresh();
	}

	function anchorRectOf(element) {
		if (!element || !element.isConnected) return null;
		const rect = element.getBoundingClientRect();
		// Both zero: display:none at this breakpoint, not a real box.
		return rect.width === 0 && rect.height === 0 ? null : plainRect(rect);
	}

	// Reads every member's rect and records where each was last seen. Null
	// means there is nothing to send: selection is off, a capture is in
	// progress, or the host already knows the registry is empty.
	function measureAnnotationAnchors() {
		if (!selectionMode || hiddenForScreenshot) return null;
		if (
			annotationAnchors.size === 0 &&
			(lastSentAnchorsJson === null || lastSentAnchorsJson === '[]')
		) {
			return null;
		}
		const anchors = [];
		for (const [id, anchor] of annotationAnchors) {
			const rects = anchor.members.map(member => {
				const rect = anchorRectOf(member.element);
				if (rect && member.uid) {
					lastSeenPageRects.set(member.uid, {
						top: rect.top + window.scrollY,
						left: rect.left + window.scrollX,
						width: rect.width,
						height: rect.height,
					});
				}
				return rect;
			});
			const onScreen = anchor.members[rects.findIndex(rect => rect !== null)];
			if (onScreen && onScreen.uid) lastBadgeUids.set(id, onScreen.uid);
			const badgeUid = lastBadgeUids.get(id);
			const seenMember =
				anchor.members.find(member => member.uid === badgeUid && lastSeenPageRects.has(member.uid)) ||
				anchor.members.find(member => lastSeenPageRects.has(member.uid));
			const last = seenMember ? lastSeenPageRects.get(seenMember.uid) : null;
			anchors.push({
				id,
				rects,
				lastKnownRect: last && {
					top: last.top - window.scrollY,
					left: last.left - window.scrollX,
					width: last.width,
					height: last.height,
				},
			});
		}
		return anchors;
	}

	// The next document's picker only arrives after its load finishes, so the
	// host clears this one's badges when it goes away, at the new document's
	// commit. Sent directly: no frame follows a pagehide.
	window.addEventListener('pagehide', () => {
		if (lastSentAnchorsJson === null || lastSentAnchorsJson === '[]') return;
		clearAnnotationAnchors();
		sendToHost('annotation-anchors', { anchors: [] });
	});

	function sendAnnotationAnchors(anchors) {
		if (!anchors) return;
		const json = JSON.stringify(anchors);
		// A zoom rescales the host's badges while the CSS rects stay put.
		const devicePixelRatio = window.devicePixelRatio;
		if (
			!anchorsAnswerOwed &&
			json === lastSentAnchorsJson &&
			devicePixelRatio === lastSentDevicePixelRatio
		) {
			return;
		}
		anchorsAnswerOwed = false;
		lastSentAnchorsJson = json;
		lastSentDevicePixelRatio = devicePixelRatio;
		sendToHost('annotation-anchors', { anchors });
	}

	function parseRect(value) {
		if (!value || typeof value !== 'object') return null;
		const { top, left, width, height } = value;
		return [top, left, width, height].every(n => typeof n === 'number' && Number.isFinite(n))
			? { top, left, width, height }
			: null;
	}

	// The page-level scroller around an element: the window, or a body that
	// scrolls in its place. Null when a nested container scrolls it, or when
	// it or an ancestor is fixed, since no page scroll moves it. A fixed
	// element under a transformed ancestor does move with the page, but
	// still only gets scrollIntoView. A body's overflow moves to the viewport unless the root sets its own, and
	// then the window scrolls, not the body. The root's own overflow always
	// scrolls the viewport; in quirks mode scrolling the root does nothing.
	function pageScrollerOf(element) {
		for (let el = element; el && el !== document.documentElement; el = el.parentElement) {
			const style = getComputedStyle(el);
			if (style.position === 'fixed') return null;
			if (
				el !== element &&
				/(auto|scroll|overlay)/.test(style.overflowX + style.overflowY) &&
				(el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth)
			) {
				if (el === document.body) {
					const root = getComputedStyle(document.documentElement);
					return root.overflowX === 'visible' && root.overflowY === 'visible' ? window : el;
				}
				return null;
			}
		}
		return window;
	}

	// Centering the anchor does not always show the note: a region sits at an
	// offset from its anchor, which can be the whole document, and an element
	// taller than the viewport would leave the badge on its top edge above it.
	// Center the region or that top edge when the page scrolls it; a nested
	// scroller still gets the anchor scrolled into view.
	function scrollAnnotationIntoView(id, behavior, regionOffset) {
		if (!selectionMode || hiddenForScreenshot) return;
		const anchor = annotationAnchors.get(id);
		if (!anchor) return;
		const member = anchor.members.find(m => m.element && m.element.isConnected);
		if (!member) return;
		const scrollBehavior = behavior === 'smooth' ? 'smooth' : 'instant';
		const rect = member.element.getBoundingClientRect();
		const target = parseRect(regionOffset) || (rect.height > window.innerHeight
			? { top: 0, left: 0, width: rect.width, height: ${uK} }
			: null);
		const scroller = target ? pageScrollerOf(member.element) : null;
		if (target && scroller) {
			scroller.scrollBy({
				top: rect.top + target.top + target.height / 2 - window.innerHeight / 2,
				left: rect.left + target.left + target.width / 2 - window.innerWidth / 2,
				behavior: scrollBehavior,
			});
		} else {
			member.element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: scrollBehavior });
		}
		sendAnnotationAnchors(measureAnnotationAnchors());
	}
`;
    }
  }),
  Zv_,
  tWC = L({
    "browser-element-picker-css-inspect.js"() {
      "use strict";

      E(), Rdt(), Zv_ = `
	const previewSlots = { queue: {}, draft: {} };
	const pageValues = new Map();
	const unstyled = new WeakSet();
	const CSS_PROPERTIES = ${JSON.stringify(_uc.map(({
        name: t
      }) => t))};
	const CSS_TARGET_ATTRIBUTE = ${JSON.stringify(WLs)};
	const CSS_TEXT_TAGS = new Set(['P', 'SPAN', 'A', 'BUTTON', 'LABEL', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'STRONG', 'EM', 'B', 'I', 'SMALL', 'BLOCKQUOTE', 'FIGCAPTION', 'TD', 'TH', 'SUMMARY', 'CODE', 'PRE']);
	// The logical properties that set the physical sides of the catalog's length
	// properties; a color or style never shows declared, so it needs none.
	const CSS_LOGICAL = {
		padding: ['padding-inline', 'padding-block'],
		margin: ['margin-inline', 'margin-block'],
		inset: ['inset-inline', 'inset-block'],
		'border-width': ['border-inline-width', 'border-block-width'],
		'border-radius': ['border-start-start-radius', 'border-start-end-radius', 'border-end-start-radius', 'border-end-end-radius'],
		width: ['inline-size'],
		height: ['block-size'],
	};
	const CSS_REPLACED_TAGS = new Set(['IMG', 'VIDEO', 'CANVAS', 'SVG', 'IFRAME', 'INPUT', 'SELECT', 'TEXTAREA', 'OBJECT', 'EMBED']);

	function trackedElementForUid(uid) {
		const entry = trackedSelectionEntries().find(entry => entry.uid === uid);
		return entry && entry.el.isConnected ? entry.el : null;
	}

	function cssRect(el) {
		const { top, left, width, height } = el.getBoundingClientRect();
		return { top, left, width, height };
	}

	// The host finds the pick over CDP by this attribute, since it can't see
	// this world's references. The host serializes reads per page, so one slot
	// is enough; it lets unmarkCss take the attribute off even once the pick is
	// untracked or detached.
	let cssMarked = null;
	function markCss(uid, token) {
		const el = trackedElementForUid(uid);
		if (!el) return false;
		el.setAttribute(CSS_TARGET_ATTRIBUTE, token);
		cssMarked = el;
		return true;
	}

	function unmarkCss(token) {
		if (cssMarked?.getAttribute(CSS_TARGET_ATTRIBUTE) !== token) return;
		cssMarked.removeAttribute(CSS_TARGET_ATTRIBUTE);
		cssMarked = null;
	}

	// \`blocks\` are the declaration blocks Chromium applies to the element,
	// lowest priority first. A shorthand is authored when any of its longhands
	// is, which is what setting it on a scratch declaration expands to, and the
	// browser's own rules count for the value but not as authored. The declared
	// value is the last block's, an important one winning. A block that sets
	// only some of a shorthand's longhands has no shorthand value, and one that
	// sets a logical counterpart can override it; either leaves the value taken
	// so far stale, so the computed value shows instead, unless that value is
	// important and the override isn't. An important override likewise keeps a
	// later plain shorthand from taking the value back.
	function cssDeclared(blocks) {
		const names = new Set();
		const declared = {};
		const important = new Set();
		const expand = properties => {
			const scratch = document.createElement('div').style;
			for (const name of properties) scratch.setProperty(name, 'initial');
			return Array.from(scratch);
		};
		const physical = new Map(CSS_PROPERTIES.map(property => [property, expand([property])]));
		const logical = new Map(CSS_PROPERTIES.map(property => [property, expand(CSS_LOGICAL[property] ?? [])]));
		const take = style => {
			const set = Array.from(style);
			for (const property of CSS_PROPERTIES) {
				const value = style.getPropertyValue(property);
				const isImportant = style.getPropertyPriority(property) === 'important';
				const overriding = set.filter(name => logical.get(property).includes(name) || (!value && physical.get(property).includes(name)));
				const overridingImportant = overriding.some(name => style.getPropertyPriority(name) === 'important');
				// The rule's own important shorthand beats a weaker override beside it.
				if (overriding.length > 0 && (overridingImportant || !isImportant)) {
					if (important.has(property) && !overridingImportant) continue;
					delete declared[property];
					if (overridingImportant) important.add(property);
					continue;
				}
				if (!value || (important.has(property) && !isImportant)) continue;
				declared[property] = value;
				if (isImportant) important.add(property);
			}
		};
		for (const { userAgent, declarations } of blocks) {
			const style = document.createElement('div').style;
			// Within a block an important declaration beats every plain one, a later shorthand too.
			for (const { name, value, important: isImportant } of declarations) {
				if (!isImportant) style.setProperty(name, value);
			}
			for (const { name, value, important: isImportant } of declarations) {
				if (isImportant) style.setProperty(name, value, 'important');
			}
			if (!userAgent) for (const name of style) names.add(name);
			take(style);
		}
		const authored = CSS_PROPERTIES.filter(property => [...physical.get(property), ...logical.get(property)].some(name => names.has(name)));
		return { authored, declared };
	}

	// The most of each kind sent to the host, only to bound the message; not a choice of tokens.
	const CSS_VARIABLE_LIMIT = 300;

	// Each variable resolved where the element sits, in the order the page declares them. The
	// browser decides its kind: a length is what a length-only property takes and a number-only one
	// doesn't, so a bare 0 isn't one, and a color is what color takes.
	function cssVariables(cs, names) {
		const colors = [];
		const lengths = [];
		for (const name of names) {
			const value = cs.getPropertyValue(name).trim();
			if (!value) continue;
			if (CSS.supports('outline-offset', value) && !CSS.supports('flex-grow', value)) {
				if (lengths.length < CSS_VARIABLE_LIMIT) lengths.push({ name, value });
			} else if (CSS.supports('color', value) && colors.length < CSS_VARIABLE_LIMIT) {
				colors.push({ name, value });
			}
		}
		return { colors, lengths };
	}

	// Computed values round to two decimals, and a length clamped from an infinite one (Tailwind's
	// rounded-full computes to about 3.35544e+07px) reads 9999px, which looks the same and scrubs.
	function cssRounded(value) {
		return value.replace(/(?<![\\w#.-])-?(\\d+\\.?\\d*|\\.\\d+)(e[+-]?\\d+)?([a-z%]*)/g, (token, digits, exponent, unit) => {
			const amount = parseFloat(token);
			if (unit && Math.abs(amount) >= 1e6) return (amount < 0 ? '-' : '') + '9999' + unit;
			return exponent || digits.includes('.') ? Math.round(amount * 100) / 100 + unit : token;
		});
	}

	// A computed value snaps to device pixels at page zoom, so a declared plain
	// length shows when the page has one; colors and var() stay computed.
	function readCss(uid, matched) {
		const el = trackedElementForUid(uid);
		if (!el) return null;
		const cs = getComputedStyle(el);
		const { authored, declared } = cssDeclared(matched.blocks);
		const values = {};
		for (const property of CSS_PROPERTIES) {
			const own = declared[property];
			values[property] = own && /^-?[\\d.]+[a-z%]*( -?[\\d.]+[a-z%]*)*$/.test(own) ? own : cssRounded(cs.getPropertyValue(property));
		}
		const tag = el.tagName.toUpperCase();
		const hasText = Array.from(el.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '');
		return {
			rendersText: !CSS_REPLACED_TAGS.has(tag) && (hasText || CSS_TEXT_TAGS.has(tag)),
			values,
			authored,
			variables: cssVariables(cs, matched.variableNames),
			rect: cssRect(el),
		};
	}

	// Resolves to the rect of the slot's first pick, so the card can follow it.
	function previewCss(slot, spec) {
		previewSlots[slot] = spec;
		renderPreview();
		const uid = Object.keys(spec)[0];
		const el = uid && trackedElementForUid(uid);
		return el ? cssRect(el) : null;
	}

	// A null value disables the property: it drops an inline declaration the
	// page wrote, and reverts one that comes from a stylesheet.
	function renderPreview() {
		const wanted = new Map();
		for (const spec of [previewSlots.queue, previewSlots.draft]) {
			for (const [uid, edits] of Object.entries(spec)) {
				const el = trackedElementForUid(uid);
				if (el) wanted.set(el, { ...wanted.get(el), ...edits });
			}
		}
		for (const [el, saved] of pageValues) {
			const edits = wanted.get(el) ?? {};
			for (const [property, value] of saved) {
				if (property in edits) continue;
				if (value === '') el.style.removeProperty(property);
				else el.style.setProperty(property, value);
				saved.delete(property);
			}
			if (saved.size > 0) continue;
			pageValues.delete(el);
			if (unstyled.has(el) && el.style.length === 0) el.removeAttribute('style');
		}
		for (const [el, edits] of wanted) {
			const saved = pageValues.get(el) ?? new Map();
			if (!pageValues.has(el) && !el.hasAttribute('style')) unstyled.add(el);
			pageValues.set(el, saved);
			for (const [property, value] of Object.entries(edits)) {
				if (!saved.has(property)) saved.set(property, el.style.getPropertyValue(property));
				if (value !== null) el.style.setProperty(property, value);
				else if (saved.get(property) !== '') el.style.removeProperty(property);
				else el.style.setProperty(property, 'revert');
			}
		}
	}
`;
    }
  }),
  Jv_