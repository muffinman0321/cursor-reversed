function VUy(e, t, n, i) {
  let r;
  try {
    r = yr(() => e.selector(e.store, t, n));
  } catch (a) {
    if (!S3n(a) || i === void 0) throw a;
    r = i.value;
  }
  const s = i !== void 0 && lat(i.value, r) ? i.value : r,
    o = {
      key: t,
      inputs: n,
      value: s,
      dispose: () => {}
    };
  return e.subscribed && jZp(e, o), o;
}
function qUy(e, t, n, i) {
  const r = e.store !== t || e.selector !== i;
  e.store = t, e.selector = i, e.inputsByKey = n;
  for (const [s, o] of e.entries) n.has(s) || (o.dispose(), e.entries.delete(s), e.version++);
  for (const [s, o] of n) {
    const a = e.entries.get(s);
    if (a !== void 0 && !r && lat(a.inputs, o)) continue;
    a?.dispose();
    const c = VUy(e, s, o, a);
    e.entries.set(s, c), (a === void 0 || a.value !== c.value) && e.version++;
  }
}
function zUy(e, t, n) {
  const i = Men(null);
  i.current ??= {
    entries: new Map(),
    store: e,
    selector: n,
    inputsByKey: void 0,
    version: 0,
    snapshot: void 0,
    subscribed: !1,
    onStoreChange: void 0
  };
  const r = i.current;
  (r.store !== e || r.selector !== n || r.inputsByKey !== t) && qUy(r, e, t, n);
  const s = HZp(a => {
      const c = i.current;
      if (c === null) return () => {};
      c.onStoreChange = a, c.subscribed = !0;
      for (const l of c.entries.values()) jZp(c, l);
      return () => {
        c.subscribed = !1, c.onStoreChange = void 0;
        for (const l of c.entries.values()) l.dispose(), l.dispose = () => {};
      };
    }, []),
    o = () => {
      const a = i.current;
      if (a === null) return new Map();
      if (a.snapshot?.version === a.version) return a.snapshot.result;
      const c = new Map();
      for (const [l, u] of a.entries) c.set(l, u.value);
      return a.snapshot = {
        version: a.version,
        result: c
      }, c;
    };
  return WZp(s, o, o);
}
uP(), Ec(), Ty(), rl(), I(), nt(), Ec();
import { useCallback as KUy } from "./react-runtime/react/esm-index-production.js";
I(), Ui(), Qt(), nt(), Bx(), $i(), Ks(), Rae(), I(), I();
var Usa = 60 * 1e3,
  $sa = 60 * Usa,
  Xjn = 24 * $sa,
  VZp = 7 * Xjn,
  qZp = 30 * Xjn,
  zZp = 365 * Xjn,
  YUy = 1440 * 60 * 1e3,
  XUy = {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  };
function KZp(e) {
  return new Intl.DateTimeFormat(e, XUy);
}
function JSr(e = "always", t) {
  return new Intl.RelativeTimeFormat(t, {
    numeric: e
  });
}
function Hsa(e) {
  if (e === void 0) return;
  const t = typeof e == "number" ? e : new Date(e).getTime();
  return Number.isFinite(t) ? t : void 0;
}
function YZp(e, t = KZp()) {
  if (!(e === void 0 || !Number.isFinite(e))) return t.format(new Date(e)).replace(/\u202f/g, " ");
}
function ZUy(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e <= 0) return;
  const n = Math.max(0, t - e);
  return n < Usa ? "just now" : n < $sa ? `${Math.floor(n / Usa)}m ago` : n < Xjn ? `${Math.floor(n / $sa)}h ago` : n < VZp ? `${Math.floor(n / Xjn)}d ago` : n < qZp ? `${Math.floor(n / VZp)}w ago` : n < zZp ? `${Math.floor(n / qZp)}mo ago` : `${Math.floor(n / zZp)}y ago`;
}
function XZp(e) {
  return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
}
function QUy(e, t) {
  return Math.max(0, Math.round((XZp(t) - XZp(e)) / YUy));
}
function JUy(e, t) {
  return Math.max(0, (t.getFullYear() - e.getFullYear()) * 12 + (t.getMonth() - e.getMonth()));
}
function e8y(e, t, n = JSr(), i = JSr("auto")) {
  if (e === void 0 || !Number.isFinite(e)) return;
  const r = new Date(e),
    s = new Date(t),
    o = Math.max(0, t - e),
    a = Math.floor(o / 1e3);
  if (a < 60) return "just now";
  const c = Math.floor(a / 60);
  if (c < 60) return n.format(-c, "minute");
  const l = Math.floor(c / 60);
  if (l < 12) return n.format(-l, "hour");
  const u = QUy(r, s);
  if (u === 0) return n.format(-l, "hour");
  if (u === 1) return i.format(-1, "day");
  if (u < 7) return n.format(-u, "day");
  if (u < 14) return i.format(-1, "week");
  if (u < 30) return n.format(-Math.floor(u / 7), "week");
  const h = JUy(r, s);
  return h === 1 ? i.format(-1, "month") : h < 12 ? n.format(-Math.max(1, h), "month") : n.format(-Math.max(1, Math.floor(h / 12)), "year");
}
ut();
var ZZp = {
    hour: "numeric",
    minute: "2-digit"
  },
  t8y = {
    month: "short",
    day: "numeric"
  };
function n8y(e, t) {
  const n = new Date(e),
    i = new Date(t),
    r = n.getFullYear() === i.getFullYear();
  return r && n.getMonth() === i.getMonth() && n.getDate() === i.getDate() ? ZZp : {
    ...t8y,
    ...(r ? {} : {
      year: "numeric"
    }),
    ...ZZp
  };
}
function i8y(e, t = Date.now()) {
  const n = e === void 0 ? void 0 : YZp(e, new Intl.DateTimeFormat(void 0, n8y(e, t)));
  return n === void 0 ? k("glass.realtimeVoice.callTabLabelUnknown", "Voice call") : k("glass.realtimeVoice.callTabLabel", "Voice call \xB7 {0}", n);
}
var QZp = "workbench.editor.voiceCallTranscript",
  GIe = class extends p0 {
    constructor(e, t) {
      super(), this.call = e, this.voiceService = t, this._register(t.onDidChangeCalls(n => {
        n === e.agentId && this._onDidChangeLabel.fire();
      }));
    }
    get typeId() {
      return GIe.ID;
    }
    get resource() {
      return Ae.from({
        scheme: "cursor-voice-call",
        path: `/${this.call.agentId}/${this.call.callId}`
      });
    }
    matches(e) {
      return e instanceof GIe && xc(e.resource, this.resource);
    }
    getName() {
      return i8y(this.voiceService.getCall(this.call)?.startedAtMs);
    }
  };
GIe.ID = "workbench.editor.voiceCallTranscript.input", GIe = re([C(1, pne)], GIe);
function r8y(e, t) {
  const n = e.get(wt).createInstance(GIe, t);
  return e.get(hn).openEditor(n, {
    pinned: !0
  });
}
var s8y = class {
  canSerialize(e) {
    return e instanceof GIe;
  }
  serialize(e) {
    return e instanceof GIe ? JSON.stringify(e.call) : void 0;
  }
  deserialize(e, t) {
    const n = e.invokeFunction(r => r.get(zr).checkFeatureGate(THe, {
        disableExposureLog: !0
      })),
      i = JSON.parse(t);
    if (!(!n || typeof i.agentId != "string" || typeof i.callId != "string")) return e.createInstance(GIe, {
      agentId: i.agentId,
      callId: i.callId
    });
  }
};
function JZp(e) {
  const t = qi(wt);
  return KUy(n => {
    t.invokeFunction(i => r8y(i, {
      agentId: e,
      callId: n
    }));
  }, [e, t]);
}
I(), mi(), Ec(), Rae();
import { jsx as Wsa } from "./react-runtime/react/esm-jsx-runtime-production.js";
function o8y(e) {
  const t = u4y();
  return t === void 0 ? null : Wsa(a8y, {
    callee: t,
    ...e
  });
}
function a8y({
  callee: e,
  onReturn: t,
  useAgentName: n
}) {
  const i = qi(pne),
    r = d4y(i),
    s = n(e.agentId) ?? e.agentName;
  return Wsa(Z_e.HeaderTray, {
    trigger: null,
    visible: !0,
    children: Wsa(DNv, {
      agentName: s,
      connectedAtMs: e.connectedAtMs,
      muted: r,
      onMutedChange: o => i.setMuted(o),
      onReturn: () => t(e.agentId)
    })
  });
}
I(), mi(), mne();
import { useCallback as c8y } from "./react-runtime/react/esm-index-production.js";
I(), rIe(), mi(), I(), mne(), ea(), Ec();
import { useCallback as l8y, useEffect as u8y, useRef as d8y, useState as h8y } from "./react-runtime/react/esm-index-production.js";
function eQp(e) {
  const t = e?.getState().status;
  return t !== void 0 && t !== "idle";
}
function Gsa(e) {
  eQp(e) && e?.stop();
}
function tQp(e) {
  const t = b0(WWi),
    [n, i] = h8y(null),
    r = l8y(() => eQp(t), [t]),
    s = zx(t?.onStateChanged, r),
    o = d8y("none");
  u8y(() => {
    const l = t?.onStateChanged(u => {
      u.status === "loading" ? o.current = o.current === "requested" ? "sounding" : "none" : u.status === "idle" && o.current === "sounding" && (o.current = "none");
    });
    return () => {
      l?.dispose(), o.current !== "none" && Gsa(t);
    };
  }, [t]);
  const a = s ? n : null,
    c = l => {
      o.current = "requested", i(l), t?.playVoicePreview({
        voiceId: l,
        speed: e
      });
    };
  return {
    sounding: s,
    soundingVoiceId: a,
    play: c,
    toggle: l => {
      if (a === l) {
        Gsa(t);
        return;
      }
      c(l);
    },
    stop: () => Gsa(t)
  };
}
import { jsx as p8y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m8y({
  onChange: e,
  settings: t
}) {
  const n = tQp(t.speed);
  return p8y(F8s.Settings, {
    languages: r8o,
    onChange: e,
    preview: n,
    settings: t,
    speeds: Xdr,
    voices: Ydr
  });
}
import { jsx as ekr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function g8y({
  appearance: e,
  inHeaderTray: t = !1,
  useOpenTranscript: n
}) {
  const {
    service: i,
    state: r
  } = o4y();
  return i === void 0 ? null : ekr(ONv, {
    inHeaderTray: t,
    onDismissFailure: () => i.dismissFailure(),
    state: r,
    children: s => ekr(f8y, {
      appearance: e,
      service: i,
      state: s,
      useOpenTranscript: n
    })
  });
}
function f8y({
  appearance: e,
  service: t,
  state: n,
  useOpenTranscript: i
}) {
  const r = i(n.agent.agentId),
    s = c4y(t),
    o = n.phase === "live",
    a = c8y(() => o ? t.getLineAudio() : void 0, [o, t]),
    c = zx(t.onDidChangeState, a);
  return ekr(F8s, {
    appearance: e,
    audio: c,
    call: n,
    onHangUp: () => t.hangUp(),
    onMutedChange: l => t.setMuted(l),
    onOpenTranscript: r && (() => {
      t.uiOpened("transcript"), r(n.callId);
    }),
    onTrayChange: l => t.setTrayState(l),
    settings: ekr(m8y, {
      onChange: l => t.setVoiceSettings(l),
      settings: n.settings
    }),
    tray: s
  });
}
Rae(), egp();
import { jsx as tkr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function v8y({
  agentId: e
}) {
  return ST(THe) ? tkr(_8y, {
    agentId: e
  }) : null;
}
function _8y({
  agentId: e
}) {
  const t = Jmp(),
    n = a4y(e),
    i = qi(Hh);
  return tkr("div", {
    className: "composer-realtime-voice-tray-slot",
    children: n ? tkr(g8y, {
      appearance: t,
      useOpenTranscript: JZp
    }) : tkr(o8y, {
      onReturn: r => void i.openComposer(r),
      useAgentName: b8y
    })
  });
}
function b8y(e) {
  const t = qi(Qs);
  return FH(t, n => n.getComposerDataIfLoadedReactive(e)?.name);
}
I(), mi();
import { useState as nQp } from "./react-runtime/react/esm-index-production.js";
import { jsx as Hne, jsxs as GWe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iQp = ["gray", "purple", "green", "yellow", "cyan", "pink", "blue", "orange", "red"];
function y8y(e) {
  return iQp[e % iQp.length];
}
function rQp(e, t) {
  return e.color ?? y8y(t);
}
function jsa(e) {
  return Math.abs(e) >= 1e3 ? `${(e / 1e3).toFixed(1).replace(/\.0$/, "")}K` : `${e}`;
}
function S8y({
  category: e,
  color: t,
  onHoverChange: n
}) {
  const i = Math.max(0, e.tokens);
  return Hne("span", {
    "aria-hidden": "true",
    className: "composer-context-usage-tray__bar-segment",
    "data-color": t,
    "data-empty": i === 0 || void 0,
    onMouseEnter: () => n(e.id),
    onMouseLeave: () => n(void 0),
    style: {
      flexGrow: i
    }
  });
}
function k8y({
  category: e,
  color: t,
  highlighted: n,
  onHoverChange: i,
  onSelect: r
}) {
  return GWe("li", {
    className: "composer-context-usage-tray__category",
    "data-clickable": r ? !0 : void 0,
    "data-color": t,
    "data-highlighted": n || void 0,
    onMouseEnter: () => i(e.id),
    onMouseLeave: () => i(void 0),
    ...(r ? {
      role: "button",
      tabIndex: 0,
      onClick: r
    } : {}),
    children: [Hne("span", {
      "aria-hidden": "true",
      className: "composer-context-usage-tray__category-swatch"
    }), Hne($s, {
      as: "div",
      className: "composer-context-usage-tray__category-label",
      color: "primary",
      size: "sm",
      truncate: !0,
      children: e.label
    }), Hne($s, {
      as: "div",
      className: "composer-context-usage-tray__category-value",
      color: "secondary",
      size: "sm",
      children: e.displayTokens ?? jsa(e.tokens)
    })]
  });
}
function w8y({
  categories: e,
  contextWindowSize: t,
  onCategorySelect: n,
  onDismiss: i,
  onSeeMore: r,
  percentFullLabel: s,
  totalTokensLabel: o,
  totalTokensUsed: a,
  contextWindowLabel: c,
  placement: l,
  visible: u
}) {
  const [h, p] = nQp(void 0),
    [g, f] = nQp(!1),
    v = async D => {
      if (!(D === void 0 || g)) {
        f(!0);
        try {
          await D();
        } finally {
          f(!1);
        }
      }
    },
    b = Math.max(0, t),
    y = Math.max(0, a),
    w = b > 0 ? Math.round(y / b * 100) : 0,
    E = s ?? `${w}% Full`,
    x = o ?? jsa(y),
    A = c ?? jsa(b),
    M = Math.max(0, b - y);
  return GWe(Ah.Root, {
    "aria-label": "Context usage preview",
    className: "composer-context-usage-tray",
    maxHeight: 280,
    placement: l,
    visible: u,
    children: [GWe(Ah.Header, {
      children: [Hne(Ah.HeaderContent, {
        children: Hne(Ah.HeaderTitle, {
          tone: "muted",
          children: "Context Usage"
        })
      }), r || i ? GWe(Ah.HeaderTrailing, {
        children: [r ? Hne(Sr, {
          className: "composer-context-usage-tray__see-details-button",
          disabled: g,
          onClick: () => void v(r),
          size: "sm",
          variant: "text",
          children: "View Report"
        }) : null, i ? Hne(Ah.HeaderActionButton, {
          "aria-label": "Minimize",
          icon: "minus",
          onClick: i
        }) : null]
      }) : null]
    }), Hne(Ah.Body, {
      children: GWe("div", {
        className: "composer-context-usage-tray__content",
        children: [GWe("div", {
          className: "composer-context-usage-tray__summary",
          children: [GWe("div", {
            className: "composer-context-usage-tray__metadata",
            children: [Hne($s, {
              as: "div",
              color: "secondary",
              size: "sm",
              children: E
            }), GWe($s, {
              as: "div",
              className: "composer-context-usage-tray__token-count",
              color: "secondary",
              size: "sm",
              children: [x, " / ", A, " Tokens"]
            })]
          }), Hne("div", {
            "aria-label": `Context usage by category: ${x} of ${A} tokens used`,
            className: "composer-context-usage-tray__bar",
            role: "img",
            children: GWe("div", {
              className: "composer-context-usage-tray__bar-segments",
              children: [e.map((D, L) => {
                const O = rQp(D, L);
                return Hne(S8y, {
                  category: D,
                  color: O,
                  onHoverChange: p
                }, D.id);
              }), Hne("span", {
                "aria-hidden": "true",
                className: "composer-context-usage-tray__bar-remainder",
                style: {
                  flexGrow: M
                }
              })]
            })
          })]
        }), Hne("ul", {
          className: "composer-context-usage-tray__categories",
          children: e.map((D, L) => {
            const O = rQp(D, L);
            return Hne(k8y, {
              category: D,
              color: O,
              highlighted: h === D.id,
              onHoverChange: p,
              onSelect: n !== void 0 && !g ? () => v(() => n(D.id)) : void 0
            }, D.id);
          })
        })]
      })
    })]
  });
}
I(), ti(), xy(), Qt(), VD(), ho(), Nrt(), VY(), I();
var Vsa = 3,
  jIe = 3,
  qsa = 50,
  sQp = /[A-Za-z_][A-Za-z0-9_-]*/g,
  C8y = e => /^[a-z]+$/.test(e) === !0,
  T8y = e => /^[A-Z][a-z0-9]*$/.test(e),
  E8y = (e, t, n) => {
    if (e.length === 0 || T8y(n)) return !1;
    const i = n.toLowerCase();
    return i.startsWith(e.toLowerCase()) && i.slice(e.length) === t.toLowerCase();
  },
  nkr = e => {
    if (e.length === 0) return "";
    let t = 1 / 0;
    for (const i of e) t = Math.min(t, i.length);
    if (t === 0) return "";
    let n = 0;
    for (; n < t;) {
      const i = e[0].charAt(n).toLowerCase();
      for (let r = 1; r < e.length; r++) if (e[r].charAt(n).toLowerCase() !== i) return e[0].slice(0, n);
      n++;
    }
    return e[0].slice(0, n);
  },
  zsa = (e, t) => {
    const n = new Map(),
      i = new Set();
    let r;
    for (sQp.lastIndex = 0; (r = sQp.exec(e)) !== null;) {
      const s = r[0],
        o = s.toLowerCase();
      if (C8y(s) === !0 || t && !t(s) || i.has(o)) continue;
      i.add(o);
      const a = o.slice(0, 3);
      if (a.length === 3) {
        const c = n.get(a) ?? [];
        c.length < qsa && c.push(s), n.set(a, c);
      }
    }
    return n;
  },
  ikr = (e, t) => {
    const n = [],
      i = e.toLowerCase(),
      r = o => o.replace(/^[._-]+/, ""),
      s = (o, a, c) => {
        if (!(!o || o.length === 0)) for (const l of o) {
          if (!l.toLowerCase().startsWith(a) || l.length - c < jIe) continue;
          const h = l.startsWith(e);
          n.push({
            token: l,
            exactCase: h,
            prefixLenUsed: c
          });
        }
      };
    if (e.length >= Vsa) {
      const o = i.slice(0, 3),
        a = t.get(o);
      if (s(a, i, e.length), n.length === 0) {
        const c = r(i);
        if (c.length >= 3) {
          const l = c.slice(0, 3),
            u = t.get(l);
          s(u, c, c.length);
        }
      }
    }
    return n;
  };
I(), Ui();
var I8y = (e, t) => {
    if (e.length < Vsa) return;
    const n = t.editorService?.editors ?? [],
      i = [];
    for (const c of n) {
      const l = c?.resource;
      if (l === void 0 || t.cursorIgnoreService.shouldBlockUriFromReading(l)) continue;
      const u = _o(l),
        h = t.workspaceContextService.asRelativePath(l) ?? l.path;
      i.push({
        name: u,
        uri: l,
        relativePath: h
      });
    }
    if (i.length === 0) return;
    const r = e.toLowerCase(),
      o = i.filter(c => c.name.toLowerCase().startsWith(r)).filter(c => c.name.length - e.length >= jIe);
    if (o.length === 0) return;
    if (o.length === 1) {
      const c = o[0],
        l = c.name.slice(e.length),
        u = {
          name: c.name,
          relativePath: c.relativePath,
          uri: c.uri.toJSON(),
          typedFragmentLength: e.length
        };
      return {
        suffix: l,
        meta: u
      };
    }
    if (!e.includes(".")) {
      const c = o.map(h => {
          const p = h.name,
            g = p.indexOf("."),
            f = g >= 0 ? p.slice(0, g) : p,
            v = e.length <= f.length ? f.slice(e.length) : "";
          return {
            e: h,
            name: p,
            baseName: f,
            baseSuffix: v
          };
        }),
        l = c.map(h => h.baseSuffix).filter(h => h.length > 0);
      if (l.length >= 2) {
        const h = new Set();
        for (const g of c) h.add(g.baseName.toLowerCase());
        const p = nkr(l);
        if (p.length >= jIe) {
          const g = e + p;
          return h.has(g.toLowerCase()) ? {
            suffix: c[0].baseSuffix.slice(0, p.length)
          } : void 0;
        }
      }
      if (new Set(c.map(h => h.baseName)).size === 1) {
        const h = [...o].sort((p, g) => {
          const f = p.name.length - e.length,
            v = g.name.length - e.length;
          return f !== v ? f - v : p.name.localeCompare(g.name);
        });
        for (const p of h) {
          const g = p.name.slice(e.length);
          if (g.trim().length >= jIe) {
            const f = {
              name: p.name,
              relativePath: p.relativePath,
              uri: p.uri.toJSON(),
              typedFragmentLength: e.length
            };
            return {
              suffix: g,
              meta: f
            };
          }
        }
      }
    }
    o.sort((c, l) => {
      const u = c.name.length - e.length,
        h = l.name.length - e.length;
      return u !== h ? u - h : c.name.localeCompare(l.name);
    });
    for (const c of o) {
      const l = c.name.slice(e.length),
        u = {
          name: c.name,
          relativePath: c.relativePath,
          uri: c.uri.toJSON(),
          typedFragmentLength: e.length
        };
      return {
        suffix: l,
        meta: u
      };
    }
  },
  x8y = (e, t) => {
    if (e.length < Vsa) return;
    const n = t.snapshotProvider?.getActiveViewportUniqueSuffix?.(e);
    if (n !== void 0 && n.suffix.trim().length >= jIe) return {
      suffix: n.suffix,
      canonical: n.canonical
    };
    const i = [];
    {
      const r = t.snapshotProvider?.getSymbolCompletionSuffix(e);
      r && r.suffix.trim().length >= jIe && i.push({
        suffix: r.suffix,
        canonical: r.canonical
      });
    }
    if (t.promptBuckets) {
      const r = ikr(e, t.promptBuckets);
      if (r.length > 0) {
        const s = r;
        if (s.length > 0) if (s.length === 1) {
          const o = s[0].token.slice(e.length);
          o.trim().length >= jIe && i.push({
            suffix: o,
            canonical: s[0].token
          });
        } else {
          const o = new Set();
          for (const l of s) o.add(l.token.toLowerCase());
          const a = s.map(l => l.token.slice(e.length)),
            c = nkr(a);
          if (c.length >= jIe) {
            const l = (e + c).toLowerCase(),
              u = s.find(h => h.token.toLowerCase() === l);
            u && i.push({
              suffix: u.token.slice(e.length),
              canonical: u.token
            });
          }
        }
      }
    }
    {
      const r = I8y(e, t.vs);
      r && i.push(r.meta ? {
        suffix: r.suffix,
        meta: r.meta
      } : {
        suffix: r.suffix
      });
    }
    if (i.length > 0) {
      if (i.length === 1) return i[0];
      const r = new Set();
      for (const a of i) {
        const c = a.canonical || e + a.suffix;
        r.add(c.toLowerCase());
      }
      const s = i.map(a => a.suffix.toLowerCase()),
        o = nkr(s);
      if (o.length >= jIe) {
        const a = (e + o).toLowerCase();
        if (!r.has(a)) return;
        const c = i.find(l => (l.canonical || e + l.suffix).toLowerCase() === a);
        return c ? {
          suffix: c.suffix,
          canonical: c.canonical || e + c.suffix
        } : {
          suffix: i[0].suffix.slice(0, o.length)
        };
      }
      return;
    }
  };
I(), Ui(), Lr();