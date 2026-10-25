function ywf(e) {
  const t = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: s(qe),
      autolinkProtocol: O,
      autolinkEmail: O,
      atxHeading: s(ke),
      blockQuote: s(pe),
      characterEscape: O,
      characterReference: O,
      codeFenced: s(fe),
      codeFencedFenceInfo: o,
      codeFencedFenceMeta: o,
      codeIndented: s(fe, o),
      codeText: s(me, o),
      codeTextData: O,
      data: O,
      codeFlowValue: O,
      definition: s(Ce),
      definitionDestinationString: o,
      definitionLabelString: o,
      definitionTitleString: o,
      emphasis: s(ye),
      hardBreakEscape: s(Re),
      hardBreakTrailing: s(Re),
      htmlFlow: s(Ne, o),
      htmlFlowData: O,
      htmlText: s(Ne, o),
      htmlTextData: O,
      image: s(Ke),
      label: o,
      link: s(qe),
      listItem: s(it),
      listItemValue: p,
      listOrdered: s(je, h),
      listUnordered: s(je),
      paragraph: s(Ge),
      reference: ee,
      referenceString: o,
      resourceDestinationString: o,
      resourceTitleString: o,
      setextHeading: s(ke),
      strong: s(Xe),
      thematicBreak: s(dt)
    },
    exit: {
      atxHeading: c(),
      atxHeadingSequence: A,
      autolink: c(),
      autolinkEmail: de,
      autolinkProtocol: ue,
      blockQuote: c(),
      characterEscapeValue: F,
      characterReferenceMarkerHexadecimal: oe,
      characterReferenceMarkerNumeric: oe,
      characterReferenceValue: ce,
      characterReference: le,
      codeFenced: c(b),
      codeFencedFence: v,
      codeFencedFenceInfo: g,
      codeFencedFenceMeta: f,
      codeFlowValue: F,
      codeIndented: c(y),
      codeText: c(q),
      codeTextData: F,
      data: F,
      definition: c(),
      definitionDestinationString: x,
      definitionLabelString: w,
      definitionTitleString: E,
      emphasis: c(),
      hardBreakEscape: c(B),
      hardBreakTrailing: c(B),
      htmlFlow: c(G),
      htmlFlowData: F,
      htmlText: c(j),
      htmlTextData: F,
      image: c(Y),
      label: X,
      labelText: Z,
      lineEnding: H,
      link: c(z),
      listItem: c(),
      listOrdered: c(),
      listUnordered: c(),
      paragraph: c(),
      referenceString: ne,
      resourceDestinationString: K,
      resourceTitleString: Q,
      resource: te,
      setextHeading: c(L),
      setextHeadingLineSequence: D,
      setextHeadingText: M,
      strong: c(),
      thematicBreak: c()
    }
  };
  NPl(t, (e || {}).mdastExtensions || []);
  const n = {};
  return i;
  function i(et) {
    let Qe = {
      type: "root",
      children: []
    };
    const lt = {
        stack: [Qe],
        tokenStack: [],
        config: t,
        enter: a,
        exit: l,
        buffer: o,
        resume: u,
        data: n
      },
      xe = [];
    let rt = -1;
    for (; ++rt < et.length;) if (et[rt][1].type === "listOrdered" || et[rt][1].type === "listUnordered") if (et[rt][0] === "enter") xe.push(rt);else {
      const Ue = xe.pop();
      rt = r(et, Ue, rt);
    }
    for (rt = -1; ++rt < et.length;) {
      const Ue = t[et[rt][0]];
      eTs.call(Ue, et[rt][1].type) && Ue[et[rt][1].type].call(Object.assign({
        sliceSerialize: et[rt][2].sliceSerialize
      }, lt), et[rt][1]);
    }
    if (lt.tokenStack.length > 0) {
      const Ue = lt.tokenStack[lt.tokenStack.length - 1];
      (Ue[1] || OPl).call(lt, void 0, Ue[0]);
    }
    for (Qe.position = {
      start: eQe(et.length > 0 ? et[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: eQe(et.length > 0 ? et[et.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    }, rt = -1; ++rt < t.transforms.length;) Qe = t.transforms[rt](Qe) || Qe;
    return Qe;
  }
  function r(et, Qe, lt) {
    let xe = Qe - 1,
      rt = -1,
      Ue = !1,
      mt,
      at,
      Je,
      ht;
    for (; ++xe <= lt;) {
      const Ot = et[xe];
      switch (Ot[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote":
          {
            Ot[0] === "enter" ? rt++ : rt--, ht = void 0;
            break;
          }
        case "lineEndingBlank":
          {
            Ot[0] === "enter" && (mt && !ht && !rt && !Je && (Je = xe), ht = void 0);
            break;
          }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          ht = void 0;
      }
      if (!rt && Ot[0] === "enter" && Ot[1].type === "listItemPrefix" || rt === -1 && Ot[0] === "exit" && (Ot[1].type === "listUnordered" || Ot[1].type === "listOrdered")) {
        if (mt) {
          let Tt = xe;
          for (at = void 0; Tt--;) {
            const Wt = et[Tt];
            if (Wt[1].type === "lineEnding" || Wt[1].type === "lineEndingBlank") {
              if (Wt[0] === "exit") continue;
              at && (et[at][1].type = "lineEndingBlank", Ue = !0), Wt[1].type = "lineEnding", at = Tt;
            } else if (!(Wt[1].type === "linePrefix" || Wt[1].type === "blockQuotePrefix" || Wt[1].type === "blockQuotePrefixWhitespace" || Wt[1].type === "blockQuoteMarker" || Wt[1].type === "listItemIndent")) break;
          }
          Je && (!at || Je < at) && (mt._spread = !0), mt.end = Object.assign({}, at ? et[at][1].start : Ot[1].end), et.splice(at || xe, 0, ["exit", mt, Ot[2]]), xe++, lt++;
        }
        if (Ot[1].type === "listItemPrefix") {
          const Tt = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, Ot[1].start),
            end: void 0
          };
          mt = Tt, et.splice(xe, 0, ["enter", Tt, Ot[2]]), xe++, lt++, Je = void 0, ht = !0;
        }
      }
    }
    return et[Qe][1]._spread = Ue, lt;
  }
  function s(et, Qe) {
    return lt;
    function lt(xe) {
      a.call(this, et(xe), xe), Qe && Qe.call(this, xe);
    }
  }
  function o() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function a(et, Qe, lt) {
    this.stack[this.stack.length - 1].children.push(et), this.stack.push(et), this.tokenStack.push([Qe, lt || void 0]), et.position = {
      start: eQe(Qe.start),
      end: void 0
    };
  }
  function c(et) {
    return Qe;
    function Qe(lt) {
      et && et.call(this, lt), l.call(this, lt);
    }
  }
  function l(et, Qe) {
    const lt = this.stack.pop(),
      xe = this.tokenStack.pop();
    if (xe) xe[0].type !== et.type && (Qe ? Qe.call(this, et, xe[0]) : (xe[1] || OPl).call(this, et, xe[0]));else throw new Error("Cannot close `" + et.type + "` (" + OTn({
      start: et.start,
      end: et.end
    }) + "): it\u2019s not open");
    lt.position.end = eQe(et.end);
  }
  function u() {
    return X0s(this.stack.pop());
  }
  function h() {
    this.data.expectingFirstListItemValue = !0;
  }
  function p(et) {
    if (this.data.expectingFirstListItemValue) {
      const Qe = this.stack[this.stack.length - 2];
      Qe.start = Number.parseInt(this.sliceSerialize(et), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function g() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.lang = et;
  }
  function f() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.meta = et;
  }
  function v() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
  }
  function b() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.value = et.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function y() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.value = et.replace(/(\r?\n|\r)$/g, "");
  }
  function w(et) {
    const Qe = this.resume(),
      lt = this.stack[this.stack.length - 1];
    lt.label = Qe, lt.identifier = z0e(this.sliceSerialize(et)).toLowerCase();
  }
  function E() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.title = et;
  }
  function x() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.url = et;
  }
  function A(et) {
    const Qe = this.stack[this.stack.length - 1];
    if (!Qe.depth) {
      const lt = this.sliceSerialize(et).length;
      Qe.depth = lt;
    }
  }
  function M() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function D(et) {
    const Qe = this.stack[this.stack.length - 1];
    Qe.depth = this.sliceSerialize(et).codePointAt(0) === 61 ? 1 : 2;
  }
  function L() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function O(et) {
    const lt = this.stack[this.stack.length - 1].children;
    let xe = lt[lt.length - 1];
    (!xe || xe.type !== "text") && (xe = Be(), xe.position = {
      start: eQe(et.start),
      end: void 0
    }, lt.push(xe)), this.stack.push(xe);
  }
  function F(et) {
    const Qe = this.stack.pop();
    Qe.value += this.sliceSerialize(et), Qe.position.end = eQe(et.end);
  }
  function H(et) {
    const Qe = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const lt = Qe.children[Qe.children.length - 1];
      lt.position.end = eQe(et.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(Qe.type) && (O.call(this, et), F.call(this, et));
  }
  function B() {
    this.data.atHardBreak = !0;
  }
  function G() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.value = et;
  }
  function j() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.value = et;
  }
  function q() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.value = et;
  }
  function z() {
    const et = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const Qe = this.data.referenceType || "shortcut";
      et.type += "Reference", et.referenceType = Qe, delete et.url, delete et.title;
    } else delete et.identifier, delete et.label;
    this.data.referenceType = void 0;
  }
  function Y() {
    const et = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const Qe = this.data.referenceType || "shortcut";
      et.type += "Reference", et.referenceType = Qe, delete et.url, delete et.title;
    } else delete et.identifier, delete et.label;
    this.data.referenceType = void 0;
  }
  function Z(et) {
    const Qe = this.sliceSerialize(et),
      lt = this.stack[this.stack.length - 2];
    lt.label = iyf(Qe), lt.identifier = z0e(Qe).toLowerCase();
  }
  function X() {
    const et = this.stack[this.stack.length - 1],
      Qe = this.resume(),
      lt = this.stack[this.stack.length - 1];
    if (this.data.inReference = !0, lt.type === "link") {
      const xe = et.children;
      lt.children = xe;
    } else lt.alt = Qe;
  }
  function K() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.url = et;
  }
  function Q() {
    const et = this.resume(),
      Qe = this.stack[this.stack.length - 1];
    Qe.title = et;
  }
  function te() {
    this.data.inReference = void 0;
  }
  function ee() {
    this.data.referenceType = "collapsed";
  }
  function ne(et) {
    const Qe = this.resume(),
      lt = this.stack[this.stack.length - 1];
    lt.label = Qe, lt.identifier = z0e(this.sliceSerialize(et)).toLowerCase(), this.data.referenceType = "full";
  }
  function oe(et) {
    this.data.characterReferenceType = et.type;
  }
  function ce(et) {
    const Qe = this.sliceSerialize(et),
      lt = this.data.characterReferenceType;
    let xe;
    lt ? (xe = JAl(Qe, lt === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : xe = t1s(Qe);
    const rt = this.stack[this.stack.length - 1];
    rt.value += xe;
  }
  function le(et) {
    const Qe = this.stack.pop();
    Qe.position.end = eQe(et.end);
  }
  function ue(et) {
    F.call(this, et);
    const Qe = this.stack[this.stack.length - 1];
    Qe.url = this.sliceSerialize(et);
  }
  function de(et) {
    F.call(this, et);
    const Qe = this.stack[this.stack.length - 1];
    Qe.url = "mailto:" + this.sliceSerialize(et);
  }
  function pe() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function fe() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function me() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function Ce() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function ye() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function ke() {
    return {
      type: "heading",
      depth: 0,
      children: []
    };
  }
  function Re() {
    return {
      type: "break"
    };
  }
  function Ne() {
    return {
      type: "html",
      value: ""
    };
  }
  function Ke() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function qe() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function je(et) {
    return {
      type: "list",
      ordered: et.type === "listOrdered",
      start: null,
      spread: et._spread,
      children: []
    };
  }
  function it(et) {
    return {
      type: "listItem",
      spread: et._spread,
      checked: null,
      children: []
    };
  }
  function Ge() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function Xe() {
    return {
      type: "strong",
      children: []
    };
  }
  function Be() {
    return {
      type: "text",
      value: ""
    };
  }
  function dt() {
    return {
      type: "thematicBreak"
    };
  }
}
function eQe(e) {
  return {
    line: e.line,
    column: e.column,
    offset: e.offset
  };
}
function NPl(e, t) {
  let n = -1;
  for (; ++n < t.length;) {
    const i = t[n];
    Array.isArray(i) ? NPl(e, i) : Swf(e, i);
  }
}
function Swf(e, t) {
  let n;
  for (n in t) if (eTs.call(t, n)) switch (n) {
    case "canContainEols":
      {
        const i = t[n];
        i && e[n].push(...i);
        break;
      }
    case "transforms":
      {
        const i = t[n];
        i && e[n].push(...i);
        break;
      }
    case "enter":
    case "exit":
      {
        const i = t[n];
        i && Object.assign(e[n], i);
        break;
      }
  }
}
function OPl(e, t) {
  throw e ? new Error("Cannot close `" + e.type + "` (" + OTn({
    start: e.start,
    end: e.end
  }) + "): a different token (`" + t.type + "`, " + OTn({
    start: t.start,
    end: t.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + t.type + "`, " + OTn({
    start: t.start,
    end: t.end
  }) + ") is still open");
}
var eTs,
  kwf = W({
    "index.js"() {
      I(), eRl(), syf(), xTn(), i1s(), fwf(), mwf(), _wf(), aPl(), Z0s(), eTs = {}.hasOwnProperty;
    }
  });
function wwf(e) {
  const t = this;
  t.parser = n;
  function n(i) {
    return bwf(i, {
      ...t.data("settings"),
      ...e,
      extensions: t.data("micromarkExtensions") || [],
      mdastExtensions: t.data("fromMarkdownExtensions") || []
    });
  }
}
var Cwf = W({
  "index.js"() {
    I(), kwf();
  }
});
function Twf(e, t) {
  const n = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(t), !0)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var Ewf = W({
  "blockquote.js"() {
    "";

    I();
  }
});
function Iwf(e, t) {
  const n = {
    type: "element",
    tagName: "br",
    properties: {},
    children: []
  };
  return e.patch(t, n), [e.applyData(t, n), {
    type: "text",
    value: `
`
  }];
}
var xwf = W({
  "break.js"() {
    "";

    I();
  }
});
function Awf(e, t) {
  const n = t.value ? t.value + `
` : "",
    i = {};
  t.lang && (i.className = ["language-" + t.lang]);
  let r = {
    type: "element",
    tagName: "code",
    properties: i,
    children: [{
      type: "text",
      value: n
    }]
  };
  return t.meta && (r.data = {
    meta: t.meta
  }), e.patch(t, r), r = e.applyData(t, r), r = {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [r]
  }, e.patch(t, r), r;
}
var Rwf = W({
  "code.js"() {
    "";

    I();
  }
});
function Mwf(e, t) {
  const n = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var Dwf = W({
  "delete.js"() {
    "";

    I();
  }
});
function Pwf(e, t) {
  const n = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var Lwf = W({
  "emphasis.js"() {
    "";

    I();
  }
});
function Nwf(e, t) {
  const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-",
    i = String(t.identifier).toUpperCase(),
    r = rUt(i.toLowerCase()),
    s = e.footnoteOrder.indexOf(i);
  let o,
    a = e.footnoteCounts.get(i);
  a === void 0 ? (a = 0, e.footnoteOrder.push(i), o = e.footnoteOrder.length) : o = s + 1, a += 1, e.footnoteCounts.set(i, a);
  const c = {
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
  e.patch(t, c);
  const l = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [c]
  };
  return e.patch(t, l), e.applyData(t, l);
}
var Owf = W({
  "footnote-reference.js"() {
    I(), sUt();
  }
});
function Fwf(e, t) {
  const n = {
    type: "element",
    tagName: "h" + t.depth,
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var Bwf = W({
  "heading.js"() {
    "";

    I();
  }
});
function Uwf(e, t) {
  if (e.options.allowDangerousHtml) {
    const n = {
      type: "raw",
      value: t.value
    };
    return e.patch(t, n), e.applyData(t, n);
  }
}
var $wf = W({
  "html.js"() {
    "";

    I();
  }
});
function FPl(e, t) {
  const n = t.referenceType;
  let i = "]";
  if (n === "collapsed" ? i += "[]" : n === "full" && (i += "[" + (t.label || t.identifier) + "]"), t.type === "imageReference") return [{
    type: "text",
    value: "![" + t.alt + i
  }];
  const r = e.all(t),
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
var BPl = W({
  "revert.js"() {
    "";

    I();
  }
});
function Hwf(e, t) {
  const n = String(t.identifier).toUpperCase(),
    i = e.definitionById.get(n);
  if (!i) return FPl(e, t);
  const r = {
    src: rUt(i.url || ""),
    alt: t.alt
  };
  i.title !== null && i.title !== void 0 && (r.title = i.title);
  const s = {
    type: "element",
    tagName: "img",
    properties: r,
    children: []
  };
  return e.patch(t, s), e.applyData(t, s);
}
var Wwf = W({
  "image-reference.js"() {
    I(), sUt(), BPl();
  }
});
function Gwf(e, t) {
  const n = {
    src: rUt(t.url)
  };
  t.alt !== null && t.alt !== void 0 && (n.alt = t.alt), t.title !== null && t.title !== void 0 && (n.title = t.title);
  const i = {
    type: "element",
    tagName: "img",
    properties: n,
    children: []
  };
  return e.patch(t, i), e.applyData(t, i);
}
var jwf = W({
  "image.js"() {
    I(), sUt();
  }
});
function Vwf(e, t) {
  const n = {
    type: "text",
    value: t.value.replace(/\r?\n|\r/g, " ")
  };
  e.patch(t, n);
  const i = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [n]
  };
  return e.patch(t, i), e.applyData(t, i);
}
var qwf = W({
  "inline-code.js"() {
    "";

    I();
  }
});
function zwf(e, t) {
  const n = String(t.identifier).toUpperCase(),
    i = e.definitionById.get(n);
  if (!i) return FPl(e, t);
  const r = {
    href: rUt(i.url || "")
  };
  i.title !== null && i.title !== void 0 && (r.title = i.title);
  const s = {
    type: "element",
    tagName: "a",
    properties: r,
    children: e.all(t)
  };
  return e.patch(t, s), e.applyData(t, s);
}
var Kwf = W({
  "link-reference.js"() {
    I(), sUt(), BPl();
  }
});
function Ywf(e, t) {
  const n = {
    href: rUt(t.url)
  };
  t.title !== null && t.title !== void 0 && (n.title = t.title);
  const i = {
    type: "element",
    tagName: "a",
    properties: n,
    children: e.all(t)
  };
  return e.patch(t, i), e.applyData(t, i);
}
var Xwf = W({
  "link.js"() {
    I(), sUt();
  }
});
function Zwf(e, t, n) {
  const i = e.all(t),
    r = n ? Qwf(n) : UPl(t),
    s = {},
    o = [];
  if (typeof t.checked == "boolean") {
    const u = i[0];
    let h;
    u && u.type === "element" && u.tagName === "p" ? h = u : (h = {
      type: "element",
      tagName: "p",
      properties: {},
      children: []
    }, i.unshift(h)), h.children.length > 0 && h.children.unshift({
      type: "text",
      value: " "
    }), h.children.unshift({
      type: "element",
      tagName: "input",
      properties: {
        type: "checkbox",
        checked: t.checked,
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
  const c = i[i.length - 1];
  c && (r || c.type !== "element" || c.tagName !== "p") && o.push({
    type: "text",
    value: `
`
  });
  const l = {
    type: "element",
    tagName: "li",
    properties: s,
    children: o
  };
  return e.patch(t, l), e.applyData(t, l);
}
function Qwf(e) {
  let t = !1;
  if (e.type === "list") {
    t = e.spread || !1;
    const n = e.children;
    let i = -1;
    for (; !t && ++i < n.length;) t = UPl(n[i]);
  }
  return t;
}
function UPl(e) {
  const t = e.spread;
  return t ?? e.children.length > 1;
}
var Jwf = W({
  "list-item.js"() {
    "";

    I();
  }
});
function eCf(e, t) {
  const n = {},
    i = e.all(t);
  let r = -1;
  for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++r < i.length;) {
    const o = i[r];
    if (o.type === "element" && o.tagName === "li" && o.properties && Array.isArray(o.properties.className) && o.properties.className.includes("task-list-item")) {
      n.className = ["contains-task-list"];
      break;
    }
  }
  const s = {
    type: "element",
    tagName: t.ordered ? "ol" : "ul",
    properties: n,
    children: e.wrap(i, !0)
  };
  return e.patch(t, s), e.applyData(t, s);
}
var tCf = W({
  "list.js"() {
    "";

    I();
  }
});
function nCf(e, t) {
  const n = {
    type: "element",
    tagName: "p",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var iCf = W({
  "paragraph.js"() {
    "";

    I();
  }
});
function rCf(e, t) {
  const n = {
    type: "root",
    children: e.wrap(e.all(t))
  };
  return e.patch(t, n), e.applyData(t, n);
}
var sCf = W({
  "root.js"() {
    "";

    I();
  }
});
function oCf(e, t) {
  const n = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var aCf = W({
  "strong.js"() {
    "";

    I();
  }
});
function cCf(e, t) {
  const n = e.all(t),
    i = n.shift(),
    r = [];
  if (i) {
    const o = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: e.wrap([i], !0)
    };
    e.patch(t.children[0], o), r.push(o);
  }
  if (n.length > 0) {
    const o = {
        type: "element",
        tagName: "tbody",
        properties: {},
        children: e.wrap(n, !0)
      },
      a = q0e(t.children[1]),
      c = wTn(t.children[t.children.length - 1]);
    a && c && (o.position = {
      start: a,
      end: c
    }), r.push(o);
  }
  const s = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(r, !0)
  };
  return e.patch(t, s), e.applyData(t, s);
}
var lCf = W({
  "table.js"() {
    I(), CTn();
  }
});
function uCf(e, t, n) {
  const i = n ? n.children : void 0,
    s = (i ? i.indexOf(t) : 1) === 0 ? "th" : "td",
    o = n && n.type === "table" ? n.align : void 0,
    a = o ? o.length : t.children.length;
  let c = -1;
  const l = [];
  for (; ++c < a;) {
    const h = t.children[c],
      p = {},
      g = o ? o[c] : void 0;
    g && (p.align = g);
    let f = {
      type: "element",
      tagName: s,
      properties: p,
      children: []
    };
    h && (f.children = e.all(h), e.patch(h, f), f = e.applyData(h, f)), l.push(f);
  }
  const u = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(l, !0)
  };
  return e.patch(t, u), e.applyData(t, u);
}
var dCf = W({
  "table-row.js"() {
    "";

    I();
  }
});
function hCf(e, t) {
  const n = {
    type: "element",
    tagName: "td",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
var pCf = W({
  "table-cell.js"() {
    "";

    I();
  }
});
function mCf(e) {
  const t = String(e),
    n = /\r?\n|\r/g;
  let i = n.exec(t),
    r = 0;
  const s = [];
  for (; i;) s.push($Pl(t.slice(r, i.index), r > 0, !0), i[0]), r = i.index + i[0].length, i = n.exec(t);
  return s.push($Pl(t.slice(r), r > 0, !1)), s.join("");
}
function $Pl(e, t, n) {
  let i = 0,
    r = e.length;
  if (t) {
    let s = e.codePointAt(i);
    for (; s === tTs || s === nTs;) i++, s = e.codePointAt(i);
  }
  if (n) {
    let s = e.codePointAt(r - 1);
    for (; s === tTs || s === nTs;) r--, s = e.codePointAt(r - 1);
  }
  return r > i ? e.slice(i, r) : "";
}
var tTs,
  nTs,
  gCf = W({
    "index.js"() {
      I(), tTs = 9, nTs = 32;
    }
  });
function fCf(e, t) {
  const n = {
    type: "text",
    value: mCf(String(t.value))
  };
  return e.patch(t, n), e.applyData(t, n);
}
var vCf = W({
  "text.js"() {
    I(), gCf();
  }
});
function _Cf(e, t) {
  const n = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  return e.patch(t, n), e.applyData(t, n);
}
var bCf = W({
  "thematic-break.js"() {
    "";

    I();
  }
});
function gPi() {}
var HPl,
  yCf = W({
    "index.js"() {
      I(), Ewf(), xwf(), Rwf(), Dwf(), Lwf(), Owf(), Bwf(), $wf(), Wwf(), jwf(), qwf(), Kwf(), Xwf(), Jwf(), tCf(), iCf(), sCf(), aCf(), lCf(), dCf(), pCf(), vCf(), bCf(), HPl = {
        blockquote: Twf,
        break: Iwf,
        code: Awf,
        delete: Mwf,
        emphasis: Pwf,
        footnoteReference: Nwf,
        heading: Fwf,
        html: Uwf,
        imageReference: Hwf,
        image: Gwf,
        inlineCode: Vwf,
        linkReference: zwf,
        link: Ywf,
        listItem: Zwf,
        list: eCf,
        paragraph: nCf,
        root: rCf,
        strong: oCf,
        table: cCf,
        tableCell: hCf,
        tableRow: uCf,
        text: fCf,
        thematicBreak: _Cf,
        toml: gPi,
        yaml: gPi,
        definition: gPi,
        footnoteDefinition: gPi
      };
    }
  });
function SCf(e, t) {
  const n = [{
    type: "text",
    value: "\u21A9"
  }];
  return t > 1 && n.push({
    type: "element",
    tagName: "sup",
    properties: {},
    children: [{
      type: "text",
      value: String(t)
    }]
  }), n;
}
function kCf(e, t) {
  return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function wCf(e) {
  const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-",
    n = e.options.footnoteBackContent || SCf,
    i = e.options.footnoteBackLabel || kCf,
    r = e.options.footnoteLabel || "Footnotes",
    s = e.options.footnoteLabelTagName || "h2",
    o = e.options.footnoteLabelProperties || {
      className: ["sr-only"]
    },
    a = [];
  let c = -1;
  for (; ++c < e.footnoteOrder.length;) {
    const l = e.footnoteById.get(e.footnoteOrder[c]);
    if (!l) continue;
    const u = e.all(l),
      h = String(l.identifier).toUpperCase(),
      p = rUt(h.toLowerCase());
    let g = 0;
    const f = [],
      v = e.footnoteCounts.get(h);
    for (; v !== void 0 && ++g <= v;) {
      f.length > 0 && f.push({
        type: "text",
        value: " "
      });
      let w = typeof n == "string" ? n : n(c, g);
      typeof w == "string" && (w = {
        type: "text",
        value: w
      }), f.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + t + "fnref-" + p + (g > 1 ? "-" + g : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof i == "string" ? i : i(c, g),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(w) ? w : [w]
      });
    }
    const b = u[u.length - 1];
    if (b && b.type === "element" && b.tagName === "p") {
      const w = b.children[b.children.length - 1];
      w && w.type === "text" ? w.value += " " : b.children.push({
        type: "text",
        value: " "
      }), b.children.push(...f);
    } else u.push(...f);
    const y = {
      type: "element",
      tagName: "li",
      properties: {
        id: t + "fn-" + p
      },
      children: e.wrap(u, !0)
    };
    e.patch(l, y), a.push(y);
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
        ...VZe(o),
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
      children: e.wrap(a, !0)
    }, {
      type: "text",
      value: `
`
    }]
  };
}
var CCf = W({
  "footer.js"() {
    I(), SDi(), sUt();
  }
});
function TCf(e, t) {
  const n = t || GPl,
    i = new Map(),
    r = new Map(),
    s = new Map(),
    o = {
      ...HPl,
      ...n.handlers
    },
    a = {
      all: l,
      applyData: ICf,
      definitionById: i,
      footnoteById: r,
      footnoteCounts: s,
      footnoteOrder: [],
      handlers: o,
      one: c,
      options: n,
      patch: ECf,
      wrap: ACf
    };
  return W0e(e, function (u) {
    if (u.type === "definition" || u.type === "footnoteDefinition") {
      const h = u.type === "definition" ? i : r,
        p = String(u.identifier).toUpperCase();
      h.has(p) || h.set(p, u);
    }
  }), a;
  function c(u, h) {
    const p = u.type,
      g = a.handlers[p];
    if (fPi.call(a.handlers, p) && g) return g(a, u, h);
    if (a.options.passThrough && a.options.passThrough.includes(p)) {
      if ("children" in u) {
        const {
            children: v,
            ...b
          } = u,
          y = VZe(b);
        return y.children = a.all(u), y;
      }
      return VZe(u);
    }
    return (a.options.unknownHandler || xCf)(a, u, h);
  }
  function l(u) {
    const h = [];
    if ("children" in u) {
      const p = u.children;
      let g = -1;
      for (; ++g < p.length;) {
        const f = a.one(p[g], u);
        if (f) {
          if (g && p[g - 1].type === "break" && (!Array.isArray(f) && f.type === "text" && (f.value = WPl(f.value)), !Array.isArray(f) && f.type === "element")) {
            const v = f.children[0];
            v && v.type === "text" && (v.value = WPl(v.value));
          }
          Array.isArray(f) ? h.push(...f) : h.push(f);
        }
      }
    }
    return h;
  }
}
function ECf(e, t) {
  e.position && (t.position = lAl(e));
}
function ICf(e, t) {
  let n = t;
  if (e && e.data) {
    const i = e.data.hName,
      r = e.data.hChildren,
      s = e.data.hProperties;
    if (typeof i == "string") if (n.type === "element") n.tagName = i;else {
      const o = "children" in n ? n.children : [n];
      n = {
        type: "element",
        tagName: i,
        properties: {},
        children: o
      };
    }
    n.type === "element" && s && Object.assign(n.properties, VZe(s)), "children" in n && n.children && r !== null && r !== void 0 && (n.children = r);
  }
  return n;
}
function xCf(e, t) {
  const n = t.data || {},
    i = "value" in t && !(fPi.call(n, "hProperties") || fPi.call(n, "hChildren")) ? {
      type: "text",
      value: t.value
    } : {
      type: "element",
      tagName: "div",
      properties: {},
      children: e.all(t)
    };
  return e.patch(t, i), e.applyData(t, i);
}
function ACf(e, t) {
  const n = [];
  let i = -1;
  for (t && n.push({
    type: "text",
    value: `
`
  }); ++i < e.length;) i && n.push({
    type: "text",
    value: `
`
  }), n.push(e[i]);
  return t && e.length > 0 && n.push({
    type: "text",
    value: `
`
  }), n;
}
function WPl(e) {
  let t = 0,
    n = e.charCodeAt(t);
  for (; n === 9 || n === 32;) t++, n = e.charCodeAt(t);
  return e.slice(t);
}
var fPi,
  GPl,
  RCf = W({
    "state.js"() {
      I(), SDi(), yCf(), sTn(), CTn(), fPi = {}.hasOwnProperty, GPl = {};
    }
  });
function jPl(e, t) {
  const n = TCf(e, t),
    i = n.one(e, void 0),
    r = wCf(n),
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
var MCf = W({
  "index.js"() {
    I(), FDe(), CCf(), RCf();
  }
});
function DCf(e, t) {
  return e && "run" in e ? async function (n, i) {
    const r = jPl(n, {
      file: i,
      ...t
    });
    await e.run(r, i);
  } : function (n, i) {
    return jPl(n, {
      file: i,
      ...(e || t)
    });
  };
}
var PCf = W({
  "index.js"() {
    I(), MCf();
  }
});
function VPl(e) {
  if (e) throw e;
}
var LCf = W({
  "index.js"() {
    I();
  }
});
function NCf() {
  if (qPl) return iTs;
  qPl = 1;
  var e = Object.prototype.hasOwnProperty,
    t = Object.prototype.toString,
    n = Object.defineProperty,
    i = Object.getOwnPropertyDescriptor,
    r = function (l) {
      return typeof Array.isArray == "function" ? Array.isArray(l) : t.call(l) === "[object Array]";
    },
    s = function (l) {
      if (!l || t.call(l) !== "[object Object]") return !1;
      var u = e.call(l, "constructor"),
        h = l.constructor && l.constructor.prototype && e.call(l.constructor.prototype, "isPrototypeOf");
      if (l.constructor && !u && !h) return !1;
      var p;
      for (p in l);
      return typeof p > "u" || e.call(l, p);
    },
    o = function (l, u) {
      n && u.name === "__proto__" ? n(l, u.name, {
        enumerable: !0,
        configurable: !0,
        value: u.newValue,
        writable: !0
      }) : l[u.name] = u.newValue;
    },
    a = function (l, u) {
      if (u === "__proto__") if (e.call(l, u)) {
        if (i) return i(l, u).value;
      } else return;
      return l[u];
    };
  return iTs = function c() {
    var l,
      u,
      h,
      p,
      g,
      f,
      v = arguments[0],
      b = 1,
      y = arguments.length,
      w = !1;
    for (typeof v == "boolean" && (w = v, v = arguments[1] || {}, b = 2), (v == null || typeof v != "object" && typeof v != "function") && (v = {}); b < y; ++b) if (l = arguments[b], l != null) for (u in l) h = a(v, u), p = a(l, u), v !== p && (w && p && (s(p) || (g = r(p))) ? (g ? (g = !1, f = h && r(h) ? h : []) : f = h && s(h) ? h : {}, o(v, {
      name: u,
      newValue: c(w, f, p)
    })) : typeof p < "u" && o(v, {
      name: u,
      newValue: p
    }));
    return v;
  }, iTs;
}
var iTs,
  qPl,
  OCf = W({
    "index.js"() {
      I(), N$();
    }
  }),
  zPl,
  vPi,
  FCf = W({
    "index4.js"() {
      "use strict";

      I(), N$(), OCf(), zPl = NCf(), vPi = Yxi(zPl);
    }
  });
function rTs(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
var BCf = W({
  "index.js"() {
    I();
  }
});