var Kg,
  vn,
  Zh,
  rn,
  ei,
  _s,
  Qh,
  ep,
  el = Z(() => {
    "use strict";

    Je();
    Yh();
    br();
    wn();
    Et();
    Kg = Ge(gt());
    bs();
    Gg();
    vn = qe.Snippet, Zh = {
      title: "Suggest",
      command: "editor.action.triggerSuggest"
    };
    (function (t) {
      t.Enums = " ", t.Normal = "d", t.VendorPrefixed = "x", t.Term = "y", t.Variable = "z";
    })(rn || (rn = {}));
    ei = class {
      constructor(e = null, n, i) {
        this.variablePrefix = e, this.lsOptions = n, this.cssDataManager = i, this.completionParticipants = [];
      }
      configure(e) {
        this.defaultSettings = e;
      }
      getSymbolContext() {
        return this.symbolContext || (this.symbolContext = new Si(this.styleSheet)), this.symbolContext;
      }
      setCompletionParticipants(e) {
        this.completionParticipants = e || [];
      }
      async doComplete2(e, n, i, r, s = this.defaultSettings) {
        if (!this.lsOptions.fileSystemProvider || !this.lsOptions.fileSystemProvider.readDirectory) return this.doComplete(e, n, i, s);
        let a = new Zo(this.lsOptions.fileSystemProvider.readDirectory),
          o = this.completionParticipants;
        this.completionParticipants = [a].concat(o);
        let l = this.doComplete(e, n, i, s);
        try {
          let c = await a.computeCompletions(e, r);
          return {
            isIncomplete: l.isIncomplete || c.isIncomplete,
            itemDefaults: l.itemDefaults,
            items: c.items.concat(l.items)
          };
        } finally {
          this.completionParticipants = o;
        }
      }
      doComplete(e, n, i, r) {
        this.offset = e.offsetAt(n), this.position = n, this.currentWord = jS(e, this.offset), this.defaultReplaceRange = ee.create(Ee.create(this.position.line, this.position.character - this.currentWord.length), this.position), this.textDocument = e, this.styleSheet = i, this.documentSettings = r;
        try {
          let s = {
            isIncomplete: !1,
            itemDefaults: {
              editRange: {
                start: {
                  line: n.line,
                  character: n.character - this.currentWord.length
                },
                end: n
              }
            },
            items: []
          };
          this.nodePath = mr(this.styleSheet, this.offset);
          for (let a = this.nodePath.length - 1; a >= 0; a--) {
            let o = this.nodePath[a];
            if (o instanceof Hn) this.getCompletionsForDeclarationProperty(o.getParent(), s);else if (o instanceof hr) o.parent instanceof wi ? this.getVariableProposals(null, s) : this.getCompletionsForExpression(o, s);else if (o instanceof Ot) {
              let l = o.findAParent(u.ExtendsReference, u.Ruleset);
              if (l) if (l.type === u.ExtendsReference) this.getCompletionsForExtendsReference(l, o, s);else {
                let c = l;
                this.getCompletionsForSelector(c, c && c.isNested(), s);
              }
            } else if (o instanceof At) this.getCompletionsForFunctionArgument(o, o.getParent(), s);else if (o instanceof ui) this.getCompletionsForDeclarations(o, s);else if (o instanceof en) this.getCompletionsForVariableDeclaration(o, s);else if (o instanceof Ct) this.getCompletionsForRuleSet(o, s);else if (o instanceof wi) this.getCompletionsForInterpolation(o, s);else if (o instanceof _n) this.getCompletionsForFunctionDeclaration(o, s);else if (o instanceof yn) this.getCompletionsForMixinReference(o, s);else if (o instanceof xt) this.getCompletionsForFunctionArgument(null, o, s);else if (o instanceof mi) this.getCompletionsForSupports(o, s);else if (o instanceof Sn) this.getCompletionsForSupportsCondition(o, s);else if (o instanceof fi) this.getCompletionsForMediaCondition(o, s);else if (o instanceof tn) this.getCompletionsForExtendsReference(o, null, s);else if (o.type === u.URILiteral) this.getCompletionForUriLiteralValue(o, s);else if (o.parent === null) this.getCompletionForTopLevel(s);else if (o.type === u.StringLiteral && this.isImportPathParent(o.parent.type)) this.getCompletionForImportPath(o, s);else continue;
            if (s.items.length > 0 || this.offset > o.offset) return this.finalize(s);
          }
          return this.getCompletionsForStylesheet(s), s.items.length === 0 && this.variablePrefix && this.currentWord.indexOf(this.variablePrefix) === 0 && this.getVariableProposals(null, s), this.finalize(s);
        } finally {
          this.position = null, this.currentWord = null, this.textDocument = null, this.styleSheet = null, this.symbolContext = null, this.defaultReplaceRange = null, this.nodePath = null;
        }
      }
      isImportPathParent(e) {
        return e === u.Import;
      }
      finalize(e) {
        return e;
      }
      findInNodePath(...e) {
        for (let n = this.nodePath.length - 1; n >= 0; n--) {
          let i = this.nodePath[n];
          if (e.indexOf(i.type) !== -1) return i;
        }
        return null;
      }
      getCompletionsForDeclarationProperty(e, n) {
        return this.getPropertyProposals(e, n);
      }
      getPropertyProposals(e, n) {
        let i = this.isTriggerPropertyValueCompletionEnabled,
          r = this.isCompletePropertyWithSemicolonEnabled;
        return this.cssDataManager.getProperties().forEach(a => {
          let o,
            l,
            c = !1;
          e ? (o = this.getCompletionRange(e.getProperty()), l = a.name, dt(e.colonPosition) || (l += ": ", c = !0)) : (o = this.getCompletionRange(null), l = a.name + ": ", c = !0), !e && r && (l += "$0;"), e && !e.semicolonPosition && r && this.offset >= this.textDocument.offsetAt(o.end) && (l += "$0;");
          let h = {
            label: a.name,
            documentation: Bt(a, this.doesSupportMarkdown()),
            tags: _r(a) ? [Lt.Deprecated] : [],
            textEdit: V.replace(o, l),
            insertTextFormat: qe.Snippet,
            kind: J.Property
          };
          i && c && (h.command = Zh);
          let w = (255 - (typeof a.relevance == "number" ? Math.min(Math.max(a.relevance, 0), 99) : 50)).toString(16),
            y = Fe(a.name, "-") ? rn.VendorPrefixed : rn.Normal;
          h.sortText = y + "_" + w, n.items.push(h);
        }), this.completionParticipants.forEach(a => {
          a.onCssProperty && a.onCssProperty({
            propertyName: this.currentWord,
            range: this.defaultReplaceRange
          });
        }), n;
      }
      get isTriggerPropertyValueCompletionEnabled() {
        return this.documentSettings?.triggerPropertyValueCompletion ?? !0;
      }
      get isCompletePropertyWithSemicolonEnabled() {
        return this.documentSettings?.completePropertyWithSemicolon ?? !0;
      }
      getCompletionsForDeclarationValue(e, n) {
        let i = e.getFullPropertyName(),
          r = this.cssDataManager.getProperty(i),
          s = e.getValue() || null;
        for (; s && s.hasChildren();) s = s.findChildAtOffset(this.offset, !1);
        if (this.completionParticipants.forEach(a => {
          a.onCssPropertyValue && a.onCssPropertyValue({
            propertyName: i,
            propertyValue: this.currentWord,
            range: this.getCompletionRange(s)
          });
        }), r) {
          if (r.restrictions) for (let a of r.restrictions) switch (a) {
            case "color":
              this.getColorProposals(r, s, n);
              break;
            case "position":
              this.getPositionProposals(r, s, n);
              break;
            case "repeat":
              this.getRepeatStyleProposals(r, s, n);
              break;
            case "line-style":
              this.getLineStyleProposals(r, s, n);
              break;
            case "line-width":
              this.getLineWidthProposals(r, s, n);
              break;
            case "geometry-box":
              this.getGeometryBoxProposals(r, s, n);
              break;
            case "box":
              this.getBoxProposals(r, s, n);
              break;
            case "image":
              this.getImageProposals(r, s, n);
              break;
            case "timing-function":
              this.getTimingFunctionProposals(r, s, n);
              break;
            case "shape":
              this.getBasicShapeProposals(r, s, n);
              break;
          }
          this.getValueEnumProposals(r, s, n), this.getCSSWideKeywordProposals(r, s, n), this.getUnitProposals(r, s, n);
        } else {
          let a = qS(this.styleSheet, e);
          for (let o of a.getEntries()) n.items.push({
            label: o,
            textEdit: V.replace(this.getCompletionRange(s), o),
            kind: J.Value
          });
        }
        return this.getVariableProposals(s, n), this.getTermProposals(r, s, n), n;
      }
      getValueEnumProposals(e, n, i) {
        if (e.values) for (let r of e.values) {
          let s = r.name,
            a;
          if (oo(s, ")")) {
            let c = s.lastIndexOf("(");
            c !== -1 && (s = s.substring(0, c + 1) + "$1" + s.substring(c + 1), a = vn);
          }
          let o = rn.Enums;
          Fe(r.name, "-") && (o += rn.VendorPrefixed);
          let l = {
            label: r.name,
            documentation: Bt(r, this.doesSupportMarkdown()),
            tags: _r(e) ? [Lt.Deprecated] : [],
            textEdit: V.replace(this.getCompletionRange(n), s),
            sortText: o,
            kind: J.Value,
            insertTextFormat: a
          };
          i.items.push(l);
        }
        return i;
      }
      getCSSWideKeywordProposals(e, n, i) {
        for (let r in $h) i.items.push({
          label: r,
          documentation: $h[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        for (let r in Uh) {
          let s = Sr(r);
          i.items.push({
            label: r,
            documentation: Uh[r],
            textEdit: V.replace(this.getCompletionRange(n), s),
            kind: J.Function,
            insertTextFormat: vn,
            command: Fe(r, "var") ? Zh : void 0
          });
        }
        return i;
      }
      getCompletionsForInterpolation(e, n) {
        return this.offset >= e.offset + 2 && this.getVariableProposals(null, n), n;
      }
      getVariableProposals(e, n) {
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, re.Variable);
        for (let r of i) {
          let s = Fe(r.name, "--") ? `var(${r.name})` : r.name,
            a = {
              label: r.name,
              documentation: r.value ? Eh(r.value) : r.value,
              textEdit: V.replace(this.getCompletionRange(e), s),
              kind: J.Variable,
              sortText: rn.Variable
            };
          if (typeof a.documentation == "string" && Oh(a.documentation) && (a.kind = J.Color), r.node.type === u.FunctionParameter) {
            let o = r.node.getParent();
            o.type === u.MixinDeclaration && (a.detail = Kg.t("argument from '{0}'", o.getName()));
          }
          n.items.push(a);
        }
        return n;
      }
      getVariableProposalsForCSSVarFunction(e) {
        let n = new _s();
        this.styleSheet.acceptVisitor(new ep(n, this.offset));
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, re.Variable);
        for (let r of i) {
          if (Fe(r.name, "--")) {
            let s = {
              label: r.name,
              documentation: r.value ? Eh(r.value) : r.value,
              textEdit: V.replace(this.getCompletionRange(null), r.name),
              kind: J.Variable
            };
            typeof s.documentation == "string" && Oh(s.documentation) && (s.kind = J.Color), e.items.push(s);
          }
          n.remove(r.name);
        }
        for (let r of n.getEntries()) if (Fe(r, "--")) {
          let s = {
            label: r,
            textEdit: V.replace(this.getCompletionRange(null), r),
            kind: J.Variable
          };
          e.items.push(s);
        }
        return e;
      }
      getUnitProposals(e, n, i) {
        let r = "0";
        if (this.currentWord.length > 0) {
          let s = this.currentWord.match(/^-?\d[\.\d+]*/);
          s && (r = s[0], i.isIncomplete = r.length === this.currentWord.length);
        } else this.currentWord.length === 0 && (i.isIncomplete = !0);
        if (n && n.parent && n.parent.type === u.Term && (n = n.getParent()), e.restrictions) for (let s of e.restrictions) {
          let a = Ho[s];
          if (a) for (let o of a) {
            let l = r + o;
            i.items.push({
              label: l,
              textEdit: V.replace(this.getCompletionRange(n), l),
              kind: J.Unit
            });
          }
        }
        return i;
      }
      getCompletionRange(e) {
        if (e && e.offset <= this.offset && this.offset <= e.end) {
          let n = e.end !== -1 ? this.textDocument.positionAt(e.end) : this.position,
            i = this.textDocument.positionAt(e.offset);
          if (i.line === n.line) return ee.create(i, n);
        }
        return this.defaultReplaceRange;
      }
      getColorProposals(e, n, i) {
        for (let s in ms) i.items.push({
          label: s,
          documentation: ms[s],
          textEdit: V.replace(this.getCompletionRange(n), s),
          kind: J.Color
        });
        for (let s in Vo) i.items.push({
          label: s,
          documentation: Vo[s],
          textEdit: V.replace(this.getCompletionRange(n), s),
          kind: J.Value
        });
        let r = new _s();
        this.styleSheet.acceptVisitor(new Qh(r, this.offset));
        for (let s of r.getEntries()) i.items.push({
          label: s,
          textEdit: V.replace(this.getCompletionRange(n), s),
          kind: J.Color
        });
        for (let s of xg) i.items.push({
          label: s.label,
          detail: s.func,
          documentation: s.desc,
          textEdit: V.replace(this.getCompletionRange(n), s.insertText),
          insertTextFormat: vn,
          kind: J.Function
        });
        return i;
      }
      getPositionProposals(e, n, i) {
        for (let r in Nh) i.items.push({
          label: r,
          documentation: Nh[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getRepeatStyleProposals(e, n, i) {
        for (let r in Wh) i.items.push({
          label: r,
          documentation: Wh[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getLineStyleProposals(e, n, i) {
        for (let r in Lh) i.items.push({
          label: r,
          documentation: Lh[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getLineWidthProposals(e, n, i) {
        for (let r of qg) i.items.push({
          label: r,
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getGeometryBoxProposals(e, n, i) {
        for (let r in jh) i.items.push({
          label: r,
          documentation: jh[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getBoxProposals(e, n, i) {
        for (let r in qh) i.items.push({
          label: r,
          documentation: qh[r],
          textEdit: V.replace(this.getCompletionRange(n), r),
          kind: J.Value
        });
        return i;
      }
      getImageProposals(e, n, i) {
        for (let r in Bh) {
          let s = Sr(r);
          i.items.push({
            label: r,
            documentation: Bh[r],
            textEdit: V.replace(this.getCompletionRange(n), s),
            kind: J.Function,
            insertTextFormat: r !== s ? vn : void 0
          });
        }
        return i;
      }
      getTimingFunctionProposals(e, n, i) {
        for (let r in Vh) {
          let s = Sr(r);
          i.items.push({
            label: r,
            documentation: Vh[r],
            textEdit: V.replace(this.getCompletionRange(n), s),
            kind: J.Function,
            insertTextFormat: r !== s ? vn : void 0
          });
        }
        return i;
      }
      getBasicShapeProposals(e, n, i) {
        for (let r in Hh) {
          let s = Sr(r);
          i.items.push({
            label: r,
            documentation: Hh[r],
            textEdit: V.replace(this.getCompletionRange(n), s),
            kind: J.Function,
            insertTextFormat: r !== s ? vn : void 0
          });
        }
        return i;
      }
      getCompletionsForStylesheet(e) {
        let n = this.styleSheet.findFirstChildBeforeOffset(this.offset);
        return n ? n instanceof Ct ? this.getCompletionsForRuleSet(n, e) : n instanceof mi ? this.getCompletionsForSupports(n, e) : e : this.getCompletionForTopLevel(e);
      }
      getCompletionForTopLevel(e) {
        return this.cssDataManager.getAtDirectives().forEach(n => {
          e.items.push({
            label: n.name,
            textEdit: V.replace(this.getCompletionRange(null), n.name),
            documentation: Bt(n, this.doesSupportMarkdown()),
            tags: _r(n) ? [Lt.Deprecated] : [],
            kind: J.Keyword
          });
        }), this.getCompletionsForSelector(null, !1, e), e;
      }
      getCompletionsForRuleSet(e, n) {
        let i = e.getDeclarations();
        return i && i.endsWith("}") && this.offset >= i.end ? this.getCompletionForTopLevel(n) : !i || this.offset <= i.offset ? this.getCompletionsForSelector(e, e.isNested(), n) : this.getCompletionsForDeclarations(e.getDeclarations(), n);
      }
      getCompletionsForSelector(e, n, i) {
        let r = this.findInNodePath(u.PseudoSelector, u.IdentifierSelector, u.ClassSelector, u.ElementNameSelector);
        if (!r && this.hasCharacterAtPosition(this.offset - this.currentWord.length - 1, ":") && (this.currentWord = ":" + this.currentWord, this.hasCharacterAtPosition(this.offset - this.currentWord.length - 1, ":") && (this.currentWord = ":" + this.currentWord), this.defaultReplaceRange = ee.create(Ee.create(this.position.line, this.position.character - this.currentWord.length), this.position)), this.cssDataManager.getPseudoClasses().forEach(c => {
          let h = Sr(c.name),
            m = {
              label: c.name,
              textEdit: V.replace(this.getCompletionRange(r), h),
              documentation: Bt(c, this.doesSupportMarkdown()),
              tags: _r(c) ? [Lt.Deprecated] : [],
              kind: J.Function,
              insertTextFormat: c.name !== h ? vn : void 0
            };
          Fe(c.name, ":-") && (m.sortText = rn.VendorPrefixed), i.items.push(m);
        }), this.cssDataManager.getPseudoElements().forEach(c => {
          let h = Sr(c.name),
            m = {
              label: c.name,
              textEdit: V.replace(this.getCompletionRange(r), h),
              documentation: Bt(c, this.doesSupportMarkdown()),
              tags: _r(c) ? [Lt.Deprecated] : [],
              kind: J.Function,
              insertTextFormat: c.name !== h ? vn : void 0
            };
          Fe(c.name, "::-") && (m.sortText = rn.VendorPrefixed), i.items.push(m);
        }), !n) {
          for (let c of jg) i.items.push({
            label: c,
            textEdit: V.replace(this.getCompletionRange(r), c),
            kind: J.Keyword
          });
          for (let c of $g) i.items.push({
            label: c,
            textEdit: V.replace(this.getCompletionRange(r), c),
            kind: J.Keyword
          });
        }
        let o = {};
        o[this.currentWord] = !0;
        let l = this.textDocument.getText();
        if (this.styleSheet.accept(c => {
          if (c.type === u.SimpleSelector && c.length > 0) {
            let h = l.substr(c.offset, c.length);
            return h.charAt(0) === "." && !o[h] && (o[h] = !0, i.items.push({
              label: h,
              textEdit: V.replace(this.getCompletionRange(r), h),
              kind: J.Keyword
            })), !1;
          }
          return !0;
        }), e && e.isNested()) {
          let c = e.getSelectors().findFirstChildBeforeOffset(this.offset);
          c && e.getSelectors().getChildren().indexOf(c) === 0 && this.getPropertyProposals(null, i);
        }
        return i;
      }
      getCompletionsForDeclarations(e, n) {
        if (!e || this.offset === e.offset) return n;
        let i = e.findFirstChildBeforeOffset(this.offset);
        if (!i) return this.getCompletionsForDeclarationProperty(null, n);
        if (i instanceof ar) {
          let r = i;
          if (!dt(r.colonPosition) || this.offset <= r.colonPosition) return this.getCompletionsForDeclarationProperty(r, n);
          if (dt(r.semicolonPosition) && r.semicolonPosition < this.offset) return this.offset === r.semicolonPosition + 1 ? n : this.getCompletionsForDeclarationProperty(null, n);
          if (r instanceof Ve) return this.getCompletionsForDeclarationValue(r, n);
        } else i instanceof tn ? this.getCompletionsForExtendsReference(i, null, n) : this.currentWord && this.currentWord[0] === "@" ? this.getCompletionsForDeclarationProperty(null, n) : i instanceof Ct && this.getCompletionsForDeclarationProperty(null, n);
        return n;
      }
      getCompletionsForVariableDeclaration(e, n) {
        return this.offset && dt(e.colonPosition) && this.offset > e.colonPosition && this.getVariableProposals(e.getValue() || null, n), n;
      }
      getCompletionsForExpression(e, n) {
        let i = e.getParent();
        if (i instanceof At) return this.getCompletionsForFunctionArgument(i, i.getParent(), n), n;
        let r = e.findParent(u.Declaration);
        if (!r) return this.getTermProposals(void 0, null, n), n;
        let s = e.findChildAtOffset(this.offset, !0);
        return s ? s instanceof gi || s instanceof ze ? this.getCompletionsForDeclarationValue(r, n) : n : this.getCompletionsForDeclarationValue(r, n);
      }
      getCompletionsForFunctionArgument(e, n, i) {
        let r = n.getIdentifier();
        return r && r.matches("var") && (!n.getArguments().hasChildren() || n.getArguments().getChild(0) === e) && this.getVariableProposalsForCSSVarFunction(i), i;
      }
      getCompletionsForFunctionDeclaration(e, n) {
        let i = e.getDeclarations();
        return i && this.offset > i.offset && this.offset < i.end && this.getTermProposals(void 0, null, n), n;
      }
      getCompletionsForMixinReference(e, n) {
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, re.Mixin);
        for (let s of i) s.node instanceof Ut && n.items.push(this.makeTermProposal(s, s.node.getParameters(), null));
        let r = e.getIdentifier() || null;
        return this.completionParticipants.forEach(s => {
          s.onCssMixinReference && s.onCssMixinReference({
            mixinName: this.currentWord,
            range: this.getCompletionRange(r)
          });
        }), n;
      }
      getTermProposals(e, n, i) {
        let r = this.getSymbolContext().findSymbolsAtOffset(this.offset, re.Function);
        for (let s of r) s.node instanceof _n && i.items.push(this.makeTermProposal(s, s.node.getParameters(), n));
        return i;
      }
      makeTermProposal(e, n, i) {
        let r = e.node,
          s = n.getChildren().map(o => o instanceof Qt ? o.getName() : o.getText()),
          a = e.name + "(" + s.map((o, l) => "${" + (l + 1) + ":" + o + "}").join(", ") + ")";
        return {
          label: e.name,
          detail: e.name + "(" + s.join(", ") + ")",
          textEdit: V.replace(this.getCompletionRange(i), a),
          insertTextFormat: vn,
          kind: J.Function,
          sortText: rn.Term
        };
      }
      getCompletionsForSupportsCondition(e, n) {
        let i = e.findFirstChildBeforeOffset(this.offset);
        if (i) {
          if (i instanceof Ve) return !dt(i.colonPosition) || this.offset <= i.colonPosition ? this.getCompletionsForDeclarationProperty(i, n) : this.getCompletionsForDeclarationValue(i, n);
          if (i instanceof Sn) return this.getCompletionsForSupportsCondition(i, n);
        }
        return dt(e.lParent) && this.offset > e.lParent && (!dt(e.rParent) || this.offset <= e.rParent) ? this.getCompletionsForDeclarationProperty(null, n) : n;
      }
      getCompletionsForSupports(e, n) {
        let i = e.getDeclarations();
        if (!i || this.offset <= i.offset) {
          let s = e.findFirstChildBeforeOffset(this.offset);
          return s instanceof Sn ? this.getCompletionsForSupportsCondition(s, n) : n;
        }
        return this.getCompletionForTopLevel(n);
      }
      getCompletionsForMediaCondition(e, n) {
        let i = e.findFirstChildBeforeOffset(this.offset);
        if (i) {
          if (i instanceof dr) {
            let s = i.getChild(0);
            if (s && this.offset > s.end) {
              let a = s.getText(),
                o = this.cssDataManager.getAtDirective("@media")?.descriptors?.find(l => l.name === a);
              if (o) return this.getValueEnumProposals(o, null, n);
            }
          } else if (i instanceof fi) return this.getCompletionsForMediaCondition(i, n);
        }
        let r = this.cssDataManager.getAtDirective("@media");
        for (let s of r?.descriptors || []) {
          let a,
            o = s.name;
          s.type === "discrete" && (s.values && (a = Zh), o = `${s.name}: `), n.items.push({
            label: s.name,
            textEdit: V.replace(this.getCompletionRange(null), o),
            documentation: Bt(s, this.doesSupportMarkdown()),
            tags: _r(s) ? [Lt.Deprecated] : [],
            kind: J.Keyword,
            command: a
          });
        }
        return n;
      }
      getCompletionsForExtendsReference(e, n, i) {
        return i;
      }
      getCompletionForUriLiteralValue(e, n) {
        let i, r, s;
        if (e.hasChildren()) {
          let a = e.getChild(0);
          i = a.getText(), r = this.position, s = this.getCompletionRange(a);
        } else {
          i = "", r = this.position;
          let a = this.textDocument.positionAt(e.offset + 4);
          s = ee.create(a, a);
        }
        return this.completionParticipants.forEach(a => {
          a.onCssURILiteralValue && a.onCssURILiteralValue({
            uriValue: i,
            position: r,
            range: s
          });
        }), n;
      }
      getCompletionForImportPath(e, n) {
        return this.completionParticipants.forEach(i => {
          i.onCssImportPath && i.onCssImportPath({
            pathValue: e.getText(),
            position: this.position,
            range: this.getCompletionRange(e)
          });
        }), n;
      }
      hasCharacterAtPosition(e, n) {
        let i = this.textDocument.getText();
        return e >= 0 && e < i.length && i.charAt(e) === n;
      }
      doesSupportMarkdown() {
        if (!dt(this.supportsMarkdown)) {
          if (!dt(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.lsOptions.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
          this.supportsMarkdown = Array.isArray(e) && e.indexOf(at.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
    _s = class {
      constructor() {
        this.entries = {};
      }
      add(e) {
        this.entries[e] = !0;
      }
      remove(e) {
        delete this.entries[e];
      }
      getEntries() {
        return Object.keys(this.entries);
      }
    };
    Qh = class {
      constructor(e, n) {
        this.entries = e, this.currentOffset = n;
      }
      visitNode(e) {
        return (e instanceof bi || e instanceof xt && Eg(e)) && (this.currentOffset < e.offset || e.end < this.currentOffset) && this.entries.add(e.getText()), !0;
      }
    }, ep = class {
      constructor(e, n) {
        this.entries = e, this.currentOffset = n;
      }
      visitNode(e) {
        return e instanceof ze && e.isCustomProperty && (this.currentOffset < e.offset || e.end < this.currentOffset) && this.entries.add(e.getText()), !0;
      }
    };
  });
function Yg(t, e) {
  let n = new ys();
  for (let i of t.getChildren()) switch (i.type) {
    case u.SelectorCombinator:
      if (e) {
        let o = i.getText().split("&");
        if (o.length === 1) {
          n.addAttr("name", o[0]);
          break;
        }
        n = e.cloneWithParent(), o[0] && n.findRoot().prepend(o[0]);
        for (let l = 1; l < o.length; l++) {
          if (l > 1) {
            let c = e.cloneWithParent();
            n.addChild(c.findRoot()), n = c;
          }
          n.append(o[l]);
        }
      }
      break;
    case u.SelectorPlaceholder:
      if (i.matches("@at-root")) return n;
    case u.ElementNameSelector:
      let r = i.getText();
      n.addAttr("name", r === "*" ? "element" : It(r));
      break;
    case u.ClassSelector:
      n.addAttr("class", It(i.getText().substring(1)));
      break;
    case u.IdentifierSelector:
      n.addAttr("id", It(i.getText().substring(1)));
      break;
    case u.MixinDeclaration:
      n.addAttr("class", i.getName());
      break;
    case u.PseudoSelector:
      n.addAttr(It(i.getText()), "");
      break;
    case u.AttributeSelector:
      let s = i,
        a = s.getIdentifier();
      if (a) {
        let o = s.getValue(),
          l = s.getOperator(),
          c;
        if (o && l) switch (It(l.getText())) {
          case "|=":
            c = `${Fn.remove(It(o.getText()))}-\u2026`;
            break;
          case "^=":
            c = `${Fn.remove(It(o.getText()))}\u2026`;
            break;
          case "$=":
            c = `\u2026${Fn.remove(It(o.getText()))}`;
            break;
          case "~=":
            c = ` \u2026 ${Fn.remove(It(o.getText()))} \u2026 `;
            break;
          case "*=":
            c = `\u2026${Fn.remove(It(o.getText()))}\u2026`;
            break;
          default:
            c = Fn.remove(It(o.getText()));
            break;
        }
        n.addAttr(It(a.getText()), c);
      }
      break;
  }
  return n;
}
function It(t) {
  let e = new Dt();
  e.setSource(t);
  let n = e.scanUnquotedString();
  return n ? n.text : t;
}
function $S(t) {
  switch (t.type) {
    case u.MixinDeclaration:
    case u.Stylesheet:
      return !0;
  }
  return !1;
}
function US(t) {
  if (t.matches("@at-root")) return null;
  let e = new ti(),
    n = [],
    i = t.getParent();
  if (i instanceof Ct) {
    let s = i.getParent();
    for (; s && !$S(s);) {
      if (s instanceof Ct) {
        if (s.getSelectors().matches("@at-root")) break;
        n.push(s);
      }
      s = s.getParent();
    }
  }
  let r = new tp(e);
  for (let s = n.length - 1; s >= 0; s--) {
    let a = n[s].getSelectors().getChild(0);
    a && r.processSelector(a);
  }
  return r.processSelector(t), e;
}