function we_({
  hostname: t,
  remoteAuthority: e,
  fileService: n,
  operatingSystem: i,
  selectedPath: r,
  onSelectedPathChange: s,
  addCurrentFolderLabel: o,
  onAddCurrentFolder: a,
  toolbarStart: l,
  showNewFolderButton: c = !1,
  newFolderDraft: u,
  onNewFolderDraftChange: d
}) {
  const [h, p] = kmc([]),
    [f, g] = kmc(!1),
    [_, b] = kmc(""),
    y = u !== void 0,
    S = Smc(null),
    k = Smc(!1),
    w = Smc(0);
  Se_(() => {
    let W = !1;
    return g(!0), d?.(void 0), k.current ? k.current = !1 : b(""), (async () => {
      try {
        const z = st.from({
            scheme: "vscode-remote",
            authority: e,
            path: r || "/"
          }),
          K = await n.resolve(z);
        if (W) return;
        const G = (K.children ?? []).filter(Y => Y.isDirectory).map(Y => ({
          name: Y.name,
          path: Y.resource.path
        })).sort((Y, Q) => Y.name.localeCompare(Q.name));
        p(G);
      } catch {
        W || p([]);
      } finally {
        W || g(!1);
      }
    })(), () => {
      W = !0, w.current += 1;
    };
  }, [n, d, e, r]), Se_(() => {
    !f && !y && S.current?.focus();
  }, [f, y, r]);
  const T = ke_(() => {
      if (!_) return h;
      const W = _.toLowerCase();
      return h.filter(z => z.name.toLowerCase().includes(W));
    }, [h, _]),
    I = st.from({
      scheme: "vscode-remote",
      authority: e,
      path: r || "/"
    }).toString(),
    {
      highlightIndex: A,
      setHighlightIndex: P
    } = v1C({
      directoryIdentity: I,
      filter: _,
      matchCount: T.length
    }),
    M = RFn(() => {
      b(""), P(-1), d?.({
        error: void 0,
        isCreating: !1,
        name: be_
      });
    }, [d, P]),
    N = RFn(W => {
      u && d?.({
        ...u,
        error: void 0,
        name: W
      });
    }, [u, d]),
    O = RFn(() => {
      w.current += 1, d?.(void 0), S.current?.focus();
    }, [d]);
  b1C(() => {
    y || (w.current += 1);
  }, [y]);
  const U = RFn(() => {
      if (!u || u.isCreating || !d) return;
      const W = u.name;
      if (!uyr(W, i === Ju.Windows)) {
        d({
          ...u,
          error: "Enter a valid folder name."
        });
        return;
      }
      if (d1C(h.map(G => G.name), W)) {
        d({
          ...u,
          error: _e_(W),
          name: W
        });
        return;
      }
      const z = p1C({
        folderName: W,
        parentPath: r,
        remoteAuthority: e
      });
      d({
        ...u,
        error: void 0,
        isCreating: !0,
        name: W
      });
      const K = ++w.current;
      (async () => {
        try {
          try {
            if (await n.resolve(z), K !== w.current) return;
            d({
              error: _e_(W),
              isCreating: !1,
              name: W
            });
            return;
          } catch (G) {
            if (K !== w.current) return;
            if (!S1C(G)) throw G;
          }
          if (await n.createFolder(z), K !== w.current) return;
          d(void 0), s(z.path);
        } catch (G) {
          if (K !== w.current) return;
          d({
            error: sg(G),
            isCreating: !1,
            name: W
          });
        }
      })();
    }, [h, n, u, d, s, i, e, r]),
    j = ke_(() => {
      const W = r.split("/").filter(Boolean),
        K = [{
          label: t.includes("@") ? t.slice(t.indexOf("@") + 1) : t,
          path: "/"
        }];
      for (let G = 0; G < W.length; G++) K.push({
        label: W[G],
        path: `/${W.slice(0, G + 1).join("/")}`
      });
      return K;
    }, [r, t]),
    $ = RFn(W => {
      b(W.target.value);
    }, []),
    H = RFn(W => {
      if (W.key === "Enter") {
        if (y1C(W)) return;
        if (W.preventDefault(), A >= 0 && A < T.length) {
          s(T[A].path);
          return;
        }
        if (!_.trim()) return;
        const z = r.endsWith("/") ? r : `${r}/`;
        s(z + _.trim());
        return;
      }
      if (W.key === "/") {
        if (W.preventDefault(), !_.trim()) return;
        const z = r.endsWith("/") ? r : `${r}/`;
        s(z + _.trim());
        return;
      }
      if (W.key === "Backspace" && !_) {
        if (W.preventDefault(), j.length > 1) {
          const z = j[j.length - 1],
            K = j[j.length - 2];
          k.current = !0, b(z.label), s(K.path), requestAnimationFrame(() => {
            const G = S.current;
            if (G) {
              const Y = z.label.length;
              G.setSelectionRange(Y, Y);
            }
          });
        }
        return;
      }
      if (W.key === "ArrowDown") {
        W.preventDefault(), P(z => Math.min(z + 1, T.length - 1));
        return;
      }
      if (W.key === "ArrowUp") {
        W.preventDefault(), P(z => Math.max(z - 1, 0));
        return;
      }
    }, [j, _, T, A, s, r, P]);
  return BYe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    "data-component": "remote-file-browser",
    children: [BYe("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-137clkk glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-pwgvza glass-1wm8ruf",
      children: [j.map((W, z) => xU(k1C, {
        crumb: W,
        isFirst: z === 0,
        isLast: z === j.length - 1,
        onBreadcrumbClick: s
      }, W.path)), BYe("span", {
        className: "glass-3nfvp2 glass-6s0dn4",
        children: [xU("span", {
          className: "glass-dj266r glass-16gtfvg glass-at24cr glass-a5n6uc glass-19aaqeu glass-47corl glass-87ps6o",
          children: "/"
        }), xU("input", {
          className: "glass-jbqb8w glass-18o3ruo glass-c342km glass-ng3xce glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-1k57tk5 glass-1t137rt glass-5pb957 glass-g31tg3 glass-1mmyrcj glass-43mhey glass-1wd3ewq glass-jb2p0i glass-1wm8ruf glass-37zpob glass-bepa0f glass-1dc4qxm glass-8qxriw",
          onChange: $,
          onKeyDown: H,
          placeholder: "Filter\u2026",
          ref: S,
          type: "text",
          value: _
        })]
      })]
    }), l || c ? BYe("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-exx8yu glass-1jkygx glass-1xlntvz glass-1o7kk3e",
      children: [xU("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-euugli",
        children: l
      }), c ? xU(Fn, {
        disabled: y,
        onClick: M,
        size: "sm",
        variant: "secondary",
        leadingIcon: "folder-plus",
        children: "New Folder"
      }) : null]
    }) : null, o !== void 0 && a !== void 0 ? xU("div", {
      className: "glass-78zum5 glass-13a6bvl glass-exx8yu glass-1jkygx glass-1rgtt3y glass-1o7kk3e",
      children: xU(Fn, {
        onClick: a,
        size: "sm",
        variant: "secondary",
        children: o
      })
    }) : null, xU(Uf, {
      height: 280,
      children: BYe("div", {
        className: "glass-493x5y glass-16b7oty glass-2lprc glass-o7x2bt glass-h8yej3",
        children: [u ? xU(C1C, {
          draft: u,
          onCancel: O,
          onCreate: U,
          onNameChange: N
        }) : null, f ? xU("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-ehausa glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-19aaqeu glass-1wm8ruf",
          children: xU($t, {
            modifier: "spin",
            name: "loading",
            size: "base"
          })
        }) : T.length > 0 ? T.map((W, z) => xU(w1C, {
          entry: W,
          index: z,
          isHighlighted: z === A,
          onFolderClick: s,
          onHighlight: P
        }, W.path)) : u ? null : xU("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-19aaqeu glass-1wm8ruf",
          children: _ ? "No matching folders" : "No subdirectories"
        })]
      })
    })]
  });
}
function k1C(t) {
  const e = ymc(12),
    {
      crumb: n,
      isFirst: i,
      isLast: r,
      onBreadcrumbClick: s
    } = t;
  let o;
  e[0] !== n.path || e[1] !== s ? (o = () => {
    s(n.path);
  }, e[0] = n.path, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== i ? (l = !i && xU("span", {
    className: "glass-dj266r glass-16gtfvg glass-at24cr glass-a5n6uc glass-19aaqeu glass-47corl glass-87ps6o",
    children: "/"
  }), e[3] = i, e[4] = l) : l = e[4];
  const c = r ? "secondary" : "accent";
  let u;
  e[5] !== n.label || e[6] !== a || e[7] !== c ? (u = xU(Fn, {
    tone: c,
    onClick: a,
    rootStyle: PFn.breadcrumbButton,
    size: "sm",
    variant: "text",
    children: n.label
  }), e[5] = n.label, e[6] = a, e[7] = c, e[8] = u) : u = e[8];
  let d;
  return e[9] !== l || e[10] !== u ? (d = BYe("span", {
    className: "glass-3nfvp2 glass-6s0dn4",
    children: [l, u]
  }), e[9] = l, e[10] = u, e[11] = d) : d = e[11], d;
}
function w1C(t) {
  const e = ymc(18),
    {
      entry: n,
      index: i,
      isHighlighted: r,
      onFolderClick: s,
      onHighlight: o
    } = t;
  let a;
  e[0] !== n.path || e[1] !== s ? (a = () => {
    s(n.path);
  }, e[0] = n.path, e[1] = s, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== i || e[4] !== o ? (c = () => {
    o(i);
  }, e[3] = i, e[4] = o, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== r ? (d = y => {
    r && y?.scrollIntoView({
      block: "nearest"
    });
  }, e[6] = r, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-1043rbw glass-jbqb8w glass-1iuyybk glass-18o3ruo glass-c342km glass-ng3xce glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-1wd3ewq glass-1ypdohk glass-jb2p0i glass-1wm8ruf glass-dpxx8g"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-1043rbw glass-18o3ruo glass-c342km glass-ng3xce glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-1wd3ewq glass-1ypdohk glass-jb2p0i glass-1wm8ruf glass-dpxx8g glass-i07v4r"
    }
  }, e[8] = p) : p = e[8];
  const f = p[!!r << 0];
  let g;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (g = xU($t, {
    name: "folder",
    size: "base"
  }), e[9] = g) : g = e[9];
  let _;
  e[10] !== n.name ? (_ = xU("span", {
    className: "glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: n.name
  }), e[10] = n.name, e[11] = _) : _ = e[11];
  let b;
  return e[12] !== l || e[13] !== u || e[14] !== h || e[15] !== f || e[16] !== _ ? (b = BYe("button", {
    ...f,
    onClick: l,
    onMouseEnter: u,
    ref: h,
    type: "button",
    children: [g, _]
  }), e[12] = l, e[13] = u, e[14] = h, e[15] = f, e[16] = _, e[17] = b) : b = e[17], b;
}
function C1C(t) {
  const e = ymc(25),
    {
      draft: n,
      onCancel: i,
      onCreate: r,
      onNameChange: s
    } = t,
    o = T1C;
  let a;
  e[0] !== s ? (a = k => {
    s(k.target.value);
  }, e[0] = s, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r ? (c = k => {
    k.key === "Enter" && (k.preventDefault(), k.stopPropagation(), r());
  }, e[2] = r, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-dj266r glass-ze9c20 glass-at24cr glass-1sebb44 glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-flfp0o"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-dj266r glass-ze9c20 glass-at24cr glass-1sebb44 glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-1043rbw glass-flfp0o glass-883z09 glass-152inqc"
    }
  }, e[4] = d) : d = e[4];
  const h = d[(n.error !== void 0) << 0];
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = xU($t, {
    name: "folder",
    size: "base"
  }), e[5] = p) : p = e[5];
  const f = n.error ? !0 : void 0;
  let g;
  e[6] !== n.isCreating || e[7] !== n.name || e[8] !== l || e[9] !== u || e[10] !== f ? (g = xU("input", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-jbqb8w glass-18o3ruo glass-c342km glass-ng3xce glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-1k57tk5 glass-1t137rt glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1wd3ewq glass-afk1cb glass-tgyt42 glass-jb2p0i glass-1wm8ruf glass-37zpob glass-19ovir5",
    "aria-invalid": f,
    "aria-label": "New folder name",
    disabled: n.isCreating,
    onChange: l,
    onKeyDown: u,
    ref: o,
    type: "text",
    value: n.name
  }), e[6] = n.isCreating, e[7] = n.name, e[8] = l, e[9] = u, e[10] = f, e[11] = g) : g = e[11];
  let _;
  e[12] !== n.isCreating || e[13] !== i || e[14] !== r ? (_ = n.isCreating ? xU($t, {
    modifier: "spin",
    name: "loading",
    size: "sm"
  }) : BYe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-137clkk",
    children: [xU(co, {
      "aria-label": "Create folder",
      icon: "check",
      iconStyle: PFn.newFolderActionIcon,
      onClick: r,
      rootStyle: PFn.newFolderAction,
      size: "sm",
      variant: "ghost"
    }), xU(co, {
      "aria-label": "Cancel new folder",
      icon: "close",
      iconStyle: PFn.newFolderActionIcon,
      onClick: i,
      rootStyle: PFn.newFolderAction,
      size: "sm",
      variant: "ghost"
    })]
  }), e[12] = n.isCreating, e[13] = i, e[14] = r, e[15] = _) : _ = e[15];
  let b;
  e[16] !== h || e[17] !== g || e[18] !== _ ? (b = BYe("div", {
    ...h,
    children: [p, g, _]
  }), e[16] = h, e[17] = g, e[18] = _, e[19] = b) : b = e[19];
  let y;
  e[20] !== n.error ? (y = n.error ? xU("div", {
    className: "glass-rcfo2d glass-1jh5svw glass-y5h43f glass-37zpob",
    children: n.error
  }) : null, e[20] = n.error, e[21] = y) : y = e[21];
  let S;
  return e[22] !== y || e[23] !== b ? (S = BYe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-493x5y glass-1yxiud8 glass-b6dno7 glass-yab65l glass-1wd3ewq",
    children: [b, y]
  }), e[22] = y, e[23] = b, e[24] = S) : S = e[24], S;
}
function T1C(t) {
  t && (t.focus(), t.select(), t.scrollIntoView({
    block: "nearest"
  }));
}
var PFn,
  Ce_ = L({
    "remote-file-browser.react.js"() {
      "use strict";

      E(), Rt(), bi(), JR(), Ri(), Sn(), vv(), m1C(), _1C(), PFn = {
        breadcrumbButton: {
          kLKAdn: "glass-5pb957",
          kwRFfy: "glass-1tlft3r",
          kGO01o: "glass-1mmyrcj",
          kZCmMZ: "glass-tw3t59",
          $$css: !0
        },
        newFolderAction: {
          kWkggS: "glass-jbqb8w glass-qjnua1 glass-bc7umr",
          $$css: !0
        },
        newFolderActionIcon: {
          kWkggS: "glass-bc7umr",
          $$css: !0
        }
      };
    }
  });
import { c as E1C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as UYe, jsxs as m8i, Fragment as I1C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function x1C(t) {
  const e = E1C(35),
    {
      hostname: n,
      remoteAuthority: i,
      fileService: r,
      operatingSystem: s,
      selectedPath: o,
      onSelectedPathChange: a,
      workspaceMode: l,
      onWorkspaceModeChange: c,
      selectedRemoteFolders: u,
      onAddSelectedFolder: d,
      onRemoveFolderAt: h,
      workspaceName: p,
      onWorkspaceNameChange: f,
      workspaceNamePlaceholder: g,
      showMultipleFoldersToggle: _,
      showNewFolderButton: b,
      newFolderDraft: y,
      onNewFolderDraftChange: S
    } = t;
  let k;
  e[0] !== c || e[1] !== _ || e[2] !== l ? (k = _ ? UYe("div", {
    className: "glass-78zum5 glass-6s0dn4",
    children: m8i("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1wm8ruf glass-19aaqeu glass-1ypdohk glass-87ps6o",
      children: [UYe(X3, {
        checked: l === "multi-root",
        onCheckedChange: H => {
          c(H ? "multi-root" : "single-folder");
        },
        size: "sm"
      }), UYe("span", {
        children: "Multiple folders"
      })]
    })
  }) : null, e[0] = c, e[1] = _, e[2] = l, e[3] = k) : k = e[3];
  const w = k,
    T = l === "multi-root" ? "Add current folder" : void 0,
    I = l === "multi-root" ? d : void 0;
  let A;
  e[4] !== r || e[5] !== n || e[6] !== w || e[7] !== y || e[8] !== S || e[9] !== a || e[10] !== s || e[11] !== i || e[12] !== o || e[13] !== b || e[14] !== T || e[15] !== I ? (A = UYe(we_, {
    addCurrentFolderLabel: T,
    fileService: r,
    hostname: n,
    newFolderDraft: y,
    onAddCurrentFolder: I,
    onNewFolderDraftChange: S,
    onSelectedPathChange: a,
    operatingSystem: s,
    remoteAuthority: i,
    selectedPath: o,
    showNewFolderButton: b,
    toolbarStart: w
  }), e[4] = r, e[5] = n, e[6] = w, e[7] = y, e[8] = S, e[9] = a, e[10] = s, e[11] = i, e[12] = o, e[13] = b, e[14] = T, e[15] = I, e[16] = A) : A = e[16];
  const P = A;
  if (l === "single-folder") return P;
  let M;
  e[17] !== f ? (M = H => f(H.target.value), e[17] = f, e[18] = M) : M = e[18];
  let N;
  e[19] !== M || e[20] !== p || e[21] !== g ? (N = UYe("div", {
    className: "glass-exx8yu glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: UYe(ww, {
      "aria-label": "Workspace name",
      onChange: M,
      placeholder: g,
      size: "md",
      value: p,
      variant: "unfilled"
    })
  }), e[19] = M, e[20] = p, e[21] = g, e[22] = N) : N = e[22];
  let O;
  e[23] !== u.length ? (O = m8i("div", {
    className: "glass-y5h43f glass-19aaqeu glass-1qaq26d",
    children: ["Folders in workspace (", u.length, ")"]
  }), e[23] = u.length, e[24] = O) : O = e[24];
  let U;
  e[25] !== h || e[26] !== u ? (U = u.length === 0 ? UYe("div", {
    "data-add-workspace-empty": !0,
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-dx8idz glass-19aaqeu glass-1wm8ruf",
    children: "Add at least two folders using the button above."
  }) : UYe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1mu601j glass-w2csxc glass-1odjw0f",
    children: u.map((H, W) => m8i("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-1wm8ruf glass-s338yg glass-1yn0g08",
      children: [UYe("span", {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
        children: H
      }), UYe(co, {
        "aria-label": `Remove ${H}`,
        icon: "close",
        onClick: () => h(W),
        size: "sm",
        variant: "ghost"
      })]
    }, H))
  }), e[25] = h, e[26] = u, e[27] = U) : U = e[27];
  let j;
  e[28] !== O || e[29] !== U ? (j = m8i("div", {
    className: "glass-exx8yu glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: [O, U]
  }), e[28] = O, e[29] = U, e[30] = j) : j = e[30];
  let $;
  return e[31] !== P || e[32] !== N || e[33] !== j ? ($ = m8i(I1C, {
    children: [P, N, j]
  }), e[31] = P, e[32] = N, e[33] = j, e[34] = $) : $ = e[34], $;
}
var A1C = L({
  "ssh-folder-step.react.js"() {
    "use strict";

    E(), Rt(), Ce_();
  }
});
import { c as R1C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as f8i, jsxs as P1C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Te_(t) {
  const e = R1C(56),
    {
      displayStepId: n,
      steps: i,
      phase: r,
      hostname: s,
      connectionType: o,
      initialFocus: a,
      isConnectDisabled: l,
      hasConnectionError: c,
      hasCopied: u,
      isConnected: d,
      fileService: h,
      operatingSystem: p,
      remoteAuthority: f,
      selectedPath: g,
      connectingWorkspace: _,
      logContentRef: b,
      hostContent: y,
      onOpenChange: S,
      onPrimaryAction: k,
      onSelectedPathChange: w,
      onOpen: T,
      onFolderBack: I,
      onFolderWorkspaceModeChange: A,
      onResetToHost: P,
      onCopyLogs: M,
      remoteExtensionId: N,
      remoteOutputChannelName: O,
      isFolderPrimaryDisabled: U,
      folderOpenLabel: j,
      sshWorkspaceMode: $,
      selectedRemoteFolders: H,
      onAddSelectedFolder: W,
      onRemoveFolderAt: z,
      multiRootWorkspaceName: K,
      onMultiRootWorkspaceNameChange: G,
      multiRootWorkspaceNamePlaceholder: Y,
      showMultipleFoldersToggle: Q,
      newFolderDraft: X,
      onNewFolderDraftChange: ee
    } = t,
    te = U === void 0 ? !1 : U,
    ie = $ === void 0 ? "single-folder" : $,
    re = H === void 0 ? Ee_ : H,
    se = K === void 0 ? "" : K,
    oe = Y === void 0 ? "Workspace Name" : Y,
    le = Q === void 0 ? !1 : Q,
    ce = d && h !== void 0 && p !== void 0 && f !== void 0;
  let ae;
  e[0] !== o || e[1] !== n || e[2] !== c || e[3] !== s || e[4] !== i ? (ae = f8i(Gdt.DialogHeader, {
    connectionFailed: c,
    connectionType: o,
    currentStepId: n,
    hostname: s,
    steps: i
  }), e[0] = o, e[1] = n, e[2] = c, e[3] = s, e[4] = i, e[5] = ae) : ae = e[5];
  let de;
  e[6] !== ce || e[7] !== _ || e[8] !== o || e[9] !== h || e[10] !== y || e[11] !== s || e[12] !== b || e[13] !== se || e[14] !== oe || e[15] !== X || e[16] !== W || e[17] !== A || e[18] !== G || e[19] !== ee || e[20] !== z || e[21] !== w || e[22] !== p || e[23] !== r || e[24] !== f || e[25] !== N || e[26] !== O || e[27] !== g || e[28] !== re || e[29] !== le || e[30] !== ie ? (de = ce ? f8i(x1C, {
    fileService: h,
    hostname: s,
    newFolderDraft: X,
    onAddSelectedFolder: W ?? L1C,
    onNewFolderDraftChange: ee,
    onRemoveFolderAt: z ?? N1C,
    onSelectedPathChange: w,
    onWorkspaceModeChange: A ?? D1C,
    onWorkspaceNameChange: G ?? M1C,
    operatingSystem: p,
    remoteAuthority: f,
    selectedPath: g,
    selectedRemoteFolders: re,
    showMultipleFoldersToggle: le,
    showNewFolderButton: o === "ssh",
    workspaceMode: ie,
    workspaceName: se,
    workspaceNamePlaceholder: oe
  }) : r === "connecting" ? f8i(me_, {
    logContentRef: b,
    remoteExtensionId: N,
    remoteOutputChannelName: O,
    workspace: _
  }) : y, e[6] = ce, e[7] = _, e[8] = o, e[9] = h, e[10] = y, e[11] = s, e[12] = b, e[13] = se, e[14] = oe, e[15] = X, e[16] = W, e[17] = A, e[18] = G, e[19] = ee, e[20] = z, e[21] = w, e[22] = p, e[23] = r, e[24] = f, e[25] = N, e[26] = O, e[27] = g, e[28] = re, e[29] = le, e[30] = ie, e[31] = de) : de = e[31];
  let ue;
  e[32] !== n || e[33] !== c || e[34] !== u || e[35] !== M || e[36] !== P ? (ue = n === "connecting" && f8i(Gdt.DialogFooter, {
    connectionFailed: c,
    copyLogsButtonLabel: u ? "Copied!" : "Copy Logs",
    currentStepId: "connecting",
    onCancelConnection: P,
    onCopyLogs: M,
    showCopyLogsButton: c
  }), e[32] = n, e[33] = c, e[34] = u, e[35] = M, e[36] = P, e[37] = ue) : ue = e[37];
  let pe;
  e[38] !== n || e[39] !== j || e[40] !== te || e[41] !== I || e[42] !== T || e[43] !== P ? (pe = n === "folder" && f8i(Gdt.DialogFooter, {
    currentStepId: "folder",
    folderBackLabel: "Cancel",
    folderOpenDisabled: te,
    folderOpenLabel: j,
    onFolderBack: I ?? P,
    onOpen: T
  }), e[38] = n, e[39] = j, e[40] = te, e[41] = I, e[42] = T, e[43] = P, e[44] = pe) : pe = e[44];
  let me;
  return e[45] !== n || e[46] !== a || e[47] !== l || e[48] !== te || e[49] !== S || e[50] !== k || e[51] !== pe || e[52] !== ae || e[53] !== de || e[54] !== ue ? (me = P1C(Gdt.DialogRoot, {
    closeOnEscape: !1,
    currentStepId: n,
    initialFocus: a,
    isConnectDisabled: l,
    isFolderPrimaryDisabled: te,
    onOpenChange: S,
    onPrimaryAction: k,
    open: !0,
    children: [ae, de, ue, pe]
  }), e[45] = n, e[46] = a, e[47] = l, e[48] = te, e[49] = S, e[50] = k, e[51] = pe, e[52] = ae, e[53] = de, e[54] = ue, e[55] = me) : me = e[55], me;
}
function M1C() {}
function D1C() {}
function N1C() {}
function L1C() {}
var Ee_,
  Ie_ = L({
    "remote-workspace-modal-shell.react.js"() {
      "use strict";

      E(), s5s(), ve_(), A1C(), Ee_ = [];
    }
  });
function wmc(t, e) {
  const n = t.trim();
  if (n.length <= e) return n;
  const i = n.slice(0, e).replace(/[-_.\s]+$/g, "").trim();
  return i.length > 0 ? i : n.slice(0, e);
}
function g8i(t) {
  return t.trim().replace(/\s+/g, " ").replace(/[\\/:*?"<>|]+/g, "-").replace(/\.+$/g, "").trim();
}
function a5s(t) {
  const e = [],
    n = new Set();
  for (const l of t) {
    const c = l.trim();
    if (c.length === 0) continue;
    const u = c.toLowerCase();
    n.has(u) || (n.add(u), e.push(wmc(c, xe_)));
  }
  if (e.length === 0) return l5s;
  const [i, r] = e,
    s = r === void 0 ? i : `${i}-${r}${e.length > 2 ? `-plus-${e.length - 2}` : ""}`,
    o = g8i(s),
    a = wmc(o, Cmc);
  return a.length > 0 ? a : l5s;
}
function O1C(t, e) {
  const n = t.trim();
  if (n.length === 0) return e;
  const i = `${n}-${e}`,
    r = wmc(g8i(i), Cmc);
  return r.length > 0 ? r : l5s;
}
var l5s,
  Cmc,
  xe_,
  Tmc = L({
    "multi-root-workspace-fallback-name.js"() {
      "use strict";

      E(), l5s = "multi-root-workspace", Cmc = 48, xe_ = 18;
    }
  });
function F1C(t) {
  const e = t.trim();
  return e.length === 0 ? "/" : e.startsWith("/") ? e : `/${e}`;
}
async function Emc(t, e, n, i) {
  const r = st.from({
      scheme: Mt.vscodeRemote,
      authority: t,
      path: F1C(e)
    }),
    s = r.path.slice(1),
    o = n === Ju.Windows,
    a = r.path.startsWith("/") && !r.path.startsWith("//"),
    l = $pn(s, !0) && s.charAt(2) === "/";
  return !o || !a || l ? r : i.realpath(r);
}
async function B1C({
  remoteAuthority: t,
  remotePaths: e,
  operatingSystem: n,
  fileService: i
}) {
  const r = new Rx(4);
  try {
    return await Promise.all(e.map(s => r.queue(() => Emc(t, s, n, i))));
  } finally {
    r.dispose();
  }
}
function U1C(t, e) {
  return t.includes(e) ? [...t] : [...t, e];
}
function j1C(t, e) {
  return e < 0 || e >= t.length ? [...t] : t.filter((n, i) => i !== e);
}
function $1C(t) {
  const n = t.replace(/\/+$/, "").split("/").filter(Boolean);
  return n.length > 0 ? n[n.length - 1] : "/";
}
function H1C(t) {
  return (t.includes("@") ? t.slice(t.indexOf("@") + 1) : t).trim().replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function Ae_(t, e) {
  const n = e.map(r => $1C(r)).filter(r => r.length > 0 && r !== "/"),
    i = a5s(n);
  return O1C(H1C(t), i);
}
var Imc = L({
  "ssh-add-workspace-helpers.js"() {
    "use strict";

    E(), Xn(), JR(), Yi(), Ri(), Sn(), Tmc();
  }
});
import { useEffect as Re_, useEffectEvent as W1C, useRef as G1C, useState as Pe_ } from "./react-runtime/react/esm-index-production.js";
function q1C(t) {
  const e = t instanceof Error ? t.message : "Failed to connect";
  if (t instanceof B4) return {
    kind: "remoteAuthorityResolverError",
    code: t._code,
    message: e
  };
  const n = t instanceof Error ? yAe(t) : sk.Unknown;
  return n !== sk.Unknown ? {
    kind: "fileSystemProviderError",
    code: n,
    message: e
  } : {
    kind: "unknown",
    message: e
  };
}
function z1C(t, e) {
  const n = Qe(i0),
    i = Qe(SU),
    r = t?.toString(),
    [s, o] = Pe_(() => ({
      key: r,
      uri: t,
      generation: 0
    }));
  s.key !== r && o({
    key: r,
    uri: t,
    generation: s.generation + 1
  });
  const [a, l] = Pe_(() => ({
      generation: 0,
      state: t ? Amc : xmc
    })),
    c = a.generation === s.generation && s.key === r ? a.state : t ? Amc : xmc,
    u = G1C(null),
    d = W1C(() => {
      e?.();
    });
  return Re_(() => {
    c.phase === "connected" && d();
  }, [c]), Re_(() => {
    const {
      uri: h,
      generation: p
    } = s;
    if (!h) return;
    const f = _ => {
        l({
          generation: p,
          state: _
        });
      },
      g = new AbortController();
    return (async () => {
      let _;
      try {
        const b = await i.getSingleFolderWorkspaceIdentifier(h);
        if (g.signal.aborted) return;
        if (!b) {
          f({
            phase: "error",
            error: {
              kind: "workspaceIdentifierNotFound",
              message: "Could not resolve workspace identifier."
            }
          });
          return;
        }
        const y = await n.createWorkspaceReference(U6w(b), Oc.Files);
        if (g.signal.aborted) {
          y.dispose();
          return;
        }
        u.current = y;
        const S = y.object;
        if (g.signal.aborted) return;
        _ = S, f({
          phase: "connecting",
          workspace: S
        });
        const k = dg(S, a_),
          w = dg(S, r9),
          I = await dg(S, Fh).getRawEnvironment();
        if (g.signal.aborted) return;
        if (!I) throw new Error("Failed to connect to remote agent");
        const A = await w.userHome();
        if (g.signal.aborted) return;
        f({
          phase: "connected",
          fileService: k,
          operatingSystem: I.os,
          userHome: A.path
        });
      } catch (b) {
        if (g.signal.aborted) return;
        const y = q1C(b);
        f({
          phase: "error",
          error: y,
          workspace: _
        });
      }
    })(), () => {
      g.abort(), u.current?.dispose(), u.current = null;
    };
  }, [s, i, n]), c;
}
var xmc,
  Amc,
  V1C = L({
    "use-workspace-file-service.react.js"() {
      "use strict";

      E(), JG(), q$(), vv(), AM(), If(), Nnc(), zd(), Yn(), xmc = {
        phase: "idle"
      }, Amc = {
        phase: "connecting"
      };
    }
  });
import { useCallback as MFn, useMemo as K1C, useRef as Y1C, useState as c5s } from "./react-runtime/react/esm-index-production.js";
function X1C(t, e) {
  return t ? "folder" : e === "connecting" ? "connecting" : "host";
}
function Rmc({
  onClose: t,
  onError: e,
  onWorkspaceSelected: n,
  workspacesService: i,
  clipboardService: r,
  getProjectName: s,
  initialRemoteAuthority: o
}) {
  const [a, l] = c5s(o !== void 0 ? "connecting" : "idle"),
    [c, u] = c5s(o),
    [d, h] = c5s("/"),
    [p, f] = Yie(2e3),
    g = Y1C(""),
    _ = K1C(() => c ? st.from({
      scheme: "vscode-remote",
      authority: c,
      path: "/"
    }) : null, [c]),
    b = MFn(() => {
      l("connected");
    }, []),
    y = z1C(_, b),
    S = y.phase === "connected" ? y.userHome : void 0,
    [k, w] = c5s();
  S !== k && (w(S), S && h(S));
  const T = MFn($ => {
      h($);
    }, []),
    I = MFn(() => {
      a !== "connected" || !c || y.phase !== "connected" || (async () => {
        try {
          const $ = await Emc(c, d, y.operatingSystem, y.fileService),
            H = await i.getSingleFolderWorkspaceIdentifier($);
          if (!H) return;
          const W = {
            type: "workspace",
            id: `workspace:${H.id}`,
            workspaceIdentifier: H,
            name: Ta($) || s(),
            remoteAuthority: c
          };
          t(), n?.(W);
        } catch ($) {
          e?.($);
        }
      })();
    }, [a, c, y, d, i, s, t, e, n]),
    A = MFn(() => {
      const $ = g.current;
      $ && (r.writeText($), f());
    }, [r, f]),
    P = MFn($ => {
      u($), h("/"), l("connecting");
    }, []),
    M = MFn(() => {
      l("idle"), u(void 0), h("/");
    }, []),
    N = a === "connected" && y.phase === "connected" && c !== void 0,
    O = a === "connecting" && y.phase === "error",
    U = a === "connecting" && (y.phase === "connecting" || y.phase === "error") ? y.workspace : void 0,
    j = X1C(N, a);
  return {
    phase: a,
    remoteAuthority: c,
    selectedPath: d,
    hasCopied: p,
    isConnected: N,
    hasConnectionError: O,
    connectingWorkspace: U,
    displayStepId: j,
    fileService: y.phase === "connected" ? y.fileService : void 0,
    operatingSystem: y.phase === "connected" ? y.operatingSystem : void 0,
    logContentRef: g,
    beginConnection: P,
    resetToHostStep: M,
    handleOpen: I,
    handleCopyLogs: A,
    handleSelectedPathChange: T
  };
}
var Pmc = L({
  "use-remote-workspace-connect-flow.react.js"() {
    "use strict";

    E(), Rr(), Sn(), _Be(), V1C(), Imc();
  }
});
import { c as Me_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as zme, useMemo as Q1C, useRef as Z1C, useState as DFn } from "./react-runtime/react/esm-index-production.js";
import { jsx as Mmc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function De_() {
  const t = Me_(4),
    e = Qe(SU),
    n = Qe(Sb),
    i = Qe(el);
  let r;
  return t[0] !== n || t[1] !== i || t[2] !== e ? (r = {
    clipboardService: n,
    notificationService: i,
    workspacesService: e
  }, t[0] = n, t[1] = i, t[2] = e, t[3] = r) : r = t[3], r;
}
function J1C(t) {
  const e = Me_(11),
    {
      hostname: n,
      inputRef: i,
      onConnect: r,
      onConnectToHost: s,
      onHostnameChange: o,
      onOpenSshConfigFile: a
    } = t,
    {
      hosts: l,
      recentHosts: c
    } = FyC();
  let u;
  e[0] !== a ? (u = {
    label: "Open SSH Config",
    onClick: a
  }, e[0] = a, e[1] = u) : u = e[1];
  let d;
  return e[2] !== n || e[3] !== l || e[4] !== i || e[5] !== r || e[6] !== s || e[7] !== o || e[8] !== c || e[9] !== u ? (d = Mmc(Gdt.HostStep, {
    hostname: n,
    hosts: l,
    inputRef: i,
    onConnect: r,
    onConnectToHost: s,
    onHostnameChange: o,
    openSshConfigLink: u,
    recentHosts: c
  }), e[2] = n, e[3] = l, e[4] = i, e[5] = r, e[6] = s, e[7] = o, e[8] = c, e[9] = u, e[10] = d) : d = e[10], d;
}