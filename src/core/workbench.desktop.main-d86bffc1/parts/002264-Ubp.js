Ubp,
  CHo,
  THo,
  EHo,
  IHo,
  $bp,
  Hbp,
  Wbp,
  Gbp,
  jbp,
  xHo,
  _pr = W({
    "visualizationShell.js"() {
      "use strict";

      I(), Ubp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; object-src 'none'; worker-src 'none'; media-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'", CHo = "visualization-height", THo = "visualization-chart-tooltip", EHo = "visualization-error", IHo = "visualization-context-menu", $bp = 2e4, Hbp = 2e3, Wbp = 8e3, Gbp = `
html { color-scheme: light; }
html[data-theme="dark"] { color-scheme: dark; }
html, body {
	margin: 0;
	overflow: hidden;
	background: transparent;
	box-sizing: border-box;
}
body {
	padding: 12px 0;
	color: var(--foreground);
	font-family: var(--font-sans);
	font-size: var(--font-size-normal);
	font-weight: var(--font-weight-normal);
	line-height: var(--line-height-normal);
}
main { display: block; width: 100%; }
`.trim(), jbp = `(function () {
	const sendToHost = window.parent.postMessage.bind(window.parent);
	const postToHost = (message) => sendToHost(message, '*');
	const params = new URL(location.href).searchParams;
	const parentOrigin = params.get('parentOrigin');
	const frameInstanceId = params.get('frameInstanceId');

	// Fragment scripts can throw any value, including ones whose properties
	// throw; reading a report must never throw from these listeners.
	const read = (value, key) => {
		try {
			return value !== null && (typeof value === 'object' || typeof value === 'function')
				? value[key]
				: undefined;
		} catch {
			return undefined;
		}
	};
	const text = (value) => {
		if (value === undefined || value === null) {
			return undefined;
		}
		try {
			return String(value);
		} catch {
			return undefined;
		}
	};
	// The host caps every field; the bridge only stringifies.
	const postError = (kind, message, stack) => {
		postToHost({
			type: '${EHo}',
			frameInstanceId: frameInstanceId,
			kind: kind,
			message: message || '',
			stack: text(stack)
		});
	};
	window.addEventListener('error', (event) => {
		const error = event.error;
		const message = text(event.message) || text(read(error, 'message'));
		// Chromium reports a ResizeObserver whose callback resized what it
		// observes as an error with no thrown value; delivery only moves to
		// the next frame, so nothing failed to render.
		if (error == null && message && message.startsWith('ResizeObserver loop')) {
			return;
		}
		postError('exception', message, read(error, 'stack'));
	});
	window.addEventListener('unhandledrejection', (event) => {
		const reason = event.reason;
		const reasonMessage = text(read(reason, 'message'));
		const reasonName = text(read(reason, 'name'));
		postError(
			'rejection',
			reasonMessage === undefined
				? text(reason)
				: reasonName ? reasonName + ': ' + reasonMessage : reasonMessage,
			read(reason, 'stack')
		);
	});

	let lastHeight = -1;
	let heightRaf = 0;

	const measureHeight = () => {
		const body = document.body;
		const main = document.querySelector('main');
		if (!body && !main) {
			const docEl = document.documentElement;
			return Math.ceil(Math.max(docEl.scrollHeight, docEl.offsetHeight));
		}
		return Math.ceil(Math.max(
			(body && body.scrollHeight) || 0,
			(body && body.offsetHeight) || 0,
			(main && main.scrollHeight) || 0,
			(main && main.offsetHeight) || 0
		));
	};

	const postHeight = () => {
		heightRaf = 0;
		const height = measureHeight();
		if (height === lastHeight) {
			return;
		}
		lastHeight = height;
		postToHost({
			type: '${CHo}',
			frameInstanceId: frameInstanceId,
			height: height
		});
	};

	const scheduleHeight = () => {
		if (heightRaf) {
			return;
		}
		heightRaf = requestAnimationFrame(postHeight);
	};

	window.addEventListener('load', scheduleHeight);
	window.addEventListener('resize', scheduleHeight, { passive: true });

	const resizeObserver = new ResizeObserver(scheduleHeight);
	const observedNodes = new WeakSet();
	const observeContent = () => {
		for (const node of [document.documentElement, document.body, document.querySelector('main')]) {
			if (node && !observedNodes.has(node)) {
				observedNodes.add(node);
				resizeObserver.observe(node);
			}
		}
	};
	observeContent();

	const mutationObserver = new MutationObserver(() => {
		observeContent();
		scheduleHeight();
	});
	mutationObserver.observe(document.documentElement, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true
	});

	document.addEventListener('click', (event) => {
		const anchor = event.target instanceof Element
			? event.target.closest('a[href]')
			: null;
		if (anchor) event.preventDefault();
	}, true);

	// The host draws the card's menu, so it needs the point of a right-click.
	document.addEventListener('contextmenu', (event) => {
		event.preventDefault();
		postToHost({
			type: '${IHo}',
			frameInstanceId: frameInstanceId,
			x: event.clientX,
			y: event.clientY
		});
	}, true);

	scheduleHeight();
})();`, xHo = '<script data-runtime="d3"></script>';
    }
  }),
  Vbp