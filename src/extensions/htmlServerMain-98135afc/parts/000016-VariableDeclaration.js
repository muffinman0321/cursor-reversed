var R1,
  En,
  wu,
  hn,
  mi,
  Bs,
  _u,
  vu,
  dl = J(() => {
    "use strict";

    it();
    gu();
    Wr();
    An();
    Rt();
    R1 = He(ot());
    Ws();
    D1();
    En = ye.Snippet, wu = {
      title: "Suggest",
      command: "editor.action.triggerSuggest"
    };
    (function (t) {
      t.Enums = " ", t.Normal = "d", t.VendorPrefixed = "x", t.Term = "y", t.Variable = "z";
    })(hn || (hn = {}));
    mi = class {
      constructor(e = null, n, i) {
        this.variablePrefix = e, this.lsOptions = n, this.cssDataManager = i, this.completionParticipants = [];
      }
      configure(e) {
        this.defaultSettings = e;
      }
      getSymbolContext() {
        return this.symbolContext || (this.symbolContext = new qi(this.styleSheet)), this.symbolContext;
      }
      setCompletionParticipants(e) {
        this.completionParticipants = e || [];
      }
      async doComplete2(e, n, i, r, s = this.defaultSettings) {
        if (!this.lsOptions.fileSystemProvider || !this.lsOptions.fileSystemProvider.readDirectory) return this.doComplete(e, n, i, s);
        let a = new cl(this.lsOptions.fileSystemProvider.readDirectory),
          l = this.completionParticipants;
        this.completionParticipants = [a].concat(l);
        let o = this.doComplete(e, n, i, s);
        try {
          let c = await a.computeCompletions(e, r);
          return {
            isIncomplete: o.isIncomplete || c.isIncomplete,
            itemDefaults: o.itemDefaults,
            items: c.items.concat(o.items)
          };
        } finally {
          this.completionParticipants = l;
        }
      }
      doComplete(e, n, i, r) {
        this.offset = e.offsetAt(n), this.position = n, this.currentWord = $y(e, this.offset), this.defaultReplaceRange = te.create(be.create(this.position.line, this.position.character - this.currentWord.length), this.position), this.textDocument = e, this.styleSheet = i, this.documentSettings = r;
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
          this.nodePath = Lr(this.styleSheet, this.offset);
          for (let a = this.nodePath.length - 1; a >= 0; a--) {
            let l = this.nodePath[a];
            if (l instanceof ii) this.getCompletionsForDeclarationProperty(l.getParent(), s);else if (l instanceof Rr) l.parent instanceof Ir ? this.getVariableProposals(null, s) : this.getCompletionsForExpression(l, s);else if (l instanceof Wt) {
              let o = l.findAParent(C.ExtendsReference, C.Ruleset);
              if (o) if (o.type === C.ExtendsReference) this.getCompletionsForExtendsReference(o, l, s);else {
                let c = o;
                this.getCompletionsForSelector(c, c && c.isNested(), s);
              }
            } else if (l instanceof Zt) this.getCompletionsForFunctionArgument(l, l.getParent(), s);else if (l instanceof Pi) this.getCompletionsForDeclarations(l, s);else if (l instanceof di) this.getCompletionsForVariableDeclaration(l, s);else if (l instanceof Dt) this.getCompletionsForRuleSet(l, s);else if (l instanceof Ir) this.getCompletionsForInterpolation(l, s);else if (l instanceof si) this.getCompletionsForFunctionDeclaration(l, s);else if (l instanceof Or) this.getCompletionsForMixinReference(l, s);else if (l instanceof Xt) this.getCompletionsForFunctionArgument(null, l, s);else if (l instanceof Oi) this.getCompletionsForSupports(l, s);else if (l instanceof xn) this.getCompletionsForSupportsCondition(l, s);else if (l instanceof zi) this.getCompletionsForMediaCondition(l, s);else if (l instanceof Wi) this.getCompletionsForExtendsReference(l, null, s);else if (l.type === C.URILiteral) this.getCompletionForUriLiteralValue(l, s);else if (l.parent === null) this.getCompletionForTopLevel(s);else if (l.type === C.StringLiteral && this.isImportPathParent(l.parent.type)) this.getCompletionForImportPath(l, s);else continue;
            if (s.items.length > 0 || this.offset > l.offset) return this.finalize(s);
          }
          return this.getCompletionsForStylesheet(s), s.items.length === 0 && this.variablePrefix && this.currentWord.indexOf(this.variablePrefix) === 0 && this.getVariableProposals(null, s), this.finalize(s);
        } finally {
          this.position = null, this.currentWord = null, this.textDocument = null, this.styleSheet = null, this.symbolContext = null, this.defaultReplaceRange = null, this.nodePath = null;
        }
      }
      isImportPathParent(e) {
        return e === C.Import;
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
          let l,
            o,
            c = !1;
          e ? (l = this.getCompletionRange(e.getProperty()), o = a.name, vt(e.colonPosition) || (o += ": ", c = !0)) : (l = this.getCompletionRange(null), o = a.name + ": ", c = !0), !e && r && (o += "$0;"), e && !e.semicolonPosition && r && this.offset >= this.textDocument.offsetAt(l.end) && (o += "$0;");
          let h = {
            label: a.name,
            documentation: Qt(a, this.doesSupportMarkdown()),
            tags: Br(a) ? [Pt.Deprecated] : [],
            textEdit: Z.replace(l, o),
            insertTextFormat: ye.Snippet,
            kind: ee.Property
          };
          i && c && (h.command = wu);
          let u = (255 - (typeof a.relevance == "number" ? Math.min(Math.max(a.relevance, 0), 99) : 50)).toString(16),
            b = Pe(a.name, "-") ? hn.VendorPrefixed : hn.Normal;
          h.sortText = b + "_" + u, n.items.push(h);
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
          let a = jy(this.styleSheet, e);
          for (let l of a.getEntries()) n.items.push({
            label: l,
            textEdit: Z.replace(this.getCompletionRange(s), l),
            kind: ee.Value
          });
        }
        return this.getVariableProposals(s, n), this.getTermProposals(r, s, n), n;
      }
      getValueEnumProposals(e, n, i) {
        if (e.values) for (let r of e.values) {
          let s = r.name,
            a;
          if (Do(s, ")")) {
            let c = s.lastIndexOf("(");
            c !== -1 && (s = s.substring(0, c + 1) + "$1" + s.substring(c + 1), a = En);
          }
          let l = hn.Enums;
          Pe(r.name, "-") && (l += hn.VendorPrefixed);
          let o = {
            label: r.name,
            documentation: Qt(r, this.doesSupportMarkdown()),
            tags: Br(e) ? [Pt.Deprecated] : [],
            textEdit: Z.replace(this.getCompletionRange(n), s),
            sortText: l,
            kind: ee.Value,
            insertTextFormat: a
          };
          i.items.push(o);
        }
        return i;
      }
      getCSSWideKeywordProposals(e, n, i) {
        for (let r in lu) i.items.push({
          label: r,
          documentation: lu[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        for (let r in cu) {
          let s = jr(r);
          i.items.push({
            label: r,
            documentation: cu[r],
            textEdit: Z.replace(this.getCompletionRange(n), s),
            kind: ee.Function,
            insertTextFormat: En,
            command: Pe(r, "var") ? wu : void 0
          });
        }
        return i;
      }
      getCompletionsForInterpolation(e, n) {
        return this.offset >= e.offset + 2 && this.getVariableProposals(null, n), n;
      }
      getVariableProposals(e, n) {
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, Se.Variable);
        for (let r of i) {
          let s = Pe(r.name, "--") ? `var(${r.name})` : r.name,
            a = {
              label: r.name,
              documentation: r.value ? Gd(r.value) : r.value,
              textEdit: Z.replace(this.getCompletionRange(e), s),
              kind: ee.Variable,
              sortText: hn.Variable
            };
          if (typeof a.documentation == "string" && Qd(a.documentation) && (a.kind = ee.Color), r.node.type === C.FunctionParameter) {
            let l = r.node.getParent();
            l.type === C.MixinDeclaration && (a.detail = R1.t("argument from '{0}'", l.getName()));
          }
          n.items.push(a);
        }
        return n;
      }
      getVariableProposalsForCSSVarFunction(e) {
        let n = new Bs();
        this.styleSheet.acceptVisitor(new vu(n, this.offset));
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, Se.Variable);
        for (let r of i) {
          if (Pe(r.name, "--")) {
            let s = {
              label: r.name,
              documentation: r.value ? Gd(r.value) : r.value,
              textEdit: Z.replace(this.getCompletionRange(null), r.name),
              kind: ee.Variable
            };
            typeof s.documentation == "string" && Qd(s.documentation) && (s.kind = ee.Color), e.items.push(s);
          }
          n.remove(r.name);
        }
        for (let r of n.getEntries()) if (Pe(r, "--")) {
          let s = {
            label: r,
            textEdit: Z.replace(this.getCompletionRange(null), r),
            kind: ee.Variable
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
        if (n && n.parent && n.parent.type === C.Term && (n = n.getParent()), e.restrictions) for (let s of e.restrictions) {
          let a = il[s];
          if (a) for (let l of a) {
            let o = r + l;
            i.items.push({
              label: o,
              textEdit: Z.replace(this.getCompletionRange(n), o),
              kind: ee.Unit
            });
          }
        }
        return i;
      }
      getCompletionRange(e) {
        if (e && e.offset <= this.offset && this.offset <= e.end) {
          let n = e.end !== -1 ? this.textDocument.positionAt(e.end) : this.position,
            i = this.textDocument.positionAt(e.offset);
          if (i.line === n.line) return te.create(i, n);
        }
        return this.defaultReplaceRange;
      }
      getColorProposals(e, n, i) {
        for (let s in Ns) i.items.push({
          label: s,
          documentation: Ns[s],
          textEdit: Z.replace(this.getCompletionRange(n), s),
          kind: ee.Color
        });
        for (let s in nl) i.items.push({
          label: s,
          documentation: nl[s],
          textEdit: Z.replace(this.getCompletionRange(n), s),
          kind: ee.Value
        });
        let r = new Bs();
        this.styleSheet.acceptVisitor(new _u(r, this.offset));
        for (let s of r.getEntries()) i.items.push({
          label: s,
          textEdit: Z.replace(this.getCompletionRange(n), s),
          kind: ee.Color
        });
        for (let s of l1) i.items.push({
          label: s.label,
          detail: s.func,
          documentation: s.desc,
          textEdit: Z.replace(this.getCompletionRange(n), s.insertText),
          insertTextFormat: En,
          kind: ee.Function
        });
        return i;
      }
      getPositionProposals(e, n, i) {
        for (let r in iu) i.items.push({
          label: r,
          documentation: iu[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getRepeatStyleProposals(e, n, i) {
        for (let r in ru) i.items.push({
          label: r,
          documentation: ru[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getLineStyleProposals(e, n, i) {
        for (let r in su) i.items.push({
          label: r,
          documentation: su[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getLineWidthProposals(e, n, i) {
        for (let r of F1) i.items.push({
          label: r,
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getGeometryBoxProposals(e, n, i) {
        for (let r in ou) i.items.push({
          label: r,
          documentation: ou[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getBoxProposals(e, n, i) {
        for (let r in au) i.items.push({
          label: r,
          documentation: au[r],
          textEdit: Z.replace(this.getCompletionRange(n), r),
          kind: ee.Value
        });
        return i;
      }
      getImageProposals(e, n, i) {
        for (let r in hu) {
          let s = jr(r);
          i.items.push({
            label: r,
            documentation: hu[r],
            textEdit: Z.replace(this.getCompletionRange(n), s),
            kind: ee.Function,
            insertTextFormat: r !== s ? En : void 0
          });
        }
        return i;
      }
      getTimingFunctionProposals(e, n, i) {
        for (let r in du) {
          let s = jr(r);
          i.items.push({
            label: r,
            documentation: du[r],
            textEdit: Z.replace(this.getCompletionRange(n), s),
            kind: ee.Function,
            insertTextFormat: r !== s ? En : void 0
          });
        }
        return i;
      }
      getBasicShapeProposals(e, n, i) {
        for (let r in uu) {
          let s = jr(r);
          i.items.push({
            label: r,
            documentation: uu[r],
            textEdit: Z.replace(this.getCompletionRange(n), s),
            kind: ee.Function,
            insertTextFormat: r !== s ? En : void 0
          });
        }
        return i;
      }
      getCompletionsForStylesheet(e) {
        let n = this.styleSheet.findFirstChildBeforeOffset(this.offset);
        return n ? n instanceof Dt ? this.getCompletionsForRuleSet(n, e) : n instanceof Oi ? this.getCompletionsForSupports(n, e) : e : this.getCompletionForTopLevel(e);
      }
      getCompletionForTopLevel(e) {
        return this.cssDataManager.getAtDirectives().forEach(n => {
          e.items.push({
            label: n.name,
            textEdit: Z.replace(this.getCompletionRange(null), n.name),
            documentation: Qt(n, this.doesSupportMarkdown()),
            tags: Br(n) ? [Pt.Deprecated] : [],
            kind: ee.Keyword
          });
        }), this.getCompletionsForSelector(null, !1, e), e;
      }
      getCompletionsForRuleSet(e, n) {
        let i = e.getDeclarations();
        return i && i.endsWith("}") && this.offset >= i.end ? this.getCompletionForTopLevel(n) : !i || this.offset <= i.offset ? this.getCompletionsForSelector(e, e.isNested(), n) : this.getCompletionsForDeclarations(e.getDeclarations(), n);
      }
      getCompletionsForSelector(e, n, i) {
        let r = this.findInNodePath(C.PseudoSelector, C.IdentifierSelector, C.ClassSelector, C.ElementNameSelector);
        if (!r && this.hasCharacterAtPosition(this.offset - this.currentWord.length - 1, ":") && (this.currentWord = ":" + this.currentWord, this.hasCharacterAtPosition(this.offset - this.currentWord.length - 1, ":") && (this.currentWord = ":" + this.currentWord), this.defaultReplaceRange = te.create(be.create(this.position.line, this.position.character - this.currentWord.length), this.position)), this.cssDataManager.getPseudoClasses().forEach(c => {
          let h = jr(c.name),
            d = {
              label: c.name,
              textEdit: Z.replace(this.getCompletionRange(r), h),
              documentation: Qt(c, this.doesSupportMarkdown()),
              tags: Br(c) ? [Pt.Deprecated] : [],
              kind: ee.Function,
              insertTextFormat: c.name !== h ? En : void 0
            };
          Pe(c.name, ":-") && (d.sortText = hn.VendorPrefixed), i.items.push(d);
        }), this.cssDataManager.getPseudoElements().forEach(c => {
          let h = jr(c.name),
            d = {
              label: c.name,
              textEdit: Z.replace(this.getCompletionRange(r), h),
              documentation: Qt(c, this.doesSupportMarkdown()),
              tags: Br(c) ? [Pt.Deprecated] : [],
              kind: ee.Function,
              insertTextFormat: c.name !== h ? En : void 0
            };
          Pe(c.name, "::-") && (d.sortText = hn.VendorPrefixed), i.items.push(d);
        }), !n) {
          for (let c of C1) i.items.push({
            label: c,
            textEdit: Z.replace(this.getCompletionRange(r), c),
            kind: ee.Keyword
          });
          for (let c of A1) i.items.push({
            label: c,
            textEdit: Z.replace(this.getCompletionRange(r), c),
            kind: ee.Keyword
          });
        }
        let l = {};
        l[this.currentWord] = !0;
        let o = this.textDocument.getText();
        if (this.styleSheet.accept(c => {
          if (c.type === C.SimpleSelector && c.length > 0) {
            let h = o.substr(c.offset, c.length);
            return h.charAt(0) === "." && !l[h] && (l[h] = !0, i.items.push({
              label: h,
              textEdit: Z.replace(this.getCompletionRange(r), h),
              kind: ee.Keyword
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
        if (i instanceof kr) {
          let r = i;
          if (!vt(r.colonPosition) || this.offset <= r.colonPosition) return this.getCompletionsForDeclarationProperty(r, n);
          if (vt(r.semicolonPosition) && r.semicolonPosition < this.offset) return this.offset === r.semicolonPosition + 1 ? n : this.getCompletionsForDeclarationProperty(null, n);
          if (r instanceof tt) return this.getCompletionsForDeclarationValue(r, n);
        } else i instanceof Wi ? this.getCompletionsForExtendsReference(i, null, n) : this.currentWord && this.currentWord[0] === "@" ? this.getCompletionsForDeclarationProperty(null, n) : i instanceof Dt && this.getCompletionsForDeclarationProperty(null, n);
        return n;
      }
      getCompletionsForVariableDeclaration(e, n) {
        return this.offset && vt(e.colonPosition) && this.offset > e.colonPosition && this.getVariableProposals(e.getValue() || null, n), n;
      }
      getCompletionsForExpression(e, n) {
        let i = e.getParent();
        if (i instanceof Zt) return this.getCompletionsForFunctionArgument(i, i.getParent(), n), n;
        let r = e.findParent(C.Declaration);
        if (!r) return this.getTermProposals(void 0, null, n), n;
        let s = e.findChildAtOffset(this.offset, !0);
        return s ? s instanceof Li || s instanceof wt ? this.getCompletionsForDeclarationValue(r, n) : n : this.getCompletionsForDeclarationValue(r, n);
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
        let i = this.getSymbolContext().findSymbolsAtOffset(this.offset, Se.Mixin);
        for (let s of i) s.node instanceof ui && n.items.push(this.makeTermProposal(s, s.node.getParameters(), null));
        let r = e.getIdentifier() || null;
        return this.completionParticipants.forEach(s => {
          s.onCssMixinReference && s.onCssMixinReference({
            mixinName: this.currentWord,
            range: this.getCompletionRange(r)
          });
        }), n;
      }
      getTermProposals(e, n, i) {
        let r = this.getSymbolContext().findSymbolsAtOffset(this.offset, Se.Function);
        for (let s of r) s.node instanceof si && i.items.push(this.makeTermProposal(s, s.node.getParameters(), n));
        return i;
      }
      makeTermProposal(e, n, i) {
        let r = e.node,
          s = n.getChildren().map(l => l instanceof ri ? l.getName() : l.getText()),
          a = e.name + "(" + s.map((l, o) => "${" + (o + 1) + ":" + l + "}").join(", ") + ")";
        return {
          label: e.name,
          detail: e.name + "(" + s.join(", ") + ")",
          textEdit: Z.replace(this.getCompletionRange(i), a),
          insertTextFormat: En,
          kind: ee.Function,
          sortText: hn.Term
        };
      }
      getCompletionsForSupportsCondition(e, n) {
        let i = e.findFirstChildBeforeOffset(this.offset);
        if (i) {
          if (i instanceof tt) return !vt(i.colonPosition) || this.offset <= i.colonPosition ? this.getCompletionsForDeclarationProperty(i, n) : this.getCompletionsForDeclarationValue(i, n);
          if (i instanceof xn) return this.getCompletionsForSupportsCondition(i, n);
        }
        return vt(e.lParent) && this.offset > e.lParent && (!vt(e.rParent) || this.offset <= e.rParent) ? this.getCompletionsForDeclarationProperty(null, n) : n;
      }
      getCompletionsForSupports(e, n) {
        let i = e.getDeclarations();
        if (!i || this.offset <= i.offset) {
          let s = e.findFirstChildBeforeOffset(this.offset);
          return s instanceof xn ? this.getCompletionsForSupportsCondition(s, n) : n;
        }
        return this.getCompletionForTopLevel(n);
      }
      getCompletionsForMediaCondition(e, n) {
        let i = e.findFirstChildBeforeOffset(this.offset);
        if (i) {
          if (i instanceof Dr) {
            let s = i.getChild(0);
            if (s && this.offset > s.end) {
              let a = s.getText(),
                l = this.cssDataManager.getAtDirective("@media")?.descriptors?.find(o => o.name === a);
              if (l) return this.getValueEnumProposals(l, null, n);
            }
          } else if (i instanceof zi) return this.getCompletionsForMediaCondition(i, n);
        }
        let r = this.cssDataManager.getAtDirective("@media");
        for (let s of r?.descriptors || []) {
          let a,
            l = s.name;
          s.type === "discrete" && (s.values && (a = wu), l = `${s.name}: `), n.items.push({
            label: s.name,
            textEdit: Z.replace(this.getCompletionRange(null), l),
            documentation: Qt(s, this.doesSupportMarkdown()),
            tags: Br(s) ? [Pt.Deprecated] : [],
            kind: ee.Keyword,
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
          s = te.create(a, a);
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
        if (!vt(this.supportsMarkdown)) {
          if (!vt(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.lsOptions.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
          this.supportsMarkdown = Array.isArray(e) && e.indexOf(Ie.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
    Bs = class {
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
    _u = class {
      constructor(e, n) {
        this.entries = e, this.currentOffset = n;
      }
      visitNode(e) {
        return (e instanceof Ni || e instanceof Xt && h1(e)) && (this.currentOffset < e.offset || e.end < this.currentOffset) && this.entries.add(e.getText()), !0;
      }
    }, vu = class {
      constructor(e, n) {
        this.entries = e, this.currentOffset = n;
      }
      visitNode(e) {
        return e instanceof wt && e.isCustomProperty && (this.currentOffset < e.offset || e.end < this.currentOffset) && this.entries.add(e.getText()), !0;
      }
    };
  });
function P1(t, e) {
  let n = new $s();
  for (let i of t.getChildren()) switch (i.type) {
    case C.SelectorCombinator:
      if (e) {
        let l = i.getText().split("&");
        if (l.length === 1) {
          n.addAttr("name", l[0]);
          break;
        }
        n = e.cloneWithParent(), l[0] && n.findRoot().prepend(l[0]);
        for (let o = 1; o < l.length; o++) {
          if (o > 1) {
            let c = e.cloneWithParent();
            n.addChild(c.findRoot()), n = c;
          }
          n.append(l[o]);
        }
      }
      break;
    case C.SelectorPlaceholder:
      if (i.matches("@at-root")) return n;
    case C.ElementNameSelector:
      let r = i.getText();
      n.addAttr("name", r === "*" ? "element" : qt(r));
      break;
    case C.ClassSelector:
      n.addAttr("class", qt(i.getText().substring(1)));
      break;
    case C.IdentifierSelector:
      n.addAttr("id", qt(i.getText().substring(1)));
      break;
    case C.MixinDeclaration:
      n.addAttr("class", i.getName());
      break;
    case C.PseudoSelector:
      n.addAttr(qt(i.getText()), "");
      break;
    case C.AttributeSelector:
      let s = i,
        a = s.getIdentifier();
      if (a) {
        let l = s.getValue(),
          o = s.getOperator(),
          c;
        if (l && o) switch (qt(o.getText())) {
          case "|=":
            c = `${Mn.remove(qt(l.getText()))}-\u2026`;
            break;
          case "^=":
            c = `${Mn.remove(qt(l.getText()))}\u2026`;
            break;
          case "$=":
            c = `\u2026${Mn.remove(qt(l.getText()))}`;
            break;
          case "~=":
            c = ` \u2026 ${Mn.remove(qt(l.getText()))} \u2026 `;
            break;
          case "*=":
            c = `\u2026${Mn.remove(qt(l.getText()))}\u2026`;
            break;
          default:
            c = Mn.remove(qt(l.getText()));
            break;
        }
        n.addAttr(qt(a.getText()), c);
      }
      break;
  }
  return n;
}
function qt(t) {
  let e = new Nt();
  e.setSource(t);
  let n = e.scanUnquotedString();
  return n ? n.text : t;
}
function Vy(t) {
  switch (t.type) {
    case C.MixinDeclaration:
    case C.Stylesheet:
      return !0;
  }
  return !1;
}
function Gy(t) {
  if (t.matches("@at-root")) return null;
  let e = new fi(),
    n = [],
    i = t.getParent();
  if (i instanceof Dt) {
    let s = i.getParent();
    for (; s && !Vy(s);) {
      if (s instanceof Dt) {
        if (s.getSelectors().matches("@at-root")) break;
        n.push(s);
      }
      s = s.getParent();
    }
  }
  let r = new Su(e);
  for (let s = n.length - 1; s >= 0; s--) {
    let a = n[s].getSelectors().getChild(0);
    a && r.processSelector(a);
  }
  return r.processSelector(t), e;
}