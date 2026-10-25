function _O() {
  let n = [];
  for (let e of G.extensions.all) {
    let t = e.packageJSON?.contributes?.jsonValidation;
    if (Array.isArray(t)) for (let r of t) {
      let i = r.url;
      typeof i == "string" && (i[0] === "." && i[1] === "/" && (i = G.Uri.joinPath(e.extensionUri, i).toString(!1)), n.push({
        fullUri: i,
        extension: e,
        label: r.url
      }));
    }
  }
  return {
    findExtension(e) {
      for (let t of n) if (t.fullUri === e) return {
        label: t.label,
        detail: G.l10n.t("Configured by extension: {0}", t.extension.id),
        uri: G.Uri.parse(t.fullUri),
        buttons: [{
          iconPath: new G.ThemeIcon("extensions"),
          tooltip: G.l10n.t("Open Extension")
        }],
        buttonCommands: [() => G.commands.executeCommand("workbench.extensions.action.showExtensionsWithIds", [[t.extension.id]])]
      };
    }
  };
}
function vO(n) {
  let e = G.Uri.parse(n),
    t = G.workspace.getWorkspaceFolder(e),
    r = G.workspace.getConfiguration("json", e).inspect("schemas"),
    i = [],
    s = r?.workspaceFolderValue;
  if (t && Array.isArray(s)) for (let a of s) {
    let c = a.url;
    if (typeof c == "string") {
      let l = c;
      c[0] === "." && c[1] === "/" && (l = G.Uri.joinPath(t.uri, c).toString(!1)), i.push({
        fullUri: l,
        workspaceFolder: t,
        label: c
      });
    }
  }
  let o = r?.globalValue;
  if (Array.isArray(o)) for (let a of o) {
    let c = a.url;
    if (typeof c == "string") {
      let l = c;
      t && c[0] === "." && c[1] === "/" && (l = G.Uri.joinPath(t.uri, c).toString(!1)), i.push({
        fullUri: l,
        workspaceFolder: void 0,
        label: c
      });
    }
  }
  return {
    findSetting(a) {
      for (let c of i) if (c.fullUri === a) return {
        label: c.label,
        detail: c.workspaceFolder ? G.l10n.t("Configured in workspace settings") : G.l10n.t("Configured in user settings"),
        uri: G.Uri.parse(c.fullUri),
        buttons: [{
          iconPath: new G.ThemeIcon("gear"),
          tooltip: G.l10n.t("Open Settings")
        }],
        buttonCommands: [() => G.commands.executeCommand(c.workspaceFolder ? "workbench.action.openWorkspaceSettingsFile" : "workbench.action.openSettingsJson", ["json.schemas"])]
      };
    }
  };
}
function bO(n) {
  let e = _O(),
    t = vO(n.uri),
    r = [],
    i = [],
    s = [];
  for (let c of n.schemas) {
    let l = e.findExtension(c);
    if (l) {
      r.push(l);
      continue;
    }
    let d = t.findSetting(c);
    if (d) {
      i.push(d);
      continue;
    }
    s.push({
      label: c,
      uri: G.Uri.parse(c)
    });
  }
  let o = [...r, ...i, ...s];
  o.length === 0 && o.push({
    label: G.l10n.t("No schema configured for this file"),
    buttons: [{
      iconPath: new G.ThemeIcon("gear"),
      tooltip: G.l10n.t("Open Settings")
    }],
    buttonCommands: [() => G.commands.executeCommand("workbench.action.openSettingsJson", ["json.schemas"])]
  }), o.push({
    label: "",
    kind: G.QuickPickItemKind.Separator
  }), o.push({
    label: G.l10n.t("Learn more about JSON schema configuration..."),
    uri: G.Uri.parse("https://code.visualstudio.com/docs/languages/json#_json-schemas-and-settings")
  });
  let a = G.window.createQuickPick();
  a.placeholder = o.length ? G.l10n.t("Select the schema to use for {0}", n.uri) : void 0, a.items = o, a.show(), a.onDidAccept(() => {
    let c = a.selectedItems[0].uri;
    c && (G.commands.executeCommand("vscode.open", c), a.dispose());
  }), a.onDidTriggerItemButton(c => {
    let l = c.item.buttons?.indexOf(c.button);
    l !== void 0 && l >= 0 && c.item.buttonCommands && c.item.buttonCommands[l] && c.item.buttonCommands[l]();
  });
}
function Sv(n, e) {
  let t = G.languages.createLanguageStatusItem("json.projectStatus", n);
  t.name = G.l10n.t("JSON Validation Status"), t.severity = G.LanguageStatusSeverity.Information;
  let r = G.commands.registerCommand("_json.showAssociatedSchemaList", bO),
    i = G.window.onDidChangeActiveTextEditor(() => {
      s();
    });
  async function s() {
    let o = G.window.activeTextEditor?.document;
    if (o) try {
      t.text = "$(loading~spin)", t.detail = G.l10n.t("Loading JSON info"), t.command = void 0;
      let a = (await e(o.uri.toString())).schemas;
      t.detail = void 0, a.length === 0 ? (t.text = G.l10n.t("No schema validation"), t.detail = G.l10n.t("no JSON schema configured")) : a.length === 1 ? (t.text = G.l10n.t("Schema validated"), t.detail = G.l10n.t("JSON schema configured")) : (t.text = G.l10n.t("Schema validated"), t.detail = G.l10n.t("multiple JSON schemas configured")), t.command = {
        command: "_json.showAssociatedSchemaList",
        title: G.l10n.t("Show Schemas"),
        arguments: [{
          schemas: a,
          uri: o.uri.toString()
        }]
      };
    } catch (a) {
      t.text = G.l10n.t("Unable to compute used schemas: {0}", a.message), t.detail = void 0, t.command = void 0;
    } else t.text = G.l10n.t("Unable to compute used schemas: No document"), t.detail = void 0, t.command = void 0;
  }
  return s(), G.Disposable.from(t, i, r);
}
function Dv(n) {
  let e,
    t = new Map(),
    r = [];
  r.push(G.window.onDidChangeActiveTextEditor(s => {
    e?.dispose(), e = void 0;
    let o = s?.document;
    if (o) {
      let a = t.get(o);
      a !== void 0 && (e = n(a));
    }
  })), r.push(G.workspace.onDidCloseTextDocument(s => {
    t.delete(s);
  }));
  function i(s, o) {
    o === !1 ? (t.delete(s), e && s === G.window.activeTextEditor?.document && (e.dispose(), e = void 0)) : (t.set(s, o), s === G.window.activeTextEditor?.document && (!e || o !== t.get(s)) && (e?.dispose(), e = n(o)));
  }
  return {
    update: i,
    dispose() {
      e?.dispose(), r.forEach(s => s.dispose()), r.length = 0, e = void 0, t.clear();
    }
  };
}
var CO = "workbench.action.openSettings",
  wO = G.l10n.t("Configure");
function Pv(n, e, t) {
  let r = G.languages.createLanguageStatusItem("json.documentSymbolsStatus", n);
  return r.name = G.l10n.t("JSON Outline Status"), r.severity = G.LanguageStatusSeverity.Warning, r.text = G.l10n.t("Outline"), r.detail = G.l10n.t("only {0} document symbols shown for performance reasons", t), r.command = {
    command: CO,
    arguments: [e],
    title: wO
  }, G.Disposable.from(r);
}
var Us = require("vscode");
function Tv() {
  let n = new Us.EventEmitter(),
    e = new Set(),
    t = new Set();
  function r() {
    let s = e,
      o = t;
    e = new Set(), e.add("json"), e.add("jsonc"), e.add("snippets"), t = new Set(), t.add("jsonc"), t.add("snippets");
    for (let a of Us.extensions.allAcrossExtensionHosts) {
      let c = a.packageJSON?.contributes?.jsonLanguageParticipants;
      if (Array.isArray(c)) for (let l of c) {
        let d = l.languageId;
        typeof d == "string" && (e.add(d), l.comments === !0 && t.add(d));
      }
    }
    return !Rv(e, s) || !Rv(t, o);
  }
  r();
  let i = Us.extensions.onDidChange(s => {
    r() && n.fire();
  });
  return {
    onDidChange: n.event,
    get documentSelector() {
      return Array.from(e);
    },
    hasLanguage(s) {
      return e.has(s);
    },
    useComments(s) {
      return t.has(s);
    },
    dispose: () => i.dispose()
  };
}
function Rv(n, e) {
  if (n.size !== e.size) return !1;
  for (let t of n) if (!e.has(t)) return !1;
  return !0;
}
var Nv;
(e => e.type = new Be.RequestType("vscode/content"))(Nv ||= {});
var xa;
(e => e.type = new Be.NotificationType("json/schemaContent"))(xa ||= {});
var Fv;
(e => e.type = new Be.RequestType("json/validate"))(Fv ||= {});
var Lv;
(e => e.type = new Be.RequestType("json/languageStatus"))(Lv ||= {});
var Av;
(e => e.type = new Be.RequestType("json/validateContent"))(Av ||= {});
var kv;
(e => e.type = new Be.RequestType("json/sort"))(kv ||= {});
var qa;
(e => e.type = new Be.NotificationType("json/schemaAssociations"))(qa ||= {});
var it;
(d => (d.enableFormatter = "json.format.enable", d.enableKeepLines = "json.format.keepLines", d.enableValidation = "json.validate.enable", d.enableSchemaDownload = "json.schemaDownload.enable", d.maxItemsComputed = "json.maxItemsComputed", d.editorFoldingMaximumRegions = "editor.foldingMaximumRegions", d.editorColorDecoratorsLimit = "editor.colorDecoratorsLimit", d.editorSection = "editor", d.foldingMaximumRegions = "foldingMaximumRegions", d.colorDecoratorsLimit = "colorDecoratorsLimit"))(it ||= {});
var bh = z.l10n.t("JSON Language Server"),
  Ma = 5e3,
  Ov = 5e3,
  Ev = 5e3,
  xv = 5e3,
  qv = 5e3;
async function $v(n, e, t) {
  let r = Tv();
  n.subscriptions.push(r);
  let i = await Mv(n, r, e, t),
    s;
  return r.onDidChange(() => {
    s && s.dispose(), s = t.timer.setTimeout(async () => {
      if (i) {
        t.logOutputChannel.info("Extensions have changed, restarting JSON server..."), t.logOutputChannel.info("");
        let o = i;
        i = void 0, await o.dispose(), i = await Mv(n, r, e, t);
      }
    }, 2e3);
  }), {
    dispose: async () => {
      s?.dispose(), await i?.dispose();
    }
  };
}
async function Mv(n, e, t, r) {
  let i = [],
    s,
    o = e.documentSelector,
    a = z.window.createStatusBarItem("status.json.resolveError", z.StatusBarAlignment.Right, 0);
  a.name = z.l10n.t("JSON: Schema Resolution Error"), a.text = "$(alert)", i.push(a);
  let c = new Map(),
    l = !0,
    d = !1,
    h = Dv(O => Pv(o, it.maxItemsComputed, O));
  i.push(h), i.push(z.commands.registerCommand("json.clearCache", async () => {
    if (d && r.schemaRequests.clearCache) {
      let O = await r.schemaRequests.clearCache();
      await g.sendNotification(xa.type, O);
    }
    z.window.showInformationMessage(z.l10n.t("JSON schema cache cleared."));
  })), i.push(z.commands.registerCommand("json.validate", async (O, F) => (await g.sendRequest(Av.type, {
    schemaUri: O.toString(),
    content: F
  })).map(g.protocol2CodeConverter.asDiagnostic))), i.push(z.commands.registerCommand("json.sort", async () => {
    if (d) {
      let O = z.window.activeTextEditor;
      if (O) {
        let F = O.options,
          $ = await H(O.document, F.tabSize, F.insertSpaces);
        (await O.edit(ee => {
          for (let ce of $) ee.replace(g.protocol2CodeConverter.asRange(ce.range), ce.newText);
        })) || z.window.showErrorMessage(z.l10n.t("Failed to sort the JSONC document, please consider opening an issue."));
      }
    }
  }));
  function p(O, F) {
    let $ = F.findIndex(vh);
    if ($ !== -1) {
      let K = F[$];
      c.set(O.toString(), K.message), l || (F = F.filter(ee => !vh(ee))), z.window.activeTextEditor && z.window.activeTextEditor.document.uri.toString() === O.toString() && a.show();
    }
    return F;
  }
  let m = {
    documentSelector: o,
    initializationOptions: {
      handledSchemaProtocols: ["file"],
      provideFormatter: !1,
      customCapabilities: {
        rangeFormatting: {
          editLimit: 1e4
        }
      }
    },
    synchronize: {
      configurationSection: ["json", "http"],
      fileEvents: z.workspace.createFileSystemWatcher("**/*.json")
    },
    middleware: {
      workspace: {
        didChangeConfiguration: () => g.sendNotification(Be.DidChangeConfigurationNotification.type, {
          settings: Iv()
        })
      },
      provideDiagnostics: async (O, F, $, K) => {
        let ee = await K(O, F, $);
        if (ee && ee.kind === Be.DocumentDiagnosticReportKind.Full) {
          let ce = O instanceof z.Uri ? O : O.uri;
          ee.items = p(ce, ee.items);
        }
        return ee;
      },
      handleDiagnostics: (O, F, $) => {
        F = p(O, F), $(O, F);
      },
      provideCompletionItem(O, F, $, K, ee) {
        function ce(pe) {
          let ie = pe.range;
          ie instanceof z.Range && ie.end.isAfter(F) && ie.start.isBeforeOrEqual(F) && (pe.range = {
            inserting: new z.Range(ie.start, F),
            replacing: ie
          }), pe.documentation instanceof z.MarkdownString && (pe.documentation = jv(pe.documentation));
        }
        function ue(pe) {
          return pe && (Array.isArray(pe) ? pe : pe.items).forEach(ce), pe;
        }
        let te = ee(O, F, $, K);
        return Ws(te) ? te.then(ue) : ue(te);
      },
      provideHover(O, F, $, K) {
        function ee(ue) {
          return ue && Array.isArray(ue.contents) && (ue.contents = ue.contents.map(te => te instanceof z.MarkdownString ? jv(te) : te)), ue;
        }
        let ce = K(O, F, $);
        return Ws(ce) ? ce.then(ee) : ee(ce);
      },
      provideFoldingRanges(O, F, $, K) {
        let ee = K(O, F, $);
        return Ws(ee), ee;
      },
      provideDocumentColors(O, F, $) {
        let K = $(O, F);
        return Ws(K), K;
      },
      provideDocumentSymbols(O, F, $) {
        function K(te) {
          return te.reduce((pe, ie) => pe + 1 + K(ie.children), 0);
        }
        function ee(te) {
          return te[0] instanceof z.DocumentSymbol;
        }
        function ce(te) {
          return Array.isArray(te) && (ee(te) ? K(te) : te.length) > Ma ? h.update(O, Ma) : h.update(O, !1), te;
        }
        let ue = $(O, F);
        return Ws(ue) ? ue.then(ce) : ce(ue);
      }
    }
  };
  m.outputChannel = r.logOutputChannel;
  let g = t("json", bh, m);
  g.registerProposedFeatures();
  let y = {};
  g.onRequest(Nv.type, async O => {
    let F = z.Uri.parse(O),
      $ = F.toString();
    if (F.scheme === "untitled") throw new Be.ResponseError(3, z.l10n.t("Unable to load {0}", $));
    if (F.scheme === "vscode") try {
      r.logOutputChannel.info("read schema from vscode: " + $), A(F);
      let K = await z.workspace.fs.readFile(F);
      return new TextDecoder().decode(K);
    } catch (K) {
      throw new Be.ResponseError(5, K.toString(), K);
    } else if (F.scheme !== "http" && F.scheme !== "https") try {
      let K = await z.workspace.openTextDocument(F);
      return y[$] = !0, K.getText();
    } catch (K) {
      throw new Be.ResponseError(2, K.toString(), K);
    } else if (l) {
      r.telemetry && F.authority === "schema.management.azure.com" && r.telemetry.sendTelemetryEvent("json.schema", {
        schemaURL: $
      });
      try {
        return await r.schemaRequests.getContent($);
      } catch (K) {
        throw new Be.ResponseError(4, K.toString());
      }
    } else throw new Be.ResponseError(1, z.l10n.t("Downloading schemas is disabled through setting '{0}'", it.enableSchemaDownload));
  }), await g.start(), d = !0;
  let R = O => y[O] ? (g.sendNotification(xa.type, O), !0) : !1,
    T = O => {
      if (!O) return;
      let F = O.document.uri.toString();
      F && c.has(F) ? a.show() : a.hide();
    },
    v = O => {
      R(O) && delete y[O], c.delete(O);
    },
    D = new Map();
  i.push(new z.Disposable(() => {
    for (let O of D.values()) O.dispose();
  }));
  let A = O => {
    let F = O.toString();
    if (!D.has(F)) try {
      let $ = z.workspace.createFileSystemWatcher(new z.RelativePattern(O, "*")),
        K = te => {
          r.logOutputChannel.info("schema change detected " + te.toString()), g.sendNotification(xa.type, F);
        },
        ee = $.onDidCreate(K),
        ce = $.onDidChange(K),
        ue = $.onDidDelete(() => {
          let te = D.get(F);
          te && (te.dispose(), D.delete(F));
        });
      D.set(F, z.Disposable.from($, ee, ce, ue));
    } catch {
      r.logOutputChannel.info("Problem installing a file system watcher for " + F);
    }
  };
  i.push(z.workspace.onDidChangeTextDocument(O => R(O.document.uri.toString()))), i.push(z.workspace.onDidCloseTextDocument(O => v(O.uri.toString()))), i.push(z.window.onDidChangeActiveTextEditor(T));
  let E = () => {
    if (z.window.activeTextEditor) {
      a.text = "$(watch)";
      let O = z.window.activeTextEditor.document.uri.toString();
      g.sendRequest(Fv.type, O).then(F => {
        let $ = F.findIndex(vh);
        if ($ !== -1) {
          let K = F[$];
          c.set(O, K.message);
        } else a.hide();
        a.text = "$(alert)";
      });
    }
  };
  i.push(z.commands.registerCommand("_json.retryResolveSchema", E)), g.sendNotification(qa.type, await _h()), i.push(z.extensions.onDidChange(async O => {
    g.sendNotification(qa.type, await _h());
  }));
  let w = z.workspace.createFileSystemWatcher(new z.RelativePattern(z.Uri.parse("vscode://schemas-associations/"), "**/schemas-associations.json"));
  i.push(w), i.push(w.onDidChange(async O => {
    g.sendNotification(qa.type, await _h());
  })), S(), i.push({
    dispose: () => s && s.dispose()
  }), x(), i.push(z.workspace.onDidChangeConfiguration(O => {
    O.affectsConfiguration(it.enableFormatter) ? S() : O.affectsConfiguration(it.enableSchemaDownload) ? x() : (O.affectsConfiguration(it.editorFoldingMaximumRegions) || O.affectsConfiguration(it.editorColorDecoratorsLimit)) && g.sendNotification(Be.DidChangeConfigurationNotification.type, {
      settings: Iv()
    });
  })), i.push(Sv(o, O => g.sendRequest(Lv.type, O)));
  function S() {
    let O = z.workspace.getConfiguration().get(it.enableFormatter);
    !O && s ? (s.dispose(), s = void 0) : O && !s && (s = z.languages.registerDocumentRangeFormattingEditProvider(o, {
      provideDocumentRangeFormattingEdits(F, $, K, ee) {
        let ce = z.workspace.getConfiguration("files", F),
          ue = {
            trimTrailingWhitespace: ce.get("trimTrailingWhitespace"),
            trimFinalNewlines: ce.get("trimFinalNewlines"),
            insertFinalNewline: ce.get("insertFinalNewline")
          },
          te = {
            textDocument: g.code2ProtocolConverter.asTextDocumentIdentifier(F),
            range: g.code2ProtocolConverter.asRange($),
            options: g.code2ProtocolConverter.asFormattingOptions(K, ue)
          };
        return g.sendRequest(Be.DocumentRangeFormattingRequest.type, te, ee).then(g.protocol2CodeConverter.asTextEdits, pe => (g.handleFailedRequest(Be.DocumentRangeFormattingRequest.type, void 0, pe, []), Promise.resolve([])));
      }
    }));
  }
  function x() {
    l = z.workspace.getConfiguration().get(it.enableSchemaDownload) !== !1, l ? (a.tooltip = z.l10n.t("Unable to resolve schema. Click to retry."), a.command = "_json.retryResolveSchema", E()) : (a.tooltip = z.l10n.t("Downloading schemas is disabled. Click to configure."), a.command = {
      command: "workbench.action.openSettings",
      arguments: [it.enableSchemaDownload],
      title: ""
    });
  }
  async function H(O, F = 4, $ = !0) {
    let K = z.workspace.getConfiguration("files", O),
      ee = {
        tabSize: Number(F),
        insertSpaces: !!$,
        trimTrailingWhitespace: K.get("trimTrailingWhitespace"),
        trimFinalNewlines: K.get("trimFinalNewlines"),
        insertFinalNewline: K.get("insertFinalNewline")
      },
      ce = {
        uri: O.uri.toString(),
        options: ee
      };
    return (await g.sendRequest(kv.type, ce)).map(te => new z.TextEdit(new z.Range(te.range.start.line, te.range.start.character, te.range.end.line, te.range.end.character), te.newText));
  }
  return {
    dispose: async () => {
      await g.stop(), i.forEach(O => O.dispose()), s?.dispose();
    }
  };
}
async function _h() {
  return SO().concat(await DO());
}
function SO() {
  let n = [];
  return z.extensions.allAcrossExtensionHosts.forEach(e => {
    let t = e.packageJSON;
    if (t && t.contributes && t.contributes.jsonValidation) {
      let r = t.contributes.jsonValidation;
      Array.isArray(r) && r.forEach(i => {
        let {
          fileMatch: s,
          url: o
        } = i;
        if (typeof s == "string" && (s = [s]), Array.isArray(s) && typeof o == "string") {
          let a = o;
          a[0] === "." && a[1] === "/" && (a = z.Uri.joinPath(e.extensionUri, a).toString()), s = s.map(c => (c[0] === "%" ? (c = c.replace(/%APP_SETTINGS_HOME%/, "/User"), c = c.replace(/%MACHINE_SETTINGS_HOME%/, "/Machine"), c = c.replace(/%APP_WORKSPACES_HOME%/, "/Workspaces")) : c.match(/^(\w+:\/\/|\/|!)/) || (c = "/" + c), c)), n.push({
            fileMatch: s,
            uri: a
          });
        }
      });
    }
  }), n;
}
async function DO() {
  let n = [];
  try {
    let e = await z.workspace.fs.readFile(z.Uri.parse("vscode://schemas-associations/schemas-associations.json")),
      t = new TextDecoder().decode(e),
      r = JSON.parse(t);
    for (let i of Object.keys(r)) n.push({
      fileMatch: r[i],
      uri: i
    });
  } catch {}
  return n;
}
function Iv() {
  let n = z.workspace.getConfiguration(),
    e = z.workspace.getConfiguration("http"),
    t = d => Math.trunc(Math.max(0, Number(d))) || 5e3;
  Ma = t(z.workspace.getConfiguration().get(it.maxItemsComputed));
  let r = z.workspace.getConfiguration(it.editorSection, {
      languageId: "json"
    }),
    i = z.workspace.getConfiguration(it.editorSection, {
      languageId: "jsonc"
    });
  Ov = t(r.get(it.foldingMaximumRegions)), Ev = t(i.get(it.foldingMaximumRegions)), xv = t(r.get(it.colorDecoratorsLimit)), qv = t(i.get(it.colorDecoratorsLimit));
  let s = [],
    o = {
      http: {
        proxy: e.get("proxy"),
        proxyStrictSSL: e.get("proxyStrictSSL")
      },
      json: {
        validate: {
          enable: n.get(it.enableValidation)
        },
        format: {
          enable: n.get(it.enableFormatter)
        },
        keepLines: {
          enable: n.get(it.enableKeepLines)
        },
        schemas: s,
        resultLimit: Ma + 1,
        jsonFoldingLimit: Ov + 1,
        jsoncFoldingLimit: Ev + 1,
        jsonColorDecoratorLimit: xv + 1,
        jsoncColorDecoratorLimit: qv + 1
      }
    },
    a = (d, h, p) => {
      if (d) for (let m of d) {
        let g = PO(m, p);
        if (g) {
          let y = {
            url: g,
            fileMatch: m.fileMatch,
            folderUri: h,
            schema: m.schema
          };
          s.push(y);
        }
      }
    },
    c = z.workspace.workspaceFolders ?? [],
    l = z.workspace.getConfiguration("json", null).inspect("schemas");
  if (l) if (a(l.globalValue, void 0, void 0), z.workspace.workspaceFile) {
    if (l.workspaceValue) {
      let d = z.Uri.joinPath(z.workspace.workspaceFile, "..");
      a(l.workspaceValue, void 0, d);
    }
    for (let d of c) {
      let h = d.uri,
        p = z.workspace.getConfiguration("json", h).inspect("schemas");
      a(p?.workspaceFolderValue, h.toString(!1), h);
    }
  } else l.workspaceValue && c.length === 1 && a(l.workspaceValue, void 0, c[0].uri);
  return o;
}
function PO(n, e) {
  let t = n.url;
  return t ? e && (t[0] === "." || t[0] === "/") && (t = z.Uri.joinPath(e, t).toString(!1)) : n.schema && (t = n.schema.id || `vscode://schemas/custom/${encodeURIComponent(Ea(n.schema).toString(16))}`), t;
}
function Ws(n) {
  return n && n.then;
}
function jv(n) {
  let e = new z.MarkdownString(n.value, !0);
  return e.isTrusted = n.isTrusted, e;
}
function vh(n) {
  return n.code === 768;
}
var Qs = Yi(zb()),
  Yh = require("fs"),
  Xb = Yi(require("path")),
  Ka = Yi(Bb());
var m0 = {
    dispose: () => {}
  },
  y0 = (n, e, t) => m0,
  Xs = class {
    constructor(e, t) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = y0;
    }
    sendTelemetryEvent(e, t, r) {}
    sendRawTelemetryEvent(e, t, r) {}
    sendDangerousTelemetryEvent(e, t, r) {}
    sendTelemetryErrorEvent(e, t, r) {}
    sendDangerousTelemetryErrorEvent(e, t, r) {}
    dispose() {
      return Promise.resolve();
    }
  };
var Vi = require("fs"),
  Js = Yi(require("path")),
  Vb = require("crypto"),
  Gb = "json-schema-cache",
  Wa = class {
    constructor(e, t) {
      this.schemaCacheLocation = e;
      this.globalState = t;
      let r = t.get(Gb, {}),
        i = {};
      for (let s in r) {
        let {
          etag: o,
          fileName: a,
          updateTime: c
        } = r[s];
        typeof o == "string" && typeof a == "string" && typeof c == "number" && (i[s] = {
          etag: o,
          fileName: a,
          updateTime: c
        });
      }
      this.cacheInfo = i;
    }
    getETag(e) {
      return this.cacheInfo[e]?.etag;
    }
    getLastUpdatedInHours(e) {
      let t = this.cacheInfo[e]?.updateTime;
      if (t !== void 0) return (new Date().getTime() - t) / 1e3 / 60 / 60;
    }
    async putSchema(e, t, r) {
      try {
        let i = _0(e);
        await Vi.promises.writeFile(Js.join(this.schemaCacheLocation, i), r);
        let s = {
          etag: t,
          fileName: i,
          updateTime: new Date().getTime()
        };
        this.cacheInfo[e] = s;
      } catch {
        delete this.cacheInfo[e];
      } finally {
        await this.updateMemento();
      }
    }
    async getSchemaIfUpdatedSince(e, t) {
      let r = this.getLastUpdatedInHours(e);
      if (r !== void 0 && r < t) return this.loadSchemaFile(e, this.cacheInfo[e], !1);
    }
    async getSchema(e, t, r) {
      let i = this.cacheInfo[e];
      if (i) {
        if (i.etag === t) return this.loadSchemaFile(e, i, r);
        this.deleteSchemaFile(e, i);
      }
    }
    async loadSchemaFile(e, t, r) {
      let i = Js.join(this.schemaCacheLocation, t.fileName);
      try {
        let s = (await Vi.promises.readFile(i)).toString();
        return r && (t.updateTime = new Date().getTime()), s;
      } catch {
        delete this.cacheInfo[e];
        return;
      } finally {
        await this.updateMemento();
      }
    }
    async deleteSchemaFile(e, t) {
      let r = Js.join(this.schemaCacheLocation, t.fileName);
      delete this.cacheInfo[e], await this.updateMemento();
      try {
        await Vi.promises.rm(r);
      } catch {}
    }
    getCacheInfo() {
      return this.cacheInfo;
    }
    async updateMemento() {
      try {
        await this.globalState.update(Gb, this.cacheInfo);
      } catch {}
    }
    async clearCache() {
      let e = Object.keys(this.cacheInfo);
      try {
        let t = await Vi.promises.readdir(this.schemaCacheLocation);
        for (let r of t) try {
          await Vi.promises.unlink(Js.join(this.schemaCacheLocation, r));
        } catch {}
      } catch {} finally {
        this.cacheInfo = {}, await this.updateMemento();
      }
      return e;
    }
  };
function _0(n) {
  return `${(0, Vb.createHash)("sha256").update(n).digest("hex")}.schema.json`;
}
var za;
async function v0(n) {
  let e = await C0(n),
    t = new Xs("");
  n.subscriptions.push(t);
  let r = gr.window.createOutputChannel(bh, {
    log: !0
  });
  n.subscriptions.push(r);
  let i = `./server/${e.main.indexOf("/dist/") !== -1 ? "dist" : "out"}/node/jsonServerMain`,
    s = n.asAbsolutePath(i),
    o = {
      execArgv: ["--nolazy", "--inspect=" + (6e3 + Math.round(Math.random() * 999))]
    },
    a = {
      run: {
        module: s,
        transport: Qs.TransportKind.ipc
      },
      debug: {
        module: s,
        transport: Qs.TransportKind.ipc,
        options: o
      }
    },
    c = (h, p, m) => new Qs.LanguageClient(h, p, a, m),
    l = {
      setTimeout(h, p, ...m) {
        let g = setTimeout(h, p, ...m);
        return {
          dispose: () => clearTimeout(g)
        };
      }
    };
  process.env.VSCODE_L10N_BUNDLE_LOCATION = gr.l10n.uri?.toString() ?? "";
  let d = await S0(n, r);
  za = await $v(n, c, {
    schemaRequests: d,
    telemetry: t,
    timer: l,
    logOutputChannel: r
  });
}
async function b0() {
  za && (await za.dispose(), za = void 0);
}
async function C0(n) {
  let e = n.asAbsolutePath("./package.json");
  try {
    return JSON.parse((await Yh.promises.readFile(e)).toString());
  } catch (t) {
    return console.log(`Problems reading ${e}: ${t}`), {
      name: "",
      version: "",
      main: ""
    };
  }
}
var w0 = 48;
async function S0(n, e) {
  let t,
    r = n.globalStorageUri,
    i;
  if (r.scheme === "file") {
    let a = Xb.join(r.fsPath, "json-schema-cache");
    await Yh.promises.mkdir(a, {
      recursive: !0
    });
    let c = new Wa(a, n.globalState);
    e.trace(`[json schema cache] initial state: ${JSON.stringify(c.getCacheInfo(), null, " ")}`), t = c, i = async () => {
      let l = await c.clearCache();
      return e.trace(`[json schema cache] cache cleared. Previously cached schemas: ${l.join(", ")}`), l;
    };
  }
  let s = a => typeof a?.status == "number",
    o = async (a, c) => {
      let l = {
        "Accept-Encoding": "gzip, deflate",
        "User-Agent": `${gr.env.appName} (${gr.env.appHost})`
      };
      c && (l["If-None-Match"] = c);
      try {
        e.trace(`[json schema cache] Requesting schema ${a} etag ${c}...`);
        let d = await (0, Ka.xhr)({
          url: a,
          followRedirects: 5,
          headers: l
        });
        if (t) {
          let h = d.headers.etag;
          typeof h == "string" ? (e.trace(`[json schema cache] Storing schema ${a} etag ${h} in cache`), await t.putSchema(a, h, d.responseText)) : e.trace(`[json schema cache] Response: schema ${a} no etag`);
        }
        return d.responseText;
      } catch (d) {
        if (s(d)) {
          if (d.status === 304 && c && t) {
            e.trace(`[json schema cache] Response: schema ${a} unchanged etag ${c}`);
            let p = await t.getSchema(a, c, !0);
            return p ? (e.trace(`[json schema cache] Get schema ${a} etag ${c} from cache`), p) : o(a);
          }
          let h = (0, Ka.getErrorStatusDescription)(d.status);
          throw h && d.responseText && (h = `${h}
${d.responseText.substring(0, 200)}`), h || (h = d.toString()), e.trace(`[json schema cache] Respond schema ${a} error ${h}`), h;
        }
        throw d;
      }
    };
  return {
    getContent: async a => {
      if (t && /^https?:\/\/json\.schemastore\.org\//.test(a)) {
        let c = await t.getSchemaIfUpdatedSince(a, w0);
        if (c) return e.logLevel === gr.LogLevel.Trace && e.trace(`[json schema cache] Schema ${a} from cache without request (last accessed ${t.getLastUpdatedInHours(a)} hours ago)`), c;
      }
      return o(a, t?.getETag(a));
    },
    clearCache: i
  };
}
0 && (module.exports = {
  activate,
  deactivate
});