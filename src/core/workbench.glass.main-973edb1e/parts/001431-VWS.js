function VWS(t = []) {
  const e = {};
  G_e.groups = e;
  const n = new G_e();
  I1i == null && (I1i = MNp(FNp)), x1i == null && (x1i = MNp(BNp)), om(n, "'", f1i), om(n, "{", jCn), om(n, "}", $Cn), om(n, "[", e1i), om(n, "]", t1i), om(n, "(", n1i), om(n, ")", i1i), om(n, "<", r1i), om(n, ">", s1i), om(n, "\uFF08", o1i), om(n, "\uFF09", a1i), om(n, "\u300C", l1i), om(n, "\u300D", c1i), om(n, "\u300E", u1i), om(n, "\u300F", d1i), om(n, "\uFF1C", h1i), om(n, "\uFF1E", p1i), om(n, "&", m1i), om(n, "*", g1i), om(n, "@", Lst), om(n, "`", _1i), om(n, "^", b1i), om(n, ":", Ost), om(n, ",", Jqr), om(n, "$", y1i), om(n, ".", dFe), om(n, "=", S1i), om(n, "!", ezr), om(n, "-", $we), om(n, "%", HCn), om(n, "|", k1i), om(n, "+", w1i), om(n, "#", C1i), om(n, "?", WCn), om(n, '"', tzr), om(n, "/", hFe), om(n, ";", nzr), om(n, "~", GCn), om(n, "_", T1i), om(n, "\\", v1i), om(n, "\u30FB", EOa);
  const i = eU(n, UGe, Xqr, {
    [Hqr]: !0
  });
  eU(i, UGe, i);
  const r = eU(i, BGe, COa, {
      [FCn]: !0
    }),
    s = eU(i, qCn, TOa, {
      [BCn]: !0
    }),
    o = eU(n, BGe, FGe, {
      [Wqr]: !0
    });
  eU(o, UGe, r), eU(o, BGe, o), eU(r, UGe, r), eU(r, BGe, r);
  const a = eU(n, qCn, Vqr, {
    [Gqr]: !0
  });
  eU(a, BGe), eU(a, UGe, s), eU(a, qCn, a), eU(s, UGe, s), eU(s, BGe), eU(s, qCn, s);
  const l = om(n, szr, Zqr, {
      [zqr]: !0
    }),
    c = om(n, AOa, Qqr, {
      [zqr]: !0
    }),
    u = eU(n, rzr, Qqr, {
      [zqr]: !0
    });
  om(n, ozr, u), om(c, szr, l), om(c, ozr, u), eU(c, rzr, u), om(u, AOa), om(u, szr), eU(u, rzr, u), om(u, ozr, u);
  const d = eU(n, izr, IOa, {
    [kOa]: !0
  });
  om(d, "#"), eU(d, izr, d), om(d, $Np, d);
  const h = om(d, HNp);
  om(h, "#"), eU(h, izr, d);
  const p = [[BGe, o], [UGe, r]],
    f = [[BGe, null], [qCn, a], [UGe, s]];
  for (let g = 0; g < I1i.length; g++) Awt(n, I1i[g], Kqr, FGe, p);
  for (let g = 0; g < x1i.length; g++) Awt(n, x1i[g], Yqr, Vqr, f);
  lGt(Kqr, {
    tld: !0,
    ascii: !0
  }, e), lGt(Yqr, {
    utld: !0,
    alpha: !0
  }, e), Awt(n, "file", Jyi, FGe, p), Awt(n, "mailto", Jyi, FGe, p), Awt(n, "http", cGt, FGe, p), Awt(n, "https", cGt, FGe, p), Awt(n, "ftp", cGt, FGe, p), Awt(n, "ftps", cGt, FGe, p), lGt(Jyi, {
    scheme: !0,
    ascii: !0
  }, e), lGt(cGt, {
    slashscheme: !0,
    ascii: !0
  }, e), t = t.sort((g, _) => g[0] > _[0] ? 1 : -1);
  for (let g = 0; g < t.length; g++) {
    const _ = t[g][0],
      y = t[g][1] ? {
        [UNp]: !0
      } : {
        [jNp]: !0
      };
    _.indexOf("-") >= 0 ? y[qqr] = !0 : BGe.test(_) ? UGe.test(_) ? y[FCn] = !0 : y[Wqr] = !0 : y[Hqr] = !0, wOa(n, _, _, y);
  }
  return wOa(n, "localhost", UCn, {
    ascii: !0
  }), n.jd = new G_e(E1i), {
    start: n,
    tokens: Object.assign({
      groups: e
    }, xOa)
  };
}
function PNp(t, e) {
  const n = KWS(e.replace(/[A-Z]/g, a => a.toLowerCase())),
    i = n.length,
    r = [];
  let s = 0,
    o = 0;
  for (; o < i;) {
    let a = t,
      l = null,
      c = 0,
      u = null,
      d = -1,
      h = -1;
    for (; o < i && (l = a.go(n[o]));) a = l, a.accepts() ? (d = 0, h = 0, u = a) : d >= 0 && (d += n[o].length, h++), c += n[o].length, s += n[o].length, o++;
    s -= d, o -= h, c -= d, r.push({
      t: u.t,
      v: e.slice(s - c, s),
      s: s - c,
      e: s
    });
  }
  return r;
}
function KWS(t) {
  const e = [],
    n = t.length;
  let i = 0;
  for (; i < n;) {
    let r = t.charCodeAt(i),
      s,
      o = r < 55296 || r > 56319 || i + 1 === n || (s = t.charCodeAt(i + 1)) < 56320 || s > 57343 ? t[i] : t.slice(i, i + 2);
    e.push(o), i += o.length;
  }
  return e;
}
function Awt(t, e, n, i, r) {
  let s;
  const o = e.length;
  for (let a = 0; a < o - 1; a++) {
    const l = e[a];
    t.j[l] ? s = t.j[l] : (s = new G_e(i), s.jr = r.slice(), t.j[l] = s), t = s;
  }
  return s = new G_e(n), s.jr = r.slice(), t.j[e[o - 1]] = s, s;
}
function MNp(t) {
  const e = [],
    n = [];
  let i = 0,
    r = "0123456789";
  for (; i < t.length;) {
    let s = 0;
    for (; r.indexOf(t[i + s]) >= 0;) s++;
    if (s > 0) {
      e.push(n.join(""));
      for (let o = parseInt(t.substring(i, i + s), 10); o > 0; o--) n.pop();
      i += s;
    } else n.push(t[i]), i++;
  }
  return e;
}
function bOa(t, e = null) {
  let n = Object.assign({}, zCn);
  t && (n = Object.assign(n, t instanceof bOa ? t.o : t));
  const i = n.ignoreTags,
    r = [];
  for (let s = 0; s < i.length; s++) r.push(i[s].toUpperCase());
  this.o = n, e && (this.defaultRender = e), this.ignoreTags = r;
}
function DNp(t) {
  return t;
}
function NNp(t, e) {
  this.t = "token", this.v = t, this.tk = e;
}
function $qr(t, e) {
  class n extends NNp {
    constructor(r, s) {
      super(r, s), this.t = t;
    }
  }
  for (const i in e) n.prototype[i] = e[i];
  return n.t = t, n;
}
function YWS({
  groups: t
}) {
  const e = t.domain.concat([m1i, g1i, Lst, v1i, _1i, b1i, y1i, S1i, $we, Xqr, HCn, k1i, w1i, C1i, hFe, E1i, GCn, T1i]),
    n = [f1i, Ost, Jqr, dFe, ezr, HCn, WCn, tzr, nzr, r1i, s1i, jCn, $Cn, t1i, e1i, n1i, i1i, o1i, a1i, l1i, c1i, u1i, d1i, h1i, p1i],
    i = [m1i, f1i, g1i, v1i, _1i, b1i, y1i, S1i, $we, jCn, $Cn, HCn, k1i, w1i, C1i, WCn, hFe, E1i, GCn, T1i],
    r = Hwe(),
    s = om(r, GCn);
  HT(s, i, s), HT(s, t.domain, s);
  const o = Hwe(),
    a = Hwe(),
    l = Hwe();
  HT(r, t.domain, o), HT(r, t.scheme, a), HT(r, t.slashscheme, l), HT(o, i, s), HT(o, t.domain, o);
  const c = om(o, Lst);
  om(s, Lst, c), om(a, Lst, c), om(l, Lst, c);
  const u = om(s, dFe);
  HT(u, i, s), HT(u, t.domain, s);
  const d = Hwe();
  HT(c, t.domain, d), HT(d, t.domain, d);
  const h = om(d, dFe);
  HT(h, t.domain, d);
  const p = Hwe(ROa);
  HT(h, t.tld, p), HT(h, t.utld, p), om(c, UCn, p);
  const f = om(d, $we);
  om(f, $we, f), HT(f, t.domain, d), HT(p, t.domain, d), om(p, dFe, h), om(p, $we, f);
  const g = om(p, Ost);
  HT(g, t.numeric, ROa);
  const _ = om(o, $we),
    b = om(o, dFe);
  om(_, $we, _), HT(_, t.domain, o), HT(b, i, s), HT(b, t.domain, o);
  const y = Hwe(A1i);
  HT(b, t.tld, y), HT(b, t.utld, y), HT(y, t.domain, o), HT(y, i, s), om(y, dFe, b), om(y, $we, _), om(y, Lst, c);
  const S = om(y, Ost),
    k = Hwe(A1i);
  HT(S, t.numeric, k);
  const w = Hwe(A1i),
    T = Hwe();
  HT(w, e, w), HT(w, n, T), HT(T, e, w), HT(T, n, T), om(y, hFe, w), om(k, hFe, w);
  const I = om(a, Ost),
    A = om(l, Ost),
    P = om(A, hFe),
    M = om(P, hFe);
  HT(a, t.domain, o), om(a, dFe, b), om(a, $we, _), HT(l, t.domain, o), om(l, dFe, b), om(l, $we, _), HT(I, t.domain, w), om(I, hFe, w), om(I, WCn, w), HT(M, t.domain, w), HT(M, e, w), om(M, hFe, w);
  const N = [[jCn, $Cn], [e1i, t1i], [n1i, i1i], [r1i, s1i], [o1i, a1i], [l1i, c1i], [u1i, d1i], [h1i, p1i]];
  for (let O = 0; O < N.length; O++) {
    const [U, j] = N[O],
      $ = om(w, U);
    om(T, U, $), om($, j, w);
    const H = Hwe(A1i);
    HT($, e, H);
    const W = Hwe();
    HT($, n), HT(H, e, H), HT(H, n, W), HT(W, e, H), HT(W, n, W), om(H, j, w), om(W, j, w);
  }
  return om(r, UCn, y), om(r, Zqr, WNp), {
    start: r,
    tokens: xOa
  };
}
function XWS(t, e, n) {
  let i = n.length,
    r = 0,
    s = [],
    o = [];
  for (; r < i;) {
    let a = t,
      l = null,
      c = null,
      u = 0,
      d = null,
      h = -1;
    for (; r < i && !(l = a.go(n[r].t));) o.push(n[r++]);
    for (; r < i && (c = l || a.go(n[r].t));) l = null, a = c, a.accepts() ? (h = 0, d = a) : h >= 0 && h++, r++, u++;
    if (h < 0) r -= u, r < i && (o.push(n[r]), r++);else {
      o.length > 0 && (s.push(yOa(POa, e, o)), o = []), r -= h, u -= h;
      const p = d.t,
        f = n.slice(r - u, r);
      s.push(yOa(p, e, f));
    }
  }
  return o.length > 0 && s.push(yOa(POa, e, o)), s;
}
function yOa(t, e, n) {
  const i = n[0].s,
    r = n[n.length - 1].e,
    s = e.slice(i, r);
  return new t(s, n);
}
function QWS() {
  return G_e.groups = {}, bF.scanner = null, bF.parser = null, bF.tokenQueue = [], bF.pluginQueue = [], bF.customSchemes = [], bF.initialized = !1, bF;
}
function LNp(t, e = !1) {
  if (bF.initialized && GNp(`linkifyjs: already initialized - will not register custom scheme "${t}" ${qNp}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t)) throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  bF.customSchemes.push([t, e]);
}
function ZWS() {
  bF.scanner = VWS(bF.customSchemes);
  for (let t = 0; t < bF.tokenQueue.length; t++) bF.tokenQueue[t][1]({
    scanner: bF.scanner
  });
  bF.parser = YWS(bF.scanner.tokens);
  for (let t = 0; t < bF.pluginQueue.length; t++) bF.pluginQueue[t][1]({
    scanner: bF.scanner,
    parser: bF.parser
  });
  return bF.initialized = !0, bF;
}
function SOa(t) {
  return bF.initialized || ZWS(), XWS(bF.parser.start, t, PNp(bF.scanner.start, t));
}
function ONp(t, e = null, n = null) {
  if (e && typeof e == "object") {
    if (n) throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    n = e, e = null;
  }
  const i = new bOa(n),
    r = SOa(t),
    s = [];
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    a.isLink && (!e || a.t === e) && i.check(a) && s.push(a.toFormattedObject(i));
  }
  return s;
}
var FNp,
  BNp,
  Hqr,
  Wqr,
  Gqr,
  FCn,
  BCn,
  qqr,
  kOa,
  UNp,
  jNp,
  zqr,
  HT,
  eU,
  wOa,
  om,
  FGe,
  Vqr,
  COa,
  TOa,
  UCn,
  Kqr,
  Yqr,
  Jyi,
  cGt,
  Xqr,
  Qqr,
  Zqr,
  jCn,
  $Cn,
  e1i,
  t1i,
  n1i,
  i1i,
  r1i,
  s1i,
  o1i,
  a1i,
  l1i,
  c1i,
  u1i,
  d1i,
  h1i,
  p1i,
  m1i,
  f1i,
  g1i,
  Lst,
  v1i,
  _1i,
  b1i,
  Ost,
  Jqr,
  y1i,
  dFe,
  S1i,
  ezr,
  $we,
  HCn,
  k1i,
  w1i,
  C1i,
  WCn,
  tzr,
  EOa,
  nzr,
  hFe,
  GCn,
  T1i,
  IOa,
  E1i,
  xOa,
  BGe,
  qCn,
  izr,
  UGe,
  rzr,
  AOa,
  szr,
  $Np,
  HNp,
  ozr,
  I1i,
  x1i,
  zCn,
  ROa,
  POa,
  WNp,
  A1i,
  Hwe,
  GNp,
  qNp,
  bF,
  JWS = L({
    "linkify.js"() {
      E(), FNp = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3nlop4pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2o0dyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos4niper7kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rckmsd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0stone5umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5m\xF6gensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12bcam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2olterskluwer11odside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", BNp = "\u03B5\u03BB1\u03C52\u0431\u04331\u0435\u043B3\u0434\u0435\u0442\u04384\u0435\u044E2\u043A\u0430\u0442\u043E\u043B\u0438\u043A6\u043E\u043C3\u043C\u043A\u04342\u043E\u043D1\u0441\u043A\u0432\u04306\u043E\u043D\u043B\u0430\u0439\u043D5\u0440\u04333\u0440\u0443\u04412\u04442\u0441\u0430\u0439\u04423\u0440\u04313\u0443\u043A\u04403\u049B\u0430\u04373\u0570\u0561\u05753\u05D9\u05E9\u05E8\u05D0\u05DC5\u05E7\u05D5\u05DD3\u0627\u0628\u0648\u0638\u0628\u064A5\u0631\u0627\u0645\u0643\u06485\u0644\u0627\u0631\u062F\u06464\u0628\u062D\u0631\u064A\u06465\u062C\u0632\u0627\u0626\u06315\u0633\u0639\u0648\u062F\u064A\u06296\u0639\u0644\u064A\u0627\u06465\u0645\u063A\u0631\u06285\u0645\u0627\u0631\u0627\u062A5\u06CC\u0631\u0627\u06465\u0628\u0627\u0631\u062A2\u0632\u0627\u06314\u064A\u062A\u06433\u06BE\u0627\u0631\u062A5\u062A\u0648\u0646\u06334\u0633\u0648\u062F\u0627\u06463\u0631\u064A\u06295\u0634\u0628\u0643\u06294\u0639\u0631\u0627\u06422\u06282\u0645\u0627\u06464\u0641\u0644\u0633\u0637\u064A\u06466\u0642\u0637\u06313\u0643\u0627\u062B\u0648\u0644\u064A\u06436\u0648\u06453\u0645\u0635\u06312\u0644\u064A\u0633\u064A\u06275\u0648\u0631\u064A\u062A\u0627\u0646\u064A\u06277\u0642\u06394\u0647\u0645\u0631\u0627\u06475\u067E\u0627\u06A9\u0633\u062A\u0627\u06467\u0680\u0627\u0631\u062A4\u0915\u0949\u092E3\u0928\u0947\u091F3\u092D\u093E\u0930\u09240\u092E\u094D3\u094B\u09245\u0938\u0902\u0917\u0920\u09285\u09AC\u09BE\u0982\u09B2\u09BE5\u09AD\u09BE\u09B0\u09A42\u09F0\u09A44\u0A2D\u0A3E\u0A30\u0A244\u0AAD\u0ABE\u0AB0\u0AA44\u0B2D\u0B3E\u0B30\u0B244\u0B87\u0BA8\u0BCD\u0BA4\u0BBF\u0BAF\u0BBE6\u0BB2\u0B99\u0BCD\u0B95\u0BC86\u0B9A\u0BBF\u0B99\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD11\u0C2D\u0C3E\u0C30\u0C24\u0C4D5\u0CAD\u0CBE\u0CB0\u0CA44\u0D2D\u0D3E\u0D30\u0D24\u0D025\u0DBD\u0D82\u0D9A\u0DCF4\u0E04\u0E2D\u0E213\u0E44\u0E17\u0E223\u0EA5\u0EB2\u0EA73\u10D2\u10D42\u307F\u3093\u306A3\u30A2\u30DE\u30BE\u30F34\u30AF\u30E9\u30A6\u30C94\u30B0\u30FC\u30B0\u30EB4\u30B3\u30E02\u30B9\u30C8\u30A23\u30BB\u30FC\u30EB3\u30D5\u30A1\u30C3\u30B7\u30E7\u30F36\u30DD\u30A4\u30F3\u30C84\u4E16\u754C2\u4E2D\u4FE11\u56FD1\u570B1\u6587\u7F513\u4E9A\u9A6C\u900A3\u4F01\u4E1A2\u4F5B\u5C712\u4FE1\u606F2\u5065\u5EB72\u516B\u53662\u516C\u53F81\u76CA2\u53F0\u6E7E1\u70632\u5546\u57CE1\u5E971\u68072\u5609\u91CC0\u5927\u9152\u5E975\u5728\u7EBF2\u5927\u62FF2\u5929\u4E3B\u65593\u5A31\u4E502\u5BB6\u96FB2\u5E7F\u4E1C2\u5FAE\u535A2\u6148\u55842\u6211\u7231\u4F603\u624B\u673A2\u62DB\u80582\u653F\u52A11\u5E9C2\u65B0\u52A0\u57612\u95FB2\u65F6\u5C1A2\u66F8\u7C4D2\u673A\u67842\u6DE1\u9A6C\u95213\u6E38\u620F2\u6FB3\u95802\u70B9\u770B2\u79FB\u52A82\u7EC4\u7EC7\u673A\u67844\u7F51\u57401\u5E971\u7AD91\u7EDC2\u8054\u901A2\u8C37\u6B4C2\u8D2D\u72692\u901A\u8CA92\u96C6\u56E22\u96FB\u8A0A\u76C8\u79D14\u98DE\u5229\u6D663\u98DF\u54C12\u9910\u53852\u9999\u683C\u91CC\u62C93\u6E2F2\uB2F7\uB1371\uCEF42\uC0BC\uC1312\uD55C\uAD6D2", Hqr = "numeric", Wqr = "ascii", Gqr = "alpha", FCn = "asciinumeric", BCn = "alphanumeric", qqr = "domain", kOa = "emoji", UNp = "scheme", jNp = "slashscheme", zqr = "whitespace", G_e.groups = {}, G_e.prototype = {
        accepts() {
          return !!this.t;
        },
        go(t) {
          const e = this,
            n = e.j[t];
          if (n) return n;
          for (let i = 0; i < e.jr.length; i++) {
            const r = e.jr[i][0],
              s = e.jr[i][1];
            if (s && r.test(t)) return s;
          }
          return e.jd;
        },
        has(t, e = !1) {
          return e ? t in this.j : !!this.go(t);
        },
        ta(t, e, n, i) {
          for (let r = 0; r < t.length; r++) this.tt(t[r], e, n, i);
        },
        tr(t, e, n, i) {
          i = i || G_e.groups;
          let r;
          return e && e.j ? r = e : (r = new G_e(e), n && i && lGt(e, n, i)), this.jr.push([t, r]), r;
        },
        ts(t, e, n, i) {
          let r = this;
          const s = t.length;
          if (!s) return r;
          for (let o = 0; o < s - 1; o++) r = r.tt(t[o]);
          return r.tt(t[s - 1], e, n, i);
        },
        tt(t, e, n, i) {
          i = i || G_e.groups;
          const r = this;
          if (e && e.j) return r.j[t] = e, e;
          const s = e;
          let o,
            a = r.go(t);
          if (a ? (o = new G_e(), Object.assign(o.j, a.j), o.jr.push.apply(o.jr, a.jr), o.jd = a.jd, o.t = a.t) : o = new G_e(), s) {
            if (i) if (o.t && typeof o.t == "string") {
              const l = Object.assign(zWS(o.t, i), n);
              lGt(s, l, i);
            } else n && lGt(s, n, i);
            o.t = s;
          }
          return r.j[t] = o, o;
        }
      }, HT = (t, e, n, i, r) => t.ta(e, n, i, r), eU = (t, e, n, i, r) => t.tr(e, n, i, r), wOa = (t, e, n, i, r) => t.ts(e, n, i, r), om = (t, e, n, i, r) => t.tt(e, n, i, r), FGe = "WORD", Vqr = "UWORD", COa = "ASCIINUMERICAL", TOa = "ALPHANUMERICAL", UCn = "LOCALHOST", Kqr = "TLD", Yqr = "UTLD", Jyi = "SCHEME", cGt = "SLASH_SCHEME", Xqr = "NUM", Qqr = "WS", Zqr = "NL", jCn = "OPENBRACE", $Cn = "CLOSEBRACE", e1i = "OPENBRACKET", t1i = "CLOSEBRACKET", n1i = "OPENPAREN", i1i = "CLOSEPAREN", r1i = "OPENANGLEBRACKET", s1i = "CLOSEANGLEBRACKET", o1i = "FULLWIDTHLEFTPAREN", a1i = "FULLWIDTHRIGHTPAREN", l1i = "LEFTCORNERBRACKET", c1i = "RIGHTCORNERBRACKET", u1i = "LEFTWHITECORNERBRACKET", d1i = "RIGHTWHITECORNERBRACKET", h1i = "FULLWIDTHLESSTHAN", p1i = "FULLWIDTHGREATERTHAN", m1i = "AMPERSAND", f1i = "APOSTROPHE", g1i = "ASTERISK", Lst = "AT", v1i = "BACKSLASH", _1i = "BACKTICK", b1i = "CARET", Ost = "COLON", Jqr = "COMMA", y1i = "DOLLAR", dFe = "DOT", S1i = "EQUALS", ezr = "EXCLAMATION", $we = "HYPHEN", HCn = "PERCENT", k1i = "PIPE", w1i = "PLUS", C1i = "POUND", WCn = "QUERY", tzr = "QUOTE", EOa = "FULLWIDTHMIDDLEDOT", nzr = "SEMI", hFe = "SLASH", GCn = "TILDE", T1i = "UNDERSCORE", IOa = "EMOJI", E1i = "SYM", xOa = Object.freeze({
        __proto__: null,
        ALPHANUMERICAL: TOa,
        AMPERSAND: m1i,
        APOSTROPHE: f1i,
        ASCIINUMERICAL: COa,
        ASTERISK: g1i,
        AT: Lst,
        BACKSLASH: v1i,
        BACKTICK: _1i,
        CARET: b1i,
        CLOSEANGLEBRACKET: s1i,
        CLOSEBRACE: $Cn,
        CLOSEBRACKET: t1i,
        CLOSEPAREN: i1i,
        COLON: Ost,
        COMMA: Jqr,
        DOLLAR: y1i,
        DOT: dFe,
        EMOJI: IOa,
        EQUALS: S1i,
        EXCLAMATION: ezr,
        FULLWIDTHGREATERTHAN: p1i,
        FULLWIDTHLEFTPAREN: o1i,
        FULLWIDTHLESSTHAN: h1i,
        FULLWIDTHMIDDLEDOT: EOa,
        FULLWIDTHRIGHTPAREN: a1i,
        HYPHEN: $we,
        LEFTCORNERBRACKET: l1i,
        LEFTWHITECORNERBRACKET: u1i,
        LOCALHOST: UCn,
        NL: Zqr,
        NUM: Xqr,
        OPENANGLEBRACKET: r1i,
        OPENBRACE: jCn,
        OPENBRACKET: e1i,
        OPENPAREN: n1i,
        PERCENT: HCn,
        PIPE: k1i,
        PLUS: w1i,
        POUND: C1i,
        QUERY: WCn,
        QUOTE: tzr,
        RIGHTCORNERBRACKET: c1i,
        RIGHTWHITECORNERBRACKET: d1i,
        SCHEME: Jyi,
        SEMI: nzr,
        SLASH: hFe,
        SLASH_SCHEME: cGt,
        SYM: E1i,
        TILDE: GCn,
        TLD: Kqr,
        UNDERSCORE: T1i,
        UTLD: Yqr,
        UWORD: Vqr,
        WORD: FGe,
        WS: Qqr
      }), BGe = /[a-z]/, qCn = /\p{L}/u, izr = /\p{Emoji}/u, UGe = /\d/, rzr = /\s/, AOa = "\r", szr = `
`, $Np = "\uFE0F", HNp = "\u200D", ozr = "\uFFFC", I1i = null, x1i = null, zCn = {
        defaultProtocol: "http",
        events: null,
        format: DNp,
        formatHref: DNp,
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
      }, bOa.prototype = {
        o: zCn,
        ignoreTags: [],
        defaultRender(t) {
          return t;
        },
        check(t) {
          return this.get("validate", t.toString(), t);
        },
        get(t, e, n) {
          const i = e != null;
          let r = this.o[t];
          return r && (typeof r == "object" ? (r = n.t in r ? r[n.t] : zCn[t], typeof r == "function" && i && (r = r(e, n))) : typeof r == "function" && i && (r = r(e, n.t, n)), r);
        },
        getObj(t, e, n) {
          let i = this.o[t];
          return typeof i == "function" && e != null && (i = i(e, n.t, n)), i;
        },
        render(t) {
          const e = t.render(this);
          return (this.get("render", null, t) || this.defaultRender)(e, t.t, t);
        }
      }, NNp.prototype = {
        isLink: !1,
        toString() {
          return this.v;
        },
        toHref(t) {
          return this.toString();
        },
        toFormattedString(t) {
          const e = this.toString(),
            n = t.get("truncate", e, this),
            i = t.get("format", e, this);
          return n && i.length > n ? i.substring(0, n) + "\u2026" : i;
        },
        toFormattedHref(t) {
          return t.get("formatHref", this.toHref(t.get("defaultProtocol")), this);
        },
        startIndex() {
          return this.tk[0].s;
        },
        endIndex() {
          return this.tk[this.tk.length - 1].e;
        },
        toObject(t = zCn.defaultProtocol) {
          return {
            type: this.t,
            value: this.toString(),
            isLink: this.isLink,
            href: this.toHref(t),
            start: this.startIndex(),
            end: this.endIndex()
          };
        },
        toFormattedObject(t) {
          return {
            type: this.t,
            value: this.toFormattedString(t),
            isLink: this.isLink,
            href: this.toFormattedHref(t),
            start: this.startIndex(),
            end: this.endIndex()
          };
        },
        validate(t) {
          return t.get("validate", this.toString(), this);
        },
        render(t) {
          const e = this,
            n = this.toHref(t.get("defaultProtocol")),
            i = t.get("formatHref", n, this),
            r = t.get("tagName", n, e),
            s = this.toFormattedString(t),
            o = {},
            a = t.get("className", n, e),
            l = t.get("target", n, e),
            c = t.get("rel", n, e),
            u = t.getObj("attributes", n, e),
            d = t.getObj("events", n, e);
          return o.href = i, a && (o.class = a), l && (o.target = l), c && (o.rel = c), u && Object.assign(o, u), {
            tagName: r,
            attributes: o,
            content: s,
            eventListeners: d
          };
        }
      }, ROa = $qr("email", {
        isLink: !0,
        toHref() {
          return "mailto:" + this.toString();
        }
      }), POa = $qr("text"), WNp = $qr("nl"), A1i = $qr("url", {
        isLink: !0,
        toHref(t = zCn.defaultProtocol) {
          return this.hasProtocol() ? this.v : `${t}://${this.v}`;
        },
        hasProtocol() {
          const t = this.tk;
          return t.length >= 2 && t[0].t !== UCn && t[1].t === Ost;
        }
      }), Hwe = t => new G_e(t), GNp = typeof console < "u" && console && console.warn || (() => {}), qNp = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", bF = {
        scanner: null,
        parser: null,
        tokenQueue: [],
        pluginQueue: [],
        customSchemes: [],
        initialized: !1
      }, SOa.scan = PNp;
    }
  });
function eGS(t) {
  return t.length === 1 ? t[0].isLink : t.length === 3 && t[1].isLink ? ["()", "[]"].includes(t[0].value + t[2].value) : !1;
}
function tGS(t) {
  return new J1({
    key: new lk("autolink"),
    appendTransaction: (e, n, i) => {
      const r = e.some(c => c.docChanged) && !n.doc.eq(i.doc),
        s = e.some(c => c.getMeta("preventAutolink"));
      if (!r || s) return;
      const {
          tr: o
        } = i,
        a = D1h(n.doc, [...e]);
      if (G1h(a).forEach(({
        newRange: c
      }) => {
        const u = T01(i.doc, c, p => p.isTextblock);
        let d, h;
        if (u.length > 1) d = u[0], h = i.doc.textBetween(d.pos, d.pos + d.node.nodeSize, void 0, " ");else if (u.length) {
          const p = i.doc.textBetween(c.from, c.to, " ", " ");
          if (!VNp.test(p)) return;
          d = u[0], h = i.doc.textBetween(d.pos, c.to, void 0, " ");
        }
        if (d && h) {
          const p = h.split(zNp).filter(Boolean);
          if (p.length <= 0) return !1;
          const f = p[p.length - 1],
            g = d.pos + h.lastIndexOf(f);
          if (!f) return !1;
          const _ = SOa(f).map(b => b.toObject(t.defaultProtocol));
          if (!eGS(_)) return !1;
          _.filter(b => b.isLink).map(b => ({
            ...b,
            from: g + b.start + 1,
            to: g + b.end + 1
          })).filter(b => i.schema.marks.code ? !i.doc.rangeHasMark(b.from, b.to, i.schema.marks.code) : !0).filter(b => t.validate(b.value)).filter(b => t.shouldAutoLink(b.value)).forEach(b => {
            Coa(b.from, b.to, i.doc).some(y => y.mark.type === t.type) || o.addMark(b.from, b.to, t.type.create({
              href: b.href
            }));
          });
        }
      }), !!o.steps.length) return o;
    }
  });
}
function nGS(t) {
  return new J1({
    key: new lk("handleClickLink"),
    props: {
      handleClick: (e, n, i) => {
        var r, s;
        if (i.button !== 0 || !e.editable) return !1;
        let o = !1;
        if (t.enableClickSelection && (o = t.editor.commands.extendMarkRange(t.type.name)), t.openOnClick) {
          let a = null;
          if (i.target instanceof HTMLAnchorElement) a = i.target;else {
            let d = i.target;
            const h = [];
            for (; d.nodeName !== "DIV";) h.push(d), d = d.parentNode;
            a = h.find(p => p.nodeName === "A");
          }
          if (!a) return o;
          const l = W1h(e.state, t.type.name),
            c = (r = a?.href) != null ? r : l.href,
            u = (s = a?.target) != null ? s : l.target;
          a && c && (window.open(c, u), o = !0);
        }
        return o;
      }
    }
  });
}
function iGS(t) {
  return new J1({
    key: new lk("handlePasteLink"),
    props: {
      handlePaste: (e, n, i) => {
        const {
            shouldAutoLink: r
          } = t,
          {
            state: s
          } = e,
          {
            selection: o
          } = s,
          {
            empty: a
          } = o;
        if (a) return !1;
        let l = "";
        i.content.forEach(u => {
          l += u.textContent;
        });
        const c = ONp(l, {
          defaultProtocol: t.defaultProtocol
        }).find(u => u.isLink && u.value === l);
        return !l || !c || r !== void 0 && !r(c.href) ? !1 : t.editor.commands.setMark(t.type, {
          href: c.href
        });
      }
    }
  });
}
function uGt(t, e) {
  const n = ["http", "https", "ftp", "ftps", "mailto", "tel", "callto", "sms", "cid", "xmpp"];
  return e && e.forEach(i => {
    const r = typeof i == "string" ? i : i.scheme;
    r && n.push(r);
  }), !t || t.replace(KNp, "").match(new RegExp(`^(?:(?:${n.join("|")}):|[^a-z]|[a-z0-9+.-]+(?:[^a-z+.-:]|$))`, "i"));
}
var azr,
  zNp,
  VNp,
  KNp,
  MOa,
  lzr,
  czr = L({
    "index.js"() {
      E(), Dy(), JWS(), wE(), R0(), azr = "[\0- \xA0\u1680\u180E\u2000-\u2029\u205F\u3000]", zNp = new RegExp(azr), VNp = new RegExp(`${azr}$`), KNp = new RegExp(azr, "g"), MOa = Cit.create({
        name: "link",
        priority: 1e3,
        keepOnSplit: !1,
        exitable: !0,
        onCreate() {
          this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach(t => {
            if (typeof t == "string") {
              LNp(t);
              return;
            }
            LNp(t.scheme, t.optionalSlashes);
          });
        },
        onDestroy() {
          QWS();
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
            isAllowedUri: (t, e) => !!uGt(t, e.protocols),
            validate: t => !!t,
            shouldAutoLink: t => !!t
          };
        },
        addAttributes() {
          return {
            href: {
              default: null,
              parseHTML(t) {
                return t.getAttribute("href");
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
            getAttrs: t => {
              const e = t.getAttribute("href");
              return !e || !this.options.isAllowedUri(e, {
                defaultValidate: n => !!uGt(n, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? !1 : null;
            }
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return this.options.isAllowedUri(t.href, {
            defaultValidate: e => !!uGt(e, this.options.protocols),
            protocols: this.options.protocols,
            defaultProtocol: this.options.defaultProtocol
          }) ? ["a", UT(this.options.HTMLAttributes, t), 0] : ["a", UT(this.options.HTMLAttributes, {
            ...t,
            href: ""
          }), 0];
        },
        markdownTokenName: "link",
        parseMarkdown: (t, e) => e.applyMark("link", e.parseInline(t.tokens || []), {
          href: t.href,
          title: t.title || null
        }),
        renderMarkdown: (t, e) => {
          var n;
          const i = ((n = t.attrs) == null ? void 0 : n.href) || "";
          return `[${e.renderChildren(t)}](${i})`;
        },
        addCommands() {
          return {
            setLink: t => ({
              chain: e
            }) => {
              const {
                href: n
              } = t;
              return this.options.isAllowedUri(n, {
                defaultValidate: i => !!uGt(i, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? e().setMark(this.name, t).setMeta("preventAutolink", !0).run() : !1;
            },
            toggleLink: t => ({
              chain: e
            }) => {
              const {
                href: n
              } = t || {};
              return n && !this.options.isAllowedUri(n, {
                defaultValidate: i => !!uGt(i, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol
              }) ? !1 : e().toggleMark(this.name, t, {
                extendEmptyMarkRange: !0
              }).setMeta("preventAutolink", !0).run();
            },
            unsetLink: () => ({
              chain: t
            }) => t().unsetMark(this.name, {
              extendEmptyMarkRange: !0
            }).setMeta("preventAutolink", !0).run()
          };
        },
        addPasteRules() {
          return [DSt({
            find: t => {
              const e = [];
              if (t) {
                const {
                    protocols: n,
                    defaultProtocol: i
                  } = this.options,
                  r = ONp(t).filter(s => s.isLink && this.options.isAllowedUri(s.value, {
                    defaultValidate: o => !!uGt(o, n),
                    protocols: n,
                    defaultProtocol: i
                  }));
                r.length && r.forEach(s => {
                  this.options.shouldAutoLink(s.value) && e.push({
                    text: s.value,
                    data: {
                      href: s.href
                    },
                    index: s.start
                  });
                });
              }
              return e;
            },
            type: this.type,
            getAttributes: t => {
              var e;
              return {
                href: (e = t.data) == null ? void 0 : e.href
              };
            }
          })];
        },
        addProseMirrorPlugins() {
          const t = [],
            {
              protocols: e,
              defaultProtocol: n
            } = this.options;
          return this.options.autolink && t.push(tGS({
            type: this.type,
            defaultProtocol: this.options.defaultProtocol,
            validate: i => this.options.isAllowedUri(i, {
              defaultValidate: r => !!uGt(r, e),
              protocols: e,
              defaultProtocol: n
            }),
            shouldAutoLink: this.options.shouldAutoLink
          })), t.push(nGS({
            type: this.type,
            editor: this.editor,
            openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick,
            enableClickSelection: this.options.enableClickSelection
          })), this.options.linkOnPaste && t.push(iGS({
            editor: this.editor,
            defaultProtocol: this.options.defaultProtocol,
            type: this.type,
            shouldAutoLink: this.options.shouldAutoLink
          })), t;
        }
      }), lzr = MOa;
    }
  });