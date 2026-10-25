function QQr() {
  if (JQr) return vze;
  JQr = 1;
  const r = jee(),
    e = Lee(),
    a = RQr(),
    s = kze(),
    l = Object.prototype.hasOwnProperty,
    u = 1,
    p = 2,
    m = 3,
    b = 4,
    g = 1,
    _ = 2,
    k = 3,
    x = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
    C = /[\x85\u2028\u2029]/,
    E = /[,\[\]{}]/,
    A = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
    $ = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function I(re) {
    return Object.prototype.toString.call(re);
  }
  i(I, "_class");
  function R(re) {
    return re === 10 || re === 13;
  }
  i(R, "isEol");
  function M(re) {
    return re === 9 || re === 32;
  }
  i(M, "isWhiteSpace");
  function P(re) {
    return re === 9 || re === 32 || re === 10 || re === 13;
  }
  i(P, "isWsOrEol");
  function j(re) {
    return re === 44 || re === 91 || re === 93 || re === 123 || re === 125;
  }
  i(j, "isFlowIndicator");
  function L(re) {
    if (re >= 48 && re <= 57) return re - 48;
    const Je = re | 32;
    return Je >= 97 && Je <= 102 ? Je - 97 + 10 : -1;
  }
  i(L, "fromHexCode");
  function z(re) {
    return re === 120 ? 2 : re === 117 ? 4 : re === 85 ? 8 : 0;
  }
  i(z, "escapedHexLen");
  function B(re) {
    return re >= 48 && re <= 57 ? re - 48 : -1;
  }
  i(B, "fromDecimalCode");
  function F(re) {
    switch (re) {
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
  i(F, "simpleEscapeSequence");
  function q(re) {
    return re <= 65535 ? String.fromCharCode(re) : String.fromCharCode((re - 65536 >> 10) + 55296, (re - 65536 & 1023) + 56320);
  }
  i(q, "charFromCodepoint");
  function H(re, Je, rt) {
    Je === "__proto__" ? Object.defineProperty(re, Je, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: rt
    }) : re[Je] = rt;
  }
  i(H, "setProperty");
  const Z = new Array(256),
    V = new Array(256);
  for (let re = 0; re < 256; re++) Z[re] = F(re) ? 1 : 0, V[re] = F(re);
  function K(re, Je) {
    this.input = re, this.filename = Je.filename || null, this.schema = Je.schema || s, this.onWarning = Je.onWarning || null, this.legacy = Je.legacy || !1, this.json = Je.json || !1, this.listener = Je.listener || null, this.maxDepth = typeof Je.maxDepth == "number" ? Je.maxDepth : 100, this.maxTotalMergeKeys = typeof Je.maxTotalMergeKeys == "number" ? Je.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = re.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  i(K, "State");
  function X(re, Je) {
    const rt = {
      name: re.filename,
      buffer: re.input.slice(0, -1),
      position: re.position,
      line: re.line,
      column: re.position - re.lineStart
    };
    return rt.snippet = a(rt), new e(Je, rt);
  }
  i(X, "generateError");
  function J(re, Je) {
    throw X(re, Je);
  }
  i(J, "throwError");
  function te(re, Je) {
    re.onWarning && re.onWarning.call(null, X(re, Je));
  }
  i(te, "throwWarning");
  function ne(re, Je, rt) {
    const lt = re.anchorMapTransactions;
    if (lt.length !== 0) {
      const Fe = lt[lt.length - 1];
      l.call(Fe, Je) || (Fe[Je] = {
        existed: l.call(re.anchorMap, Je),
        value: re.anchorMap[Je]
      });
    }
    re.anchorMap[Je] = rt;
  }
  i(ne, "storeAnchor");
  function ie(re) {
    re.anchorMapTransactions.push(Object.create(null));
  }
  i(ie, "beginAnchorTransaction");
  function W(re) {
    const Je = re.anchorMapTransactions.pop(),
      rt = re.anchorMapTransactions;
    if (rt.length === 0) return;
    const lt = rt[rt.length - 1],
      Fe = Object.keys(Je);
    for (let ze = 0, Re = Fe.length; ze < Re; ze += 1) {
      const vt = Fe[ze];
      l.call(lt, vt) || (lt[vt] = Je[vt]);
    }
  }
  i(W, "commitAnchorTransaction");
  function oe(re) {
    const Je = re.anchorMapTransactions.pop(),
      rt = Object.keys(Je);
    for (let lt = rt.length - 1; lt >= 0; lt -= 1) {
      const Fe = Je[rt[lt]];
      Fe.existed ? re.anchorMap[rt[lt]] = Fe.value : delete re.anchorMap[rt[lt]];
    }
  }
  i(oe, "rollbackAnchorTransaction");
  function le(re) {
    return {
      position: re.position,
      line: re.line,
      lineStart: re.lineStart,
      lineIndent: re.lineIndent,
      firstTabInLine: re.firstTabInLine,
      tag: re.tag,
      anchor: re.anchor,
      kind: re.kind,
      result: re.result
    };
  }
  i(le, "snapshotState");
  function Q(re, Je) {
    re.position = Je.position, re.line = Je.line, re.lineStart = Je.lineStart, re.lineIndent = Je.lineIndent, re.firstTabInLine = Je.firstTabInLine, re.tag = Je.tag, re.anchor = Je.anchor, re.kind = Je.kind, re.result = Je.result;
  }
  i(Q, "restoreState");
  const ce = {
    YAML: i(function (Je, rt, lt) {
      Je.version !== null && J(Je, "duplication of %YAML directive"), lt.length !== 1 && J(Je, "YAML directive accepts exactly one argument");
      const Fe = /^([0-9]+)\.([0-9]+)$/.exec(lt[0]);
      Fe === null && J(Je, "ill-formed argument of the YAML directive");
      const ze = parseInt(Fe[1], 10),
        Re = parseInt(Fe[2], 10);
      ze !== 1 && J(Je, "unacceptable YAML version of the document"), Je.version = lt[0], Je.checkLineBreaks = Re < 2, Re !== 1 && Re !== 2 && te(Je, "unsupported YAML version of the document");
    }, "handleYamlDirective"),
    TAG: i(function (Je, rt, lt) {
      let Fe;
      lt.length !== 2 && J(Je, "TAG directive accepts exactly two arguments");
      const ze = lt[0];
      Fe = lt[1], A.test(ze) || J(Je, "ill-formed tag handle (first argument) of the TAG directive"), l.call(Je.tagMap, ze) && J(Je, 'there is a previously declared suffix for "' + ze + '" tag handle'), $.test(Fe) || J(Je, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        Fe = decodeURIComponent(Fe);
      } catch {
        J(Je, "tag prefix is malformed: " + Fe);
      }
      Je.tagMap[ze] = Fe;
    }, "handleTagDirective")
  };
  function de(re, Je, rt, lt) {
    if (Je < rt) {
      const Fe = re.input.slice(Je, rt);
      if (lt) for (let ze = 0, Re = Fe.length; ze < Re; ze += 1) {
        const vt = Fe.charCodeAt(ze);
        vt === 9 || vt >= 32 && vt <= 1114111 || J(re, "expected valid JSON character");
      } else x.test(Fe) && J(re, "the stream contains non-printable characters");
      re.result += Fe;
    }
  }
  i(de, "captureSegment");
  function pe(re, Je, rt, lt) {
    r.isObject(rt) || J(re, "cannot merge mappings; the provided source object is unacceptable");
    const Fe = Object.keys(rt);
    for (let ze = 0, Re = Fe.length; ze < Re; ze += 1) {
      const vt = Fe[ze];
      re.maxTotalMergeKeys !== -1 && ++re.totalMergeKeys > re.maxTotalMergeKeys && J(re, "merge keys exceeded maxTotalMergeKeys (" + re.maxTotalMergeKeys + ")"), l.call(Je, vt) || (H(Je, vt, rt[vt]), lt[vt] = !0);
    }
  }
  i(pe, "mergeMappings");
  function ye(re, Je, rt, lt, Fe, ze, Re, vt, Rt) {
    if (Array.isArray(Fe)) {
      Fe = Array.prototype.slice.call(Fe);
      for (let ht = 0, wt = Fe.length; ht < wt; ht += 1) Array.isArray(Fe[ht]) && J(re, "nested arrays are not supported inside keys"), typeof Fe == "object" && I(Fe[ht]) === "[object Object]" && (Fe[ht] = "[object Object]");
    }
    if (typeof Fe == "object" && I(Fe) === "[object Object]" && (Fe = "[object Object]"), Fe = String(Fe), Je === null && (Je = {}), lt === "tag:yaml.org,2002:merge") {
      if (Array.isArray(ze)) for (let ht = 0, wt = ze.length; ht < wt; ht += 1) pe(re, Je, ze[ht], rt);else pe(re, Je, ze, rt);
    } else !re.json && !l.call(rt, Fe) && l.call(Je, Fe) && (re.line = Re || re.line, re.lineStart = vt || re.lineStart, re.position = Rt || re.position, J(re, "duplicated mapping key")), H(Je, Fe, ze), delete rt[Fe];
    return Je;
  }
  i(ye, "storeMappingPair");
  function ue(re) {
    const Je = re.input.charCodeAt(re.position);
    Je === 10 ? re.position++ : Je === 13 ? (re.position++, re.input.charCodeAt(re.position) === 10 && re.position++) : J(re, "a line break is expected"), re.line += 1, re.lineStart = re.position, re.firstTabInLine = -1;
  }
  i(ue, "readLineBreak");
  function ge(re, Je, rt) {
    let lt = 0,
      Fe = re.input.charCodeAt(re.position);
    for (; Fe !== 0;) {
      for (; M(Fe);) Fe === 9 && re.firstTabInLine === -1 && (re.firstTabInLine = re.position), Fe = re.input.charCodeAt(++re.position);
      if (Je && Fe === 35) do Fe = re.input.charCodeAt(++re.position); while (Fe !== 10 && Fe !== 13 && Fe !== 0);
      if (R(Fe)) for (ue(re), Fe = re.input.charCodeAt(re.position), lt++, re.lineIndent = 0; Fe === 32;) re.lineIndent++, Fe = re.input.charCodeAt(++re.position);else break;
    }
    return rt !== -1 && lt !== 0 && re.lineIndent < rt && te(re, "deficient indentation"), lt;
  }
  i(ge, "skipSeparationSpace");
  function we(re) {
    let Je = re.position,
      rt = re.input.charCodeAt(Je);
    return !!((rt === 45 || rt === 46) && rt === re.input.charCodeAt(Je + 1) && rt === re.input.charCodeAt(Je + 2) && (Je += 3, rt = re.input.charCodeAt(Je), rt === 0 || P(rt)));
  }
  i(we, "testDocumentSeparator");
  function Ce(re, Je) {
    Je === 1 ? re.result += " " : Je > 1 && (re.result += r.repeat(`
`, Je - 1));
  }
  i(Ce, "writeFoldedLines");
  function Ae(re, Je, rt) {
    let lt, Fe, ze, Re, vt, Rt;
    const ht = re.kind,
      wt = re.result;
    let dn = re.input.charCodeAt(re.position);
    if (P(dn) || j(dn) || dn === 35 || dn === 38 || dn === 42 || dn === 33 || dn === 124 || dn === 62 || dn === 39 || dn === 34 || dn === 37 || dn === 64 || dn === 96) return !1;
    if (dn === 63 || dn === 45) {
      const Vt = re.input.charCodeAt(re.position + 1);
      if (P(Vt) || rt && j(Vt)) return !1;
    }
    for (re.kind = "scalar", re.result = "", lt = Fe = re.position, ze = !1; dn !== 0;) {
      if (dn === 58) {
        const Vt = re.input.charCodeAt(re.position + 1);
        if (P(Vt) || rt && j(Vt)) break;
      } else if (dn === 35) {
        const Vt = re.input.charCodeAt(re.position - 1);
        if (P(Vt)) break;
      } else {
        if (re.position === re.lineStart && we(re) || rt && j(dn)) break;
        if (R(dn)) if (Re = re.line, vt = re.lineStart, Rt = re.lineIndent, ge(re, !1, -1), re.lineIndent >= Je) {
          ze = !0, dn = re.input.charCodeAt(re.position);
          continue;
        } else {
          re.position = Fe, re.line = Re, re.lineStart = vt, re.lineIndent = Rt;
          break;
        }
      }
      ze && (de(re, lt, Fe, !1), Ce(re, re.line - Re), lt = Fe = re.position, ze = !1), M(dn) || (Fe = re.position + 1), dn = re.input.charCodeAt(++re.position);
    }
    return de(re, lt, Fe, !1), re.result ? !0 : (re.kind = ht, re.result = wt, !1);
  }
  i(Ae, "readPlainScalar");
  function Se(re, Je) {
    let rt,
      lt,
      Fe = re.input.charCodeAt(re.position);
    if (Fe !== 39) return !1;
    for (re.kind = "scalar", re.result = "", re.position++, rt = lt = re.position; (Fe = re.input.charCodeAt(re.position)) !== 0;) if (Fe === 39) {
      if (de(re, rt, re.position, !0), Fe = re.input.charCodeAt(++re.position), Fe === 39) rt = re.position, re.position++, lt = re.position;else return !0;
    } else R(Fe) ? (de(re, rt, lt, !0), Ce(re, ge(re, !1, Je)), rt = lt = re.position) : re.position === re.lineStart && we(re) ? J(re, "unexpected end of the document within a single quoted scalar") : (re.position++, M(Fe) || (lt = re.position));
    J(re, "unexpected end of the stream within a single quoted scalar");
  }
  i(Se, "readSingleQuotedScalar");
  function je(re, Je) {
    let rt,
      lt,
      Fe,
      ze = re.input.charCodeAt(re.position);
    if (ze !== 34) return !1;
    for (re.kind = "scalar", re.result = "", re.position++, rt = lt = re.position; (ze = re.input.charCodeAt(re.position)) !== 0;) {
      if (ze === 34) return de(re, rt, re.position, !0), re.position++, !0;
      if (ze === 92) {
        if (de(re, rt, re.position, !0), ze = re.input.charCodeAt(++re.position), R(ze)) ge(re, !1, Je);else if (ze < 256 && Z[ze]) re.result += V[ze], re.position++;else if ((Fe = z(ze)) > 0) {
          let Re = Fe,
            vt = 0;
          for (; Re > 0; Re--) ze = re.input.charCodeAt(++re.position), (Fe = L(ze)) >= 0 ? vt = (vt << 4) + Fe : J(re, "expected hexadecimal character");
          re.result += q(vt), re.position++;
        } else J(re, "unknown escape sequence");
        rt = lt = re.position;
      } else R(ze) ? (de(re, rt, lt, !0), Ce(re, ge(re, !1, Je)), rt = lt = re.position) : re.position === re.lineStart && we(re) ? J(re, "unexpected end of the document within a double quoted scalar") : (re.position++, M(ze) || (lt = re.position));
    }
    J(re, "unexpected end of the stream within a double quoted scalar");
  }
  i(je, "readDoubleQuotedScalar");
  function He(re, Je) {
    let rt = !0,
      lt,
      Fe,
      ze;
    const Re = re.tag;
    let vt;
    const Rt = re.anchor;
    let ht, wt, dn, Vt;
    const bn = Object.create(null);
    let St,
      qt,
      fn,
      Rn = re.input.charCodeAt(re.position);
    if (Rn === 91) ht = 93, Vt = !1, vt = [];else if (Rn === 123) ht = 125, Vt = !0, vt = {};else return !1;
    for (re.anchor !== null && ne(re, re.anchor, vt), Rn = re.input.charCodeAt(++re.position); Rn !== 0;) {
      if (ge(re, !0, Je), Rn = re.input.charCodeAt(re.position), Rn === ht) return re.position++, re.tag = Re, re.anchor = Rt, re.kind = Vt ? "mapping" : "sequence", re.result = vt, !0;
      if (rt ? Rn === 44 && J(re, "expected the node content, but found ','") : J(re, "missed comma between flow collection entries"), qt = St = fn = null, wt = dn = !1, Rn === 63) {
        const Hn = re.input.charCodeAt(re.position + 1);
        P(Hn) && (wt = dn = !0, re.position++, ge(re, !0, Je));
      }
      lt = re.line, Fe = re.lineStart, ze = re.position, Ze(re, Je, u, !1, !0), qt = re.tag, St = re.result, ge(re, !0, Je), Rn = re.input.charCodeAt(re.position), (dn || re.line === lt) && Rn === 58 && (wt = !0, Rn = re.input.charCodeAt(++re.position), ge(re, !0, Je), Ze(re, Je, u, !1, !0), fn = re.result), Vt ? ye(re, vt, bn, qt, St, fn, lt, Fe, ze) : wt ? vt.push(ye(re, null, bn, qt, St, fn, lt, Fe, ze)) : vt.push(St), ge(re, !0, Je), Rn = re.input.charCodeAt(re.position), Rn === 44 ? (rt = !0, Rn = re.input.charCodeAt(++re.position)) : rt = !1;
    }
    J(re, "unexpected end of the stream within a flow collection");
  }
  i(He, "readFlowCollection");
  function Ue(re, Je) {
    let rt,
      lt = g,
      Fe = !1,
      ze = !1,
      Re = Je,
      vt = 0,
      Rt = !1,
      ht,
      wt = re.input.charCodeAt(re.position);
    if (wt === 124) rt = !1;else if (wt === 62) rt = !0;else return !1;
    for (re.kind = "scalar", re.result = ""; wt !== 0;) if (wt = re.input.charCodeAt(++re.position), wt === 43 || wt === 45) g === lt ? lt = wt === 43 ? k : _ : J(re, "repeat of a chomping mode identifier");else if ((ht = B(wt)) >= 0) ht === 0 ? J(re, "bad explicit indentation width of a block scalar; it cannot be less than one") : ze ? J(re, "repeat of an indentation width identifier") : (Re = Je + ht - 1, ze = !0);else break;
    if (M(wt)) {
      do wt = re.input.charCodeAt(++re.position); while (M(wt));
      if (wt === 35) do wt = re.input.charCodeAt(++re.position); while (!R(wt) && wt !== 0);
    }
    for (; wt !== 0;) {
      for (ue(re), re.lineIndent = 0, wt = re.input.charCodeAt(re.position); (!ze || re.lineIndent < Re) && wt === 32;) re.lineIndent++, wt = re.input.charCodeAt(++re.position);
      if (!ze && re.lineIndent > Re && (Re = re.lineIndent), R(wt)) {
        vt++;
        continue;
      }
      if (!ze && Re === 0 && J(re, "missing indentation for block scalar"), re.lineIndent < Re) {
        lt === k ? re.result += r.repeat(`
`, Fe ? 1 + vt : vt) : lt === g && Fe && (re.result += `
`);
        break;
      }
      rt ? M(wt) ? (Rt = !0, re.result += r.repeat(`
`, Fe ? 1 + vt : vt)) : Rt ? (Rt = !1, re.result += r.repeat(`
`, vt + 1)) : vt === 0 ? Fe && (re.result += " ") : re.result += r.repeat(`
`, vt) : re.result += r.repeat(`
`, Fe ? 1 + vt : vt), Fe = !0, ze = !0, vt = 0;
      const dn = re.position;
      for (; !R(wt) && wt !== 0;) wt = re.input.charCodeAt(++re.position);
      de(re, dn, re.position, !1);
    }
    return !0;
  }
  i(Ue, "readBlockScalar");
  function et(re, Je) {
    const rt = re.tag,
      lt = re.anchor,
      Fe = [];
    let ze = !1;
    if (re.firstTabInLine !== -1) return !1;
    re.anchor !== null && ne(re, re.anchor, Fe);
    let Re = re.input.charCodeAt(re.position);
    for (; Re !== 0 && (re.firstTabInLine !== -1 && (re.position = re.firstTabInLine, J(re, "tab characters must not be used in indentation")), Re === 45);) {
      const vt = re.input.charCodeAt(re.position + 1);
      if (!P(vt)) break;
      if (ze = !0, re.position++, ge(re, !0, -1) && re.lineIndent <= Je) {
        Fe.push(null), Re = re.input.charCodeAt(re.position);
        continue;
      }
      const Rt = re.line;
      if (Ze(re, Je, m, !1, !0), Fe.push(re.result), ge(re, !0, -1), Re = re.input.charCodeAt(re.position), (re.line === Rt || re.lineIndent > Je) && Re !== 0) J(re, "bad indentation of a sequence entry");else if (re.lineIndent < Je) break;
    }
    return ze ? (re.tag = rt, re.anchor = lt, re.kind = "sequence", re.result = Fe, !0) : !1;
  }
  i(et, "readBlockSequence");
  function ut(re, Je, rt) {
    let lt, Fe, ze, Re;
    const vt = re.tag,
      Rt = re.anchor,
      ht = {},
      wt = Object.create(null);
    let dn = null,
      Vt = null,
      bn = null,
      St = !1,
      qt = !1;
    if (re.firstTabInLine !== -1) return !1;
    re.anchor !== null && ne(re, re.anchor, ht);
    let fn = re.input.charCodeAt(re.position);
    for (; fn !== 0;) {
      !St && re.firstTabInLine !== -1 && (re.position = re.firstTabInLine, J(re, "tab characters must not be used in indentation"));
      const Rn = re.input.charCodeAt(re.position + 1),
        Hn = re.line;
      if ((fn === 63 || fn === 58) && P(Rn)) fn === 63 ? (St && (ye(re, ht, wt, dn, Vt, null, Fe, ze, Re), dn = Vt = bn = null), qt = !0, St = !0, lt = !0) : St ? (St = !1, lt = !0) : J(re, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), re.position += 1, fn = Rn;else {
        if (Fe = re.line, ze = re.lineStart, Re = re.position, !Ze(re, rt, p, !1, !0)) break;
        if (re.line === Hn) {
          for (fn = re.input.charCodeAt(re.position); M(fn);) fn = re.input.charCodeAt(++re.position);
          if (fn === 58) fn = re.input.charCodeAt(++re.position), P(fn) || J(re, "a whitespace character is expected after the key-value separator within a block mapping"), St && (ye(re, ht, wt, dn, Vt, null, Fe, ze, Re), dn = Vt = bn = null), qt = !0, St = !1, lt = !1, dn = re.tag, Vt = re.result;else if (qt) J(re, "can not read an implicit mapping pair; a colon is missed");else return re.tag = vt, re.anchor = Rt, !0;
        } else if (qt) J(re, "can not read a block mapping entry; a multiline key may not be an implicit key");else return re.tag = vt, re.anchor = Rt, !0;
      }
      if ((re.line === Hn || re.lineIndent > Je) && (St && (Fe = re.line, ze = re.lineStart, Re = re.position), Ze(re, Je, b, !0, lt) && (St ? Vt = re.result : bn = re.result), St || (ye(re, ht, wt, dn, Vt, bn, Fe, ze, Re), dn = Vt = bn = null), ge(re, !0, -1), fn = re.input.charCodeAt(re.position)), (re.line === Hn || re.lineIndent > Je) && fn !== 0) J(re, "bad indentation of a mapping entry");else if (re.lineIndent < Je) break;
    }
    return St && ye(re, ht, wt, dn, Vt, null, Fe, ze, Re), qt && (re.tag = vt, re.anchor = Rt, re.kind = "mapping", re.result = ht), qt;
  }
  i(ut, "readBlockMapping");
  function nt(re) {
    let Je = !1,
      rt = !1,
      lt,
      Fe,
      ze = re.input.charCodeAt(re.position);
    if (ze !== 33) return !1;
    re.tag !== null && J(re, "duplication of a tag property"), ze = re.input.charCodeAt(++re.position), ze === 60 ? (Je = !0, ze = re.input.charCodeAt(++re.position)) : ze === 33 ? (rt = !0, lt = "!!", ze = re.input.charCodeAt(++re.position)) : lt = "!";
    let Re = re.position;
    if (Je) {
      do ze = re.input.charCodeAt(++re.position); while (ze !== 0 && ze !== 62);
      re.position < re.length ? (Fe = re.input.slice(Re, re.position), ze = re.input.charCodeAt(++re.position)) : J(re, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; ze !== 0 && !P(ze);) ze === 33 && (rt ? J(re, "tag suffix cannot contain exclamation marks") : (lt = re.input.slice(Re - 1, re.position + 1), A.test(lt) || J(re, "named tag handle cannot contain such characters"), rt = !0, Re = re.position + 1)), ze = re.input.charCodeAt(++re.position);
      Fe = re.input.slice(Re, re.position), E.test(Fe) && J(re, "tag suffix cannot contain flow indicator characters");
    }
    Fe && !$.test(Fe) && J(re, "tag name cannot contain such characters: " + Fe);
    try {
      Fe = decodeURIComponent(Fe);
    } catch {
      J(re, "tag name is malformed: " + Fe);
    }
    return Je ? re.tag = Fe : l.call(re.tagMap, lt) ? re.tag = re.tagMap[lt] + Fe : lt === "!" ? re.tag = "!" + Fe : lt === "!!" ? re.tag = "tag:yaml.org,2002:" + Fe : J(re, 'undeclared tag handle "' + lt + '"'), !0;
  }
  i(nt, "readTagProperty");
  function Ve(re) {
    let Je = re.input.charCodeAt(re.position);
    if (Je !== 38) return !1;
    re.anchor !== null && J(re, "duplication of an anchor property"), Je = re.input.charCodeAt(++re.position);
    const rt = re.position;
    for (; Je !== 0 && !P(Je) && !j(Je);) Je = re.input.charCodeAt(++re.position);
    return re.position === rt && J(re, "name of an anchor node must contain at least one character"), re.anchor = re.input.slice(rt, re.position), !0;
  }
  i(Ve, "readAnchorProperty");
  function Ie(re) {
    let Je = re.input.charCodeAt(re.position);
    if (Je !== 42) return !1;
    Je = re.input.charCodeAt(++re.position);
    const rt = re.position;
    for (; Je !== 0 && !P(Je) && !j(Je);) Je = re.input.charCodeAt(++re.position);
    re.position === rt && J(re, "name of an alias node must contain at least one character");
    const lt = re.input.slice(rt, re.position);
    return l.call(re.anchorMap, lt) || J(re, 'unidentified alias "' + lt + '"'), re.result = re.anchorMap[lt], ge(re, !0, -1), !0;
  }
  i(Ie, "readAlias");
  function De(re, Je, rt, lt) {
    const Fe = le(re);
    return ie(re), Q(re, Je), re.tag = null, re.anchor = null, re.kind = null, re.result = null, ut(re, rt, lt) && re.kind === "mapping" ? (W(re), !0) : (oe(re), Q(re, Fe), !1);
  }
  i(De, "tryReadBlockMappingFromProperty");
  function Ze(re, Je, rt, lt, Fe) {
    let ze,
      Re,
      vt = 1,
      Rt = !1,
      ht = !1,
      wt = null,
      dn,
      Vt,
      bn;
    re.depth >= re.maxDepth && J(re, "nesting exceeded maxDepth (" + re.maxDepth + ")"), re.depth += 1, re.listener !== null && re.listener("open", re), re.tag = null, re.anchor = null, re.kind = null, re.result = null;
    const St = ze = Re = b === rt || m === rt;
    if (lt && ge(re, !0, -1) && (Rt = !0, re.lineIndent > Je ? vt = 1 : re.lineIndent === Je ? vt = 0 : re.lineIndent < Je && (vt = -1)), vt === 1) for (;;) {
      const qt = re.input.charCodeAt(re.position),
        fn = le(re);
      if (Rt && (qt === 33 && re.tag !== null || qt === 38 && re.anchor !== null) || !nt(re) && !Ve(re)) break;
      wt === null && (wt = fn), ge(re, !0, -1) ? (Rt = !0, Re = St, re.lineIndent > Je ? vt = 1 : re.lineIndent === Je ? vt = 0 : re.lineIndent < Je && (vt = -1)) : Re = !1;
    }
    if (Re && (Re = Rt || Fe), vt === 1 || b === rt) if (u === rt || p === rt ? Vt = Je : Vt = Je + 1, bn = re.position - re.lineStart, vt === 1) {
      if (Re && (et(re, bn) || ut(re, bn, Vt)) || He(re, Vt)) ht = !0;else {
        const qt = re.input.charCodeAt(re.position);
        wt !== null && St && !Re && qt !== 124 && qt !== 62 && De(re, wt, wt.position - wt.lineStart, Vt) || ze && Ue(re, Vt) || Se(re, Vt) || je(re, Vt) ? ht = !0 : Ie(re) ? (ht = !0, (re.tag !== null || re.anchor !== null) && J(re, "alias node should not have any properties")) : Ae(re, Vt, u === rt) && (ht = !0, re.tag === null && (re.tag = "?")), re.anchor !== null && ne(re, re.anchor, re.result);
      }
    } else vt === 0 && (ht = Re && et(re, bn));
    if (re.tag === null) re.anchor !== null && ne(re, re.anchor, re.result);else if (re.tag === "?") {
      re.result !== null && re.kind !== "scalar" && J(re, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + re.kind + '"');
      for (let qt = 0, fn = re.implicitTypes.length; qt < fn; qt += 1) if (dn = re.implicitTypes[qt], dn.resolve(re.result)) {
        re.result = dn.construct(re.result), re.tag = dn.tag, re.anchor !== null && ne(re, re.anchor, re.result);
        break;
      }
    } else if (re.tag !== "!") {
      if (l.call(re.typeMap[re.kind || "fallback"], re.tag)) dn = re.typeMap[re.kind || "fallback"][re.tag];else {
        dn = null;
        const qt = re.typeMap.multi[re.kind || "fallback"];
        for (let fn = 0, Rn = qt.length; fn < Rn; fn += 1) if (re.tag.slice(0, qt[fn].tag.length) === qt[fn].tag) {
          dn = qt[fn];
          break;
        }
      }
      dn || J(re, "unknown tag !<" + re.tag + ">"), re.result !== null && dn.kind !== re.kind && J(re, "unacceptable node kind for !<" + re.tag + '> tag; it should be "' + dn.kind + '", not "' + re.kind + '"'), dn.resolve(re.result, re.tag) ? (re.result = dn.construct(re.result, re.tag), re.anchor !== null && ne(re, re.anchor, re.result)) : J(re, "cannot resolve a node with !<" + re.tag + "> explicit tag");
    }
    return re.listener !== null && re.listener("close", re), re.depth -= 1, re.tag !== null || re.anchor !== null || ht;
  }
  i(Ze, "composeNode");
  function Ge(re) {
    const Je = re.position;
    let rt = !1,
      lt;
    for (re.version = null, re.checkLineBreaks = re.legacy, re.tagMap = Object.create(null), re.anchorMap = Object.create(null); (lt = re.input.charCodeAt(re.position)) !== 0 && (ge(re, !0, -1), lt = re.input.charCodeAt(re.position), !(re.lineIndent > 0 || lt !== 37));) {
      rt = !0, lt = re.input.charCodeAt(++re.position);
      let Fe = re.position;
      for (; lt !== 0 && !P(lt);) lt = re.input.charCodeAt(++re.position);
      const ze = re.input.slice(Fe, re.position),
        Re = [];
      for (ze.length < 1 && J(re, "directive name must not be less than one character in length"); lt !== 0;) {
        for (; M(lt);) lt = re.input.charCodeAt(++re.position);
        if (lt === 35) {
          do lt = re.input.charCodeAt(++re.position); while (lt !== 0 && !R(lt));
          break;
        }
        if (R(lt)) break;
        for (Fe = re.position; lt !== 0 && !P(lt);) lt = re.input.charCodeAt(++re.position);
        Re.push(re.input.slice(Fe, re.position));
      }
      lt !== 0 && ue(re), l.call(ce, ze) ? ce[ze](re, ze, Re) : te(re, 'unknown document directive "' + ze + '"');
    }
    if (ge(re, !0, -1), re.lineIndent === 0 && re.input.charCodeAt(re.position) === 45 && re.input.charCodeAt(re.position + 1) === 45 && re.input.charCodeAt(re.position + 2) === 45 ? (re.position += 3, ge(re, !0, -1)) : rt && J(re, "directives end mark is expected"), Ze(re, re.lineIndent - 1, b, !1, !0), ge(re, !0, -1), re.checkLineBreaks && C.test(re.input.slice(Je, re.position)) && te(re, "non-ASCII line breaks are interpreted as content"), re.documents.push(re.result), re.position === re.lineStart && we(re)) {
      re.input.charCodeAt(re.position) === 46 && (re.position += 3, ge(re, !0, -1));
      return;
    }
    re.position < re.length - 1 && J(re, "end of the stream or a document separator is expected");
  }
  i(Ge, "readDocument");
  function at(re, Je) {
    re = String(re), Je = Je || {}, re.length !== 0 && (re.charCodeAt(re.length - 1) !== 10 && re.charCodeAt(re.length - 1) !== 13 && (re += `
`), re.charCodeAt(0) === 65279 && (re = re.slice(1)));
    const rt = new K(re, Je),
      lt = re.indexOf("\0");
    for (lt !== -1 && (rt.position = lt, J(rt, "null byte is not allowed in input")), rt.input += "\0"; rt.input.charCodeAt(rt.position) === 32;) rt.lineIndent += 1, rt.position += 1;
    for (; rt.position < rt.length - 1;) Ge(rt);
    return rt.documents;
  }
  i(at, "loadDocuments");
  function Me(re, Je, rt) {
    Je !== null && typeof Je == "object" && typeof rt > "u" && (rt = Je, Je = null);
    const lt = at(re, rt);
    if (typeof Je != "function") return lt;
    for (let Fe = 0, ze = lt.length; Fe < ze; Fe += 1) Je(lt[Fe]);
  }
  i(Me, "loadAll2");
  function We(re, Je) {
    const rt = at(re, Je);
    if (rt.length !== 0) {
      if (rt.length === 1) return rt[0];
      throw new e("expected a single document in the stream, but found more");
    }
  }
  return i(We, "load2"), vze.loadAll = Me, vze.load = We, vze;
}
i(QQr, "requireLoader");
var Snn = {},
  eei;