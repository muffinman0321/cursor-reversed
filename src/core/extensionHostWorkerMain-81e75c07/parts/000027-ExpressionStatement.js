(e => {
  function a(n, t, s) {
    const r = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      alignment: n.alignment === NotebookCellStatusBarAlignment.Left ? CellStatusbarAlignment.Left : CellStatusbarAlignment.Right,
      command: t.toInternal(r, s),
      text: n.text,
      tooltip: n.tooltip,
      accessibilityInformation: n.accessibilityInformation,
      priority: n.priority
    };
  }
  e.from = a;
})(NotebookStatusBarItem || (NotebookStatusBarItem = {}));
var NotebookKernelSourceAction2;
(e => {
  function a(n, t, s) {
    const r = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      command: t.toInternal(r, s),
      label: n.label,
      description: n.description,
      detail: n.detail,
      documentation: n.documentation
    };
  }
  e.from = a;
})(NotebookKernelSourceAction2 || (NotebookKernelSourceAction2 = {}));
var NotebookDocumentContentOptions;
(e => {
  function a(n) {
    return {
      transientOutputs: n?.transientOutputs ?? !1,
      transientCellMetadata: n?.transientCellMetadata ?? {},
      transientDocumentMetadata: n?.transientDocumentMetadata ?? {},
      cellContentMetadata: n?.cellContentMetadata ?? {}
    };
  }
  e.from = a;
})(NotebookDocumentContentOptions || (NotebookDocumentContentOptions = {}));
var NotebookRendererScript2;
(e => {
  function a(t) {
    return {
      uri: t.uri,
      provides: t.provides
    };
  }
  e.from = a;
  function n(t) {
    return new NotebookRendererScript(URI.revive(t.uri), t.provides);
  }
  e.to = n;
})(NotebookRendererScript2 || (NotebookRendererScript2 = {}));
var TestMessage2;
(e => {
  function a(t) {
    return {
      message: MarkdownString3.fromStrict(t.message) || "",
      type: 0,
      expected: t.expectedOutput,
      actual: t.actualOutput,
      contextValue: t.contextValue,
      location: t.location && {
        range: Range3.from(t.location.range),
        uri: t.location.uri
      },
      stackTrace: t.stackTrace?.map(s => ({
        label: s.label,
        position: s.position && Position3.from(s.position),
        uri: s.uri && URI.revive(s.uri).toJSON()
      }))
    };
  }
  e.from = a;
  function n(t) {
    const s = new TestMessage(typeof t.message == "string" ? t.message : MarkdownString3.to(t.message));
    return s.actualOutput = t.actual, s.expectedOutput = t.expected, s.contextValue = t.contextValue, s.location = t.location ? location.to(t.location) : void 0, s;
  }
  e.to = n;
})(TestMessage2 || (TestMessage2 = {}));
var TestTag2;
(e => {
  e.namespace = namespaceTestTag, e.denamespace = denamespaceTestTag;
})(TestTag2 || (TestTag2 = {}));
var TestRunProfile;
(e => {
  function a(n) {
    return {
      controllerId: n.controllerId,
      profileId: n.profileId,
      group: TestRunProfileKind2.from(n.kind)
    };
  }
  e.from = a;
})(TestRunProfile || (TestRunProfile = {}));
var TestRunProfileKind2;
(e => {
  const a = {
    [TestRunProfileKind.Coverage]: 8,
    [TestRunProfileKind.Debug]: 4,
    [TestRunProfileKind.Run]: 2
  };
  function n(t) {
    return a.hasOwnProperty(t) ? a[t] : 2;
  }
  e.from = n;
})(TestRunProfileKind2 || (TestRunProfileKind2 = {}));
var TestItem;
(e => {
  function a(t) {
    const s = getPrivateApiFor(t).controllerId;
    return {
      extId: TestId.fromExtHostTestItem(t, s).toString(),
      label: t.label,
      uri: URI.revive(t.uri),
      busy: t.busy,
      tags: t.tags.map(r => TestTag2.namespace(s, r.id)),
      range: Range.lift(Range3.from(t.range)),
      description: t.description || null,
      sortText: t.sortText || null,
      error: t.error && MarkdownString3.fromStrict(t.error) || null
    };
  }
  e.from = a;
  function n(t) {
    return {
      parent: void 0,
      error: void 0,
      id: TestId.fromString(t.extId).localId,
      label: t.label,
      uri: URI.revive(t.uri),
      tags: (t.tags || []).map(s => {
        const {
          tagId: r
        } = TestTag2.denamespace(s);
        return new TestTag(r);
      }),
      children: {
        add: () => {},
        delete: () => {},
        forEach: () => {},
        *[Symbol.iterator]() {},
        get: () => {},
        replace: () => {},
        size: 0
      },
      range: Range3.to(t.range || void 0),
      canResolveChildren: !1,
      busy: t.busy,
      description: t.description || void 0,
      sortText: t.sortText || void 0
    };
  }
  e.toPlain = n;
})(TestItem || (TestItem = {})), (e => {
  function a(t) {
    return {
      id: t.id
    };
  }
  e.from = a;
  function n(t) {
    return new TestTag(t.id);
  }
  e.to = n;
})(TestTag2 || (TestTag2 = {}));
var TestResults;
(e => {
  const a = (t, s) => {
    const r = t.value;
    if (!r) return;
    const o = {
      ...TestItem.toPlain(r.item),
      parent: s,
      taskStates: r.tasks.map(i => ({
        state: i.state,
        duration: i.duration,
        messages: i.messages.filter(l => l.type === 0).map(TestMessage2.to)
      })),
      children: []
    };
    if (t.children) for (const i of t.children.values()) {
      const l = a(i, o);
      l && o.children.push(l);
    }
    return o;
  };
  function n(t) {
    const s = new WellDefinedPrefixTree();
    for (const i of t.items) s.insert(TestId.fromString(i.item.extId).path, i);
    const r = [s.nodes],
      o = [];
    for (; r.length;) for (const i of r.pop()) i.value ? o.push(i) : i.children && r.push(i.children.values());
    return {
      completedAt: t.completedAt,
      results: o.map(i => a(i)).filter(isDefined)
    };
  }
  e.to = n;
})(TestResults || (TestResults = {}));
var TestCoverage;
(e => {
  function a(i) {
    return {
      covered: i.covered,
      total: i.total
    };
  }
  function n(i) {
    return "line" in i ? Position3.from(i) : Range3.from(i);
  }
  function t(i) {
    if (i) return "endLineNumber" in i ? Range3.to(i) : Position3.to(i);
  }
  function s(i) {
    if (i.type === 1) {
      const l = [];
      if (i.branches) for (const m of i.branches) l.push({
        executed: m.count,
        location: t(m.location),
        label: m.label
      });
      return new StatementCoverage(i.count, t(i.location), i.branches?.map(m => new BranchCoverage(m.count, t(m.location), m.label)));
    } else return new DeclarationCoverage(i.name, i.count, t(i.location));
  }
  e.to = s;
  function r(i) {
    if (typeof i.executed == "number" && i.executed < 0) throw new Error(`Invalid coverage count ${i.executed}`);
    return "branches" in i ? {
      count: i.executed,
      location: n(i.location),
      type: 1,
      branches: i.branches.length ? i.branches.map(l => ({
        count: l.executed,
        location: l.location && n(l.location),
        label: l.label
      })) : void 0
    } : {
      type: 0,
      name: i.name,
      count: i.executed,
      location: n(i.location)
    };
  }
  e.fromDetails = r;
  function o(i, l, m) {
    return validateTestCoverageCount(m.statementCoverage), validateTestCoverageCount(m.branchCoverage), validateTestCoverageCount(m.declarationCoverage), {
      id: l,
      uri: m.uri,
      statement: a(m.statementCoverage),
      branch: m.branchCoverage && a(m.branchCoverage),
      declaration: m.declarationCoverage && a(m.declarationCoverage),
      testIds: m instanceof FileCoverage && m.includesTests.length ? m.includesTests.map(d => TestId.fromExtHostTestItem(d, i).toString()) : void 0
    };
  }
  e.fromFile = o;
})(TestCoverage || (TestCoverage = {}));
var CodeActionTriggerKind2;
(e => {
  function a(n) {
    switch (n) {
      case CodeActionTriggerType.Invoke:
        return CodeActionTriggerKind.Invoke;
      case CodeActionTriggerType.Auto:
        return CodeActionTriggerKind.Automatic;
    }
  }
  e.to = a;
})(CodeActionTriggerKind2 || (CodeActionTriggerKind2 = {}));
var TypeHierarchyItem2;
(e => {
  function a(t) {
    const s = new TypeHierarchyItem(SymbolKind3.to(t.kind), t.name, t.detail || "", URI.revive(t.uri), Range3.to(t.range), Range3.to(t.selectionRange));
    return s._sessionId = t._sessionId, s._itemId = t._itemId, s;
  }
  e.to = a;
  function n(t, s, r) {
    if (s = s ?? t._sessionId, r = r ?? t._itemId, s === void 0 || r === void 0) throw new Error("invalid item");
    return {
      _sessionId: s,
      _itemId: r,
      kind: SymbolKind3.from(t.kind),
      name: t.name,
      detail: t.detail ?? "",
      uri: t.uri,
      range: Range3.from(t.range),
      selectionRange: Range3.from(t.selectionRange),
      tags: t.tags?.map(SymbolTag3.from)
    };
  }
  e.from = n;
})(TypeHierarchyItem2 || (TypeHierarchyItem2 = {}));
var ViewBadge2;
(e => {
  function a(n) {
    if (n) return {
      value: n.value,
      tooltip: n.tooltip
    };
  }
  e.from = a;
})(ViewBadge2 || (ViewBadge2 = {}));
var DataTransferItem2;
(e => {
  function a(r, o, i) {
    const l = o.fileData;
    return l ? new InternalFileDataTransferItem(new DataTransferFile(l.name, URI.revive(l.uri), l.id, createSingleCallFunction(() => i(l.id)))) : r === Mimes.uriList && o.uriListData ? new InternalDataTransferItem(s(o.uriListData)) : new InternalDataTransferItem(o.asString);
  }
  e.to = a;
  async function n(r, o, i = generateUuid()) {
    const l = await o.asString();
    if (r === Mimes.uriList) return {
      id: i,
      asString: l,
      fileData: void 0,
      uriListData: t(l)
    };
    const m = o.asFile();
    return {
      id: i,
      asString: l,
      fileData: m ? {
        name: m.name,
        uri: m.uri,
        id: m._itemId ?? m.id
      } : void 0
    };
  }
  e.from = n;
  function t(r) {
    return UriList.split(r).map(o => {
      if (o.startsWith("#")) return o;
      try {
        return URI.parse(o);
      } catch {}
      return o;
    });
  }
  function s(r) {
    return UriList.create(r.map(o => typeof o == "string" ? o : URI.revive(o)));
  }
})(DataTransferItem2 || (DataTransferItem2 = {}));
var DataTransfer2;
(e => {
  function a(s, r) {
    const o = s.items.map(([i, l]) => [i, DataTransferItem2.to(i, l, r)]);
    return new DataTransfer(o);
  }
  e.toDataTransfer = a;
  async function n(s) {
    return {
      items: await Promise.all(Array.from(s, async ([o, i]) => [o, await DataTransferItem2.from(o, i)]))
    };
  }
  e.from = n;
  async function t(s) {
    return {
      items: await Promise.all(Array.from(s, async ([o, i]) => [o, await DataTransferItem2.from(o, i, i.id)]))
    };
  }
  e.fromList = t;
})(DataTransfer2 || (DataTransfer2 = {}));
var NotebookEdit2;
(e => {
  function a(n) {
    return n.newCellMetadata ? {
      editType: 3,
      index: n.range.start,
      metadata: n.newCellMetadata
    } : n.newNotebookMetadata ? {
      editType: 5,
      metadata: n.newNotebookMetadata
    } : {
      editType: 1,
      index: n.range.start,
      count: n.range.end - n.range.start,
      cells: n.newCells.map(NotebookCellData2.from)
    };
  }
  e.from = a;
})(NotebookEdit2 || (NotebookEdit2 = {}));
var TerminalQuickFix;
(e => {
  function a(n, t, s) {
    return "terminalCommand" in n ? {
      terminalCommand: n.terminalCommand,
      shouldExecute: n.shouldExecute
    } : "uri" in n ? {
      uri: n.uri
    } : t.toInternal(n, s);
  }
  e.from = a;
})(TerminalQuickFix || (TerminalQuickFix = {}));
var TerminalCompletionItemDto;
(e => {
  function a(n) {
    return {
      ...n,
      documentation: MarkdownString3.fromStrict(n.documentation)
    };
  }
  e.from = a;
})(TerminalCompletionItemDto || (TerminalCompletionItemDto = {}));
var TerminalCompletionList2;
(e => {
  function a(n) {
    return Array.isArray(n) ? {
      items: n.map(t => TerminalCompletionItemDto.from(t))
    } : {
      items: n.items.map(t => TerminalCompletionItemDto.from(t)),
      resourceRequestConfig: n.resourceRequestConfig ? TerminalResourceRequestConfig.from(n.resourceRequestConfig) : void 0
    };
  }
  e.from = a;
})(TerminalCompletionList2 || (TerminalCompletionList2 = {}));
var TerminalResourceRequestConfig;
(e => {
  function a(n) {
    return {
      ...n,
      pathSeparator: isWindows ? "\\" : "/",
      cwd: n.cwd ? URI.revive(n.cwd) : void 0
    };
  }
  e.from = a;
})(TerminalResourceRequestConfig || (TerminalResourceRequestConfig = {}));
var PartialAcceptInfo;
(e => {
  function a(n) {
    return {
      kind: PartialAcceptTriggerKind3.to(n.kind),
      acceptedLength: n.acceptedLength
    };
  }
  e.to = a;
})(PartialAcceptInfo || (PartialAcceptInfo = {}));
var PartialAcceptTriggerKind3;
(e => {
  function a(n) {
    switch (n) {
      case PartialAcceptTriggerKind.Word:
        return PartialAcceptTriggerKind2.Word;
      case PartialAcceptTriggerKind.Line:
        return PartialAcceptTriggerKind2.Line;
      case PartialAcceptTriggerKind.Suggest:
        return PartialAcceptTriggerKind2.Suggest;
      default:
        return PartialAcceptTriggerKind2.Unknown;
    }
  }
  e.to = a;
})(PartialAcceptTriggerKind3 || (PartialAcceptTriggerKind3 = {}));
var DebugTreeItem;
(e => {
  function a(n, t) {
    return {
      id: t,
      label: n.label,
      description: n.description,
      canEdit: n.canEdit,
      collapsibleState: n.collapsibleState || 0,
      contextValue: n.contextValue
    };
  }
  e.from = a;
})(DebugTreeItem || (DebugTreeItem = {}));
var LanguageModelToolDescription;
(e => {
  function a(n) {
    return {
      name: n.id,
      description: n.modelDescription,
      inputSchema: n.inputSchema,
      tags: n.tags ?? []
    };
  }
  e.to = a;
})(LanguageModelToolDescription || (LanguageModelToolDescription = {}));
var LanguageModelToolResult3;
(e => {
  function a(t) {
    return new LanguageModelToolResult(t.content.map(s => s.kind === "text" ? new LanguageModelTextPart(s.value) : new LanguageModelPromptTsxPart(s.value)));
  }
  e.to = a;
  function n(t, s) {
    return t.toolResultMessage && checkProposedApiEnabled(s, "chatParticipantPrivate"), {
      content: t.content.map(r => {
        if (r instanceof LanguageModelTextPart) return {
          kind: "text",
          value: r.value
        };
        if (r instanceof LanguageModelPromptTsxPart) return {
          kind: "promptTsx",
          value: r.value
        };
        throw new Error("Unknown LanguageModelToolResult part type");
      }),
      toolResultMessage: MarkdownString3.fromStrict(t.toolResultMessage),
      toolResultDetails: t.toolResultDetails?.map(r => URI.isUri(r) ? r : Location2.from(r))
    };
  }
  e.from = n;
})(LanguageModelToolResult3 || (LanguageModelToolResult3 = {}));
var IconPath;
(e => {
  function a(n) {
    return n;
  }
  e.fromThemeIcon = a;
})(IconPath || (IconPath = {}));
var IExtHostEditorTabs = createDecorator("IExtHostEditorTabs"),
  ExtHostEditorTab = class {
    constructor(e, a, n) {
      this._activeTabIdGetter = n, this._parentGroup = a, this.acceptDtoUpdate(e);
    }
    get apiObject() {
      if (!this._apiObject) {
        const e = this,
          a = {
            get isActive() {
              return e._dto.id === e._activeTabIdGetter();
            },
            get label() {
              return e._dto.label;
            },
            get input() {
              return e._input;
            },
            get isDirty() {
              return e._dto.isDirty;
            },
            get isPinned() {
              return e._dto.isPinned;
            },
            get isPreview() {
              return e._dto.isPreview;
            },
            get group() {
              return e._parentGroup.apiObject;
            }
          };
        this._apiObject = Object.freeze(a);
      }
      return this._apiObject;
    }
    get tabId() {
      return this._dto.id;
    }
    acceptDtoUpdate(e) {
      this._dto = e, this._input = this._initInput();
    }
    _initInput() {
      switch (this._dto.input.kind) {
        case 1:
          return new TextTabInput(URI.revive(this._dto.input.uri));
        case 2:
          return new TextDiffTabInput(URI.revive(this._dto.input.original), URI.revive(this._dto.input.modified));
        case 3:
          return new TextMergeTabInput(URI.revive(this._dto.input.base), URI.revive(this._dto.input.input1), URI.revive(this._dto.input.input2), URI.revive(this._dto.input.result));
        case 6:
          return new CustomEditorTabInput(URI.revive(this._dto.input.uri), this._dto.input.viewType);
        case 7:
          return new WebviewEditorTabInput(this._dto.input.viewType);
        case 4:
          return new NotebookEditorTabInput(URI.revive(this._dto.input.uri), this._dto.input.notebookType);
        case 5:
          return new NotebookDiffEditorTabInput(URI.revive(this._dto.input.original), URI.revive(this._dto.input.modified), this._dto.input.notebookType);
        case 8:
          return new TerminalEditorTabInput();
        case 9:
          return new InteractiveWindowInput(URI.revive(this._dto.input.uri), URI.revive(this._dto.input.inputBoxUri));
        case 10:
          return new TextMultiDiffTabInput(this._dto.input.diffEditors.map(e => new TextDiffTabInput(URI.revive(e.original), URI.revive(e.modified))));
        default:
          return;
      }
    }
  },
  ExtHostEditorTabGroup = class {
    constructor(e, a) {
      this._tabs = [], this._activeTabId = "", this._dto = e, this._activeGroupIdGetter = a;
      for (const n of e.tabs) n.isActive && (this._activeTabId = n.id), this._tabs.push(new ExtHostEditorTab(n, this, () => this.activeTabId()));
    }
    get apiObject() {
      if (!this._apiObject) {
        const e = this,
          a = {
            get isActive() {
              return e._dto.groupId === e._activeGroupIdGetter();
            },
            get viewColumn() {
              return ViewColumn2.to(e._dto.viewColumn);
            },
            get activeTab() {
              return e._tabs.find(n => n.tabId === e._activeTabId)?.apiObject;
            },
            get tabs() {
              return Object.freeze(e._tabs.map(n => n.apiObject));
            }
          };
        this._apiObject = Object.freeze(a);
      }
      return this._apiObject;
    }
    get groupId() {
      return this._dto.groupId;
    }
    get tabs() {
      return this._tabs;
    }
    acceptGroupDtoUpdate(e) {
      this._dto = e;
    }
    acceptTabOperation(e) {
      if (e.kind === 0) {
        const n = new ExtHostEditorTab(e.tabDto, this, () => this.activeTabId());
        return this._tabs.splice(e.index, 0, n), e.tabDto.isActive && (this._activeTabId = n.tabId), n;
      } else if (e.kind === 1) {
        const n = this._tabs.splice(e.index, 1)[0];
        if (!n) throw new Error(`Tab close updated received for index ${e.index} which does not exist`);
        return n.tabId === this._activeTabId && (this._activeTabId = ""), n;
      } else if (e.kind === 3) {
        if (e.oldIndex === void 0) throw new Error("Invalid old index on move IPC");
        const n = this._tabs.splice(e.oldIndex, 1)[0];
        if (!n) throw new Error(`Tab move updated received for index ${e.oldIndex} which does not exist`);
        return this._tabs.splice(e.index, 0, n), n;
      }
      const a = this._tabs.find(n => n.tabId === e.tabDto.id);
      if (!a) throw new Error("INVALID tab");
      return e.tabDto.isActive ? this._activeTabId = e.tabDto.id : this._activeTabId === e.tabDto.id && !e.tabDto.isActive && (this._activeTabId = ""), a.acceptDtoUpdate(e.tabDto), a;
    }
    activeTabId() {
      return this._activeTabId;
    }
  },
  ExtHostEditorTabs = class {
    constructor(e) {
      this._onDidChangeTabs = new Emitter(), this._onDidChangeTabGroups = new Emitter(), this._extHostTabGroups = [], this._proxy = e.getProxy(MainContext.MainThreadEditorTabs);
    }
    get tabGroups() {
      if (!this._apiObject) {
        const e = this,
          a = {
            onDidChangeTabGroups: e._onDidChangeTabGroups.event,
            onDidChangeTabs: e._onDidChangeTabs.event,
            get all() {
              return Object.freeze(e._extHostTabGroups.map(n => n.apiObject));
            },
            get activeTabGroup() {
              const n = e._activeGroupId;
              return assertIsDefined(e._extHostTabGroups.find(s => s.groupId === n)?.apiObject);
            },
            close: async (n, t) => {
              const s = Array.isArray(n) ? n : [n];
              return s.length ? isTabGroup(s[0]) ? this._closeGroups(s, t) : this._closeTabs(s, t) : !0;
            }
          };
        this._apiObject = Object.freeze(a);
      }
      return this._apiObject;
    }
    $acceptEditorTabModel(e) {
      const a = new Set(this._extHostTabGroups.map(l => l.groupId)),
        n = new Set(e.map(l => l.groupId)),
        t = diffSets(a, n),
        s = this._extHostTabGroups.filter(l => t.removed.includes(l.groupId)).map(l => l.apiObject),
        r = [],
        o = [];
      this._extHostTabGroups = e.map(l => {
        const m = new ExtHostEditorTabGroup(l, () => this._activeGroupId);
        return t.added.includes(m.groupId) ? r.push(m.apiObject) : o.push(m.apiObject), m;
      });
      const i = assertIsDefined(e.find(l => l.isActive === !0)?.groupId);
      i !== void 0 && this._activeGroupId !== i && (this._activeGroupId = i), this._onDidChangeTabGroups.fire(Object.freeze({
        opened: r,
        closed: s,
        changed: o
      }));
    }
    $acceptTabGroupUpdate(e) {
      const a = this._extHostTabGroups.find(n => n.groupId === e.groupId);
      if (!a) throw new Error("Update Group IPC call received before group creation.");
      a.acceptGroupDtoUpdate(e), e.isActive && (this._activeGroupId = e.groupId), this._onDidChangeTabGroups.fire(Object.freeze({
        changed: [a.apiObject],
        opened: [],
        closed: []
      }));
    }
    $acceptTabOperation(e) {
      const a = this._extHostTabGroups.find(t => t.groupId === e.groupId);
      if (!a) throw new Error("Update Tabs IPC call received before group creation.");
      const n = a.acceptTabOperation(e);
      switch (e.kind) {
        case 0:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [n.apiObject],
            closed: [],
            changed: []
          }));
          return;
        case 1:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [],
            closed: [n.apiObject],
            changed: []
          }));
          return;
        case 3:
        case 2:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [],
            closed: [],
            changed: [n.apiObject]
          }));
          return;
      }
    }
    _findExtHostTabFromApi(e) {
      for (const a of this._extHostTabGroups) for (const n of a.tabs) if (n.apiObject === e) return n;
    }
    _findExtHostTabGroupFromApi(e) {
      return this._extHostTabGroups.find(a => a.apiObject === e);
    }
    async _closeTabs(e, a) {
      const n = [];
      for (const t of e) {
        const s = this._findExtHostTabFromApi(t);
        if (!s) throw new Error("Tab close: Invalid tab not found!");
        n.push(s.tabId);
      }
      return this._proxy.$closeTab(n, a);
    }
    async _closeGroups(e, a) {
      const n = [];
      for (const t of e) {
        const s = this._findExtHostTabGroupFromApi(t);
        if (!s) throw new Error("Group close: Invalid group not found!");
        n.push(s.groupId);
      }
      return this._proxy.$closeGroup(n, a);
    }
  };
ExtHostEditorTabs = __decorate([__param(0, IExtHostRpcService)], ExtHostEditorTabs);
var GlassExtHostEditorTabs = class extends ExtHostEditorTabs {
  constructor(e) {
    super(e), this.$acceptEditorTabModel([{
      groupId: -1,
      isActive: !0,
      viewColumn: 0,
      tabs: []
    }]);
  }
};
GlassExtHostEditorTabs = __decorate([__param(0, IExtHostRpcService)], GlassExtHostEditorTabs);
function isTabGroup(e) {
  return e.tabs !== void 0;
}
var AbstractDebugAdapter = class {
  constructor() {
    this.pendingRequests = new Map(), this.queue = [], this._onError = new Emitter(), this._onExit = new Emitter(), this.sequence = 1;
  }
  get onError() {
    return this._onError.event;
  }
  get onExit() {
    return this._onExit.event;
  }
  onMessage(e) {
    this.messageCallback && this._onError.fire(new Error("attempt to set more than one 'Message' callback")), this.messageCallback = e;
  }
  onEvent(e) {
    this.eventCallback && this._onError.fire(new Error("attempt to set more than one 'Event' callback")), this.eventCallback = e;
  }
  onRequest(e) {
    this.requestCallback && this._onError.fire(new Error("attempt to set more than one 'Request' callback")), this.requestCallback = e;
  }
  sendResponse(e) {
    e.seq > 0 ? this._onError.fire(new Error(`attempt to send more than one response for command ${e.command}`)) : this.internalSend("response", e);
  }
  sendRequest(e, a, n, t) {
    const s = {
      command: e
    };
    if (a && Object.keys(a).length > 0 && (s.arguments = a), this.internalSend("request", s), typeof t == "number") {
      const r = setTimeout(() => {
        clearTimeout(r);
        const o = this.pendingRequests.get(s.seq);
        if (o) {
          this.pendingRequests.delete(s.seq);
          const i = {
            type: "response",
            seq: 0,
            request_seq: s.seq,
            success: !1,
            command: e,
            message: localize(5975, null, t, e)
          };
          o(i);
        }
      }, t);
    }
    return n && this.pendingRequests.set(s.seq, n), s.seq;
  }
  acceptMessage(e) {
    this.messageCallback ? this.messageCallback(e) : (this.queue.push(e), this.queue.length === 1 && this.processQueue());
  }
  needsTaskBoundaryBetween(e, a) {
    return e.type !== "event" || a.type !== "event";
  }
  async processQueue() {
    let e;
    for (; this.queue.length;) {
      if ((!e || this.needsTaskBoundaryBetween(this.queue[0], e)) && (await timeout(0)), e = this.queue.shift(), !e) return;
      switch (e.type) {
        case "event":
          this.eventCallback?.(e);
          break;
        case "request":
          this.requestCallback?.(e);
          break;
        case "response":
          {
            const a = e,
              n = this.pendingRequests.get(a.request_seq);
            n && (this.pendingRequests.delete(a.request_seq), n(a));
            break;
          }
      }
    }
  }
  internalSend(e, a) {
    a.type = e, a.seq = this.sequence++, this.sendMessage(a);
  }
  async cancelPendingRequests() {
    if (this.pendingRequests.size === 0) return Promise.resolve();
    const e = new Map();
    this.pendingRequests.forEach((a, n) => e.set(n, a)), await timeout(500), e.forEach((a, n) => {
      a({
        type: "response",
        seq: 0,
        request_seq: n,
        success: !1,
        command: "canceled",
        message: "canceled"
      }), this.pendingRequests.delete(n);
    });
  }
  getPendingRequestIds() {
    return Array.from(this.pendingRequests.keys());
  }
  dispose() {
    this.queue = [];
  }
};
function isDebuggerMainContribution(e) {
  return e.type && (e.label || e.program || e.runtime);
}
var _schemePattern2 = /^[a-zA-Z][a-zA-Z0-9\+\-\.]+:/;
function isUri(e) {
  return !!(e && e.match(_schemePattern2));
}
function stringToUri(e) {
  if (typeof e.path == "string" && !(typeof e.sourceReference == "number" && e.sourceReference > 0)) {
    if (isUri(e.path)) return URI.parse(e.path);
    if (isAbsolute(e.path)) return URI.file(e.path);
  }
  return e.path;
}
function uriToString(e) {
  if (typeof e.path == "object") {
    const a = URI.revive(e.path);
    if (a) return a.scheme === Schemas.file ? a.fsPath : a.toString();
  }
  return e.path;
}
function convertToDAPaths(e, a) {
  const n = a ? stringToUri : uriToString,
    t = deepClone(e);
  return convertPaths(t, (s, r) => {
    s && r && (r.path = n(r));
  }), t;
}
function convertToVSCPaths(e, a) {
  const n = a ? stringToUri : uriToString,
    t = deepClone(e);
  return convertPaths(t, (s, r) => {
    !s && r && (r.path = n(r));
  }), t;
}
function convertPaths(e, a) {
  switch (e.type) {
    case "event":
      {
        const n = e;
        switch (n.event) {
          case "output":
            a(!1, n.body.source);
            break;
          case "loadedSource":
            a(!1, n.body.source);
            break;
          case "breakpoint":
            a(!1, n.body.breakpoint.source);
            break;
          default:
            break;
        }
        break;
      }
    case "request":
      {
        const n = e;
        switch (n.command) {
          case "setBreakpoints":
            a(!0, n.arguments.source);
            break;
          case "breakpointLocations":
            a(!0, n.arguments.source);
            break;
          case "source":
            a(!0, n.arguments.source);
            break;
          case "gotoTargets":
            a(!0, n.arguments.source);
            break;
          case "launchVSCode":
            n.arguments.args.forEach(t => a(!1, t));
            break;
          default:
            break;
        }
        break;
      }
    case "response":
      {
        const n = e;
        if (n.success && n.body) switch (n.command) {
          case "stackTrace":
            n.body.stackFrames.forEach(t => a(!1, t.source));
            break;
          case "loadedSources":
            n.body.sources.forEach(t => a(!1, t));
            break;
          case "scopes":
            n.body.scopes.forEach(t => a(!1, t.source));
            break;
          case "setFunctionBreakpoints":
            n.body.breakpoints.forEach(t => a(!1, t.source));
            break;
          case "setBreakpoints":
            n.body.breakpoints.forEach(t => a(!1, t.source));
            break;
          case "disassemble":
            n.body?.instructions.forEach(s => a(!1, s.location));
            break;
          case "locations":
            a(!1, n.body?.source);
            break;
          default:
            break;
        }
        break;
      }
  }
}
function isCompactCompletionListDto(e) {
  const a = e;
  return !!a && typeof a == "object" && a.$compactCompletionList === 1 && Array.isArray(a.ranges) && Array.isArray(a.suggestions);
}
function decodeCompactCompletionList(e) {
  const a = s => {
      const [r, o, i, l] = e.ranges[s];
      return {
        startLineNumber: r,
        startColumn: o,
        endLineNumber: i,
        endColumn: l
      };
    },
    t = {
      suggestions: e.suggestions.map(s => {
        const r = s.j;
        let o;
        return typeof r == "number" ? o = a(r) : Array.isArray(r) && (o = {
          insert: a(r[0]),
          replace: a(r[1])
        }), {
          label: s.a,
          kind: s.b,
          tags: s.m,
          detail: s.c,
          documentation: s.d,
          sortText: s.e,
          filterText: s.f,
          preselect: s.g,
          insertText: s.h,
          insertTextRules: s.i,
          range: o,
          commitCharacters: s.k,
          additionalTextEdits: s.l,
          command: s.n
        };
      }),
      incomplete: e.incomplete
    };
  return e.duration !== void 0 && (t.duration = e.duration), t;
}