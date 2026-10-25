function Hg(t, e) {
  let n = 0,
    i = t.length;
  if (i === 0) return 0;
  for (; n < i;) {
    let r = Math.floor((n + i) / 2);
    e(t[r]) ? i = r : n = r + 1;
  }
  return n;
}
function Gh(t, e) {
  return t.indexOf(e) !== -1;
}
function ws(...t) {
  let e = [];
  for (let n of t) for (let i of n) Gh(e, i) || e.push(i);
  return e;
}
var Ko = Z(() => {
  "use strict";
});
var Jo,
  Kh,
  gr,
  Jh,
  Si,
  Yh = Z(() => {
    "use strict";

    Je();
    Ko();
    Jo = class {
      constructor(e, n) {
        this.offset = e, this.length = n, this.symbols = [], this.parent = null, this.children = [];
      }
      addChild(e) {
        this.children.push(e), e.setParent(this);
      }
      setParent(e) {
        this.parent = e;
      }
      findScope(e, n = 0) {
        return this.offset <= e && this.offset + this.length > e + n || this.offset === e && this.length === n ? this.findInScope(e, n) : null;
      }
      findInScope(e, n = 0) {
        let i = e + n,
          r = Hg(this.children, a => a.offset > i);
        if (r === 0) return this;
        let s = this.children[r - 1];
        return s.offset <= e && s.offset + s.length >= e + n ? s.findInScope(e, n) : this;
      }
      addSymbol(e) {
        this.symbols.push(e);
      }
      getSymbol(e, n) {
        for (let i = 0; i < this.symbols.length; i++) {
          let r = this.symbols[i];
          if (r.name === e && r.type === n) return r;
        }
        return null;
      }
      getSymbols() {
        return this.symbols;
      }
    }, Kh = class extends Jo {
      constructor() {
        super(0, Number.MAX_VALUE);
      }
    }, gr = class {
      constructor(e, n, i, r) {
        this.name = e, this.value = n, this.node = i, this.type = r;
      }
    }, Jh = class {
      constructor(e) {
        this.scope = e;
      }
      addSymbol(e, n, i, r) {
        if (e.offset !== -1) {
          let s = this.scope.findScope(e.offset, e.length);
          s && s.addSymbol(new gr(n, i, e, r));
        }
      }
      addScope(e) {
        if (e.offset !== -1) {
          let n = this.scope.findScope(e.offset, e.length);
          if (n && (n.offset !== e.offset || n.length !== e.length)) {
            let i = new Jo(e.offset, e.length);
            return n.addChild(i), i;
          }
          return n;
        }
        return null;
      }
      addSymbolToChildScope(e, n, i, r, s) {
        if (e && e.offset !== -1) {
          let a = this.addScope(e);
          a && a.addSymbol(new gr(i, r, n, s));
        }
      }
      visitNode(e) {
        switch (e.type) {
          case u.Keyframe:
            return this.addSymbol(e, e.getName(), void 0, re.Keyframe), !0;
          case u.CustomPropertyDeclaration:
            return this.visitCustomPropertyDeclarationNode(e);
          case u.VariableDeclaration:
            return this.visitVariableDeclarationNode(e);
          case u.Ruleset:
            return this.visitRuleSet(e);
          case u.MixinDeclaration:
            return this.addSymbol(e, e.getName(), void 0, re.Mixin), !0;
          case u.FunctionDeclaration:
            return this.addSymbol(e, e.getName(), void 0, re.Function), !0;
          case u.FunctionParameter:
            return this.visitFunctionParameterNode(e);
          case u.Declarations:
            return this.addScope(e), !0;
          case u.For:
            let n = e,
              i = n.getDeclarations();
            return i && n.variable && this.addSymbolToChildScope(i, n.variable, n.variable.getName(), void 0, re.Variable), !0;
          case u.Each:
            {
              let r = e,
                s = r.getDeclarations();
              if (s) {
                let a = r.getVariables().getChildren();
                for (let o of a) this.addSymbolToChildScope(s, o, o.getName(), void 0, re.Variable);
              }
              return !0;
            }
        }
        return !0;
      }
      visitRuleSet(e) {
        let n = this.scope.findScope(e.offset, e.length);
        if (n) for (let i of e.getSelectors().getChildren()) i instanceof Pt && i.getChildren().length === 1 && n.addSymbol(new gr(i.getChild(0).getText(), void 0, i, re.Rule));
        return !0;
      }
      visitVariableDeclarationNode(e) {
        let n = e.getValue() ? e.getValue().getText() : void 0;
        return this.addSymbol(e, e.getName(), n, re.Variable), !0;
      }
      visitFunctionParameterNode(e) {
        let n = e.getParent().getDeclarations();
        if (n) {
          let i = e.getDefaultValue(),
            r = i ? i.getText() : void 0;
          this.addSymbolToChildScope(n, e, e.getName(), r, re.Variable);
        }
        return !0;
      }
      visitCustomPropertyDeclarationNode(e) {
        let n = e.getValue() ? e.getValue().getText() : "";
        return this.addCSSVariable(e.getProperty(), e.getProperty().getName(), n, re.Variable), !0;
      }
      addCSSVariable(e, n, i, r) {
        e.offset !== -1 && this.scope.addSymbol(new gr(n, i, e, r));
      }
    }, Si = class {
      constructor(e) {
        this.global = new Kh(), e.acceptVisitor(new Jh(this.global));
      }
      findSymbolsAtOffset(e, n) {
        let i = this.global.findScope(e, 0),
          r = [],
          s = {};
        for (; i;) {
          let a = i.getSymbols();
          for (let o = 0; o < a.length; o++) {
            let l = a[o];
            l.type === n && !s[l.name] && (r.push(l), s[l.name] = !0);
          }
          i = i.parent;
        }
        return r;
      }
      internalFindSymbol(e, n) {
        let i = e;
        if (e.parent instanceof Qt && e.parent.getParent() instanceof he && (i = e.parent.getParent().getDeclarations()), e.parent instanceof At && e.parent.getParent() instanceof xt) {
          let a = e.parent.getParent().getIdentifier();
          if (a) {
            let o = this.internalFindSymbol(a, [re.Function]);
            o && (i = o.node.getDeclarations());
          }
        }
        if (!i) return null;
        let r = e.getText(),
          s = this.global.findScope(i.offset, i.length);
        for (; s;) {
          for (let a = 0; a < n.length; a++) {
            let o = n[a],
              l = s.getSymbol(r, o);
            if (l) return l;
          }
          s = s.parent;
        }
        return null;
      }
      evaluateReferenceTypes(e) {
        if (e instanceof ze) {
          let i = e.referenceTypes;
          if (i) return i;
          {
            if (e.isCustomProperty) return [re.Variable];
            let r = ug(e);
            if (r) {
              let s = r.getNonPrefixedPropertyName();
              if ((s === "animation" || s === "animation-name") && r.getValue() && r.getValue().offset === e.offset) return [re.Keyframe];
            }
          }
        } else if (e instanceof Qn) return [re.Variable];
        return e.findAParent(u.Selector, u.ExtendsReference) ? [re.Rule] : null;
      }
      findSymbolFromNode(e) {
        if (!e) return null;
        for (; e.type === u.Interpolation;) e = e.getParent();
        let n = this.evaluateReferenceTypes(e);
        return n ? this.internalFindSymbol(e, n) : null;
      }
      matchesSymbol(e, n) {
        if (!e) return !1;
        for (; e.type === u.Interpolation;) e = e.getParent();
        if (!e.matches(n.name)) return !1;
        let i = this.evaluateReferenceTypes(e);
        return !i || i.indexOf(n.type) === -1 ? !1 : this.internalFindSymbol(e, i) === n;
      }
      findSymbol(e, n, i) {
        let r = this.global.findScope(i);
        for (; r;) {
          let s = r.getSymbol(e, n);
          if (s) return s;
          r = r.parent;
        }
        return null;
      }
    };
  });
function wr(t) {
  return Ft.dirname(vt.parse(t)).toString(!0);
}
function ft(t, ...e) {
  return Ft.joinPath(vt.parse(t), ...e).toString(!0);
}
var Yo = Z(() => {
  "use strict";

  ir();
});
function Xh(t) {
  return Fe(t, "'") || Fe(t, '"') ? t.slice(1, -1) : t;
}
function NS(t, e, n) {
  let i,
    r = t.lastIndexOf("/");
  if (r === -1) i = n;else {
    let s = e.slice(r + 1),
      a = Qo(n.end, -s.length),
      o = s.indexOf(" "),
      l;
    o !== -1 ? l = Qo(a, o) : l = n.end, i = ee.create(a, l);
  }
  return i;
}
function WS(t, e, n) {
  return e ? (t = t + "/", {
    label: Xo(t),
    kind: J.Folder,
    textEdit: V.replace(n, Xo(t)),
    command: {
      title: "Suggest",
      command: "editor.action.triggerSuggest"
    }
  }) : {
    label: Xo(t),
    kind: J.File,
    textEdit: V.replace(n, Xo(t))
  };
}
function Xo(t) {
  return t.replace(/(\s|\(|\)|,|"|')/g, "\\$1");
}
function Qo(t, e) {
  return Ee.create(t.line, t.character + e);
}
function LS(t, e, n) {
  let i = Qo(t.start, e),
    r = Qo(t.end, n);
  return ee.create(i, r);
}
var Zo,
  zS,
  Gg = Z(() => {
    "use strict";

    Et();
    wn();
    Yo();
    Zo = class {
      constructor(e) {
        this.readDirectory = e, this.literalCompletions = [], this.importCompletions = [];
      }
      onCssURILiteralValue(e) {
        this.literalCompletions.push(e);
      }
      onCssImportPath(e) {
        this.importCompletions.push(e);
      }
      async computeCompletions(e, n) {
        let i = {
          items: [],
          isIncomplete: !1
        };
        for (let r of this.literalCompletions) {
          let s = r.uriValue,
            a = Xh(s);
          if (a === "." || a === "..") i.isIncomplete = !0;else {
            let o = await this.providePathSuggestions(s, r.position, r.range, e, n);
            for (let l of o) i.items.push(l);
          }
        }
        for (let r of this.importCompletions) {
          let s = r.pathValue,
            a = Xh(s);
          if (a === "." || a === "..") i.isIncomplete = !0;else {
            let o = await this.providePathSuggestions(s, r.position, r.range, e, n);
            e.languageId === "scss" && o.forEach(l => {
              Fe(l.label, "_") && oo(l.label, ".scss") && (l.textEdit ? l.textEdit.newText = l.label.slice(1, -5) : l.label = l.label.slice(1, -5));
            });
            for (let l of o) i.items.push(l);
          }
        }
        return i;
      }
      async providePathSuggestions(e, n, i, r, s) {
        let a = Xh(e),
          o = Fe(e, "'") || Fe(e, '"'),
          l = o ? a.slice(0, n.character - (i.start.character + 1)) : a.slice(0, n.character - i.start.character),
          c = r.uri,
          h = o ? LS(i, 1, -1) : i,
          m = NS(l, a, h),
          w = l.substring(0, l.lastIndexOf("/") + 1),
          y = s.resolveReference(w || ".", c);
        if (y) try {
          let O = [],
            H = await this.readDirectory(y);
          for (let [oe, X] of H) oe.charCodeAt(0) !== zS && (X === Ye.Directory || ft(y, oe) !== c) && O.push(WS(oe, X === Ye.Directory, m));
          return O;
        } catch {}
        return [];
      }
    }, zS = 46;
  });
function _r(t) {
  return !!(t.status && (t.status === "nonstandard" || t.status === "obsolete"));
}
function Sr(t) {
  return t.replace(/\(\)$/, "($1)");
}
function qS(t, e) {
  let n = e.getFullPropertyName(),
    i = new _s();
  function r(o) {
    return (o instanceof ze || o instanceof gi || o instanceof bi) && i.add(o.getText()), !0;
  }
  function s(o) {
    let l = o.getFullPropertyName();
    return n === l;
  }
  function a(o) {
    if (o instanceof Ve && o !== e && s(o)) {
      let l = o.getValue();
      l && l.accept(r);
    }
    return !0;
  }
  return t.accept(a), i;
}
function jS(t, e) {
  let n = e - 1,
    i = t.getText();
  for (; n >= 0 && ` 	
\r":{[()]},*>+`.indexOf(i.charAt(n)) === -1;) n--;
  return i.substring(n + 1, e);
}