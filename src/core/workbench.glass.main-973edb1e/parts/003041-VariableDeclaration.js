var IR_,
  xR_,
  C$i,
  OMt,
  U7s,
  AR_,
  RR_,
  PR_,
  dTc,
  hTc,
  jnT = L({
    "color-reference-data.js"() {
      "use strict";

      E(), Rt(), IR_ = [{
        label: "Background",
        name: "--cursor-control-disabled-background"
      }, {
        label: "Foreground",
        name: "--cursor-control-disabled-foreground"
      }, {
        label: "Border",
        name: "--cursor-control-disabled-border"
      }], xR_ = {
        id: "neutral",
        label: "Neutral",
        text: {
          primary: "--cursor-text-primary",
          secondary: "--cursor-text-secondary",
          tertiary: "--cursor-text-tertiary",
          quaternary: "--cursor-text-quaternary"
        },
        icon: {
          primary: "--cursor-icon-primary",
          secondary: "--cursor-icon-secondary",
          tertiary: "--cursor-icon-tertiary",
          quaternary: "--cursor-icon-quaternary"
        },
        stroke: {
          primary: "--cursor-stroke-primary",
          secondary: "--cursor-stroke-secondary",
          tertiary: "--cursor-stroke-tertiary",
          quaternary: "--cursor-stroke-quaternary"
        },
        bg: {
          primary: "--cursor-bg-primary",
          secondary: "--cursor-bg-secondary",
          tertiary: "--cursor-bg-tertiary",
          quaternary: "--cursor-bg-quaternary",
          quinary: "--cursor-bg-quinary"
        },
        iconColor: "primary",
        iconName: "circle"
      }, C$i = [LMt("red", "Red", "x-circle"), LMt("orange", "Orange", "warning"), LMt("yellow", "Yellow", "lightbulb"), LMt("green", "Green", "check-circle"), LMt("cyan", "Cyan", "info"), LMt("blue", "Blue", "link"), LMt("purple", "Purple", "sparkle"), LMt("magenta", "Magenta", "star")], OMt = [B7s("added", "Added"), B7s("modified", "Modified"), B7s("removed", "Removed"), B7s("untracked", "Untracked")], U7s = {
        language: "typescript",
        original: `import { legacyPalette } from "./legacy-palette";

export function paint(surface: Surface): string {
  const tokens = legacyPalette(surface);
  return tokens.foreground;
}

export function applyTheme(root: HTMLElement): void {
  root.style.color = paint("legacy");
  root.dataset.theme = "legacy";
}
`,
        modified: `import { nextPalette } from "./next-palette";

export function paint(surface: Surface): string {
  const tokens = nextPalette(surface);
  return tokens.text.primary;
}

export function applyTheme(root: HTMLElement): void {
  root.style.color = paint("next");
  root.dataset.theme = "next";
}
`
      }, AR_ = [{
        id: "src",
        rows: [{
          kind: "folder",
          label: "src",
          depth: 0
        }, {
          kind: "file",
          label: "App.tsx",
          depth: 1
        }, {
          kind: "file",
          label: "index.ts",
          depth: 1
        }, {
          kind: "file",
          label: "main.js",
          depth: 1
        }, {
          kind: "file",
          label: "styles.css",
          depth: 1
        }, {
          kind: "file",
          label: "index.html",
          depth: 1
        }, {
          kind: "file",
          label: "main.py",
          depth: 1
        }, {
          kind: "file",
          label: "server.go",
          depth: 1
        }, {
          kind: "file",
          label: "lib.rs",
          depth: 1
        }, {
          kind: "file",
          label: "App.swift",
          depth: 1
        }, {
          kind: "file",
          label: "Main.java",
          depth: 1
        }, {
          kind: "file",
          label: "script.sh",
          depth: 1
        }, {
          kind: "file",
          label: "View.vue",
          depth: 1
        }, {
          kind: "file",
          label: "Widget.svelte",
          depth: 1
        }, {
          kind: "file",
          label: "index.php",
          depth: 1
        }]
      }, {
        id: "config",
        rows: [{
          kind: "folder",
          label: "config",
          depth: 0
        }, {
          kind: "file",
          label: "package.json",
          depth: 1
        }, {
          kind: "file",
          label: "Dockerfile",
          depth: 1
        }, {
          kind: "file",
          label: "Makefile",
          depth: 1
        }, {
          kind: "file",
          label: "BUILD.bazel",
          depth: 1
        }, {
          kind: "file",
          label: "main.tf",
          depth: 1
        }, {
          kind: "file",
          label: "schema.graphql",
          depth: 1
        }, {
          kind: "file",
          label: "styles.scss",
          depth: 1
        }, {
          kind: "file",
          label: "header.h",
          depth: 1
        }, {
          kind: "file",
          label: "README.md",
          depth: 1
        }, {
          kind: "file",
          label: "theme.plan.md",
          depth: 1
        }, {
          kind: "file",
          label: "data.csv",
          depth: 1
        }, {
          kind: "file",
          label: "favicon.ico",
          depth: 1
        }, {
          kind: "file",
          label: ".env",
          depth: 1
        }, {
          kind: "file",
          label: ".gitignore",
          depth: 1
        }, {
          kind: "file",
          label: "notes.pdf",
          depth: 1
        }]
      }], RR_ = [{
        kind: "folder",
        label: "stylex"
      }, {
        kind: "file",
        label: "tokens.ts",
        additions: 30
      }, {
        kind: "folder",
        label: "tokens"
      }, {
        kind: "file",
        label: "index.ts",
        state: OMt[0],
        additions: 18
      }, {
        kind: "file",
        label: "palette.ts",
        state: OMt[0],
        additions: 130
      }, {
        kind: "file",
        label: "new-colors.ts",
        state: OMt[1],
        additions: 519
      }, {
        kind: "file",
        label: "evaluate.ts",
        state: OMt[0],
        additions: 16
      }, {
        kind: "file",
        label: "schema.ts",
        state: OMt[1],
        additions: 45,
        deletions: 1
      }, {
        kind: "file",
        label: "legacy-palette.ts",
        state: OMt[2],
        deletions: 84
      }, {
        kind: "file",
        label: "scratch.ts",
        state: OMt[3],
        additions: 7
      }], PR_ = [{
        label: "black",
        normal: "--cursor-terminal-ansi-black",
        bright: "--cursor-terminal-ansi-bright-black"
      }, {
        label: "red",
        normal: "--cursor-terminal-ansi-red",
        bright: "--cursor-terminal-ansi-bright-red"
      }, {
        label: "green",
        normal: "--cursor-terminal-ansi-green",
        bright: "--cursor-terminal-ansi-bright-green"
      }, {
        label: "yellow",
        normal: "--cursor-terminal-ansi-yellow",
        bright: "--cursor-terminal-ansi-bright-yellow"
      }, {
        label: "blue",
        normal: "--cursor-terminal-ansi-blue",
        bright: "--cursor-terminal-ansi-bright-blue"
      }, {
        label: "magenta",
        normal: "--cursor-terminal-ansi-magenta",
        bright: "--cursor-terminal-ansi-bright-magenta"
      }, {
        label: "cyan",
        normal: "--cursor-terminal-ansi-cyan",
        bright: "--cursor-terminal-ansi-bright-cyan"
      }, {
        label: "white",
        normal: "--cursor-terminal-ansi-white",
        bright: "--cursor-terminal-ansi-bright-white"
      }], dTc = ["primary", "secondary", "outline", "ghost", "text"], hTc = [{
        label: "Accent",
        tone: "accent",
        icon: "sparkle"
      }, {
        label: "Mono",
        tone: "monochrome",
        icon: "circle"
      }, {
        label: "Success",
        tone: "success",
        icon: "check"
      }, {
        label: "Warning",
        tone: "warning",
        icon: "warning"
      }, {
        label: "Danger",
        tone: "danger",
        icon: "trash"
      }, {
        label: "Secondary",
        tone: "secondary",
        icon: "circle"
      }, {
        label: "Tertiary",
        tone: "tertiary",
        icon: "circle"
      }];
    }
  });
import { c as xee } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as pTc } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wy, jsxs as LEe, Fragment as $nT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R7e(t) {
  return `var(${t})`;
}
function MR_(t) {
  return `This is ${t} text`;
}
function j7s(t) {
  const e = xee(18),
    {
      rows: n,
      columns: i,
      token: r,
      render: s
    } = t,
    o = n === void 0 ? C$i : n;
  let a;
  e[0] !== i.length ? (a = Ma(P7e.hueGrid(i.length)), e[0] = i.length, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = Wy("span", {}), e[2] = l) : l = e[2];
  let c;
  e[3] !== i ? (c = i.map(HnT), e[3] = i, e[4] = c) : c = e[4];
  let u;
  if (e[5] !== i || e[6] !== s || e[7] !== o || e[8] !== r) {
    let h;
    e[10] !== i || e[11] !== s || e[12] !== r ? (h = p => LEe(pTc, {
      children: [Wy("span", {
        className: "glass-ni59qk glass-2lah0s glass-4b2ntj glass-1wm8ruf glass-spwq11",
        children: p.label
      }), i.map(f => Wy(pTc, {
        children: s(p, r(p, f))
      }, f))]
    }, p.id), e[10] = i, e[11] = s, e[12] = r, e[13] = h) : h = e[13], u = o.map(h), e[5] = i, e[6] = s, e[7] = o, e[8] = r, e[9] = u;
  } else u = e[9];
  let d;
  return e[14] !== a || e[15] !== c || e[16] !== u ? (d = LEe("div", {
    ...a,
    children: [l, c, u]
  }), e[14] = a, e[15] = c, e[16] = u, e[17] = d) : d = e[17], d;
}
function HnT(t) {
  return Wy("span", {
    className: "glass-4b2ntj glass-y5h43f glass-19ji09o glass-n80e1m",
    children: t
  }, t);
}
function WnT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(j7s, {
    rows: mTc,
    columns: wTn.text,
    token: qnT,
    render: GnT
  }), t[0] = e) : e = t[0], e;
}
function GnT(t, e) {
  return Wy("span", {
    ...Ma(P7e.sample(R7e(e))),
    children: MR_(t.label.toLowerCase())
  });
}
function qnT(t, e) {
  return t.text[e];
}
function znT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(j7s, {
    rows: mTc,
    columns: wTn.icon,
    token: KnT,
    render: VnT
  }), t[0] = e) : e = t[0], e;
}
function VnT(t, e) {
  return Wy("span", {
    ...Ma(P7e.sample(R7e(e))),
    children: Wy($t, {
      name: t.iconName,
      size: "base"
    })
  });
}
function KnT(t, e) {
  return t.icon[e];
}
function YnT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(j7s, {
    columns: wTn.bg,
    token: QnT,
    render: XnT
  }), t[0] = e) : e = t[0], e;
}
function XnT(t, e) {
  return Wy("div", {
    ...Ma(P7e.fill(R7e(e)))
  });
}
function QnT(t, e) {
  return t.bg[e];
}
function ZnT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(j7s, {
    columns: wTn.stroke,
    token: eiT,
    render: JnT
  }), t[0] = e) : e = t[0], e;
}
function JnT(t, e) {
  return Wy("div", {
    ...Ma(P7e.stroke(R7e(e)))
  });
}
function eiT(t, e) {
  return t.stroke[e];
}
function tiT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-rvj5dj glass-em2tbl glass-ehausa",
    children: C$i.map(niT)
  }), t[0] = e) : e = t[0], e;
}
function niT(t) {
  return Wy("div", {
    ...Ma(P7e.onFill(R7e(t.bg.secondary), R7e(t.text.primary))),
    children: MR_(t.label.toLowerCase())
  }, t.id);
}
function iiT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-rvj5dj glass-em2tbl glass-ehausa",
    children: C$i.map(riT)
  }), t[0] = e) : e = t[0], e;
}
function riT(t) {
  return Wy("div", {
    ...Ma(P7e.onFill(R7e(t.bg.secondary), R7e(t.icon.primary))),
    children: LEe("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
      children: [Wy($t, {
        name: t.iconName,
        color: t.iconColor,
        size: "base"
      }), Wy("span", {
        children: t.label
      })]
    })
  }, t.id);
}
function siT(t) {
  const e = t.kind === "folder";
  return {
    segments: [t.label],
    path: e ? `${t.label}/` : t.label,
    children: e ? [] : void 0,
    ignored: !1
  };
}
function oiT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-rvj5dj glass-1o61qjw glass-1jlwbde glass-euugli",
    children: AR_.map(aiT)
  }), t[0] = e) : e = t[0], e;
}
function aiT(t) {
  return Wy("div", {
    className: "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-h8yej3 glass-euugli glass-27kpxv glass-12ffz05 glass-mpze1h glass-1043rbw glass-qju7qh",
    children: t.rows.map(e => Wy(eWt, {
      treeId: `color-reference-file-icons-${t.id}`,
      node: siT(e),
      status: void 0,
      ignored: !1,
      depth: e.depth,
      isOpen: e.kind === "folder",
      folderIconVariant: "folder",
      fileIconVariant: "cursor-mixed",
      selectable: !1,
      pathLabelTooltip: "native",
      tone: "muted",
      rowHeightPx: m3e.rowHeightPx
    }, `${t.id}-${e.label}`))
  }, t.id);
}
function DR_(t) {
  const e = xee(9),
    {
      tones: n,
      kind: i
    } = t;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Wy("span", {}), s = dTc.map(liT), e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  if (e[2] !== i || e[3] !== n) {
    let l;
    e[5] !== i ? (l = c => Wy(ciT, {
      tone: c,
      kind: i
    }, c.tone), e[5] = i, e[6] = l) : l = e[6], o = n.map(l), e[2] = i, e[3] = n, e[4] = o;
  } else o = e[4];
  let a;
  return e[7] !== o ? (a = LEe("div", {
    className: "glass-rvj5dj glass-10utj8b glass-vptqrk glass-bldk9i glass-6s0dn4",
    children: [r, s, o]
  }), e[7] = o, e[8] = a) : a = e[8], a;
}
function liT(t) {
  return Wy("span", {
    className: "glass-4b2ntj glass-y5h43f glass-19ji09o",
    children: t
  }, t);
}
function ciT(t) {
  const e = xee(8),
    {
      tone: n,
      kind: i
    } = t;
  let r;
  e[0] !== n.label ? (r = Wy(Jt, {
    size: "sm",
    children: n.label
  }), e[0] = n.label, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== n ? (s = dTc.map(a => Wy(uiT, {
    tone: n,
    variant: a,
    kind: i
  }, a)), e[2] = i, e[3] = n, e[4] = s) : s = e[4];
  let o;
  return e[5] !== r || e[6] !== s ? (o = LEe($nT, {
    children: [r, s]
  }), e[5] = r, e[6] = s, e[7] = o) : o = e[7], o;
}
function uiT(t) {
  const e = xee(24),
    {
      tone: n,
      variant: i,
      kind: r
    } = t,
    s = `${n.label} ${i}`,
    o = r === "icon",
    a = xgh(n.tone) ? n.tone : void 0;
  if (!o && a === void 0) {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = Wy("span", {}), e[0] = c) : c = e[0], c;
  }
  if (i === "primary") {
    if (!Sia(n.tone)) {
      let u;
      return e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = Wy("span", {}), e[1] = u) : u = e[1], u;
    }
    let c;
    return e[2] !== s || e[3] !== o || e[4] !== n.icon || e[5] !== n.label || e[6] !== n.tone ? (c = o ? Wy(co, {
      variant: "primary",
      tone: n.tone,
      icon: n.icon,
      size: "lg",
      "aria-label": s
    }) : Wy(Fn, {
      variant: "primary",
      tone: n.tone,
      size: "lg",
      children: n.label
    }), e[2] = s, e[3] = o, e[4] = n.icon, e[5] = n.label, e[6] = n.tone, e[7] = c) : c = e[7], c;
  }
  if (i === "secondary") {
    let c;
    return e[8] !== s || e[9] !== a || e[10] !== o || e[11] !== n.icon || e[12] !== n.label || e[13] !== n.tone ? (c = o ? Wy(co, {
      variant: "secondary",
      tone: n.tone,
      icon: n.icon,
      size: "lg",
      "aria-label": s
    }) : Wy(Fn, {
      variant: "secondary",
      tone: a,
      size: "lg",
      children: n.label
    }), e[8] = s, e[9] = a, e[10] = o, e[11] = n.icon, e[12] = n.label, e[13] = n.tone, e[14] = c) : c = e[14], c;
  }
  if (!o) {
    let c;
    return e[15] !== a || e[16] !== n.label || e[17] !== i ? (c = Wy(Fn, {
      variant: i,
      tone: a,
      size: "lg",
      children: n.label
    }), e[15] = a, e[16] = n.label, e[17] = i, e[18] = c) : c = e[18], c;
  }
  let l;
  return e[19] !== s || e[20] !== n.icon || e[21] !== n.tone || e[22] !== i ? (l = i === "ghost" ? Wy(co, {
    variant: "ghost",
    tone: n.tone,
    icon: n.icon,
    size: "lg",
    "aria-label": s
  }) : Wy(co, {
    variant: i,
    tone: n.tone,
    icon: n.icon,
    size: "lg",
    "aria-label": s
  }), e[19] = s, e[20] = n.icon, e[21] = n.tone, e[22] = i, e[23] = l) : l = e[23], l;
}
function diT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(DR_, {
    tones: hTc,
    kind: "button"
  }), t[0] = e) : e = t[0], e;
}
function hiT() {
  const t = xee(4);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-1a02dak glass-1jlwbde",
    children: IR_.map(piT)
  }), t[0] = e) : e = t[0];
  let n, i;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = Wy(Fn, {
    disabled: !0,
    children: "Disabled"
  }), i = Wy(co, {
    disabled: !0,
    icon: "circle",
    "aria-label": "Disabled icon button"
  }), t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] === Symbol.for("react.memo_cache_sentinel") ? (r = LEe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
    children: [e, LEe("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-1a02dak glass-1jlwbde",
      children: [n, i, Wy(F1, {
        disabled: !0,
        defaultValue: "off",
        options: [{
          value: "off",
          label: "Disabled"
        }],
        "aria-label": "Disabled select"
      })]
    })]
  }), t[3] = r) : r = t[3], r;
}
function piT(t) {
  return LEe("span", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
    children: [Wy("span", {
      "aria-hidden": "true",
      ...Ma(P7e.swatch(R7e(t.name)))
    }), Wy(Jt, {
      size: "sm",
      color: "secondary",
      children: t.label
    })]
  }, t.name);
}
function miT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy(DR_, {
    tones: hTc,
    kind: "icon"
  }), t[0] = e) : e = t[0], e;
}
function fiT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = LEe("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-ehausa",
    children: [Wy(EB, {
      variant: "accent",
      children: "Accent"
    }), Wy(EB, {
      variant: "neutral",
      children: "Neutral"
    }), Wy(EB, {
      variant: "success",
      children: "Success"
    }), Wy(EB, {
      variant: "warn",
      children: "Warn"
    }), Wy(EB, {
      variant: "danger",
      children: "Danger"
    })]
  }), t[0] = e) : e = t[0], e;
}
function giT(t) {
  const e = t.kind === "folder",
    n = (t.additions ?? 0) > 0 || (t.deletions ?? 0) > 0;
  return {
    segments: [t.label],
    path: e ? `${t.label}/` : t.label,
    children: e ? [] : void 0,
    ignored: !1,
    status: t.state ? jR_[t.state.id] : void 0,
    diff: n ? {
      additions: t.additions ?? 0,
      deletions: t.deletions ?? 0
    } : void 0
  };
}
function viT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-h8yej3 glass-euugli glass-27kpxv glass-12ffz05 glass-mpze1h glass-1043rbw glass-qju7qh",
    children: RR_.map(_iT)
  }), t[0] = e) : e = t[0], e;
}
function _iT(t) {
  const e = giT(t);
  return Wy(eWt, {
    treeId: "color-reference-git-text",
    node: e,
    status: e.status,
    ignored: !1,
    depth: t.kind === "folder" ? 0 : 1,
    isOpen: t.kind === "folder",
    folderIconVariant: "folder",
    fileIconVariant: "cursor-mixed",
    selectable: !1,
    pathLabelTooltip: "native"
  }, t.label);
}
function biT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Wy("div", {
    className: "glass-h8yej3 glass-euugli glass-b3r6kr glass-1043rbw glass-mkeg23 glass-1y0btm7 glass-qz0629",
    children: Wy(Tgi, {
      coloredLineNumbers: !0,
      contextLines: 2,
      language: U7s.language,
      modified: U7s.modified,
      original: U7s.original,
      showLineNumbers: !0,
      sync: !1,
      wordWrap: !1
    })
  }), t[0] = e) : e = t[0], e;
}
function yiT() {
  const t = xee(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = LEe("div", {
    className: "glass-r8cghr glass-c6pemo glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-1043rbw glass-1n6jgo6 glass-rvj5dj glass-epujy2 glass-ehausa",
    children: [Wy("span", {
      className: "glass-4b2ntj glass-y5h43f glass-19ji09o glass-n80e1m",
      children: "ansi"
    }), Wy("span", {
      className: "glass-4b2ntj glass-y5h43f glass-19ji09o glass-n80e1m",
      children: "normal"
    }), Wy("span", {
      className: "glass-4b2ntj glass-y5h43f glass-19ji09o glass-n80e1m",
      children: "bright"
    }), PR_.map(SiT)]
  }), t[0] = e) : e = t[0], e;
}
function SiT(t) {
  return LEe(pTc, {
    children: [Wy("span", {
      children: t.label
    }), LEe("span", {
      ...Ma(P7e.ansi(R7e(t.normal))),
      children: ["$ cursor --", t.label]
    }), LEe("span", {
      ...Ma(P7e.ansi(R7e(t.bright))),
      children: [t.label, " ok"]
    })]
  }, t.label);
}
var NR_,
  LR_,
  OR_,
  FR_,
  BR_,
  UR_,
  P7e,
  mTc,
  jR_,
  kiT = L({
    "color-reference-sections.react.js"() {
      "use strict";

      E(), Rt(), nf(), fnn(), jnT(), NR_ = {
        k1xSpc: "glass-rvj5dj",
        kumcoG: "glass-qketvx",
        kOIVth: "glass-1jlwbde",
        kGNEyG: "glass-6s0dn4",
        $$css: !0
      }, LR_ = {
        kGuDYH: "glass-11wthnw",
        kLWn49: "glass-1ja60sm",
        k7Eaqz: "glass-euugli",
        $$css: !0
      }, OR_ = {
        kaIpWk: "glass-1043rbw",
        k8WAf4: "glass-12ffz05",
        kg3NbH: "glass-1m31zm8",
        kGuDYH: "glass-1wm8ruf",
        kLWn49: "glass-spwq11",
        k7Eaqz: "glass-euugli",
        $$css: !0
      }, FR_ = {
        kaIpWk: "glass-1043rbw",
        kZKoxP: "glass-1vqgdyp",
        k7Eaqz: "glass-euugli",
        $$css: !0
      }, BR_ = {
        kWkggS: "glass-1ua6jya",
        kaIpWk: "glass-1043rbw",
        ksu8eU: "glass-1y0btm7",
        kMzoRj: "glass-dh2fpr",
        kZKoxP: "glass-1vqgdyp",
        k7Eaqz: "glass-euugli",
        $$css: !0
      }, UR_ = {
        kVAM5u: "glass-qz0629",
        kaIpWk: "glass-1e1y6u3",
        ksu8eU: "glass-1y0btm7",
        kMzoRj: "glass-mkeg23",
        kZKoxP: "glass-1qx5ct2",
        kzqmXN: "glass-w4jnvo",
        $$css: !0
      }, P7e = {
        hueGrid: t => [NR_, {
          "--x-gridTemplateColumns": `80px repeat(${t}, minmax(0, 1fr))` != null ? `80px repeat(${t}, minmax(0, 1fr))` : void 0
        }],
        sample: t => [LR_, {
          kMwMTN: t != null ? "glass-14rh7hd" : t,
          $$css: !0
        }, {
          "--x-color": t ?? void 0
        }],
        onFill: (t, e) => [OR_, {
          kWkggS: t != null ? "glass-l8spv7" : t,
          kMwMTN: e != null ? "glass-14rh7hd" : e,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0,
          "--x-color": e ?? void 0
        }],
        ansi: t => [{
          kMwMTN: t != null ? "glass-14rh7hd" : t,
          $$css: !0
        }, {
          "--x-color": t ?? void 0
        }],
        fill: t => [FR_, {
          kWkggS: t != null ? "glass-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }],
        stroke: t => [BR_, {
          kVAM5u: t != null ? "glass-6w5c0t" : t,
          $$css: !0
        }, {
          "--x-borderColor": t ?? void 0
        }],
        swatch: t => [UR_, {
          kWkggS: t != null ? "glass-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }]
      }, mTc = [xR_, ...C$i], jR_ = {
        added: "added",
        modified: "modified",
        removed: "deleted",
        untracked: "untracked"
      };
    }
  }),
  $R_ = {};
fa($R_, {
  ColorReferenceTabContent: () => TiT
});
import { c as HR_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as qnn, jsxs as wiT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CiT(t) {
  const e = HR_(12),
    {
      section: n
    } = t,
    i = n.component,
    r = `color-reference-${n.id}`;
  let s;
  e[0] !== n.title ? (s = qnn(Jt, {
    as: "h2",
    size: "2xl",
    weight: "semibold",
    children: n.title
  }), e[0] = n.title, e[1] = s) : s = e[1];
  let o;
  e[2] !== n.description ? (o = n.description === void 0 ? null : qnn(Jt, {
    color: "secondary",
    children: n.description
  }), e[2] = n.description, e[3] = o) : o = e[3];
  let a;
  e[4] !== i ? (a = qnn(i, {}), e[4] = i, e[5] = a) : a = e[5];
  let l;
  return e[6] !== n.id || e[7] !== r || e[8] !== s || e[9] !== o || e[10] !== a ? (l = wiT("section", {
    id: r,
    "data-color-reference-section": n.id,
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-qh0jwu",
    children: [s, o, a]
  }), e[6] = n.id, e[7] = r, e[8] = s, e[9] = o, e[10] = a, e[11] = l) : l = e[11], l;
}
function TiT(t) {
  const e = HR_(1);
  let n;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = qnn("div", {
    "data-component": "glass-color-reference",
    className: "glass-h8yej3 glass-5yr21d glass-euugli glass-78zum5 glass-1wd3ewq glass-1ua6jya",
    children: qnn(Uf, {
      rootStyle: GR_.scroll,
      children: qnn("div", {
        className: "glass-78zum5 glass-dt5ytf glass-14yqi7a glass-104f9w2 glass-vueqy4 glass-ua5tci glass-djr0qj",
        children: WR_.map(EiT)
      })
    })
  }), e[0] = n) : n = e[0], n;
}
function EiT(t) {
  return qnn(CiT, {
    section: t
  }, t.id);
}
var WR_,
  GR_,
  IiT = L({
    "color-reference-tab-content.react.js"() {
      "use strict";

      E(), Rt(), kiT(), WR_ = [{
        id: "text",
        title: "Text",
        component: WnT
      }, {
        id: "text-on-fill",
        title: "Text on Fill",
        component: tiT
      }, {
        id: "icons",
        title: "Icons",
        component: znT
      }, {
        id: "icons-on-fill",
        title: "Icons on Fill",
        component: iiT
      }, {
        id: "file-icons",
        title: "File Icons",
        component: oiT
      }, {
        id: "backgrounds",
        title: "Backgrounds",
        component: YnT
      }, {
        id: "strokes",
        title: "Strokes",
        component: ZnT
      }, {
        id: "disabled",
        title: "Disabled",
        description: "Neutral disabled paint from the three control tokens. Button, IconButton, and Select read the same rule.",
        component: hiT
      }, {
        id: "buttons",
        title: "Buttons",
        component: diT
      }, {
        id: "icon-buttons",
        title: "IconButtons",
        component: miT
      }, {
        id: "badges",
        title: "Badges",
        component: fiT
      }, {
        id: "git-status",
        title: "Git Status",
        description: "File name tint and badge by VCS status. Read by file trees, diff headers, and pills.",
        component: viT
      }, {
        id: "git-fills",
        title: "Git Fills",
        description: "Diff line and word fills, gutter tints, and accent strips, rendered by the product diff.",
        component: biT
      }, {
        id: "terminal",
        title: "Terminal",
        component: yiT
      }], GR_ = {
        scroll: {
          kzQI83: "glass-1iyjqo2",
          k7Eaqz: "glass-euugli",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        }
      };
    }
  }),
  fTc,
  gTc,
  qR_,
  zR_ = L({
    "glass-plan-caching-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), fTc = Qn("glassPlanCachingService"), gTc = class gpy extends at {
        constructor() {
          super(...arguments), this._latestPlanByAgentId = new Map(), this._onDidChangeLatestPlan = this._register(new Ze()), this.onDidChangeLatestPlan = this._onDidChangeLatestPlan.event;
        }
        getLatestPlan(e) {
          return e ? this._latestPlanByAgentId.get(e) ?? null : null;
        }
        setLatestPlan(e, n) {
          if ((this._latestPlanByAgentId.get(e) ?? null) === n) {
            n !== null && this._markAgentAsRecentlyUsed(e, n);
            return;
          }
          const r = [];
          n === null ? this._latestPlanByAgentId.delete(e) : (this._markAgentAsRecentlyUsed(e, n), r.push(...this._trimOldestPlans())), this._onDidChangeLatestPlan.fire(e);
          for (const s of r) this._onDidChangeLatestPlan.fire(s);
        }
        _markAgentAsRecentlyUsed(e, n) {
          this._latestPlanByAgentId.has(e) && this._latestPlanByAgentId.delete(e), this._latestPlanByAgentId.set(e, n);
        }
        _trimOldestPlans() {
          const e = [];
          for (; this._latestPlanByAgentId.size > gpy.MAX_CACHED_AGENTS;) {
            const n = this._latestPlanByAgentId.keys().next().value;
            if (!n) break;
            this._latestPlanByAgentId.delete(n), e.push(n);
          }
          return e;
        }
      }, gTc.MAX_CACHED_AGENTS = 32, qR_ = gTc, Cn(fTc, qR_, 1);
    }
  });
import { c as xiT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as vTc, useEffect as _Tc, useMemo as AiT, useRef as VR_, useState as KR_, useSyncExternalStore as RiT } from "./react-runtime/react/esm-index-production.js";
function PiT(t, e) {
  return e ? {
    kind: "resolved",
    plan: t
  } : {
    kind: "loading"
  };
}
function T$i(t) {
  const e = t.data.capabilities?.find(n => n.type === lo.TOOL_FORMER);
  if (e instanceof GOn) return e;
}
function bTc(t) {
  const e = Qe(fTc),
    n = t?.header.id,
    i = vTc(f => {
      const g = e.onDidChangeLatestPlan(_ => {
        _ === n && f();
      });
      return () => g.dispose();
    }, [n, e]),
    r = vTc(() => e.getLatestPlan(n), [n, e]),
    s = RiT(i, r),
    [o, a] = KR_(() => ({
      agentId: n,
      loaded: !1
    })),
    l = o.agentId === n;
  l || a({
    agentId: n,
    loaded: !1
  });
  const c = VR_(0),
    u = vTc(async () => {
      const f = ++c.current;
      if (!(!n || !t)) try {
        const g = await t.getLatestPlan();
        if (f !== c.current) return;
        e.setLatestPlan(n, g ?? null), a({
          agentId: n,
          loaded: !0
        });
      } catch {
        f === c.current && (e.setLatestPlan(n, null), a({
          agentId: n,
          loaded: !0
        }));
      }
    }, [n, t, e]);
  _Tc(() => {
    u();
  }, [u]), _Tc(() => {
    if (!t || !n) return;
    const f = t.onDidPlanChange(() => {
      u();
    });
    return () => f.dispose();
  }, [n, t, u]);
  const {
      buildStatus: d,
      isStreaming: h
    } = YR_(t, s?.planId ?? null),
    p = AiT(() => PiT(s, l && o.loaded), [l, s, o.loaded]);
  return {
    latestPlan: s,
    latestPlanResolution: p,
    buildStatus: d,
    isStreaming: h
  };
}
function YR_(t, e) {
  const n = xiT(15),
    i = s6(t, Oc.Files),
    r = t?.header.id,
    s = t?.composerDataHandle;
  let o;
  n[0] !== e ? (o = y => {
    if (!y || !e || y.data.status !== "generating") return !1;
    const S = y.data.fullConversationHeadersOnly,
      k = S[S.length - 1]?.bubbleId;
    if (!k) return !1;
    const T = T$i(y)?.getBubbleData(k);
    return !T || T.tool !== St.CREATE_PLAN || T.status !== "loading" ? !1 : T.additionalData?.planId === e;
  }, n[0] = e, n[1] = o) : o = n[1];
  const a = zl(s, o);
  let l;
  n[2] !== r || n[3] !== e ? (l = () => ({
    agentId: r,
    planId: e,
    requestId: null,
    status: JI.NONE
  }), n[2] = r, n[3] = e, n[4] = l) : l = n[4];
  const [c, u] = KR_(l),
    d = VR_(0),
    h = c.agentId === r && c.planId === e,
    p = !!(t && e && i);
  h ? !p && (c.requestId !== null || c.status !== JI.NONE) && u(y => y.agentId !== r || y.planId !== e || y.requestId === null && y.status === JI.NONE ? y : {
    ...y,
    requestId: null,
    status: JI.NONE
  }) : u(y => y.agentId === r && y.planId === e ? y : {
    agentId: r,
    planId: e,
    requestId: null,
    status: JI.NONE
  });
  let f, g;
  n[5] !== r || n[6] !== t || n[7] !== a || n[8] !== e || n[9] !== i ? (f = () => {
    if (!t || !e || !i) return;
    let y = !1;
    const S = a ? "streaming" : "idle",
      k = async () => {
        if (y) return;
        const T = d.current = d.current + 1;
        try {
          const I = await t.getPlanBuildStatus(e);
          if (y) return;
          u(A => A.agentId !== r || A.planId !== e || d.current !== T ? A : {
            ...A,
            requestId: T,
            status: I
          });
        } catch {
          if (y) return;
          u(I => I.agentId !== r || I.planId !== e || d.current !== T ? I : {
            ...I,
            requestId: T,
            status: JI.NONE
          });
        }
      };
    (S === "streaming" || S === "idle") && k();
    const w = t.onDidPlanChange(T => {
      const {
        planId: I
      } = T;
      I === e && k();
    });
    return () => {
      y = !0, w.dispose();
    };
  }, g = [r, t, e, a, i], n[5] = r, n[6] = t, n[7] = a, n[8] = e, n[9] = i, n[10] = f, n[11] = g) : (f = n[10], g = n[11]), _Tc(f, g);
  const _ = h && p ? c.status : JI.NONE;
  let b;
  return n[12] !== _ || n[13] !== a ? (b = {
    buildStatus: _,
    isStreaming: a
  }, n[12] = _, n[13] = a, n[14] = b) : b = n[14], b;
}
var $7s = L({
  "use-agent-plan.react.js"() {
    "use strict";

    E(), og(), Lu(), fZl(), AF(), zd(), zR_(), o6(), Yn(), zf();
  }
});
import { c as MiT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DiT, useRef as NiT } from "./react-runtime/react/esm-index-production.js";
function XR_(t) {
  return !t || !t.modelName && !t.selectedModels?.length ? "" : JSON.stringify({
    maxMode: t.maxMode ?? !1,
    modelName: t.modelName ?? "",
    selectedModels: t.selectedModels?.map(e => ({
      modelId: e.modelId,
      parameters: e.parameters?.map(n => ({
        id: n.id,
        value: n.value
      })) ?? []
    })) ?? []
  });
}