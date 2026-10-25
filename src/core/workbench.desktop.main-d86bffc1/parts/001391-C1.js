C1,
  hbe,
  bF,
  Jet,
  pUu,
  aZ = W({
    "reactiveStorageTypes.js"() {
      "use strict";

      I(), xy(), Jt(), uu(), ro(), C1 = (e => (e[e.None = 0] = "None", e[e.Code = 1] = "Code", e[e.File = 2] = "File", e[e.Failure = 3] = "Failure", e[e.Image = 4] = "Image", e[e.Folder = 5] = "Folder", e[e.Docs = 6] = "Docs", e[e.CursorRule = 7] = "CursorRule", e[e.GitDiff = 8] = "GitDiff", e))(C1 || {}), hbe = class {
        constructor() {
          this._ref = void 0, this._editor = void 0, this.promisedFocus = !1, this._promisedFocusActiveInForeignInput = !1, this._triggerScrollToBottom = void 0;
        }
        registerTextAreaElement(e, t) {
          this._ref = e, this._editor = t, this.promisedFocus && this.focus(void 0, !0);
        }
        detachTextAreaElement(e) {
          e !== void 0 && this._ref !== e || (this._ref = void 0, this._editor = void 0, this.promisedFocus = !1);
        }
        registerFocusElement(e) {
          this._ref = e, this.promisedFocus && this.focus(void 0, !0);
        }
        detachFocusElement(e) {
          e !== void 0 && this._ref !== e || (this._ref = void 0, this.promisedFocus = !1);
        }
        runEditorUpdate(e) {
          this._editor && this._editor.update(() => {
            e();
          });
        }
        registerScrollToBottomTrigger(e) {
          this._triggerScrollToBottom = e;
        }
        clearScrollToBottomTrigger() {
          this._triggerScrollToBottom = void 0;
        }
        insertAtSymbol() {
          this._editor && this._editor.update(() => {
            const e = q_(" @"),
              t = Qp();
            let n = t.getLastChild();
            n === null && (n = Lx(), t.append(n)), n.append(e), t.selectEnd();
          });
        }
        isEmpty() {
          if (this._editor) {
            const e = this._editor.getEditorState();
            let t = !0;
            return e.read(() => {
              const n = Qp(),
                i = o => {
                  if (_l(o)) return o.getTextContent();
                  if (oB(o)) return `
`;
                  if (Yc(o)) {
                    let a = "";
                    for (const c of o.getChildren()) a += i(c);
                    return a;
                  }
                  return o.getTextContent();
                };
              t = i(n).replace(/[\u200B\uFEFF]/g, "").trim().length === 0;
            }), t;
          }
          return !0;
        }
        setText(e) {
          this._editor && this._editor.update(() => {
            const t = Qp();
            t.clear();
            const n = Lx();
            n.append(q_(e)), t.append(n), t.selectEnd();
          });
        }
        setTextIfEmpty(e) {
          return this.isEmpty() ? (this.setText(e), !0) : !1;
        }
        focus(e, t, n) {
          if (this._ref) {
            const i = this.promisedFocus;
            this.promisedFocus = !1;
            const r = () => {
                if (this._ref?.focus(), this._editor === void 0) {
                  e?.(), this._triggerScrollToBottom?.();
                  return;
                }
                this._editor.update(() => {
                  const u = Qp();
                  n ? u.selectStart() : u.selectEnd(), e?.(), this._triggerScrollToBottom?.();
                });
              },
              s = i ? this._promisedFocusActiveInForeignInput : this._isActiveElementForeignInput(),
              o = () => !s && this._isActiveElementForeignInput(),
              a = u => {
                setTimeout(() => {
                  if (u && this.isFocused()) return;
                  const h = this._ref?.ownerDocument.activeElement;
                  cu(h) && h.closest(".quick-input-widget") || o() || r();
                }, 25);
              },
              l = ua() === rn;
            t || !l ? o() || (r(), t && l && a(!1)) : a();
          } else {
            this.promisedFocus = !0;
            const i = ua().document.activeElement;
            this._promisedFocusActiveInForeignInput = cu(i) && (C5(i) || i.isContentEditable);
          }
        }
        isFocused() {
          if (!this._ref) return !1;
          const e = Ii(this._ref).document.activeElement;
          return e === this._ref || this._ref.contains(e);
        }
        _isActiveElementForeignInput() {
          const e = this._ref?.ownerDocument.activeElement;
          return !cu(e) || e === this._ref || this._ref && this._ref.contains(e) ? !1 : C5(e) || e.isContentEditable;
        }
        getRef() {
          return this._ref;
        }
      }, bF = {
        alwaysKeepComposerInBound: !0,
        defaultCapabilities: [],
        autoApplyFilesOutsideContext: !0,
        yoloCommandAllowlist: [],
        yoloCommandDenylist: [],
        smartAllowlistDenylist: [],
        yoloMcpToolsDisabled: !1,
        doNotShowYoloModeWarningAgain: !1,
        doNotShowFullYoloModeWarningAgain: !1,
        selectedFakeStreamerId: null,
        yoloDeleteFileDisabled: !1,
        yoloOutsideWorkspaceDisabled: !0,
        yoloEnableRunEverything: !1,
        enableSmartAuto: !1,
        isWebSearchToolEnabled: !0,
        isWebSearchToolEnabled2: !1,
        isWebSearchToolEnabled3: null,
        autoAcceptWebSearchTool: !1,
        isWebFetchToolEnabled: null,
        webFetchDomainAllowlist: [],
        autoApproveModeTransitions: !1,
        mcpAuthBlocking: !0,
        autoApprovedModeTransitions: [],
        autoRejectedModeTransitions: [],
        backgroundComposerEnv: "dev",
        useLegacyTerminalTool: !1,
        modes4: [{
          id: "agent",
          name: "Agent",
          actionId: "composerMode.agent",
          icon: "infinity",
          description: "Plan, search, make edits, run commands",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !0,
          autoFix: !0,
          autoRun: !0,
          fullAutoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }, {
          id: "triage",
          name: "Triage",
          actionId: "composerMode.triage",
          icon: "rocket",
          description: "Coordinate long-horizon tasks with delegated subagents",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !1,
          autoFix: !1,
          autoRun: !0,
          fullAutoRun: !1,
          enabledTools: [ct.TASK_V2, ct.APPLY_AGENT_DIFF],
          enabledMcpServers: []
        }, {
          id: "plan",
          name: "Plan",
          actionId: "composerMode.plan",
          icon: "todos",
          description: "Create detailed plans for accomplishing tasks",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !1,
          autoFix: !1,
          autoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }, {
          id: "spec",
          name: "Spec",
          actionId: "composerMode.spec",
          icon: "checklist",
          description: "Create structured plans with implementation steps",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !1,
          autoFix: !1,
          autoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }, {
          id: "debug",
          name: "Debug",
          actionId: "composerMode.debug",
          icon: "bug",
          description: "Systematically diagnose and fix bugs using runtime traces",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !0,
          autoFix: !1,
          autoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }, {
          id: "multitask",
          name: "Multitask",
          actionId: "composerMode.multitask",
          icon: "circles",
          description: "Run and coordinate multiple tasks in parallel",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !0,
          autoFix: !1,
          autoRun: !0,
          fullAutoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }, {
          id: "chat",
          name: "Ask",
          actionId: "composerMode.chat",
          icon: "chat",
          description: "Ask Cursor questions about your codebase",
          thinkingLevel: "none",
          shouldAutoApplyIfNoEditTool: !1,
          autoFix: !0,
          autoRun: !1,
          enabledTools: [],
          enabledMcpServers: []
        }],
        codeBlockDisplayPreference: "collapsed",
        thinkingLevel: "none",
        composerMigrationVersion: !1
      }, Jet = [], pUu = {
        cppModels: []
      };
    }
  })