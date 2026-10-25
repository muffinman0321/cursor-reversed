function Ue(e) {
  return m.languages.registerCompletionItemProvider({
    language: "jsonc",
    pattern: e
  }, {
    provideCompletionItems(r, s, t) {
      let o = F(r.getText(), r.offsetAt(s));
      if (Zr(r, o, s)) {
        if (r.fileName.endsWith(".code-workspace") && !ds(o, ["launch", "tasks"])) return [];
        let n = r.getWordRangeAtPosition(s, /\$\{[^"\}]*\}?/);
        return (!n || n.start.isEqual(s) || n.end.isEqual(s) && r.getText(n).endsWith("}")) && (n = new m.Range(s, s)), [{
          label: "workspaceFolder",
          detail: m.l10n.t("The path of the folder opened in VS Code")
        }, {
          label: "workspaceFolderBasename",
          detail: m.l10n.t("The name of the folder opened in VS Code without any slashes (/)")
        }, {
          label: "fileWorkspaceFolderBasename",
          detail: m.l10n.t("The current opened file workspace folder name without any slashes (/)")
        }, {
          label: "relativeFile",
          detail: m.l10n.t("The current opened file relative to ${workspaceFolder}")
        }, {
          label: "relativeFileDirname",
          detail: m.l10n.t("The current opened file's dirname relative to ${workspaceFolder}")
        }, {
          label: "file",
          detail: m.l10n.t("The current opened file")
        }, {
          label: "cwd",
          detail: m.l10n.t("The task runner's current working directory on startup")
        }, {
          label: "lineNumber",
          detail: m.l10n.t("The current selected line number in the active file")
        }, {
          label: "selectedText",
          detail: m.l10n.t("The current selected text in the active file")
        }, {
          label: "fileDirname",
          detail: m.l10n.t("The current opened file's dirname")
        }, {
          label: "fileExtname",
          detail: m.l10n.t("The current opened file's extension")
        }, {
          label: "fileBasename",
          detail: m.l10n.t("The current opened file's basename")
        }, {
          label: "fileBasenameNoExtension",
          detail: m.l10n.t("The current opened file's basename with no file extension")
        }, {
          label: "defaultBuildTask",
          detail: m.l10n.t("The name of the default build task. If there is not a single default build task then a quick pick is shown to choose the build task.")
        }, {
          label: "pathSeparator",
          detail: m.l10n.t("The character used by the operating system to separate components in file paths. Is also aliased to '/'.")
        }, {
          label: "extensionInstallFolder",
          detail: m.l10n.t("The path where an extension is installed."),
          param: "publisher.extension"
        }].map(i => ({
          label: `\${${i.label}}`,
          range: n,
          insertText: i.param ? new m.SnippetString(`\${${i.label}:`).appendPlaceholder(i.param).appendText("}") : `\${${i.label}}`,
          detail: i.detail
        }));
      }
      return [];
    }
  });
}
function Zr(e, r, s) {
  if (r.isAtPropertyKey) return !1;
  let t = r.previousNode;
  if (t && t.type === "string") {
    let o = e.offsetAt(s);
    return o > t.offset && o < t.offset + t.length;
  }
  return !1;
}
function ds(e, r) {
  return r.includes(e.path[0]);
}
function ms() {
  return [fs(), Ts()];
}
function fs() {
  return m.languages.registerCompletionItemProvider({
    pattern: "**/extensions.json"
  }, {
    provideCompletionItems(e, r, s) {
      let t = F(e.getText(), e.offsetAt(r));
      if (t.path[0] === "recommendations") {
        let o = Xr(e, t, r),
          n = C(e.getText());
        return q(n && n.recommendations || [], "", o, !1);
      }
      return [];
    }
  });
}
function Ts() {
  return m.languages.registerCompletionItemProvider({
    pattern: "**/*.code-workspace"
  }, {
    provideCompletionItems(e, r, s) {
      let t = F(e.getText(), e.offsetAt(r));
      if (t.path[0] === "extensions" && t.path[1] === "recommendations") {
        let o = Xr(e, t, r),
          n = C(e.getText()).extensions;
        return q(n && n.recommendations || [], "", o, !1);
      }
      return [];
    }
  });
}
function Xr(e, r, s) {
  let t = r.previousNode;
  if (t) {
    let o = e.positionAt(t.offset),
      n = e.positionAt(t.offset + t.length);
    if (o.isBeforeOrEqual(s) && n.isAfterOrEqual(s)) return new m.Range(o, n);
  }
  return new m.Range(s, s);
}
m.languages.registerDocumentSymbolProvider({
  pattern: "**/launch.json",
  language: "jsonc"
}, {
  provideDocumentSymbols(e, r) {
    let s = [],
      t = "",
      o = "",
      n = 0,
      i = 0;
    return Ve(e.getText(), {
      onObjectProperty: (a, c, l) => {
        o = a;
      },
      onLiteralValue: (a, c, l) => {
        o === "name" && (t = a);
      },
      onObjectBegin: (a, c) => {
        i++, i === 2 && (n = a);
      },
      onObjectEnd: (a, c) => {
        t && i === 2 && s.push(new m.SymbolInformation(t, m.SymbolKind.Object, new m.Range(e.positionAt(n), e.positionAt(a)))), i--;
      }
    }), s;
  }
}, {
  label: "Launch Targets"
});
function Es() {
  let e = new Map([[{
    language: "jsonc",
    pattern: "**/keybindings.json"
  }, [["*", "when"]]], [{
    language: "json",
    pattern: "**/package.json"
  }, [["contributes", "menus", "*", "*", "when"], ["contributes", "views", "*", "*", "when"], ["contributes", "viewsWelcome", "*", "when"], ["contributes", "keybindings", "*", "when"], ["contributes", "keybindings", "when"]]]]);
  return m.languages.registerCompletionItemProvider([...e.keys()], {
    async provideCompletionItems(r, s, t) {
      let o = F(r.getText(), r.offsetAt(s));
      if (o.isAtPropertyKey) return;
      let n = !1;
      for (let [u, p] of e) if (m.languages.match(u, r) && p.some(o.matches.bind(o))) {
        n = !0;
        break;
      }
      if (!n || !Zr(r, o, s)) return;
      let i = r.getWordRangeAtPosition(s, /[a-zA-Z.]+/) || new m.Range(s, s),
        a = i.with(void 0, s),
        c = await m.commands.executeCommand("getContextKeyInfo");
      if (t.isCancellationRequested || !c) return;
      let l = new m.CompletionList();
      for (let u of c) {
        let p = new m.CompletionItem(u.key, m.CompletionItemKind.Constant);
        p.detail = u.type, p.range = {
          replacing: i,
          inserting: a
        }, p.documentation = u.description, l.items.push(p);
      }
      return l;
    }
  });
}
0 && (module.exports = {
  activate
});