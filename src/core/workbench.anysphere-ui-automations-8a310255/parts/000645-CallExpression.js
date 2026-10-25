i(r3r, "clone"), i(qMe, "doClone"), i(i3r, "cloneArray"), i(a3r, "cloneObj"), i(PDt, "mergeObjects"), i(jDt, "basename"), GMe = /\$(\d+)|\${(\d+):\/(downcase|upcase)}/g, jhe = (ZDt = class {
        static hasCaptures(r) {
          return r === null ? !1 : (GMe.lastIndex = 0, GMe.test(r));
        }
        static replaceCaptures(r, e, a) {
          return r.replace(GMe, (s, l, u, p) => {
            let m = a[parseInt(l || u, 10)];
            if (m) {
              let b = e.substring(m.start, m.end);
              for (; b[0] === ".";) b = b.substring(1);
              switch (p) {
                case "downcase":
                  return b.toLowerCase();
                case "upcase":
                  return b.toUpperCase();
                default:
                  return b;
              }
            } else return s;
          });
        }
      }, i(ZDt, "RegexSource"), ZDt), i(LDt, "strcmp"), i(DDt, "strArrCmp"), i(FDt, "isValidHexColor"), i(ODt, "escapeRegExpCharacters"), XDt = (KDt = class {
        constructor(r) {
          Ye(this, "cache", new Map()), this.fn = r;
        }
        get(r) {
          if (this.cache.has(r)) return this.cache.get(r);
          const e = this.fn(r);
          return this.cache.set(r, e), e;
        }
      }, i(KDt, "CachedFn"), KDt), Lhe = (YDt = class {
        constructor(r, e, a) {
          Ye(this, "_cachedMatchRoot", new XDt(s => this._root.match(s))), this._colorMap = r, this._defaults = e, this._root = a;
        }
        static createFromRawTheme(r, e) {
          return this.createFromParsedTheme(c3r(r), e);
        }
        static createFromParsedTheme(r, e) {
          return l3r(r, e);
        }
        getColorMap() {
          return this._colorMap.getColorMap();
        }
        getDefaults() {
          return this._defaults;
        }
        match(r) {
          if (r === null) return this._defaults;
          const e = r.scopeName,
            s = this._cachedMatchRoot.get(e).find(l => o3r(r.parent, l.parentScopes));
          return s ? new QDt(s.fontStyle, s.foreground, s.background) : null;
        }
      }, i(YDt, "Theme"), YDt), WMe = (KJ = class {
        constructor(r, e) {
          this.parent = r, this.scopeName = e;
        }
        static push(r, e) {
          for (const a of e) r = new KJ(r, a);
          return r;
        }
        static from(...r) {
          let e = null;
          for (let a = 0; a < r.length; a++) e = new KJ(e, r[a]);
          return e;
        }
        push(r) {
          return new KJ(this, r);
        }
        getSegments() {
          let r = this;
          const e = [];
          for (; r;) e.push(r.scopeName), r = r.parent;
          return e.reverse(), e;
        }
        toString() {
          return this.getSegments().join(" ");
        }
        extends(r) {
          return this === r ? !0 : this.parent === null ? !1 : this.parent.extends(r);
        }
        getExtensionIfDefined(r) {
          const e = [];
          let a = this;
          for (; a && a !== r;) e.push(a.scopeName), a = a.parent;
          return a === r ? e.reverse() : void 0;
        }
      }, i(KJ, "_ScopeStack"), KJ), i(o3r, "_scopePathMatchesParentScopes"), i(s3r, "_matchesScope"), QDt = (JDt = class {
        constructor(r, e, a) {
          this.fontStyle = r, this.foregroundId = e, this.backgroundId = a;
        }
      }, i(JDt, "StyleAttributes"), JDt), i(c3r, "parseTheme"), w3r = (eFt = class {
        constructor(r, e, a, s, l, u) {
          this.scope = r, this.parentScopes = e, this.index = a, this.fontStyle = s, this.foreground = l, this.background = u;
        }
      }, i(eFt, "ParsedThemeRule"), eFt), T0 = (r => (r[r.NotSet = -1] = "NotSet", r[r.None = 0] = "None", r[r.Italic = 1] = "Italic", r[r.Bold = 2] = "Bold", r[r.Underline = 4] = "Underline", r[r.Strikethrough = 8] = "Strikethrough", r))(T0 || {}), i(l3r, "resolveParsedThemeRules"), _3r = (tFt = class {
        constructor(r) {
          if (Ye(this, "_isFrozen"), Ye(this, "_lastColorId"), Ye(this, "_id2color"), Ye(this, "_color2id"), this._lastColorId = 0, this._id2color = [], this._color2id = Object.create(null), Array.isArray(r)) {
            this._isFrozen = !0;
            for (let e = 0, a = r.length; e < a; e++) this._color2id[r[e]] = e, this._id2color[e] = r[e];
          } else this._isFrozen = !1;
        }
        getId(r) {
          if (r === null) return 0;
          r = r.toUpperCase();
          let e = this._color2id[r];
          if (e) return e;
          if (this._isFrozen) throw new Error(`Missing color in color map - ${r}`);
          return e = ++this._lastColorId, this._color2id[r] = e, this._id2color[e] = r, e;
        }
        getColorMap() {
          return this._id2color.slice(0);
        }
      }, i(tFt, "ColorMap"), tFt), v3r = Object.freeze([]), VMe = (HMe = class {
        constructor(r, e, a, s, l) {
          Ye(this, "scopeDepth"), Ye(this, "parentScopes"), Ye(this, "fontStyle"), Ye(this, "foreground"), Ye(this, "background"), this.scopeDepth = r, this.parentScopes = e || v3r, this.fontStyle = a, this.foreground = s, this.background = l;
        }
        clone() {
          return new HMe(this.scopeDepth, this.parentScopes, this.fontStyle, this.foreground, this.background);
        }
        static cloneArr(r) {
          let e = [];
          for (let a = 0, s = r.length; a < s; a++) e[a] = r[a].clone();
          return e;
        }
        acceptOverwrite(r, e, a, s) {
          this.scopeDepth > r ? console.log("how did this happen?") : this.scopeDepth = r, e !== -1 && (this.fontStyle = e), a !== 0 && (this.foreground = a), s !== 0 && (this.background = s);
        }
      }, i(HMe, "_ThemeTrieElementRule"), HMe), k3r = (Dhe = class {
        constructor(r, e = [], a = {}) {
          Ye(this, "_rulesWithParentScopes"), this._mainRule = r, this._children = a, this._rulesWithParentScopes = e;
        }
        static _cmpBySpecificity(r, e) {
          if (r.scopeDepth !== e.scopeDepth) return e.scopeDepth - r.scopeDepth;
          let a = 0,
            s = 0;
          for (; r.parentScopes[a] === ">" && a++, e.parentScopes[s] === ">" && s++, !(a >= r.parentScopes.length || s >= e.parentScopes.length);) {
            const l = e.parentScopes[s].length - r.parentScopes[a].length;
            if (l !== 0) return l;
            a++, s++;
          }
          return e.parentScopes.length - r.parentScopes.length;
        }
        match(r) {
          if (r !== "") {
            let a = r.indexOf("."),
              s,
              l;
            if (a === -1 ? (s = r, l = "") : (s = r.substring(0, a), l = r.substring(a + 1)), this._children.hasOwnProperty(s)) return this._children[s].match(l);
          }
          const e = this._rulesWithParentScopes.concat(this._mainRule);
          return e.sort(Dhe._cmpBySpecificity), e;
        }
        insert(r, e, a, s, l, u) {
          if (e === "") {
            this._doInsertHere(r, a, s, l, u);
            return;
          }
          let p = e.indexOf("."),
            m,
            b;
          p === -1 ? (m = e, b = "") : (m = e.substring(0, p), b = e.substring(p + 1));
          let g;
          this._children.hasOwnProperty(m) ? g = this._children[m] : (g = new Dhe(this._mainRule.clone(), VMe.cloneArr(this._rulesWithParentScopes)), this._children[m] = g), g.insert(r + 1, b, a, s, l, u);
        }
        _doInsertHere(r, e, a, s, l) {
          if (e === null) {
            this._mainRule.acceptOverwrite(r, a, s, l);
            return;
          }
          for (let u = 0, p = this._rulesWithParentScopes.length; u < p; u++) {
            let m = this._rulesWithParentScopes[u];
            if (DDt(m.parentScopes, e) === 0) {
              m.acceptOverwrite(r, a, s, l);
              return;
            }
          }
          a === -1 && (a = this._mainRule.fontStyle), s === 0 && (s = this._mainRule.foreground), l === 0 && (l = this._mainRule.background), this._rulesWithParentScopes.push(new VMe(r, e, a, s, l));
        }
      }, i(Dhe, "_ThemeTrieElement"), Dhe), KB = (av = class {
        static toBinaryStr(r) {
          return r.toString(2).padStart(32, "0");
        }
        static print(r) {
          const e = av.getLanguageId(r),
            a = av.getTokenType(r),
            s = av.getFontStyle(r),
            l = av.getForeground(r),
            u = av.getBackground(r);
          console.log({
            languageId: e,
            tokenType: a,
            fontStyle: s,
            foreground: l,
            background: u
          });
        }
        static getLanguageId(r) {
          return (r & 255) >>> 0;
        }
        static getTokenType(r) {
          return (r & 768) >>> 8;
        }
        static containsBalancedBrackets(r) {
          return (r & 1024) !== 0;
        }
        static getFontStyle(r) {
          return (r & 30720) >>> 11;
        }
        static getForeground(r) {
          return (r & 16744448) >>> 15;
        }
        static getBackground(r) {
          return (r & 4278190080) >>> 24;
        }
        static set(r, e, a, s, l, u, p) {
          let m = av.getLanguageId(r),
            b = av.getTokenType(r),
            g = av.containsBalancedBrackets(r) ? 1 : 0,
            _ = av.getFontStyle(r),
            k = av.getForeground(r),
            x = av.getBackground(r);
          return e !== 0 && (m = e), a !== 8 && (b = a), s !== null && (g = s ? 1 : 0), l !== -1 && (_ = l), u !== 0 && (k = u), p !== 0 && (x = p), (m << 0 | b << 8 | g << 10 | _ << 11 | k << 15 | x << 24) >>> 0;
        }
      }, i(av, "_EncodedTokenMetadata"), av), i(d9i, "toOptionalTokenType"), i(p9i, "fromOptionalTokenType"), i(Nhe, "createMatchers"), i(zDt, "isIdentifier"), i(u3r, "newTokenizer"), i(BDt, "disposeOnigString"), XJ = (nFt = class {
        constructor(r) {
          this.scopeName = r;
        }
        toKey() {
          return this.scopeName;
        }
      }, i(nFt, "TopLevelRuleReference"), nFt), x3r = (rFt = class {
        constructor(r, e) {
          this.scopeName = r, this.ruleName = e;
        }
        toKey() {
          return `${this.scopeName}#${this.ruleName}`;
        }
      }, i(rFt, "TopLevelRepositoryRuleReference"), rFt), C3r = (iFt = class {
        constructor() {
          Ye(this, "_references", []), Ye(this, "_seenReferenceKeys", new Set()), Ye(this, "visitedRule", new Set());
        }
        get references() {
          return this._references;
        }
        add(r) {
          const e = r.toKey();
          this._seenReferenceKeys.has(e) || (this._seenReferenceKeys.add(e), this._references.push(r));
        }
      }, i(iFt, "ExternalReferenceCollector"), iFt), S3r = (aFt = class {
        constructor(r, e) {
          Ye(this, "seenFullScopeRequests", new Set()), Ye(this, "seenPartialScopeRequests", new Set()), Ye(this, "Q"), this.repo = r, this.initialScopeName = e, this.seenFullScopeRequests.add(this.initialScopeName), this.Q = [new XJ(this.initialScopeName)];
        }
        processQueue() {
          const r = this.Q;
          this.Q = [];
          const e = new C3r();
          for (const a of r) d3r(a, this.initialScopeName, this.repo, e);
          for (const a of e.references) if (a instanceof XJ) {
            if (this.seenFullScopeRequests.has(a.scopeName)) continue;
            this.seenFullScopeRequests.add(a.scopeName), this.Q.push(a);
          } else {
            if (this.seenFullScopeRequests.has(a.scopeName) || this.seenPartialScopeRequests.has(a.toKey())) continue;
            this.seenPartialScopeRequests.add(a.toKey()), this.Q.push(a);
          }
        }
      }, i(aFt, "ScopeDependencyProcessor"), aFt), i(d3r, "collectReferencesOfReference"), i(UMe, "collectExternalReferencesInTopLevelRepositoryRule"), i(Rhe, "collectExternalReferencesInTopLevelRule"), i(Mhe, "collectExternalReferencesInRules"), E3r = (oFt = class {
        constructor() {
          Ye(this, "kind", 0);
        }
      }, i(oFt, "BaseReference"), oFt), A3r = (sFt = class {
        constructor() {
          Ye(this, "kind", 1);
        }
      }, i(sFt, "SelfReference"), sFt), T3r = (cFt = class {
        constructor(r) {
          Ye(this, "kind", 2), this.ruleName = r;
        }
      }, i(cFt, "RelativeReference"), cFt), $3r = (lFt = class {
        constructor(r) {
          Ye(this, "kind", 3), this.scopeName = r;
        }
      }, i(lFt, "TopLevelReference"), lFt), I3r = (uFt = class {
        constructor(r, e) {
          Ye(this, "kind", 4), this.scopeName = r, this.ruleName = e;
        }
      }, i(uFt, "TopLevelRepositoryReference"), uFt), i(qDt, "parseInclude"), N3r = /\\(\d+)/, dFt = /\\(\d+)/g, h9i = Symbol("RuleId"), R3r = -1, pFt = -2, i(m9i, "ruleIdFromNumber"), i(f9i, "ruleIdToNumber"), YJ = (mFt = class {
        constructor(r, e, a, s) {
          Ye(this, "$location"), Ye(this, "id"), Ye(this, "_nameIsCapturing"), Ye(this, "_name"), Ye(this, "_contentNameIsCapturing"), Ye(this, "_contentName"), this.$location = r, this.id = e, this._name = a || null, this._nameIsCapturing = jhe.hasCaptures(this._name), this._contentName = s || null, this._contentNameIsCapturing = jhe.hasCaptures(this._contentName);
        }
        get debugName() {
          const r = this.$location ? `${jDt(this.$location.filename)}:${this.$location.line}` : "unknown";
          return `${this.constructor.name}#${this.id} @ ${r}`;
        }
        getName(r, e) {
          return !this._nameIsCapturing || this._name === null || r === null || e === null ? this._name : jhe.replaceCaptures(this._name, r, e);
        }
        getContentName(r, e) {
          return !this._contentNameIsCapturing || this._contentName === null ? this._contentName : jhe.replaceCaptures(this._contentName, r, e);
        }
      }, i(mFt, "Rule"), mFt), M3r = (fFt = class extends YJ {
        constructor(r, e, a, s, l) {
          super(r, e, a, s), Ye(this, "retokenizeCapturedWithRuleId"), this.retokenizeCapturedWithRuleId = l;
        }
        dispose() {}
        collectPatterns(r, e) {
          throw new Error("Not supported!");
        }
        compile(r, e) {
          throw new Error("Not supported!");
        }
        compileAG(r, e, a, s) {
          throw new Error("Not supported!");
        }
      }, i(fFt, "CaptureRule"), fFt), P3r = (hFt = class extends YJ {
        constructor(r, e, a, s, l) {
          super(r, e, a, null), Ye(this, "_match"), Ye(this, "captures"), Ye(this, "_cachedCompiledPatterns"), this._match = new JJ(s, this.id), this.captures = l, this._cachedCompiledPatterns = null;
        }
        dispose() {
          this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
        }
        get debugMatchRegExp() {
          return `${this._match.source}`;
        }
        collectPatterns(r, e) {
          e.push(this._match);
        }
        compile(r, e) {
          return this._getCachedCompiledPatterns(r).compile(r);
        }
        compileAG(r, e, a, s) {
          return this._getCachedCompiledPatterns(r).compileAG(r, a, s);
        }
        _getCachedCompiledPatterns(r) {
          return this._cachedCompiledPatterns || (this._cachedCompiledPatterns = new QJ(), this.collectPatterns(r, this._cachedCompiledPatterns)), this._cachedCompiledPatterns;
        }
      }, i(hFt, "MatchRule"), hFt), bFt = (gFt = class extends YJ {
        constructor(r, e, a, s, l) {
          super(r, e, a, s), Ye(this, "hasMissingPatterns"), Ye(this, "patterns"), Ye(this, "_cachedCompiledPatterns"), this.patterns = l.patterns, this.hasMissingPatterns = l.hasMissingPatterns, this._cachedCompiledPatterns = null;
        }
        dispose() {
          this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
        }
        collectPatterns(r, e) {
          for (const a of this.patterns) r.getRule(a).collectPatterns(r, e);
        }
        compile(r, e) {
          return this._getCachedCompiledPatterns(r).compile(r);
        }
        compileAG(r, e, a, s) {
          return this._getCachedCompiledPatterns(r).compileAG(r, a, s);
        }
        _getCachedCompiledPatterns(r) {
          return this._cachedCompiledPatterns || (this._cachedCompiledPatterns = new QJ(), this.collectPatterns(r, this._cachedCompiledPatterns)), this._cachedCompiledPatterns;
        }
      }, i(gFt, "IncludeOnlyRule"), gFt), ZMe = (yFt = class extends YJ {
        constructor(r, e, a, s, l, u, p, m, b, g) {
          super(r, e, a, s), Ye(this, "_begin"), Ye(this, "beginCaptures"), Ye(this, "_end"), Ye(this, "endHasBackReferences"), Ye(this, "endCaptures"), Ye(this, "applyEndPatternLast"), Ye(this, "hasMissingPatterns"), Ye(this, "patterns"), Ye(this, "_cachedCompiledPatterns"), this._begin = new JJ(l, this.id), this.beginCaptures = u, this._end = new JJ(p || "\uFFFF", -1), this.endHasBackReferences = this._end.hasBackReferences, this.endCaptures = m, this.applyEndPatternLast = b || !1, this.patterns = g.patterns, this.hasMissingPatterns = g.hasMissingPatterns, this._cachedCompiledPatterns = null;
        }
        dispose() {
          this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
        }
        get debugBeginRegExp() {
          return `${this._begin.source}`;
        }
        get debugEndRegExp() {
          return `${this._end.source}`;
        }
        getEndWithResolvedBackReferences(r, e) {
          return this._end.resolveBackReferences(r, e);
        }
        collectPatterns(r, e) {
          e.push(this._begin);
        }
        compile(r, e) {
          return this._getCachedCompiledPatterns(r, e).compile(r);
        }
        compileAG(r, e, a, s) {
          return this._getCachedCompiledPatterns(r, e).compileAG(r, a, s);
        }
        _getCachedCompiledPatterns(r, e) {
          if (!this._cachedCompiledPatterns) {
            this._cachedCompiledPatterns = new QJ();
            for (const a of this.patterns) r.getRule(a).collectPatterns(r, this._cachedCompiledPatterns);
            this.applyEndPatternLast ? this._cachedCompiledPatterns.push(this._end.hasBackReferences ? this._end.clone() : this._end) : this._cachedCompiledPatterns.unshift(this._end.hasBackReferences ? this._end.clone() : this._end);
          }
          return this._end.hasBackReferences && (this.applyEndPatternLast ? this._cachedCompiledPatterns.setSource(this._cachedCompiledPatterns.length() - 1, e) : this._cachedCompiledPatterns.setSource(0, e)), this._cachedCompiledPatterns;
        }
      }, i(yFt, "BeginEndRule"), yFt), Fhe = (wFt = class extends YJ {
        constructor(r, e, a, s, l, u, p, m, b) {
          super(r, e, a, s), Ye(this, "_begin"), Ye(this, "beginCaptures"), Ye(this, "whileCaptures"), Ye(this, "_while"), Ye(this, "whileHasBackReferences"), Ye(this, "hasMissingPatterns"), Ye(this, "patterns"), Ye(this, "_cachedCompiledPatterns"), Ye(this, "_cachedCompiledWhilePatterns"), this._begin = new JJ(l, this.id), this.beginCaptures = u, this.whileCaptures = m, this._while = new JJ(p, pFt), this.whileHasBackReferences = this._while.hasBackReferences, this.patterns = b.patterns, this.hasMissingPatterns = b.hasMissingPatterns, this._cachedCompiledPatterns = null, this._cachedCompiledWhilePatterns = null;
        }
        dispose() {
          this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null), this._cachedCompiledWhilePatterns && (this._cachedCompiledWhilePatterns.dispose(), this._cachedCompiledWhilePatterns = null);
        }
        get debugBeginRegExp() {
          return `${this._begin.source}`;
        }
        get debugWhileRegExp() {
          return `${this._while.source}`;
        }
        getWhileWithResolvedBackReferences(r, e) {
          return this._while.resolveBackReferences(r, e);
        }
        collectPatterns(r, e) {
          e.push(this._begin);
        }
        compile(r, e) {
          return this._getCachedCompiledPatterns(r).compile(r);
        }
        compileAG(r, e, a, s) {
          return this._getCachedCompiledPatterns(r).compileAG(r, a, s);
        }
        _getCachedCompiledPatterns(r) {
          if (!this._cachedCompiledPatterns) {
            this._cachedCompiledPatterns = new QJ();
            for (const e of this.patterns) r.getRule(e).collectPatterns(r, this._cachedCompiledPatterns);
          }
          return this._cachedCompiledPatterns;
        }
        compileWhile(r, e) {
          return this._getCachedCompiledWhilePatterns(r, e).compile(r);
        }
        compileWhileAG(r, e, a, s) {
          return this._getCachedCompiledWhilePatterns(r, e).compileAG(r, a, s);
        }
        _getCachedCompiledWhilePatterns(r, e) {
          return this._cachedCompiledWhilePatterns || (this._cachedCompiledWhilePatterns = new QJ(), this._cachedCompiledWhilePatterns.push(this._while.hasBackReferences ? this._while.clone() : this._while)), this._while.hasBackReferences && this._cachedCompiledWhilePatterns.setSource(0, e || "\uFFFF"), this._cachedCompiledWhilePatterns;
        }
      }, i(wFt, "BeginWhileRule"), wFt), _Ft = (k1 = class {
        static createCaptureRule(r, e, a, s, l) {
          return r.registerRule(u => new M3r(e, u, a, s, l));
        }
        static getCompiledRuleId(r, e, a) {
          return r.id || e.registerRule(s => {
            if (r.id = s, r.match) return new P3r(r.$vscodeTextmateLocation, r.id, r.name, r.match, k1._compileCaptures(r.captures, e, a));
            if (typeof r.begin > "u") {
              r.repository && (a = PDt({}, a, r.repository));
              let l = r.patterns;
              return typeof l > "u" && r.include && (l = [{
                include: r.include
              }]), new bFt(r.$vscodeTextmateLocation, r.id, r.name, r.contentName, k1._compilePatterns(l, e, a));
            }
            return r.while ? new Fhe(r.$vscodeTextmateLocation, r.id, r.name, r.contentName, r.begin, k1._compileCaptures(r.beginCaptures || r.captures, e, a), r.while, k1._compileCaptures(r.whileCaptures || r.captures, e, a), k1._compilePatterns(r.patterns, e, a)) : new ZMe(r.$vscodeTextmateLocation, r.id, r.name, r.contentName, r.begin, k1._compileCaptures(r.beginCaptures || r.captures, e, a), r.end, k1._compileCaptures(r.endCaptures || r.captures, e, a), r.applyEndPatternLast, k1._compilePatterns(r.patterns, e, a));
          }), r.id;
        }
        static _compileCaptures(r, e, a) {
          let s = [];
          if (r) {
            let l = 0;
            for (const u in r) {
              if (u === "$vscodeTextmateLocation") continue;
              const p = parseInt(u, 10);
              p > l && (l = p);
            }
            for (let u = 0; u <= l; u++) s[u] = null;
            for (const u in r) {
              if (u === "$vscodeTextmateLocation") continue;
              const p = parseInt(u, 10);
              let m = 0;
              r[u].patterns && (m = k1.getCompiledRuleId(r[u], e, a)), s[p] = k1.createCaptureRule(e, r[u].$vscodeTextmateLocation, r[u].name, r[u].contentName, m);
            }
          }
          return s;
        }
        static _compilePatterns(r, e, a) {
          let s = [];
          if (r) for (let l = 0, u = r.length; l < u; l++) {
            const p = r[l];
            let m = -1;
            if (p.include) {
              const b = qDt(p.include);
              switch (b.kind) {
                case 0:
                case 1:
                  m = k1.getCompiledRuleId(a[p.include], e, a);
                  break;
                case 2:
                  let g = a[b.ruleName];
                  g && (m = k1.getCompiledRuleId(g, e, a));
                  break;
                case 3:
                case 4:
                  const _ = b.scopeName,
                    k = b.kind === 4 ? b.ruleName : null,
                    x = e.getExternalGrammar(_, a);
                  if (x) if (k) {
                    let C = x.repository[k];
                    C && (m = k1.getCompiledRuleId(C, e, x.repository));
                  } else m = k1.getCompiledRuleId(x.repository.$self, e, x.repository);
                  break;
              }
            } else m = k1.getCompiledRuleId(p, e, a);
            if (m !== -1) {
              const b = e.getRule(m);
              let g = !1;
              if ((b instanceof bFt || b instanceof ZMe || b instanceof Fhe) && b.hasMissingPatterns && b.patterns.length === 0 && (g = !0), g) continue;
              s.push(m);
            }
          }
          return {
            patterns: s,
            hasMissingPatterns: (r ? r.length : 0) !== s.length
          };
        }
      }, i(k1, "_RuleFactory"), k1), JJ = (KMe = class {
        constructor(r, e) {
          if (Ye(this, "source"), Ye(this, "ruleId"), Ye(this, "hasAnchor"), Ye(this, "hasBackReferences"), Ye(this, "_anchorCache"), r && typeof r == "string") {
            const a = r.length;
            let s = 0,
              l = [],
              u = !1;
            for (let p = 0; p < a; p++) if (r.charAt(p) === "\\" && p + 1 < a) {
              const b = r.charAt(p + 1);
              b === "z" ? (l.push(r.substring(s, p)), l.push("$(?!\\n)(?<!\\n)"), s = p + 2) : (b === "A" || b === "G") && (u = !0), p++;
            }
            this.hasAnchor = u, s === 0 ? this.source = r : (l.push(r.substring(s, a)), this.source = l.join(""));
          } else this.hasAnchor = !1, this.source = r;
          this.hasAnchor ? this._anchorCache = this._buildAnchorCache() : this._anchorCache = null, this.ruleId = e, typeof this.source == "string" ? this.hasBackReferences = N3r.test(this.source) : this.hasBackReferences = !1;
        }
        clone() {
          return new KMe(this.source, this.ruleId);
        }
        setSource(r) {
          this.source !== r && (this.source = r, this.hasAnchor && (this._anchorCache = this._buildAnchorCache()));
        }
        resolveBackReferences(r, e) {
          if (typeof this.source != "string") throw new Error("This method should only be called if the source is a string");
          let a = e.map(s => r.substring(s.start, s.end));
          return dFt.lastIndex = 0, this.source.replace(dFt, (s, l) => ODt(a[parseInt(l, 10)] || ""));
        }
        _buildAnchorCache() {
          if (typeof this.source != "string") throw new Error("This method should only be called if the source is a string");
          let r = [],
            e = [],
            a = [],
            s = [],
            l,
            u,
            p,
            m;
          for (l = 0, u = this.source.length; l < u; l++) p = this.source.charAt(l), r[l] = p, e[l] = p, a[l] = p, s[l] = p, p === "\\" && l + 1 < u && (m = this.source.charAt(l + 1), m === "A" ? (r[l + 1] = "\uFFFF", e[l + 1] = "\uFFFF", a[l + 1] = "A", s[l + 1] = "A") : m === "G" ? (r[l + 1] = "\uFFFF", e[l + 1] = "G", a[l + 1] = "\uFFFF", s[l + 1] = "G") : (r[l + 1] = m, e[l + 1] = m, a[l + 1] = m, s[l + 1] = m), l++);
          return {
            A0_G0: r.join(""),
            A0_G1: e.join(""),
            A1_G0: a.join(""),
            A1_G1: s.join("")
          };
        }
        resolveAnchors(r, e) {
          return !this.hasAnchor || !this._anchorCache || typeof this.source != "string" ? this.source : r ? e ? this._anchorCache.A1_G1 : this._anchorCache.A1_G0 : e ? this._anchorCache.A0_G1 : this._anchorCache.A0_G0;
        }
      }, i(KMe, "_RegExpSource"), KMe), QJ = (vFt = class {
        constructor() {
          Ye(this, "_items"), Ye(this, "_hasAnchors"), Ye(this, "_cached"), Ye(this, "_anchorCache"), this._items = [], this._hasAnchors = !1, this._cached = null, this._anchorCache = {
            A0_G0: null,
            A0_G1: null,
            A1_G0: null,
            A1_G1: null
          };
        }
        dispose() {
          this._disposeCaches();
        }
        _disposeCaches() {
          this._cached && (this._cached.dispose(), this._cached = null), this._anchorCache.A0_G0 && (this._anchorCache.A0_G0.dispose(), this._anchorCache.A0_G0 = null), this._anchorCache.A0_G1 && (this._anchorCache.A0_G1.dispose(), this._anchorCache.A0_G1 = null), this._anchorCache.A1_G0 && (this._anchorCache.A1_G0.dispose(), this._anchorCache.A1_G0 = null), this._anchorCache.A1_G1 && (this._anchorCache.A1_G1.dispose(), this._anchorCache.A1_G1 = null);
        }
        push(r) {
          this._items.push(r), this._hasAnchors = this._hasAnchors || r.hasAnchor;
        }
        unshift(r) {
          this._items.unshift(r), this._hasAnchors = this._hasAnchors || r.hasAnchor;
        }
        length() {
          return this._items.length;
        }
        setSource(r, e) {
          this._items[r].source !== e && (this._disposeCaches(), this._items[r].setSource(e));
        }
        compile(r) {
          if (!this._cached) {
            let e = this._items.map(a => a.source);
            this._cached = new xFt(r, e, this._items.map(a => a.ruleId));
          }
          return this._cached;
        }
        compileAG(r, e, a) {
          return this._hasAnchors ? e ? a ? (this._anchorCache.A1_G1 || (this._anchorCache.A1_G1 = this._resolveAnchors(r, e, a)), this._anchorCache.A1_G1) : (this._anchorCache.A1_G0 || (this._anchorCache.A1_G0 = this._resolveAnchors(r, e, a)), this._anchorCache.A1_G0) : a ? (this._anchorCache.A0_G1 || (this._anchorCache.A0_G1 = this._resolveAnchors(r, e, a)), this._anchorCache.A0_G1) : (this._anchorCache.A0_G0 || (this._anchorCache.A0_G0 = this._resolveAnchors(r, e, a)), this._anchorCache.A0_G0) : this.compile(r);
        }
        _resolveAnchors(r, e, a) {
          let s = this._items.map(l => l.resolveAnchors(e, a));
          return new xFt(r, s, this._items.map(l => l.ruleId));
        }
      }, i(vFt, "RegExpSourceList"), vFt), xFt = (kFt = class {
        constructor(r, e, a) {
          Ye(this, "scanner"), this.regExps = e, this.rules = a, this.scanner = r.createOnigScanner(e);
        }
        dispose() {
          typeof this.scanner.dispose == "function" && this.scanner.dispose();
        }
        toString() {
          const r = [];
          for (let e = 0, a = this.rules.length; e < a; e++) r.push("   - " + this.rules[e] + ": " + this.regExps[e]);
          return r.join(`
`);
        }
        findNextMatchSync(r, e, a) {
          const s = this.scanner.findNextMatchSync(r, e, a);
          return s ? {
            ruleId: this.rules[s.index],
            captureIndices: s.captureIndices
          } : null;
        }
      }, i(kFt, "CompiledRule"), kFt), XMe = (CFt = class {
        constructor(r, e) {
          this.languageId = r, this.tokenType = e;
        }
      }, i(CFt, "BasicScopeAttributes"), CFt), j3r = (XB = class {
        constructor(r, e) {
          Ye(this, "_defaultAttributes"), Ye(this, "_embeddedLanguagesMatcher"), Ye(this, "_getBasicScopeAttributes", new XDt(a => {
            const s = this._scopeToLanguage(a),
              l = this._toStandardTokenType(a);
            return new XMe(s, l);
          })), this._defaultAttributes = new XMe(r, 8), this._embeddedLanguagesMatcher = new L3r(Object.entries(e || {}));
        }
        getDefaultAttributes() {
          return this._defaultAttributes;
        }
        getBasicScopeAttributes(r) {
          return r === null ? XB._NULL_SCOPE_METADATA : this._getBasicScopeAttributes.get(r);
        }
        _scopeToLanguage(r) {
          return this._embeddedLanguagesMatcher.match(r) || 0;
        }
        _toStandardTokenType(r) {
          const e = r.match(XB.STANDARD_TOKEN_TYPE_REGEXP);
          if (!e) return 8;
          switch (e[1]) {
            case "comment":
              return 1;
            case "string":
              return 2;
            case "regex":
              return 3;
            case "meta.embedded":
              return 0;
          }
          throw new Error("Unexpected match for standard token type!");
        }
      }, i(XB, "_BasicScopeAttributesProvider"), Ye(XB, "_NULL_SCOPE_METADATA", new XMe(0, 0)), Ye(XB, "STANDARD_TOKEN_TYPE_REGEXP", /\b(comment|string|regex|meta\.embedded)\b/), XB), L3r = (SFt = class {
        constructor(r) {
          if (Ye(this, "values"), Ye(this, "scopesRegExp"), r.length === 0) this.values = null, this.scopesRegExp = null;else {
            this.values = new Map(r);
            const e = r.map(([a, s]) => ODt(a));
            e.sort(), e.reverse(), this.scopesRegExp = new RegExp(`^((${e.join(")|(")}))($|\\.)`, "");
          }
        }
        match(r) {
          if (!this.scopesRegExp) return;
          const e = r.match(this.scopesRegExp);
          if (e) return this.values.get(e[1]);
        }
      }, i(SFt, "ScopeMatcher"), SFt), g9i = {
        InDebugMode: typeof process < "u" && !!process.env.VSCODE_TEXTMATE_DEBUG
      }, EFt = !1, TFt = (AFt = class {
        constructor(r, e) {
          this.stack = r, this.stoppedEarly = e;
        }
      }, i(AFt, "TokenizeStringResult"), AFt), i(UDt, "_tokenizeString"), i(p3r, "_checkWhileConditions"), i(m3r, "matchRuleOrInjections"), i(f3r, "matchRule"), i(h3r, "matchInjections"), i(GDt, "prepareRuleSearch"), i(g3r, "prepareRuleWhileSearch"), i(WDt, "getFindOptions"), i(ZJ, "handleCaptures"), D3r = ($Ft = class {
        constructor(r, e) {
          Ye(this, "scopes"), Ye(this, "endPos"), this.scopes = r, this.endPos = e;
        }
      }, i($Ft, "LocalStackElement"), $Ft), i(b3r, "createGrammar"), i(HDt, "collectInjections"), i(Phe, "nameMatcher"), i(y3r, "scopesAreMatching")