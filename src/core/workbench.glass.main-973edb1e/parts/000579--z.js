function $z(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
var ykt = L({
  "to-kebab-case.js"() {
    "use strict";

    E();
  }
});
function o2e(t) {
  const e = {
    char: ane(t.cursorIcon),
    color: t.color,
    fontFamily: "cursor",
    semanticColor: t.semanticColor
  };
  return t.glyphScale === void 0 ? e : {
    ...e,
    glyphScale: t.glyphScale
  };
}
function NSn(t) {
  return `var(--cursor-${$z(t)})`;
}
function U5r(t) {
  const e = (t.split(/[/\\]/u).pop() ?? t).toLowerCase(),
    n = b9h[e];
  if (n !== void 0) return n;
  if (e.startsWith(".")) {
    const r = e.slice(1).split(".", 1)[0];
    if (r && Object.hasOwn(RWe, r)) return RWe[r] ?? RWe.default;
  }
  const i = e.split(".");
  for (let r = 1; r < i.length; r++) {
    const s = i.slice(r).join(".");
    if (Object.hasOwn(RWe, s)) return RWe[s] ?? RWe.default;
  }
  return RWe.default;
}
var _5e,
  f9h,
  Skt,
  nva,
  jmi,
  LSn,
  g9h,
  $mi,
  v9h,
  iva,
  rva,
  _9h,
  Hmi,
  j5r,
  RWe,
  b9h,
  sva,
  Wmi = L({
    "seti-icons.js"() {
      "use strict";

      E(), jHe(), ykt(), _5e = {
        char: "\uE007",
        color: "#8dc149",
        semanticColor: "iconGreenPrimary"
      }, f9h = {
        char: "\uE007",
        color: "#4d5a5e",
        semanticColor: "iconSecondary"
      }, Skt = {
        char: "\uE025",
        color: "#519aba",
        semanticColor: "iconCyanPrimary"
      }, nva = o2e({
        color: "#e37933",
        cursorIcon: "file-type-bower",
        semanticColor: "iconOrangePrimary"
      }), jmi = o2e({
        color: "#e37933",
        cursorIcon: "file-type-firebase",
        semanticColor: "iconOrangePrimary"
      }), LSn = o2e({
        color: "#498ae1",
        cursorIcon: "file-type-godot",
        semanticColor: "iconBluePrimary"
      }), g9h = o2e({
        color: "#519aba",
        cursorIcon: "file-type-ionic",
        semanticColor: "iconCyanPrimary"
      }), $mi = o2e({
        color: "#8dc149",
        cursorIcon: "file-type-karma",
        semanticColor: "iconGreenPrimary"
      }), v9h = o2e({
        color: "#e37933",
        cursorIcon: "file-type-platformio",
        semanticColor: "iconOrangePrimary"
      }), iva = o2e({
        color: "#cbcb41",
        cursorIcon: "file-type-puppet",
        semanticColor: "iconYellowPrimary"
      }), rva = o2e({
        color: "#e37933",
        cursorIcon: "file-type-sublime",
        semanticColor: "iconOrangePrimary"
      }), _9h = o2e({
        color: "#519aba",
        cursorIcon: "file-type-vsc",
        semanticColor: "iconCyanPrimary"
      }), Hmi = {
        char: "\uE034",
        color: "#41535b",
        semanticColor: "iconSecondary"
      }, j5r = {
        char: "\uE05F",
        color: "#e37933",
        semanticColor: "iconOrangePrimary"
      }, RWe = {
        bzl: _5e,
        bazel: _5e,
        build: _5e,
        workspace: _5e,
        bazelignore: _5e,
        bazelrc: f9h,
        bazelversion: _5e,
        ts: {
          char: "\uE099",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        tsx: {
          char: "\uE07D",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        js: {
          char: "\uE051",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        jsx: {
          char: "\uE07D",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        mjs: {
          char: "\uE051",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        cjs: {
          char: "\uE051",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        npmignore: {
          char: "\uE067",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        npmrc: {
          char: "\uE067",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        cmd: {
          char: "\uE0A2",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        env: {
          char: "\uE019",
          color: "#6d8086",
          semanticColor: "iconSecondary"
        },
        dockerignore: Skt,
        bowerrc: nva,
        firebaserc: jmi,
        gd: LSn,
        godot: LSn,
        tscn: LSn,
        tres: LSn,
        pp: iva,
        "sublime-project": rva,
        "sublime-workspace": rva,
        "code-workspace": _9h,
        py: {
          char: "\uE07B",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        rs: {
          char: "\uE082",
          color: "#6d8086",
          semanticColor: "iconSecondary"
        },
        go: {
          char: "\uE03A",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        c: {
          char: "\uE00C",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        m: {
          char: "\uE00C",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        h: {
          char: "\uE00C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        cpp: {
          char: "\uE01A",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        cc: {
          char: "\uE01A",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        cxx: {
          char: "\uE01A",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        "c++": {
          char: "\uE01A",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        hpp: {
          char: "\uE01A",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        hh: {
          char: "\uE01A",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        hxx: {
          char: "\uE01A",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        "h++": {
          char: "\uE01A",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        mm: {
          char: "\uE01A",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        rb: {
          char: "\uE081",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        php: {
          char: "\uE070",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        java: {
          char: "\uE050",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        sh: {
          char: "\uE089",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        bash: {
          char: "\uE089",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        zsh: {
          char: "\uE089",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        json: {
          char: "\uE055",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        yaml: {
          char: "\uE0A7",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        yml: {
          char: "\uE0A7",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        md: {
          char: "\uE060",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        mdx: {
          char: "\uE060",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        mdc: {
          char: "\uE060",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        jinja: {
          char: "\uE053",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        jinja2: {
          char: "\uE053",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        mermaid: o2e({
          color: "#519aba",
          cursorIcon: "diagram",
          glyphScale: .6,
          semanticColor: "iconCyanPrimary"
        }),
        mmd: o2e({
          color: "#519aba",
          cursorIcon: "diagram",
          glyphScale: .6,
          semanticColor: "iconCyanPrimary"
        }),
        html: {
          char: "\uE048",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        htm: {
          char: "\uE048",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        css: {
          char: "\uE01D",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        scss: {
          char: "\uE084",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        sass: {
          char: "\uE084",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        less: {
          char: "\uE059",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        svg: {
          char: "\uE091",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        xml: {
          char: "\uE0A5",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        png: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        jpg: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        jpeg: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        jsonc: {
          char: "\uE055",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        jsonl: {
          char: "\uE055",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        gif: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        webp: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        ico: {
          char: "\uE02F",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        ipynb: {
          char: "\uE066",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        csv: {
          char: "\uE01E",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        tsv: {
          char: "\uE01E",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        sql: {
          char: "\uE022",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        pdf: o2e({
          color: "#cc3e44",
          cursorIcon: "file-pdf",
          glyphScale: .72,
          semanticColor: "iconRedPrimary"
        }),
        graphql: {
          char: "\uE03E",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        gql: {
          char: "\uE03E",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        vue: {
          char: "\uE09D",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        svelte: {
          char: "\uE090",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        handlebars: {
          char: "\uE063",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        groovy: {
          char: "\uE03D",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        toml: {
          char: "\uE019",
          color: "#6d8086",
          semanticColor: "iconSecondary"
        },
        tf: {
          char: "\uE093",
          color: "#a074c4",
          semanticColor: "iconPurplePrimary"
        },
        "tf.json": {
          char: "\uE093",
          color: "#a074c4",
          semanticColor: "iconPurplePrimary"
        },
        tfvars: {
          char: "\uE093",
          color: "#a074c4",
          semanticColor: "iconPurplePrimary"
        },
        "tfvars.json": {
          char: "\uE093",
          color: "#a074c4",
          semanticColor: "iconPurplePrimary"
        },
        tex: {
          char: "\uE094",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        latex: {
          char: "\uE094",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        dtx: {
          char: "\uE094",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        ins: {
          char: "\uE094",
          color: "#d4d7d6",
          semanticColor: "iconSecondary"
        },
        lock: {
          char: "\uE05D",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        proto: {
          char: "\uE019",
          color: "#6d8086",
          semanticColor: "iconSecondary"
        },
        ps1: {
          char: "\uE074",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        swift: {
          char: "\uE092",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        kt: {
          char: "\uE058",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        kts: {
          char: "\uE058",
          color: "#e37933",
          semanticColor: "iconOrangePrimary"
        },
        mp3: {
          char: "\uE005",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        mp4: {
          char: "\uE09B",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        ttf: {
          char: "\uE033",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        woff: {
          char: "\uE033",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        woff2: {
          char: "\uE033",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        otf: {
          char: "\uE033",
          color: "#cc3e44",
          semanticColor: "iconRedPrimary"
        },
        zip: {
          char: "\uE0A9",
          color: "#6d8086",
          semanticColor: "iconSecondary"
        },
        wasm: {
          char: "\uE09E",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        webm: {
          char: "\uE09B",
          color: "#f55385",
          semanticColor: "iconMagentaPrimary"
        },
        tiff: {
          char: "\uE04C",
          color: "#a074c4",
          semanticColor: "iconMagentaPrimary"
        },
        r: {
          char: "\uE001",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        xlsx: {
          char: "\uE0A4",
          color: "#8dc149",
          semanticColor: "iconGreenPrimary"
        },
        mk: j5r,
        dart: {
          char: "\uE021",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        lua: {
          char: "\uE05E",
          color: "#519aba",
          semanticColor: "iconCyanPrimary"
        },
        default: {
          char: "\uE023",
          color: "#d4d7d6",
          semanticColor: "iconSecondary"
        }
      }, b9h = {
        ".gitattributes": Hmi,
        ".gitconfig": Hmi,
        ".gitignore": Hmi,
        ".gitkeep": Hmi,
        license: {
          char: "\uE05A",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        build: _5e,
        "build.bazel": _5e,
        dockerfile: Skt,
        containerfile: Skt,
        "docker-compose.yml": Skt,
        "docker-compose.yaml": Skt,
        "compose.yml": Skt,
        "compose.yaml": Skt,
        "bower.json": nva,
        "firebase.json": jmi,
        "firestore.rules": jmi,
        "storage.rules": jmi,
        "project.godot": LSn,
        "ionic.config.json": g9h,
        "karma.conf.js": $mi,
        "karma.conf.ts": $mi,
        "karma.conf.cjs": $mi,
        "karma.conf.mjs": $mi,
        "platformio.ini": v9h,
        puppetfile: iva,
        gnumakefile: j5r,
        makefile: j5r,
        workspace: _5e,
        "workspace.bazel": _5e
      }, sva = RWe.default;
    }
  });
import { jsx as uB1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dB1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hB1(t, e) {
  return [kkt.base, pB1(t), e ? kkt.cursorIcon : null];
}
function pB1(t) {
  if (typeof t == "number") return null;
  switch (t) {
    case "xs":
      return kkt.sizeXs;
    case "sm":
      return kkt.sizeSm;
    case "base":
      return kkt.sizeBase;
    case "lg":
      return kkt.sizeLg;
    case "xl":
      return kkt.sizeXl;
  }
}
function mB1({
  name: t,
  size: e,
  extraClassName: n,
  rootStyle: i,
  style: r
}) {
  const s = typeof e == "number",
    o = U5r(t),
    a = o.fontFamily === "cursor",
    l = {
      "--seti-content": `"${o.char}"`,
      "--seti-glyph-scale": String(o.glyphScale ?? 1),
      color: NSn(o.semanticColor),
      ...(s ? {
        "--icon-size": `${e}px`
      } : {}),
      ...(r ?? {})
    },
    c = yr({
      rootClass: "ui-seti",
      stylexStyles: [hB1(e, a), i],
      className: pi(a ? "ui-seti--cursor-icon" : void 0, n),
      style: l
    });
  return {
    cssClass: c.className,
    style: c.style,
    dataSize: s ? void 0 : e
  };
}
function ova(t) {
  const e = dB1(14),
    {
      name: n,
      size: i,
      className: r,
      rootStyle: s,
      title: o,
      "aria-label": a,
      "aria-hidden": l,
      style: c,
      ref: u
    } = t,
    d = i ?? B5r;
  let h;
  e[0] !== r || e[1] !== n || e[2] !== s || e[3] !== c || e[4] !== d ? (h = mB1({
    name: n,
    size: d,
    extraClassName: r,
    rootStyle: s,
    style: c
  }), e[0] = r, e[1] = n, e[2] = s, e[3] = c, e[4] = d, e[5] = h) : h = e[5];
  const p = h,
    f = l ?? (a ? void 0 : !0),
    g = o ?? a;
  let _;
  return e[6] !== a || e[7] !== p.cssClass || e[8] !== p.dataSize || e[9] !== p.style || e[10] !== u || e[11] !== f || e[12] !== g ? (_ = uB1("span", {
    "aria-label": a,
    "aria-hidden": f,
    role: "img",
    ref: u,
    className: p.cssClass,
    "data-size": p.dataSize,
    style: p.style,
    title: g
  }), e[6] = a, e[7] = p.cssClass, e[8] = p.dataSize, e[9] = p.style, e[10] = u, e[11] = f, e[12] = g, e[13] = _) : _ = e[13], _;
}
var kkt,
  ava = L({
    "seti.js"() {
      "use strict";

      E(), rv(), tva(), Wmi(), Zu(), kkt = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          khiITx: "ui-j26tf6",
          kTUp5R: "ui-bleps",
          kMv6JI: "ui-1qtuznc",
          kKX8nH: "ui-1j61x8r",
          k63SB2: "ui-1fcty0u",
          kLWn49: "ui-o5v014",
          kXLuUW: "ui-xymvpz",
          kzqmXN: "ui-1oai4fc",
          kZKoxP: "ui-higkf7",
          kGuDYH: "ui-1tachi3",
          "--icon-size": "ui-pyhgd6",
          "--seti-glyph-scale": "ui-1cpzp08",
          kgeoSG: "ui-fzk3lv",
          kHh9I5: "ui-xn505q",
          $$css: !0
        },
        cursorIcon: {
          kMv6JI: "ui-1dgk36h",
          $$css: !0
        },
        sizeXs: {
          kzqmXN: "ui-6jxa94",
          kZKoxP: "ui-1v9usgg",
          kGuDYH: "ui-if65rj",
          kHh9I5: "ui-hm1o90",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1kky2od",
          kZKoxP: "ui-lup9mm",
          kGuDYH: "ui-1j61zf2",
          kHh9I5: "ui-4pprgf",
          $$css: !0
        },
        sizeBase: {
          kzqmXN: "ui-w4jnvo",
          kZKoxP: "ui-1qx5ct2",
          kGuDYH: "ui-wsyq91",
          kHh9I5: "ui-b7h94w",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-17z2i9w",
          kZKoxP: "ui-17rw0jw",
          kGuDYH: "ui-1i1m3gp",
          kHh9I5: "ui-ssash8",
          $$css: !0
        },
        sizeXl: {
          kzqmXN: "ui-gd8bvy",
          kZKoxP: "ui-1fgtraw",
          kGuDYH: "ui-neq65o",
          kHh9I5: "ui-xf2evh",
          $$css: !0
        }
      };
    }
  });
import { jsx as y9h } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fB1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gB1(t) {
  return typeof t == "number" ? k9h[t] ?? t : S9h[t ?? B5r];
}
function vB1(t) {
  const e = /^([\d.]+)em$/i.exec(t.trim());
  return e !== null && Number.parseFloat(e[1]) > 1;
}
function _B1(t, e) {
  const {
      fontSize: n,
      ...i
    } = e ?? {},
    s = i["--icon-size"] === "1em" && typeof n == "string" && !vB1(n);
  return {
    ...i,
    ...(s ? {
      fontSize: n
    } : {}),
    color: NSn(t)
  };
}
function I4(t) {
  const e = fB1(33);
  let n, i, r, s, o;
  e[0] !== t ? ({
    name: i,
    variant: o,
    size: r,
    style: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = AWe();
  let l, c, u, d, h, p, f;
  if (e[6] !== a || e[7] !== n || e[8] !== i || e[9] !== r || e[10] !== s || e[11] !== o) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const _ = zjt({
        filenameOrExt: i,
        preferred: o ?? a
      });
      if (_.variant === "seti") {
        let b;
        e[19] !== n || e[20] !== i || e[21] !== r || e[22] !== s ? (b = y9h(ova, {
          ...n,
          name: i,
          size: r,
          style: s
        }), e[19] = n, e[20] = i, e[21] = r, e[22] = s, e[23] = b) : b = e[23], f = b;
        break e;
      }
      l = $t, c = n, u = _.iconName, d = _.style, e[24] !== r ? (h = gB1(r), e[24] = r, e[25] = h) : h = e[25], p = _B1(_.color, s);
    }
    e[6] = a, e[7] = n, e[8] = i, e[9] = r, e[10] = s, e[11] = o, e[12] = l, e[13] = c, e[14] = u, e[15] = d, e[16] = h, e[17] = p, e[18] = f;
  } else l = e[12], c = e[13], u = e[14], d = e[15], h = e[16], p = e[17], f = e[18];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let g;
  return e[26] !== l || e[27] !== c || e[28] !== u || e[29] !== d || e[30] !== h || e[31] !== p ? (g = y9h(l, {
    ...c,
    name: u,
    variant: d,
    size: h,
    style: p
  }), e[26] = l, e[27] = c, e[28] = u, e[29] = d, e[30] = h, e[31] = p, e[32] = g) : g = e[32], g;
}
var S9h,
  k9h,
  ort = L({
    "path-file-icon.js"() {
      "use strict";

      E(), RSn(), F5r(), tva(), Wmi(), ava(), xd(), S9h = {
        xs: 10,
        sm: 12,
        base: 12,
        lg: 14,
        xl: 16
      }, k9h = {
        18: 10,
        20: 11
      };
    }
  }),
  lva,
  w9h = L({
    "css-variables-theme.js"() {
      "use strict";

      E(), lva = {
        name: "css-variables",
        type: "dark",
        fg: "var(--shiki-foreground)",
        bg: "var(--shiki-background)",
        settings: [{
          scope: ["meta.embedded", "meta.template.expression"],
          settings: {
            foreground: "var(--shiki-foreground)"
          }
        }, {
          scope: ["comment", "punctuation.definition.comment"],
          settings: {
            foreground: "var(--shiki-token-comment)",
            fontStyle: "italic"
          }
        }, {
          scope: ["string", "string.quoted", "string.template", "string.other.link"],
          settings: {
            foreground: "var(--shiki-token-string)"
          }
        }, {
          scope: ["string.regexp"],
          settings: {
            foreground: "var(--shiki-token-string-expression)"
          }
        }, {
          scope: ["constant.numeric"],
          settings: {
            foreground: "var(--shiki-token-constant)"
          }
        }, {
          scope: ["constant.language"],
          settings: {
            foreground: "var(--shiki-token-keyword)"
          }
        }, {
          scope: ["constant.character", "constant.character.escape"],
          settings: {
            foreground: "var(--shiki-token-string-expression)"
          }
        }, {
          scope: ["constant.other"],
          settings: {
            foreground: "var(--shiki-token-constant)"
          }
        }, {
          scope: ["variable"],
          settings: {
            foreground: "var(--shiki-token-variable)"
          }
        }, {
          scope: ["variable.language"],
          settings: {
            foreground: "var(--shiki-token-language-variable)"
          }
        }, {
          scope: ["variable.parameter"],
          settings: {
            foreground: "var(--shiki-token-parameter)"
          }
        }, {
          scope: ["variable.other.constant"],
          settings: {
            foreground: "var(--shiki-token-constant-variable)"
          }
        }, {
          scope: ["variable.other.property", "support.variable.property"],
          settings: {
            foreground: "var(--shiki-token-property)"
          }
        }, {
          scope: ["keyword", "keyword.control", "keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical", "keyword.operator.delete", "storage", "storage.type", "storage.modifier"],
          settings: {
            foreground: "var(--shiki-token-keyword)"
          }
        }, {
          scope: ["entity.name.function", "support.function"],
          settings: {
            foreground: "var(--shiki-token-function)"
          }
        }, {
          scope: ["entity.name.type", "support.type", "entity.name.type.class"],
          settings: {
            foreground: "var(--shiki-token-type)"
          }
        }, {
          scope: ["entity.name.class", "support.class"],
          settings: {
            foreground: "var(--shiki-token-class)"
          }
        }, {
          scope: ["entity.name.tag", "support.class.component", "punctuation.definition.tag"],
          settings: {
            foreground: "var(--shiki-token-tag)"
          }
        }, {
          scope: ["entity.other.attribute-name"],
          settings: {
            foreground: "var(--shiki-token-attribute)"
          }
        }, {
          scope: ["entity.name.section"],
          settings: {
            foreground: "var(--shiki-token-keyword)"
          }
        }, {
          scope: ["entity.name.namespace", "entity.name.module", "entity.name.scope-resolution"],
          settings: {
            foreground: "var(--shiki-token-type)"
          }
        }, {
          scope: ["entity.other.inherited-class"],
          settings: {
            foreground: "var(--shiki-token-class)"
          }
        }, {
          scope: ["support.type.property-name", "meta.object-literal.key"],
          settings: {
            foreground: "var(--shiki-token-property)"
          }
        }, {
          scope: ["support.constant"],
          settings: {
            foreground: "var(--shiki-token-constant)"
          }
        }, {
          scope: ["support.variable"],
          settings: {
            foreground: "var(--shiki-token-variable)"
          }
        }, {
          scope: ["punctuation", "meta.brace", "meta.delimiter", "keyword.operator", "keyword.operator.assignment"],
          settings: {
            foreground: "var(--shiki-token-punctuation)"
          }
        }, {
          scope: ["punctuation.definition.template-expression.begin", "punctuation.definition.template-expression.end", "punctuation.section.embedded"],
          settings: {
            foreground: "var(--shiki-token-keyword)"
          }
        }, {
          scope: ["markup.heading"],
          settings: {
            foreground: "var(--shiki-token-keyword)",
            fontStyle: "bold"
          }
        }, {
          scope: ["markup.bold"],
          settings: {
            fontStyle: "bold"
          }
        }, {
          scope: ["markup.italic"],
          settings: {
            fontStyle: "italic"
          }
        }, {
          scope: ["markup.strikethrough"],
          settings: {
            fontStyle: "strikethrough"
          }
        }, {
          scope: ["markup.inline.raw"],
          settings: {
            foreground: "var(--shiki-token-string)"
          }
        }, {
          scope: ["markup.underline.link"],
          settings: {
            foreground: "var(--shiki-token-link)"
          }
        }, {
          scope: ["markup.inserted"],
          settings: {
            foreground: "var(--shiki-token-constant)"
          }
        }, {
          scope: ["markup.deleted"],
          settings: {
            foreground: "var(--shiki-token-string)"
          }
        }, {
          scope: ["markup.changed"],
          settings: {
            foreground: "var(--shiki-token-keyword)"
          }
        }, {
          scope: ["markup.quote"],
          settings: {
            foreground: "var(--shiki-token-comment)"
          }
        }]
      };
    }
  });
function cva(t) {
  const e = t.toLowerCase().trim();
  return x9h[e] ?? e;
}
function bB1(t, e) {
  const n = cva(e);
  return t.getLoadedLanguages().includes(n);
}
function C9h(t, e) {
  const n = cva(e);
  return bB1(t, n) ? n : "text";
}
function T9h(t) {
  const e = A9h[t];
  return e === void 0 ? $5r : Math.min(e, $5r);
}
function yB1(t) {
  let e = 0,
    n = 0;
  for (let i = 0; i < t.length; i++) {
    const r = t.charCodeAt(i);
    (r === 10 || r === 13) && (i - n > e && (e = i - n), n = i + 1);
  }
  return t.length - n > e && (e = t.length - n), e;
}
function E9h(t) {
  let e = 0;
  return t.map(n => {
    const i = {
      content: n.content,
      color: n.color,
      fontStyle: n.fontStyle,
      col: e
    };
    return e += n.content.length, i;
  });
}
function I9h(t) {
  return t.split(/\r?\n/).map(e => [{
    content: e,
    col: 0
  }]);
}
function SB1(t, e, n) {
  if (e.length > H5r || yB1(e) > $5r) return rrt(e);
  const i = C9h(t, n);
  try {
    return t.codeToTokens(e, {
      lang: i,
      theme: "css-variables",
      tokenizeMaxLineLength: T9h(i)
    }).tokens.map(E9h);
  } catch {
    return rrt(e);
  }
}
function kB1(t, e, n, i) {
  if (e.length > H5r) return {
    tokens: I9h(e),
    grammarState: void 0
  };
  const r = C9h(t, n),
    s = T9h(r);
  try {
    const o = t.codeToTokens(e, {
      lang: r,
      theme: "css-variables",
      grammarState: i,
      tokenizeMaxLineLength: s
    });
    return {
      tokens: o.tokens.map(E9h),
      grammarState: o.grammarState
    };
  } catch {
    return {
      tokens: I9h(e),
      grammarState: void 0
    };
  }
}
var x9h,
  $5r,
  H5r,
  A9h,
  uva = L({
    "shiki-core.js"() {
      "use strict";

      E(), srt(), x9h = {
        ts: "typescript",
        cts: "typescript",
        mts: "typescript",
        js: "javascript",
        cjs: "javascript",
        mjs: "javascript",
        py: "python",
        starlark: "python",
        rs: "rust",
        md: "markdown",
        bash: "shellscript",
        sh: "shellscript",
        shell: "shellscript",
        zsh: "shellscript",
        yml: "yaml",
        "c++": "cpp",
        "c#": "csharp",
        cs: "csharp",
        "f#": "fsharp",
        fs: "fsharp",
        kt: "kotlin",
        kts: "kotlin",
        rb: "ruby",
        docker: "dockerfile",
        ex: "elixir",
        exs: "elixir",
        erl: "erlang",
        hs: "haskell",
        ml: "ocaml",
        clj: "clojure",
        "common-lisp": "lisp",
        tf: "terraform",
        tfvars: "terraform",
        protobuf: "proto",
        regex: "regexp",
        gql: "graphql",
        properties: "ini",
        jl: "julia",
        objc: "objective-c",
        make: "makefile",
        tex: "latex",
        ps: "powershell",
        ps1: "powershell",
        pwsh: "powershell"
      }, $5r = 2e4, H5r = 2e5, A9h = {
        javascript: 2500,
        jsx: 2500,
        tsx: 2500,
        java: 7500,
        cpp: 7500,
        csharp: 2500
      };
    }
  }),
  R9h = {};
fa(R9h, {
  default: () => M9h
});