var Joc,
  _Bv = L({
    "project-notes-find-slot.react.js"() {
      "use strict";

      E(), Joc = ZVw(null);
    }
  });
function bBv(t) {
  return `${Uh.PROJECT_NOTES_VIEW_MODE}/${t}`;
}
function yBv(t, e) {
  return t.get(bBv(e), qo.PROFILE) === "board" ? "board" : "rows";
}
var SBv = L({
  "project-notes-view-mode.js"() {
    "use strict";

    E(), F_(), fu();
  }
});
import { c as JVw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as eKw } from "./react-runtime/react/esm-index-production.js";
function kBv(t) {
  const e = JVw(15),
    {
      workspace: n
    } = _f(),
    i = ji(n, Vu),
    r = ji(n, Zr);
  let s;
  e[0] !== t ? (s = bBv(t), e[0] = t, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== o || e[3] !== i ? (a = p => {
    const f = new Pt();
    return f.add(i.onDidChangeValue(qo.PROFILE, o, f)(p)), () => f.dispose();
  }, e[2] = o, e[3] = i, e[4] = a) : a = e[4];
  let l;
  e[5] !== t || e[6] !== i ? (l = () => yBv(i, t), e[5] = t, e[6] = i, e[7] = l) : l = e[7];
  const c = eKw(a, l);
  let u;
  e[8] !== r || e[9] !== o || e[10] !== i ? (u = p => {
    const f = eac.find(g => g.mode === p);
    f !== void 0 && (r.trackEvent("glass.projects.notes_view_mode_changed", {
      mode: f.mode
    }), f.mode !== "context" && i.store(o, f.mode, qo.PROFILE, qg.USER));
  }, e[8] = r, e[9] = o, e[10] = i, e[11] = u) : u = e[11];
  const d = u;
  let h;
  return e[12] !== c || e[13] !== d ? (h = {
    mode: c,
    modes: eac,
    pickMode: d
  }, e[12] = c, e[13] = d, e[14] = h) : h = e[14], h;
}
var eac,
  wBv = L({
    "use-project-notes-view-mode.react.js"() {
      "use strict";

      E(), Ve(), Lt(), Ss(), Yn(), fu(), Xg(), SBv(), eac = [{
        mode: "rows",
        label: D("glass.project.document.view.rows", "List")
      }, {
        mode: "board",
        label: D("glass.project.document.view.board", "Board")
      }, {
        mode: "context",
        label: D("glass.project.document.view.context", "Library")
      }];
    }
  });
import { c as tKw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tac } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nKw(t) {
  const e = tKw(4),
    {
      onToggle: n,
      pressed: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = tac(to, {
    title: "Context"
  }), e[0] = r) : r = e[0];
  let s;
  return e[1] !== n || e[2] !== i ? (s = tac(Cs, {
    content: r,
    children: tac(D_e, {
      "aria-label": "Context",
      icon: "book",
      iconSize: "base",
      onClick: n,
      pressed: i,
      size: "md",
      tone: "tertiary"
    })
  }), e[1] = n, e[2] = i, e[3] = s) : s = e[3], s;
}
var iKw = L({
  "project-notes-only-context-toggle.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as rKw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Z3s() {
  const t = rKw(2),
    e = _l(BIn);
  let n;
  return t[0] !== e ? (n = {
    notesDocument: e
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
var J3s = L({
  "use-project-app-section-options.react.js"() {
    "use strict";

    E(), zo(), pu();
  }
});
function sKw(t) {
  const e = t.current;
  return t.current = void 0, e;
}
function oKw(t, e, n) {
  if (!(t === void 0 || t.toSection !== e)) return {
    durationMs: Math.max(0, Math.round(n - t.startMs)),
    tags: {
      from: t.fromSection,
      to: t.toSection
    }
  };
}
var CBv,
  aKw = L({
    "project-section-switch-timing.js"() {
      "use strict";

      E(), CBv = "glass.projects.section_switch_ms";
    }
  });
import { useCallback as lKw, useEffect as cKw, useEffectEvent as uKw, useRef as dKw } from "./react-runtime/react/esm-index-production.js";
function hKw(t) {
  const {
      metricsService: e,
      section: n
    } = t,
    i = dKw(void 0),
    r = lKw(o => {
      i.current = {
        ...o,
        startMs: performance.now()
      };
    }, []),
    s = uKw(o => {
      e.distribution({
        stat: CBv,
        value: o.durationMs,
        tags: o.tags
      });
    });
  return cKw(() => {
    const o = sKw(i);
    if (o === void 0 || o.toSection !== n) return;
    const a = new Pt();
    return H1(() => {
      H1(() => {
        try {
          const l = oKw(o, n, performance.now());
          l !== void 0 && s(l);
        } finally {
          a.dispose();
        }
      }, a, Ut);
    }, a, Ut), () => {
      a.dispose();
    };
  }, [n]), r;
}
var pKw = L({
  "use-project-section-switch-timing.react.js"() {
    "use strict";

    E(), Ns(), CR(), Ve(), aKw();
  }
});
function TBv(t) {
  let e = !1;
  return t.split(`
`).map(n => ABv.test(n) ? (e = !e, n) : e ? n : n.replace(xBv, "")).join(`
`).trim();
}
function mKw(t) {
  const e = wEt(t.replace(RBv, "")).body,
    n = EBv.exec(e),
    i = n?.[1],
    r = i?.trim();
  return !n || !i || !r || IBv.test(i) ? {
    tldr: void 0,
    remainder: TBv(e)
  } : {
    tldr: r,
    remainder: TBv(e.slice(n[0].length))
  };
}
function fKw(t) {
  if (t === void 0 || Yu(t.path) !== m5n) return;
  const {
    description: e
  } = wEt(t.markdown).frontmatter;
  return typeof e == "string" && e.trim() || void 0;
}
async function gKw(t, e) {
  try {
    if ((await t.stat(e)).isSymbolicLink) return;
    const i = (await t.readFile(e)).value.toString().trim();
    return i ? {
      markdown: i,
      path: e.fsPath
    } : void 0;
  } catch (n) {
    if (n instanceof Error && aM(n) === 1) return;
    throw n;
  }
}
async function vKw(t) {
  for (const e of [m5n, fBi]) {
    const n = await gKw(t.fileService, t.workspaceContextService.resolveRelativePath(MT(t.agentScopePath, e)));
    if (n !== void 0) return n;
  }
}
var m5n,
  fBi,
  EBv,
  IBv,
  xBv,
  ABv,
  RBv,
  gBi = L({
    "agentStoreTasksBrief.js"() {
      "use strict";

      E(), _a(), Gl(), Rr(), gcs(), fs(), m5n = "notes.md", fBi = "tasks.md", EBv = /^\s*<tldr>([\s\S]*?)<\/tldr>(?=\s|$)/, IBv = /<\/?tldr(?:\s[^>]*)?\/?>/i, xBv = /<\/?tldr(?:\s[^>]*)?\/?>/gi, ABv = /^ {0,3}(?:`{3,}|~{3,})/, RBv = /^\uFEFF/;
    }
  });
import { useCallback as PBv, useMemo as MBv, useState as _Kw } from "./react-runtime/react/esm-index-production.js";
import { jsx as eNs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bKw({
  codeProps: t
}) {
  const {
    onHeaderContextMenu: e
  } = t;
  return eNs(Pkt, {
    className: `language-${t.language || "text"}`,
    copyText: t.copyText,
    endLine: t.endLine,
    filePath: t.filePath,
    onHeaderContextMenu: e,
    showIndentGuides: !1,
    startLine: t.startLine,
    streaming: t.streaming,
    wordWrap: t.wordWrap,
    children: t.children
  });
}
function yKw(t) {
  return t === "kanban" ? "board" : t;
}
function DBv(t, e) {
  const n = SMs(t);
  return n.kind === "valid" ? p2v(t, n.board, e) : t;
}
function SKw({
  initialResult: t,
  initialSource: e,
  onLinkClick: n
}) {
  const [i, r] = _Kw(e),
    s = MBv(() => SMs(i), [i]),
    o = s.kind === "valid" ? s.board : t.board,
    a = PBv(c => {
      r(u => DBv(u, {
        kind: "mode",
        mode: yKw(c)
      }));
    }, []),
    l = PBv(c => {
      r(u => DBv(u, {
        kind: "state",
        state: c
      }));
    }, []);
  return eNs(_2v, {
    board: o,
    onLinkClick: n,
    onViewModeChange: a,
    onViewStateChange: l
  });
}
function kKw({
  codeProps: t,
  onLinkClick: e
}) {
  const n = MBv(() => t.language === "cursor-project" ? SMs(t.children) : void 0, [t.children, t.language]);
  return n?.kind !== "valid" ? eNs(bKw, {
    codeProps: t
  }) : eNs(SKw, {
    initialResult: n,
    initialSource: t.children,
    onLinkClick: e
  }, t.children);
}
var wKw = L({
  "ComposerTaskBriefProjectDatabase.react.js"() {
    "use strict";

    E(), Rt(), lnc(), b2v(), m2v();
  }
});
import { useCallback as f5n, useMemo as nac } from "./react-runtime/react/esm-index-production.js";
import { jsx as NBv, Fragment as CKw, jsxs as TKw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LBv({
  instantiationService: t,
  pathOwnerAgentId: e,
  sourceDocumentUri: n
}) {
  const i = t.invokeFunction(r => ({
    commandService: r.get(sr),
    environmentService: r.get(cs),
    openerService: r.get(oc)
  }));
  return P6i({
    linkServices: i,
    openAgentFile: r => dXl(i.commandService, r),
    openFile: async (r, s) => {
      const o = r.startsWith(`${Mt.file}:`) || r.startsWith(`${Mt.vscodeRemote}:`) ? st.parse(r) : void 0,
        a = o?.scheme === Mt.vscodeRemote ? {
          uri: o.toJSON()
        } : {
          path: o?.scheme === Mt.file ? o.fsPath : r
        };
      await i.commandService.executeCommand("glass.openFileInStableTab", {
        ...a,
        selection: s === void 0 ? void 0 : {
          startLineNumber: s.startLine,
          startColumn: 1,
          endLineNumber: s.endLine ?? s.startLine,
          endColumn: 1
        },
        pathOwnerAgentId: e
      });
    },
    sourceDocumentUri: n
  });
}
function EKw({
  instantiationService: t,
  pathOwnerAgentId: e,
  sourceDocumentUri: n
}) {
  return nac(() => LBv({
    instantiationService: t,
    pathOwnerAgentId: e,
    sourceDocumentUri: n
  }), [t, e, n]);
}
function OBv({
  agentReference: t,
  hostAgentId: e,
  instantiationService: n,
  linkRouter: i,
  markdown: r,
  normalized: s = !0,
  pathOwnerAgentId: o,
  preferResolvedAgentName: a = !1,
  refineLinkContent: l,
  renderAgentChipIcon: c,
  showIdleAgentGlyph: u = !0,
  showLinkFavicons: d = !0,
  size: h = "sm",
  sourceDocumentUri: p
}) {
  const {
      menu: f,
      openMenu: g
    } = Dks(),
    _ = f5n((M, N) => {
      const O = aLn(M, N, {
        hostAgentId: e,
        preferResolvedAgentName: a,
        renderAgentChipIcon: c,
        showIdleAgentGlyph: u,
        showLinkFavicons: d
      });
      return l === void 0 ? O : l(M, N, O);
    }, [e, a, l, c, u, d]),
    b = nac(() => n.invokeFunction(M => ({
      analyticsService: M.get(Zr),
      clipboardService: M.get(Wf),
      commandService: M.get(sr),
      environmentService: M.get(cs),
      keybindingService: M.get(Nl),
      notificationService: M.get($r),
      openerService: M.get(oc),
      websiteUrl: M.get(Fv).getWebsiteUrl()
    })), [n]),
    y = EKw({
      instantiationService: n,
      pathOwnerAgentId: o,
      sourceDocumentUri: p
    }),
    S = i ?? y,
    k = f5n((M, N) => S.open(M, N), [S]),
    w = f5n((M, N) => (k(M, R6i(N)), !0), [k]),
    T = f5n((M, N) => {
      M.preventDefault(), M.stopPropagation();
      const O = {
          x: M.clientX,
          y: M.clientY
        },
        U = _Yg(M.target, Ut),
        j = {
          ...b,
          instantiationService: n,
          targetWindow: Ut,
          isGlass: !0,
          hostAgentId: t?.header.id,
          openInCursorBrowser: S.openInCursorBrowser
        },
        $ = () => k(N, M6i);
      if (uX(N) !== void 0) {
        g({
          point: O,
          ariaLabel: "Link actions",
          sections: cjl(N, j, {
            open: $,
            linkText: U
          })
        });
        return;
      }
      const H = dEs(N, p);
      if (B2v(H, z => uX(z) !== void 0) === "file") {
        wYg({
          pathOrUri: H,
          isGlass: !0,
          agentReference: t,
          commandService: b.commandService,
          instantiationService: n,
          openFile: $,
          openInCursorBrowser: S.openInCursorBrowser,
          point: O,
          targetWindow: Ut,
          openMenu: g
        });
        return;
      }
      g({
        point: O,
        ariaLabel: "Link actions",
        sections: cjl(H, j, {
          open: $,
          linkText: U
        })
      });
    }, [t, n, S, k, g, b, p]),
    I = f5n(async (M, N) => {
      !t || t.isDisposed || (await t.submitMessage(M, {
        simulatedMsgReason: Ou.MARKDOWN_PROMPT_BUTTON,
        simulatedMessageMetadata: {
          title: N
        }
      }));
    }, [t]),
    A = f5n(M => NBv(kKw, {
      codeProps: M,
      onLinkClick: w
    }), [w]),
    P = nac(() => w8r(!t || t.isDisposed ? void 0 : I), [t, I]);
  return TKw(CKw, {
    children: [NBv(hT, {
      allowHtml: !0,
      customComponents: P,
      normalized: s,
      normalizedHeadingSpacing: "sectioned",
      onLinkClick: w,
      onLinkContextMenu: T,
      renderCodeBlock: A,
      renderLinkContent: _,
      size: h,
      children: r
    }), f]
  });
}
var FBv = L({
  "ComposerTaskBriefMarkdown.react.js"() {
    "use strict";

    E(), Rt(), Su(), Ns(), Yi(), Sn(), M_(), ds(), nu(), Gs(), kc(), R2(), Ss(), s_(), ao(), j2v(), e6i(), pAt(), yLn(), wut(), RLn(), LYg(), Cut(), IFi(), wKw();
  }
});
import { c as BBv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as UBv, useState as tNs } from "./react-runtime/react/esm-index-production.js";
function IKw(t) {
  const e = BBv(3),
    [n, i] = tNs(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    const o = setTimeout(() => i(!0), t);
    return () => clearTimeout(o);
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), UBv(r, s), n;
}
function nNs(t, e) {
  const n = BBv(4),
    [i, r] = tNs(!1),
    [s, o] = tNs(t),
    [a, l] = tNs(e);
  !t && i && r(!1), (s !== t || a !== e) && (o(t), l(e), t && r(!1));
  let c, u;
  return n[0] !== t || n[1] !== e ? (c = () => {
    if (!t) return;
    const d = setTimeout(() => r(!0), e);
    return () => clearTimeout(d);
  }, u = [t, e], n[0] = t, n[1] = e, n[2] = c, n[3] = u) : (c = n[2], u = n[3]), UBv(c, u), t && i;
}
var vBi = L({
  "use-delayed-flag.react.js"() {
    "use strict";

    E();
  }
});
import { c as xKw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { startTransition as AKw, useEffect as RKw, useState as jBv } from "./react-runtime/react/esm-index-production.js";
function tq(t) {
  const e = xKw(12),
    n = Qe(oa),
    i = jh(Pr),
    [r, s] = jBv(0);
  let o;
  e[0] !== t || e[1] !== n || e[2] !== r ? (o = {
    agentId: t,
    serviceIdentity: n,
    supersededNonce: r
  }, e[0] = t, e[1] = n, e[2] = r, e[3] = o) : o = e[3];
  const a = o;
  let l;
  e[4] !== a ? (l = {
    requestIdentity: a,
    state: iac
  }, e[4] = a, e[5] = l) : l = e[5];
  const [c, u] = jBv(l);
  let d, h;
  return e[6] !== t || e[7] !== n || e[8] !== i || e[9] !== a ? (d = () => {
    if (t === void 0) return;
    let p = !1,
      f = !1,
      g,
      _,
      b;
    const y = (A, P) => {
        if (p || g !== void 0) {
          A.dispose();
          return;
        }
        f = !0, g = A, A.header.source === "draft" && (b = n.agents.onChange(N => {
          const O = N.find(U => U.id === t);
          O !== void 0 && O.source !== "draft" && (b?.dispose(), b = void 0, s(DKw));
        }));
        const M = {
          requestIdentity: a,
          state: {
            kind: "ready",
            agentReference: A
          }
        };
        P(() => {
          u(N => p ? N : M);
        });
      },
      S = A => {
        p || f || (f = !0, u({
          requestIdentity: a,
          state: {
            kind: "error",
            error: A
          }
        }));
      },
      k = n.getAgent(t, {
        recoverCloudStream: !0
      });
    if (k) return y(k, MKw), () => {
      p = !0, b?.dispose(), g?.dispose();
    };
    const T = i?.checkFeatureGate("glass_chat_switch_post_paint_commit", {
        disableExposureLog: !0
      }) ?? !0 ? AKw : PKw,
      I = async () => {
        n.getAgentHeader(t) || wc(t) || (await n.whenLocalAgentScanComplete, !n.getAgentHeader(t) && (await n.syncLocalAgentsFromComposerHeaders()));
      };
    return (async () => {
      try {
        await I();
      } catch {}
      const A = Date.now();
      let P,
        M,
        N = !1;
      for (; !f && !p;) {
        const O = n.getAgent(t, {
          recoverCloudStream: !0
        });
        if (O) {
          y(O, T);
          return;
        }
        if ((wc(t) || n.getAgentHeader(t) !== void 0) && M === void 0 && (M = Date.now()), N || (N = !0, n.loadAgent(t).then(j => {
          N = !1, y(j, T);
        }, j => {
          N = !1, P = j;
        })), f || p) break;
        if (M === void 0) {
          if (Date.now() - A >= HBv) break;
        } else if (Date.now() - M >= WBv) break;
        _ = pd($Bv);
        try {
          await _;
        } catch {}
      }
      S(P ?? new Error(`Agent not found: ${t}`));
    })(), () => {
      p = !0, b?.dispose(), _?.cancel(), g?.dispose();
    };
  }, h = [t, n, i, a], e[6] = t, e[7] = n, e[8] = i, e[9] = a, e[10] = d, e[11] = h) : (d = e[10], h = e[11]), RKw(d, h), c.requestIdentity === a ? c.state : iac;
}
function PKw(t) {
  return t();
}
function MKw(t) {
  return t();
}
function DKw(t) {
  return t + 1;
}
var iac,
  $Bv,
  HBv,
  WBv,
  mee = L({
    "use-loaded-agent-reference.react.js"() {
      "use strict";

      E(), Xn(), mp(), ul(), bs(), Yn(), iac = {
        kind: "loading"
      }, $Bv = 150, HBv = 1e4, WBv = 6e4;
    }
  });
import { c as NKw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LKw(t) {
  const e = NKw(4),
    n = tq(t);
  let i;
  return e[0] !== n.agentReference || e[1] !== n.kind || e[2] !== t ? (i = n.kind === "ready" && n.agentReference.header.id === t && jf(n.agentReference.header) ? n.agentReference : void 0, e[0] = n.agentReference, e[1] = n.kind, e[2] = t, e[3] = i) : i = e[3], i;
}
var OKw = L({
  "use-loaded-project-agent-reference.react.js"() {
    "use strict";

    E(), mee(), Fb();
  }
});
function FKw(t, e) {
  return t?.resource.toString() === e.resource.toString() && t.content?.kind === "ready" && e.content?.kind === "ready" && t.content.text === e.content.text ? t : e;
}
function GBv(t, e) {
  return t.kind === e.kind ? t.name.localeCompare(e.name) : t.kind === "directory" ? -1 : 1;
}
function qBv(t, e) {
  for (const n of t) n.kind !== "directory" ? e.push(n) : n.children.kind === "loaded" && qBv(n.children.entries, e);
  return e;
}
function BKw(t) {
  const e = t.indexOf("/");
  return (e === -1 ? t : t.slice(0, e)).toLowerCase();
}
function zBv(t) {
  const e = BKw(t);
  return e === "internal" || e === P1r;
}
function UKw(t) {
  const e = t.name.toLowerCase();
  if (!t.path.includes("/") && (e === "notes.md" || e === "tasks.md")) return !1;
  const n = t.resource.path.replace(/\\/g, "/");
  return n === "/opt/cursor/artifacts" || n.startsWith("/opt/cursor/artifacts/") ? !1 : !zBv(t.path);
}
function jKw(t, e) {
  return qBv(t.entries, []).filter(UKw).sort((n, i) => i.mtime - n.mtime).slice(0, e);
}
function VBv(t) {
  let e = "absent";
  for (const n of t) {
    if (n.kind !== "directory") return "present";
    if (n.children.kind !== "loaded") {
      e = "unknown";
      continue;
    }
    const i = VBv(n.children.entries);
    if (i === "present") return "present";
    i === "unknown" && (e = "unknown");
  }
  return e;
}
function $Kw(t) {
  return t.kind === "ready" ? VBv(t.entries) : "unknown";
}
async function HKw(t, e, n = Qs.None) {
  let i = e7v;
  const r = async (s, o) => {
    if (n.isCancellationRequested || i <= 0 || o > sac) return "unknown";
    i--;
    const a = await rac(t, s);
    if (a.kind === "failed") return "unknown";
    const l = [];
    for (const u of a.children) if (!u.isSymbolicLink) {
      if (!u.isDirectory) return "present";
      l.push(u.resource);
    }
    let c = "absent";
    for (const u of l) {
      const d = await r(u, o + 1);
      if (d === "present") return "present";
      d === "unknown" && (c = "unknown");
    }
    return c;
  };
  return r(e, 1);
}
function KBv(t, e) {
  const n = t.mtime ?? 0;
  return {
    kind: "file",
    name: t.name,
    path: e,
    resource: t.resource,
    mtime: n,
    size: t.size,
    signature: `${n}:${t.size ?? 0}`
  };
}
function WKw(t) {
  return [...(t.children ?? [])].sort((e, n) => e.name.localeCompare(n.name));
}
async function rac(t, e) {
  try {
    const n = await t.resolve(e, {
      resolveMetadata: !0
    });
    return {
      kind: "read",
      children: WKw(n)
    };
  } catch (n) {
    return {
      kind: "failed",
      message: Gg(n)
    };
  }
}
async function GKw(t, e, n) {
  const i = await rac(t, e);
  return i.kind === "failed" ? i : {
    kind: "loaded",
    entries: XBv(i.children, n, {
      remainingEntries: rNs
    })
  };
}
async function YBv(t, e, n, i, r, s) {
  const o = [];
  for (const a of e) {
    if (s.remainingEntries <= 0) break;
    if (a.isSymbolicLink) continue;
    s.remainingEntries--;
    const l = n === "" ? a.name : `${n}/${a.name}`;
    if (!a.isDirectory) {
      o.push(KBv(a, l));
      continue;
    }
    o.push({
      kind: "directory",
      name: a.name,
      path: l,
      resource: a.resource,
      mtime: a.mtime ?? 0,
      children: r.readChildrenOf(l, i) ? await qKw(t, a, l, i, r, s) : iNs
    });
  }
  return o.sort(GBv);
}
async function qKw(t, e, n, i, r, s) {
  const o = await rac(t, e.resource);
  return o.kind === "failed" ? o : {
    kind: "loaded",
    entries: r.descendInto(n, i) ? await YBv(t, o.children, n, i + 1, r, s) : XBv(o.children, n, s)
  };
}
function XBv(t, e, n) {
  const i = [];
  for (const r of t) {
    if (n.remainingEntries <= 0) break;
    if (r.isSymbolicLink) continue;
    n.remainingEntries--;
    const s = `${e}/${r.name}`;
    i.push(r.isDirectory ? {
      kind: "directory",
      name: r.name,
      path: s,
      resource: r.resource,
      mtime: r.mtime ?? 0,
      children: iNs
    } : KBv(r, s));
  }
  return i.sort(GBv);
}
function QBv(t, e) {
  for (const n of t) {
    if (n.kind !== "directory") {
      e.push(`${n.path}|${n.signature}`);
      continue;
    }
    e.push(`${n.path}/${n.children.kind}`), n.children.kind === "loaded" && QBv(n.children.entries, e);
  }
}
function zKw(t, e) {
  const n = i => i < sac;
  return t === "root" ? {
    readChildrenOf: () => !1,
    descendInto: () => !1
  } : t === "tree" ? {
    readChildrenOf: (i, r) => n(r),
    descendInto: (i, r) => n(r)
  } : {
    readChildrenOf: (i, r) => n(r),
    descendInto: (i, r) => n(r) && e.has(i)
  };
}
async function ZBv(t, e, n, i = "tree", r = new Set()) {
  if ((await t.stat(e)).isSymbolicLink && n === "reject") throw new Error("Symbolic link store roots are not supported");
  const o = await t.resolve(e, {
    resolveMetadata: !0
  });
  if (o.children === void 0) throw new Error("Agent store root is not a directory");
  const a = [...o.children].filter(u => !u.isSymbolicLink).sort((u, d) => u.isDirectory === d.isDirectory ? u.name.localeCompare(d.name) : u.isDirectory ? 1 : -1).slice(0, JBv),
    l = await YBv(t, a, "", 1, zKw(i, r), {
      remainingEntries: rNs
    }),
    c = [];
  return QBv(l, c), {
    entries: l,
    signature: c.join(`
`)
  };
}
var iNs,
  sac,
  rNs,
  JBv,
  e7v,
  g5n = L({
    "agent-store-traversal.js"() {
      "use strict";

      E(), _a(), fo(), nT(), iNs = {
        kind: "unexplored"
      }, sac = 32, rNs = 2e3, JBv = 500, e7v = rNs;
    }
  });
import { c as VKw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function t7v(t) {
  const e = VKw(3),
    {
      workspace: n
    } = _f(),
    i = ji(n, dh);
  let r;
  return e[0] !== t || e[1] !== i ? (r = (s, o) => {
    if (o) {
      i.openGlassFileInNewTab({
        uriString: s.resource.toString(),
        ownerAgentId: t
      });
      return;
    }
    i.openPreviewFileTab({
      uriString: s.resource.toString(),
      ownerAgentId: t
    });
  }, e[0] = t, e[1] = i, e[2] = r) : r = e[2], r;
}
var n7v = L({
  "use-agent-store-open-file.react.js"() {
    "use strict";

    E(), Yn(), a3(), Xg();
  }
});
function oac(t) {
  if (t) {
    if (t.startsWith("image/")) return "image";
    if (t.startsWith("video/")) return "video";
  }
}
function _Bi(t) {
  return t === "application/pdf";
}
function sNs(t) {
  return t?.startsWith("audio/") ? "audio" : oac(t);
}
function oNs({
  resource: t,
  version: e
}) {
  const n = n2(t).toLowerCase(),
    i = t.scheme === Mt.file && (yBi.has(n) || r7v.has(n) || n === ".mp4"),
    r = t.scheme === Mt.vscodeRemote && yBi.has(n);
  if (!i && !r) return;
  const s = Gp.uriToBrowserUri(t);
  if (r && s.scheme !== Mt.vscodeRemoteResource && s.scheme !== Mt.https) return;
  const o = new URLSearchParams(s.query);
  return o.set("glassMediaVersion", String(e)), s.with({
    query: o.toString()
  }).toString(!0);
}
function i7v(t) {
  return t.imageDataUrl !== void 0 || t.videoDataUrl !== void 0 || t.audioDataUrl !== void 0 || t.pdfBytesGeneration !== void 0 || t.contentType === "pdf";
}
function KKw(t) {
  if (!t) return !1;
  let e;
  try {
    e = st.parse(t).path;
  } catch {
    return !1;
  }
  const n = _6e(e);
  return sNs(n) !== void 0 || _Bi(n);
}
var bBi,
  yBi,
  r7v,
  P2t = L({
    "glass-viewable-media.js"() {
      "use strict";

      E(), tB(), Yi(), Rr(), Sn(), bBi = 25 * 1024 * 1024, yBi = new Set([".bmp", ".gif", ".jpeg", ".jpg", ".png", ".webp"]), r7v = new Set([".aac", ".mp3", ".oga", ".ogg", ".opus", ".wav"]);
    }
  });
import { c as s7v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as YKw, useState as o7v } from "./react-runtime/react/esm-index-production.js";
import { jsx as v5n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XKw(t) {
  return a7v.has(t) ? "markdown" : l7v.has(t) ? "text" : yBi.has(`.${t}`) ? "image" : "icon";
}
function QKw(t) {
  const e = s7v(22),
    {
      file: n,
      fileService: i
    } = t;
  let r;
  e[0] !== n.resource ? (r = XKw(n2(n.resource).slice(1).toLowerCase()), e[0] = n.resource, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n.resource || e[3] !== i ? (o = i.hasCapability(n.resource, stt.FileReadStream | stt.FileOpenReadWriteClose), e[2] = n.resource, e[3] = i, e[4] = o) : o = e[4];
  const a = o,
    l = (s === "markdown" || s === "text") && (n.size === void 0 || n.size <= aNs) && a,
    c = ZKw(n, i, l);
  let u;
  e[5] !== n.resource || e[6] !== n.signature || e[7] !== n.size || e[8] !== s ? (u = s === "image" && n.size !== void 0 && n.size <= aNs ? oNs({
    resource: n.resource,
    version: n.signature
  }) : void 0, e[5] = n.resource, e[6] = n.signature, e[7] = n.size, e[8] = s, e[9] = u) : u = e[9];
  const d = u,
    [h, p] = o7v(void 0),
    f = d === h ? void 0 : d;
  if (s === "markdown" && c !== void 0) {
    let _;
    return e[10] !== c ? (_ = v5n(Lyi, {
      surface: "transparent",
      children: v5n(hT, {
        customComponents: d7v,
        gfm: !0,
        size: "sm",
        children: c
      })
    }), e[10] = c, e[11] = _) : _ = e[11], _;
  }
  if (s === "text" && c !== void 0) {
    let _;
    e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
      block: lac,
      inline: lac
    }, e[12] = _) : _ = e[12];
    let b;
    return e[13] !== c ? (b = v5n(Lyi, {
      inset: _,
      surface: "transparent",
      children: v5n("span", {
        className: "glass-1lliihq glass-19aaqeu glass-s338yg glass-y5h43f glass-1ja60sm glass-126k92a glass-j0a0fe",
        children: c
      })
    }), e[13] = c, e[14] = b) : b = e[14], b;
  }
  if (f !== void 0) {
    let _;
    e[15] !== f ? (_ = () => p(f), e[15] = f, e[16] = _) : _ = e[16];
    let b;
    return e[17] !== f || e[18] !== _ ? (b = v5n("img", {
      className: "glass-h8yej3 glass-5yr21d glass-l1xv1r glass-s658sg",
      alt: "",
      "aria-hidden": !0,
      draggable: !1,
      loading: "lazy",
      onError: _,
      src: f
    }), e[17] = f, e[18] = _, e[19] = b) : b = e[19], b;
  }
  let g;
  return e[20] !== n.name ? (g = v5n(I4, {
    "aria-hidden": !0,
    name: n.name,
    size: c7v
  }), e[20] = n.name, e[21] = g) : g = e[21], g;
}
function ZKw(t, e, n) {
  const i = s7v(11),
    [r, s] = o7v();
  let o;
  i[0] !== t.resource ? (o = t.resource.toString(), i[0] = t.resource, i[1] = o) : o = i[1];
  const a = `${o}\0${t.signature}`;
  let l;
  i[2] !== n || i[3] !== t.resource || i[4] !== e || i[5] !== a ? (l = () => {
    if (!n) return;
    let u = !1;
    const d = new Al();
    return u7v.queue(async () => {
      if (d.token.isCancellationRequested) return;
      const h = await e.readFileStream(t.resource, {
        position: 0,
        length: aac,
        limits: {
          size: aNs
        }
      }, d.token);
      return (await aW(h.value)).slice(0, aac).toString();
    }).then(h => {
      u || s({
        key: a,
        text: h
      });
    }, () => {
      u || s({
        key: a,
        text: void 0
      });
    }), () => {
      u = !0, d.dispose(!0);
    };
  }, i[2] = n, i[3] = t.resource, i[4] = e, i[5] = a, i[6] = l) : l = i[6];
  let c;
  return i[7] !== n || i[8] !== e || i[9] !== a ? (c = [n, e, a], i[7] = n, i[8] = e, i[9] = a, i[10] = c) : c = i[10], YKw(l, c), n && r?.key === a ? r.text : void 0;
}
var a7v,
  l7v,
  aac,
  aNs,
  c7v,
  lac,
  u7v,
  d7v,
  JKw = L({
    "agent-store-file-preview.react.js"() {
      "use strict";

      E(), Rt(), Xn(), za(), fo(), Rr(), vv(), P2t(), a7v = new Set(["markdown", "md", "mdx"]), l7v = new Set(["cfg", "css", "csv", "ini", "js", "json", "jsonl", "log", "mjs", "py", "rs", "sh", "sql", "toml", "ts", "tsx", "tsv", "txt", "xml", "yaml", "yml"]), aac = 4096, aNs = _A.MB, c7v = 36, lac = 8, u7v = new Rx(6), d7v = {
        img: () => null
      };
    }
  });
import { c as Ren } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as cac, Suspense as eYw, use as tYw, useEffect as h7v, useRef as nYw, useState as iYw } from "./react-runtime/react/esm-index-production.js";
import { jsx as _C, jsxs as wdt, Fragment as rYw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function p7v(t) {
  const e = Ren(10),
    n = nYw(void 0);
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n.current !== void 0 && (clearTimeout(n.current), n.current = void 0);
  }, e[0] = i) : i = e[0];
  const r = i;
  let s, o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = () => r, o = [r], e[1] = s, e[2] = o) : (s = e[1], o = e[2]), h7v(s, o);
  let a;
  e[3] !== t ? (a = (h, p) => {
    if (r(), p === 0) {
      t(h, !1);
      return;
    }
    n.current = setTimeout(() => {
      n.current = void 0, t(h, !1);
    }, g7v);
  }, e[3] = t, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== t ? (c = h => {
    r(), t(h, !0);
  }, e[5] = t, e[6] = c) : c = e[6];
  const u = c;
  let d;
  return e[7] !== u || e[8] !== l ? (d = {
    openPreview: l,
    openPinned: u
  }, e[7] = u, e[8] = l, e[9] = d) : d = e[9], d;
}
function m7v(t) {
  const e = new Date(t);
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate());
}
function sYw(t) {
  if (t <= 0) return "\u2014";
  const e = new Date(t).toLocaleTimeString(void 0, {
      hour: "numeric",
      minute: "2-digit"
    }),
    n = Math.round((m7v(Date.now()) - m7v(t)) / v7v);
  return n === 0 ? `Today at ${e}` : n === 1 ? `Yesterday at ${e}` : n >= 2 && n <= 6 ? `${new Date(t).toLocaleDateString(void 0, {
    weekday: "long"
  })} at ${e}` : `${new Date(t).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  })} at ${e}`;
}
function oYw(t) {
  const e = Ren(16),
    {
      file: n
    } = t;
  let i;
  e[0] !== n.resource ? (i = n2(n.resource).slice(1).toLowerCase(), e[0] = n.resource, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== r ? (s = yBi.has(`.${r}`), e[2] = r, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== n.resource || e[5] !== n.signature || e[6] !== o ? (a = o ? oNs({
    resource: n.resource,
    version: n.signature
  }) : void 0, e[4] = n.resource, e[5] = n.signature, e[6] = o, e[7] = a) : a = e[7];
  const l = a,
    [c, u] = iYw(),
    d = l === c ? void 0 : l;
  if (d !== void 0) {
    let p;
    e[8] !== d ? (p = () => u(d), e[8] = d, e[9] = p) : p = e[9];
    let f;
    return e[10] !== d || e[11] !== p ? (f = _C("img", {
      className: "glass-ek66a6 glass-1q5geii glass-l1xv1r glass-115dhu7",
      alt: "",
      "aria-hidden": !0,
      draggable: !1,
      loading: "lazy",
      onError: p,
      src: d
    }), e[10] = d, e[11] = p, e[12] = f) : f = e[12], f;
  }
  if (r === "md" || r === "markdown" || r === "mdx") {
    let p;
    return e[13] === Symbol.for("react.memo_cache_sentinel") ? (p = _C($t, {
      "aria-hidden": !0,
      color: "quaternary",
      name: "file",
      size: "base"
    }), e[13] = p) : p = e[13], p;
  }
  let h;
  return e[14] !== n.name ? (h = _C(I4, {
    "aria-hidden": !0,
    name: n.name,
    size: 14
  }), e[14] = n.name, e[15] = h) : h = e[15], h;
}
function lNs(t) {
  const e = Ren(14),
    {
      depth: n,
      message: i,
      onRetry: r,
      tone: s
    } = t,
    o = n + 1;
  let a;
  e[0] !== n ? (a = n > 0 ? _C("span", {
    className: "glass-2lah0s",
    style: {
      width: n * ebi
    }
  }) : null, e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== s ? (l = _C("span", {
    className: "glass-1n2onr6 glass-78zum5 glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-6s0dn4 glass-l56j7k glass-b3r6kr glass-1e1y6u3 glass-1mh7f6w",
    children: s === "pending" ? _C(Ig, {
      "aria-hidden": !0,
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }) : _C($t, {
      "aria-hidden": !0,
      name: "warning",
      size: "base"
    })
  }), e[2] = s, e[3] = l) : l = e[3];
  let c;
  e[4] !== i ? (c = _C(Jt, {
    as: "span",
    color: "tertiary",
    "data-agent-store-row-label": "",
    rootStyle: lYe.treeName,
    size: "md",
    children: i
  }), e[4] = i, e[5] = c) : c = e[5];
  let u;
  e[6] !== r ? (u = r === void 0 ? null : _C(Fn, {
    onClick: r,
    size: "sm",
    tone: "secondary",
    variant: "text",
    children: "Retry"
  }), e[6] = r, e[7] = u) : u = e[7];
  let d;
  return e[8] !== o || e[9] !== a || e[10] !== l || e[11] !== c || e[12] !== u ? (d = _C("li", {
    role: "none",
    children: wdt("div", {
      className: "glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-1yxiud8 glass-yab65l",
      "aria-level": o,
      role: "treeitem",
      children: [a, l, c, u]
    })
  }), e[8] = o, e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = d) : d = e[13], d;
}