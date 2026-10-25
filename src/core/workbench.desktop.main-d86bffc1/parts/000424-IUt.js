function IUt(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
var tLi = W({
  "to-kebab-case.js"() {
    "use strict";

    I();
  }
});
function y_e(e) {
  const t = {
    char: Aee(e.cursorIcon),
    color: e.color,
    fontFamily: "cursor",
    semanticColor: e.semanticColor
  };
  return e.glyphScale === void 0 ? t : {
    ...t,
    glyphScale: e.glyphScale
  };
}
function tEn(e) {
  return `var(--cursor-${IUt(e)})`;
}
function gIs(e) {
  const t = (e.split(/[/\\]/u).pop() ?? e).toLowerCase(),
    n = XFl[t];
  if (n !== void 0) return n;
  if (t.startsWith(".")) {
    const r = t.slice(1).split(".", 1)[0];
    if (r && Object.hasOwn(w4e, r)) return w4e[r] ?? w4e.default;
  }
  const i = t.split(".");
  for (let r = 1; r < i.length; r++) {
    const s = i.slice(r).join(".");
    if (Object.hasOwn(w4e, s)) return w4e[s] ?? w4e.default;
  }
  return w4e.default;
}
var Z0e,
  qFl,
  rQe,
  fIs,
  nEn,
  xUt,
  zFl,
  iEn,
  KFl,
  vIs,
  _Is,
  YFl,
  rEn,
  nLi,
  w4e,
  XFl,
  ZFl,
  sEn = W({
    "seti-icons.js"() {
      "use strict";

      I(), lDe(), tLi(), Z0e = {
        char: "\uE007",
        color: "#8dc149",
        semanticColor: "iconGreenPrimary"
      }, qFl = {
        char: "\uE007",
        color: "#4d5a5e",
        semanticColor: "iconSecondary"
      }, rQe = {
        char: "\uE025",
        color: "#519aba",
        semanticColor: "iconCyanPrimary"
      }, fIs = y_e({
        color: "#e37933",
        cursorIcon: "file-type-bower",
        semanticColor: "iconOrangePrimary"
      }), nEn = y_e({
        color: "#e37933",
        cursorIcon: "file-type-firebase",
        semanticColor: "iconOrangePrimary"
      }), xUt = y_e({
        color: "#498ae1",
        cursorIcon: "file-type-godot",
        semanticColor: "iconBluePrimary"
      }), zFl = y_e({
        color: "#519aba",
        cursorIcon: "file-type-ionic",
        semanticColor: "iconCyanPrimary"
      }), iEn = y_e({
        color: "#8dc149",
        cursorIcon: "file-type-karma",
        semanticColor: "iconGreenPrimary"
      }), KFl = y_e({
        color: "#e37933",
        cursorIcon: "file-type-platformio",
        semanticColor: "iconOrangePrimary"
      }), vIs = y_e({
        color: "#cbcb41",
        cursorIcon: "file-type-puppet",
        semanticColor: "iconYellowPrimary"
      }), _Is = y_e({
        color: "#e37933",
        cursorIcon: "file-type-sublime",
        semanticColor: "iconOrangePrimary"
      }), YFl = y_e({
        color: "#519aba",
        cursorIcon: "file-type-vsc",
        semanticColor: "iconCyanPrimary"
      }), rEn = {
        char: "\uE034",
        color: "#41535b",
        semanticColor: "iconSecondary"
      }, nLi = {
        char: "\uE05F",
        color: "#e37933",
        semanticColor: "iconOrangePrimary"
      }, w4e = {
        bzl: Z0e,
        bazel: Z0e,
        build: Z0e,
        workspace: Z0e,
        bazelignore: Z0e,
        bazelrc: qFl,
        bazelversion: Z0e,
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
        dockerignore: rQe,
        bowerrc: fIs,
        firebaserc: nEn,
        gd: xUt,
        godot: xUt,
        tscn: xUt,
        tres: xUt,
        pp: vIs,
        "sublime-project": _Is,
        "sublime-workspace": _Is,
        "code-workspace": YFl,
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
        mermaid: y_e({
          color: "#519aba",
          cursorIcon: "diagram",
          glyphScale: .6,
          semanticColor: "iconCyanPrimary"
        }),
        mmd: y_e({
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
        pdf: y_e({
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
        mk: nLi,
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
      }, XFl = {
        ".gitattributes": rEn,
        ".gitconfig": rEn,
        ".gitignore": rEn,
        ".gitkeep": rEn,
        license: {
          char: "\uE05A",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        build: Z0e,
        "build.bazel": Z0e,
        dockerfile: rQe,
        containerfile: rQe,
        "docker-compose.yml": rQe,
        "docker-compose.yaml": rQe,
        "compose.yml": rQe,
        "compose.yaml": rQe,
        "bower.json": fIs,
        "firebase.json": nEn,
        "firestore.rules": nEn,
        "storage.rules": nEn,
        "project.godot": xUt,
        "ionic.config.json": zFl,
        "karma.conf.js": iEn,
        "karma.conf.ts": iEn,
        "karma.conf.cjs": iEn,
        "karma.conf.mjs": iEn,
        "platformio.ini": KFl,
        puppetfile: vIs,
        gnumakefile: nLi,
        makefile: nLi,
        workspace: Z0e,
        "workspace.bazel": Z0e
      }, ZFl = w4e.default;
    }
  });
import { jsx as mTf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gTf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fTf(e, t) {
  return [sQe.base, vTf(e), t ? sQe.cursorIcon : null];
}
function vTf(e) {
  if (typeof e == "number") return null;
  switch (e) {
    case "xs":
      return sQe.sizeXs;
    case "sm":
      return sQe.sizeSm;
    case "base":
      return sQe.sizeBase;
    case "lg":
      return sQe.sizeLg;
    case "xl":
      return sQe.sizeXl;
  }
}
function _Tf({
  name: e,
  size: t,
  extraClassName: n,
  rootStyle: i,
  style: r
}) {
  const s = typeof t == "number",
    o = gIs(e),
    a = o.fontFamily === "cursor",
    c = {
      "--seti-content": `"${o.char}"`,
      "--seti-glyph-scale": String(o.glyphScale ?? 1),
      color: tEn(o.semanticColor),
      ...(s ? {
        "--icon-size": `${t}px`
      } : {}),
      ...(r ?? {})
    },
    l = qr({
      rootClass: "ui-seti",
      stylexStyles: [fTf(t, a), i],
      className: ri(a ? "ui-seti--cursor-icon" : void 0, n),
      style: c
    });
  return {
    cssClass: l.className,
    style: l.style,
    dataSize: s ? void 0 : t
  };
}
function bTf(e) {
  const t = gTf(14),
    {
      name: n,
      size: i,
      className: r,
      rootStyle: s,
      title: o,
      "aria-label": a,
      "aria-hidden": c,
      style: l,
      ref: u
    } = e,
    h = i ?? mIs;
  let p;
  t[0] !== r || t[1] !== n || t[2] !== s || t[3] !== l || t[4] !== h ? (p = _Tf({
    name: n,
    size: h,
    extraClassName: r,
    rootStyle: s,
    style: l
  }), t[0] = r, t[1] = n, t[2] = s, t[3] = l, t[4] = h, t[5] = p) : p = t[5];
  const g = p,
    f = c ?? (a ? void 0 : !0),
    v = o ?? a;
  let b;
  return t[6] !== a || t[7] !== g.cssClass || t[8] !== g.dataSize || t[9] !== g.style || t[10] !== u || t[11] !== f || t[12] !== v ? (b = mTf("span", {
    "aria-label": a,
    "aria-hidden": f,
    role: "img",
    ref: u,
    className: g.cssClass,
    "data-size": g.dataSize,
    style: g.style,
    title: v
  }), t[6] = a, t[7] = g.cssClass, t[8] = g.dataSize, t[9] = g.style, t[10] = u, t[11] = f, t[12] = v, t[13] = b) : b = t[13], b;
}
var sQe,
  yTf = W({
    "seti.js"() {
      "use strict";

      I(), Tf(), VFl(), sEn(), yh(), sQe = {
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
import { jsx as QFl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as STf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kTf(e) {
  return typeof e == "number" ? e3l[e] ?? e : JFl[e ?? mIs];
}
function wTf(e) {
  const t = /^([\d.]+)em$/i.exec(e.trim());
  return t !== null && Number.parseFloat(t[1]) > 1;
}
function CTf(e, t) {
  const {
      fontSize: n,
      ...i
    } = t ?? {},
    s = i["--icon-size"] === "1em" && typeof n == "string" && !wTf(n);
  return {
    ...i,
    ...(s ? {
      fontSize: n
    } : {}),
    color: tEn(e)
  };
}
function GDe(e) {
  const t = STf(33);
  let n, i, r, s, o;
  t[0] !== e ? ({
    name: i,
    variant: o,
    size: r,
    style: s,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = iQe();
  let c, l, u, h, p, g, f;
  if (t[6] !== a || t[7] !== n || t[8] !== i || t[9] !== r || t[10] !== s || t[11] !== o) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const b = eEn({
        filenameOrExt: i,
        preferred: o ?? a
      });
      if (b.variant === "seti") {
        let y;
        t[19] !== n || t[20] !== i || t[21] !== r || t[22] !== s ? (y = QFl(bTf, {
          ...n,
          name: i,
          size: r,
          style: s
        }), t[19] = n, t[20] = i, t[21] = r, t[22] = s, t[23] = y) : y = t[23], f = y;
        break e;
      }
      c = ki, l = n, u = b.iconName, h = b.style, t[24] !== r ? (p = kTf(r), t[24] = r, t[25] = p) : p = t[25], g = CTf(b.color, s);
    }
    t[6] = a, t[7] = n, t[8] = i, t[9] = r, t[10] = s, t[11] = o, t[12] = c, t[13] = l, t[14] = u, t[15] = h, t[16] = p, t[17] = g, t[18] = f;
  } else c = t[12], l = t[13], u = t[14], h = t[15], p = t[16], g = t[17], f = t[18];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let v;
  return t[26] !== c || t[27] !== l || t[28] !== u || t[29] !== h || t[30] !== p || t[31] !== g ? (v = QFl(c, {
    ...l,
    name: u,
    variant: h,
    size: p,
    style: g
  }), t[26] = c, t[27] = l, t[28] = u, t[29] = h, t[30] = p, t[31] = g, t[32] = v) : v = t[32], v;
}
var JFl,
  e3l,
  AUt = W({
    "path-file-icon.js"() {
      "use strict";

      I(), wUt(), eLi(), VFl(), sEn(), yTf(), ip(), JFl = {
        xs: 10,
        sm: 12,
        base: 12,
        lg: 14,
        xl: 16
      }, e3l = {
        18: 10,
        20: 11
      };
    }
  }),
  bIs,
  t3l = W({
    "css-variables-theme.js"() {
      "use strict";

      I(), bIs = {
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
function yIs(e) {
  const t = e.toLowerCase().trim();
  return o3l[t] ?? t;
}
function TTf(e, t) {
  const n = yIs(t);
  return e.getLoadedLanguages().includes(n);
}
function n3l(e, t) {
  const n = yIs(t);
  return TTf(e, n) ? n : "text";
}
function i3l(e) {
  const t = a3l[e];
  return t === void 0 ? iLi : Math.min(t, iLi);
}
function ETf(e) {
  let t = 0,
    n = 0;
  for (let i = 0; i < e.length; i++) {
    const r = e.charCodeAt(i);
    (r === 10 || r === 13) && (i - n > t && (t = i - n), n = i + 1);
  }
  return e.length - n > t && (t = e.length - n), t;
}
function r3l(e) {
  let t = 0;
  return e.map(n => {
    const i = {
      content: n.content,
      color: n.color,
      fontStyle: n.fontStyle,
      col: t
    };
    return t += n.content.length, i;
  });
}
function s3l(e) {
  return e.split(/\r?\n/).map(t => [{
    content: t,
    col: 0
  }]);
}
function ITf(e, t, n) {
  if (t.length > rLi || ETf(t) > iLi) return wbt(t);
  const i = n3l(e, n);
  try {
    return e.codeToTokens(t, {
      lang: i,
      theme: "css-variables",
      tokenizeMaxLineLength: i3l(i)
    }).tokens.map(r3l);
  } catch {
    return wbt(t);
  }
}
function xTf(e, t, n, i) {
  if (t.length > rLi) return {
    tokens: s3l(t),
    grammarState: void 0
  };
  const r = n3l(e, n),
    s = i3l(r);
  try {
    const o = e.codeToTokens(t, {
      lang: r,
      theme: "css-variables",
      grammarState: i,
      tokenizeMaxLineLength: s
    });
    return {
      tokens: o.tokens.map(r3l),
      grammarState: o.grammarState
    };
  } catch {
    return {
      tokens: s3l(t),
      grammarState: void 0
    };
  }
}
var o3l,
  iLi,
  rLi,
  a3l,
  SIs = W({
    "shiki-core.js"() {
      "use strict";

      I(), Cbt(), o3l = {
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
      }, iLi = 2e4, rLi = 2e5, a3l = {
        javascript: 2500,
        jsx: 2500,
        tsx: 2500,
        java: 7500,
        cpp: 7500,
        csharp: 2500
      };
    }
  }),
  c3l = {};
rc(c3l, {
  default: () => u3l
});