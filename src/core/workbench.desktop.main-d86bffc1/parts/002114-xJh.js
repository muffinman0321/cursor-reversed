function xJh(e) {
  const t = I5o(e),
    n = new Set();
  return K9v(i => {
    const r = plr(i.language, e);
    return qy.get(r) || n.add(r), t(i);
  }, i => {
    const r = qy.onDidChange(s => {
      let o = !1;
      for (const a of s.changedLanguages) o = n.delete(a) || o;
      (s.changedColorMap || o) && i();
    });
    return {
      dispose: () => r.dispose()
    };
  });
}
function x5o(e, t) {
  const n = plr(e, t);
  return n === ky || !t.isRegisteredLanguageId(n) ? void 0 : n;
}
function AJh(e, t) {
  const n = x5o(e, t);
  if (n === void 0) return null;
  const i = qy.get(n);
  return i || qy.getOrCreate(n), i;
}
function RJh(e, t, n, i) {
  if (t.length > lXt) return {
    tokens: [{
      content: t,
      col: 0
    }],
    endState: n
  };
  const r = e.tokenizeEncoded(t, !0, n);
  return {
    tokens: XUn(t, r.tokens, i),
    endState: r.endState
  };
}
function SW_(e, t) {
  return {
    languageStatus(n) {
      const i = x5o(n, e);
      return i === void 0 ? "no-grammar" : qy.get(i) ? "loaded" : "unloaded";
    },
    async loadLanguage(n) {
      const i = x5o(n, e);
      return i === void 0 || (await qy.getOrCreate(i)) !== null;
    },
    onDidLoadLanguage(n) {
      const i = qy.onDidChange(r => {
        r.changedLanguages.length > 0 && n();
      });
      return () => i.dispose();
    },
    tokenizeSync(n, i) {
      if (n.length > cXt) return hEt(n);
      const r = AJh(i, e);
      if (!r) return hEt(n);
      try {
        const s = n.split(aXt),
          o = [];
        let a = r.getInitialState();
        for (const c of s) {
          if (o.length >= ZUn) {
            o.push([{
              content: c,
              col: 0
            }]);
            continue;
          }
          const l = RJh(r, c, a, e);
          o.push(l.tokens), a = l.endState;
        }
        return o;
      } catch {
        return hEt(n);
      }
    },
    createIncrementalTokenizer(n) {
      return new $Jh(e, Math.max(1, n?.maxCachedTexts ?? HJh));
    },
    lineTokenizer: I5o(e, t)
  };
}
var aXt,
  MJh,
  ZUn,
  cXt,
  DJh,
  PJh,
  LJh,
  lXt,
  NJh,
  OJh,
  FJh,
  BJh,
  UJh,
  $Jh,
  HJh,
  mlr = W({
    "vscodeCodeLineTokenizer.js"() {
      "use strict";

      I(), mi(), Ov(), Qt(), Vp(), jT(), u$(), aXt = /\r\n|\r|\n/, MJh = 512, ZUn = 1500, cXt = 2e5, DJh = 200, PJh = 1e3, LJh = 5e4, lXt = 2e4, NJh = 20, OJh = 12, FJh = new wbe(OJh), BJh = {
        bash: "shellscript",
        fish: "shellscript",
        sh: "shellscript",
        shell: "shellscript",
        text: ky,
        zsh: "shellscript"
      }, UJh = class {
        constructor(e, t) {
          this.languageService = e, this.cache = t, this.committedCode = "", this.committedLines = [], this.committedState = null, this.waitingForSupport = !1;
        }
        update({
          code: e,
          language: t,
          streaming: n = !1
        }) {
          if (!this.waitingForSupport && this.lastResult !== void 0 && e === this.lastCode && t === this.language) return this.lastResult;
          (t !== this.language || !e.startsWith(this.committedCode)) && this.reset(t);
          try {
            const i = this.compute(e, t, n);
            return this.waitingForSupport || (this.lastCode = e, this.lastResult = i), i;
          } catch {
            this.reset(t);
            const i = hEt(e);
            return this.lastCode = e, this.lastResult = i, i;
          }
        }
        reset(e) {
          this.language = e, this.committedCode = "", this.committedLines = [], this.committedState = null, this.waitingForSupport = !1, this.lastCode = void 0, this.lastResult = void 0, this.ownCacheEntry = void 0;
        }
        compute(e, t, n) {
          let i = e.slice(this.committedCode.length);
          if (e.length > cXt) return hEt(e);
          let r = IJh(i);
          if (r.hasOverlongLine) return hEt(e);
          const s = plr(t, this.languageService),
            o = qy.get(s);
          if (!o) return this.waitingForSupport = !0, qy.getOrCreate(s), hEt(e);
          if (this.waitingForSupport = !1, this.cache !== void 0 && this.committedState === null) {
            const h = this.cache.get(s, o, e) ?? this.cache.findStreamingPrefix(s, o, e);
            if (h !== void 0) {
              if (this.committedCode = h.committedCode, this.committedLines = h.lines.slice(0, h.committedLineCount), this.committedState = h.committedState?.clone() ?? null, h.code === e) return h.lines;
              i = e.slice(this.committedCode.length), r = IJh(i);
            }
          }
          let a = this.committedState ?? o.getInitialState();
          if (r.lastCommittableEolEnd > 0) {
            const h = i.slice(0, r.lastCommittableEolEnd),
              p = h.split(aXt);
            p.pop();
            for (const g of p) {
              const f = o.tokenizeEncoded(g, !0, a);
              this.committedLines.push(XUn(g, f.tokens, this.languageService)), a = f.endState;
            }
            this.committedCode += h, this.committedState = a;
          }
          const c = [...this.committedLines],
            u = e.slice(this.committedCode.length).split(aXt);
          for (let h = 0; h < u.length; h++) {
            const p = u[h],
              g = o.tokenizeEncoded(p, h < u.length - 1, a);
            c.push(XUn(p, g.tokens, this.languageService)), a = g.endState;
          }
          if (this.cache !== void 0) {
            const h = {
              languageId: s,
              tokenizationSupport: o,
              code: e,
              lines: c,
              committedCode: this.committedCode,
              committedLineCount: this.committedLines.length,
              committedState: this.committedState?.clone() ?? null
            };
            this.cache.set(h, {
              previous: this.ownCacheEntry,
              streaming: n
            }), this.ownCacheEntry = h;
          }
          return c;
        }
      }, $Jh = class {
        constructor(e, t) {
          this.languageService = e, this.maxCachedTexts = t, this.texts = new Map();
        }
        tokenizeLines(e, t, n) {
          const i = new Map();
          if (n.length === 0) return i;
          const r = this.getTextState(e, t);
          this.advanceTo(e, r, Math.min(Math.max(...n), r.lines.length));
          for (const s of n) s < 1 || i.set(s, r.tokensByLine[s - 1] ?? [{
            content: r.lines[s - 1] ?? "",
            col: 0
          }]);
          return i;
        }
        tokenizedLineCount(e, t) {
          return this.texts.get(`${e}\0${t}`)?.tokensByLine.length ?? 0;
        }
        advanceTo(e, t, n) {
          if (t.tokensByLine.length >= n) return;
          const i = AJh(e, this.languageService);
          if (!i) return;
          let r = t.endState ?? i.getInitialState();
          for (; t.tokensByLine.length < n;) {
            const s = t.lines[t.tokensByLine.length];
            if (!t.exhausted && (t.tokensByLine.length >= ZUn || t.tokenizedChars + s.length > cXt) && (t.exhausted = !0), t.exhausted) {
              t.tokensByLine.push([{
                content: s,
                col: 0
              }]);
              continue;
            }
            try {
              const o = RJh(i, s, r, this.languageService);
              t.tokensByLine.push(o.tokens), t.tokenizedChars += s.length, r = o.endState;
            } catch {
              t.exhausted = !0, t.tokensByLine.push([{
                content: s,
                col: 0
              }]);
            }
          }
          t.endState = r;
        }
        getTextState(e, t) {
          const n = `${e}\0${t}`,
            i = this.texts.get(n);
          if (i) return this.texts.delete(n), this.texts.set(n, i), i;
          const r = {
            lines: t.split(aXt),
            tokensByLine: [],
            endState: void 0,
            tokenizedChars: 0,
            exhausted: !1
          };
          for (this.texts.set(n, r); this.texts.size > this.maxCachedTexts;) {
            const s = this.texts.keys().next().value;
            if (s === void 0) break;
            this.texts.delete(s);
          }
          return r;
        }
      }, HJh = 8;
    }
  });
import { useCallback as kW_, useSyncExternalStore as wW_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as CW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TW_(e, t) {
  const n = qy.getColorMap() ?? WJh;
  let i = A5o.get(n);
  i === void 0 && (i = new WeakMap(), A5o.set(n, i));
  let r = i.get(e);
  r === void 0 && (r = new WeakMap(), i.set(e, r));
  let s = r.get(t);
  return s === void 0 && (s = SW_(e, t), r.set(t, s)), s;
}
function EW_(e) {
  const t = qy.onDidChange(n => {
    n.changedColorMap && e();
  });
  return () => t.dispose();
}
function IW_(e, t = GJh) {
  const n = kW_(() => TW_(e, t), [e, t]);
  return wW_(EW_, n, n);
}
function xW_({
  languageService: e,
  children: t
}) {
  const n = IW_(e);
  return CW_(LRf, {
    tokenizer: n,
    children: t
  });
}
var WJh,
  GJh,
  A5o,
  AW_ = W({
    "vscodeCodeTokenizerProvider.react.js"() {
      "use strict";

      I(), mi(), Vp(), mlr(), WJh = [], GJh = {
        tokenizeLines: async () => {}
      }, A5o = new WeakMap();
    }
  });
function RW_() {
  return {
    commitTs: new Float64Array(q$e),
    commitWalkUs: new Uint16Array(q$e),
    commitTruncated: new Uint8Array(q$e),
    commitMounts: new Uint16Array(q$e),
    commitUpdates: new Uint16Array(q$e),
    commitHead: 0,
    commitCount: 0,
    sourceTs: new Float64Array(Art),
    sourceLabel: new Uint16Array(Art),
    sourceHead: 0,
    sourceCount: 0,
    mountTs: new Float64Array(e8n),
    mountMs: new Float64Array(e8n),
    mountHead: 0,
    mountCount: 0
  };
}
function MW_(e, t, n, i) {
  e.sourceTs[e.sourceHead] = i, e.sourceLabel[e.sourceHead] = t << 1 | n, e.sourceHead = (e.sourceHead + 1) % Art, e.sourceCount < Art && e.sourceCount++;
}
function DW_(e) {
  const t = D5o[P5o[e]],
    n = uXt[t8n[e]];
  return n === "state" ? `${t}#${YJh[e]}` : `${t}@${n}`;
}
function PW_(e) {
  return e < Rrt ? zJh[e] : KJh[t8n[e - Rrt]];
}
function jJh(e) {
  e !== (vlr !== void 0) && (vlr = e ? RW_() : void 0);
}
function glr(e, t) {
  const n = vlr;
  if (n === void 0) return;
  const i = qJh > 0 ? M5o : 0;
  MW_(n, JUn.indexOf(e), i, t ?? performance.now());
}
function LW_(e, t, n) {
  const i = vlr;
  if (i === void 0) return;
  const r = O => (i.commitHead - i.commitCount + O + q$e) % q$e,
    s = O => (i.sourceHead - i.sourceCount + O + Art) % Art;
  let o = 0,
    a = 0;
  const c = new Uint32Array(Rrt + dXt);
  for (let O = 0; O < i.sourceCount; O++) {
    const F = s(O),
      H = i.sourceTs[F];
    if (H > n) break;
    if (H < e) continue;
    const B = i.sourceLabel[F] >> 1;
    B < Rrt ? o++ : t8n[B - Rrt] !== R5o && a++, c[B]++;
  }
  let l = 0,
    u = 0,
    h = !1,
    p = 0,
    g = 0,
    f = 0;
  const v = {
    bridge: 0,
    island: 0,
    stage: 0,
    origin: 0,
    context: 0,
    deferred: 0,
    unattributed: 0
  };
  let b = 0,
    y = 0,
    w = 0;
  for (let O = 0; O < i.commitCount; O++) {
    const F = r(O),
      H = i.commitTs[F];
    if (H > n) break;
    for (; w < i.sourceCount;) {
      const B = s(w);
      if (i.sourceTs[B] > H) break;
      const G = i.sourceLabel[B],
        j = PW_(G >> 1);
      G & M5o ? y |= j : b |= j, w++;
    }
    if (H >= e) {
      H <= t ? l++ : u++, b === 0 && v.unattributed++;
      for (let B = 0; B < QUn.length; B++) b & 1 << B && v[QUn[B]]++;
      h = h || i.commitTruncated[F] === 1, p += i.commitWalkUs[F], g += i.commitMounts[F], f += i.commitUpdates[F];
    }
    b = y, y = 0;
  }
  if (l + u === 0 && o === 0 && a === 0) return;
  let E = 0;
  for (let O = 0; O < i.mountCount; O++) {
    const F = (i.mountHead - i.mountCount + O + e8n) % e8n,
      H = i.mountTs[F];
    if (H > t) break;
    H >= e && (E += i.mountMs[F]);
  }
  const x = i.commitCount === q$e && i.commitTs[r(0)] > e,
    A = i.sourceCount === Art && i.sourceTs[s(0)] > e,
    M = [];
  for (let O = 0; O < Rrt; O++) c[O] > 0 && M.push([JUn[O], c[O]]);
  M.sort((O, F) => F[1] - O[1]);
  const D = [],
    L = [];
  for (let O = 0; O < dXt; O++) {
    const F = c[Rrt + O];
    F !== 0 && (t8n[O] === R5o ? L.push([D5o[P5o[O]], F]) : D.push([DW_(O), F]));
  }
  return D.sort((O, F) => F[1] - O[1]), L.sort((O, F) => F[1] - O[1]), {
    reactCommits: l,
    reactCommitsAfter: u,
    reactCommitsTruncated: x,
    reactCommitsBySource: v,
    reactUpdateSources: o,
    reactUpdateSourcesTruncated: A,
    reactTopSources: M.slice(0, flr),
    reactOrigins: a,
    reactTopOrigins: D.slice(0, flr),
    reactOriginsTruncated: h,
    reactOriginWalkMs: Math.round(p / 100) / 10,
    reactMounts: g,
    reactUpdates: f,
    reactTopMountRoots: L.slice(0, flr),
    reactIslandMountMs: Math.round(E * 10) / 10
  };
}
var QUn,
  JUn,
  uXt,
  VJh,
  R5o,
  q$e,
  Art,
  dXt,
  e8n,
  flr,
  M5o,
  Rrt,
  vlr,
  qJh,
  zJh,
  KJh,
  D5o,
  P5o,
  t8n,
  YJh,
  NW_,
  L5o = W({
    "interactionCommitAttribution.js"() {
      "use strict";

      I(), QUn = ["bridge", "island", "stage", "origin", "context", "deferred"], JUn = ["bridge.selector", "bridge.keyed", "island.syncMount", "island.notify", "island.flush", "stage.confirmGate", "stage.adoptAfterPaint"], uXt = ["state", "context", "deferred", "mount"], VJh = {
        state: "origin",
        context: "context",
        deferred: "deferred",
        mount: void 0
      }, R5o = uXt.indexOf("mount"), q$e = 1024, Art = 8192, dXt = 1024, e8n = 256, flr = 8, M5o = 1, Rrt = JUn.length, qJh = 0, zJh = Uint8Array.from(JUn, e => 1 << QUn.findIndex(t => e.startsWith(`${t}.`))), KJh = Uint8Array.from(uXt, e => {
        const t = VJh[e];
        return t === void 0 ? 0 : 1 << QUn.indexOf(t);
      }), D5o = ["overflow"], P5o = new Uint16Array(dXt), t8n = Uint8Array.from({
        length: dXt
      }, (e, t) => t < uXt.length ? t : 0), YJh = new Uint8Array(dXt), NW_ = uXt.length;
    }
  }),
  XJh,
  N5o,
  OW_ = W({
    "bridge-controller.js"() {
      "use strict";

      I(), we(), L5o(), XJh = class {
        constructor() {
          this._nextId = 0, this._entries = new Map(), this._listeners = new Set(), this._snapshot = [], this._isBatching = !1, this._dirty = !1, this._notifyScheduled = !1, this.subscribe = e => (this._listeners.add(e), () => {
            this._listeners.delete(e);
          }), this.getSnapshot = () => this._snapshot;
        }
        register(e, t, n, i) {
          const r = this._nextId++;
          let s = 0,
            o = i;
          return this._entries.set(r, {
            id: r,
            generation: s,
            component: e,
            props: t,
            container: n,
            portalRoot: o
          }), this._markDirty(), {
            update: (a, c, l) => {
              this._entries.has(r) && (s++, l !== void 0 && (o = l), this._entries.set(r, {
                id: r,
                generation: s,
                component: a,
                props: c,
                container: n,
                portalRoot: o
              }), this._markDirty());
            },
            dispose: () => {
              this._entries.delete(r) && this._markDirty();
            }
          };
        }
        batch(e) {
          const t = this._isBatching;
          this._isBatching = !0;
          try {
            e();
          } finally {
            this._isBatching = t, !this._isBatching && this._dirty && (this._dirty = !1, this._scheduleNotify());
          }
        }
        flushPendingUpdates() {
          return this._notifyScheduled ? (this._notifyScheduled = !1, glr("island.flush"), this._notifyListeners(), !0) : !1;
        }
        _markDirty() {
          if (this._snapshot = Array.from(this._entries.values()), this._isBatching) {
            this._dirty = !0;
            return;
          }
          this._scheduleNotify();
        }
        _scheduleNotify() {
          this._notifyScheduled || (this._notifyScheduled = !0, queueMicrotask(() => {
            this._notifyScheduled && (this._notifyScheduled = !1, glr("island.notify"), this._notifyListeners());
          }));
        }
        _notifyListeners() {
          for (const e of this._listeners) e();
        }
      }, N5o = new WeakMap();
    }
  });
import { c as ZJh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as FW_, useContext as QJh, useEffect as BW_, useState as UW_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as JJh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O5o(e) {
  const t = ZJh(7),
    {
      children: n
    } = e,
    [i, r] = UW_($W_),
    {
      schedule: s
    } = bJe();
  let o, a;
  t[0] !== i || t[1] !== s ? (o = () => {
    s(() => r(Date.now()), B5o - i % B5o);
  }, a = [i, s], t[0] = i, t[1] = s, t[2] = o, t[3] = a) : (o = t[2], a = t[3]), BW_(o, a);
  let c;
  return t[4] !== n || t[5] !== i ? (c = JJh(blr.Provider, {
    value: i,
    children: n
  }), t[4] = n, t[5] = i, t[6] = c) : c = t[6], c;
}
function $W_() {
  return Date.now();
}
function _lr() {
  const e = QJh(blr);
  if (e === null) throw new Error("useNow must be used within a NowClockProvider");
  return e;
}
function eep() {
  return QJh(blr);
}
function F5o(e) {
  const t = ZJh(2),
    {
      children: n
    } = e;
  if (eep() !== null) return n;
  let r;
  return t[0] !== n ? (r = JJh(O5o, {
    children: n
  }), t[0] = n, t[1] = r) : r = t[1], r;
}
var B5o,
  blr,
  Mrt = W({
    "use-now.react.js"() {
      "use strict";

      I(), mi(), B5o = 6e4, blr = FW_(null);
    }
  }),
  tep,
  HW_ = W({
    "native-app-drag-data-transfer-policy.js"() {
      "use strict";

      I(), tep = "move-without-plain-text";
    }
  });
import { Component as WW_, Fragment as GW_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as jW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nep(e) {
  return e instanceof Error ? e : new Error(String(e));
}
var ylr,
  U5o = W({
    "glass-error-boundary.react.js"() {
      "use strict";

      I(), fv(), ylr = class extends WW_ {
        constructor(e) {
          super(e), this.handleReset = () => {
            this.setState(t => ({
              hasError: !1,
              error: null,
              componentStack: null,
              resetVersion: t.resetVersion + 1
            }));
          }, this.state = {
            hasError: !1,
            error: null,
            componentStack: null,
            resetVersion: 0
          };
        }
        static getDerivedStateFromError(e) {
          return {
            hasError: !0,
            error: nep(e)
          };
        }
        componentDidCatch(e, t) {
          const n = nep(e);
          nue({
            category: "glass.error-boundary",
            level: "error",
            message: `Glass boundary crashed: ${this.props.boundaryName}`,
            data: {
              boundaryName: this.props.boundaryName,
              componentStack: t.componentStack
            }
          }), u2(n), console.error(`[GlassErrorBoundary:${this.props.boundaryName}]`, n, t), this.setState({
            componentStack: t.componentStack ?? null
          }), this.props.onError?.(n, t, this.props.boundaryName);
        }
        render() {
          return this.state.hasError ? this.props.fallback ? this.props.fallback({
            boundaryName: this.props.boundaryName,
            error: this.state.error,
            componentStack: this.state.componentStack,
            reset: this.handleReset
          }) : null : jW_(GW_, {
            children: this.props.children
          }, this.state.resetVersion);
        }
      };
    }
  });
import { c as iep } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createElement as VW_, memo as qW_, useSyncExternalStore as zW_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as KW_ } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as Slr, Fragment as YW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XW_(e) {
  const t = iep(4),
    {
      controller: n
    } = e,
    i = zW_(n.subscribe, n.getSnapshot);
  let r;
  t[0] !== i ? (r = i.map(ZW_), t[0] = i, t[1] = r) : r = t[1];
  let s;
  return t[2] !== r ? (s = Slr(YW_, {
    children: r
  }), t[2] = r, t[3] = s) : s = t[3], s;
}
function ZW_(e) {
  return Slr(rep, {
    entry: e
  }, e.id);
}
var rep,
  QW_ = W({
    "bridge-portal-renderer.react.js"() {
      "use strict";

      I(), mi(), U5o(), rep = qW_(function (t) {
        const n = iep(11),
          {
            entry: i
          } = t;
        let r;
        n[0] !== i.component || n[1] !== i.props ? (r = VW_(i.component, i.props), n[0] = i.component, n[1] = i.props, n[2] = r) : r = n[2];
        const s = r,
          o = i.portalRoot !== void 0 ? i.portalRoot : null;
        let a;
        n[3] !== s ? (a = Slr(ylr, {
          boundaryName: "BridgePortalSlot",
          children: s
        }), n[3] = s, n[4] = a) : a = n[4];
        let c;
        n[5] !== o || n[6] !== a ? (c = Slr(i8, {
          root: o,
          children: a
        }), n[5] = o, n[6] = a, n[7] = c) : c = n[7];
        const l = c;
        let u;
        return n[8] !== i.container || n[9] !== l ? (u = KW_(l, i.container), n[8] = i.container, n[9] = l, n[10] = u) : u = n[10], u;
      }, (e, t) => e.entry.id === t.entry.id && e.entry.generation === t.entry.generation);
    }
  });
function xr() {
  const e = gk(WEe),
    t = W5o.get(e);
  if (t) return t;
  const n = new Proxy(e, {
    get(i, r, s) {
      if (typeof r == "symbol" || r in i) return Reflect.get(i, r, s);
      const o = r,
        a = i;
      if (!a[$5o]?.has(o)) return;
      if (a[n8n]?.has(o)) return a[n8n].get(o);
      const l = a[H5o]?.(o);
      return a[n8n]?.set(o, l), l;
    }
  });
  return W5o.set(e, n), n;
}
function pEt() {
  return xr();
}
var sep,
  $5o,
  n8n,
  H5o,
  W5o,
  WEe,
  oep,
  ho = W({
    "solidContext.js"() {
      "use strict";

      I(), ti(), Ve(), Iyo.clear(), sep = ["queryBuilder", "symbolsQuickAccessProvider", "editorQuickAccessProvider", "quickAccessController", "anythingQuickAccessProvider"], $5o = Symbol("allowedServices"), n8n = Symbol("serviceCache"), H5o = Symbol("resolveService"), W5o = new WeakMap(), WEe = pR(), oep = pR();
    }
  }),
  JW_ = W({
    "cursor-icons-font-vscode.css"() {}
  }),
  eG_ = W({
    "cursorIconStyles.js"() {
      "use strict";

      I(), JW_();
    }
  }),
  tG_ = W({
    "katex.css"() {}
  });
function nG_() {
  try {
    const e = N6v(),
      t = rn.document.getElementById(klr);
    if (t) {
      t.textContent = e;
      return;
    }
    pS(rn.document.head, n => {
      n.id = klr, n.textContent = e;
    });
  } catch (e) {
    console.error("[uiPackageStyles] Failed to generate token CSS:", e);
  }
}
function iG_() {
  rn.document.getElementById(klr) || nG_();
}
function rG_() {
  if (!rn.document.getElementById(G5o)) try {
    pS(rn.document.head, e => {
      e.id = G5o, e.textContent = YMu;
    });
  } catch (e) {
    console.error("[uiPackageStyles] Failed to inject component styles:", e);
  }
}
function sG_() {
  if (!rn.document.getElementById(j5o)) try {
    pS(rn.document.head, e => {
      e.id = j5o, e.textContent = Cwh;
    });
  } catch (e) {
    console.error("[uiPackageStyles] Failed to inject cursor-ui component styles:", e);
  }
}
function oG_() {
  if (!rn.document.getElementById(V5o)) try {
    pS(rn.document.head, e => {
      e.id = V5o, e.textContent = ".monaco-workbench :is(.ui-button, .ui-icon-button):focus{outline:none;}.monaco-workbench :is(.ui-button, .ui-icon-button):focus-visible{outline:2px solid var(--cursor-stroke-focused);outline-offset:2px;}.monaco-workbench .ui-input-group :is(.ui-input-group__input, .ui-input-group__textarea):focus{outline:none;}";
    });
  } catch {}
}
function aG_() {
  if (!rn.document.getElementById(q5o)) try {
    pS(rn.document.head, e => {
      e.id = q5o, e.textContent = aep;
    });
  } catch {}
}
function cG_() {
  const e = rn.document.documentElement;
  e.style.getPropertyValue(z5o).trim().length === 0 && e.style.setProperty(z5o, `${Date.now() % 6e4}ms`);
}
function hXt() {
  K5o || (K5o = !0, cG_(), rG_(), sG_(), iG_(), aG_(), oG_());
}
function lG_(e, t) {
  let n,
    i = -1;
  for (const r of e) {
    if (!r.settings?.foreground) continue;
    const s = Array.isArray(r.scope) ? r.scope : typeof r.scope == "string" ? r.scope.split(",").map(o => o.trim()) : [];
    for (const o of s) (t === o || t.startsWith(o + ".")) && o.length > i && (i = o.length, n = r.settings.foreground);
  }
  return n;
}
function uG_(e) {
  const t = e.tokenColors ?? [],
    n = e.getColor("editor.foreground")?.toString(),
    i = e.getColor("editor.background")?.toString(),
    r = new Map();
  for (const [o, a] of Y5o) for (const c of a) {
    const l = lG_(t, c);
    if (l) {
      r.set(o, l);
      break;
    }
  }
  const s = [":root {"];
  n && s.push(`  --cursor-syntax-foreground: ${n};`), i && s.push(`  --cursor-syntax-background: ${i};`);
  for (const [o] of Y5o) {
    const a = r.get(o);
    if (a) s.push(`  --cursor-syntax-${o}: ${a};`);else if (cep.has(o)) {
      const c = r.get("constant") ?? n;
      c && s.push(`  --cursor-syntax-${o}: ${c};`);
    }
  }
  return s.push("}"), s.join(`
`);
}
function dG_(e) {
  const t = new We(),
    n = t.add(P7c()),
    i = () => {
      const r = e.getColorTheme();
      r.tokenColors && n.setStyle(uG_(r));
    };
  return i(), t.add(e.onDidColorThemeChange(i)), t;
}
function hG_(e) {
  const t = e.getValue("editor.fontFamily"),
    n = _A.fontFamily;
  return t && t !== n ? `${t}, ${n}` : n;
}
function pG_(e) {
  const t = e.getValue(sYe);
  if (!(typeof t != "number" || !Number.isFinite(t) || t <= 0)) return `${Math.round(t)}px`;
}
function mG_(e) {
  const t = new We(),
    n = () => {
      const i = hG_(e);
      rn.document.documentElement.style.setProperty("--cursor-font-family-mono", i);
    };
  return n(), t.add(e.onDidChangeConfiguration(i => {
    i.affectsConfiguration("editor.fontFamily") && n();
  })), t.add({
    dispose: () => rn.document.documentElement.style.removeProperty("--cursor-font-family-mono")
  }), t;
}
function gG_(e) {
  const t = new We(),
    n = () => {
      const i = pG_(e),
        r = rn.document.querySelector(".monaco-workbench");
      cu(r) && (i === void 0 ? r.style.removeProperty("--composer-max-width") : r.style.setProperty("--composer-max-width", i));
    };
  return n(), t.add(e.onDidChangeConfiguration(i => {
    i.affectsConfiguration(sYe) && n();
  })), t.add({
    dispose: () => {
      const i = rn.document.querySelector(".monaco-workbench");
      cu(i) && i.style.removeProperty("--composer-max-width");
    }
  }), t;
}
var G5o,
  j5o,
  klr,
  V5o,
  q5o,
  z5o,
  K5o,
  aep,
  Y5o,
  cep,
  mEt = W({
    "uiPackageStyles.js"() {
      "use strict";

      I(), a_(), mi(), Jt(), cw(), ro(), xo(), we(), d1(), eG_(), tG_(), G5o = "anysphere-ui-styles", j5o = "anysphere-cursor-ui-styles", klr = "anysphere-ui-tokens", V5o = "cursor-ui-button-focus", q5o = "cursor-icon-base", z5o = "--cursor-spinner-sync-epoch-ms", K5o = !1, aep = `@layer anysphere.scss {
	.cursor-icon {
		font: normal normal normal 16px / 1 cursor-icons;
		display: inline-block;
		text-decoration: none;
		text-rendering: auto;
		text-align: center;
		text-transform: none;
		-webkit-font-smoothing: var(--cursor-font-smoothing-webkit, antialiased);
		-moz-osx-font-smoothing: var(--cursor-font-smoothing-moz, grayscale);
		user-select: none;
		-webkit-user-select: none;
	}
	.cursor-icon::before { content: var(--cursor-icon-content); }
	.cursor-icon-modifier-spin { animation: cursor-icon-spin var(--cursor-spinner-sync-duration, 1s) linear infinite; }
	.cursor-icon-modifier-disabled { opacity: 0.4; }
	.cursor-icon-modifier-hidden { visibility: hidden; }
	@keyframes cursor-icon-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
	.ui-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: inherit;
		line-height: 1;
		vertical-align: middle;
		width: var(--icon-size);
		height: var(--icon-size);
		--icon-size: 0.75rem;
		--icon-weight: 400;
	}
	.ui-icon[data-size="xs"] { --icon-size: 0.625rem; }
	.ui-icon[data-size="sm"] { --icon-size: 0.75rem; }
	.ui-icon[data-size="base"] { --icon-size: 0.875rem; }
	.ui-icon[data-size="lg"] { --icon-size: 1rem; }
	.ui-icon[data-size="xl"] { --icon-size: 1.25rem; }
	.ui-icon[data-size="2xl"] { --icon-size: 1.5rem; }
	.ui-icon.cursor-icon { font-size: var(--icon-size); font-weight: var(--icon-weight); }
	.ui-icon[data-color="primary"] { color: var(--cursor-icon-primary); }
	.ui-icon[data-color="secondary"] { color: var(--cursor-icon-secondary); }
	.ui-icon[data-color="tertiary"] { color: var(--cursor-icon-tertiary); }
	.ui-icon[data-color="quaternary"] { color: var(--cursor-icon-quaternary); }
	.ui-icon[data-color="cyan"] { color: var(--cursor-icon-cyan-primary); }
	.ui-icon[data-color="blue"] { color: var(--cursor-icon-blue-primary); }
	.ui-icon[data-color="red"] { color: var(--cursor-icon-red-primary); }
	.ui-icon[data-color="green"] { color: var(--cursor-icon-green-primary); }
	.ui-icon[data-color="yellow"] { color: var(--cursor-icon-yellow-primary); }
	.ui-icon[data-color="magenta"] { color: var(--cursor-icon-magenta-primary); }
	.ui-icon[data-color="purple"] { color: var(--cursor-icon-purple-primary); }
	.ui-icon[data-color="accent"] { color: var(--cursor-icon-accent-primary); }
}`, Y5o = [["keyword", ["keyword"]], ["string", ["string"]], ["function", ["entity.name.function", "support.function", "variable.function"]], ["number", ["constant.numeric"]], ["comment", ["comment"]], ["constant", ["constant"]], ["parameter", ["variable.parameter", "variable"]], ["punctuation", ["punctuation", "punctuation.definition", "meta.brace"]], ["link", ["markup.underline.link"]], ["string-expression", ["string"]], ["tag", ["entity.name.tag"]], ["attribute", ["entity.other.attribute-name"]], ["property", ["variable.other.property", "support.variable.property"]], ["type", ["entity.name.type", "support.type"]], ["variable", ["variable.other.readwrite", "variable"]], ["class", ["entity.name.class", "support.class"]], ["language-variable", ["variable.language"]], ["constant-variable", ["variable.other.constant"]]], cep = new Set(["parameter", "punctuation"]);
    }
  });
import Drt from "./react-runtime/react/esm-index-production.js";
import { flushSync as fG_ } from "./react-runtime/react-dom/esm-index-production.js";
import X5o from "./react-runtime/react-dom/esm-client-production.js";
function wlr(e) {
  if (Clr) {
    e();
    return;
  }
  Clr = !0;
  try {
    fG_(e);
  } finally {
    Clr = !1;
  }
}
function Z5o(e) {
  for (let t = 0; t < dep; t++) {
    let n = !1;
    if (wlr(() => {
      n = e.flushPendingUpdates();
    }), !n) return;
  }
}
function vG_(e, t) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const n = Object.keys(e),
    i = Object.keys(t);
  if (n.length !== i.length) return !1;
  for (const r of n) if (!(typeof e[r] == "function" && typeof t[r] == "function") && e[r] !== t[r]) return !1;
  return !0;
}
function VI(e, t) {
  return n => {
    const [i, r] = fGg(n, ["style", "class", "portalRoot", "deferStandaloneInitialRenderUntilMount"]);
    return _e(aj, {
      reactComponent: e,
      get reactProps() {
        return {
          ...r
        };
      },
      get class() {
        return i.class;
      },
      get style() {
        return i.style;
      },
      get portalRoot() {
        return i.portalRoot;
      },
      get sharedRoot() {
        return t?.sharedRoot;
      },
      get deferStandaloneInitialRenderUntilMount() {
        return i.deferStandaloneInitialRenderUntilMount;
      }
    });
  };
}
function _G_(e) {
  if (e === void 0) return;
  let t = e9o.get(e);
  return t === void 0 && (t = bG_(e), t !== void 0 && e9o.set(e, t)), t;
}
function bG_(e) {
  let t;
  try {
    e.invokeFunction(n => {
      t = {
        workspace: n.get(YUn).workbenchWorkspace,
        workspaceCollectionService: n.get(oz)
      };
    });
  } catch {
    return;
  }
  return t;
}
function yG_(e) {
  if (e === void 0) return;
  let t = t9o.get(e);
  if (t === void 0) {
    try {
      e.invokeFunction(n => {
        t = n.get(gc);
      });
    } catch {
      return;
    }
    t !== void 0 && t9o.set(e, t);
  }
  return t;
}
function Q5o(e, t) {
  Vr(e), u2(e, {
    extra: {
      componentStack: t.componentStack
    }
  });
}
function J5o(e, t, n) {
  const i = yG_(t),
    r = i !== void 0 ? Drt.createElement(xW_, {
      languageService: i,
      children: e
    }) : e,
    s = Drt.createElement(O5o, {
      children: r
    }),
    o = _G_(t),
    a = o !== void 0 ? Drt.createElement(KUn, {
      services: o,
      children: s
    }) : s,
    c = n !== void 0 ? Drt.createElement(i8, {
      root: n,
      children: a
    }) : a;
  return IFt ? Drt.createElement(V7f, {
    policy: tep,
    children: c
  }) : c;
}
function SG_(e, t, n, i) {
  const r = n.ownerDocument.createElement("div");
  r.style.display = "contents", n.appendChild(r);
  const s = X5o.createRoot(r, {
      onUncaughtError: Q5o
    }),
    o = J5o(Drt.createElement(e, t), i, HG.get(Ii(n)) ?? n.ownerDocument.body);
  return wlr(() => s.render(o)), en(() => {
    r.remove(), queueMicrotask(() => s.unmount());
  });
}
function lep(e, t) {
  const n = Tlr.get(e);
  if (n !== void 0) return n;
  const i = new XJh();
  Tlr.set(e, i);
  const r = X5o.createRoot(e.document.createElement("div"), {
    onUncaughtError: Q5o
  });
  wlr(() => r.render(J5o(Drt.createElement(XW_, {
    controller: i
  }), t, void 0)));
  const s = $O(WSi(o => {
    o === e && (s.dispose(), Tlr.delete(e), r.unmount());
  }));
  return i;
}
function kG_(e, t, n, i) {
  const r = Ii(n),
    s = N5o.get(r),
    o = s ?? lep(r, i),
    a = o.register(e, t, n);
  return s === void 0 && Z5o(o), en(() => a.dispose());
}