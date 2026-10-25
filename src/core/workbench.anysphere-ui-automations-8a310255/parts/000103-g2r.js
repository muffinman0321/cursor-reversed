function g2r(r) {
  return r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
var YCi = Te({
  "to-kebab-case.ts"() {
    "use strict";

    i(g2r, "toKebabCase");
  }
});
function m3(r) {
  const e = {
    char: tIe(r.cursorIcon),
    color: r.color,
    fontFamily: "cursor",
    semanticColor: r.semanticColor
  };
  return r.glyphScale === void 0 ? e : {
    ...e,
    glyphScale: r.glyphScale
  };
}
function rDt(r) {
  return `var(--cursor-${g2r(r)})`;
}
function iDt(r) {
  const e = (r.split(/[/\\]/u).pop() ?? r).toLowerCase(),
    a = v2r[e];
  if (a !== void 0) return a;
  if (e.startsWith(".")) {
    const l = e.slice(1).split(".", 1)[0];
    if (l && Object.hasOwn(i$, l)) return i$[l] ?? i$.default;
  }
  const s = e.split(".");
  for (let l = 1; l < s.length; l++) {
    const u = s.slice(l).join(".");
    if (Object.hasOwn(i$, u)) return i$[u] ?? i$.default;
  }
  return i$.default;
}
var IC,
  b2r,
  CP,
  aDt,
  vhe,
  qJ,
  y2r,
  khe,
  w2r,
  oDt,
  sDt,
  _2r,
  xhe,
  _Me,
  i$,
  v2r,
  k2r,
  x2r = Te({
    "seti-icons.ts"() {
      "use strict";

      nIe(), YCi(), i(m3, "cursorSetiIconEntry"), IC = {
        char: "\uE007",
        color: "#8dc149",
        semanticColor: "iconGreenPrimary"
      }, b2r = {
        char: "\uE007",
        color: "#4d5a5e",
        semanticColor: "iconSecondary"
      }, CP = {
        char: "\uE025",
        color: "#519aba",
        semanticColor: "iconCyanPrimary"
      }, aDt = m3({
        color: "#e37933",
        cursorIcon: "file-type-bower",
        semanticColor: "iconOrangePrimary"
      }), vhe = m3({
        color: "#e37933",
        cursorIcon: "file-type-firebase",
        semanticColor: "iconOrangePrimary"
      }), qJ = m3({
        color: "#498ae1",
        cursorIcon: "file-type-godot",
        semanticColor: "iconBluePrimary"
      }), y2r = m3({
        color: "#519aba",
        cursorIcon: "file-type-ionic",
        semanticColor: "iconCyanPrimary"
      }), khe = m3({
        color: "#8dc149",
        cursorIcon: "file-type-karma",
        semanticColor: "iconGreenPrimary"
      }), w2r = m3({
        color: "#e37933",
        cursorIcon: "file-type-platformio",
        semanticColor: "iconOrangePrimary"
      }), oDt = m3({
        color: "#cbcb41",
        cursorIcon: "file-type-puppet",
        semanticColor: "iconYellowPrimary"
      }), sDt = m3({
        color: "#e37933",
        cursorIcon: "file-type-sublime",
        semanticColor: "iconOrangePrimary"
      }), _2r = m3({
        color: "#519aba",
        cursorIcon: "file-type-vsc",
        semanticColor: "iconCyanPrimary"
      }), xhe = {
        char: "\uE034",
        color: "#41535b",
        semanticColor: "iconSecondary"
      }, _Me = {
        char: "\uE05F",
        color: "#e37933",
        semanticColor: "iconOrangePrimary"
      }, i$ = {
        bzl: IC,
        bazel: IC,
        build: IC,
        workspace: IC,
        bazelignore: IC,
        bazelrc: b2r,
        bazelversion: IC,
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
        dockerignore: CP,
        bowerrc: aDt,
        firebaserc: vhe,
        gd: qJ,
        godot: qJ,
        tscn: qJ,
        tres: qJ,
        pp: oDt,
        "sublime-project": sDt,
        "sublime-workspace": sDt,
        "code-workspace": _2r,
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
        mermaid: m3({
          color: "#519aba",
          cursorIcon: "diagram",
          glyphScale: .6,
          semanticColor: "iconCyanPrimary"
        }),
        mmd: m3({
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
        pdf: m3({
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
        mk: _Me,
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
      }, v2r = {
        ".gitattributes": xhe,
        ".gitconfig": xhe,
        ".gitignore": xhe,
        ".gitkeep": xhe,
        license: {
          char: "\uE05A",
          color: "#cbcb41",
          semanticColor: "iconYellowPrimary"
        },
        build: IC,
        "build.bazel": IC,
        dockerfile: CP,
        containerfile: CP,
        "docker-compose.yml": CP,
        "docker-compose.yaml": CP,
        "compose.yml": CP,
        "compose.yaml": CP,
        "bower.json": aDt,
        "firebase.json": vhe,
        "firestore.rules": vhe,
        "storage.rules": vhe,
        "project.godot": qJ,
        "ionic.config.json": y2r,
        "karma.conf.js": khe,
        "karma.conf.ts": khe,
        "karma.conf.cjs": khe,
        "karma.conf.mjs": khe,
        "platformio.ini": w2r,
        puppetfile: oDt,
        gnumakefile: _Me,
        makefile: _Me,
        workspace: IC,
        "workspace.bazel": IC
      }, k2r = i$.default, i(rDt, "setiSemanticIconCssVar"), i(iDt, "getSetiIcon");
    }
  });
function C2r(r, e) {
  return [SP.base, S2r(r), e ? SP.cursorIcon : null];
}
function S2r(r) {
  if (typeof r == "number") return null;
  switch (r) {
    case "xs":
      return SP.sizeXs;
    case "sm":
      return SP.sizeSm;
    case "base":
      return SP.sizeBase;
    case "lg":
      return SP.sizeLg;
    case "xl":
      return SP.sizeXl;
  }
}
function E2r({
  name: r,
  size: e,
  extraClassName: a,
  rootStyle: s,
  style: l
}) {
  const u = typeof e == "number",
    p = iDt(r),
    m = p.fontFamily === "cursor",
    b = {
      "--seti-content": `"${p.char}"`,
      "--seti-glyph-scale": String(p.glyphScale ?? 1),
      color: rDt(p.semanticColor),
      ...(u ? {
        "--icon-size": `${e}px`
      } : {}),
      ...(l ?? {})
    },
    g = Ne({
      rootClass: "ui-seti",
      stylexStyles: [C2r(e, m), s],
      className: Wr(m ? "ui-seti--cursor-icon" : void 0, a),
      style: b
    });
  return {
    cssClass: g.className,
    style: g.style,
    dataSize: u ? void 0 : e
  };
}
function A2r(r) {
  const e = xfi(14),
    {
      name: a,
      size: s,
      className: l,
      rootStyle: u,
      title: p,
      "aria-label": m,
      "aria-hidden": b,
      style: g,
      ref: _
    } = r,
    k = s ?? nDt;
  let x;
  e[0] !== l || e[1] !== a || e[2] !== u || e[3] !== g || e[4] !== k ? (x = E2r({
    name: a,
    size: k,
    extraClassName: l,
    rootStyle: u,
    style: g
  }), e[0] = l, e[1] = a, e[2] = u, e[3] = g, e[4] = k, e[5] = x) : x = e[5];
  const C = x,
    E = b ?? (m ? void 0 : !0),
    A = p ?? m;
  let $;
  return e[6] !== m || e[7] !== C.cssClass || e[8] !== C.dataSize || e[9] !== C.style || e[10] !== _ || e[11] !== E || e[12] !== A ? ($ = Cfi("span", {
    "aria-label": m,
    "aria-hidden": E,
    role: "img",
    ref: _,
    className: C.cssClass,
    "data-size": C.dataSize,
    style: C.style,
    title: A
  }), e[6] = m, e[7] = C.cssClass, e[8] = C.dataSize, e[9] = C.style, e[10] = _, e[11] = E, e[12] = A, e[13] = $) : $ = e[13], $;
}
var SP,
  JCi = Te({
    "seti.tsx"() {
      "use strict";

      Li(), td(), h2r(), x2r(), SP = {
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
      }, i(C2r, "setiStyleForProps"), i(S2r, "sizeStyleForProps"), i(E2r, "setiAttrs"), i(A2r, "Seti");
    }
  }),
  T2r = Te({
    "index.ts"() {
      "use strict";

      JCi(), h2r(), x2r();
    }
  });
function $2r(r) {
  return typeof r == "number" ? M2r[r] ?? r : R2r[r ?? nDt];
}
function I2r(r) {
  const e = /^([\d.]+)em$/i.exec(r.trim());
  return e !== null && Number.parseFloat(e[1]) > 1;
}
function N2r(r, e) {
  const {
      fontSize: a,
      ...s
    } = e ?? {},
    u = s["--icon-size"] === "1em" && typeof a == "string" && !I2r(a);
  return {
    ...s,
    ...(u ? {
      fontSize: a
    } : {}),
    color: rDt(r)
  };
}
function vMe(r) {
  const e = Sfi(33);
  let a, s, l, u, p;
  e[0] !== r ? ({
    name: s,
    variant: p,
    size: l,
    style: u,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = bMe();
  let b, g, _, k, x, C, E;
  if (e[6] !== m || e[7] !== a || e[8] !== s || e[9] !== l || e[10] !== u || e[11] !== p) {
    E = Symbol.for("react.early_return_sentinel");
    e: {
      const $ = tDt({
        filenameOrExt: s,
        preferred: p ?? m
      });
      if ($.variant === "seti") {
        let I;
        e[19] !== a || e[20] !== s || e[21] !== l || e[22] !== u ? (I = kVn(A2r, {
          ...a,
          name: s,
          size: l,
          style: u
        }), e[19] = a, e[20] = s, e[21] = l, e[22] = u, e[23] = I) : I = e[23], E = I;
        break e;
      }
      b = Mn, g = a, _ = $.iconName, k = $.style, e[24] !== l ? (x = $2r(l), e[24] = l, e[25] = x) : x = e[25], C = N2r($.color, u);
    }
    e[6] = m, e[7] = a, e[8] = s, e[9] = l, e[10] = u, e[11] = p, e[12] = b, e[13] = g, e[14] = _, e[15] = k, e[16] = x, e[17] = C, e[18] = E;
  } else b = e[12], g = e[13], _ = e[14], k = e[15], x = e[16], C = e[17], E = e[18];
  if (E !== Symbol.for("react.early_return_sentinel")) return E;
  let A;
  return e[26] !== b || e[27] !== g || e[28] !== _ || e[29] !== k || e[30] !== x || e[31] !== C ? (A = kVn(b, {
    ...g,
    name: _,
    variant: k,
    size: x,
    style: C
  }), e[26] = b, e[27] = g, e[28] = _, e[29] = k, e[30] = x, e[31] = C, e[32] = A) : A = e[32], A;
}
var R2r,
  M2r,
  QCi = Te({
    "path-file-icon.tsx"() {
      "use strict";

      Aa(), T2r(), r2r(), f2r(), R2r = {
        xs: 10,
        sm: 12,
        base: 12,
        lg: 14,
        xl: 16
      }, M2r = {
        18: 10,
        20: 11
      }, i($2r, "getCursorIconSize"), i(I2r, "isOversizedEmFontSize"), i(N2r, "getCursorFileIconStyle"), i(vMe, "PathFileIcon");
    }
  }),
  P2r = Te({
    "index.ts"() {
      "use strict";

      r2r(), f2r(), QCi();
    }
  });
function j2r() {
  return xVn.useContext(cDt);
}
var cDt,
  e7i = Te({
    "ToggleGroupContext.mjs"() {
      "use client";

      cDt = xVn.createContext(void 0), cDt.displayName = "ToggleGroupContext", i(j2r, "useToggleGroupContext");
    }
  }),
  lDt,
  t7i = Te({
    "Toggle.mjs"() {
      "use client";

      OT(), UY(), Xm(), Gi(), e7i(), Zme(), L$t(), Hc(), tc(), lDt = N8t.forwardRef(i(function (e, a) {
        const {
            className: s,
            defaultPressed: l = !1,
            disabled: u = !1,
            form: p,
            onPressedChange: m,
            pressed: b,
            render: g,
            type: _,
            value: k,
            nativeButton: x = !0,
            style: C,
            ...E
          } = e,
          A = um(k || void 0),
          $ = j2r(),
          I = $?.value ?? [],
          R = (u || $?.disabled) ?? !1;
        N8t.useEffect(() => {
          $ && k === void 0 && $.isValueInitialized && OS("A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.", "This will cause issues between the Toggle Group and Toggle values.", "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type.");
        }, [$, k, $?.isValueInitialized]);
        const [M, P] = c3({
            controlled: $ ? A !== void 0 && I.indexOf(A) > -1 : b,
            default: l,
            name: "Toggle",
            state: "pressed"
          }),
          {
            getButtonProps: j,
            buttonRef: L
          } = v0({
            disabled: R,
            native: x
          }),
          z = {
            disabled: R,
            pressed: M
          },
          B = [L, a],
          F = [{
            "aria-pressed": M,
            onClick(Z) {
              const V = !M,
                K = Yi(fr.none, Z.nativeEvent);
              m?.(V, K), !K.isCanceled && (A && $?.setGroupValue?.(A, V, K), !K.isCanceled && P(V));
            }
          }, E, j],
          q = Ui("button", e, {
            enabled: !$,
            state: z,
            ref: B,
            props: F
          }),
          H = N8t.useMemo(() => ({
            disabled: R,
            focusableWhenDisabled: !1
          }), [R]);
        return $ ? Efi(zIe, {
          tag: "button",
          render: g,
          className: s,
          style: C,
          metadata: H,
          state: z,
          refs: B,
          props: F
        }) : q;
      }, "Toggle")), lDt.displayName = "Toggle";
    }
  }),
  n7i = Te({
    "index.mjs"() {
      t7i();
    }
  });
function uDt(r, e, a, s) {
  return typeof r == "string" ? Tz(Mn, {
    "aria-hidden": "true",
    name: r,
    rootStyle: s,
    size: a,
    variant: e
  }) : Tz("span", {
    ...I$t(a),
    "aria-hidden": "true",
    children: r
  });
}
function L2r(r) {
  const e = CVn(19),
    {
      icon: a,
      pressedIcon: s,
      pressed: l,
      iconVariant: u,
      iconSize: p,
      iconStyle: m
    } = r,
    b = !l || void 0;
  let g;
  e[0] !== a || e[1] !== p || e[2] !== m || e[3] !== u ? (g = uDt(a, u, p, m), e[0] = a, e[1] = p, e[2] = m, e[3] = u, e[4] = g) : g = e[4];
  let _;
  e[5] !== b || e[6] !== g ? (_ = Tz("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": b,
    children: g
  }), e[5] = b, e[6] = g, e[7] = _) : _ = e[7];
  const k = l || void 0;
  let x;
  e[8] !== p || e[9] !== m || e[10] !== u || e[11] !== s ? (x = uDt(s, u, p, m), e[8] = p, e[9] = m, e[10] = u, e[11] = s, e[12] = x) : x = e[12];
  let C;
  e[13] !== k || e[14] !== x ? (C = Tz("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": k,
    children: x
  }), e[13] = k, e[14] = x, e[15] = C) : C = e[15];
  let E;
  return e[16] !== _ || e[17] !== C ? (E = Afi("span", {
    className: "ui-rvj5dj ui-6s0dn4 ui-1o2pa38 ui-c8icb0 ui-47corl ui-1heor9g",
    "aria-hidden": "true",
    children: [_, C]
  }), e[16] = _, e[17] = C, e[18] = E) : E = e[18], E;
}
function kMe(r) {
  const e = CVn(52);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $;
  e[0] !== r ? ({
    icon: p,
    pressedIcon: x,
    iconVariant: C,
    variant: $,
    rounded: _,
    frame: u,
    size: k,
    iconSize: m,
    tone: A,
    rootStyle: g,
    iconStyle: b,
    disabled: l,
    "aria-label": a,
    "aria-labelledby": s,
    ...E
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15]);
  const I = x === void 0 ? p : x,
    R = C === void 0 ? "outline" : C,
    M = rP();
  let P, j, L, z, B, F;
  if (e[16] !== a || e[17] !== s || e[18] !== l || e[19] !== M || e[20] !== u || e[21] !== p || e[22] !== m || e[23] !== g || e[24] !== _ || e[25] !== k || e[26] !== E || e[27] !== A || e[28] !== $) {
    const {
      size: Z,
      innerIconSize: V,
      disabled: K,
      variant: X,
      tone: J,
      frame: te
    } = M$t({
      disabled: l,
      enforced: M,
      frame: u,
      iconSize: m,
      size: k,
      tone: A,
      variant: $
    });
    L = V, j = K, N$t("ToggleIconButton", p, X, a, s), z = R$t({
      enforcedRootStyle: M?.iconButtonRootStyle,
      frame: te,
      rootStyle: g,
      rounded: _,
      size: Z,
      tone: J,
      variant: X
    }), P = lDt, B = E, F = Wr("ui-icon-button", z.rootAttrs.className), e[16] = a, e[17] = s, e[18] = l, e[19] = M, e[20] = u, e[21] = p, e[22] = m, e[23] = g, e[24] = _, e[25] = k, e[26] = E, e[27] = A, e[28] = $, e[29] = P, e[30] = j, e[31] = L, e[32] = z, e[33] = B, e[34] = F;
  } else P = e[29], j = e[30], L = e[31], z = e[32], B = e[33], F = e[34];
  let q;
  e[35] !== M?.iconButtonIconStyle || e[36] !== p || e[37] !== b || e[38] !== R || e[39] !== L || e[40] !== I ? (q = i((Z, V) => Tz("button", {
    ...Z,
    "data-pressed": void 0,
    children: Tz(L2r, {
      icon: p,
      iconSize: L,
      iconStyle: [M?.iconButtonIconStyle, b],
      iconVariant: R,
      pressed: V.pressed,
      pressedIcon: I
    })
  }), "t5"), e[35] = M?.iconButtonIconStyle, e[36] = p, e[37] = b, e[38] = R, e[39] = L, e[40] = I, e[41] = q) : q = e[41];
  let H;
  return e[42] !== P || e[43] !== a || e[44] !== s || e[45] !== j || e[46] !== z.dataAttrs || e[47] !== z.rootAttrs.style || e[48] !== B || e[49] !== F || e[50] !== q ? (H = Tz(P, {
    ...B,
    className: F,
    style: z.rootAttrs.style,
    ...z.dataAttrs,
    "aria-label": a,
    "aria-labelledby": s,
    "data-component": "toggle-icon-button",
    disabled: j,
    render: q
  }), e[42] = P, e[43] = a, e[44] = s, e[45] = j, e[46] = z.dataAttrs, e[47] = z.rootAttrs.style, e[48] = B, e[49] = F, e[50] = q, e[51] = H) : H = e[51], H;
}
var dDt = Te({
  "ToggleIconButton.tsx"() {
    "use strict";

    n7i(), td(), Aa(), Rnr(), K_(), i(uDt, "renderGlyph"), i(L2r, "ToggleIconSwap"), i(kMe, "ToggleIconButton");
  }
});
function D2r(r, e, a, s) {
  const l = e ? F2r : 0;
  switch (r) {
    case void 0:
      return {
        sync: !e,
        asyncDebounceMs: l
      };
    case "sync":
      return {
        tokenization: {
          kind: "inline"
        }
      };
    case "async":
    case "worker":
      {
        if (e) return {
          tokenization: {
            kind: "worker",
            debounceMs: l,
            onRefusal: "plain"
          }
        };
        const u = r === "worker" ? null : a;
        return {
          tokenization: {
            kind: "inline-when-warm",
            ...(u === void 0 ? {} : {
              scheduleWarmup: u
            }),
            ...(s === void 0 ? {} : {
              scheduleApply: s
            })
          }
        };
      }
  }
}