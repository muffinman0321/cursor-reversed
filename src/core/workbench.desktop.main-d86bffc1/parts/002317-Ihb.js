function Ihb() {
  if (lIp) return W$n;
  lIp = 1;
  const e = $$n(),
    t = H$n(),
    n = Ehb(),
    i = Ojo(),
    r = Object.prototype.hasOwnProperty,
    s = 1,
    o = 2,
    a = 3,
    c = 4,
    l = 1,
    u = 2,
    h = 3,
    p = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
    g = /[\x85\u2028\u2029]/,
    f = /[,\[\]{}]/,
    v = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
    b = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function y(xe) {
    return Object.prototype.toString.call(xe);
  }
  function w(xe) {
    return xe === 10 || xe === 13;
  }
  function E(xe) {
    return xe === 9 || xe === 32;
  }
  function x(xe) {
    return xe === 9 || xe === 32 || xe === 10 || xe === 13;
  }
  function A(xe) {
    return xe === 44 || xe === 91 || xe === 93 || xe === 123 || xe === 125;
  }
  function M(xe) {
    if (xe >= 48 && xe <= 57) return xe - 48;
    const rt = xe | 32;
    return rt >= 97 && rt <= 102 ? rt - 97 + 10 : -1;
  }
  function D(xe) {
    return xe === 120 ? 2 : xe === 117 ? 4 : xe === 85 ? 8 : 0;
  }
  function L(xe) {
    return xe >= 48 && xe <= 57 ? xe - 48 : -1;
  }
  function O(xe) {
    switch (xe) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "\x85";
      case 95:
        return "\xA0";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  function F(xe) {
    return xe <= 65535 ? String.fromCharCode(xe) : String.fromCharCode((xe - 65536 >> 10) + 55296, (xe - 65536 & 1023) + 56320);
  }
  function H(xe, rt, Ue) {
    rt === "__proto__" ? Object.defineProperty(xe, rt, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: Ue
    }) : xe[rt] = Ue;
  }
  const B = new Array(256),
    G = new Array(256);
  for (let xe = 0; xe < 256; xe++) B[xe] = O(xe) ? 1 : 0, G[xe] = O(xe);
  function j(xe, rt) {
    this.input = xe, this.filename = rt.filename || null, this.schema = rt.schema || i, this.onWarning = rt.onWarning || null, this.legacy = rt.legacy || !1, this.json = rt.json || !1, this.listener = rt.listener || null, this.maxDepth = typeof rt.maxDepth == "number" ? rt.maxDepth : 100, this.maxTotalMergeKeys = typeof rt.maxTotalMergeKeys == "number" ? rt.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = xe.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function q(xe, rt) {
    const Ue = {
      name: xe.filename,
      buffer: xe.input.slice(0, -1),
      position: xe.position,
      line: xe.line,
      column: xe.position - xe.lineStart
    };
    return Ue.snippet = n(Ue), new t(rt, Ue);
  }
  function z(xe, rt) {
    throw q(xe, rt);
  }
  function Y(xe, rt) {
    xe.onWarning && xe.onWarning.call(null, q(xe, rt));
  }
  function Z(xe, rt, Ue) {
    const mt = xe.anchorMapTransactions;
    if (mt.length !== 0) {
      const at = mt[mt.length - 1];
      r.call(at, rt) || (at[rt] = {
        existed: r.call(xe.anchorMap, rt),
        value: xe.anchorMap[rt]
      });
    }
    xe.anchorMap[rt] = Ue;
  }
  function X(xe) {
    xe.anchorMapTransactions.push(Object.create(null));
  }
  function K(xe) {
    const rt = xe.anchorMapTransactions.pop(),
      Ue = xe.anchorMapTransactions;
    if (Ue.length === 0) return;
    const mt = Ue[Ue.length - 1],
      at = Object.keys(rt);
    for (let Je = 0, ht = at.length; Je < ht; Je += 1) {
      const Ot = at[Je];
      r.call(mt, Ot) || (mt[Ot] = rt[Ot]);
    }
  }
  function Q(xe) {
    const rt = xe.anchorMapTransactions.pop(),
      Ue = Object.keys(rt);
    for (let mt = Ue.length - 1; mt >= 0; mt -= 1) {
      const at = rt[Ue[mt]];
      at.existed ? xe.anchorMap[Ue[mt]] = at.value : delete xe.anchorMap[Ue[mt]];
    }
  }
  function te(xe) {
    return {
      position: xe.position,
      line: xe.line,
      lineStart: xe.lineStart,
      lineIndent: xe.lineIndent,
      firstTabInLine: xe.firstTabInLine,
      tag: xe.tag,
      anchor: xe.anchor,
      kind: xe.kind,
      result: xe.result
    };
  }
  function ee(xe, rt) {
    xe.position = rt.position, xe.line = rt.line, xe.lineStart = rt.lineStart, xe.lineIndent = rt.lineIndent, xe.firstTabInLine = rt.firstTabInLine, xe.tag = rt.tag, xe.anchor = rt.anchor, xe.kind = rt.kind, xe.result = rt.result;
  }
  const ne = {
    YAML: function (rt, Ue, mt) {
      rt.version !== null && z(rt, "duplication of %YAML directive"), mt.length !== 1 && z(rt, "YAML directive accepts exactly one argument");
      const at = /^([0-9]+)\.([0-9]+)$/.exec(mt[0]);
      at === null && z(rt, "ill-formed argument of the YAML directive");
      const Je = parseInt(at[1], 10),
        ht = parseInt(at[2], 10);
      Je !== 1 && z(rt, "unacceptable YAML version of the document"), rt.version = mt[0], rt.checkLineBreaks = ht < 2, ht !== 1 && ht !== 2 && Y(rt, "unsupported YAML version of the document");
    },
    TAG: function (rt, Ue, mt) {
      let at;
      mt.length !== 2 && z(rt, "TAG directive accepts exactly two arguments");
      const Je = mt[0];
      at = mt[1], v.test(Je) || z(rt, "ill-formed tag handle (first argument) of the TAG directive"), r.call(rt.tagMap, Je) && z(rt, 'there is a previously declared suffix for "' + Je + '" tag handle'), b.test(at) || z(rt, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        at = decodeURIComponent(at);
      } catch {
        z(rt, "tag prefix is malformed: " + at);
      }
      rt.tagMap[Je] = at;
    }
  };
  function oe(xe, rt, Ue, mt) {
    if (rt < Ue) {
      const at = xe.input.slice(rt, Ue);
      if (mt) for (let Je = 0, ht = at.length; Je < ht; Je += 1) {
        const Ot = at.charCodeAt(Je);
        Ot === 9 || Ot >= 32 && Ot <= 1114111 || z(xe, "expected valid JSON character");
      } else p.test(at) && z(xe, "the stream contains non-printable characters");
      xe.result += at;
    }
  }
  function ce(xe) {
    xe.totalMergeKeys++, xe.maxTotalMergeKeys !== -1 && xe.totalMergeKeys > xe.maxTotalMergeKeys && z(xe, "merge keys exceeded maxTotalMergeKeys (" + xe.maxTotalMergeKeys + ")");
  }
  function le(xe, rt, Ue, mt) {
    e.isObject(Ue) || z(xe, "cannot merge mappings; the provided source object is unacceptable"), ce(xe);
    const at = Object.keys(Ue);
    for (let Je = 0, ht = at.length; Je < ht; Je += 1) {
      const Ot = at[Je];
      ce(xe), r.call(rt, Ot) || (H(rt, Ot, Ue[Ot]), mt[Ot] = !0);
    }
  }
  function ue(xe, rt, Ue, mt, at, Je, ht, Ot, Tt) {
    if (Array.isArray(at)) {
      at = Array.prototype.slice.call(at);
      for (let Wt = 0, Ht = at.length; Wt < Ht; Wt += 1) Array.isArray(at[Wt]) && z(xe, "nested arrays are not supported inside keys"), typeof at == "object" && y(at[Wt]) === "[object Object]" && (at[Wt] = "[object Object]");
    }
    if (typeof at == "object" && y(at) === "[object Object]" && (at = "[object Object]"), at = String(at), rt === null && (rt = {}), mt === "tag:yaml.org,2002:merge") {
      if (Array.isArray(Je)) {
        Je.length > 100 && z(xe, "abnormal merge sequence size");
        for (let Wt = 0, Ht = Je.length; Wt < Ht; Wt += 1) le(xe, rt, Je[Wt], Ue);
      } else le(xe, rt, Je, Ue);
    } else !xe.json && !r.call(Ue, at) && r.call(rt, at) && (xe.line = ht || xe.line, xe.lineStart = Ot || xe.lineStart, xe.position = Tt || xe.position, z(xe, "duplicated mapping key")), H(rt, at, Je), delete Ue[at];
    return rt;
  }
  function de(xe) {
    const rt = xe.input.charCodeAt(xe.position);
    rt === 10 ? xe.position++ : rt === 13 ? (xe.position++, xe.input.charCodeAt(xe.position) === 10 && xe.position++) : z(xe, "a line break is expected"), xe.line += 1, xe.lineStart = xe.position, xe.firstTabInLine = -1;
  }
  function pe(xe, rt, Ue) {
    let mt = 0,
      at = xe.input.charCodeAt(xe.position);
    for (; at !== 0;) {
      for (; E(at);) at === 9 && xe.firstTabInLine === -1 && (xe.firstTabInLine = xe.position), at = xe.input.charCodeAt(++xe.position);
      if (rt && at === 35) do at = xe.input.charCodeAt(++xe.position); while (at !== 10 && at !== 13 && at !== 0);
      if (w(at)) for (de(xe), at = xe.input.charCodeAt(xe.position), mt++, xe.lineIndent = 0; at === 32;) xe.lineIndent++, at = xe.input.charCodeAt(++xe.position);else break;
    }
    return Ue !== -1 && mt !== 0 && xe.lineIndent < Ue && Y(xe, "deficient indentation"), mt;
  }
  function fe(xe) {
    let rt = xe.position,
      Ue = xe.input.charCodeAt(rt);
    return !!((Ue === 45 || Ue === 46) && Ue === xe.input.charCodeAt(rt + 1) && Ue === xe.input.charCodeAt(rt + 2) && (rt += 3, Ue = xe.input.charCodeAt(rt), Ue === 0 || x(Ue)));
  }
  function me(xe, rt) {
    rt === 1 ? xe.result += " " : rt > 1 && (xe.result += e.repeat(`
`, rt - 1));
  }
  function Ce(xe, rt, Ue) {
    let mt, at, Je, ht, Ot, Tt;
    const Wt = xe.kind,
      Ht = xe.result;
    let Pt = xe.input.charCodeAt(xe.position);
    if (x(Pt) || A(Pt) || Pt === 35 || Pt === 38 || Pt === 42 || Pt === 33 || Pt === 124 || Pt === 62 || Pt === 39 || Pt === 34 || Pt === 37 || Pt === 64 || Pt === 96) return !1;
    if (Pt === 63 || Pt === 45) {
      const Kt = xe.input.charCodeAt(xe.position + 1);
      if (x(Kt) || Ue && A(Kt)) return !1;
    }
    for (xe.kind = "scalar", xe.result = "", mt = at = xe.position, Je = !1; Pt !== 0;) {
      if (Pt === 58) {
        const Kt = xe.input.charCodeAt(xe.position + 1);
        if (x(Kt) || Ue && A(Kt)) break;
      } else if (Pt === 35) {
        const Kt = xe.input.charCodeAt(xe.position - 1);
        if (x(Kt)) break;
      } else {
        if (xe.position === xe.lineStart && fe(xe) || Ue && A(Pt)) break;
        if (w(Pt)) if (ht = xe.line, Ot = xe.lineStart, Tt = xe.lineIndent, pe(xe, !1, -1), xe.lineIndent >= rt) {
          Je = !0, Pt = xe.input.charCodeAt(xe.position);
          continue;
        } else {
          xe.position = at, xe.line = ht, xe.lineStart = Ot, xe.lineIndent = Tt;
          break;
        }
      }
      Je && (oe(xe, mt, at, !1), me(xe, xe.line - ht), mt = at = xe.position, Je = !1), E(Pt) || (at = xe.position + 1), Pt = xe.input.charCodeAt(++xe.position);
    }
    return oe(xe, mt, at, !1), xe.result ? !0 : (xe.kind = Wt, xe.result = Ht, !1);
  }
  function ye(xe, rt) {
    let Ue,
      mt,
      at = xe.input.charCodeAt(xe.position);
    if (at !== 39) return !1;
    for (xe.kind = "scalar", xe.result = "", xe.position++, Ue = mt = xe.position; (at = xe.input.charCodeAt(xe.position)) !== 0;) if (at === 39) {
      if (oe(xe, Ue, xe.position, !0), at = xe.input.charCodeAt(++xe.position), at === 39) Ue = xe.position, xe.position++, mt = xe.position;else return !0;
    } else w(at) ? (oe(xe, Ue, mt, !0), me(xe, pe(xe, !1, rt)), Ue = mt = xe.position) : xe.position === xe.lineStart && fe(xe) ? z(xe, "unexpected end of the document within a single quoted scalar") : (xe.position++, E(at) || (mt = xe.position));
    z(xe, "unexpected end of the stream within a single quoted scalar");
  }
  function ke(xe, rt) {
    let Ue,
      mt,
      at,
      Je = xe.input.charCodeAt(xe.position);
    if (Je !== 34) return !1;
    for (xe.kind = "scalar", xe.result = "", xe.position++, Ue = mt = xe.position; (Je = xe.input.charCodeAt(xe.position)) !== 0;) {
      if (Je === 34) return oe(xe, Ue, xe.position, !0), xe.position++, !0;
      if (Je === 92) {
        if (oe(xe, Ue, xe.position, !0), Je = xe.input.charCodeAt(++xe.position), w(Je)) pe(xe, !1, rt);else if (Je < 256 && B[Je]) xe.result += G[Je], xe.position++;else if ((at = D(Je)) > 0) {
          let ht = at,
            Ot = 0;
          for (; ht > 0; ht--) Je = xe.input.charCodeAt(++xe.position), (at = M(Je)) >= 0 ? Ot = (Ot << 4) + at : z(xe, "expected hexadecimal character");
          xe.result += F(Ot), xe.position++;
        } else z(xe, "unknown escape sequence");
        Ue = mt = xe.position;
      } else w(Je) ? (oe(xe, Ue, mt, !0), me(xe, pe(xe, !1, rt)), Ue = mt = xe.position) : xe.position === xe.lineStart && fe(xe) ? z(xe, "unexpected end of the document within a double quoted scalar") : (xe.position++, E(Je) || (mt = xe.position));
    }
    z(xe, "unexpected end of the stream within a double quoted scalar");
  }
  function Re(xe, rt) {
    let Ue = !0,
      mt,
      at,
      Je;
    const ht = xe.tag;
    let Ot;
    const Tt = xe.anchor;
    let Wt, Ht, Pt, Kt;
    const gt = Object.create(null);
    let st,
      tt,
      St,
      kt = xe.input.charCodeAt(xe.position);
    if (kt === 91) Wt = 93, Kt = !1, Ot = [];else if (kt === 123) Wt = 125, Kt = !0, Ot = {};else return !1;
    for (xe.anchor !== null && Z(xe, xe.anchor, Ot), kt = xe.input.charCodeAt(++xe.position); kt !== 0;) {
      if (pe(xe, !0, rt), kt = xe.input.charCodeAt(xe.position), kt === Wt) return xe.position++, xe.tag = ht, xe.anchor = Tt, xe.kind = Kt ? "mapping" : "sequence", xe.result = Ot, !0;
      if (Ue ? kt === 44 && z(xe, "expected the node content, but found ','") : z(xe, "missed comma between flow collection entries"), tt = st = St = null, Ht = Pt = !1, kt === 63) {
        const bt = xe.input.charCodeAt(xe.position + 1);
        x(bt) && (Ht = Pt = !0, xe.position++, pe(xe, !0, rt));
      }
      mt = xe.line, at = xe.lineStart, Je = xe.position, Be(xe, rt, s, !1, !0), tt = xe.tag, st = xe.result, pe(xe, !0, rt), kt = xe.input.charCodeAt(xe.position), (Pt || xe.line === mt) && kt === 58 && (Ht = !0, kt = xe.input.charCodeAt(++xe.position), pe(xe, !0, rt), Be(xe, rt, s, !1, !0), St = xe.result), Kt ? ue(xe, Ot, gt, tt, st, St, mt, at, Je) : Ht ? Ot.push(ue(xe, null, gt, tt, st, St, mt, at, Je)) : Ot.push(st), pe(xe, !0, rt), kt = xe.input.charCodeAt(xe.position), kt === 44 ? (Ue = !0, kt = xe.input.charCodeAt(++xe.position)) : Ue = !1;
    }
    z(xe, "unexpected end of the stream within a flow collection");
  }
  function Ne(xe, rt) {
    let Ue,
      mt = l,
      at = !1,
      Je = !1,
      ht = rt,
      Ot = 0,
      Tt = !1,
      Wt,
      Ht = xe.input.charCodeAt(xe.position);
    if (Ht === 124) Ue = !1;else if (Ht === 62) Ue = !0;else return !1;
    for (xe.kind = "scalar", xe.result = ""; Ht !== 0;) if (Ht = xe.input.charCodeAt(++xe.position), Ht === 43 || Ht === 45) l === mt ? mt = Ht === 43 ? h : u : z(xe, "repeat of a chomping mode identifier");else if ((Wt = L(Ht)) >= 0) Wt === 0 ? z(xe, "bad explicit indentation width of a block scalar; it cannot be less than one") : Je ? z(xe, "repeat of an indentation width identifier") : (ht = rt + Wt - 1, Je = !0);else break;
    if (E(Ht)) {
      do Ht = xe.input.charCodeAt(++xe.position); while (E(Ht));
      if (Ht === 35) do Ht = xe.input.charCodeAt(++xe.position); while (!w(Ht) && Ht !== 0);
    }
    for (; Ht !== 0;) {
      for (de(xe), xe.lineIndent = 0, Ht = xe.input.charCodeAt(xe.position); (!Je || xe.lineIndent < ht) && Ht === 32;) xe.lineIndent++, Ht = xe.input.charCodeAt(++xe.position);
      if (!Je && xe.lineIndent > ht && (ht = xe.lineIndent), w(Ht)) {
        Ot++;
        continue;
      }
      if (!Je && ht === 0 && z(xe, "missing indentation for block scalar"), xe.lineIndent < ht) {
        mt === h ? xe.result += e.repeat(`
`, at ? 1 + Ot : Ot) : mt === l && at && (xe.result += `
`);
        break;
      }
      Ue ? E(Ht) ? (Tt = !0, xe.result += e.repeat(`
`, at ? 1 + Ot : Ot)) : Tt ? (Tt = !1, xe.result += e.repeat(`
`, Ot + 1)) : Ot === 0 ? at && (xe.result += " ") : xe.result += e.repeat(`
`, Ot) : xe.result += e.repeat(`
`, at ? 1 + Ot : Ot), at = !0, Je = !0, Ot = 0;
      const Pt = xe.position;
      for (; !w(Ht) && Ht !== 0;) Ht = xe.input.charCodeAt(++xe.position);
      oe(xe, Pt, xe.position, !1);
    }
    return !0;
  }
  function Ke(xe, rt) {
    const Ue = xe.tag,
      mt = xe.anchor,
      at = [];
    let Je = !1;
    if (xe.firstTabInLine !== -1) return !1;
    xe.anchor !== null && Z(xe, xe.anchor, at);
    let ht = xe.input.charCodeAt(xe.position);
    for (; ht !== 0 && (xe.firstTabInLine !== -1 && (xe.position = xe.firstTabInLine, z(xe, "tab characters must not be used in indentation")), ht === 45);) {
      const Ot = xe.input.charCodeAt(xe.position + 1);
      if (!x(Ot)) break;
      if (Je = !0, xe.position++, pe(xe, !0, -1) && xe.lineIndent <= rt) {
        at.push(null), ht = xe.input.charCodeAt(xe.position);
        continue;
      }
      const Tt = xe.line;
      if (Be(xe, rt, a, !1, !0), at.push(xe.result), pe(xe, !0, -1), ht = xe.input.charCodeAt(xe.position), (xe.line === Tt || xe.lineIndent > rt) && ht !== 0) z(xe, "bad indentation of a sequence entry");else if (xe.lineIndent < rt) break;
    }
    return Je ? (xe.tag = Ue, xe.anchor = mt, xe.kind = "sequence", xe.result = at, !0) : !1;
  }
  function qe(xe, rt, Ue) {
    let mt, at, Je, ht;
    const Ot = xe.tag,
      Tt = xe.anchor,
      Wt = {},
      Ht = Object.create(null);
    let Pt = null,
      Kt = null,
      gt = null,
      st = !1,
      tt = !1;
    if (xe.firstTabInLine !== -1) return !1;
    xe.anchor !== null && Z(xe, xe.anchor, Wt);
    let St = xe.input.charCodeAt(xe.position);
    for (; St !== 0;) {
      !st && xe.firstTabInLine !== -1 && (xe.position = xe.firstTabInLine, z(xe, "tab characters must not be used in indentation"));
      const kt = xe.input.charCodeAt(xe.position + 1),
        bt = xe.line;
      if ((St === 63 || St === 58) && x(kt)) St === 63 ? (st && (ue(xe, Wt, Ht, Pt, Kt, null, at, Je, ht), Pt = Kt = gt = null), tt = !0, st = !0, mt = !0) : st ? (st = !1, mt = !0) : z(xe, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), xe.position += 1, St = kt;else {
        if (at = xe.line, Je = xe.lineStart, ht = xe.position, !Be(xe, Ue, o, !1, !0)) break;
        if (xe.line === bt) {
          for (St = xe.input.charCodeAt(xe.position); E(St);) St = xe.input.charCodeAt(++xe.position);
          if (St === 58) St = xe.input.charCodeAt(++xe.position), x(St) || z(xe, "a whitespace character is expected after the key-value separator within a block mapping"), st && (ue(xe, Wt, Ht, Pt, Kt, null, at, Je, ht), Pt = Kt = gt = null), tt = !0, st = !1, mt = !1, Pt = xe.tag, Kt = xe.result;else if (tt) z(xe, "can not read an implicit mapping pair; a colon is missed");else return xe.tag = Ot, xe.anchor = Tt, !0;
        } else if (tt) z(xe, "can not read a block mapping entry; a multiline key may not be an implicit key");else return xe.tag = Ot, xe.anchor = Tt, !0;
      }
      if ((xe.line === bt || xe.lineIndent > rt) && (st && (at = xe.line, Je = xe.lineStart, ht = xe.position), Be(xe, rt, c, !0, mt) && (st ? Kt = xe.result : gt = xe.result), st || (ue(xe, Wt, Ht, Pt, Kt, gt, at, Je, ht), Pt = Kt = gt = null), pe(xe, !0, -1), St = xe.input.charCodeAt(xe.position)), (xe.line === bt || xe.lineIndent > rt) && St !== 0) z(xe, "bad indentation of a mapping entry");else if (xe.lineIndent < rt) break;
    }
    return st && ue(xe, Wt, Ht, Pt, Kt, null, at, Je, ht), tt && (xe.tag = Ot, xe.anchor = Tt, xe.kind = "mapping", xe.result = Wt), tt;
  }
  function je(xe) {
    let rt = !1,
      Ue = !1,
      mt,
      at,
      Je = xe.input.charCodeAt(xe.position);
    if (Je !== 33) return !1;
    xe.tag !== null && z(xe, "duplication of a tag property"), Je = xe.input.charCodeAt(++xe.position), Je === 60 ? (rt = !0, Je = xe.input.charCodeAt(++xe.position)) : Je === 33 ? (Ue = !0, mt = "!!", Je = xe.input.charCodeAt(++xe.position)) : mt = "!";
    let ht = xe.position;
    if (rt) {
      do Je = xe.input.charCodeAt(++xe.position); while (Je !== 0 && Je !== 62);
      xe.position < xe.length ? (at = xe.input.slice(ht, xe.position), Je = xe.input.charCodeAt(++xe.position)) : z(xe, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; Je !== 0 && !x(Je);) Je === 33 && (Ue ? z(xe, "tag suffix cannot contain exclamation marks") : (mt = xe.input.slice(ht - 1, xe.position + 1), v.test(mt) || z(xe, "named tag handle cannot contain such characters"), Ue = !0, ht = xe.position + 1)), Je = xe.input.charCodeAt(++xe.position);
      at = xe.input.slice(ht, xe.position), f.test(at) && z(xe, "tag suffix cannot contain flow indicator characters");
    }
    at && !b.test(at) && z(xe, "tag name cannot contain such characters: " + at);
    try {
      at = decodeURIComponent(at);
    } catch {
      z(xe, "tag name is malformed: " + at);
    }
    return rt ? xe.tag = at : r.call(xe.tagMap, mt) ? xe.tag = xe.tagMap[mt] + at : mt === "!" ? xe.tag = "!" + at : mt === "!!" ? xe.tag = "tag:yaml.org,2002:" + at : z(xe, 'undeclared tag handle "' + mt + '"'), !0;
  }
  function it(xe) {
    let rt = xe.input.charCodeAt(xe.position);
    if (rt !== 38) return !1;
    xe.anchor !== null && z(xe, "duplication of an anchor property"), rt = xe.input.charCodeAt(++xe.position);
    const Ue = xe.position;
    for (; rt !== 0 && !x(rt) && !A(rt);) rt = xe.input.charCodeAt(++xe.position);
    return xe.position === Ue && z(xe, "name of an anchor node must contain at least one character"), xe.anchor = xe.input.slice(Ue, xe.position), !0;
  }
  function Ge(xe) {
    let rt = xe.input.charCodeAt(xe.position);
    if (rt !== 42) return !1;
    rt = xe.input.charCodeAt(++xe.position);
    const Ue = xe.position;
    for (; rt !== 0 && !x(rt) && !A(rt);) rt = xe.input.charCodeAt(++xe.position);
    xe.position === Ue && z(xe, "name of an alias node must contain at least one character");
    const mt = xe.input.slice(Ue, xe.position);
    return r.call(xe.anchorMap, mt) || z(xe, 'unidentified alias "' + mt + '"'), xe.result = xe.anchorMap[mt], pe(xe, !0, -1), !0;
  }
  function Xe(xe, rt, Ue, mt) {
    const at = te(xe);
    return X(xe), ee(xe, rt), xe.tag = null, xe.anchor = null, xe.kind = null, xe.result = null, qe(xe, Ue, mt) && xe.kind === "mapping" ? (K(xe), !0) : (Q(xe), ee(xe, at), !1);
  }
  function Be(xe, rt, Ue, mt, at) {
    let Je,
      ht,
      Ot = 1,
      Tt = !1,
      Wt = !1,
      Ht = null,
      Pt,
      Kt,
      gt;
    xe.depth >= xe.maxDepth && z(xe, "nesting exceeded maxDepth (" + xe.maxDepth + ")"), xe.depth += 1, xe.listener !== null && xe.listener("open", xe), xe.tag = null, xe.anchor = null, xe.kind = null, xe.result = null;
    const st = Je = ht = c === Ue || a === Ue;
    if (mt && pe(xe, !0, -1) && (Tt = !0, xe.lineIndent > rt ? Ot = 1 : xe.lineIndent === rt ? Ot = 0 : xe.lineIndent < rt && (Ot = -1)), Ot === 1) for (;;) {
      const tt = xe.input.charCodeAt(xe.position),
        St = te(xe);
      if (Tt && (tt === 33 && xe.tag !== null || tt === 38 && xe.anchor !== null) || !je(xe) && !it(xe)) break;
      Ht === null && (Ht = St), pe(xe, !0, -1) ? (Tt = !0, ht = st, xe.lineIndent > rt ? Ot = 1 : xe.lineIndent === rt ? Ot = 0 : xe.lineIndent < rt && (Ot = -1)) : ht = !1;
    }
    if (ht && (ht = Tt || at), Ot === 1 || c === Ue) if (s === Ue || o === Ue ? Kt = rt : Kt = rt + 1, gt = xe.position - xe.lineStart, Ot === 1) {
      if (ht && (Ke(xe, gt) || qe(xe, gt, Kt)) || Re(xe, Kt)) Wt = !0;else {
        const tt = xe.input.charCodeAt(xe.position);
        Ht !== null && st && !ht && tt !== 124 && tt !== 62 && Xe(xe, Ht, Ht.position - Ht.lineStart, Kt) || Je && Ne(xe, Kt) || ye(xe, Kt) || ke(xe, Kt) ? Wt = !0 : Ge(xe) ? (Wt = !0, (xe.tag !== null || xe.anchor !== null) && z(xe, "alias node should not have any properties")) : Ce(xe, Kt, s === Ue) && (Wt = !0, xe.tag === null && (xe.tag = "?")), xe.anchor !== null && Z(xe, xe.anchor, xe.result);
      }
    } else Ot === 0 && (Wt = ht && Ke(xe, gt));
    if (xe.tag === null) xe.anchor !== null && Z(xe, xe.anchor, xe.result);else if (xe.tag === "?") {
      xe.result !== null && xe.kind !== "scalar" && z(xe, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + xe.kind + '"');
      for (let tt = 0, St = xe.implicitTypes.length; tt < St; tt += 1) if (Pt = xe.implicitTypes[tt], Pt.resolve(xe.result)) {
        xe.result = Pt.construct(xe.result), xe.tag = Pt.tag, xe.anchor !== null && Z(xe, xe.anchor, xe.result);
        break;
      }
    } else if (xe.tag !== "!") {
      if (r.call(xe.typeMap[xe.kind || "fallback"], xe.tag)) Pt = xe.typeMap[xe.kind || "fallback"][xe.tag];else {
        Pt = null;
        const tt = xe.typeMap.multi[xe.kind || "fallback"];
        for (let St = 0, kt = tt.length; St < kt; St += 1) if (xe.tag.slice(0, tt[St].tag.length) === tt[St].tag) {
          Pt = tt[St];
          break;
        }
      }
      Pt || z(xe, "unknown tag !<" + xe.tag + ">"), xe.result !== null && Pt.kind !== xe.kind && z(xe, "unacceptable node kind for !<" + xe.tag + '> tag; it should be "' + Pt.kind + '", not "' + xe.kind + '"'), Pt.resolve(xe.result, xe.tag) ? (xe.result = Pt.construct(xe.result, xe.tag), xe.anchor !== null && Z(xe, xe.anchor, xe.result)) : z(xe, "cannot resolve a node with !<" + xe.tag + "> explicit tag");
    }
    return xe.listener !== null && xe.listener("close", xe), xe.depth -= 1, xe.tag !== null || xe.anchor !== null || Wt;
  }
  function dt(xe) {
    const rt = xe.position;
    let Ue = !1,
      mt;
    for (xe.version = null, xe.checkLineBreaks = xe.legacy, xe.tagMap = Object.create(null), xe.anchorMap = Object.create(null); (mt = xe.input.charCodeAt(xe.position)) !== 0 && (pe(xe, !0, -1), mt = xe.input.charCodeAt(xe.position), !(xe.lineIndent > 0 || mt !== 37));) {
      Ue = !0, mt = xe.input.charCodeAt(++xe.position);
      let at = xe.position;
      for (; mt !== 0 && !x(mt);) mt = xe.input.charCodeAt(++xe.position);
      const Je = xe.input.slice(at, xe.position),
        ht = [];
      for (Je.length < 1 && z(xe, "directive name must not be less than one character in length"); mt !== 0;) {
        for (; E(mt);) mt = xe.input.charCodeAt(++xe.position);
        if (mt === 35) {
          do mt = xe.input.charCodeAt(++xe.position); while (mt !== 0 && !w(mt));
          break;
        }
        if (w(mt)) break;
        for (at = xe.position; mt !== 0 && !x(mt);) mt = xe.input.charCodeAt(++xe.position);
        ht.push(xe.input.slice(at, xe.position));
      }
      mt !== 0 && de(xe), r.call(ne, Je) ? ne[Je](xe, Je, ht) : Y(xe, 'unknown document directive "' + Je + '"');
    }
    if (pe(xe, !0, -1), xe.lineIndent === 0 && xe.input.charCodeAt(xe.position) === 45 && xe.input.charCodeAt(xe.position + 1) === 45 && xe.input.charCodeAt(xe.position + 2) === 45 ? (xe.position += 3, pe(xe, !0, -1)) : Ue && z(xe, "directives end mark is expected"), Be(xe, xe.lineIndent - 1, c, !1, !0), pe(xe, !0, -1), xe.checkLineBreaks && g.test(xe.input.slice(rt, xe.position)) && Y(xe, "non-ASCII line breaks are interpreted as content"), xe.documents.push(xe.result), xe.position === xe.lineStart && fe(xe)) {
      xe.input.charCodeAt(xe.position) === 46 && (xe.position += 3, pe(xe, !0, -1));
      return;
    }
    xe.position < xe.length - 1 && z(xe, "end of the stream or a document separator is expected");
  }
  function et(xe, rt) {
    xe = String(xe), rt = rt || {}, xe.length !== 0 && (xe.charCodeAt(xe.length - 1) !== 10 && xe.charCodeAt(xe.length - 1) !== 13 && (xe += `
`), xe.charCodeAt(0) === 65279 && (xe = xe.slice(1)));
    const Ue = new j(xe, rt),
      mt = xe.indexOf("\0");
    for (mt !== -1 && (Ue.position = mt, z(Ue, "null byte is not allowed in input")), Ue.input += "\0"; Ue.input.charCodeAt(Ue.position) === 32;) Ue.lineIndent += 1, Ue.position += 1;
    for (; Ue.position < Ue.length - 1;) dt(Ue);
    return Ue.documents;
  }
  function Qe(xe, rt, Ue) {
    rt !== null && typeof rt == "object" && typeof Ue > "u" && (Ue = rt, rt = null);
    const mt = et(xe, Ue);
    if (typeof rt != "function") return mt;
    for (let at = 0, Je = mt.length; at < Je; at += 1) rt(mt[at]);
  }
  function lt(xe, rt) {
    const Ue = et(xe, rt);
    if (Ue.length !== 0) {
      if (Ue.length === 1) return Ue[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return W$n.loadAll = Qe, W$n.load = lt, W$n;
}