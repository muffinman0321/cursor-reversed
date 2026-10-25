var IAa = class {
  constructor(e) {
    this._instantiationService = e;
  }
  createResourceLabel(e) {
    const t = this._instantiationService.createInstance(rst, e, {});
    return {
      setUri(n, i = {}) {
        n ? t.element.setFile(n, {
          strikethrough: i.strikethrough
        }) : t.element.clear();
      },
      dispose() {
        t.dispose();
      }
    };
  }
};
IAa = re([C(0, wt)], IAa), I(), Si(), ut(), ni(), dn(), Em(), zXt(), Gc(), $i(), Id();
var L0k = class extends vt {
    constructor() {
      super({
        id: "multiDiffEditor.goToFile",
        title: De(7854, "Open File"),
        icon: Oe.goToFile,
        precondition: Uv.isEqualTo(jme.ID),
        menu: {
          when: Uv.isEqualTo(jme.ID),
          id: Le.MultiDiffEditorFileToolbar,
          order: 22,
          group: "navigation"
        }
      });
    }
    async run(e, ...t) {
      const n = t[0],
        i = e.get(hn),
        r = i.activeEditorPane;
      let s;
      if (!(r instanceof jme)) return;
      const o = r.tryGetCodeEditor(n);
      o && (s = o.editor.getSelections() ?? void 0);
      let a = n;
      const c = r.findDocumentDiffItem(n);
      c && c.goToFileUri && (a = c.goToFileUri), await i.openEditor({
        resource: a,
        options: {
          selection: s?.[0],
          selectionRevealType: 1
        }
      });
    }
  },
  N0k = class extends vt {
    constructor() {
      super({
        id: "multiDiffEditor.collapseAll",
        title: De(7855, "Collapse All Diffs"),
        icon: Oe.collapseAll,
        precondition: he.and(he.equals("activeEditor", jme.ID), he.not("multiDiffEditorAllCollapsed")),
        menu: {
          when: he.and(he.equals("activeEditor", jme.ID), he.not("multiDiffEditorAllCollapsed")),
          id: Le.EditorTitle,
          group: "navigation",
          order: 100
        },
        f1: !0
      });
    }
    async run(e, ...t) {
      const i = K2(t, e.get(hn), e.get(ys), e.get(fu)).groupedEditors[0];
      if (!i) return;
      const r = i.editors[0];
      r instanceof MH && (await r.getViewModel()).collapseAll();
    }
  },
  O0k = class extends vt {
    constructor() {
      super({
        id: "multiDiffEditor.expandAll",
        title: De(7856, "Expand All Diffs"),
        icon: Oe.expandAll,
        precondition: he.and(he.equals("activeEditor", jme.ID), he.has("multiDiffEditorAllCollapsed")),
        menu: {
          when: he.and(he.equals("activeEditor", jme.ID), he.has("multiDiffEditorAllCollapsed")),
          id: Le.EditorTitle,
          group: "navigation",
          order: 100
        },
        f1: !0
      });
    }
    async run(e, ...t) {
      const i = K2(t, e.get(hn), e.get(ys), e.get(fu)).groupedEditors[0];
      if (!i) return;
      const r = i.editors[0];
      r instanceof MH && (await r.getViewModel()).expandAll();
    }
  };
rZt(), Mn(), Ye(L0k), Ye(N0k), Ye(O0k), yn.as(gu.Configuration).registerConfiguration({
  properties: {
    "multiDiffEditor.experimental.enabled": {
      type: "boolean",
      default: !0,
      description: "Enable experimental multi diff editor."
    }
  }
}), un(n7n, Vop, 1), ls(kWn.ID, kWn, ds.BlockStartup), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(jme, jme.ID, k(7858, null)), [new uc(MH)]), yn.as(Bh.EditorFactory).registerEditorSerializer(MH.ID, k9b), Ye(C2m), ls(KZn.ID, KZn, ds.BlockStartup), I(), bu(), ut(), ni(), wi(), Xn(), tr();
var F0k = class extends vt {
  constructor() {
    super({
      id: "runCommands",
      title: De(5086, "Run Commands"),
      f1: !1,
      metadata: {
        description: k(5082, null),
        args: [{
          name: "args",
          schema: {
            type: "object",
            required: ["commands"],
            properties: {
              commands: {
                type: "array",
                description: k(5083, null),
                items: {
                  anyOf: [{
                    $ref: "vscode://schemas/keybindings#/definitions/commandNames"
                  }, {
                    type: "string"
                  }, {
                    type: "object",
                    required: ["command"],
                    properties: {
                      command: {
                        anyOf: [{
                          $ref: "vscode://schemas/keybindings#/definitions/commandNames"
                        }, {
                          type: "string"
                        }]
                      }
                    },
                    $ref: "vscode://schemas/keybindings#/definitions/commandsSchemas"
                  }]
                }
              }
            }
          }
        }]
      }
    });
  }
  async run(e, t) {
    const n = e.get(pi);
    if (!this._isCommandArgs(t)) {
      n.error(k(5084, null));
      return;
    }
    if (t.commands.length === 0) {
      n.warn(k(5085, null));
      return;
    }
    const i = e.get(Wn),
      r = e.get(Gn);
    let s = 0;
    try {
      for (; s < t.commands.length; ++s) {
        const o = t.commands[s];
        r.debug(`runCommands: executing ${s}-th command: ${eyn(o)}`), await this._runCommand(i, o), r.debug(`runCommands: executed ${s}-th command`);
      }
    } catch (o) {
      r.debug(`runCommands: executing ${s}-th command resulted in an error: ${o instanceof Error ? o.message : eyn(o)}`), n.error(o);
    }
  }
  _isCommandArgs(e) {
    if (!e || typeof e != "object" || !("commands" in e) || !Array.isArray(e.commands)) return !1;
    for (const t of e.commands) if (typeof t != "string" && !(typeof t == "object" && typeof t.command == "string")) return !1;
    return !0;
  }
  _runCommand(e, t) {
    let n, i;
    return typeof t == "string" ? n = t : (n = t.command, i = t.args), i === void 0 ? e.executeCommand(n) : Array.isArray(i) ? e.executeCommand(n, ...i) : e.executeCommand(n, i);
  }
};
Ye(F0k), I(), ut(), pr(), I(), Hr(), Dv(), Cc(), kd(), ut(), ob(), $i(), ni(), wd(), rr(), tr(), Hp(), dn(), npe(), ms(), I(), we(), hi(), kd(), El(), Gl(), jl(), REt();
var uQn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._modelService = n, this._languageService = i, this._register(e.registerTextModelContentProvider(ft.commentsInput, this)), this._register(t.registerCodeEditorOpenHandler(async (r, s, o) => !(s instanceof yWe) || s.getModel()?.uri.toString() !== r.resource.toString() ? null : (r.options && lHe(r.options, s, 1), s)));
  }
  async provideTextContent(e) {
    return this._modelService.getModel(e) ?? this._modelService.createModel("", this._languageService.createById("markdown"), e);
  }
};
uQn.ID = "comments.input.contentProvider", uQn = re([C(0, wc), C(1, ic), C(2, yc), C(3, gc)], uQn), ao(), vp(gGp, One, 1), ls(uQn.ID, uQn, ds.BlockRestore), rs.registerCommandAndKeybindingRule({
  id: "editor.action.nextCommentThreadAction",
  handler: async (e, t) => {
    const n = bje(e);
    if (!n) return Promise.resolve();
    const i = One.get(n);
    if (!i) return Promise.resolve();
    i.nextCommentThread(!0);
  },
  weight: 100,
  primary: Me.Alt | ve.F9
}), rs.registerCommandAndKeybindingRule({
  id: "editor.action.previousCommentThreadAction",
  handler: async (e, t) => {
    const n = bje(e);
    if (!n) return Promise.resolve();
    const i = One.get(n);
    if (!i) return Promise.resolve();
    i.previousCommentThread(!0);
  },
  weight: 100,
  primary: Me.Shift | Me.Alt | ve.F9
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.nextCommentedRangeAction",
      title: {
        value: k(5151, null),
        original: "Go to Next Commented Range"
      },
      category: {
        value: k(5152, null),
        original: "Comments"
      },
      f1: !0,
      menu: [{
        id: Le.CommandPalette,
        when: zI.activeEditorHasCommentingRange
      }],
      keybinding: {
        primary: Me.Alt | ve.F10,
        weight: 100,
        when: zI.activeEditorHasCommentingRange
      }
    });
  }
  run(e, ...t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    i && i.nextCommentThread(!1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.previousCommentedRangeAction",
      title: {
        value: k(5153, null),
        original: "Go to Previous Commented Range"
      },
      category: {
        value: k(5154, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.activeEditorHasCommentingRange
      }],
      keybinding: {
        primary: Me.Shift | Me.Alt | ve.F10,
        weight: 100,
        when: zI.activeEditorHasCommentingRange
      }
    });
  }
  run(e, ...t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    i && i.previousCommentThread(!1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.nextCommentingRange",
      title: {
        value: k(5155, null),
        original: "Go to Next Commenting Range"
      },
      category: {
        value: k(5156, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.activeEditorHasCommentingRange
      }],
      keybinding: {
        primary: Js(Pd, Me.CtrlCmd | Me.Alt | ve.DownArrow),
        mac: {
          primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.DownArrow)
        },
        weight: 100,
        when: he.and(AE, he.or(mn.focus, zI.commentFocused, he.and(tae, c9.isEqualTo("comments"))))
      }
    });
  }
  run(e, t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    i && i.nextCommentingRange();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.previousCommentingRange",
      title: {
        value: k(5157, null),
        original: "Go to Previous Commenting Range"
      },
      category: {
        value: k(5158, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.activeEditorHasCommentingRange
      }],
      keybinding: {
        primary: Js(Pd, Me.CtrlCmd | Me.Alt | ve.UpArrow),
        mac: {
          primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.UpArrow)
        },
        weight: 100,
        when: he.and(AE, he.or(mn.focus, zI.commentFocused, he.and(tae, c9.isEqualTo("comments"))))
      }
    });
  }
  async run(e, ...t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    i && i.previousCommentingRange();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleCommenting",
      title: {
        value: k(5159, null),
        original: "Toggle Editor Commenting"
      },
      category: {
        value: k(5160, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.WorkspaceHasCommenting
      }]
    });
  }
  run(e, ...t) {
    const n = e.get(yQ),
      i = n.isCommentingEnabled;
    n.enableCommenting(!i);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.addComment",
      title: {
        value: k(5161, null),
        original: "Add Comment on Current Selection"
      },
      category: {
        value: k(5162, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.activeCursorHasCommentingRange
      }],
      keybinding: {
        primary: Js(Pd, Me.CtrlCmd | Me.Alt | ve.KeyC),
        mac: {
          primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.KeyC)
        },
        weight: 100,
        when: zI.activeCursorHasCommentingRange
      }
    });
  }
  async run(e, t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    if (!i) return;
    const r = t?.range ? new _t(t.range.startLineNumber, t.range.startLineNumber, t.range.endLineNumber, t.range.endColumn) : t?.fileComment ? void 0 : n.getSelection();
    await i.addOrToggleCommentAtLine(r, void 0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.focusCommentOnCurrentLine",
      title: {
        value: k(5163, null),
        original: "Focus Comment on Current Line"
      },
      category: {
        value: k(5164, null),
        original: "Comments"
      },
      f1: !0,
      precondition: zI.activeCursorHasComment
    });
  }
  async run(e, ...t) {
    const n = bje(e);
    if (!n) return;
    const i = One.get(n);
    if (!i) return;
    const r = n.getSelection(),
      s = e.get(pi);
    let o = !1;
    try {
      const a = i.getCommentsAtLine(r);
      a.length === 0 ? o = !0 : await i.revealCommentThread(a[0].commentThread.threadId, void 0, !1, Bxt.Widget);
    } catch {
      o = !0;
    }
    o && s.error(k(5165, null));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.collapseAllComments",
      title: {
        value: k(5166, null),
        original: "Collapse All Comments"
      },
      category: {
        value: k(5167, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.WorkspaceHasCommenting
      }]
    });
  }
  run(e, ...t) {
    xAa(e)?.collapseAll();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.expandAllComments",
      title: {
        value: k(5168, null),
        original: "Expand All Comments"
      },
      category: {
        value: k(5169, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.WorkspaceHasCommenting
      }]
    });
  }
  run(e, ...t) {
    xAa(e)?.expandAll();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.expandUnresolvedComments",
      title: {
        value: k(5170, null),
        original: "Expand Unresolved Comments"
      },
      category: {
        value: k(5171, null),
        original: "Comments"
      },
      menu: [{
        id: Le.CommandPalette,
        when: zI.WorkspaceHasCommenting
      }]
    });
  }
  run(e, ...t) {
    xAa(e)?.expandUnresolved();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "editor.action.submitComment",
  weight: 100,
  primary: Me.CtrlCmd | ve.Enter,
  when: oyr,
  handler: (e, t) => {
    const n = e.get(ic).getFocusedCodeEditor();
    n instanceof yWe && n.getParentThread().submitComment();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.hideComment",
  weight: 100,
  primary: ve.Escape,
  secondary: [Me.Shift | ve.Escape],
  when: he.or(oyr, zI.commentFocused),
  handler: async (e, t) => {
    const n = e.get(ic).getFocusedCodeEditor();
    if (await e.get(Yr).enableKeybindingHoldMode("workbench.action.hideComment"), n instanceof yWe) n.getParentThread().collapse();else if (n) {
      const r = One.get(n);
      if (!r) return;
      const s = e.get(pi),
        o = e.get(yQ);
      let a = !1;
      try {
        const c = o.lastActiveCommentcontroller?.activeComment;
        c ? r.collapseAndFocusRange(c.thread.threadId) : a = !0;
      } catch {
        a = !0;
      }
      a && s.error(k(5172, null));
    }
  }
});
function bje(e) {
  let t = e.get(hn).activeTextEditorControl;
  return XP(t) && (t.getOriginalEditor().hasTextFocus() ? t = t.getOriginalEditor() : t = t.getModifiedEditor()), !Wp(t) || !t.hasModel() ? null : t;
}
function xAa(e) {
  const t = bje(e);
  if (!t) return;
  const n = One.get(t);
  if (n) return n;
}
_h(), dn(), ni(), Si(), $i(), ul(), npe(), I(), we(), $i(), ul(), Dv(), Qt();
var B0k = class extends Ee {
    constructor() {
      super(), this.priority = 85, this.name = "commentThread", this.when = zI.commentFocused, this.type = "view";
    }
    getProvider(e) {
      const t = e.get(yQ),
        n = e.get(hn),
        i = e.get(xa);
      if (t.commentsModel.hasCommentThreads()) return new AAa(t, n, i);
    }
  },
  AAa = class extends Ee {
    constructor(e, t, n) {
      super(), this._commentService = e, this._editorService = t, this._uriIdentityService = n, this.id = "commentThread", this.verbositySettingKey = "accessibility.verbosity.comments", this.options = {
        type: "view"
      };
    }
    get activeCommentInfo() {
      return !this._activeCommentInfo && this._commentService.lastActiveCommentcontroller && (this._activeCommentInfo = this._commentService.lastActiveCommentcontroller.activeComment), this._activeCommentInfo;
    }
    provideContent() {
      if (!this.activeCommentInfo) throw new Error("No current comment thread");
      const e = this.activeCommentInfo.comment?.body,
        t = typeof e == "string" ? e : e?.value ?? "",
        n = this.activeCommentInfo.thread.resource,
        i = this.activeCommentInfo.thread.range;
      let r = "";
      if (n && i) {
        const s = this._editorService.findEditors(Ae.parse(n)) || [],
          o = this._editorService.activeEditorPane?.getControl();
        if (s?.length && Wp(o)) {
          const a = o.getModel()?.getValueInRange(i);
          a && (r = `
Corresponding code: 
` + a);
        }
      }
      return t + r;
    }
    onClose() {
      const e = this._activeCommentInfo;
      this._activeCommentInfo = void 0, e && cyr(this._commentService, this._editorService, this._uriIdentityService, e.thread, e.comment);
    }
    provideNextContent() {
      const e = _Gp(this._activeCommentInfo, "next");
      if (e) return this._activeCommentInfo = e, this.provideContent();
    }
    providePreviousContent() {
      const e = _Gp(this._activeCommentInfo, "previous");
      if (e) return this._activeCommentInfo = e, this.provideContent();
    }
  };
AAa = re([C(0, yQ), C(1, hn), C(2, xa)], AAa), I(), dn(), nt(), ut(), we();
var uie;
(e => {
  e.intro = k(5131, null), e.tabFocus = k(5132, null, `<keybinding:${PLp.ID}>`), e.commentCommands = k(5133, null), e.escape = k(5134, null), e.nextRange = k(5135, null, "<keybinding:editor.action.nextCommentingRange>"), e.previousRange = k(5136, null, "<keybinding:editor.action.previousCommentingRange>"), e.nextCommentThread = k(5137, null, "<keybinding:editor.action.nextCommentThreadAction>"), e.previousCommentThread = k(5138, null, "<keybinding:editor.action.previousCommentThreadAction>"), e.nextCommentedRange = k(5139, null, "<keybinding:editor.action.nextCommentedRangeAction>"), e.previousCommentedRange = k(5140, null, "<keybinding:editor.action.previousCommentedRangeAction>"), e.addComment = k(5141, null, "<keybinding:workbench.action.addComment>"), e.submitComment = k(5142, null, "<keybinding:editor.action.submitComment>");
})(uie || (uie = {}));
var U0k = class extends Ee {
    constructor() {
      super(...arguments), this.id = "comments", this.verbositySettingKey = "accessibility.verbosity.comments", this.options = {
        type: "help"
      };
    }
    provideContent() {
      return [uie.tabFocus, uie.commentCommands, uie.escape, uie.addComment, uie.submitComment, uie.nextRange, uie.previousRange].join(`
`);
    }
    onClose() {
      this._element?.focus();
    }
  },
  $0k = class {
    constructor() {
      this.priority = 110, this.name = "comments", this.type = "help", this.when = he.or(oyr, zI.commentFocused);
    }
    getProvider(e) {
      return e.get(wt).createInstance(U0k);
    }
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "comments.reply",
      title: k(5110, null),
      icon: Oe.reply,
      precondition: he.equals("canReply", !0),
      menu: [{
        id: Le.CommentsViewThreadActions,
        order: 100
      }, {
        id: Le.AccessibleView,
        when: he.and(fL, he.equals(c9.key, "comments"))
      }]
    });
  }
  run(t, n) {
    const i = t.get(yQ),
      r = t.get(hn),
      s = t.get(xa);
    cyr(i, r, s, n.thread, n.thread.comments[n.thread.comments.length - 1], !0);
  }
}), yn.as(gu.Configuration).registerConfiguration({
  id: "comments",
  order: 20,
  title: k(5111, null),
  type: "object",
  properties: {
    "comments.openPanel": {
      enum: ["neverOpen", "openOnSessionStart", "openOnSessionStartWithComments"],
      default: "openOnSessionStartWithComments",
      description: k(5112, null),
      restricted: !1,
      markdownDeprecationMessage: k(5113, null)
    },
    "comments.openView": {
      enum: ["never", "file", "firstFile", "firstFileUnresolved"],
      enumDescriptions: [k(5114, null), k(5115, null), k(5116, null), k(5117, null)],
      default: "firstFile",
      description: k(5118, null),
      restricted: !1
    },
    "comments.useRelativeTime": {
      type: "boolean",
      default: !0,
      description: k(5119, null)
    },
    "comments.visible": {
      type: "boolean",
      default: !0,
      description: k(5120, null)
    },
    "comments.maxHeight": {
      type: "boolean",
      default: !0,
      description: k(5121, null)
    },
    "comments.collapseOnResolve": {
      type: "boolean",
      default: !0,
      description: k(5122, null)
    },
    "comments.thread.confirmOnCollapse": {
      type: "string",
      enum: ["whenHasUnsubmittedComments", "never"],
      enumDescriptions: [k(5123, null), k(5124, null)],
      default: "whenHasUnsubmittedComments",
      description: k(5125, null)
    }
  }
}), TB.register(new B0k()), TB.register(new $0k()), I(), we(), UF(), Si(), ut(), ni(), dn(), wm(), pr(), hh(), ms(), bd(), Op(), Vp(), I(), Jt(), ut(), S$(), we(), lo(), GU(), Sn(), dn(), Em(), us(), nt(), Si(), Ar(), Vp(), I(), Ky(), Ls();
var yje = class {
  constructor(e, t, n) {
    this.filter = e, this.showResolved = !0, this.showUnresolved = !0, e = e.trim(), this.showResolved = t, this.showUnresolved = n;
    const i = e.startsWith("!");
    this.textFilter = {
      text: (i ? J5e(e, "!") : e).trim(),
      negate: i
    };
  }
};
yje._filter = Mus, yje._messageFilter = kee, Ui(), P5(), Ff(), tg(), mm(), ni(), UF(), ka(), OE(), ao(), yu();
var H0k = "Comments",
  RAa = class m7a {
    getHeight(t) {
      return t instanceof _Se && t.hasReply() ? 44 : 22;
    }
    getTemplateId(t) {
      return t instanceof Yae ? m7a.RESOURCE_ID : t instanceof _Se ? m7a.COMMENT_ID : "";
    }
  };
RAa.RESOURCE_ID = "resource-with-comments", RAa.COMMENT_ID = "comment-node";
var W0k = RAa,
  G0k = class {
    constructor(e) {
      this.labels = e, this.templateId = "resource-with-comments";
    }
    renderTemplate(e) {
      const t = Ze(e, ze(".resource-container")),
        n = this.labels.create(t),
        i = Ze(t, ze(".separator")),
        r = t.appendChild(ze(".owner"));
      return {
        resourceLabel: n,
        owner: r,
        separator: i
      };
    }
    renderElement(e, t, n, i) {
      n.resourceLabel.setFile(e.element.resource), n.separator.innerText = "\xB7", e.element.ownerLabel ? (n.owner.innerText = e.element.ownerLabel, n.separator.style.display = "inline") : (n.owner.innerText = "", n.separator.style.display = "none");
    }
    disposeTemplate(e) {
      e.resourceLabel.dispose();
    }
  },
  Pxr = class {
    constructor(e) {
      this.menuService = e;
    }
    getResourceActions(e) {
      return {
        actions: this.getActions(Le.CommentsViewThreadActions, e).primary
      };
    }
    getResourceContextActions(e) {
      return this.getActions(Le.CommentsViewThreadActions, e).secondary;
    }
    setContextKeyService(e) {
      this.contextKeyService = e;
    }
    getActions(e, t) {
      if (!this.contextKeyService) return {
        primary: [],
        secondary: []
      };
      const n = [["commentController", t.owner], ["resourceScheme", t.resource.scheme], ["commentThread", t.contextValue], ["canReply", t.thread.canReply]],
        i = this.contextKeyService.createOverlay(n),
        r = this.menuService.getMenuActions(e, i, {
          shouldForwardArgs: !0
        });
      return Pue(r, "inline");
    }
    dispose() {
      this.contextKeyService = void 0;
    }
  };
Pxr = re([C(0, hu)], Pxr);
var MAa = class {
  constructor(e, t, n, i, r, s) {
    this.actionViewItemProvider = e, this.menus = t, this.openerService = n, this.configurationService = i, this.hoverService = r, this.themeService = s, this.templateId = "comment-node";
  }
  renderTemplate(e) {
    const t = Ze(e, ze(".comment-thread-container")),
      n = Ze(t, ze(".comment-metadata-container")),
      i = Ze(n, ze(".comment-metadata")),
      r = Ze(i, ze(".icon")),
      s = Ze(i, ze(".user")),
      o = new Qta(this.configurationService, this.hoverService, Ze(i, ze(".timestamp-container"))),
      a = Ze(i, ze(".relevance")),
      c = Ze(i, ze(".separator")),
      l = Ze(i, ze(".text")),
      u = Ze(i, ze(".range")),
      h = ze("p");
    u.appendChild(h);
    const p = {
      icon: r,
      userNames: s,
      timestamp: o,
      relevance: a,
      separator: c,
      commentPreview: l,
      range: h
    };
    p.separator.innerText = "\xB7";
    const g = Ze(n, ze(".actions")),
      f = new pm(g, {
        actionViewItemProvider: this.actionViewItemProvider
      }),
      v = Ze(t, ze(".comment-snippet-container")),
      b = {
        container: v,
        icon: Ze(v, ze(".icon")),
        count: Ze(v, ze(".count")),
        lastReplyDetail: Ze(v, ze(".reply-detail")),
        separator: Ze(v, ze(".separator")),
        timestamp: new Qta(this.configurationService, this.hoverService, Ze(v, ze(".timestamp-container")))
      };
    b.separator.innerText = "\xB7", b.icon.classList.add(...Ft.asClassNameArray(Oe.indent));
    const y = [p.timestamp, b.timestamp];
    return {
      threadMetadata: p,
      repliesMetadata: b,
      actionBar: f,
      disposables: y,
      elementDisposables: new We()
    };
  }
  getCountString(e) {
    return e > 2 ? k(5174, null, e - 1) : k(e === 2 ? 5175 : 5176, null);
  }
  getRenderedComment(e, t) {
    const n = a0e(e, {
        inline: !0,
        actionHandler: {
          callback: s => Z5t(this.openerService, s, e.isTrusted),
          disposables: t
        }
      }),
      i = n.element.getElementsByTagName("img");
    for (let s = 0; s < i.length; s++) {
      const o = i[s],
        a = ze("");
      a.textContent = o.alt ? k(5177, null, o.alt) : k(5178, null), o.parentNode.replaceChild(a, o);
    }
    const r = [...n.element.getElementsByTagName("h1"), ...n.element.getElementsByTagName("h2"), ...n.element.getElementsByTagName("h3"), ...n.element.getElementsByTagName("h4"), ...n.element.getElementsByTagName("h5"), ...n.element.getElementsByTagName("h6")];
    for (const s of r) {
      const o = document.createTextNode(s.textContent || "");
      s.parentNode.replaceChild(o, s);
    }
    for (; n.element.children.length > 1 && n.element.firstElementChild?.tagName === "HR";) n.element.removeChild(n.element.firstElementChild);
    return n;
  }
  getIcon(e) {
    return e === qW.Unresolved ? Oe.commentUnresolved : Oe.comment;
  }
  renderElement(e, t, n, i) {
    n.actionBar.clear();
    const r = e.element.replies.length + 1;
    if (e.element.threadRelevance === zwi.Outdated ? (n.threadMetadata.relevance.style.display = "", n.threadMetadata.relevance.innerText = k(5179, null), n.threadMetadata.separator.style.display = "none") : (n.threadMetadata.relevance.innerText = "", n.threadMetadata.relevance.style.display = "none", n.threadMetadata.separator.style.display = ""), n.threadMetadata.icon.classList.remove(...Array.from(n.threadMetadata.icon.classList.values()).filter(c => c.startsWith("codicon"))), n.threadMetadata.icon.classList.add(...Ft.asClassNameArray(this.getIcon(e.element.threadState))), e.element.threadState !== void 0) {
      const c = this.getCommentThreadWidgetStateColor(e.element.threadState, this.themeService.getColorTheme());
      n.threadMetadata.icon.style.setProperty(cGp, `${c}`), n.threadMetadata.icon.style.color = `var(${cGp})`;
    }
    n.threadMetadata.userNames.textContent = e.element.comment.userName, n.threadMetadata.timestamp.setTimestamp(e.element.comment.timestamp ? new Date(e.element.comment.timestamp) : void 0);
    const s = e.element;
    if (n.threadMetadata.commentPreview.innerText = "", n.threadMetadata.commentPreview.style.height = "22px", typeof s.comment.body == "string") n.threadMetadata.commentPreview.innerText = s.comment.body;else {
      const c = this.getRenderedComment(s.comment.body, n.elementDisposables);
      n.elementDisposables.add(c);
      for (let l = c.element.children.length - 1; l >= 1; l--) c.element.removeChild(c.element.children[l]);
      n.threadMetadata.commentPreview.appendChild(c.element), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.threadMetadata.commentPreview, c.element.textContent ?? ""));
    }
    e.element.range && (e.element.range.startLineNumber === e.element.range.endLineNumber ? n.threadMetadata.range.textContent = k(5180, null, e.element.range.startLineNumber) : n.threadMetadata.range.textContent = k(5181, null, e.element.range.startLineNumber, e.element.range.endLineNumber));
    const o = this.menus.getResourceActions(e.element);
    if (n.actionBar.push(o.actions, {
      icon: !0,
      label: !1
    }), n.actionBar.context = {
      commentControlHandle: e.element.controllerHandle,
      commentThreadHandle: e.element.threadHandle,
      $mid: G0.CommentThread
    }, !e.element.hasReply()) {
      n.repliesMetadata.container.style.display = "none";
      return;
    }
    n.repliesMetadata.container.style.display = "", n.repliesMetadata.count.textContent = this.getCountString(r);
    const a = e.element.replies[e.element.replies.length - 1].comment;
    n.repliesMetadata.lastReplyDetail.textContent = k(5182, null, a.userName), n.repliesMetadata.timestamp.setTimestamp(a.timestamp ? new Date(a.timestamp) : void 0);
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
  getCommentThreadWidgetStateColor(e, t) {
    return e !== void 0 ? MAy(e, t) : void 0;
  }
  disposeTemplate(e) {
    e.disposables.forEach(t => t.dispose()), e.elementDisposables.dispose(), e.actionBar.dispose();
  }
};
MAa = re([C(2, zs), C(3, qt), C(4, _a), C(5, Gr)], MAa);
var j0k = class {
    constructor(e) {
      this.options = e;
    }
    filter(e, t) {
      return this.options.filter === "" && this.options.showResolved && this.options.showUnresolved ? bR.Visible : e instanceof Yae ? this.filterResourceMarkers(e) : this.filterCommentNode(e, t);
    }
    filterResourceMarkers(e) {
      if (this.options.textFilter.text && !this.options.textFilter.negate) {
        const t = yje._filter(this.options.textFilter.text, _o(e.resource));
        if (t) return {
          visibility: !0,
          data: {
            type: 0,
            uriMatches: t || []
          }
        };
      }
      return bR.Recurse;
    }
    filterCommentNode(e, t) {
      if (!(e.threadState === void 0 || this.options.showResolved && qW.Resolved === e.threadState || this.options.showUnresolved && qW.Unresolved === e.threadState)) return !1;
      if (!this.options.textFilter.text) return !0;
      const i = yje._messageFilter(this.options.textFilter.text, typeof e.comment.body == "string" ? e.comment.body : e.comment.body.value) || yje._messageFilter(this.options.textFilter.text, e.comment.userName) || e.replies.map(r => yje._messageFilter(this.options.textFilter.text, r.comment.userName) || yje._messageFilter(this.options.textFilter.text, typeof r.comment.body == "string" ? r.comment.body : r.comment.body.value)).filter(r => !!r).flat();
      return i.length && !this.options.textFilter.negate ? {
        visibility: !0,
        data: {
          type: 1,
          textMatches: i
        }
      } : i.length && this.options.textFilter.negate && t === bR.Recurse ? !1 : i.length === 0 && this.options.textFilter.negate && t === bR.Recurse ? !0 : t;
    }
  },
  DAa = class extends XMe {
    constructor(e, t, n, i, r, s, o, a, c) {
      const l = new W0k(),
        u = ED.bind(void 0, s),
        h = s.createInstance(Pxr);
      h.setContextKeyService(i);
      const p = [s.createInstance(G0k, e), s.createInstance(MAa, u, h)];
      super("CommentsTree", t, l, p, {
        accessibilityProvider: n.accessibilityProvider,
        identityProvider: {
          getId: g => g instanceof OGn ? "root" : g instanceof Yae ? `${g.uniqueOwner}-${g.id}` : g instanceof _Se ? `${g.uniqueOwner}-${g.resource.toString()}-${g.threadId}-${g.comment.uniqueIdInThread}` + (g.isRoot ? "-root" : "") : ""
        },
        expandOnlyOnTwistieClick: !0,
        collapseByDefault: !1,
        overrideStyles: n.overrideStyles,
        filter: n.filter,
        sorter: n.sorter,
        findWidgetEnabled: !1,
        multipleSelectionSupport: !1
      }, s, i, r, o), this.contextMenuService = a, this.keybindingService = c, this.menus = h, this.disposables.add(this.onContextMenu(g => this.commentsOnContextMenu(g)));
    }
    commentsOnContextMenu(e) {
      const t = e.element;
      if (!(t instanceof _Se)) return;
      const n = e.browserEvent;
      n.preventDefault(), n.stopPropagation(), this.setFocus([t]);
      const i = this.menus.getResourceContextActions(t);
      i.length && this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => i,
        getActionViewItem: r => {
          const s = this.keybindingService.lookupKeybinding(r.id);
          if (s) return new TM(r, r, {
            label: !0,
            keybinding: s.getLabel()
          });
        },
        onHide: r => {
          r && this.domFocus();
        },
        getActionsContext: () => ({
          commentControlHandle: t.controllerHandle,
          commentThreadHandle: t.threadHandle,
          $mid: G0.CommentThread,
          thread: t.thread
        })
      });
    }
    filterComments() {
      this.refilter();
    }
    getVisibleItemCount() {
      let e = 0;
      const t = this.getNode();
      for (const n of t.children) for (const i of n.children) i.visible && n.visible && e++;
      return e;
    }
  };
DAa = re([C(3, Tn), C(4, fu), C(5, wt), C(6, qt), C(7, Jo), C(8, Yr)], DAa), I(), Hr(), ut(), dn(), ni(), Id(), Si(), Ye(class extends Rm {
  constructor() {
    super({
      id: "commentsFocusViewFromFilter",
      title: k(5197, null),
      keybinding: {
        when: Ota,
        weight: 200,
        primary: Me.CtrlCmd | ve.DownArrow
      },
      viewId: HA
    });
  }
  async runInView(e, t) {
    t.focus();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "commentsClearFilterText",
      title: k(5198, null),
      keybinding: {
        when: Ota,
        weight: 200,
        primary: ve.Escape
      },
      viewId: HA
    });
  }
  async runInView(e, t) {
    t.clearFilterText();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "commentsFocusFilter",
      title: k(5199, null),
      keybinding: {
        when: bT.isEqualTo(HA),
        weight: 200,
        primary: Me.CtrlCmd | ve.KeyF
      },
      viewId: HA
    });
  }
  async runInView(e, t) {
    t.focusFilter();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${HA}.toggleUnResolvedComments`,
      title: k(5200, null),
      category: k(5201, null),
      toggled: {
        condition: HWp,
        title: k(5202, null)
      },
      menu: {
        id: ySe,
        group: "1_filter",
        when: he.equals("view", HA),
        order: 1
      },
      viewId: HA
    });
  }
  async runInView(e, t) {
    t.filters.showUnresolved = !t.filters.showUnresolved;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${HA}.toggleResolvedComments`,
      title: k(5203, null),
      category: k(5204, null),
      toggled: {
        condition: $Wp,
        title: k(5205, null)
      },
      menu: {
        id: ySe,
        group: "1_filter",
        when: he.equals("view", HA),
        order: 1
      },
      viewId: HA
    });
  }
  async runInView(e, t) {
    t.filters.showResolved = !t.filters.showResolved;
  }
});
var PAa = new Le("submenu.filter.commentSort");