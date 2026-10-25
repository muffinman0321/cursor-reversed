function hxv(e = []) {
  const t = {};
  soe.groups = t;
  const n = new soe();
  pMn == null && (pMn = iwu(cwu)), mMn == null && (mMn = iwu(lwu)), Sh(n, "'", tMn), Sh(n, "{", x$t), Sh(n, "}", A$t), Sh(n, "[", $Rn), Sh(n, "]", HRn), Sh(n, "(", WRn), Sh(n, ")", GRn), Sh(n, "<", jRn), Sh(n, ">", VRn), Sh(n, "\uFF08", qRn), Sh(n, "\uFF09", zRn), Sh(n, "\u300C", KRn), Sh(n, "\u300D", YRn), Sh(n, "\u300E", XRn), Sh(n, "\u300F", ZRn), Sh(n, "\uFF1C", QRn), Sh(n, "\uFF1E", JRn), Sh(n, "&", eMn), Sh(n, "*", nMn), Sh(n, "@", xUe), Sh(n, "`", rMn), Sh(n, "^", sMn), Sh(n, ":", AUe), Sh(n, ",", J6i), Sh(n, "$", oMn), Sh(n, ".", N1e), Sh(n, "=", aMn), Sh(n, "!", e4i), Sh(n, "-", Xde), Sh(n, "%", R$t), Sh(n, "|", cMn), Sh(n, "+", lMn), Sh(n, "#", uMn), Sh(n, "?", M$t), Sh(n, '"', t4i), Sh(n, "/", O1e), Sh(n, ";", n4i), Sh(n, "~", D$t), Sh(n, "_", dMn), Sh(n, "\\", iMn), Sh(n, "\u30FB", V4s);
  const i = iB(n, GPe, X6i, {
    [W6i]: !0
  });
  iB(i, GPe, i);
  const r = iB(i, WPe, G4s, {
      [T$t]: !0
    }),
    s = iB(i, P$t, j4s, {
      [E$t]: !0
    }),
    o = iB(n, WPe, HPe, {
      [G6i]: !0
    });
  iB(o, GPe, r), iB(o, WPe, o), iB(r, GPe, r), iB(r, WPe, r);
  const a = iB(n, P$t, z6i, {
    [j6i]: !0
  });
  iB(a, WPe), iB(a, GPe, s), iB(a, P$t, a), iB(s, GPe, s), iB(s, WPe), iB(s, P$t, s);
  const c = Sh(n, s4i, Q6i, {
      [q6i]: !0
    }),
    l = Sh(n, K4s, Z6i, {
      [q6i]: !0
    }),
    u = iB(n, r4i, Z6i, {
      [q6i]: !0
    });
  Sh(n, o4i, u), Sh(l, s4i, c), Sh(l, o4i, u), iB(l, r4i, u), Sh(u, K4s), Sh(u, s4i), iB(u, r4i, u), Sh(u, o4i, u);
  const h = iB(n, i4i, q4s, {
    [H4s]: !0
  });
  Sh(h, "#"), iB(h, i4i, h), Sh(h, hwu, h);
  const p = Sh(h, pwu);
  Sh(p, "#"), iB(p, i4i, h);
  const g = [[WPe, o], [GPe, r]],
    f = [[WPe, null], [P$t, a], [GPe, s]];
  for (let v = 0; v < pMn.length; v++) zJe(n, pMn[v], K6i, HPe, g);
  for (let v = 0; v < mMn.length; v++) zJe(n, mMn[v], Y6i, z6i, f);
  JSt(K6i, {
    tld: !0,
    ascii: !0
  }, t), JSt(Y6i, {
    utld: !0,
    alpha: !0
  }, t), zJe(n, "file", URn, HPe, g), zJe(n, "mailto", URn, HPe, g), zJe(n, "http", ekt, HPe, g), zJe(n, "https", ekt, HPe, g), zJe(n, "ftp", ekt, HPe, g), zJe(n, "ftps", ekt, HPe, g), JSt(URn, {
    scheme: !0,
    ascii: !0
  }, t), JSt(ekt, {
    slashscheme: !0,
    ascii: !0
  }, t), e = e.sort((v, b) => v[0] > b[0] ? 1 : -1);
  for (let v = 0; v < e.length; v++) {
    const b = e[v][0],
      w = e[v][1] ? {
        [uwu]: !0
      } : {
        [dwu]: !0
      };
    b.indexOf("-") >= 0 ? w[V6i] = !0 : WPe.test(b) ? GPe.test(b) ? w[T$t] = !0 : w[G6i] = !0 : w[W6i] = !0, W4s(n, b, b, w);
  }
  return W4s(n, "localhost", I$t, {
    ascii: !0
  }), n.jd = new soe(hMn), {
    start: n,
    tokens: Object.assign({
      groups: t
    }, z4s)
  };
}
function nwu(e, t) {
  const n = pxv(t.replace(/[A-Z]/g, a => a.toLowerCase())),
    i = n.length,
    r = [];
  let s = 0,
    o = 0;
  for (; o < i;) {
    let a = e,
      c = null,
      l = 0,
      u = null,
      h = -1,
      p = -1;
    for (; o < i && (c = a.go(n[o]));) a = c, a.accepts() ? (h = 0, p = 0, u = a) : h >= 0 && (h += n[o].length, p++), l += n[o].length, s += n[o].length, o++;
    s -= h, o -= p, l -= h, r.push({
      t: u.t,
      v: t.slice(s - l, s),
      s: s - l,
      e: s
    });
  }
  return r;
}
function pxv(e) {
  const t = [],
    n = e.length;
  let i = 0;
  for (; i < n;) {
    let r = e.charCodeAt(i),
      s,
      o = r < 55296 || r > 56319 || i + 1 === n || (s = e.charCodeAt(i + 1)) < 56320 || s > 57343 ? e[i] : e.slice(i, i + 2);
    t.push(o), i += o.length;
  }
  return t;
}
function zJe(e, t, n, i, r) {
  let s;
  const o = t.length;
  for (let a = 0; a < o - 1; a++) {
    const c = t[a];
    e.j[c] ? s = e.j[c] : (s = new soe(i), s.jr = r.slice(), e.j[c] = s), e = s;
  }
  return s = new soe(n), s.jr = r.slice(), e.j[t[o - 1]] = s, s;
}
function iwu(e) {
  const t = [],
    n = [];
  let i = 0,
    r = "0123456789";
  for (; i < e.length;) {
    let s = 0;
    for (; r.indexOf(e[i + s]) >= 0;) s++;
    if (s > 0) {
      t.push(n.join(""));
      for (let o = parseInt(e.substring(i, i + s), 10); o > 0; o--) n.pop();
      i += s;
    } else n.push(e[i]), i++;
  }
  return t;
}
function B4s(e, t = null) {
  let n = Object.assign({}, L$t);
  e && (n = Object.assign(n, e instanceof B4s ? e.o : e));
  const i = n.ignoreTags,
    r = [];
  for (let s = 0; s < i.length; s++) r.push(i[s].toUpperCase());
  this.o = n, t && (this.defaultRender = t), this.ignoreTags = r;
}
function rwu(e) {
  return e;
}
function swu(e, t) {
  this.t = "token", this.v = e, this.tk = t;
}
function H6i(e, t) {
  class n extends swu {
    constructor(r, s) {
      super(r, s), this.t = e;
    }
  }
  for (const i in t) n.prototype[i] = t[i];
  return n.t = e, n;
}
function mxv({
  groups: e
}) {
  const t = e.domain.concat([eMn, nMn, xUe, iMn, rMn, sMn, oMn, aMn, Xde, X6i, R$t, cMn, lMn, uMn, O1e, hMn, D$t, dMn]),
    n = [tMn, AUe, J6i, N1e, e4i, R$t, M$t, t4i, n4i, jRn, VRn, x$t, A$t, HRn, $Rn, WRn, GRn, qRn, zRn, KRn, YRn, XRn, ZRn, QRn, JRn],
    i = [eMn, tMn, nMn, iMn, rMn, sMn, oMn, aMn, Xde, x$t, A$t, R$t, cMn, lMn, uMn, M$t, O1e, hMn, D$t, dMn],
    r = Zde(),
    s = Sh(r, D$t);
  Ww(s, i, s), Ww(s, e.domain, s);
  const o = Zde(),
    a = Zde(),
    c = Zde();
  Ww(r, e.domain, o), Ww(r, e.scheme, a), Ww(r, e.slashscheme, c), Ww(o, i, s), Ww(o, e.domain, o);
  const l = Sh(o, xUe);
  Sh(s, xUe, l), Sh(a, xUe, l), Sh(c, xUe, l);
  const u = Sh(s, N1e);
  Ww(u, i, s), Ww(u, e.domain, s);
  const h = Zde();
  Ww(l, e.domain, h), Ww(h, e.domain, h);
  const p = Sh(h, N1e);
  Ww(p, e.domain, h);
  const g = Zde(Y4s);
  Ww(p, e.tld, g), Ww(p, e.utld, g), Sh(l, I$t, g);
  const f = Sh(h, Xde);
  Sh(f, Xde, f), Ww(f, e.domain, h), Ww(g, e.domain, h), Sh(g, N1e, p), Sh(g, Xde, f);
  const v = Sh(g, AUe);
  Ww(v, e.numeric, Y4s);
  const b = Sh(o, Xde),
    y = Sh(o, N1e);
  Sh(b, Xde, b), Ww(b, e.domain, o), Ww(y, i, s), Ww(y, e.domain, o);
  const w = Zde(gMn);
  Ww(y, e.tld, w), Ww(y, e.utld, w), Ww(w, e.domain, o), Ww(w, i, s), Sh(w, N1e, y), Sh(w, Xde, b), Sh(w, xUe, l);
  const E = Sh(w, AUe),
    x = Zde(gMn);
  Ww(E, e.numeric, x);
  const A = Zde(gMn),
    M = Zde();
  Ww(A, t, A), Ww(A, n, M), Ww(M, t, A), Ww(M, n, M), Sh(w, O1e, A), Sh(x, O1e, A);
  const D = Sh(a, AUe),
    L = Sh(c, AUe),
    O = Sh(L, O1e),
    F = Sh(O, O1e);
  Ww(a, e.domain, o), Sh(a, N1e, y), Sh(a, Xde, b), Ww(c, e.domain, o), Sh(c, N1e, y), Sh(c, Xde, b), Ww(D, e.domain, A), Sh(D, O1e, A), Sh(D, M$t, A), Ww(F, e.domain, A), Ww(F, t, A), Sh(F, O1e, A);
  const H = [[x$t, A$t], [$Rn, HRn], [WRn, GRn], [jRn, VRn], [qRn, zRn], [KRn, YRn], [XRn, ZRn], [QRn, JRn]];
  for (let B = 0; B < H.length; B++) {
    const [G, j] = H[B],
      q = Sh(A, G);
    Sh(M, G, q), Sh(q, j, A);
    const z = Zde(gMn);
    Ww(q, t, z);
    const Y = Zde();
    Ww(q, n), Ww(z, t, z), Ww(z, n, Y), Ww(Y, t, z), Ww(Y, n, Y), Sh(z, j, A), Sh(Y, j, A);
  }
  return Sh(r, I$t, w), Sh(r, Q6i, mwu), {
    start: r,
    tokens: z4s
  };
}
function gxv(e, t, n) {
  let i = n.length,
    r = 0,
    s = [],
    o = [];
  for (; r < i;) {
    let a = e,
      c = null,
      l = null,
      u = 0,
      h = null,
      p = -1;
    for (; r < i && !(c = a.go(n[r].t));) o.push(n[r++]);
    for (; r < i && (l = c || a.go(n[r].t));) c = null, a = l, a.accepts() ? (p = 0, h = a) : p >= 0 && p++, r++, u++;
    if (p < 0) r -= u, r < i && (o.push(n[r]), r++);else {
      o.length > 0 && (s.push(U4s(X4s, t, o)), o = []), r -= p, u -= p;
      const g = h.t,
        f = n.slice(r - u, r);
      s.push(U4s(g, t, f));
    }
  }
  return o.length > 0 && s.push(U4s(X4s, t, o)), s;
}
function U4s(e, t, n) {
  const i = n[0].s,
    r = n[n.length - 1].e,
    s = t.slice(i, r);
  return new e(s, n);
}
function fxv() {
  return soe.groups = {}, wN.scanner = null, wN.parser = null, wN.tokenQueue = [], wN.pluginQueue = [], wN.customSchemes = [], wN.initialized = !1, wN;
}
function owu(e, t = !1) {
  if (wN.initialized && gwu(`linkifyjs: already initialized - will not register custom scheme "${e}" ${fwu}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e)) throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  wN.customSchemes.push([e, t]);
}
function vxv() {
  wN.scanner = hxv(wN.customSchemes);
  for (let e = 0; e < wN.tokenQueue.length; e++) wN.tokenQueue[e][1]({
    scanner: wN.scanner
  });
  wN.parser = mxv(wN.scanner.tokens);
  for (let e = 0; e < wN.pluginQueue.length; e++) wN.pluginQueue[e][1]({
    scanner: wN.scanner,
    parser: wN.parser
  });
  return wN.initialized = !0, wN;
}
function $4s(e) {
  return wN.initialized || vxv(), gxv(wN.parser.start, e, nwu(wN.scanner.start, e));
}
function awu(e, t = null, n = null) {
  if (t && typeof t == "object") {
    if (n) throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);
    n = t, t = null;
  }
  const i = new B4s(n),
    r = $4s(e),
    s = [];
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    a.isLink && (!t || a.t === t) && i.check(a) && s.push(a.toFormattedObject(i));
  }
  return s;
}
var cwu,
  lwu,
  W6i,
  G6i,
  j6i,
  T$t,
  E$t,
  V6i,
  H4s,
  uwu,
  dwu,
  q6i,
  Ww,
  iB,
  W4s,
  Sh,
  HPe,
  z6i,
  G4s,
  j4s,
  I$t,
  K6i,
  Y6i,
  URn,
  ekt,
  X6i,
  Z6i,
  Q6i,
  x$t,
  A$t,
  $Rn,
  HRn,
  WRn,
  GRn,
  jRn,
  VRn,
  qRn,
  zRn,
  KRn,
  YRn,
  XRn,
  ZRn,
  QRn,
  JRn,
  eMn,
  tMn,
  nMn,
  xUe,
  iMn,
  rMn,
  sMn,
  AUe,
  J6i,
  oMn,
  N1e,
  aMn,
  e4i,
  Xde,
  R$t,
  cMn,
  lMn,
  uMn,
  M$t,
  t4i,
  V4s,
  n4i,
  O1e,
  D$t,
  dMn,
  q4s,
  hMn,
  z4s,
  WPe,
  P$t,
  i4i,
  GPe,
  r4i,
  K4s,
  s4i,
  hwu,
  pwu,
  o4i,
  pMn,
  mMn,
  L$t,
  Y4s,
  X4s,
  mwu,
  gMn,
  Zde,
  gwu,
  fwu,
  wN,
  _xv = W({
    "linkify.js"() {
      I(), cwu = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3nlop4pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2o0dyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos4niper7kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rckmsd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0stone5umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5m\xF6gensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12bcam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2olterskluwer11odside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", lwu = "\u03B5\u03BB1\u03C52\u0431\u04331\u0435\u043B3\u0434\u0435\u0442\u04384\u0435\u044E2\u043A\u0430\u0442\u043E\u043B\u0438\u043A6\u043E\u043C3\u043C\u043A\u04342\u043E\u043D1\u0441\u043A\u0432\u04306\u043E\u043D\u043B\u0430\u0439\u043D5\u0440\u04333\u0440\u0443\u04412\u04442\u0441\u0430\u0439\u04423\u0440\u04313\u0443\u043A\u04403\u049B\u0430\u04373\u0570\u0561\u05753\u05D9\u05E9\u05E8\u05D0\u05DC5\u05E7\u05D5\u05DD3\u0627\u0628\u0648\u0638\u0628\u064A5\u0631\u0627\u0645\u0643\u06485\u0644\u0627\u0631\u062F\u06464\u0628\u062D\u0631\u064A\u06465\u062C\u0632\u0627\u0626\u06315\u0633\u0639\u0648\u062F\u064A\u06296\u0639\u0644\u064A\u0627\u06465\u0645\u063A\u0631\u06285\u0645\u0627\u0631\u0627\u062A5\u06CC\u0631\u0627\u06465\u0628\u0627\u0631\u062A2\u0632\u0627\u06314\u064A\u062A\u06433\u06BE\u0627\u0631\u062A5\u062A\u0648\u0646\u06334\u0633\u0648\u062F\u0627\u06463\u0631\u064A\u06295\u0634\u0628\u0643\u06294\u0639\u0631\u0627\u06422\u06282\u0645\u0627\u06464\u0641\u0644\u0633\u0637\u064A\u06466\u0642\u0637\u06313\u0643\u0627\u062B\u0648\u0644\u064A\u06436\u0648\u06453\u0645\u0635\u06312\u0644\u064A\u0633\u064A\u06275\u0648\u0631\u064A\u062A\u0627\u0646\u064A\u06277\u0642\u06394\u0647\u0645\u0631\u0627\u06475\u067E\u0627\u06A9\u0633\u062A\u0627\u06467\u0680\u0627\u0631\u062A4\u0915\u0949\u092E3\u0928\u0947\u091F3\u092D\u093E\u0930\u09240\u092E\u094D3\u094B\u09245\u0938\u0902\u0917\u0920\u09285\u09AC\u09BE\u0982\u09B2\u09BE5\u09AD\u09BE\u09B0\u09A42\u09F0\u09A44\u0A2D\u0A3E\u0A30\u0A244\u0AAD\u0ABE\u0AB0\u0AA44\u0B2D\u0B3E\u0B30\u0B244\u0B87\u0BA8\u0BCD\u0BA4\u0BBF\u0BAF\u0BBE6\u0BB2\u0B99\u0BCD\u0B95\u0BC86\u0B9A\u0BBF\u0B99\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD11\u0C2D\u0C3E\u0C30\u0C24\u0C4D5\u0CAD\u0CBE\u0CB0\u0CA44\u0D2D\u0D3E\u0D30\u0D24\u0D025\u0DBD\u0D82\u0D9A\u0DCF4\u0E04\u0E2D\u0E213\u0E44\u0E17\u0E223\u0EA5\u0EB2\u0EA73\u10D2\u10D42\u307F\u3093\u306A3\u30A2\u30DE\u30BE\u30F34\u30AF\u30E9\u30A6\u30C94\u30B0\u30FC\u30B0\u30EB4\u30B3\u30E02\u30B9\u30C8\u30A23\u30BB\u30FC\u30EB3\u30D5\u30A1\u30C3\u30B7\u30E7\u30F36\u30DD\u30A4\u30F3\u30C84\u4E16\u754C2\u4E2D\u4FE11\u56FD1\u570B1\u6587\u7F513\u4E9A\u9A6C\u900A3\u4F01\u4E1A2\u4F5B\u5C712\u4FE1\u606F2\u5065\u5EB72\u516B\u53662\u516C\u53F81\u76CA2\u53F0\u6E7E1\u70632\u5546\u57CE1\u5E971\u68072\u5609\u91CC0\u5927\u9152\u5E975\u5728\u7EBF2\u5927\u62FF2\u5929\u4E3B\u65593\u5A31\u4E502\u5BB6\u96FB2\u5E7F\u4E1C2\u5FAE\u535A2\u6148\u55842\u6211\u7231\u4F603\u624B\u673A2\u62DB\u80582\u653F\u52A11\u5E9C2\u65B0\u52A0\u57612\u95FB2\u65F6\u5C1A2\u66F8\u7C4D2\u673A\u67842\u6DE1\u9A6C\u95213\u6E38\u620F2\u6FB3\u95802\u70B9\u770B2\u79FB\u52A82\u7EC4\u7EC7\u673A\u67844\u7F51\u57401\u5E971\u7AD91\u7EDC2\u8054\u901A2\u8C37\u6B4C2\u8D2D\u72692\u901A\u8CA92\u96C6\u56E22\u96FB\u8A0A\u76C8\u79D14\u98DE\u5229\u6D663\u98DF\u54C12\u9910\u53852\u9999\u683C\u91CC\u62C93\u6E2F2\uB2F7\uB1371\uCEF42\uC0BC\uC1312\uD55C\uAD6D2", W6i = "numeric", G6i = "ascii", j6i = "alpha", T$t = "asciinumeric", E$t = "alphanumeric", V6i = "domain", H4s = "emoji", uwu = "scheme", dwu = "slashscheme", q6i = "whitespace", soe.groups = {}, soe.prototype = {
        accepts() {
          return !!this.t;
        },
        go(e) {
          const t = this,
            n = t.j[e];
          if (n) return n;
          for (let i = 0; i < t.jr.length; i++) {
            const r = t.jr[i][0],
              s = t.jr[i][1];
            if (s && r.test(e)) return s;
          }
          return t.jd;
        },
        has(e, t = !1) {
          return t ? e in this.j : !!this.go(e);
        },
        ta(e, t, n, i) {
          for (let r = 0; r < e.length; r++) this.tt(e[r], t, n, i);
        },
        tr(e, t, n, i) {
          i = i || soe.groups;
          let r;
          return t && t.j ? r = t : (r = new soe(t), n && i && JSt(t, n, i)), this.jr.push([e, r]), r;
        },
        ts(e, t, n, i) {
          let r = this;
          const s = e.length;
          if (!s) return r;
          for (let o = 0; o < s - 1; o++) r = r.tt(e[o]);
          return r.tt(e[s - 1], t, n, i);
        },
        tt(e, t, n, i) {
          i = i || soe.groups;
          const r = this;
          if (t && t.j) return r.j[e] = t, t;
          const s = t;
          let o,
            a = r.go(e);
          if (a ? (o = new soe(), Object.assign(o.j, a.j), o.jr.push.apply(o.jr, a.jr), o.jd = a.jd, o.t = a.t) : o = new soe(), s) {
            if (i) if (o.t && typeof o.t == "string") {
              const c = Object.assign(dxv(o.t, i), n);
              JSt(s, c, i);
            } else n && JSt(s, n, i);
            o.t = s;
          }
          return r.j[e] = o, o;
        }
      }, Ww = (e, t, n, i, r) => e.ta(t, n, i, r), iB = (e, t, n, i, r) => e.tr(t, n, i, r), W4s = (e, t, n, i, r) => e.ts(t, n, i, r), Sh = (e, t, n, i, r) => e.tt(t, n, i, r), HPe = "WORD", z6i = "UWORD", G4s = "ASCIINUMERICAL", j4s = "ALPHANUMERICAL", I$t = "LOCALHOST", K6i = "TLD", Y6i = "UTLD", URn = "SCHEME", ekt = "SLASH_SCHEME", X6i = "NUM", Z6i = "WS", Q6i = "NL", x$t = "OPENBRACE", A$t = "CLOSEBRACE", $Rn = "OPENBRACKET", HRn = "CLOSEBRACKET", WRn = "OPENPAREN", GRn = "CLOSEPAREN", jRn = "OPENANGLEBRACKET", VRn = "CLOSEANGLEBRACKET", qRn = "FULLWIDTHLEFTPAREN", zRn = "FULLWIDTHRIGHTPAREN", KRn = "LEFTCORNERBRACKET", YRn = "RIGHTCORNERBRACKET", XRn = "LEFTWHITECORNERBRACKET", ZRn = "RIGHTWHITECORNERBRACKET", QRn = "FULLWIDTHLESSTHAN", JRn = "FULLWIDTHGREATERTHAN", eMn = "AMPERSAND", tMn = "APOSTROPHE", nMn = "ASTERISK", xUe = "AT", iMn = "BACKSLASH", rMn = "BACKTICK", sMn = "CARET", AUe = "COLON", J6i = "COMMA", oMn = "DOLLAR", N1e = "DOT", aMn = "EQUALS", e4i = "EXCLAMATION", Xde = "HYPHEN", R$t = "PERCENT", cMn = "PIPE", lMn = "PLUS", uMn = "POUND", M$t = "QUERY", t4i = "QUOTE", V4s = "FULLWIDTHMIDDLEDOT", n4i = "SEMI", O1e = "SLASH", D$t = "TILDE", dMn = "UNDERSCORE", q4s = "EMOJI", hMn = "SYM", z4s = Object.freeze({
        __proto__: null,
        ALPHANUMERICAL: j4s,
        AMPERSAND: eMn,
        APOSTROPHE: tMn,
        ASCIINUMERICAL: G4s,
        ASTERISK: nMn,
        AT: xUe,
        BACKSLASH: iMn,
        BACKTICK: rMn,
        CARET: sMn,
        CLOSEANGLEBRACKET: VRn,
        CLOSEBRACE: A$t,
        CLOSEBRACKET: HRn,
        CLOSEPAREN: GRn,
        COLON: AUe,
        COMMA: J6i,
        DOLLAR: oMn,
        DOT: N1e,
        EMOJI: q4s,
        EQUALS: aMn,
        EXCLAMATION: e4i,
        FULLWIDTHGREATERTHAN: JRn,
        FULLWIDTHLEFTPAREN: qRn,
        FULLWIDTHLESSTHAN: QRn,
        FULLWIDTHMIDDLEDOT: V4s,
        FULLWIDTHRIGHTPAREN: zRn,
        HYPHEN: Xde,
        LEFTCORNERBRACKET: KRn,
        LEFTWHITECORNERBRACKET: XRn,
        LOCALHOST: I$t,
        NL: Q6i,
        NUM: X6i,
        OPENANGLEBRACKET: jRn,
        OPENBRACE: x$t,
        OPENBRACKET: $Rn,
        OPENPAREN: WRn,
        PERCENT: R$t,
        PIPE: cMn,
        PLUS: lMn,
        POUND: uMn,
        QUERY: M$t,
        QUOTE: t4i,
        RIGHTCORNERBRACKET: YRn,
        RIGHTWHITECORNERBRACKET: ZRn,
        SCHEME: URn,
        SEMI: n4i,
        SLASH: O1e,
        SLASH_SCHEME: ekt,
        SYM: hMn,
        TILDE: D$t,
        TLD: K6i,
        UNDERSCORE: dMn,
        UTLD: Y6i,
        UWORD: z6i,
        WORD: HPe,
        WS: Z6i
      }), WPe = /[a-z]/, P$t = /\p{L}/u, i4i = /\p{Emoji}/u, GPe = /\d/, r4i = /\s/, K4s = "\r", s4i = `
`, hwu = "\uFE0F", pwu = "\u200D", o4i = "\uFFFC", pMn = null, mMn = null, L$t = {
        defaultProtocol: "http",
        events: null,
        format: rwu,
        formatHref: rwu,
        nl2br: !1,
        tagName: "a",
        target: null,
        rel: null,
        validate: !0,
        truncate: 1 / 0,
        className: null,
        attributes: null,
        ignoreTags: [],
        render: null
      }, B4s.prototype = {
        o: L$t,
        ignoreTags: [],
        defaultRender(e) {
          return e;
        },
        check(e) {
          return this.get("validate", e.toString(), e);
        },
        get(e, t, n) {
          const i = t != null;
          let r = this.o[e];
          return r && (typeof r == "object" ? (r = n.t in r ? r[n.t] : L$t[e], typeof r == "function" && i && (r = r(t, n))) : typeof r == "function" && i && (r = r(t, n.t, n)), r);
        },
        getObj(e, t, n) {
          let i = this.o[e];
          return typeof i == "function" && t != null && (i = i(t, n.t, n)), i;
        },
        render(e) {
          const t = e.render(this);
          return (this.get("render", null, e) || this.defaultRender)(t, e.t, e);
        }
      }, swu.prototype = {
        isLink: !1,
        toString() {
          return this.v;
        },
        toHref(e) {
          return this.toString();
        },
        toFormattedString(e) {
          const t = this.toString(),
            n = e.get("truncate", t, this),
            i = e.get("format", t, this);
          return n && i.length > n ? i.substring(0, n) + "\u2026" : i;
        },
        toFormattedHref(e) {
          return e.get("formatHref", this.toHref(e.get("defaultProtocol")), this);
        },
        startIndex() {
          return this.tk[0].s;
        },
        endIndex() {
          return this.tk[this.tk.length - 1].e;
        },
        toObject(e = L$t.defaultProtocol) {
          return {
            type: this.t,
            value: this.toString(),
            isLink: this.isLink,
            href: this.toHref(e),
            start: this.startIndex(),
            end: this.endIndex()
          };
        },
        toFormattedObject(e) {
          return {
            type: this.t,
            value: this.toFormattedString(e),
            isLink: this.isLink,
            href: this.toFormattedHref(e),
            start: this.startIndex(),
            end: this.endIndex()
          };
        },
        validate(e) {
          return e.get("validate", this.toString(), this);
        },
        render(e) {
          const t = this,
            n = this.toHref(e.get("defaultProtocol")),
            i = e.get("formatHref", n, this),
            r = e.get("tagName", n, t),
            s = this.toFormattedString(e),
            o = {},
            a = e.get("className", n, t),
            c = e.get("target", n, t),
            l = e.get("rel", n, t),
            u = e.getObj("attributes", n, t),
            h = e.getObj("events", n, t);
          return o.href = i, a && (o.class = a), c && (o.target = c), l && (o.rel = l), u && Object.assign(o, u), {
            tagName: r,
            attributes: o,
            content: s,
            eventListeners: h
          };
        }
      }, Y4s = H6i("email", {
        isLink: !0,
        toHref() {
          return "mailto:" + this.toString();
        }
      }), X4s = H6i("text"), mwu = H6i("nl"), gMn = H6i("url", {
        isLink: !0,
        toHref(e = L$t.defaultProtocol) {
          return this.hasProtocol() ? this.v : `${e}://${this.v}`;
        },
        hasProtocol() {
          const e = this.tk;
          return e.length >= 2 && e[0].t !== I$t && e[1].t === AUe;
        }
      }), Zde = e => new soe(e), gwu = typeof console < "u" && console && console.warn || (() => {}), fwu = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", wN = {
        scanner: null,
        parser: null,
        tokenQueue: [],
        pluginQueue: [],
        customSchemes: [],
        initialized: !1
      }, $4s.scan = nwu;
    }
  });
function bxv(e) {
  return e.length === 1 ? e[0].isLink : e.length === 3 && e[1].isLink ? ["()", "[]"].includes(e[0].value + e[2].value) : !1;
}
function yxv(e) {
  return new Db({
    key: new Xy("autolink"),
    appendTransaction: (t, n, i) => {
      const r = t.some(l => l.docChanged) && !n.doc.eq(i.doc),
        s = t.some(l => l.getMeta("preventAutolink"));
      if (!r || s) return;
      const {
          tr: o
        } = i,
        a = tvl(n.doc, [...t]);
      if (hvl(a).forEach(({
        newRange: l
      }) => {
        const u = Urf(i.doc, l, g => g.isTextblock);
        let h, p;
        if (u.length > 1) h = u[0], p = i.doc.textBetween(h.pos, h.pos + h.node.nodeSize, void 0, " ");else if (u.length) {
          const g = i.doc.textBetween(l.from, l.to, " ", " ");
          if (!_wu.test(g)) return;
          h = u[0], p = i.doc.textBetween(h.pos, l.to, void 0, " ");
        }
        if (h && p) {
          const g = p.split(vwu).filter(Boolean);
          if (g.length <= 0) return !1;
          const f = g[g.length - 1],
            v = h.pos + p.lastIndexOf(f);
          if (!f) return !1;
          const b = $4s(f).map(y => y.toObject(e.defaultProtocol));
          if (!bxv(b)) return !1;
          b.filter(y => y.isLink).map(y => ({
            ...y,
            from: v + y.start + 1,
            to: v + y.end + 1
          })).filter(y => i.schema.marks.code ? !i.doc.rangeHasMark(y.from, y.to, i.schema.marks.code) : !0).filter(y => e.validate(y.value)).filter(y => e.shouldAutoLink(y.value)).forEach(y => {
            mbs(y.from, y.to, i.doc).some(w => w.mark.type === e.type) || o.addMark(y.from, y.to, e.type.create({
              href: y.href
            }));
          });
        }
      }), !!o.steps.length) return o;
    }
  });
}
function Sxv(e) {
  return new Db({
    key: new Xy("handleClickLink"),
    props: {
      handleClick: (t, n, i) => {
        var r, s;
        if (i.button !== 0 || !t.editable) return !1;
        let o = !1;
        if (e.enableClickSelection && (o = e.editor.commands.extendMarkRange(e.type.name)), e.openOnClick) {
          let a = null;
          if (i.target instanceof HTMLAnchorElement) a = i.target;else {
            let h = i.target;
            const p = [];
            for (; h.nodeName !== "DIV";) p.push(h), h = h.parentNode;
            a = p.find(g => g.nodeName === "A");
          }
          if (!a) return o;
          const c = dvl(t.state, e.type.name),
            l = (r = a?.href) != null ? r : c.href,
            u = (s = a?.target) != null ? s : c.target;
          a && l && (window.open(l, u), o = !0);
        }
        return o;
      }
    }
  });
}
function kxv(e) {
  return new Db({
    key: new Xy("handlePasteLink"),
    props: {
      handlePaste: (t, n, i) => {
        const {
            shouldAutoLink: r
          } = e,
          {
            state: s
          } = t,
          {
            selection: o
          } = s,
          {
            empty: a
          } = o;
        if (a) return !1;
        let c = "";
        i.content.forEach(u => {
          c += u.textContent;
        });
        const l = awu(c, {
          defaultProtocol: e.defaultProtocol
        }).find(u => u.isLink && u.value === c);
        return !c || !l || r !== void 0 && !r(l.href) ? !1 : e.editor.commands.setMark(e.type, {
          href: l.href
        });
      }
    }
  });
}
function tkt(e, t) {
  const n = ["http", "https", "ftp", "ftps", "mailto", "tel", "callto", "sms", "cid", "xmpp"];
  return t && t.forEach(i => {
    const r = typeof i == "string" ? i : i.scheme;
    r && n.push(r);
  }), !e || e.replace(bwu, "").match(new RegExp(`^(?:(?:${n.join("|")}):|[^a-z]|[a-z0-9+.-]+(?:[^a-z+.-:]|$))`, "i"));
}
var a4i,
  vwu,
  _wu,
  bwu,
  Z4s,
  Q4s,
  J4s = W({
    "index.js"() {
      I(), D_(), _xv(), v1(), fk(), a4i = "[\0- \xA0\u1680\u180E\u2000-\u2029\u205F\u3000]", vwu = new RegExp(a4i), _wu = new RegExp(`${a4i}$`), bwu = new RegExp(a4i, "g"), Z4s = z6e.create({
        name: "link",
        priority: 1e3,
        keepOnSplit: !1,
        exitable: !0,
        onCreate() {
          this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach(e => {
            if (typeof e == "string") {
              owu(e);
              return;
            }
            owu(e.scheme, e.optionalSlashes);
          });
        },
        onDestroy() {
          fxv();
        },
        inclusive() {
          return this.options.autolink;
        },
        addOptions() {
          return {
            openOnClick: !0,
            enableClickSelection: !1,
            linkOnPaste: !0,
            autolink: !0,
            protocols: [],
            defaultProtocol: "http",
            HTMLAttributes: {
              target: "_blank",
              rel: "noopener noreferrer nofollow",
              class: null
            },
            isAllowedUri: (e, t) => !!tkt(e, t.protocols),
            validate: e => !!e,
            shouldAutoLink: e => !!e
          };
        },
        addAttributes() {
          return {
            href: {
              default: null,
              parseHTML(e) {
                return e.getAttribute("href");
              }
            },
            target: {
              default: this.options.HTMLAttributes.target
            },
            rel: {
              default: this.options.HTMLAttributes.rel
            },
            class: {
              default: this.options.HTMLAttributes.class
            }
          };
        },
        parseHTML() {
          return [{
            tag: "a[href]",
            getAttrs: e => {
              const t = e.getAttribute("href");
              return !t || !this.options.isAllowedUri(t, {
                defaultValidate: n => !!tkt(n, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? !1 : null;
            }
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return this.options.isAllowedUri(e.href, {
            defaultValidate: t => !!tkt(t, this.options.protocols),
            protocols: this.options.protocols,
            defaultProtocol: this.options.defaultProtocol
          }) ? ["a", t0(this.options.HTMLAttributes, e), 0] : ["a", t0(this.options.HTMLAttributes, {
            ...e,
            href: ""
          }), 0];
        },
        markdownTokenName: "link",
        parseMarkdown: (e, t) => t.applyMark("link", t.parseInline(e.tokens || []), {
          href: e.href,
          title: e.title || null
        }),
        renderMarkdown: (e, t) => {
          var n;
          const i = ((n = e.attrs) == null ? void 0 : n.href) || "";
          return `[${t.renderChildren(e)}](${i})`;
        },
        addCommands() {
          return {
            setLink: e => ({
              chain: t
            }) => {
              const {
                href: n
              } = e;
              return this.options.isAllowedUri(n, {
                defaultValidate: i => !!tkt(i, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? t().setMark(this.name, e).setMeta("preventAutolink", !0).run() : !1;
            },
            toggleLink: e => ({
              chain: t
            }) => {
              const {
                href: n
              } = e || {};
              return n && !this.options.isAllowedUri(n, {
                defaultValidate: i => !!tkt(i, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? !1 : t().toggleMark(this.name, e, {
                extendEmptyMarkRange: !0
              }).setMeta("preventAutolink", !0).run();
            },
            unsetLink: () => ({
              chain: e
            }) => e().unsetMark(this.name, {
              extendEmptyMarkRange: !0
            }).setMeta("preventAutolink", !0).run()
          };
        },
        addPasteRules() {
          return [gZe({
            find: e => {
              const t = [];
              if (e) {
                const {
                    protocols: n,
                    defaultProtocol: i
                  } = this.options,
                  r = awu(e).filter(s => s.isLink && this.options.isAllowedUri(s.value, {
                    defaultValidate: o => !!tkt(o, n),
                    protocols: n,
                    defaultProtocol: i
                  }));
                r.length && r.forEach(s => {
                  this.options.shouldAutoLink(s.value) && t.push({
                    text: s.value,
                    data: {
                      href: s.href
                    },
                    index: s.start
                  });
                });
              }
              return t;
            },
            type: this.type,
            getAttributes: e => {
              var t;
              return {
                href: (t = e.data) == null ? void 0 : t.href
              };
            }
          })];
        },
        addProseMirrorPlugins() {
          const e = [],
            {
              protocols: t,
              defaultProtocol: n
            } = this.options;
          return this.options.autolink && e.push(yxv({
            type: this.type,
            defaultProtocol: this.options.defaultProtocol,
            validate: i => this.options.isAllowedUri(i, {
              defaultValidate: r => !!tkt(r, t),
              protocols: t,
              defaultProtocol: n
            }),
            shouldAutoLink: this.options.shouldAutoLink
          })), e.push(Sxv({
            type: this.type,
            editor: this.editor,
            openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick,
            enableClickSelection: this.options.enableClickSelection
          })), this.options.linkOnPaste && e.push(kxv({
            editor: this.editor,
            defaultProtocol: this.options.defaultProtocol,
            type: this.type,
            shouldAutoLink: this.options.shouldAutoLink
          })), e;
        }
      }), Q4s = Z4s;
    }
  });