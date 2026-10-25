fa(g_v, {
  VISUALIZATION_RUNTIME_ASSETS: () => v_v
});
var v_v,
  Wkw = L({
    "visualizationRuntimeAssets.js"() {
      "use strict";

      E(), $kw(), Hkw(), v_v = {
        d3Js: t_v,
        kitCss: m_v,
        kitChartsJs: h_v,
        kitRuntimeJs: c_v,
        formsRuntimeJs: f_v
      };
    }
  });
function Gkw(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function XYl(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 255;
}
function __v(t) {
  return typeof t == "number" && Number.isSafeInteger(t);
}
function qkw({
  width: t,
  height: e
}) {
  for (const n of [2, 1]) {
    const i = t * n,
      r = e * n;
    if (i <= dce.maxPhysicalSide && r <= dce.maxPhysicalSide && i * r <= dce.maxPhysicalPixels) return n;
  }
}
function zkw(t) {
  if (!Gkw(t) || typeof t.html != "string" || !__v(t.width) || !__v(t.height) || t.width < 1 || t.height < 1 || t.width > dce.maxCssWidth || t.height > dce.maxCssHeight || !Array.isArray(t.backgroundRgb) || t.backgroundRgb.length !== 3 || !XYl(t.backgroundRgb[0]) || !XYl(t.backgroundRgb[1]) || !XYl(t.backgroundRgb[2])) return {
    kind: "error",
    code: "invalid-input"
  };
  if (t.html.length > dce.maxHtmlBytes || new TextEncoder().encode(t.html).byteLength > dce.maxHtmlBytes) return {
    kind: "error",
    code: "too-large"
  };
  const e = t.width,
    n = t.height,
    i = qkw({
      width: e,
      height: n
    });
  return i === void 0 ? {
    kind: "error",
    code: "too-large"
  } : {
    kind: "valid",
    request: {
      html: t.html,
      width: e,
      height: n,
      backgroundRgb: [t.backgroundRgb[0], t.backgroundRgb[1], t.backgroundRgb[2]]
    },
    scale: i
  };
}
var dce,
  b_v,
  dRs,
  y_v = L({
    "staticHtmlPngCapture.js"() {
      "use strict";

      E(), dce = Object.freeze({
        maxHtmlBytes: 4 * 1024 * 1024,
        maxCssWidth: 4096,
        maxCssHeight: 16384,
        maxPhysicalSide: 8192,
        maxPhysicalPixels: 16e6,
        maxPngBytes: 20 * 1024 * 1024,
        timeoutMs: 1e4
      }), b_v = "visualizationPngExport", dRs = 8;
    }
  }),
  QYl = {};
fa(QYl, {
  VISUALIZATION_EXPORT_ERROR_MESSAGE_TYPE: () => CFi,
  VISUALIZATION_EXPORT_PREPARE_TIMEOUT_MS: () => tXl,
  VISUALIZATION_EXPORT_REQUEST_MESSAGE_TYPE: () => eXl,
  VISUALIZATION_EXPORT_SNAPSHOT_MESSAGE_TYPE: () => wFi,
  VISUALIZATION_PNG_EXPORT_SUPPORT: () => T_v,
  VISUALIZATION_READY_MESSAGE_TYPE: () => kFi,
  parseVisualizationGuestMessage: () => w_v,
  parseVisualizationPngSaveCommandRequest: () => Vkw
});
function ZYl(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function JYl(t) {
  return typeof t == "string" && t.length > 0 && t.length <= 128;
}
function S_v(t) {
  const e = zkw(t);
  return e.kind === "valid" ? {
    kind: "snapshot",
    ...e.request
  } : void 0;
}
function k_v(t) {
  switch (t) {
    case "too-large":
      return {
        kind: "error",
        code: "too-large"
      };
    case "unsupported-content":
      return {
        kind: "error",
        code: "unsupported-content"
      };
    case "prepare-failed":
      return {
        kind: "error",
        code: "prepare-failed"
      };
    default:
      return;
  }
}
function w_v(t) {
  if (!(!ZYl(t) || !JYl(t.frameInstanceId))) switch (t.type) {
    case kFi:
      return {
        type: kFi,
        frameInstanceId: t.frameInstanceId
      };
    case wFi:
      {
        const e = S_v(t);
        return JYl(t.exportRequestId) && e !== void 0 ? {
          type: wFi,
          frameInstanceId: t.frameInstanceId,
          exportRequestId: t.exportRequestId,
          preparation: e
        } : void 0;
      }
    case CFi:
      {
        const e = k_v(t.reason);
        return JYl(t.exportRequestId) && e !== void 0 ? {
          type: CFi,
          frameInstanceId: t.frameInstanceId,
          exportRequestId: t.exportRequestId,
          preparation: e
        } : void 0;
      }
    default:
      return;
  }
}
function Vkw(t) {
  if (!(!ZYl(t) || typeof t.suggestedBaseName != "string" || t.suggestedBaseName.length === 0 || t.suggestedBaseName.length > 128 || !ZYl(t.preparation))) {
    if (t.preparation.kind === "snapshot") {
      const e = S_v(t.preparation);
      return e === void 0 ? void 0 : {
        suggestedBaseName: t.suggestedBaseName,
        preparation: e
      };
    }
    if (t.preparation.kind === "error") {
      const e = k_v(t.preparation.code);
      if (e !== void 0) return {
        suggestedBaseName: t.suggestedBaseName,
        preparation: e
      };
    }
  }
}
var C_v,
  kFi,
  eXl,
  wFi,
  CFi,
  tXl,
  T_v,
  E_v = L({
    "visualizationPngExport.js"() {
      "use strict";

      E(), y_v(), C_v = `(function () {
	const sendToHost = window.parent.postMessage.bind(window.parent);
	const postToHost = (message) => sendToHost(message, '*');
	const params = new URL(location.href).searchParams;
	const parentOrigin = params.get('parentOrigin');
	const frameInstanceId = params.get('frameInstanceId');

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

	const measureVisualOverflow = (contentWidth, contentHeight) => {
		let left = 0;
		let top = 0;
		let right = contentWidth;
		let bottom = contentHeight;
		for (const node of document.querySelectorAll('svg *,canvas,img')) {
			const rect = node.getBoundingClientRect();
			if (rect.width === 0 && rect.height === 0) continue;
			const antialiasRadius =
				node instanceof SVGGraphicsElement ? 0.5 : 0;
			left = Math.min(
				left,
				Math.floor(rect.left - antialiasRadius)
			);
			top = Math.min(top, Math.floor(rect.top - antialiasRadius));
			right = Math.max(
				right,
				Math.ceil(rect.right + antialiasRadius)
			);
			bottom = Math.max(
				bottom,
				Math.ceil(rect.bottom + antialiasRadius)
			);
		}
		return {
			left: Math.max(0, -left),
			top: Math.max(0, -top),
			right: Math.max(0, right - contentWidth),
			bottom: Math.max(0, bottom - contentHeight)
		};
	};

	const reflectFormState = (source, clone) => {
		const forEachPair = (selector, reflect) => {
			const sourceNodes = source.querySelectorAll(selector);
			const cloneNodes = clone.querySelectorAll(selector);
			for (let index = 0; index < sourceNodes.length; index++) {
				reflect(sourceNodes[index], cloneNodes[index]);
			}
		};
		forEachPair('input', (sourceInput, cloneInput) => {
			cloneInput.setAttribute('value', sourceInput.value);
			cloneInput.toggleAttribute('checked', sourceInput.checked);
		});
		forEachPair('option', (sourceOption, cloneOption) => {
			cloneOption.toggleAttribute('selected', sourceOption.selected);
		});
		forEachPair('textarea', (sourceTextarea, cloneTextarea) => {
			cloneTextarea.textContent = sourceTextarea.value;
		});
		forEachPair('details', (sourceDetails, cloneDetails) => {
			cloneDetails.toggleAttribute('open', sourceDetails.open);
		});
	};

	const replaceCanvases = (source, clone) => {
		const sourceCanvases = source.querySelectorAll('canvas');
		const cloneCanvases = clone.querySelectorAll('canvas');
		let totalPixels = 0;
		let totalDataUrlBytes = 0;
		for (let index = 0; index < sourceCanvases.length; index++) {
			const sourceCanvas = sourceCanvases[index];
			const cloneCanvas = cloneCanvases[index];
			totalPixels += sourceCanvas.width * sourceCanvas.height;
			if (
				sourceCanvas.width > ${dce.maxPhysicalSide} ||
				sourceCanvas.height > ${dce.maxPhysicalSide} ||
				totalPixels > ${dce.maxPhysicalPixels}
			) {
				throw new Error('too-large');
			}
			const dataUrl = sourceCanvas.toDataURL('image/png');
			if (!dataUrl.startsWith('data:image/png;base64,')) {
				throw new Error('unsupported-content');
			}
			totalDataUrlBytes += dataUrl.length;
			if (totalDataUrlBytes > ${dce.maxHtmlBytes}) {
				throw new Error('too-large');
			}
			const image = document.createElement('img');
			for (const attribute of cloneCanvas.attributes) {
				image.setAttribute(attribute.name, attribute.value);
			}
			image.setAttribute('src', dataUrl);
			image.setAttribute('width', String(sourceCanvas.width));
			image.setAttribute('height', String(sourceCanvas.height));
			cloneCanvas.replaceWith(image);
		}
	};

	const resolveOpaqueBackground = () => {
		const probe = document.createElement('span');
		probe.style.backgroundColor = 'var(--background)';
		probe.hidden = true;
		document.body.appendChild(probe);
		const resolved = getComputedStyle(probe).backgroundColor;
		probe.remove();
		const pixel = document.createElement('canvas');
		pixel.width = 1;
		pixel.height = 1;
		const context = pixel.getContext('2d', { willReadFrequently: true });
		if (!context) {
			throw new Error('prepare-failed');
		}
		context.fillStyle = resolved;
		context.fillRect(0, 0, 1, 1);
		const color = context.getImageData(0, 0, 1, 1).data;
		return color[3] === 255
			? [color[0], color[1], color[2]]
			: document.documentElement.dataset.theme === 'dark'
				? [32, 32, 32]
				: [250, 250, 250];
	};

	const createExportSnapshot = async () => {
		await document.fonts.ready;
		const clone = document.documentElement.cloneNode(true);
		reflectFormState(document, clone);
		replaceCanvases(document, clone);
		for (const node of clone.querySelectorAll(
			'script, animate, animateMotion, animateTransform, set'
		)) {
			node.remove();
		}
		const head = clone.querySelector('head');
		if (!head) {
			throw new Error('prepare-failed');
		}
		const backgroundRgb = resolveOpaqueBackground();
		const background = 'rgb(' + backgroundRgb.join(' ') + ')';
		const body = document.body;
		const main = document.querySelector('main');
		const liveLayoutWidth = body
			? body.getBoundingClientRect().width
			: document.documentElement.getBoundingClientRect().width;
		const contentWidth = Math.ceil(Math.max(
			document.documentElement.clientWidth,
			(body && body.scrollWidth) || 0,
			(main && main.scrollWidth) || 0
		));
		const layoutWidth =
			Number.isFinite(liveLayoutWidth) && liveLayoutWidth > 0
				? liveLayoutWidth
				: contentWidth;
		const contentHeight = measureHeight();
		const visualOverflow = measureVisualOverflow(contentWidth, contentHeight);
		const width =
			contentWidth +
			visualOverflow.left +
			visualOverflow.right +
			${2 * dRs};
		const height =
			contentHeight +
			visualOverflow.top +
			visualOverflow.bottom +
			${2 * dRs};
		const exportStyle = document.createElement('style');
		exportStyle.textContent =
			'*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' +
			'html{box-sizing:border-box!important;width:' + width + 'px!important;height:' + height + 'px!important;padding:${dRs}px!important;overflow:hidden!important;background:' + background + '!important}' +
			'body{box-sizing:border-box!important;position:relative!important;left:' + visualOverflow.left + 'px!important;top:' + visualOverflow.top + 'px!important;width:' + layoutWidth + 'px!important;overflow:visible!important;background:' + background + '!important}';
		head.appendChild(exportStyle);
		const html = '<!DOCTYPE html>\\n' + clone.outerHTML;
		if (
			!Number.isSafeInteger(width) ||
			!Number.isSafeInteger(height) ||
			width < 1 ||
			height < 1 ||
			width > ${dce.maxCssWidth} ||
			height > ${dce.maxCssHeight} ||
			html.length > ${dce.maxHtmlBytes} ||
			new TextEncoder().encode(html).byteLength > ${dce.maxHtmlBytes}
		) {
			throw new Error('too-large');
		}
		return { html, width, height, backgroundRgb };
	};

	const originMatchesParent = (origin) =>
		origin === parentOrigin ||
		(parentOrigin === 'file://' && origin === 'null');
	window.addEventListener('message', (event) => {
		if (
			event.source !== window.parent ||
			!originMatchesParent(event.origin) ||
			!event.data ||
			event.data.type !== 'visualization-export-request' ||
			event.data.frameInstanceId !== frameInstanceId ||
			typeof event.data.exportRequestId !== 'string'
		) {
			return;
		}
		const exportRequestId = event.data.exportRequestId;
		void createExportSnapshot().then(
			snapshot => postToHost({
				type: 'visualization-export-snapshot',
				frameInstanceId: frameInstanceId,
				exportRequestId: exportRequestId,
				html: snapshot.html,
				width: snapshot.width,
				height: snapshot.height,
				backgroundRgb: snapshot.backgroundRgb
			}),
			error => postToHost({
				type: 'visualization-export-error',
				frameInstanceId: frameInstanceId,
				exportRequestId: exportRequestId,
				reason: error instanceof Error &&
					(error.message === 'unsupported-content' ||
						error.message === 'too-large')
					? error.message
					: 'prepare-failed'
			})
		);
	});

	window.addEventListener('load', () => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				postToHost({
					type: 'visualization-ready',
					frameInstanceId: frameInstanceId
				});
			});
		});
	});
})();`, kFi = "visualization-ready", eXl = "visualization-export-request", wFi = "visualization-export-snapshot", CFi = "visualization-export-error", tXl = 3e3, T_v = {
        errorMessageType: CFi,
        guestBridgeScript: C_v,
        prepareTimeoutMs: tXl,
        parseGuestMessage: w_v,
        readyMessageType: kFi,
        requestMessageType: eXl,
        snapshotMessageType: wFi
      };
    }
  });
import { useCallback as I_v, useEffect as nXl, useMemo as Kkw, useState as iXl } from "./react-runtime/react/esm-index-production.js";
import { jsx as xOn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ykw(t, e, n) {
  return t && n && eRs(e.src) !== void 0;
}
function Xkw() {
  return Promise.resolve().then(() => (Wkw(), g_v)).then(t => t.VISUALIZATION_RUNTIME_ASSETS);
}
function Qkw() {
  return sXl ??= R_v().catch(t => {
    throw sXl = void 0, t;
  }), sXl;
}
function Zkw() {
  return oXl ??= Promise.resolve().then(() => (E_v(), QYl)).then(t => t.VISUALIZATION_PNG_EXPORT_SUPPORT).catch(t => {
    throw oXl = void 0, t;
  }), oXl;
}
function Jkw(t, e) {
  switch (t.status) {
    case "loading":
      return {
        kind: "loading",
        message: "Loading visualization\u2026"
      };
    case "failed":
      return {
        kind: "error",
        message: rXl
      };
    case "loaded":
      {
        if (e.runtimeFailed) return {
          kind: "error",
          message: rXl
        };
        const n = e.runtime;
        if (n === void 0) return {
          kind: "loading",
          message: "Loading visualization\u2026"
        };
        const {
          fragment: i,
          injectD3: r
        } = ekw(t.html);
        return {
          kind: "ready",
          visualizationId: `${e.src}:${e.theme}`,
          theme: e.theme,
          pngExportSupport: e.pngExportSupport,
          documentHtml: nkw({
            fragment: i,
            title: e.fileName,
            theme: e.theme,
            kitCss: n.kitCss,
            headScripts: [...(e.pngExportSupport ? [e.pngExportSupport.guestBridgeScript] : []), ...(r ? [n.d3Js, n.kitChartsJs] : [n.kitChartsJs])],
            runtimeScripts: [n.kitRuntimeJs, n.formsRuntimeJs]
          })
        };
      }
    default:
      return t;
  }
}
function e0w(t, e) {
  const {
      cachedHeightPx: n,
      fileName: i,
      pngExportEnabled: r = !1,
      src: s,
      theme: o
    } = e,
    [a, l] = iXl(),
    [c, u] = iXl(),
    d = c === t,
    [h, p] = iXl();
  nXl(() => {
    if (t.status !== "loaded") return;
    let b = !1;
    return Qkw().then(y => {
      b || (u(void 0), l(y));
    }, () => {
      b || u(t);
    }), () => {
      b = !0;
    };
  }, [t]), nXl(() => {
    if (t.status !== "loaded" || !r) return;
    let b = !1;
    return Zkw().then(y => {
      b || p(y);
    }, () => {
      b || p(null);
    }), () => {
      b = !0;
    };
  }, [r, t.status]);
  const f = r && h !== null ? h : void 0,
    g = r && h === void 0,
    _ = Kkw(() => Jkw(t, {
      fileName: i,
      runtime: g ? void 0 : a,
      runtimeFailed: d,
      pngExportSupport: f,
      src: s,
      theme: o
    }), [f, i, g, t, a, d, s, o]);
  switch (_.kind) {
    case "loading":
      return {
        ..._,
        reservedHeightPx: n
      };
    case "ready":
      return {
        ..._,
        initialHeightPx: n
      };
    case "error":
      return _;
    default:
      return _;
  }
}
function t0w({
  composerId: t,
  fileName: e,
  pngExportEnabled: n,
  src: i,
  theme: r
}) {
  const {
      initialHeightPx: s,
      recordHeight: o
    } = kkw({
      composerId: t,
      src: i
    }),
    a = SX0(),
    l = Qe(sr),
    c = jh(cs)?.isGlass === !0,
    u = I_v(() => {
      a?.invalidateVisualizationGeometry();
    }, [a]),
    {
      state: d,
      retry: h
    } = Ukw({
      composerId: t,
      src: i
    });
  nXl(() => {
    if (d.status === "loaded") {
      u();
      return;
    }
    d.status === "failed" && u();
  }, [u, d]);
  const p = e0w(d, {
      cachedHeightPx: s,
      fileName: e,
      pngExportEnabled: n,
      src: i,
      theme: r
    }),
    g = (p.kind === "ready" ? p.pngExportSupport : void 0) !== void 0 && us.getCommand(uRs) !== void 0,
    _ = I_v(async (b, y) => {
      await l.executeCommand(YYl[y], {
        suggestedBaseName: e.replace(/\.html$/i, ""),
        preparation: b
      });
    }, [l, e]);
  return xOn(_kw, {
    canAddToChat: c,
    onExportPng: g ? _ : void 0,
    onGeometryChange: u,
    onHeightChange: o,
    onRetry: h,
    state: p,
    title: e
  });
}
function n0w({
  composerId: t,
  pngExportEnabled: e = !1,
  reference: n,
  theme: i
}) {
  const r = eRs(n.src);
  if (r === void 0) {
    const s = Yu(n.src.replaceAll("\\", "/")) || n.src;
    return xOn("span", {
      className: "composer-visualization-source-chip",
      "data-visualization-source-chip": "",
      title: n.src,
      children: s
    });
  }
  return xOn(t0w, {
    composerId: t,
    fileName: r,
    pngExportEnabled: e,
    src: n.src,
    theme: i
  });
}
function i0w(t, e) {
  return t ? xOn(n0w, {
    ...e
  }) : null;
}
function r0w({
  composerId: t,
  reference: e
}) {
  return W3n() === void 0 ? null : xOn(s0w, {
    composerId: t,
    reference: e
  });
}
function s0w({
  composerId: t,
  reference: e
}) {
  const n = yb(x_v, !0),
    i = us.getCommand(uRs) !== void 0,
    r = yb(A_v, Ykw(n, e, i)),
    s = Qe(M$),
    o = zut(a => {
      const l = s.onDidColorThemeChange(a);
      return () => l.dispose();
    }, () => she(s.getColorTheme().type) ? "dark" : "light", [s]);
  return i0w(n, {
    composerId: t,
    pngExportEnabled: r,
    reference: e,
    theme: o
  });
}
function o0w(t) {
  return function (n) {
    return xOn(r0w, {
      composerId: t.getComposerId(),
      reference: n
    });
  };
}
function a0w(t) {
  const e = XSw({
    visualization: o0w(t)
  });
  return n => ({
    ...(n ?? {}),
    [UVt]: e
  });
}
var x_v,
  A_v,
  rXl,
  sXl,
  oXl,
  R_v,
  l0w = L({
    "VisualizationCursorContentRenderer.react.js"() {
      "use strict";

      E(), lp(), Gl(), ds(), SE(), Evv(), ao(), DF(), pN(), Nc(), nBe(), QSw(), bkw(), UAs(), wkw(), PYg(), jkw(), nRs(), e_v(), x_v = "inline_visualizations", A_v = KYl, rXl = "Visualization could not be displayed", R_v = Xkw;
    }
  });
function c0w(t, e) {
  if (t === e) return !0;
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length) return !1;
  for (const i of n) if (!Object.prototype.hasOwnProperty.call(e, i) || !P_v.has(i) && !Object.is(t[i], e[i])) return !1;
  return !0;
}
var P_v,
  u0w = L({
    "conversationContextValuesEqual.js"() {
      "use strict";

      E(), P_v = new Set(["onCitationClick", "onLinkIntent", "renderToolCallCard", "renderToolCallExtras", "onNotificationNavigate", "renderNotificationLine", "onOpenSubagent", "getTurnActions", "renderEndOfTurnSummary", "renderAssistantCodeBlock", "assistantInlineCode"]);
    }
  });
function d0w(t) {
  return async (e, n) => {
    const i = e.trim();
    if (!i) return null;
    if (i.startsWith(fLn)) {
      const r = t.getAgentId();
      return r ? h0w({
        artifactCacheService: t.artifactCacheService,
        agentId: r,
        filePath: i,
        signal: n
      }) : null;
    }
    return {
      url: Gp.uriToBrowserUri(st.file(i)).toString(!0)
    };
  };
}
async function h0w(t) {
  let e = 0;
  for (; !t.signal.aborted;) try {
    const n = await t.artifactCacheService.resolveArtifactUrl(t.agentId, t.filePath, t.signal);
    return t.signal.aborted || !n.url ? null : {
      url: n.url,
      onDidChange: i => {
        const r = n.onDidChange(i);
        return () => r.dispose();
      }
    };
  } catch (n) {
    if (t.signal.aborted) return null;
    if (Ts.from(n).code === tr.NotFound && e < M_v) {
      e += 1, await p0w(D_v, t.signal);
      continue;
    }
    return null;
  }
  return null;
}
function p0w(t, e) {
  return new Promise((n, i) => {
    if (e.aborted) {
      i(e.reason);
      return;
    }
    const r = setTimeout(() => {
        e.removeEventListener("abort", s), n();
      }, t),
      s = () => {
        clearTimeout(r), i(e.reason);
      };
    e.addEventListener("abort", s, {
      once: !0
    });
  });
}
var M_v,
  D_v,
  m0w = L({
    "generateImageSrcResolution.js"() {
      "use strict";

      E(), Gd(), Yi(), Sn(), vut(), M_v = 3, D_v = 2e3;
    }
  });
function f0w({
  agentSource: t,
  resolvedBcId: e
}) {
  return t !== void 0 ? t === "local" || t === "claude-code" : e === void 0;
}
var g0w = L({
  "localImageResolutionPolicy.js"() {
    "use strict";

    E();
  }
});
function aXl(t) {
  return O_v[t];
}
function v0w(t, e) {
  return t ? {
    isRunningCapabilities: e.isRunningCapabilities(t),
    pendingDecisionToolCallIds: new Set(e.getPendingUserDecisionGroup(t).map(n => n.toolCallId)),
    isSubagentProxy: t.data.subagentInfo !== void 0
  } : F_v;
}
function _0w(t) {
  const e = aXl(t.tool);
  if (e === void 0) return EJt;
  const n = lXl(t.additionalData?.status);
  if (e.usesAdditionalStatus) {
    if (n === "skipped" || n === "rejected" || n === "cancelled") return {
      state: "display",
      approval: {
        status: n
      }
    };
    if (n === "success" || n === "error") return EJt;
  }
  if (!e.usesReviewModel) return b0w(e, t);
  const i = t.additionalData?.reviewData;
  return lXl(i?.status) !== lXl(fv.REQUESTED) ? EJt : t.userDecision !== void 0 ? t.userDecision === "rejected" ? {
    state: "display",
    approval: {
      status: "rejected"
    }
  } : EJt : y0w(e, n, t) ? {
    state: "display",
    approval: {
      status: "pending",
      ...N_v(e.kind, i)
    }
  } : {
    state: "display",
    approval: {
      status: "skipped"
    }
  };
}
function b0w(t, e) {
  if (e.userDecision === "rejected") return {
    state: "display",
    approval: {
      status: "rejected"
    }
  };
  if (e.userDecision === "accepted") return EJt;
  if (e.getLiveness().pendingDecisionToolCallIds.has(e.toolCallId)) {
    const n = N_v(t.kind, void 0);
    return {
      state: "display",
      approval: n.allowlistCandidates ? {
        status: "pending",
        ...n
      } : {
        status: "pending"
      }
    };
  }
  return EJt;
}
function y0w(t, e, n) {
  const i = n.getLiveness();
  return i.isRunningCapabilities || i.pendingDecisionToolCallIds.has(n.toolCallId) ? !0 : i.isSubagentProxy ? t.usesAdditionalStatus ? n.additionalData?.status === "pending" : !0 : !1;
}
function N_v(t, e) {
  switch (t) {
    case "shell":
      return {
        allowlistCandidates: e?.candidatesForAllowlist?.filter(i => typeof i == "string")?.map(i => ({
          id: i,
          label: i
        })),
        suggestedAllowlistEntryIds: e?.hasClassifierSuggestions ? [...(e.defaultAllowlistOptionIds ?? [])] : void 0
      };
    case "mcp":
      return {
        allowlistCandidates: e?.candidatesForAllowlist?.filter(i => typeof i == "object" && i !== null)?.flatMap(i => {
          const r = S1l(i.server ?? "*", i.tool);
          if (r === null) return [];
          const s = i.server ? `${i.tool} (${i.server})` : i.tool;
          return [{
            id: r,
            label: s
          }];
        }),
        suggestedAllowlistEntryIds: void 0
      };
    case "webSearch":
      return {
        allowlistCandidates: [{
          id: L_v,
          label: "web searches"
        }],
        suggestedAllowlistEntryIds: void 0
      };
    case "webFetch":
    case "edit":
    case "read":
    case "delete":
      return {
        allowlistCandidates: void 0,
        suggestedAllowlistEntryIds: void 0
      };
    default:
      {
        const n = t;
        throw new Error(`Unhandled approval tool kind: ${n}`);
      }
  }
}
function S0w(t) {
  switch (t.state) {
    case "display":
      return t.approval;
    case "none":
      return;
    case "invalid":
      throw new Error(`Invalid persisted approval state: ${t.message}`);
    default:
      {
        const e = t;
        throw new Error(`Unhandled approval projection: ${e}`);
      }
  }
}
function lXl(t) {
  return t?.trim().toLowerCase();
}
var L_v,
  O_v,
  F_v,
  EJt,
  hRs = L({
    "composerTranscriptApproval.js"() {
      "use strict";

      E(), Lu(), Dqe(), ePn(), L_v = "web-search", O_v = {
        [St.RUN_TERMINAL_COMMAND_V2]: {
          kind: "shell",
          usesAdditionalStatus: !0,
          usesReviewModel: !0
        },
        [St.MCP]: {
          kind: "mcp",
          usesAdditionalStatus: !0,
          usesReviewModel: !0
        },
        [St.WEB_FETCH]: {
          kind: "webFetch",
          usesAdditionalStatus: !1,
          usesReviewModel: !0
        },
        [St.WEB_SEARCH]: {
          kind: "webSearch",
          usesAdditionalStatus: !1,
          usesReviewModel: !1
        },
        [St.EDIT_FILE_V2]: {
          kind: "edit",
          usesAdditionalStatus: !1,
          usesReviewModel: !0
        },
        [St.READ_FILE]: {
          kind: "read",
          usesAdditionalStatus: !1,
          usesReviewModel: !1
        },
        [St.READ_FILE_V2]: {
          kind: "read",
          usesAdditionalStatus: !1,
          usesReviewModel: !1
        },
        [St.DELETE_FILE]: {
          kind: "delete",
          usesAdditionalStatus: !1,
          usesReviewModel: !1
        }
      }, F_v = {
        isRunningCapabilities: !1,
        pendingDecisionToolCallIds: new Set(),
        isSubagentProxy: !1
      }, EJt = {
        state: "none"
      };
    }
  });
function B_v(t) {
  return {
    onApprovalDecision: (e, n) => {
      const i = U_v(e, t);
      i && k0w(i, n, t);
    },
    onAddToAllowlist: (e, n) => {
      const i = U_v(e, t);
      i && w0w(i, n, t);
    }
  };
}
function U_v(t, e) {
  const n = e.composerDataService.getToolFormer(e.composerDataHandle);
  if (!n) return;
  const i = n.getBubbleIdByToolCallId(t) ?? t,
    r = n.getBubbleData(i);
  if (!r) return;
  const s = aXl(r.tool);
  if (s) return {
    bubbleId: i,
    kind: s.kind,
    toolCallId: r.toolCallId ?? t,
    toolFormer: n
  };
}
function k0w(t, e, n) {
  const {
    composerDataHandle: i,
    toolCallHumanReviewService: r
  } = n;
  switch (t.kind) {
    case "shell":
      {
        const s = r.getTerminalReviewModelForBubble(i, t.bubbleId);
        if (!s) {
          pRs(t, e);
          return;
        }
        s.setSelectedOption(mRs(e, {
          run: EA.RUN,
          allowlist: EA.ALLOWLIST_COMMANDS,
          skip: EA.SKIP,
          reject: EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "mcp":
      {
        const s = r.getMCPReviewModelForBubble(i, t.bubbleId);
        if (!s) {
          pRs(t, e);
          return;
        }
        s.setSelectedOption(mRs(e, {
          run: xO.RUN,
          allowlist: xO.ALLOWLIST_TOOL,
          skip: xO.SKIP,
          reject: xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "edit":
      {
        const s = r.getEditReviewModelForBubble(i, t.bubbleId);
        if (!s) {
          pRs(t, e);
          return;
        }
        s.setSelectedOption(mRs(e, {
          run: OB.ACCEPT,
          allowlist: OB.ACCEPT_AND_ALLOW_FOLDER,
          skip: OB.SKIP,
          reject: OB.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "webFetch":
      {
        r.getWebFetchReviewModelForBubble(i, t.bubbleId)?.setSelectedOption(mRs(e, {
          run: dJ.RUN,
          allowlist: dJ.ALLOWLIST_DOMAIN,
          skip: dJ.SKIP,
          reject: dJ.SKIP
        })), e === "run" || e === "allowlist" ? (e === "allowlist" && C0w(t, n), t.toolFormer.acceptToolCall(t.toolCallId)) : t.toolFormer.rejectToolCall(t.toolCallId);
        return;
      }
    case "webSearch":
      {
        e === "run" || e === "allowlist" ? (e === "allowlist" && !t.toolFormer.isAutoRunDisabledByAdmin() && n.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "autoAcceptWebSearchTool", !0), t.toolFormer.acceptToolCall(t.toolCallId)) : t.toolFormer.rejectToolCall(t.toolCallId);
        return;
      }
    case "read":
    case "delete":
      {
        pRs(t, e);
        return;
      }
    default:
      {
        const s = t.kind;
        throw new Error(`Unhandled approval tool kind: ${s}`);
      }
  }
}
function pRs(t, e) {
  switch (e) {
    case "run":
    case "allowlist":
      t.toolFormer.acceptToolCall(t.toolCallId);
      return;
    case "skip":
    case "reject":
      t.toolFormer.rejectToolCall(t.toolCallId);
      return;
    default:
      {
        const n = e;
        throw new Error(`Unhandled approval decision: ${n}`);
      }
  }
}
function w0w(t, e, n) {
  switch (t.kind) {
    case "shell":
      {
        const i = n.toolCallHumanReviewService.getTerminalReviewModelForBubble(n.composerDataHandle, t.bubbleId);
        i?.setSelectedAllowlistOptionIds(e), i?.setAppliedAllowlistOptionIds(e);
        return;
      }
    case "mcp":
    case "webFetch":
    case "webSearch":
    case "edit":
    case "read":
    case "delete":
      return;
    default:
      {
        const i = t.kind;
        throw new Error(`Unhandled approval tool kind: ${i}`);
      }
  }
}
function C0w(t, e) {
  const n = t.toolFormer.getBubbleData(t.bubbleId);
  if (n?.tool !== St.WEB_FETCH) return;
  const i = n.params?.url ?? "";
  try {
    const r = new URL(i.startsWith("http") ? i : `https://${i}`).hostname,
      s = e.reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist ?? [];
    s.includes(r) || e.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "webFetchDomainAllowlist", [...s, r]);
  } catch {}
}
function mRs(t, e) {
  switch (t) {
    case "run":
    case "skip":
    case "allowlist":
    case "reject":
      return e[t];
    default:
      {
        const n = t;
        throw new Error(`Unhandled approval decision: ${n}`);
      }
  }
}
var j_v = L({
  "composerTranscriptApprovalRuntime.js"() {
    "use strict";

    E(), Lu(), Dqe(), hRs();
  }
});
function cXl({
  path: t,
  agentName: e
}) {
  return `Couldn't open ${t} from ${e}`;
}
function T0w({
  path: t,
  agentName: e
}) {
  return `Opening ${t} from ${e}\u2026`;
}
function E0w({
  path: t,
  agentId: e
}) {
  return `Couldn't find agent ${e} to open ${t}`;
}
var uXl = L({
  "unplacedAgentFile.js"() {
    "use strict";

    E();
  }
});
async function I0w({
  bubbleId: t,
  composerDataHandle: e,
  services: n
}) {
  if (e.data.isNAL !== !0) return;
  const i = n.composerDataService.getComposerCapability(e, lo.TOOL_FORMER);
  if (!i) return;
  let r = t,
    s = i.getBubbleData(r);
  if (!s || s.tool !== St.RUN_TERMINAL_COMMAND_V2) {
    const _ = await i.getHydratedBubbleByToolCallId(r);
    _?.bubbleData.tool === St.RUN_TERMINAL_COMMAND_V2 && (r = _.bubbleId, s = _.bubbleData);
  }
  if (!s || s.tool !== St.RUN_TERMINAL_COMMAND_V2) return;
  const o = s.toolCallId;
  if (!o) return;
  const a = s.additionalData?.sessionId,
    l = n.toolCallHumanReviewService.getTerminalReviewModelForBubble(e, r),
    c = s.additionalData?.status;
  if (!!a && !s.params?.isBackground && (c === "running" || c === "loading") && a) try {
    n.terminalExecutionService.cancelStream(a);
  } catch {}
  i.setBubbleData(r, {
    status: "cancelled",
    additionalData: {
      ...s.additionalData,
      status: "cancelled"
    }
  }), l?.reset();
  let d = n.instantiationService,
    h;
  const p = n.workspaceCollectionService.getMaterializedWorkspaceIdentifiers(),
    f = e.data.workspaceIdentifier ?? (p.length === 1 ? p[0] : void 0),
    g = f !== void 0 && p.some(_ => _.id === f.id);
  if (f && g) try {
    h = await n.workspaceCollectionService.createWorkspaceReference(f, Oc.Terminal), d = h.object.instantiationService;
  } catch {}
  try {
    await d.invokeFunction(async _ => {
      await _.get(s5).cancelExecByToolCallId(e.data.composerId, o);
    });
  } finally {
    h?.dispose();
  }
}
var x0w = L({
  "cancelRunTerminalFromTranscriptBubble.js"() {
    "use strict";

    E(), og(), Lu(), C$(), zd();
  }
});