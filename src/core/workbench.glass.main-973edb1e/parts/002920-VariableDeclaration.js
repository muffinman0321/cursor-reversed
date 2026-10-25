var t__,
  n__,
  dWC = L({
    "browser-element-picker-script.js"() {
      "use strict";

      E(), ice(), eWC(), tWC(), Xv_(), nWC(), iWC(), Rdt(), Wv_(), aWC(), EZv(), cWC(), t__ = `window.addEventListener('message', (e) => {
		if (e.source !== window) return;
		onPickerCommand(e.data);
	});`, n__ = uWC({
        commandSubscriptionSource: "window.__cursorPickerCommand = onPickerCommand;"
      });
    }
  });
import { c as i__ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as r__, useRef as hWC, useState as s__ } from "./react-runtime/react/esm-index-production.js";
function o__(t, e) {
  const n = i__(13),
    {
      isDesignModeActive: i,
      hasError: r,
      waitsForPickerEachEntry: s
    } = e,
    [o, a] = s__(0);
  let l;
  n[0] !== s ? (l = () => s ? null : 0, n[0] = s, n[1] = l) : l = n[1];
  const [c, u] = s__(l);
  s && !i && c !== null && u(null);
  let d;
  n[2] !== s ? (d = (S, k) => {
    (s || k.isPageReload && !k.hasError) && u(S);
  }, n[2] = s, n[3] = d) : d = n[3];
  const h = d;
  let p, f;
  n[4] !== t ? (p = () => {
    if (!t) return;
    const S = () => a(pWC),
      k = t.onDidFinishLoad(S),
      w = t.onDidFailLoad(S);
    return () => {
      k.dispose(), w.dispose();
    };
  }, f = [t], n[4] = t, n[5] = p, n[6] = f) : (p = n[5], f = n[6]), r__(p, f);
  const g = i && !r && c !== o;
  let _;
  n[7] !== g || n[8] !== o ? (_ = {
    version: o,
    isPickerInitializing: g
  }, n[7] = g, n[8] = o, n[9] = _) : _ = n[9];
  const b = _;
  let y;
  return n[10] !== h || n[11] !== b ? (y = {
    pageDocument: b,
    markPickerReady: u,
    markPickerFailed: h
  }, n[10] = h, n[11] = b, n[12] = y) : y = n[12], y;
}
function pWC(t) {
  return t + 1;
}
function a__(t, e, n) {
  const i = i__(13),
    {
      pageDocument: r,
      markPickerReady: s,
      markPickerFailed: o
    } = e,
    {
      version: a
    } = r,
    {
      isDesignModeActive: l,
      hasError: c,
      host: u
    } = n,
    d = hWC(null),
    {
      lastRunVersionRef: h,
      restoreSelectionRef: p,
      logService: f,
      logLabel: g,
      disableUninjected: _
    } = u;
  let b, y;
  i[0] !== _ || i[1] !== c || i[2] !== l || i[3] !== h || i[4] !== g || i[5] !== f || i[6] !== o || i[7] !== s || i[8] !== p || i[9] !== a || i[10] !== t ? (b = () => {
    if (!t) return;
    const S = h.current !== a;
    h.current = a;
    const k = d.current,
      w = k?.view === t && k.version === a;
    if (!l) {
      (_ || w) && EU(t, {
        type: "disable-element-selection"
      }).catch(A => f.error(`[${g}] Failed to disable element picker:`, A));
      return;
    }
    let T = !1;
    return (async () => {
      if (!w) {
        if (t.executeJavaScript(Kv_).catch(A => f.error(`[${g}] Failed to inject component probe:`, A)), await t.executeJavaScriptInIsolatedWorld(n__), T) return;
        d.current = {
          view: t,
          version: a
        };
      }
      await EU(t, {
        type: "enable-element-selection"
      }), S && !c && !T && p.current(), T || s(a);
    })().catch(A => {
      f.error(`[${g}] Failed to enable element picker:`, A), !T && (S && !c && p.current(), o(a, {
        isPageReload: S,
        hasError: c
      }));
    }), () => {
      T = !0;
    };
  }, y = [_, c, l, h, g, f, o, s, p, a, t], i[0] = _, i[1] = c, i[2] = l, i[3] = h, i[4] = g, i[5] = f, i[6] = o, i[7] = s, i[8] = p, i[9] = a, i[10] = t, i[11] = b, i[12] = y) : (b = i[11], y = i[12]), r__(b, y);
}
var l__ = L({
  "use-browser-page-document.react.js"() {
    "use strict";

    E(), Xv_(), dWC(), Sdt();
  }
});
import { useState as mWC } from "./react-runtime/react/esm-index-production.js";
function fWC(t) {
  const {
      ownerAgentId: e,
      onReset: n
    } = t,
    [i, r] = mWC(e);
  i !== e && (r(e), i !== void 0 && n());
}
var gWC = L({
    "use-reset-design-mode-on-owner-agent-change.react.js"() {
      "use strict";

      E();
    }
  }),
  c__ = {};
fa(c__, {
  BrowserTabContent: () => bWC
});
import { useCallback as py, useEffect as hMt, useMemo as S9s, useRef as yre, useState as iXe, useSyncExternalStore as k9s } from "./react-runtime/react/esm-index-production.js";
import { jsx as Py, jsxs as uq, Fragment as u__ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function d__(t) {
  const e = t.trim();
  return e.length === 0 || e === "about:blank";
}
function vWC(t) {
  try {
    const e = new URL(t).hostname.toLowerCase();
    return e === "localhost" || e === "127.0.0.1";
  } catch {
    return !1;
  }
}
function _WC(t) {
  if (t === null || typeof t != "object" || !("rect" in t)) return null;
  const e = t.rect;
  if (e === null || typeof e != "object" || !("top" in e) || !("left" in e) || !("width" in e) || !("height" in e)) return null;
  const {
    top: n,
    left: i,
    width: r,
    height: s
  } = e;
  return typeof n == "number" && typeof i == "number" && typeof r == "number" && typeof s == "number" ? {
    top: n,
    left: i,
    width: r,
    height: s
  } : null;
}