function aYw(t) {
  const e = Ren(43),
    {
      context: n,
      depth: i,
      entry: r,
      treePath: s
    } = t;
  let o;
  e[0] !== n.expandedPaths || e[1] !== r.kind || e[2] !== s ? (o = r.kind === "directory" && n.expandedPaths.has(s), e[0] = n.expandedPaths, e[1] = r.kind, e[2] = s, e[3] = o) : o = e[3];
  const a = o,
    l = n.selectedPath !== void 0 && s === n.selectedPath;
  let c;
  e[4] !== n.pendingExpansionPaths || e[5] !== s ? (c = n.pendingExpansionPaths?.has(s), e[4] = n.pendingExpansionPaths, e[5] = s, e[6] = c) : c = e[6];
  const u = c === !0,
    d = zBv(r.path);
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-c342km glass-ng3xce glass-1m7fhj7 glass-jbqb8w glass-qjnua1 glass-1wd3ewq glass-t0e3qv glass-dpxx8g glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-aatb59 glass-1qgsegg"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-c342km glass-ng3xce glass-1m7fhj7 glass-1wd3ewq glass-t0e3qv glass-dpxx8g glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-aatb59 glass-1qgsegg glass-flfp0o"
    }
  }, e[7] = h) : h = e[7];
  const p = h[!!l << 0],
    f = r.kind === "directory" ? a : void 0,
    g = i + 1,
    _ = l || void 0,
    b = r.kind === "directory" ? "" : void 0,
    y = d ? "" : void 0,
    S = u ? "" : void 0;
  let k;
  e[8] !== n || e[9] !== r || e[10] !== s ? (k = U => r.kind === "directory" ? n.toggleExpandedPath(s) : n.openPreview(r, U.detail), e[8] = n, e[9] = r, e[10] = s, e[11] = k) : k = e[11];
  let w;
  e[12] !== n || e[13] !== r ? (w = () => {
    r.kind === "file" && n.openPinned(r);
  }, e[12] = n, e[13] = r, e[14] = w) : w = e[14];
  const T = l ? n.selectedRowRef : void 0;
  let I;
  e[15] !== i ? (I = i > 0 ? _C("span", {
    className: "glass-2lah0s",
    style: {
      width: i * ebi
    }
  }) : null, e[15] = i, e[16] = I) : I = e[16];
  let A;
  e[17] !== r || e[18] !== u || e[19] !== a ? (A = _C("span", {
    className: "glass-1n2onr6 glass-78zum5 glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-6s0dn4 glass-l56j7k glass-b3r6kr glass-1e1y6u3 glass-1mh7f6w",
    children: r.kind !== "directory" ? _C(oYw, {
      file: r
    }) : u ? _C(Ig, {
      "aria-hidden": !0,
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }) : wdt(rYw, {
      children: [_C($t, {
        "aria-hidden": !0,
        color: "quaternary",
        name: a ? "folder-open" : "folder",
        rootStyle: lYe.folderGlyph,
        size: "base"
      }), _C($t, {
        "aria-hidden": !0,
        name: a ? "chevron-down" : "chevron-right",
        rootStyle: lYe.folderChevron,
        size: "base"
      })]
    })
  }), e[17] = r, e[18] = u, e[19] = a, e[20] = A) : A = e[20];
  const P = d ? "secondary" : void 0;
  let M;
  e[21] !== r.name || e[22] !== P ? (M = _C(Jt, {
    as: "span",
    color: P,
    "data-agent-store-row-label": "",
    rootStyle: lYe.treeName,
    size: "md",
    children: r.name
  }), e[21] = r.name, e[22] = P, e[23] = M) : M = e[23];
  let N;
  e[24] !== n.showModifiedTimes || e[25] !== r.kind || e[26] !== r.mtime ? (N = n.showModifiedTimes && (r.kind === "file" || r.mtime > 0) ? _C(Jt, {
    as: "span",
    color: "quaternary",
    rootStyle: dac.modified,
    size: "md",
    children: sYw(r.mtime)
  }) : null, e[24] = n.showModifiedTimes, e[25] = r.kind, e[26] = r.mtime, e[27] = N) : N = e[27];
  let O;
  return e[28] !== S || e[29] !== k || e[30] !== w || e[31] !== T || e[32] !== I || e[33] !== A || e[34] !== M || e[35] !== N || e[36] !== p || e[37] !== f || e[38] !== g || e[39] !== _ || e[40] !== b || e[41] !== y ? (O = _C("li", {
    role: "none",
    children: wdt("button", {
      ...p,
      "aria-expanded": f,
      "aria-level": g,
      "aria-selected": _,
      "data-agent-store-folder-row": b,
      "data-agent-store-ignored": y,
      "data-agent-store-loading": S,
      onClick: k,
      onDoubleClick: w,
      ref: T,
      role: "treeitem",
      type: "button",
      children: [I, A, M, N]
    })
  }), e[28] = S, e[29] = k, e[30] = w, e[31] = T, e[32] = I, e[33] = A, e[34] = M, e[35] = N, e[36] = p, e[37] = f, e[38] = g, e[39] = _, e[40] = b, e[41] = y, e[42] = O) : O = e[42], O;
}
function lYw(t) {
  const e = Ren(18),
    {
      context: n,
      depth: i,
      entry: r,
      pathPrefix: s,
      treePath: o
    } = t,
    a = r.kind === "directory" ? r.children : iNs;
  let l;
  e[0] !== n || e[1] !== o || e[2] !== a.kind ? (l = a.kind === "loaded" ? void 0 : n.childrenByTreePath?.get(o), e[0] = n, e[1] = o, e[2] = a.kind, e[3] = l) : l = e[3];
  const c = l,
    u = c === void 0 ? a : tYw(c);
  if (u.kind === "loaded") {
    let h;
    return e[4] !== u.entries || e[5] !== n || e[6] !== i || e[7] !== s ? (h = _C(f7v, {
      context: n,
      depth: i,
      entries: u.entries,
      pathPrefix: s
    }), e[4] = u.entries, e[5] = n, e[6] = i, e[7] = s, e[8] = h) : h = e[8], h;
  }
  if (u.kind === "failed") {
    let h;
    e[9] !== n || e[10] !== o ? (h = n.retryExpansion === void 0 ? void 0 : () => n.retryExpansion?.(o), e[9] = n, e[10] = o, e[11] = h) : h = e[11];
    let p;
    return e[12] !== u.message || e[13] !== i || e[14] !== h ? (p = _C(lNs, {
      depth: i,
      message: u.message,
      onRetry: h,
      tone: "error"
    }), e[12] = u.message, e[13] = i, e[14] = h, e[15] = p) : p = e[15], p;
  }
  let d;
  return e[16] !== i ? (d = _C(lNs, {
    depth: i,
    message: "Loading...",
    tone: "pending"
  }), e[16] = i, e[17] = d) : d = e[17], d;
}
function f7v({
  context: t,
  depth: e,
  entries: n,
  pathPrefix: i
}) {
  return n.map(r => {
    const s = i === "" ? r.path : `${i}/${r.path}`,
      o = _C(aYw, {
        context: t,
        depth: e,
        entry: r,
        treePath: s
      });
    if (r.kind !== "directory") return _C(cac, {
      children: o
    }, s);
    const a = t.expandedPaths.has(s) ? _C(lYw, {
      context: t,
      depth: e + 1,
      entry: r,
      pathPrefix: i,
      treePath: s
    }) : null;
    return wdt(cac, {
      children: [o, t.childrenByTreePath === void 0 ? a : _C(UJ, {
        boundaryName: "agent-store-level",
        fallback: ({
          error: l,
          reset: c
        }) => _C(lNs, {
          depth: e + 1,
          message: l === null ? "Couldn't load this folder" : l.message,
          onRetry: () => {
            c(), t.retryExpansion?.(s);
          },
          tone: "error"
        }),
        children: _C(eYw, {
          fallback: _C(lNs, {
            depth: e + 1,
            message: "Loading...",
            tone: "pending"
          }),
          children: a
        })
      })]
    }, s);
  });
}
function cYw(t) {
  const e = Ren(2),
    n = uYw;
  let i;
  return e[0] !== t ? (i = {
    ...t,
    selectedRowRef: n
  }, e[0] = t, e[1] = i) : i = e[1], i;
}
function uYw(t) {
  t?.scrollIntoView({
    block: "nearest"
  });
}
function dYw(t) {
  const e = t.split("/");
  return e.slice(0, -1).map((n, i) => e.slice(0, i + 1).join("/"));
}
function uac(t) {
  const e = Ren(25),
    {
      expansion: n,
      onOpenFile: i,
      revealPath: r,
      roots: s,
      showModifiedTimes: o
    } = t,
    a = o === void 0 ? !0 : o,
    {
      childrenByTreePath: l,
      expandedPaths: c,
      expandPaths: u,
      pendingExpansionPaths: d,
      retryExpansion: h,
      toggleExpandedPath: p
    } = n,
    {
      openPinned: f,
      openPreview: g
    } = p7v(i);
  let _;
  e[0] !== l || e[1] !== c || e[2] !== f || e[3] !== g || e[4] !== d || e[5] !== h || e[6] !== r || e[7] !== a || e[8] !== p ? (_ = {
    childrenByTreePath: l,
    expandedPaths: c,
    openPinned: f,
    openPreview: g,
    pendingExpansionPaths: d,
    retryExpansion: h,
    selectedPath: r,
    showModifiedTimes: a,
    toggleExpandedPath: p
  }, e[0] = l, e[1] = c, e[2] = f, e[3] = g, e[4] = d, e[5] = h, e[6] = r, e[7] = a, e[8] = p, e[9] = _) : _ = e[9];
  const b = cYw(_);
  let y, S;
  e[10] !== u || e[11] !== r ? (y = () => {
    r !== void 0 && u(dYw(r));
  }, S = [u, r], e[10] = u, e[11] = r, e[12] = y, e[13] = S) : (y = e[12], S = e[13]), h7v(y, S);
  let k;
  if (e[14] !== b || e[15] !== c || e[16] !== s || e[17] !== p) {
    let T;
    e[19] !== b || e[20] !== c || e[21] !== p ? (T = I => {
      const A = `scope:${I.key}`;
      if (I.status !== "ready") return _C("li", {
        role: "none",
        children: wdt("div", {
          className: "glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-c342km glass-ng3xce glass-1m7fhj7 glass-jbqb8w glass-qjnua1 glass-1wd3ewq glass-t0e3qv glass-dpxx8g glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-aatb59 glass-1qgsegg",
          "aria-level": 1,
          role: "treeitem",
          children: [_C("span", {
            className: "glass-1n2onr6 glass-78zum5 glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-6s0dn4 glass-l56j7k glass-b3r6kr glass-1e1y6u3 glass-1mh7f6w",
            children: I.status === "loading" ? _C(Ig, {
              "aria-hidden": !0,
              indeterminate: !0,
              size: "xs",
              variant: "ring"
            }) : _C($t, {
              "aria-hidden": !0,
              color: "quaternary",
              name: "folder",
              size: "base"
            })
          }), _C(Jt, {
            as: "span",
            "data-agent-store-row-label": "",
            rootStyle: lYe.treeName,
            size: "md",
            children: I.label
          }), _C(Jt, {
            as: "span",
            color: "quaternary",
            rootStyle: dac.modified,
            size: "sm",
            children: I.status === "loading" ? "Loading..." : I.message
          })]
        })
      }, I.key);
      const P = c.has(A);
      return wdt(cac, {
        children: [_C("li", {
          role: "none",
          children: wdt("button", {
            className: "glass--default-marker glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-c342km glass-ng3xce glass-1m7fhj7 glass-jbqb8w glass-qjnua1 glass-1wd3ewq glass-t0e3qv glass-dpxx8g glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-aatb59 glass-1qgsegg",
            "aria-expanded": P,
            "aria-level": 1,
            "data-agent-store-folder-row": "",
            onClick: () => p(A),
            role: "treeitem",
            type: "button",
            children: [wdt("span", {
              className: "glass-1n2onr6 glass-78zum5 glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-6s0dn4 glass-l56j7k glass-b3r6kr glass-1e1y6u3 glass-1mh7f6w",
              children: [_C($t, {
                "aria-hidden": !0,
                color: "quaternary",
                name: P ? "folder-open" : "folder",
                rootStyle: lYe.folderGlyph,
                size: "base"
              }), _C($t, {
                "aria-hidden": !0,
                name: P ? "chevron-down" : "chevron-right",
                rootStyle: lYe.folderChevron,
                size: "base"
              })]
            }), _C(Jt, {
              as: "span",
              "data-agent-store-row-label": "",
              rootStyle: lYe.treeName,
              size: "md",
              children: I.label
            })]
          })
        }), P && I.entries.length === 0 ? _C("li", {
          role: "none",
          children: wdt("div", {
            className: "glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-euugli glass-phwom3 glass-1yxiud8 glass-yab65l",
            "aria-level": 2,
            role: "treeitem",
            children: [_C("span", {
              className: "glass-1n2onr6 glass-78zum5 glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-6s0dn4 glass-l56j7k glass-b3r6kr glass-1e1y6u3 glass-1mh7f6w"
            }), _C(Jt, {
              as: "span",
              color: "tertiary",
              "data-agent-store-row-label": "",
              rootStyle: lYe.treeName,
              size: "md",
              children: "No context files"
            })]
          })
        }) : P ? _C(f7v, {
          context: b,
          depth: 1,
          entries: I.entries,
          pathPrefix: A
        }) : null]
      }, I.key);
    }, e[19] = b, e[20] = c, e[21] = p, e[22] = T) : T = e[22], k = s.map(T), e[14] = b, e[15] = c, e[16] = s, e[17] = p, e[18] = k;
  } else k = e[18];
  let w;
  return e[23] !== k ? (w = _C("ul", {
    className: "glass-78zum5 glass-98rzlu glass-dt5ytf glass-137clkk glass-2lwn1j glass-euugli glass-6ikm8r glass-1odjw0f glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-oyc9vk glass-1jkygx glass-20eq2h glass-1o7kk3e glass-3ct3a4",
    "aria-label": "Context files",
    role: "tree",
    children: k
  }), e[23] = k, e[24] = w) : w = e[24], w;
}
var g7v,
  v7v,
  dac,
  lYe,
  hac = L({
    "agent-store-tree.react.js"() {
      "use strict";

      E(), Rt(), Rr(), Jbe(), P2t(), g5n(), g7v = 250, v7v = 864e5, dac = {
        modified: {
          kmuXW: "glass-2lah0s",
          khDVqt: "glass-uxw1ft",
          $$css: !0
        }
      }, lYe = {
        folderGlyph: {
          k1xSpc: "glass-78zum5 glass-6cyciq",
          $$css: !0
        },
        folderChevron: {
          k1xSpc: "glass-1s85apg glass-dqt8zz",
          kMwMTN: "glass-1lbmi28",
          $$css: !0
        },
        treeName: {
          kUk6DE: "glass-98rzlu",
          k7Eaqz: "glass-euugli",
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          $$css: !0
        }
      };
    }
  });
import { c as hYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _5n, jsxs as pYw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mYw(t) {
  const e = hYw(11),
    {
      files: n,
      onOpenFile: i
    } = t,
    r = Qe(a_),
    {
      openPinned: s,
      openPreview: o
    } = p7v(i);
  let a;
  if (e[0] !== r || e[1] !== n || e[2] !== s || e[3] !== o) {
    let c;
    e[5] !== r || e[6] !== s || e[7] !== o ? (c = u => _5n("li", {
      className: "glass-2lah0s",
      children: _5n(Cs, {
        content: u.path,
        placement: "bottom",
        children: pYw("button", {
          className: "glass--default-marker glass-78zum5 glass-ygnafs glass-1i9suas glass-dt5ytf glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-6ikm8r glass-10wlt62 glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-c342km glass-ng3xce glass-1043rbw glass-jbqb8w glass-1wd3ewq glass-1ypdohk glass-2b8uid glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-aatb59 glass-1qgsegg",
          onClick: d => o(u, d.detail),
          onDoubleClick: () => s(u),
          type: "button",
          children: [_5n("span", {
            className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-1lne3s1 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-6ikm8r glass-10wlt62 glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1043rbw glass-jbqb8w glass-12v3kj9 glass-1mh7f6w",
            children: _5n(QKw, {
              file: u,
              fileService: r
            }, `${u.resource.toString()}\0${u.signature}`)
          }), _5n(Jt, {
            as: "span",
            rootStyle: _7v.cardTitle,
            size: "md",
            children: u.name
          })]
        })
      })
    }, u.resource.toString()), e[5] = r, e[6] = s, e[7] = o, e[8] = c) : c = e[8], a = n.map(c), e[0] = r, e[1] = n, e[2] = s, e[3] = o, e[4] = a;
  } else a = e[4];
  let l;
  return e[9] !== a ? (l = _5n("ul", {
    className: "glass-78zum5 glass-1cy8zhl glass-ehausa glass-ozqiw3 glass-euugli glass-w2csxc glass-10wlt62 glass-dj266r glass-svpgal glass-at24cr glass-50h7mq glass-f6zju3 glass-17qbx6w glass-cnij5n glass-6og02w glass-178pyl7 glass-17pfvx1 glass-3ct3a4",
    "aria-label": "Project artifacts",
    children: a
  }), e[9] = a, e[10] = l) : l = e[10], l;
}
var _7v,
  fYw = L({
    "agent-store-artifact-cards.react.js"() {
      "use strict";

      E(), Rt(), vv(), Yn(), JKw(), hac(), _7v = {
        cardTitle: {
          k1xSpc: "glass-1lliihq",
          ks0D6T: "glass-193iq5w",
          k7Eaqz: "glass-euugli",
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          $$css: !0
        }
      };
    }
  });
import { c as gYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as b7v, jsxs as vYw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pac(t) {
  const e = gYw(5),
    {
      children: n,
      heading: i
    } = t;
  let r;
  e[0] !== i ? (r = b7v("div", {
    className: "glass-196pc8s glass-cnij5n glass-22095l",
    children: b7v(Jt, {
      as: "h3",
      color: "tertiary",
      size: "sm",
      weight: "medium",
      children: i
    })
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = vYw("section", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
    children: [r, n]
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
var y7v = L({
  "context-section.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as _Yw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as bYw, useSyncExternalStore as yYw } from "./react-runtime/react/esm-index-production.js";
function cNs(t) {
  const e = _Yw(3),
    n = bYw(0);
  let i;
  e[0] !== t ? (i = a => {
    if (!t) return SYw;
    const l = () => {
        n.current = n.current + 1, a();
      },
      c = t.onDidChangeFileSystemProviderRegistrations(l),
      u = t.onDidChangeFileSystemProviderCapabilities(l);
    return () => {
      c.dispose(), u.dispose();
    };
  }, e[0] = t, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = () => n.current, e[2] = s) : s = e[2];
  const o = s;
  return yYw(r, o, o);
}
function SYw() {}
var uNs = L({
  "use-file-provider-change-epoch.react.js"() {
    "use strict";

    E();
  }
});
import { c as kYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as wYw, useEffectEvent as CYw, useRef as mac, useState as S7v } from "./react-runtime/react/esm-index-production.js";
function TYw(t) {
  let e = fac.get(t);
  return e === void 0 && (e = E7v++, fac.set(t, e)), e;
}
function k7v(t) {
  const e = kYw(44),
    {
      depth: n,
      enabled: i,
      expandedPaths: r,
      fileService: s,
      pollIntervalMs: o,
      rootLinkPolicy: a,
      storeRootUri: l
    } = t,
    c = r === void 0 ? T7v : r,
    u = o === void 0 ? w7v : o,
    d = i && l !== void 0,
    h = cNs(s);
  let p;
  e[0] !== n || e[1] !== s || e[2] !== h || e[3] !== a || e[4] !== l ? (p = l === void 0 ? void 0 : `${TYw(s)}\0${h}\0${l.toString()}\0${n}\0${a}`, e[0] = n, e[1] = s, e[2] = h, e[3] = a, e[4] = l, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== f ? (g = {
    identity: f,
    generation: 0
  }, e[6] = f, e[7] = g) : g = e[7];
  const [_, b] = S7v(g);
  f !== void 0 && _.identity !== f && b({
    identity: f,
    generation: _.generation + 1
  });
  let y;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    generation: 0,
    state: dNs
  }, e[8] = y) : y = e[8];
  const [S, k] = S7v(y),
    w = f !== void 0 && _.identity === f && S.generation === _.generation ? S.state : dNs,
    T = mac(0),
    I = mac(void 0),
    A = mac(void 0);
  let P;
  e[9] !== n || e[10] !== c || e[11] !== s || e[12] !== a || e[13] !== l ? (P = (Q, X, ee) => {
    if (l === void 0) return;
    const te = ie => {
      k({
        generation: Q.generation,
        state: ie
      });
    };
    Xd(ZBv(s, l, a, n, c), SBi).then(ie => {
      if (X !== T.current) return;
      if (ie === void 0) {
        I.current = void 0, ee === "replace" && te(C7v);
        return;
      }
      const re = ee === "quiet" && I.current?.generation === Q.generation && I.current.signature === ie.signature;
      I.current = {
        generation: Q.generation,
        signature: ie.signature
      }, re || te({
        kind: "ready",
        depth: n,
        entries: ie.entries
      });
    }, ie => {
      X === T.current && (I.current = void 0, ee === "replace" && te({
        kind: "unavailable",
        message: Gg(ie)
      }));
    });
  }, e[9] = n, e[10] = c, e[11] = s, e[12] = a, e[13] = l, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] !== _ || e[16] !== d || e[17] !== M ? (N = () => {
    if (!d) return;
    const Q = T.current = T.current + 1;
    k({
      generation: _.generation,
      state: dNs
    }), M(_, Q, "replace");
  }, e[15] = _, e[16] = d, e[17] = M, e[18] = N) : N = e[18];
  const O = N;
  let U;
  e[19] !== f || e[20] !== S || e[21] !== M ? (U = (Q, X) => {
    if (Q.identity !== f) return;
    const ee = S.generation === Q.generation && S.state.kind === "ready";
    M(Q, X, ee ? "quiet" : "replace");
  }, e[19] = f, e[20] = S, e[21] = M, e[22] = U) : U = e[22];
  const j = CYw(U);
  let $;
  e[23] !== _ || e[24] !== d || e[25] !== j ? ($ = () => {
    if (!d) return;
    const Q = T.current = T.current + 1;
    return j(_, Q), () => {
      T.current = Q + 1, A.current = void 0;
    };
  }, e[23] = _, e[24] = d, e[25] = j, e[26] = $) : $ = e[26];
  let H;
  e[27] !== _ || e[28] !== d ? (H = [_, d], e[27] = _, e[28] = d, e[29] = H) : H = e[29], wYw($, H);
  let W;
  e[30] !== _ || e[31] !== n || e[32] !== c || e[33] !== s || e[34] !== d || e[35] !== a || e[36] !== l ? (W = () => {
    if (A.current !== void 0 || !d || l === void 0) return Promise.resolve("superseded");
    const Q = T.current,
      {
        generation: X
      } = _,
      ee = Xd(ZBv(s, l, a, n, c), SBi).then(te => Q !== T.current ? "superseded" : te === void 0 ? "failed" : ((I.current?.generation !== X || I.current.signature !== te.signature) && (I.current = {
        generation: X,
        signature: te.signature
      }, T.current = T.current + 1, k({
        generation: X,
        state: {
          kind: "ready",
          depth: n,
          entries: te.entries
        }
      })), "read"), () => Q !== T.current ? "superseded" : "failed").finally(() => {
        A.current === ee && (A.current = void 0);
      });
    return A.current = ee, ee;
  }, e[30] = _, e[31] = n, e[32] = c, e[33] = s, e[34] = d, e[35] = a, e[36] = l, e[37] = W) : W = e[37];
  const z = W;
  let K;
  e[38] !== z ? (K = () => A.current === void 0 ? z() : A.current.then(() => z()), e[38] = z, e[39] = K) : K = e[39];
  const G = K;
  RDe(z, d ? u : null);
  let Y;
  return e[40] !== w || e[41] !== G || e[42] !== O ? (Y = {
    listingState: w,
    refresh: O,
    poll: G
  }, e[40] = w, e[41] = G, e[42] = O, e[43] = Y) : Y = e[43], Y;
}
var w7v,
  SBi,
  dNs,
  C7v,
  T7v,
  fac,
  E7v,
  gac = L({
    "use-agent-store-listing.react.js"() {
      "use strict";

      E(), Xn(), nT(), uNs(), PDe(), g5n(), w7v = 4e3, SBi = 6e4, dNs = {
        kind: "probing"
      }, C7v = {
        kind: "unavailable",
        message: "Timed out loading context files"
      }, T7v = new Set(), fac = new WeakMap(), E7v = 0;
    }
  });
import { c as EYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as I7v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function x7v(t) {
  const e = EYw(10),
    {
      agentStore: n,
      onOpenFile: i
    } = t,
    {
      listingActive: r,
      listingState: s,
      rootLinkPolicy: o,
      storeFileService: a,
      storeRootUri: l
    } = n,
    c = r && s.kind === "ready";
  let u;
  e[0] !== o || e[1] !== a || e[2] !== l || e[3] !== c ? (u = {
    depth: "tree",
    enabled: c,
    fileService: a,
    pollIntervalMs: R7v,
    rootLinkPolicy: o,
    storeRootUri: l
  }, e[0] = o, e[1] = a, e[2] = l, e[3] = c, e[4] = u) : u = e[4];
  const {
    listingState: d
  } = k7v(u);
  let h;
  e[5] !== d ? (h = d.kind === "ready" && d.depth === "tree" ? jKw(d, A7v) : [], e[5] = d, e[6] = h) : h = e[6];
  const p = h;
  if (p.length === 0) return null;
  let f;
  return e[7] !== p || e[8] !== i ? (f = I7v(pac, {
    heading: "Recents",
    children: I7v(mYw, {
      files: p,
      onOpenFile: i
    })
  }), e[7] = p, e[8] = i, e[9] = f) : f = e[9], f;
}
var A7v,
  R7v,
  IYw = L({
    "agent-store-recents.react.js"() {
      "use strict";

      E(), fYw(), g5n(), y7v(), gac(), A7v = 7, R7v = 6e4;
    }
  });
function hNs(t) {
  return {
    status: "unavailable",
    reason: t
  };
}
function xYw(t, e) {
  return t === void 0 || e || t.unavailableScopes === void 0 || !t.unavailableScopes.some(n => n.reason === "sync-unavailable") ? t : {
    ...t,
    unavailableScopes: t.unavailableScopes.map(n => n.reason === "sync-unavailable" ? {
      ...n,
      reason: "sync-starting"
    } : n)
  };
}
function P7v(t) {
  if (t.scope === "agent" && t.isDraftAgent) return hNs("draft-agent");
  if (t.probe.status === "probing") return _ac;
  if (t.probe.failure !== void 0) return hNs("probe-failed");
  const e = t.probe.paths?.scopes.find(i => i.scope === t.scope);
  if (e !== void 0) return {
    status: "ready",
    descriptor: e
  };
  const n = t.probe.paths?.unavailableScopes?.find(i => i.scope === t.scope);
  return n === void 0 ? hNs("not-provisioned") : n.reason === "sync-starting" ? _ac : hNs(n.reason);
}
function AYw(t) {
  return t.status === "resolving" || t.status === "ready" && t.descriptor.syncState === "opening";
}
function RYw(t, e) {
  return t.status !== "settled" || t.paths === void 0 ? !1 : e.some(n => AYw(P7v({
    probe: t,
    scope: n,
    isDraftAgent: !1
  })));
}
function PYw(t) {
  const {
    transitional: e,
    previousRetryMs: n,
    pollIntervalMs: i
  } = t;
  if (e) return Math.min(i, n === void 0 ? N7v : n * 2);
}
function MYw(t) {
  switch (t) {
    case "team":
      return "Team";
    case "user":
      return "User";
    case "agent":
      return "Project";
    default:
      return t;
  }
}
function M7v(t) {
  switch (t) {
    case "sync-unavailable":
    case "mount-failed":
    case "probe-failed":
      return vac({
        scope: "agent",
        reason: t
      });
    case "draft-agent":
    case "not-provisioned":
      return "Project notes unavailable";
    default:
      return t;
  }
}
function vac(t) {
  const e = MYw(t.scope);
  switch (t.reason) {
    case "draft-agent":
      return "Send a message to initialize agent context";
    case "not-provisioned":
      return `${e} context unavailable`;
    case "sync-unavailable":
      return "Context sync is not running";
    case "mount-failed":
      return `Couldn't sync ${e} context`;
    case "probe-failed":
      return `Couldn't load ${e} context`;
    default:
      return t.reason;
  }
}
function pNs(t) {
  return `scope:${t}`;
}
function DYw(t) {
  for (const e of bac) {
    const n = `${pNs(e)}/`;
    if (!t.startsWith(n)) continue;
    const i = t.slice(n.length);
    return i === "" ? void 0 : {
      scope: e,
      storePath: i
    };
  }
}
function NYw(t, e) {
  const n = `${pNs(e)}/`,
    i = new Set();
  for (const r of t) r.startsWith(n) && i.add(r.slice(n.length));
  return i;
}
var D7v,
  _ac,
  N7v,
  bac,
  mNs = L({
    "project-agent-store-scope.js"() {
      "use strict";

      E(), D7v = "agent_store_sync.client.scope_probe.outcome", _ac = {
        status: "resolving"
      }, N7v = 250, bac = ["agent", "user", "team"];
    }
  });
import { c as LYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as OYw, useState as L7v } from "./react-runtime/react/esm-index-production.js";
function FYw(t) {
  const e = LYw(12),
    {
      active: n,
      fileService: i,
      listingState: r,
      storeRootUri: s,
      syncState: o
    } = t,
    a = o === "synced",
    l = $Kw(r),
    c = r.kind === "ready" && a && l === "unknown" ? s : void 0;
  let u;
  e[0] !== i || e[1] !== c ? (u = {
    fileService: i,
    root: c,
    session: 0,
    attempt: 0
  }, e[0] = i, e[1] = c, e[2] = u) : u = e[2];
  const [d, h] = L7v(u),
    [p, f] = L7v();
  (d.fileService !== i || d.root?.toString() !== c?.toString()) && h(w => ({
    fileService: i,
    root: c,
    session: w.session + 1,
    attempt: w.attempt + 1
  }));
  let g;
  e[3] !== p?.attempt ? (g = () => h(w => p?.attempt === w.attempt ? {
    ...w,
    attempt: w.attempt + 1
  } : w), e[3] = p?.attempt, e[4] = g) : g = e[4], RDe(g, n && c !== void 0 ? O7v : null);
  const {
    attempt: _,
    root: b,
    session: y
  } = d;
  let S, k;
  return e[5] !== n || e[6] !== _ || e[7] !== i || e[8] !== b || e[9] !== y ? (S = () => {
    if (!n || b === void 0) return;
    const w = new Al();
    return Xd(HKw(i, b, w.token), SBi).catch(BYw).then(T => {
      w.token.isCancellationRequested || f(I => I !== void 0 && I.attempt > _ ? I : {
        session: y,
        attempt: _,
        presence: T ?? "unknown"
      });
    }), () => w.dispose(!0);
  }, k = [n, _, i, b, y], e[5] = n, e[6] = _, e[7] = i, e[8] = b, e[9] = y, e[10] = S, e[11] = k) : (S = e[10], k = e[11]), OYw(S, k), l === "present" ? "present" : l === "absent" ? a ? "absent" : "unknown" : p?.session === y ? p.presence : "unknown";
}
function BYw() {}
var O7v,
  UYw = L({
    "use-agent-store-file-presence.react.js"() {
      "use strict";

      E(), Xn(), fo(), PDe(), g5n(), gac(), O7v = 6e4;
    }
  });
import { c as jYw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as mEe, jsxs as F7v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yac({
  label: t,
  scope: e,
  store: n
}) {
  const {
    listingState: i,
    resolution: r,
    syncState: s
  } = n;
  if (r.status === "resolving") return {
    key: e,
    label: t,
    status: "loading"
  };
  if (r.status === "unavailable") return {
    key: e,
    label: t,
    status: "error",
    message: vac({
      scope: e,
      reason: r.reason
    })
  };
  if (i.kind === "probing") return {
    key: e,
    label: t,
    status: "loading"
  };
  if (i.kind === "unavailable") return {
    key: e,
    label: t,
    status: "error",
    message: i.message
  };
  if (i.entries.length === 0) switch (s) {
    case "opening":
      return {
        key: e,
        label: t,
        status: "loading"
      };
    case "sync-failed":
      return {
        key: e,
        label: t,
        status: "error",
        message: vac({
          scope: e,
          reason: "mount-failed"
        })
      };
    default:
      break;
  }
  return {
    key: e,
    label: t,
    status: "ready",
    entries: i.entries
  };
}
function B7v({
  agentStore: t,
  includeTeam: e = !1,
  teamStore: n,
  userStore: i
}) {
  return [yac({
    label: "Project",
    scope: "agent",
    store: t
  }), yac({
    label: "User",
    scope: "user",
    store: i
  }), ...(e ? [yac({
    label: "Team",
    scope: "team",
    store: n
  })] : [])];
}
function U7v(t) {
  const e = jYw(37),
    {
      agentStore: n,
      agentId: i,
      expansion: r,
      teamStore: s,
      userStore: o,
      width: a
    } = t,
    l = a === void 0 ? "page" : a,
    c = t7v(i),
    u = _l("project_agent_team_store");
  let d;
  e[0] !== n || e[1] !== u || e[2] !== s || e[3] !== o ? (d = B7v({
    agentStore: n,
    includeTeam: u,
    teamStore: s,
    userStore: o
  }), e[0] = n, e[1] = u, e[2] = s, e[3] = o, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== n.listingActive || e[6] !== n.listingState || e[7] !== n.storeFileService || e[8] !== n.storeRootUri || e[9] !== n.syncState ? (p = {
    active: n.listingActive,
    fileService: n.storeFileService,
    listingState: n.listingState,
    storeRootUri: n.storeRootUri,
    syncState: n.syncState
  }, e[5] = n.listingActive, e[6] = n.listingState, e[7] = n.storeFileService, e[8] = n.storeRootUri, e[9] = n.syncState, e[10] = p) : p = e[10];
  const f = FYw(p);
  if (f === "absent") {
    let y;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (y = D("glass.project.context.emptyBody", "Notes and artifacts your agent generates will appear here"), e[11] = y) : y = e[11];
    let S;
    return e[12] === Symbol.for("react.memo_cache_sentinel") ? (S = mEe("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-1us19tq glass-euugli glass-dt5ytf glass-9f619 glass-1xpa7k glass-1uhho1l glass-s83m0k glass-1t1x2f9",
      "data-component": "context-tab",
      children: mEe(yp, {
        body: y,
        icon: "folder-open",
        iconVariant: "tab",
        title: D("glass.project.context.emptyTitle", "No Context Yet")
      })
    }), e[12] = S) : S = e[12], S;
  }
  if (l === "column") {
    let y;
    e[13] !== n || e[14] !== f || e[15] !== c ? (y = f === "present" ? mEe(x7v, {
      agentStore: n,
      onOpenFile: c
    }) : null, e[13] = n, e[14] = f, e[15] = c, e[16] = y) : y = e[16];
    let S;
    e[17] !== i || e[18] !== r || e[19] !== c || e[20] !== h ? (S = mEe(pac, {
      heading: "All Files",
      children: mEe(uac, {
        expansion: r,
        onOpenFile: c,
        roots: h
      }, i)
    }), e[17] = i, e[18] = r, e[19] = c, e[20] = h, e[21] = S) : S = e[21];
    let k;
    return e[22] !== y || e[23] !== S ? (k = mEe("div", {
      className: "glass-78zum5 glass-h8yej3 glass-euugli glass-1iyjqo2 glass-dt5ytf glass-6s0dn4 glass-9f619 glass-1jowytg glass-1jkygx glass-1awot2r glass-1o7kk3e",
      "data-component": "context-tab",
      children: F7v("div", {
        className: "glass-78zum5 glass-h8yej3 glass-7ep2pv glass-euugli glass-dt5ytf glass-1qqbgdy",
        "data-component": "context-store",
        children: [y, S]
      })
    }), e[22] = y, e[23] = S, e[24] = k) : k = e[24], k;
  }
  let g;
  e[25] !== n || e[26] !== f || e[27] !== c ? (g = f === "present" ? mEe(x7v, {
    agentStore: n,
    onOpenFile: c
  }) : null, e[25] = n, e[26] = f, e[27] = c, e[28] = g) : g = e[28];
  let _;
  e[29] !== i || e[30] !== r || e[31] !== c || e[32] !== h ? (_ = mEe(pac, {
    heading: "All Files",
    children: mEe("div", {
      className: "glass-50h7mq glass-1o7kk3e",
      children: mEe("div", {
        className: "glass-1vidcv1",
        children: mEe(uac, {
          expansion: r,
          onOpenFile: c,
          roots: h
        }, i)
      })
    })
  }), e[29] = i, e[30] = r, e[31] = c, e[32] = h, e[33] = _) : _ = e[33];
  let b;
  return e[34] !== g || e[35] !== _ ? (b = mEe("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-2lah0s glass-dl72j9 glass-1us19tq glass-euugli glass-dt5ytf glass-9f619 glass-1yraood glass-1jpuwqu",
    "data-component": "context-tab",
    children: mEe("div", {
      className: "glass-78zum5 glass-98rzlu glass-2lwn1j glass-euugli glass-dt5ytf",
      "data-component": "context-store",
      children: F7v("div", {
        className: "glass-78zum5 glass-98rzlu glass-dt5ytf glass-1qqbgdy glass-2lwn1j glass-euugli glass-6ikm8r glass-1odjw0f glass-1xgd8ur glass-95s6yy glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687",
        children: [g, _]
      })
    })
  }), e[34] = g, e[35] = _, e[36] = b) : b = e[36], b;
}
var Sac = L({
  "context-tab-content.react.js"() {
    "use strict";

    E(), Rt(), Lt(), pu(), n7v(), IYw(), hac(), y7v(), mNs(), UYw();
  }
});
import { createContext as $Yw, useContext as HYw } from "./react-runtime/react/esm-index-production.js";
function j7v() {
  return HYw(kac);
}
var kac,
  wac,
  Cac = L({
    "project-document-editor.react.js"() {
      "use strict";

      E(), kac = $Yw(void 0), wac = kac.Provider;
    }
  });
import { jsx as M2t } from "./react-runtime/react/esm-jsx-runtime-production.js";