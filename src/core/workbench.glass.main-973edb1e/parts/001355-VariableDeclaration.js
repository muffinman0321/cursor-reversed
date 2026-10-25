var Zsp,
  HCa,
  Jsp = L({
    "languageDetection.js"() {
      "use strict";

      E(), Zsp = {
        js: "javascript",
        jsx: "jsx",
        mjs: "javascript",
        cjs: "javascript",
        ts: "typescript",
        tsx: "tsx",
        mts: "typescript",
        cts: "typescript",
        py: "python",
        pyw: "python",
        pyi: "python",
        java: "java",
        kt: "kotlin",
        kts: "kotlin",
        scala: "scala",
        groovy: "groovy",
        gradle: "groovy",
        c: "c",
        h: "c",
        cpp: "cpp",
        cc: "cpp",
        cxx: "cpp",
        hpp: "cpp",
        hxx: "cpp",
        hh: "cpp",
        cs: "csharp",
        fs: "fsharp",
        fsx: "fsharp",
        go: "go",
        rs: "rust",
        rb: "ruby",
        erb: "erb",
        rake: "ruby",
        gemspec: "ruby",
        php: "php",
        swift: "swift",
        m: "objective-c",
        mm: "objective-cpp",
        sh: "zsh",
        bash: "bash",
        zsh: "zsh",
        fish: "fish",
        ps1: "powershell",
        psm1: "powershell",
        html: "html",
        htm: "html",
        css: "css",
        scss: "scss",
        sass: "sass",
        less: "less",
        vue: "vue",
        svelte: "svelte",
        json: "json",
        ndjson: "json",
        jsonc: "jsonc",
        json5: "json5",
        yaml: "yaml",
        yml: "yaml",
        toml: "toml",
        xml: "xml",
        svg: "xml",
        ini: "ini",
        cfg: "ini",
        conf: "ini",
        properties: "properties",
        env: "dotenv",
        md: "markdown",
        mdx: "mdx",
        rst: "rst",
        tex: "latex",
        latex: "latex",
        sql: "sql",
        mysql: "sql",
        pgsql: "sql",
        lua: "lua",
        perl: "perl",
        pl: "perl",
        pm: "perl",
        r: "r",
        R: "r",
        dart: "dart",
        ex: "elixir",
        exs: "elixir",
        erl: "erlang",
        hrl: "erlang",
        hs: "haskell",
        lhs: "haskell",
        clj: "clojure",
        cljs: "clojure",
        cljc: "clojure",
        lisp: "lisp",
        cl: "lisp",
        elm: "elm",
        ml: "ocaml",
        mli: "ocaml",
        nim: "nim",
        zig: "zig",
        v: "v",
        cr: "crystal",
        jl: "julia",
        tf: "terraform",
        tfvars: "terraform",
        hcl: "hcl",
        dockerfile: "dockerfile",
        containerfile: "dockerfile",
        nginx: "nginx",
        apache: "apache",
        graphql: "graphql",
        gql: "graphql",
        prisma: "prisma",
        proto: "protobuf",
        diff: "diff",
        patch: "diff",
        asm: "asm",
        s: "asm",
        makefile: "makefile",
        mk: "makefile",
        cmake: "cmake",
        wat: "wasm",
        wast: "wasm",
        glsl: "glsl",
        vert: "glsl",
        frag: "glsl",
        hlsl: "hlsl",
        gitignore: "text"
      }, HCa = {
        dockerfile: "dockerfile",
        containerfile: "dockerfile",
        makefile: "makefile",
        gnumakefile: "makefile",
        cmakelists: "cmake",
        gemfile: "ruby",
        rakefile: "ruby",
        procfile: "yaml",
        vagrantfile: "ruby"
      };
    }
  });
function KaS(t) {
  if (t == null || !t.hasChanges) return;
  const {
    lines: e
  } = t;
  let n,
    i,
    r = 0;
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (o.originalLineNumber !== void 0 && o.modifiedLineNumber !== void 0 && (r = o.modifiedLineNumber - o.originalLineNumber), o.type === "unchanged" || o.isSyntheticUnchanged) continue;
    let a;
    if (o.type === "added" ? (a = o.modifiedLineNumber, r++) : o.originalLineNumber !== void 0 && (a = o.originalLineNumber + r, r--), a !== void 0) {
      if (n === void 0) {
        n = a, i = a;
        continue;
      }
      a < n ? n = a : a > i && (i = a);
    }
  }
  if (!(n === void 0 || i === void 0)) return {
    startLine: n,
    endLine: i
  };
}
var YaS = L({
  "edit-tool-call-file-range.js"() {
    "use strict";

    E();
  }
});
import { createContext as XaS, useContext as QaS } from "./react-runtime/react/esm-index-production.js";
function mHt(t) {
  const e = QaS(WCa);
  if (e === null) throw new Error(`${t} must be used within TranscriptCard.Root`);
  return e;
}
var WCa,
  y0t = L({
    "TranscriptCardContext.js"() {
      "use strict";

      E(), WCa = XaS(null);
    }
  });
import { jsx as ZaS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as JaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function elS(t) {
  const e = JaS(13),
    {
      children: n,
      inset: i,
      rootStyle: r,
      contentRef: s,
      style: o
    } = t,
    a = i === void 0 ? "tool-card" : i,
    {
      layout: l
    } = mHt("TranscriptCard.Content");
  let c;
  e[0] !== a || e[1] !== l || e[2] !== r ? (c = yn(m8r.content, a === "tool-card" ? m8r.contentInset : null, l === "row" ? m8r.contentRow : null, r), e[0] = a, e[1] = l, e[2] = r, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== u.style || e[5] !== o ? (d = o === void 0 ? u.style : {
    ...u.style,
    ...o
  }, e[4] = u.style, e[5] = o, e[6] = d) : d = e[6];
  let h;
  return e[7] !== u.className || e[8] !== n || e[9] !== s || e[10] !== a || e[11] !== d ? (h = ZaS("div", {
    ref: s,
    className: u.className,
    "data-component": "transcript-card-content",
    "data-inset": a,
    style: d,
    children: n
  }), e[7] = u.className, e[8] = n, e[9] = s, e[10] = a, e[11] = d, e[12] = h) : h = e[12], h;
}
var m8r,
  tlS = L({
    "TranscriptCardContent.js"() {
      "use strict";

      E(), Za(), y0t(), m8r = {
        content: {
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1tczf2g",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        contentInset: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        contentRow: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1tczf2g",
          $$css: !0
        }
      };
    }
  });
import { jsx as GCa, jsxs as nlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ilS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rlS(t) {
  const e = ilS(15),
    {
      insetLeading: n,
      tertiaryAction: i,
      secondaryAction: r,
      primaryAction: s,
      rootStyle: o
    } = t,
    a = n === void 0 ? !1 : n;
  mHt("TranscriptCard.Footer");
  const l = a ? qCa.insetLeading : null;
  let c;
  e[0] !== o || e[1] !== l ? (c = yr({
    rootClass: "ui-transcript-card-footer",
    stylexStyles: [qCa.root, l, o]
  }), e[0] = o, e[1] = l, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "ui-78zum5 ui-6s0dn4 ui-ack27t ui-euugli"
  }, e[3] = d) : d = e[3];
  const h = d,
    p = a || void 0;
  let f;
  e[4] !== i ? (f = i != null ? GCa("div", {
    className: h.className,
    "data-component": "transcript-card-footer-tertiary",
    style: h.style,
    children: i
  }) : null, e[4] = i, e[5] = f) : f = e[5];
  let g;
  e[6] !== r ? (g = r != null ? GCa(yw, {
    buttonVariant: "text",
    children: r
  }) : null, e[6] = r, e[7] = g) : g = e[7];
  let _;
  return e[8] !== u.className || e[9] !== u.style || e[10] !== s || e[11] !== p || e[12] !== f || e[13] !== g ? (_ = GCa(yw, {
    buttonRounded: !0,
    buttonSize: "md",
    children: nlS("div", {
      className: u.className,
      "data-component": "transcript-card-footer",
      "data-inset-leading": p,
      style: u.style,
      children: [f, g, s]
    })
  }), e[8] = u.className, e[9] = u.style, e[10] = s, e[11] = p, e[12] = f, e[13] = g, e[14] = _) : _ = e[14], _;
}
var qCa,
  slS = L({
    "TranscriptCardFooter.js"() {
      "use strict";

      E(), y0t(), Zu(), uR(), qCa = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-pkkfsy",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        insetLeading: {
          kE3dHu: "ui-1lz5kvy",
          $$css: !0
        }
      };
    }
  });
import { createContext as olS, useContext as alS } from "./react-runtime/react/esm-index-production.js";
function fHt(t) {
  if (!alS(zCa)) throw new Error(`${t} must be used within TranscriptCard.Header`);
}
var zCa,
  S0t = L({
    "TranscriptCardHeaderContext.js"() {
      "use strict";

      E(), zCa = olS(!1);
    }
  });
import { jsx as eop } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as llS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function clS(t) {
  return [top, gHt.header, t.inset === 12 ? gHt.inset12 : null, t.paddingBottom === !1 ? gHt.noPaddingBottom : null, t.variant !== "flat" ? gHt.headerHoverable : null, t.withDivider && t.variant === "default" ? gHt.headerWithDivider : null, t.clickable ? gHt.headerClickable : null, t.rootStyle];
}
function ulS(t) {
  const e = llS(16),
    {
      children: n,
      variant: i,
      inset: r,
      withDivider: s,
      paddingBottom: o,
      title: a,
      onClick: l,
      rootStyle: c
    } = t,
    u = i === void 0 ? "default" : i,
    d = r === void 0 ? 8 : r,
    h = s === void 0 ? !1 : s,
    p = o === void 0 ? !0 : o;
  mHt("TranscriptCard.Header");
  let f;
  e[0] !== d || e[1] !== l || e[2] !== p || e[3] !== c || e[4] !== u || e[5] !== h ? (f = yn(clS({
    clickable: l !== void 0,
    inset: d,
    paddingBottom: p,
    rootStyle: c,
    variant: u,
    withDivider: h
  })), e[0] = d, e[1] = l, e[2] = p, e[3] = c, e[4] = u, e[5] = h, e[6] = f) : f = e[6];
  const g = f,
    _ = p ? void 0 : "false";
  let b;
  return e[7] !== g.className || e[8] !== g.style || e[9] !== n || e[10] !== d || e[11] !== l || e[12] !== _ || e[13] !== a || e[14] !== u ? (b = eop(zCa.Provider, {
    value: !0,
    children: eop("div", {
      className: g.className,
      "data-component": "transcript-card-header",
      "data-variant": u,
      "data-inset": d,
      "data-padding-bottom": _,
      style: g.style,
      title: a,
      onClick: l,
      children: n
    })
  }), e[7] = g.className, e[8] = g.style, e[9] = n, e[10] = d, e[11] = l, e[12] = _, e[13] = a, e[14] = u, e[15] = b) : b = e[15], b;
}
var top,
  gHt,
  dlS = L({
    "TranscriptCardHeader.js"() {
      "use strict";

      E(), Za(), y0t(), S0t(), top = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, gHt = {
        header: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kWkggS: "ui-jbqb8w",
          k7Eaqz: "ui-euugli",
          kOIVth: "ui-pkkfsy",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          k63SB2: "ui-1pd3egz",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        },
        noPaddingBottom: {
          kGO01o: "ui-18d9i69",
          $$css: !0
        },
        headerHoverable: {
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        headerWithDivider: {
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-8daab9",
          $$css: !0
        },
        headerClickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        inset12: {
          kpe85a: "ui-1jkygx",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        }
      };
    }
  });
import { jsx as hlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as plS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mlS(t) {
  const e = plS(3),
    {
      children: n
    } = t;
  fHt("TranscriptCard.HeaderContent");
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-4jlmx6 ui-l56j7k ui-137clkk ui-dpxx8g"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = hlS("div", {
    className: r.className,
    "data-component": "transcript-card-header-content",
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
var flS = L({
  "TranscriptCardHeaderContent.js"() {
    "use strict";

    E(), S0t();
  }
});
import { jsx as glS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _lS(t) {
  const e = vlS(7),
    {
      children: n,
      lineClamp: i
    } = t,
    r = i === void 0 ? 1 : i;
  fHt("TranscriptCard.HeaderDescription");
  const s = r === 2 ? VCa.clamp2 : null;
  let o;
  e[0] !== s ? (o = [VCa.root, s], e[0] = s, e[1] = o) : o = e[1];
  const a = r === 1 ? !0 : void 0;
  let l;
  return e[2] !== n || e[3] !== r || e[4] !== o || e[5] !== a ? (l = glS(Jt, {
    as: "span",
    color: "tertiary",
    "data-component": "transcript-card-header-description",
    "data-line-clamp": r,
    rootStyle: o,
    size: "md",
    truncate: a,
    weight: "regular",
    children: n
  }), e[2] = n, e[3] = r, e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
var VCa,
  blS = L({
    "TranscriptCardHeaderDescription.js"() {
      "use strict";

      E(), Ob(), S0t(), VCa = {
        root: {
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        clamp2: {
          k1xSpc: "ui-104kibb",
          kJFfOR: "ui-1h7i4cw",
          kgKLqz: "ui-1ua5tub",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        }
      };
    }
  });
import { jsx as nop } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ylS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SlS(t) {
  return [jvi.button, t ? jvi.buttonOpen : null];
}
function klS(t) {
  const e = ylS(13),
    {
      expanded: n,
      onClick: i,
      label: r
    } = t;
  fHt("TranscriptCard.HeaderExpand");
  let s;
  e[0] !== n ? (s = yn(SlS(n)), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i ? (a = h => {
    h.stopPropagation(), i(), h.detail > 0 && h.currentTarget.blur();
  }, e[2] = i, e[3] = a) : a = e[3];
  const l = a,
    c = n ? jvi.chevronOpen : null;
  let u;
  e[4] !== c ? (u = nop($t, {
    "aria-hidden": !0,
    name: "chevron-right",
    rootStyle: [jvi.chevron, c],
    size: 10
  }), e[4] = c, e[5] = u) : u = e[5];
  let d;
  return e[6] !== o.className || e[7] !== o.style || e[8] !== n || e[9] !== l || e[10] !== r || e[11] !== u ? (d = nop("button", {
    type: "button",
    "aria-expanded": n,
    "aria-label": r,
    className: o.className,
    "data-component": "transcript-card-header-expand",
    style: o.style,
    onClick: l,
    children: u
  }), e[6] = o.className, e[7] = o.style, e[8] = n, e[9] = l, e[10] = r, e[11] = u, e[12] = d) : d = e[12], d;
}
var jvi,
  wlS = L({
    "TranscriptCardHeaderExpand.js"() {
      "use strict";

      E(), Za(), S0t(), xd(), jvi = {
        button: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMwMTN: "ui-1lbmi28",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          kSiTet: "ui-g01cxk ui-1o7uuvo ui-25t5g8 ui-15aqy90",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        buttonOpen: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        chevron: {
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        chevronOpen: {
          k3aq6I: "ui-1iffjtl",
          $$css: !0
        }
      };
    }
  });
import { jsx as ClS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ElS(t) {
  const e = TlS(7),
    {
      children: n,
      color: i
    } = t,
    r = i === void 0 ? "tertiary" : i;
  fHt("TranscriptCard.HeaderIcon");
  let s;
  e[0] !== r ? (s = yn(f8r.root, r === "primary" ? f8r.primary : r === "secondary" ? f8r.secondary : null), e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  return e[2] !== o.className || e[3] !== o.style || e[4] !== n || e[5] !== r ? (a = ClS("span", {
    className: o.className,
    "data-component": "transcript-card-header-icon",
    "data-color": r,
    style: o.style,
    children: n
  }), e[2] = o.className, e[3] = o.style, e[4] = n, e[5] = r, e[6] = a) : a = e[6], a;
}
var f8r,
  IlS = L({
    "TranscriptCardHeaderIcon.js"() {
      "use strict";

      E(), Za(), S0t(), f8r = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        primary: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        }
      };
    }
  });
import { jsx as xlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RlS(t) {
  const e = AlS(3),
    {
      children: n
    } = t;
  fHt("TranscriptCard.HeaderLeading");
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-4jlmx6"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = xlS("div", {
    className: r.className,
    "data-component": "transcript-card-header-leading",
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
var PlS = L({
  "TranscriptCardHeaderLeading.js"() {
    "use strict";

    E(), S0t();
  }
});
import { jsx as iop } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DlS(t) {
  const e = MlS(16),
    {
      children: n,
      tone: i,
      truncate: r,
      title: s
    } = t,
    o = i === void 0 ? "secondary" : i,
    a = r === void 0 ? !0 : r;
  fHt("TranscriptCard.HeaderTitle");
  const l = t.shimmer === !0,
    c = s ?? (a && typeof n == "string" ? n : void 0),
    u = o === "primary" ? "primary" : "secondary",
    d = l || void 0,
    h = a || void 0,
    p = a ? g8r.truncateClamp : null;
  let f;
  e[0] !== p ? (f = [g8r.root, g8r.railLineHeight, p], e[0] = p, e[1] = f) : f = e[1];
  const g = o === "primary" ? "medium" : "regular";
  let _;
  e[2] !== n || e[3] !== t.children || e[4] !== t.shimmer || e[5] !== o ? (_ = t.shimmer === !0 ? iop(tGe, {
    color: o,
    children: t.children
  }) : n, e[2] = n, e[3] = t.children, e[4] = t.shimmer, e[5] = o, e[6] = _) : _ = e[6];
  let b;
  return e[7] !== c || e[8] !== u || e[9] !== d || e[10] !== h || e[11] !== f || e[12] !== g || e[13] !== _ || e[14] !== o ? (b = iop(Jt, {
    as: "span",
    color: u,
    "data-component": "transcript-card-header-title",
    "data-shimmer": d,
    "data-tone": o,
    "data-truncate": h,
    rootStyle: f,
    size: "md",
    title: c,
    weight: g,
    children: _
  }), e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = f, e[12] = g, e[13] = _, e[14] = o, e[15] = b) : b = e[15], b;
}
var g8r,
  NlS = L({
    "TranscriptCardHeaderTitle.js"() {
      "use strict";

      E(), Ob(), Hrt(), S0t(), g8r = {
        root: {
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        },
        railLineHeight: {
          kLWn49: "ui-1ejo4ks",
          $$css: !0
        },
        truncateClamp: {
          k1xSpc: "ui-104kibb",
          kgKLqz: "ui-1ua5tub",
          kJFfOR: "ui-h0615m",
          kdZRtv: "ui-1qxw02l",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
import { jsx as LlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FlS(t) {
  const e = OlS(3),
    {
      children: n
    } = t;
  fHt("TranscriptCard.HeaderTrailing");
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-2lah0s ui-pkkfsy ui-1a6rlst"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = LlS("div", {
    className: r.className,
    "data-component": "transcript-card-header-trailing",
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
var BlS = L({
  "TranscriptCardHeaderTrailing.js"() {
    "use strict";

    E(), S0t();
  }
});
import { jsx as UlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $lS(t) {
  const e = jlS(7),
    {
      children: n,
      rootStyle: i
    } = t,
    {
      layout: r
    } = mHt("TranscriptCard.Media");
  let s;
  e[0] !== r || e[1] !== i ? (s = yn(KCa.media, r === "row" ? KCa.mediaRow : null, i), e[0] = r, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== o.className || e[4] !== o.style || e[5] !== n ? (a = UlS("div", {
    className: o.className,
    "data-component": "transcript-card-media",
    style: o.style,
    children: n
  }), e[3] = o.className, e[4] = o.style, e[5] = n, e[6] = a) : a = e[6], a;
}
var KCa,
  HlS = L({
    "TranscriptCardMedia.js"() {
      "use strict";

      E(), Za(), y0t(), KCa = {
        media: {
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kVQacm: "ui-b3r6kr",
          kSGwAc: "ui-kh2ocl",
          $$css: !0
        },
        mediaRow: {
          kIxVMA: "ui-1dcy8l4",
          kqGeR4: "ui-3n1r3t ui-1x2oorf",
          ksF3WI: "ui-1a2w583 ui-d123z",
          kYm2EN: "ui-jppbhk",
          $$css: !0
        }
      };
    }
  });
import { jsx as rop } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sop({
  interactive: t = !1,
  connectedAbove: e = !1,
  connectedBelow: n = !1,
  hug: i = !1,
  filled: r = !1
} = {}) {
  return yr({
    rootClass: "ui-agent-transcript-human-bubble",
    stylexStyles: [r ? $7r({
      connectedAbove: e,
      connectedBelow: n,
      interactive: t
    }) : [Rne.bubble, Rne.bubbleRadius, t && Rne.bubbleInteractive, e && Rne.bubbleConnectedAbove, n && Rne.bubbleConnectedBelow], Rne.bubbleLayout, i && Rne.bubbleHug]
  });
}
function oop({
  interactive: t = !1,
  connectedAbove: e = !1,
  connectedBelow: n = !1,
  hug: i = !1
} = {}) {
  return [Rne.bubble, Rne.bubbleRadius, t && Rne.bubbleInteractive, e && Rne.bubbleConnectedAbove, n && Rne.bubbleConnectedBelow, i && Rne.bubbleHug];
}
function GlS({
  connectedAbove: t = !1,
  connectedBelow: e = !1
} = {}) {
  return [Rne.bubbleRadius, t && Rne.bubbleConnectedAbove, e && Rne.bubbleConnectedBelow];
}
function aop(t) {
  const e = WlS(9),
    {
      children: n,
      interactive: i,
      connectedAbove: r,
      connectedBelow: s,
      hug: o
    } = t,
    a = i === void 0 ? !1 : i,
    l = r === void 0 ? !1 : r,
    c = s === void 0 ? !1 : s,
    u = o === void 0 ? !1 : o,
    d = l ? "" : void 0,
    h = c ? "" : void 0,
    p = u ? "" : void 0;
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4"
    },
    8: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7"
    },
    4: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-y7i79c"
    },
    12: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c"
    },
    2: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-1talola"
    },
    10: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-1talola"
    },
    6: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-y7i79c ui-1talola"
    },
    14: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-1talola"
    },
    1: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    9: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    5: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-y7i79c ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    13: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    3: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    11: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    7: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-y7i79c ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    15: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    }
  }, e[0] = f) : f = e[0];
  const g = f[!!a << 3 | !!l << 2 | !!c << 1 | !!u << 0];
  let _;
  e[1] !== n ? (_ = rop("div", {
    className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-9f619 ui-h8yej3 ui-13ly8rp ui-1xlntvz ui-1o7kk3e ui-1jkygx ui-n99oxs ui-1bcdmom",
    children: n
  }), e[1] = n, e[2] = _) : _ = e[2];
  let b;
  return e[3] !== _ || e[4] !== d || e[5] !== h || e[6] !== p || e[7] !== g ? (b = rop("div", {
    "data-agent-transcript-human-bubble": "",
    "data-connected-above": d,
    "data-connected-below": h,
    "data-hug": p,
    ...g,
    children: _
  }), e[3] = _, e[4] = d, e[5] = h, e[6] = p, e[7] = g, e[8] = b) : b = e[8], b;
}
var Rne,
  v8r = L({
    "AgentTranscriptHumanBubble.js"() {
      "use strict";

      E(), brp(), Zu(), Rne = {
        bubble: {
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-t7fyls",
          kEafiO: "ui-uozvy8",
          kPef9Z: "ui-13fuv20",
          kWqL5O: "ui-byklpi",
          kSWEuD: "ui-32b0ac",
          kt9PQ7: "ui-vvgp0w",
          kfdmCh: "ui-1q0q8m5",
          kZ1KPB: "ui-14p79jd",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-qz0629 ui-1l23nh7",
          kWkggS: "ui-14n70vg",
          kGVxlE: "ui-1qu05p9",
          k6WDB: "ui-gv0goc",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        bubbleLayout: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-h8yej3",
          kSGwAc: "ui-pvyfi4",
          $$css: !0
        },
        bubbleInteractive: {
          kVAM5u: "ui-qz0629 ui-1g5a2ak ui-1l23nh7",
          $$css: !0
        },
        bubbleRadius: {
          kaIpWk: "ui-6iuazf",
          $$css: !0
        },
        bubbleConnectedAbove: {
          ksF3WI: "ui-y7i79c",
          $$css: !0
        },
        bubbleConnectedBelow: {
          kYm2EN: "ui-1talola",
          $$css: !0
        },
        bubbleHug: {
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-pkkfsy",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-13ly8rp",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kpe85a: "ui-1jkygx",
          kGuDYH: "ui-n99oxs",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        }
      };
    }
  });
import { jsx as YCa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zlS(t) {
  const e = qlS(30),
    {
      children: n,
      outdent: i,
      layout: r,
      width: s,
      surface: o,
      rootStyle: a,
      onClick: l,
      ariaLabel: c,
      title: u,
      dataTestId: d,
      dataAttributes: h
    } = t,
    p = i === void 0 ? !0 : i,
    f = r === void 0 ? "stack" : r,
    g = s === void 0 ? "fill" : s,
    _ = o === void 0 ? "card" : o;
  let b;
  e[0] !== f ? (b = {
    layout: f
  }, e[0] = f, e[1] = b) : b = e[1];
  const y = b,
    S = l !== void 0,
    k = _ === "bubble",
    w = k && p && g === "fill";
  let T;
  e[2] !== w || e[3] !== k || e[4] !== S || e[5] !== f || e[6] !== p || e[7] !== a || e[8] !== g ? (T = yn(qrt.root, k ? oop() : null, p ? qrt.rootOutdent : null, f === "row" ? qrt.rootRow : qrt.rootStack, g === "hug" ? qrt.rootHug : qrt.rootFill, w ? qrt.rootFillOutdent : null, S ? qrt.rootButton : null, a), e[2] = w, e[3] = k, e[4] = S, e[5] = f, e[6] = p, e[7] = a, e[8] = g, e[9] = T) : T = e[9];
  const I = T;
  let A;
  if (e[10] !== h) {
    if (A = {}, h) for (const [U, j] of Object.entries(h)) j !== void 0 && (A[U] = j);
    e[10] = h, e[11] = A;
  } else A = e[11];
  let P;
  e[12] !== I.className || e[13] !== I.style || e[14] !== d || e[15] !== A || e[16] !== f || e[17] !== _ || e[18] !== u || e[19] !== g ? (P = {
    className: I.className,
    "data-component": "transcript-card-root",
    "data-layout": f,
    "data-width": g,
    "data-surface": _,
    "data-testid": d,
    style: I.style,
    title: u,
    ...A
  }, e[12] = I.className, e[13] = I.style, e[14] = d, e[15] = A, e[16] = f, e[17] = _, e[18] = u, e[19] = g, e[20] = P) : P = e[20];
  const M = P;
  let N;
  e[21] !== c || e[22] !== n || e[23] !== S || e[24] !== l || e[25] !== M ? (N = S ? YCa("button", {
    type: "button",
    "aria-label": c,
    onClick: l,
    ...M,
    children: n
  }) : YCa("div", {
    ...M,
    children: n
  }), e[21] = c, e[22] = n, e[23] = S, e[24] = l, e[25] = M, e[26] = N) : N = e[26];
  let O;
  return e[27] !== y || e[28] !== N ? (O = YCa(WCa.Provider, {
    value: y,
    children: N
  }), e[27] = y, e[28] = N, e[29] = O) : O = e[29], O;
}
var qrt,
  VlS = L({
    "TranscriptCardRoot.js"() {
      "use strict";

      E(), Za(), v8r(), y0t(), qrt = {
        root: {
          kWkggS: "ui-m93sqd",
          kaIpWk: "ui-1pkpdue",
          kVQacm: "ui-b3r6kr",
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          kZKoxP: "ui-g7h5cd",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-1rbfygt",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        },
        rootOutdent: {
          kUOVxO: "ui-aw8jom",
          $$css: !0
        },
        rootStack: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rootRow: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kwnvtZ: "ui-ozqiw3 ui-sqi3y8",
          k7Eaqz: "ui-euugli",
          k9g6sI: "ui-12h1iku",
          $$css: !0
        },
        rootFill: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        rootFillOutdent: {
          kzqmXN: "ui-1ytpl1m",
          $$css: !0
        },
        rootHug: {
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        rootButton: {
          kysU6D: "ui-jyslct",
          kkrTdU: "ui-1ypdohk",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kqGvvJ: "ui-10im51j",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1hl8ikr",
          kWkggS: "ui-m93sqd ui-1iuyybk ui-1rbbimo",
          $$css: !0
        }
      };
    }
  });
import { jsx as XCa, jsxs as KlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as YlS } from "./react-runtime/react/esm-compiler-runtime-production.js";