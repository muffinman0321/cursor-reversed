var w9v,
  C9v = L({
    "file-tab-types.js"() {
      "use strict";

      E(), w9v = ["code", "diff"];
    }
  }),
  Foc,
  T9v,
  E9v = L({
    "file-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), C9v(), Foc = Ge.object({
        startLineNumber: Ge.number().int().min(1),
        startColumn: Ge.number().int().min(1),
        endLineNumber: Ge.number().int().min(1),
        endColumn: Ge.number().int().min(1)
      }).strict(), T9v = {
        filePath: Ge.string().optional(),
        ownerAgentId: Ge.string().optional(),
        selection: Foc.optional(),
        editorType: Ge.enum(w9v).optional(),
        preview: Ge.boolean().optional(),
        migrationRequiresWorkspaceContainment: Ge.boolean().optional()
      };
    }
  }),
  I9v,
  Bzw = L({
    "agent-files-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), E9v(), I9v = {
        bcId: Ge.string(),
        label: Ge.string().optional(),
        ownerAgentId: Ge.string(),
        file: Ge.object({
          path: Ge.string(),
          selection: Foc.optional(),
          requestId: Ge.number().int()
        }).strict().optional()
      };
    }
  }),
  x9v,
  Uzw = L({
    "browser-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), x9v = {
        browserId: Ge.string(),
        initialUrl: Ge.string().optional(),
        ownerAgentId: Ge.string().optional(),
        agentControlled: Ge.boolean().optional(),
        persistencePolicy: Ge.enum(["afterActivation"]).optional(),
        preview: Ge.boolean().optional(),
        transient: Ge.boolean().optional()
      };
    }
  });
import { c as jzw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as $zw, useState as Hzw } from "./react-runtime/react/esm-index-production.js";
import { jsx as A9v } from "./react-runtime/react/esm-jsx-runtime-production.js";
var R9v,
  P9v,
  Wzw = L({
    "browser-tab-icon.react.js"() {
      "use strict";

      E(), Rt(), R9v = {
        icon: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      }, P9v = $zw(function (e) {
        const n = jzw(8),
          {
            iconUrl: i
          } = e,
          [r, s] = Hzw(null);
        let o;
        n[0] !== i ? (o = () => {
          s(i?.trim() ?? null);
        }, n[0] = i, n[1] = o) : o = n[1];
        const a = o;
        let l;
        n[2] !== i ? (l = i?.trim() || void 0, n[2] = i, n[3] = l) : l = n[3];
        const c = l;
        if (c !== void 0 && r !== c) {
          let h;
          return n[4] !== a || n[5] !== c ? (h = A9v("img", {
            className: "glass-2lah0s glass-ek66a6 glass-1q5geii glass-1bl94mz glass-19kjcj4",
            alt: "",
            onError: a,
            src: c
          }), n[4] = a, n[5] = c, n[6] = h) : h = n[6], h;
        }
        let d;
        return n[7] === Symbol.for("react.memo_cache_sentinel") ? (d = A9v($t, {
          name: "globe",
          rootStyle: R9v.icon,
          size: "base"
        }), n[7] = d) : d = n[7], d;
      });
    }
  }),
  M9v,
  Gzw = L({
    "canvas-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), M9v = {
        canvasPath: Ge.string().optional(),
        sourceAgentId: Ge.string().optional(),
        sourceResource: Ge.string().optional(),
        local: Ge.boolean().optional(),
        ownerAgentId: Ge.string().optional(),
        canvasShareUrl: Ge.string().optional(),
        cloudCanvasAddress: Ge.string().optional(),
        cloudCanvasTitle: Ge.string().optional(),
        previewEpoch: Ge.number().optional()
      };
    }
  }),
  D9v,
  qzw = L({
    "color-reference-tab-content.schema.js"() {
      "use strict";

      E(), D9v = {};
    }
  }),
  N9v,
  zzw = L({
    "environment-setup-tab-content.schema.js"() {
      "use strict";

      E(), N9v = {};
    }
  });
import { c as Vzw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Kzw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Boc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Yzw(t) {
  if (t.kind !== Ot.File) return;
  const e = t.props.filePath;
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
var V3s,
  L9v,
  O9v,
  Xzw = L({
    "file-tab-icon.react.js"() {
      "use strict";

      E(), Rt(), l_(), V3s = {
        fileIcon: {
          kmuXW: "glass-2lah0s",
          keTefX: "glass-1v2ppyh",
          kzqmXN: "glass-ek66a6",
          $$css: !0
        },
        pathFileIcon: {
          kmuXW: "glass-2lah0s",
          keTefX: "glass-1v2ppyh",
          kzqmXN: "glass-ek66a6",
          kB7OPa: "glass-9f619",
          kZKoxP: "glass-1a6rlst glass-brl3j7",
          "--icon-size": "glass-gebx3k glass-dg29tg",
          kXHlph: "glass-1plvlek",
          kORKVm: "glass-ryxfnj",
          $$css: !0
        }
      }, L9v = {
        color: "currentColor",
        flexShrink: 0
      }, O9v = Kzw(function (e) {
        const n = Vzw(6),
          {
            stable: i,
            tab: r
          } = e;
        if (i) {
          let l;
          return n[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Boc($t, {
            name: "file",
            rootStyle: V3s.fileIcon,
            size: "base"
          }), n[0] = l) : l = n[0], l;
        }
        let s;
        n[1] !== r ? (s = Yzw(r), n[1] = r, n[2] = s) : s = n[2];
        const o = s;
        if (o === void 0) {
          let l;
          return n[3] === Symbol.for("react.memo_cache_sentinel") ? (l = Boc($t, {
            name: "file",
            rootStyle: V3s.fileIcon,
            size: "base"
          }), n[3] = l) : l = n[3], l;
        }
        let a;
        return n[4] !== o ? (a = Boc(I4, {
          name: o,
          rootStyle: V3s.pathFileIcon,
          size: "base",
          style: L9v
        }), n[4] = o, n[5] = a) : a = n[5], a;
      });
    }
  }),
  F9v,
  Qzw = L({
    "gallery-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), F9v = {
        initialSection: Ko.string().optional()
      };
    }
  }),
  B9v,
  Zzw = L({
    "machine-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), B9v = {
        bcId: Ge.string(),
        label: Ge.string().optional(),
        ownerAgentId: Ge.string().optional()
      };
    }
  }),
  U9v,
  Jzw = L({
    "output-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), U9v = {
        outputChannelId: Ko.string().optional(),
        outputOpenRequestId: Ko.number().optional()
      };
    }
  }),
  j9v,
  eVw = L({
    "plan-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), j9v = {
        planId: Ge.string().optional(),
        planTitle: Ge.string().optional(),
        ownerAgentId: Ge.string().optional(),
        planAgentId: Ge.string().optional()
      };
    }
  }),
  $9v,
  H9v,
  tVw = L({
    "pr-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), tK(), $9v = Ge.discriminatedUnion("kind", [Ge.object({
        kind: Ge.literal("focused")
      }), Ge.object({
        kind: Ge.literal("agent"),
        agentId: Ge.string()
      })]), H9v = {
        branchName: Ge.string().optional(),
        mergeConflictTarget: $9v.optional(),
        prStatusIcon: Ge.enum(ktc).optional(),
        repoPath: Ge.string().optional(),
        repoUrl: Ge.string().optional(),
        prUrl: Ge.string().optional(),
        prTitle: Ge.string().optional(),
        ownerAgentId: Ge.string().optional(),
        preview: Ge.literal(!0).optional()
      };
    }
  });
import { c as nVw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as iVw } from "./react-runtime/react/esm-index-production.js";
import { jsx as W9v } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Uoc,
  G9v,
  rVw = L({
    "pr-tab-status-icon.react.js"() {
      "use strict";

      E(), Rt(), KV(), wKe(), JJt(), tK(), Uoc = {
        icon: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      }, G9v = iVw(function (e) {
        const n = nVw(6),
          {
            tab: i
          } = e,
          r = VRt(i)?.trim(),
          s = x7l(r ? [r] : []).get(r ?? ""),
          o = hAv(i.props.prStatusIcon) ? i.props.prStatusIcon : void 0,
          a = IAt(s)?.name ?? o;
        if (a === void 0) {
          let u;
          return n[0] === Symbol.for("react.memo_cache_sentinel") ? (u = W9v($t, {
            capTrim: !0,
            name: "git-pull-request",
            rootStyle: Uoc.icon,
            size: "base"
          }), n[0] = u) : u = n[0], u;
        }
        let l;
        n[1] !== a ? (l = B4i(a), n[1] = a, n[2] = l) : l = n[2];
        let c;
        return n[3] !== a || n[4] !== l ? (c = W9v($t, {
          capTrim: !0,
          color: l,
          name: a,
          rootStyle: Uoc.icon,
          size: "base"
        }), n[3] = a, n[4] = l, n[5] = c) : c = n[5], c;
      });
    }
  });
function K3s(t) {
  return t === "context" ? "context" : "notes";
}
var joc,
  q9v,
  z9v,
  p5n = L({
    "project-overview-source.js"() {
      "use strict";

      E(), joc = ["notes", "context"], q9v = ["tasks", "overview", "topics", "customize", "agents", "prs"], z9v = [...joc, ...q9v];
    }
  }),
  V9v,
  sVw = L({
    "project-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), p5n(), V9v = {
        section: Ge.enum(z9v).optional()
      };
    }
  });
import { c as $oc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as oVw, createElement as aVw, useContext as K9v, useEffect as Hoc, useRef as lVw, useState as Woc, useSyncExternalStore as cVw } from "./react-runtime/react/esm-index-production.js";
function uVw({
  gate: t,
  children: e
}) {
  return aVw(Y3s.Provider, {
    value: t
  }, e);
}
function Y9v(t) {
  return t?.workspaceFactory.workspace.value !== void 0;
}
function dVw(t, e) {
  const n = $oc(8);
  let i;
  n[0] !== t ? (i = () => ({
    identity: t,
    released: Y9v(t)
  }), n[0] = t, n[1] = i) : i = n[1];
  const [r, s] = Woc(i);
  r.identity !== t && s({
    identity: t,
    released: Y9v(t)
  });
  const o = t === void 0 || r.identity === t && r.released,
    a = !e || o;
  let l;
  n[2] !== t ? (l = () => {
    t !== void 0 && s(d => d.identity === t && !d.released ? {
      identity: t,
      released: !0
    } : d);
  }, n[2] = t, n[3] = l) : l = n[3];
  const c = l;
  let u;
  return n[4] !== c || n[5] !== o || n[6] !== a ? (u = o ? Q9v : {
    blocked: !a,
    release: c
  }, n[4] = c, n[5] = o, n[6] = a, n[7] = u) : u = n[7], u;
}
function hVw() {
  return K9v(Y3s)?.release ?? Goc;
}
function pVw(t) {
  return e => {
    if (!t) return () => {};
    const n = t.onChange(() => e());
    return () => n.dispose();
  };
}
function mVw(t) {
  return () => {
    const e = t?.value;
    return e !== void 0 && PN0(e), e;
  };
}
function X9v(t, e, n) {
  const i = $oc(5);
  let r, s;
  i[0] !== e || i[1] !== n || i[2] !== t ? (r = () => {
    if (t === void 0 || e === void 0) return;
    const o = e.workspaceIdentifier.id;
    if (!t.getMaterializedWorkspaceIdentifiers().some(u => u.id === o)) return;
    let l = !1,
      c;
    return t.createWorkspaceReference(e.workspaceIdentifier, n).then(u => {
      if (l || u.object !== e) {
        u.dispose();
        return;
      }
      c = u;
    }).catch(fVw), () => {
      l = !0, c?.dispose();
    };
  }, s = [t, e, n], i[0] = e, i[1] = n, i[2] = t, i[3] = r, i[4] = s) : (r = i[3], s = i[4]), Hoc(r, s);
}
function fVw() {}
function gVw(t, e) {
  const n = jh(i0);
  X9v(n, t, e);
}
function s6(t, e, n) {
  const i = $oc(22),
    r = K9v(Y3s),
    s = e === Oc.Composer && (n?.deferMaterialization === !0 || r?.blocked === !0);
  let o;
  i[0] !== t ? (o = () => t ? {
    agent: t,
    workspaceFactory: t.workspaceFactory
  } : void 0, i[0] = t, i[1] = o) : o = i[1];
  const [a, l] = Woc(o);
  t && a?.agent !== t && l({
    agent: t,
    workspaceFactory: t.workspaceFactory
  });
  const c = a !== void 0 && a.agent === t ? a.workspaceFactory : void 0,
    u = c?.workspace,
    d = lVw(void 0);
  let h;
  i[2] !== u ? (h = pVw(u), i[2] = u, i[3] = h) : h = i[3];
  const p = h;
  let f;
  i[4] !== u ? (f = mVw(u), i[4] = u, i[5] = f) : f = i[5];
  const _ = cVw(p, f);
  let b;
  i[6] !== t || i[7] !== _ ? (b = () => t !== void 0 && _ !== void 0 ? {
    agent: t,
    agentWorkspace: _
  } : void 0, i[6] = t, i[7] = _, i[8] = b) : b = i[8];
  const [y, S] = Woc(b);
  t !== void 0 && _ !== void 0 && (y?.agent !== t || y.agentWorkspace !== _) && S({
    agent: t,
    agentWorkspace: _
  });
  const k = t !== void 0 && y !== void 0 && y.agent !== t && y.agentWorkspace.workspaceIdentifier.id === t.workspaceIdentifier.id,
    w = _ ?? (k ? y.agentWorkspace : void 0);
  w === void 0 && y !== void 0 && S(void 0);
  const T = jh(i0);
  X9v(T, w, e);
  let I, A;
  i[9] !== t || i[10] !== s || i[11] !== e || i[12] !== c ? (I = () => {
    d.current = void 0, !(!t || !c || s) && c.load(e);
  }, A = [t, s, c, e], i[9] = t, i[10] = s, i[11] = e, i[12] = c, i[13] = I, i[14] = A) : (I = i[13], A = i[14]), Hoc(I, A);
  let P, M;
  return i[15] !== t || i[16] !== _ || i[17] !== s || i[18] !== e || i[19] !== c ? (P = () => {
    const N = d.current;
    d.current = _, !(!t || !c || s || _ !== void 0 || N === void 0) && (t.isDisposed || c.load(e));
  }, M = [t, c, _, s, e], i[15] = t, i[16] = _, i[17] = s, i[18] = e, i[19] = c, i[20] = P, i[21] = M) : (P = i[20], M = i[21]), Hoc(P, M), w;
}
var Y3s,
  Goc,
  Q9v,
  o6 = L({
    "use-agent-workspace.react.js"() {
      "use strict";

      E(), zd(), Yn(), Y3s = oVw(void 0), Goc = () => {}, Q9v = {
        blocked: !1,
        release: Goc
      };
    }
  });
import { createContext as vVw, useContext as Z9v } from "./react-runtime/react/esm-index-production.js";
function _f() {
  const t = Z9v(Aen);
  if (!t) throw new Error("useEditorPanelContext must be used within a EditorPanelContext.Provider");
  return t;
}
function X3s() {
  return Z9v(Aen);
}
var Aen,
  Xg = L({
    "editor-panel-context.react.js"() {
      "use strict";

      E(), Aen = vVw(null);
    }
  });
import { c as qoc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as _Vw, memo as bVw, useContext as yVw, useDeferredValue as J9v, useEffect as SVw, useEffectEvent as kVw, useLayoutEffect as zoc, useRef as wVw, useSyncExternalStore as CVw } from "./react-runtime/react/esm-index-production.js";
import { createPortal as TVw } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as eBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tBv(t, e) {
  t.ownerIds = e;
  for (const n of t.archivedOwners) e.includes(n) || t.archivedOwners.delete(n);
}
function EVw(t) {
  const e = qoc(14),
    {
      onContentClickCapture: n,
      store: i,
      subscribeTabChanges: r
    } = t,
    s = Qe(oa),
    o = CVw(i.subscribe, i.getSnapshot, i.getSnapshot);
  let a, l;
  e[0] !== n || e[1] !== i ? (a = () => {
    i.setContentClickCapture(n ?? xVw);
  }, l = [n, i], e[0] = n, e[1] = i, e[2] = a, e[3] = l) : (a = e[2], l = e[3]), zoc(a, l);
  let c, u;
  e[4] !== i || e[5] !== r ? (c = () => {
    let f = !1,
      g = !1;
    const _ = r(() => {
      f || (f = !0, queueMicrotask(() => {
        f = !1, g || i.dropClosed();
      }));
    });
    return () => {
      g = !0, _();
    };
  }, u = [i, r], e[4] = i, e[5] = r, e[6] = c, e[7] = u) : (c = e[6], u = e[7]), SVw(c, u);
  let d, h;
  e[8] !== s || e[9] !== i ? (d = f => {
    f.add(s.onDidArchiveAgent(g => {
      const {
        agentId: _
      } = g;
      return i.dropArchived(_);
    })), f.add(s.onDidUnarchiveAgent(g => {
      const {
        agentId: _
      } = g;
      return i.restoreUnarchived(_);
    }));
  }, h = [s, i], e[8] = s, e[9] = i, e[10] = d, e[11] = h) : (d = e[10], h = e[11]), cx(d, h);
  let p;
  return e[12] !== o ? (p = o.map(IVw), e[12] = o, e[13] = p) : p = e[13], p;
}
function IVw(t) {
  return TVw(eBv(oBv, {
    attached: t.attached,
    render: t.render
  }), t.container, t.key);
}
function xVw() {}
function AVw(t) {
  const e = qoc(22),
    {
      isOpen: n,
      keepKey: i,
      ownerIds: r,
      render: s
    } = t,
    o = yVw(Voc),
    a = wVw(null);
  let l;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s ? (l = (g, _) => {
    g.attach(i, _, {
      isOpen: n,
      ownerIds: r,
      render: s
    });
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = l) : l = e[4];
  const c = kVw(l);
  let u;
  e[5] !== c || e[6] !== i || e[7] !== o ? (u = () => {
    const g = a.current;
    if (!(o === null || g === null)) return c(o, g), () => o.detach(i, g);
  }, e[5] = c, e[6] = i, e[7] = o, e[8] = u) : u = e[8];
  let d;
  e[9] !== i || e[10] !== o ? (d = [i, o], e[9] = i, e[10] = o, e[11] = d) : d = e[11], zoc(u, d);
  let h, p;
  if (e[12] !== n || e[13] !== i || e[14] !== r || e[15] !== s || e[16] !== o ? (h = () => {
    o?.update(i, {
      isOpen: n,
      ownerIds: r,
      render: s
    });
  }, p = [n, i, r, s, o], e[12] = n, e[13] = i, e[14] = r, e[15] = s, e[16] = o, e[17] = h, e[18] = p) : (h = e[17], p = e[18]), zoc(h, p), o === null) {
    let g;
    return e[19] !== s ? (g = s(!0), e[19] = s, e[20] = g) : g = e[20], g;
  }
  let f;
  return e[21] === Symbol.for("react.memo_cache_sentinel") ? (f = eBv("div", {
    className: "glass-jp7ctv",
    ref: a
  }), e[21] = f) : f = e[21], f;
}
var nBv,
  iBv,
  rBv,
  Voc,
  sBv,
  oBv,
  aBv = L({
    "kept-project-tabs.react.js"() {
      "use strict";

      E(), nf(), qn(), KTe(), ul(), WA(), Yn(), nBv = 3, iBv = {
        contents: {
          k1xSpc: "glass-jp7ctv",
          $$css: !0
        }
      }, rBv = class {
        constructor(t) {
          this.capacity = t, this.entries = new Map(), this.listeners = new Set(), this.snapshot = [], this.contentClickCapture = () => {}, this.onContentClickCapture = () => this.contentClickCapture(), this.subscribe = e => (this.listeners.add(e), () => this.listeners.delete(e)), this.getSnapshot = () => this.snapshot, this.dropArchived = e => {
            let n = !1;
            for (const [i, r] of this.entries) r.ownerIds.includes(e) && (r.slot === void 0 ? (this.entries.delete(i), n = !0) : r.archivedOwners.add(e));
            n && this.publish();
          }, this.restoreUnarchived = e => {
            for (const n of this.entries.values()) n.archivedOwners.delete(e);
          }, this.dropClosed = () => {
            let e = !1;
            for (const [n, i] of this.entries) i.slot === void 0 && !i.isOpen() && (this.entries.delete(n), e = !0);
            e && this.publish();
          };
        }
        setContentClickCapture(t) {
          this.contentClickCapture = t;
        }
        attach(t, e, {
          isOpen: n,
          ownerIds: i,
          render: r
        }) {
          let s = this.entries.get(t);
          const o = s !== void 0;
          if (s === void 0) {
            const a = e.ownerDocument.createElement("div");
            a.className = Ma(iBv.contents).className ?? "", a.addEventListener("click", this.onContentClickCapture, {
              capture: !0
            }), s = {
              key: t,
              ownerIds: i,
              container: a,
              render: r,
              isOpen: n,
              archivedOwners: new Set(),
              slot: void 0
            };
          }
          this.entries.delete(t), this.entries.set(t, s), s.render = r, s.isOpen = n, tBv(s, i), s.slot = e, o ? this.showAfterNextPaint(s, e) : this.show(s, e), this.evictDetached(), this.publish();
        }
        showAfterNextPaint(t, e) {
          const n = Qr(e);
          n.requestAnimationFrame(() => {
            n.setTimeout(() => {
              t.slot === e && this.entries.get(t.key) === t && this.show(t, e);
            }, 0);
          });
        }
        show(t, e) {
          t.container.removeAttribute(Eut), e.appendChild(t.container);
        }
        update(t, {
          isOpen: e,
          ownerIds: n,
          render: i
        }) {
          const r = this.entries.get(t);
          r !== void 0 && (r.isOpen = e, tBv(r, n), r.render !== i && (r.render = i, this.publish()));
        }
        detach(t, e) {
          const n = this.entries.get(t);
          n?.slot === e && (n.slot = void 0, n.container.remove(), n.container.setAttribute(Eut, ""), (n.archivedOwners.size > 0 || !n.isOpen()) && this.entries.delete(t), this.evictDetached(), this.publish());
        }
        evictDetached() {
          for (const [t, e] of this.entries) {
            if (this.entries.size <= this.capacity) return;
            e.slot === void 0 && this.entries.delete(t);
          }
        }
        publish() {
          this.snapshot = [...this.entries.values()].map(({
            key: t,
            container: e,
            render: n,
            slot: i
          }) => ({
            key: t,
            container: e,
            render: n,
            attached: i !== void 0
          }));
          for (const t of this.listeners) t();
        }
      }, Voc = _Vw(null), sBv = Voc.Provider, oBv = bVw(function (e) {
        const n = qoc(3),
          {
            attached: i,
            render: r
          } = e,
          s = J9v(i),
          o = J9v(r);
        let a;
        return n[0] !== s || n[1] !== o ? (a = o(s), n[0] = s, n[1] = o, n[2] = a) : a = n[2], a;
      });
    }
  });
import { c as RVw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cBv(t) {
  const e = RVw(11),
    {
      "aria-label": n,
      onValueChange: i,
      options: r,
      size: s,
      value: o
    } = t,
    a = s === void 0 ? "lg" : s;
  let l;
  e[0] !== i || e[1] !== r ? (l = d => {
    const h = r.find(p => p.value === d);
    h !== void 0 && i(h.value);
  }, e[0] = i, e[1] = r, e[2] = l) : l = e[2];
  let c;
  e[3] !== r ? (c = r.map(PVw), e[3] = r, e[4] = c) : c = e[4];
  let u;
  return e[5] !== n || e[6] !== a || e[7] !== l || e[8] !== c || e[9] !== o ? (u = lBv(X2e, {
    "aria-label": n,
    onValueChange: l,
    rounded: !0,
    size: a,
    value: o,
    variant: "outline",
    children: c
  }), e[5] = n, e[6] = a, e[7] = l, e[8] = c, e[9] = o, e[10] = u) : u = e[10], u;
}
function PVw(t) {
  return lBv(X2e.Item, {
    "data-view-mode": t.value,
    value: t.value,
    children: t.label
  }, t.value);
}
var uBv = L({
  "task-view-switch.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as A2t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as MVw, useContext as DVw, useLayoutEffect as NVw, useRef as LVw, useState as OVw } from "./react-runtime/react/esm-index-production.js";
import { jsx as qDe, Fragment as dBv, jsxs as Q3s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FVw(t) {
  const e = A2t(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = qDe("div", {
    className: "glass-78zum5 glass-5yr21d glass-euugli glass-dt5ytf glass-b3r6kr",
    "data-component": "project-tab",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function BVw(t) {
  const e = A2t(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = qDe(Jt, {
    as: "h2",
    color: "primary",
    "data-component": "project-title",
    rootStyle: pBv.projectTitle,
    size: "xl",
    truncate: !0,
    weight: "semibold",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function hBv(t) {
  const e = A2t(10),
    n = zu(t.header.name);
  let i;
  e[0] !== n ? (i = n.trim(), e[0] = n, e[1] = i) : i = e[1];
  const r = i,
    s = Gm(t.header.projectAppearance),
    o = Gm(t.header.projectIcon);
  let a;
  e[2] !== o || e[3] !== s ? (a = LCe({
    appearance: s,
    generatedIcon: o
  }), e[2] = o, e[3] = s, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== r ? (c = r || D("glass.project.header.fallbackName", "New Project"), e[5] = r, e[6] = c) : c = e[6];
  const u = c;
  let d;
  return e[7] !== l || e[8] !== u ? (d = {
    appearance: l,
    label: u
  }, e[7] = l, e[8] = u, e[9] = d) : d = e[9], d;
}
function UVw(t) {
  const e = A2t(7),
    {
      projectAgentReference: n
    } = t,
    {
      appearance: i,
      label: r
    } = hBv(n);
  let s;
  e[0] !== i ? (s = qDe("span", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-14ju556 glass-vqhhvk",
    "aria-hidden": !0,
    children: qDe(Lne, {
      size: "xl",
      value: i
    })
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = qDe(BVw, {
    children: r
  }), e[2] = r, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = Q3s(dBv, {
    children: [s, o]
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function jVw(t) {
  const e = A2t(14),
    {
      actions: n,
      title: i,
      width: r
    } = t,
    s = r === void 0 ? "page" : r;
  let o;
  e[0] !== n ? (o = n === void 0 ? null : qDe("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-euugli glass-8x9d4c",
    "data-component": "project-toolbar-actions",
    children: n
  }), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "glass-h8yej3 glass-1ec1w5 glass-euugli glass-ack27t glass-8x9d4c glass-9f619 glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1jlwbde glass-1avjwpx glass-1lg90n0 glass-1xlntvz glass-v0g687"
    },
    1: {
      className: "glass-h8yej3 glass-euugli glass-ack27t glass-8x9d4c glass-9f619 glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1jlwbde glass-1x1rfll glass-t9g0qb glass-1jkygx glass-20eq2h glass-1o7kk3e"
    }
  }, e[2] = l) : l = e[2];
  const c = l[(s === "full") << 0];
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-1oot3zn glass-yab65l"
    },
    1: {
      className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-1oot3zn glass-1uhho1l"
    }
  }, e[3] = u) : u = e[3];
  const d = u[(s === "full") << 0];
  let h;
  e[4] !== a || e[5] !== d || e[6] !== i ? (h = Q3s("div", {
    ...d,
    children: [i, a]
  }), e[4] = a, e[5] = d, e[6] = i, e[7] = h) : h = e[7];
  let p;
  e[8] !== c || e[9] !== h ? (p = qDe("div", {
    ...c,
    "data-project-content-column": "header",
    children: h
  }), e[8] = c, e[9] = h, e[10] = p) : p = e[10];
  let f;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (f = qDe("div", {
    "aria-hidden": !0,
    className: "glass-2lah0s glass-b3r6kr glass-185mbhu"
  }), e[11] = f) : f = e[11];
  let g;
  return e[12] !== p ? (g = Q3s("header", {
    className: "glass-78zum5 glass-2lah0s glass-h8yej3 glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j glass-1qhh985 glass-1q0q8m5 glass-17fyfba",
    "data-component": "project-toolbar",
    "data-project-toolbar-layout": "title-only",
    children: [p, f]
  }), e[12] = p, e[13] = g) : g = e[13], g;
}
function $Vw(t) {
  const e = A2t(2),
    {
      children: n
    } = t;
  if (DVw(Yoc) === "page") return n;
  let r;
  return e[0] !== n ? (r = qDe("div", {
    className: "glass-h8yej3 glass-1ec1w5 glass-euugli glass-ack27t glass-8x9d4c glass-9f619 glass-78zum5 glass-1us19tq glass-1iyjqo2 glass-2lah0s glass-dl72j9 glass-dt5ytf",
    "data-project-content-column": "page",
    children: n
  }), e[0] = n, e[1] = r) : r = e[1], r;
}
function HVw(t) {
  const e = A2t(5),
    {
      contentKey: n,
      scrollerRef: i
    } = t;
  let r;
  e[0] !== i ? (r = () => {
    const o = i.current;
    o !== null && (o.scrollTop = 0);
  }, e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] !== n || e[3] !== i ? (s = [n, i], e[2] = n, e[3] = i, e[4] = s) : s = e[4], NVw(r, s);
}
function WVw(t) {
  const e = A2t(28),
    {
      children: n,
      contentKey: i,
      scrollbarGutter: r,
      scrollResetKey: s,
      toolbar: o,
      width: a
    } = t,
    l = r === void 0 ? !0 : r,
    c = a === void 0 ? "page" : a,
    [u, d] = OVw(null),
    h = LVw(null);
  let p;
  e[0] !== i || e[1] !== u ? (p = {
    scroller: u,
    contentKey: i
  }, e[0] = i, e[1] = u, e[2] = p) : p = e[2];
  const {
    hasContentAbove: f
  } = DLr(p);
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = $ => {
    h.current = $, d($);
  }, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== i ? (b = {
    contentKey: i,
    scrollerRef: h
  }, e[4] = i, e[5] = b) : b = e[5], HVw(b);
  let y;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    0: {
      className: "glass-78zum5 glass-h8yej3 glass-98rzlu glass-2lwn1j glass-euugli glass-dt5ytf glass-6ikm8r glass-1odjw0f glass-185mbhu"
    },
    1: {
      className: "glass-78zum5 glass-h8yej3 glass-98rzlu glass-2lwn1j glass-euugli glass-dt5ytf glass-6ikm8r glass-1odjw0f glass-24f09q"
    }
  }, e[6] = y) : y = e[6];
  const S = y[!l << 0];
  let k;
  e[7] !== f ? (k = f ? {
    maskImage: `linear-gradient(to bottom, transparent 0px, black ${Koc}px, black 100%)`,
    WebkitMaskImage: `linear-gradient(to bottom, transparent 0px, black ${Koc}px, black 100%)`
  } : void 0, e[7] = f, e[8] = k) : k = e[8];
  const w = k,
    T = s ?? i,
    I = f ? "true" : void 0;
  let A;
  e[9] !== S.style || e[10] !== w ? (A = {
    ...S.style,
    ...w
  }, e[9] = S.style, e[10] = w, e[11] = A) : A = e[11];
  let P;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    0: {
      className: "glass-h8yej3 glass-1ec1w5 glass-euugli glass-ack27t glass-8x9d4c glass-9f619 glass-78zum5 glass-1us19tq glass-1iyjqo2 glass-2lah0s glass-dl72j9 glass-dt5ytf"
    },
    1: {
      className: "glass-h8yej3 glass-euugli glass-ack27t glass-8x9d4c glass-9f619 glass-1x1rfll glass-78zum5 glass-1us19tq glass-1iyjqo2 glass-2lah0s glass-dl72j9 glass-dt5ytf"
    }
  }, e[12] = P) : P = e[12];
  const M = P[(c === "full") << 0];
  let N;
  e[13] !== n || e[14] !== c ? (N = qDe(Yoc.Provider, {
    value: c,
    children: n
  }), e[13] = n, e[14] = c, e[15] = N) : N = e[15];
  let O;
  e[16] !== M || e[17] !== N ? (O = qDe("div", {
    ...M,
    "data-project-content-column": "body",
    children: N
  }), e[16] = M, e[17] = N, e[18] = O) : O = e[18];
  let U;
  e[19] !== S || e[20] !== A || e[21] !== O || e[22] !== T || e[23] !== I ? (U = qDe("div", {
    ref: _,
    "data-component": "project-tab-scroller",
    "data-project-scroller-top-fade": I,
    ...S,
    style: A,
    children: O
  }, T), e[19] = S, e[20] = A, e[21] = O, e[22] = T, e[23] = I, e[24] = U) : U = e[24];
  let j;
  return e[25] !== U || e[26] !== o ? (j = Q3s(dBv, {
    children: [o, U]
  }), e[25] = U, e[26] = o, e[27] = j) : j = e[27], j;
}
var Koc,
  pBv,
  Yoc,
  Xoc = L({
    "project-tab-header.react.js"() {
      "use strict";

      E(), lp(), Rt(), Lt(), kd(), Koc = 24, pBv = {
        projectTitle: {
          k7Eaqz: "glass-euugli",
          ks0D6T: "glass-193iq5w",
          keoZOQ: "glass-zrgnep",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          $$css: !0
        }
      }, Yoc = MVw("page");
    }
  });
import { c as GVw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as mBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qVw(t) {
  const e = GVw(7),
    {
      appearance: n
    } = t;
  let i;
  e[0] !== n.colorId ? (i = Ma(Qoc.base, fBv[n.colorId], Qoc.well), e[0] = n.colorId, e[1] = i) : i = e[1];
  let r;
  e[2] !== n ? (r = mBv(Lne, {
    size: "lg",
    value: n
  }), e[2] = n, e[3] = r) : r = e[3];
  let s;
  return e[4] !== i || e[5] !== r ? (s = mBv("span", {
    ...i,
    "aria-hidden": !0,
    "data-component": "project-icon-badge",
    children: r
  }), e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
var fBv,
  Qoc,
  zVw = L({
    "project-icon-badge.react.js"() {
      "use strict";

      E(), Rt(), nf(), fBv = {
        default: {
          "--project-tint": "glass-go28kr",
          $$css: !0
        },
        green: {
          "--project-tint": "glass-1gqee9m",
          $$css: !0
        },
        cyan: {
          "--project-tint": "glass-1sxea67",
          $$css: !0
        },
        blue: {
          "--project-tint": "glass-1a3om5w",
          $$css: !0
        },
        purple: {
          "--project-tint": "glass-1ia60t5",
          $$css: !0
        },
        magenta: {
          "--project-tint": "glass-oxwk96",
          $$css: !0
        },
        orange: {
          "--project-tint": "glass-1cr44zn",
          $$css: !0
        },
        yellow: {
          "--project-tint": "glass-1g4mkn5",
          $$css: !0
        },
        red: {
          "--project-tint": "glass-10ig8tk",
          $$css: !0
        },
        brand: {
          "--project-tint": "glass-u07i0o",
          $$css: !0
        }
      }, Qoc = {
        base: {
          k1xSpc: "glass-3nfvp2",
          kmuXW: "glass-2lah0s",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kB7OPa: "glass-9f619",
          $$css: !0
        },
        well: {
          kzqmXN: "glass-1849jeq",
          kZKoxP: "glass-1gnnpzl",
          kaIpWk: "glass-1043rbw",
          kWkggS: "glass-823fjg",
          $$css: !0
        }
      };
    }
  });
import { c as Zoc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as R2t, jsxs as gBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function VVw(t) {
  const e = Zoc(7),
    {
      projectAgentReference: n
    } = t,
    {
      appearance: i,
      label: r
    } = hBv(n);
  let s;
  e[0] !== i ? (s = R2t(qVw, {
    appearance: i
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = R2t(Jt, {
    as: "h2",
    color: "primary",
    "data-component": "project-title",
    rootStyle: vBv.titleText,
    size: "lg",
    truncate: !0,
    weight: "medium",
    children: r
  }), e[2] = r, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = gBv("div", {
    className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-1oot3zn",
    "data-component": "project-notes-header-title",
    children: [s, o]
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function KVw(t) {
  const e = Zoc(8),
    {
      onClick: n
    } = t,
    i = Op(V$l);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = D("glass.project.notes.find", "Find in notes"), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] !== i ? (o = R2t(to, {
    shortcut: i,
    title: s
  }), e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] !== n ? (a = R2t(co, {
    "aria-label": s,
    "data-component": "project-notes-find-button",
    icon: "search",
    iconSize: "base",
    onClick: n,
    size: "lg",
    tone: "secondary",
    variant: "text"
  }), e[3] = n, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = R2t(Cs, {
    content: o,
    children: a
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
function YVw(t) {
  const e = Zoc(15),
    {
      findSlotRef: n,
      modes: i,
      onFindRequested: r,
      onValueChange: s,
      value: o
    } = t;
  let a;
  e[0] !== r ? (a = r === void 0 ? null : R2t(KVw, {
    onClick: r
  }), e[0] = r, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.project.header.sections", "Project views"), e[2] = l) : l = e[2];
  let c;
  e[3] !== i ? (c = i.map(XVw), e[3] = i, e[4] = c) : c = e[4];
  let u;
  e[5] !== s || e[6] !== c || e[7] !== o ? (u = R2t(cBv, {
    "aria-label": l,
    onValueChange: s,
    options: c,
    value: o
  }), e[5] = s, e[6] = c, e[7] = o, e[8] = u) : u = e[8];
  let d;
  e[9] !== n ? (d = n === void 0 ? null : R2t("div", {
    ref: n,
    className: "glass-10l6tqk glass-dsb8wn glass-1jbp42g glass-yuuhai glass-47corl",
    "data-component": "project-notes-find-slot"
  }), e[9] = n, e[10] = d) : d = e[10];
  let h;
  return e[11] !== a || e[12] !== u || e[13] !== d ? (h = gBv("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx",
    "data-component": "project-notes-view-tabs",
    children: [a, u, d]
  }), e[11] = a, e[12] = u, e[13] = d, e[14] = h) : h = e[14], h;
}
function XVw(t) {
  return {
    label: t.label,
    value: t.mode
  };
}
var vBv,
  QVw = L({
    "project-notes-header.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Bm(), Uk(), uBv(), Xoc(), zVw(), vBv = {
        titleText: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        }
      };
    }
  });
import { createContext as ZVw } from "./react-runtime/react/esm-index-production.js";