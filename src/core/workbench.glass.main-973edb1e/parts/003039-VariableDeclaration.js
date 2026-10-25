var lA_,
  cA_,
  uA_,
  dA_,
  hA_,
  pA_,
  mA_,
  fA_,
  tBn,
  $Cc,
  gA_,
  vA_,
  atT = L({
    "TooltipsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), x0(), vs(), na(), ZIt(), FF(), vk(), lA_ = Ct("<div class=thinking-tooltip-description><div>JSX Tooltip Example</div><div>This tooltip is rendered using SolidJS"), cA_ = Ct("<div class=thinking-tooltip-description><div>Interactive JSX Tooltip</div><div>Counter: </div><button>Increment"), uA_ = Ct('<div><div class=thinking-tooltip-description>Custom Styled JSX Tooltip</div><div class="continuous-gradient-container gradient-high"><span></span><span>Interactive components</span></div><div>Tooltips with rich content'), dA_ = Ct("<div><h3>Standard Tooltips (useVSHoverTooltip)</h3><p>Basic tooltips with different positions and behaviors:</p><div><div>Hover Below</div><div>Hover Above</div><div>Hover Left</div><div>Hover Right</div><div>Sticky Tooltip (Click to dismiss)</div><div>Count Hovers"), hA_ = Ct("<div><h3>Large Tooltips (useLargeHoverTooltip)</h3><p>Enhanced tooltips with custom styling and tracking:</p><div><div>Basic Large Tooltip</div><div>HTML Content Tooltip</div><div>Rich Content Tooltip</div><div>Model Tracking Demo"), pA_ = Ct("<div><h3>JSX Tooltips (showLargeJSXHover)</h3><p>Tooltips with SolidJS components:</p><div><div>Simple JSX Tooltip</div><div>Interactive JSX Tooltip</div><div>Styled JSX Tooltip</div><div>Dynamic JSX Content"), mA_ = Ct("<div class=thinking-tooltip-description><div><strong>Current Hover Models:</strong></div><div>Active: </div><div>(This tooltip updates when you hover other examples)"), fA_ = () => (() => {
        var t = lA_(),
          e = t.firstChild;
        return e.style.setProperty("font-weight", "bold"), e.style.setProperty("margin-bottom", "4px"), t;
      })(), tBn = ys(0), $Cc = ys(0), gA_ = () => {
        const t = Hp(),
          [e, n] = Yt(t.get(tBn));
        return Zn(t.sub(tBn, () => n(t.get(tBn)))), (() => {
          var i = cA_(),
            r = i.firstChild,
            s = r.nextSibling,
            o = s.firstChild,
            a = s.nextSibling;
          return r.style.setProperty("font-weight", "bold"), r.style.setProperty("margin-bottom", "6px"), s.style.setProperty("margin-bottom", "8px"), je(s, e, null), a.addEventListener("click", () => t.set(tBn, t.get(tBn) + 1)), a.style.setProperty("background-color", "var(--vscode-button-background)"), a.style.setProperty("color", "var(--vscode-button-foreground)"), a.style.setProperty("border", "none"), a.style.setProperty("padding", "4px 8px"), a.style.setProperty("border-radius", "4px"), a.style.setProperty("cursor", "pointer"), a.style.setProperty("font-size", "12px"), i;
        })();
      }, vA_ = () => (() => {
        var t = uA_(),
          e = t.firstChild,
          n = e.nextSibling,
          i = n.firstChild,
          r = n.nextSibling;
        return t.style.setProperty("padding", "2px"), n.style.setProperty("margin-top", "4px"), r.style.setProperty("margin-top", "6px"), r.style.setProperty("font-size", "10px"), r.style.setProperty("opacity", "0.8"), Wn(() => Lr(i, ni.asClassName(yt.brain))), t;
      })();
    }
  });
function ltT() {
  let t,
    e,
    n = !1;
  const i = Hp(),
    r = ja(i, GCc),
    s = T => i.set(GCc, T),
    o = ja(i, qCc),
    a = T => i.set(qCc, T),
    l = ja(i, zCc),
    c = T => i.set(zCc, T),
    u = ja(i, VCc),
    d = T => i.set(VCc, T),
    h = ja(i, KCc),
    p = T => i.set(KCc, T),
    f = ja(i, YCc),
    g = T => i.set(YCc, T),
    _ = () => {
      const T = i.get(f$i);
      T !== null && (clearTimeout(T), i.set(f$i, null));
    };
  Zn(() => {
    n = !0, _();
  });
  const b = async (T, I) => {
      let A, P;
      try {
        A = T.getWebContentsId(), P = I.getWebContentsId();
      } catch (M) {
        a(`Error getting IDs: ${M}`);
        return;
      }
      a(`Connecting DevTools (browser=${A}, devtools=${P})...`);
      try {
        if (await HCc?.invoke("vscode:setDevToolsWebContents", A, P), n) return;
        s(!0), a("DevTools embedded in webview");
      } catch (M) {
        if (n) return;
        a(`Error: ${M}`);
      }
    },
    y = async (T = !1) => {
      if (!t || !e) return;
      const I = t,
        A = e;
      if (!(r() && !T)) {
        if (_(), r() || T) {
          I.closeDevTools(), s(!1);
          const P = setTimeout(() => {
            i.set(f$i, null), !n && b(I, A);
          }, 150);
          i.set(f$i, P);
          return;
        }
        await b(I, A);
      }
    },
    S = async () => {
      await y(!0);
    };
  tu(() => {
    if (t) {
      const T = t;
      T.addEventListener("dom-ready", () => {
        try {
          const I = T.getWebContentsId();
          HCc?.invoke("vscode:registerGalleryBrowserWebview", I).catch(() => {});
        } catch {}
        c(!0), a(u() ? "Both ready" : "Browser ready");
      }), T.addEventListener("devtools-opened", () => {
        s(!0);
      }), T.addEventListener("devtools-closed", () => {
        s(!1);
      });
    }
    if (e) {
      const T = e;
      T.addEventListener("did-attach", () => {
        d(!0), a(l() ? "Both ready" : "DevTools webview attached");
      }), T.addEventListener("dom-ready", () => {
        u() || (d(!0), a(l() ? "Both ready" : "DevTools webview ready"));
      });
    }
  });
  const k = () => {
      if (_(), !t) return;
      t.closeDevTools(), s(!1);
    },
    w = T => {
      T?.preventDefault();
      const I = f().trim();
      I && (p(I), c(!1));
    };
  return Ie(gk, {
    title: "Webview Devtools",
    class: "p-4 gap-4 h-full",
    get children() {
      return [(() => {
        var T = _A_(),
          I = T.firstChild,
          A = I.nextSibling;
        return T.addEventListener("submit", w), A.addEventListener("input", P => g(P.currentTarget.value)), je(T, Ie(dl, {
          onClick: w,
          variant: "secondary",
          children: "Load"
        }), null), Wn(() => A.value = f()), T;
      })(), (() => {
        var T = bA_(),
          I = T.firstChild;
        return je(T, o, null), T;
      })(), (() => {
        var T = yA_();
        return je(T, Ie(dl, {
          onClick: S,
          get disabled() {
            return !l() || !u();
          },
          get children() {
            return r() ? "Reconnect DevTools" : "Open Embedded DevTools";
          }
        }), null), je(T, Ie(dl, {
          onClick: k,
          variant: "danger",
          get disabled() {
            return !r();
          },
          children: "Close DevTools"
        }), null), T;
      })(), (() => {
        var T = SA_(),
          I = T.firstChild,
          A = I.firstChild,
          P = A.nextSibling,
          M = I.nextSibling,
          N = M.firstChild;
        return je(A, h), td(O => {
          t = O, O.setAttribute("allow", "pointer-lock");
        }, P), P.style.setProperty("width", "100%"), P.style.setProperty("height", "100%"), P.style.setProperty("flex", "1"), td(O => e = O, N), N.style.setProperty("width", "100%"), N.style.setProperty("height", "100%"), je(M, (() => {
          var O = Kr(() => !!(!u() && r()));
          return () => O() && (() => {
            var U = kA_();
            return U.style.setProperty("background", "var(--vscode-editor-background)"), U;
          })();
        })(), null), Wn(O => {
          var U = r() ? "8px" : "0",
            j = h(),
            $ = `rounded overflow-hidden relative transition-all duration-200 ${r() ? "border border-[var(--vscode-input-border)]" : "border-0"}`,
            H = r() ? "1" : "0 0 0px",
            W = r() ? "400px" : "0",
            z = r() ? "auto" : "0";
          return U !== O.e && ((O.e = U) != null ? T.style.setProperty("gap", U) : T.style.removeProperty("gap")), j !== O.t && So(P, "src", O.t = j), $ !== O.a && Lr(M, O.a = $), H !== O.o && ((O.o = H) != null ? M.style.setProperty("flex", H) : M.style.removeProperty("flex")), W !== O.i && ((O.i = W) != null ? M.style.setProperty("min-width", W) : M.style.removeProperty("min-width")), z !== O.n && ((O.n = z) != null ? M.style.setProperty("width", z) : M.style.removeProperty("width")), O;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0
        }), T;
      })()];
    }
  });
}
var _A_,
  bA_,
  yA_,
  SA_,
  kA_,
  wA_,
  HCc,
  WCc,
  GCc,
  qCc,
  zCc,
  VCc,
  KCc,
  YCc,
  f$i,
  ctT = L({
    "WebviewDevtoolsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), W1(), o_(), vk(), _A_ = Ct('<form class="flex gap-2 items-center flex-wrap"><label class="text-xs opacity-70">URL:</label><input type=text placeholder=https://... class="flex-1 min-w-[200px] text-xs px-2 py-1 rounded border border-[var(--vscode-input-border)] bg-[var(--vscode-input-background)] text-[var(--vscode-input-foreground)]">'), bA_ = Ct('<div class="text-xs opacity-70">Status: '), yA_ = Ct('<div class="flex gap-2 flex-wrap">'), SA_ = Ct('<div class="flex flex-1 w-full min-h-[500px]"><div class="flex-1 min-w-0 border border-[var(--vscode-input-border)] rounded overflow-hidden flex flex-col"><div class="text-xs opacity-50 px-2 py-1 border-b border-[var(--vscode-input-border)] truncate"></div><webview></webview></div><div><webview src=about:blank>'), kA_ = Ct('<div class="absolute inset-0 flex items-center justify-center text-xs opacity-50 pointer-events-none">DevTools webview loading...'), wA_ = globalThis.vscode, HCc = wA_?.ipcRenderer, WCc = "https://example.com", GCc = ys(!1), qCc = ys("Waiting for webviews..."), zCc = ys(!1), VCc = ys(!1), KCc = ys(WCc), YCc = ys(WCc), f$i = ys(null);
    }
  });
function utT() {
  return `
		let intervalId = null;

		function clearExistingInterval() {
			if (intervalId !== null) {
				clearInterval(intervalId);
				intervalId = null;
			}
		}

		onmessage = (e) => {
			const { interval, signal } = e.data;

			if (signal === 'start') {
				clearExistingInterval();
				if (interval !== undefined) {
					intervalId = setInterval(() => {
						postMessage('tick');
					}, interval);
				}
			} else if (signal === 'stop') {
				clearExistingInterval();
			}
		};
	`;
}
function dtT() {
  const t = new Blob([utT()], {
      type: "application/javascript"
    }),
    e = URL.createObjectURL(t),
    n = vxl(e, {
      name: "interval-worker"
    });
  return URL.revokeObjectURL(e), n;
}
function XCc(t, e) {
  const n = dtT();
  return n.postMessage({
    signal: "start",
    interval: e
  }), n.onmessage = i => {
    i.data === "tick" && t();
  }, () => {
    n.postMessage({
      signal: "stop"
    }), n.terminate();
  };
}
function htT(t, e) {
  tu(() => {
    const n = XCc(t, e);
    Zn(n);
  });
}
var ptT = L({
  "useWorkerInterval.js"() {
    "use strict";

    E(), _i(), b9e();
  }
});
function mtT() {
  const [t, e] = Yt(0),
    [n, i] = Yt(0),
    r = Hp(),
    [s, o] = Yt(r.get(g$i));
  Zn(r.sub(g$i, () => o(r.get(g$i))));
  const a = f => r.set(g$i, f),
    [l, c] = Yt(null),
    [u, d] = Yt(null);
  tu(() => {
    const f = XCc(() => {
      e(_ => _ + 1);
    }, 1e3);
    c(() => f);
    const g = setInterval(() => {
      i(_ => _ + 1);
    }, 1e3);
    d(g);
  }), Zn(() => {
    l()?.();
    const f = u();
    f !== null && clearInterval(f);
  });
  const h = () => {
      if (s()) {
        l()?.();
        const f = u();
        f !== null && clearInterval(f), c(null), d(null);
      } else {
        const f = XCc(() => {
          e(_ => _ + 1);
        }, 1e3);
        c(() => f);
        const g = setInterval(() => {
          i(_ => _ + 1);
        }, 1e3);
        d(g);
      }
      a(!s());
    },
    p = () => {
      e(0), i(0);
    };
  return (() => {
    var f = CA_(),
      g = f.firstChild,
      _ = g.firstChild,
      b = _.firstChild,
      y = b.nextSibling,
      S = y.nextSibling,
      k = _.nextSibling,
      w = k.firstChild,
      T = w.nextSibling,
      I = T.nextSibling,
      A = g.nextSibling,
      P = A.firstChild,
      M = P.nextSibling;
    return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "column"), f.style.setProperty("gap", "20px"), f.style.setProperty("padding", "16px"), f.style.setProperty("border", "1px solid var(--vscode-input-border)"), f.style.setProperty("border-radius", "4px"), g.style.setProperty("display", "flex"), g.style.setProperty("gap", "40px"), _.style.setProperty("display", "flex"), _.style.setProperty("flex-direction", "column"), _.style.setProperty("gap", "8px"), _.style.setProperty("align-items", "center"), b.style.setProperty("font-weight", "bold"), y.style.setProperty("font-size", "32px"), y.style.setProperty("font-family", "monospace"), je(y, t), S.style.setProperty("opacity", "0.7"), S.style.setProperty("font-size", "12px"), k.style.setProperty("display", "flex"), k.style.setProperty("flex-direction", "column"), k.style.setProperty("gap", "8px"), k.style.setProperty("align-items", "center"), w.style.setProperty("font-weight", "bold"), T.style.setProperty("font-size", "32px"), T.style.setProperty("font-family", "monospace"), je(T, n), I.style.setProperty("opacity", "0.7"), I.style.setProperty("font-size", "12px"), A.style.setProperty("display", "flex"), A.style.setProperty("gap", "12px"), P.addEventListener("click", h), je(P, () => s() ? "Stop" : "Start"), M.addEventListener("click", p), f;
  })();
}
function ftT() {
  const [t, e] = Yt(0);
  return htT(() => {
    e(n => n + 1);
  }, 500), (() => {
    var n = TA_(),
      i = n.firstChild,
      r = i.nextSibling,
      s = r.nextSibling;
    return n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("gap", "8px"), n.style.setProperty("padding", "16px"), n.style.setProperty("border", "1px solid var(--vscode-input-border)"), n.style.setProperty("border-radius", "4px"), i.style.setProperty("font-weight", "bold"), r.style.setProperty("opacity", "0.7"), r.style.setProperty("font-size", "12px"), s.style.setProperty("font-size", "24px"), s.style.setProperty("font-family", "monospace"), je(s, t), n;
  })();
}
function gtT() {
  return Ie(gk, {
    title: "Worker Interval",
    get children() {
      var t = EA_(),
        e = t.firstChild,
        n = e.firstChild,
        i = n.nextSibling,
        r = e.nextSibling,
        s = r.nextSibling,
        o = s.nextSibling,
        a = o.firstChild,
        l = a.nextSibling;
      return t.style.setProperty("display", "flex"), t.style.setProperty("flex-direction", "column"), t.style.setProperty("gap", "24px"), t.style.setProperty("padding", "20px"), i.style.setProperty("opacity", "0.8"), i.style.setProperty("margin-bottom", "16px"), je(t, Ie(mtT, {}), s), je(t, Ie(ftT, {}), o), o.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), o.style.setProperty("padding", "12px"), o.style.setProperty("border-radius", "4px"), o.style.setProperty("border-left", "3px solid var(--vscode-textLink-foreground)"), l.style.setProperty("margin-top", "8px"), l.style.setProperty("font-family", "var(--vscode-editor-font-family)"), l.style.setProperty("font-size", "13px"), t;
    }
  });
}
var CA_,
  TA_,
  EA_,
  g$i,
  vtT = L({
    "WorkerIntervalSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Fm(), vk(), ptT(), CA_ = Ct("<div><div><div><span>Worker Interval</span><span></span><span>Continues when tab is hidden</span></div><div><span>Regular setInterval</span><span></span><span>Throttled when tab is hidden</span></div></div><div><button></button><button>Reset"), TA_ = Ct("<div><span>useWorkerInterval Hook</span><span>Automatically cleaned up on component unmount (500ms interval)</span><span>"), EA_ = Ct(`<div><div><h2>Worker Interval</h2><p>A Web Worker-based interval that continues running even when the browser tab is hidden. Regular setInterval is throttled by browsers to ~1Hz when the tab is not visible. Try hiding the tab and see the difference.</p></div><h3>Comparison Demo</h3><h3>useWorkerInterval Hook</h3><div><strong>Usage:</strong><pre>// Standalone function
const cleanup = setWorkerInterval(() => {
  console.log('tick');
}, 1000);
cleanup(); // Stop the interval

// SolidJS hook (auto-cleanup)
useWorkerInterval(() => {
  console.log('tick');
}, 1000);`), g$i = ys(!0);
    }
  });
import { createContext as _tT, useContext as btT, useLayoutEffect as ytT, useMemo as StT, useRef as ktT } from "./react-runtime/react/esm-index-production.js";
import { jsx as g3e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wtT({
  children: t,
  instantiationService: e
}) {
  return g3e(QCc.Provider, {
    value: e,
    children: t
  });
}
function IA_() {
  const t = btT(QCc);
  if (!t) throw new Error("Gallery section rendered without GalleryInstantiationProvider");
  return t;
}
function CtT({
  SolidComponent: t
}) {
  const e = IA_(),
    n = ktT(null);
  return ytT(() => {
    const i = n.current;
    if (!i) return;
    const r = mC(() => Ie(t, {}), i, e);
    return () => r.dispose();
  }, [t, e]), g3e("div", {
    ref: n,
    style: {
      display: "contents"
    }
  });
}
function TtT() {
  return g3e(Tnn, {
    children: g3e(CZC, {})
  });
}
function EtT() {
  return g3e(Tnn, {
    style: {
      display: "flex",
      padding: 10,
      gap: 16,
      flexWrap: "wrap",
      flexDirection: "column",
      alignItems: "flex-start"
    },
    children: g3e(geT, {})
  });
}
function ItT() {
  return g3e(Tnn, {
    children: g3e(yeT, {})
  });
}
function xtT() {
  const t = IA_(),
    {
      clipboardService: e,
      openerService: n
    } = StT(() => t.invokeFunction(i => ({
      clipboardService: i.get(Wf),
      openerService: i.get(oc)
    })), [t]);
  return g3e(Tnn, {
    style: {
      height: "100%"
    },
    children: g3e(OeT, {
      copyToClipboard: i => {
        e.writeText(i);
      },
      onUrlClick: i => {
        n.open(st.parse(i));
      }
    })
  });
}
function AtT({
  section: t,
  hostSections: e
}) {
  const n = e?.[t] ?? xA_[t];
  if (n) return g3e(n, {});
  const i = AA_[t];
  return i ? g3e(CtT, {
    SolidComponent: i
  }, t) : null;
}
var QCc,
  xA_,
  AA_,
  RtT = L({
    "gallerySectionContent.react.js"() {
      "use strict";

      E(), _i(), Sn(), M_(), kc(), nx(), i7s(), xQC(), RQC(), OQC(), HQC(), qQC(), VQC(), QQC(), JQC(), tZC(), iZC(), dZC(), pZC(), gZC(), bZC(), kZC(), TZC(), EZC(), xZC(), RZC(), MZC(), FZC(), jZC(), HZC(), eJC(), nJC(), sJC(), cJC(), pJC(), fJC(), vJC(), wJC(), TJC(), IJC(), AJC(), FJC(), UJC(), $JC(), WJC(), qJC(), VJC(), YJC(), QJC(), teT(), ieT(), oeT(), ceT(), veT(), beT(), SeT(), EeT(), FeT(), UeT(), $eT(), WeT(), qeT(), VeT(), YeT(), JeT(), ttT(), itT(), stT(), atT(), ctT(), vtT(), QCc = _tT(void 0), xA_ = {
        Badges: GQC,
        "Conversation Density Preview": TtT,
        "Pretty Dialog (Glass)": EtT,
        "Project tab lists": ItT,
        "React Transcript": xtT
      }, AA_ = {
        "Agent Tabs": AQC,
        Checkboxes: nZC,
        Buttons: ZQC,
        "Branch Pull Requests": zQC,
        "Composer Usage Limit Bar": fZC,
        Dropdowns: $ZC,
        "Loading Indicators": HJC,
        "Info Ring": xJC,
        Menus: KJC,
        "Mention Demo": zJC,
        "Scrollable AI Input Box": jeT,
        "Simple Code Render": zeT,
        Hover: gJC,
        Tooltips: otT,
        "Color Tokens": uZC,
        Notifications: neT,
        "Everything Search": ZZC,
        "getUnrepeatedFileNames Test": lJC,
        "Icon Gallery": EJC,
        "Outline Model Playground": seT,
        "Scrollable Div Stable Scroll": GeT,
        "Model Name Display": XJC,
        "Plan Build Message": leT,
        "Pretty Dialog": _eT,
        "Cpp Report": IZC,
        "Scrollable Div": HeT,
        Markdown: GJC,
        "Cursor Disk KV": AZC,
        "Test Bidi": rtT,
        "Cursor InProductEducation": BJC,
        "Controlled Terminal": JC_,
        "Chat Errors": eZC,
        "General Errors": rJC,
        Composer: SZC,
        "Ian Dev": CJC,
        Switch: etT,
        "Hidden States": mJC,
        "Keybinding Recorder": jJC,
        "Composer Data Handle": hZC,
        "Composer Warning Popup": vZC,
        "Cursor Tab UI": OZC,
        "Ian Background Composer": kJC,
        "File Checked In Status": tJC,
        "Status Indicator": ZeT,
        "Anyrun Setup UI": ew_,
        "System Notifications": ntT,
        "Cursor Semantic Color System": PZC,
        "Spinning Loader": KeT,
        "Reactive Storage Devtool": BeT,
        "Diff Source Registry Debug": UZC,
        "Inline Diff Service Debug": OJC,
        "Hello World": hJC,
        "Cloud Agent Artifacts": $QC,
        "Cloud Agent Artifacts Markdown Renderer": LQC,
        "Model Picker React": eeT,
        "Webview Devtools": ltT,
        "Browser Tools": XQC,
        "Worker Interval": gtT,
        "React Portal Demo": TeT
      };
    }
  });
import { useEffect as RA_, useMemo as PA_, useRef as MA_, useState as ZCc } from "./react-runtime/react/esm-index-production.js";
import { jsx as DMt, jsxs as JCc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PtT({
  text: t,
  query: e
}) {
  const n = e ? t.toLowerCase().indexOf(e.toLowerCase()) : -1;
  return n === -1 ? t : JCc("span", {
    className: "monaco-highlighted-label",
    children: [t.slice(0, n), DMt("span", {
      className: "highlight",
      children: t.slice(n, n + e.length)
    }), t.slice(n + e.length)]
  });
}
function MtT({
  sections: t,
  selectedSection: e,
  isEntireGalleryFocused: n,
  onSelect: i,
  containerRef: r
}) {
  const s = MA_(null),
    o = MA_(null),
    [a, l] = ZCc(""),
    [c, u] = ZCc(-1),
    [d, h] = ZCc(!1),
    p = PA_(() => EQC(t, a), [t, a]),
    f = PA_(() => Object.values(p).flat(), [p]);
  RA_(() => {
    const b = s.current?.ownerDocument.defaultView ?? r.current?.ownerDocument.defaultView;
    if (!b) return;
    const y = new Pt();
    return y.add(si(b, "keydown", S => {
      if (d && S.altKey && f.length > 0) {
        const k = f.indexOf(e);
        if (S.key === "ArrowUp") {
          S.preventDefault();
          const w = k > 0 ? k - 1 : f.length - 1;
          i(f[w]);
        } else if (S.key === "ArrowDown") {
          S.preventDefault();
          const w = k < f.length - 1 ? k + 1 : 0;
          i(f[w]);
        }
      }
      n && S.key === "f" && (vr ? S.metaKey : S.ctrlKey) && (S.preventDefault(), l(""), u(-1), o.current?.focus());
    })), () => y.dispose();
  }, [f, e, i, n, r, d]), RA_(() => {
    const b = c >= 0 ? f[c] : e;
    b && s.current?.querySelector(`#${CSS.escape(V0_(b))}`)?.scrollIntoView({
      block: "nearest"
    });
  }, [c, e, f]);
  const g = b => {
    switch (b.key) {
      case "Escape":
        b.preventDefault(), l(""), u(-1);
        break;
      case "ArrowDown":
        if (b.preventDefault(), f.length === 0) return;
        u(y => y < f.length - 1 ? y + 1 : y);
        break;
      case "ArrowUp":
        if (b.preventDefault(), f.length === 0) return;
        u(y => y > 0 ? y - 1 : y);
        break;
      case "Enter":
        if (b.preventDefault(), f.length === 0 || c < 0 || c >= f.length) return;
        i(f[c]), l(""), u(-1), o.current?.blur(), r.current?.focus();
        break;
    }
  };
  let _ = 0;
  return JCc("div", {
    className: "gallery-sidebar",
    onBlur: b => {
      const y = b.relatedTarget;
      y && b.currentTarget.contains(y) || (h(!1), u(-1));
    },
    onFocus: () => h(!0),
    ref: s,
    style: {
      width: "100%",
      height: "100%",
      overflow: "hidden",
      outline: "none",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "var(--glass-gallery-sidebar-background, transparent)",
      borderRight: "1px solid var(--vscode-input-border)"
    },
    tabIndex: -1,
    children: [DMt("div", {
      style: {
        padding: 8,
        borderBottom: "1px solid var(--vscode-input-border)",
        backgroundColor: "var(--vscode-editor-background)"
      },
      children: DMt("input", {
        onChange: b => {
          const y = b.currentTarget.value;
          l(y), u(y ? 0 : -1);
        },
        onKeyDown: g,
        placeholder: `Search (${vr ? "cmd-f" : "ctrl-f"})`,
        ref: o,
        style: {
          width: "100%",
          boxSizing: "border-box",
          padding: "4px 6px",
          fontSize: 12,
          backgroundColor: "var(--vscode-input-background)",
          color: "var(--vscode-input-foreground)",
          border: "1px solid var(--vscode-input-border)",
          borderRadius: 2,
          outline: "none"
        },
        type: "text",
        value: a
      })
    }), DMt("div", {
      style: {
        flexGrow: 1,
        overflow: "auto",
        paddingBottom: 60,
        minWidth: 0,
        minHeight: 0
      },
      children: Object.entries(p).map(([b, y]) => {
        const S = _;
        return _ += y.length, JCc("div", {
          children: [DMt("div", {
            style: {
              fontSize: 10,
              textTransform: "uppercase",
              padding: "8px 8px 4px",
              color: "var(--vscode-descriptionForeground)",
              fontWeight: "bold"
            },
            children: b
          }), DMt("ul", {
            style: {
              listStyle: "none",
              padding: 0,
              margin: 0
            },
            children: y.map((k, w) => {
              const T = S + w,
                I = d && c === T,
                A = e === k,
                P = {
                  padding: "2px 8px",
                  fontSize: 12,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  backgroundColor: I ? "var(--vscode-list-hoverBackground)" : A ? "var(--vscode-list-activeSelectionBackground)" : "transparent",
                  color: A ? "var(--vscode-list-activeSelectionForeground)" : "inherit"
                };
              return DMt("li", {
                className: A ? "selected" : void 0,
                id: V0_(k),
                onClick: () => i(k),
                style: P,
                children: DMt(PtT, {
                  query: a,
                  text: k
                })
              }, k);
            })
          })]
        }, b);
      })
    })]
  });
}
var DtT = L({
  "gallerySidebar.react.js"() {
    "use strict";

    E(), qn(), Ve(), Ri(), Q0_();
  }
});
import { useCallback as NtT, useEffect as eTc, useRef as tTc, useState as DA_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as N7s, jsxs as LtT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OtT({
  left: t,
  right: e,
  showLeft: n,
  leftWidthPercent: i,
  onLeftWidthPercentChange: r
}) {
  const s = tTc(null),
    [o, a] = DA_(!1),
    [l, c] = DA_(),
    u = tTc(i),
    d = tTc(r),
    h = l ?? i;
  eTc(() => {
    d.current = r;
  }, [r]), eTc(() => {
    o || (u.current = i);
  }, [o, i]);
  const p = NtT(f => {
    f.preventDefault(), a(!0);
  }, []);
  return eTc(() => {
    if (!o) return;
    const f = new Pt(),
      g = s.current?.ownerDocument.defaultView ?? Ut,
      _ = g.document.createElement("div");
    _.style.position = "fixed", _.style.top = "0", _.style.right = "0", _.style.bottom = "0", _.style.left = "0", _.style.zIndex = "9999", _.style.cursor = "col-resize", _.style.userSelect = "none", g.document.body.appendChild(_), f.add({
      dispose: () => _.remove()
    });
    let b = !1;
    return f.add(si(g, "mousemove", y => {
      const S = s.current;
      if (!S) return;
      const k = S.getBoundingClientRect();
      if (k.width <= 0) return;
      const w = Math.max(10, Math.min(50, (y.clientX - k.left) / k.width * 100));
      u.current = w, c(w), b || (b = !0, g.requestAnimationFrame(() => {
        b = !1, d.current(u.current);
      }));
    })), f.add(si(g, "mouseup", () => {
      a(!1), c(void 0);
    })), () => f.dispose();
  }, [o]), LtT("div", {
    ref: s,
    style: {
      display: "flex",
      height: "100%",
      minWidth: 0,
      flexGrow: 1
    },
    children: [n && N7s("div", {
      style: {
        display: "flex",
        overflow: "hidden",
        position: "relative",
        minWidth: 0,
        width: `${h}%`
      },
      children: t
    }), n && N7s("div", {
      style: {
        width: 0,
        position: "relative",
        cursor: "col-resize",
        flexShrink: 0
      },
      children: N7s("div", {
        onMouseDown: p,
        style: {
          position: "absolute",
          top: 0,
          bottom: 0,
          width: nTc,
          left: -(nTc / 2),
          cursor: "inherit"
        }
      })
    }), N7s("div", {
      style: {
        display: "flex",
        overflow: "hidden",
        position: "relative",
        minWidth: 0,
        flexGrow: 1
      },
      children: e
    })]
  });
}
var nTc,
  FtT = L({
    "gallerySplit.react.js"() {
      "use strict";

      E(), qn(), Ns(), Ve(), nTc = 6;
    }
  });
import { useEffect as BtT, useMemo as UtT, useRef as jtT, useState as NA_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wnn, jsxs as $tT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HtT({
  hostSections: t,
  initialSection: e,
  instantiationService: n,
  storageService: i
}) {
  const r = UtT(() => t ? {
      ...Cnn,
      components: [...Cnn.components, ...Object.keys(t)]
    } : Cnn, [t]),
    s = TQC(r),
    [o, a] = KJ({
      storageService: i,
      key: X0_,
      scope: 1,
      defaultValue: e && $wc(e, r) ? e : s
    }),
    [l, c] = KJ({
      storageService: i,
      key: K0_,
      scope: 1,
      defaultValue: 20,
      decode: S => typeof S == "number" ? S : void 0
    }),
    [u, d] = KJ({
      storageService: i,
      key: Y0_,
      scope: 1,
      defaultValue: !1,
      decode: S => typeof S == "boolean" ? S : void 0
    }),
    [h, p] = NA_(!0),
    [f, g] = NA_(),
    _ = jtT(null),
    b = e !== f;
  b && g(e);
  const y = b && e && $wc(e, r) ? e : $wc(o, r) ? o : s;
  return o !== y && a(y), BtT(() => {
    _.current?.focus();
  }, []), $tT("div", {
    className: "gallery-root",
    "data-component": "gallery-tab",
    onBlur: () => p(!1),
    onFocus: () => p(!0),
    ref: _,
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      position: "relative",
      outline: "none"
    },
    tabIndex: 0,
    children: [Wnn("div", {
      onClick: () => d(!u),
      style: {
        padding: 2,
        cursor: "pointer",
        backgroundColor: "color-mix(in srgb, var(--vscode-input-border), var(--vscode-editor-background) 50%)",
        border: "1px solid var(--vscode-input-border)",
        borderLeft: "none",
        boxShadow: "2px 0 8px rgba(0, 0, 0, 0.1)",
        position: "absolute",
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
        bottom: 14,
        left: 0,
        zIndex: 100
      },
      children: Wnn("span", {
        className: ni.asClassName(u ? yt.chevronRight : yt.chevronLeft),
        style: {
          fontSize: 10,
          padding: 0,
          margin: 0
        }
      })
    }), Wnn(OtT, {
      left: Wnn(MtT, {
        containerRef: _,
        isEntireGalleryFocused: h,
        onSelect: a,
        sections: r,
        selectedSection: y
      }),
      leftWidthPercent: l,
      onLeftWidthPercentChange: c,
      right: Wnn("div", {
        className: "control-common-test-component",
        style: {
          flexGrow: 1,
          minWidth: 0,
          display: "flex",
          overflow: "auto"
        },
        children: Wnn(wtT, {
          instantiationService: n,
          children: Wnn(AtT, {
            hostSections: t,
            section: y
          })
        })
      }),
      showLeft: !u
    })]
  });
}
var WtT = L({
  "gallery.react.js"() {
    "use strict";

    E(), vs(), na(), $Te(), wQC(), Q0_(), RtT(), DtT(), FtT();
  }
});
import { c as v$i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as GtT, useState as qtT, useSyncExternalStore as ztT } from "./react-runtime/react/esm-index-production.js";
import { jsx as NEe, jsxs as LA_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OA_(t) {
  return t?.split(" \u2014 ")[0]?.trim() || void 0;
}
function VtT({
  annotateTarget: t,
  browserSurfaceOpen: e,
  commandService: n,
  scopeKey: i,
  tryAnnotateShowing: r
}) {
  const s = t?.unseen === !0;
  return {
    available: t !== void 0 && !e && !r,
    content: () => t === void 0 ? null : NEe(KtT, {
      browserId: t.browserId,
      commandService: n,
      onOpen: t.open,
      title: t.title,
      url: t.url
    }, t.browserId),
    eventKey: `browser-preview:${i}:${t?.browserId ?? ""}`,
    id: "browser-preview",
    presentation: {
      anchor: ({
        expanded: o,
        toggle: a
      }) => NEe(_$i, {
        expanded: o,
        onToggle: a,
        unseen: s
      }),
      autoOpen: s,
      type: "anchored",
      yieldsToAutoOpen: !0
    }
  };
}
function _$i(t) {
  const e = v$i(7),
    {
      expanded: n,
      onToggle: i,
      unseen: r
    } = t;
  let s;
  e[0] !== r ? (s = r ? NEe($rt, {
    variant: "done-unseen"
  }) : void 0, e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = D("glass.agentPanel.browserPreview.anchor", "Browser"), e[2] = o) : o = e[2];
  let a;
  return e[3] !== n || e[4] !== i || e[5] !== s ? (a = NEe(eXe, {
    "aria-expanded": n,
    className: "agent-panel-composer-pill",
    color: "primary",
    "data-component": "glass-browser-preview-pill",
    leadingContent: s,
    onClick: i,
    selected: n,
    variant: "ghost",
    children: o
  }), e[3] = n, e[4] = i, e[5] = s, e[6] = a) : a = e[6], a;
}
function KtT(t) {
  const e = v$i(21),
    {
      browserId: n,
      commandService: i,
      onOpen: r,
      title: s,
      url: o
    } = t,
    {
      view: a,
      tabState: l
    } = FA_(n),
    c = URL.parse(o)?.host || o;
  let u;
  e[0] !== l?.pageTitle || e[1] !== s ? (u = OA_(l?.pageTitle) ?? OA_(s), e[0] = l?.pageTitle, e[1] = s, e[2] = u) : u = e[2];
  const d = u,
    h = d || c,
    p = BA_(i, a, l?.isLoading ? void 0 : o);
  let f;
  e[3] !== p || e[4] !== a ? (f = a && NEe(gi.BannerMedia, {
    rootStyle: UA_.thumbnail,
    children: p && NEe("img", {
      alt: "",
      src: p,
      className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-l1xv1r glass-8ozjh4"
    })
  }), e[3] = p, e[4] = a, e[5] = f) : f = e[5];
  let g;
  e[6] !== h ? (g = NEe(gi.BannerTitle, {
    size: "lg",
    title: h,
    truncate: !0,
    children: h
  }), e[6] = h, e[7] = g) : g = e[7];
  let _;
  e[8] !== c || e[9] !== d ? (_ = d && NEe(gi.BannerDescription, {
    truncate: !0,
    children: c
  }), e[8] = c, e[9] = d, e[10] = _) : _ = e[10];
  let b;
  e[11] !== g || e[12] !== _ ? (b = LA_(gi.BannerContent, {
    children: [g, _]
  }), e[11] = g, e[12] = _, e[13] = b) : b = e[13];
  let y;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (y = D("glass.agentPanel.browserPreview.open", "Open Browser"), e[14] = y) : y = e[14];
  let S;
  e[15] !== r ? (S = NEe(gi.BannerActions, {
    children: NEe(Fn, {
      onClick: r,
      variant: "primary",
      children: y
    })
  }), e[15] = r, e[16] = S) : S = e[16];
  let k;
  return e[17] !== f || e[18] !== b || e[19] !== S ? (k = NEe(gi.Root, {
    "data-component": "browser-preview-tray",
    children: LA_(gi.Banner, {
      inlineActions: !0,
      children: [f, b, S]
    })
  }), e[17] = f, e[18] = b, e[19] = S, e[20] = k) : k = e[20], k;
}
function FA_(t) {
  const e = v$i(10),
    n = Qe(QS);
  let i;
  e[0] !== n ? (i = u => {
    const d = new Pt();
    return d.add(n.onDidCreateView(u)), d.add(n.onDidDestroyView(u)), () => d.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t || e[3] !== n ? (s = () => t === void 0 ? void 0 : n.getView(t), e[2] = t, e[3] = n, e[4] = s) : s = e[4];
  const o = ztT(r, s);
  let a;
  e[5] !== o?.tabState ? (a = () => o?.tabState, e[5] = o?.tabState, e[6] = a) : a = e[6];
  const l = $M(a);
  let c;
  return e[7] !== l || e[8] !== o ? (c = {
    view: o,
    tabState: l
  }, e[7] = l, e[8] = o, e[9] = c) : c = e[9], c;
}
function YtT(t, e) {
  const {
    view: n,
    tabState: i
  } = FA_(e?.browserId);
  return BA_(t, n, i?.isLoading ? void 0 : e?.url);
}