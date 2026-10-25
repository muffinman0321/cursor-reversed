function KsC(t) {
  const e = V5n(61),
    {
      bookmark: n,
      index: i,
      folders: r,
      isDragInFlight: s,
      onNavigate: o,
      onNavigateBackground: a,
      onRemove: l,
      onRename: c,
      onMoveToFolder: u,
      onReorder: d
    } = t,
    [h, p] = wYe(!1);
  let f;
  e[0] !== n.url ? (f = new FLs({
    itemType: "bookmark",
    url: n.url
  }), e[0] = n.url, e[1] = f) : f = e[1];
  const g = f,
    _ = `bookmark-${i}-${n.url}`;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    x: 0,
    y: 0
  }, e[2] = b) : b = e[2];
  let y;
  e[3] !== g || e[4] !== _ ? (y = {
    id: _,
    data: g,
    dragImageOffset: b,
    onDragStart: XsC
  }, e[3] = g, e[4] = _, e[5] = y) : y = e[5];
  const {
    ref: S,
    isDragging: k
  } = JWe(y);
  let w;
  e[6] !== n ? (w = cuc(n), e[6] = n, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== n.url || e[9] !== o || e[10] !== a ? (I = ae => {
    (vr ? ae.metaKey : ae.ctrlKey) ? (ae.preventDefault(), a(n.url)) : o(n.url);
  }, e[8] = n.url, e[9] = o, e[10] = a, e[11] = I) : I = e[11];
  const A = I,
    P = YsC;
  let M;
  e[12] !== n.url || e[13] !== a ? (M = ae => {
    ae.button === 1 && (ae.preventDefault(), ae.stopPropagation(), a(n.url));
  }, e[12] = n.url, e[13] = a, e[14] = M) : M = e[14];
  const N = M;
  let O;
  e[15] !== n.url || e[16] !== c ? (O = ae => {
    c(n.url, ae);
  }, e[15] = n.url, e[16] = c, e[17] = O) : O = e[17];
  const U = O;
  let j;
  e[18] !== n.url || e[19] !== l ? (j = () => {
    l(n.url);
  }, e[18] = n.url, e[19] = l, e[20] = j) : j = e[20];
  const $ = j;
  let H;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    p(!0);
  }, e[21] = H) : H = e[21];
  const W = H;
  let z;
  e[22] !== i || e[23] !== d ? (z = () => {
    i <= 0 || d(i, 0);
  }, e[22] = i, e[23] = d, e[24] = z) : z = e[24];
  const K = z;
  let G;
  e[25] !== n.url || e[26] !== T ? (G = yT(to, {
    subtitle: n.url,
    title: T
  }), e[25] = n.url, e[26] = T, e[27] = G) : G = e[27];
  const Y = k || void 0;
  let Q;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
    0: {
      className: "glass-jyslct glass-jbqb8w glass-1iuyybk glass-1ep9glq glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1ypdohk glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr"
    },
    1: {
      className: "glass-jyslct glass-jbqb8w glass-1iuyybk glass-1ep9glq glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-byyjgo glass-i9pz9s"
    }
  }, e[28] = Q) : Q = e[28];
  const X = Q[!!k << 0];
  let ee;
  e[29] !== n.favicon ? (ee = yT(auc, {
    size: 14,
    src: n.favicon
  }), e[29] = n.favicon, e[30] = ee) : ee = e[30];
  let te;
  e[31] !== T ? (te = yT("span", {
    children: T
  }), e[31] = T, e[32] = te) : te = e[32];
  let ie;
  e[33] !== S || e[34] !== N || e[35] !== A || e[36] !== Y || e[37] !== X || e[38] !== ee || e[39] !== te ? (ie = yT(vl.Trigger, {
    children: Zye("button", {
      "data-bar-item": !0,
      "data-dragging": Y,
      onAuxClick: N,
      onClick: A,
      onMouseDown: P,
      ref: S,
      type: "button",
      ...X,
      children: [ee, te]
    })
  }), e[33] = S, e[34] = N, e[35] = A, e[36] = Y, e[37] = X, e[38] = ee, e[39] = te, e[40] = ie) : ie = e[40];
  let re;
  e[41] !== s || e[42] !== G || e[43] !== ie ? (re = yT(Cs, {
    content: G,
    disabled: s,
    openDelay: 500,
    children: ie
  }), e[41] = s, e[42] = G, e[43] = ie, e[44] = re) : re = e[44];
  let se;
  e[45] !== n || e[46] !== r || e[47] !== K || e[48] !== $ || e[49] !== u ? (se = yT(zWv, {
    bookmark: n,
    folders: r,
    onMoveToFolder: u,
    onMoveToTop: K,
    onRemove: $,
    onRenameStart: W
  }), e[45] = n, e[46] = r, e[47] = K, e[48] = $, e[49] = u, e[50] = se) : se = e[50];
  let oe;
  e[51] !== re || e[52] !== se ? (oe = Zye(vl, {
    children: [re, se]
  }), e[51] = re, e[52] = se, e[53] = oe) : oe = e[53];
  let le;
  e[54] !== T || e[55] !== U || e[56] !== h ? (le = yT(OLs, {
    initialName: T,
    onOpenChange: p,
    onRename: U,
    open: h
  }), e[54] = T, e[55] = U, e[56] = h, e[57] = le) : le = e[57];
  let ce;
  return e[58] !== oe || e[59] !== le ? (ce = Zye(WWv, {
    children: [oe, le]
  }), e[58] = oe, e[59] = le, e[60] = ce) : ce = e[60], ce;
}
function YsC(t) {
  t.button === 1 && t.preventDefault();
}
function XsC(t) {
  t.currentTarget instanceof HTMLElement && qWv(t, t.currentTarget);
}
function zWv(t) {
  const e = V5n(22),
    {
      bookmark: n,
      folders: i,
      onMoveToFolder: r,
      onMoveToTop: s,
      onRemove: o,
      onRenameStart: a,
      sourceFolderId: l
    } = t;
  let c;
  if (e[0] !== i || e[1] !== l) {
    let b;
    e[3] !== l ? (b = y => y.id !== l, e[3] = l, e[4] = b) : b = e[4], c = i.filter(b), e[0] = i, e[1] = l, e[2] = c;
  } else c = e[2];
  const u = c;
  let d;
  e[5] !== a ? (d = yT(vl.Item, {
    onSelect: a,
    children: "Rename"
  }), e[5] = a, e[6] = d) : d = e[6];
  let h;
  e[7] !== s ? (h = yT(vl.Item, {
    onSelect: s,
    children: "Move to top"
  }), e[7] = s, e[8] = h) : h = e[8];
  let p;
  e[9] !== u || e[10] !== n || e[11] !== r ? (p = u.length > 0 && Zye(vl.SubMenu, {
    children: [yT(vl.SubMenuTrigger, {
      children: "Move to folder"
    }), yT(vl.SubMenuContent, {
      "aria-label": "Folders",
      maxWidth: 160,
      minWidth: 160,
      children: u.map(b => yT(QsC, {
        folder: b,
        onMoveToFolder: r,
        url: n.url
      }, b.id))
    })]
  }), e[9] = u, e[10] = n, e[11] = r, e[12] = p) : p = e[12];
  let f;
  e[13] !== d || e[14] !== h || e[15] !== p ? (f = Zye(vl.Section, {
    children: [d, h, p]
  }), e[13] = d, e[14] = h, e[15] = p, e[16] = f) : f = e[16];
  let g;
  e[17] !== o ? (g = yT(vl.Section, {
    children: yT(vl.Item, {
      onSelect: o,
      children: "Remove"
    })
  }), e[17] = o, e[18] = g) : g = e[18];
  let _;
  return e[19] !== f || e[20] !== g ? (_ = Zye(vl.Content, {
    "aria-label": "Bookmark actions",
    children: [f, g]
  }), e[19] = f, e[20] = g, e[21] = _) : _ = e[21], _;
}
function QsC(t) {
  const e = V5n(7),
    {
      url: n,
      folder: i,
      onMoveToFolder: r
    } = t;
  let s;
  e[0] !== i.id || e[1] !== r || e[2] !== n ? (s = () => {
    r(n, i.id);
  }, e[0] = i.id, e[1] = r, e[2] = n, e[3] = s) : s = e[3];
  const o = s;
  let a;
  return e[4] !== i.name || e[5] !== o ? (a = yT(vl.Item, {
    onSelect: o,
    children: i.name
  }), e[4] = i.name, e[5] = o, e[6] = a) : a = e[6], a;
}
function ZsC(t) {
  const e = V5n(107),
    {
      folder: n,
      folders: i,
      index: r,
      isDropTarget: s,
      onNavigate: o,
      onNavigateBackground: a,
      onRenameFolder: l,
      onDelete: c,
      onOpenAll: u,
      onRemove: d,
      onRename: h,
      onReorder: p,
      onMoveToFolder: f
    } = t,
    [g, _] = wYe(!1),
    [b, y] = wYe(!1),
    [S, k] = wYe(null),
    [w, T] = wYe(null),
    [I, A] = wYe(null);
  let P;
  e[0] !== n.id ? (P = new FLs({
    itemType: "folder",
    folderId: n.id
  }), e[0] = n.id, e[1] = P) : P = e[1];
  const M = P,
    N = `folder-${n.id}`;
  let O;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    x: 0,
    y: 0
  }, e[2] = O) : O = e[2];
  let U;
  e[3] !== M || e[4] !== N ? (U = {
    id: N,
    data: M,
    dragImageOffset: O,
    onDragStart: JsC
  }, e[3] = M, e[4] = N, e[5] = U) : U = e[5];
  const {
    ref: j,
    isDragging: $
  } = JWe(U);
  let H;
  e[6] !== n.id || e[7] !== n.name || e[8] !== l ? (H = () => {
    T(null), k({
      name: n.name,
      onConfirm: mt => l(n.id, mt),
      title: "Rename folder"
    }), y(!0);
  }, e[6] = n.id, e[7] = n.name, e[8] = l, e[9] = H) : H = e[9];
  const W = H;
  let z;
  e[10] !== n.id || e[11] !== c ? (z = () => {
    T(null), c(n.id);
  }, e[10] = n.id, e[11] = c, e[12] = z) : z = e[12];
  const K = z;
  let G;
  e[13] !== n || e[14] !== u ? (G = () => {
    T(null), u(n);
  }, e[13] = n, e[14] = u, e[15] = G) : G = e[15];
  const Y = G;
  let Q;
  e[16] !== r || e[17] !== p ? (Q = () => {
    T(null), !(r <= 0) && p(r, 0);
  }, e[16] = r, e[17] = p, e[18] = Q) : Q = e[18];
  const X = Q;
  let ee;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (ee = mt => {
    mt.preventDefault(), mt.stopPropagation(), _(!1), A(null), T({
      x: mt.clientX,
      y: mt.clientY
    });
  }, e[19] = ee) : ee = e[19];
  const te = ee;
  let ie;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (ie = mt => {
    mt || T(null);
  }, e[20] = ie) : ie = e[20];
  const re = ie;
  let se;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (se = mt => {
    _(mt);
  }, e[21] = se) : se = e[21];
  const oe = se;
  let le;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (le = (mt, bt, It) => {
    _(!1), T(null), A({
      bookmark: mt,
      x: bt,
      y: It
    });
  }, e[22] = le) : le = e[22];
  const ce = le;
  let ae;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (ae = mt => {
    mt || A(null);
  }, e[23] = ae) : ae = e[23];
  const de = ae;
  let ue;
  e[24] !== I?.bookmark || e[25] !== h ? (ue = () => {
    const mt = I?.bookmark;
    mt && (A(null), k({
      name: cuc(mt),
      onConfirm: bt => h(mt.url, bt),
      title: "Rename bookmark"
    }), y(!0));
  }, e[24] = I?.bookmark, e[25] = h, e[26] = ue) : ue = e[26];
  const pe = ue;
  let me;
  e[27] !== I?.bookmark || e[28] !== d ? (me = () => {
    const mt = I?.bookmark;
    mt && (A(null), d(mt.url));
  }, e[27] = I?.bookmark, e[28] = d, e[29] = me) : me = e[29];
  const fe = me;
  let be;
  e[30] !== n.id || e[31] !== f ? (be = (mt, bt) => {
    A(null), f(mt, bt, n.id);
  }, e[30] = n.id, e[31] = f, e[32] = be) : be = e[32];
  const ge = be;
  let _e;
  e[33] !== n.children || e[34] !== n.id || e[35] !== I?.bookmark || e[36] !== f ? (_e = () => {
    const mt = I?.bookmark;
    if (!mt) return;
    const bt = n.children.findIndex(It => It.url === mt.url);
    A(null), !(bt <= 0) && f(mt.url, n.id, n.id, 0);
  }, e[33] = n.children, e[34] = n.id, e[35] = I?.bookmark, e[36] = f, e[37] = _e) : _e = e[37];
  const Ee = _e;
  let ye;
  e[38] !== S ? (ye = mt => {
    S?.onConfirm(mt);
  }, e[38] = S, e[39] = ye) : ye = e[39];
  const Te = ye,
    Ce = $ || void 0,
    De = s || void 0,
    Re = g || void 0;
  let Me;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (Me = {
    0: {
      className: "glass-jyslct glass-jbqb8w glass-1iuyybk glass-1ep9glq glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1ypdohk glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr"
    },
    4: {
      className: "glass-jyslct glass-jbqb8w glass-1iuyybk glass-1ep9glq glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-byyjgo glass-i9pz9s"
    },
    2: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1ypdohk glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-i07v4r glass-1iuyybk"
    },
    6: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1e1y6u3 glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-byyjgo glass-i9pz9s glass-i07v4r glass-1iuyybk"
    },
    1: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1ypdohk glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-i07v4r glass-1iuyybk glass-6dc72i glass-1e1y6u3"
    },
    5: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-byyjgo glass-i9pz9s glass-i07v4r glass-1iuyybk glass-6dc72i glass-1e1y6u3"
    },
    3: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1ypdohk glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-i07v4r glass-1iuyybk glass-6dc72i glass-1e1y6u3"
    },
    7: {
      className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-9f619 glass-ggy1nq glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-byyjgo glass-i9pz9s glass-i07v4r glass-1iuyybk glass-6dc72i glass-1e1y6u3"
    }
  }, e[40] = Me) : Me = e[40];
  const Fe = Me[!!$ << 2 | !!g << 1 | !!s << 0],
    we = g ? "folder-open" : "folder",
    $e = n.children.length > 0 ? "filled" : "outline";
  let Le;
  e[41] !== we || e[42] !== $e ? (Le = yT($t, {
    color: "tertiary",
    name: we,
    size: 14,
    variant: $e
  }), e[41] = we, e[42] = $e, e[43] = Le) : Le = e[43];
  let qe;
  e[44] !== n.name ? (qe = yT("span", {
    children: n.name
  }), e[44] = n.name, e[45] = qe) : qe = e[45];
  let Ue;
  e[46] !== j || e[47] !== n.id || e[48] !== Ce || e[49] !== De || e[50] !== Re || e[51] !== Fe || e[52] !== Le || e[53] !== qe ? (Ue = yT(mn.Trigger, {
    children: Zye("button", {
      "data-bar-item": !0,
      "data-dragging": Ce,
      "data-drop-target": De,
      "data-folder-id": n.id,
      "data-open": Re,
      onContextMenu: te,
      ref: j,
      type: "button",
      ...Fe,
      children: [Le, qe]
    })
  }), e[46] = j, e[47] = n.id, e[48] = Ce, e[49] = De, e[50] = Re, e[51] = Fe, e[52] = Le, e[53] = qe, e[54] = Ue) : Ue = e[54];
  const Pe = `${n.name} bookmarks`;
  let Oe;
  e[55] !== n.children || e[56] !== o || e[57] !== a ? (Oe = n.children.length === 0 ? yT(mn.Item, {
    disabled: !0,
    children: "Empty folder"
  }) : n.children.map(mt => yT(eoC, {
    bookmark: mt,
    onContextMenu: ce,
    onNavigate: o,
    onNavigateBackground: a
  }, mt.url)), e[55] = n.children, e[56] = o, e[57] = a, e[58] = Oe) : Oe = e[58];
  let Je;
  e[59] !== Pe || e[60] !== Oe ? (Je = yT(mn.Content, {
    "aria-label": Pe,
    maxWidth: kI,
    children: Oe
  }), e[59] = Pe, e[60] = Oe, e[61] = Je) : Je = e[61];
  let it;
  e[62] !== g || e[63] !== Ue || e[64] !== Je ? (it = Zye(mn, {
    onOpenChange: oe,
    open: g,
    children: [Ue, Je]
  }), e[62] = g, e[63] = Ue, e[64] = Je, e[65] = it) : it = e[65];
  let rt;
  e[66] !== W ? (rt = yT(vl.Item, {
    onSelect: W,
    children: "Rename folder"
  }), e[66] = W, e[67] = rt) : rt = e[67];
  let Ke;
  e[68] !== X ? (Ke = yT(vl.Item, {
    onSelect: X,
    children: "Move to top"
  }), e[68] = X, e[69] = Ke) : Ke = e[69];
  const nt = n.children.length === 0;
  let ze;
  e[70] !== n.children.length || e[71] !== Y || e[72] !== nt ? (ze = Zye(vl.Item, {
    disabled: nt,
    onSelect: Y,
    children: ["Open all (", n.children.length, ")"]
  }), e[70] = n.children.length, e[71] = Y, e[72] = nt, e[73] = ze) : ze = e[73];
  let ct;
  e[74] !== rt || e[75] !== Ke || e[76] !== ze ? (ct = Zye(vl.Section, {
    children: [rt, Ke, ze]
  }), e[74] = rt, e[75] = Ke, e[76] = ze, e[77] = ct) : ct = e[77];
  let ht;
  e[78] !== K ? (ht = yT(vl.Section, {
    children: yT(vl.Item, {
      onSelect: K,
      children: "Remove folder"
    })
  }), e[78] = K, e[79] = ht) : ht = e[79];
  let xe;
  e[80] !== ct || e[81] !== ht ? (xe = Zye(vl.Content, {
    "aria-label": "Folder actions",
    maxWidth: kI,
    minWidth: GM,
    children: [ct, ht]
  }), e[80] = ct, e[81] = ht, e[82] = xe) : xe = e[82];
  let lt;
  e[83] !== w || e[84] !== xe ? (lt = yT(vl, {
    onOpenChange: re,
    open: w,
    children: xe
  }), e[83] = w, e[84] = xe, e[85] = lt) : lt = e[85];
  const He = S?.name ?? n.name,
    Ne = S?.title ?? "Rename folder";
  let tt;
  e[86] !== Te || e[87] !== b || e[88] !== He || e[89] !== Ne ? (tt = yT(OLs, {
    initialName: He,
    onOpenChange: y,
    onRename: Te,
    open: b,
    title: Ne
  }), e[86] = Te, e[87] = b, e[88] = He, e[89] = Ne, e[90] = tt) : tt = e[90];
  let ot;
  e[91] !== n.id || e[92] !== i || e[93] !== ge || e[94] !== Ee || e[95] !== fe || e[96] !== pe || e[97] !== I ? (ot = I && yT(zWv, {
    bookmark: I.bookmark,
    folders: i,
    onMoveToFolder: ge,
    onMoveToTop: Ee,
    onRemove: fe,
    onRenameStart: pe,
    sourceFolderId: n.id
  }), e[91] = n.id, e[92] = i, e[93] = ge, e[94] = Ee, e[95] = fe, e[96] = pe, e[97] = I, e[98] = ot) : ot = e[98];
  let gt;
  e[99] !== I || e[100] !== ot ? (gt = yT(vl, {
    onOpenChange: de,
    open: I,
    children: ot
  }), e[99] = I, e[100] = ot, e[101] = gt) : gt = e[101];
  let pt;
  return e[102] !== it || e[103] !== lt || e[104] !== tt || e[105] !== gt ? (pt = Zye(WWv, {
    children: [it, lt, tt, gt]
  }), e[102] = it, e[103] = lt, e[104] = tt, e[105] = gt, e[106] = pt) : pt = e[106], pt;
}
function JsC(t) {
  t.currentTarget instanceof HTMLElement && qWv(t, t.currentTarget);
}
function eoC(t) {
  const e = V5n(23),
    {
      bookmark: n,
      onNavigate: i,
      onNavigateBackground: r,
      onContextMenu: s
    } = t;
  let o;
  e[0] !== n ? (o = cuc(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n.url || e[3] !== i ? (l = () => {
    i(n.url);
  }, e[2] = n.url, e[3] = i, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== n.url || e[6] !== r ? (u = b => {
    b.button === 1 && (b.preventDefault(), b.stopPropagation(), r(n.url));
  }, e[5] = n.url, e[6] = r, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== n || e[9] !== s ? (h = b => {
    b.preventDefault(), b.stopPropagation(), s(n, b.clientX, b.clientY);
  }, e[8] = n, e[9] = s, e[10] = h) : h = e[10];
  const p = h;
  let f;
  e[11] !== n.favicon ? (f = yT(auc, {
    size: 14,
    src: n.favicon
  }), e[11] = n.favicon, e[12] = f) : f = e[12];
  let g;
  e[13] !== n.url || e[14] !== a ? (g = yT(to, {
    subtitle: n.url,
    title: a
  }), e[13] = n.url, e[14] = a, e[15] = g) : g = e[15];
  let _;
  return e[16] !== a || e[17] !== d || e[18] !== p || e[19] !== c || e[20] !== f || e[21] !== g ? (_ = yT(mn.Item, {
    leading: f,
    onAuxClick: d,
    onContextMenu: p,
    onSelect: c,
    tooltip: g,
    children: a
  }), e[16] = a, e[17] = d, e[18] = p, e[19] = c, e[20] = f, e[21] = g, e[22] = _) : _ = e[22], _;
}
var uuc,
  FLs,
  VWv,
  KWv,
  YWv,
  toC = L({
    "browser-bookmarks-bar.react.js"() {
      "use strict";

      E(), Rt(), Ng(), Ri(), sTe(), Xx(), jWv(), z5n(), HWv(), uuc = {
        scrollHeight: {
          kZKoxP: "glass-5yr21d",
          $$css: !0
        }
      }, FLs = kWe("bookmark-bar-item", () => Ge.discriminatedUnion("itemType", [Ge.object({
        itemType: Ge.literal("bookmark"),
        url: Ge.string()
      }), Ge.object({
        folderId: Ge.string(),
        itemType: Ge.literal("folder")
      })])), VWv = "var(--cursor-bg-elevated, var(--vscode-menu-background, var(--vscode-dropdown-background)))", KWv = "1px solid var(--cursor-stroke-secondary, var(--vscode-menu-border))", YWv = "0 8px 24px rgb(0 0 0 / 18%)";
    }
  });
function XWv(t, e) {
  return (e ? t.metaKey : t.ctrlKey) && (t.key.toLowerCase() === "l" || !t.altKey && t.keyCode === 76);
}
var QWv = L({
  "design-mode-add-to-chat-chord.js"() {
    "use strict";

    E();
  }
});
function noC() {
  return {
    seededElementsKey: "",
    seededElementIds: new Set()
  };
}
function ZWv(t) {
  if (t.type.name !== "mentionNode") return "";
  const e = t.attrs?.uuid;
  return typeof e == "string" ? e : "";
}
function ioC(t) {
  return t.uuid?.startsWith(w6i) === !0;
}
function BLs(t, e) {
  const n = $Ge(t);
  let i = n.trim().length > 0;
  return t.state.doc.descendants(r => {
    const s = ZWv(r);
    s ? (e?.add(s), i ||= !s.startsWith(w6i)) : r.type.name === "commandNode" && (i = !0);
  }), {
    hasContent: i,
    text: n,
    richText: JSON.stringify(t.getJSON())
  };
}
function roC(t, e) {
  const n = new Set();
  e.setUserInteracted(BLs(t, n));
  for (const i of e.expectedElements) {
    const r = bDe(i);
    e.seededElementIds.has(r) && !n.has(PKg(i)) && e.onChipRemoved(r);
  }
}
function JWv(t, e) {
  return $Ul(t, {
    uuid: PKg(t),
    hueIndex: S6i(t),
    promptContext: e
  });
}
function duc(t, e) {
  const {
    id: n,
    uuid: i,
    label: r,
    rawText: s,
    mentionType: o,
    secondaryText: a,
    payload: l
  } = JWv(t, e);
  return {
    id: n,
    uuid: i,
    label: r,
    rawText: s,
    mentionType: o,
    secondaryText: a,
    payload: l
  };
}
function eGv(t, e, n, i) {
  const r = e.map(o => JWv(o, i)),
    s = kts(void 0, "", r);
  Yhe(t, dbe(s, ""), {
    emitUpdate: !1
  }), t.commands.focus("end"), n.seededElementIds = new Set(e.map(bDe));
}
function tGv(t, e) {
  Yhe(t, dbe(void 0, e), {
    emitUpdate: !1
  }), t.commands.focus("end");
}
function nGv(t, e, n) {
  const i = [];
  if (t.state.doc.descendants((a, l) => {
    ZWv(a).startsWith(w6i) && i.push(l);
  }), i.length === 0) return !1;
  const r = t.state.schema.nodes.mentionNode;
  if (!r) return !1;
  let s = t.state.tr;
  for (let a = i.length - 1; a >= e.length; a--) {
    const l = i[a];
    s = s.delete(l, l + 1);
  }
  const o = Math.min(i.length, e.length);
  for (let a = o - 1; a >= 0; a--) {
    const l = i[a],
      c = r.create(duc(e[a], n));
    s = s.replaceWith(l, l + 1, c);
  }
  if (e.length > i.length) {
    const a = i[0];
    for (let l = e.length - 1; l >= i.length; l--) {
      const c = r.create(duc(e[l], n));
      s = s.insert(a, c);
    }
  }
  return t.view.dispatch(s.setMeta("addToHistory", !1)), !0;
}
function soC(t, e, n, i, r) {
  if (i.seededElementsKey === n) return !1;
  const s = i.seededElementIds,
    o = e.map(bDe),
    a = Array.from(s).some(u => !o.includes(u)),
    l = e.filter(u => !s.has(bDe(u)));
  let c = !1;
  if (a && l.length === 0) nGv(t, e, r), i.seededElementIds = new Set(o);else if (!a && l.length > 0) {
    c = s.size > 0;
    for (const u of l) {
      const d = t.state.selection.$from,
        h = d.parentOffset > 0 ? d.parent.textBetween(d.parentOffset - 1, d.parentOffset) : "",
        p = t.chain().focus();
      h.length > 0 && !/\s/.test(h) && p.insertContent(" "), p.insertMention(duc(u, r)).insertContent(" ").run(), i.seededElementIds.add(bDe(u));
    }
  } else a && nGv(t, e, r) ? i.seededElementIds = new Set(o) : e.length > 0 ? eGv(t, e, i, r) : i.seededElementIds = new Set();
  return i.seededElementsKey = n, c;
}
function ooC(t, e) {
  return !e.hasAttachments && !e.hasCssEdits && !BLs(t).hasContent;
}
function huc(t) {
  return (t.key === "Backspace" || t.key === "Delete") && !t.isComposing && !t.altKey && !t.ctrlKey && !t.metaKey;
}
function aoC(t, e, n) {
  return si(t, "keydown", i => {
    if (!huc(i)) return;
    const r = t.ownerDocument.activeElement;
    !(r instanceof Node) || !e.view.dom.contains(r) || BLs(e).hasContent || (i.preventDefault(), i.stopPropagation(), i.repeat || n());
  }, !0);
}
function ULs(t) {
  t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation();
}
function loC(t, e) {
  if (t.key === "Tab") return t.shiftKey ? "previous-sibling" : "next-sibling";
  if (e) return t.key === "Enter" ? t.shiftKey ? "parent" : "first-child" : t.key === "\\" ? "parent" : void 0;
}
function coC(t, e, n) {
  const i = r => {
    if (r.isComposing) return;
    const s = e?.ownerDocument.activeElement,
      o = t.view.dom;
    if (s !== o && !(s instanceof Node && o.contains(s))) return;
    const a = n.getState();
    if (huc(r) && ooC(t, a)) {
      ULs(r), r.repeat || n.onCancel();
      return;
    }
    if (!r.altKey && !r.ctrlKey && !r.metaKey && a.pickedElements.length > 0) {
      const l = $Ge(t).trim().length === 0,
        c = loC(r, l);
      if (c && a.hasCssEdits) {
        r.key === "Tab" && ULs(r);
        return;
      }
      if (c) {
        ULs(r), n.onNavigate(c);
        return;
      }
    }
    XWv(r, vr) && (ULs(r), n.onAddToChat(BLs(t)));
  };
  e && (e.addEventListener("keydown", i, {
    capture: !0
  }), t.on("destroy", () => {
    e.removeEventListener("keydown", i, {
      capture: !0
    });
  })), t.on("update", () => {
    const r = n.getState();
    roC(t, {
      setUserInteracted: n.setUserInteracted,
      expectedElements: r.pickedElements,
      seededElementIds: n.session.seededElementIds,
      onChipRemoved: n.onChipRemoved
    });
  });
}
var jLs = L({
  "browser-design-mode-comment-input-editor.js"() {
    "use strict";

    E(), Rt(), qn(), Ri(), Zie(), KI(), Sut(), QWv();
  }
});
function uoC(t) {
  return Math.max(0, Math.min(puc, t - 16));
}
var puc,
  iGv,
  Jye,
  gee,
  Xen,
  $Ls,
  muc,
  rGv,
  sGv,
  oGv,
  xdt = L({
    "design-note-pill-styles.js"() {
      "use strict";

      E(), jLs(), puc = 320, iGv = 40, Jye = {
        frame: {
          "--design-input-width": "glass-1pg20lc",
          "--design-chip-max-width": "glass-1ktdisc",
          kzqmXN: "glass-aady7t",
          $$css: !0
        },
        dockedAway: {
          k33iCy: "glass-lshs6z",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        promptInputRoot: {
          "--prompt-input-container-bg": "glass-1ofxpvv",
          "--prompt-input-container-border": "glass-1iiexf6",
          "--prompt-input-container-shadow": "glass-plfsg",
          "--prompt-input-border-radius": "glass-1235yee",
          "--prompt-input-editor-min-height": "glass-18ob208",
          $$css: !0
        },
        promptInputRootWithTray: {
          "--prompt-input-container-shadow": "glass-1a0hvpt",
          $$css: !0
        },
        traySurface: {
          kWkggS: "glass-1akx2oj",
          k6WDB: "glass-1ilxrc6",
          kGVxlE: "glass-1c0glc",
          $$css: !0
        },
        promptInputContainer: {
          k6WDB: "glass-1ilxrc6",
          kLKAdn: "glass-exx8yu glass-18z14h9",
          kpe85a: "glass-1xpa7k glass-q0fwpk",
          kGO01o: "glass-18d9i69 glass-1sixqe4",
          kE3dHu: "glass-1uhho1l glass-2shyay",
          $$css: !0
        },
        promptInputEditor: {
          "--cursor-font-size-lg": "glass-k5oqu0",
          "--cursor-line-height-lg": "glass-12aok23",
          $$css: !0
        },
        promptInputToolbarLeft: {
          keoZOQ: "glass-hsvlbd",
          koQZXg: "glass-7cu23a",
          $$css: !0
        },
        promptInputToolbarRight: {
          keoZOQ: "glass-hsvlbd",
          km5ZXQ: "glass-1f1oiij",
          $$css: !0
        },
        noteActionButton: {
          "--ui-button-fg": "glass-11apzoy",
          "--ui-button-fg-hover": "glass-111fdx3",
          "--ui-button-bg-hover": "glass-kks6b0",
          $$css: !0
        }
      }, gee = {
        surface: {
          "--ui-surface-hairline-width": "glass-ydv7qj",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kAzted: "glass-2lwn1j",
          kVQacm: "glass-b3r6kr",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kEafiO: "glass-178xt8z",
          kPef9Z: "glass-13fuv20",
          ke9TFa: "glass-1lun4ml",
          k8ry5P: "glass-18b5jzi",
          kt9PQ7: "glass-so031l",
          kfdmCh: "glass-1q0q8m5",
          k2ei4v: "glass-pilrb4",
          kVhnKS: "glass-1t7ytsu",
          kVAM5u: "glass-6ed52y",
          kaIpWk: "glass-1828qc5",
          kWkggS: "glass-1akx2oj",
          k6WDB: "glass-1ilxrc6",
          kGVxlE: "glass-nyo9qc",
          kkrTdU: "glass-t0e3qv",
          $$css: !0
        },
        bar: {
          k1xSpc: "glass-78zum5",
          kmuXW: "glass-2lah0s",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-167g77z",
          kB7OPa: "glass-9f619",
          kAzted: "glass-1ba4aug",
          k8WAf4: "glass-1vvogim",
          kg3NbH: "glass-aope02",
          $$css: !0
        },
        actions: {
          k1xSpc: "glass-78zum5",
          kmuXW: "glass-2lah0s",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-167g77z",
          $$css: !0
        },
        divider: {
          kmuXW: "glass-2lah0s",
          kZKoxP: "glass-jm9jq1",
          kWkggS: "glass-iw1gut",
          $$css: !0
        },
        insetDivider: {
          kqGvvJ: "glass-1uuky47",
          kUOVxO: "glass-1tqfzy7",
          $$css: !0
        },
        rows: {
          k8WAf4: "glass-1t0vds8",
          $$css: !0
        },
        row: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-167g77z",
          k7Eaqz: "glass-euugli",
          kZKoxP: "glass-1fgtraw",
          kUOVxO: "glass-18kdvx8",
          kg3NbH: "glass-1xijbu4",
          kaIpWk: "glass-1043rbw",
          kWkggS: "glass-jbqb8w glass-smrorx glass-1n4hjgg",
          $$css: !0
        },
        offscreenRow: {
          kCygrm: "glass-b5mbof",
          kpMQ02: "glass-8atqmo",
          $$css: !0
        }
      }, Xen = {
        frame: {
          "--design-input-width": "glass-tous2m",
          "--design-chip-max-width": "glass-1ktdisc",
          kzqmXN: "glass-aady7t",
          $$css: !0
        },
        promptInputRoot: {
          "--prompt-input-container-bg": "glass-1ic6w4x",
          $$css: !0
        },
        promptInputContainerWithTray: {
          kGVxlE: "glass-1gnnqk1",
          $$css: !0
        },
        traySurface: {
          kWkggS: "glass-1va4qhv",
          kGVxlE: "glass-7kves",
          $$css: !0
        },
        promptInputContainer: {
          kGVxlE: "glass-7kves",
          kLKAdn: "glass-exx8yu glass-18z14h9",
          kpe85a: "glass-1xpa7k glass-q0fwpk",
          kGO01o: "glass-18d9i69 glass-1sixqe4",
          kE3dHu: "glass-1uhho1l glass-2shyay",
          $$css: !0
        }
      }, $Ls = {
        root: Jye.promptInputRoot,
        container: Jye.promptInputContainer,
        editor: Jye.promptInputEditor,
        toolbarLeft: Jye.promptInputToolbarLeft,
        toolbarRight: Jye.promptInputToolbarRight
      }, muc = {
        root: Xen.promptInputRoot,
        container: Xen.promptInputContainer
      }, rGv = {
        ...$Ls,
        root: [Jye.promptInputRoot, Jye.promptInputRootWithTray]
      }, sGv = {
        ...muc,
        container: [Xen.promptInputContainer, Xen.promptInputContainerWithTray]
      }, oGv = {
        kind: "single-line-truncated",
        maxWidth: "var(--design-chip-max-width)",
        matches: ioC
      };
    }
  });
function CYe(t, e) {
  const n = Qe(Vu);
  return G3v(n, t, e);
}
var Adt = L({
  "use-application-setting.react.js"() {
    "use strict";

    E(), ven(), Yn(), fu();
  }
});
function doC({
  dashWhenUnauthored: t
}, e) {
  return t === !0 || vGv.has(e.replace(/\s+/g, "").toLowerCase());
}
function hoC({
  shownFor: t
}, {
  rendersText: e,
  values: n
}) {
  if (t === void 0) return !0;
  const i = n.display ?? "";
  switch (t) {
    case "text":
      return e;
    case "flex":
      return i.includes("flex");
    case "grid":
      return i.includes("grid");
    case "flex-or-grid":
      return i.includes("flex") || i.includes("grid");
    case "positioned":
      return !["", "static"].includes(n.position ?? "");
    default:
      return QL(t);
  }
}
function aGv({
  name: t
}) {
  return Ut.CSS.supports(t, "red");
}
function lGv(t) {
  return Ut.CSS.supports(t, "1px");
}
function fuc(t) {
  return `var(${Ut.CSS.escape(t)})`;
}
function poC(t, e) {
  return [...(aGv(t) ? e.colors.map(({
    name: i,
    value: r
  }) => ({
    kind: "variable",
    value: fuc(i),
    label: i,
    swatch: r
  })) : lGv(t.name) ? e.lengths.filter(({
    value: i
  }) => Ut.CSS.supports(t.name, i)).map(({
    name: i,
    value: r
  }) => ({
    kind: "variable",
    value: fuc(i),
    label: i,
    detail: r
  })) : []), ...(t.presets ?? []).map(i => ({
    kind: "preset",
    value: i,
    label: i
  }))];
}
function moC(t, e) {
  const n = t.trim(),
    i = [...e.colors, ...e.lengths].find(({
      name: r
    }) => fuc(r) === n);
  return i ? i.value : /var\(/i.test(n) ? "" : t;
}
function foC(t, e) {
  return _Gv.queue(t, () => goC(t, e));
}
async function goC(t, e) {
  const n = xi();
  try {
    if ((await t.executeJavaScriptInIsolatedWorld(pBi("markCss", [e, n]))) !== !0) return null;
    const i = await t.getMatchedCSSStyles(`[${WLs}="${n}"]`),
      r = yuc.safeParse(await t.executeJavaScriptInIsolatedWorld(pBi("readCss", [e, i ?? {
        blocks: [],
        variableNames: []
      }])));
    return r.success ? r.data : null;
  } finally {
    await t.executeJavaScriptInIsolatedWorld(pBi("unmarkCss", [n])).catch(() => {});
  }
}
async function guc(t, {
  slot: e,
  edits: n
}) {
  const i = yuc.shape.rect.safeParse(await t.executeJavaScriptInIsolatedWorld(pBi("previewCss", [e, n])));
  return i.success ? i.data : null;
}
function voC(t) {
  const e = {};
  for (const n of t) {
    if (n.kind !== "element" || n.elements.length !== 1) continue;
    const i = n.elements[0].uniqueId;
    for (const [r, {
      to: s
    }] of vuc(n.comment)) (e[i] ??= {})[r] = s;
  }
  return e;
}
function cGv(t) {
  const e = bGv.exec(t);
  return e === null ? null : {
    start: e.index,
    end: e.index + e[0].length
  };
}
function vuc(t) {
  const e = cGv(t);
  return e === null ? new Map() : _oC(t.slice(e.start + i7i.length, e.end));
}
function _oC(t) {
  const e = new Map();
  for (const n of t.split("; ")) {
    const i = /^([a-z-]+): (?:removed \(was (.*)\)|(.*) \u2192 (.+))$/.exec(n);
    i && e.set(i[1], i[2] === void 0 ? {
      from: i[3],
      to: i[4]
    } : {
      from: i[2],
      to: null
    });
  }
  return e;
}
function uGv(t, e) {
  const n = new Map();
  for (const [i, r] of e) {
    const s = t.values[i];
    r !== s && n.set(i, {
      from: s,
      to: r
    });
  }
  return n;
}
function HLs(t) {
  const e = [...t].map(([n, {
    from: i,
    to: r
  }]) => r === null ? `${n}: removed (was ${i})` : `${n}: ${i} \u2192 ${r}`);
  return e.length > 0 ? `${i7i}${e.join("; ")}` : "";
}
function dGv(t, e) {
  return HLs(uGv(t, e));
}
function hGv(t) {
  return Qen(t, {
    changes: new Map()
  });
}
function pGv(t) {
  return {
    prose: t,
    css: new Map()
  };
}