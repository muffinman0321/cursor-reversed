function wVC(t, e) {
  const n = pNo(Dkc(t), e);
  if (n === void 0) return;
  const i = [n.rootLabel, ...n.relativeSegments],
    r = [];
  let s = "";
  for (const o of i) s = s ? `${s}/${o}` : o, r.push({
    key: s,
    label: o
  });
  return r;
}
function CVC(t, e) {
  let n = t;
  for (let i = 0; i < e; i++) n = Dc(n);
  return n;
}
var Nkc = L({
    "file-tab-agent-store-breadcrumbs.js"() {
      "use strict";

      E(), _a(), Rr(), Sn();
    }
  }),
  m3e,
  fnn = L({
    "file-tree-row-density.js"() {
      "use strict";

      E(), Rt(), m3e = Object.freeze({
        rowHeightPx: V6a,
        animateFolderToggles: !0
      });
    }
  });
import { c as TVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as J9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lkc(t) {
  const e = TVC(13),
    {
      open: n,
      onOpenChange: i,
      sections: r,
      context: s,
      onSelectEntry: o
    } = t;
  let a;
  if (e[0] !== s || e[1] !== o || e[2] !== r) {
    let u;
    e[4] !== s || e[5] !== o ? (u = d => J9s(vl.Section, {
      children: d.map(h => J9s(vl.Item, {
        disabled: s ? cXe(h, s) : !1,
        onSelect: () => o(h),
        children: h.kind === "handler" || h.kind === "nativeCommand" ? h.label : null
      }, h.id))
    }, d.map(EVC).join("\0")), e[4] = s, e[5] = o, e[6] = u) : u = e[6], a = r.map(u), e[0] = s, e[1] = o, e[2] = r, e[3] = a;
  } else a = e[3];
  let l;
  e[7] !== a ? (l = J9s(vl.Content, {
    "aria-label": "File tree actions",
    maxHeight: "100dvh",
    children: a
  }), e[7] = a, e[8] = l) : l = e[8];
  let c;
  return e[9] !== i || e[10] !== n || e[11] !== l ? (c = J9s(vl, {
    onOpenChange: i,
    open: n,
    children: l
  }), e[9] = i, e[10] = n, e[11] = l, e[12] = c) : c = e[12], c;
}
function EVC(t) {
  return t.id;
}
var Okc = L({
  "file-tree-panel-context-menu.react.js"() {
    "use strict";

    E(), Rt(), uXe();
  }
});
import { c as IVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Fkc } from "./react-runtime/react/esm-index-production.js";
import { jsx as dXe, jsxs as Bkc, Fragment as xVC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AVC(t, e, n, i) {
  let r;
  try {
    r = st.parse(n);
  } catch {
    return;
  }
  for (const h of e.getWorkspace().folders) {
    const p = r.scheme === Mt.git ? r.with({
        scheme: h.uri.scheme,
        authority: h.uri.authority,
        query: null,
        fragment: null
      }) : r,
      f = hD(h.uri, p);
    if (!f || f.startsWith("..")) continue;
    const g = f.replace(/\\/g, "/");
    if (!g || g.endsWith("/")) return;
    const _ = g.split("/").filter(Boolean);
    return _.length === 0 ? void 0 : {
      rootUri: h.uri,
      relativeSegments: _,
      prefixSegmentCount: Math.max(0, i - _.length)
    };
  }
  if (r.scheme === Mt.git || !t.hasProvider(r)) return;
  const s = hve(Dkc(n));
  if (s) {
    const h = s.relativePath.length === 0 ? [] : s.relativePath.split("/").filter(Boolean);
    return {
      rootUri: CVC(r, h.length),
      relativeSegments: h,
      prefixSegmentCount: 1
    };
  }
  const o = r.path.replace(/\\/g, "/");
  if (!o || o === "/" || o.endsWith("/") || o.split("/").filter(Boolean).length === 0) return;
  const l = st.file(DMo(UOe(r))),
    c = r.with({
      path: l.path
    }),
    u = hD(c, r);
  if (!u || u.startsWith("..")) return;
  const d = u.replace(/\\/g, "/").split("/").filter(Boolean);
  if (d.length !== 0) return {
    rootUri: c,
    relativeSegments: d,
    prefixSegmentCount: Math.max(0, i - d.length)
  };
}
function RVC(t) {
  const e = IVC(74),
    {
      currentFilePath: n,
      segments: i,
      workspaceName: r,
      onOpenFile: s,
      browseOnly: o
    } = t,
    a = o === void 0 ? !1 : o,
    {
      workspace: l,
      resolvedAgentReference: c
    } = _f(),
    u = c.header.id,
    d = ji(l, J_),
    h = ji(l, a_),
    p = ji(l, bL),
    f = Qe(iu),
    g = Qe(Jp);
  let _;
  if (e[0] !== p) {
    e: {
      const _e = p.getValue()?.files?.exclude;
      if (_e && Object.keys(_e).length > 0) {
        _ = ACe(_e);
        break e;
      }
      _ = void 0;
    }
    e[0] = p, e[1] = _;
  } else _ = e[1];
  const b = _,
    y = cNs(h);
  let S;
  e[2] !== n || e[3] !== h || e[4] !== i.length || e[5] !== d ? (S = AVC(h, d, n, i.length), e[2] = n, e[3] = h, e[4] = i.length, e[5] = d, e[6] = S) : S = e[6];
  const k = S;
  let w;
  e[7] !== n ? (w = () => ({
    filePath: n,
    segmentIndex: null
  }), e[7] = n, e[8] = w) : w = e[8];
  const [T, I] = Fkc(w),
    A = T.filePath === n ? T.segmentIndex : null;
  let P;
  if (e[9] !== A || e[10] !== k) {
    e: {
      if (!k || A === null) {
        P = void 0;
        break e;
      }
      if (A < k.prefixSegmentCount) {
        let Re;
        e[12] !== k.rootUri ? (Re = {
          directoryUri: k.rootUri
        }, e[12] = k.rootUri, e[13] = Re) : Re = e[13], P = Re;
        break e;
      }
      const ge = A - k.prefixSegmentCount;
      if (ge < 0 || ge >= k.relativeSegments.length) {
        P = void 0;
        break e;
      }
      const _e = k.relativeSegments.slice(0, ge),
        Ee = k.relativeSegments[ge];
      if (!Ee) {
        P = void 0;
        break e;
      }
      const ye = ge === k.relativeSegments.length - 1,
        Te = _e.length ? js(k.rootUri, _e.join("/")) : k.rootUri,
        Ce = `${Ee}${ye ? "" : "/"}`;
      let De;
      e[14] !== Te || e[15] !== Ce ? (De = {
        directoryUri: Te,
        activeTreePath: Ce
      }, e[14] = Te, e[15] = Ce, e[16] = De) : De = e[16], P = De;
    }
    e[9] = A, e[10] = k, e[11] = P;
  } else P = e[11];
  const M = P;
  let N;
  e[17] !== M?.directoryUri ? (N = M?.directoryUri.toString(), e[17] = M?.directoryUri, e[18] = N) : N = e[18];
  const O = N;
  let U;
  e[19] !== k?.rootUri ? (U = k?.rootUri.toString(), e[19] = k?.rootUri, e[20] = U) : U = e[20];
  const j = U;
  let $;
  e: {
    if (!O || !j) {
      $ = void 0;
      break e;
    }
    let ge;
    e[21] !== h || e[22] !== b || e[23] !== O || e[24] !== j ? (ge = new Wy_(h, st.parse(O), st.parse(j), b), e[21] = h, e[22] = b, e[23] = O, e[24] = j, e[25] = ge) : ge = e[25], $ = ge;
  }
  const H = $;
  let W;
  e[26] !== n ? (W = (ge, _e) => {
    I(Ee => _e ? Ee.filePath === n && Ee.segmentIndex === ge ? Ee : {
      filePath: n,
      segmentIndex: ge
    } : Ee.filePath !== n || Ee.segmentIndex !== ge ? Ee : {
      filePath: n,
      segmentIndex: null
    });
  }, e[26] = n, e[27] = W) : W = e[27];
  const z = W;
  let K;
  e[28] !== n || e[29] !== s || e[30] !== H ? (K = ge => {
    if (!H) return;
    const _e = H.resolveUriFromPath(ge);
    _e && (I({
      filePath: n,
      segmentIndex: null
    }), s(_e));
  }, e[28] = n, e[29] = s, e[30] = H, e[31] = K) : K = e[31];
  const G = K,
    [Y, Q] = Fkc(null),
    [X, ee] = Fkc(null);
  let te;
  e: {
    if (!X) {
      let _e;
      e[32] === Symbol.for("react.memo_cache_sentinel") ? (_e = [], e[32] = _e) : _e = e[32], te = _e;
      break e;
    }
    let ge;
    e[33] !== X ? (ge = wkc(kkc(X)), e[33] = X, e[34] = ge) : ge = e[34], te = ge;
  }
  const ie = te;
  let re;
  e[35] !== k ? (re = ge => {
    if (!k) return;
    const _e = ge - k.prefixSegmentCount;
    if (_e < 0) return k.rootUri;
    const Ee = k.relativeSegments.slice(0, _e + 1);
    return js(k.rootUri, Ee.join("/"));
  }, e[35] = k, e[36] = re) : re = e[36];
  const se = re;
  let oe;
  e[37] !== se || e[38] !== i.length || e[39] !== l ? (oe = (ge, _e) => {
    ge.preventDefault(), ge.stopPropagation();
    const Ee = se(_e);
    if (!Ee) return;
    const ye = _e === i.length - 1;
    ee({
      uri: Ee,
      uris: [Ee],
      isDirectory: !ye,
      activeWorkspace: l,
      editorPanelWorkspace: l
    }), Q({
      x: ge.clientX,
      y: ge.clientY
    });
  }, e[37] = se, e[38] = i.length, e[39] = l, e[40] = oe) : oe = e[40];
  const le = oe;
  let ce;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (ce = ge => {
    ge || Q(null);
  }, e[41] = ce) : ce = e[41];
  const ae = ce;
  let de;
  e[42] !== f || e[43] !== X || e[44] !== u || e[45] !== g ? (de = ge => {
    ge.kind !== "separator" && X && (cXe(ge, X) || (Q(null), ee(null), mnn(ge, X, f, g, u)));
  }, e[42] = f, e[43] = X, e[44] = u, e[45] = g, e[46] = de) : de = e[46];
  const ue = de;
  if (i.length === 0) {
    if (!r) return null;
    let ge;
    return e[47] !== r ? (ge = dXe("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-19aaqeu glass-1e87vwu",
      children: dXe("span", {
        children: r
      })
    }), e[47] = r, e[48] = ge) : ge = e[48], ge;
  }
  let pe;
  if (e[49] !== a || e[50] !== G || e[51] !== le || e[52] !== z || e[53] !== M || e[54] !== A || e[55] !== i || e[56] !== H) {
    let ge;
    e[58] !== a || e[59] !== G || e[60] !== le || e[61] !== z || e[62] !== M || e[63] !== A || e[64] !== H ? (ge = (_e, Ee) => {
      const ye = A === Ee;
      return Bkc("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-19aaqeu glass-1e87vwu",
        children: [Ee > 0 && dXe("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-1e4uaio glass-2lah0s glass-dj266r glass-1ldx8e glass-at24cr glass-1swdo50",
          children: dXe($t, {
            name: "chevron-right",
            size: 10
          })
        }), Bkc(fR.Root, {
          onOpenChange: Te => {
            z(Ee, Te);
          },
          open: ye,
          children: [dXe(fR.Trigger, {
            render: dXe("button", {
              "data-open": ye ? !0 : void 0,
              onContextMenu: a ? void 0 : Te => le(Te, Ee),
              type: "button",
              ...{
                0: {
                  className: "glass-3nfvp2 glass-6s0dn4 glass-1717udv glass-1ghz6dp glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-1bl94mz glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1qlqyl8 glass-15bjb6t glass-4gjf66 glass-1heor9g glass-7gh5u8 glass-uxw1ft glass-1ypdohk glass-4xl6zf glass-9v5kkp glass-1725o6r glass-13iak60"
                },
                1: {
                  className: "glass-3nfvp2 glass-6s0dn4 glass-1717udv glass-1ghz6dp glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-1bl94mz glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1qlqyl8 glass-15bjb6t glass-4gjf66 glass-1heor9g glass-7gh5u8 glass-uxw1ft glass-1ypdohk glass-4xl6zf glass-9v5kkp glass-1725o6r glass-13iak60 glass-ujl8zx glass-1ix3cnw glass-rys4gj"
                }
              }[!!ye << 0],
              children: _e.label
            })
          }), dXe(fR.Popup, {
            "aria-label": `Files near ${_e.label}`,
            offset: 4,
            placement: "bottom-start",
            surfaceStyle: fht.treePopupSurface,
            children: H && M ? dXe(XHr, {
              ariaLabel: `Files near ${_e.label}`,
              activeFilePath: M.activeTreePath,
              activeFileRevealOffsetRows: 2,
              animateFolderToggles: m3e.animateFolderToggles,
              expandedPath: M.activeTreePath,
              focusActiveFileOnReveal: !1,
              onFileClick: G,
              resolver: H,
              rowHeightPx: m3e.rowHeightPx,
              stylexStyles: Hy_,
              tone: "muted"
            }) : dXe("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-17ak5pl glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-h8yej3",
              children: "No sibling files available"
            })
          })]
        })]
      }, _e.key);
    }, e[58] = a, e[59] = G, e[60] = le, e[61] = z, e[62] = M, e[63] = A, e[64] = H, e[65] = ge) : ge = e[65], pe = i.map(ge), e[49] = a, e[50] = G, e[51] = le, e[52] = z, e[53] = M, e[54] = A, e[55] = i, e[56] = H, e[57] = pe;
  } else pe = e[57];
  const me = X ?? void 0;
  let fe;
  e[66] !== Y || e[67] !== ie || e[68] !== ue || e[69] !== me ? (fe = dXe(Lkc, {
    context: me,
    onOpenChange: ae,
    onSelectEntry: ue,
    open: Y,
    sections: ie
  }), e[66] = Y, e[67] = ie, e[68] = ue, e[69] = me, e[70] = fe) : fe = e[70];
  let be;
  return e[71] !== pe || e[72] !== fe ? (be = Bkc(xVC, {
    children: [pe, fe]
  }), e[71] = pe, e[72] = fe, e[73] = be) : be = e[73], be;
}
var fht,
  Hy_,
  Wy_,
  PVC = L({
    "file-tab-header-breadcrumbs.react.js"() {
      "use strict";

      E(), _a(), Rt(), JR(), WB(), Yi(), Rr(), Sn(), vv(), Sd(), gv(), fnn(), uNs(), Yn(), Dp(), KO(), uXe(), Xg(), Nkc(), Okc(), fht = {
        treePopupSurface: {
          kB7OPa: "glass-9f619",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzqmXN: "glass-ezivpi",
          k7Eaqz: "glass-17upfok",
          ks0D6T: "glass-1lr1uin",
          kskxy: "glass-10vn2fr",
          kAzted: "glass-2lwn1j",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kWkggS: "glass-1ua6jya",
          $$css: !0
        },
        treePopupFileTreeRoot: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          kAzted: "glass-2lwn1j",
          kskxy: "glass-mz0i5r",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        },
        treePopupFileTreeScroll: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        treePopupFileTreeSpacer: {
          kLKAdn: "glass-f6zju3",
          kpe85a: "glass-g31tg3",
          kGO01o: "glass-cnij5n",
          kE3dHu: "glass-43mhey",
          $$css: !0
        },
        treePopupFileTreeSticky: {
          kbCHJM: "glass-6qt6f",
          kCIrl2: "glass-7zl9wm",
          $$css: !0
        },
        treePopupFileTreeEmpty: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        treePopupFileTreeLoading: {
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      }, Hy_ = {
        root: fht.treePopupFileTreeRoot,
        scrollViewport: fht.treePopupFileTreeScroll,
        scrollContent: fht.treePopupFileTreeScroll,
        spacerContainer: fht.treePopupFileTreeSpacer,
        stickyContainer: fht.treePopupFileTreeSticky,
        empty: fht.treePopupFileTreeEmpty,
        loading: fht.treePopupFileTreeLoading
      }, Wy_ = class {
        constructor(t, e, n, i) {
          this._pathToUri = new Map(), this._fileService = t, this._directoryUri = e, this._rootUri = n, this._filesExclude = i;
        }
        resolveUriFromPath(t) {
          return this._pathToUri.get(t);
        }
        async getChildren(t) {
          const e = t === null ? this._directoryUri : this._pathToUri.get(t);
          if (!e) return [];
          const i = (await this._fileService.resolve(e, {
              resolveMetadata: !1
            })).children ?? [],
            r = new Set(i.map(l => l.name)),
            s = this._filesExclude ? i.filter(l => {
              const c = hD(this._rootUri, l.resource);
              return c ? !this._filesExclude(c, l.name, u => r.has(u)) : !0;
            }) : i,
            o = t ?? "",
            a = s.map(l => {
              const c = l.name,
                u = `${o}${c}${l.isDirectory ? "/" : ""}`;
              return this._pathToUri.set(u, l.resource), {
                name: c,
                path: u,
                isDirectory: l.isDirectory
              };
            });
          return a.sort((l, c) => l.isDirectory !== c.isDirectory ? l.isDirectory ? -1 : 1 : l.name.localeCompare(c.name)), a;
        }
      };
    }
  });
import { c as MVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Gy_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eBs(t) {
  const e = MVC(10),
    {
      ariaLabel: n,
      items: i,
      value: r,
      onChange: s
    } = t;
  let o;
  e[0] !== i || e[1] !== s ? (o = c => {
    const u = i.find(d => d.value === c);
    u && s(u.value);
  }, e[0] = i, e[1] = s, e[2] = o) : o = e[2];
  let a;
  e[3] !== i ? (a = i.map(DVC), e[3] = i, e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== o || e[7] !== a || e[8] !== r ? (l = Gy_(X2e, {
    "aria-label": n,
    onValueChange: o,
    size: "md",
    value: r,
    variant: "compact",
    children: a
  }), e[5] = n, e[6] = o, e[7] = a, e[8] = r, e[9] = l) : l = e[9], l;
}
function DVC(t) {
  return Gy_(X2e.Item, {
    "aria-label": t.ariaLabel,
    value: t.value,
    children: t.label
  }, t.value);
}
var NVC = L({
  "file-tab-header-mode-switcher.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as LVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as OVC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FVC(t) {
  const e = LVC(5),
    {
      currentFilePath: n
    } = t,
    {
      workspace: i
    } = _f(),
    r = ji(i, _n);
  let s;
  e[0] !== r ? (s = IMv(r), e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = hJt(n)?.fsPath;
  let l;
  return e[2] !== a || e[3] !== o ? (l = OVC(xMv, {
    filePath: a,
    services: o,
    surface: "glass"
  }), e[2] = a, e[3] = o, e[4] = l) : l = e[4], l;
}
var BVC = L({
  "file-tab-skill-publish-menu.react.js"() {
    "use strict";

    E(), kt(), LMv(), mJt(), Yn(), Xg();
  }
});
function UVC(t) {
  if (t.ownerAgentId === t.editorPanelAgentId) return t.computeWorkspaceTreePath(t.uri);
}
function jVC(t) {
  return `${t}/`;
}
var $VC = L({
  "glass-folder-reveal.js"() {
    "use strict";

    E();
  }
});
import { c as HVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ukc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pji(t) {
  const e = HVC(10),
    {
      icon: n,
      label: i,
      disabled: r,
      onClick: s
    } = t;
  let o;
  e[0] !== i ? (o = Ukc(to, {
    title: i
  }), e[0] = i, e[1] = o) : o = e[1];
  let a;
  e[2] !== r || e[3] !== n || e[4] !== i || e[5] !== s ? (a = Ukc(co, {
    "aria-label": i,
    icon: n,
    disabled: r,
    onClick: s,
    size: "sm",
    iconSize: qy_,
    variant: "text",
    tone: "tertiary"
  }), e[2] = r, e[3] = n, e[4] = i, e[5] = s, e[6] = a) : a = e[6];
  let l;
  return e[7] !== o || e[8] !== a ? (l = Ukc(Cs, {
    content: o,
    placement: "bottom",
    children: a
  }), e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
var qy_,
  zy_ = L({
    "file-tree-action-icon-button.react.js"() {
      "use strict";

      E(), Rt(), qy_ = "var(--cursor-spacing-3-25)";
    }
  });
import { c as WVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Vy_, jsxs as GVC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tBs() {
  const t = WVC(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = GVC("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-17ak5pl glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-h8yej3 glass-dt5ytf glass-ehausa glass-1qafhyn",
    "aria-label": jkc,
    "aria-live": "polite",
    role: "status",
    children: [Vy_(Ig, {
      indeterminate: !0,
      variant: "ring"
    }), Vy_(Jt, {
      color: "tertiary",
      size: "sm",
      children: jkc
    })]
  }), t[0] = e) : e = t[0], e;
}
var jkc,
  Ky_ = L({
    "file-tree-loading-placeholder.react.js"() {
      "use strict";

      E(), Rt(), Lt(), jkc = D("glass.fileTree.loadingFiles", "Loading files");
    }
  });
import { c as qVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as zVC } from "./react-runtime/react/esm-index-production.js";
function VVC(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (i === void 0 || r === void 0 || i.name !== r.name || i.uri.toString() !== r.uri.toString()) return !1;
  }
  return !0;
}
function Yy_(t, e, n) {
  if (!e) return $kc;
  const i = e.getWorkspace(),
    r = Object.freeze(i.folders.map(l => Object.freeze({
      name: l.name,
      uri: l.uri
    }))),
    s = VVC(t.folders, r) ? t.folders : r,
    a = n?.getWorkspaceLabel(i, {
      verbose: Fna.SHORT
    }).trim() || (s.length === 1 ? s[0]?.name ?? "" : s.length > 1 ? "Workspace" : "");
  return t.title === a && t.folders === s ? t : Object.freeze({
    folders: s,
    title: a
  });
}
function KVC({
  workspaceContextService: t,
  labelService: e
}) {
  let n = Yy_($kc, t, e);
  const i = new Set();
  let r;
  const s = () => {
      const a = Yy_(n, t, e);
      if (a !== n) {
        n = a;
        for (const l of [...i]) l.notify();
      }
    },
    o = () => {
      if (!t) return;
      const a = t.onDidChangeWorkspaceName(s),
        l = t.onDidChangeWorkspaceFolders(s);
      r = () => {
        a.dispose(), l.dispose();
      }, s();
    };
  return {
    getSnapshot: () => n,
    subscribe: a => {
      const l = {
        notify: a
      };
      i.add(l), i.size === 1 && o();
      let c = !0;
      return () => {
        if (c && (c = !1, i.delete(l), i.size === 0)) {
          const u = r;
          r = void 0, u?.();
        }
      };
    }
  };
}
function Xy_(t, e) {
  const n = qVC(3);
  let i;
  n[0] !== e || n[1] !== t ? (i = KVC({
    workspaceContextService: t,
    labelService: e
  }), n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  return zVC(r.subscribe, r.getSnapshot);
}
function YVC(t, e) {
  const n = t.folders;
  let i;
  if (e) try {
    i = st.parse(e);
  } catch {}
  let r, s;
  if (i) {
    const c = n.length > 1;
    for (const u of n) {
      if (!t2(i, u.uri)) continue;
      r = u;
      const d = hD(u.uri, i);
      if (d) {
        const h = d.replace(/\\/g, "/");
        s = c ? `${u.name}/${h}` : h;
      }
      break;
    }
  }
  const o = n.length === 1 ? n[0]?.uri : void 0,
    a = n.length > 1 ? new Set(n.map(c => `${c.name}/`)) : Zy_,
    l = r && i ? Dc(i) : void 0;
  return {
    acceptExternalDrops: n.length > 0 && n.every(c => c.uri.scheme === Mt.file),
    canDropIntoWorkspaceRoot: o !== void 0,
    currentFileDirectoryUri: l && r && t2(l, r.uri) ? l : void 0,
    defaultCreateDirectoryUri: r?.uri ?? n[0]?.uri,
    expandedPath: s,
    folderCount: n.length,
    folders: n,
    multiRootWorkspaceRootPaths: a,
    title: t.title,
    workspaceRootUri: o
  };
}
function XVC(t, e) {
  return !t || !e ? "/" : t.getSeparator(e.scheme, e.authority);
}
var Qy_,
  Zy_,
  $kc,
  Jy_ = L({
    "file-tree-workspace-layout.react.js"() {
      "use strict";

      E(), Yi(), Rr(), Sn(), ytn(), Qy_ = Object.freeze([]), Zy_ = new Set(), $kc = Object.freeze({
        folders: Qy_,
        title: ""
      });
    }
  });
import { c as QVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as ZVC } from "./react-runtime/react/esm-index-production.js";
function e1_({
  hasController: t,
  isFallbackWorkspaceLoading: e,
  isFileProviderReady: n,
  isTreeEmpty: i,
  isWorkspaceConnecting: r,
  isWorkspaceDisconnected: s,
  workspaceFolderCount: o
}) {
  return e ? mji : o === 0 ? r ? mji : nBs : t ? i && (r || !n && !s) ? mji : nBs : mji;
}
function JVC(t) {
  const e = QVC(21),
    {
      agentReference: n,
      agentWorkspace: i,
      controllerKey: r,
      enabled: s
    } = t;
  let o;
  e[0] !== n.header.id || e[1] !== i ? (o = {
    editorPanelAgentId: n.header.id,
    agentWorkspace: i
  }, e[0] = n.header.id, e[1] = i, e[2] = o) : o = e[2];
  const {
      activeWorkspace: a,
      activeWorkspaceContextService: l,
      isFallbackWorkspaceLoading: c
    } = U9s(o),
    u = Np(a, oXe),
    d = Np(a, a_),
    h = Np(a, mPt),
    p = Xy_(l, h);
  cNs(d);
  const {
    isWorkspaceConnecting: f,
    isWorkspaceDisconnected: g
  } = OBi(i, n);
  let _;
  e[3] !== u || e[4] !== r || e[5] !== s ? (_ = s ? u?.getController(r) : void 0, e[3] = u, e[4] = r, e[5] = s, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== b ? (y = A => b ? b.subscribe(A) : eKC, e[7] = b, e[8] = y) : y = e[8];
  const S = y;
  let k, w;
  e[9] !== b?.version ? (k = () => b?.version ?? 0, w = () => b?.version ?? 0, e[9] = b?.version, e[10] = k, e[11] = w) : (k = e[10], w = e[11]), ZVC(S, k, w);
  const T = !b || b.roots === void 0 || b.roots.length === 0;
  let I;
  if (e[12] !== d || e[13] !== b || e[14] !== s || e[15] !== c || e[16] !== T || e[17] !== f || e[18] !== g || e[19] !== p) {
    const A = d !== void 0 && p.folders.length > 0 && p.folders.every(P => d.hasProvider(P.uri));
    I = s ? e1_({
      hasController: b !== void 0,
      isFallbackWorkspaceLoading: c,
      isFileProviderReady: A,
      isTreeEmpty: T,
      isWorkspaceConnecting: f,
      isWorkspaceDisconnected: g,
      workspaceFolderCount: p.folders.length
    }) : nBs, e[12] = d, e[13] = b, e[14] = s, e[15] = c, e[16] = T, e[17] = f, e[18] = g, e[19] = p, e[20] = I;
  } else I = e[20];
  return I;
}
function eKC() {}
var mji,
  nBs,
  t1_ = L({
    "use-file-tree-load-state.react.js"() {
      "use strict";

      E(), vv(), uNs(), FBi(), Yn(), unn(), ytn(), j9s(), Jy_(), mji = Object.freeze({
        status: "loading"
      }), nBs = Object.freeze({
        status: "ready"
      });
    }
  });
import { useCallback as ght, useState as tKC } from "./react-runtime/react/esm-index-production.js";
function nKC({
  activeFileTreeService: t,
  activeWorkspace: e,
  agentWorkspace: n,
  workspaceLayout: i,
  controller: r,
  glassActiveAgentService: s,
  editorPanelAgentId: o,
  selectedPathsRef: a,
  canDragFileTreeItem: l
}) {
  const c = ght(w => {
      if (t) return w !== fji ? t.resolveUriFromPath(w) : i.workspaceRootUri;
    }, [t, i.workspaceRootUri]),
    u = ght((w, T, I, A) => {
      if (!t || !e) return;
      const P = t,
        M = c(T);
      if (!M) return;
      const N = a.current,
        O = N.length > 1 && N.includes(w) ? N.map(z => ({
          path: z,
          isDirectory: z === w ? I : z.endsWith("/")
        })) : [{
          path: w,
          isDirectory: I
        }],
        U = z => {
          const K = (z.isDirectory ? z.path.slice(0, -1) : z.path).split("/").pop();
          return K ? `${T}${K}${z.isDirectory ? "/" : ""}` : void 0;
        },
        j = [],
        $ = [];
      for (const z of O) {
        if (!l(z.path, z.isDirectory)) continue;
        const K = P.resolveUriFromPath(z.path);
        if (!K) continue;
        j.push(K);
        const G = U(z);
        G && $.push(G);
      }
      if (j.length === 0) return;
      s.setActiveAgentId(o);
      const H = {
          uri: M,
          uris: [M],
          isDirectory: !0,
          activeWorkspace: e,
          editorPanelWorkspace: n
        },
        W = async () => {
          if ($.length !== 0) {
            await P.refreshAll();
            for (const z of $) await r?.preloadPath(z);
          }
        };
      Q9s(H, async z => {
        await fkc(H, z, j, {
          move: !A
        });
      }).then(W);
    }, [t, e, n, l, r, o, s, c]),
    d = ght((w, T) => {
      if (!e) return;
      const I = c(T);
      if (!I) return;
      const A = new Set(),
        P = [];
      for (const N of Z2r(w)) {
        const O = N.resource;
        if (!O || O.scheme !== Mt.file && O.scheme !== Mt.vscodeRemote) continue;
        const U = O.toString();
        A.has(U) || (A.add(U), P.push(O));
      }
      if (P.length === 0) return;
      const M = {
        uri: I,
        uris: [I],
        isDirectory: !0,
        activeWorkspace: e,
        editorPanelWorkspace: n
      };
      s.setActiveAgentId(o), Q9s(M, N => gkc(M, N, P));
    }, [e, n, o, s, c]),
    h = i.acceptExternalDrops,
    p = i.canDropIntoWorkspaceRoot,
    [f, g] = tKC(!1),
    _ = ght((w, T) => {
      const I = h$r(w.target),
        A = I ? nbp(I) : null,
        P = A !== null && A.depth === 0 && !A.isDirectory;
      return !p || I && !P ? !1 : T ? l(T.payload.filePath, T.payload.isDirectory) && v$r(T.payload.filePath, fji, T.payload.isDirectory) : !0;
    }, [l, p]),
    {
      ref: b,
      isOver: y
    } = _2e({
      accept: Cwe,
      disabled: !p,
      acceptNativeTypes: h ? nbi : void 0,
      onDragEnter: ght((w, T) => {
        g(_(w, T));
      }, [_]),
      onDragOver: ght((w, T) => {
        const I = _(w, T);
        g(I), w.dataTransfer && (w.dataTransfer.dropEffect = g$r(w, I, T !== null));
      }, [_]),
      onDragLeave: ght(() => {
        g(!1);
      }, []),
      onDrop: ght((w, T) => {
        if (g(!1), !!_(w, T)) {
          if (T) {
            u(T.payload.filePath, fji, T.payload.isDirectory, ibi(w));
            return;
          }
          d(w, fji);
        }
      }, [d, u, _])
    }),
    S = ght(w => {
      b(w);
    }, [b]);
  return {
    handleMoveItem: u,
    handleExternalDrop: d,
    setRootDropElement: S,
    showRootDropTarget: y && f && p,
    acceptExternalDrops: h,
    canDropIntoWorkspaceRoot: p
  };
}
var fji,
  iKC = L({
    "use-file-tree-panel-dnd.js"() {
      "use strict";

      E(), Rt(), Yi(), dO(), uXe(), Zb_(), fji = "";
    }
  });
import { useEffect as rKC } from "./react-runtime/react/esm-index-production.js";
function n1_(t) {
  return t instanceof Element && MIr({
    element: t,
    includeContentEditable: !0
  });
}
function sKC(t, e) {
  const n = e.target;
  if (!(n instanceof Node) || n1_(n)) return !1;
  if (t.contains(n)) return !0;
  const i = t.ownerDocument.activeElement;
  return n1_(i) ? !1 : i instanceof Node && t.contains(i);
}
function oKC({
  treeSurfaceRef: t,
  surfaceReady: e,
  acceptExternalDrops: n,
  clipboardService: i,
  glassActiveAgentService: r,
  editorPanelAgentId: s,
  resolvePasteContext: o
}) {
  rKC(() => {
    const a = t.current,
      l = a?.ownerDocument.defaultView;
    if (!e || !a || !l) return;
    let c = 0;
    const u = d => {
      if (!(d instanceof ClipboardEvent) || d.defaultPrevented) return;
      const h = d.clipboardData?.files,
        p = n && h && h.length > 0 ? Vea(h) : void 0,
        f = (p?.length ?? 0) > 0;
      if (!sKC(a, d)) return;
      const g = ey_();
      (f || g) && d.preventDefault();
      const _ = ++c;
      (async () => {
        if (!f && !g && !(await i.hasResources()) || _ !== c) return;
        const b = await o();
        _ !== c || !b || (r.setActiveAgentId(s), _ === c && (await Q9s(b, y => ty_(b, y, p))));
      })();
    };
    return l.addEventListener("paste", u), () => {
      c += 1, l.removeEventListener("paste", u);
    };
  }, [n, i, s, r, o, e, t]);
}
var aKC = L({
  "use-file-tree-panel-paste.js"() {
    "use strict";

    E(), qn(), dO(), ny_(), uXe();
  }
});
import { c as lKC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as i1_, Fragment as cKC, jsxs as uKC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dKC(t) {
  const e = lKC(12),
    {
      activeFileTreeService: n,
      activeWorkspace: i,
      agentWorkspace: r,
      commandService: s,
      glassActiveAgentService: o,
      editorPanelAgentId: a
    } = t;
  let l;
  e[0] !== n || e[1] !== i || e[2] !== r ? (l = p => {
    if (!n || !i) return;
    const f = n.resolveUriFromPath(p);
    if (!f) return;
    const g = {
        uri: f,
        uris: [f],
        isDirectory: !0,
        activeWorkspace: i,
        editorPanelWorkspace: r
      },
      _ = Skc(g),
      b = y => _.find(S => S.kind === "handler" && S.id === y);
    return {
      context: g,
      createFile: b("createFile"),
      createFolder: b("createFolder")
    };
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== s || e[5] !== a || e[6] !== o || e[7] !== c ? (u = (p, f) => {
    const g = c(p),
      _ = g?.[f];
    !g || !_ || cXe(_, g.context) || mnn(_, g.context, s, o, a);
  }, e[4] = s, e[5] = a, e[6] = o, e[7] = c, e[8] = u) : u = e[8];
  const d = u;
  let h;
  return e[9] !== c || e[10] !== d ? (h = p => {
    const {
      node: f,
      isDirectory: g
    } = p;
    if (!g) return null;
    const _ = c(f.path);
    if (!_ || !_.createFile && !_.createFolder) return null;
    const b = f.segments[f.segments.length - 1] ?? f.path;
    return uKC(cKC, {
      children: [_.createFile ? i1_(pji, {
        icon: "file-plus",
        label: D("glassFileTreeCreateFileInFolderLabel", "New File in {0}", b),
        disabled: cXe(_.createFile, _.context),
        onClick: () => d(f.path, "createFile")
      }) : null, _.createFolder ? i1_(pji, {
        icon: "folder-plus",
        label: D("glassFileTreeCreateFolderInFolderLabel", "New Folder in {0}", b),
        disabled: cXe(_.createFolder, _.context),
        onClick: () => d(f.path, "createFolder")
      }) : null]
    });
  }, e[9] = c, e[10] = d, e[11] = h) : h = e[11], h;
}
var hKC = L({
  "use-file-tree-row-create-actions.react.js"() {
    "use strict";

    E(), Lt(), uXe(), zy_();
  }
});
import { useCallback as vK, useEffect as iBs, useImperativeHandle as pKC, useMemo as bMt, useRef as rBs, useState as sBs, useSyncExternalStore as mKC } from "./react-runtime/react/esm-index-production.js";
import { jsx as T7e, jsxs as oBs, Fragment as fKC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function r1_(t, e) {
  if (!t || !e || t.selection.selectedPaths.size === 0) return [];
  const n = new Map(t.getVisibleRows().map(r => [r.node.path, r])),
    i = [];
  for (const r of t.selection.selectedPaths) {
    if (typeof r != "string") continue;
    const s = e.resolveUriFromPath(r);
    if (!s) continue;
    const o = n.get(r);
    i.push({
      uri: s,
      isDirectory: o !== void 0 ? o.node.children !== void 0 : r.endsWith("/")
    });
  }
  return i;
}
function gKC(t, e) {
  const n = r1_(t, e);
  if (!(n.length !== 1 || !n[0].isDirectory)) return n[0].uri;
}