var I1n,
  k0l,
  ode,
  F0e,
  B0e,
  HZe,
  x1n,
  w0l,
  C0l,
  fMi,
  A1n,
  T0l,
  J_t = W({
    "Menu.stylex.js"() {
      "use strict";

      I(), h_e(), v1n(), cG(), I1n = {
        base: {
          "--ui-menu-row-padding-block": "ui-kd6fbz",
          "--ui-menu-row-padding-inline": "ui-1ucplye",
          "--ui-menu-row-gap": "ui-1fi38xd",
          "--ui-menu-row-border-radius": "ui-s7jddj",
          "--ui-menu-item-left-width": "ui-1bm229x",
          "--ui-menu-item-left-height": "ui-1eaezr9",
          "--ui-menu-search-row-padding-top": "ui-so2ig8",
          "--ui-menu-section-title-padding-inline": "ui-e020nh",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kY2c9j: "ui-fc2p8",
          kVAEAm: "ui-1n2onr6",
          kGVxlE: "ui-1gnnqk1",
          k7Eaqz: "ui-1i9suas",
          ks0D6T: "ui-1va8c73",
          kfSwDN: "ui-87ps6o",
          kY4cRS: "ui-lvsv26",
          k6sLGO: "ui-1q1rmc8",
          k3aq6I: "ui-17dzmu4",
          kgyCeQ: "ui-lp1x4z",
          kdrBUz: "ui-7iibnf",
          kHBbk8: "ui-c8icb0",
          ktR8K2: "ui-awy1a7",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kFcpXp: "ui-xx281p",
          kPB484: "ui-xyica1",
          ktNmms: "ui-wfqmlb",
          km8f2m: "ui-kk1bqk",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          kv0HGH: "ui-arstr8",
          kDVEDD: "ui-itxdhh",
          kUfP38: "ui-1k48kgn",
          kbMawA: "ui-1o7vem3",
          kloYau: "ui-2q1x1w",
          $$css: !0
        },
        sizeMd: {
          "--ui-menu-row-padding-block": "ui-1jjxvf6",
          "--ui-menu-row-padding-inline": "ui-18k90n9",
          "--ui-menu-row-gap": "ui-vzyzmz",
          "--ui-menu-item-left-width": "ui-eurstk",
          "--ui-menu-item-left-height": "ui-1eaezr9",
          "--ui-menu-search-row-padding-top": "ui-14atyw8",
          "--ui-menu-section-title-padding-inline": "ui-mhevzc",
          kaIpWk: "ui-1pkpdue",
          $$css: !0
        },
        hasAttachment: {
          kWkggS: "ui-jbqb8w",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          khm7nJ: "ui-3r2rup",
          kP1sEF: "ui-15ozc13",
          kc3QkE: "ui-1h1zc6f",
          $$css: !0
        },
        dropIndicator: {
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-pkz39j",
          kInvED: "ui-1jn6s22",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          kc1e00: "ui-cfinr5",
          kH8aOt: "ui-14idyls",
          k3foIR: "ui-17mrvg7",
          k4zj60: "ui-1d1o5dh",
          ks3ayO: "ui-1ssvodr",
          kUfP38: "ui-gad8h8",
          kloYau: "ui-2q1x1w",
          kDVEDD: "ui-itxdhh",
          $$css: !0
        }
      }, k0l = {
        base: {
          kVAEAm: "ui-ixxii4",
          kpwlN0: "ui-10a8y8t",
          kY2c9j: "ui-cfsmg2",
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
          kysU6D: "ui-jyslct",
          kkrTdU: "ui-t0e3qv",
          kWkggS: "ui-jbqb8w",
          kY4cRS: "ui-lvsv26",
          $$css: !0
        }
      }, ode = {
        dropIndicatorSlot: {
          k1xSpc: "ui-jp7ctv",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        inner: {
          kLKAdn: "ui-12ryuzz",
          kwRFfy: "ui-opxd5p",
          kGO01o: "ui-ftabeb",
          kZCmMZ: "ui-1bpcb8s",
          k2VNRW: "ui-1aj3mmm",
          $$css: !0
        },
        layout: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kAzted: "ui-2lwn1j",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        bodyScroll: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kAzted: "ui-2lwn1j",
          $$css: !0
        },
        header: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-tw3t59",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          $$css: !0
        },
        footer: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-tw3t59",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          $$css: !0
        },
        layoutCard: {
          kVAEAm: "ui-1n2onr6",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1pjcqnp",
          kGVxlE: "ui-1x78n9t",
          $$css: !0
        },
        attachment: {
          kVAEAm: "ui-1n2onr6",
          kmuXW: "ui-2lah0s",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1pjcqnp",
          kGVxlE: "ui-1x78n9t",
          $$css: !0
        },
        list: {
          kH6xsr: "ui-3ct3a4",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1374kml",
          $$css: !0
        },
        virtualizedList: {
          kOIVth: "ui-xhr3t",
          $$css: !0
        },
        virtualizedRow: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        virtualizedScroller: {
          kzqmXN: "ui-h8yej3",
          kXHlph: "ui-6ikm8r",
          k5wCbM: "ui-1rohswg",
          kAnDOJ: "ui-6ehuon",
          kOuLrU: "ui-fk6m8",
          $$css: !0
        }
      }, F0e = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-1cy8zhl",
          kB7OPa: "ui-9f619",
          kAzted: "ui-bpgt9h",
          kOIVth: "ui-1kk7d6x",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kLKAdn: "ui-1xgckd",
          kwRFfy: "ui-yupq46",
          kGO01o: "ui-1mv37q2",
          kZCmMZ: "ui-1xc7y5k",
          kaIpWk: "ui-1w5zb4f",
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        focused: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        submenuHover: {
          kWkggS: "ui-qjnua1",
          $$css: !0
        },
        selected: {
          kWkggS: "ui-i07v4r",
          $$css: !0
        },
        disabled: {
          kMwMTN: "ui-4b2ntj",
          kkrTdU: "ui-t0e3qv",
          $$css: !0
        },
        disabledFocused: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        },
        mutedFocused: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        indent: {
          kZCmMZ: "ui-bp56qb",
          $$css: !0
        },
        expanded: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        }
      }, B0e = {
        left: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-r88yfa",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-1kvrb00",
          kZKoxP: "ui-g2ss61",
          $$css: !0
        },
        leftWide: {
          kzqmXN: "ui-1td3qas",
          $$css: !0
        },
        content: {
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          $$css: !0
        },
        right: {
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kMwMTN: "ui-19aaqeu",
          kZKoxP: "ui-g2ss61",
          $$css: !0
        },
        rightDisabled: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        },
        rightHidden: {
          k33iCy: "ui-lshs6z",
          $$css: !0
        },
        submenuRight: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        wrapper: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          k7Eaqz: "ui-euugli",
          kUk6DE: "ui-98rzlu",
          kLWn49: "ui-1evy7pa",
          $$css: !0
        },
        title: {
          kzqmXN: "ui-h8yej3",
          kUk6DE: "ui-98rzlu",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        description: {
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, HZe = {
        wrapper: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        wrapperInline: {
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        title: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        titleInline: {
          kzQI83: "ui-1ikap7u",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-1t8xbu",
          $$css: !0
        },
        subtitle: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        subtitleInline: {
          kzQI83: "ui-gyuaek",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-1t8xbu",
          $$css: !0
        },
        subtitleWrap: {
          khDVqt: "ui-eaf4i8",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          kg5iWk: "ui-brixnn",
          $$css: !0
        }
      }, x1n = {
        wrapper: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1374kml",
          kEbPVU: "ui-g259vi",
          kisVnR: "ui-141yacn",
          kPhN0D: "ui-xacq05",
          kCI4qJ: "ui-119sr6i",
          kflGA3: "ui-144guhz",
          kuQXTp: "ui-yhg72o",
          k8KjL7: "ui-o6llqc",
          k6ANuI: "ui-qapjow",
          kzNLci: "ui-13cyfv6",
          kvgbxY: "ui-449esf",
          kSChS3: "ui-i7iayf",
          kW5UhK: "ui-43qgld",
          kIK0UP: "ui-16isvt",
          kKhlpd: "ui-1s6a5gi",
          kWPmei: "ui-f2yixb",
          k1ZCP1: "ui-9ymq9g",
          k8vVtf: "ui-8il1zj",
          kXJ5VR: "ui-tv04z4",
          kFqVbU: "ui-al8qud",
          k3zOy0: "ui-bvt3p7",
          kYzy8m: "ui-1b3rhy7",
          k4QksK: "ui-azug9i",
          kA8bO0: "ui-p35uty",
          kOegPX: "ui-11nj3wz",
          kMHwGy: "ui-1db8ipi",
          kcy3WD: "ui-1xjs8pl",
          k1e9jE: "ui-1lnrnqe",
          kSTvrD: "ui-ejpia5",
          kvV0by: "ui-6xymf4",
          kysnry: "ui-1hw1hzy",
          $$css: !0
        },
        title: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-fp2jl6",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-vc46pw",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        titleAction: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        textAction: {
          kmuXW: "ui-2lah0s",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          kWkggS: "ui-jbqb8w",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-4b2ntj ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kaIpWk: "ui-1e1y6u3",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          $$css: !0
        }
      }, w0l = {
        divider: {
          k1xSpc: "ui-1lliihq",
          kEafiO: "ui-jpjugk",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-14av3n6",
          keoZOQ: "ui-15lde7i",
          k71WvV: "ui-1av4zx7",
          k1K539: "ui-4qbr5s",
          keTefX: "ui-3f5ixz",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, C0l = {
        row: {
          kLKAdn: "ui-fs8kq3",
          kwRFfy: "ui-yupq46",
          kGO01o: "ui-b6dno7",
          kZCmMZ: "ui-1xc7y5k",
          $$css: !0
        }
      }, fMi = {
        surface: {
          kzqmXN: "ui-1oysuqx",
          kskxy: "ui-uyqlj2",
          kORKVm: "ui-1odjw0f",
          kfzvcC: "ui-67bb7w",
          k5wCbM: "ui-1597r2g",
          k6w4Gs: "ui-xkn5u1",
          $$css: !0
        },
        surfaceMedium: {
          kzqmXN: "ui-ezivpi",
          ks0D6T: "ui-y2m5lo",
          $$css: !0
        },
        surfaceWide: {
          kzqmXN: "ui-ezivpi",
          ks0D6T: "ui-c74ic2",
          $$css: !0
        }
      }, A1n = {
        divider: {
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kZKoxP: "ui-1ws4142",
          kWkggS: "ui-ry6dcj",
          keoZOQ: "ui-1k5org8",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-fynt6u",
          keTefX: "ui-1lziwak",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        empty: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-t1q3vd",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-8fiw5y",
          kMwMTN: "ui-4b2ntj",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        },
        emptyIndent: {
          kZCmMZ: "ui-14o0yop",
          $$css: !0
        },
        loading: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-13ly8rp",
          kwRFfy: "ui-t1q3vd",
          kGO01o: "ui-1xlntvz",
          kZCmMZ: "ui-8fiw5y",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        loadingSpinner: {
          k44tkh: "ui-1s1fvk8",
          $$css: !0
        }
      }, T0l = {
        disabled: {
          kkrTdU: "ui-1h6gzvc",
          $$css: !0
        }
      };
    }
  }),
  E0l,
  R1n,
  Xks,
  ebt,
  M1n,
  D1n,
  I0l,
  Zks,
  P1n,
  Qks,
  Jks,
  x0l,
  A0l,
  ews,
  R0l,
  M0l,
  D0l,
  P0l,
  L0l,
  N0l,
  O0l,
  tws,
  F0l,
  B0l,
  vMi,
  _Mi,
  U0l,
  nws,
  L1n,
  $0l,
  iws,
  H0l = W({
    "index.esm.js"() {
      I(), E0l = ["input:not([inert]):not([inert] *)", "select:not([inert]):not([inert] *)", "textarea:not([inert]):not([inert] *)", "a[href]:not([inert]):not([inert] *)", "button:not([inert]):not([inert] *)", "[tabindex]:not(slot):not([inert]):not([inert] *)", "audio[controls]:not([inert]):not([inert] *)", "video[controls]:not([inert]):not([inert] *)", '[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)', "details>summary:first-of-type:not([inert]):not([inert] *)", "details:not([inert]):not([inert] *)"], R1n = E0l.join(","), Xks = typeof Element > "u", ebt = Xks ? function () {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, M1n = !Xks && Element.prototype.getRootNode ? function (e) {
        var t;
        return e == null || (t = e.getRootNode) === null || t === void 0 ? void 0 : t.call(e);
      } : function (e) {
        return e?.ownerDocument;
      }, D1n = function (t, n) {
        var i;
        n === void 0 && (n = !0);
        var r = t == null || (i = t.getAttribute) === null || i === void 0 ? void 0 : i.call(t, "inert"),
          s = r === "" || r === "true",
          o = s || n && t && (typeof t.closest == "function" ? t.closest("[inert]") : D1n(t.parentNode));
        return o;
      }, I0l = function (t) {
        var n,
          i = t == null || (n = t.getAttribute) === null || n === void 0 ? void 0 : n.call(t, "contenteditable");
        return i === "" || i === "true";
      }, Zks = function (t, n, i) {
        if (D1n(t)) return [];
        var r = Array.prototype.slice.apply(t.querySelectorAll(R1n));
        return n && ebt.call(t, R1n) && r.unshift(t), r = r.filter(i), r;
      }, P1n = function (t, n, i) {
        for (var r = [], s = Array.from(t); s.length;) {
          var o = s.shift();
          if (!D1n(o, !1)) if (o.tagName === "SLOT") {
            var a = o.assignedElements(),
              c = a.length ? a : o.children,
              l = P1n(c, !0, i);
            i.flatten ? r.push.apply(r, l) : r.push({
              scopeParent: o,
              candidates: l
            });
          } else {
            var u = ebt.call(o, R1n);
            u && i.filter(o) && (n || !t.includes(o)) && r.push(o);
            var h = o.shadowRoot || typeof i.getShadowRoot == "function" && i.getShadowRoot(o),
              p = !D1n(h, !1) && (!i.shadowRootFilter || i.shadowRootFilter(o));
            if (h && p) {
              var g = P1n(h === !0 ? o.children : h.children, !0, i);
              i.flatten ? r.push.apply(r, g) : r.push({
                scopeParent: o,
                candidates: g
              });
            } else s.unshift.apply(s, o.children);
          }
        }
        return r;
      }, Qks = function (t) {
        return !isNaN(parseInt(t.getAttribute("tabindex"), 10));
      }, Jks = function (t) {
        if (!t) throw new Error("No node provided");
        return t.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName) || I0l(t)) && !Qks(t) ? 0 : t.tabIndex;
      }, x0l = function (t, n) {
        var i = Jks(t);
        return i < 0 && n && !Qks(t) ? 0 : i;
      }, A0l = function (t, n) {
        return t.tabIndex === n.tabIndex ? t.documentOrder - n.documentOrder : t.tabIndex - n.tabIndex;
      }, ews = function (t) {
        return t.tagName === "INPUT";
      }, R0l = function (t) {
        return ews(t) && t.type === "hidden";
      }, M0l = function (t) {
        var n = t.tagName === "DETAILS" && Array.prototype.slice.apply(t.children).some(function (i) {
          return i.tagName === "SUMMARY";
        });
        return n;
      }, D0l = function (t, n) {
        for (var i = 0; i < t.length; i++) if (t[i].checked && t[i].form === n) return t[i];
      }, P0l = function (t) {
        if (!t.name) return !0;
        var n = t.form || M1n(t),
          i = function (a) {
            return n.querySelectorAll('input[type="radio"][name="' + a + '"]');
          },
          r;
        if (typeof window < "u" && typeof window.CSS < "u" && typeof window.CSS.escape == "function") r = i(window.CSS.escape(t.name));else try {
          r = i(t.name);
        } catch (o) {
          return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", o.message), !1;
        }
        var s = D0l(r, t.form);
        return !s || s === t;
      }, L0l = function (t) {
        return ews(t) && t.type === "radio";
      }, N0l = function (t) {
        return L0l(t) && !P0l(t);
      }, O0l = function (t) {
        var n,
          i = t && M1n(t),
          r = (n = i) === null || n === void 0 ? void 0 : n.host,
          s = !1;
        if (i && i !== t) {
          var o, a, c;
          for (s = !!((o = r) !== null && o !== void 0 && (a = o.ownerDocument) !== null && a !== void 0 && a.contains(r) || t != null && (c = t.ownerDocument) !== null && c !== void 0 && c.contains(t)); !s && r;) {
            var l, u, h;
            i = M1n(r), r = (l = i) === null || l === void 0 ? void 0 : l.host, s = !!((u = r) !== null && u !== void 0 && (h = u.ownerDocument) !== null && h !== void 0 && h.contains(r));
          }
        }
        return s;
      }, tws = function (t) {
        var n = t.getBoundingClientRect(),
          i = n.width,
          r = n.height;
        return i === 0 && r === 0;
      }, F0l = function (t, n) {
        var i = n.displayCheck,
          r = n.getShadowRoot;
        if (i === "full-native" && "checkVisibility" in t) {
          var s = t.checkVisibility({
            checkOpacity: !1,
            opacityProperty: !1,
            contentVisibilityAuto: !0,
            visibilityProperty: !0,
            checkVisibilityCSS: !0
          });
          return !s;
        }
        if (getComputedStyle(t).visibility === "hidden") return !0;
        var o = ebt.call(t, "details>summary:first-of-type"),
          a = o ? t.parentElement : t;
        if (ebt.call(a, "details:not([open]) *")) return !0;
        if (!i || i === "full" || i === "full-native" || i === "legacy-full") {
          if (typeof r == "function") {
            for (var c = t; t;) {
              var l = t.parentElement,
                u = M1n(t);
              if (l && !l.shadowRoot && r(l) === !0) return tws(t);
              t.assignedSlot ? t = t.assignedSlot : !l && u !== t.ownerDocument ? t = u.host : t = l;
            }
            t = c;
          }
          if (O0l(t)) return !t.getClientRects().length;
          if (i !== "legacy-full") return !0;
        } else if (i === "non-zero-area") return tws(t);
        return !1;
      }, B0l = function (t) {
        if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName)) for (var n = t.parentElement; n;) {
          if (n.tagName === "FIELDSET" && n.disabled) {
            for (var i = 0; i < n.children.length; i++) {
              var r = n.children.item(i);
              if (r.tagName === "LEGEND") return ebt.call(n, "fieldset[disabled] *") ? !0 : !r.contains(t);
            }
            return !0;
          }
          n = n.parentElement;
        }
        return !1;
      }, vMi = function (t, n) {
        return !(n.disabled || R0l(n) || F0l(n, t) || M0l(n) || B0l(n));
      }, _Mi = function (t, n) {
        return !(N0l(n) || Jks(n) < 0 || !vMi(t, n));
      }, U0l = function (t) {
        var n = parseInt(t.getAttribute("tabindex"), 10);
        return !!(isNaN(n) || n >= 0);
      }, nws = function (t) {
        var n = [],
          i = [];
        return t.forEach(function (r, s) {
          var o = !!r.scopeParent,
            a = o ? r.scopeParent : r,
            c = x0l(a, o),
            l = o ? nws(r.candidates) : a;
          c === 0 ? o ? n.push.apply(n, l) : n.push(a) : i.push({
            documentOrder: s,
            tabIndex: c,
            item: r,
            isScope: o,
            content: l
          });
        }), i.sort(A0l).reduce(function (r, s) {
          return s.isScope ? r.push.apply(r, s.content) : r.push(s.content), r;
        }, []).concat(n);
      }, L1n = function (t, n) {
        n = n || {};
        var i;
        return n.getShadowRoot ? i = P1n([t], n.includeContainer, {
          filter: _Mi.bind(null, n),
          flatten: !1,
          getShadowRoot: n.getShadowRoot,
          shadowRootFilter: U0l
        }) : i = Zks(t, n.includeContainer, _Mi.bind(null, n)), nws(i);
      }, $0l = function (t, n) {
        n = n || {};
        var i;
        return n.getShadowRoot ? i = P1n([t], n.includeContainer, {
          filter: vMi.bind(null, n),
          flatten: !0,
          getShadowRoot: n.getShadowRoot
        }) : i = Zks(t, n.includeContainer, vMi.bind(null, n)), i;
      }, iws = function (t, n) {
        if (n = n || {}, !t) throw new Error("No node provided");
        return ebt.call(t, R1n) === !1 ? !1 : _Mi(n, t);
      };
    }
  });
import * as bMi from "./react-runtime/react/esm-index-production.js";
import { useLayoutEffect as ldf } from "./react-runtime/react/esm-index-production.js";
function W0l() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function G0l() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map(t => {
    let {
      brand: n,
      version: i
    } = t;
    return n + "/" + i;
  }).join(" ") : navigator.userAgent;
}
function udf() {
  return /apple/i.test(navigator.vendor);
}
function rws() {
  const e = /android/i;
  return e.test(W0l()) || e.test(G0l());
}
function ddf() {
  return G0l().includes("jsdom/");
}
function WZe(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null;) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Hee(e, t) {
  if (!e || !t) return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t)) return !0;
  if (n && JXe(n)) {
    let i = t;
    for (; i;) {
      if (e === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function GZe(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function sws(e, t) {
  if (t == null) return !1;
  if ("composedPath" in e) return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function hdf(e) {
  return e.matches("html,body");
}
function sX(e) {
  return e?.ownerDocument || document;
}
function j0l(e) {
  return Uk(e) && e.matches(Z0l);
}
function ows(e) {
  return e ? e.getAttribute("role") === "combobox" && j0l(e) : !1;
}
function yMi(e) {
  return e ? e.hasAttribute(lws) ? e : e.querySelector("[" + lws + "]") || e : null;
}
function tbt(e, t, n) {
  return n === void 0 && (n = !0), e.filter(r => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap(r => [r, ...tbt(e, r.id, n)]);
}
function pdf(e, t) {
  let n,
    i = -1;
  function r(s, o) {
    o > i && (n = s, i = o), tbt(e, s).forEach(c => {
      r(c.id, o + 1);
    });
  }
  return r(t, 0), e.find(s => s.id === n);
}
function V0l(e, t) {
  var n;
  let i = [],
    r = (n = e.find(s => s.id === t)) == null ? void 0 : n.parentId;
  for (; r;) {
    const s = e.find(o => o.id === r);
    r = s?.parentId, s && (i = i.concat(s));
  }
  return i;
}
function rq(e) {
  e.preventDefault(), e.stopPropagation();
}
function mdf(e) {
  return "nativeEvent" in e;
}
function q0l(e) {
  return e.mozInputSource === 0 && e.isTrusted ? !0 : rws() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function z0l(e) {
  return ddf() ? !1 : !rws() && e.width === 0 && e.height === 0 || rws() && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function N1n(e, t) {
  const n = ["mouse", "pen"];
  return t || n.push("", void 0), n.includes(e);
}
function gG(e) {
  const t = bMi.useRef(e);
  return ER(() => {
    t.current = e;
  }), t;
}
function H6(e) {
  const t = bMi.useRef(() => {
    if (process.env.NODE_ENV !== "production") throw new Error("Cannot call an event handler while rendering.");
  });
  return r1l(() => {
    t.current = e;
  }), bMi.useCallback(function () {
    for (var n = arguments.length, i = new Array(n), r = 0; r < n; r++) i[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...i);
  }, []);
}
function SMi(e, t, n) {
  return Math.floor(e / t) !== n;
}
function O1n(e, t) {
  return t < 0 || t >= e.current.length;
}
function aws(e, t) {
  return oX(e, {
    disabledIndices: t
  });
}
function K0l(e, t) {
  return oX(e, {
    decrement: !0,
    startingIndex: e.current.length,
    disabledIndices: t
  });
}
function oX(e, t) {
  let {
      startingIndex: n = -1,
      decrement: i = !1,
      disabledIndices: r,
      amount: s = 1
    } = t === void 0 ? {} : t,
    o = n;
  do o += i ? -s : s; while (o >= 0 && o <= e.current.length - 1 && kMi(e, o, r));
  return o;
}
function gdf(e, t) {
  let {
      event: n,
      orientation: i,
      loop: r,
      rtl: s,
      cols: o,
      disabledIndices: a,
      minIndex: c,
      maxIndex: l,
      prevIndex: u,
      stopEvent: h = !1
    } = t,
    p = u;
  if (n.key === Q0l) {
    if (h && rq(n), u === -1) p = l;else if (p = oX(e, {
      startingIndex: p,
      amount: o,
      decrement: !0,
      disabledIndices: a
    }), r && (u - o < c || p < 0)) {
      const g = u % o,
        f = l % o,
        v = l - (f - g);
      f === g ? p = l : p = f > g ? v : v - o;
    }
    O1n(e, p) && (p = u);
  }
  if (n.key === J0l && (h && rq(n), u === -1 ? p = c : (p = oX(e, {
    startingIndex: u,
    amount: o,
    disabledIndices: a
  }), r && u + o > l && (p = oX(e, {
    startingIndex: u % o - o,
    amount: o,
    disabledIndices: a
  }))), O1n(e, p) && (p = u)), i === "both") {
    const g = bDe(u / o);
    n.key === (s ? CMi : TMi) && (h && rq(n), u % o !== o - 1 ? (p = oX(e, {
      startingIndex: u,
      disabledIndices: a
    }), r && SMi(p, o, g) && (p = oX(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }))) : r && (p = oX(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    })), SMi(p, o, g) && (p = u)), n.key === (s ? TMi : CMi) && (h && rq(n), u % o !== 0 ? (p = oX(e, {
      startingIndex: u,
      decrement: !0,
      disabledIndices: a
    }), r && SMi(p, o, g) && (p = oX(e, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    }))) : r && (p = oX(e, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    })), SMi(p, o, g) && (p = u));
    const f = bDe(l / o) === g;
    O1n(e, p) && (r && f ? p = n.key === (s ? TMi : CMi) ? l : oX(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }) : p = u);
  }
  return p;
}
function fdf(e, t, n) {
  const i = [];
  let r = 0;
  return e.forEach((s, o) => {
    let {
      width: a,
      height: c
    } = s;
    if (a > t && process.env.NODE_ENV !== "production") throw new Error("[Floating UI]: Invalid grid - item width at index " + o + " is greater than grid columns");
    let l = !1;
    for (n && (r = 0); !l;) {
      const u = [];
      for (let h = 0; h < a; h++) for (let p = 0; p < c; p++) u.push(r + h + p * t);
      r % t + a <= t && u.every(h => i[h] == null) ? (u.forEach(h => {
        i[h] = o;
      }), l = !0) : r++;
    }
  }), [...i];
}
function vdf(e, t, n, i, r) {
  if (e === -1) return -1;
  const s = n.indexOf(e),
    o = t[e];
  switch (r) {
    case "tl":
      return s;
    case "tr":
      return o ? s + o.width - 1 : s;
    case "bl":
      return o ? s + (o.height - 1) * i : s;
    case "br":
      return n.lastIndexOf(e);
  }
}
function _df(e, t) {
  return t.flatMap((n, i) => e.includes(n) ? [i] : []);
}
function kMi(e, t, n) {
  if (typeof n == "function") return n(t);
  if (n) return n.includes(t);
  const i = e.current[t];
  return i == null || i.hasAttribute("disabled") || i.getAttribute("aria-disabled") === "true";
}
function Y0l(e, t) {
  const n = L1n(e, A4t()),
    i = n.length;
  if (i === 0) return;
  const r = WZe(sX(e)),
    s = n.indexOf(r),
    o = s === -1 ? t === 1 ? 0 : i - 1 : s + t;
  return n[o];
}
function wMi(e) {
  return Y0l(sX(e).body, 1) || e;
}
function cws(e) {
  return Y0l(sX(e).body, -1) || e;
}
function F1n(e, t) {
  const n = t || e.currentTarget,
    i = e.relatedTarget;
  return !i || !Hee(n, i);
}
function bdf(e) {
  L1n(e, A4t()).forEach(n => {
    n.dataset.tabindex = n.getAttribute("tabindex") || "", n.setAttribute("tabindex", "-1");
  });
}
function X0l(e) {
  e.querySelectorAll("[data-tabindex]").forEach(n => {
    const i = n.dataset.tabindex;
    delete n.dataset.tabindex, i ? n.setAttribute("tabindex", i) : n.removeAttribute("tabindex");
  });
}
var lws,
  Z0l,
  CMi,
  TMi,
  Q0l,
  J0l,
  e1l,
  t1l,
  ER,
  n1l,
  i1l,
  r1l,
  A4t,
  s1l = W({
    "floating-ui.react.utils.js"() {
      I(), Uw(), TZe(), H0l(), lws = "data-floating-ui-focusable", Z0l = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", CMi = "ArrowLeft", TMi = "ArrowRight", Q0l = "ArrowUp", J0l = "ArrowDown", e1l = typeof document < "u", t1l = function () {}, ER = e1l ? ldf : t1l, n1l = {
        ...bMi
      }, i1l = n1l.useInsertionEffect, r1l = i1l || (e => e()), A4t = () => ({
        getShadowRoot: !0,
        displayCheck: typeof ResizeObserver == "function" && ResizeObserver.toString().includes("[native code]") ? "full" : "none"
      });
    }
  });
import * as tl from "./react-runtime/react/esm-index-production.js";
import { jsx as m_e, jsxs as o1l, Fragment as ydf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import * as a1l from "./react-runtime/react-dom/esm-index-production.js";
function sq(e) {
  const t = tl.useRef(void 0),
    n = tl.useCallback(i => {
      const r = e.map(s => {
        if (s != null) {
          if (typeof s == "function") {
            const o = s,
              a = o(i);
            return typeof a == "function" ? a : () => {
              o(null);
            };
          }
          return s.current = i, () => {
            s.current = null;
          };
        }
      });
      return () => {
        r.forEach(s => s?.());
      };
    }, e);
  return tl.useMemo(() => e.every(i => i == null) ? null : i => {
    t.current && (t.current(), t.current = void 0), i != null && (t.current = n(i));
  }, e);
}
function Sdf(e, t) {
  const n = e.compareDocumentPosition(t);
  return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}
function c1l(e) {
  const {
      children: t,
      elementsRef: n,
      labelsRef: i
    } = e,
    [r, s] = tl.useState(() => new Set()),
    o = tl.useCallback(l => {
      s(u => new Set(u).add(l));
    }, []),
    a = tl.useCallback(l => {
      s(u => {
        const h = new Set(u);
        return h.delete(l), h;
      });
    }, []),
    c = tl.useMemo(() => {
      const l = new Map();
      return Array.from(r.keys()).sort(Sdf).forEach((h, p) => {
        l.set(h, p);
      }), l;
    }, [r]);
  return m_e(wws.Provider, {
    value: tl.useMemo(() => ({
      register: o,
      unregister: a,
      map: c,
      elementsRef: n,
      labelsRef: i
    }), [o, a, c, n, i]),
    children: t
  });
}
function EMi(e) {
  e === void 0 && (e = {});
  const {
      label: t
    } = e,
    {
      register: n,
      unregister: i,
      map: r,
      elementsRef: s,
      labelsRef: o
    } = tl.useContext(wws),
    [a, c] = tl.useState(null),
    l = tl.useRef(null),
    u = tl.useCallback(h => {
      if (l.current = h, a !== null && (s.current[a] = h, o)) {
        var p;
        const g = t !== void 0;
        o.current[a] = g ? t : (p = h?.textContent) != null ? p : null;
      }
    }, [a, s, o, t]);
  return ER(() => {
    const h = l.current;
    if (h) return n(h), () => {
      i(h);
    };
  }, [n, i]), ER(() => {
    const h = l.current ? r.get(l.current) : null;
    h != null && c(h);
  }, [r]), tl.useMemo(() => ({
    ref: u,
    index: a ?? -1
  }), [a, u]);
}
function kdf() {
  const [e, t] = tl.useState(() => Ews ? Iws() : void 0);
  return ER(() => {
    e == null && t(Iws());
  }, []), tl.useEffect(() => {
    Ews = !0;
  }, []), e;
}
function uws() {
  for (var e, t = arguments.length, n = new Array(t), i = 0; i < t; i++) n[i] = arguments[i];
  const r = "Floating UI: " + n.join(" ");
  if (!((e = $1n) != null && e.has(r))) {
    var s;
    (s = $1n) == null || s.add(r), console.warn(r);
  }
}
function wdf() {
  for (var e, t = arguments.length, n = new Array(t), i = 0; i < t; i++) n[i] = arguments[i];
  const r = "Floating UI: " + n.join(" ");
  if (!((e = $1n) != null && e.has(r))) {
    var s;
    (s = $1n) == null || s.add(r), console.error(r);
  }
}