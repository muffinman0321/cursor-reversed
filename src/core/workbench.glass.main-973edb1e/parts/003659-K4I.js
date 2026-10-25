function K4I() {
  if (D8b) return OJs;
  D8b = 1;
  const t = kZi(),
    e = wZi(),
    n = V4I(),
    i = Fiu(),
    r = Object.prototype.hasOwnProperty,
    s = 1,
    o = 2,
    a = 3,
    l = 4,
    c = 1,
    u = 2,
    d = 3,
    h = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
    p = /[\x85\u2028\u2029]/,
    f = /[,\[\]{}]/,
    g = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
    _ = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function b(we) {
    return Object.prototype.toString.call(we);
  }
  function y(we) {
    return we === 10 || we === 13;
  }
  function S(we) {
    return we === 9 || we === 32;
  }
  function k(we) {
    return we === 9 || we === 32 || we === 10 || we === 13;
  }
  function w(we) {
    return we === 44 || we === 91 || we === 93 || we === 123 || we === 125;
  }
  function T(we) {
    if (we >= 48 && we <= 57) return we - 48;
    const $e = we | 32;
    return $e >= 97 && $e <= 102 ? $e - 97 + 10 : -1;
  }
  function I(we) {
    return we === 120 ? 2 : we === 117 ? 4 : we === 85 ? 8 : 0;
  }
  function A(we) {
    return we >= 48 && we <= 57 ? we - 48 : -1;
  }
  function P(we) {
    switch (we) {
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
  function M(we) {
    return we <= 65535 ? String.fromCharCode(we) : String.fromCharCode((we - 65536 >> 10) + 55296, (we - 65536 & 1023) + 56320);
  }
  function N(we, $e, Le) {
    $e === "__proto__" ? Object.defineProperty(we, $e, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: Le
    }) : we[$e] = Le;
  }
  const O = new Array(256),
    U = new Array(256);
  for (let we = 0; we < 256; we++) O[we] = P(we) ? 1 : 0, U[we] = P(we);
  function j(we, $e) {
    this.input = we, this.filename = $e.filename || null, this.schema = $e.schema || i, this.onWarning = $e.onWarning || null, this.legacy = $e.legacy || !1, this.json = $e.json || !1, this.listener = $e.listener || null, this.maxDepth = typeof $e.maxDepth == "number" ? $e.maxDepth : 100, this.maxTotalMergeKeys = typeof $e.maxTotalMergeKeys == "number" ? $e.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = we.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function $(we, $e) {
    const Le = {
      name: we.filename,
      buffer: we.input.slice(0, -1),
      position: we.position,
      line: we.line,
      column: we.position - we.lineStart
    };
    return Le.snippet = n(Le), new e($e, Le);
  }
  function H(we, $e) {
    throw $(we, $e);
  }
  function W(we, $e) {
    we.onWarning && we.onWarning.call(null, $(we, $e));
  }
  function z(we, $e, Le) {
    const qe = we.anchorMapTransactions;
    if (qe.length !== 0) {
      const Ue = qe[qe.length - 1];
      r.call(Ue, $e) || (Ue[$e] = {
        existed: r.call(we.anchorMap, $e),
        value: we.anchorMap[$e]
      });
    }
    we.anchorMap[$e] = Le;
  }
  function K(we) {
    we.anchorMapTransactions.push(Object.create(null));
  }
  function G(we) {
    const $e = we.anchorMapTransactions.pop(),
      Le = we.anchorMapTransactions;
    if (Le.length === 0) return;
    const qe = Le[Le.length - 1],
      Ue = Object.keys($e);
    for (let Pe = 0, Oe = Ue.length; Pe < Oe; Pe += 1) {
      const Je = Ue[Pe];
      r.call(qe, Je) || (qe[Je] = $e[Je]);
    }
  }
  function Y(we) {
    const $e = we.anchorMapTransactions.pop(),
      Le = Object.keys($e);
    for (let qe = Le.length - 1; qe >= 0; qe -= 1) {
      const Ue = $e[Le[qe]];
      Ue.existed ? we.anchorMap[Le[qe]] = Ue.value : delete we.anchorMap[Le[qe]];
    }
  }
  function Q(we) {
    return {
      position: we.position,
      line: we.line,
      lineStart: we.lineStart,
      lineIndent: we.lineIndent,
      firstTabInLine: we.firstTabInLine,
      tag: we.tag,
      anchor: we.anchor,
      kind: we.kind,
      result: we.result
    };
  }
  function X(we, $e) {
    we.position = $e.position, we.line = $e.line, we.lineStart = $e.lineStart, we.lineIndent = $e.lineIndent, we.firstTabInLine = $e.firstTabInLine, we.tag = $e.tag, we.anchor = $e.anchor, we.kind = $e.kind, we.result = $e.result;
  }
  const ee = {
    YAML: function ($e, Le, qe) {
      $e.version !== null && H($e, "duplication of %YAML directive"), qe.length !== 1 && H($e, "YAML directive accepts exactly one argument");
      const Ue = /^([0-9]+)\.([0-9]+)$/.exec(qe[0]);
      Ue === null && H($e, "ill-formed argument of the YAML directive");
      const Pe = parseInt(Ue[1], 10),
        Oe = parseInt(Ue[2], 10);
      Pe !== 1 && H($e, "unacceptable YAML version of the document"), $e.version = qe[0], $e.checkLineBreaks = Oe < 2, Oe !== 1 && Oe !== 2 && W($e, "unsupported YAML version of the document");
    },
    TAG: function ($e, Le, qe) {
      let Ue;
      qe.length !== 2 && H($e, "TAG directive accepts exactly two arguments");
      const Pe = qe[0];
      Ue = qe[1], g.test(Pe) || H($e, "ill-formed tag handle (first argument) of the TAG directive"), r.call($e.tagMap, Pe) && H($e, 'there is a previously declared suffix for "' + Pe + '" tag handle'), _.test(Ue) || H($e, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        Ue = decodeURIComponent(Ue);
      } catch {
        H($e, "tag prefix is malformed: " + Ue);
      }
      $e.tagMap[Pe] = Ue;
    }
  };
  function te(we, $e, Le, qe) {
    if ($e < Le) {
      const Ue = we.input.slice($e, Le);
      if (qe) for (let Pe = 0, Oe = Ue.length; Pe < Oe; Pe += 1) {
        const Je = Ue.charCodeAt(Pe);
        Je === 9 || Je >= 32 && Je <= 1114111 || H(we, "expected valid JSON character");
      } else h.test(Ue) && H(we, "the stream contains non-printable characters");
      we.result += Ue;
    }
  }
  function ie(we) {
    we.totalMergeKeys++, we.maxTotalMergeKeys !== -1 && we.totalMergeKeys > we.maxTotalMergeKeys && H(we, "merge keys exceeded maxTotalMergeKeys (" + we.maxTotalMergeKeys + ")");
  }
  function re(we, $e, Le, qe) {
    t.isObject(Le) || H(we, "cannot merge mappings; the provided source object is unacceptable"), ie(we);
    const Ue = Object.keys(Le);
    for (let Pe = 0, Oe = Ue.length; Pe < Oe; Pe += 1) {
      const Je = Ue[Pe];
      ie(we), r.call($e, Je) || (N($e, Je, Le[Je]), qe[Je] = !0);
    }
  }
  function se(we, $e, Le, qe, Ue, Pe, Oe, Je, it) {
    if (Array.isArray(Ue)) {
      Ue = Array.prototype.slice.call(Ue);
      for (let rt = 0, Ke = Ue.length; rt < Ke; rt += 1) Array.isArray(Ue[rt]) && H(we, "nested arrays are not supported inside keys"), typeof Ue == "object" && b(Ue[rt]) === "[object Object]" && (Ue[rt] = "[object Object]");
    }
    if (typeof Ue == "object" && b(Ue) === "[object Object]" && (Ue = "[object Object]"), Ue = String(Ue), $e === null && ($e = {}), qe === "tag:yaml.org,2002:merge") {
      if (Array.isArray(Pe)) {
        Pe.length > 100 && H(we, "abnormal merge sequence size");
        for (let rt = 0, Ke = Pe.length; rt < Ke; rt += 1) re(we, $e, Pe[rt], Le);
      } else re(we, $e, Pe, Le);
    } else !we.json && !r.call(Le, Ue) && r.call($e, Ue) && (we.line = Oe || we.line, we.lineStart = Je || we.lineStart, we.position = it || we.position, H(we, "duplicated mapping key")), N($e, Ue, Pe), delete Le[Ue];
    return $e;
  }
  function oe(we) {
    const $e = we.input.charCodeAt(we.position);
    $e === 10 ? we.position++ : $e === 13 ? (we.position++, we.input.charCodeAt(we.position) === 10 && we.position++) : H(we, "a line break is expected"), we.line += 1, we.lineStart = we.position, we.firstTabInLine = -1;
  }
  function le(we, $e, Le) {
    let qe = 0,
      Ue = we.input.charCodeAt(we.position);
    for (; Ue !== 0;) {
      for (; S(Ue);) Ue === 9 && we.firstTabInLine === -1 && (we.firstTabInLine = we.position), Ue = we.input.charCodeAt(++we.position);
      if ($e && Ue === 35) do Ue = we.input.charCodeAt(++we.position); while (Ue !== 10 && Ue !== 13 && Ue !== 0);
      if (y(Ue)) for (oe(we), Ue = we.input.charCodeAt(we.position), qe++, we.lineIndent = 0; Ue === 32;) we.lineIndent++, Ue = we.input.charCodeAt(++we.position);else break;
    }
    return Le !== -1 && qe !== 0 && we.lineIndent < Le && W(we, "deficient indentation"), qe;
  }
  function ce(we) {
    let $e = we.position,
      Le = we.input.charCodeAt($e);
    return !!((Le === 45 || Le === 46) && Le === we.input.charCodeAt($e + 1) && Le === we.input.charCodeAt($e + 2) && ($e += 3, Le = we.input.charCodeAt($e), Le === 0 || k(Le)));
  }
  function ae(we, $e) {
    $e === 1 ? we.result += " " : $e > 1 && (we.result += t.repeat(`
`, $e - 1));
  }
  function de(we, $e, Le) {
    let qe, Ue, Pe, Oe, Je, it;
    const rt = we.kind,
      Ke = we.result;
    let nt = we.input.charCodeAt(we.position);
    if (k(nt) || w(nt) || nt === 35 || nt === 38 || nt === 42 || nt === 33 || nt === 124 || nt === 62 || nt === 39 || nt === 34 || nt === 37 || nt === 64 || nt === 96) return !1;
    if (nt === 63 || nt === 45) {
      const ze = we.input.charCodeAt(we.position + 1);
      if (k(ze) || Le && w(ze)) return !1;
    }
    for (we.kind = "scalar", we.result = "", qe = Ue = we.position, Pe = !1; nt !== 0;) {
      if (nt === 58) {
        const ze = we.input.charCodeAt(we.position + 1);
        if (k(ze) || Le && w(ze)) break;
      } else if (nt === 35) {
        const ze = we.input.charCodeAt(we.position - 1);
        if (k(ze)) break;
      } else {
        if (we.position === we.lineStart && ce(we) || Le && w(nt)) break;
        if (y(nt)) if (Oe = we.line, Je = we.lineStart, it = we.lineIndent, le(we, !1, -1), we.lineIndent >= $e) {
          Pe = !0, nt = we.input.charCodeAt(we.position);
          continue;
        } else {
          we.position = Ue, we.line = Oe, we.lineStart = Je, we.lineIndent = it;
          break;
        }
      }
      Pe && (te(we, qe, Ue, !1), ae(we, we.line - Oe), qe = Ue = we.position, Pe = !1), S(nt) || (Ue = we.position + 1), nt = we.input.charCodeAt(++we.position);
    }
    return te(we, qe, Ue, !1), we.result ? !0 : (we.kind = rt, we.result = Ke, !1);
  }
  function ue(we, $e) {
    let Le,
      qe,
      Ue = we.input.charCodeAt(we.position);
    if (Ue !== 39) return !1;
    for (we.kind = "scalar", we.result = "", we.position++, Le = qe = we.position; (Ue = we.input.charCodeAt(we.position)) !== 0;) if (Ue === 39) {
      if (te(we, Le, we.position, !0), Ue = we.input.charCodeAt(++we.position), Ue === 39) Le = we.position, we.position++, qe = we.position;else return !0;
    } else y(Ue) ? (te(we, Le, qe, !0), ae(we, le(we, !1, $e)), Le = qe = we.position) : we.position === we.lineStart && ce(we) ? H(we, "unexpected end of the document within a single quoted scalar") : (we.position++, S(Ue) || (qe = we.position));
    H(we, "unexpected end of the stream within a single quoted scalar");
  }
  function pe(we, $e) {
    let Le,
      qe,
      Ue,
      Pe = we.input.charCodeAt(we.position);
    if (Pe !== 34) return !1;
    for (we.kind = "scalar", we.result = "", we.position++, Le = qe = we.position; (Pe = we.input.charCodeAt(we.position)) !== 0;) {
      if (Pe === 34) return te(we, Le, we.position, !0), we.position++, !0;
      if (Pe === 92) {
        if (te(we, Le, we.position, !0), Pe = we.input.charCodeAt(++we.position), y(Pe)) le(we, !1, $e);else if (Pe < 256 && O[Pe]) we.result += U[Pe], we.position++;else if ((Ue = I(Pe)) > 0) {
          let Oe = Ue,
            Je = 0;
          for (; Oe > 0; Oe--) Pe = we.input.charCodeAt(++we.position), (Ue = T(Pe)) >= 0 ? Je = (Je << 4) + Ue : H(we, "expected hexadecimal character");
          we.result += M(Je), we.position++;
        } else H(we, "unknown escape sequence");
        Le = qe = we.position;
      } else y(Pe) ? (te(we, Le, qe, !0), ae(we, le(we, !1, $e)), Le = qe = we.position) : we.position === we.lineStart && ce(we) ? H(we, "unexpected end of the document within a double quoted scalar") : (we.position++, S(Pe) || (qe = we.position));
    }
    H(we, "unexpected end of the stream within a double quoted scalar");
  }
  function me(we, $e) {
    let Le = !0,
      qe,
      Ue,
      Pe;
    const Oe = we.tag;
    let Je;
    const it = we.anchor;
    let rt, Ke, nt, ze;
    const ct = Object.create(null);
    let ht,
      xe,
      lt,
      He = we.input.charCodeAt(we.position);
    if (He === 91) rt = 93, ze = !1, Je = [];else if (He === 123) rt = 125, ze = !0, Je = {};else return !1;
    for (we.anchor !== null && z(we, we.anchor, Je), He = we.input.charCodeAt(++we.position); He !== 0;) {
      if (le(we, !0, $e), He = we.input.charCodeAt(we.position), He === rt) return we.position++, we.tag = Oe, we.anchor = it, we.kind = ze ? "mapping" : "sequence", we.result = Je, !0;
      if (Le ? He === 44 && H(we, "expected the node content, but found ','") : H(we, "missed comma between flow collection entries"), xe = ht = lt = null, Ke = nt = !1, He === 63) {
        const Ne = we.input.charCodeAt(we.position + 1);
        k(Ne) && (Ke = nt = !0, we.position++, le(we, !0, $e));
      }
      qe = we.line, Ue = we.lineStart, Pe = we.position, Ce(we, $e, s, !1, !0), xe = we.tag, ht = we.result, le(we, !0, $e), He = we.input.charCodeAt(we.position), (nt || we.line === qe) && He === 58 && (Ke = !0, He = we.input.charCodeAt(++we.position), le(we, !0, $e), Ce(we, $e, s, !1, !0), lt = we.result), ze ? se(we, Je, ct, xe, ht, lt, qe, Ue, Pe) : Ke ? Je.push(se(we, null, ct, xe, ht, lt, qe, Ue, Pe)) : Je.push(ht), le(we, !0, $e), He = we.input.charCodeAt(we.position), He === 44 ? (Le = !0, He = we.input.charCodeAt(++we.position)) : Le = !1;
    }
    H(we, "unexpected end of the stream within a flow collection");
  }
  function fe(we, $e) {
    let Le,
      qe = c,
      Ue = !1,
      Pe = !1,
      Oe = $e,
      Je = 0,
      it = !1,
      rt,
      Ke = we.input.charCodeAt(we.position);
    if (Ke === 124) Le = !1;else if (Ke === 62) Le = !0;else return !1;
    for (we.kind = "scalar", we.result = ""; Ke !== 0;) if (Ke = we.input.charCodeAt(++we.position), Ke === 43 || Ke === 45) c === qe ? qe = Ke === 43 ? d : u : H(we, "repeat of a chomping mode identifier");else if ((rt = A(Ke)) >= 0) rt === 0 ? H(we, "bad explicit indentation width of a block scalar; it cannot be less than one") : Pe ? H(we, "repeat of an indentation width identifier") : (Oe = $e + rt - 1, Pe = !0);else break;
    if (S(Ke)) {
      do Ke = we.input.charCodeAt(++we.position); while (S(Ke));
      if (Ke === 35) do Ke = we.input.charCodeAt(++we.position); while (!y(Ke) && Ke !== 0);
    }
    for (; Ke !== 0;) {
      for (oe(we), we.lineIndent = 0, Ke = we.input.charCodeAt(we.position); (!Pe || we.lineIndent < Oe) && Ke === 32;) we.lineIndent++, Ke = we.input.charCodeAt(++we.position);
      if (!Pe && we.lineIndent > Oe && (Oe = we.lineIndent), y(Ke)) {
        Je++;
        continue;
      }
      if (!Pe && Oe === 0 && H(we, "missing indentation for block scalar"), we.lineIndent < Oe) {
        qe === d ? we.result += t.repeat(`
`, Ue ? 1 + Je : Je) : qe === c && Ue && (we.result += `
`);
        break;
      }
      Le ? S(Ke) ? (it = !0, we.result += t.repeat(`
`, Ue ? 1 + Je : Je)) : it ? (it = !1, we.result += t.repeat(`
`, Je + 1)) : Je === 0 ? Ue && (we.result += " ") : we.result += t.repeat(`
`, Je) : we.result += t.repeat(`
`, Ue ? 1 + Je : Je), Ue = !0, Pe = !0, Je = 0;
      const nt = we.position;
      for (; !y(Ke) && Ke !== 0;) Ke = we.input.charCodeAt(++we.position);
      te(we, nt, we.position, !1);
    }
    return !0;
  }
  function be(we, $e) {
    const Le = we.tag,
      qe = we.anchor,
      Ue = [];
    let Pe = !1;
    if (we.firstTabInLine !== -1) return !1;
    we.anchor !== null && z(we, we.anchor, Ue);
    let Oe = we.input.charCodeAt(we.position);
    for (; Oe !== 0 && (we.firstTabInLine !== -1 && (we.position = we.firstTabInLine, H(we, "tab characters must not be used in indentation")), Oe === 45);) {
      const Je = we.input.charCodeAt(we.position + 1);
      if (!k(Je)) break;
      if (Pe = !0, we.position++, le(we, !0, -1) && we.lineIndent <= $e) {
        Ue.push(null), Oe = we.input.charCodeAt(we.position);
        continue;
      }
      const it = we.line;
      if (Ce(we, $e, a, !1, !0), Ue.push(we.result), le(we, !0, -1), Oe = we.input.charCodeAt(we.position), (we.line === it || we.lineIndent > $e) && Oe !== 0) H(we, "bad indentation of a sequence entry");else if (we.lineIndent < $e) break;
    }
    return Pe ? (we.tag = Le, we.anchor = qe, we.kind = "sequence", we.result = Ue, !0) : !1;
  }
  function ge(we, $e, Le) {
    let qe, Ue, Pe, Oe;
    const Je = we.tag,
      it = we.anchor,
      rt = {},
      Ke = Object.create(null);
    let nt = null,
      ze = null,
      ct = null,
      ht = !1,
      xe = !1;
    if (we.firstTabInLine !== -1) return !1;
    we.anchor !== null && z(we, we.anchor, rt);
    let lt = we.input.charCodeAt(we.position);
    for (; lt !== 0;) {
      !ht && we.firstTabInLine !== -1 && (we.position = we.firstTabInLine, H(we, "tab characters must not be used in indentation"));
      const He = we.input.charCodeAt(we.position + 1),
        Ne = we.line;
      if ((lt === 63 || lt === 58) && k(He)) lt === 63 ? (ht && (se(we, rt, Ke, nt, ze, null, Ue, Pe, Oe), nt = ze = ct = null), xe = !0, ht = !0, qe = !0) : ht ? (ht = !1, qe = !0) : H(we, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), we.position += 1, lt = He;else {
        if (Ue = we.line, Pe = we.lineStart, Oe = we.position, !Ce(we, Le, o, !1, !0)) break;
        if (we.line === Ne) {
          for (lt = we.input.charCodeAt(we.position); S(lt);) lt = we.input.charCodeAt(++we.position);
          if (lt === 58) lt = we.input.charCodeAt(++we.position), k(lt) || H(we, "a whitespace character is expected after the key-value separator within a block mapping"), ht && (se(we, rt, Ke, nt, ze, null, Ue, Pe, Oe), nt = ze = ct = null), xe = !0, ht = !1, qe = !1, nt = we.tag, ze = we.result;else if (xe) H(we, "can not read an implicit mapping pair; a colon is missed");else return we.tag = Je, we.anchor = it, !0;
        } else if (xe) H(we, "can not read a block mapping entry; a multiline key may not be an implicit key");else return we.tag = Je, we.anchor = it, !0;
      }
      if ((we.line === Ne || we.lineIndent > $e) && (ht && (Ue = we.line, Pe = we.lineStart, Oe = we.position), Ce(we, $e, l, !0, qe) && (ht ? ze = we.result : ct = we.result), ht || (se(we, rt, Ke, nt, ze, ct, Ue, Pe, Oe), nt = ze = ct = null), le(we, !0, -1), lt = we.input.charCodeAt(we.position)), (we.line === Ne || we.lineIndent > $e) && lt !== 0) H(we, "bad indentation of a mapping entry");else if (we.lineIndent < $e) break;
    }
    return ht && se(we, rt, Ke, nt, ze, null, Ue, Pe, Oe), xe && (we.tag = Je, we.anchor = it, we.kind = "mapping", we.result = rt), xe;
  }
  function _e(we) {
    let $e = !1,
      Le = !1,
      qe,
      Ue,
      Pe = we.input.charCodeAt(we.position);
    if (Pe !== 33) return !1;
    we.tag !== null && H(we, "duplication of a tag property"), Pe = we.input.charCodeAt(++we.position), Pe === 60 ? ($e = !0, Pe = we.input.charCodeAt(++we.position)) : Pe === 33 ? (Le = !0, qe = "!!", Pe = we.input.charCodeAt(++we.position)) : qe = "!";
    let Oe = we.position;
    if ($e) {
      do Pe = we.input.charCodeAt(++we.position); while (Pe !== 0 && Pe !== 62);
      we.position < we.length ? (Ue = we.input.slice(Oe, we.position), Pe = we.input.charCodeAt(++we.position)) : H(we, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; Pe !== 0 && !k(Pe);) Pe === 33 && (Le ? H(we, "tag suffix cannot contain exclamation marks") : (qe = we.input.slice(Oe - 1, we.position + 1), g.test(qe) || H(we, "named tag handle cannot contain such characters"), Le = !0, Oe = we.position + 1)), Pe = we.input.charCodeAt(++we.position);
      Ue = we.input.slice(Oe, we.position), f.test(Ue) && H(we, "tag suffix cannot contain flow indicator characters");
    }
    Ue && !_.test(Ue) && H(we, "tag name cannot contain such characters: " + Ue);
    try {
      Ue = decodeURIComponent(Ue);
    } catch {
      H(we, "tag name is malformed: " + Ue);
    }
    return $e ? we.tag = Ue : r.call(we.tagMap, qe) ? we.tag = we.tagMap[qe] + Ue : qe === "!" ? we.tag = "!" + Ue : qe === "!!" ? we.tag = "tag:yaml.org,2002:" + Ue : H(we, 'undeclared tag handle "' + qe + '"'), !0;
  }
  function Ee(we) {
    let $e = we.input.charCodeAt(we.position);
    if ($e !== 38) return !1;
    we.anchor !== null && H(we, "duplication of an anchor property"), $e = we.input.charCodeAt(++we.position);
    const Le = we.position;
    for (; $e !== 0 && !k($e) && !w($e);) $e = we.input.charCodeAt(++we.position);
    return we.position === Le && H(we, "name of an anchor node must contain at least one character"), we.anchor = we.input.slice(Le, we.position), !0;
  }
  function ye(we) {
    let $e = we.input.charCodeAt(we.position);
    if ($e !== 42) return !1;
    $e = we.input.charCodeAt(++we.position);
    const Le = we.position;
    for (; $e !== 0 && !k($e) && !w($e);) $e = we.input.charCodeAt(++we.position);
    we.position === Le && H(we, "name of an alias node must contain at least one character");
    const qe = we.input.slice(Le, we.position);
    return r.call(we.anchorMap, qe) || H(we, 'unidentified alias "' + qe + '"'), we.result = we.anchorMap[qe], le(we, !0, -1), !0;
  }
  function Te(we, $e, Le, qe) {
    const Ue = Q(we);
    return K(we), X(we, $e), we.tag = null, we.anchor = null, we.kind = null, we.result = null, ge(we, Le, qe) && we.kind === "mapping" ? (G(we), !0) : (Y(we), X(we, Ue), !1);
  }
  function Ce(we, $e, Le, qe, Ue) {
    let Pe,
      Oe,
      Je = 1,
      it = !1,
      rt = !1,
      Ke = null,
      nt,
      ze,
      ct;
    we.depth >= we.maxDepth && H(we, "nesting exceeded maxDepth (" + we.maxDepth + ")"), we.depth += 1, we.listener !== null && we.listener("open", we), we.tag = null, we.anchor = null, we.kind = null, we.result = null;
    const ht = Pe = Oe = l === Le || a === Le;
    if (qe && le(we, !0, -1) && (it = !0, we.lineIndent > $e ? Je = 1 : we.lineIndent === $e ? Je = 0 : we.lineIndent < $e && (Je = -1)), Je === 1) for (;;) {
      const xe = we.input.charCodeAt(we.position),
        lt = Q(we);
      if (it && (xe === 33 && we.tag !== null || xe === 38 && we.anchor !== null) || !_e(we) && !Ee(we)) break;
      Ke === null && (Ke = lt), le(we, !0, -1) ? (it = !0, Oe = ht, we.lineIndent > $e ? Je = 1 : we.lineIndent === $e ? Je = 0 : we.lineIndent < $e && (Je = -1)) : Oe = !1;
    }
    if (Oe && (Oe = it || Ue), Je === 1 || l === Le) if (s === Le || o === Le ? ze = $e : ze = $e + 1, ct = we.position - we.lineStart, Je === 1) {
      if (Oe && (be(we, ct) || ge(we, ct, ze)) || me(we, ze)) rt = !0;else {
        const xe = we.input.charCodeAt(we.position);
        Ke !== null && ht && !Oe && xe !== 124 && xe !== 62 && Te(we, Ke, Ke.position - Ke.lineStart, ze) || Pe && fe(we, ze) || ue(we, ze) || pe(we, ze) ? rt = !0 : ye(we) ? (rt = !0, (we.tag !== null || we.anchor !== null) && H(we, "alias node should not have any properties")) : de(we, ze, s === Le) && (rt = !0, we.tag === null && (we.tag = "?")), we.anchor !== null && z(we, we.anchor, we.result);
      }
    } else Je === 0 && (rt = Oe && be(we, ct));
    if (we.tag === null) we.anchor !== null && z(we, we.anchor, we.result);else if (we.tag === "?") {
      we.result !== null && we.kind !== "scalar" && H(we, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + we.kind + '"');
      for (let xe = 0, lt = we.implicitTypes.length; xe < lt; xe += 1) if (nt = we.implicitTypes[xe], nt.resolve(we.result)) {
        we.result = nt.construct(we.result), we.tag = nt.tag, we.anchor !== null && z(we, we.anchor, we.result);
        break;
      }
    } else if (we.tag !== "!") {
      if (r.call(we.typeMap[we.kind || "fallback"], we.tag)) nt = we.typeMap[we.kind || "fallback"][we.tag];else {
        nt = null;
        const xe = we.typeMap.multi[we.kind || "fallback"];
        for (let lt = 0, He = xe.length; lt < He; lt += 1) if (we.tag.slice(0, xe[lt].tag.length) === xe[lt].tag) {
          nt = xe[lt];
          break;
        }
      }
      nt || H(we, "unknown tag !<" + we.tag + ">"), we.result !== null && nt.kind !== we.kind && H(we, "unacceptable node kind for !<" + we.tag + '> tag; it should be "' + nt.kind + '", not "' + we.kind + '"'), nt.resolve(we.result, we.tag) ? (we.result = nt.construct(we.result, we.tag), we.anchor !== null && z(we, we.anchor, we.result)) : H(we, "cannot resolve a node with !<" + we.tag + "> explicit tag");
    }
    return we.listener !== null && we.listener("close", we), we.depth -= 1, we.tag !== null || we.anchor !== null || rt;
  }
  function De(we) {
    const $e = we.position;
    let Le = !1,
      qe;
    for (we.version = null, we.checkLineBreaks = we.legacy, we.tagMap = Object.create(null), we.anchorMap = Object.create(null); (qe = we.input.charCodeAt(we.position)) !== 0 && (le(we, !0, -1), qe = we.input.charCodeAt(we.position), !(we.lineIndent > 0 || qe !== 37));) {
      Le = !0, qe = we.input.charCodeAt(++we.position);
      let Ue = we.position;
      for (; qe !== 0 && !k(qe);) qe = we.input.charCodeAt(++we.position);
      const Pe = we.input.slice(Ue, we.position),
        Oe = [];
      for (Pe.length < 1 && H(we, "directive name must not be less than one character in length"); qe !== 0;) {
        for (; S(qe);) qe = we.input.charCodeAt(++we.position);
        if (qe === 35) {
          do qe = we.input.charCodeAt(++we.position); while (qe !== 0 && !y(qe));
          break;
        }
        if (y(qe)) break;
        for (Ue = we.position; qe !== 0 && !k(qe);) qe = we.input.charCodeAt(++we.position);
        Oe.push(we.input.slice(Ue, we.position));
      }
      qe !== 0 && oe(we), r.call(ee, Pe) ? ee[Pe](we, Pe, Oe) : W(we, 'unknown document directive "' + Pe + '"');
    }
    if (le(we, !0, -1), we.lineIndent === 0 && we.input.charCodeAt(we.position) === 45 && we.input.charCodeAt(we.position + 1) === 45 && we.input.charCodeAt(we.position + 2) === 45 ? (we.position += 3, le(we, !0, -1)) : Le && H(we, "directives end mark is expected"), Ce(we, we.lineIndent - 1, l, !1, !0), le(we, !0, -1), we.checkLineBreaks && p.test(we.input.slice($e, we.position)) && W(we, "non-ASCII line breaks are interpreted as content"), we.documents.push(we.result), we.position === we.lineStart && ce(we)) {
      we.input.charCodeAt(we.position) === 46 && (we.position += 3, le(we, !0, -1));
      return;
    }
    we.position < we.length - 1 && H(we, "end of the stream or a document separator is expected");
  }
  function Re(we, $e) {
    we = String(we), $e = $e || {}, we.length !== 0 && (we.charCodeAt(we.length - 1) !== 10 && we.charCodeAt(we.length - 1) !== 13 && (we += `
`), we.charCodeAt(0) === 65279 && (we = we.slice(1)));
    const Le = new j(we, $e),
      qe = we.indexOf("\0");
    for (qe !== -1 && (Le.position = qe, H(Le, "null byte is not allowed in input")), Le.input += "\0"; Le.input.charCodeAt(Le.position) === 32;) Le.lineIndent += 1, Le.position += 1;
    for (; Le.position < Le.length - 1;) De(Le);
    return Le.documents;
  }
  function Me(we, $e, Le) {
    $e !== null && typeof $e == "object" && typeof Le > "u" && (Le = $e, $e = null);
    const qe = Re(we, Le);
    if (typeof $e != "function") return qe;
    for (let Ue = 0, Pe = qe.length; Ue < Pe; Ue += 1) $e(qe[Ue]);
  }
  function Fe(we, $e) {
    const Le = Re(we, $e);
    if (Le.length !== 0) {
      if (Le.length === 1) return Le[0];
      throw new e("expected a single document in the stream, but found more");
    }
  }
  return OJs.loadAll = Me, OJs.load = Fe, OJs;
}
var Biu = {},
  N8b;