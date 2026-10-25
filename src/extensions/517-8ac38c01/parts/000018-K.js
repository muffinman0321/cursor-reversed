class K {
      constructor(e, t) {
        var r;
        this.options = e, this.currentNode = null, this.tagsNodeStack = [], this.parseXml = ee, this.parseTextData = Q, this.resolveNameSpace = J, this.buildAttributesMap = Y, this.isItStopNode = se, this.replaceEntitiesValue = re, this.readStopNodeData = ce, this.saveTextToParentTag = ne, this.addChild = te, this.ignoreAttributesFn = "function" == typeof (r = this.options.ignoreAttributes) ? r : Array.isArray(r) ? e => {
          for (const t of r) {
            if ("string" == typeof t && e === t) return !0;
            if (t instanceof RegExp && t.test(e)) return !0;
          }
        } : () => !1, this.entityExpansionCount = 0, this.currentExpandedLength = 0;
        let n = {
          ...P
        };
        this.options.entityDecoder ? this.entityDecoder = this.options.entityDecoder : ("object" == typeof this.options.htmlEntities ? n = this.options.htmlEntities : !0 === this.options.htmlEntities && (n = {
          ...j,
          ...$
        }), this.entityDecoder = new W({
          namedEntities: {
            ...n,
            ...t
          },
          numericAllowed: this.options.htmlEntities,
          limit: {
            maxTotalExpansions: this.options.processEntities.maxTotalExpansions,
            maxExpandedLength: this.options.processEntities.maxExpandedLength,
            applyLimitsTo: this.options.processEntities.appliesTo
          }
        })), this.matcher = new O(), this.readonlyMatcher = this.matcher.readOnly(), this.isCurrentNodeStopNode = !1, this.stopNodeExpressionsSet = new M();
        const s = this.options.stopNodes;
        if (s && s.length > 0) {
          for (let e = 0; e < s.length; e++) {
            const t = s[e];
            "string" == typeof t ? this.stopNodeExpressionsSet.add(new D(t)) : t instanceof D && this.stopNodeExpressionsSet.add(t);
          }
          this.stopNodeExpressionsSet.seal();
        }
      }
    }
    function Q(e, t, r, n, s, i, o) {
      const a = this.options;
      if (void 0 !== e && (a.trimValues && !n && (e = e.trim()), e.length > 0)) {
        o || (e = this.replaceEntitiesValue(e, t, r));
        const n = a.jPath ? r.toString() : r,
          c = a.tagValueProcessor(t, e, n, s, i);
        if (null == c) return e;
        if (typeof c != typeof e || c !== e) return c;
        if (a.trimValues) return le(e, a.parseTagValue, a.numberParseOptions);
        return e.trim() === e ? le(e, a.parseTagValue, a.numberParseOptions) : e;
      }
    }
    function J(e) {
      if (this.options.removeNSPrefix) {
        const t = e.split(":"),
          r = "/" === e.charAt(0) ? "/" : "";
        if ("xmlns" === t[0]) return "";
        2 === t.length && (e = r + t[1]);
      }
      return e;
    }
    const Z = new RegExp("([^\\s=]+)\\s*(=\\s*(['\"])([\\s\\S]*?)\\3)?", "gm");
    function Y(e, t, r, n = !1) {
      const s = this.options;
      if (!0 === n || !0 !== s.ignoreAttributes && "string" == typeof e) {
        const n = d(e, Z),
          i = n.length,
          o = {},
          a = new Array(i);
        let c = !1;
        const l = {};
        for (let e = 0; e < i; e++) {
          const t = this.resolveNameSpace(n[e][1]),
            i = n[e][4];
          if (t.length && void 0 !== i) {
            let n = i;
            s.trimValues && (n = n.trim()), n = this.replaceEntitiesValue(n, r, this.readonlyMatcher), a[e] = n, l[t] = n, c = !0;
          }
        }
        c && "object" == typeof t && t.updateCurrent && t.updateCurrent(l);
        const u = s.jPath ? t.toString() : this.readonlyMatcher;
        let h = !1;
        for (let e = 0; e < i; e++) {
          const t = this.resolveNameSpace(n[e][1]);
          if (this.ignoreAttributesFn(t, u)) continue;
          let r = s.attributeNamePrefix + t;
          if (t.length) if (s.transformAttributeName && (r = s.transformAttributeName(r)), r = de(r, s), void 0 !== n[e][4]) {
            const n = a[e],
              i = s.attributeValueProcessor(t, n, u);
            o[r] = null == i ? n : typeof i != typeof n || i !== n ? i : le(n, s.parseAttributeValue, s.numberParseOptions), h = !0;
          } else s.allowBooleanAttributes && (o[r] = !0, h = !0);
        }
        if (!h) return;
        if (s.attributesGroupName && !s.preserveOrder) {
          const e = {};
          return e[s.attributesGroupName] = o, e;
        }
        return o;
      }
    }
    const ee = function (e) {
      e = e.replace(/\r\n?/g, "\n");
      const t = new v("!xml");
      let r = t,
        n = "";
      this.matcher.reset(), this.entityDecoder.reset(), this.entityExpansionCount = 0, this.currentExpandedLength = 0;
      const s = this.options,
        i = new E(s.processEntities),
        o = e.length;
      for (let a = 0; a < o; a++) {
        if ("<" === e[a]) {
          const c = e.charCodeAt(a + 1);
          if (47 === c) {
            const t = ie(e, ">", a, "Closing Tag is not closed.");
            let i = e.substring(a + 2, t).trim();
            if (s.removeNSPrefix) {
              const e = i.indexOf(":");
              -1 !== e && (i = i.substr(e + 1));
            }
            i = ue(s.transformTagName, i, "", s).tagName, r && (n = this.saveTextToParentTag(n, r, this.readonlyMatcher));
            const o = this.matcher.getCurrentTag();
            if (i && s.unpairedTagsSet.has(i)) throw new Error(`Unpaired tag can not be used as closing tag: </${i}>`);
            o && s.unpairedTagsSet.has(o) && (this.matcher.pop(), this.tagsNodeStack.pop()), this.matcher.pop(), this.isCurrentNodeStopNode = !1, r = this.tagsNodeStack.pop(), n = "", a = t;
          } else if (63 === c) {
            let t = ae(e, a, !1, "?>");
            if (!t) throw new Error("Pi Tag is not closed.");
            n = this.saveTextToParentTag(n, r, this.readonlyMatcher);
            const i = this.buildAttributesMap(t.tagExp, this.matcher, t.tagName, !0);
            if (i) {
              const e = i[this.options.attributeNamePrefix + "version"];
              this.entityDecoder.setXmlVersion(Number(e) || 1);
            }
            if (s.ignoreDeclaration && "?xml" === t.tagName || s.ignorePiTags) ;else {
              const e = new v(t.tagName);
              e.add(s.textNodeName, ""), t.tagName !== t.tagExp && t.attrExpPresent && !0 !== s.ignoreAttributes && (e[":@"] = i), this.addChild(r, e, this.readonlyMatcher, a);
            }
            a = t.closeIndex + 1;
          } else if (33 === c && 45 === e.charCodeAt(a + 2) && 45 === e.charCodeAt(a + 3)) {
            const t = ie(e, "--\x3e", a + 4, "Comment is not closed.");
            if (s.commentPropName) {
              const i = e.substring(a + 4, t - 2);
              n = this.saveTextToParentTag(n, r, this.readonlyMatcher), r.add(s.commentPropName, [{
                [s.textNodeName]: i
              }]);
            }
            a = t;
          } else if (33 === c && 68 === e.charCodeAt(a + 2)) {
            const t = i.readDocType(e, a);
            this.entityDecoder.addInputEntities(t.entities), a = t.i;
          } else if (33 === c && 91 === e.charCodeAt(a + 2)) {
            const t = ie(e, "]]>", a, "CDATA is not closed.") - 2,
              i = e.substring(a + 9, t);
            n = this.saveTextToParentTag(n, r, this.readonlyMatcher);
            let o = this.parseTextData(i, r.tagname, this.readonlyMatcher, !0, !1, !0, !0);
            null == o && (o = ""), s.cdataPropName ? r.add(s.cdataPropName, [{
              [s.textNodeName]: i
            }]) : r.add(s.textNodeName, o), a = t + 2;
          } else {
            let i = ae(e, a, s.removeNSPrefix);
            if (!i) {
              const t = e.substring(Math.max(0, a - 50), Math.min(o, a + 50));
              throw new Error(`readTagExp returned undefined at position ${a}. Context: "${t}"`);
            }
            let c = i.tagName;
            const l = i.rawTagName;
            let u = i.tagExp,
              d = i.attrExpPresent,
              h = i.closeIndex;
            if ({
              tagName: c,
              tagExp: u
            } = ue(s.transformTagName, c, u, s), s.strictReservedNames && (c === s.commentPropName || c === s.cdataPropName || c === s.textNodeName || c === s.attributesGroupName)) throw new Error(`Invalid tag name: ${c}`);
            r && n && "!xml" !== r.tagname && (n = this.saveTextToParentTag(n, r, this.readonlyMatcher, !1));
            const f = r;
            f && s.unpairedTagsSet.has(f.tagname) && (r = this.tagsNodeStack.pop(), this.matcher.pop());
            let p = !1;
            u.length > 0 && u.lastIndexOf("/") === u.length - 1 && (p = !0, "/" === c[c.length - 1] ? (c = c.substr(0, c.length - 1), u = c) : u = u.substr(0, u.length - 1), d = c !== u);
            let g,
              m = null,
              y = {};
            g = X(l), c !== t.tagname && this.matcher.push(c, {}, g), c !== u && d && (m = this.buildAttributesMap(u, this.matcher, c), m && (y = G(m, s))), c !== t.tagname && (this.isCurrentNodeStopNode = this.isItStopNode());
            const w = a;
            if (this.isCurrentNodeStopNode) {
              let t = "";
              if (p) a = i.closeIndex;else if (s.unpairedTagsSet.has(c)) a = i.closeIndex;else {
                const r = this.readStopNodeData(e, l, h + 1);
                if (!r) throw new Error(`Unexpected end of ${l}`);
                a = r.i, t = r.tagContent;
              }
              const n = new v(c);
              m && (n[":@"] = m), n.add(s.textNodeName, t), this.matcher.pop(), this.isCurrentNodeStopNode = !1, this.addChild(r, n, this.readonlyMatcher, w);
            } else {
              if (p) {
                ({
                  tagName: c,
                  tagExp: u
                } = ue(s.transformTagName, c, u, s));
                const e = new v(c);
                m && (e[":@"] = m), this.addChild(r, e, this.readonlyMatcher, w), this.matcher.pop(), this.isCurrentNodeStopNode = !1;
              } else {
                if (s.unpairedTagsSet.has(c)) {
                  const e = new v(c);
                  m && (e[":@"] = m), this.addChild(r, e, this.readonlyMatcher, w), this.matcher.pop(), this.isCurrentNodeStopNode = !1, a = i.closeIndex;
                  continue;
                }
                {
                  const e = new v(c);
                  if (this.tagsNodeStack.length > s.maxNestedTags) throw new Error("Maximum nested tags exceeded");
                  this.tagsNodeStack.push(r), m && (e[":@"] = m), this.addChild(r, e, this.readonlyMatcher, w), r = e;
                }
              }
              n = "", a = h;
            }
          }
        } else n += e[a];
      }
      return t.child;
    };
    function te(e, t, r, n) {
      this.options.captureMetaData || (n = void 0);
      const s = this.options.jPath ? r.toString() : r,
        i = this.options.updateTag(t.tagname, s, t[":@"]);
      !1 === i || ("string" == typeof i ? (t.tagname = i, e.addChild(t, n)) : e.addChild(t, n));
    }
    function re(e, t, r) {
      const n = this.options.processEntities;
      if (!n || !n.enabled) return e;
      if (n.allowedTags) {
        const s = this.options.jPath ? r.toString() : r;
        if (!(Array.isArray(n.allowedTags) ? n.allowedTags.includes(t) : n.allowedTags(t, s))) return e;
      }
      if (n.tagFilter) {
        const s = this.options.jPath ? r.toString() : r;
        if (!n.tagFilter(t, s)) return e;
      }
      return this.entityDecoder.decode(e);
    }
    function ne(e, t, r, n) {
      return e && (void 0 === n && (n = 0 === t.child.length), void 0 !== (e = this.parseTextData(e, t.tagname, r, !1, !!t[":@"] && 0 !== Object.keys(t[":@"]).length, n)) && "" !== e && t.add(this.options.textNodeName, e), e = ""), e;
    }
    function se() {
      return 0 !== this.stopNodeExpressionsSet.size && this.matcher.matchesAny(this.stopNodeExpressionsSet);
    }
    function ie(e, t, r, n) {
      const s = e.indexOf(t, r);
      if (-1 === s) throw new Error(n);
      return s + t.length - 1;
    }
    function oe(e, t, r, n) {
      const s = e.indexOf(t, r);
      if (-1 === s) throw new Error(n);
      return s;
    }
    function ae(e, t, r, n = ">") {
      const s = function (e, t, r = ">") {
        let n = 0;
        const s = e.length,
          i = r.charCodeAt(0),
          o = r.length > 1 ? r.charCodeAt(1) : -1;
        let a = "",
          c = t;
        for (let r = t; r < s; r++) {
          const t = e.charCodeAt(r);
          if (n) t === n && (n = 0);else if (34 === t || 39 === t) n = t;else if (t === i) {
            if (-1 === o) return a += e.substring(c, r), {
              data: a,
              index: r
            };
            if (e.charCodeAt(r + 1) === o) return a += e.substring(c, r), {
              data: a,
              index: r
            };
          } else 9 !== t || n || (a += e.substring(c, r) + " ", c = r + 1);
        }
      }(e, t + 1, n);
      if (!s) return;
      let i = s.data;
      const o = s.index,
        a = i.search(/\s/);
      let c = i,
        l = !0;
      -1 !== a && (c = i.substring(0, a), i = i.substring(a + 1).trimStart());
      const u = c;
      if (r) {
        const e = c.indexOf(":");
        -1 !== e && (c = c.substr(e + 1), l = c !== s.data.substr(e + 1));
      }
      return {
        tagName: c,
        tagExp: i,
        closeIndex: o,
        attrExpPresent: l,
        rawTagName: u
      };
    }
    function ce(e, t, r) {
      const n = r;
      let s = 1;
      const i = e.length;
      for (; r < i; r++) if ("<" === e[r]) {
        const i = e.charCodeAt(r + 1);
        if (47 === i) {
          const i = oe(e, ">", r, `${t} is not closed`);
          if (e.substring(r + 2, i).trim() === t && (s--, 0 === s)) return {
            tagContent: e.substring(n, r),
            i
          };
          r = i;
        } else if (63 === i) {
          r = ie(e, "?>", r + 1, "StopNode is not closed.");
        } else if (33 === i && 45 === e.charCodeAt(r + 2) && 45 === e.charCodeAt(r + 3)) {
          r = ie(e, "--\x3e", r + 3, "StopNode is not closed.");
        } else if (33 === i && 91 === e.charCodeAt(r + 2)) {
          r = ie(e, "]]>", r, "StopNode is not closed.") - 2;
        } else {
          const n = ae(e, r, ">");
          if (n) {
            (n && n.tagName) === t && "/" !== n.tagExp[n.tagExp.length - 1] && s++, r = n.closeIndex;
          }
        }
      }
    }
    function le(e, t, r) {
      if (t && "string" == typeof e) {
        const t = e.trim();
        return "true" === t || "false" !== t && I(e, r);
      }
      return void 0 !== e ? e : "";
    }
    function ue(e, t, r, n) {
      if (e) {
        const n = e(t);
        r === t && (r = n), t = n;
      }
      return {
        tagName: t = de(t, n),
        tagExp: r
      };
    }
    function de(e, t) {
      if (p.includes(e)) throw new Error(`[SECURITY] Invalid name: "${e}" is a reserved JavaScript keyword that could cause prototype pollution`);
      return f.includes(e) ? t.onDangerousProperty(e) : e;
    }
    const he = v.getMetaDataSymbol();
    function fe(e, t) {
      if (!e || "object" != typeof e) return {};
      if (!t) return e;
      const r = {};
      for (const n in e) if (n.startsWith(t)) {
        r[n.substring(t.length)] = e[n];
      } else r[n] = e[n];
      return r;
    }
    function pe(e, t, r, n) {
      return ge(e, t, r, n);
    }
    function ge(e, t, r, n) {
      let s;
      const i = {};
      for (let o = 0; o < e.length; o++) {
        const a = e[o],
          c = me(a);
        if (void 0 !== c && c !== t.textNodeName) {
          const e = fe(a[":@"] || {}, t.attributeNamePrefix);
          r.push(c, e);
        }
        if (c === t.textNodeName) void 0 === s ? s = a[c] : s += "" + a[c];else {
          if (void 0 === c) continue;
          if (a[c]) {
            let e = ge(a[c], t, r, n);
            const s = we(e, t);
            if (a[":@"] ? ye(e, a[":@"], n, t) : 1 !== Object.keys(e).length || void 0 === e[t.textNodeName] || t.alwaysCreateTextNode ? 0 === Object.keys(e).length && (t.alwaysCreateTextNode ? e[t.textNodeName] = "" : e = "") : e = e[t.textNodeName], void 0 !== a[he] && "object" == typeof e && null !== e && (e[he] = a[he]), void 0 !== i[c] && Object.prototype.hasOwnProperty.call(i, c)) Array.isArray(i[c]) || (i[c] = [i[c]]), i[c].push(e);else {
              const r = t.jPath ? n.toString() : n;
              t.isArray(c, r, s) ? i[c] = [e] : i[c] = e;
            }
            void 0 !== c && c !== t.textNodeName && r.pop();
          }
        }
      }
      return "string" == typeof s ? s.length > 0 && (i[t.textNodeName] = s) : void 0 !== s && (i[t.textNodeName] = s), i;
    }
    function me(e) {
      const t = Object.keys(e);
      for (let e = 0; e < t.length; e++) {
        const r = t[e];
        if (":@" !== r) return r;
      }
    }
    function ye(e, t, r, n) {
      if (t) {
        const s = Object.keys(t),
          i = s.length;
        for (let o = 0; o < i; o++) {
          const i = s[o],
            a = i.startsWith(n.attributeNamePrefix) ? i.substring(n.attributeNamePrefix.length) : i,
            c = n.jPath ? r.toString() + "." + a : r;
          n.isArray(i, c, !0, !0) ? e[i] = [t[i]] : e[i] = t[i];
        }
      }
    }
    function we(e, t) {
      const {
          textNodeName: r
        } = t,
        n = Object.keys(e).length;
      return 0 === n || !(1 !== n || !e[r] && "boolean" != typeof e[r] && 0 !== e[r]);
    }
    const Se = {
      allowBooleanAttributes: !1,
      unpairedTags: []
    };
    function be(e) {
      return " " === e || "\t" === e || "\n" === e || "\r" === e;
    }
    function ve(e, t) {
      const r = t;
      for (; t < e.length; t++) if ("?" != e[t] && " " != e[t]) ;else {
        const n = e.substr(r, t - r);
        if (t > 5 && "xml" === n) return Ae("InvalidXml", "XML declaration allowed only at the start of the document.", Ie(e, t));
        if ("?" == e[t] && ">" == e[t + 1]) {
          t++;
          break;
        }
      }
      return t;
    }
    function Ee(e, t) {
      if (e.length > t + 5 && "-" === e[t + 1] && "-" === e[t + 2]) {
        for (t += 3; t < e.length; t++) if ("-" === e[t] && "-" === e[t + 1] && ">" === e[t + 2]) {
          t += 2;
          break;
        }
      } else if (e.length > t + 8 && "D" === e[t + 1] && "O" === e[t + 2] && "C" === e[t + 3] && "T" === e[t + 4] && "Y" === e[t + 5] && "P" === e[t + 6] && "E" === e[t + 7]) {
        let r = 1;
        for (t += 8; t < e.length; t++) if ("<" === e[t]) r++;else if (">" === e[t] && (r--, 0 === r)) break;
      } else if (e.length > t + 9 && "[" === e[t + 1] && "C" === e[t + 2] && "D" === e[t + 3] && "A" === e[t + 4] && "T" === e[t + 5] && "A" === e[t + 6] && "[" === e[t + 7]) for (t += 8; t < e.length; t++) if ("]" === e[t] && "]" === e[t + 1] && ">" === e[t + 2]) {
        t += 2;
        break;
      }
      return t;
    }
    function xe(e, t) {
      let r = "",
        n = "",
        s = !1;
      for (; t < e.length; t++) {
        if ('"' === e[t] || "'" === e[t]) "" === n ? n = e[t] : n !== e[t] || (n = "");else if (">" === e[t] && "" === n) {
          s = !0;
          break;
        }
        r += e[t];
      }
      return "" === n && {
        value: r,
        index: t,
        tagClosed: s
      };
    }
    const Ne = new RegExp("(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['\"])(([\\s\\S])*?)\\5)?", "g");
    function Te(e, t) {
      const r = d(e, Ne),
        n = {};
      for (let e = 0; e < r.length; e++) {
        if (0 === r[e][1].length) return Ae("InvalidAttr", "Attribute '" + r[e][2] + "' has no space in starting.", Re(r[e]));
        if (void 0 !== r[e][3] && void 0 === r[e][4]) return Ae("InvalidAttr", "Attribute '" + r[e][2] + "' is without value.", Re(r[e]));
        if (void 0 === r[e][3] && !t.allowBooleanAttributes) return Ae("InvalidAttr", "boolean attribute '" + r[e][2] + "' is not allowed.", Re(r[e]));
        const s = r[e][2];
        if (!Ce(s)) return Ae("InvalidAttr", "Attribute '" + s + "' is an invalid name.", Re(r[e]));
        if (Object.prototype.hasOwnProperty.call(n, s)) return Ae("InvalidAttr", "Attribute '" + s + "' is repeated.", Re(r[e]));
        n[s] = 1;
      }
      return !0;
    }
    function _e(e, t) {
      if (";" === e[++t]) return -1;
      if ("#" === e[t]) return function (e, t) {
        let r = /\d/;
        for ("x" === e[t] && (t++, r = /[\da-fA-F]/); t < e.length; t++) {
          if (";" === e[t]) return t;
          if (!e[t].match(r)) break;
        }
        return -1;
      }(e, ++t);
      let r = 0;
      for (; t < e.length; t++, r++) if (!(e[t].match(/\w/) && r < 20)) {
        if (";" === e[t]) break;
        return -1;
      }
      return t;
    }
    function Ae(e, t, r) {
      return {
        err: {
          code: e,
          msg: t,
          line: r.line || r,
          col: r.col
        }
      };
    }
    function Ce(e) {
      return h(e);
    }
    function Ie(e, t) {
      const r = e.substring(0, t).split(/\r?\n/);
      return {
        line: r.length,
        col: r[r.length - 1].length + 1
      };
    }
    function Re(e) {
      return e.startIndex + e[1].length;
    }
    const ke = {
        amp: "&",
        apos: "'",
        gt: ">",
        lt: "<",
        quot: '"'
      },
      Oe = new Set("!?\\/[]$%{}^&*()<>|+");
    function De(e) {
      if ("#" === e[0]) throw new Error(`[EntityReplacer] Invalid character '#' in entity name: "${e}"`);
      for (const t of e) if (Oe.has(t)) throw new Error(`[EntityReplacer] Invalid character '${t}' in entity name: "${e}"`);
      return e;
    }
    function Me(...e) {
      const t = Object.create(null);
      for (const r of e) if (r) for (const e of Object.keys(r)) {
        const n = r[e];
        if ("string" == typeof n) t[e] = n;else if (n && "object" == typeof n && void 0 !== n.val) {
          const r = n.val;
          "string" == typeof r && (t[e] = r);
        }
      }
      return t;
    }
    const $e = "external",
      Pe = "base",
      je = "all";
    const Le = Object.freeze({
        allow: 0,
        leave: 1,
        remove: 2,
        throw: 3
      }),
      Ue = new Set([9, 10, 13]);
    const Be = new class {
        _limit;
        _maxTotalExpansions;
        _maxExpandedLength;
        _postCheck;
        _limitTiers;
        _numericAllowed;
        _baseMap;
        _externalMap;
        _inputMap;
        _totalExpansions;
        _expandedLength;
        _removeSet;
        _leaveSet;
        _ncrXmlVersion;
        _ncrOnLevel;
        _ncrNullLevel;
        constructor(e = {}) {
          var t;
          this._limit = e.limit || {}, this._maxTotalExpansions = this._limit.maxTotalExpansions || 0, this._maxExpandedLength = this._limit.maxExpandedLength || 0, this._postCheck = "function" == typeof e.postCheck ? e.postCheck : e => e, this._limitTiers = (t = this._limit.applyLimitsTo ?? $e) && t !== $e ? t === je ? new Set([je]) : t === Pe ? new Set([Pe]) : Array.isArray(t) ? new Set(t) : new Set([$e]) : new Set([$e]), this._numericAllowed = e.numericAllowed ?? !0, this._baseMap = Me(ke, e.namedEntities || null), this._externalMap = Object.create(null), this._inputMap = Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this._removeSet = new Set(e.remove && Array.isArray(e.remove) ? e.remove : []), this._leaveSet = new Set(e.leave && Array.isArray(e.leave) ? e.leave : []);
          const r = function (e) {
            if (!e) return {
              xmlVersion: 1,
              onLevel: Le.allow,
              nullLevel: Le.remove
            };
            const t = 1.1 === e.xmlVersion ? 1.1 : 1,
              r = Le[e.onNCR ?? "allow"] ?? Le.allow,
              n = Le[e.nullNCR ?? "remove"] ?? Le.remove;
            return {
              xmlVersion: t,
              onLevel: r,
              nullLevel: Math.max(n, Le.remove)
            };
          }(e.ncr);
          this._ncrXmlVersion = r.xmlVersion, this._ncrOnLevel = r.onLevel, this._ncrNullLevel = r.nullLevel;
        }
        setExternalEntities(e) {
          if (e) for (const t of Object.keys(e)) De(t);
          this._externalMap = Me(e);
        }
        addExternalEntity(e, t) {
          De(e), "string" == typeof t && -1 === t.indexOf("&") && (this._externalMap[e] = t);
        }
        addInputEntities(e) {
          this._totalExpansions = 0, this._expandedLength = 0, this._inputMap = Me(e);
        }
        reset() {
          return this._inputMap = Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this;
        }
        setXmlVersion(e) {
          this._ncrXmlVersion = "1.1" === e || 1.1 === e ? 1.1 : 1;
        }
        decode(e) {
          if ("string" != typeof e || 0 === e.length) return e;
          const t = e,
            r = [],
            n = e.length;
          let s = 0,
            i = 0;
          const o = this._maxTotalExpansions > 0,
            a = this._maxExpandedLength > 0,
            c = o || a;
          for (; i < n;) {
            if (38 !== e.charCodeAt(i)) {
              i++;
              continue;
            }
            let t = i + 1;
            for (; t < n && 59 !== e.charCodeAt(t) && t - i <= 32;) t++;
            if (t >= n || 59 !== e.charCodeAt(t)) {
              i++;
              continue;
            }
            const l = e.slice(i + 1, t);
            if (0 === l.length) {
              i++;
              continue;
            }
            let u, d;
            if (this._removeSet.has(l)) u = "", void 0 === d && (d = $e);else {
              if (this._leaveSet.has(l)) {
                i++;
                continue;
              }
              if (35 === l.charCodeAt(0)) {
                const e = this._resolveNCR(l);
                if (void 0 === e) {
                  i++;
                  continue;
                }
                u = e, d = Pe;
              } else {
                const e = this._resolveName(l);
                u = e?.value, d = e?.tier;
              }
            }
            if (void 0 !== u) {
              if (i > s && r.push(e.slice(s, i)), r.push(u), s = t + 1, i = s, c && this._tierCounts(d)) {
                if (o && (this._totalExpansions++, this._totalExpansions > this._maxTotalExpansions)) throw new Error(`[EntityReplacer] Entity expansion count limit exceeded: ${this._totalExpansions} > ${this._maxTotalExpansions}`);
                if (a) {
                  const e = u.length - (l.length + 2);
                  if (e > 0 && (this._expandedLength += e, this._expandedLength > this._maxExpandedLength)) throw new Error(`[EntityReplacer] Expanded content length limit exceeded: ${this._expandedLength} > ${this._maxExpandedLength}`);
                }
              }
            } else i++;
          }
          s < n && r.push(e.slice(s));
          const l = 0 === r.length ? e : r.join("");
          return this._postCheck(l, t);
        }
        _tierCounts(e) {
          return !!this._limitTiers.has(je) || this._limitTiers.has(e);
        }
        _resolveName(e) {
          return e in this._inputMap ? {
            value: this._inputMap[e],
            tier: $e
          } : e in this._externalMap ? {
            value: this._externalMap[e],
            tier: $e
          } : e in this._baseMap ? {
            value: this._baseMap[e],
            tier: Pe
          } : void 0;
        }
        _classifyNCR(e) {
          return 0 === e ? this._ncrNullLevel : e >= 55296 && e <= 57343 || 1 === this._ncrXmlVersion && e >= 1 && e <= 31 && !Ue.has(e) ? Le.remove : -1;
        }
        _applyNCRAction(e, t, r) {
          switch (e) {
            case Le.allow:
              return String.fromCodePoint(r);
            case Le.remove:
              return "";
            case Le.leave:
              return;
            case Le.throw:
              throw new Error(`[EntityDecoder] Prohibited numeric character reference &${t}; (U+${r.toString(16).toUpperCase().padStart(4, "0")})`);
            default:
              return String.fromCodePoint(r);
          }
        }
        _resolveNCR(e) {
          const t = e.charCodeAt(1);
          let r;
          if (r = 120 === t || 88 === t ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10), Number.isNaN(r) || r < 0 || r > 1114111) return;
          const n = this._classifyNCR(r);
          if (!this._numericAllowed && n < Le.remove) return;
          const s = -1 === n ? this._ncrOnLevel : Math.max(this._ncrOnLevel, n);
          return this._applyNCRAction(s, e, r);
        }
      }({
        namedEntities: {
          ...ke,
          nbsp: " ",
          copy: "©",
          reg: "®",
          trade: "™",
          mdash: "—",
          ndash: "–",
          hellip: "…",
          laquo: "«",
          raquo: "»",
          lsquo: "‘",
          rsquo: "’",
          ldquo: "“",
          rdquo: "”",
          bull: "•",
          para: "¶",
          sect: "§",
          deg: "°",
          frac12: "½",
          frac14: "¼",
          frac34: "¾",
          cent: "¢",
          pound: "£",
          curren: "¤",
          yen: "¥",
          euro: "€",
          dollar: "$",
          fnof: "ƒ",
          inr: "₹",
          af: "؋",
          birr: "ብር",
          peso: "₱",
          rub: "₽",
          won: "₩",
          yuan: "¥",
          cedil: "¸"
        },
        numericAllowed: !0,
        limit: {
          maxTotalExpansions: 1 / 0
        },
        ncr: {
          xmlVersion: 1.1
        }
      }),
      Fe = new class {
        constructor(e) {
          this.externalEntities = {}, this.options = S(e);
        }
        parse(e, t) {
          if ("string" != typeof e && e.toString) e = e.toString();else if ("string" != typeof e) throw new Error("XML data is accepted in String or Bytes[] form.");
          if (t) {
            !0 === t && (t = {});
            const r = function (e, t) {
              t = Object.assign({}, Se, t);
              const r = [];
              let n = !1,
                s = !1;
              "\ufeff" === e[0] && (e = e.substr(1));
              for (let i = 0; i < e.length; i++) if ("<" === e[i] && "?" === e[i + 1]) {
                if (i += 2, i = ve(e, i), i.err) return i;
              } else {
                if ("<" !== e[i]) {
                  if (be(e[i])) continue;
                  return Ae("InvalidChar", "char '" + e[i] + "' is not expected.", Ie(e, i));
                }
                {
                  let o = i;
                  if (i++, "!" === e[i]) {
                    i = Ee(e, i);
                    continue;
                  }
                  {
                    let a = !1;
                    "/" === e[i] && (a = !0, i++);
                    let c = "";
                    for (; i < e.length && ">" !== e[i] && " " !== e[i] && "\t" !== e[i] && "\n" !== e[i] && "\r" !== e[i]; i++) c += e[i];
                    if (c = c.trim(), "/" === c[c.length - 1] && (c = c.substring(0, c.length - 1), i--), !h(c)) {
                      let t;
                      return t = 0 === c.trim().length ? "Invalid space after '<'." : "Tag '" + c + "' is an invalid name.", Ae("InvalidTag", t, Ie(e, i));
                    }
                    const l = xe(e, i);
                    if (!1 === l) return Ae("InvalidAttr", "Attributes for '" + c + "' have open quote.", Ie(e, i));
                    let u = l.value;
                    if (i = l.index, "/" === u[u.length - 1]) {
                      const r = i - u.length;
                      u = u.substring(0, u.length - 1);
                      const s = Te(u, t);
                      if (!0 !== s) return Ae(s.err.code, s.err.msg, Ie(e, r + s.err.line));
                      n = !0;
                    } else if (a) {
                      if (!l.tagClosed) return Ae("InvalidTag", "Closing tag '" + c + "' doesn't have proper closing.", Ie(e, i));
                      if (u.trim().length > 0) return Ae("InvalidTag", "Closing tag '" + c + "' can't have attributes or invalid starting.", Ie(e, o));
                      if (0 === r.length) return Ae("InvalidTag", "Closing tag '" + c + "' has not been opened.", Ie(e, o));
                      {
                        const t = r.pop();
                        if (c !== t.tagName) {
                          let r = Ie(e, t.tagStartPos);
                          return Ae("InvalidTag", "Expected closing tag '" + t.tagName + "' (opened in line " + r.line + ", col " + r.col + ") instead of closing tag '" + c + "'.", Ie(e, o));
                        }
                        0 == r.length && (s = !0);
                      }
                    } else {
                      const a = Te(u, t);
                      if (!0 !== a) return Ae(a.err.code, a.err.msg, Ie(e, i - u.length + a.err.line));
                      if (!0 === s) return Ae("InvalidXml", "Multiple possible root nodes found.", Ie(e, i));
                      -1 !== t.unpairedTags.indexOf(c) || r.push({
                        tagName: c,
                        tagStartPos: o
                      }), n = !0;
                    }
                    for (i++; i < e.length; i++) if ("<" === e[i]) {
                      if ("!" === e[i + 1]) {
                        i++, i = Ee(e, i);
                        continue;
                      }
                      if ("?" !== e[i + 1]) break;
                      if (i = ve(e, ++i), i.err) return i;
                    } else if ("&" === e[i]) {
                      const t = _e(e, i);
                      if (-1 == t) return Ae("InvalidChar", "char '&' is not expected.", Ie(e, i));
                      i = t;
                    } else if (!0 === s && !be(e[i])) return Ae("InvalidXml", "Extra text at the end", Ie(e, i));
                    "<" === e[i] && i--;
                  }
                }
              }
              return n ? 1 == r.length ? Ae("InvalidTag", "Unclosed tag '" + r[0].tagName + "'.", Ie(e, r[0].tagStartPos)) : !(r.length > 0) || Ae("InvalidXml", "Invalid '" + JSON.stringify(r.map(e => e.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", {
                line: 1,
                col: 1
              }) : Ae("InvalidXml", "Start tag expected.", 1);
            }(e, t);
            if (!0 !== r) throw Error(`${r.err.msg}:${r.err.line}:${r.err.col}`);
          }
          const r = new K(this.options, this.externalEntities),
            n = r.parseXml(e);
          return this.options.preserveOrder || void 0 === n ? n : pe(n, this.options, r.matcher, r.readonlyMatcher);
        }
        addEntity(e, t) {
          if (-1 !== t.indexOf("&")) throw new Error("Entity value can't have '&'");
          if (-1 !== e.indexOf("&") || -1 !== e.indexOf(";")) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
          if ("&" === t) throw new Error("An entity with value '&' is not permitted");
          this.externalEntities[e] = t;
        }
        static getMetaDataSymbol() {
          return v.getMetaDataSymbol();
        }
      }({
        attributeNamePrefix: "",
        processEntities: {
          enabled: !0,
          maxTotalExpansions: 1 / 0
        },
        htmlEntities: !0,
        entityDecoder: {
          setExternalEntities: e => {
            Be.setExternalEntities(e);
          },
          addInputEntities: e => {
            Be.addInputEntities(e);
          },
          reset: () => {
            Be.reset();
          },
          decode: e => Be.decode(e),
          setXmlVersion: e => {}
        },
        ignoreAttributes: !1,
        ignoreDeclaration: !0,
        parseTagValue: !1,
        trimValues: !1,
        tagValueProcessor: (e, t) => "" === t.trim() && t.includes("\n") ? "" : void 0,
        maxNestedTags: 1 / 0
      });
    function Ve(e) {
      return Fe.parse(e, !0);
    }