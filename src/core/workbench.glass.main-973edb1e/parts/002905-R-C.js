function R$C({
  children: t,
  isPointOverPage: e,
  items: n,
  onDragActiveChange: i,
  onDragOverPageChange: r,
  onDropOnPage: s,
  onReorder: o
}) {
  const a = Cee(null),
    [l, c] = nXe(null),
    [u, d] = nXe(null),
    h = Cee(!1),
    p = Cee(null),
    f = z1c(s9n),
    g = f?.draggedData ?? null,
    _ = Cee(n);
  _.current = n;
  const b = Cee(o);
  b.current = o;
  const y = Cee(e);
  y.current = e;
  const S = Cee(s);
  S.current = s;
  const k = Cee(r);
  k.current = r;
  const w = Cee(i);
  w.current = i, JUi(() => () => {
    p.current?.(), p.current = null;
  }, []);
  const T = q1c((j, $) => {
    const H = _.current;
    if (j.type === "browser-bookmark-folder") {
      if ($.kind !== "between") return;
      const Q = H.findIndex(ie => V4(ie) && ie.id === j.folderId);
      if (Q < 0) return;
      const X = [...H],
        [ee] = X.splice(Q, 1),
        te = Q < $.index ? $.index - 1 : $.index;
      X.splice(te, 0, ee), b.current(X);
      return;
    }
    const W = j.url,
      {
        filtered: z,
        bookmark: K
      } = x$C(H, W),
      G = K ?? {
        url: j.url,
        title: j.title,
        favicon: j.favicon ?? "",
        timestamp: Date.now()
      },
      Y = K ? z : [...H];
    switch ($.kind) {
      case "between":
        {
          const Q = K ? H.findIndex(ee => !V4(ee) && ee.url === W) : -1;
          let X = $.index;
          Q >= 0 && Q < $.index && X--, Y.splice(Math.min(X, Y.length), 0, G), b.current(Y);
          break;
        }
      case "on-folder":
        {
          b.current(Y.map(Q => V4(Q) && Q.id === $.folderId ? {
            ...Q,
            children: [...Q.children, G]
          } : Q));
          break;
        }
      case "in-folder":
        {
          const Q = H.find(ee => V4(ee) && ee.id === $.folderId),
            X = K ? Q?.children.findIndex(ee => ee.url === W) ?? -1 : -1;
          b.current(Y.map(ee => {
            if (!V4(ee) || ee.id !== $.folderId) return ee;
            const te = [...ee.children];
            let ie = $.childIndex;
            return X >= 0 && X < $.childIndex && ie--, te.splice(Math.min(ie, te.length), 0, G), {
              ...ee,
              children: te
            };
          }));
          break;
        }
    }
  }, []);
  JUi(() => {
    if (!g || u || !a.current) return;
    const j = a.current,
      $ = W => {
        const z = j.getBoundingClientRect();
        if (W.clientX >= z.left && W.clientX <= z.right && W.clientY >= z.top && W.clientY <= z.bottom) {
          const G = Math.max(z.top, Math.min(W.clientY, z.bottom));
          c(g9s(j, G));
        } else c(null);
      },
      H = j.ownerDocument;
    return H.addEventListener("mousemove", $), () => {
      H.removeEventListener("mousemove", $), c(null);
    };
  }, [g, u]), JUi(() => {
    if (!f) return;
    const j = f.internalDropRef;
    return j.current = ($, H, W) => {
      if (!a.current) return;
      const z = a.current.getBoundingClientRect();
      if (!(H >= z.left && H <= z.right && W >= z.top && W <= z.bottom)) return;
      const G = Math.max(z.top, Math.min(W, z.bottom));
      T($, g9s(a.current, G)), c(null);
    }, () => {
      j.current = null;
    };
  }, [f, T]);
  const I = q1c((j, $) => {
      if (j.button !== 0) return;
      const H = j.clientX,
        W = j.clientY,
        z = j.currentTarget,
        K = z.ownerDocument,
        G = K.defaultView ?? window,
        Y = z.getBoundingClientRect(),
        Q = j.clientX - Y.left,
        X = j.clientY - Y.top;
      let ee = !1,
        te = !1,
        ie = null,
        re = null;
      const se = de => {
          if (de.kind === "on-folder" || !a.current) return !1;
          const ue = a.current.getBoundingClientRect().top + de.indicatorY;
          return ue >= Y.top - 1 && ue <= Y.bottom + 1;
        },
        oe = de => {
          const ue = de.clientX - H,
            pe = de.clientY - W;
          if (!ee && Math.sqrt(ue * ue + pe * pe) > 5 && (ee = !0, h.current = !0, d($), w.current?.(!0), ie = K.createElement("style"), ie.textContent = "* { cursor: grabbing !important; }", K.head.appendChild(ie), re = z.cloneNode(!0), re.style.position = "fixed", re.style.width = `${Y.width}px`, re.style.opacity = "0.7", re.style.pointerEvents = "none", re.style.zIndex = "9999", re.style.transition = "none", re.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)", re.style.willChange = "transform", re.style.left = `${de.clientX - Q}px`, re.style.top = `${de.clientY - X}px`, K.body.appendChild(re)), ee) {
            re && (re.style.left = `${de.clientX - Q}px`, re.style.top = `${de.clientY - X}px`);
            const me = y.current(de.clientX, de.clientY);
            if (me !== te && (te = me, k.current?.(me && $.type === "browser-url")), a.current) {
              const fe = a.current.getBoundingClientRect();
              if (de.clientX < fe.left || de.clientX > fe.right || de.clientY < fe.top || de.clientY > fe.bottom) c(null);else {
                const ge = Math.max(fe.top, Math.min(de.clientY, fe.bottom)),
                  _e = g9s(a.current, ge);
                se(_e) || $.type === "browser-bookmark-folder" && _e.kind !== "between" ? c(null) : c(_e);
              }
            }
          }
        },
        le = de => {
          de.preventDefault();
        },
        ce = () => {
          K.removeEventListener("mousemove", oe), K.removeEventListener("mouseup", ae), K.removeEventListener("selectstart", le), ie?.remove(), re?.remove(), k.current?.(!1), w.current?.(!1);
        },
        ae = de => {
          if (p.current?.(), p.current = null, ee && a.current) if (y.current(de.clientX, de.clientY)) $.type === "browser-url" && S.current?.($.url, de.clientY);else {
            const ue = a.current.getBoundingClientRect();
            if (de.clientX >= ue.left && de.clientX <= ue.right && de.clientY >= ue.top && de.clientY <= ue.bottom) {
              const me = g9s(a.current, de.clientY);
              !se(me) && ($.type !== "browser-bookmark-folder" || me.kind === "between") && T($, me);
            }
          }
          d(null), c(null), G.requestAnimationFrame(() => {
            h.current = !1;
          });
        };
      K.addEventListener("mousemove", oe), K.addEventListener("mouseup", ae), K.addEventListener("selectstart", le), p.current = ce;
    }, [T]),
    A = (u !== null || g !== null) && l !== null && l.kind !== "on-folder",
    P = l?.kind === "between" || l?.kind === "in-folder" ? l.indicatorY : null,
    M = l?.kind === "on-folder" ? l.folderId : null,
    N = u !== null || g !== null,
    O = Cee(null),
    U = Xg_(() => ({
      onItemMouseDown: I,
      draggedData: u,
      didDragRef: h,
      dropTargetFolderId: M,
      isReordering: N,
      internalDropRef: O
    }), [I, u, M, N]);
  return Ub(s9n.Provider, {
    value: U,
    children: rQ("div", {
      "data-browser-favorites-reorder-list": "",
      "data-dragging": N || void 0,
      ref: a,
      className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf",
      children: [t, A && P !== null && Ub("div", {
        "data-drop-indicator": "",
        style: {
          top: P
        },
        className: "glass-10l6tqk glass-134kyd4 glass-1qo02jc glass-2tmxiw glass-1x013yy glass-1mwixv5 glass-khy7du glass-10fahxt glass-h8f9bh glass-47corl glass-1vjfegm glass-13b0p5u"
      })]
    })
  });
}
function Jg_(t) {
  const e = ann(57),
    {
      contextMenuExtra: n,
      favicon: i,
      onOpen: r,
      onOpenInBackground: s,
      onRemove: o,
      query: a,
      secondaryActions: l,
      title: c,
      url: u
    } = t;
  let d;
  e[0] !== l ? (d = l === void 0 ? [] : l, e[0] = l, e[1] = d) : d = e[1];
  const h = d,
    [p, f] = nXe(!1),
    g = z1c(s9n),
    _ = g?.draggedData,
    b = _?.type === "browser-url" && _.url === u;
  let y;
  e[2] !== g?.didDragRef.current || e[3] !== r || e[4] !== s || e[5] !== u ? (y = X => {
    if (g?.didDragRef.current) {
      X.preventDefault(), X.stopPropagation();
      return;
    }
    if (vr ? X.metaKey : X.ctrlKey) {
      X.preventDefault(), X.stopPropagation(), s(u);
      return;
    }
    r(u, X);
  }, e[2] = g?.didDragRef.current, e[3] = r, e[4] = s, e[5] = u, e[6] = y) : y = e[6];
  const S = y;
  let k;
  e[7] !== g || e[8] !== i || e[9] !== c || e[10] !== u ? (k = X => {
    X.button === 1 && X.preventDefault(), X.button === 0 && g?.onItemMouseDown(X, {
      type: "browser-url",
      url: u,
      title: c,
      favicon: i
    });
  }, e[7] = g, e[8] = i, e[9] = c, e[10] = u, e[11] = k) : k = e[11];
  const w = k;
  let T;
  e[12] !== s || e[13] !== u ? (T = X => {
    X.button === 1 && (X.preventDefault(), X.stopPropagation(), s(u));
  }, e[12] = s, e[13] = u, e[14] = T) : T = e[14];
  const I = T,
    A = b || void 0,
    P = g?.isReordering ? K1c.reorderingRow : void 0;
  let M;
  e[15] !== i ? (M = Ub(Tw.RowLeading, {
    faviconUrl: i
  }), e[15] = i, e[16] = M) : M = e[16];
  let N;
  e[17] !== a || e[18] !== c ? (N = Qg_(c, a), e[17] = a, e[18] = c, e[19] = N) : N = e[19];
  let O;
  e[20] !== N ? (O = Ub(Tw.RowTitle, {
    children: N
  }), e[20] = N, e[21] = O) : O = e[21];
  let U;
  e[22] !== S || e[23] !== w || e[24] !== I || e[25] !== O || e[26] !== M || e[27] !== c ? (U = rQ(Tw.RowButton, {
    "aria-label": c,
    onClick: S,
    onMouseDown: w,
    onMouseUp: I,
    children: [M, O]
  }), e[22] = S, e[23] = w, e[24] = I, e[25] = O, e[26] = M, e[27] = c, e[28] = U) : U = e[28];
  let j;
  e[29] !== o ? (j = o && Ub(Tw.RowActions, {
    children: Ub(co, {
      "aria-label": "Remove",
      icon: "trash",
      onClick: o,
      size: "sm"
    })
  }), e[29] = o, e[30] = j) : j = e[30];
  let $;
  e[31] !== p || e[32] !== U || e[33] !== j || e[34] !== P ? ($ = rQ(Tw.Row, {
    active: p,
    rootStyle: P,
    children: [U, j]
  }), e[31] = p, e[32] = U, e[33] = j, e[34] = P, e[35] = $) : $ = e[35];
  let H;
  e[36] !== $ || e[37] !== A ? (H = Ub(vl.Trigger, {
    children: Ub("div", {
      "data-browser-favorites-row": "",
      "data-dragging": A,
      className: "glass-1m7xq66 glass-u7q0jx",
      children: $
    })
  }), e[36] = $, e[37] = A, e[38] = H) : H = e[38];
  let W;
  e[39] !== r || e[40] !== u ? (W = Ub(vl.Item, {
    onSelect: () => r(u),
    children: "Open"
  }), e[39] = r, e[40] = u, e[41] = W) : W = e[41];
  let z;
  e[42] !== s || e[43] !== u ? (z = Ub(vl.Item, {
    onSelect: () => s(u),
    children: "Open in New Tab"
  }), e[42] = s, e[43] = u, e[44] = z) : z = e[44];
  let K;
  e[45] !== W || e[46] !== z ? (K = rQ(vl.Section, {
    children: [W, z]
  }), e[45] = W, e[46] = z, e[47] = K) : K = e[47];
  let G;
  e[48] !== h ? (G = h.length > 0 && Ub(vl.Section, {
    children: h.map(P$C)
  }), e[48] = h, e[49] = G) : G = e[49];
  let Y;
  e[50] !== n || e[51] !== K || e[52] !== G ? (Y = rQ(vl.Content, {
    "aria-label": "Browser library actions",
    maxWidth: kI,
    minWidth: GM,
    children: [K, n, G]
  }), e[50] = n, e[51] = K, e[52] = G, e[53] = Y) : Y = e[53];
  let Q;
  return e[54] !== H || e[55] !== Y ? (Q = rQ(vl, {
    onOpenChange: f,
    children: [H, Y]
  }), e[54] = H, e[55] = Y, e[56] = Q) : Q = e[56], Q;
}
function P$C(t) {
  return Ub(vl.Item, {
    onSelect: t.handleSelect,
    children: t.label
  }, t.label);
}
function V1c(t) {
  const e = ann(30),
    {
      bookmark: n,
      currentFolderId: i,
      displayFavicon: r,
      displayTitle: s,
      folders: o,
      onCreateFolderAndMove: a,
      onMoveToFolder: l,
      onMoveToTopLevel: c,
      onNavigate: u,
      onOpenInBackground: d,
      onRemove: h,
      onRename: p,
      query: f
    } = t,
    g = o === void 0 ? tv_ : o;
  let _;
  e[0] !== n || e[1] !== p ? (_ = p ? [{
    handleSelect: () => p(n),
    label: "Rename"
  }] : [], e[0] = n, e[1] = p, e[2] = _) : _ = e[2];
  let b;
  e[3] !== n.url || e[4] !== h ? (b = {
    handleSelect: () => h(n.url),
    label: "Remove Favorite"
  }, e[3] = n.url, e[4] = h, e[5] = b) : b = e[5];
  let y;
  e[6] !== _ || e[7] !== b ? (y = [..._, b], e[6] = _, e[7] = b, e[8] = y) : y = e[8];
  const S = y;
  let k;
  if (e[9] !== n.url || e[10] !== i || e[11] !== g || e[12] !== a || e[13] !== l || e[14] !== c) {
    let P;
    e[16] !== i ? (P = U => U.id !== i, e[16] = i, e[17] = P) : P = e[17];
    const M = g.filter(P),
      O = (i !== void 0 || M.length > 0) && l && c;
    k = O || a ? Ub(vl.Section, {
      children: O ? rQ(vl.SubMenu, {
        children: [Ub(vl.SubMenuTrigger, {
          children: "Move to"
        }), rQ(vl.SubMenuContent, {
          "aria-label": "Move to folder",
          maxWidth: kI,
          minWidth: GM,
          children: [i !== void 0 && Ub(vl.Section, {
            children: Ub(vl.Item, {
              onSelect: () => c?.(n.url),
              children: "Favorites"
            })
          }), M.length > 0 && Ub(vl.Section, {
            children: M.map(U => Ub(vl.Item, {
              onSelect: () => l?.(n.url, U.id),
              children: U.name
            }, U.id))
          }), a && Ub(vl.Section, {
            children: Ub(vl.Item, {
              onSelect: () => a(n.url),
              children: "New Folder"
            })
          })]
        })]
      }) : Ub(vl.Item, {
        onSelect: () => a?.(n.url),
        children: "New Folder"
      })
    }) : void 0, e[9] = n.url, e[10] = i, e[11] = g, e[12] = a, e[13] = l, e[14] = c, e[15] = k;
  } else k = e[15];
  const w = k,
    T = r ?? n.favicon;
  let I;
  e[18] !== n || e[19] !== s ? (I = Zg_(n, s), e[18] = n, e[19] = s, e[20] = I) : I = e[20];
  let A;
  return e[21] !== n.url || e[22] !== w || e[23] !== u || e[24] !== d || e[25] !== f || e[26] !== S || e[27] !== T || e[28] !== I ? (A = Ub(Jg_, {
    contextMenuExtra: w,
    favicon: T,
    onOpen: u,
    onOpenInBackground: d,
    query: f,
    secondaryActions: S,
    title: I,
    url: n.url
  }), e[21] = n.url, e[22] = w, e[23] = u, e[24] = d, e[25] = f, e[26] = S, e[27] = T, e[28] = I, e[29] = A) : A = e[29], A;
}
function M$C(t) {
  const e = ann(78),
    {
      folder: n,
      folders: i,
      onCreateFolderAndMove: r,
      onDeleteFolder: s,
      onMoveToFolder: o,
      onMoveToTopLevel: a,
      onNavigate: l,
      onOpenInBackground: c,
      onRemove: u,
      onRename: d,
      onRenameFolder: h,
      query: p
    } = t,
    [f, g] = nXe(!1),
    [_, b] = nXe(!1),
    y = Cee(null),
    [S, k] = nXe(0),
    w = z1c(s9n),
    T = w?.dropTargetFolderId === n.id,
    I = w?.draggedData,
    A = I?.type === "browser-bookmark-folder" && I.folderId === n.id;
  let P;
  e[0] !== w || e[1] !== n.id || e[2] !== n.name ? (P = ge => {
    ge.button === 0 && w?.onItemMouseDown(ge, {
      type: "browser-bookmark-folder",
      folderId: n.id,
      name: n.name
    });
  }, e[0] = w, e[1] = n.id, e[2] = n.name, e[3] = P) : P = e[3];
  const M = P;
  let N, O;
  e[4] !== f ? (N = () => {
    if (!y.current || !f) {
      k(0);
      return;
    }
    k(y.current.scrollHeight);
    const ge = new ResizeObserver(() => {
      y.current && k(y.current.scrollHeight);
    });
    return ge.observe(y.current), () => ge.disconnect();
  }, O = [f], e[4] = f, e[5] = N, e[6] = O) : (N = e[5], O = e[6]), JUi(N, O);
  let U;
  e[7] !== w?.didDragRef.current ? (U = ge => {
    if (w?.didDragRef.current) {
      ge.preventDefault(), ge.stopPropagation();
      return;
    }
    g(D$C);
  }, e[7] = w?.didDragRef.current, e[8] = U) : U = e[8];
  const j = U;
  let $;
  e[9] !== n || e[10] !== h ? ($ = () => {
    h(n);
  }, e[9] = n, e[10] = h, e[11] = $) : $ = e[11];
  const H = $;
  let W;
  e[12] !== n.id || e[13] !== s ? (W = () => {
    s(n.id);
  }, e[12] = n.id, e[13] = s, e[14] = W) : W = e[14];
  const z = W,
    K = A || void 0,
    G = n.id,
    Y = _ || T,
    Q = w?.isReordering ? K1c.reorderingRow : void 0,
    X = n.name,
    ee = f ? "folder-opened" : "folder";
  let te;
  e[15] !== ee ? (te = Ub(Tw.RowLeading, {
    icon: ee
  }), e[15] = ee, e[16] = te) : te = e[16];
  let ie;
  e[17] !== n.name || e[18] !== p ? (ie = Qg_(n.name, p), e[17] = n.name, e[18] = p, e[19] = ie) : ie = e[19];
  let re;
  e[20] !== ie ? (re = Ub(Tw.RowTitle, {
    children: ie
  }), e[20] = ie, e[21] = re) : re = e[21];
  let se;
  e[22] !== n.name || e[23] !== M || e[24] !== j || e[25] !== f || e[26] !== te || e[27] !== re ? (se = rQ(Tw.RowButton, {
    "aria-expanded": f,
    "aria-label": X,
    onClick: j,
    onMouseDown: M,
    children: [te, re]
  }), e[22] = n.name, e[23] = M, e[24] = j, e[25] = f, e[26] = te, e[27] = re, e[28] = se) : se = e[28];
  let oe;
  e[29] !== Q || e[30] !== se || e[31] !== Y ? (oe = Ub(vl.Trigger, {
    children: Ub("div", {
      "data-browser-favorites-folder-header": "",
      children: Ub(Tw.Row, {
        active: Y,
        rootStyle: Q,
        children: se
      })
    })
  }), e[29] = Q, e[30] = se, e[31] = Y, e[32] = oe) : oe = e[32];
  let le;
  e[33] !== H ? (le = Ub(vl.Section, {
    children: Ub(vl.Item, {
      onSelect: H,
      children: "Rename Folder"
    })
  }), e[33] = H, e[34] = le) : le = e[34];
  let ce;
  e[35] !== z ? (ce = Ub(vl.Section, {
    children: Ub(vl.Item, {
      onSelect: z,
      children: "Delete Folder"
    })
  }), e[35] = z, e[36] = ce) : ce = e[36];
  let ae;
  e[37] !== le || e[38] !== ce ? (ae = rQ(vl.Content, {
    "aria-label": "Folder actions",
    maxWidth: kI,
    minWidth: GM,
    children: [le, ce]
  }), e[37] = le, e[38] = ce, e[39] = ae) : ae = e[39];
  let de;
  e[40] !== oe || e[41] !== ae ? (de = rQ(vl, {
    onOpenChange: b,
    children: [oe, ae]
  }), e[40] = oe, e[41] = ae, e[42] = de) : de = e[42];
  let ue;
  e[43] !== S ? (ue = {
    height: S
  }, e[43] = S, e[44] = ue) : ue = e[44];
  let pe;
  if (e[45] !== n.children || e[46] !== n.id || e[47] !== i || e[48] !== r || e[49] !== o || e[50] !== a || e[51] !== l || e[52] !== c || e[53] !== u || e[54] !== d || e[55] !== p) {
    let ge;
    e[57] !== n.id || e[58] !== i || e[59] !== r || e[60] !== o || e[61] !== a || e[62] !== l || e[63] !== c || e[64] !== u || e[65] !== d || e[66] !== p ? (ge = _e => Ub(V1c, {
      bookmark: _e,
      currentFolderId: n.id,
      folders: i,
      onCreateFolderAndMove: r,
      onMoveToFolder: o,
      onMoveToTopLevel: a,
      onNavigate: l,
      onOpenInBackground: c,
      onRemove: u,
      onRename: d,
      query: p
    }, _e.url), e[57] = n.id, e[58] = i, e[59] = r, e[60] = o, e[61] = a, e[62] = l, e[63] = c, e[64] = u, e[65] = d, e[66] = p, e[67] = ge) : ge = e[67], pe = n.children.map(ge), e[45] = n.children, e[46] = n.id, e[47] = i, e[48] = r, e[49] = o, e[50] = a, e[51] = l, e[52] = c, e[53] = u, e[54] = d, e[55] = p, e[56] = pe;
  } else pe = e[56];
  let me;
  e[68] !== pe ? (me = Ub("div", {
    "data-browser-favorites-folder-children": "",
    ref: y,
    className: "glass-78zum5 glass-dt5ytf glass-gz2kjz",
    children: pe
  }), e[68] = pe, e[69] = me) : me = e[69];
  let fe;
  e[70] !== ue || e[71] !== me ? (fe = Ub("div", {
    "data-browser-favorites-folder-content": "",
    style: ue,
    className: "glass-6ikm8r glass-10wlt62 glass-ua3uq3 glass-4wkmsb glass-g3p6pi glass-12w9bfk glass-6ekqhr",
    children: me
  }), e[70] = ue, e[71] = me, e[72] = fe) : fe = e[72];
  let be;
  return e[73] !== n.id || e[74] !== de || e[75] !== fe || e[76] !== K ? (be = rQ("div", {
    "data-dragging": K,
    "data-folder-id": G,
    className: "glass-78zum5 glass-dt5ytf glass-1m7xq66 glass-u7q0jx",
    children: [de, fe]
  }), e[73] = n.id, e[74] = de, e[75] = fe, e[76] = K, e[77] = be) : be = e[77], be;
}
function D$C(t) {
  return !t;
}
function ev_(t) {
  const e = ann(14),
    {
      displayFavicon: n,
      displayTitle: i,
      entry: r,
      onNavigate: s,
      onOpenInBackground: o,
      onRemove: a,
      query: l
    } = t;
  let c;
  e[0] !== r.url || e[1] !== a ? (c = () => {
    a(r.url);
  }, e[0] = r.url, e[1] = a, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== u ? (d = [{
    handleSelect: u,
    label: "Remove from History"
  }], e[3] = u, e[4] = d) : d = e[4];
  const h = d,
    p = i || r.title || r.url,
    f = n ?? r.favicon;
  let g;
  return e[5] !== r.url || e[6] !== s || e[7] !== o || e[8] !== l || e[9] !== u || e[10] !== h || e[11] !== f || e[12] !== p ? (g = Ub(Jg_, {
    favicon: f,
    onOpen: s,
    onOpenInBackground: o,
    onRemove: u,
    query: l,
    secondaryActions: h,
    title: p,
    url: r.url
  }), e[5] = r.url, e[6] = s, e[7] = o, e[8] = l, e[9] = u, e[10] = h, e[11] = f, e[12] = p, e[13] = g) : g = e[13], g;
}
function N$C(t) {
  const e = ann(8),
    {
      children: n,
      group: i,
      onClear: r
    } = t,
    [s, o] = nXe(!1);
  let a;
  e[0] !== i || e[1] !== r ? (a = Ub(L$C, {
    group: i,
    onClear: r
  }), e[0] = i, e[1] = r, e[2] = a) : a = e[2];
  let l;
  return e[3] !== n || e[4] !== s || e[5] !== i.label || e[6] !== a ? (l = Ub(Tw.CollapsibleGroup, {
    actions: a,
    collapsed: s,
    label: i.label,
    onCollapsedChange: o,
    children: n
  }), e[3] = n, e[4] = s, e[5] = i.label, e[6] = a, e[7] = l) : l = e[7], l;
}
function L$C(t) {
  const e = ann(8),
    {
      group: n,
      onClear: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = () => {
    i(n);
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== n.label ? (o = n.label.toLowerCase(), e[3] = n.label, e[4] = o) : o = e[4];
  const a = `Clear ${o}`;
  let l;
  return e[5] !== s || e[6] !== a ? (l = Ub(co, {
    "aria-label": a,
    icon: "trash",
    onClick: s,
    size: "sm"
  }), e[5] = s, e[6] = a, e[7] = l) : l = e[7], l;
}
function O$C(t) {
  const e = ann(103),
    {
      automationService: n,
      isBookmarkBarVisible: i,
      isPointOverPage: r,
      onBookmarkBarVisibleChange: s,
      onDragActiveChange: o,
      onDragOverPageChange: a,
      onDropOnPage: l,
      onNavigate: c,
      onOpenInBackground: u
    } = t,
    d = Qe(r0),
    {
      bookmarkData: h,
      history: p
    } = C$C(n),
    {
      bookmarkBarItems: f,
      favorites: g
    } = h,
    [_, b] = nXe(""),
    [y, S] = nXe(null);
  let k;
  e[0] !== f ? (k = f.filter(V4), e[0] = f, e[1] = k) : k = e[1];
  const w = k;
  let T;
  e[2] !== g ? (T = new Map(g.map($$C)), e[2] = g, e[3] = T) : T = e[3];
  const I = T;
  let A;
  e[4] !== p ? (A = new Map(p.map(j$C)), e[4] = p, e[5] = A) : A = e[5];
  const P = A;
  let M;
  e[6] !== _ ? (M = _.trim(), e[6] = _, e[7] = M) : M = e[7];
  const N = M;
  let O;
  e: {
    if (!N) {
      let Ne;
      e[8] === Symbol.for("react.memo_cache_sentinel") ? (Ne = [], e[8] = Ne) : Ne = e[8], O = Ne;
      break e;
    }
    let He;
    if (e[9] !== g || e[10] !== I || e[11] !== p || e[12] !== P || e[13] !== N) {
      let Ne;
      e[15] !== I || e[16] !== P ? (Ne = tt => ({
        favorite: I.get(tt.url),
        historyEntry: P.get(tt.url),
        url: tt.url,
        title: tt.title,
        favicon: tt.favicon
      }), e[15] = I, e[16] = P, e[17] = Ne) : Ne = e[17], He = Gvs(N, p, g).filter(U$C).map(Ne), e[9] = g, e[10] = I, e[11] = p, e[12] = P, e[13] = N, e[14] = He;
    } else He = e[14];
    O = He;
  }
  const U = O;
  let j;
  e[18] !== U ? (j = U.filter(B$C), e[18] = U, e[19] = j) : j = e[19];
  const $ = j;
  let H;
  e[20] !== U ? (H = U.filter(F$C), e[20] = U, e[21] = H) : H = e[21];
  const W = H;
  let z;
  e[22] !== p ? (z = I$C(p), e[22] = p, e[23] = z) : z = e[23];
  const K = z;
  let G;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (G = He => {
    He || S(null);
  }, e[24] = G) : G = e[24];
  const Y = G;
  let Q;
  e[25] !== n || e[26] !== y ? (Q = He => {
    if (y) {
      e: switch (y.type) {
        case "rename-bookmark":
          {
            n.renameBookmark(y.bookmark.url, He, qo.PROFILE);
            break e;
          }
        case "rename-folder":
          {
            n.renameFolder(y.folder.id, He, qo.PROFILE);
            break e;
          }
        case "create-folder":
          {
            const Ne = n.createBookmarkFolder(He, qo.PROFILE),
              tt = n.getBookmarkBarItems(qo.PROFILE);
            n.saveBookmarkBarItems([...tt, Ne], qo.PROFILE), y.moveBookmarkUrl && n.moveBookmarkToFolder(y.moveBookmarkUrl, Ne.id, void 0, qo.PROFILE);
            break e;
          }
        default:
      }
      S(null);
    }
  }, e[25] = n, e[26] = y, e[27] = Q) : Q = e[27];
  const X = Q;
  let ee;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (ee = He => {
    S({
      type: "rename-bookmark",
      bookmark: He
    });
  }, e[28] = ee) : ee = e[28];
  const te = ee;
  let ie;
  e[29] !== n ? (ie = He => {
    n.removeBookmark(He, qo.PROFILE);
  }, e[29] = n, e[30] = ie) : ie = e[30];
  const re = ie;
  let se;
  e[31] !== n ? (se = He => {
    n.removeHistoryEntry(He);
  }, e[31] = n, e[32] = se) : se = e[32];
  const oe = se;
  let le;
  e[33] !== n || e[34] !== d ? (le = async He => {
    if ((await d.openDialog({
      title: "Clear History",
      message: `Remove ${He.entries.length} entries from "${He.label}"?`,
      primaryButton: {
        id: "clear",
        label: "Clear"
      },
      cancelButton: {
        id: "cancel",
        label: "Cancel"
      }
    })) === "clear") for (const tt of He.entries) n.removeHistoryEntry(tt.url);
  }, e[33] = n, e[34] = d, e[35] = le) : le = e[35];
  const ce = le;
  let ae;
  e[36] !== n ? (ae = (He, Ne) => {
    n.moveBookmarkToFolder(He, Ne, void 0, qo.PROFILE);
  }, e[36] = n, e[37] = ae) : ae = e[37];
  const de = ae;
  let ue;
  e[38] !== n ? (ue = He => {
    const Ne = n.getBookmarkBarItems(qo.PROFILE);
    n.moveBookmarkToBarAt(He, Ne.length, qo.PROFILE);
  }, e[38] = n, e[39] = ue) : ue = e[39];
  const pe = ue;
  let me;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (me = He => {
    S({
      type: "create-folder",
      moveBookmarkUrl: He
    });
  }, e[40] = me) : me = e[40];
  const fe = me;
  let be;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (be = () => {
    S({
      type: "create-folder",
      moveBookmarkUrl: null
    });
  }, e[41] = be) : be = e[41];
  const ge = be;
  let _e;
  e[42] !== i || e[43] !== s ? (_e = () => {
    s?.(!i);
  }, e[42] = i, e[43] = s, e[44] = _e) : _e = e[44];
  const Ee = _e;
  let ye;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (ye = He => {
    S({
      type: "rename-folder",
      folder: He
    });
  }, e[45] = ye) : ye = e[45];
  const Te = ye;
  let Ce;
  e[46] !== n ? (Ce = He => {
    n.deleteFolder(He, qo.PROFILE);
  }, e[46] = n, e[47] = Ce) : Ce = e[47];
  const De = Ce;
  let Re;
  e[48] !== n ? (Re = He => {
    n.saveBookmarkBarItems(He, qo.PROFILE);
  }, e[48] = n, e[49] = Re) : Re = e[49];
  const Me = Re,
    Fe = y?.type === "rename-bookmark" ? "Rename favorite" : y?.type === "rename-folder" ? "Rename folder" : y?.type === "create-folder" ? "New folder" : "",
    we = y?.type === "create-folder" ? "Create" : "Save",
    $e = y?.type === "create-folder" ? "Folder name" : void 0;
  let Le;
  e[50] !== y ? (Le = y?.type === "rename-bookmark" ? Zg_(y.bookmark, suc(y.bookmark.url, y.bookmark.title)) : y?.type === "rename-folder" ? y.folder.name : "", e[50] = y, e[51] = Le) : Le = e[51];
  const qe = Le,
    Ue = N.length > 0,
    Pe = !Ue && f.length === 0 && p.length === 0,
    Oe = Ue && U.length === 0;
  let Je;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (Je = He => b(He.currentTarget.value), e[52] = Je) : Je = e[52];
  let it;
  e[53] !== _ ? (it = Ub(Tw.Header, {
    children: Ub(ww, {
      "aria-label": "Search favorites and history",
      onChange: Je,
      placeholder: "Search",
      spellCheck: !1,
      startIcon: "magnifying-glass",
      type: "search",
      value: _
    })
  }), e[53] = _, e[54] = it) : it = e[54];
  let rt;
  e[55] !== Pe ? (rt = Pe && Ub(Tw.Empty, {
    icon: "star-empty",
    title: "No favorites or history yet."
  }), e[55] = Pe, e[56] = rt) : rt = e[56];
  let Ke;
  e[57] !== Oe || e[58] !== N ? (Ke = Oe && Ub(Tw.Empty, {
    icon: "search",
    title: rQ(eji, {
      children: ['No matches for "', N, '".']
    })
  }), e[57] = Oe, e[58] = N, e[59] = Ke) : Ke = e[59];
  let nt;
  e[60] !== f || e[61] !== $ || e[62] !== w || e[63] !== De || e[64] !== re || e[65] !== ce || e[66] !== oe || e[67] !== de || e[68] !== pe || e[69] !== Me || e[70] !== Ee || e[71] !== Oe || e[72] !== K || e[73] !== W || e[74] !== i || e[75] !== Pe || e[76] !== r || e[77] !== s || e[78] !== o || e[79] !== a || e[80] !== l || e[81] !== c || e[82] !== u || e[83] !== Ue || e[84] !== N ? (nt = !Pe && !Oe && Ub(A$C, {
    isPointOverPage: r,
    onDragActiveChange: o,
    onDragOverPageChange: a,
    onDropOnPage: l,
    children: Ub("div", {
      className: "glass-78zum5 glass-dt5ytf",
      children: Ue ? rQ(eji, {
        children: [$.length > 0 && Ub(Tw.Group, {
          label: "Favorites",
          children: $.map(He => {
            const Ne = He.favorite;
            return Ne ? Ub(V1c, {
              bookmark: Ne,
              displayFavicon: He.favicon,
              displayTitle: He.title,
              folders: w,
              onCreateFolderAndMove: fe,
              onMoveToFolder: de,
              onMoveToTopLevel: pe,
              onNavigate: c,
              onOpenInBackground: u,
              onRemove: re,
              onRename: te,
              query: N
            }, Ne.url) : null;
          })
        }), W.length > 0 && Ub(Tw.Group, {
          label: "History",
          children: W.map(He => {
            const Ne = He.historyEntry;
            return Ne ? Ub(ev_, {
              displayFavicon: He.favicon,
              displayTitle: He.title,
              entry: Ne,
              onNavigate: c,
              onOpenInBackground: u,
              onRemove: oe,
              query: N
            }, Ne.url) : null;
          })
        })]
      }) : rQ(eji, {
        children: [f.length > 0 && Ub(Tw.Group, {
          actions: rQ(eji, {
            children: [s && Ub(Cs, {
              content: Ub(to, {
                title: i ? "Unpin Bookmark Bar" : "Pin Bookmark Bar"
              }),
              placement: "bottom",
              children: Ub(co, {
                "aria-label": i ? "Unpin bookmark bar" : "Pin bookmark bar",
                tone: "tertiary",
                icon: i ? "pin-slash" : "pin",
                onClick: Ee,
                size: "sm"
              })
            }), Ub(co, {
              "aria-label": "New folder",
              icon: "new-folder",
              onClick: ge,
              size: "sm"
            })]
          }),
          label: "Favorites",
          children: Ub(R$C, {
            isPointOverPage: r,
            items: f,
            onDragActiveChange: o,
            onDragOverPageChange: a,
            onDropOnPage: l,
            onReorder: Me,
            children: f.map(He => V4(He) ? Ub(M$C, {
              folder: He,
              folders: w,
              onCreateFolderAndMove: fe,
              onDeleteFolder: De,
              onMoveToFolder: de,
              onMoveToTopLevel: pe,
              onNavigate: c,
              onOpenInBackground: u,
              onRemove: re,
              onRename: te,
              onRenameFolder: Te,
              query: N
            }, He.id) : Ub(V1c, {
              bookmark: He,
              folders: w,
              onCreateFolderAndMove: fe,
              onMoveToFolder: de,
              onMoveToTopLevel: pe,
              onNavigate: c,
              onOpenInBackground: u,
              onRemove: re,
              onRename: te,
              query: N
            }, He.url))
          })
        }), K.map(He => Ub(N$C, {
          group: He,
          onClear: ce,
          children: He.entries.map(Ne => Ub(ev_, {
            entry: Ne,
            onNavigate: c,
            onOpenInBackground: u,
            onRemove: oe,
            query: N
          }, Ne.url))
        }, He.label))]
      })
    })
  }), e[60] = f, e[61] = $, e[62] = w, e[63] = De, e[64] = re, e[65] = ce, e[66] = oe, e[67] = de, e[68] = pe, e[69] = Me, e[70] = Ee, e[71] = Oe, e[72] = K, e[73] = W, e[74] = i, e[75] = Pe, e[76] = r, e[77] = s, e[78] = o, e[79] = a, e[80] = l, e[81] = c, e[82] = u, e[83] = Ue, e[84] = N, e[85] = nt) : nt = e[85];
  let ze;
  e[86] !== rt || e[87] !== Ke || e[88] !== nt ? (ze = rQ(Tw.Scroll, {
    children: [rt, Ke, nt]
  }), e[86] = rt, e[87] = Ke, e[88] = nt, e[89] = ze) : ze = e[89];
  let ct;
  e[90] !== it || e[91] !== ze ? (ct = rQ(Tw, {
    "aria-label": "Browser library",
    background: "transparent",
    children: [it, ze]
  }), e[90] = it, e[91] = ze, e[92] = ct) : ct = e[92];
  const ht = y !== null;
  let xe;
  e[93] !== we || e[94] !== qe || e[95] !== $e || e[96] !== Fe || e[97] !== X || e[98] !== ht ? (xe = Ub(OLs, {
    confirmLabel: we,
    initialName: qe,
    onOpenChange: Y,
    onRename: X,
    open: ht,
    placeholder: $e,
    title: Fe
  }), e[93] = we, e[94] = qe, e[95] = $e, e[96] = Fe, e[97] = X, e[98] = ht, e[99] = xe) : xe = e[99];
  let lt;
  return e[100] !== ct || e[101] !== xe ? (lt = rQ(eji, {
    children: [ct, xe]
  }), e[100] = ct, e[101] = xe, e[102] = lt) : lt = e[102], lt;
}
function F$C(t) {
  return t.favorite === void 0;
}
function B$C(t) {
  return t.favorite !== void 0;
}
function U$C(t) {
  return t.type !== "search";
}
function j$C(t) {
  return [t.url, t];
}
function $$C(t) {
  return [t.url, t];
}
var K1c,
  tv_,
  v9s,
  s9n,
  H$C = L({
    "browser-favorites-sidebar.react.js"() {
      "use strict";

      E(), Rt(), Ri(), sTe(), qvs(), OE(), Xx(), Yn(), fu(), z5n(), HWv(), T$C(), K1c = {
        reorderingRow: {
          kWkggS: "glass-1clb08 glass-1iwdaza glass-yftt0y",
          $$css: !0
        }
      }, tv_ = [], v9s = 864e5, s9n = E$C(null);
    }
  });
import { c as W$C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as dht, jsxs as _9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function G$C(t, e) {
  const n = e?.trim();
  if (n) {
    const s = n.match(/ERR_[A-Z0-9_]+/);
    if (s) return s[0];
    if (n.startsWith("HTTP ERROR")) return n;
  }
  const i = t.trim();
  if (!i) return;
  const r = i.match(/ERR_[A-Z0-9_]+/);
  if (r) return r[0];
  if (i.startsWith("HTTP ERROR")) return i;
}
function q$C(t, e) {
  const n = e?.trim() ?? "";
  if (n.startsWith("HTTP ERROR")) return n.match(/HTTP ERROR\s+(\d+)/)?.[1];
  const i = n.match(/Error Code:\s*(-?\d+)/);
  return i ? i[1] : t.match(/Error Code:\s*(-?\d+)/)?.[1];
}
function z$C(t) {
  if (t) try {
    const e = new URL(t);
    return e.host || e.hostname || void 0;
  } catch {
    return;
  }
}
function V$C({
  url: t,
  loadErrorCode: e,
  displayedLocalPort: n,
  isHttpError: i
}) {
  const r = z$C(t);
  return i ? {
    title: "Page isn't working",
    subtitle: r ? `${r} returned an error.` : "The page returned an error."
  } : n !== void 0 && (e === void 0 || iv_.has(e)) ? {
    title: "Can't connect to server",
    subtitle: r ? `${r} refused to connect.` : "The server refused to connect."
  } : {
    title: "Can't connect to server",
    subtitle: r ? `Could not reach ${r}.` : "Could not load this page."
  };
}
function K$C(t, e) {
  if (!e?.trim()) return t;
  const n = e.trim();
  if (t.includes(`(${n})`)) return t;
  const i = t.trim();
  return `${i.endsWith(".") || i.endsWith("?") || i.endsWith("!") ? i : `${i}.`} (${n})`;
}