function pXt(r) {
  const e = P1i(58),
    {
      isOpen: a,
      onClose: s,
      onConfirmSave: l,
      title: u,
      confirmLabel: p,
      warnings: m,
      descriptionLines: b,
      items: g,
      footnote: _,
      blockingIssues: k,
      onSaveOnly: x,
      confirmButtonAppearance: C
    } = r,
    E = k === void 0 ? lIi : k,
    $ = (C === void 0 ? "default" : C) === "prominent",
    I = $ ? "lg" : "sm";
  let R;
  e[0] !== $ ? (R = $ ? {
    tone: "monochrome",
    variant: "primary"
  } : {
    variant: "secondary"
  }, e[0] = $, e[1] = R) : R = e[1];
  const M = R,
    P = $ ? "cardStacked" : "default",
    j = E.length > 0,
    L = m.length > 0 || b.length > 0 || g.length > 0,
    z = !j && m.length === 0 && b.length === 0 && g.length === 0;
  let B;
  if (e[2] !== p) {
    let Ae;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (Ae = / anyway$/, e[4] = Ae) : Ae = e[4], B = p.replace(Ae, ""), e[2] = p, e[3] = B;
  } else B = e[3];
  const F = B;
  let q;
  e[5] !== $ || e[6] !== z ? (q = $ && !z ? yFe() : void 0, e[5] = $, e[6] = z, e[7] = q) : q = e[7];
  const H = q;
  let Z;
  e[8] !== E.length || e[9] !== L || e[10] !== j || e[11] !== x ? (Z = j ? [E.length === 1 ? "Fix the blocking issue to activate." : "Fix the blocking issues to activate.", ...(L ? ["Advisory warnings won't block activation, but runs may error."] : []), ...(x !== void 0 ? ["You can still save your changes."] : [])].join(" ") : void 0, e[8] = E.length, e[9] = L, e[10] = j, e[11] = x, e[12] = Z) : Z = e[12];
  const X = Z ?? (!j && !z && _ !== void 0 ? _ : void 0),
    J = $ ? "cardStacked" : "default";
  let te;
  e[13] !== s ? (te = i(Ae => {
    Ae || s();
  }, "t7"), e[13] = s, e[14] = te) : te = e[14];
  const ne = z ? "Ready to save" : u,
    ie = $ ? "xl" : "lg",
    W = $ ? "semibold" : "regular",
    oe = X !== void 0 ? $ ? "secondary" : "tertiary" : void 0,
    le = X !== void 0 ? $ ? "base" : "lg" : void 0;
  let Q;
  e[15] !== X || e[16] !== W || e[17] !== oe || e[18] !== le || e[19] !== ne || e[20] !== ie ? (Q = My(u3, {
    title: ne,
    description: X,
    titleSize: ie,
    titleWeight: W,
    descriptionColor: oe,
    descriptionFontSize: le
  }), e[15] = X, e[16] = W, e[17] = oe, e[18] = le, e[19] = ne, e[20] = ie, e[21] = Q) : Q = e[21];
  const ce = H?.className,
    de = H?.style;
  let pe;
  e[22] !== J || e[23] !== E || e[24] !== P || e[25] !== b || e[26] !== L || e[27] !== j || e[28] !== z || e[29] !== g || e[30] !== m ? (pe = z ? Wz("div", {
    className: Ne({
      rootClass: "ui-automations-tool-validation-modal__resolved",
      stylexStyles: NBr(),
      className: "automations-tool-validation-modal__resolved"
    }).className,
    children: [My(Mn, {
      name: "check-circle",
      size: "sm",
      className: Ne({
        rootClass: "ui-automations-icon-xs",
        stylexStyles: iIi.base,
        className: "automations-icon-xs"
      }).className
    }), My("span", {
      children: "All issues resolved"
    })]
  }) : Wz(AEt, {
    children: [j && My("div", {
      className: Ne({
        rootClass: "ui-automations-tool-validation-modal__issues-list",
        stylexStyles: $Br(),
        className: "automations-tool-validation-modal__issues-list"
      }).className,
      children: E.map(Ae => My(uv, {
        variant: "warning",
        message: Ae.message,
        appearance: J
      }, Ae.id))
    }), L && Wz("div", {
      className: Ne({
        rootClass: "ui-automations-tool-validation-modal__body",
        stylexStyles: TBr(),
        className: "automations-tool-validation-modal__body"
      }).className,
      children: [g.map(Ae => My(uv, {
        variant: "warning",
        message: dXt(`${Ae.label} tool is missing`, j),
        appearance: P
      }, Ae.id)), m.map(Ae => My(uv, {
        variant: Ae.variant ?? "warning",
        message: dXt(Ae.message, j),
        appearance: P
      }, Ae.id)), b.length > 0 && My("p", {
        className: Ne({
          rootClass: "ui-automations-tool-validation-modal__description",
          stylexStyles: IBr(),
          className: "automations-tool-validation-modal__description"
        }).className,
        children: b.map((Ae, Se) => Wz("span", {
          children: [Ae, Se < b.length - 1 ? My("br", {}) : null]
        }, Ae))
      })]
    })]
  }), e[22] = J, e[23] = E, e[24] = P, e[25] = b, e[26] = L, e[27] = j, e[28] = z, e[29] = g, e[30] = m, e[31] = pe) : pe = e[31];
  let ye;
  e[32] !== ce || e[33] !== de || e[34] !== pe ? (ye = My(l3, {
    className: ce,
    style: de,
    children: pe
  }), e[32] = ce, e[33] = de, e[34] = pe, e[35] = ye) : ye = e[35];
  let ue;
  e[36] !== j || e[37] !== x ? (ue = j && x !== void 0 ? {
    justifyContent: "space-between",
    width: "100%"
  } : void 0, e[36] = j, e[37] = x, e[38] = ue) : ue = e[38];
  let ge;
  e[39] !== I || e[40] !== M || e[41] !== p || e[42] !== j || e[43] !== z || e[44] !== s || e[45] !== l || e[46] !== x || e[47] !== F ? (ge = j ? x !== void 0 ? Wz(AEt, {
    children: [My($a, {
      variant: "text",
      size: I,
      onClick: s,
      children: "Cancel"
    }), My($a, {
      ...M,
      size: I,
      onClick: x,
      children: "Save"
    })]
  }) : My($a, {
    ...M,
    size: I,
    onClick: s,
    children: "Got it"
  }) : Wz(AEt, {
    children: [!z && My($a, {
      variant: "outline",
      size: I,
      onClick: s,
      children: "Go back"
    }), My($a, {
      ...M,
      size: I,
      onClick: l,
      children: z ? F : p
    })]
  }), e[39] = I, e[40] = M, e[41] = p, e[42] = j, e[43] = z, e[44] = s, e[45] = l, e[46] = x, e[47] = F, e[48] = ge) : ge = e[48];
  let we;
  e[49] !== ue || e[50] !== ge ? (we = My(q4, {
    style: ue,
    children: ge
  }), e[49] = ue, e[50] = ge, e[51] = we) : we = e[51];
  let Ce;
  return e[52] !== a || e[53] !== Q || e[54] !== ye || e[55] !== we || e[56] !== te ? (Ce = Wz(rd, {
    open: a,
    onOpenChange: te,
    size: "md",
    children: [Q, ye, we]
  }), e[52] = a, e[53] = Q, e[54] = ye, e[55] = we, e[56] = te, e[57] = Ce) : Ce = e[57], Ce;
}
i(pXt, "ToolValidationWarningModal");
var uIi = {
  footer: {
    kjj79g: "ui-1qughib",
    kzqmXN: "ui-h8yej3",
    $$css: !0
  }
};
function mXt(r) {
  const e = j1i(31),
    {
      isOpen: a,
      onSave: s,
      onDiscard: l,
      onKeepEditing: u,
      confirmButtonAppearance: p
    } = r,
    b = (p === void 0 ? "default" : p) === "prominent",
    g = b ? "lg" : "sm";
  let _;
  e[0] !== b ? (_ = b ? {
    tone: "monochrome",
    variant: "primary"
  } : {
    variant: "secondary"
  }, e[0] = b, e[1] = _) : _ = e[1];
  const k = _;
  let x;
  e[2] !== u ? (x = i(F => {
    F || u();
  }, "t3"), e[2] = u, e[3] = x) : x = e[3];
  const C = b ? "xl" : "lg",
    E = b ? "semibold" : "regular",
    A = b ? "secondary" : "tertiary",
    $ = b ? "base" : "lg";
  let I;
  e[4] !== C || e[5] !== E || e[6] !== A || e[7] !== $ ? (I = qpe(u3, {
    title: "Unsaved Changes",
    description: "Save or discard changes before continuing",
    titleSize: C,
    titleWeight: E,
    descriptionColor: A,
    descriptionFontSize: $
  }), e[4] = C, e[5] = E, e[6] = A, e[7] = $, e[8] = I) : I = e[8];
  let R;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (R = qpe(l3, {}), e[9] = R) : R = e[9];
  let M;
  e[10] !== g || e[11] !== l ? (M = qpe($a, {
    variant: "text",
    size: g,
    onClick: l,
    children: "Discard"
  }), e[10] = g, e[11] = l, e[12] = M) : M = e[12];
  let P;
  e[13] !== g || e[14] !== u ? (P = qpe($a, {
    variant: "outline",
    size: g,
    onClick: u,
    children: "Keep Editing"
  }), e[13] = g, e[14] = u, e[15] = P) : P = e[15];
  let j;
  e[16] !== g || e[17] !== k || e[18] !== s ? (j = qpe($a, {
    ...k,
    size: g,
    onClick: s,
    children: "Save"
  }), e[16] = g, e[17] = k, e[18] = s, e[19] = j) : j = e[19];
  let L;
  e[20] !== P || e[21] !== j ? (L = TEt("div", {
    className: "ui-78zum5 ui-167g77z",
    children: [P, j]
  }), e[20] = P, e[21] = j, e[22] = L) : L = e[22];
  let z;
  e[23] !== M || e[24] !== L ? (z = TEt(q4, {
    rootStyle: uIi.footer,
    children: [M, L]
  }), e[23] = M, e[24] = L, e[25] = z) : z = e[25];
  let B;
  return e[26] !== a || e[27] !== z || e[28] !== x || e[29] !== I ? (B = TEt(rd, {
    open: a,
    onOpenChange: x,
    size: "sm",
    children: [I, R, z]
  }), e[26] = a, e[27] = z, e[28] = x, e[29] = I, e[30] = B) : B = e[30], B;
}
i(mXt, "UnsavedChangesModal"), zo(), Li(), Aa(), w1(), zo(), JLt(), Li(), td();
function Lq(r, e) {
  return a => {
    r?.(a), a.defaultPrevented || e(a);
  };
}
i(Lq, "composeEventHandlers");
var dIi = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;
function RBr(r) {
  const e = dIi.exec(r);
  return e ? {
    originalStartLine: Number(e[1]),
    modifiedStartLine: Number(e[2])
  } : {};
}
i(RBr, "parseHunkHeader");
function fXt(r) {
  return r.startsWith("diff ") || r.startsWith("index ") || r.startsWith("--- ") || r.startsWith("+++ ");
}
i(fXt, "isDiffHeader");
function MBr(r) {
  const e = r.split(/\r?\n/),
    a = [],
    s = [];
  let l = !1,
    u = !1,
    p,
    m;
  for (const b of e) {
    if (b.startsWith("@@")) {
      l = !0, u = !0;
      const k = RBr(b);
      p ?? (p = k.originalStartLine), m ?? (m = k.modifiedStartLine);
      continue;
    }
    if (l && fXt(b) && (l = !1), !l || b.startsWith("\\ No newline at end of file")) continue;
    const g = b.charAt(0),
      _ = b.length > 0 ? b.slice(1) : "";
    switch (g) {
      case "+":
        s.push(_);
        break;
      case "-":
        a.push(_);
        break;
      case " ":
        a.push(_), s.push(_);
        break;
      default:
        a.push(b), s.push(b);
        break;
    }
  }
  if (!u) {
    const b = [],
      g = [];
    for (const _ of e) {
      if (_.startsWith("\\ No newline at end of file") || _.startsWith("@@") || fXt(_)) continue;
      const k = _.charAt(0),
        x = _.length > 0 ? _.slice(1) : "";
      switch (k) {
        case "+":
          g.push(x);
          break;
        case "-":
          b.push(x);
          break;
        case " ":
          b.push(x), g.push(x);
          break;
        default:
          b.push(_), g.push(_);
          break;
      }
    }
    return {
      original: b.join(`
`),
      modified: g.join(`
`),
      originalStartLine: p,
      modifiedStartLine: m
    };
  }
  return {
    original: a.join(`
`),
    modified: s.join(`
`),
    originalStartLine: p,
    modifiedStartLine: m
  };
}
i(MBr, "parseUnifiedDiff");
var pIi = /^diff --git a\/(.+?) b\/(.+)$/;
function hXt(r) {
  const e = r.lastIndexOf(".");
  return e === -1 || e === r.length - 1 ? "" : r.slice(e + 1);
}
i(hXt, "extractFileExtension");
function PBr(r) {
  const e = r.split(/\r?\n/),
    a = 50;
  for (let s = 0; s < Math.min(e.length, a); s++) {
    const l = e[s];
    if (l.startsWith("diff --git ")) {
      const u = pIi.exec(l),
        p = u?.[2] ?? u?.[1];
      if (p) {
        const m = hXt(p);
        if (m) return m;
      }
    }
    if (l.startsWith("+++ ") || l.startsWith("--- ")) {
      const u = l.slice(4).trim();
      if (u === "/dev/null") continue;
      const p = u.startsWith("a/") || u.startsWith("b/") ? u.slice(2) : u;
      if (p.length > 0) {
        const m = hXt(p);
        if (m) return m;
      }
    }
  }
  return "text";
}
i(PBr, "extractLanguageFromDiffContent");
var mIi = 32,
  fIi = 9,
  hIi = 10,
  gIi = 13;
function wFe(r) {
  return r === mIi || r === fIi;
}
i(wFe, "isWhitespaceCode");
function _Fe(r, e, a) {
  for (let s = e; s < a; s++) if (!wFe(r.charCodeAt(s))) return !1;
  return !0;
}
i(_Fe, "isBlankSegment");
function jBr(r) {
  for (let e = 0; e < r.length; e++) if (!wFe(r.charCodeAt(e))) return !1;
  return !0;
}
i(jBr, "isBlankLineString");
function vFe(r, e, a) {
  let s = 0;
  for (let l = e; l < a && wFe(r.charCodeAt(l)); l++) s++;
  return s;
}
i(vFe, "leadingIndent");
function gXt(r, e, a) {
  return e > a && r.charCodeAt(e - 1) === gIi ? e - 1 : e;
}
i(gXt, "lineEndWithoutCr");
function LBr(r) {
  const e = r.length;
  let a = Number.POSITIVE_INFINITY,
    s = 0;
  for (let l = 0; l < e; l++) {
    if (r.charCodeAt(l) !== hIi) continue;
    const u = gXt(r, l, s);
    if (!_Fe(r, s, u)) {
      const p = vFe(r, s, u);
      if (p < a && (a = p, a === 0)) return 0;
    }
    s = l + 1;
  }
  if (s < e) {
    const l = gXt(r, e, s);
    if (!_Fe(r, s, l)) {
      const u = vFe(r, s, l);
      u < a && (a = u);
    }
  }
  return a;
}
i(LBr, "findMinimumLeadingIndent");
function DBr(r) {
  const e = r.length;
  if (e === 0) return r;
  if (!r.includes(`
`)) {
    if (_Fe(r, 0, e)) return r;
    const l = vFe(r, 0, e);
    return l === 0 ? r : r.slice(l);
  }
  const a = LBr(r);
  if (a === Number.POSITIVE_INFINITY || a === 0) return r;
  const s = r.split(`
`);
  for (let l = 0; l < s.length; l++) {
    const u = s[l],
      p = u.endsWith("\r"),
      m = p ? u.slice(0, -1) : u;
    jBr(m) || (s[l] = m.slice(a) + (p ? "\r" : ""));
  }
  return s.join(`
`);
}
i(DBr, "trimLeadingWhitespace");
function bXt(r, e, a) {
  return e && !a ? r : DBr(r);
}
i(bXt, "trimFencedCodeBlockContent"), ZCr();
function w8(r) {
  const e = r.trim();
  if (e === "") return;
  const a = parseInt(e, 10);
  if (!Number.isNaN(a) && a.toString() === e && Number.isSafeInteger(a)) return a;
}
i(w8, "parseInteger");
function g1e(r) {
  const e = r.lastIndexOf(".");
  return e === -1 ? "" : r.slice(e + 1);
}
i(g1e, "inferLanguageFromPath");
function aj(r, e) {
  const a = r.indexOf("!");
  if (a === -1) return {
    value: r,
    clickable: e
  };
  const s = r.slice(a + 1);
  return {
    value: r.slice(0, a),
    clickable: s === "citation" ? !0 : e
  };
}
i(aj, "stripBangSuffix");
function FBr(r) {
  const [e, a, s, l] = r.map(g => g.trim()),
    u = w8(a),
    p = w8(s);
  if (u === void 0 || p === void 0) return null;
  const {
    value: m,
    clickable: b
  } = aj(l, !0);
  return {
    language: e,
    filePath: m,
    startLine: u,
    endLine: p,
    clickable: b
  };
}
i(FBr, "tryParseFourPartFormat");
function OBr(r) {
  const [e, a, s] = r.map(p => p.trim()),
    l = w8(e),
    u = w8(a);
  if (l !== void 0 && u !== void 0) {
    const {
      value: p,
      clickable: m
    } = aj(s, !0);
    return {
      language: g1e(p),
      filePath: p,
      startLine: l,
      endLine: u,
      clickable: m
    };
  }
  if (a.includes("-")) {
    const p = a.split("-");
    if (p.length === 2) {
      const m = w8(p[0]),
        b = w8(p[1]);
      if (m !== void 0 && b !== void 0) {
        const {
          value: g,
          clickable: _
        } = aj(s, !0);
        return {
          language: e,
          filePath: g,
          startLine: m,
          endLine: b,
          clickable: _
        };
      }
    }
  }
  return null;
}
i(OBr, "tryParseThreePartFormat");
function zBr(r) {
  const [e, a] = r.map(p => p.trim());
  if (e.includes("-")) {
    const p = e.split("-");
    if (p.length === 2) {
      const m = w8(p[0]),
        b = w8(p[1]);
      if (m !== void 0 && b !== void 0) {
        const {
          value: g,
          clickable: _
        } = aj(a, !0);
        return {
          language: g1e(g),
          filePath: g,
          startLine: m,
          endLine: b,
          clickable: _
        };
      }
    }
  }
  const s = w8(e);
  if (s !== void 0) {
    const {
      value: p,
      clickable: m
    } = aj(a, !0);
    return {
      language: g1e(p),
      filePath: p,
      startLine: s,
      endLine: s,
      clickable: m
    };
  }
  const {
    value: l,
    clickable: u
  } = aj(a, !1);
  return {
    language: e,
    filePath: l,
    clickable: u
  };
}
i(zBr, "tryParseTwoPartFormat");
function BBr(r) {
  const e = r.split(":");
  let a = null;
  return e.length === 4 ? a = FBr(e) : e.length === 3 ? a = OBr(e) : e.length === 2 && (a = zBr(e)), a ? {
    language: a.language,
    filePath: a.filePath,
    startLine: a.startLine,
    endLine: a.endLine,
    clickable: a.clickable
  } : null;
}
i(BBr, "tryParseColonFormat");
function qBr(r) {
  const {
    value: e,
    clickable: a
  } = aj(r, !1);
  return e.includes(".") ? {
    language: g1e(e),
    filePath: e,
    startLine: void 0,
    endLine: void 0,
    clickable: a
  } : {
    language: e,
    filePath: void 0,
    startLine: void 0,
    endLine: void 0,
    clickable: a
  };
}
i(qBr, "parseSimpleFormat");
function UBr(r) {
  const e = r ?? "";
  if (e.includes(":")) {
    const a = BBr(e);
    return a || {
      language: e,
      filePath: void 0,
      startLine: void 0,
      endLine: void 0,
      clickable: !1
    };
  }
  return qBr(e);
}
i(UBr, "parseFenceHeader"), Aa();
var bIi = U1i(void 0);
function GBr(r) {
  return {
    button: r.button,
    altKey: r.altKey,
    ctrlKey: r.ctrlKey,
    metaKey: r.metaKey
  };
}
i(GBr, "toLinkActivation");
function WBr() {
  return G1i(bIi);
}
i(WBr, "useLinkNavigation"), BT(), dDt();
function HBr(r) {
  return r ? "Completed task" : "Incomplete task";
}
i(HBr, "getTaskCheckboxAriaLabel");
var yIi = /^(?:\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/,
  wIi = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]+$/,
  _Ii = /^(?:refs\/(?:heads|tags|remotes)\/|(?:origin|upstream)\/)[A-Za-z0-9._/-]+$/,
  vIi = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+(?:\.git)?$/,
  kIi = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_-]+|[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)$/,
  xIi = /[()[\]{}=;:+*%<>]/,
  CIi = /^[$_a-z][$_A-Za-z0-9]*$/,
  SIi = /^[a-zA-Z][a-zA-Z0-9+.-]*:/,
  EIi = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i,
  AIi = /:(\d+)(?:\s*-\s*(\d+))?$/,
  TIi = new Set(["mailto:", "tel:", "sms:", "data:", "javascript:", "vbscript:", "command:"]),
  $Ii = new Set(["true", "false", "null", "undefined", "none", "void", "this", "super", "self", "const", "let", "var", "if", "else", "for", "while", "return", "try", "catch", "throw", "import", "export", "class", "function", "new", "await", "async"]);
function kFe(r) {
  return r.trim();
}
i(kFe, "normalizeInlineCodeSnippet");
function VBr(r) {
  const e = EIi.exec(r);
  if (e) return r.slice(0, e.index);
  const a = AIi.exec(r);
  return a ? r.slice(0, a.index) : r;
}
i(VBr, "stripInlineCodeLineSuffix");
function ZBr(r) {
  return r.startsWith("git@") ? `https://${r.slice(4).replace(":", "/")}` : r.startsWith("ssh://git@") ? `https://${r.slice(10)}` : r;
}
i(ZBr, "normalizeForUrlParsing");
function KBr(r) {
  const e = ZBr(r);
  if (!SIi.test(e)) return !1;
  try {
    const a = new URL(e),
      s = a.protocol.toLowerCase();
    return e.includes("://") ? a.hostname.length > 0 || s === "file:" : TIi.has(s);
  } catch {
    return !1;
  }
}
i(KBr, "isAbsoluteUrl");
function XBr(r) {
  return _Ii.test(r) ? !0 : vIi.test(r) || wIi.test(r) ? !xIi.test(r) : !1;
}
i(XBr, "isSlashSeparatedReference");
function YBr(r) {
  const e = kFe(r);
  return !CIi.test(e) || $Ii.has(e) ? !1 : /[A-Z]/.test(e) || e.includes("_") || /\d/.test(e);
}
i(YBr, "isLikelyVariableIdentifier");
function b1e(r) {
  const e = kFe(r);
  if (!e || KBr(e)) return !1;
  const a = VBr(e);
  return a ? yIi.test(a) || XBr(a) ? !0 : kIi.test(a) : !1;
}
i(b1e, "isLikelyPathOrFilename");
function JBr(r) {
  const e = kFe(r);
  if (!b1e(e)) return null;
  const a = e,
    s = Math.max(a.lastIndexOf("/"), a.lastIndexOf("\\"));
  return s < 0 ? {
    prefix: "",
    filename: a
  } : s >= a.length - 1 ? {
    prefix: a,
    filename: ""
  } : {
    prefix: a.slice(0, s + 1),
    filename: a.slice(s + 1)
  };
}
i(JBr, "splitInlinePathDisplayParts");
var IIi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  },
  QBr = {
    base: {
      kGuDYH: "ui-4xmdv1",
      kLWn49: "ui-1bcdmom",
      kMwMTN: "ui-ci6ffn",
      kfSwDN: "ui-1hx0egp",
      "--icon-size": "ui-vryglj",
      "--markdown-inline-icon-size": "ui-p7ewxj",
      "--ui-code-block-margin-block": "ui-1xr1fm3",
      "--icon-vertical-align": "ui-1hjypbk",
      "--markdown-table-prose-cell-inline-size": "ui-1sxvp6b",
      "--shiki-foreground": "ui-vklimw",
      "--shiki-background": "ui-17ewauw",
      "--shiki-token-constant": "ui-9tmpk5",
      "--shiki-token-string": "ui-18vm651",
      "--shiki-token-comment": "ui-1ik42a",
      "--shiki-token-keyword": "ui-kku3mu",
      "--shiki-token-parameter": "ui-1su96kt",
      "--shiki-token-function": "ui-2mblr3",
      "--shiki-token-string-expression": "ui-gogf4t",
      "--shiki-token-punctuation": "ui-hy21gc",
      "--shiki-token-link": "ui-1yttsje",
      "--shiki-token-tag": "ui-1usm6ey",
      "--shiki-token-attribute": "ui-1f5j7p",
      "--shiki-token-property": "ui-15fkwfp",
      "--shiki-token-type": "ui-qa4rcy",
      "--shiki-token-variable": "ui-1sshnkg",
      "--shiki-token-class": "ui-77k8wa",
      "--shiki-token-language-variable": "ui-772ly4",
      "--shiki-token-constant-variable": "ui-udvtfw",
      kTc217: "ui-1whbzrh",
      klMU1l: "ui-1ylhn6a",
      kkzpGY: "ui-10735b5",
      koRZMh: "ui-zl1kmy",
      kLcst5: "ui-7l6huh",
      kaAMNH: "ui-1dnqcz6",
      k5srJm: "ui-105p4p7",
      kgNgZG: "ui-1k3rg5u",
      kTzvuq: "ui-mhggoh",
      kw26TK: "ui-v3lbs5",
      kRNokl: "ui-1f3scfn",
      kdSVuG: "ui-3tn5xo",
      kLWVZA: "ui-1nyywke",
      kVq7BN: "ui-16feqr",
      kAYOH1: "ui-1fv55nl",
      kLLRul: "ui-1qhqwf3",
      kbkVRw: "ui-13uuwsb",
      kLZ9zi: "ui-1rnmxtd",
      kB9T9n: "ui-1mo82w9",
      kyZLji: "ui-hh3drp",
      kxIcJ: "ui-1czgduq",
      kMZn4F: "ui-1f8he9n",
      kiv73s: "ui-1tns6qe",
      k8eOLd: "ui-6dqal5",
      kkCusy: "ui-oyiwec",
      k8vE10: "ui-xndb6j",
      kD1OUj: "ui-z4xr5f",
      kUaidV: "ui-1vl5mtr",
      kszPTU: "ui-7jrkbl",
      kGKCJV: "ui-1y5dms4",
      khaeYQ: "ui-1tvynod",
      kaftRg: "ui-16rd43c",
      kzwceU: "ui-1r7zrqb",
      kpUZ5Z: "ui-1gep6bz",
      kKtQY9: "ui-1911hvq",
      kRcCSf: "ui-135wa6w",
      ko99Hf: "ui-lb4u1s",
      kjwVn2: "ui-pnpy6v",
      kVNVdk: "ui-1bvmtir",
      kpL3XZ: "ui-y6u45f",
      kNkPf2: "ui-g5lh7b",
      kkeAKF: "ui-1uzkm61",
      kJho6R: "ui-r997cu",
      k9sxLT: "ui-1mzwe7r",
      kNqnAV: "ui-173kuog",
      kmAccK: "ui-1kykyxx",
      kcVhEE: "ui-1gjge62",
      kHhKe1: "ui-19um9ez",
      komjuC: "ui-1qcjhiq",
      kLDbcd: "ui-ss9wpb",
      k5slS7: "ui-47aho3",
      kG74uM: "ui-1q96h41",
      kHVObW: "ui-kg4fq8",
      k9EVcZ: "ui-1gdpt0o",
      kXyOfu: "ui-1tfibv6",
      kUrqoP: "ui-mkch56",
      k97SUI: "ui-7ckv7g",
      k1hQ8: "ui-19dp2d0",
      keOBQS: "ui-1tepp64",
      k71NiW: "ui-enfwy",
      kPAuQr: "ui-2z97j",
      kQ94kf: "ui-1fpujd3",
      ktkNEA: "ui-woj7af",
      kzHS0d: "ui-1ixeoq7",
      kPG80Y: "ui-11rlqli",
      kerCvn: "ui-14j1k3w",
      kH0mfd: "ui-1u0igge",
      k7qn0U: "ui-2n5w5z",
      ku92FF: "ui-r8xyw0",
      kdyjEx: "ui-1x6ijr5",
      k4iwz2: "ui-1lgc36y",
      kb8JyP: "ui-jhgts4",
      krtf31: "ui-2bz8y",
      kaVgBD: "ui-2r99sx",
      kYMH1G: "ui-gg5te0",
      kp8wfH: "ui-ti6ryb",
      kCx0qh: "ui-g7jeny",
      kE4Dma: "ui-c1qo5e",
      knw9vv: "ui-dxbb15",
      kIQoee: "ui-o6da13",
      krBtLm: "ui-u7n52c",
      kDhGdT: "ui-17ufi7g",
      k1s3wd: "ui-111en56",
      kVY3Jh: "ui-k5qpxn",
      knZ83y: "ui-4hwm6",
      kOPJry: "ui-1cw0wiy",
      k5He2k: "ui-1fm8p2s",
      kCzozQ: "ui-1nuka3e",
      kTr4aN: "ui-7uptg8",
      kBKZu9: "ui-uhiryu",
      k9es85: "ui-cjo2wp",
      k67soS: "ui-mfc1oa",
      kUFPO0: "ui-25fwdd",
      kg7TMe: "ui-1khgfvz",
      kZfiNE: "ui-1e6tedv",
      kQv3RY: "ui-1xu9b39",
      kMzxXL: "ui-1gn5n82",
      kONnVf: "ui-1jhbvsd",
      kdnZrd: "ui-1pijiqu",
      k6dyoc: "ui-1j7xa5s",
      kQOMCU: "ui-1abma2i ui-fkue0q",
      ktZWHb: "ui-14klnby",
      kOpWzC: "ui-q0bpe",
      kYVzEF: "ui-1r03mjf",
      kClK56: "ui-9lyxrx",
      $$css: !0
    },
    sizeSm: {
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      kb6lSQ: "ui-1yppyca",
      "--icon-size": "ui-137h8do",
      "--markdown-inline-icon-size": "ui-1vly6rr",
      kpUZ5Z: "ui-1wj85k1",
      kRcCSf: "ui-phc6wp",
      $$css: !0
    }
  },
  _8 = {
    base: {
      k63SB2: "ui-13ebx5f",
      kLWn49: "ui-x6cpbe",
      kNAovy: "ui-14l7nz5",
      kNUmys: "ui-zboxd6",
      k3EGAq: "ui-2rll1g",
      $$css: !0
    },
    level1: {
      kGuDYH: "ui-1l19gge",
      keoZOQ: "ui-1rrfizd",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    level2: {
      kGuDYH: "ui-1pz8kdr",
      keoZOQ: "ui-1rrfizd",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    level3: {
      kGuDYH: "ui-6f599f",
      keoZOQ: "ui-1rrfizd",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    level4: {
      kGuDYH: "ui-rv4cvt",
      keoZOQ: "ui-19snzy6",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    level5: {
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-122v300",
      keoZOQ: "ui-19snzy6",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    level6: {
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-sfzzmd",
      keoZOQ: "ui-19snzy6",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    normalized: {
      kGuDYH: "ui-rv4cvt",
      keoZOQ: "ui-1mdx765",
      k1K539: "ui-8kmwxx",
      $$css: !0
    },
    normalizedSectioned: {
      keoZOQ: "ui-19snzy6",
      k1K539: "ui-1qaq26d",
      $$css: !0
    },
    sizeSm: {
      keoZOQ: "ui-1e66mq1",
      $$css: !0
    }
  },
  xFe = {
    base: {
      keoZOQ: "ui-z80ra4 ui-uu7i3w",
      k1K539: "ui-1nhcn8o ui-j7cesy",
      kTgw9: "ui-13faqbe",
      kNAovy: "ui-14l7nz5",
      kNUmys: "ui-zboxd6",
      $$css: !0
    },
    contentAware: {
      kaLPF3: "ui-1xxm6qq",
      kgXMNh: "ui-fo6hhr",
      $$css: !0
    },
    flush: {
      keoZOQ: "ui-dj266r",
      k1K539: "ui-at24cr",
      $$css: !0
    },
    sectionLabel: {
      k5uldb: "ui-85ir20",
      kxULV6: "ui-f4gw0k",
      $$css: !0
    }
  },
  q$ = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1ae8yn7",
      keoZOQ: "ui-13vk20g",
      k1K539: "ui-1e8yfua ui-j7cesy",
      kE3dHu: "ui-1bae07f",
      $$css: !0
    },
    bullet: {
      kH6xsr: "ui-taz4m5",
      $$css: !0
    },
    bulletNested: {
      kH6xsr: "ui-rylv2j",
      $$css: !0
    },
    bulletDeep: {
      kH6xsr: "ui-152237o",
      $$css: !0
    },
    ordered: {
      kH6xsr: "ui-3yw8vx",
      $$css: !0
    },
    orderedWideGutter: i(r => [{
      kE3dHu: r != null ? "ui-13e46o5" : r,
      $$css: !0
    }, {
      "--x-paddingLeft": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "orderedWideGutter"),
    leadsItem: {
      keoZOQ: "ui-dj266r",
      kE3dHu: "ui-1uhho1l",
      kpqbRz: "ui-1cy9i3i",
      kfHzNJ: "ui-tm5j8x",
      kG3ywa: "ui-2pe3u7",
      $$css: !0
    },
    task: {
      kH6xsr: "ui-3ct3a4",
      kE3dHu: "ui-1uhho1l",
      $$css: !0
    },
    normalized: {
      keoZOQ: "ui-1om1abp",
      k1K539: "ui-1qaq26d",
      $$css: !0
    }
  },
  eqr = {
    base: {
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1uhho1l",
      kTgw9: "ui-13faqbe",
      ktRYpP: "ui-ez2fb",
      $$css: !0
    },
    task: {
      kVAEAm: "ui-1n2onr6",
      kE3dHu: "ui-1aw4gp8",
      $$css: !0
    }
  },
  tqr = {
    root: {
      kVAEAm: "ui-10l6tqk",
      kbCHJM: "ui-u96u03",
      k87sOh: "ui-13vifvy",
      kZKoxP: "ui-g2ss61",
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kfzvcC: "ui-47corl",
      $$css: !0
    },
    capMidCorrected: {
      k3aq6I: "ui-154oouq",
      $$css: !0
    }
  },
  NIi = {
    base: {
      k1xSpc: "ui-t0psk2",
      kMnn75: "ui-krqix3",
      kkrTdU: "ui-1ypdohk",
      k63SB2: "ui-ng2saa",
      kaIpWk: "ui-12oqio5",
      kUOVxO: "ui-1iyyiug",
      k8WAf4: "ui-j8oexa",
      kg3NbH: "ui-5k8d2m",
      keMLs9: "ui-yh5bb9",
      kPmA4f: "ui-19bzpp3",
      khDVqt: "ui-eaf4i8",
      kHjlTd: "ui-j0a0fe",
      kTgw9: "ui-13faqbe",
      "--markdown-inline-code-bg": "ui-xpcyif",
      "--markdown-inline-code-radius": "ui-htr15d",
      "--markdown-inline-code-padding-block": "ui-1kzln4z",
      "--markdown-inline-code-padding-inline": "ui-1sonb58",
      $$css: !0
    }
  },
  yXt = {
    block: {
      k7Eaqz: "ui-euugli",
      khDVqt: "ui-uxw1ft",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    },
    inlineChip: {
      khDVqt: "ui-uxw1ft",
      kHjlTd: "ui-1h4wwuj",
      kTgw9: "ui-1lldw8n",
      $$css: !0
    }
  },
  nqr = {
    base: {
      k1ekBW: "ui-s2xxs2",
      kIyJzY: "ui-7pq1vu",
      kAMwcw: "ui-6tor67",
      $$css: !0
    }
  },
  rqr = {
    link: {
      kMwMTN: "ui-l1v4ol ui-16xb0gl",
      kGzVvX: "ui-yrwzsf",
      $$css: !0
    },
    primary: {
      kMwMTN: "ui-1wd3ewq ui-1p8fkj",
      kGzVvX: "ui-1iuyybk",
      $$css: !0
    }
  },
  RIi = {
    slot: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kzqmXN: "ui-15vhz18",
      kZKoxP: "ui-lzyvqe",
      kXLuUW: "ui-14pnk2",
      k71WvV: "ui-8vfdiz",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    }
  },
  MIi = {
    slot: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kzqmXN: "ui-15vhz18",
      kZKoxP: "ui-lzyvqe",
      kXLuUW: "ui-xymvpz",
      keTefX: "ui-10borwa",
      k71WvV: "ui-8jhfir",
      kVQacm: "ui-1rea2x4",
      k3aq6I: "ui-1vqx5oe",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    }
  },
  iqr = {
    base: {
      kLKAdn: "ui-rtu7ee",
      kpe85a: "ui-1i9v5mb",
      kGO01o: "ui-1hhlpkd",
      kE3dHu: "ui-6lrnw6",
      kaIpWk: "ui-115g5cq",
      kWkggS: "ui-odjx36",
      kMwMTN: "ui-1wd3ewq",
      kMv6JI: "ui-hayvgc",
      kGuDYH: "ui-eb7xqv",
      kLWn49: "ui-15bjb6t",
      kTgw9: "ui-1lldw8n",
      kHjlTd: "ui-1mzt3pk",
      $$css: !0
    },
    clickable: {
      kkrTdU: "ui-1ypdohk",
      kMwMTN: "ui-l1v4ol",
      kWkggS: "ui-jbqb8w ui-1ian04s",
      $$css: !0
    }
  },
  aqr = {
    base: {
      kVAEAm: "ui-1n2onr6",
      keoZOQ: "ui-1mjqqkp",
      km5ZXQ: "ui-1yf7rl7",
      k1K539: "ui-hbfen4",
      koQZXg: "ui-j3b58b",
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-193t4r6",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-19aaqeu",
      kTgw9: "ui-13faqbe",
      kgeoSG: "ui-1cpjm7i",
      kEoFBp: "ui-1hmns74",
      k96MEf: "ui-1y3wzot",
      k5Ofw7: "ui-hq5o37",
      k75S9Q: "ui-1wlytlt",
      kOlAkY: "ui-1n405n8",
      kPB484: "ui-13maa0u",
      kLkRvE: "ui-ytzyjz",
      kNAovy: "ui-14l7nz5",
      kNUmys: "ui-zboxd6",
      $$css: !0
    },
    normalized: {
      keoZOQ: "ui-1om1abp",
      k1K539: "ui-1qaq26d",
      $$css: !0
    }
  },
  PIi = {
    root: {
      keoZOQ: "ui-1x419k1",
      k1K539: "ui-198axqt",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1aeic0j",
      kWqL5O: "ui-gfja2r",
      kt9PQ7: "ui-1qhh985",
      kZ1KPB: "ui-yj58a3",
      kNAovy: "ui-14l7nz5",
      kNUmys: "ui-zboxd6",
      $$css: !0
    }
  },
  jIi = {
    root: {
      "--scrollbar-inset": "ui-tr57km",
      keoZOQ: "ui-pa554j",
      k1K539: "ui-14q74kp",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-u6elxy",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-r3jcmw",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-8daab9",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-18ajz7i",
      kaIpWk: "ui-1pkpdue",
      kNAovy: "ui-14l7nz5",
      kNUmys: "ui-zboxd6",
      $$css: !0
    }
  },
  LIi = {
    root: {
      kLvRdT: "ui-1vathgz",
      kheTzg: "ui-1gukg7c",
      kzqmXN: "ui-ezivpi",
      k7Eaqz: "ui-gqtt45",
      $$css: !0
    }
  },
  DIi = {
    root: {
      kEafiO: "ui-972fbf",
      kWqL5O: "ui-gfja2r",
      kt9PQ7: "ui-1qhh985",
      kZ1KPB: "ui-yj58a3",
      kmAvWw: "ui-1iwnq2j",
      $$css: !0
    }
  },
  FIi = {
    root: {
      kWkggS: "ui-jbqb8w",
      kKwaWg: "ui-18o3ruo",
      $$css: !0
    }
  },
  oqr = {
    base: {
      kLKAdn: "ui-uve7l6",
      kpe85a: "ui-16b7oty",
      kGO01o: "ui-1rgtt3y",
      kE3dHu: "ui-o7x2bt",
      k9WMMc: "ui-dpxx8g",
      kXLuUW: "ui-16dsc37",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-8daab9",
      kKwaWg: "ui-1cc5ud5 ui-1aa5ndr",
      kz484i: "ui-iy17q3",
      kgSjnq: "ui-mpqvij",
      kDwdnV: "ui-1yanyvs",
      kAiEkY: "ui-rfb3pm",
      kl9DO0: "ui-12koezg",
      kHypHr: "ui-x83zyx",
      $$css: !0
    },
    header: {
      khDVqt: "ui-uxw1ft",
      k63SB2: "ui-13ebx5f",
      $$css: !0
    }
  },
  OIi = {
    root: {
      k1xSpc: "ui-1lliihq",
      k7Eaqz: "ui-qh1i3y",
      ks0D6T: "ui-4xjbyw",
      khDVqt: "ui-eaf4i8",
      kHjlTd: "ui-1mzt3pk",
      kTgw9: "ui-1lldw8n",
      $$css: !0
    }
  },
  zIi = {
    root: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  CFe = {
    base: {
      kGuDYH: "ui-akag0",
      kLWn49: "ui-14ju556",
      kVAEAm: "ui-1n2onr6",
      kXLuUW: "ui-11njtxf",
      $$css: !0
    },
    superscript: {
      k87sOh: "ui-u21ulw",
      $$css: !0
    },
    subscript: {
      krVfgx: "ui-82zxri",
      $$css: !0
    }
  },
  wXt = {
    base: {
      ks0D6T: "ui-193iq5w",
      kZKoxP: "ui-t7dq6l",
      kaIpWk: "ui-1043rbw",
      keoZOQ: "ui-tlvy1s",
      k1K539: "ui-q2qa84",
      $$css: !0
    },
    local: {
      kzqmXN: "ui-14atkfc",
      kZKoxP: "ui-t7dq6l",
      ks0D6T: "ui-193iq5w",
      kskxy: "ui-2z3yb8",
      kaIpWk: "ui-1043rbw",
      keoZOQ: "ui-tlvy1s",
      k1K539: "ui-q2qa84",
      kkrTdU: "ui-1huxd7x",
      k1ekBW: "ui-hd6ntr",
      kIyJzY: "ui-x6bhzk",
      kAMwcw: "ui-wji4o3",
      kwh8RV: "ui-1v70nly",
      $$css: !0
    },
    localPlaceholder: {
      kzqmXN: "ui-h8yej3",
      kZKoxP: "ui-1bo65i3",
      ks0D6T: "ui-193iq5w",
      kskxy: "ui-2z3yb8",
      kWkggS: "ui-59yu97",
      kSiTet: "ui-uzhngd",
      kkrTdU: "ui-t0e3qv",
      kGVxlE: "ui-1gnnqk1",
      k1ekBW: "ui-13b0p5u",
      kwh8RV: "ui-1wtrbu5",
      $$css: !0
    }
  },
  sqr = {
    root: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      kB7OPa: "ui-9f619",
      ks0D6T: "ui-193iq5w",
      keoZOQ: "ui-tlvy1s",
      k1K539: "ui-q2qa84",
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-16b7oty",
      kGO01o: "ui-1xlntvz",
      kE3dHu: "ui-o7x2bt",
      kaIpWk: "ui-1043rbw",
      kWkggS: "ui-59yu97",
      kEafiO: "ui-178xt8z",
      kWqL5O: "ui-s1s249",
      kt9PQ7: "ui-so031l",
      kZ1KPB: "ui-e0pwq",
      kPef9Z: "ui-13fuv20",
      kSWEuD: "ui-32b0ac",
      kfdmCh: "ui-1q0q8m5",
      k4WBpm: "ui-19ypqd9",
      kLZC3w: "ui-1aeic0j",
      k26BEO: "ui-141kqco",
      kL6WhQ: "ui-17fyfba",
      kaZRDh: "ui-1arpupx",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-1wm8ruf",
      kLWn49: "ui-spwq11",
      kkrTdU: "ui-t0e3qv",
      kfSwDN: "ui-87ps6o",
      $$css: !0
    },
    label: {
      kHjlTd: "ui-j0a0fe",
      k7Eaqz: "ui-euugli",
      $$css: !0
    }
  },
  BIi = {
    root: {
      kMwMTN: "ui-1heor9g",
      $$css: !0
    }
  },
  qIi = {
    root: {
      kMwMTN: "ui-1heor9g",
      $$css: !0
    }
  },
  UIi = {
    cite: {
      kKX8nH: "ui-1j61x8r",
      kMwMTN: "ui-l1v4ol",
      koQZXg: "ui-1kmdy7z",
      $$css: !0
    }
  };
function cqr(r, e = !1) {
  return [QBr.base, r === "sm" ? QBr.sizeSm : null, e ? yXt.block : null];
}
i(cqr, "markdownRootStyleForProps");
function lqr(r, e, a, s = "md") {
  return [_8.base, Pqr(r), s === "sm" && !e ? _8.sizeSm : null, e ? _8.normalized : null, e && a === "sectioned" ? _8.normalizedSectioned : null];
}
i(lqr, "markdownHeadingStyleForProps");
function uqr(r) {
  const {
    flush: e,
    singleLine: a,
    normalized: s,
    normalizedHeadingSpacing: l
  } = r;
  return [xFe.base, e ? null : xFe.contentAware, e ? xFe.flush : null, a ? yXt.block : null, s && l === "sectioned" && !e ? xFe.sectionLabel : null];
}
i(uqr, "markdownParagraphStyleForProps");
function dqr(r) {
  return [q$.base, r.ordered ? q$.ordered : r.depth === 0 ? q$.bullet : r.depth === 1 ? q$.bulletNested : q$.bulletDeep, r.ordered && r.markerDigits > 2 && !r.leadsItem ? q$.orderedWideGutter(`calc(${r.markerDigits}ch + 1em)`) : null, r.task ? q$.task : null, r.normalized ? q$.normalized : null, r.leadsItem ? q$.leadsItem : null];
}
i(dqr, "markdownListStyleForProps");
function pqr(r) {
  return [IIi, eqr.base, r.task ? eqr.task : null];
}
i(pqr, "markdownListItemStyleForProps");
function mqr(r) {
  return [tqr.root, r === "sm" ? tqr.capMidCorrected : null];
}
i(mqr, "markdownTaskMarkerStyle");
function fqr(r) {
  return r === "primary" ? rqr.primary : rqr.link;
}
i(fqr, "chipVariantStyle");
function _Xt(r, e = !1) {
  return [NIi.base, nqr.base, fqr(r), e ? yXt.inlineChip : null];
}
i(_Xt, "markdownChipStyle");
function hqr() {
  return RIi.slot;
}
i(hqr, "markdownChipIconSlotStyle");
function gqr() {
  return MIi.slot;
}