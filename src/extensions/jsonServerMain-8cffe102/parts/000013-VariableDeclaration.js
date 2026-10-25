var zr,
  bv,
  vv,
  Lo,
  kh = re(() => {
    "use strict";

    lr();
    cn();
    Th();
    Wr();
    Vr();
    at();
    zr = Xe(wt()), bv = [",", "}", "]"], vv = [":"], Lo = class {
      constructor(t, n = [], r = Promise, i = {}) {
        this.schemaService = t, this.contributions = n, this.promiseConstructor = r, this.clientCapabilities = i;
      }
      doResolve(t) {
        for (let n = this.contributions.length - 1; n >= 0; n--) {
          let r = this.contributions[n].resolveCompletion;
          if (r) {
            let i = r(t);
            if (i) return i;
          }
        }
        return this.promiseConstructor.resolve(t);
      }
      doComplete(t, n, r) {
        let i = {
            items: [],
            isIncomplete: !1
          },
          o = t.getText(),
          s = t.offsetAt(n),
          a = r.getNodeFromOffset(s, !0);
        if (this.isInComment(t, a ? a.offset : 0, s)) return Promise.resolve(i);
        if (a && s === a.offset + a.length && s > 0) {
          let _ = o[s - 1];
          (a.type === "object" && _ === "}" || a.type === "array" && _ === "]") && (a = a.parent);
        }
        let p = this.getCurrentWord(t, s),
          c;
        if (a && (a.type === "string" || a.type === "number" || a.type === "boolean" || a.type === "null")) c = X.create(t.positionAt(a.offset), t.positionAt(a.offset + a.length));else {
          let _ = s - p.length;
          _ > 0 && o[_ - 1] === '"' && _--, c = X.create(t.positionAt(_), n);
        }
        let l = !1,
          x = new Map(),
          f = {
            add: _ => {
              let y = _.label,
                w = x.get(y);
              if (w) w.documentation || (w.documentation = _.documentation), w.detail || (w.detail = _.detail), w.labelDetails || (w.labelDetails = _.labelDetails);else {
                if (y = y.replace(/[\n]/g, "\u21B5"), y.length > 60) {
                  let S = y.substr(0, 57).trim() + "...";
                  x.has(S) || (y = S);
                }
                _.textEdit = ke.replace(c, _.insertText), l && (_.commitCharacters = _.kind === qe.Property ? vv : bv), _.label = y, x.set(y, _), i.items.push(_);
              }
            },
            setAsIncomplete: () => {
              i.isIncomplete = !0;
            },
            error: _ => {
              console.error(_);
            },
            getNumberOfProposals: () => i.items.length
          };
        return this.schemaService.getSchemaForResource(t.uri, r).then(_ => {
          let y = [],
            w = !0,
            S = "",
            T;
          if (a && a.type === "string") {
            let u = a.parent;
            u && u.type === "property" && u.keyNode === a && (w = !u.valueNode, T = u, S = o.substr(a.offset + 1, a.length - 2), u && (a = u.parent));
          }
          if (a && a.type === "object") {
            if (a.offset === s) return i;
            a.properties.forEach(h => {
              (!T || T !== h) && x.set(h.keyNode.value, Ln.create("__"));
            });
            let v = "";
            w && (v = this.evaluateSeparatorAfter(t, t.offsetAt(c.end))), _ ? this.getPropertyCompletions(_, r, a, w, v, f) : this.getSchemaLessPropertyCompletions(r, a, S, f);
            let D = Br(a);
            this.contributions.forEach(h => {
              let d = h.collectPropertyCompletions(t.uri, D, p, w, v === "", f);
              d && y.push(d);
            }), !_ && p.length > 0 && o.charAt(s - p.length - 1) !== '"' && (f.add({
              kind: qe.Property,
              label: this.getLabelForValue(p),
              insertText: this.getInsertTextForProperty(p, void 0, !1, v),
              insertTextFormat: be.Snippet,
              documentation: ""
            }), f.setAsIncomplete());
          }
          let m = {};
          return _ ? this.getValueCompletions(_, r, a, s, t, f, m) : this.getSchemaLessValueCompletions(r, a, s, t, f), this.contributions.length > 0 && this.getContributedValueCompletions(r, a, s, t, f, y), this.promiseConstructor.all(y).then(() => {
            if (f.getNumberOfProposals() === 0) {
              let u = s;
              a && (a.type === "string" || a.type === "number" || a.type === "boolean" || a.type === "null") && (u = a.offset + a.length);
              let v = this.evaluateSeparatorAfter(t, u);
              this.addFillerValueCompletions(m, v, f);
            }
            return i;
          });
        });
      }
      getPropertyCompletions(t, n, r, i, o, s) {
        n.getMatchingSchemas(t.schema, r.offset).forEach(p => {
          if (p.node === r && !p.inverted) {
            let c = p.schema.properties;
            c && Object.keys(c).forEach(x => {
              let f = c[x];
              if (typeof f == "object" && !f.deprecationMessage && !f.doNotSuggest) {
                let _ = {
                  kind: qe.Property,
                  label: x,
                  insertText: this.getInsertTextForProperty(x, f, i, o),
                  insertTextFormat: be.Snippet,
                  filterText: this.getFilterTextForValue(x),
                  documentation: this.fromMarkup(f.markdownDescription) || f.description || ""
                };
                f.completionDetail !== void 0 && (_.detail = f.completionDetail), f.suggestSortText !== void 0 && (_.sortText = f.suggestSortText), _.insertText && un(_.insertText, `$1${o}`) && (_.command = {
                  title: "Suggest",
                  command: "editor.action.triggerSuggest"
                }), s.add(_);
              }
            });
            let l = p.schema.propertyNames;
            if (typeof l == "object" && !l.deprecationMessage && !l.doNotSuggest) {
              let x = (f, _, y, w) => {
                let S = {
                  kind: qe.Property,
                  label: f,
                  insertText: this.getInsertTextForProperty(f, void 0, i, o),
                  insertTextFormat: be.Snippet,
                  filterText: this.getFilterTextForValue(f),
                  documentation: _ || this.fromMarkup(l.markdownDescription) || l.description || "",
                  sortText: w,
                  detail: y
                };
                S.insertText && un(S.insertText, `$1${o}`) && (S.command = {
                  title: "Suggest",
                  command: "editor.action.triggerSuggest"
                }), s.add(S);
              };
              if (l.enum) for (let f = 0; f < l.enum.length; f++) {
                let _;
                l.markdownEnumDescriptions && f < l.markdownEnumDescriptions.length ? _ = this.fromMarkup(l.markdownEnumDescriptions[f]) : l.enumDescriptions && f < l.enumDescriptions.length && (_ = l.enumDescriptions[f]);
                let y = l.enumSortTexts?.[f],
                  w = l.enumDetails?.[f];
                x(l.enum[f], _, w, y);
              }
              if (l.examples) for (let f = 0; f < l.examples.length; f++) x(l.examples[f], void 0, void 0, void 0);
              l.const && x(l.const, void 0, l.completionDetail, l.suggestSortText);
            }
          }
        });
      }
      getSchemaLessPropertyCompletions(t, n, r, i) {
        let o = s => {
          s.properties.forEach(a => {
            let p = a.keyNode.value;
            i.add({
              kind: qe.Property,
              label: p,
              insertText: this.getInsertTextForValue(p, ""),
              insertTextFormat: be.Snippet,
              filterText: this.getFilterTextForValue(p),
              documentation: ""
            });
          });
        };
        if (n.parent) {
          if (n.parent.type === "property") {
            let s = n.parent.keyNode.value;
            t.visit(a => (a.type === "property" && a !== n.parent && a.keyNode.value === s && a.valueNode && a.valueNode.type === "object" && o(a.valueNode), !0));
          } else n.parent.type === "array" && n.parent.items.forEach(s => {
            s.type === "object" && s !== n && o(s);
          });
        } else n.type === "object" && i.add({
          kind: qe.Property,
          label: "$schema",
          insertText: this.getInsertTextForProperty("$schema", void 0, !0, ""),
          insertTextFormat: be.Snippet,
          documentation: "",
          filterText: this.getFilterTextForValue("$schema")
        });
      }
      getSchemaLessValueCompletions(t, n, r, i, o) {
        let s = r;
        if (n && (n.type === "string" || n.type === "number" || n.type === "boolean" || n.type === "null") && (s = n.offset + n.length, n = n.parent), !n) {
          o.add({
            kind: this.getSuggestionKind("object"),
            label: "Empty object",
            insertText: this.getInsertTextForValue({}, ""),
            insertTextFormat: be.Snippet,
            documentation: ""
          }), o.add({
            kind: this.getSuggestionKind("array"),
            label: "Empty array",
            insertText: this.getInsertTextForValue([], ""),
            insertTextFormat: be.Snippet,
            documentation: ""
          });
          return;
        }
        let a = this.evaluateSeparatorAfter(i, s),
          p = c => {
            c.parent && !hu(c.parent, r, !0) && o.add({
              kind: this.getSuggestionKind(c.type),
              label: this.getLabelTextForMatchingNode(c, i),
              insertText: this.getInsertTextForMatchingNode(c, i, a),
              insertTextFormat: be.Snippet,
              documentation: ""
            }), c.type === "boolean" && this.addBooleanValueCompletion(!c.value, a, o);
          };
        if (n.type === "property" && r > (n.colonOffset || 0)) {
          let c = n.valueNode;
          if (c && (r > c.offset + c.length || c.type === "object" || c.type === "array")) return;
          let l = n.keyNode.value;
          t.visit(x => (x.type === "property" && x.keyNode.value === l && x.valueNode && p(x.valueNode), !0)), l === "$schema" && n.parent && !n.parent.parent && this.addDollarSchemaCompletions(a, o);
        }
        if (n.type === "array") if (n.parent && n.parent.type === "property") {
          let c = n.parent.keyNode.value;
          t.visit(l => (l.type === "property" && l.keyNode.value === c && l.valueNode && l.valueNode.type === "array" && l.valueNode.items.forEach(p), !0));
        } else n.items.forEach(p);
      }
      getValueCompletions(t, n, r, i, o, s, a) {
        let p = i,
          c,
          l;
        if (r && (r.type === "string" || r.type === "number" || r.type === "boolean" || r.type === "null") && (p = r.offset + r.length, l = r, r = r.parent), !r) {
          this.addSchemaValueCompletions(t.schema, "", s, a);
          return;
        }
        if (r.type === "property" && i > (r.colonOffset || 0)) {
          let x = r.valueNode;
          if (x && i > x.offset + x.length) return;
          c = r.keyNode.value, r = r.parent;
        }
        if (r && (c !== void 0 || r.type === "array")) {
          let x = this.evaluateSeparatorAfter(o, p),
            f = n.getMatchingSchemas(t.schema, r.offset, l);
          for (let _ of f) if (_.node === r && !_.inverted && _.schema) {
            if (r.type === "array" && _.schema.items) {
              let y = s;
              if (_.schema.uniqueItems) {
                let w = new Set();
                r.children.forEach(S => {
                  S.type !== "array" && S.type !== "object" && w.add(this.getLabelForValue(Ot(S)));
                }), y = {
                  ...s,
                  add(S) {
                    w.has(S.label) || s.add(S);
                  }
                };
              }
              if (Array.isArray(_.schema.items)) {
                let w = this.findItemAtOffset(r, o, i);
                w < _.schema.items.length && this.addSchemaValueCompletions(_.schema.items[w], x, y, a);
              } else this.addSchemaValueCompletions(_.schema.items, x, y, a);
            }
            if (c !== void 0) {
              let y = !1;
              if (_.schema.properties) {
                let w = _.schema.properties[c];
                w && (y = !0, this.addSchemaValueCompletions(w, x, s, a));
              }
              if (_.schema.patternProperties && !y) {
                for (let w of Object.keys(_.schema.patternProperties)) if (Sn(w)?.test(c)) {
                  y = !0;
                  let T = _.schema.patternProperties[w];
                  this.addSchemaValueCompletions(T, x, s, a);
                }
              }
              if (_.schema.additionalProperties && !y) {
                let w = _.schema.additionalProperties;
                this.addSchemaValueCompletions(w, x, s, a);
              }
            }
          }
          c === "$schema" && !r.parent && this.addDollarSchemaCompletions(x, s), a.boolean && (this.addBooleanValueCompletion(!0, x, s), this.addBooleanValueCompletion(!1, x, s)), a.null && this.addNullValueCompletion(x, s);
        }
      }
      getContributedValueCompletions(t, n, r, i, o, s) {
        if (!n) this.contributions.forEach(a => {
          let p = a.collectDefaultCompletions(i.uri, o);
          p && s.push(p);
        });else if ((n.type === "string" || n.type === "number" || n.type === "boolean" || n.type === "null") && (n = n.parent), n && n.type === "property" && r > (n.colonOffset || 0)) {
          let a = n.keyNode.value,
            p = n.valueNode;
          if ((!p || r <= p.offset + p.length) && n.parent) {
            let c = Br(n.parent);
            this.contributions.forEach(l => {
              let x = l.collectValueCompletions(i.uri, c, a, o);
              x && s.push(x);
            });
          }
        }
      }
      addSchemaValueCompletions(t, n, r, i) {
        typeof t == "object" && (this.addEnumValueCompletions(t, n, r), this.addDefaultValueCompletions(t, n, r), this.collectTypes(t, i), Array.isArray(t.allOf) && t.allOf.forEach(o => this.addSchemaValueCompletions(o, n, r, i)), Array.isArray(t.anyOf) && t.anyOf.forEach(o => this.addSchemaValueCompletions(o, n, r, i)), Array.isArray(t.oneOf) && t.oneOf.forEach(o => this.addSchemaValueCompletions(o, n, r, i)));
      }
      addDefaultValueCompletions(t, n, r, i = 0) {
        let o = !1;
        if (st(t.default)) {
          let s = t.type,
            a = t.default;
          for (let c = i; c > 0; c--) a = [a], s = "array";
          let p = {
            kind: this.getSuggestionKind(s),
            label: this.getLabelForValue(a),
            insertText: this.getInsertTextForValue(a, n),
            insertTextFormat: be.Snippet
          };
          this.doesSupportsLabelDetails() ? p.labelDetails = {
            description: zr.t("Default value")
          } : p.detail = zr.t("Default value"), r.add(p), o = !0;
        }
        Array.isArray(t.examples) && t.examples.forEach(s => {
          let a = t.type,
            p = s;
          for (let c = i; c > 0; c--) p = [p], a = "array";
          r.add({
            kind: this.getSuggestionKind(a),
            label: this.getLabelForValue(p),
            insertText: this.getInsertTextForValue(p, n),
            insertTextFormat: be.Snippet
          }), o = !0;
        }), Array.isArray(t.defaultSnippets) && t.defaultSnippets.forEach(s => {
          let a = t.type,
            p = s.body,
            c = s.label,
            l,
            x;
          if (st(p)) {
            let f = t.type;
            for (let _ = i; _ > 0; _--) p = [p], f = "array";
            l = this.getInsertTextForSnippetValue(p, n), x = this.getFilterTextForSnippetValue(p), c = c || this.getLabelForSnippetValue(p);
          } else if (typeof s.bodyText == "string") {
            let f = "",
              _ = "",
              y = "";
            for (let w = i; w > 0; w--) f = f + y + `[
`, _ = _ + `
` + y + "]", y += "	", a = "array";
            l = f + y + s.bodyText.split(`
`).join(`
` + y) + _ + n, c = c || l, x = l.replace(/[\n]/g, "");
          } else return;
          r.add({
            kind: this.getSuggestionKind(a),
            label: c,
            documentation: this.fromMarkup(s.markdownDescription) || s.description,
            insertText: l,
            insertTextFormat: be.Snippet,
            filterText: x
          }), o = !0;
        }), !o && typeof t.items == "object" && !Array.isArray(t.items) && i < 5 && this.addDefaultValueCompletions(t.items, n, r, i + 1);
      }
      addEnumValueCompletions(t, n, r) {
        if (st(t.const) && r.add({
          kind: this.getSuggestionKind(t.type),
          label: this.getLabelForValue(t.const),
          insertText: this.getInsertTextForValue(t.const, n),
          insertTextFormat: be.Snippet,
          documentation: this.fromMarkup(t.markdownDescription) || t.description
        }), Array.isArray(t.enum)) for (let i = 0, o = t.enum.length; i < o; i++) {
          let s = t.enum[i],
            a = this.fromMarkup(t.markdownDescription) || t.description;
          t.markdownEnumDescriptions && i < t.markdownEnumDescriptions.length && this.doesSupportMarkdown() ? a = this.fromMarkup(t.markdownEnumDescriptions[i]) : t.enumDescriptions && i < t.enumDescriptions.length && (a = t.enumDescriptions[i]), r.add({
            kind: this.getSuggestionKind(t.type),
            label: this.getLabelForValue(s),
            insertText: this.getInsertTextForValue(s, n),
            insertTextFormat: be.Snippet,
            sortText: t.enumSortTexts?.[i],
            detail: t.enumDetails?.[i],
            documentation: a
          });
        }
      }
      collectTypes(t, n) {
        if (Array.isArray(t.enum) || st(t.const)) return;
        let r = t.type;
        Array.isArray(r) ? r.forEach(i => n[i] = !0) : r && (n[r] = !0);
      }
      addFillerValueCompletions(t, n, r) {
        t.object && r.add({
          kind: this.getSuggestionKind("object"),
          label: "{}",
          insertText: this.getInsertTextForGuessedValue({}, n),
          insertTextFormat: be.Snippet,
          detail: zr.t("New object"),
          documentation: ""
        }), t.array && r.add({
          kind: this.getSuggestionKind("array"),
          label: "[]",
          insertText: this.getInsertTextForGuessedValue([], n),
          insertTextFormat: be.Snippet,
          detail: zr.t("New array"),
          documentation: ""
        });
      }
      addBooleanValueCompletion(t, n, r) {
        r.add({
          kind: this.getSuggestionKind("boolean"),
          label: t ? "true" : "false",
          insertText: this.getInsertTextForValue(t, n),
          insertTextFormat: be.Snippet,
          documentation: ""
        });
      }
      addNullValueCompletion(t, n) {
        n.add({
          kind: this.getSuggestionKind("null"),
          label: "null",
          insertText: "null" + t,
          insertTextFormat: be.Snippet,
          documentation: ""
        });
      }
      addDollarSchemaCompletions(t, n) {
        this.schemaService.getRegisteredSchemaIds(i => i === "http" || i === "https").forEach(i => {
          i.startsWith("https://json-schema.org/draft-") && (i = i + "#"), n.add({
            kind: qe.Module,
            label: this.getLabelForValue(i),
            filterText: this.getFilterTextForValue(i),
            insertText: this.getInsertTextForValue(i, t),
            insertTextFormat: be.Snippet,
            documentation: ""
          });
        });
      }
      getLabelForValue(t) {
        return JSON.stringify(t);
      }
      getValueFromLabel(t) {
        return JSON.parse(t);
      }
      getFilterTextForValue(t) {
        return JSON.stringify(t);
      }
      getFilterTextForSnippetValue(t) {
        return JSON.stringify(t).replace(/\$\{\d+:([^}]+)\}|\$\d+/g, "$1");
      }
      getLabelForSnippetValue(t) {
        return JSON.stringify(t).replace(/\$\{\d+:([^}]+)\}|\$\d+/g, "$1");
      }
      getInsertTextForPlainText(t) {
        return t.replace(/[\\\$\}]/g, "\\$&");
      }
      getInsertTextForValue(t, n) {
        let r = JSON.stringify(t, null, "	");
        return r === "{}" ? "{$1}" + n : r === "[]" ? "[$1]" + n : this.getInsertTextForPlainText(r + n);
      }
      getInsertTextForSnippetValue(t, n) {
        return Io(t, "", i => typeof i == "string" && i[0] === "^" ? i.substr(1) : JSON.stringify(i)) + n;
      }
      getInsertTextForGuessedValue(t, n) {
        switch (typeof t) {
          case "object":
            return t === null ? "${1:null}" + n : this.getInsertTextForValue(t, n);
          case "string":
            let r = JSON.stringify(t);
            return r = r.substr(1, r.length - 2), r = this.getInsertTextForPlainText(r), '"${1:' + r + '}"' + n;
          case "number":
          case "boolean":
            return "${1:" + JSON.stringify(t) + "}" + n;
        }
        return this.getInsertTextForValue(t, n);
      }
      getSuggestionKind(t) {
        if (Array.isArray(t)) {
          let n = t;
          t = n.length > 0 ? n[0] : void 0;
        }
        if (!t) return qe.Value;
        switch (t) {
          case "string":
            return qe.Value;
          case "object":
            return qe.Module;
          case "property":
            return qe.Property;
          default:
            return qe.Value;
        }
      }
      getLabelTextForMatchingNode(t, n) {
        switch (t.type) {
          case "array":
            return "[]";
          case "object":
            return "{}";
          default:
            return n.getText().substr(t.offset, t.length);
        }
      }
      getInsertTextForMatchingNode(t, n, r) {
        switch (t.type) {
          case "array":
            return this.getInsertTextForValue([], r);
          case "object":
            return this.getInsertTextForValue({}, r);
          default:
            let i = n.getText().substr(t.offset, t.length) + r;
            return this.getInsertTextForPlainText(i);
        }
      }
      getInsertTextForProperty(t, n, r, i) {
        let o = this.getInsertTextForValue(t, "");
        if (!r) return o;
        let s = o + ": ",
          a,
          p = 0;
        if (n) {
          if (Array.isArray(n.defaultSnippets)) {
            if (n.defaultSnippets.length === 1) {
              let c = n.defaultSnippets[0].body;
              st(c) && (a = this.getInsertTextForSnippetValue(c, ""));
            }
            p += n.defaultSnippets.length;
          }
          if (n.enum && (!a && n.enum.length === 1 && (a = this.getInsertTextForGuessedValue(n.enum[0], "")), p += n.enum.length), st(n.const) && (a || (a = this.getInsertTextForGuessedValue(n.const, "")), p++), st(n.default) && (a || (a = this.getInsertTextForGuessedValue(n.default, "")), p++), Array.isArray(n.examples) && n.examples.length && (a || (a = this.getInsertTextForGuessedValue(n.examples[0], "")), p += n.examples.length), p === 0) {
            let c = Array.isArray(n.type) ? n.type[0] : n.type;
            switch (c || (n.properties ? c = "object" : n.items && (c = "array")), c) {
              case "boolean":
                a = "$1";
                break;
              case "string":
                a = '"$1"';
                break;
              case "object":
                a = "{$1}";
                break;
              case "array":
                a = "[$1]";
                break;
              case "number":
              case "integer":
                a = "${1:0}";
                break;
              case "null":
                a = "${1:null}";
                break;
              default:
                return o;
            }
          }
        }
        return (!a || p > 1) && (a = "$1"), s + a + i;
      }
      getCurrentWord(t, n) {
        let r = n - 1,
          i = t.getText();
        for (; r >= 0 && ` 	
\r\v":{[,]}`.indexOf(i.charAt(r)) === -1;) r--;
        return i.substring(r + 1, n);
      }
      evaluateSeparatorAfter(t, n) {
        let r = lt(t.getText(), !0);
        switch (r.setPosition(n), r.scan()) {
          case 5:
          case 2:
          case 4:
          case 17:
            return "";
          default:
            return ",";
        }
      }
      findItemAtOffset(t, n, r) {
        let i = lt(n.getText(), !0),
          o = t.items;
        for (let s = o.length - 1; s >= 0; s--) {
          let a = o[s];
          if (r > a.offset + a.length) return i.setPosition(a.offset + a.length), i.scan() === 5 && r >= i.getTokenOffset() + i.getTokenLength() ? s + 1 : s;
          if (r >= a.offset) return s;
        }
        return 0;
      }
      isInComment(t, n, r) {
        let i = lt(t.getText(), !1);
        i.setPosition(n);
        let o = i.scan();
        for (; o !== 17 && i.getTokenOffset() + i.getTokenLength() < r;) o = i.scan();
        return (o === 12 || o === 13) && i.getTokenOffset() <= r;
      }
      fromMarkup(t) {
        if (t && this.doesSupportMarkdown()) return {
          kind: Dt.Markdown,
          value: t
        };
      }
      doesSupportMarkdown() {
        if (!st(this.supportsMarkdown)) {
          let t = this.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
          this.supportsMarkdown = Array.isArray(t) && t.indexOf(Dt.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
      doesSupportsCommitCharacters() {
        return st(this.supportsCommitCharacters) || (this.labelDetailsSupport = this.clientCapabilities.textDocument?.completion?.completionItem?.commitCharactersSupport), this.supportsCommitCharacters;
      }
      doesSupportsLabelDetails() {
        return st(this.labelDetailsSupport) || (this.labelDetailsSupport = this.clientCapabilities.textDocument?.completion?.completionItem?.labelDetailsSupport), this.labelDetailsSupport;
      }
    };
  });
function gu(e) {
  if (e) return e.trim().replace(/[\\`*_{}[\]()<>#+\-.!]/g, "\\$&").replace(/(^ +)/mg, (t, n) => "&nbsp;".repeat(n.length)).replace(/( {2,})/g, (t, n) => " " + "&nbsp;".repeat(n.length - 1)).replace(/(\t+)/g, (t, n) => "&nbsp;".repeat(n.length * 4)).replace(/\n/g, `\\
`);
}
function _v(e) {
  return e.indexOf("`") !== -1 ? "`` " + e + " ``" : e;
}
var Fo,
  Oh = re(() => {
    "use strict";

    lr();
    at();
    Fo = class {
      constructor(t, n = [], r) {
        this.schemaService = t, this.contributions = n, this.promise = r || Promise;
      }
      doHover(t, n, r) {
        let i = t.offsetAt(n),
          o = r.getNodeFromOffset(i);
        if (!o || (o.type === "object" || o.type === "array") && i > o.offset + 1 && i < o.offset + o.length - 1) return this.promise.resolve(null);
        let s = o;
        if (o.type === "string") {
          let l = o.parent;
          if (l && l.type === "property" && l.keyNode === o && (o = l.valueNode, !o)) return this.promise.resolve(null);
        }
        let a = X.create(t.positionAt(s.offset), t.positionAt(s.offset + s.length)),
          p = l => ({
            contents: l,
            range: a
          }),
          c = Br(o);
        for (let l = this.contributions.length - 1; l >= 0; l--) {
          let f = this.contributions[l].getInfoContribution(t.uri, c);
          if (f) return f.then(_ => p(_));
        }
        return this.schemaService.getSchemaForResource(t.uri, r).then(l => {
          if (!l) return null;
          let x,
            f,
            _,
            y,
            w = r.getMatchingSchemas(l.schema, o.offset).filter(T => T.node === o && !T.inverted).map(T => T.schema);
          for (let T of w) if (x = x || T.title, f = f || T.markdownDescription || gu(T.description), T.enum) {
            let m = T.enum.indexOf(Ot(o));
            T.markdownEnumDescriptions ? _ = T.markdownEnumDescriptions[m] : T.enumDescriptions && (_ = gu(T.enumDescriptions[m])), _ && (y = T.enum[m], typeof y != "string" && (y = JSON.stringify(y)));
          }
          let S = "";
          return x && (S = gu(x)), f && (S.length > 0 && (S += `

`), S += f), _ && (S.length > 0 && (S += `

`), S += `\`${_v(y)}\`: ${_}`), p([S]);
        });
      }
    };
  });
function Mh(e) {
  if (e && typeof e == "object") {
    if (ft(e.allowComments)) return e.allowComments;
    if (e.allOf) for (let t of e.allOf) {
      let n = Mh(t);
      if (ft(n)) return n;
    }
  }
}
function Nh(e) {
  if (e && typeof e == "object") {
    if (ft(e.allowTrailingCommas)) return e.allowTrailingCommas;
    let t = e;
    if (ft(t.allowsTrailingCommas)) return t.allowsTrailingCommas;
    if (e.allOf) for (let n of e.allOf) {
      let r = Nh(n);
      if (ft(r)) return r;
    }
  }
}
function $o(e) {
  switch (e) {
    case "error":
      return Ae.Error;
    case "warning":
      return Ae.Warning;
    case "ignore":
      return;
  }
}
var Rh,
  Vo,
  wv,
  Ch = re(() => {
    "use strict";

    at();
    Rh = Xe(wt());
    Vr();
    Vo = class {
      constructor(t, n) {
        this.jsonSchemaService = t, this.promise = n, this.validationEnabled = !0;
      }
      configure(t) {
        t && (this.validationEnabled = t.validate !== !1, this.commentSeverity = t.allowComments ? void 0 : Ae.Error);
      }
      doValidation(t, n, r, i) {
        if (!this.validationEnabled) return this.promise.resolve([]);
        let o = [],
          s = {},
          a = c => {
            let l = c.range.start.line + " " + c.range.start.character + " " + c.message;
            s[l] || (s[l] = !0, o.push(c));
          },
          p = c => {
            let l = r?.trailingCommas ? $o(r.trailingCommas) : Ae.Error,
              x = r?.comments ? $o(r.comments) : this.commentSeverity,
              f = r?.schemaValidation ? $o(r.schemaValidation) : Ae.Warning,
              _ = r?.schemaRequest ? $o(r.schemaRequest) : Ae.Warning;
            if (c) {
              let y = (w, S, T) => {
                if (n.root && _) {
                  let m = n.root,
                    u = m.type === "object" ? m.properties[0] : void 0;
                  if (u && u.keyNode.value === "$schema") {
                    let v = u.valueNode || u,
                      D = X.create(t.positionAt(v.offset), t.positionAt(v.offset + v.length));
                    a(tt.create(D, w, _, S, "json", T));
                  } else {
                    let v = X.create(t.positionAt(m.offset), t.positionAt(m.offset + 1));
                    a(tt.create(v, w, _, S, "json", T));
                  }
                }
              };
              if (c.errors.length) {
                let w = c.errors[0];
                y(w.message, w.code, w.relatedInformation);
              } else if (f) {
                for (let S of c.warnings) y(S.message, S.code, S.relatedInformation);
                let w = n.validate(t, c.schema, f, r?.schemaDraft);
                w && w.forEach(a);
              }
              Mh(c.schema) && (x = void 0), Nh(c.schema) && (l = void 0);
            }
            for (let y of n.syntaxErrors) {
              if (y.code === ee.TrailingComma) {
                if (typeof l != "number") continue;
                y.severity = l;
              }
              a(y);
            }
            if (typeof x == "number") {
              let y = Rh.t("Comments are not permitted in JSON.");
              n.comments.forEach(w => {
                a(tt.create(w, y, x, ee.CommentNotPermitted));
              });
            }
            return o;
          };
        if (i) {
          let c = i.id || "schemaservice://untitled/" + wv++;
          return this.jsonSchemaService.registerExternalSchema({
            uri: c,
            schema: i
          }).getResolvedSchema().then(x => p(x));
        }
        return this.jsonSchemaService.getSchemaForResource(t.uri, n).then(c => p(c));
      }
      getLanguageStatus(t, n) {
        return {
          schemas: this.jsonSchemaService.getSchemaURIsForResource(t.uri, n)
        };
      }
    }, wv = 0;
  });
function Pe(e) {
  return e < 48 ? 0 : e <= 57 ? e - 48 : (e < 97 && (e += 32), e >= 97 && e <= 102 ? e - 97 + 10 : 0);
}
function jh(e) {
  if (e[0] === "#") switch (e.length) {
    case 4:
      return {
        red: Pe(e.charCodeAt(1)) * 17 / 255,
        green: Pe(e.charCodeAt(2)) * 17 / 255,
        blue: Pe(e.charCodeAt(3)) * 17 / 255,
        alpha: 1
      };
    case 5:
      return {
        red: Pe(e.charCodeAt(1)) * 17 / 255,
        green: Pe(e.charCodeAt(2)) * 17 / 255,
        blue: Pe(e.charCodeAt(3)) * 17 / 255,
        alpha: Pe(e.charCodeAt(4)) * 17 / 255
      };
    case 7:
      return {
        red: (Pe(e.charCodeAt(1)) * 16 + Pe(e.charCodeAt(2))) / 255,
        green: (Pe(e.charCodeAt(3)) * 16 + Pe(e.charCodeAt(4))) / 255,
        blue: (Pe(e.charCodeAt(5)) * 16 + Pe(e.charCodeAt(6))) / 255,
        alpha: 1
      };
    case 9:
      return {
        red: (Pe(e.charCodeAt(1)) * 16 + Pe(e.charCodeAt(2))) / 255,
        green: (Pe(e.charCodeAt(3)) * 16 + Pe(e.charCodeAt(4))) / 255,
        blue: (Pe(e.charCodeAt(5)) * 16 + Pe(e.charCodeAt(6))) / 255,
        alpha: (Pe(e.charCodeAt(7)) * 16 + Pe(e.charCodeAt(8))) / 255
      };
  }
}
var Eh = re(() => {
  "use strict";
});
function ln(e, t) {
  return X.create(e.positionAt(t.offset), e.positionAt(t.offset + t.length));
}
function Ah(e) {
  return Ot(e) || qh.t("<empty>");
}