qe = a(e => typeof e == "string", "isString"), Lc = a(() => {
        let e, t;
        const r = new Promise((o, n) => {
          e = o, t = n;
        });
        return r.resolve = e, r.reject = t, r;
      }, "defer"), Ju = a(e => e == null ? "" : String(e), "makeString"), iT = a((e, t, r) => {
        e.forEach(o => {
          t[o] && (r[o] = t[o]);
        });
      }, "copy"), cT = /###/g, jx = a(e => e && e.includes("###") ? e.replace(cT, ".") : e, "cleanKey"), Hx = a(e => !e || qe(e), "canNotTraverseDeeper"), Fc = a((e, t, r) => {
        const o = qe(t) ? t.split(".") : t;
        let n = 0;
        for (; n < o.length - 1;) {
          if (Hx(e)) return {};
          const i = jx(o[n]);
          !e[i] && r && (e[i] = new r()), Object.prototype.hasOwnProperty.call(e, i) ? e = e[i] : e = {}, ++n;
        }
        return Hx(e) ? {} : {
          obj: e,
          k: jx(o[n])
        };
      }, "getLastOfPath"), zx = a((e, t, r) => {
        const {
          obj: o,
          k: n
        } = Fc(e, t, Object);
        if (o !== void 0 || t.length === 1) {
          o[n] = r;
          return;
        }
        let i = t[t.length - 1],
          c = t.slice(0, t.length - 1),
          s = Fc(e, c, Object);
        for (; s.obj === void 0 && c.length;) i = `${c[c.length - 1]}.${i}`, c = c.slice(0, c.length - 1), s = Fc(e, c, Object), s?.obj && typeof s.obj[`${s.k}.${i}`] < "u" && (s.obj = void 0);
        s.obj[`${s.k}.${i}`] = r;
      }, "setPath"), sT = a((e, t, r, o) => {
        const {
          obj: n,
          k: i
        } = Fc(e, t, Object);
        n[i] = n[i] || [], n[i].push(r);
      }, "pushPath"), gm = a((e, t) => {
        const {
          obj: r,
          k: o
        } = Fc(e, t);
        if (r && Object.prototype.hasOwnProperty.call(r, o)) return r[o];
      }, "getPath"), mT = a((e, t, r) => {
        const o = gm(e, r);
        return o !== void 0 ? o : gm(t, r);
      }, "getPathWithDefaults"), Gx = a((e, t, r) => {
        for (const o in t) o !== "__proto__" && o !== "constructor" && (Object.prototype.hasOwnProperty.call(e, o) ? qe(e[o]) || e[o] instanceof String || qe(t[o]) || t[o] instanceof String ? r && (e[o] = t[o]) : Gx(e[o], t[o], r) : e[o] = t[o]);
        return e;
      }, "deepExtend"), Vn = a(e => e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&"), "regexEscape"), lT = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
        "/": "&#x2F;"
      }, uT = a(e => qe(e) ? e.replace(/[&<>"'\/]/g, t => lT[t]) : e, "escape"), dT = class {
        static {
          a(this, "RegExpCache");
        }
        constructor(e) {
          this.capacity = e, this.regExpMap = new Map(), this.regExpQueue = [];
        }
        getRegExp(e) {
          const t = this.regExpMap.get(e);
          if (t !== void 0) return t;
          const r = new RegExp(e);
          return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()), this.regExpMap.set(e, r), this.regExpQueue.push(e), r;
        }
      }, pT = [" ", ",", "?", "!", ";"], fT = new dT(20), hT = a((e, t, r) => {
        t = t || "", r = r || "";
        const o = pT.filter(c => !t.includes(c) && !r.includes(c));
        if (o.length === 0) return !0;
        const n = fT.getRegExp(`(${o.map(c => c === "?" ? "\\?" : c).join("|")})`);
        let i = !n.test(e);
        if (!i) {
          const c = e.indexOf(r);
          c > 0 && !n.test(e.substring(0, c)) && (i = !0);
        }
        return i;
      }, "looksLikeObjectPath"), ed = a((e, t, r = ".") => {
        if (!e) return;
        if (e[t]) return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
        const o = t.split(r);
        let n = e;
        for (let i = 0; i < o.length;) {
          if (!n || typeof n != "object") return;
          let c,
            s = "";
          for (let m = i; m < o.length; ++m) if (m !== i && (s += r), s += o[m], c = n[s], c !== void 0) {
            if (["string", "number", "boolean"].includes(typeof c) && m < o.length - 1) continue;
            i += m - i + 1;
            break;
          }
          n = c;
        }
        return n;
      }, "deepFind"), Vc = a(e => e?.replace(/_/g, "-"), "getCleanedCode"), xT = {
        type: "logger",
        log(e) {
          this.output("log", e);
        },
        warn(e) {
          this.output("warn", e);
        },
        error(e) {
          this.output("error", e);
        },
        output(e, t) {
          console?.[e]?.apply?.(console, t);
        }
      }, gT = class JE {
        static {
          a(this, "Logger");
        }
        constructor(t, r = {}) {
          this.init(t, r);
        }
        init(t, r = {}) {
          this.prefix = r.prefix || "i18next:", this.logger = t || xT, this.options = r, this.debug = r.debug;
        }
        log(...t) {
          return this.forward(t, "log", "", !0);
        }
        warn(...t) {
          return this.forward(t, "warn", "", !0);
        }
        error(...t) {
          return this.forward(t, "error", "");
        }
        deprecate(...t) {
          return this.forward(t, "warn", "WARNING DEPRECATED: ", !0);
        }
        forward(t, r, o, n) {
          return n && !this.debug ? null : (t = t.map(i => qe(i) ? i.replace(/[\r\n\x00-\x1F\x7F]/g, " ") : i), qe(t[0]) && (t[0] = `${o}${this.prefix} ${t[0]}`), this.logger[r](t));
        }
        create(t) {
          return new JE(this.logger, {
            prefix: `${this.prefix}:${t}:`,
            ...this.options
          });
        }
        clone(t) {
          return t = t || this.options, t.prefix = t.prefix || this.prefix, new JE(this.logger, t);
        }
      }, sn = new gT(), vm = class {
        static {
          a(this, "EventEmitter");
        }
        constructor() {
          this.observers = {};
        }
        on(e, t) {
          return e.split(" ").forEach(r => {
            this.observers[r] || (this.observers[r] = new Map());
            const o = this.observers[r].get(t) || 0;
            this.observers[r].set(t, o + 1);
          }), this;
        }
        off(e, t) {
          if (this.observers[e]) {
            if (!t) {
              delete this.observers[e];
              return;
            }
            this.observers[e].delete(t);
          }
        }
        once(e, t) {
          const r = a((...o) => {
            t(...o), this.off(e, r);
          }, "wrapper");
          return this.on(e, r), this;
        }
        emit(e, ...t) {
          this.observers[e] && Array.from(this.observers[e].entries()).forEach(([o, n]) => {
            for (let i = 0; i < n; i++) o(...t);
          }), this.observers["*"] && Array.from(this.observers["*"].entries()).forEach(([o, n]) => {
            for (let i = 0; i < n; i++) o(e, ...t);
          });
        }
      }, Kx = class extends vm {
        static {
          a(this, "ResourceStore");
        }
        constructor(e, t = {
          ns: ["translation"],
          defaultNS: "translation"
        }) {
          super(), this.data = e || {}, this.options = t, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0);
        }
        addNamespaces(e) {
          this.options.ns.includes(e) || this.options.ns.push(e);
        }
        removeNamespaces(e) {
          const t = this.options.ns.indexOf(e);
          t > -1 && this.options.ns.splice(t, 1);
        }
        getResource(e, t, r, o = {}) {
          const n = o.keySeparator !== void 0 ? o.keySeparator : this.options.keySeparator,
            i = o.ignoreJSONStructure !== void 0 ? o.ignoreJSONStructure : this.options.ignoreJSONStructure;
          let c;
          e.includes(".") ? c = e.split(".") : (c = [e, t], r && (Array.isArray(r) ? c.push(...r) : qe(r) && n ? c.push(...r.split(n)) : c.push(r)));
          const s = gm(this.data, c);
          return !s && !t && !r && e.includes(".") && (e = c[0], t = c[1], r = c.slice(2).join(".")), s || !i || !qe(r) ? s : ed(this.data?.[e]?.[t], r, n);
        }
        addResource(e, t, r, o, n = {
          silent: !1
        }) {
          const i = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator;
          let c = [e, t];
          r && (c = c.concat(i ? r.split(i) : r)), e.includes(".") && (c = e.split("."), o = t, t = c[1]), this.addNamespaces(t), zx(this.data, c, o), n.silent || this.emit("added", e, t, r, o);
        }
        addResources(e, t, r, o = {
          silent: !1
        }) {
          for (const n in r) (qe(r[n]) || Array.isArray(r[n])) && this.addResource(e, t, n, r[n], {
            silent: !0
          });
          o.silent || this.emit("added", e, t, r);
        }
        addResourceBundle(e, t, r, o, n, i = {
          silent: !1,
          skipCopy: !1
        }) {
          let c = [e, t];
          e.includes(".") && (c = e.split("."), o = r, r = t, t = c[1]), this.addNamespaces(t);
          let s = gm(this.data, c) || {};
          i.skipCopy || (r = JSON.parse(JSON.stringify(r))), o ? Gx(s, r, n) : s = {
            ...s,
            ...r
          }, zx(this.data, c, s), i.silent || this.emit("added", e, t, r);
        }
        removeResourceBundle(e, t) {
          this.hasResourceBundle(e, t) && delete this.data[e][t], this.removeNamespaces(t), this.emit("removed", e, t);
        }
        hasResourceBundle(e, t) {
          return this.getResource(e, t) !== void 0;
        }
        getResourceBundle(e, t) {
          return t || (t = this.options.defaultNS), this.getResource(e, t);
        }
        getDataByLanguage(e) {
          return this.data[e];
        }
        hasLanguageSomeTranslations(e) {
          const t = this.getDataByLanguage(e);
          return !!(t && Object.keys(t) || []).find(o => t[o] && Object.keys(t[o]).length > 0);
        }
        toJSON() {
          return this.data;
        }
      }, Wx = {
        processors: {},
        addPostProcessor(e) {
          this.processors[e.name] = e;
        },
        handle(e, t, r, o, n) {
          return e.forEach(i => {
            t = this.processors[i]?.process(t, r, o, n) ?? t;
          }), t;
        }
      }, $x = Symbol("i18next/PATH_KEY"), a(aT, "createProxy"), a(Ka, "keysFromSelector"), td = a(e => !qe(e) && typeof e != "boolean" && typeof e != "number", "shouldHandleAsObject"), Yx = class ZG extends vm {
        static {
          a(this, "Translator");
        }
        constructor(t, r = {}) {
          super(), iT(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], t, this), this.options = r, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = sn.create("translator"), this.checkedLoadedFor = {};
        }
        changeLanguage(t) {
          t && (this.language = t);
        }
        exists(t, r = {
          interpolation: {}
        }) {
          const o = {
            ...r
          };
          if (t == null) return !1;
          const n = this.resolve(t, o);
          if (n?.res === void 0) return !1;
          const i = td(n.res);
          return !(o.returnObjects === !1 && i);
        }
        extractFromKey(t, r) {
          let o = r.nsSeparator !== void 0 ? r.nsSeparator : this.options.nsSeparator;
          o === void 0 && (o = ":");
          const n = r.keySeparator !== void 0 ? r.keySeparator : this.options.keySeparator;
          let i = r.ns || this.options.defaultNS || [];
          const c = o && t.includes(o),
            s = !this.options.userDefinedKeySeparator && !r.keySeparator && !this.options.userDefinedNsSeparator && !r.nsSeparator && !hT(t, o, n);
          if (c && !s) {
            const m = t.match(this.interpolator.nestingRegexp);
            if (m && m.length > 0) return {
              key: t,
              namespaces: qe(i) ? [i] : i
            };
            const l = t.split(o);
            (o !== n || o === n && this.options.ns.includes(l[0])) && (i = l.shift()), t = l.join(n);
          }
          return {
            key: t,
            namespaces: qe(i) ? [i] : i
          };
        }
        translate(t, r, o) {
          let n = typeof r == "object" ? {
            ...r
          } : r;
          if (typeof n != "object" && this.options.overloadTranslationOptionHandler && (n = this.options.overloadTranslationOptionHandler(arguments)), typeof n == "object" && (n = {
            ...n
          }), n || (n = {}), t == null) return "";
          typeof t == "function" && (t = Ka(t, {
            ...this.options,
            ...n
          })), Array.isArray(t) || (t = [String(t)]), t = t.map(R => typeof R == "function" ? Ka(R, {
            ...this.options,
            ...n
          }) : String(R));
          const i = n.returnDetails !== void 0 ? n.returnDetails : this.options.returnDetails,
            c = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator,
            {
              key: s,
              namespaces: m
            } = this.extractFromKey(t[t.length - 1], n),
            l = m[m.length - 1];
          let u = n.nsSeparator !== void 0 ? n.nsSeparator : this.options.nsSeparator;
          u === void 0 && (u = ":");
          const d = n.lng || this.language,
            p = n.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
          if (d?.toLowerCase() === "cimode") return p ? i ? {
            res: `${l}${u}${s}`,
            usedKey: s,
            exactUsedKey: s,
            usedLng: d,
            usedNS: l,
            usedParams: this.getUsedParamsDetails(n)
          } : `${l}${u}${s}` : i ? {
            res: s,
            usedKey: s,
            exactUsedKey: s,
            usedLng: d,
            usedNS: l,
            usedParams: this.getUsedParamsDetails(n)
          } : s;
          const h = this.resolve(t, n);
          let f = h?.res;
          const g = h?.usedKey || s,
            x = h?.exactUsedKey || s,
            v = ["[object Number]", "[object Function]", "[object RegExp]"],
            w = n.joinArrays !== void 0 ? n.joinArrays : this.options.joinArrays,
            y = !this.i18nFormat || this.i18nFormat.handleAsObject,
            b = n.count !== void 0 && !qe(n.count),
            C = ZG.hasDefaultValue(n),
            I = b ? this.pluralResolver.getSuffix(d, n.count, n) : "",
            E = n.ordinal && b ? this.pluralResolver.getSuffix(d, n.count, {
              ordinal: !1
            }) : "",
            S = b && !n.ordinal && n.count === 0,
            T = S && n[`defaultValue${this.options.pluralSeparator}zero`] || n[`defaultValue${I}`] || n[`defaultValue${E}`] || n.defaultValue;
          let k = f;
          y && !f && C && (k = T);
          const A = td(k),
            M = Object.prototype.toString.apply(k);
          if (y && k && A && !v.includes(M) && !(qe(w) && Array.isArray(k))) {
            if (!n.returnObjects && !this.options.returnObjects) {
              this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
              const R = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(g, k, {
                ...n,
                ns: m
              }) : `key '${s} (${this.language})' returned an object instead of string.`;
              return i ? (h.res = R, h.usedParams = this.getUsedParamsDetails(n), h) : R;
            }
            if (c) {
              const R = Array.isArray(k),
                _ = R ? [] : {},
                B = R ? x : g;
              for (const G in k) if (Object.prototype.hasOwnProperty.call(k, G)) {
                const j = `${B}${c}${G}`;
                C && !f ? _[G] = this.translate(j, {
                  ...n,
                  defaultValue: td(T) ? T[G] : void 0,
                  joinArrays: !1,
                  ns: m
                }) : _[G] = this.translate(j, {
                  ...n,
                  joinArrays: !1,
                  ns: m
                }), _[G] === j && (_[G] = k[G]);
              }
              f = _;
            }
          } else if (y && qe(w) && Array.isArray(f)) f = f.join(w), f && (f = this.extendTranslation(f, t, n, o));else {
            let R = !1,
              _ = !1;
            !this.isValidLookup(f) && C && (R = !0, f = T), this.isValidLookup(f) || (_ = !0, f = s);
            const G = (n.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && _ ? void 0 : f,
              j = C && T !== f && this.options.updateMissing;
            if (_ || R || j) {
              if (this.logger.log(j ? "updateKey" : "missingKey", d, l, b && !j ? `${s}${this.pluralResolver.getSuffix(d, n.count, n)}` : s, j ? T : f), c) {
                const W = this.resolve(s, {
                  ...n,
                  keySeparator: !1
                });
                W && W.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
              }
              let L = [];
              const K = this.languageUtils.getFallbackCodes(this.options.fallbackLng, n.lng || this.language);
              if (this.options.saveMissingTo === "fallback" && K && K[0]) for (let W = 0; W < K.length; W++) L.push(K[W]);else this.options.saveMissingTo === "all" ? L = this.languageUtils.toResolveHierarchy(n.lng || this.language) : L.push(n.lng || this.language);
              const V = a((W, ee, Z) => {
                const z = C && Z !== f ? Z : G;
                this.options.missingKeyHandler ? this.options.missingKeyHandler(W, l, ee, z, j, n) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(W, l, ee, z, j, n), this.emit("missingKey", W, l, ee, f);
              }, "send");
              this.options.saveMissing && (this.options.saveMissingPlurals && b ? L.forEach(W => {
                const ee = this.pluralResolver.getSuffixes(W, n);
                S && n[`defaultValue${this.options.pluralSeparator}zero`] && !ee.includes(`${this.options.pluralSeparator}zero`) && ee.push(`${this.options.pluralSeparator}zero`), ee.forEach(Z => {
                  V([W], s + Z, n[`defaultValue${Z}`] || T);
                });
              }) : V(L, s, T));
            }
            f = this.extendTranslation(f, t, n, h, o), _ && f === s && this.options.appendNamespaceToMissingKey && (f = `${l}${u}${s}`), (_ || R) && this.options.parseMissingKeyHandler && (f = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${l}${u}${s}` : s, R ? f : void 0, n));
          }
          return i ? (h.res = f, h.usedParams = this.getUsedParamsDetails(n), h) : f;
        }
        extendTranslation(t, r, o, n, i) {
          if (this.i18nFormat?.parse) t = this.i18nFormat.parse(t, {
            ...this.options.interpolation.defaultVariables,
            ...o
          }, o.lng || this.language || n.usedLng, n.usedNS, n.usedKey, {
            resolved: n
          });else if (!o.skipInterpolation) {
            o.interpolation && this.interpolator.init({
              ...o,
              interpolation: {
                ...this.options.interpolation,
                ...o.interpolation
              }
            });
            const m = qe(t) && (o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let l;
            if (m) {
              const d = t.match(this.interpolator.nestingRegexp);
              l = d && d.length;
            }
            let u = o.replace && !qe(o.replace) ? o.replace : o;
            if (this.options.interpolation.defaultVariables && (u = {
              ...this.options.interpolation.defaultVariables,
              ...u
            }), t = this.interpolator.interpolate(t, u, o.lng || this.language || n.usedLng, o), m) {
              const d = t.match(this.interpolator.nestingRegexp),
                p = d && d.length;
              l < p && (o.nest = !1);
            }
            !o.lng && n && n.res && (o.lng = this.language || n.usedLng), o.nest !== !1 && (t = this.interpolator.nest(t, (...d) => i?.[0] === d[0] && !o.context ? (this.logger.warn(`It seems you are nesting recursively key: ${d[0]} in key: ${r[0]}`), null) : this.translate(...d, r), o)), o.interpolation && this.interpolator.reset();
          }
          const c = o.postProcess || this.options.postProcess,
            s = qe(c) ? [c] : c;
          return t != null && s?.length && o.applyPostProcessor !== !1 && (t = Wx.handle(s, t, r, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: {
              ...n,
              usedParams: this.getUsedParamsDetails(o)
            },
            ...o
          } : o, this)), t;
        }
        resolve(t, r = {}) {
          let o, n, i, c, s;
          return qe(t) && (t = [t]), Array.isArray(t) && (t = t.map(m => typeof m == "function" ? Ka(m, {
            ...this.options,
            ...r
          }) : m)), t.forEach(m => {
            if (this.isValidLookup(o)) return;
            const l = this.extractFromKey(m, r),
              u = l.key;
            n = u;
            let d = l.namespaces;
            this.options.fallbackNS && (d = d.concat(this.options.fallbackNS));
            const p = r.count !== void 0 && !qe(r.count),
              h = p && !r.ordinal && r.count === 0,
              f = r.context !== void 0 && (qe(r.context) || typeof r.context == "number") && r.context !== "",
              g = r.lngs ? r.lngs : this.languageUtils.toResolveHierarchy(r.lng || this.language, r.fallbackLng);
            d.forEach(x => {
              this.isValidLookup(o) || (s = x, !this.checkedLoadedFor[`${g[0]}-${x}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(s) && (this.checkedLoadedFor[`${g[0]}-${x}`] = !0, this.logger.warn(`key "${n}" for languages "${g.join(", ")}" won't get resolved as namespace "${s}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), g.forEach(v => {
                if (this.isValidLookup(o)) return;
                c = v;
                const w = [u];
                if (this.i18nFormat?.addLookupKeys) this.i18nFormat.addLookupKeys(w, u, v, x, r);else {
                  let b;
                  p && (b = this.pluralResolver.getSuffix(v, r.count, r));
                  const C = `${this.options.pluralSeparator}zero`,
                    I = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                  if (p && (r.ordinal && b.startsWith(I) && w.push(u + b.replace(I, this.options.pluralSeparator)), w.push(u + b), h && w.push(u + C)), f) {
                    const E = `${u}${this.options.contextSeparator || "_"}${r.context}`;
                    w.push(E), p && (r.ordinal && b.startsWith(I) && w.push(E + b.replace(I, this.options.pluralSeparator)), w.push(E + b), h && w.push(E + C));
                  }
                }
                let y;
                for (; y = w.pop();) this.isValidLookup(o) || (i = y, o = this.getResource(v, x, y, r));
              }));
            });
          }), {
            res: o,
            usedKey: n,
            exactUsedKey: i,
            usedLng: c,
            usedNS: s
          };
        }
        isValidLookup(t) {
          return t !== void 0 && !(!this.options.returnNull && t === null) && !(!this.options.returnEmptyString && t === "");
        }
        getResource(t, r, o, n = {}) {
          return this.i18nFormat?.getResource ? this.i18nFormat.getResource(t, r, o, n) : this.resourceStore.getResource(t, r, o, n);
        }
        getUsedParamsDetails(t = {}) {
          const r = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"],
            o = t.replace && !qe(t.replace);
          let n = o ? t.replace : t;
          if (o && typeof t.count < "u" && (n = {
            ...n,
            count: t.count
          }), this.options.interpolation.defaultVariables && (n = {
            ...this.options.interpolation.defaultVariables,
            ...n
          }), !o) {
            n = {
              ...n
            };
            for (const i of r) delete n[i];
          }
          return n;
        }
        static hasDefaultValue(t) {
          const r = "defaultValue";
          for (const o in t) if (Object.prototype.hasOwnProperty.call(t, o) && o.startsWith(r) && t[o] !== void 0) return !0;
          return !1;
        }
      }, Xx = class {
        static {
          a(this, "LanguageUtil");
        }
        constructor(e) {
          this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = sn.create("languageUtils"), this.resolveHierarchyCache = {};
        }
        clearCache() {
          this.resolveHierarchyCache = {};
        }
        getScriptPartFromCode(e) {
          if (e = Vc(e), !e || !e.includes("-")) return null;
          const t = e.split("-");
          return t.length === 2 || (t.pop(), t[t.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(t.join("-"));
        }
        getLanguagePartFromCode(e) {
          if (e = Vc(e), !e || !e.includes("-")) return e;
          const t = e.split("-");
          return this.formatLanguageCode(t[0]);
        }
        formatLanguageCode(e) {
          if (qe(e) && e.includes("-")) {
            let t;
            try {
              t = Intl.getCanonicalLocales(e)[0];
            } catch {}
            return t && this.options.lowerCaseLng && (t = t.toLowerCase()), t || (this.options.lowerCaseLng ? e.toLowerCase() : e);
          }
          return this.options.cleanCode || this.options.lowerCaseLng ? e.toLowerCase() : e;
        }
        isSupportedCode(e) {
          return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (e = this.getLanguagePartFromCode(e)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.includes(e);
        }
        getBestMatchFromCodes(e) {
          if (!e) return null;
          let t;
          return e.forEach(r => {
            if (t) return;
            const o = this.formatLanguageCode(r);
            (!this.options.supportedLngs || this.isSupportedCode(o)) && (t = o);
          }), !t && this.options.supportedLngs && e.forEach(r => {
            if (t) return;
            const o = this.getScriptPartFromCode(r);
            if (this.isSupportedCode(o)) return t = o;
            const n = this.getLanguagePartFromCode(r);
            if (this.isSupportedCode(n)) return t = n;
            t = this.options.supportedLngs.find(i => i === n ? !0 : !i.includes("-") && !n.includes("-") ? !1 : !!(i.includes("-") && !n.includes("-") && i.slice(0, i.indexOf("-")) === n || i.startsWith(n) && n.length > 1));
          }), t || (t = this.getFallbackCodes(this.options.fallbackLng)[0]), t;
        }
        getFallbackCodes(e, t) {
          if (!e) return [];
          if (typeof e == "function" && (e = e(t)), qe(e) && (e = [e]), Array.isArray(e)) return e;
          if (!t) return e.default || [];
          let r = e[t];
          return r || (r = e[this.getScriptPartFromCode(t)]), r || (r = e[this.formatLanguageCode(t)]), r || (r = e[this.getLanguagePartFromCode(t)]), r || (r = e.default), r || [];
        }
        toResolveHierarchy(e, t) {
          const r = this.options.fallbackLng,
            o = Array.isArray(r) ? r.join("|") : r;
          o !== this._cachedFallbackLng && (this.resolveHierarchyCache = {}, this._cachedFallbackLng = o);
          const n = t === void 0 || t === !1 || qe(t),
            i = t === void 0 && typeof this.options.fallbackLng == "function",
            c = qe(e) && n && !i;
          let s = null;
          if (c) {
            let d;
            t === void 0 ? d = "undefined" : t === !1 ? d = "boolean:false" : d = `string:${t}`, s = `${e.length}:${e}|${d}`;
          }
          if (s !== null) {
            const d = this.resolveHierarchyCache[s];
            if (d !== void 0) return d.slice();
          }
          const m = this.getFallbackCodes((t === !1 ? [] : t) || this.options.fallbackLng || [], e),
            l = [],
            u = a(d => {
              d && (this.isSupportedCode(d) ? l.push(d) : this.logger.warn(`rejecting language code not found in supportedLngs: ${d}`));
            }, "addCode");
          return qe(e) && (e.includes("-") || e.includes("_")) ? (this.options.load !== "languageOnly" && u(this.formatLanguageCode(e)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && u(this.getScriptPartFromCode(e)), this.options.load !== "currentOnly" && u(this.getLanguagePartFromCode(e))) : qe(e) && u(this.formatLanguageCode(e)), m.forEach(d => {
            l.includes(d) || u(this.formatLanguageCode(d));
          }), s !== null ? (this.resolveHierarchyCache[s] = l, l.slice()) : l;
        }
      }, qx = {
        zero: 0,
        one: 1,
        two: 2,
        few: 3,
        many: 4,
        other: 5
      }, Zx = {
        select: a(e => e === 1 ? "one" : "other", "select"),
        resolvedOptions: a(() => ({
          pluralCategories: ["one", "other"]
        }), "resolvedOptions")
      }, vT = class {
        static {
          a(this, "PluralResolver");
        }
        constructor(e, t = {}) {
          this.languageUtils = e, this.options = t, this.logger = sn.create("pluralResolver"), this.pluralRulesCache = {};
        }
        clearCache() {
          this.pluralRulesCache = {};
        }
        getRule(e, t = {}) {
          const r = Vc(e === "dev" ? "en" : e),
            o = t.ordinal ? "ordinal" : "cardinal",
            n = JSON.stringify({
              cleanedCode: r,
              type: o
            });
          if (n in this.pluralRulesCache) return this.pluralRulesCache[n];
          let i;
          try {
            i = new Intl.PluralRules(r, {
              type: o
            });
          } catch {
            if (typeof Intl > "u") return this.logger.error("No Intl support, please use an Intl polyfill!"), Zx;
            if (!e.match(/-|_/)) return Zx;
            const s = this.languageUtils.getLanguagePartFromCode(e);
            i = this.getRule(s, t);
          }
          return this.pluralRulesCache[n] = i, i;
        }
        needsPlural(e, t = {}) {
          let r = this.getRule(e, t);
          return r || (r = this.getRule("dev", t)), r?.resolvedOptions().pluralCategories.length > 1;
        }
        getPluralFormsOfKey(e, t, r = {}) {
          return this.getSuffixes(e, r).map(o => `${t}${o}`);
        }
        getSuffixes(e, t = {}) {
          let r = this.getRule(e, t);
          return r || (r = this.getRule("dev", t)), r ? r.resolvedOptions().pluralCategories.sort((o, n) => qx[o] - qx[n]).map(o => `${this.options.prepend}${t.ordinal ? `ordinal${this.options.prepend}` : ""}${o}`) : [];
        }
        getSuffix(e, t, r = {}) {
          const o = this.getRule(e, r);
          return o ? `${this.options.prepend}${r.ordinal ? `ordinal${this.options.prepend}` : ""}${o.select(t)}` : (this.logger.warn(`no plural rule found for: ${e}`), this.getSuffix("dev", t, r));
        }
      }, Qx = a((e, t, r, o = ".", n = !0) => {
        let i = mT(e, t, r);
        return !i && n && qe(r) && (i = ed(e, r, o), i === void 0 && (i = ed(t, r, o))), i;
      }, "deepFindWithDefaults"), Jx = a(e => e.replace(/\$/g, "$$$$"), "regexSafe")