"use strict";

    r.d(t, {
      XmlNode: () => c,
      XmlText: () => a,
      parseXML: () => Ve
    });
    const n = /[&<>"]/g,
      s = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      };
    const i = /[&"'<>\r\n\u0085\u2028]/g,
      o = {
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
        "<": "&lt;",
        ">": "&gt;",
        "\r": "&#x0D;",
        "\n": "&#x0A;",
        "": "&#x85;",
        "\u2028": "&#x2028;"
      };
    class a {
      value;
      constructor(e) {
        this.value = e;
      }
      toString() {
        return ("" + this.value).replace(i, e => o[e]);
      }
    }
    class c {
      name;
      children;
      attributes = {};
      static of(e, t, r) {
        const n = new c(e);
        return void 0 !== t && n.addChildNode(new a(t)), void 0 !== r && n.withName(r), n;
      }
      constructor(e, t = []) {
        this.name = e, this.children = t;
      }
      withName(e) {
        return this.name = e, this;
      }
      addAttribute(e, t) {
        return this.attributes[e] = t, this;
      }
      addChildNode(e) {
        return this.children.push(e), this;
      }
      removeAttribute(e) {
        return delete this.attributes[e], this;
      }
      n(e) {
        return this.name = e, this;
      }
      c(e) {
        return this.children.push(e), this;
      }
      a(e, t) {
        return null != t && (this.attributes[e] = t), this;
      }
      cc(e, t, r = t) {
        if (null != e[t]) {
          const n = c.of(t, e[t]).withName(r);
          this.c(n);
        }
      }
      l(e, t, r, n) {
        if (null != e[t]) {
          n().map(e => {
            e.withName(r), this.c(e);
          });
        }
      }
      lc(e, t, r, n) {
        if (null != e[t]) {
          const e = n(),
            t = new c(r);
          e.map(e => {
            t.c(e);
          }), this.c(t);
        }
      }
      toString() {
        const e = Boolean(this.children.length);
        let t = `<${this.name}`;
        const r = this.attributes;
        for (const e of Object.keys(r)) {
          const o = r[e];
          null != o && (t += ` ${e}="${i = "" + o, i.replace(n, e => s[e])}"`);
        }
        var i;
        return t + (e ? `>${this.children.map(e => e.toString()).join("")}</${this.name}>` : "/>");
      }
    }
    const l = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD",
      u = new RegExp("^" + ("[" + l + "][" + (l + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040") + "]*") + "$");
    function d(e, t) {
      const r = [];
      let n = t.exec(e);
      for (; n;) {
        const s = [];
        s.startIndex = t.lastIndex - n[0].length;
        const i = n.length;
        for (let e = 0; e < i; e++) s.push(n[e]);
        r.push(s), n = t.exec(e);
      }
      return r;
    }
    const h = function (e) {
      const t = u.exec(e);
      return !(null == t);
    };
    const f = ["hasOwnProperty", "toString", "valueOf", "__defineGetter__", "__defineSetter__", "__lookupGetter__", "__lookupSetter__"],
      p = ["__proto__", "constructor", "prototype"],
      g = e => f.includes(e) ? "__" + e : e,
      m = {
        preserveOrder: !1,
        attributeNamePrefix: "@_",
        attributesGroupName: !1,
        textNodeName: "#text",
        ignoreAttributes: !0,
        removeNSPrefix: !1,
        allowBooleanAttributes: !1,
        parseTagValue: !0,
        parseAttributeValue: !1,
        trimValues: !0,
        cdataPropName: !1,
        numberParseOptions: {
          hex: !0,
          leadingZeros: !0,
          eNotation: !0
        },
        tagValueProcessor: function (e, t) {
          return t;
        },
        attributeValueProcessor: function (e, t) {
          return t;
        },
        stopNodes: [],
        alwaysCreateTextNode: !1,
        isArray: () => !1,
        commentPropName: !1,
        unpairedTags: [],
        processEntities: !0,
        htmlEntities: !1,
        entityDecoder: null,
        ignoreDeclaration: !1,
        ignorePiTags: !1,
        transformTagName: !1,
        transformAttributeName: !1,
        updateTag: function (e, t, r) {
          return e;
        },
        captureMetaData: !1,
        maxNestedTags: 100,
        strictReservedNames: !0,
        jPath: !0,
        onDangerousProperty: g
      };
    function y(e, t) {
      if ("string" != typeof e) return;
      const r = e.toLowerCase();
      if (f.some(e => r === e.toLowerCase())) throw new Error(`[SECURITY] Invalid ${t}: "${e}" is a reserved JavaScript keyword that could cause prototype pollution`);
      if (p.some(e => r === e.toLowerCase())) throw new Error(`[SECURITY] Invalid ${t}: "${e}" is a reserved JavaScript keyword that could cause prototype pollution`);
    }
    function w(e, t) {
      return "boolean" == typeof e ? {
        enabled: e,
        maxEntitySize: 1e4,
        maxExpansionDepth: 1e4,
        maxTotalExpansions: 1 / 0,
        maxExpandedLength: 1e5,
        maxEntityCount: 1e3,
        allowedTags: null,
        tagFilter: null,
        appliesTo: "all"
      } : "object" == typeof e && null !== e ? {
        enabled: !1 !== e.enabled,
        maxEntitySize: Math.max(1, e.maxEntitySize ?? 1e4),
        maxExpansionDepth: Math.max(1, e.maxExpansionDepth ?? 1e4),
        maxTotalExpansions: Math.max(1, e.maxTotalExpansions ?? 1 / 0),
        maxExpandedLength: Math.max(1, e.maxExpandedLength ?? 1e5),
        maxEntityCount: Math.max(1, e.maxEntityCount ?? 1e3),
        allowedTags: e.allowedTags ?? null,
        tagFilter: e.tagFilter ?? null,
        appliesTo: e.appliesTo ?? "all"
      } : w(!0);
    }
    const S = function (e) {
      const t = Object.assign({}, m, e),
        r = [{
          value: t.attributeNamePrefix,
          name: "attributeNamePrefix"
        }, {
          value: t.attributesGroupName,
          name: "attributesGroupName"
        }, {
          value: t.textNodeName,
          name: "textNodeName"
        }, {
          value: t.cdataPropName,
          name: "cdataPropName"
        }, {
          value: t.commentPropName,
          name: "commentPropName"
        }];
      for (const {
        value: e,
        name: t
      } of r) e && y(e, t);
      return null === t.onDangerousProperty && (t.onDangerousProperty = g), t.processEntities = w(t.processEntities, t.htmlEntities), t.unpairedTagsSet = new Set(t.unpairedTags), t.stopNodes && Array.isArray(t.stopNodes) && (t.stopNodes = t.stopNodes.map(e => "string" == typeof e && e.startsWith("*.") ? ".." + e.substring(2) : e)), t;
    };
    let b;
    b = "function" != typeof Symbol ? "@@xmlMetadata" : Symbol("XML Node Metadata");
    class v {
      constructor(e) {
        this.tagname = e, this.child = [], this[":@"] = Object.create(null);
      }
      add(e, t) {
        "__proto__" === e && (e = "#__proto__"), this.child.push({
          [e]: t
        });
      }
      addChild(e, t) {
        "__proto__" === e.tagname && (e.tagname = "#__proto__"), e[":@"] && Object.keys(e[":@"]).length > 0 ? this.child.push({
          [e.tagname]: e.child,
          ":@": e[":@"]
        }) : this.child.push({
          [e.tagname]: e.child
        }), void 0 !== t && (this.child[this.child.length - 1][b] = {
          startIndex: t
        });
      }
      static getMetaDataSymbol() {
        return b;
      }
    }
    class E {
      constructor(e) {
        this.suppressValidationErr = !e, this.options = e;
      }
      readDocType(e, t) {
        const r = Object.create(null);
        let n = 0;
        if ("O" !== e[t + 3] || "C" !== e[t + 4] || "T" !== e[t + 5] || "Y" !== e[t + 6] || "P" !== e[t + 7] || "E" !== e[t + 8]) throw new Error("Invalid Tag instead of DOCTYPE");
        {
          t += 9;
          let s = 1,
            i = !1,
            o = !1,
            a = "";
          for (; t < e.length; t++) if ("<" !== e[t] || o) {
            if (">" === e[t]) {
              if (o ? "-" === e[t - 1] && "-" === e[t - 2] && (o = !1, s--) : s--, 0 === s) break;
            } else "[" === e[t] ? i = !0 : a += e[t];
          } else {
            if (i && N(e, "!ENTITY", t)) {
              let s, i;
              if (t += 7, [s, i, t] = this.readEntityExp(e, t + 1, this.suppressValidationErr), -1 === i.indexOf("&")) {
                if (!1 !== this.options.enabled && null != this.options.maxEntityCount && n >= this.options.maxEntityCount) throw new Error(`Entity count (${n + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`);
                r[s] = i, n++;
              }
            } else if (i && N(e, "!ELEMENT", t)) {
              t += 8;
              const {
                index: r
              } = this.readElementExp(e, t + 1);
              t = r;
            } else if (i && N(e, "!ATTLIST", t)) t += 8;else if (i && N(e, "!NOTATION", t)) {
              t += 9;
              const {
                index: r
              } = this.readNotationExp(e, t + 1, this.suppressValidationErr);
              t = r;
            } else {
              if (!N(e, "!--", t)) throw new Error("Invalid DOCTYPE");
              o = !0;
            }
            s++, a = "";
          }
          if (0 !== s) throw new Error("Unclosed DOCTYPE");
        }
        return {
          entities: r,
          i: t
        };
      }
      readEntityExp(e, t) {
        const r = t = x(e, t);
        for (; t < e.length && !/\s/.test(e[t]) && '"' !== e[t] && "'" !== e[t];) t++;
        let n = e.substring(r, t);
        if (T(n), t = x(e, t), !this.suppressValidationErr) {
          if ("SYSTEM" === e.substring(t, t + 6).toUpperCase()) throw new Error("External entities are not supported");
          if ("%" === e[t]) throw new Error("Parameter entities are not supported");
        }
        let s = "";
        if ([t, s] = this.readIdentifierVal(e, t, "entity"), !1 !== this.options.enabled && null != this.options.maxEntitySize && s.length > this.options.maxEntitySize) throw new Error(`Entity "${n}" size (${s.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`);
        return [n, s, --t];
      }
      readNotationExp(e, t) {
        const r = t = x(e, t);
        for (; t < e.length && !/\s/.test(e[t]);) t++;
        let n = e.substring(r, t);
        !this.suppressValidationErr && T(n), t = x(e, t);
        const s = e.substring(t, t + 6).toUpperCase();
        if (!this.suppressValidationErr && "SYSTEM" !== s && "PUBLIC" !== s) throw new Error(`Expected SYSTEM or PUBLIC, found "${s}"`);
        t += s.length, t = x(e, t);
        let i = null,
          o = null;
        if ("PUBLIC" === s) [t, i] = this.readIdentifierVal(e, t, "publicIdentifier"), '"' !== e[t = x(e, t)] && "'" !== e[t] || ([t, o] = this.readIdentifierVal(e, t, "systemIdentifier"));else if ("SYSTEM" === s && ([t, o] = this.readIdentifierVal(e, t, "systemIdentifier"), !this.suppressValidationErr && !o)) throw new Error("Missing mandatory system identifier for SYSTEM notation");
        return {
          notationName: n,
          publicIdentifier: i,
          systemIdentifier: o,
          index: --t
        };
      }
      readIdentifierVal(e, t, r) {
        let n = "";
        const s = e[t];
        if ('"' !== s && "'" !== s) throw new Error(`Expected quoted string, found "${s}"`);
        const i = ++t;
        for (; t < e.length && e[t] !== s;) t++;
        if (n = e.substring(i, t), e[t] !== s) throw new Error(`Unterminated ${r} value`);
        return [++t, n];
      }
      readElementExp(e, t) {
        const r = t = x(e, t);
        for (; t < e.length && !/\s/.test(e[t]);) t++;
        let n = e.substring(r, t);
        if (!this.suppressValidationErr && !h(n)) throw new Error(`Invalid element name: "${n}"`);
        let s = "";
        if ("E" === e[t = x(e, t)] && N(e, "MPTY", t)) t += 4;else if ("A" === e[t] && N(e, "NY", t)) t += 2;else if ("(" === e[t]) {
          const r = ++t;
          for (; t < e.length && ")" !== e[t];) t++;
          if (s = e.substring(r, t), ")" !== e[t]) throw new Error("Unterminated content model");
        } else if (!this.suppressValidationErr) throw new Error(`Invalid Element Expression, found "${e[t]}"`);
        return {
          elementName: n,
          contentModel: s.trim(),
          index: t
        };
      }
      readAttlistExp(e, t) {
        let r = t = x(e, t);
        for (; t < e.length && !/\s/.test(e[t]);) t++;
        let n = e.substring(r, t);
        for (T(n), r = t = x(e, t); t < e.length && !/\s/.test(e[t]);) t++;
        let s = e.substring(r, t);
        if (!T(s)) throw new Error(`Invalid attribute name: "${s}"`);
        t = x(e, t);
        let i = "";
        if ("NOTATION" === e.substring(t, t + 8).toUpperCase()) {
          if (i = "NOTATION", "(" !== e[t = x(e, t += 8)]) throw new Error(`Expected '(', found "${e[t]}"`);
          t++;
          let r = [];
          for (; t < e.length && ")" !== e[t];) {
            const n = t;
            for (; t < e.length && "|" !== e[t] && ")" !== e[t];) t++;
            let s = e.substring(n, t);
            if (s = s.trim(), !T(s)) throw new Error(`Invalid notation name: "${s}"`);
            r.push(s), "|" === e[t] && (t++, t = x(e, t));
          }
          if (")" !== e[t]) throw new Error("Unterminated list of notations");
          t++, i += " (" + r.join("|") + ")";
        } else {
          const r = t;
          for (; t < e.length && !/\s/.test(e[t]);) t++;
          i += e.substring(r, t);
          const n = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
          if (!this.suppressValidationErr && !n.includes(i.toUpperCase())) throw new Error(`Invalid attribute type: "${i}"`);
        }
        t = x(e, t);
        let o = "";
        return "#REQUIRED" === e.substring(t, t + 8).toUpperCase() ? (o = "#REQUIRED", t += 8) : "#IMPLIED" === e.substring(t, t + 7).toUpperCase() ? (o = "#IMPLIED", t += 7) : [t, o] = this.readIdentifierVal(e, t, "ATTLIST"), {
          elementName: n,
          attributeName: s,
          attributeType: i,
          defaultValue: o,
          index: t
        };
      }
    }
    const x = (e, t) => {
      for (; t < e.length && /\s/.test(e[t]);) t++;
      return t;
    };
    function N(e, t, r) {
      for (let n = 0; n < t.length; n++) if (t[n] !== e[r + n + 1]) return !1;
      return !0;
    }
    function T(e) {
      if (h(e)) return e;
      throw new Error(`Invalid entity name ${e}`);
    }
    const _ = /^[-+]?0x[a-fA-F0-9]+$/,
      A = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/,
      C = {
        hex: !0,
        leadingZeros: !0,
        decimalPoint: ".",
        eNotation: !0,
        infinity: "original"
      };
    function I(e, t = {}) {
      if (t = Object.assign({}, C, t), !e || "string" != typeof e) return e;
      let r = e.trim();
      if (0 === r.length) return e;
      if (void 0 !== t.skipLike && t.skipLike.test(r)) return e;
      if ("0" === r) return 0;
      if (t.hex && _.test(r)) return function (e, t) {
        if (parseInt) return parseInt(e, t);
        if (Number.parseInt) return Number.parseInt(e, t);
        if (window && window.parseInt) return window.parseInt(e, t);
        throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
      }(r, 16);
      if (isFinite(r)) {
        if (r.includes("e") || r.includes("E")) return function (e, t, r) {
          if (!r.eNotation) return e;
          const n = t.match(R);
          if (n) {
            let s = n[1] || "";
            const i = -1 === n[3].indexOf("e") ? "E" : "e",
              o = n[2],
              a = s ? e[o.length + 1] === i : e[o.length] === i;
            return o.length > 1 && a ? e : (1 !== o.length || !n[3].startsWith(`.${i}`) && n[3][0] !== i) && o.length > 0 ? r.leadingZeros && !a ? (t = (n[1] || "") + n[3], Number(t)) : e : Number(t);
          }
          return e;
        }(e, r, t);
        {
          const n = A.exec(r);
          if (n) {
            const s = n[1] || "",
              i = n[2];
            let o = function (e) {
              if (e && -1 !== e.indexOf(".")) return "." === (e = e.replace(/0+$/, "")) ? e = "0" : "." === e[0] ? e = "0" + e : "." === e[e.length - 1] && (e = e.substring(0, e.length - 1)), e;
              return e;
            }(n[3]);
            const a = s ? "." === e[i.length + 1] : "." === e[i.length];
            if (!t.leadingZeros && (i.length > 1 || 1 === i.length && !a)) return e;
            {
              const n = Number(r),
                a = String(n);
              if (0 === n) return n;
              if (-1 !== a.search(/[eE]/)) return t.eNotation ? n : e;
              if (-1 !== r.indexOf(".")) return "0" === a || a === o || a === `${s}${o}` ? n : e;
              let c = i ? o : r;
              return i ? c === a || s + c === a ? n : e : c === a || c === s + a ? n : e;
            }
          }
          return e;
        }
      }
      return function (e, t, r) {
        const n = t === 1 / 0;
        switch (r.infinity.toLowerCase()) {
          case "null":
            return null;
          case "infinity":
            return t;
          case "string":
            return n ? "Infinity" : "-Infinity";
          default:
            return e;
        }
      }(e, Number(r), t);
    }
    const R = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
    class k {
      constructor(e) {
        this._matcher = e;
      }
      get separator() {
        return this._matcher.separator;
      }
      getCurrentTag() {
        const e = this._matcher.path;
        return e.length > 0 ? e[e.length - 1].tag : void 0;
      }
      getCurrentNamespace() {
        const e = this._matcher.path;
        return e.length > 0 ? e[e.length - 1].namespace : void 0;
      }
      getAttrValue(e) {
        const t = this._matcher.path;
        if (0 !== t.length) return t[t.length - 1].values?.[e];
      }
      hasAttr(e) {
        const t = this._matcher.path;
        if (0 === t.length) return !1;
        const r = t[t.length - 1];
        return void 0 !== r.values && e in r.values;
      }
      getPosition() {
        const e = this._matcher.path;
        return 0 === e.length ? -1 : e[e.length - 1].position ?? 0;
      }
      getCounter() {
        const e = this._matcher.path;
        return 0 === e.length ? -1 : e[e.length - 1].counter ?? 0;
      }
      getIndex() {
        return this.getPosition();
      }
      getDepth() {
        return this._matcher.path.length;
      }
      toString(e, t = !0) {
        return this._matcher.toString(e, t);
      }
      toArray() {
        return this._matcher.path.map(e => e.tag);
      }
      matches(e) {
        return this._matcher.matches(e);
      }
      matchesAny(e) {
        return e.matchesAny(this._matcher);
      }
    }
    class O {
      constructor(e = {}) {
        this.separator = e.separator || ".", this.path = [], this.siblingStacks = [], this._pathStringCache = null, this._view = new k(this);
      }
      push(e, t = null, r = null) {
        this._pathStringCache = null, this.path.length > 0 && (this.path[this.path.length - 1].values = void 0);
        const n = this.path.length;
        this.siblingStacks[n] || (this.siblingStacks[n] = new Map());
        const s = this.siblingStacks[n],
          i = r ? `${r}:${e}` : e,
          o = s.get(i) || 0;
        let a = 0;
        for (const e of s.values()) a += e;
        s.set(i, o + 1);
        const c = {
          tag: e,
          position: a,
          counter: o
        };
        null != r && (c.namespace = r), null != t && (c.values = t), this.path.push(c);
      }
      pop() {
        if (0 === this.path.length) return;
        this._pathStringCache = null;
        const e = this.path.pop();
        return this.siblingStacks.length > this.path.length + 1 && (this.siblingStacks.length = this.path.length + 1), e;
      }
      updateCurrent(e) {
        if (this.path.length > 0) {
          const t = this.path[this.path.length - 1];
          null != e && (t.values = e);
        }
      }
      getCurrentTag() {
        return this.path.length > 0 ? this.path[this.path.length - 1].tag : void 0;
      }
      getCurrentNamespace() {
        return this.path.length > 0 ? this.path[this.path.length - 1].namespace : void 0;
      }
      getAttrValue(e) {
        if (0 !== this.path.length) return this.path[this.path.length - 1].values?.[e];
      }
      hasAttr(e) {
        if (0 === this.path.length) return !1;
        const t = this.path[this.path.length - 1];
        return void 0 !== t.values && e in t.values;
      }
      getPosition() {
        return 0 === this.path.length ? -1 : this.path[this.path.length - 1].position ?? 0;
      }
      getCounter() {
        return 0 === this.path.length ? -1 : this.path[this.path.length - 1].counter ?? 0;
      }
      getIndex() {
        return this.getPosition();
      }
      getDepth() {
        return this.path.length;
      }
      toString(e, t = !0) {
        const r = e || this.separator;
        if (r === this.separator && !0 === t) {
          if (null !== this._pathStringCache) return this._pathStringCache;
          const e = this.path.map(e => e.namespace ? `${e.namespace}:${e.tag}` : e.tag).join(r);
          return this._pathStringCache = e, e;
        }
        return this.path.map(e => t && e.namespace ? `${e.namespace}:${e.tag}` : e.tag).join(r);
      }
      toArray() {
        return this.path.map(e => e.tag);
      }
      reset() {
        this._pathStringCache = null, this.path = [], this.siblingStacks = [];
      }
      matches(e) {
        const t = e.segments;
        return 0 !== t.length && (e.hasDeepWildcard() ? this._matchWithDeepWildcard(t) : this._matchSimple(t));
      }
      _matchSimple(e) {
        if (this.path.length !== e.length) return !1;
        for (let t = 0; t < e.length; t++) if (!this._matchSegment(e[t], this.path[t], t === this.path.length - 1)) return !1;
        return !0;
      }
      _matchWithDeepWildcard(e) {
        let t = this.path.length - 1,
          r = e.length - 1;
        for (; r >= 0 && t >= 0;) {
          const n = e[r];
          if ("deep-wildcard" === n.type) {
            if (r--, r < 0) return !0;
            const n = e[r];
            let s = !1;
            for (let e = t; e >= 0; e--) if (this._matchSegment(n, this.path[e], e === this.path.length - 1)) {
              t = e - 1, r--, s = !0;
              break;
            }
            if (!s) return !1;
          } else {
            if (!this._matchSegment(n, this.path[t], t === this.path.length - 1)) return !1;
            t--, r--;
          }
        }
        return r < 0;
      }
      _matchSegment(e, t, r) {
        if ("*" !== e.tag && e.tag !== t.tag) return !1;
        if (void 0 !== e.namespace && "*" !== e.namespace && e.namespace !== t.namespace) return !1;
        if (void 0 !== e.attrName) {
          if (!r) return !1;
          if (!t.values || !(e.attrName in t.values)) return !1;
          if (void 0 !== e.attrValue && String(t.values[e.attrName]) !== String(e.attrValue)) return !1;
        }
        if (void 0 !== e.position) {
          if (!r) return !1;
          const n = t.counter ?? 0;
          if ("first" === e.position && 0 !== n) return !1;
          if ("odd" === e.position && n % 2 != 1) return !1;
          if ("even" === e.position && n % 2 != 0) return !1;
          if ("nth" === e.position && n !== e.positionValue) return !1;
        }
        return !0;
      }
      matchesAny(e) {
        return e.matchesAny(this);
      }
      snapshot() {
        return {
          path: this.path.map(e => ({
            ...e
          })),
          siblingStacks: this.siblingStacks.map(e => new Map(e))
        };
      }
      restore(e) {
        this._pathStringCache = null, this.path = e.path.map(e => ({
          ...e
        })), this.siblingStacks = e.siblingStacks.map(e => new Map(e));
      }
      readOnly() {
        return this._view;
      }
    }
    class D {
      constructor(e, t = {}, r) {
        this.pattern = e, this.separator = t.separator || ".", this.segments = this._parse(e), this.data = r, this._hasDeepWildcard = this.segments.some(e => "deep-wildcard" === e.type), this._hasAttributeCondition = this.segments.some(e => void 0 !== e.attrName), this._hasPositionSelector = this.segments.some(e => void 0 !== e.position);
      }
      _parse(e) {
        const t = [];
        let r = 0,
          n = "";
        for (; r < e.length;) e[r] === this.separator ? r + 1 < e.length && e[r + 1] === this.separator ? (n.trim() && (t.push(this._parseSegment(n.trim())), n = ""), t.push({
          type: "deep-wildcard"
        }), r += 2) : (n.trim() && t.push(this._parseSegment(n.trim())), n = "", r++) : (n += e[r], r++);
        return n.trim() && t.push(this._parseSegment(n.trim())), t;
      }
      _parseSegment(e) {
        const t = {
          type: "tag"
        };
        let r = null,
          n = e;
        const s = e.match(/^([^\[]+)(\[[^\]]*\])(.*)$/);
        if (s && (n = s[1] + s[3], s[2])) {
          const e = s[2].slice(1, -1);
          e && (r = e);
        }
        let i,
          o,
          a = n;
        if (n.includes("::")) {
          const t = n.indexOf("::");
          if (i = n.substring(0, t).trim(), a = n.substring(t + 2).trim(), !i) throw new Error(`Invalid namespace in pattern: ${e}`);
        }
        let c = null;
        if (a.includes(":")) {
          const e = a.lastIndexOf(":"),
            t = a.substring(0, e).trim(),
            r = a.substring(e + 1).trim();
          ["first", "last", "odd", "even"].includes(r) || /^nth\(\d+\)$/.test(r) ? (o = t, c = r) : o = a;
        } else o = a;
        if (!o) throw new Error(`Invalid segment pattern: ${e}`);
        if (t.tag = o, i && (t.namespace = i), r) if (r.includes("=")) {
          const e = r.indexOf("=");
          t.attrName = r.substring(0, e).trim(), t.attrValue = r.substring(e + 1).trim();
        } else t.attrName = r.trim();
        if (c) {
          const e = c.match(/^nth\((\d+)\)$/);
          e ? (t.position = "nth", t.positionValue = parseInt(e[1], 10)) : t.position = c;
        }
        return t;
      }
      get length() {
        return this.segments.length;
      }
      hasDeepWildcard() {
        return this._hasDeepWildcard;
      }
      hasAttributeCondition() {
        return this._hasAttributeCondition;
      }
      hasPositionSelector() {
        return this._hasPositionSelector;
      }
      toString() {
        return this.pattern;
      }
    }
    class M {
      constructor() {
        this._byDepthAndTag = new Map(), this._wildcardByDepth = new Map(), this._deepWildcards = [], this._patterns = new Set(), this._sealed = !1;
      }
      add(e) {
        if (this._sealed) throw new TypeError("ExpressionSet is sealed. Create a new ExpressionSet to add more expressions.");
        if (this._patterns.has(e.pattern)) return this;
        if (this._patterns.add(e.pattern), e.hasDeepWildcard()) return this._deepWildcards.push(e), this;
        const t = e.length,
          r = e.segments[e.segments.length - 1],
          n = r?.tag;
        if (n && "*" !== n) {
          const r = `${t}:${n}`;
          this._byDepthAndTag.has(r) || this._byDepthAndTag.set(r, []), this._byDepthAndTag.get(r).push(e);
        } else this._wildcardByDepth.has(t) || this._wildcardByDepth.set(t, []), this._wildcardByDepth.get(t).push(e);
        return this;
      }
      addAll(e) {
        for (const t of e) this.add(t);
        return this;
      }
      has(e) {
        return this._patterns.has(e.pattern);
      }
      get size() {
        return this._patterns.size;
      }
      seal() {
        return this._sealed = !0, this;
      }
      get isSealed() {
        return this._sealed;
      }
      matchesAny(e) {
        return null !== this.findMatch(e);
      }
      findMatch(e) {
        const t = e.getDepth(),
          r = `${t}:${e.getCurrentTag()}`,
          n = this._byDepthAndTag.get(r);
        if (n) for (let t = 0; t < n.length; t++) if (e.matches(n[t])) return n[t];
        const s = this._wildcardByDepth.get(t);
        if (s) for (let t = 0; t < s.length; t++) if (e.matches(s[t])) return s[t];
        for (let t = 0; t < this._deepWildcards.length; t++) if (e.matches(this._deepWildcards[t])) return this._deepWildcards[t];
        return null;
      }
    }
    const $ = {
        cent: "¢",
        pound: "£",
        curren: "¤",
        yen: "¥",
        euro: "€",
        dollar: "$",
        euro: "€",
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
      P = {
        amp: "&",
        apos: "'",
        gt: ">",
        lt: "<",
        quot: '"'
      },
      j = {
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
        frac34: "¾"
      },
      L = new Set("!?\\\\/[]$%{}^&*()<>|+");
    function U(e) {
      if ("#" === e[0]) throw new Error(`[EntityReplacer] Invalid character '#' in entity name: "${e}"`);
      for (const t of e) if (L.has(t)) throw new Error(`[EntityReplacer] Invalid character '${t}' in entity name: "${e}"`);
      return e;
    }
    function B(...e) {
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
    const F = "external",
      V = "base",
      z = "all";
    const q = Object.freeze({
        allow: 0,
        leave: 1,
        remove: 2,
        throw: 3
      }),
      H = new Set([9, 10, 13]);
    class W {
      constructor(e = {}) {
        var t;
        this._limit = e.limit || {}, this._maxTotalExpansions = this._limit.maxTotalExpansions || 0, this._maxExpandedLength = this._limit.maxExpandedLength || 0, this._postCheck = "function" == typeof e.postCheck ? e.postCheck : e => e, this._limitTiers = (t = this._limit.applyLimitsTo ?? F) && t !== F ? t === z ? new Set([z]) : t === V ? new Set([V]) : Array.isArray(t) ? new Set(t) : new Set([F]) : new Set([F]), this._numericAllowed = e.numericAllowed ?? !0, this._baseMap = B(P, e.namedEntities || null), this._externalMap = Object.create(null), this._inputMap = Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this._removeSet = new Set(e.remove && Array.isArray(e.remove) ? e.remove : []), this._leaveSet = new Set(e.leave && Array.isArray(e.leave) ? e.leave : []);
        const r = function (e) {
          if (!e) return {
            xmlVersion: 1,
            onLevel: q.allow,
            nullLevel: q.remove
          };
          const t = 1.1 === e.xmlVersion ? 1.1 : 1,
            r = q[e.onNCR] ?? q.allow,
            n = q[e.nullNCR] ?? q.remove;
          return {
            xmlVersion: t,
            onLevel: r,
            nullLevel: Math.max(n, q.remove)
          };
        }(e.ncr);
        this._ncrXmlVersion = r.xmlVersion, this._ncrOnLevel = r.onLevel, this._ncrNullLevel = r.nullLevel;
      }
      setExternalEntities(e) {
        if (e) for (const t of Object.keys(e)) U(t);
        this._externalMap = B(e);
      }
      addExternalEntity(e, t) {
        U(e), "string" == typeof t && -1 === t.indexOf("&") && (this._externalMap[e] = t);
      }
      addInputEntities(e) {
        this._totalExpansions = 0, this._expandedLength = 0, this._inputMap = B(e);
      }
      reset() {
        return this._inputMap = Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this;
      }
      setXmlVersion(e) {
        this._ncrXmlVersion = 1.1 === e ? 1.1 : 1;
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
          if (this._removeSet.has(l)) u = "", void 0 === d && (d = F);else {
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
              u = e, d = V;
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
        return !!this._limitTiers.has(z) || this._limitTiers.has(e);
      }
      _resolveName(e) {
        return e in this._inputMap ? {
          value: this._inputMap[e],
          tier: F
        } : e in this._externalMap ? {
          value: this._externalMap[e],
          tier: F
        } : e in this._baseMap ? {
          value: this._baseMap[e],
          tier: V
        } : void 0;
      }
      _classifyNCR(e) {
        return 0 === e ? this._ncrNullLevel : e >= 55296 && e <= 57343 || 1 === this._ncrXmlVersion && e >= 1 && e <= 31 && !H.has(e) ? q.remove : -1;
      }
      _applyNCRAction(e, t, r) {
        switch (e) {
          case q.allow:
            return String.fromCodePoint(r);
          case q.remove:
            return "";
          case q.leave:
            return;
          case q.throw:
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
        if (!this._numericAllowed && n < q.remove) return;
        const s = -1 === n ? this._ncrOnLevel : Math.max(this._ncrOnLevel, n);
        return this._applyNCRAction(s, e, r);
      }
    }
    function G(e, t) {
      if (!e) return {};
      const r = t.attributesGroupName ? e[t.attributesGroupName] : e;
      if (!r) return {};
      const n = {};
      for (const e in r) if (e.startsWith(t.attributeNamePrefix)) {
        n[e.substring(t.attributeNamePrefix.length)] = r[e];
      } else n[e] = r[e];
      return n;
    }
    function X(e) {
      if (!e || "string" != typeof e) return;
      const t = e.indexOf(":");
      if (-1 !== t && t > 0) {
        const r = e.substring(0, t);
        if ("xmlns" !== r) return r;
      }
    }