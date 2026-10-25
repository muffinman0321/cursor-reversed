var sJi = gl("glassQuickInputRouterService"),
  mux = class extends at {
    constructor() {
      super(...arguments), this.requestCounter = 0, this.promptRequestsById = new Map(), this.pickRequestsById = new Map(), this.promptRequestCancellationListeners = this._register(new ua()), this.pickRequestCancellationListeners = this._register(new ua()), this.activeRequests = [], this.activePromptRequests = [], this.activePickRequests = [], this._onDidChangeActiveRequests = this._register(new Ze()), this._onDidChangeActivePromptRequests = this._register(new Ze()), this._onDidChangeActivePickRequests = this._register(new Ze()), this.onDidChangeActiveRequests = this._onDidChangeActiveRequests.event, this.onDidChangeActivePromptRequests = this._onDidChangeActivePromptRequests.event, this.onDidChangeActivePickRequests = this._onDidChangeActivePickRequests.event;
    }
    getActiveRequests() {
      return this.activeRequests;
    }
    getActivePromptRequests() {
      return this.activePromptRequests;
    }
    getActivePickRequests() {
      return this.activePickRequests;
    }
    createPrompt(t, e = Qs.None) {
      const n = ++this.requestCounter,
        i = `glass-quick-input-request-${n}`,
        r = new Ze(),
        s = new Ze(),
        o = new Ze();
      let a = () => {};
      const l = new Promise(h => {
          a = h;
        }),
        c = {
          kind: "prompt",
          id: i,
          options: t,
          resolve: h => {
            this.resolvePromptRequestById(i, h);
          },
          cancel: () => {
            this.cancelPromptRequestById(i);
          }
        },
        u = {
          id: i,
          options: t,
          result: l,
          onDidResolve: r.event,
          onDidCancel: s.event,
          onDidFinish: o.event,
          cancel: () => {
            c.cancel();
          }
        },
        d = {
          requestOrder: n,
          request: c,
          handle: u,
          resolveResult: a,
          onDidResolveEmitter: r,
          onDidCancelEmitter: s,
          onDidFinishEmitter: o,
          dispose: () => {
            r.dispose(), s.dispose(), o.dispose();
          }
        };
      return this.promptRequestsById.set(i, d), this.publishActiveRequests(), e.isCancellationRequested ? (u.cancel(), u) : (this.promptRequestCancellationListeners.set(i, e.onCancellationRequested(() => {
        u.cancel();
      })), u);
    }
    requestPrompt(t, e = Qs.None) {
      return this.createPrompt(t, e).result;
    }
    createPick(t, e = Qs.None) {
      const n = ++this.requestCounter,
        i = `glass-quick-pick-request-${n}`,
        r = new Ze(),
        s = new Ze(),
        o = new Ze();
      let a = () => {};
      const l = new Promise(h => {
          a = h;
        }),
        c = {
          kind: "pick",
          id: i,
          options: t,
          resolve: h => {
            this.resolvePickRequestById(i, h);
          },
          cancel: () => {
            this.cancelPickRequestById(i);
          }
        },
        u = {
          id: i,
          options: t,
          result: l,
          onDidResolve: r.event,
          onDidCancel: s.event,
          onDidFinish: o.event,
          cancel: () => {
            c.cancel();
          }
        },
        d = {
          requestOrder: n,
          request: c,
          handle: u,
          resolveResult: a,
          onDidResolveEmitter: r,
          onDidCancelEmitter: s,
          onDidFinishEmitter: o,
          dispose: () => {
            r.dispose(), s.dispose(), o.dispose();
          }
        };
      return this.pickRequestsById.set(i, d), this.publishActiveRequests(), e.isCancellationRequested ? (u.cancel(), u) : (this.pickRequestCancellationListeners.set(i, e.onCancellationRequested(() => {
        u.cancel();
      })), u);
    }
    requestPick(t, e = Qs.None) {
      return this.createPick(t, e).result;
    }
    updatePick(t, e) {
      const n = this.pickRequestsById.get(t);
      if (!n) return;
      const i = {
          ...n.request.options,
          ...e
        },
        r = {
          ...n.request,
          options: i
        };
      this.pickRequestsById.set(t, {
        ...n,
        request: r
      }), n.handle.options = i, this.publishActiveRequests();
    }
    dispose() {
      this.promptRequestCancellationListeners.clearAndDisposeAll(), this.pickRequestCancellationListeners.clearAndDisposeAll();
      for (const t of this.promptRequestsById.values()) t.onDidCancelEmitter.fire(), t.onDidFinishEmitter.fire(void 0), t.resolveResult(void 0), t.dispose();
      this.promptRequestsById.clear();
      for (const t of this.pickRequestsById.values()) t.onDidCancelEmitter.fire(), t.onDidFinishEmitter.fire(void 0), t.resolveResult(void 0), t.dispose();
      this.pickRequestsById.clear(), this.publishActiveRequests(), super.dispose();
    }
    resolvePromptRequestById(t, e) {
      const n = this.clearPromptRequest(t);
      n && (n.onDidResolveEmitter.fire(e), n.onDidFinishEmitter.fire(e), n.resolveResult(e), n.dispose());
    }
    resolvePickRequestById(t, e) {
      const n = this.clearPickRequest(t);
      n && (n.onDidResolveEmitter.fire(e), n.onDidFinishEmitter.fire(e), n.resolveResult(e), n.dispose());
    }
    cancelPromptRequestById(t) {
      const e = this.clearPromptRequest(t);
      e && (e.onDidCancelEmitter.fire(), e.onDidFinishEmitter.fire(void 0), e.resolveResult(void 0), e.dispose());
    }
    cancelPickRequestById(t) {
      const e = this.clearPickRequest(t);
      e && (e.onDidCancelEmitter.fire(), e.onDidFinishEmitter.fire(void 0), e.resolveResult(void 0), e.dispose());
    }
    publishActiveRequests() {
      const t = [...Array.from(this.promptRequestsById.values()), ...Array.from(this.pickRequestsById.values())].sort((e, n) => e.requestOrder - n.requestOrder);
      this.activeRequests = t.map(e => e.request), this.activePromptRequests = this.activeRequests.filter(e => e.kind === "prompt"), this.activePickRequests = this.activeRequests.filter(e => e.kind === "pick"), this._onDidChangeActiveRequests.fire(this.activeRequests), this._onDidChangeActivePromptRequests.fire(this.activePromptRequests), this._onDidChangeActivePickRequests.fire(this.activePickRequests);
    }
    clearPromptRequest(t) {
      const e = this.promptRequestsById.get(t);
      if (e) return this.promptRequestsById.delete(t), this.promptRequestCancellationListeners.deleteAndDispose(t), this.publishActiveRequests(), e;
    }
    clearPickRequest(t) {
      const e = this.pickRequestsById.get(t);
      if (e) return this.pickRequestsById.delete(t), this.pickRequestCancellationListeners.deleteAndDispose(t), this.publishActiveRequests(), e;
    }
  };
Cn(sJi, mux, 0, 1), Yn(), E(), Rt(), CR(), na(), Bmc();
import { c as oJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _zb, useRef as bzb, useState as aJi, createElement as yzb } from "./react-runtime/react/esm-index-production.js";
E(), na();
var ato = "glass-quick-input-icon",
  fux = new RegExp(`^${ato} ${ato}-(${ni.iconNameExpression})$`),
  gux = new RegExp(`^codicon codicon-(${ni.iconNameExpression})(?: codicon-modifier-([A-Za-z]+))?$`);
function vux(t) {
  return `${ato} ${ato}-${t}`;
}
function _ux(t) {
  const e = fux.exec(t);
  if (e) return ni.fromId(e[1]);
  const n = gux.exec(t);
  if (n) {
    const [, i, r] = n;
    return ni.fromId(r ? `${i}~${r}` : i);
  }
}
l5c();
import { jsx as B7, jsxs as san, Fragment as bux } from "./react-runtime/react/esm-jsx-runtime-production.js";
var mou = {
    footer: {
      kjj79g: "glass-1qughib",
      kOIVth: "glass-ehausa",
      $$css: !0
    },
    separator: {
      kLKAdn: "glass-13ly8rp",
      kwRFfy: "glass-16mtmbo",
      kGO01o: "glass-18d9i69",
      kZCmMZ: "glass-7ru5ko",
      keoZOQ: "glass-dj266r",
      k71WvV: "glass-14z9mp",
      k1K539: "glass-at24cr",
      keTefX: "glass-1lziwak",
      kP9fke: "glass-tvhhri",
      $$css: !0
    },
    empty: {
      kLKAdn: "glass-1avjwpx",
      kwRFfy: "glass-16mtmbo",
      kGO01o: "glass-ab0n8b",
      kZCmMZ: "glass-7ru5ko",
      k9WMMc: "glass-2b8uid",
      $$css: !0
    }
  },
  lto = new RegExp(`(\\\\)?\\$\\((${ni.iconNameExpression}(?:${ni.iconModifierExpression})?)(?:#([\\w-]+))?\\)`, "g"),
  yux = 11,
  Szb = 16;
function fou(t, e = !1) {
  const n = [];
  let i,
    r = 0;
  for (lto.lastIndex = 0, i = lto.exec(t); i !== null;) {
    const s = i.index ?? 0;
    r < s && n.push(t.slice(r, s)), r = (i.index ?? 0) + i[0].length;
    const [, o, a, l] = i;
    if (o) {
      n.push(`$(${a}${l ? `#${l}` : ""})`), i = lto.exec(t);
      continue;
    }
    n.push(B7(VGs, {
      className: l,
      icon: ni.fromId(a),
      size: e ? yux : Szb
    }, `icon-${r}`)), i = lto.exec(t);
  }
  return r < t.length && n.push(t.slice(r)), n;
}
function Sux(t) {
  const e = t.description?.trim(),
    n = t.detail?.trim();
  return e && n ? `${e} \u2014 ${n}` : e ?? n;
}
function kzb(t) {
  const e = oJi(20),
    {
      item: n,
      multiSelect: i,
      shortcutLabel: r
    } = t;
  let s, o, a, l, c;
  if (e[0] !== n || e[1] !== i || e[2] !== r) {
    const h = Sux(n);
    c = !i && B7("div", {
      ...{
        0: {
          className: "glass-9f619 glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1vatr1o glass-19huy3h glass-knug6d glass-flfp0o glass-1e1y6u3"
        },
        1: {
          className: "glass-9f619 glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1vatr1o glass-19huy3h glass-knug6d glass-flfp0o glass-1e1y6u3 glass-qcrz7y glass-si6jve"
        }
      }[!!h << 0],
      "data-component": "glass-quick-input-pick-row-leading",
      children: B7("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-h8yej3 glass-mpsg8l glass-y5h43f glass-ss6m8b glass-t1j8c4 glass-19ji09o glass-1e4uaio",
        "aria-hidden": !0,
        "data-component": "glass-quick-input-pick-row-shortcut",
        children: r ?? ""
      })
    }), s = "glass-78zum5 glass-dt5ytf glass-137clkk glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli", o = "glass-quick-input-pick-row-content";
    let p;
    e[8] !== n.label ? (p = fou(n.label, !0), e[8] = n.label, e[9] = p) : p = e[9], e[10] !== p ? (a = B7("span", {
      className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wd3ewq glass-11wthnw glass-vu1jfw glass-1ja60sm",
      "data-component": "glass-quick-input-pick-row-primary",
      children: p
    }), e[10] = p, e[11] = a) : a = e[11], l = h ? B7("span", {
      className: "glass-euugli glass-193iq5w glass-j0a0fe glass-13faqbe glass-4b2ntj glass-11wthnw glass-vu1jfw glass-1ja60sm",
      "data-component": "glass-quick-input-pick-row-secondary",
      children: fou(h)
    }) : null, e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c;
  } else s = e[3], o = e[4], a = e[5], l = e[6], c = e[7];
  let u;
  e[12] !== s || e[13] !== o || e[14] !== a || e[15] !== l ? (u = san("div", {
    className: s,
    "data-component": o,
    children: [a, l]
  }), e[12] = s, e[13] = o, e[14] = a, e[15] = l, e[16] = u) : u = e[16];
  let d;
  return e[17] !== c || e[18] !== u ? (d = san(bux, {
    children: [c, u]
  }), e[17] = c, e[18] = u, e[19] = d) : d = e[19], d;
}
function kux(t) {
  return t.tooltip ?? t.iconClass ?? "Action";
}
function wux(t, e) {
  if (!t.iconClass) return e;
  const n = _ux(t.iconClass);
  return n ? B7(VGs, {
    icon: n,
    size: Szb
  }) : B7("span", {
    "aria-hidden": !0,
    className: t.iconClass
  });
}
function wzb(t) {
  const e = oJi(7),
    {
      item: n,
      onTriggerItemButton: i
    } = t;
  if (!n.buttons?.length) return null;
  const r = n.buttons.some(Cux);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-8x9d4c glass-g01cxk glass-1r8q9y4 glass-19991ni glass-7pq1vu glass-6ekqhr"
    },
    1: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-8x9d4c glass-19991ni glass-7pq1vu glass-6ekqhr glass-1hc1fzr"
    }
  }, e[0] = s) : s = e[0];
  const o = s[!!r << 0];
  let a;
  e[1] !== n || e[2] !== i ? (a = n.buttons.map(c => {
    const u = kux(c);
    return B7("button", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1eu7oa3 glass-1e94bgo glass-1717udv glass-972fbf glass-1ejq31n glass-3hr5w9 glass-1y0zmfs glass-gfja2r glass-11pwa6s glass-z1fsty glass-1qhsdnm glass-1qhh985 glass-1sy0etr glass-da3f4l glass-136ktkg glass-yj58a3 glass-1b16gh4 glass-13rk1g9 glass-10ww0rt glass-1e1y6u3 glass-jbqb8w glass-qjnua1 glass-4b2ntj glass-7gh5u8 glass-1ypdohk glass-1wm8ruf glass-14s4slr glass-spwq11",
      "aria-label": u,
      "data-component": "glass-quick-input-pick-row-action",
      onClick: d => {
        d.preventDefault(), d.stopPropagation(), i(n, c);
      },
      title: u,
      type: "button",
      children: wux(c, u)
    }, c.iconClass ?? u);
  }), e[1] = n, e[2] = i, e[3] = a) : a = e[3];
  let l;
  return e[4] !== o || e[5] !== a ? (l = B7("div", {
    ...o,
    "data-component": "glass-quick-input-pick-row-actions",
    children: a
  }), e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
function Cux(t) {
  return t.alwaysVisible === !0;
}
function jHn(t) {
  return t.type !== "separator";
}
function Tux(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => n === e[i]);
}
function Czb(t) {
  return t.matchOnLabel !== !1 || t.matchOnDescription === !0 || t.matchOnDetail === !0;
}
function Eux(t) {
  return t.ok === !1 ? !1 : t.ok === !0 ? !0 : t.canPickMany === !0;
}
function Iux(t, e) {
  const n = e.trim().toLowerCase();
  if (!n || !Czb(t.options)) return t.options.items;
  const i = t.options.matchOnLabel !== !1,
    r = t.options.matchOnDescription === !0,
    s = t.options.matchOnDetail === !0,
    o = [];
  let a;
  for (const l of t.options.items) {
    if (!jHn(l)) {
      a = l;
      continue;
    }
    [i ? l.label : void 0, r ? l.description : void 0, s ? l.detail : void 0].filter(d => d !== void 0).some(d => d.toLowerCase().includes(n)) && (a && (o.push(a), a = void 0), o.push(l));
  }
  return o;
}
function xux(t) {
  const e = oJi(21),
    {
      item: n,
      isActive: i,
      onClickItem: r,
      onActivateItem: s,
      onTriggerItemButton: o,
      shortcutLabel: a
    } = t;
  let l;
  e[0] !== n || e[1] !== r ? (l = () => {
    n.pickable !== !1 && r(n);
  }, e[0] = n, e[1] = r, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== n || e[4] !== s ? (u = () => {
    s(n);
  }, e[3] = n, e[4] = s, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-1wd3ewq glass-1ypdohk glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619"
    },
    2: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-1wd3ewq glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619 glass-t0e3qv"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-1wd3ewq glass-1ypdohk glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619 glass-i07v4r"
    },
    3: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-1wd3ewq glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619 glass-t0e3qv glass-i07v4r"
    }
  }, e[6] = h) : h = e[6];
  const p = h[(n.pickable === !1) << 1 | !!i << 0],
    f = i ? "" : void 0;
  let g;
  e[7] !== n || e[8] !== a ? (g = B7(kzb, {
    item: n,
    multiSelect: !1,
    shortcutLabel: a
  }), e[7] = n, e[8] = a, e[9] = g) : g = e[9];
  let _;
  e[10] !== n || e[11] !== o ? (_ = B7(wzb, {
    item: n,
    onTriggerItemButton: o
  }), e[10] = n, e[11] = o, e[12] = _) : _ = e[12];
  let b;
  return e[13] !== c || e[14] !== d || e[15] !== i || e[16] !== p || e[17] !== f || e[18] !== g || e[19] !== _ ? (b = san("div", {
    ...p,
    "aria-selected": i,
    "data-active": f,
    onClick: c,
    onMouseEnter: d,
    role: "option",
    children: [g, _]
  }), e[13] = c, e[14] = d, e[15] = i, e[16] = p, e[17] = f, e[18] = g, e[19] = _, e[20] = b) : b = e[20], b;
}
function Aux(t) {
  const e = oJi(24),
    {
      item: n,
      isActive: i,
      isSelected: r,
      onCheckedChangeForItem: s,
      onActivateItem: o,
      onTriggerItemButton: a
    } = t;
  let l;
  e[0] !== r || e[1] !== n || e[2] !== s ? (l = () => {
    s(n, !r);
  }, e[0] = r, e[1] = n, e[2] = s, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== n || e[5] !== o ? (u = () => {
    o(n);
  }, e[4] = n, e[5] = o, e[6] = u) : u = e[6];
  const d = u;
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-1wd3ewq glass-1ypdohk glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-ib3yfa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dj266r glass-1ksdkmg glass-at24cr glass-1bitjok glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1043rbw glass-1wd3ewq glass-1ypdohk glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-1xh6y1q glass-15bjb6t glass-9f619 glass-i07v4r"
    }
  }, e[7] = h) : h = e[7];
  const p = h[!!i << 0],
    f = i ? "" : void 0;
  let g;
  e[8] !== r ? (g = B7("div", {
    className: "glass-9f619 glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1vatr1o glass-19huy3h glass-knug6d",
    "data-component": "glass-quick-input-pick-row-leading",
    children: B7(w_e, {
      checked: r,
      size: "sm"
    })
  }), e[8] = r, e[9] = g) : g = e[9];
  let _;
  e[10] !== n ? (_ = B7(kzb, {
    item: n,
    multiSelect: !0
  }), e[10] = n, e[11] = _) : _ = e[11];
  let b;
  e[12] !== n || e[13] !== a ? (b = B7(wzb, {
    item: n,
    onTriggerItemButton: a
  }), e[12] = n, e[13] = a, e[14] = b) : b = e[14];
  let y;
  return e[15] !== c || e[16] !== d || e[17] !== r || e[18] !== p || e[19] !== f || e[20] !== g || e[21] !== _ || e[22] !== b ? (y = san("div", {
    ...p,
    "aria-selected": r,
    "data-active": f,
    onClick: c,
    onMouseEnter: d,
    role: "option",
    children: [g, _, b]
  }), e[15] = c, e[16] = d, e[17] = r, e[18] = p, e[19] = f, e[20] = g, e[21] = _, e[22] = b, e[23] = y) : y = e[23], y;
}
function Rux({
  activePickItem: t,
  filteredPickItems: e,
  mouseClearedActive: n,
  requestedActiveItem: i
}) {
  if (t !== void 0 && e.includes(t)) return t;
  if (!(n && t === void 0)) {
    if (i !== void 0 && e.includes(i)) return i;
    if (t !== void 0 && !e.includes(t)) return e[0];
  }
}
function Pux(t) {
  const e = oJi(108),
    {
      request: n
    } = t,
    i = bzb(null),
    r = bzb(null);
  let s;
  e[0] !== n.options.items ? (s = n.options.items.filter(jHn), e[0] = n.options.items, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== o || e[3] !== n.options ? (a = n.options.hideInput !== !0 && o.length <= 3 && Czb(n.options), e[2] = o, e[3] = n.options, e[4] = a) : a = e[4];
  const l = a,
    c = n.options.hideInput === !0 || l,
    [u, d] = aJi(n.options.value ?? ""),
    h = l ? "" : u;
  let p;
  e[5] !== n.options.items ? (p = () => n.options.items.filter(Dux), e[5] = n.options.items, e[6] = p) : p = e[6];
  const [f, g] = aJi(p),
    [_, b] = aJi(n.options.activeItem),
    [y, S] = aJi(!1),
    [k, w] = aJi(n),
    T = k !== n;
  T && (w(n), d(n.options.value ?? ""), g(n.options.items.filter(Mux)), b(n.options.activeItem), S(!1));
  let I;
  e[7] !== c ? (I = () => {
    const lt = H1(() => {
      if (c) {
        r.current?.focus();
        return;
      }
      if (!i.current) return;
      i.current.focus();
      const He = i.current.value.length;
      i.current.setSelectionRange(He, He);
    });
    return () => lt.dispose();
  }, e[7] = c, e[8] = I) : I = e[8];
  let A;
  e[9] !== n || e[10] !== c ? (A = [n, c], e[9] = n, e[10] = c, e[11] = A) : A = e[11], _zb(I, A);
  let P;
  e[12] !== h || e[13] !== n ? (P = Iux(n, h), e[12] = h, e[13] = n, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] !== M ? (N = M.filter(jHn), e[15] = M, e[16] = N) : N = e[16];
  const O = N;
  let U;
  e[17] !== O ? (U = new Map(), O.forEach((lt, He) => {
    He < 9 && U.set(lt, String(He + 1));
  }), e[17] = O, e[18] = U) : U = e[18];
  const j = U;
  if (!T) {
    y && _ !== void 0 && !O.includes(_) && S(!1);
    const lt = Rux({
      activePickItem: _,
      filteredPickItems: O,
      mouseClearedActive: y,
      requestedActiveItem: n.options.activeItem
    });
    lt !== _ && b(lt);
  }
  let $;
  e[19] !== _ || e[20] !== n.options ? ($ = () => {
    _ && n.options.onDidFocus?.(_);
  }, e[19] = _, e[20] = n.options, e[21] = $) : $ = e[21];
  let H;
  e[22] !== _ || e[23] !== n ? (H = [_, n], e[22] = _, e[23] = n, e[24] = H) : H = e[24], _zb($, H);
  let W;
  e[25] !== n ? (W = lt => {
    lt || n.cancel();
  }, e[25] = n, e[26] = W) : W = e[26];
  const z = W;
  let K;
  e[27] !== O ? (K = lt => {
    O.length !== 0 && (S(!1), b(He => {
      const tt = He !== void 0 && O.includes(He) ? O.indexOf(He) : -1;
      let ot;
      return tt === -1 ? ot = lt > 0 ? 0 : O.length - 1 : ot = (tt + lt + O.length) % O.length, O[ot];
    }));
  }, e[27] = O, e[28] = K) : K = e[28];
  const G = K;
  let Y;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => {
    S(!0), b(void 0);
  }, e[29] = Y) : Y = e[29];
  const Q = Y;
  let X;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (X = lt => {
    S(!1), b(lt);
  }, e[30] = X) : X = e[30];
  const ee = X;
  let te;
  e[31] !== n.options ? (te = lt => {
    const He = lt.target.value;
    S(!1), d(He), n.options.onDidChangeValue?.(He);
  }, e[31] = n.options, e[32] = te) : te = e[32];
  const ie = te;
  let re;
  e[33] !== n.options ? (re = (lt, He) => {
    g(Ne => {
      const tt = Ne.includes(lt),
        ot = He ?? !tt;
      let gt;
      return ot ? gt = tt ? Ne : [...Ne, lt] : gt = Ne.filter(pt => pt !== lt), Tux(Ne, gt) || n.options.onDidChangeSelection?.(gt), gt;
    });
  }, e[33] = n.options, e[34] = re) : re = e[34];
  const se = re;
  let oe;
  e[35] !== n.options ? (oe = () => n.options.onWillAccept?.() !== !1, e[35] = n.options, e[36] = oe) : oe = e[36];
  const le = oe;
  let ce;
  e[37] !== _ || e[38] !== le || e[39] !== n || e[40] !== f ? (ce = () => {
    if (le()) {
      if (n.options.canPickMany) {
        n.resolve(f);
        return;
      }
      if (_) {
        if (_.pickable === !1) return;
        n.options.onDidChangeSelection?.([_]), n.resolve(_);
        return;
      }
      n.options.onAccept?.();
    }
  }, e[37] = _, e[38] = le, e[39] = n, e[40] = f, e[41] = ce) : ce = e[41];
  const ae = ce;
  let de;
  e[42] !== le || e[43] !== O || e[44] !== n ? (de = lt => {
    if (n.options.canPickMany) return;
    const He = O[lt];
    He && He.pickable !== !1 && le() && (S(!1), b(He), n.options.onDidChangeSelection?.([He]), n.resolve(He));
  }, e[42] = le, e[43] = O, e[44] = n, e[45] = de) : de = e[45];
  const ue = de;
  let pe;
  e[46] !== G || e[47] !== ae || e[48] !== ue || e[49] !== n || e[50] !== c ? (pe = lt => {
    if (n.options.canPickMany !== !0 && c && lt.key >= "1" && lt.key <= "9") {
      lt.preventDefault(), ue(Number(lt.key) - 1);
      return;
    }
    switch (lt.key) {
      case "ArrowDown":
        {
          lt.preventDefault(), G(1);
          return;
        }
      case "ArrowUp":
        {
          lt.preventDefault(), G(-1);
          return;
        }
      case "Enter":
        {
          if (lt.nativeEvent.isComposing || lt.nativeEvent.keyCode === 229) return;
          lt.preventDefault(), ae();
          return;
        }
      case "Escape":
        {
          lt.preventDefault(), n.cancel();
          return;
        }
      default:
        return;
    }
  }, e[46] = G, e[47] = ae, e[48] = ue, e[49] = n, e[50] = c, e[51] = pe) : pe = e[51];
  const me = pe;
  let fe;
  e[52] !== n ? (fe = () => {
    n.cancel();
  }, e[52] = n, e[53] = fe) : fe = e[53];
  const be = fe;
  let ge;
  e[54] !== le || e[55] !== n ? (ge = lt => {
    lt.pickable !== !1 && le() && (S(!1), b(lt), n.options.onDidChangeSelection?.([lt]), n.resolve(lt));
  }, e[54] = le, e[55] = n, e[56] = ge) : ge = e[56];
  const _e = ge;
  let Ee;
  e[57] !== n.options ? (Ee = (lt, He) => {
    n.options.onDidTriggerItemButton?.(He, lt);
  }, e[57] = n.options, e[58] = Ee) : Ee = e[58];
  const ye = Ee;
  let Te;
  e[59] !== se ? (Te = (lt, He) => {
    S(!1), b(lt), se(lt, He);
  }, e[59] = se, e[60] = Te) : Te = e[60];
  const Ce = Te,
    De = n.options.description ?? (c ? n.options.placeholder : void 0);
  let Re;
  e[61] !== n.options ? (Re = Eux(n.options), e[61] = n.options, e[62] = Re) : Re = e[62];
  const Me = Re,
    Fe = n.options.okLabel ?? "OK",
    we = n.options.ignoreFocusLost === !0,
    $e = c ? r : i,
    Le = n.options.title ?? "Select an option",
    qe = c ? me : void 0,
    Ue = c ? -1 : void 0;
  let Pe;
  e[63] !== ie || e[64] !== me || e[65] !== n.options.placeholder || e[66] !== n.options.title || e[67] !== u || e[68] !== c ? (Pe = !c && B7(ww, {
    "aria-label": n.options.title ?? "Select an option",
    autoCapitalize: "off",
    autoCorrect: "off",
    autoFocus: !0,
    onChange: ie,
    onKeyDown: me,
    placeholder: n.options.placeholder,
    ref: i,
    spellCheck: !1,
    type: "text",
    value: u
  }), e[63] = ie, e[64] = me, e[65] = n.options.placeholder, e[66] = n.options.title, e[67] = u, e[68] = c, e[69] = Pe) : Pe = e[69];
  let Oe;
  e[70] === Symbol.for("react.memo_cache_sentinel") ? (Oe = {
    0: {
      className: "glass-9f619 glass-h8yej3"
    },
    1: {
      className: "glass-9f619 glass-h8yej3 glass-19snzy6"
    }
  }, e[70] = Oe) : Oe = e[70];
  const Je = Oe[!c << 0];
  let it;
  e[71] !== _ || e[72] !== M || e[73] !== Ce || e[74] !== _e || e[75] !== ye || e[76] !== n.options.canPickMany || e[77] !== f || e[78] !== j ? (it = M.length === 0 ? B7(Jt, {
    as: "p",
    color: "secondary",
    "data-quick-input-pick-empty": !0,
    rootStyle: mou.empty,
    size: "xs",
    children: "No matching options."
  }) : M.map((lt, He) => {
    if (!jHn(lt)) return B7(Jt, {
      color: "secondary",
      rootStyle: mou.separator,
      size: "xs",
      weight: "medium",
      children: lt.label ? fou(lt.label) : void 0
    }, `separator-${lt.id ?? lt.label ?? He}`);
    const Ne = {
      item: lt,
      isActive: _ === lt,
      onActivateItem: ee,
      onTriggerItemButton: ye
    };
    return n.options.canPickMany === !0 ? yzb(Aux, {
      ...Ne,
      isSelected: f.includes(lt),
      key: lt.id ?? lt.label,
      onCheckedChangeForItem: Ce
    }) : yzb(xux, {
      ...Ne,
      key: lt.id ?? lt.label,
      onClickItem: _e,
      shortcutLabel: j.get(lt)
    });
  }), e[71] = _, e[72] = M, e[73] = Ce, e[74] = _e, e[75] = ye, e[76] = n.options.canPickMany, e[77] = f, e[78] = j, e[79] = it) : it = e[79];
  let rt;
  e[80] !== it ? (rt = B7("div", {
    className: "glass-78zum5 glass-dt5ytf",
    "data-component": "glass-quick-input-pick-list-inner",
    children: it
  }), e[80] = it, e[81] = rt) : rt = e[81];
  let Ke;
  e[82] !== Je || e[83] !== rt ? (Ke = B7("div", {
    ...Je,
    "data-component": "glass-quick-input-pick-list",
    onMouseLeave: Q,
    children: rt
  }), e[82] = Je, e[83] = rt, e[84] = Ke) : Ke = e[84];
  let nt;
  e[85] !== qe || e[86] !== Ue || e[87] !== Pe || e[88] !== Ke ? (nt = B7(xr.Content, {
    children: san("div", {
      onKeyDown: qe,
      ref: r,
      tabIndex: Ue,
      children: [Pe, Ke]
    })
  }), e[85] = qe, e[86] = Ue, e[87] = Pe, e[88] = Ke, e[89] = nt) : nt = e[89];
  let ze;
  e[90] !== be ? (ze = B7(Fn, {
    kbs: "Esc",
    onClick: be,
    size: "sm",
    variant: "text",
    children: "Cancel"
  }), e[90] = be, e[91] = ze) : ze = e[91];
  let ct;
  e[92] !== ae || e[93] !== Fe || e[94] !== n.options.canPickMany || e[95] !== Me ? (ct = (Me || n.options.canPickMany === !0) && B7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
    children: B7(Fn, {
      onClick: ae,
      size: "md",
      variant: "primary",
      children: n.options.canPickMany === !0 ? "Select" : Fe
    })
  }), e[92] = ae, e[93] = Fe, e[94] = n.options.canPickMany, e[95] = Me, e[96] = ct) : ct = e[96];
  let ht;
  e[97] !== ze || e[98] !== ct ? (ht = san(xr.Footer, {
    rootStyle: mou.footer,
    children: [ze, ct]
  }), e[97] = ze, e[98] = ct, e[99] = ht) : ht = e[99];
  let xe;
  return e[100] !== z || e[101] !== De || e[102] !== we || e[103] !== $e || e[104] !== Le || e[105] !== nt || e[106] !== ht ? (xe = san(Fmc, {
    description: De,
    ignoreFocusLost: we,
    initialFocus: $e,
    onOpenChange: z,
    open: !0,
    title: Le,
    children: [nt, ht]
  }), e[100] = z, e[101] = De, e[102] = we, e[103] = $e, e[104] = Le, e[105] = nt, e[106] = ht, e[107] = xe) : xe = e[107], xe;
}
function Mux(t) {
  return jHn(t) && t.picked === !0;
}
function Dux(t) {
  return jHn(t) && t.picked === !0;
}
E(), Rt(), rb(), Bmc();
import { c as Nux } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as lJi, useEffect as Lux, useRef as Tzb, useState as Ezb } from "./react-runtime/react/esm-index-production.js";
import { jsx as nLt, jsxs as gou, Fragment as Oux } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Fux = {
  footer: {
    kjj79g: "glass-1qughib",
    kOIVth: "glass-ehausa",
    $$css: !0
  }
};
function Bux(t) {
  const e = Nux(13),
    {
      request: n
    } = t,
    i = Tzb(null);
  let r;
  e[0] !== n ? (r = p => {
    p || n.cancel();
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = r,
    o = n.options.confirmLabel ?? "Confirm",
    a = n.options.cancelLabel ?? "Cancel",
    l = n.options.title ?? "Prompt",
    c = n.options.prompt ?? n.options.description,
    u = n.options.ignoreFocusLost === !0;
  let d;
  e[2] !== a || e[3] !== o || e[4] !== l || e[5] !== n ? (d = nLt(Uux, {
    cancelLabel: a,
    confirmLabel: o,
    inputRef: i,
    promptTitle: l,
    request: n
  }, n.id), e[2] = a, e[3] = o, e[4] = l, e[5] = n, e[6] = d) : d = e[6];
  let h;
  return e[7] !== s || e[8] !== c || e[9] !== l || e[10] !== u || e[11] !== d ? (h = nLt(Fmc, {
    description: c,
    ignoreFocusLost: u,
    initialFocus: i,
    onOpenChange: s,
    open: !0,
    title: l,
    children: d
  }), e[7] = s, e[8] = c, e[9] = l, e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
function Uux({
  cancelLabel: t,
  confirmLabel: e,
  inputRef: n,
  promptTitle: i,
  request: r
}) {
  const [s, o] = Ezb(r.options.defaultValue ?? ""),
    [a, l] = Ezb(),
    c = r.options.password === !0,
    u = Tzb(!1),
    d = vWe();
  Lux(() => (d.request(() => {
    n.current?.focus();
  }), () => {
    d.dispose();
  }), [d, n]);
  const h = lJi(b => {
      if (!u.current) {
        if (u.current = !0, (r.options.defaultValue ?? "").length > 0 && !c) {
          b.target.select();
          return;
        }
        if (c) {
          const y = b.target.value.length;
          b.target.setSelectionRange(y, y);
        }
      }
    }, [r.options.defaultValue, c]),
    p = lJi(b => {
      o(b.target.value), a !== void 0 && l(void 0);
    }, [a]),
    f = lJi(async () => {
      try {
        const b = await r.options.validateInput?.(s);
        if (typeof b == "string") {
          l(b);
          return;
        }
        if (b?.severity === Wa.Error) {
          l(b.content);
          return;
        }
      } catch {
        l("Failed to validate input.");
        return;
      }
      r.resolve(s);
    }, [s, r]),
    g = lJi(b => {
      b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229 || b.key !== "Enter" || (b.preventDefault(), f());
    }, [f]),
    _ = lJi(() => {
      r.cancel();
    }, [r]);
  return gou(Oux, {
    children: [gou(xr.Content, {
      children: [nLt(ww, {
        "aria-label": i,
        autoCapitalize: "off",
        autoComplete: c ? "current-password" : "off",
        autoCorrect: "off",
        autoFocus: !0,
        onChange: p,
        onFocus: h,
        onKeyDown: g,
        placeholder: r.options.placeholder,
        ref: n,
        spellCheck: !1,
        type: c ? "password" : "text",
        value: s
      }), a && nLt("div", {
        className: "glass-1e66mq1",
        children: nLt(Jt, {
          as: "p",
          color: "red",
          size: "sm",
          children: a
        })
      })]
    }), gou(xr.Footer, {
      rootStyle: Fux.footer,
      children: [nLt(Fn, {
        kbs: "Esc",
        onClick: _,
        size: "sm",
        variant: "text",
        children: t
      }), nLt("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
        children: nLt(Fn, {
          onClick: f,
          size: "md",
          variant: "primary",
          children: e
        })
      })]
    })]
  });
}
import { jsx as Izb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jux(t) {
  const e = vzb(4);
  let n;
  e[0] !== t ? (n = r => {
    const s = t.onDidChangeActiveRequests(() => r());
    return () => s.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t ? (i = () => t.getActiveRequests(), e[2] = t, e[3] = i) : i = e[3], pux(n, i);
}
function $ux() {
  const t = vzb(4),
    e = Qe(sJi),
    n = jux(e)[0];
  if (!n) return null;
  switch (n.kind) {
    case "prompt":
      {
        let i;
        return t[0] !== n ? (i = Izb(Bux, {
          request: n
        }), t[0] = n, t[1] = i) : i = t[1], i;
      }
    case "pick":
      {
        let i;
        return t[2] !== n ? (i = Izb(Pux, {
          request: n
        }), t[2] = n, t[3] = i) : i = t[3], i;
      }
    default:
      return n;
  }
}
E();
import { c as Hux } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Suspense as Wux, useDeferredValue as Gux, useState as qux } from "./react-runtime/react/esm-index-production.js";
import { jsx as zux } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cto(t) {
  const e = Hux(2),
    {
      active: n,
      children: i
    } = t,
    r = Gux(n),
    [s, o] = qux(r);
  if (r && !s && o(!0), !r && !s) return null;
  let a;
  return e[0] !== i ? (a = zux(Wux, {
    fallback: null,
    children: i
  }), e[0] = i, e[1] = a) : a = e[1], a;
}
E(), nf();
import { c as Vux } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Kux, useRef as xzb, useState as vou } from "./react-runtime/react/esm-index-production.js";
import { jsxs as uto, jsx as _ou } from "./react-runtime/react/esm-jsx-runtime-production.js";