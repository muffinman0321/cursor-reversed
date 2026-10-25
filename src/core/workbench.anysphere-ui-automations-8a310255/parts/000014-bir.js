function bir(r, e = uir) {
  const a = gir(r, e);
  if (a !== void 0) return a;
  const s = hir(r);
  if (s === void 0) return;
  const {
    id: l,
    view: u,
    file: p
  } = s;
  if (kfe(l)) return p !== void 0 ? p === "invalid" ? {
    kind: "cloud",
    id: l
  } : {
    kind: "cloud",
    id: l,
    file: p
  } : u === void 0 ? {
    kind: "cloud",
    id: l
  } : WIt(u) ? {
    kind: "cloud",
    id: l,
    view: u
  } : void 0;
  if (GIt(l) && u === void 0 && p === void 0) return {
    kind: "local",
    id: l
  };
}
var yir,
  ZIt,
  wir,
  KIt,
  Mxi = Te({
    "agent-links.js"() {
      "use strict";

      Rxi(), yir = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, ZIt = "https://agent-link.invalid/", wir = /^(\d+)(?:-(\d+))?$/, i(GIt, "isAgentLinkUuid"), i(kfe, "isCloudAgentLinkId"), i(WIt, "isCloudAgentLinkView"), i(dir, "isNormalizedAbsolutePath"), KIt = /^\d+$/, i(gNe, "toAgentLinkFile"), i(pir, "parseAgentLinkFileFragment"), i(mir, "parseAgentLinkFileQuery"), i(HIt, "cloudAgentTargetFromSearchParams"), i(VIt, "cloudAgentViewTargetFromSearchParams"), i(fir, "cloudAgentIdFromShareQuery"), i(hir, "parseAgentLinkPath"), i(gir, "parseCloudAgentWebLink"), i(bir, "classifyAgentLink");
    }
  });
function _ir(r, e) {
  const a = r.toLowerCase();
  if (a === e) return xir;
  const s = a.slice(a.lastIndexOf("/") + 1);
  if (a.startsWith(e) || s.startsWith(e)) return Cir;
  if (a.includes(e)) return Sir;
}
function vir(r, e) {
  const a = r.toLowerCase(),
    s = e.toLowerCase();
  return a !== s ? a < s ? -1 : 1 : r !== e ? r < e ? -1 : 1 : 0;
}
function kir(r, e, a) {
  const s = e.trim().toLowerCase();
  if (s === "") return [...r];
  const l = [];
  return r.forEach((u, p) => {
    const m = a(u),
      b = _ir(m, s);
    b !== void 0 && l.push({
      item: u,
      name: m,
      rank: b,
      index: p
    });
  }), l.sort((u, p) => u.rank - p.rank || vir(u.name, p.name) || u.index - p.index), l.map(u => u.item);
}
var xir,
  Cir,
  Sir,
  Pxi = Te({
    "branch-search-ranking.js"() {
      "use strict";

      xir = 0, Cir = 1, Sir = 2, i(_ir, "getMatchRank"), i(vir, "compareNames"), i(kir, "rankBranchSearchResults");
    }
  });
function Eir(r) {
  return r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Air(r) {
  return Eir(r.replace(/^\/+/, "").replace(/\/+$/, ""));
}
function Tir(r) {
  const e = [];
  for (const a of r.replace(/\\/g, "/").split("/")) if (!(a === "" || a === ".")) {
    if (a === "..") {
      e.pop();
      continue;
    }
    e.push(a);
  }
  return e.join("/");
}
function $ir(r) {
  const e = Tir(r);
  return Mir.test(e) || Pir.test(e) || jir.test(e);
}
var Iir,
  Nir,
  Rir,
  Mir,
  Pir,
  jir,
  jxi = Te({
    "canvas-path.js"() {
      "use strict";

      Iir = "user|automation", Nir = "/cursor/stores", Rir = "canvases", Mir = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i, i(Eir, "escapeRegExp"), i(Air, "anchoredRoot"), Pir = new RegExp(`^${Air(Nir)}/(?:${Iir})/${Rir}/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`), jir = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i, i(Tir, "normalizeCanvasPath"), i($ir, "isManagedCanvasPath");
    }
  });
function Lir(r) {
  return r.startsWith(xfe) ? r : Dir(r) ?? r;
}
function Dir(r) {
  if (r.length > Wir) return;
  const e = r.startsWith(xfe) ? [QIt, JIt] : r.startsWith(qir) ? [JIt, QIt] : void 0;
  if (e === void 0) return;
  const [a, s] = e,
    l = a.decode(r);
  if (!(l === void 0 || l <= BigInt(0) || l > Gir || a.encode(l) !== r)) return s.encode(l);
}
function XIt(r) {
  try {
    return atob(r);
  } catch {
    return;
  }
}
function Fir(r) {
  return XIt(r.replaceAll("-", "+").replaceAll("_", "/"));
}
function Oir(r) {
  return btoa(r).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
function zir(r) {
  if (r < BigInt(128)) return String.fromCharCode(Number(r));
  for (const [e, a] of YIt) if (r < BigInt(1) << BigInt(a * 8)) {
    let s = String.fromCharCode(e);
    for (let l = a - 1; l >= 0; l -= 1) s += String.fromCharCode(Number(r >> BigInt(l * 8) & BigInt(255)));
    return s;
  }
  throw new RangeError(`database id ${r} exceeds MessagePack uint 64`);
}
function Bir(r) {
  if (r.length === 0) return;
  const e = r.charCodeAt(0);
  if (e < 128) return r.length === 1 ? BigInt(e) : void 0;
  const a = YIt.get(e);
  if (a === void 0 || r.length !== 1 + a) return;
  let s = BigInt(0);
  for (let l = 1; l <= a; l += 1) s = s << BigInt(8) | BigInt(r.charCodeAt(l));
  return s;
}
var xfe,
  qir,
  Cfe,
  Uir,
  Gir,
  Wir,
  YIt,
  JIt,
  QIt,
  Lxi = Te({
    "github-repository-node-id.js"() {
      "use strict";

      xfe = "R_", qir = "MDEw", Cfe = [146, 0], Uir = /^010:Repository([0-9]+)$/, Gir = BigInt("0xffffffffffffffff"), Wir = 64, YIt = new Map([[204, 1], [205, 2], [206, 4], [207, 8]]), JIt = {
        decode: i(r => {
          const e = XIt(r),
            a = e === void 0 ? null : Uir.exec(e);
          return a === null ? void 0 : BigInt(a[1]);
        }, "decode"),
        encode: i(r => btoa(`010:Repository${r}`), "encode")
      }, QIt = {
        decode: i(r => {
          const e = Fir(r.slice(xfe.length));
          if (!(e === void 0 || e.charCodeAt(0) !== Cfe[0] || e.charCodeAt(1) !== Cfe[1])) return Bir(e.slice(Cfe.length));
        }, "decode"),
        encode: i(r => {
          const e = String.fromCharCode(...Cfe) + zir(r);
          return `${xfe}${Oir(e)}`;
        }, "encode")
      }, i(Lir, "nextGithubRepositoryNodeId"), i(Dir, "otherRepositoryNodeIdSpelling"), i(XIt, "decodeBase64Latin1"), i(Fir, "decodeBase64UrlLatin1"), i(Oir, "encodeBase64UrlLatin1"), i(zir, "messagePackUnsignedInteger"), i(Bir, "readMessagePackUnsignedInteger");
    }
  });
function Hir(r) {
  let e = r.length;
  for (; e > 0 && r.charCodeAt(e - 1) === 47;) e--;
  const a = r.slice(0, e).replace(/\.git$/i, "");
  return !a || a === "/" ? "" : a.startsWith("/") ? a : `/${a}`;
}
function Vir(r) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(r);
}
function Zir(r) {
  let e = r.trim();
  if (e !== "") {
    e.startsWith("git@") ? e = `https://${e.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(e) && !/^https?:\/\//i.test(e) ? e = e.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(e) || (e = `https://${e}`);
    try {
      return new URL(e);
    } catch {
      return;
    }
  }
}
function IB(r) {
  if (r === void 0) return;
  if (JY.has(r)) return JY.get(r);
  const e = Kir(r);
  return JY.size >= Yir && JY.clear(), JY.set(r, e), e;
}
function Kir(r) {
  const e = r ? Zir(r) : void 0;
  if (e === void 0 || !Vir(e.hostname)) return;
  const a = Hir(e.pathname).split("/").filter(Boolean),
    s = a.length === 3 && a[0]?.toLowerCase() === "git",
    l = a.length === 2 && a[0]?.toLowerCase() !== "git";
  if (!s && !l) return;
  const u = s ? a[1] : a[0],
    p = s ? a[2] : a[1];
  if (!(!u || !p)) return Object.freeze({
    hostname: e.hostname,
    owner: u,
    name: p
  });
}
function bNe(r) {
  const e = IB(r);
  return e === void 0 ? void 0 : {
    owner: e.owner,
    name: e.name
  };
}
function eNt({
  owner: r,
  name: e
}) {
  return `/git/${r}/${e}`;
}
function Sfe(r) {
  const e = IB(r);
  if (e !== void 0) return `${e.hostname}/git/${e.owner}/${e.name}`.toLowerCase();
}
function Xir(r) {
  return bNe(r) !== void 0;
}
var YY,
  Dxi,
  JY,
  Yir,
  Jir,
  Qir,
  Fxi,
  Oxi = Te({
    "repo-url.js"() {
      "use strict";

      gB(), i(Hir, "trimRemotePath"), YY = zJn("prod").gitHost, i(Vir, "isOriginGitHost"), Dxi = new Map([...BJn, ["www.cursor.com", YY]]), i(Zir, "parseRemoteUrlForOriginCheck"), JY = new Map(), Yir = 2048, i(IB, "parseOriginRepoCloneUrlParts"), i(Kir, "computeOriginRepoCloneUrlParts"), i(bNe, "parseOriginRepoCloneUrl"), i(eNt, "originRepoClonePath"), i(Sfe, "originRepoCloneIdentity"), i(Xir, "isOriginBackedRemoteUrl"), Jir = "tmp-", Qir = 16, Fxi = new RegExp(`^${Jir}[0-9a-f]{${Qir}}$`);
    }
  });
function ear(r) {
  return rNt.test(r) || nNt.test(r) ? !0 : !nar.test(r);
}
function tNt(r) {
  return r.startsWith("/") || r.startsWith("\\") ? !0 : nNt.test(r);
}
function tar(r) {
  if (!r.includes("%")) return r;
  const e = r.trim();
  if (!e || !ear(e) || bir(e) !== void 0) return r;
  try {
    const a = decodeURI(e);
    return !rNt.test(e) && !tNt(e) && tNt(a) ? r : a;
  } catch {
    return r;
  }
}
var nNt,
  rNt,
  nar,
  zxi = Te({
    "markdown-file-href.js"() {
      "use strict";

      Mxi(), nNt = /^[a-zA-Z]:[\\/]/, rNt = /^file:/i, nar = /^[a-zA-Z][a-zA-Z0-9+.-]*:/, i(ear, "isSchemeLessOrFileHref"), i(tNt, "isFilesystemAbsolutePath"), i(tar, "decodeMarkdownFilePathHref");
    }
  });
function rar(r) {
  return new Promise(e => {
    setTimeout(e, r);
  });
}
var Bxi = Te({
    "promise-extras.js"() {
      "use strict";

      i(rar, "delay");
    }
  }),
  B4 = Te({
    "browser.js"() {
      "use strict";

      Pxi(), jxi(), Lxi(), zxi(), Bxi(), Oxi();
    }
  });
function iar({
  fullscreen: r,
  status: e
}) {
  return [yNe.base, e === "close" ? yNe.closing : null, r ? yNe.fullscreen : null];
}
function aar({
  fullscreen: r,
  size: e,
  status: a,
  width: s
}) {
  return [VT.base, _ar(e), s !== void 0 && !r ? xar.viewportCappedWidth(s) : null, a === "close" ? VT.closing : null, r ? VT.fullscreen : null];
}
function oar({
  alignment: r,
  beforeContent: e
}) {
  return [wNe.base, e ? wNe.beforeContent : null, r === "center" ? wNe.centered : null];
}
function iNt({
  alignment: r
}) {
  return [sNt.base, r === "center" ? sNt.centered : null];
}
function sar({
  alignment: r
}) {
  return [cNt.base, r === "center" ? cNt.centered : null];
}
function car({
  alignment: r
}) {
  return [lNt.base, r === "center" ? lNt.centered : null];
}
function aNt() {
  return Car.base;
}
function oNt({
  stepper: r,
  color: e = "tertiary",
  fontSize: a = "lg"
}) {
  return [LY.root, _Ne.base, e === "secondary" ? _Ne.secondary : null, r && a === "lg" ? pIe.root : null, r ? _Ne.stepper : null];
}
function lar() {
  return tv.root;
}
function uar() {
  return tv.content;
}
function dar() {
  return [Fy.root, tv.header];
}
function par() {
  return tv.rowItem;
}
function mar({
  disabled: r,
  interactive: e,
  multiline: a,
  selected: s
}) {
  return [tv.row, hw.root, a ? tv.rowMultiline : null, e ? tv.rowInteractive : null, s ? tv.rowSelected : null, r ? tv.rowDisabled : null];
}
function far() {
  return tv.rowIcon;
}
function har({
  multiline: r
}) {
  return [hw.root, tv.rowLabel, r ? tv.rowLabelMultiline : null];
}
function gar() {
  return tv.rowTrailing;
}
function bar({
  afterHeader: r,
  scrollable: e
}) {
  return [hw.root, vNe.base, r ? vNe.afterHeader : null, e ? vNe.scrollable : null];
}
function yar() {
  return Sar.base;
}
function war() {
  return Ear.root;
}
function _ar(r) {
  switch (r) {
    case "sm":
      return VT.sizeSm;
    case "md":
      return VT.sizeMd;
    case "lg":
      return VT.sizeLg;
    case "xl":
      return VT.sizeXl;
    case "xxl":
      return VT.sizeXxl;
    case "fullscreen":
      return null;
  }
}
var kar,
  yNe,
  VT,
  xar,
  wNe,
  sNt,
  cNt,
  lNt,
  Car,
  _Ne,
  tv,
  vNe,
  Sar,
  Ear,
  xC = Te({
    "Dialog.stylex.ts"() {
      "use strict";

      g1(), kar = {
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, yNe = {
        base: {
          kVAEAm: "ui-ixxii4",
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-tijo5x",
          krVfgx: "ui-1ey2m1c",
          kLqNvP: "ui-1o0tod",
          kY2c9j: "ui-1q7zipb",
          kWkggS: "ui-cpsgoo",
          kKVMdj: "ui-16q0fa0 ui-1aquc0h",
          k44tkh: "ui-4afe7t",
          kyAemX: "ui-lzhlbq",
          kWV6AL: "ui-10e4vud",
          $$css: !0
        },
        closing: {
          kKVMdj: "ui-1h31r3a ui-1aquc0h",
          kSiTet: "ui-g01cxk",
          $$css: !0
        },
        fullscreen: {
          kWkggS: "ui-679uo6",
          k6WDB: "ui-pivpjv ui-1nj9eaa",
          kKVMdj: "ui-1a5igra",
          k1ekBW: "ui-13b0p5u",
          $$css: !0
        }
      }, VT = {
        base: {
          kVAEAm: "ui-ixxii4",
          k87sOh: "ui-wa60dl",
          kbCHJM: "ui-1nrll8i",
          kY2c9j: "ui-3vbryh",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          ks0D6T: "ui-w7nakj",
          kskxy: "ui-12ajvvl",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          ke9TFa: "ui-1lun4ml",
          k8ry5P: "ui-18b5jzi",
          kBCPoo: "ui-15nuqqu",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          k2ei4v: "ui-pilrb4",
          kVhnKS: "ui-1t7ytsu",
          kGJrpR: "ui-19smxde",
          kaIpWk: "ui-1pkpdue",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-1wd3ewq",
          k3XXqK: "ui-1t137rt",
          k3nNDw: "ui-chxttu",
          k3aq6I: "ui-1dorf5n",
          kKVMdj: "ui-oddupx ui-1aquc0h",
          k44tkh: "ui-4afe7t",
          kyAemX: "ui-lzhlbq",
          kWV6AL: "ui-10e4vud",
          $$css: !0
        },
        closing: {
          kKVMdj: "ui-1pkqeq7 ui-1aquc0h",
          kSiTet: "ui-g01cxk",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1m258z3",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-1l2rt3b",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-ht4xr3",
          $$css: !0
        },
        sizeXl: {
          kzqmXN: "ui-ewp6mh",
          $$css: !0
        },
        sizeXxl: {
          kzqmXN: "ui-11i3ho8",
          $$css: !0
        },
        fullscreen: {
          k87sOh: "ui-80663w",
          kbCHJM: "ui-1t8mvi6",
          kzqmXN: "ui-14atkfc",
          ks0D6T: "ui-1x1rfll",
          kskxy: "ui-7ab17h",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kWkggS: "ui-jbqb8w",
          kLZC3w: "ui-oe9jqj",
          kBCPoo: "ui-1vf9p6h",
          kL6WhQ: "ui-1ljce3w",
          kGJrpR: "ui-1ej2chf",
          kaIpWk: "ui-1043rbw",
          kKVMdj: "ui-1a5igra",
          k3nNDw: "ui-1jpgh95",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kLWn49: "ui-14ju556",
          kgyCeQ: "ui-lp1x4z",
          kdrBUz: "ui-7iibnf",
          kHBbk8: "ui-c8icb0",
          k1ekBW: "ui-13b0p5u",
          k3aq6I: "ui-1c071of",
          k9MlgS: "ui-1b4evyo",
          kBJ8X: "ui-172d7oh",
          khkr5k: "ui-1wlgkvo",
          kUp1g7: "ui-12srh1u",
          kenXb: "ui-8jwf0z",
          $$css: !0
        }
      }, xar = {
        viewportCappedWidth: i(r => [kar, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`min(${r}px, 90vw)`)
        }], "viewportCappedWidth")
      }, wNe = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-1t8xvyj",
          kwRFfy: "ui-16mtmbo",
          kGO01o: "ui-usxwy5",
          kZCmMZ: "ui-7ru5ko",
          $$css: !0
        },
        beforeContent: {
          kGO01o: "ui-18d9i69",
          $$css: !0
        },
        centered: {
          kjj79g: "ui-l56j7k",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, sNt = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        centered: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, cNt = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kOIVth: "ui-137clkk",
          $$css: !0
        },
        centered: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, lNt = {
        base: {
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-ehausa",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          $$css: !0
        },
        centered: {
          kjj79g: "ui-l56j7k",
          $$css: !0
        }
      }, Car = {
        base: {
          kMwMTN: "ui-1wd3ewq",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        }
      }, _Ne = {
        base: {
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-11wthnw",
          k63SB2: "ui-20ajya",
          kLWn49: "ui-1ja60sm",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        stepper: {
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      }, tv = {
        root: {
          kzqmXN: "ui-h8yej3",
          kAzted: "ui-2lwn1j",
          kskxy: "ui-lbh9wg",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-5cdhqx",
          kH6xsr: "ui-3ct3a4",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kg3NbH: "ui-1px5tkr",
          $$css: !0
        },
        header: {
          kMwMTN: "ui-4b2ntj",
          kg3NbH: "ui-njsko4",
          k1K539: "ui-l018at",
          keoZOQ: "ui-1fjfqqj ui-3pnz3v",
          $$css: !0
        },
        rowItem: {
          k1K539: "ui-at24cr ui-h95wvw",
          $$css: !0
        },
        row: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kzqmXN: "ui-ihbwum",
          kZKoxP: "ui-170hpbr",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-22095l",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-1uioroh",
          k1K539: "ui-at24cr",
          keTefX: "ui-1cw70au",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1v8p93f",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kBCPoo: "ui-1o3jo1z",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-16stqrj",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kGJrpR: "ui-v5lvn5",
          kaIpWk: "ui-1043rbw",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1heor9g",
          k9WMMc: "ui-1yc453h",
          $$css: !0
        },
        rowMultiline: {
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-11ooeo3",
          kLKAdn: "ui-13ly8rp",
          kGO01o: "ui-1xlntvz",
          $$css: !0
        },
        rowInteractive: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1iuyybk ui-bc7umr ui-1oqui1x",
          $$css: !0
        },
        rowSelected: {
          kWkggS: "ui-59yu97 ui-1kj6vsg ui-1o6fdlz",
          $$css: !0
        },
        rowDisabled: {
          kkrTdU: "ui-1h6gzvc",
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        rowIcon: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        rowLabel: {
          kUk6DE: "ui-1cqoux5",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        rowLabelMultiline: {
          kORKVm: "ui-ryxfnj",
          k8aIck: "ui-sdcz8n",
          khDVqt: "ui-eaf4i8",
          $$css: !0
        },
        rowTrailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kmuXW: "ui-2lah0s",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, vNe = {
        base: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-t9g0qb",
          kwRFfy: "ui-16mtmbo",
          kGO01o: "ui-20eq2h",
          kZCmMZ: "ui-7ru5ko",
          kORKVm: "ui-1odjw0f",
          $$css: !0
        },
        afterHeader: {
          kLKAdn: "ui-1t8xvyj",
          $$css: !0
        },
        scrollable: {
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          $$css: !0
        }
      }, Sar = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-oyc9vk",
          kwRFfy: "ui-1fg0g13",
          kGO01o: "ui-2lprc",
          kZCmMZ: "ui-1tajz9i",
          kB7OPa: "ui-9f619",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          $$css: !0
        }
      }, Ear = {
        root: {
          kysU6D: "ui-jyslct",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-rge2pg",
          kt4wiu: "ui-1wr5tk2",
          kY2c9j: "ui-1vjfegm",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          k7Eaqz: "ui-cbmsab",
          kAzted: "ui-4jlmx6",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kBCPoo: "ui-1273586",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kGJrpR: "ui-1mi4oqr",
          kaIpWk: "ui-1i4c3av",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kWkggS: "ui-jbqb8w ui-oli092",
          kMwMTN: "ui-19aaqeu ui-1dsx48b",
          kkrTdU: "ui-1ypdohk",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kFalU9: "ui-ggy1nq",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          k3aq6I: "ui-1c071of",
          $$css: !0
        }
      }, i(iar, "dialogBackdropStyleForProps"), i(aar, "dialogRootStyleForProps"), i(oar, "dialogHeaderStyleForProps"), i(iNt, "dialogHeaderLeadStyleForProps"), i(sar, "dialogHeaderStepperHeadStyleForProps"), i(car, "dialogHeaderStepperStyleForProps"), i(aNt, "dialogTitleStyleForProps"), i(oNt, "dialogDescriptionStyleForProps"), i(lar, "dialogListStyleForProps"), i(uar, "dialogListContentStyleForProps"), i(dar, "dialogListHeaderStyleForProps"), i(par, "dialogListRowItemStyleForProps"), i(mar, "dialogListRowStyleForProps"), i(far, "dialogListRowIconStyleForProps"), i(har, "dialogListRowLabelStyleForProps"), i(gar, "dialogListRowTrailingStyleForProps"), i(bar, "dialogContentStyleForProps"), i(yar, "dialogFooterStyleForProps"), i(war, "dialogCloseStyleForProps"), i(_ar, "rootSizeStyleForProps");
    }
  }),
  Aar,
  Tar,
  qxi = Te({
    "Dialog.types.ts"() {
      "use strict";

      Aar = 300, Tar = "cubic-bezier(0.165, 0.84, 0.44, 1)";
    }
  });
function Efe(r) {
  const e = Omi(kNe);
  if (!e) throw new Error(`${r} must be used within Dialog`);
  return e;
}
function $ar() {
  const r = Dmi(3),
    e = zmi(),
    a = `${e}-title`,
    s = `${e}-description`;
  let l;
  return r[0] !== a || r[1] !== s ? (l = {
    titleId: a,
    descriptionId: s
  }, r[0] = a, r[1] = s, r[2] = l) : l = r[2], l;
}
var kNe,
  QY = Te({
    "DialogContext.tsx"() {
      "use strict";

      kNe = Fmi(null), i(Efe, "useDialogPartContext"), i($ar, "useDialogIds");
    }
  });
function Iar(r) {
  const e = Bmi(13),
    {
      "aria-label": a,
      iconSize: s,
      rootStyle: l,
      onClick: u
    } = r,
    p = a === void 0 ? "Close" : a,
    m = s === void 0 ? 12 : s,
    {
      onOpenChange: b
    } = Efe("Dialog.Close");
  let g;
  e[0] !== u || e[1] !== b ? (g = i(() => {
    u?.(), b(!1);
  }, "t3"), e[0] = u, e[1] = b, e[2] = g) : g = e[2];
  const _ = g;
  let k;
  e[3] !== l ? (k = Ne({
    rootClass: "ui-dialog-close",
    stylexStyles: [war(), l],
    className: "ui-icon-button"
  }), e[3] = l, e[4] = k) : k = e[4];
  const x = k;
  let C;
  e[5] !== m ? (C = yVn(Mn, {
    "aria-hidden": "true",
    name: "close",
    size: m,
    variant: "outline"
  }), e[5] = m, e[6] = C) : C = e[6];
  let E;
  return e[7] !== p || e[8] !== x.className || e[9] !== x.style || e[10] !== _ || e[11] !== C ? (E = yVn("button", {
    type: "button",
    "aria-label": p,
    className: x.className,
    "data-frame": "container",
    "data-size": "md",
    "data-rounded": "true",
    "data-variant": "ghost",
    onClick: _,
    style: x.style,
    children: C
  }), e[7] = p, e[8] = x.className, e[9] = x.style, e[10] = _, e[11] = C, e[12] = E) : E = e[12], E;
}
var Uxi = Te({
  "DialogClose.tsx"() {
    "use strict";

    Li(), Aa(), xC(), QY(), i(Iar, "DialogClose");
  }
});
function l3(r) {
  const e = qmi(14),
    {
      children: a,
      rootStyle: s,
      className: l,
      style: u,
      scrollable: p
    } = r,
    {
      contentHasCompactTopPadding: m
    } = Efe("Dialog.Content"),
    b = p ?? u?.maxHeight !== void 0,
    g = b && "ui-dialog-content--scrollable";
  let _;
  e[0] !== l || e[1] !== g ? (_ = Wr("ui-dialog-content", g, l), e[0] = l, e[1] = g, e[2] = _) : _ = e[2];
  let k;
  e[3] !== m || e[4] !== b ? (k = bar({
    afterHeader: m,
    scrollable: b
  }), e[3] = m, e[4] = b, e[5] = k) : k = e[5];
  let x;
  e[6] !== s || e[7] !== k ? (x = [k, s], e[6] = s, e[7] = k, e[8] = x) : x = e[8];
  let C;
  return e[9] !== a || e[10] !== u || e[11] !== _ || e[12] !== x ? (C = Umi(xo, {
    as: "div",
    size: "md",
    weight: "regular",
    color: "primary",
    className: _,
    style: u,
    rootStyle: x,
    children: a
  }), e[9] = a, e[10] = u, e[11] = _, e[12] = x, e[13] = C) : C = e[13], C;
}
var Nar = Te({
  "DialogContent.tsx"() {
    "use strict";

    td(), DY(), xC(), QY(), i(l3, "DialogContent");
  }
});
function Rar(r) {
  const e = Gmi(16);
  let a, s, l, u, p;
  e[0] !== r ? ({
    as: p,
    children: a,
    style: u,
    rootStyle: l,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = p === void 0 ? "p" : p,
    {
      descriptionId: b
    } = Efe("Dialog.Description");
  let g;
  e[6] !== l || e[7] !== u ? (g = Ne({
    rootClass: "ui-dialog-description",
    stylexStyles: [oNt({
      stepper: !1
    }), l],
    style: u
  }), e[6] = l, e[7] = u, e[8] = g) : g = e[8];
  const _ = g;
  let k;
  return e[9] !== m || e[10] !== _.className || e[11] !== _.style || e[12] !== a || e[13] !== b || e[14] !== s ? (k = Wmi(m, {
    id: b,
    ...s,
    className: _.className,
    style: _.style,
    children: a
  }), e[9] = m, e[10] = _.className, e[11] = _.style, e[12] = a, e[13] = b, e[14] = s, e[15] = k) : k = e[15], k;
}
var Gxi = Te({
  "DialogDescription.tsx"() {
    "use strict";

    Li(), xC(), QY(), i(Rar, "DialogDescription");
  }
});
function q4(r) {
  const e = Hmi(15);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    className: s,
    rootStyle: u,
    style: p,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  let m;
  e[6] !== s || e[7] !== u || e[8] !== p ? (m = Ne({
    rootClass: "ui-dialog-footer",
    stylexStyles: [yar(), u],
    className: s,
    style: p
  }), e[6] = s, e[7] = u, e[8] = p, e[9] = m) : m = e[9];
  const b = m;
  let g;
  return e[10] !== b.className || e[11] !== b.style || e[12] !== a || e[13] !== l ? (g = Vmi("div", {
    className: b.className,
    style: b.style,
    ...l,
    children: a
  }), e[10] = b.className, e[11] = b.style, e[12] = a, e[13] = l, e[14] = g) : g = e[14], g;
}
var Mar = Te({
  "DialogFooter.tsx"() {
    "use strict";

    Li(), xC(), i(q4, "DialogFooter");
  }
});
function u3(r) {
  const e = Zmi(36),
    {
      children: a,
      title: s,
      stepLabel: l,
      description: u,
      alignment: p,
      titleSize: m,
      titleWeight: b,
      descriptionColor: g,
      descriptionFontSize: _,
      rootStyle: k
    } = r,
    x = p === void 0 ? "start" : p,
    C = m === void 0 ? "lg" : m,
    E = b === void 0 ? "regular" : b,
    A = g === void 0 ? "tertiary" : g,
    $ = _ === void 0 ? "lg" : _,
    I = Kmi(kNe),
    R = Xmi(),
    M = I?.titleId ?? `${R}-title`,
    P = I?.descriptionId ?? `${R}-description`,
    j = !!s,
    L = !!l,
    z = !!u,
    B = j || L || z;
  let F;
  e[0] !== x || e[1] !== I?.headerBeforeContent || e[2] !== k ? (F = Ne({
    rootClass: "ui-dialog-header",
    stylexStyles: [oar({
      alignment: x,
      beforeContent: I?.headerBeforeContent ?? !1
    }), k]
  }), e[0] = x, e[1] = I?.headerBeforeContent, e[2] = k, e[3] = F) : F = e[3];
  const q = F;
  let H;
  e[4] !== x ? (H = Ne({
    rootClass: "ui-dialog-header-lead",
    stylexStyles: iNt({
      alignment: x
    })
  }), e[4] = x, e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] !== x ? (V = Ne({
    rootClass: "ui-dialog-header-stepper-head",
    stylexStyles: sar({
      alignment: x
    })
  }), e[6] = x, e[7] = V) : V = e[7];
  const K = V;
  let X;
  e[8] !== x ? (X = Ne({
    rootClass: "ui-dialog-header-stepper",
    stylexStyles: car({
      alignment: x
    })
  }), e[8] = x, e[9] = X) : X = e[9];
  const J = X;
  let te;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (te = Ne({
    rootClass: "ui-dialog-title",
    stylexStyles: aNt()
  }), e[10] = te) : te = e[10];
  const ne = te;
  let ie;
  e[11] !== A || e[12] !== $ ? (ie = Ne({
    rootClass: "ui-dialog-description",
    stylexStyles: oNt({
      stepper: !0,
      color: A,
      fontSize: $
    }),
    className: "ui-dialog-header-stepper-description"
  }), e[11] = A, e[12] = $, e[13] = ie) : ie = e[13];
  const W = ie;
  let oe;
  e[14] !== u || e[15] !== W || e[16] !== P || e[17] !== z || e[18] !== L || e[19] !== B || e[20] !== j || e[21] !== Z || e[22] !== l || e[23] !== J || e[24] !== K || e[25] !== s || e[26] !== M || e[27] !== C || e[28] !== E ? (oe = B ? yTe("div", {
    className: Z.className,
    style: Z.style,
    children: S8t("div", {
      className: K.className,
      style: K.style,
      children: [j || L ? S8t("div", {
        className: J.className,
        style: J.style,
        role: L ? "status" : void 0,
        children: [j ? yTe(xo, {
          as: "h2",
          className: ne.className,
          color: "primary",
          id: M,
          size: C,
          style: ne.style,
          weight: E,
          children: s
        }) : null, L ? yTe(xo, {
          as: "span",
          color: "quaternary",
          size: "lg",
          weight: "regular",
          children: l
        }) : null]
      }) : null, z ? yTe("p", {
        className: W.className,
        id: P,
        style: W.style,
        children: u
      }) : null]
    })
  }) : null, e[14] = u, e[15] = W, e[16] = P, e[17] = z, e[18] = L, e[19] = B, e[20] = j, e[21] = Z, e[22] = l, e[23] = J, e[24] = K, e[25] = s, e[26] = M, e[27] = C, e[28] = E, e[29] = oe) : oe = e[29];
  let le;
  return e[30] !== x || e[31] !== a || e[32] !== q.className || e[33] !== q.style || e[34] !== oe ? (le = S8t("div", {
    className: q.className,
    "data-alignment": x,
    style: q.style,
    children: [oe, a]
  }), e[30] = x, e[31] = a, e[32] = q.className, e[33] = q.style, e[34] = oe, e[35] = le) : le = e[35], le;
}
var Par = Te({
  "DialogHeader.tsx"() {
    "use strict";

    Li(), DY(), xC(), QY(), i(u3, "DialogHeader");
  }
});
function jar(r) {
  const e = Ymi(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-dialog-header-lead",
    stylexStyles: iNt({
      alignment: "start"
    })
  }), e[0] = s) : s = e[0];
  const l = s;
  let u;
  return e[1] !== a ? (u = Jmi("div", {
    className: l.className,
    style: l.style,
    children: a
  }), e[1] = a, e[2] = u) : u = e[2], u;
}
var Wxi = Te({
  "DialogHeaderLead.tsx"() {
    "use strict";

    Li(), xC(), i(jar, "DialogHeaderLead");
  }
});
function Lar(r) {
  const e = Qmi(5),
    {
      selectable: a,
      children: s
    } = r;
  let l;
  e[0] !== a ? (l = {
    selectable: a
  }, e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = nfi(uNt.Provider, {
    value: l,
    children: s
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
function Dar() {
  return tfi(uNt);
}
var uNt,
  Far = Te({
    "DialogListContext.tsx"() {
      "use strict";

      uNt = efi({
        selectable: !1
      }), i(Lar, "DialogListProvider"), i(Dar, "useDialogListContext");
    }
  });
function Oar(r) {
  const e = rfi(15),
    {
      children: a,
      rootStyle: s,
      selectable: l,
      "aria-label": u,
      "aria-labelledby": p
    } = r,
    m = l === void 0 ? !1 : l;
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = _n(uar()), e[0] = b) : b = e[0];
  const g = b,
    _ = m ? "listbox" : void 0;
  let k;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (k = lar(), e[1] = k) : k = e[1];
  let x;
  e[2] !== s ? (x = [k, s], e[2] = s, e[3] = x) : x = e[3];
  let C;
  e[4] !== a ? (C = E8t("ul", {
    className: g.className,
    style: g.style,
    children: a
  }), e[4] = a, e[5] = C) : C = e[5];
  let E;
  e[6] !== u || e[7] !== p || e[8] !== _ || e[9] !== x || e[10] !== C ? (E = E8t(z4, {
    "aria-label": u,
    "aria-labelledby": p,
    className: "ui-dialog-list",
    role: _,
    rootStyle: x,
    children: C
  }), e[6] = u, e[7] = p, e[8] = _, e[9] = x, e[10] = C, e[11] = E) : E = e[11];
  let A;
  return e[12] !== m || e[13] !== E ? (A = E8t(Lar, {
    selectable: m,
    children: E
  }), e[12] = m, e[13] = E, e[14] = A) : A = e[14], A;
}
var Hxi = Te({
  "DialogList.tsx"() {
    "use strict";

    zo(), BT(), xC(), Far(), i(Oar, "DialogList");
  }
});
function zar(r) {
  const e = ifi(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-dialog-list-header",
    stylexStyles: dar()
  }), e[0] = s) : s = e[0];
  const l = s;
  let u;
  return e[1] !== a ? (u = afi("li", {
    className: l.className,
    style: l.style,
    children: a
  }), e[1] = a, e[2] = u) : u = e[2], u;
}
var Vxi = Te({
  "DialogListHeader.tsx"() {
    "use strict";

    Li(), xC(), i(zar, "DialogListHeader");
  }
});