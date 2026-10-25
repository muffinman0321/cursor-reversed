F3r = (IFt = class {
        constructor(r, e, a, s, l, u, p, m) {
          if (Ye(this, "_rootId"), Ye(this, "_lastRuleId"), Ye(this, "_ruleId2desc"), Ye(this, "_includedGrammars"), Ye(this, "_grammarRepository"), Ye(this, "_grammar"), Ye(this, "_injections"), Ye(this, "_basicScopeAttributesProvider"), Ye(this, "_tokenTypeMatchers"), this._rootScopeName = r, this.balancedBracketSelectors = u, this._onigLib = m, this._basicScopeAttributesProvider = new j3r(a, s), this._rootId = -1, this._lastRuleId = 0, this._ruleId2desc = [null], this._includedGrammars = {}, this._grammarRepository = p, this._grammar = VDt(e, null), this._injections = null, this._tokenTypeMatchers = [], l) for (const b of Object.keys(l)) {
            const g = Nhe(b, Phe);
            for (const _ of g) this._tokenTypeMatchers.push({
              matcher: _.matcher,
              type: l[b]
            });
          }
        }
        get themeProvider() {
          return this._grammarRepository;
        }
        dispose() {
          for (const r of this._ruleId2desc) r && r.dispose();
        }
        createOnigScanner(r) {
          return this._onigLib.createOnigScanner(r);
        }
        createOnigString(r) {
          return this._onigLib.createOnigString(r);
        }
        getMetadataForScope(r) {
          return this._basicScopeAttributesProvider.getBasicScopeAttributes(r);
        }
        _collectInjections() {
          const r = {
              lookup: i(l => l === this._rootScopeName ? this._grammar : this.getExternalGrammar(l), "lookup"),
              injections: i(l => this._grammarRepository.injections(l), "injections")
            },
            e = [],
            a = this._rootScopeName,
            s = r.lookup(a);
          if (s) {
            const l = s.injections;
            if (l) for (let p in l) HDt(e, p, l[p], this, s);
            const u = this._grammarRepository.injections(a);
            u && u.forEach(p => {
              const m = this.getExternalGrammar(p);
              if (m) {
                const b = m.injectionSelector;
                b && HDt(e, b, m, this, m);
              }
            });
          }
          return e.sort((l, u) => l.priority - u.priority), e;
        }
        getInjections() {
          return this._injections === null && (this._injections = this._collectInjections()), this._injections;
        }
        registerRule(r) {
          const e = ++this._lastRuleId,
            a = r(e);
          return this._ruleId2desc[e] = a, a;
        }
        getRule(r) {
          return this._ruleId2desc[r];
        }
        getExternalGrammar(r, e) {
          if (this._includedGrammars[r]) return this._includedGrammars[r];
          if (this._grammarRepository) {
            const a = this._grammarRepository.lookup(r);
            if (a) return this._includedGrammars[r] = VDt(a, e && e.$base), this._includedGrammars[r];
          }
        }
        tokenizeLine(r, e, a = 0) {
          const s = this._tokenize(r, e, !1, a);
          return {
            tokens: s.lineTokens.getResult(s.ruleStack, s.lineLength),
            ruleStack: s.ruleStack,
            stoppedEarly: s.stoppedEarly
          };
        }
        tokenizeLine2(r, e, a = 0) {
          const s = this._tokenize(r, e, !0, a);
          return {
            tokens: s.lineTokens.getBinaryResult(s.ruleStack, s.lineLength),
            ruleStack: s.ruleStack,
            stoppedEarly: s.stoppedEarly
          };
        }
        _tokenize(r, e, a, s) {
          this._rootId === -1 && (this._rootId = _Ft.getCompiledRuleId(this._grammar.repository.$self, this, this._grammar.repository), this.getInjections());
          let l;
          if (!e || e === YMe.NULL) {
            l = !0;
            const g = this._basicScopeAttributesProvider.getDefaultAttributes(),
              _ = this.themeProvider.getDefaults(),
              k = KB.set(0, g.languageId, g.tokenType, null, _.fontStyle, _.foregroundId, _.backgroundId),
              x = this.getRule(this._rootId).getName(null, null);
            let C;
            x ? C = eQ.createRootAndLookUpScopeName(x, k, this) : C = eQ.createRoot("unknown", k), e = new YMe(null, this._rootId, -1, -1, !1, null, C, C);
          } else l = !1, e.reset();
          r = r + `
`;
          const u = this.createOnigString(r),
            p = u.content.length,
            m = new z3r(a, r, this._tokenTypeMatchers, this.balancedBracketSelectors),
            b = UDt(this, u, l, 0, e, m, !0, s);
          return BDt(u), {
            lineLength: p,
            lineTokens: m,
            ruleStack: b.stack,
            stoppedEarly: b.stoppedEarly
          };
        }
      }, i(IFt, "Grammar"), IFt), i(VDt, "initGrammar"), eQ = (X4 = class {
        constructor(r, e, a) {
          this.parent = r, this.scopePath = e, this.tokenAttributes = a;
        }
        static fromExtension(r, e) {
          let a = r,
            s = r?.scopePath ?? null;
          for (const l of e) s = WMe.push(s, l.scopeNames), a = new X4(a, s, l.encodedTokenAttributes);
          return a;
        }
        static createRoot(r, e) {
          return new X4(null, new WMe(null, r), e);
        }
        static createRootAndLookUpScopeName(r, e, a) {
          const s = a.getMetadataForScope(r),
            l = new WMe(null, r),
            u = a.themeProvider.themeMatch(l),
            p = X4.mergeAttributes(e, s, u);
          return new X4(null, l, p);
        }
        get scopeName() {
          return this.scopePath.scopeName;
        }
        toString() {
          return this.getScopeNames().join(" ");
        }
        equals(r) {
          return X4.equals(this, r);
        }
        static equals(r, e) {
          do {
            if (r === e || !r && !e) return !0;
            if (!r || !e || r.scopeName !== e.scopeName || r.tokenAttributes !== e.tokenAttributes) return !1;
            r = r.parent, e = e.parent;
          } while (!0);
        }
        static mergeAttributes(r, e, a) {
          let s = -1,
            l = 0,
            u = 0;
          return a !== null && (s = a.fontStyle, l = a.foregroundId, u = a.backgroundId), KB.set(r, e.languageId, e.tokenType, null, s, l, u);
        }
        pushAttributed(r, e) {
          if (r === null) return this;
          if (r.indexOf(" ") === -1) return X4._pushAttributed(this, r, e);
          const a = r.split(/ /g);
          let s = this;
          for (const l of a) s = X4._pushAttributed(s, l, e);
          return s;
        }
        static _pushAttributed(r, e, a) {
          const s = a.getMetadataForScope(e),
            l = r.scopePath.push(e),
            u = a.themeProvider.themeMatch(l),
            p = X4.mergeAttributes(r.tokenAttributes, s, u);
          return new X4(r, l, p);
        }
        getScopeNames() {
          return this.scopePath.getSegments();
        }
        getExtensionIfDefined(r) {
          const e = [];
          let a = this;
          for (; a && a !== r;) e.push({
            encodedTokenAttributes: a.tokenAttributes,
            scopeNames: a.scopePath.getExtensionIfDefined(a.parent?.scopePath ?? null)
          }), a = a.parent;
          return a === r ? e.reverse() : void 0;
        }
      }, i(X4, "_AttributedScopeStack"), X4), YMe = (KS = class {
        constructor(r, e, a, s, l, u, p, m) {
          Ye(this, "_stackElementBrand"), Ye(this, "_enterPos"), Ye(this, "_anchorPos"), Ye(this, "depth"), this.parent = r, this.ruleId = e, this.beginRuleCapturedEOL = l, this.endRule = u, this.nameScopesList = p, this.contentNameScopesList = m, this.depth = this.parent ? this.parent.depth + 1 : 1, this._enterPos = a, this._anchorPos = s;
        }
        equals(r) {
          return r === null ? !1 : KS._equals(this, r);
        }
        static _equals(r, e) {
          return r === e ? !0 : this._structuralEquals(r, e) ? eQ.equals(r.contentNameScopesList, e.contentNameScopesList) : !1;
        }
        static _structuralEquals(r, e) {
          do {
            if (r === e || !r && !e) return !0;
            if (!r || !e || r.depth !== e.depth || r.ruleId !== e.ruleId || r.endRule !== e.endRule) return !1;
            r = r.parent, e = e.parent;
          } while (!0);
        }
        clone() {
          return this;
        }
        static _reset(r) {
          for (; r;) r._enterPos = -1, r._anchorPos = -1, r = r.parent;
        }
        reset() {
          KS._reset(this);
        }
        pop() {
          return this.parent;
        }
        safePop() {
          return this.parent ? this.parent : this;
        }
        push(r, e, a, s, l, u, p) {
          return new KS(this, r, e, a, s, l, u, p);
        }
        getEnterPos() {
          return this._enterPos;
        }
        getAnchorPos() {
          return this._anchorPos;
        }
        getRule(r) {
          return r.getRule(this.ruleId);
        }
        toString() {
          const r = [];
          return this._writeString(r, 0), "[" + r.join(",") + "]";
        }
        _writeString(r, e) {
          return this.parent && (e = this.parent._writeString(r, e)), r[e++] = `(${this.ruleId}, ${this.nameScopesList?.toString()}, ${this.contentNameScopesList?.toString()})`, e;
        }
        withContentNameScopesList(r) {
          return this.contentNameScopesList === r ? this : this.parent.push(this.ruleId, this._enterPos, this._anchorPos, this.beginRuleCapturedEOL, this.endRule, this.nameScopesList, r);
        }
        withEndRule(r) {
          return this.endRule === r ? this : new KS(this.parent, this.ruleId, this._enterPos, this._anchorPos, this.beginRuleCapturedEOL, r, this.nameScopesList, this.contentNameScopesList);
        }
        hasSameRuleAs(r) {
          let e = this;
          for (; e && e._enterPos === r._enterPos;) {
            if (e.ruleId === r.ruleId) return !0;
            e = e.parent;
          }
          return !1;
        }
        toStateStackFrame() {
          return {
            ruleId: this.ruleId,
            beginRuleCapturedEOL: this.beginRuleCapturedEOL,
            endRule: this.endRule,
            nameScopesList: this.nameScopesList?.getExtensionIfDefined(this.parent?.nameScopesList ?? null) ?? [],
            contentNameScopesList: this.contentNameScopesList?.getExtensionIfDefined(this.nameScopesList) ?? []
          };
        }
        static pushFrame(r, e) {
          const a = eQ.fromExtension(r?.nameScopesList ?? null, e.nameScopesList);
          return new KS(r, e.ruleId, e.enterPos ?? -1, e.anchorPos ?? -1, e.beginRuleCapturedEOL, e.endRule, a, eQ.fromExtension(a, e.contentNameScopesList));
        }
      }, i(KS, "_StateStackImpl"), Ye(KS, "NULL", new KS(null, 0, 0, 0, !1, null, null, null)), KS), O3r = (NFt = class {
        constructor(r, e) {
          Ye(this, "balancedBracketScopes"), Ye(this, "unbalancedBracketScopes"), Ye(this, "allowAny", !1), this.balancedBracketScopes = r.flatMap(a => a === "*" ? (this.allowAny = !0, []) : Nhe(a, Phe).map(s => s.matcher)), this.unbalancedBracketScopes = e.flatMap(a => Nhe(a, Phe).map(s => s.matcher));
        }
        get matchesAlways() {
          return this.allowAny && this.unbalancedBracketScopes.length === 0;
        }
        get matchesNever() {
          return this.balancedBracketScopes.length === 0 && !this.allowAny;
        }
        match(r) {
          for (const e of this.unbalancedBracketScopes) if (e(r)) return !1;
          for (const e of this.balancedBracketScopes) if (e(r)) return !0;
          return this.allowAny;
        }
      }, i(NFt, "BalancedBracketSelectors"), NFt), z3r = (RFt = class {
        constructor(r, e, a, s) {
          Ye(this, "_emitBinaryTokens"), Ye(this, "_lineText"), Ye(this, "_tokens"), Ye(this, "_binaryTokens"), Ye(this, "_lastTokenEndIndex"), Ye(this, "_tokenTypeOverrides"), this.balancedBracketSelectors = s, this._emitBinaryTokens = r, this._tokenTypeOverrides = a, this._lineText = null, this._tokens = [], this._binaryTokens = [], this._lastTokenEndIndex = 0;
        }
        produce(r, e) {
          this.produceFromScopes(r.contentNameScopesList, e);
        }
        produceFromScopes(r, e) {
          if (this._lastTokenEndIndex >= e) return;
          if (this._emitBinaryTokens) {
            let s = r?.tokenAttributes ?? 0,
              l = !1;
            if (this.balancedBracketSelectors?.matchesAlways && (l = !0), this._tokenTypeOverrides.length > 0 || this.balancedBracketSelectors && !this.balancedBracketSelectors.matchesAlways && !this.balancedBracketSelectors.matchesNever) {
              const u = r?.getScopeNames() ?? [];
              for (const p of this._tokenTypeOverrides) p.matcher(u) && (s = KB.set(s, 0, p.type, null, -1, 0, 0));
              this.balancedBracketSelectors && (l = this.balancedBracketSelectors.match(u));
            }
            if (l && (s = KB.set(s, 0, 8, l, -1, 0, 0)), this._binaryTokens.length > 0 && this._binaryTokens[this._binaryTokens.length - 1] === s) {
              this._lastTokenEndIndex = e;
              return;
            }
            this._binaryTokens.push(this._lastTokenEndIndex), this._binaryTokens.push(s), this._lastTokenEndIndex = e;
            return;
          }
          const a = r?.getScopeNames() ?? [];
          this._tokens.push({
            startIndex: this._lastTokenEndIndex,
            endIndex: e,
            scopes: a
          }), this._lastTokenEndIndex = e;
        }
        getResult(r, e) {
          return this._tokens.length > 0 && this._tokens[this._tokens.length - 1].startIndex === e - 1 && this._tokens.pop(), this._tokens.length === 0 && (this._lastTokenEndIndex = -1, this.produce(r, e), this._tokens[this._tokens.length - 1].startIndex = 0), this._tokens;
        }
        getBinaryResult(r, e) {
          this._binaryTokens.length > 0 && this._binaryTokens[this._binaryTokens.length - 2] === e - 1 && (this._binaryTokens.pop(), this._binaryTokens.pop()), this._binaryTokens.length === 0 && (this._lastTokenEndIndex = -1, this.produce(r, e), this._binaryTokens[this._binaryTokens.length - 2] = 0);
          const a = new Uint32Array(this._binaryTokens.length);
          for (let s = 0, l = this._binaryTokens.length; s < l; s++) a[s] = this._binaryTokens[s];
          return a;
        }
      }, i(RFt, "LineTokens"), RFt), B3r = (MFt = class {
        constructor(r, e) {
          Ye(this, "_grammars", new Map()), Ye(this, "_rawGrammars", new Map()), Ye(this, "_injectionGrammars", new Map()), Ye(this, "_theme"), this._onigLib = e, this._theme = r;
        }
        dispose() {
          for (const r of this._grammars.values()) r.dispose();
        }
        setTheme(r) {
          this._theme = r;
        }
        getColorMap() {
          return this._theme.getColorMap();
        }
        addGrammar(r, e) {
          this._rawGrammars.set(r.scopeName, r), e && this._injectionGrammars.set(r.scopeName, e);
        }
        lookup(r) {
          return this._rawGrammars.get(r);
        }
        injections(r) {
          return this._injectionGrammars.get(r);
        }
        getDefaults() {
          return this._theme.getDefaults();
        }
        themeMatch(r) {
          return this._theme.match(r);
        }
        grammarForScopeName(r, e, a, s, l) {
          if (!this._grammars.has(r)) {
            let u = this._rawGrammars.get(r);
            if (!u) return null;
            this._grammars.set(r, b3r(r, u, e, a, s, l, this, this._onigLib));
          }
          return this._grammars.get(r);
        }
      }, i(MFt, "SyncRegistry"), MFt), q3r = (PFt = class {
        constructor(r) {
          Ye(this, "_options"), Ye(this, "_syncRegistry"), Ye(this, "_ensureGrammarCache"), this._options = r, this._syncRegistry = new B3r(Lhe.createFromRawTheme(r.theme, r.colorMap), r.onigLib), this._ensureGrammarCache = new Map();
        }
        dispose() {
          this._syncRegistry.dispose();
        }
        setTheme(r, e) {
          this._syncRegistry.setTheme(Lhe.createFromRawTheme(r, e));
        }
        getColorMap() {
          return this._syncRegistry.getColorMap();
        }
        loadGrammarWithEmbeddedLanguages(r, e, a) {
          return this.loadGrammarWithConfiguration(r, e, {
            embeddedLanguages: a
          });
        }
        loadGrammarWithConfiguration(r, e, a) {
          return this._loadGrammar(r, e, a.embeddedLanguages, a.tokenTypes, new O3r(a.balancedBracketSelectors || [], a.unbalancedBracketSelectors || []));
        }
        loadGrammar(r) {
          return this._loadGrammar(r, 0, null, null, null);
        }
        _loadGrammar(r, e, a, s, l) {
          const u = new S3r(this._syncRegistry, r);
          for (; u.Q.length > 0;) u.Q.map(p => this._loadSingleGrammar(p.scopeName)), u.processQueue();
          return this._grammarForScopeName(r, e, a, s, l);
        }
        _loadSingleGrammar(r) {
          this._ensureGrammarCache.has(r) || (this._doLoadSingleGrammar(r), this._ensureGrammarCache.set(r, !0));
        }
        _doLoadSingleGrammar(r) {
          const e = this._options.loadGrammar(r);
          if (e) {
            const a = typeof this._options.getInjections == "function" ? this._options.getInjections(r) : void 0;
            this._syncRegistry.addGrammar(e, a);
          }
        }
        addGrammar(r, e = [], a = 0, s = null) {
          return this._syncRegistry.addGrammar(r, e), this._grammarForScopeName(r.scopeName, a, s);
        }
        _grammarForScopeName(r, e = 0, a = null, s = null, l = null) {
          return this._syncRegistry.grammarForScopeName(r, e, a, s, l);
        }
      }, i(PFt, "Registry"), PFt), JMe = YMe.NULL