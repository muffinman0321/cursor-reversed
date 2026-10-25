var TR,
  e9,
  OMn,
  lJf,
  RTe,
  v9e,
  EVe,
  vIl,
  _Il,
  cJf,
  uJf,
  PTe = L({
    "dnd.js"() {
      "use strict";

      E(), v0e(), qn(), ho(), Ynt(), qt(), Ve(), uz(), tB(), Yi(), Ri(), Rr(), Sn(), dO(), fs(), kt(), Xf(), kc(), To(), wr(), HD(), cd(), $o(), bd(), y_(), Hlt(), Ns(), sJf(), TR = class {
        constructor(t) {
          this.identifier = t;
        }
      }, e9 = class {
        constructor(t) {
          this.identifier = t;
        }
      }, OMn = class {
        constructor(t, e, n, i, r, s, o, a) {
          this.options = t, this.fileService = e, this.workspacesService = n, this.editorService = i, this.workspaceEditingService = r, this.hostService = s, this.contextService = o, this.instantiationService = a;
        }
        async handleDrop(t, e, n, i, r) {
          const s = await this.instantiationService.invokeFunction(l => zea(l, t));
          if (!s.length) return;
          if (await this.hostService.focus(e), this.options.allowWorkspaceOpen) {
            const l = xm(s.filter(c => c.allowWorkspaceOpen && c.resource?.scheme === Mt.file).map(c => c.resource));
            if (l.length > 0 && (await this.handleWorkspaceDrop(l))) return;
          }
          const o = xm(s.filter(l => l.isExternal && l.resource?.scheme === Mt.file).map(l => l.resource));
          o.length && this.workspacesService.addRecentlyOpened(o.map(l => ({
            fileUri: l
          })));
          const a = n?.();
          await this.editorService.openEditors(s.map(l => ({
            ...l,
            resource: l.resource,
            options: {
              ...l.options,
              ...r,
              pinned: !0
            }
          })), a, {
            validateTrust: !0
          }), i?.(a);
        }
        async handleWorkspaceDrop(t) {
          const e = [],
            n = [];
          return await Promise.all(t.map(async i => {
            if (x9t(i)) {
              e.push({
                workspaceUri: i
              });
              return;
            }
            try {
              const r = await this.fileService.stat(i);
              r.isDirectory && (e.push({
                folderUri: r.resource
              }), n.push({
                uri: r.resource
              }));
            } catch {}
          })), e.length === 0 ? !1 : (e.length > n.length || n.length === 1 ? await this.hostService.openWindow(e) : ybt(this.contextService.getWorkspace()) ? await this.workspaceEditingService.addFolders(n) : await this.workspaceEditingService.createAndEnterWorkspace(n), !0);
        }
      }, OMn = Ae([F(1, Vr), F(2, sN), F(3, mr), F(4, pTe), F(5, Ec), F(6, kr), F(7, _n)], OMn), lJf = class {
        constructor(t, e) {
          this.type = t, this.id = e;
        }
        update(t) {}
        getData() {
          return {
            type: this.type,
            id: this.id
          };
        }
      }, RTe = class {
        constructor(t) {
          this.compositeId = t;
        }
        get id() {
          return this.compositeId;
        }
      }, v9e = class {
        constructor(t) {
          this.viewId = t;
        }
        get id() {
          return this.viewId;
        }
      }, EVe = class RGn extends at {
        constructor() {
          super(), this.transferData = TD.getInstance(), this.onDragStart = this._register(new Ze()), this.onDragEnd = this._register(new Ze()), this._register(this.onDragEnd.event(e => {
            const n = e.dragAndDropData.getData().id,
              i = e.dragAndDropData.getData().type;
            this.readDragData(i)?.getData().id === n && this.transferData.clearData(i === "view" ? v9e.prototype : RTe.prototype);
          }));
        }
        static get INSTANCE() {
          return RGn.instance || (RGn.instance = new RGn(), nF(RGn.instance)), RGn.instance;
        }
        readDragData(e) {
          if (this.transferData.hasData(e === "view" ? v9e.prototype : RTe.prototype)) {
            const n = this.transferData.getData(e === "view" ? v9e.prototype : RTe.prototype);
            if (n && n[0]) return new lJf(e, n[0].id);
          }
        }
        writeDragData(e, n) {
          this.transferData.setData([n === "view" ? new v9e(e) : new RTe(e)], n === "view" ? v9e.prototype : RTe.prototype);
        }
        registerTarget(e, n) {
          const i = new Pt();
          return i.add(new loe(e, {
            onDragEnter: r => {
              if (r.preventDefault(), n.onDragEnter) {
                const s = this.readDragData("composite") || this.readDragData("view");
                s && n.onDragEnter({
                  eventData: r,
                  dragAndDropData: s
                });
              }
            },
            onDragLeave: r => {
              const s = this.readDragData("composite") || this.readDragData("view");
              n.onDragLeave && s && n.onDragLeave({
                eventData: r,
                dragAndDropData: s
              });
            },
            onDrop: r => {
              if (n.onDrop) {
                const s = this.readDragData("composite") || this.readDragData("view");
                if (!s) return;
                n.onDrop({
                  eventData: r,
                  dragAndDropData: s
                }), this.onDragEnd.fire({
                  eventData: r,
                  dragAndDropData: s
                });
              }
            },
            onDragOver: r => {
              if (r.preventDefault(), n.onDragOver) {
                const s = this.readDragData("composite") || this.readDragData("view");
                if (!s) return;
                n.onDragOver({
                  eventData: r,
                  dragAndDropData: s
                });
              }
            }
          })), n.onDragStart && this.onDragStart.event(r => {
            n.onDragStart(r);
          }, this, i), n.onDragEnd && this.onDragEnd.event(r => {
            n.onDragEnd(r);
          }, this, i), i;
        }
        registerDraggable(e, n, i) {
          e.draggable = !0;
          const r = new Pt();
          return r.add(new loe(e, {
            onDragStart: s => {
              const {
                id: o,
                type: a
              } = n();
              this.writeDragData(o, a), s.dataTransfer?.setDragImage(e, 0, 0), this.onDragStart.fire({
                eventData: s,
                dragAndDropData: this.readDragData(a)
              });
            },
            onDragEnd: s => {
              const {
                  type: o
                } = n(),
                a = this.readDragData(o);
              a && this.onDragEnd.fire({
                eventData: s,
                dragAndDropData: a
              });
            },
            onDragEnter: s => {
              if (i.onDragEnter) {
                const o = this.readDragData("composite") || this.readDragData("view");
                if (!o) return;
                o && i.onDragEnter({
                  eventData: s,
                  dragAndDropData: o
                });
              }
            },
            onDragLeave: s => {
              const o = this.readDragData("composite") || this.readDragData("view");
              o && i.onDragLeave?.({
                eventData: s,
                dragAndDropData: o
              });
            },
            onDrop: s => {
              if (i.onDrop) {
                const o = this.readDragData("composite") || this.readDragData("view");
                if (!o) return;
                i.onDrop({
                  eventData: s,
                  dragAndDropData: o
                }), this.onDragEnd.fire({
                  eventData: s,
                  dragAndDropData: o
                });
              }
            },
            onDragOver: s => {
              if (i.onDragOver) {
                const o = this.readDragData("composite") || this.readDragData("view");
                if (!o) return;
                i.onDragOver({
                  eventData: s,
                  dragAndDropData: o
                });
              }
            }
          })), i.onDragStart && this.onDragStart.event(s => {
            i.onDragStart(s);
          }, this, r), i.onDragEnd && this.onDragEnd.event(s => {
            i.onDragEnd(s);
          }, this, r), r;
        }
      }, vIl = class {
        constructor(t, e) {
          this.toResource = t, this.instantiationService = e;
        }
        getDragURI(t) {
          const e = this.toResource(t);
          return e ? e.toString() : null;
        }
        getDragLabel(t) {
          const e = xm(t.map(this.toResource));
          return e.length === 1 ? Ta(e[0]) : e.length > 1 ? String(e.length) : void 0;
        }
        onDragStart(t, e) {
          const n = [],
            i = t.elements;
          for (const r of i) {
            const s = this.toResource(r);
            s && n.push(s);
          }
          this.onWillDragElements(i, e), n.length && this.instantiationService.invokeFunction(r => LMn(r, n, e));
        }
        onWillDragElements(t, e) {}
        onDragOver(t, e, n, i, r) {
          return !1;
        }
        drop(t, e, n, i, r) {}
        dispose() {}
      }, vIl = Ae([F(1, _n)], vIl), _Il = class qdy extends at {
        constructor() {
          super(), this.broadcaster = this._register(new gIl(qdy.CHANNEL_NAME)), this.draggedOver = !1, this.registerListeners();
        }
        registerListeners() {
          this._register(sn.runAndSubscribe(kW, ({
            window: e,
            disposables: n
          }) => {
            n.add(si(e, Mr.DRAG_OVER, () => this.markDraggedOver(!1), !0)), n.add(si(e, Mr.DRAG_LEAVE, () => this.clearDraggedOver(!1), !0));
          }, {
            window: Ut,
            disposables: this._store
          })), this._register(this.broadcaster.onDidReceiveData(e => {
            e === !0 ? this.markDraggedOver(!0) : this.clearDraggedOver(!0);
          }));
        }
        get isDraggedOver() {
          return this.draggedOver;
        }
        markDraggedOver(e) {
          this.draggedOver !== !0 && (this.draggedOver = !0, e || this.broadcaster.postData(!0));
        }
        clearDraggedOver(e) {
          this.draggedOver !== !1 && (this.draggedOver = !1, e || this.broadcaster.postData(!1));
        }
      }, _Il.CHANNEL_NAME = "monaco-workbench-global-dragged-over", cJf = _Il, uJf = new cJf();
    }
  });
async function sw0(t, e) {
  const n = e.inputSchema;
  if (!n?.properties || Object.keys(n.properties).length === 0) return {};
  await Promise.resolve();
  const i = {},
    r = new Set(n.required || []);
  for (const [o, a] of Object.entries(n.properties)) {
    const l = a,
      c = r.has(o);
    let u;
    if (l.type === "boolean") {
      const d = [{
        label: "true",
        description: "True"
      }, {
        label: "false",
        description: "False"
      }];
      c || d.push({
        label: yIl,
        description: "Skip this parameter"
      });
      const h = await t.pick(d, {
        placeHolder: `${o}${c ? " (required)" : ""}: ${l.description || "Select a value"}`,
        ignoreFocusLost: !0
      });
      if (!h) return;
      h.label !== yIl && (u = h.label === "true");
    } else if (l.enum && Array.isArray(l.enum)) {
      const d = l.enum.map(p => ({
        label: p,
        description: p === l.default ? "Default" : void 0
      }));
      c || d.push({
        label: bIl,
        description: "Skip this parameter"
      });
      const h = await t.pick(d, {
        placeHolder: `${o}${c ? " (required)" : ""}: ${l.description || "Select a value"}`,
        ignoreFocusLost: !0
      });
      if (!h) return;
      h.label !== bIl && (u = h.label);
    } else {
      const d = await t.input({
        prompt: `${o}${c ? " (required)" : ""}: ${l.description || "Enter a value"}`,
        placeHolder: l.default !== void 0 ? `Default: ${l.default}` : void 0,
        value: l.default?.toString() || "",
        ignoreFocusLost: !0,
        validateInput: async h => {
          if (c && !h.trim()) return "This parameter is required";
          if (l.type === "number") {
            const p = Number(h);
            if (h.trim() && isNaN(p)) return "Please enter a valid number";
            if (l.minimum !== void 0 && p < l.minimum) return `Value must be at least ${l.minimum}`;
            if (l.maximum !== void 0 && p > l.maximum) return `Value must be at most ${l.maximum}`;
          } else if (l.type === "integer") {
            const p = Number(h);
            if (h.trim() && (!Number.isInteger(p) || isNaN(p))) return "Please enter a valid integer";
            if (l.minimum !== void 0 && p < l.minimum) return `Value must be at least ${l.minimum}`;
            if (l.maximum !== void 0 && p > l.maximum) return `Value must be at most ${l.maximum}`;
          } else if (l.type === "string") {
            if (l.minLength !== void 0 && h.length < l.minLength) return `Must be at least ${l.minLength} characters`;
            if (l.maxLength !== void 0 && h.length > l.maxLength) return `Must be at most ${l.maxLength} characters`;
          }
        }
      });
      if (d === void 0) return;
      (d.trim() || c) && (l.type === "number" || l.type === "integer" ? u = Number(d) : u = d);
    }
    u !== void 0 && (i[o] = u);
  }
  const s = {};
  for (const [o, a] of Object.entries(i)) s[o] = typeof a == "string" ? a : JSON.stringify(a);
  return s;
}
var bIl,
  yIl,
  ow0 = L({
    "mcpUtils.js"() {
      "use strict";

      E(), bIl = "__skip__", yIl = "skip";
    }
  });
function SIl(t) {
  const e = as(),
    [n, i] = Yt(e.contextKeyService.getContextKeyValue("scm.providerCount") ?? 0);
  return jn(() => {
    const r = e.contextKeyService.onDidChangeContext(s => {
      if (s.affectsSome(new Set(["scm.providerCount"]))) {
        const o = e.contextKeyService.getContextKeyValue("scm.providerCount") ?? 0;
        i(o);
      }
    });
    Zn(() => r.dispose());
  }), vt(() => {
    const r = n(),
      s = t?.()?.data.gitWorktree?.worktreePath !== void 0;
    return r > 0 && !s;
  });
}
var kIl = L({
  "bugbotAvailability.js"() {
    "use strict";

    E(), _i(), Vo(), Xk();
  }
});
function wIl(t) {
  return t ? mJf.some(e => e.test(t)) : !1;
}
function dJf(t) {
  return !t || wIl(t) ? !1 : fJf.some(e => e.test(t));
}
var hJf,
  pJf,
  mJf,
  fJf,
  gJf = L({
    "git.js"() {
      "use strict";

      E(), hJf = t => t.startsWith("bitbucket") ? "commits" : t.startsWith("gitlab") ? "-/commit" : "commit", pJf = t => t.startsWith("bitbucket") ? "pull-requests" : t.startsWith("gitlab") ? "-/merge_requests" : "pull", mJf = [/not a git repository \(or any of the parent directories\)/i, /not a git repository \(or any parent up to mount point/i, /^fatal:\s*not a git repository$/im, /^not a git repo$/im, /^workspace is not a git repository$/im, /^no git repository found$/im], fJf = [/\bspawn(?:sync)?\b[\s\S]*\b(ENOENT|EACCES|EAGAIN)\b/i, /^\s*E(NOENT|ACCES|AGAIN)\b/i];
    }
  }),
  vJf,
  Ole,
  sxt = L({
    "codeBlock.js"() {
      "use strict";

      E(), Fd(), lf(), Vi(), kt(), ds(), LMi(), IXr(), jl(), Gs(), Cy(), vD(), Bf(), ur(), d0e(), Ubn(), boe(), rQf(), qn(), Ve(), vJf = 10, Ole = class extends k4 {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          const f = {
            isSimpleWidget: n.overwriteIsSimpleWidget ?? !0,
            isChatCodeblock: !0,
            cursorCodeBlockType: "chatCodeblock",
            contributions: wW.getSomeEditorContributions([ict.ID, eCe.ID, w4.ID, ...(n.enableSemanticSyntaxHighlighting ? [nxt.ID] : []), ...(n.customContributions ?? [])])
          };
          super(t, e, f, i, r, s, o, a, l, c, u, d, h), this.configurationService = p, this.placeholderWidget = null, this.currentModel = null, this.currentModelListener = this._register(new ei()), n.placeholder && (this.createPlaceholderWidget(n.placeholder), this._register(this.onDidChangeModel(() => {
            this.handleModelChange();
          })), this.updatePlaceholderVisibility());
        }
        _getActions() {
          return wW.getEditorActions();
        }
        createPlaceholderWidget(t) {
          if (!t) return;
          const e = wi(".simple-editor-placeholder");
          e.textContent = t, e.className = "simple-editor-placeholder", e.style.position = "absolute", e.style.pointerEvents = "none", e.style.overflow = "hidden", e.style.textOverflow = "ellipsis", e.style.whiteSpace = "nowrap", e.style.top = "0", e.style.left = "0", e.style.color = "var(--vscode-input-placeholderForeground)", e.style.fontFamily = this.configurationService.getValue("editor.fontFamily"), e.style.fontSize = `${this.configurationService.getValue("editor.fontSize")}px`, e.style.opacity = "0.5", this.placeholderWidget = {
            getId: () => "simple.editor.placeholder",
            getDomNode: () => e,
            getPosition: () => ({
              position: {
                lineNumber: 1,
                column: 1
              },
              preference: [0]
            })
          };
        }
        handleModelChange() {
          this.currentModelListener.clear(), this.currentModel = this.getModel(), this.currentModel && (this.currentModelListener.value = this.currentModel.onDidChangeContent(() => {
            this.updatePlaceholderVisibility();
          }), this.updatePlaceholderVisibility());
        }
        updatePlaceholderVisibility() {
          if (!this.placeholderWidget) return;
          const t = this.getModel(),
            e = this.placeholderWidget.getDomNode().style;
          t && t.getValueLength() === 0 && e.display !== "block" ? (this.addContentWidget(this.placeholderWidget), this.placeholderWidget.getDomNode().style.display = "block") : t && t.getValueLength() > 0 && e.display === "block" && (this.removeContentWidget(this.placeholderWidget), this.placeholderWidget.getDomNode().style.display = "none");
        }
        dispose() {
          this.placeholderWidget && this.removeContentWidget(this.placeholderWidget), this.currentModelListener.clear(), super.dispose();
        }
        static getEditorOptions(t) {
          return {
            readOnly: !0,
            wordWrap: "off",
            wordWrapOverride1: "off",
            wordWrapOverride2: "off",
            glyphMargin: !1,
            lineDecorationsWidth: 0,
            lineNumbersMinChars: 0,
            lineNumbers: "off",
            folding: !1,
            fontFamily: t.getValue("editor.fontFamily"),
            fontLigatures: t.getValue("editor.fontLigatures"),
            fontSize: t.getValue("editor.fontSize"),
            lineHeight: t.getValue("editor.lineHeight"),
            scrollbar: {
              vertical: "hidden",
              horizontal: "auto",
              verticalScrollbarSize: 0,
              handleMouseWheel: !0,
              alwaysConsumeMouseWheel: !1,
              useShadows: !0,
              verticalHasArrows: !1,
              horizontalHasArrows: !1,
              horizontalScrollbarSize: vJf
            },
            scrollBeyondLastLine: !1,
            renderLineHighlight: "none",
            renderWhitespace: "none",
            minimap: {
              enabled: !1
            },
            quickSuggestions: !1,
            automaticLayout: !1,
            automaticLayoutIgnoreHeight: !0,
            guides: {
              indentation: !1
            }
          };
        }
      }, Ole = Ae([F(3, _n), F(4, Xu), F(5, sr), F(6, Dr), F(7, Ul), F(8, $r), F(9, Q1), F(10, yA), F(11, Dd), F(12, ohe), F(13, fi)], Ole);
    }
  });
function CIl(t) {
  return Ie(Bt, {
    get when() {
      return t.selection;
    },
    children: e => Ie(yJf, {
      get selection() {
        return e();
      },
      get style() {
        return t.style;
      },
      get minLines() {
        return t.minLines;
      },
      get maxLines() {
        return t.maxLines;
      },
      get startExpanded() {
        return t.startExpanded;
      }
    })
  });
}
var TIl,
  _Jf,
  bJf,
  yJf,
  EIl = L({
    "InputBoxCodeSelection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), kMn(), sxt(), TIl = Ct("<span>"), _Jf = Ct("<div class=input-box-code-selection-collapse-toggle>"), bJf = Ct("<div class=input-box-code-selection><div><div>"), yJf = t => {
        const e = as();
        let n;
        const i = vt(() => t.selection),
          r = vt(() => t.minLines ?? 12),
          s = vt(() => t.maxLines ?? 24),
          [o, a] = Yt(!t.startExpanded),
          [l, c] = Yt(!1),
          [u, d] = Yt(null),
          h = vt(() => i().text),
          p = vt(() => h().startsWith("```") ? h().split(`
`).length - 2 : h().split(`
`).length),
          f = vt(() => p() > r());
        jn(() => {
          const _ = i(),
            b = e.instantiationService.createInstance(Ole, n, {
              ...Ole.getEditorOptions(e.configurationService),
              fontSize: (e.configurationService.getValue("editor.fontSize") ?? 12) * .8
            }, {});
          g(b), d(b), c(!0), Zn(() => {
            b.getModel()?.dispose(), b.dispose();
          });
        });
        const g = _ => {
          let b = "";
          const S = /```(\w*)/.exec(h());
          S && (b = S[1]);
          const k = e.languageService.createByLanguageNameOrFilepathOrFirstLine(b, null, void 0);
          let w = pEl();
          const T = h().startsWith("```") ? h().split(`
`).slice(1, -1) : h().split(`
`),
            I = e.modelService.createModel(T.join(`
`), k, w, !0, !0, !0);
          _.setModel(I);
        };
        return jn(() => {
          const _ = u();
          _ && (!o() || !f() ? _.updateOptions({
            hideCursorInOverviewRuler: !0,
            scrollbar: {
              vertical: "auto",
              verticalScrollbarSize: 10,
              horizontal: "auto",
              handleMouseWheel: !0,
              alwaysConsumeMouseWheel: !0,
              horizontalScrollbarSize: 10
            }
          }) : (_.updateOptions({
            hideCursorInOverviewRuler: !0,
            scrollbar: {
              vertical: "hidden",
              verticalScrollbarSize: 0,
              horizontal: "hidden",
              handleMouseWheel: !1,
              alwaysConsumeMouseWheel: !1,
              horizontalScrollbarSize: 0
            }
          }), _.setScrollTop(0), _.setScrollLeft(0)));
        }), (() => {
          var _ = bJf(),
            b = _.firstChild,
            y = b.firstChild;
          b.style.setProperty("white-space", "pre"), b.style.setProperty("padding", "0.5rem"), b.style.setProperty("padding-top", "0.25rem");
          var S = n;
          return typeof S == "function" ? td(S, y) : n = y, y.style.setProperty("width", "100%"), y.style.setProperty("height", "100%"), y.style.setProperty("box-sizing", "border-box"), je(b, Ie(Bt, {
            get when() {
              return Kr(() => !!l())() && f();
            },
            get children() {
              var k = _Jf();
              return k.addEventListener("click", () => {
                a(!o());
              }), je(k, Ie(o2, {
                get children() {
                  return [Ie(Up, {
                    get when() {
                      return o();
                    },
                    get children() {
                      var w = TIl();
                      return Wn(() => Lr(w, ni.asClassName(yt.chevronDown))), w;
                    }
                  }), Ie(Up, {
                    get when() {
                      return !o();
                    },
                    get children() {
                      var w = TIl();
                      return Wn(() => Lr(w, ni.asClassName(yt.chevronUp))), w;
                    }
                  })];
                }
              })), k;
            }
          }), null), Wn(k => {
            var w = {
                position: "relative",
                overflow: "hidden",
                ...t.style
              },
              T = !f() || !o() ? `${19 * Math.min(p() + 1, s())}px` : `${19 * r()}px`,
              I = !l() || o() ? "0rem" : "1rem";
            return k.e = Ka(_, w, k.e), T !== k.t && ((k.t = T) != null ? b.style.setProperty("height", T) : b.style.removeProperty("height")), I !== k.a && ((k.a = I) != null ? b.style.setProperty("padding-bottom", I) : b.style.removeProperty("padding-bottom")), k;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), _;
        })();
      };
    }
  }),
  SJf,
  kJf,
  wJf,
  IIl,
  CJf,
  aw0 = L({
    "InputBoxComposerSelection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Pw(), g9e(), XD(), SJf = Ct("<div><div>"), kJf = Ct("<div>"), wJf = tx(PMe), IIl = "<summary>", CJf = t => (() => {
        var e = kJf();
        return je(e, Ie(gI, {
          scrollingDirection: "vertical",
          style: {
            width: "100%",
            height: "100%"
          },
          get children() {
            var n = SJf(),
              i = n.firstChild;
            return n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("padding", "0px 0.4rem"), i.style.setProperty("color", "var(--vscode-descriptionForeground)"), i.style.setProperty("white-space", "pre-wrap"), i.style.setProperty("line-height", "1.4"), i.style.setProperty("font-size", "10px"), je(i, Ie(wJf, {
              get rawText() {
                const r = t.summary.summary.trimStart();
                return r.startsWith(IIl) ? r.slice(IIl.length, -1) : r;
              },
              finished: !0
            })), n;
          }
        })), Wn(n => Ka(e, {
          "white-space": "pre",
          height: "100px",
          ...t.style
        }, n)), e;
      })();
    }
  });
function lw0(t) {
  xIl = t;
}
function cw0(t, e) {
  return xIl(t, e);
}