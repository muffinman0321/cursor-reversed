function y51(t) {
  const e = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: s(ge),
      autolinkProtocol: P,
      autolinkEmail: P,
      atxHeading: s(pe),
      blockQuote: s(le),
      characterEscape: P,
      characterReference: P,
      codeFenced: s(ce),
      codeFencedFenceInfo: o,
      codeFencedFenceMeta: o,
      codeIndented: s(ce, o),
      codeText: s(ae, o),
      codeTextData: P,
      data: P,
      codeFlowValue: P,
      definition: s(de),
      definitionDestinationString: o,
      definitionLabelString: o,
      definitionTitleString: o,
      emphasis: s(ue),
      hardBreakEscape: s(me),
      hardBreakTrailing: s(me),
      htmlFlow: s(fe, o),
      htmlFlowData: P,
      htmlText: s(fe, o),
      htmlTextData: P,
      image: s(be),
      label: o,
      link: s(ge),
      listItem: s(Ee),
      listItemValue: h,
      listOrdered: s(_e, d),
      listUnordered: s(_e),
      paragraph: s(ye),
      reference: X,
      referenceString: o,
      resourceDestinationString: o,
      resourceTitleString: o,
      setextHeading: s(pe),
      strong: s(Te),
      thematicBreak: s(De)
    },
    exit: {
      atxHeading: l(),
      atxHeadingSequence: w,
      autolink: l(),
      autolinkEmail: oe,
      autolinkProtocol: se,
      blockQuote: l(),
      characterEscapeValue: M,
      characterReferenceMarkerHexadecimal: te,
      characterReferenceMarkerNumeric: te,
      characterReferenceValue: ie,
      characterReference: re,
      codeFenced: l(_),
      codeFencedFence: g,
      codeFencedFenceInfo: p,
      codeFencedFenceMeta: f,
      codeFlowValue: M,
      codeIndented: l(b),
      codeText: l($),
      codeTextData: M,
      data: M,
      definition: l(),
      definitionDestinationString: k,
      definitionLabelString: y,
      definitionTitleString: S,
      emphasis: l(),
      hardBreakEscape: l(O),
      hardBreakTrailing: l(O),
      htmlFlow: l(U),
      htmlFlowData: M,
      htmlText: l(j),
      htmlTextData: M,
      image: l(W),
      label: K,
      labelText: z,
      lineEnding: N,
      link: l(H),
      listItem: l(),
      listOrdered: l(),
      listUnordered: l(),
      paragraph: l(),
      referenceString: ee,
      resourceDestinationString: G,
      resourceTitleString: Y,
      resource: Q,
      setextHeading: l(A),
      setextHeadingLineSequence: I,
      setextHeadingText: T,
      strong: l(),
      thematicBreak: l()
    }
  };
  oOh(e, (t || {}).mdastExtensions || []);
  const n = {};
  return i;
  function i(Re) {
    let Me = {
      type: "root",
      children: []
    };
    const Fe = {
        stack: [Me],
        tokenStack: [],
        config: e,
        enter: a,
        exit: c,
        buffer: o,
        resume: u,
        data: n
      },
      we = [];
    let $e = -1;
    for (; ++$e < Re.length;) if (Re[$e][1].type === "listOrdered" || Re[$e][1].type === "listUnordered") if (Re[$e][0] === "enter") we.push($e);else {
      const Le = we.pop();
      $e = r(Re, Le, $e);
    }
    for ($e = -1; ++$e < Re.length;) {
      const Le = e[Re[$e][0]];
      Mma.call(Le, Re[$e][1].type) && Le[Re[$e][1].type].call(Object.assign({
        sliceSerialize: Re[$e][2].sliceSerialize
      }, Fe), Re[$e][1]);
    }
    if (Fe.tokenStack.length > 0) {
      const Le = Fe.tokenStack[Fe.tokenStack.length - 1];
      (Le[1] || aOh).call(Fe, void 0, Le[0]);
    }
    for (Me.position = {
      start: vkt(Re.length > 0 ? Re[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: vkt(Re.length > 0 ? Re[Re.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    }, $e = -1; ++$e < e.transforms.length;) Me = e.transforms[$e](Me) || Me;
    return Me;
  }
  function r(Re, Me, Fe) {
    let we = Me - 1,
      $e = -1,
      Le = !1,
      qe,
      Ue,
      Pe,
      Oe;
    for (; ++we <= Fe;) {
      const Je = Re[we];
      switch (Je[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote":
          {
            Je[0] === "enter" ? $e++ : $e--, Oe = void 0;
            break;
          }
        case "lineEndingBlank":
          {
            Je[0] === "enter" && (qe && !Oe && !$e && !Pe && (Pe = we), Oe = void 0);
            break;
          }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          Oe = void 0;
      }
      if (!$e && Je[0] === "enter" && Je[1].type === "listItemPrefix" || $e === -1 && Je[0] === "exit" && (Je[1].type === "listUnordered" || Je[1].type === "listOrdered")) {
        if (qe) {
          let it = we;
          for (Ue = void 0; it--;) {
            const rt = Re[it];
            if (rt[1].type === "lineEnding" || rt[1].type === "lineEndingBlank") {
              if (rt[0] === "exit") continue;
              Ue && (Re[Ue][1].type = "lineEndingBlank", Le = !0), rt[1].type = "lineEnding", Ue = it;
            } else if (!(rt[1].type === "linePrefix" || rt[1].type === "blockQuotePrefix" || rt[1].type === "blockQuotePrefixWhitespace" || rt[1].type === "blockQuoteMarker" || rt[1].type === "listItemIndent")) break;
          }
          Pe && (!Ue || Pe < Ue) && (qe._spread = !0), qe.end = Object.assign({}, Ue ? Re[Ue][1].start : Je[1].end), Re.splice(Ue || we, 0, ["exit", qe, Je[2]]), we++, Fe++;
        }
        if (Je[1].type === "listItemPrefix") {
          const it = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, Je[1].start),
            end: void 0
          };
          qe = it, Re.splice(we, 0, ["enter", it, Je[2]]), we++, Fe++, Pe = void 0, Oe = !0;
        }
      }
    }
    return Re[Me][1]._spread = Le, Fe;
  }
  function s(Re, Me) {
    return Fe;
    function Fe(we) {
      a.call(this, Re(we), we), Me && Me.call(this, we);
    }
  }
  function o() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function a(Re, Me, Fe) {
    this.stack[this.stack.length - 1].children.push(Re), this.stack.push(Re), this.tokenStack.push([Me, Fe || void 0]), Re.position = {
      start: vkt(Me.start),
      end: void 0
    };
  }
  function l(Re) {
    return Me;
    function Me(Fe) {
      Re && Re.call(this, Fe), c.call(this, Fe);
    }
  }
  function c(Re, Me) {
    const Fe = this.stack.pop(),
      we = this.tokenStack.pop();
    if (we) we[0].type !== Re.type && (Me ? Me.call(this, Re, we[0]) : (we[1] || aOh).call(this, Re, we[0]));else throw new Error("Cannot close `" + Re.type + "` (" + kmi({
      start: Re.start,
      end: Re.end
    }) + "): it\u2019s not open");
    Fe.position.end = vkt(Re.end);
  }
  function u() {
    return xpa(this.stack.pop());
  }
  function d() {
    this.data.expectingFirstListItemValue = !0;
  }
  function h(Re) {
    if (this.data.expectingFirstListItemValue) {
      const Me = this.stack[this.stack.length - 2];
      Me.start = Number.parseInt(this.sliceSerialize(Re), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function p() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.lang = Re;
  }
  function f() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.meta = Re;
  }
  function g() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
  }
  function _() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.value = Re.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function b() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.value = Re.replace(/(\r?\n|\r)$/g, "");
  }
  function y(Re) {
    const Me = this.resume(),
      Fe = this.stack[this.stack.length - 1];
    Fe.label = Me, Fe.identifier = m5e(this.sliceSerialize(Re)).toLowerCase();
  }
  function S() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.title = Re;
  }
  function k() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.url = Re;
  }
  function w(Re) {
    const Me = this.stack[this.stack.length - 1];
    if (!Me.depth) {
      const Fe = this.sliceSerialize(Re).length;
      Me.depth = Fe;
    }
  }
  function T() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function I(Re) {
    const Me = this.stack[this.stack.length - 1];
    Me.depth = this.sliceSerialize(Re).codePointAt(0) === 61 ? 1 : 2;
  }
  function A() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function P(Re) {
    const Fe = this.stack[this.stack.length - 1].children;
    let we = Fe[Fe.length - 1];
    (!we || we.type !== "text") && (we = Ce(), we.position = {
      start: vkt(Re.start),
      end: void 0
    }, Fe.push(we)), this.stack.push(we);
  }
  function M(Re) {
    const Me = this.stack.pop();
    Me.value += this.sliceSerialize(Re), Me.position.end = vkt(Re.end);
  }
  function N(Re) {
    const Me = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const Fe = Me.children[Me.children.length - 1];
      Fe.position.end = vkt(Re.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && e.canContainEols.includes(Me.type) && (P.call(this, Re), M.call(this, Re));
  }
  function O() {
    this.data.atHardBreak = !0;
  }
  function U() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.value = Re;
  }
  function j() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.value = Re;
  }
  function $() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.value = Re;
  }
  function H() {
    const Re = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const Me = this.data.referenceType || "shortcut";
      Re.type += "Reference", Re.referenceType = Me, delete Re.url, delete Re.title;
    } else delete Re.identifier, delete Re.label;
    this.data.referenceType = void 0;
  }
  function W() {
    const Re = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const Me = this.data.referenceType || "shortcut";
      Re.type += "Reference", Re.referenceType = Me, delete Re.url, delete Re.title;
    } else delete Re.identifier, delete Re.label;
    this.data.referenceType = void 0;
  }
  function z(Re) {
    const Me = this.sliceSerialize(Re),
      Fe = this.stack[this.stack.length - 2];
    Fe.label = iL1(Me), Fe.identifier = m5e(Me).toLowerCase();
  }
  function K() {
    const Re = this.stack[this.stack.length - 1],
      Me = this.resume(),
      Fe = this.stack[this.stack.length - 1];
    if (this.data.inReference = !0, Fe.type === "link") {
      const we = Re.children;
      Fe.children = we;
    } else Fe.alt = Me;
  }
  function G() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.url = Re;
  }
  function Y() {
    const Re = this.resume(),
      Me = this.stack[this.stack.length - 1];
    Me.title = Re;
  }
  function Q() {
    this.data.inReference = void 0;
  }
  function X() {
    this.data.referenceType = "collapsed";
  }
  function ee(Re) {
    const Me = this.resume(),
      Fe = this.stack[this.stack.length - 1];
    Fe.label = Me, Fe.identifier = m5e(this.sliceSerialize(Re)).toLowerCase(), this.data.referenceType = "full";
  }
  function te(Re) {
    this.data.characterReferenceType = Re.type;
  }
  function ie(Re) {
    const Me = this.sliceSerialize(Re),
      Fe = this.data.characterReferenceType;
    let we;
    Fe ? (we = CDh(Me, Fe === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : we = Dpa(Me);
    const $e = this.stack[this.stack.length - 1];
    $e.value += we;
  }
  function re(Re) {
    const Me = this.stack.pop();
    Me.position.end = vkt(Re.end);
  }
  function se(Re) {
    M.call(this, Re);
    const Me = this.stack[this.stack.length - 1];
    Me.url = this.sliceSerialize(Re);
  }
  function oe(Re) {
    M.call(this, Re);
    const Me = this.stack[this.stack.length - 1];
    Me.url = "mailto:" + this.sliceSerialize(Re);
  }
  function le() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function ce() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function ae() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function de() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function ue() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function pe() {
    return {
      type: "heading",
      depth: 0,
      children: []
    };
  }
  function me() {
    return {
      type: "break"
    };
  }
  function fe() {
    return {
      type: "html",
      value: ""
    };
  }
  function be() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function ge() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function _e(Re) {
    return {
      type: "list",
      ordered: Re.type === "listOrdered",
      start: null,
      spread: Re._spread,
      children: []
    };
  }
  function Ee(Re) {
    return {
      type: "listItem",
      spread: Re._spread,
      checked: null,
      children: []
    };
  }
  function ye() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function Te() {
    return {
      type: "strong",
      children: []
    };
  }
  function Ce() {
    return {
      type: "text",
      value: ""
    };
  }
  function De() {
    return {
      type: "thematicBreak"
    };
  }
}
function vkt(t) {
  return {
    line: t.line,
    column: t.column,
    offset: t.offset
  };
}
function oOh(t, e) {
  let n = -1;
  for (; ++n < e.length;) {
    const i = e[n];
    Array.isArray(i) ? oOh(t, i) : S51(t, i);
  }
}
function S51(t, e) {
  let n;
  for (n in e) if (Mma.call(e, n)) switch (n) {
    case "canContainEols":
      {
        const i = e[n];
        i && t[n].push(...i);
        break;
      }
    case "transforms":
      {
        const i = e[n];
        i && t[n].push(...i);
        break;
      }
    case "enter":
    case "exit":
      {
        const i = e[n];
        i && Object.assign(t[n], i);
        break;
      }
  }
}
function aOh(t, e) {
  throw t ? new Error("Cannot close `" + t.type + "` (" + kmi({
    start: t.start,
    end: t.end
  }) + "): a different token (`" + e.type + "`, " + kmi({
    start: e.start,
    end: e.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + e.type + "`, " + kmi({
    start: e.start,
    end: e.end
  }) + ") is still open");
}
var Mma,
  k51 = L({
    "index.js"() {
      E(), TDh(), sL1(), mmi(), Lpa(), g51(), m51(), _51(), MLh(), Apa(), Mma = {}.hasOwnProperty;
    }
  });
function w51(t) {
  const e = this;
  e.parser = n;
  function n(i) {
    return b51(i, {
      ...e.data("settings"),
      ...t,
      extensions: e.data("micromarkExtensions") || [],
      mdastExtensions: e.data("fromMarkdownExtensions") || []
    });
  }
}
var C51 = L({
  "index.js"() {
    E(), k51();
  }
});
function T51(t, e) {
  const n = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: t.wrap(t.all(e), !0)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var E51 = L({
  "blockquote.js"() {
    "";

    E();
  }
});
function I51(t, e) {
  const n = {
    type: "element",
    tagName: "br",
    properties: {},
    children: []
  };
  return t.patch(e, n), [t.applyData(e, n), {
    type: "text",
    value: `
`
  }];
}
var x51 = L({
  "break.js"() {
    "";

    E();
  }
});
function A51(t, e) {
  const n = e.value ? e.value + `
` : "",
    i = {};
  e.lang && (i.className = ["language-" + e.lang]);
  let r = {
    type: "element",
    tagName: "code",
    properties: i,
    children: [{
      type: "text",
      value: n
    }]
  };
  return e.meta && (r.data = {
    meta: e.meta
  }), t.patch(e, r), r = t.applyData(e, r), r = {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [r]
  }, t.patch(e, r), r;
}
var R51 = L({
  "code.js"() {
    "";

    E();
  }
});
function P51(t, e) {
  const n = {
    type: "element",
    tagName: "del",
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var M51 = L({
  "delete.js"() {
    "";

    E();
  }
});
function D51(t, e) {
  const n = {
    type: "element",
    tagName: "em",
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var N51 = L({
  "emphasis.js"() {
    "";

    E();
  }
});
function L51(t, e) {
  const n = typeof t.options.clobberPrefix == "string" ? t.options.clobberPrefix : "user-content-",
    i = String(e.identifier).toUpperCase(),
    r = mSn(i.toLowerCase()),
    s = t.footnoteOrder.indexOf(i);
  let o,
    a = t.footnoteCounts.get(i);
  a === void 0 ? (a = 0, t.footnoteOrder.push(i), o = t.footnoteOrder.length) : o = s + 1, a += 1, t.footnoteCounts.set(i, a);
  const l = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + n + "fn-" + r,
      id: n + "fnref-" + r + (a > 1 ? "-" + a : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{
      type: "text",
      value: String(o)
    }]
  };
  t.patch(e, l);
  const c = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [l]
  };
  return t.patch(e, c), t.applyData(e, c);
}
var O51 = L({
  "footnote-reference.js"() {
    E(), fSn();
  }
});
function F51(t, e) {
  const n = {
    type: "element",
    tagName: "h" + e.depth,
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var B51 = L({
  "heading.js"() {
    "";

    E();
  }
});
function U51(t, e) {
  if (t.options.allowDangerousHtml) {
    const n = {
      type: "raw",
      value: e.value
    };
    return t.patch(e, n), t.applyData(e, n);
  }
}
var j51 = L({
  "html.js"() {
    "";

    E();
  }
});
function lOh(t, e) {
  const n = e.referenceType;
  let i = "]";
  if (n === "collapsed" ? i += "[]" : n === "full" && (i += "[" + (e.label || e.identifier) + "]"), e.type === "imageReference") return [{
    type: "text",
    value: "![" + e.alt + i
  }];
  const r = t.all(e),
    s = r[0];
  s && s.type === "text" ? s.value = "[" + s.value : r.unshift({
    type: "text",
    value: "["
  });
  const o = r[r.length - 1];
  return o && o.type === "text" ? o.value += i : r.push({
    type: "text",
    value: i
  }), r;
}
var cOh = L({
  "revert.js"() {
    "";

    E();
  }
});
function $51(t, e) {
  const n = String(e.identifier).toUpperCase(),
    i = t.definitionById.get(n);
  if (!i) return lOh(t, e);
  const r = {
    src: mSn(i.url || ""),
    alt: e.alt
  };
  i.title !== null && i.title !== void 0 && (r.title = i.title);
  const s = {
    type: "element",
    tagName: "img",
    properties: r,
    children: []
  };
  return t.patch(e, s), t.applyData(e, s);
}
var H51 = L({
  "image-reference.js"() {
    E(), fSn(), cOh();
  }
});
function W51(t, e) {
  const n = {
    src: mSn(e.url)
  };
  e.alt !== null && e.alt !== void 0 && (n.alt = e.alt), e.title !== null && e.title !== void 0 && (n.title = e.title);
  const i = {
    type: "element",
    tagName: "img",
    properties: n,
    children: []
  };
  return t.patch(e, i), t.applyData(e, i);
}
var G51 = L({
  "image.js"() {
    E(), fSn();
  }
});
function q51(t, e) {
  const n = {
    type: "text",
    value: e.value.replace(/\r?\n|\r/g, " ")
  };
  t.patch(e, n);
  const i = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [n]
  };
  return t.patch(e, i), t.applyData(e, i);
}
var z51 = L({
  "inline-code.js"() {
    "";

    E();
  }
});
function V51(t, e) {
  const n = String(e.identifier).toUpperCase(),
    i = t.definitionById.get(n);
  if (!i) return lOh(t, e);
  const r = {
    href: mSn(i.url || "")
  };
  i.title !== null && i.title !== void 0 && (r.title = i.title);
  const s = {
    type: "element",
    tagName: "a",
    properties: r,
    children: t.all(e)
  };
  return t.patch(e, s), t.applyData(e, s);
}
var K51 = L({
  "link-reference.js"() {
    E(), fSn(), cOh();
  }
});
function Y51(t, e) {
  const n = {
    href: mSn(e.url)
  };
  e.title !== null && e.title !== void 0 && (n.title = e.title);
  const i = {
    type: "element",
    tagName: "a",
    properties: n,
    children: t.all(e)
  };
  return t.patch(e, i), t.applyData(e, i);
}
var X51 = L({
  "link.js"() {
    E(), fSn();
  }
});
function Q51(t, e, n) {
  const i = t.all(e),
    r = n ? Z51(n) : uOh(e),
    s = {},
    o = [];
  if (typeof e.checked == "boolean") {
    const u = i[0];
    let d;
    u && u.type === "element" && u.tagName === "p" ? d = u : (d = {
      type: "element",
      tagName: "p",
      properties: {},
      children: []
    }, i.unshift(d)), d.children.length > 0 && d.children.unshift({
      type: "text",
      value: " "
    }), d.children.unshift({
      type: "element",
      tagName: "input",
      properties: {
        type: "checkbox",
        checked: e.checked,
        disabled: !0
      },
      children: []
    }), s.className = ["task-list-item"];
  }
  let a = -1;
  for (; ++a < i.length;) {
    const u = i[a];
    (r || a !== 0 || u.type !== "element" || u.tagName !== "p") && o.push({
      type: "text",
      value: `
`
    }), u.type === "element" && u.tagName === "p" && !r ? o.push(...u.children) : o.push(u);
  }
  const l = i[i.length - 1];
  l && (r || l.type !== "element" || l.tagName !== "p") && o.push({
    type: "text",
    value: `
`
  });
  const c = {
    type: "element",
    tagName: "li",
    properties: s,
    children: o
  };
  return t.patch(e, c), t.applyData(e, c);
}
function Z51(t) {
  let e = !1;
  if (t.type === "list") {
    e = t.spread || !1;
    const n = t.children;
    let i = -1;
    for (; !e && ++i < n.length;) e = uOh(n[i]);
  }
  return e;
}
function uOh(t) {
  const e = t.spread;
  return e ?? t.children.length > 1;
}
var J51 = L({
  "list-item.js"() {
    "";

    E();
  }
});
function eF1(t, e) {
  const n = {},
    i = t.all(e);
  let r = -1;
  for (typeof e.start == "number" && e.start !== 1 && (n.start = e.start); ++r < i.length;) {
    const o = i[r];
    if (o.type === "element" && o.tagName === "li" && o.properties && Array.isArray(o.properties.className) && o.properties.className.includes("task-list-item")) {
      n.className = ["contains-task-list"];
      break;
    }
  }
  const s = {
    type: "element",
    tagName: e.ordered ? "ol" : "ul",
    properties: n,
    children: t.wrap(i, !0)
  };
  return t.patch(e, s), t.applyData(e, s);
}
var tF1 = L({
  "list.js"() {
    "";

    E();
  }
});
function nF1(t, e) {
  const n = {
    type: "element",
    tagName: "p",
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var iF1 = L({
  "paragraph.js"() {
    "";

    E();
  }
});
function rF1(t, e) {
  const n = {
    type: "root",
    children: t.wrap(t.all(e))
  };
  return t.patch(e, n), t.applyData(e, n);
}
var sF1 = L({
  "root.js"() {
    "";

    E();
  }
});
function oF1(t, e) {
  const n = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var aF1 = L({
  "strong.js"() {
    "";

    E();
  }
});
function lF1(t, e) {
  const n = t.all(e),
    i = n.shift(),
    r = [];
  if (i) {
    const o = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: t.wrap([i], !0)
    };
    t.patch(e.children[0], o), r.push(o);
  }
  if (n.length > 0) {
    const o = {
        type: "element",
        tagName: "tbody",
        properties: {},
        children: t.wrap(n, !0)
      },
      a = p5e(e.children[1]),
      l = cmi(e.children[e.children.length - 1]);
    a && l && (o.position = {
      start: a,
      end: l
    }), r.push(o);
  }
  const s = {
    type: "element",
    tagName: "table",
    properties: {},
    children: t.wrap(r, !0)
  };
  return t.patch(e, s), t.applyData(e, s);
}
var cF1 = L({
  "table.js"() {
    E(), umi();
  }
});
function uF1(t, e, n) {
  const i = n ? n.children : void 0,
    s = (i ? i.indexOf(e) : 1) === 0 ? "th" : "td",
    o = n && n.type === "table" ? n.align : void 0,
    a = o ? o.length : e.children.length;
  let l = -1;
  const c = [];
  for (; ++l < a;) {
    const d = e.children[l],
      h = {},
      p = o ? o[l] : void 0;
    p && (h.align = p);
    let f = {
      type: "element",
      tagName: s,
      properties: h,
      children: []
    };
    d && (f.children = t.all(d), t.patch(d, f), f = t.applyData(d, f)), c.push(f);
  }
  const u = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: t.wrap(c, !0)
  };
  return t.patch(e, u), t.applyData(e, u);
}
var dF1 = L({
  "table-row.js"() {
    "";

    E();
  }
});
function hF1(t, e) {
  const n = {
    type: "element",
    tagName: "td",
    properties: {},
    children: t.all(e)
  };
  return t.patch(e, n), t.applyData(e, n);
}
var pF1 = L({
  "table-cell.js"() {
    "";

    E();
  }
});
function mF1(t) {
  const e = String(t),
    n = /\r?\n|\r/g;
  let i = n.exec(e),
    r = 0;
  const s = [];
  for (; i;) s.push(dOh(e.slice(r, i.index), r > 0, !0), i[0]), r = i.index + i[0].length, i = n.exec(e);
  return s.push(dOh(e.slice(r), r > 0, !1)), s.join("");
}
function dOh(t, e, n) {
  let i = 0,
    r = t.length;
  if (e) {
    let s = t.codePointAt(i);
    for (; s === Dma || s === Nma;) i++, s = t.codePointAt(i);
  }
  if (n) {
    let s = t.codePointAt(r - 1);
    for (; s === Dma || s === Nma;) r--, s = t.codePointAt(r - 1);
  }
  return r > i ? t.slice(i, r) : "";
}
var Dma,
  Nma,
  fF1 = L({
    "index.js"() {
      E(), Dma = 9, Nma = 32;
    }
  });
function gF1(t, e) {
  const n = {
    type: "text",
    value: mF1(String(e.value))
  };
  return t.patch(e, n), t.applyData(e, n);
}
var vF1 = L({
  "text.js"() {
    E(), fF1();
  }
});
function _F1(t, e) {
  const n = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  return t.patch(e, n), t.applyData(e, n);
}
var bF1 = L({
  "thematic-break.js"() {
    "";

    E();
  }
});
function Q6r() {}
var hOh,
  yF1 = L({
    "index.js"() {
      E(), E51(), x51(), R51(), M51(), N51(), O51(), B51(), j51(), H51(), G51(), z51(), K51(), X51(), J51(), tF1(), iF1(), sF1(), aF1(), cF1(), dF1(), pF1(), vF1(), bF1(), hOh = {
        blockquote: T51,
        break: I51,
        code: A51,
        delete: P51,
        emphasis: D51,
        footnoteReference: L51,
        heading: F51,
        html: U51,
        imageReference: $51,
        image: W51,
        inlineCode: q51,
        linkReference: V51,
        link: Y51,
        listItem: Q51,
        list: eF1,
        paragraph: nF1,
        root: rF1,
        strong: oF1,
        table: lF1,
        tableCell: hF1,
        tableRow: uF1,
        text: gF1,
        thematicBreak: _F1,
        toml: Q6r,
        yaml: Q6r,
        definition: Q6r,
        footnoteDefinition: Q6r
      };
    }
  });
function SF1(t, e) {
  const n = [{
    type: "text",
    value: "\u21A9"
  }];
  return e > 1 && n.push({
    type: "element",
    tagName: "sup",
    properties: {},
    children: [{
      type: "text",
      value: String(e)
    }]
  }), n;
}
function kF1(t, e) {
  return "Back to reference " + (t + 1) + (e > 1 ? "-" + e : "");
}
function wF1(t) {
  const e = typeof t.options.clobberPrefix == "string" ? t.options.clobberPrefix : "user-content-",
    n = t.options.footnoteBackContent || SF1,
    i = t.options.footnoteBackLabel || kF1,
    r = t.options.footnoteLabel || "Footnotes",
    s = t.options.footnoteLabelTagName || "h2",
    o = t.options.footnoteLabelProperties || {
      className: ["sr-only"]
    },
    a = [];
  let l = -1;
  for (; ++l < t.footnoteOrder.length;) {
    const c = t.footnoteById.get(t.footnoteOrder[l]);
    if (!c) continue;
    const u = t.all(c),
      d = String(c.identifier).toUpperCase(),
      h = mSn(d.toLowerCase());
    let p = 0;
    const f = [],
      g = t.footnoteCounts.get(d);
    for (; g !== void 0 && ++p <= g;) {
      f.length > 0 && f.push({
        type: "text",
        value: " "
      });
      let y = typeof n == "string" ? n : n(l, p);
      typeof y == "string" && (y = {
        type: "text",
        value: y
      }), f.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + e + "fnref-" + h + (p > 1 ? "-" + p : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof i == "string" ? i : i(l, p),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(y) ? y : [y]
      });
    }
    const _ = u[u.length - 1];
    if (_ && _.type === "element" && _.tagName === "p") {
      const y = _.children[_.children.length - 1];
      y && y.type === "text" ? y.value += " " : _.children.push({
        type: "text",
        value: " "
      }), _.children.push(...f);
    } else u.push(...f);
    const b = {
      type: "element",
      tagName: "li",
      properties: {
        id: e + "fn-" + h
      },
      children: t.wrap(u, !0)
    };
    t.patch(c, b), a.push(b);
  }
  if (a.length !== 0) return {
    type: "element",
    tagName: "section",
    properties: {
      dataFootnotes: !0,
      className: ["footnotes"]
    },
    children: [{
      type: "element",
      tagName: s,
      properties: {
        ...lkt(o),
        id: "footnote-label"
      },
      children: [{
        type: "text",
        value: r
      }]
    }, {
      type: "text",
      value: `
`
    }, {
      type: "element",
      tagName: "ol",
      properties: {},
      children: t.wrap(a, !0)
    }, {
      type: "text",
      value: `
`
    }]
  };
}
var CF1 = L({
  "footer.js"() {
    E(), i6r(), fSn();
  }
});
function TF1(t, e) {
  const n = e || mOh,
    i = new Map(),
    r = new Map(),
    s = new Map(),
    o = {
      ...hOh,
      ...n.handlers
    },
    a = {
      all: c,
      applyData: IF1,
      definitionById: i,
      footnoteById: r,
      footnoteCounts: s,
      footnoteOrder: [],
      handlers: o,
      one: l,
      options: n,
      patch: EF1,
      wrap: AF1
    };
  return c5e(t, function (u) {
    if (u.type === "definition" || u.type === "footnoteDefinition") {
      const d = u.type === "definition" ? i : r,
        h = String(u.identifier).toUpperCase();
      d.has(h) || d.set(h, u);
    }
  }), a;
  function l(u, d) {
    const h = u.type,
      p = a.handlers[h];
    if (Z6r.call(a.handlers, h) && p) return p(a, u, d);
    if (a.options.passThrough && a.options.passThrough.includes(h)) {
      if ("children" in u) {
        const {
            children: g,
            ..._
          } = u,
          b = lkt(_);
        return b.children = a.all(u), b;
      }
      return lkt(u);
    }
    return (a.options.unknownHandler || xF1)(a, u, d);
  }
  function c(u) {
    const d = [];
    if ("children" in u) {
      const h = u.children;
      let p = -1;
      for (; ++p < h.length;) {
        const f = a.one(h[p], u);
        if (f) {
          if (p && h[p - 1].type === "break" && (!Array.isArray(f) && f.type === "text" && (f.value = pOh(f.value)), !Array.isArray(f) && f.type === "element")) {
            const g = f.children[0];
            g && g.type === "text" && (g.value = pOh(g.value));
          }
          Array.isArray(f) ? d.push(...f) : d.push(f);
        }
      }
    }
    return d;
  }
}
function EF1(t, e) {
  t.position && (e.position = NMh(t));
}
function IF1(t, e) {
  let n = e;
  if (t && t.data) {
    const i = t.data.hName,
      r = t.data.hChildren,
      s = t.data.hProperties;
    if (typeof i == "string") if (n.type === "element") n.tagName = i;else {
      const o = "children" in n ? n.children : [n];
      n = {
        type: "element",
        tagName: i,
        properties: {},
        children: o
      };
    }
    n.type === "element" && s && Object.assign(n.properties, lkt(s)), "children" in n && n.children && r !== null && r !== void 0 && (n.children = r);
  }
  return n;
}
function xF1(t, e) {
  const n = e.data || {},
    i = "value" in e && !(Z6r.call(n, "hProperties") || Z6r.call(n, "hChildren")) ? {
      type: "text",
      value: e.value
    } : {
      type: "element",
      tagName: "div",
      properties: {},
      children: t.all(e)
    };
  return t.patch(e, i), t.applyData(e, i);
}
function AF1(t, e) {
  const n = [];
  let i = -1;
  for (e && n.push({
    type: "text",
    value: `
`
  }); ++i < t.length;) i && n.push({
    type: "text",
    value: `
`
  }), n.push(t[i]);
  return e && t.length > 0 && n.push({
    type: "text",
    value: `
`
  }), n;
}
function pOh(t) {
  let e = 0,
    n = t.charCodeAt(e);
  for (; n === 9 || n === 32;) e++, n = t.charCodeAt(e);
  return t.slice(e);
}
var Z6r,
  mOh,
  RF1 = L({
    "state.js"() {
      E(), i6r(), yF1(), qpi(), umi(), Z6r = {}.hasOwnProperty, mOh = {};
    }
  });
function fOh(t, e) {
  const n = TF1(t, e),
    i = n.one(t, void 0),
    r = wF1(n),
    s = Array.isArray(i) ? {
      type: "root",
      children: i
    } : i || {
      type: "root",
      children: []
    };
  return r && ("children" in s, s.children.push({
    type: "text",
    value: `
`
  }, r)), s;
}
var PF1 = L({
  "index.js"() {
    E(), wWe(), CF1(), RF1();
  }
});
function MF1(t, e) {
  return t && "run" in t ? async function (n, i) {
    const r = fOh(n, {
      file: i,
      ...e
    });
    await t.run(r, i);
  } : function (n, i) {
    return fOh(n, {
      file: i,
      ...(t || e)
    });
  };
}
var DF1 = L({
  "index.js"() {
    E(), PF1();
  }
});
function gOh(t) {
  if (t) throw t;
}
var NF1 = L({
  "index.js"() {
    E();
  }
});
function LF1() {
  if (vOh) return Lma;
  vOh = 1;
  var t = Object.prototype.hasOwnProperty,
    e = Object.prototype.toString,
    n = Object.defineProperty,
    i = Object.getOwnPropertyDescriptor,
    r = function (c) {
      return typeof Array.isArray == "function" ? Array.isArray(c) : e.call(c) === "[object Array]";
    },
    s = function (c) {
      if (!c || e.call(c) !== "[object Object]") return !1;
      var u = t.call(c, "constructor"),
        d = c.constructor && c.constructor.prototype && t.call(c.constructor.prototype, "isPrototypeOf");
      if (c.constructor && !u && !d) return !1;
      var h;
      for (h in c);
      return typeof h > "u" || t.call(c, h);
    },
    o = function (c, u) {
      n && u.name === "__proto__" ? n(c, u.name, {
        enumerable: !0,
        configurable: !0,
        value: u.newValue,
        writable: !0
      }) : c[u.name] = u.newValue;
    },
    a = function (c, u) {
      if (u === "__proto__") if (t.call(c, u)) {
        if (i) return i(c, u).value;
      } else return;
      return c[u];
    };
  return Lma = function l() {
    var c,
      u,
      d,
      h,
      p,
      f,
      g = arguments[0],
      _ = 1,
      b = arguments.length,
      y = !1;
    for (typeof g == "boolean" && (y = g, g = arguments[1] || {}, _ = 2), (g == null || typeof g != "object" && typeof g != "function") && (g = {}); _ < b; ++_) if (c = arguments[_], c != null) for (u in c) d = a(g, u), h = a(c, u), g !== h && (y && h && (s(h) || (p = r(h))) ? (p ? (p = !1, f = d && r(d) ? d : []) : f = d && s(d) ? d : {}, o(g, {
      name: u,
      newValue: l(y, f, h)
    })) : typeof h < "u" && o(g, {
      name: u,
      newValue: h
    }));
    return g;
  }, Lma;
}
var Lma,
  vOh,
  OF1 = L({
    "index.js"() {
      E(), GY();
    }
  }),
  _Oh,
  J6r,
  FF1 = L({
    "index4.js"() {
      "use strict";

      E(), GY(), OF1(), _Oh = LF1(), J6r = M3r(_Oh);
    }
  });
function Oma(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = Object.getPrototypeOf(t);
  return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in t) && !(Symbol.iterator in t);
}
var BF1 = L({
  "index.js"() {
    E();
  }
});