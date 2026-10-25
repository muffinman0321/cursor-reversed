function Vgr(r) {
  const e = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: u(nt),
      autolinkProtocol: F,
      autolinkEmail: F,
      atxHeading: u(He),
      blockQuote: u(we),
      characterEscape: F,
      characterReference: F,
      codeFenced: u(Ce),
      codeFencedFenceInfo: p,
      codeFencedFenceMeta: p,
      codeIndented: u(Ce, p),
      codeText: u(Ae, p),
      codeTextData: F,
      data: F,
      codeFlowValue: F,
      definition: u(Se),
      definitionDestinationString: p,
      definitionLabelString: p,
      definitionTitleString: p,
      emphasis: u(je),
      hardBreakEscape: u(Ue),
      hardBreakTrailing: u(Ue),
      htmlFlow: u(et, p),
      htmlFlowData: F,
      htmlText: u(et, p),
      htmlTextData: F,
      image: u(ut),
      label: p,
      link: u(nt),
      listItem: u(Ie),
      listItemValue: x,
      listOrdered: u(Ve, k),
      listUnordered: u(Ve),
      paragraph: u(De),
      reference: Q,
      referenceString: p,
      resourceDestinationString: p,
      resourceTitleString: p,
      setextHeading: u(He),
      strong: u(Ze),
      thematicBreak: u(at)
    },
    exit: {
      atxHeading: b(),
      atxHeadingSequence: j,
      autolink: b(),
      autolinkEmail: ge,
      autolinkProtocol: ue,
      blockQuote: b(),
      characterEscapeValue: q,
      characterReferenceMarkerHexadecimal: de,
      characterReferenceMarkerNumeric: de,
      characterReferenceValue: pe,
      characterReference: ye,
      codeFenced: b($),
      codeFencedFence: A,
      codeFencedFenceInfo: C,
      codeFencedFenceMeta: E,
      codeFlowValue: q,
      codeIndented: b(I),
      codeText: b(X),
      codeTextData: q,
      data: q,
      definition: b(),
      definitionDestinationString: P,
      definitionLabelString: R,
      definitionTitleString: M,
      emphasis: b(),
      hardBreakEscape: b(Z),
      hardBreakTrailing: b(Z),
      htmlFlow: b(V),
      htmlFlowData: q,
      htmlText: b(K),
      htmlTextData: q,
      image: b(te),
      label: ie,
      labelText: ne,
      lineEnding: H,
      link: b(J),
      listItem: b(),
      listOrdered: b(),
      listUnordered: b(),
      paragraph: b(),
      referenceString: ce,
      resourceDestinationString: W,
      resourceTitleString: oe,
      resource: le,
      setextHeading: b(B),
      setextHeadingLineSequence: z,
      setextHeadingText: L,
      strong: b(),
      thematicBreak: b()
    }
  };
  JPt(e, (r || {}).mdastExtensions || []);
  const a = {};
  return s;
  function s(Me) {
    let We = {
      type: "root",
      children: []
    };
    const re = {
        stack: [We],
        tokenStack: [],
        config: e,
        enter: m,
        exit: g,
        buffer: p,
        resume: _,
        data: a
      },
      Je = [];
    let rt = -1;
    for (; ++rt < Me.length;) if (Me[rt][1].type === "listOrdered" || Me[rt][1].type === "listUnordered") if (Me[rt][0] === "enter") Je.push(rt);else {
      const lt = Je.pop();
      rt = l(Me, lt, rt);
    }
    for (rt = -1; ++rt < Me.length;) {
      const lt = e[Me[rt][0]];
      ejt.call(lt, Me[rt][1].type) && lt[Me[rt][1].type].call(Object.assign({
        sliceSerialize: Me[rt][2].sliceSerialize
      }, re), Me[rt][1]);
    }
    if (re.tokenStack.length > 0) {
      const lt = re.tokenStack[re.tokenStack.length - 1];
      (lt[1] || QPt).call(re, void 0, lt[0]);
    }
    for (We.position = {
      start: r$(Me.length > 0 ? Me[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: r$(Me.length > 0 ? Me[Me.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    }, rt = -1; ++rt < e.transforms.length;) We = e.transforms[rt](We) || We;
    return We;
  }
  function l(Me, We, re) {
    let Je = We - 1,
      rt = -1,
      lt = !1,
      Fe,
      ze,
      Re,
      vt;
    for (; ++Je <= re;) {
      const Rt = Me[Je];
      switch (Rt[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote":
          {
            Rt[0] === "enter" ? rt++ : rt--, vt = void 0;
            break;
          }
        case "lineEndingBlank":
          {
            Rt[0] === "enter" && (Fe && !vt && !rt && !Re && (Re = Je), vt = void 0);
            break;
          }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          vt = void 0;
      }
      if (!rt && Rt[0] === "enter" && Rt[1].type === "listItemPrefix" || rt === -1 && Rt[0] === "exit" && (Rt[1].type === "listUnordered" || Rt[1].type === "listOrdered")) {
        if (Fe) {
          let ht = Je;
          for (ze = void 0; ht--;) {
            const wt = Me[ht];
            if (wt[1].type === "lineEnding" || wt[1].type === "lineEndingBlank") {
              if (wt[0] === "exit") continue;
              ze && (Me[ze][1].type = "lineEndingBlank", lt = !0), wt[1].type = "lineEnding", ze = ht;
            } else if (!(wt[1].type === "linePrefix" || wt[1].type === "blockQuotePrefix" || wt[1].type === "blockQuotePrefixWhitespace" || wt[1].type === "blockQuoteMarker" || wt[1].type === "listItemIndent")) break;
          }
          Re && (!ze || Re < ze) && (Fe._spread = !0), Fe.end = Object.assign({}, ze ? Me[ze][1].start : Rt[1].end), Me.splice(ze || Je, 0, ["exit", Fe, Rt[2]]), Je++, re++;
        }
        if (Rt[1].type === "listItemPrefix") {
          const ht = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, Rt[1].start),
            end: void 0
          };
          Fe = ht, Me.splice(Je, 0, ["enter", ht, Rt[2]]), Je++, re++, Re = void 0, vt = !0;
        }
      }
    }
    return Me[We][1]._spread = lt, re;
  }
  function u(Me, We) {
    return re;
    function re(Je) {
      m.call(this, Me(Je), Je), We && We.call(this, Je);
    }
  }
  function p() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function m(Me, We, re) {
    this.stack[this.stack.length - 1].children.push(Me), this.stack.push(Me), this.tokenStack.push([We, re || void 0]), Me.position = {
      start: r$(We.start),
      end: void 0
    };
  }
  function b(Me) {
    return We;
    function We(re) {
      Me && Me.call(this, re), g.call(this, re);
    }
  }
  function g(Me, We) {
    const re = this.stack.pop(),
      Je = this.tokenStack.pop();
    if (Je) Je[0].type !== Me.type && (We ? We.call(this, Me, Je[0]) : (Je[1] || QPt).call(this, Me, Je[0]));else throw new Error("Cannot close `" + Me.type + "` (" + IJ({
      start: Me.start,
      end: Me.end
    }) + "): it\u2019s not open");
    re.position.end = r$(Me.end);
  }
  function _() {
    return lRe(this.stack.pop());
  }
  function k() {
    this.data.expectingFirstListItemValue = !0;
  }
  function x(Me) {
    if (this.data.expectingFirstListItemValue) {
      const We = this.stack[this.stack.length - 2];
      We.start = Number.parseInt(this.sliceSerialize(Me), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function C() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.lang = Me;
  }
  function E() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.meta = Me;
  }
  function A() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
  }
  function $() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.value = Me.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function I() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.value = Me.replace(/(\r?\n|\r)$/g, "");
  }
  function R(Me) {
    const We = this.resume(),
      re = this.stack[this.stack.length - 1];
    re.label = We, re.identifier = H4(this.sliceSerialize(Me)).toLowerCase();
  }
  function M() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.title = Me;
  }
  function P() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.url = Me;
  }
  function j(Me) {
    const We = this.stack[this.stack.length - 1];
    if (!We.depth) {
      const re = this.sliceSerialize(Me).length;
      We.depth = re;
    }
  }
  function L() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function z(Me) {
    const We = this.stack[this.stack.length - 1];
    We.depth = this.sliceSerialize(Me).codePointAt(0) === 61 ? 1 : 2;
  }
  function B() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function F(Me) {
    const re = this.stack[this.stack.length - 1].children;
    let Je = re[re.length - 1];
    (!Je || Je.type !== "text") && (Je = Ge(), Je.position = {
      start: r$(Me.start),
      end: void 0
    }, re.push(Je)), this.stack.push(Je);
  }
  function q(Me) {
    const We = this.stack.pop();
    We.value += this.sliceSerialize(Me), We.position.end = r$(Me.end);
  }
  function H(Me) {
    const We = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const re = We.children[We.children.length - 1];
      re.position.end = r$(Me.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && e.canContainEols.includes(We.type) && (F.call(this, Me), q.call(this, Me));
  }
  function Z() {
    this.data.atHardBreak = !0;
  }
  function V() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.value = Me;
  }
  function K() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.value = Me;
  }
  function X() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.value = Me;
  }
  function J() {
    const Me = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const We = this.data.referenceType || "shortcut";
      Me.type += "Reference", Me.referenceType = We, delete Me.url, delete Me.title;
    } else delete Me.identifier, delete Me.label;
    this.data.referenceType = void 0;
  }
  function te() {
    const Me = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const We = this.data.referenceType || "shortcut";
      Me.type += "Reference", Me.referenceType = We, delete Me.url, delete Me.title;
    } else delete Me.identifier, delete Me.label;
    this.data.referenceType = void 0;
  }
  function ne(Me) {
    const We = this.sliceSerialize(Me),
      re = this.stack[this.stack.length - 2];
    re.label = Tdr(We), re.identifier = H4(We).toLowerCase();
  }
  function ie() {
    const Me = this.stack[this.stack.length - 1],
      We = this.resume(),
      re = this.stack[this.stack.length - 1];
    if (this.data.inReference = !0, re.type === "link") {
      const Je = Me.children;
      re.children = Je;
    } else re.alt = We;
  }
  function W() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.url = Me;
  }
  function oe() {
    const Me = this.resume(),
      We = this.stack[this.stack.length - 1];
    We.title = Me;
  }
  function le() {
    this.data.inReference = void 0;
  }
  function Q() {
    this.data.referenceType = "collapsed";
  }
  function ce(Me) {
    const We = this.resume(),
      re = this.stack[this.stack.length - 1];
    re.label = We, re.identifier = H4(this.sliceSerialize(Me)).toLowerCase(), this.data.referenceType = "full";
  }
  function de(Me) {
    this.data.characterReferenceType = Me.type;
  }
  function pe(Me) {
    const We = this.sliceSerialize(Me),
      re = this.data.characterReferenceType;
    let Je;
    re ? (Je = jMt(We, re === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : Je = dRe(We);
    const rt = this.stack[this.stack.length - 1];
    rt.value += Je;
  }
  function ye(Me) {
    const We = this.stack.pop();
    We.position.end = r$(Me.end);
  }
  function ue(Me) {
    q.call(this, Me);
    const We = this.stack[this.stack.length - 1];
    We.url = this.sliceSerialize(Me);
  }
  function ge(Me) {
    q.call(this, Me);
    const We = this.stack[this.stack.length - 1];
    We.url = "mailto:" + this.sliceSerialize(Me);
  }
  function we() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function Ce() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function Ae() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function Se() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function je() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function He() {
    return {
      type: "heading",
      depth: 0,
      children: []
    };
  }
  function Ue() {
    return {
      type: "break"
    };
  }
  function et() {
    return {
      type: "html",
      value: ""
    };
  }
  function ut() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function nt() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function Ve(Me) {
    return {
      type: "list",
      ordered: Me.type === "listOrdered",
      start: null,
      spread: Me._spread,
      children: []
    };
  }
  function Ie(Me) {
    return {
      type: "listItem",
      spread: Me._spread,
      checked: null,
      children: []
    };
  }
  function De() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function Ze() {
    return {
      type: "strong",
      children: []
    };
  }
  function Ge() {
    return {
      type: "text",
      value: ""
    };
  }
  function at() {
    return {
      type: "thematicBreak"
    };
  }
}
function r$(r) {
  return {
    line: r.line,
    column: r.column,
    offset: r.offset
  };
}
function JPt(r, e) {
  let a = -1;
  for (; ++a < e.length;) {
    const s = e[a];
    Array.isArray(s) ? JPt(r, s) : Zgr(r, s);
  }
}
function Zgr(r, e) {
  let a;
  for (a in e) if (ejt.call(e, a)) switch (a) {
    case "canContainEols":
      {
        const s = e[a];
        s && r[a].push(...s);
        break;
      }
    case "transforms":
      {
        const s = e[a];
        s && r[a].push(...s);
        break;
      }
    case "enter":
    case "exit":
      {
        const s = e[a];
        s && Object.assign(r[a], s);
        break;
      }
  }
}
function QPt(r, e) {
  throw r ? new Error("Cannot close `" + r.type + "` (" + IJ({
    start: r.start,
    end: r.end
  }) + "): a different token (`" + e.type + "`, " + IJ({
    start: e.start,
    end: e.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + e.type + "`, " + IJ({
    start: e.start,
    end: e.end
  }) + ") is still open");
}
var ejt,
  G5i = Te({
    "index.js"() {
      vMt(), U5i(), Adr(), M6i(), Xfe(), PMt(), Khr(), ejt = {}.hasOwnProperty, i(Hgr, "fromMarkdown"), i(Vgr, "compiler"), i(r$, "point"), i(JPt, "configure"), i(Zgr, "extension"), i(QPt, "defaultOnError");
    }
  }),
  W5i = Te({
    "index.js"() {
      G5i();
    }
  });
function Kgr(r) {
  const e = this;
  e.parser = a;
  function a(s) {
    return Hgr(s, {
      ...e.data("settings"),
      ...r,
      extensions: e.data("micromarkExtensions") || [],
      mdastExtensions: e.data("fromMarkdownExtensions") || []
    });
  }
  i(a, "parser");
}
var H5i = Te({
    "index.js"() {
      W5i(), i(Kgr, "remarkParse");
    }
  }),
  V5i = Te({
    "index.js"() {
      H5i();
    }
  });
function Xgr(r, e) {
  const a = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: r.wrap(r.all(e), !0)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var Z5i = Te({
  "blockquote.js"() {
    "";

    i(Xgr, "blockquote");
  }
});
function Ygr(r, e) {
  const a = {
    type: "element",
    tagName: "br",
    properties: {},
    children: []
  };
  return r.patch(e, a), [r.applyData(e, a), {
    type: "text",
    value: `
`
  }];
}
var K5i = Te({
  "break.js"() {
    "";

    i(Ygr, "hardBreak");
  }
});
function Jgr(r, e) {
  const a = e.value ? e.value + `
` : "",
    s = {};
  e.lang && (s.className = ["language-" + e.lang]);
  let l = {
    type: "element",
    tagName: "code",
    properties: s,
    children: [{
      type: "text",
      value: a
    }]
  };
  return e.meta && (l.data = {
    meta: e.meta
  }), r.patch(e, l), l = r.applyData(e, l), l = {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [l]
  }, r.patch(e, l), l;
}
var X5i = Te({
  "code.js"() {
    "";

    i(Jgr, "code");
  }
});
function Qgr(r, e) {
  const a = {
    type: "element",
    tagName: "del",
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var Y5i = Te({
  "delete.js"() {
    "";

    i(Qgr, "strikethrough");
  }
});
function ebr(r, e) {
  const a = {
    type: "element",
    tagName: "em",
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var J5i = Te({
  "emphasis.js"() {
    "";

    i(ebr, "emphasis");
  }
});
function tbr(r, e) {
  const a = typeof r.options.clobberPrefix == "string" ? r.options.clobberPrefix : "user-content-",
    s = String(e.identifier).toUpperCase(),
    l = qB(s.toLowerCase()),
    u = r.footnoteOrder.indexOf(s);
  let p,
    m = r.footnoteCounts.get(s);
  m === void 0 ? (m = 0, r.footnoteOrder.push(s), p = r.footnoteOrder.length) : p = u + 1, m += 1, r.footnoteCounts.set(s, m);
  const b = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + a + "fn-" + l,
      id: a + "fnref-" + l + (m > 1 ? "-" + m : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{
      type: "text",
      value: String(p)
    }]
  };
  r.patch(e, b);
  const g = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [b]
  };
  return r.patch(e, g), r.applyData(e, g);
}
var Q5i = Te({
  "footnote-reference.js"() {
    CJ(), i(tbr, "footnoteReference");
  }
});
function nbr(r, e) {
  const a = {
    type: "element",
    tagName: "h" + e.depth,
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var eCi = Te({
  "heading.js"() {
    "";

    i(nbr, "heading");
  }
});
function rbr(r, e) {
  if (r.options.allowDangerousHtml) {
    const a = {
      type: "raw",
      value: e.value
    };
    return r.patch(e, a), r.applyData(e, a);
  }
}
var tCi = Te({
  "html.js"() {
    "";

    i(rbr, "html");
  }
});
function tjt(r, e) {
  const a = e.referenceType;
  let s = "]";
  if (a === "collapsed" ? s += "[]" : a === "full" && (s += "[" + (e.label || e.identifier) + "]"), e.type === "imageReference") return [{
    type: "text",
    value: "![" + e.alt + s
  }];
  const l = r.all(e),
    u = l[0];
  u && u.type === "text" ? u.value = "[" + u.value : l.unshift({
    type: "text",
    value: "["
  });
  const p = l[l.length - 1];
  return p && p.type === "text" ? p.value += s : l.push({
    type: "text",
    value: s
  }), l;
}
var ibr = Te({
  "revert.js"() {
    "";

    i(tjt, "revert");
  }
});
function abr(r, e) {
  const a = String(e.identifier).toUpperCase(),
    s = r.definitionById.get(a);
  if (!s) return tjt(r, e);
  const l = {
    src: qB(s.url || ""),
    alt: e.alt
  };
  s.title !== null && s.title !== void 0 && (l.title = s.title);
  const u = {
    type: "element",
    tagName: "img",
    properties: l,
    children: []
  };
  return r.patch(e, u), r.applyData(e, u);
}
var nCi = Te({
  "image-reference.js"() {
    CJ(), ibr(), i(abr, "imageReference");
  }
});
function obr(r, e) {
  const a = {
    src: qB(e.url)
  };
  e.alt !== null && e.alt !== void 0 && (a.alt = e.alt), e.title !== null && e.title !== void 0 && (a.title = e.title);
  const s = {
    type: "element",
    tagName: "img",
    properties: a,
    children: []
  };
  return r.patch(e, s), r.applyData(e, s);
}
var rCi = Te({
  "image.js"() {
    CJ(), i(obr, "image");
  }
});
function sbr(r, e) {
  const a = {
    type: "text",
    value: e.value.replace(/\r?\n|\r/g, " ")
  };
  r.patch(e, a);
  const s = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [a]
  };
  return r.patch(e, s), r.applyData(e, s);
}
var iCi = Te({
  "inline-code.js"() {
    "";

    i(sbr, "inlineCode");
  }
});
function cbr(r, e) {
  const a = String(e.identifier).toUpperCase(),
    s = r.definitionById.get(a);
  if (!s) return tjt(r, e);
  const l = {
    href: qB(s.url || "")
  };
  s.title !== null && s.title !== void 0 && (l.title = s.title);
  const u = {
    type: "element",
    tagName: "a",
    properties: l,
    children: r.all(e)
  };
  return r.patch(e, u), r.applyData(e, u);
}
var aCi = Te({
  "link-reference.js"() {
    CJ(), ibr(), i(cbr, "linkReference");
  }
});
function lbr(r, e) {
  const a = {
    href: qB(e.url)
  };
  e.title !== null && e.title !== void 0 && (a.title = e.title);
  const s = {
    type: "element",
    tagName: "a",
    properties: a,
    children: r.all(e)
  };
  return r.patch(e, s), r.applyData(e, s);
}
var oCi = Te({
  "link.js"() {
    CJ(), i(lbr, "link");
  }
});
function ubr(r, e, a) {
  const s = r.all(e),
    l = a ? dbr(a) : njt(e),
    u = {},
    p = [];
  if (typeof e.checked == "boolean") {
    const _ = s[0];
    let k;
    _ && _.type === "element" && _.tagName === "p" ? k = _ : (k = {
      type: "element",
      tagName: "p",
      properties: {},
      children: []
    }, s.unshift(k)), k.children.length > 0 && k.children.unshift({
      type: "text",
      value: " "
    }), k.children.unshift({
      type: "element",
      tagName: "input",
      properties: {
        type: "checkbox",
        checked: e.checked,
        disabled: !0
      },
      children: []
    }), u.className = ["task-list-item"];
  }
  let m = -1;
  for (; ++m < s.length;) {
    const _ = s[m];
    (l || m !== 0 || _.type !== "element" || _.tagName !== "p") && p.push({
      type: "text",
      value: `
`
    }), _.type === "element" && _.tagName === "p" && !l ? p.push(..._.children) : p.push(_);
  }
  const b = s[s.length - 1];
  b && (l || b.type !== "element" || b.tagName !== "p") && p.push({
    type: "text",
    value: `
`
  });
  const g = {
    type: "element",
    tagName: "li",
    properties: u,
    children: p
  };
  return r.patch(e, g), r.applyData(e, g);
}
function dbr(r) {
  let e = !1;
  if (r.type === "list") {
    e = r.spread || !1;
    const a = r.children;
    let s = -1;
    for (; !e && ++s < a.length;) e = njt(a[s]);
  }
  return e;
}
function njt(r) {
  const e = r.spread;
  return e ?? r.children.length > 1;
}
var sCi = Te({
  "list-item.js"() {
    "";

    i(ubr, "listItem"), i(dbr, "listLoose"), i(njt, "listItemLoose");
  }
});
function pbr(r, e) {
  const a = {},
    s = r.all(e);
  let l = -1;
  for (typeof e.start == "number" && e.start !== 1 && (a.start = e.start); ++l < s.length;) {
    const p = s[l];
    if (p.type === "element" && p.tagName === "li" && p.properties && Array.isArray(p.properties.className) && p.properties.className.includes("task-list-item")) {
      a.className = ["contains-task-list"];
      break;
    }
  }
  const u = {
    type: "element",
    tagName: e.ordered ? "ol" : "ul",
    properties: a,
    children: r.wrap(s, !0)
  };
  return r.patch(e, u), r.applyData(e, u);
}
var cCi = Te({
  "list.js"() {
    "";

    i(pbr, "list");
  }
});
function mbr(r, e) {
  const a = {
    type: "element",
    tagName: "p",
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var lCi = Te({
  "paragraph.js"() {
    "";

    i(mbr, "paragraph");
  }
});
function fbr(r, e) {
  const a = {
    type: "root",
    children: r.wrap(r.all(e))
  };
  return r.patch(e, a), r.applyData(e, a);
}
var uCi = Te({
  "root.js"() {
    "";

    i(fbr, "root");
  }
});
function hbr(r, e) {
  const a = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var dCi = Te({
  "strong.js"() {
    "";

    i(hbr, "strong");
  }
});
function gbr(r, e) {
  const a = r.all(e),
    s = a.shift(),
    l = [];
  if (s) {
    const p = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: r.wrap([s], !0)
    };
    r.patch(e.children[0], p), l.push(p);
  }
  if (a.length > 0) {
    const p = {
        type: "element",
        tagName: "tbody",
        properties: {},
        children: r.wrap(a, !0)
      },
      m = EC(e.children[1]),
      b = Gfe(e.children[e.children.length - 1]);
    m && b && (p.position = {
      start: m,
      end: b
    }), l.push(p);
  }
  const u = {
    type: "element",
    tagName: "table",
    properties: {},
    children: r.wrap(l, !0)
  };
  return r.patch(e, u), r.applyData(e, u);
}
var pCi = Te({
  "table.js"() {
    Wfe(), i(gbr, "table");
  }
});
function bbr(r, e, a) {
  const s = a ? a.children : void 0,
    u = (s ? s.indexOf(e) : 1) === 0 ? "th" : "td",
    p = a && a.type === "table" ? a.align : void 0,
    m = p ? p.length : e.children.length;
  let b = -1;
  const g = [];
  for (; ++b < m;) {
    const k = e.children[b],
      x = {},
      C = p ? p[b] : void 0;
    C && (x.align = C);
    let E = {
      type: "element",
      tagName: u,
      properties: x,
      children: []
    };
    k && (E.children = r.all(k), r.patch(k, E), E = r.applyData(k, E)), g.push(E);
  }
  const _ = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: r.wrap(g, !0)
  };
  return r.patch(e, _), r.applyData(e, _);
}
var mCi = Te({
  "table-row.js"() {
    "";

    i(bbr, "tableRow");
  }
});
function ybr(r, e) {
  const a = {
    type: "element",
    tagName: "td",
    properties: {},
    children: r.all(e)
  };
  return r.patch(e, a), r.applyData(e, a);
}
var fCi = Te({
  "table-cell.js"() {
    "";

    i(ybr, "tableCell");
  }
});
function wbr(r) {
  const e = String(r),
    a = /\r?\n|\r/g;
  let s = a.exec(e),
    l = 0;
  const u = [];
  for (; s;) u.push(rjt(e.slice(l, s.index), l > 0, !0), s[0]), l = s.index + s[0].length, s = a.exec(e);
  return u.push(rjt(e.slice(l), l > 0, !1)), u.join("");
}
function rjt(r, e, a) {
  let s = 0,
    l = r.length;
  if (e) {
    let u = r.codePointAt(s);
    for (; u === ijt || u === ajt;) s++, u = r.codePointAt(s);
  }
  if (a) {
    let u = r.codePointAt(l - 1);
    for (; u === ijt || u === ajt;) l--, u = r.codePointAt(l - 1);
  }
  return l > s ? r.slice(s, l) : "";
}
var ijt,
  ajt,
  hCi = Te({
    "index.js"() {
      ijt = 9, ajt = 32, i(wbr, "trimLines"), i(rjt, "trimLine");
    }
  });
function _br(r, e) {
  const a = {
    type: "text",
    value: wbr(String(e.value))
  };
  return r.patch(e, a), r.applyData(e, a);
}
var gCi = Te({
  "text.js"() {
    hCi(), i(_br, "text");
  }
});
function vbr(r, e) {
  const a = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  return r.patch(e, a), r.applyData(e, a);
}
var bCi = Te({
  "thematic-break.js"() {
    "";

    i(vbr, "thematicBreak");
  }
});
function ihe() {}
var kbr,
  yCi = Te({
    "index.js"() {
      Z5i(), K5i(), X5i(), Y5i(), J5i(), Q5i(), eCi(), tCi(), nCi(), rCi(), iCi(), aCi(), oCi(), sCi(), cCi(), lCi(), uCi(), dCi(), pCi(), mCi(), fCi(), gCi(), bCi(), kbr = {
        blockquote: Xgr,
        break: Ygr,
        code: Jgr,
        delete: Qgr,
        emphasis: ebr,
        footnoteReference: tbr,
        heading: nbr,
        html: rbr,
        imageReference: abr,
        image: obr,
        inlineCode: sbr,
        linkReference: cbr,
        link: lbr,
        listItem: ubr,
        list: pbr,
        paragraph: mbr,
        root: fbr,
        strong: hbr,
        table: gbr,
        tableCell: ybr,
        tableRow: bbr,
        text: _br,
        thematicBreak: vbr,
        toml: ihe,
        yaml: ihe,
        definition: ihe,
        footnoteDefinition: ihe
      }, i(ihe, "ignore");
    }
  });
function xbr(r, e) {
  const a = [{
    type: "text",
    value: "\u21A9"
  }];
  return e > 1 && a.push({
    type: "element",
    tagName: "sup",
    properties: {},
    children: [{
      type: "text",
      value: String(e)
    }]
  }), a;
}
function Cbr(r, e) {
  return "Back to reference " + (r + 1) + (e > 1 ? "-" + e : "");
}
function Sbr(r) {
  const e = typeof r.options.clobberPrefix == "string" ? r.options.clobberPrefix : "user-content-",
    a = r.options.footnoteBackContent || xbr,
    s = r.options.footnoteBackLabel || Cbr,
    l = r.options.footnoteLabel || "Footnotes",
    u = r.options.footnoteLabelTagName || "h2",
    p = r.options.footnoteLabelProperties || {
      className: ["sr-only"]
    },
    m = [];
  let b = -1;
  for (; ++b < r.footnoteOrder.length;) {
    const g = r.footnoteById.get(r.footnoteOrder[b]);
    if (!g) continue;
    const _ = r.all(g),
      k = String(g.identifier).toUpperCase(),
      x = qB(k.toLowerCase());
    let C = 0;
    const E = [],
      A = r.footnoteCounts.get(k);
    for (; A !== void 0 && ++C <= A;) {
      E.length > 0 && E.push({
        type: "text",
        value: " "
      });
      let R = typeof a == "string" ? a : a(b, C);
      typeof R == "string" && (R = {
        type: "text",
        value: R
      }), E.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + e + "fnref-" + x + (C > 1 ? "-" + C : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof s == "string" ? s : s(b, C),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(R) ? R : [R]
      });
    }
    const $ = _[_.length - 1];
    if ($ && $.type === "element" && $.tagName === "p") {
      const R = $.children[$.children.length - 1];
      R && R.type === "text" ? R.value += " " : $.children.push({
        type: "text",
        value: " "
      }), $.children.push(...E);
    } else _.push(...E);
    const I = {
      type: "element",
      tagName: "li",
      properties: {
        id: e + "fn-" + x
      },
      children: r.wrap(_, !0)
    };
    r.patch(g, I), m.push(I);
  }
  if (m.length !== 0) return {
    type: "element",
    tagName: "section",
    properties: {
      dataFootnotes: !0,
      className: ["footnotes"]
    },
    children: [{
      type: "element",
      tagName: u,
      properties: {
        ...uP(p),
        id: "footnote-label"
      },
      children: [{
        type: "text",
        value: l
      }]
    }, {
      type: "text",
      value: `
`
    }, {
      type: "element",
      tagName: "ol",
      properties: {},
      children: r.wrap(m, !0)
    }, {
      type: "text",
      value: `
`
    }]
  };
}
var wCi = Te({
  "footer.js"() {
    NNe(), CJ(), i(xbr, "defaultFootnoteBackContent"), i(Cbr, "defaultFootnoteBackLabel"), i(Sbr, "footer");
  }
});
function Ebr(r, e) {
  const a = e || Nbr,
    s = new Map(),
    l = new Map(),
    u = new Map(),
    p = {
      ...kbr,
      ...a.handlers
    },
    m = {
      all: g,
      applyData: Tbr,
      definitionById: s,
      footnoteById: l,
      footnoteCounts: u,
      footnoteOrder: [],
      handlers: p,
      one: b,
      options: a,
      patch: Abr,
      wrap: Ibr
    };
  return U4(r, function (_) {
    if (_.type === "definition" || _.type === "footnoteDefinition") {
      const k = _.type === "definition" ? s : l,
        x = String(_.identifier).toUpperCase();
      k.has(x) || k.set(x, _);
    }
  }), m;
  function b(_, k) {
    const x = _.type,
      C = m.handlers[x];
    if (MRe.call(m.handlers, x) && C) return C(m, _, k);
    if (m.options.passThrough && m.options.passThrough.includes(x)) {
      if ("children" in _) {
        const {
            children: A,
            ...$
          } = _,
          I = uP($);
        return I.children = m.all(_), I;
      }
      return uP(_);
    }
    return (m.options.unknownHandler || $br)(m, _, k);
  }
  i(b, "one");
  function g(_) {
    const k = [];
    if ("children" in _) {
      const x = _.children;
      let C = -1;
      for (; ++C < x.length;) {
        const E = m.one(x[C], _);
        if (E) {
          if (C && x[C - 1].type === "break" && (!Array.isArray(E) && E.type === "text" && (E.value = ojt(E.value)), !Array.isArray(E) && E.type === "element")) {
            const A = E.children[0];
            A && A.type === "text" && (A.value = ojt(A.value));
          }
          Array.isArray(E) ? k.push(...E) : k.push(E);
        }
      }
    }
    return k;
  }
  i(g, "all");
}
function Abr(r, e) {
  r.position && (e.position = XRt(r));
}
function Tbr(r, e) {
  let a = e;
  if (r && r.data) {
    const s = r.data.hName,
      l = r.data.hChildren,
      u = r.data.hProperties;
    if (typeof s == "string") if (a.type === "element") a.tagName = s;else {
      const p = "children" in a ? a.children : [a];
      a = {
        type: "element",
        tagName: s,
        properties: {},
        children: p
      };
    }
    a.type === "element" && u && Object.assign(a.properties, uP(u)), "children" in a && a.children && l !== null && l !== void 0 && (a.children = l);
  }
  return a;
}
function $br(r, e) {
  const a = e.data || {},
    s = "value" in e && !(MRe.call(a, "hProperties") || MRe.call(a, "hChildren")) ? {
      type: "text",
      value: e.value
    } : {
      type: "element",
      tagName: "div",
      properties: {},
      children: r.all(e)
    };
  return r.patch(e, s), r.applyData(e, s);
}
function Ibr(r, e) {
  const a = [];
  let s = -1;
  for (e && a.push({
    type: "text",
    value: `
`
  }); ++s < r.length;) s && a.push({
    type: "text",
    value: `
`
  }), a.push(r[s]);
  return e && r.length > 0 && a.push({
    type: "text",
    value: `
`
  }), a;
}
function ojt(r) {
  let e = 0,
    a = r.charCodeAt(e);
  for (; a === 9 || a === 32;) e++, a = r.charCodeAt(e);
  return r.slice(e);
}
var MRe,
  Nbr,
  _Ci = Te({
    "state.js"() {
      NNe(), $fe(), Wfe(), yCi(), MRe = {}.hasOwnProperty, Nbr = {}, i(Ebr, "createState"), i(Abr, "patch"), i(Tbr, "applyData"), i($br, "defaultUnknownHandler"), i(Ibr, "wrap"), i(ojt, "trimMarkdownSpaceStart");
    }
  });
function sjt(r, e) {
  const a = Ebr(r, e),
    s = a.one(r, void 0),
    l = Sbr(a),
    u = Array.isArray(s) ? {
      type: "root",
      children: s
    } : s || {
      type: "root",
      children: []
    };
  return l && ("children" in u, u.children.push({
    type: "text",
    value: `
`
  }, l)), u;
}
var vCi = Te({
    "index.js"() {
      qS(), wCi(), _Ci(), i(sjt, "toHast");
    }
  }),
  kCi = Te({
    "index.js"() {
      vCi();
    }
  });
function Rbr(r, e) {
  return r && "run" in r ? async function (a, s) {
    const l = sjt(a, {
      file: s,
      ...e
    });
    await r.run(l, s);
  } : function (a, s) {
    return sjt(a, {
      file: s,
      ...(r || e)
    });
  };
}
var xCi = Te({
    "index.js"() {
      kCi(), i(Rbr, "remarkRehype");
    }
  }),
  CCi = Te({
    "index.js"() {
      xCi();
    }
  });
function cjt(r) {
  if (r) throw r;
}