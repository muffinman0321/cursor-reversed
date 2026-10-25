function eSC({
  onClose: t,
  onWorkspaceSelected: e,
  initialRemoteAuthority: n
}) {
  const {
      clipboardService: i,
      notificationService: r,
      workspacesService: s
    } = De_(),
    o = Qe(iu),
    a = Qe(WOn),
    [l, c] = DFn(() => FNn(n) ?? ""),
    u = Z1C(null),
    [d, h] = DFn("single-folder"),
    [p, f] = DFn([]),
    [g, _] = DFn(""),
    [b, y] = DFn(!1),
    [S, k] = DFn(),
    {
      beginConnection: w,
      connectingWorkspace: T,
      displayStepId: I,
      fileService: A,
      handleCopyLogs: P,
      handleOpen: M,
      handleSelectedPathChange: N,
      hasConnectionError: O,
      hasCopied: U,
      isConnected: j,
      logContentRef: $,
      operatingSystem: H,
      phase: W,
      remoteAuthority: z,
      resetToHostStep: K,
      selectedPath: G
    } = Rmc({
      onClose: t,
      onWorkspaceSelected: e,
      onError: _e => r.error(sg(_e)),
      workspacesService: s,
      clipboardService: i,
      getProjectName: () => l,
      initialRemoteAuthority: n !== void 0 ? u5s(n) : void 0
    }),
    Y = zme(() => {
      h("single-folder"), f([]), _(""), y(!1), k(void 0);
    }, []),
    Q = Q1C(() => d !== "multi-root" || p.length < 2 || l.trim().length === 0 ? "Workspace Name" : Ae_(l, p), [l, p, d]),
    X = zme(() => {
      Y(), K();
    }, [Y, K]),
    ee = zme(_e => {
      h(_e), f([]), _("");
    }, []),
    te = zme(() => {
      const _e = l.trim();
      _e && (f([]), w(u5s(_e)));
    }, [w, l]),
    ie = zme(_e => {
      const Ee = _e.trim();
      Ee && (c(Ee), f([]), w(u5s(Ee)));
    }, [w]),
    re = zme(() => {
      f(_e => U1C(_e, G));
    }, [G]),
    se = zme(_e => {
      f(Ee => j1C(Ee, _e));
    }, []),
    oe = zme(() => {
      if (!j || !z || d !== "multi-root" || p.length < 2 || b || !A || H === void 0) return;
      const _e = g.trim(),
        Ee = _e.length > 0 ? _e : Ae_(l, p);
      (async () => {
        y(!0);
        try {
          const Te = (await B1C({
              remoteAuthority: z,
              remotePaths: p,
              operatingSystem: H,
              fileService: A
            })).map(Re => ({
              uri: Re
            })),
            Ce = await a.resolveOrCreateWorkspaceFile(Te, Ee),
            De = {
              type: "workspace",
              id: `workspace:${Ce.id}`,
              workspaceIdentifier: Ce,
              name: RF(Ce),
              remoteAuthority: z
            };
          t(), e?.(De);
        } catch (ye) {
          r.error(sg(ye));
        } finally {
          y(!1);
        }
      })();
    }, [j, z, d, p, g, b, A, H, a, t, e, r, l]),
    le = zme(() => {
      d === "multi-root" ? oe() : M();
    }, [oe, M, d]),
    ce = zme(() => {
      if (S) {
        k(void 0);
        return;
      }
      X();
    }, [S, X]),
    ae = zme(_e => {
      _e || t();
    }, [t]),
    de = zme(_e => c(_e), []),
    ue = zme(() => {
      o.executeCommand(Sev), t();
    }, [o, t]),
    pe = l.trim().length === 0,
    me = j && d === "multi-root" && (p.length < 2 || b),
    fe = d === "multi-root" ? "Create workspace" : "Open",
    be = zme(() => {
      switch (I) {
        case "host":
          te();
          break;
        case "folder":
          le();
          break;
        case "connecting":
          break;
        default:
          return I;
      }
    }, [I, te, le]),
    ge = zme(() => {
      if (I === "host") {
        t();
        return;
      }
      if (I === "connecting") {
        X();
        return;
      }
      I === "folder" && ce();
    }, [I, ce, t, X]);
  return du("sshConnectDialogBackRequested", ge), Mmc(Te_, {
    connectingWorkspace: T,
    connectionType: "ssh",
    displayStepId: I,
    fileService: A,
    folderOpenLabel: fe,
    hasConnectionError: O,
    hasCopied: U,
    hostContent: Mmc(J1C, {
      hostname: l,
      inputRef: u,
      onConnect: te,
      onConnectToHost: ie,
      onHostnameChange: de,
      onOpenSshConfigFile: ue
    }),
    hostname: l,
    initialFocus: I === "host" ? u : -1,
    isConnectDisabled: pe,
    isConnected: j,
    isFolderPrimaryDisabled: me,
    logContentRef: $,
    multiRootWorkspaceName: g,
    multiRootWorkspaceNamePlaceholder: Q,
    newFolderDraft: S,
    onAddSelectedFolder: re,
    onCopyLogs: P,
    onFolderBack: ce,
    onMultiRootWorkspaceNameChange: _,
    onNewFolderDraftChange: k,
    onOpen: le,
    onFolderWorkspaceModeChange: ee,
    onOpenChange: ae,
    onPrimaryAction: be,
    onRemoveFolderAt: se,
    onResetToHost: X,
    onSelectedPathChange: N,
    operatingSystem: H,
    phase: W,
    remoteAuthority: z,
    selectedPath: G,
    selectedRemoteFolders: p,
    showMultipleFoldersToggle: !0,
    sshWorkspaceMode: d,
    steps: Gdt.FLOW_STEPS
  });
}
var u5s,
  Ne_ = L({
    "add-ssh-workspace-modal.react.js"() {
      "use strict";

      E(), JG(), bi(), i1(), QFi(), Bm(), k1(), Yn(), ByC(), S1(), Dp(), xc(), mm(), s5s(), Ie_(), Imc(), Pmc(), u5s = t => t.startsWith("vscode-remote://") ? t.slice(16) : t.startsWith("ssh-remote+") ? t : `ssh-remote+${t}`;
    }
  });
import { c as tSC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as pPt, jsxs as Le_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nSC(t) {
  const e = tSC(12),
    {
      distros: n,
      isLoading: i,
      onConnectToDistro: r,
      onRetry: s
    } = t;
  if (i) {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = pPt("div", {
      "data-wsl-distro-status": "loading",
      className: "glass-2lwn1j glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-l56j7k glass-dt5ytf glass-ehausa glass-1n6jgo6",
      children: pPt(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Loading Linux distros..."
      })
    }), e[0] = c) : c = e[0], c;
  }
  if (n.length === 0) {
    let c;
    e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = pPt(Jt, {
      color: "secondary",
      size: "sm",
      children: "No WSL distros were found on this machine."
    }), e[1] = c) : c = e[1];
    let u;
    return e[2] !== s ? (u = Le_("div", {
      "data-wsl-distro-status": "empty",
      className: "glass-2lwn1j glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-l56j7k glass-dt5ytf glass-ehausa glass-1n6jgo6",
      children: [c, pPt(Fn, {
        onClick: s,
        size: "md",
        variant: "secondary",
        children: "Refresh"
      })]
    }), e[2] = s, e[3] = u) : u = e[3], u;
  }
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = pPt(Jt, {
    color: "quaternary",
    rootStyle: Dmc.hint,
    size: "sm",
    children: "Select a Linux distro to connect."
  }), e[4] = o) : o = e[4];
  let a;
  if (e[5] !== n || e[6] !== r) {
    let c;
    e[8] !== r ? (c = u => pPt(xr.ListRow, {
      icon: pPt($t, {
        color: "tertiary",
        name: "server",
        size: "sm"
      }),
      label: u,
      onClick: () => r(u)
    }, u), e[8] = r, e[9] = c) : c = e[9], a = n.map(c), e[5] = n, e[6] = r, e[7] = a;
  } else a = e[7];
  let l;
  return e[10] !== a ? (l = Le_("div", {
    "data-wsl-distro-status": "list",
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-15wvsb0 glass-2lwn1j",
    children: [o, pPt(xr.List, {
      "aria-label": "Linux distros",
      rootStyle: Dmc.list,
      children: a
    })]
  }), e[10] = a, e[11] = l) : l = e[11], l;
}
var Dmc,
  iSC = L({
    "wsl-distro-step.react.js"() {
      "use strict";

      E(), Rt(), Dmc = {
        hint: {
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-1tlft3r",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-tw3t59",
          $$css: !0
        },
        list: {
          kAzted: "glass-9l5fec",
          kskxy: "glass-1983irj",
          $$css: !0
        }
      };
    }
  });
import { c as rSC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sSC, useState as Oe_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Fe_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oSC(t) {
  return `${Be_}${t}`;
}
function aSC(t, e) {
  return t > 1 ? $e_ : e === "host" ? Nmc : Lmc;
}
function lSC(t) {
  const e = rSC(65),
    {
      onClose: n,
      onWorkspaceSelected: i
    } = t,
    r = Qe($C),
    s = Qe(SU),
    o = Qe(Sb),
    a = Qe(el),
    [l, c] = Oe_(void 0),
    u = l === void 0;
  let d;
  e[0] !== l ? (d = l ?? [], e[0] = l, e[1] = d) : d = e[1];
  const h = d,
    [p, f] = Oe_();
  let g;
  e[2] !== a ? (g = _e => a.error(sg(_e)), e[2] = a, e[3] = g) : g = e[3];
  let _;
  e[4] !== p ? (_ = () => p ?? "WSL", e[4] = p, e[5] = _) : _ = e[5];
  let b;
  e[6] !== o || e[7] !== n || e[8] !== i || e[9] !== g || e[10] !== _ || e[11] !== s ? (b = {
    onClose: n,
    onWorkspaceSelected: i,
    onError: g,
    workspacesService: s,
    clipboardService: o,
    getProjectName: _
  }, e[6] = o, e[7] = n, e[8] = i, e[9] = g, e[10] = _, e[11] = s, e[12] = b) : b = e[12];
  const {
    beginConnection: y,
    connectingWorkspace: S,
    displayStepId: k,
    fileService: w,
    handleCopyLogs: T,
    handleOpen: I,
    handleSelectedPathChange: A,
    hasConnectionError: P,
    hasCopied: M,
    isConnected: N,
    logContentRef: O,
    operatingSystem: U,
    phase: j,
    remoteAuthority: $,
    resetToHostStep: H,
    selectedPath: W
  } = Rmc(b);
  let z;
  e[13] !== y ? (z = _e => {
    const Ee = _e.trim();
    Ee && (f(Ee), y(oSC(Ee)));
  }, e[13] = y, e[14] = z) : z = e[14];
  const K = z;
  let G;
  e[15] !== r ? (G = async () => r.cursorGetWSLDistros().catch(cSC), e[15] = r, e[16] = G) : G = e[16];
  const Y = G;
  let Q, X;
  e[17] !== K || e[18] !== Y ? (Q = () => {
    let _e = !1;
    return (async () => {
      const Ee = await Y();
      _e || (c(Ee), Ee.length === 1 && K(Ee[0]));
    })(), () => {
      _e = !0;
    };
  }, X = [K, Y], e[17] = K, e[18] = Y, e[19] = Q, e[20] = X) : (Q = e[19], X = e[20]), sSC(Q, X);
  let ee;
  e[21] !== K || e[22] !== Y ? (ee = () => {
    c(void 0), (async () => {
      const _e = await Y();
      c(_e), _e.length === 1 && K(_e[0]);
    })();
  }, e[21] = K, e[22] = Y, e[23] = ee) : ee = e[23];
  const te = ee;
  let ie;
  e[24] !== n ? (ie = _e => {
    _e || n();
  }, e[24] = n, e[25] = ie) : ie = e[25];
  const re = ie;
  let se;
  e[26] !== H ? (se = () => {
    f(void 0), H();
  }, e[26] = H, e[27] = se) : se = e[27];
  const oe = se;
  let le;
  e[28] !== k || e[29] !== h.length ? (le = aSC(h.length, k), e[28] = k, e[29] = h.length, e[30] = le) : le = e[30];
  const ce = le;
  let ae;
  e[31] !== k || e[32] !== I ? (ae = () => {
    e: switch (k) {
      case "folder":
        {
          I();
          break e;
        }
      case "host":
      case "connecting":
        break e;
      default:
        return k;
    }
  }, e[31] = k, e[32] = I, e[33] = ae) : ae = e[33];
  const de = ae;
  let ue;
  e[34] !== k || e[35] !== n || e[36] !== oe ? (ue = () => {
    if (k === "host") {
      n();
      return;
    }
    (k === "connecting" || k === "folder") && oe();
  }, e[34] = k, e[35] = n, e[36] = oe, e[37] = ue) : ue = e[37], du("wslConnectDialogBackRequested", ue);
  let me;
  e[38] !== K || e[39] !== te || e[40] !== u || e[41] !== h ? (me = Fe_(nSC, {
    distros: h,
    isLoading: u,
    onConnectToDistro: K,
    onRetry: te
  }), e[38] = K, e[39] = te, e[40] = u, e[41] = h, e[42] = me) : me = e[42];
  const fe = p ?? "WSL",
    be = k === "host";
  let ge;
  return e[43] !== S || e[44] !== k || e[45] !== w || e[46] !== T || e[47] !== de || e[48] !== I || e[49] !== re || e[50] !== A || e[51] !== P || e[52] !== M || e[53] !== N || e[54] !== O || e[55] !== U || e[56] !== j || e[57] !== $ || e[58] !== oe || e[59] !== W || e[60] !== ce || e[61] !== me || e[62] !== fe || e[63] !== be ? (ge = Fe_(Te_, {
    connectingWorkspace: S,
    connectionType: "wsl",
    displayStepId: k,
    fileService: w,
    hasConnectionError: P,
    hasCopied: M,
    hostContent: me,
    hostname: fe,
    initialFocus: -1,
    isConnectDisabled: be,
    isConnected: N,
    logContentRef: O,
    onCopyLogs: T,
    onOpen: I,
    onOpenChange: re,
    onPrimaryAction: de,
    onResetToHost: oe,
    onSelectedPathChange: A,
    operatingSystem: U,
    phase: j,
    remoteAuthority: $,
    remoteExtensionId: Ue_,
    remoteOutputChannelName: je_,
    selectedPath: W,
    steps: ce
  }), e[43] = S, e[44] = k, e[45] = w, e[46] = T, e[47] = de, e[48] = I, e[49] = re, e[50] = A, e[51] = P, e[52] = M, e[53] = N, e[54] = O, e[55] = U, e[56] = j, e[57] = $, e[58] = oe, e[59] = W, e[60] = ce, e[61] = me, e[62] = fe, e[63] = be, e[64] = ge) : ge = e[64], ge;
}
function cSC(t) {
  return Sr(t), [];
}
var Be_,
  Ue_,
  je_,
  Nmc,
  Lmc,
  $e_,
  uSC = L({
    "add-wsl-workspace-modal.react.js"() {
      "use strict";

      E(), JG(), ux(), bi(), k1(), Yn(), S1(), xc(), Ie_(), Pmc(), iSC(), Be_ = "wsl+", Ue_ = "anysphere.remote-wsl", je_ = "Remote - WSL", Nmc = [{
        id: "host",
        label: "Distro"
      }], Lmc = [{
        id: "connecting",
        label: "Connect"
      }, {
        id: "folder",
        label: "Folder"
      }], $e_ = [...Nmc, ...Lmc];
    }
  }),
  dSC = L({
    "index.js"() {
      "use strict";

      E(), Ne_(), uSC();
    }
  });
function hSC(t) {
  const e = t.pathname.split("/");
  e[0] === "" && e.shift(), e.at(-1) === "" && e.pop();
  const n = [];
  for (const i of e) {
    let r;
    try {
      r = decodeURIComponent(i);
    } catch {
      return;
    }
    if (r.length === 0 || r.includes("/")) return;
    n.push(r);
  }
  return {
    raw: e,
    decoded: n
  };
}
function pSC(t) {
  const e = t.at(-1)?.replace(/\.git$/i, "");
  return e !== void 0 && e.length > 0;
}
function mSC(t) {
  return JYa(t) || t.endsWith(".visualstudio.com");
}
function fSC(t, e, n) {
  const i = n.decoded[0]?.toLowerCase();
  if (Wes(e)) return bpe(t.href) !== void 0 ? "repository" : "non-repository";
  if ($es(e)) {
    const r = M1k(n.decoded);
    return r !== void 0 && !r.hasSubpath && i !== void 0 && !We_.has(i) ? "repository" : "non-repository";
  }
  if (ZYa(e)) {
    const r = D1k(n.decoded);
    return r !== void 0 && !r.hasSpecialRouteSeparator && i !== void 0 && !Ge_.has(i) ? "repository" : "non-repository";
  }
  if (P1k(e)) {
    const r = N1k(n.raw);
    return r !== void 0 && !r.hasSubpath ? "repository" : "non-repository";
  }
  if (e === "bitbucket.org" || e.endsWith(".bitbucket.org")) return "non-repository";
  if (mSC(e)) {
    const r = L1k(n.decoded);
    return r !== void 0 && !r.hasSubpath ? "repository" : "non-repository";
  }
  return "unknown-provider";
}
function gSC(t, e, n) {
  return t.protocol !== "https:" || e.decoded.length === 0 ? !1 : e.decoded.at(-1)?.toLowerCase().endsWith(".git") ? !0 : t.search.length > 0 || t.hash.length > 0 ? !1 : n ? !0 : J1r(t.hostname) && e.decoded.length === 2;
}
function vSC(t, e) {
  t.username = "", t.password = "";
  const n = wbt(t.toString());
  if (n !== void 0) return n;
  const i = e.join("/").replace(/\.git$/i, "");
  return i.length > 0 ? `${t.host}/${i}` : void 0;
}
function He_(t) {
  const e = t.trim().replace(/^git\s+clone\s+/, "");
  if (e.length === 0 || /\s/u.test(e)) return;
  const n = rn1(e);
  let i;
  try {
    i = new URL(n ? K1d(e) : e);
  } catch {
    return;
  }
  const r = i.hostname.toLowerCase().replace(/\.$/u, "");
  if (r.length === 0) return;
  const s = hSC(i);
  if (s === void 0 || !pSC(s.decoded)) return;
  const o = fSC(i, r, s);
  if (o === "non-repository" || !((n || i.protocol === "ssh:") && s.decoded.length > 0) && !gSC(i, s, o === "repository")) return;
  const l = vSC(i, s.raw);
  if (l !== void 0) return {
    hostname: r,
    repositoryUrl: e,
    repositoryLabel: l
  };
}
var We_,
  Ge_,
  qe_ = L({
    "git-clone-url-match.js"() {
      "use strict";

      E(), _a(), zo(), We_ = new Set(["about", "account", "admin", "apps", "codespaces", "collections", "copilot", "dashboard", "discussions", "enterprise", "enterprises", "events", "explore", "features", "gist", "help", "issues", "login", "logout", "marketplace", "new", "notifications", "oauth", "organizations", "orgs", "password_reset", "pricing", "pulls", "repositories", "search", "security", "session", "settings", "signup", "sponsors", "stars", "topics", "trending", "users"]), Ge_ = new Set(["admin", "api", "assets", "dashboard", "explore", "groups", "help", "jwt", "oauth", "profile", "projects", "public", "search", "session", "snippets", "uploads", "users"]);
    }
  });
import { c as _SC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Omc, jsxs as ze_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fmc(t) {
  const e = _SC(17),
    {
      open: n,
      title: i,
      description: r,
      ignoreFocusLost: s,
      initialFocus: o,
      onOpenChange: a,
      children: l
    } = t,
    c = !s,
    u = !s;
  let d;
  e[0] !== o ? (d = o !== void 0 ? {
    initialFocus: o
  } : {}, e[0] = o, e[1] = d) : d = e[1];
  let h;
  e[2] !== i ? (h = Omc(xr.Title, {
    children: i
  }), e[2] = i, e[3] = h) : h = e[3];
  let p;
  e[4] !== r ? (p = r && Omc(xr.Description, {
    rootStyle: Ve_.description,
    children: r
  }), e[4] = r, e[5] = p) : p = e[5];
  let f;
  e[6] !== h || e[7] !== p ? (f = Omc(xr.Header, {
    children: ze_(xr.HeaderLead, {
      children: [h, p]
    })
  }), e[6] = h, e[7] = p, e[8] = f) : f = e[8];
  let g;
  return e[9] !== l || e[10] !== a || e[11] !== n || e[12] !== c || e[13] !== u || e[14] !== d || e[15] !== f ? (g = ze_(xr, {
    closeOnBackdropClick: c,
    closeOnOutsidePress: u,
    ...d,
    onOpenChange: a,
    open: n,
    size: "lg",
    children: [f, l]
  }), e[9] = l, e[10] = a, e[11] = n, e[12] = c, e[13] = u, e[14] = d, e[15] = f, e[16] = g) : g = e[16], g;
}
var Ve_,
  Bmc = L({
    "glass-quick-input-dialog-shell.react.js"() {
      "use strict";

      E(), Rt(), Ve_ = {
        description: {
          kGuDYH: "glass-fc7y3v",
          kLWn49: "glass-1yxxptd",
          kb6lSQ: "glass-1i21sxh",
          keoZOQ: "glass-dj266r",
          kHjlTd: "glass-j0a0fe",
          kTgw9: "glass-13faqbe",
          $$css: !0
        }
      };
    }
  });
import { c as bSC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ySC } from "./react-runtime/react/esm-index-production.js";
import { jsx as qdt, jsxs as v8i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SSC(t) {
  return $es(t) ? "logo-github" : ZYa(t) ? "logo-gitlab" : JYa(t) || t.endsWith(".visualstudio.com") ? "logo-azure-devops" : "book";
}
function kSC(t) {
  const e = bSC(34),
    {
      onClone: n,
      onClose: i
    } = t,
    [r, s] = ySC("");
  let o;
  e[0] !== r ? (o = He_(r), e[0] = r, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== r ? (l = r.trim(), e[2] = r, e[3] = l) : l = e[3];
  const c = l.length > 0;
  let u;
  e[4] !== i ? (u = M => {
    M || i();
  }, e[4] = i, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = M => {
    s(M.target.value);
  }, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== a || e[8] !== n || e[9] !== i ? (f = () => {
    a !== void 0 && (n(a.repositoryUrl), i());
  }, e[7] = a, e[8] = n, e[9] = i, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== g ? (_ = M => {
    M.key === "Enter" && g();
  }, e[11] = g, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== b || e[14] !== r ? (y = qdt(ww, {
    "aria-label": "Clone Repository",
    autoCapitalize: "off",
    autoComplete: "off",
    autoCorrect: "off",
    autoFocus: !0,
    onChange: p,
    onKeyDown: b,
    placeholder: "Repository URL (https or SSH)",
    spellCheck: !1,
    value: r
  }), e[13] = b, e[14] = r, e[15] = y) : y = e[15];
  let S;
  e[16] !== c || e[17] !== a ? (S = a !== void 0 ? v8i("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-1dbef6d glass-6wyluh glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1m7fhj7",
    children: [qdt($t, {
      "aria-hidden": !0,
      color: "primary",
      name: SSC(a.hostname),
      size: "lg"
    }), v8i("div", {
      className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
      children: [qdt(Jt, {
        color: "primary",
        size: "sm",
        weight: "medium",
        children: a.repositoryLabel
      }), qdt(Jt, {
        color: "secondary",
        size: "xs",
        children: a.hostname
      })]
    })]
  }) : c ? qdt("div", {
    className: "glass-6wyluh",
    children: qdt(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Enter an https or SSH clone URL."
    })
  }) : null, e[16] = c, e[17] = a, e[18] = S) : S = e[18];
  let k;
  e[19] !== y || e[20] !== S ? (k = v8i(xr.Content, {
    children: [y, S]
  }), e[19] = y, e[20] = S, e[21] = k) : k = e[21];
  let w;
  e[22] !== i ? (w = qdt(Fn, {
    kbs: "Esc",
    onClick: i,
    size: "sm",
    variant: "text",
    children: "Cancel"
  }), e[22] = i, e[23] = w) : w = e[23];
  const T = a === void 0;
  let I;
  e[24] !== g || e[25] !== T ? (I = qdt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
    children: qdt(Fn, {
      disabled: T,
      kbs: "\u23CE",
      onClick: g,
      size: "md",
      variant: "primary",
      children: "Clone"
    })
  }), e[24] = g, e[25] = T, e[26] = I) : I = e[26];
  let A;
  e[27] !== w || e[28] !== I ? (A = v8i(xr.Footer, {
    rootStyle: Ke_.footer,
    children: [w, I]
  }), e[27] = w, e[28] = I, e[29] = A) : A = e[29];
  let P;
  return e[30] !== d || e[31] !== A || e[32] !== k ? (P = v8i(Fmc, {
    description: "Clone a Git repository and add it as a project.",
    ignoreFocusLost: !1,
    onOpenChange: d,
    open: !0,
    title: "Clone Repository",
    children: [k, A]
  }), e[30] = d, e[31] = A, e[32] = k, e[33] = P) : P = e[33], P;
}
var Ke_,
  wSC = L({
    "clone-repository-dialog.react.js"() {
      "use strict";

      E(), Rt(), zo(), qe_(), Bmc(), Ke_ = {
        footer: {
          kjj79g: "glass-1qughib",
          kOIVth: "glass-ehausa",
          $$css: !0
        }
      };
    }
  }),
  mPt,
  d5s,
  ytn = L({
    "glass-label-service.js"() {
      "use strict";

      E(), Un(), kt(), Xf(), Xf(), mPt = Qn("glassLabelService"), d5s = class {
        constructor(t) {
          this._labelService = t;
        }
        getUriLabel(t, e) {
          return this._labelService.getUriLabel(t, e);
        }
        getWorkspaceLabel(t, e) {
          return this._labelService.getWorkspaceLabel(t, e);
        }
        getSeparator(t, e) {
          return this._labelService.getSeparator(t, e);
        }
      }, d5s = Ae([F(0, Kp)], d5s), Cn(mPt, d5s, 1);
    }
  }),
  Ye_ = {};
fa(Ye_, {
  applyBulkEdit: () => LFn,
  closeDeletedTabsAcrossMaterializedWorkspaces: () => Qe_,
  createGlassFileTreeSafeServicesAccessor: () => Umc,
  directoryUriForTreeSelection: () => _8i,
  retargetTabsAcrossMaterializedWorkspaces: () => jmc,
  sharedPasteDirectoryUri: () => Xe_,
  targetDirectoryUri: () => NFn
});
function Umc(t) {
  return {
    get: e => dg(t, e)
  };
}
function _8i(t) {
  return t.isDirectory ? t.uri : Dc(t.uri);
}
function Xe_(t) {
  if (t.length === 0) return;
  const e = _8i(t[0]);
  for (let n = 1; n < t.length; n++) if (!Xc(_8i(t[n]), e)) return;
  return e;
}
function NFn(t) {
  return _8i(t);
}
async function LFn(t, e, n) {
  const i = t.get(R6e),
    r = t.get(HS),
    s = new Al();
  try {
    await r.withProgress({
      location: 10,
      title: n.progress,
      cancellable: e.length > 1
    }, async o => {
      await i.apply(e, {
        undoRedoSource: Ze_,
        label: n.undo,
        code: "undoredo.glassFileTree",
        progress: o,
        token: s.token
      });
    }, () => s.cancel());
  } finally {
    s.dispose();
  }
}
async function jmc(t, e) {
  const {
      sourceUriString: n,
      targetUriString: i
    } = e,
    r = t.getMaterializedWorkspaceIdentifiers();
  for (const l of r) {
    var s = [];
    try {
      const c = Wmc(s, await t.createWorkspaceReference(l, Oc.Editor));
      try {
        const u = c.object;
        dg(u, dh).retargetOpenFileTabsOnRename({
          sourceUriString: n,
          targetUriString: i
        });
      } catch (u) {
        Sr(u);
      }
    } catch (c) {
      var o = c,
        a = !0;
    } finally {
      Gmc(s, o, a);
    }
  }
}
async function Qe_(t) {
  const {
      deletedUriString: e
    } = t,
    n = HO(i0),
    i = n.getMaterializedWorkspaceIdentifiers();
  for (const a of i) {
    var r = [];
    try {
      const l = Wmc(r, await n.createWorkspaceReference(a, Oc.Editor));
      try {
        const c = l.object;
        dg(c, dh).closeOpenFileTabsOnDelete({
          deletedUriString: e
        });
      } catch (c) {
        Sr(c);
      }
    } catch (l) {
      var s = l,
        o = !0;
    } finally {
      Gmc(r, s, o);
    }
  }
}
var $mc,
  Hmc,
  Wmc,
  Gmc,
  Ze_,
  fPt = L({
    "glass-file-tree-edit-utils.js"() {
      "use strict";

      E(), fo(), bi(), Rr(), Wj(), sb(), rB(), zd(), WO(), dx(), $mc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), Hmc = t => {
        throw TypeError(t);
      }, Wmc = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && Hmc("Object expected");
          var i, r;
          n && (i = e[$mc("asyncDispose")]), i === void 0 && (i = e[$mc("dispose")], n && (r = i)), typeof i != "function" && Hmc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, Gmc = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, Ze_ = new b1t();
    }
  });
function Je_(t) {
  const e = t.trim();
  if (!e) return D("glassFileTreeNewEmpty", "Name cannot be empty");
  if (e === "." || e === "..") return D("glassFileTreeNewDot", "Invalid name");
  if (e.includes("/") || e.includes("\\")) return D("glassFileTreeNewSep", "Name cannot contain path separators");
}
function CSC(t) {
  const e = dg(t.activeWorkspace, J_),
    n = dg(t.activeWorkspace, mPt),
    i = e.getWorkspace().folders,
    r = NFn(t),
    s = i.some(o => Xc(o.uri, r));
  return i.length > 1 && s ? {
    rootChoices: i.map(a => ({
      uri: a.uri,
      label: a.name,
      description: n.getUriLabel(a.uri)
    })),
    defaultTargetDir: r,
    defaultTargetLabel: n.getUriLabel(r)
  } : {
    defaultTargetDir: r,
    defaultTargetLabel: n.getUriLabel(r)
  };
}
async function TSC(t, e) {
  const {
      folder: n,
      targetDir: i,
      name: r
    } = e,
    s = Umc(t.activeWorkspace);
  try {
    if (dg(t.activeWorkspace, gT).isReadonly(i)) return {
      kind: "readonly"
    };
    const a = js(i, r);
    return (await dg(t.activeWorkspace, a_).exists(a)) ? {
      kind: "exists"
    } : (await LFn(s, [new uB(void 0, a, {
      folder: n
    })], {
      undo: n ? D("glassFileTreeCreateFolderUndo", "New folder {0}", r) : D("glassFileTreeCreateFileUndo", "New {0}", r),
      progress: n ? D("glassFileTreeCreatingFolder", "Creating folder\u2026") : D("glassFileTreeCreatingFile", "Creating file\u2026")
    }), n || dg(t.editorPanelWorkspace, dh).activateFileTab({
      uriString: a.toString()
    }), {
      kind: "created",
      resource: a
    });
  } catch (o) {
    return {
      kind: "error",
      message: sg(o)
    };
  }
}
function h5s(t) {
  const e = t.uri.scheme;
  return e === Mt.file || e === Mt.vscodeRemote;
}
function et_(t) {
  if (!h5s(t)) return !0;
  const e = NFn(t);
  return !dg(t.activeWorkspace, a_).hasProvider(e);
}
function tt_(t, e, n) {
  return e.get(Nw).openModal("create-file-tree-item", {
    folder: n,
    context: t
  }), Promise.resolve();
}
function ESC(t, e) {
  return tt_(t, e, !1);
}
function ISC(t, e) {
  return tt_(t, e, !0);
}
var qmc = L({
  "glass-file-tree-create.js"() {
    "use strict";

    E(), bi(), Yi(), Rr(), Wj(), Lt(), vv(), Sd(), ZI(), WO(), kce(), ytn(), dx(), fPt();
  }
});
import { c as nt_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as xSC, useState as p5s } from "./react-runtime/react/esm-index-production.js";
import { jsx as Vme, jsxs as OFn, Fragment as ASC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RSC(t) {
  const e = nt_(17),
    {
      open: n,
      folder: i,
      context: r,
      onClose: s
    } = t;
  let o;
  e[0] !== i ? (o = i ? D("glassFileTreeCreateFolder", "New Folder") : D("glassFileTreeCreateFile", "New File"), e[0] = i, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== s ? (l = p => {
    p || s();
  }, e[2] = s, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = Vme(xr.Close, {}), e[4] = c) : c = e[4];
  let u;
  e[5] !== a ? (u = Vme(xr.Header, {
    title: a,
    children: c
  }), e[5] = a, e[6] = u) : u = e[6];
  let d;
  e[7] !== r || e[8] !== i || e[9] !== s || e[10] !== n ? (d = n && r ? Vme(PSC, {
    context: r,
    folder: i,
    onClose: s
  }, `${i ? "folder" : "file"}:${r.uri.toString()}`) : null, e[7] = r, e[8] = i, e[9] = s, e[10] = n, e[11] = d) : d = e[11];
  let h;
  return e[12] !== n || e[13] !== l || e[14] !== u || e[15] !== d ? (h = OFn(xr, {
    closeOnOutsidePress: !1,
    onOpenChange: l,
    open: n,
    size: "sm",
    children: [u, d]
  }), e[12] = n, e[13] = l, e[14] = u, e[15] = d, e[16] = h) : h = e[16], h;
}
function PSC(t) {
  const e = nt_(57),
    {
      context: n,
      folder: i,
      onClose: r
    } = t;
  let s;
  e[0] !== n ? (s = CSC(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s,
    a = o.rootChoices,
    [l, c] = p5s("");
  let u;
  e[2] !== o.defaultTargetDir ? (u = () => o.defaultTargetDir.toString(), e[2] = o.defaultTargetDir, e[3] = u) : u = e[3];
  const [d, h] = p5s(u),
    [p, f] = p5s(void 0),
    [g, _] = p5s(!1),
    b = xSC(!1);
  let y;
  e[4] !== a || e[5] !== d ? (y = a?.find(ae => ae.uri.toString() === d), e[4] = a, e[5] = d, e[6] = y) : y = e[6];
  const k = y?.uri ?? o.defaultTargetDir;
  let w;
  e[7] !== l ? (w = l.trim(), e[7] = l, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e[9] !== l || e[10] !== T.length ? (I = T.length > 0 ? Je_(l) : void 0, e[9] = l, e[10] = T.length, e[11] = I) : I = e[11];
  const A = I,
    P = p ?? A,
    M = T.length > 0 && A === void 0 && !g;
  let N;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (N = ae => {
    c(ae.target.value), f(void 0);
  }, e[12] = N) : N = e[12];
  const O = N;
  let U;
  e[13] !== n || e[14] !== i || e[15] !== l || e[16] !== r || e[17] !== k ? (U = async () => {
    if (b.current) return;
    const ae = l.trim(),
      de = Je_(ae);
    if (de !== void 0) {
      f(de);
      return;
    }
    b.current = !0, _(!0), f(void 0);
    const ue = await TSC(n, {
      folder: i,
      targetDir: k,
      name: ae
    });
    if (ue.kind === "created") {
      r();
      return;
    }
    b.current = !1, _(!1), ue.kind === "exists" ? f(D("glassFileTreeCreateExists", "A file or folder '{0}' already exists at this location.", ae)) : ue.kind === "readonly" ? f(D("glassFileTreeCreateReadonly", "Parent folder is read-only.")) : f(ue.message);
  }, e[13] = n, e[14] = i, e[15] = l, e[16] = r, e[17] = k, e[18] = U) : U = e[18];
  const j = U;
  let $;
  e[19] !== M || e[20] !== j ? ($ = ae => {
    ae.key === "Enter" && M && (ae.preventDefault(), j());
  }, e[19] = M, e[20] = j, e[21] = $) : $ = e[21];
  const H = $,
    W = P !== void 0 ? !0 : void 0;
  let z;
  e[22] !== i ? (z = i ? D("glassFileTreeCreateFolderNameLabel", "Folder name") : D("glassFileTreeCreateFileNameLabel", "File name"), e[22] = i, e[23] = z) : z = e[23];
  let K;
  e[24] !== i ? (K = i ? D("glassFileTreeCreateFolderNamePlaceholder", "Folder name") : D("glassFileTreeCreateFileNamePlaceholder", "File name"), e[24] = i, e[25] = K) : K = e[25];
  let G;
  e[26] !== H || e[27] !== l || e[28] !== z || e[29] !== K || e[30] !== W ? (G = Vme(ww, {
    "aria-invalid": W,
    "aria-label": z,
    autoFocus: !0,
    onChange: O,
    onKeyDown: H,
    placeholder: K,
    spellCheck: !1,
    value: l
  }), e[26] = H, e[27] = l, e[28] = z, e[29] = K, e[30] = W, e[31] = G) : G = e[31];
  let Y;
  e[32] !== o.defaultTargetLabel || e[33] !== a || e[34] !== d ? (Y = a ? OFn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
    children: [Vme(Jt, {
      as: "span",
      color: "secondary",
      size: "sm",
      children: D("glassFileTreeCreateLocationLabel", "Location")
    }), Vme(a9a, {
      "aria-label": D("glassFileTreeSelectWorkspaceRoot", "Select workspace folder"),
      leading: Vme($t, {
        name: "folder"
      }),
      onValueChange: ae => {
        ae !== null && h(ae);
      },
      options: a.map(MSC),
      placeholder: D("glassFileTreeSearchFolders", "Search folders\u2026"),
      value: d,
      width: 240
    })]
  }) : OFn("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    "aria-label": D("glassFileTreeCreateInRoot", "Create in {0}", o.defaultTargetLabel),
    children: [Vme(Jt, {
      as: "span",
      color: "tertiary",
      size: "sm",
      children: D("glassFileTreeCreateInLabel", "Create in")
    }), Vme("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
      children: Vme(Jt, {
        as: "span",
        color: "tertiary",
        size: "sm",
        title: o.defaultTargetLabel,
        truncate: "start",
        children: o.defaultTargetLabel
      })
    })]
  }), e[32] = o.defaultTargetLabel, e[33] = a, e[34] = d, e[35] = Y) : Y = e[35];
  let Q;
  e[36] !== P ? (Q = P !== void 0 ? Vme(Jt, {
    as: "p",
    color: "red",
    size: "sm",
    children: P
  }) : null, e[36] = P, e[37] = Q) : Q = e[37];
  let X;
  e[38] !== G || e[39] !== Y || e[40] !== Q ? (X = Vme(xr.Content, {
    children: OFn("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
      children: [G, Y, Q]
    })
  }), e[38] = G, e[39] = Y, e[40] = Q, e[41] = X) : X = e[41];
  let ee;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (ee = D("glassFileTreeCreateCancel", "Cancel"), e[42] = ee) : ee = e[42];
  let te;
  e[43] !== r ? (te = Vme(Fn, {
    onClick: r,
    variant: "text",
    children: ee
  }), e[43] = r, e[44] = te) : te = e[44];
  const ie = !M;
  let re;
  e[45] !== j ? (re = () => void j(), e[45] = j, e[46] = re) : re = e[46];
  let se;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (se = D("glassFileTreeCreateConfirm", "Create"), e[47] = se) : se = e[47];
  let oe;
  e[48] !== ie || e[49] !== re ? (oe = Vme(Fn, {
    disabled: ie,
    onClick: re,
    variant: "primary",
    children: se
  }), e[48] = ie, e[49] = re, e[50] = oe) : oe = e[50];
  let le;
  e[51] !== te || e[52] !== oe ? (le = OFn(xr.Footer, {
    children: [te, oe]
  }), e[51] = te, e[52] = oe, e[53] = le) : le = e[53];
  let ce;
  return e[54] !== X || e[55] !== le ? (ce = OFn(ASC, {
    children: [X, le]
  }), e[54] = X, e[55] = le, e[56] = ce) : ce = e[56], ce;
}
function MSC(t) {
  return {
    description: t.description,
    label: t.label,
    leading: Vme($t, {
      name: "folder"
    }),
    value: t.uri.toString()
  };
}
var DSC = L({
  "file-tree-create-modal.react.js"() {
    "use strict";

    E(), Rt(), Lt(), qmc();
  }
});
import { c as NSC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as LSC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Z$, Fragment as zmc, jsxs as Stn } from "./react-runtime/react/esm-jsx-runtime-production.js";