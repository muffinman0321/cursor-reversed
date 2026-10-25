var SJS = /:([\d]+)(?::([\d]+))?$/,
  kJS = /line=(\d+)$/,
  wJS = /^(.*)#([^#]*)$/,
  CJS = ["github-issues.authNow", "workbench.extensions.search", "workbench.action.openSettings", "_notebook.selectKernel", "jupyter.viewOutput", "jupyter.createPythonEnvAndSelectController"],
  Fnn = class extends GW {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
      super(D), this.notebookEditor = e, this.id = t, this.notebookViewType = n, this.documentUri = i, this.options = r, this.rendererMessaging = s, this.webviewService = o, this.openerService = a, this.notebookService = c, this.contextService = l, this.environmentService = u, this.fileDialogService = h, this.fileService = p, this.contextMenuService = g, this.contextKeyService = f, this.workspaceTrustManagementService = v, this.configurationService = b, this.languageService = y, this.workspaceContextService = w, this.editorGroupService = E, this.storageService = x, this.pathService = A, this.notebookLogService = M, this.webview = void 0, this.insetMapping = new Map(), this.pendingWebviewIdleCreationRequest = new Map(), this.pendingWebviewIdleInsetMapping = new Map(), this.reversedPendingWebviewIdleInsetMapping = new Map(), this.markupPreviewMapping = new Map(), this.hiddenInsetMapping = new Set(), this.reversedInsetMapping = new Map(), this.localResourceRootsCache = void 0, this._onMessage = this._register(new be()), this._preloadsCache = new Set(), this.onMessage = this._onMessage.event, this._disposed = !1, this.firstInit = !0, this.nonce = zn(), this._logRendererDebugMessage("Creating backlayer webview for notebook"), this.element = document.createElement("div"), this.element.style.height = "1400px", this.element.style.position = "absolute", s && (this._register(s), s.receiveMessageHandler = (L, O) => !this.webview || this._disposed ? Promise.resolve(!1) : (this._sendMessageToWebview({
        __vscode_notebook_message: !0,
        type: "customRendererMessage",
        rendererId: L,
        message: O
      }), Promise.resolve(!0))), this._register(v.onDidChangeTrust(L => {
        const O = this.asWebviewUri(this.getNotebookBaseUri(), void 0),
          F = this.generateContent(O.toString());
        this.webview?.setHtml(F);
      })), this._register(qy.onDidChange(() => {
        this._sendMessageToWebview({
          type: "tokenizedStylesChanged",
          css: XTm()
        });
      }));
    }
    static getOriginStore(e) {
      return this._originStore ??= new Cvr("notebook.backlayerWebview.origins", e), this._originStore;
    }
    updateOptions(e) {
      this.options = e, this._updateStyles(), this._updateOptions();
    }
    _logRendererDebugMessage(e) {
      this.notebookLogService.debug("BacklayerWebview", `${this.documentUri} (${this.id}) - ${e}`);
    }
    _updateStyles() {
      this._sendMessageToWebview({
        type: "notebookStyles",
        styles: this._generateStyles()
      });
    }
    _updateOptions() {
      this._sendMessageToWebview({
        type: "notebookOptions",
        options: {
          dragAndDropEnabled: this.options.dragAndDropEnabled
        },
        renderOptions: {
          lineLimit: this.options.outputLineLimit,
          outputScrolling: this.options.outputScrolling,
          outputWordWrap: this.options.outputWordWrap,
          linkifyFilePaths: this.options.outputLinkifyFilePaths,
          minimalError: this.options.minimalError
        }
      });
    }
    _generateStyles() {
      return {
        "notebook-output-left-margin": `${this.options.leftMargin + this.options.runGutter}px`,
        "notebook-output-width": `calc(100% - ${this.options.leftMargin + this.options.rightMargin + this.options.runGutter}px)`,
        "notebook-output-node-padding": `${this.options.outputNodePadding}px`,
        "notebook-run-gutter": `${this.options.runGutter}px`,
        "notebook-preview-node-padding": `${this.options.previewNodePadding}px`,
        "notebook-markdown-left-margin": `${this.options.markdownLeftMargin}px`,
        "notebook-output-node-left-padding": `${this.options.outputNodeLeftPadding}px`,
        "notebook-markdown-min-height": `${this.options.previewNodePadding * 2}px`,
        "notebook-markup-font-size": typeof this.options.markupFontSize == "number" && this.options.markupFontSize > 0 ? `${this.options.markupFontSize}px` : `calc(${this.options.fontSize}px * 1.2)`,
        "notebook-markdown-line-height": typeof this.options.markdownLineHeight == "number" && this.options.markdownLineHeight > 0 ? `${this.options.markdownLineHeight}px` : "normal",
        "notebook-cell-output-font-size": `${this.options.outputFontSize || this.options.fontSize}px`,
        "notebook-cell-output-line-height": `${this.options.outputLineHeight}px`,
        "notebook-cell-output-max-height": `${this.options.outputLineHeight * this.options.outputLineLimit + 2}px`,
        "notebook-cell-output-font-family": this.options.outputFontFamily || this.options.fontFamily,
        "notebook-cell-markup-empty-content": k(8354, null),
        "notebook-cell-renderer-not-found-error": k(8355, null),
        "notebook-cell-renderer-fallbacks-exhausted": k(8356, null),
        "notebook-markup-font-family": this.options.markupFontFamily
      };
    }
    generateContent(e) {
      const t = this.getRendererData(),
        n = this.getStaticPreloadsData(),
        i = {
          lineLimit: this.options.outputLineLimit,
          outputScrolling: this.options.outputScrolling,
          outputWordWrap: this.options.outputWordWrap,
          linkifyFilePaths: this.options.outputLinkifyFilePaths,
          minimalError: this.options.minimalError
        },
        r = gJS({
          ...this.options,
          tokenizationCss: XTm()
        }, {
          dragAndDropEnabled: this.options.dragAndDropEnabled
        }, i, t, n, this.workspaceTrustManagementService.isWorkspaceTrusted(), this.nonce),
        s = this.configurationService.getValue("notebook.experimental.enableCsp"),
        o = this.getColor(Mbn),
        a = this.getColor(ose);
      return `
		<html lang="en">
			<head>
				<meta charset="UTF-8">
				<base href="${e}/" />
				${s ? `<meta http-equiv="Content-Security-Policy" content="
					default-src 'none';
					script-src ${AYn} 'unsafe-inline' 'unsafe-eval';
					style-src ${AYn} 'unsafe-inline';
					img-src ${AYn} https: http: data:;
					font-src ${AYn} https:;
					connect-src https:;
					child-src https: data:;
				">` : ""}
				<style nonce="${this.nonce}">
					::highlight(find-highlight) {
						background-color: var(--vscode-editor-findMatchBackground, ${a});
					}

					::highlight(current-find-highlight) {
						background-color: var(--vscode-editor-findMatchHighlightBackground, ${o});
					}

					#container .cell_container {
						width: 100%;
					}

					#container .output_container {
						width: 100%;
					}

					#container .cell_container.nb-insertHighlight div.output_container div.output {
						background-color: var(--vscode-diffEditor-insertedLineBackground, var(--vscode-diffEditor-insertedTextBackground));
					}

					#container > div > div > div.output {
						font-size: var(--notebook-cell-output-font-size);
						width: var(--notebook-output-width);
						margin-left: var(--notebook-output-left-margin);
						background-color: var(--theme-notebook-output-background);
						padding-top: var(--notebook-output-node-padding);
						padding-right: var(--notebook-output-node-padding);
						padding-bottom: var(--notebook-output-node-padding);
						padding-left: var(--notebook-output-node-left-padding);
						box-sizing: border-box;
						border-top: none;
					}

					/* markdown */
					#container div.preview {
						width: 100%;
						padding-right: var(--notebook-preview-node-padding);
						padding-left: var(--notebook-markdown-left-margin);
						padding-top: var(--notebook-preview-node-padding);
						padding-bottom: var(--notebook-preview-node-padding);

						box-sizing: border-box;
						white-space: nowrap;
						overflow: hidden;
						white-space: initial;

						font-size: var(--notebook-markup-font-size);
						line-height: var(--notebook-markdown-line-height);
						color: var(--theme-ui-foreground);
						font-family: var(--notebook-markup-font-family);
					}

					#container div.preview.draggable {
						user-select: none;
						-webkit-user-select: none;
						-ms-user-select: none;
						cursor: grab;
					}

					#container div.preview.selected {
						background: var(--theme-notebook-cell-selected-background);
					}

					#container div.preview.dragging {
						background-color: var(--theme-background);
						opacity: 0.5 !important;
					}

					.monaco-workbench.vs-dark .notebookOverlay .cell.markdown .latex img,
					.monaco-workbench.vs-dark .notebookOverlay .cell.markdown .latex-block img {
						filter: brightness(0) invert(1)
					}

					#container .markup > div.nb-symbolHighlight {
						background-color: var(--theme-notebook-symbol-highlight-background);
					}

					#container .markup > div.nb-insertHighlight {
						background-color: var(--vscode-diffEditor-insertedLineBackground, var(--vscode-diffEditor-insertedTextBackground));
					}

					#container .nb-symbolHighlight .output_container .output {
						background-color: var(--theme-notebook-symbol-highlight-background);
					}

					#container .markup > div.nb-multiCellHighlight {
						background-color: var(--theme-notebook-symbol-highlight-background);
					}

					#container .nb-multiCellHighlight .output_container .output {
						background-color: var(--theme-notebook-symbol-highlight-background);
					}

					#container .nb-chatGenerationHighlight .output_container .output {
						background-color: var(--vscode-notebook-selectedCellBackground);
					}

					#container > div.nb-cellDeleted .output_container {
						background-color: var(--theme-notebook-diff-removed-background);
					}

					#container > div.nb-cellAdded .output_container {
						background-color: var(--theme-notebook-diff-inserted-background);
					}

					#container > div > div:not(.preview) > div {
						overflow-x: auto;
					}

					#container .no-renderer-error {
						color: var(--vscode-editorError-foreground);
					}

					body {
						padding: 0px;
						height: 100%;
						width: 100%;
					}

					table, thead, tr, th, td, tbody {
						border: none;
						border-color: transparent;
						border-spacing: 0;
						border-collapse: collapse;
					}

					table, th, tr {
						vertical-align: middle;
						text-align: right;
					}

					thead {
						font-weight: bold;
						background-color: rgba(130, 130, 130, 0.16);
					}

					th, td {
						padding: 4px 8px;
					}

					tr:nth-child(even) {
						background-color: rgba(130, 130, 130, 0.08);
					}

					tbody th {
						font-weight: normal;
					}

					.find-match {
						background-color: var(--vscode-editor-findMatchHighlightBackground);
					}

					.current-find-match {
						background-color: var(--vscode-editor-findMatchBackground);
					}

					#_defaultColorPalatte {
						color: var(--vscode-editor-findMatchHighlightBackground);
						background-color: var(--vscode-editor-findMatchBackground);
					}
				</style>
			</head>
			<body style="overflow: hidden;">
				<div id='findStart' tabIndex=-1></div>
				<div id='container' class="widgetarea" style="position: absolute;width:100%;top: 0px"></div>
				<div id="_defaultColorPalatte"></div>
				<script type="module">${r}</script>
			</body>
		</html>`;
    }
    getRendererData() {
      return this.notebookService.getRenderers().map(e => {
        const t = {
          extends: e.entrypoint.extends,
          path: this.asWebviewUri(e.entrypoint.path, e.extensionLocation).toString()
        };
        return {
          id: e.id,
          entrypoint: t,
          mimeTypes: e.mimeTypes,
          messaging: e.messaging !== "never" && !!this.rendererMessaging,
          isBuiltin: e.isBuiltin
        };
      });
    }
    getStaticPreloadsData() {
      return Array.from(this.notebookService.getStaticPreloads(this.notebookViewType), e => ({
        entrypoint: this.asWebviewUri(e.entrypoint, e.extensionLocation).toString().toString()
      }));
    }
    asWebviewUri(e, t) {
      return ZSa(e, t?.scheme === ft.vscodeRemote ? {
        isRemote: !0,
        authority: t.authority
      } : void 0);
    }
    postKernelMessage(e) {
      this._sendMessageToWebview({
        __vscode_notebook_message: !0,
        type: "customKernelMessage",
        message: e
      });
    }
    resolveOutputId(e) {
      const t = this.reversedInsetMapping.get(e);
      return t ? {
        cellInfo: this.insetMapping.get(t).cellInfo,
        output: t
      } : void 0;
    }
    isResolved() {
      return !!this.webview;
    }
    createWebview(e, t) {
      t?.mark("webviewCreateStarted");
      const n = this.asWebviewUri(this.getNotebookBaseUri(), void 0),
        i = this.generateContent(n.toString());
      return t?.mark("webviewContentGenerated"), this._initialize(i, e, t);
    }
    getNotebookBaseUri() {
      if (this.documentUri.scheme === ft.untitled) {
        const e = this.workspaceContextService.getWorkspaceFolder(this.documentUri);
        if (e) return e.uri;
        const t = this.workspaceContextService.getWorkspace().folders;
        if (t.length) return t[0].uri;
      }
      return fl(this.documentUri);
    }
    getBuiltinLocalResourceRoots() {
      return this.documentUri.path.toLowerCase().endsWith(".ipynb") ? Fl ? [] : [fl($d.asFileUri("vs/nls.js"))] : [];
    }
    _initialize(e, t, n) {
      if (!Ii(this.element).document.body.contains(this.element)) throw new Error("Element is already detached from the DOM tree");
      this.webview = this._createInset(this.webviewService, e), n?.mark("webviewInsetCreated"), this.webview.mountTo(this.element, t), n?.mark("webviewMounted"), this._register(this.webview), this._register(new kZo(t, () => this.webview));
      const i = new $p();
      return this._register(this.webview.onFatalError(r => {
        i.error(new Error(`Could not initialize webview: ${r.message}}`));
      })), this._register(this.webview.onMessage(async r => {
        const s = r.message;
        if (!this._disposed && s.__vscode_notebook_message) switch (s.type) {
          case "initialized":
            {
              n?.mark("webviewNotebookInitialized"), i.complete(), this.initializeWebViewState();
              break;
            }
          case "initializedMarkup":
            {
              this.initializeMarkupPromise?.requestId === s.requestId && (this.initializeMarkupPromise?.p.complete(), this.initializeMarkupPromise = void 0);
              break;
            }
          case "dimension":
            {
              for (const o of s.updates) {
                const a = o.height;
                if (o.isOutput) {
                  const c = this.resolveOutputId(o.id);
                  if (c) {
                    const {
                      cellInfo: l,
                      output: u
                    } = c;
                    this.notebookEditor.updateOutputHeight(l, u, a, !!o.init, "webview#dimension"), this.notebookEditor.scheduleOutputHeightAck(l, o.id, a);
                  } else if (o.init) {
                    const l = this.reversedPendingWebviewIdleInsetMapping.get(o.id);
                    if (l) {
                      const u = this.pendingWebviewIdleInsetMapping.get(l);
                      this.pendingWebviewIdleCreationRequest.delete(l), this.pendingWebviewIdleCreationRequest.delete(l);
                      const h = u.cellInfo;
                      this.reversedInsetMapping.set(o.id, l), this.insetMapping.set(l, u), this.notebookEditor.updateOutputHeight(h, l, a, !!o.init, "webview#dimension"), this.notebookEditor.scheduleOutputHeightAck(h, o.id, a);
                    }
                    this.reversedPendingWebviewIdleInsetMapping.delete(o.id);
                  }
                  {
                    if (!o.init) continue;
                    const l = this.reversedInsetMapping.get(o.id);
                    if (!l) continue;
                    const u = this.insetMapping.get(l);
                    u.initialized = !0;
                  }
                } else this.notebookEditor.updateMarkupCellHeight(o.id, a, !!o.init);
              }
              break;
            }
          case "mouseenter":
            {
              const o = this.resolveOutputId(s.id);
              if (o) {
                const a = this.notebookEditor.getCellByInfo(o.cellInfo);
                a && (a.outputIsHovered = !0);
              }
              break;
            }
          case "mouseleave":
            {
              const o = this.resolveOutputId(s.id);
              if (o) {
                const a = this.notebookEditor.getCellByInfo(o.cellInfo);
                a && (a.outputIsHovered = !1);
              }
              break;
            }
          case "outputFocus":
            {
              const o = this.resolveOutputId(s.id);
              if (o) {
                const a = this.notebookEditor.getCellByInfo(o.cellInfo);
                a && (a.outputIsFocused = !0, this.notebookEditor.focusNotebookCell(a, "output", {
                  outputId: o.output.model.outputId,
                  skipReveal: !0,
                  outputWebviewFocused: !0
                }));
              }
              break;
            }
          case "outputBlur":
            {
              const o = this.resolveOutputId(s.id);
              if (o) {
                const a = this.notebookEditor.getCellByInfo(o.cellInfo);
                a && (a.outputIsFocused = !1, a.inputInOutputIsFocused = !1);
              }
              break;
            }
          case "scroll-ack":
            break;
          case "scroll-to-reveal":
            {
              this.notebookEditor.setScrollTop(s.scrollTop - IYn);
              break;
            }
          case "did-scroll-wheel":
            {
              this.notebookEditor.triggerScroll({
                ...s.payload,
                preventDefault: () => {},
                stopPropagation: () => {}
              });
              break;
            }
          case "focus-editor":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o && (s.focusNext ? this.notebookEditor.focusNextNotebookCell(o, "editor") : await this.notebookEditor.focusNotebookCell(o, "editor"));
              break;
            }
          case "clicked-data-url":
            {
              this._onDidClickDataLink(s);
              break;
            }
          case "clicked-link":
            {
              if (FP(s.href, ft.command)) {
                const o = Ae.parse(s.href);
                if (o.path === "workbench.action.openLargeOutput") {
                  const a = o.query,
                    c = this.editorGroupService.activeGroup;
                  c && c.activeEditor && c.pinEditor(c.activeEditor), this.openerService.open(vm.generateCellOutputUriWithId(this.documentUri, a));
                  return;
                }
                if (o.path === "cellOutput.enableScrolling") {
                  const a = o.query,
                    c = this.reversedInsetMapping.get(a);
                  c && c.cellViewModel.outputsViewModels.forEach(l => {
                    l.model.metadata && (l.model.metadata.scrollable = !0, l.resetRenderer());
                  });
                  return;
                }
                this.openerService.open(s.href, {
                  fromUserGesture: !0,
                  fromWorkspace: !0,
                  allowCommands: CJS
                });
                return;
              }
              if (i9e(s.href, ft.http, ft.https, ft.mailto)) this.openerService.open(s.href, {
                fromUserGesture: !0,
                fromWorkspace: !0
              });else if (FP(s.href, ft.vscodeNotebookCell)) {
                const o = Ae.parse(s.href);
                await this._handleNotebookCellResource(o);
              } else /^[\w\-]+:/.test(s.href) ? nN(s.href) ? this._openUri(Ae.file(s.href)) : this._openUri(Ae.parse(s.href)) : await this._handleResourceOpening(TJS(s.href));
              break;
            }
          case "customKernelMessage":
            {
              this._onMessage.fire({
                message: s.message
              });
              break;
            }
          case "customRendererMessage":
            {
              this.rendererMessaging?.postMessage(s.rendererId, s.message);
              break;
            }
          case "clickMarkupCell":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o && (s.shiftKey || (Di ? s.metaKey : s.ctrlKey) ? this.notebookEditor.toggleNotebookCellSelection(o, s.shiftKey) : await this.notebookEditor.focusNotebookCell(o, "container", {
                skipReveal: !0
              }));
              break;
            }
          case "contextMenuMarkupCell":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              if (o) {
                await this.notebookEditor.focusNotebookCell(o, "container", {
                  skipReveal: !0
                });
                const a = this.element.getBoundingClientRect();
                this.contextMenuService.showContextMenu({
                  menuId: Le.NotebookCellTitle,
                  contextKeyService: this.contextKeyService,
                  getAnchor: () => ({
                    x: a.x + s.clientX,
                    y: a.y + s.clientY
                  })
                });
              }
              break;
            }
          case "toggleMarkupPreview":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o && !this.notebookEditor.creationOptions.isReadOnly && (this.notebookEditor.setMarkupCellEditState(s.cellId, X_.Editing), await this.notebookEditor.focusNotebookCell(o, "editor", {
                skipReveal: !0
              }));
              break;
            }
          case "mouseEnterMarkupCell":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o instanceof FQ && (o.cellIsHovered = !0);
              break;
            }
          case "mouseLeaveMarkupCell":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o instanceof FQ && (o.cellIsHovered = !1);
              break;
            }
          case "cell-drag-start":
            {
              this.notebookEditor.didStartDragMarkupCell(s.cellId, s);
              break;
            }
          case "cell-drag":
            {
              this.notebookEditor.didDragMarkupCell(s.cellId, s);
              break;
            }
          case "cell-drop":
            {
              this.notebookEditor.didDropMarkupCell(s.cellId, {
                dragOffsetY: s.dragOffsetY,
                ctrlKey: s.ctrlKey,
                altKey: s.altKey
              });
              break;
            }
          case "cell-drag-end":
            {
              this.notebookEditor.didEndDragMarkupCell(s.cellId);
              break;
            }
          case "renderedMarkup":
            {
              const o = this.notebookEditor.getCellById(s.cellId);
              o instanceof FQ && (o.renderedHtml = s.html), this._handleHighlightCodeBlock(s.codeBlocks);
              break;
            }
          case "renderedCellOutput":
            {
              this._handleHighlightCodeBlock(s.codeBlocks);
              break;
            }
          case "outputResized":
            {
              this.notebookEditor.didResizeOutput(s.cellId);
              break;
            }
          case "getOutputItem":
            {
              const a = this.resolveOutputId(s.outputId)?.output.model.outputs.find(c => c.mime === s.mime);
              this._sendMessageToWebview({
                type: "returnOutputItem",
                requestId: s.requestId,
                output: a ? {
                  mime: a.mime,
                  valueBytes: a.data.buffer
                } : void 0
              });
              break;
            }
          case "logRendererDebugMessage":
            {
              this._logRendererDebugMessage(`${s.message}${s.data ? " " + JSON.stringify(s.data, null, 4) : ""}`);
              break;
            }
          case "notebookPerformanceMessage":
            {
              this.notebookEditor.updatePerformanceMetadata(s.cellId, s.executionId, s.duration, s.rendererId);
              break;
            }
          case "outputInputFocus":
            {
              const o = this.resolveOutputId(s.id);
              if (o) {
                const a = this.notebookEditor.getCellByInfo(o.cellInfo);
                a && (a.inputInOutputIsFocused = s.inputFocused);
              }
              this.notebookEditor.didFocusOutputInputChange(s.inputFocused);
            }
        }
      })), i.p;
    }
    _handleNotebookCellResource(e) {
      const t = e.path.length > 0 ? e : this.documentUri,
        n = /(?:^|&)line=([^&]+)/.exec(e.query);
      let i;
      if (n) {
        const o = parseInt(n[1], 10);
        isNaN(o) || (i = {
          selection: {
            startLineNumber: o,
            startColumn: 1
          }
        });
      }
      const r = /(?:^|&)execution_count=([^&]+)/.exec(e.query);
      if (r) {
        const o = parseInt(r[1], 10);
        if (!isNaN(o)) {
          const a = this.notebookService.getNotebookTextModel(t),
            c = a ? Ure(a.cells, l => l.internalMetadata.executionOrder === o) : void 0;
          if (c?.uri) return this.openerService.open(c.uri, {
            fromUserGesture: !0,
            fromWorkspace: !0,
            editorOptions: i
          });
        }
      }
      const s = /\?line=(\d+)$/.exec(e.fragment);
      if (s) {
        const o = parseInt(s[1], 10);
        if (!isNaN(o)) {
          const a = o + 1,
            c = e.fragment.substring(0, s.index),
            l = {
              selection: {
                startLineNumber: a,
                startColumn: 1,
                endLineNumber: a,
                endColumn: 1
              }
            };
          return this.openerService.open(t.with({
            fragment: c
          }), {
            fromUserGesture: !0,
            fromWorkspace: !0,
            editorOptions: l
          });
        }
      }
      return this.openerService.open(t, {
        fromUserGesture: !0,
        fromWorkspace: !0
      });
    }
    async _handleResourceOpening(e) {
      let t, n;
      const i = wJS.exec(e);
      if (i && (e = i[1], n = i[2]), e.startsWith("/")) {
        t = await this.pathService.fileURI(e);
        const r = this.workspaceContextService.getWorkspace().folders;
        r.length && (t = t.with({
          scheme: r[0].uri.scheme,
          authority: r[0].uri.authority
        }));
      } else if (e.startsWith("~")) {
        const r = await this.pathService.userHome();
        r && (t = Ae.joinPath(r, e.substring(2)));
      } else if (this.documentUri.scheme === ft.untitled) {
        const r = this.workspaceContextService.getWorkspace().folders;
        if (!r.length) return;
        t = Ae.joinPath(r[0].uri, e);
      } else t = Ae.joinPath(fl(this.documentUri), e);
      t && (n && (t = t.with({
        fragment: n
      })), this._openUri(t));
    }
    _openUri(e) {
      let t, n;
      const i = SJS.exec(e.path);
      i && (e = e.with({
        path: e.path.slice(0, i.index),
        fragment: `L${i[0].slice(1)}`
      }), t = parseInt(i[1], 10), n = parseInt(i[2], 10));
      const r = kJS.exec(e.query);
      if (r) {
        const o = parseInt(r[1], 10);
        isNaN(o) || (t = o + 1, n = 1, e = e.with({
          fragment: `L${t}`
        }));
      }
      e = e.with({
        query: null
      });
      let s;
      for (const o of this.editorGroupService.groups) {
        const a = o.editors.find(c => c.resource && xc(c.resource, e, !0));
        if (a) {
          s = {
            group: o,
            editor: a
          };
          break;
        }
      }
      if (s) {
        const o = t !== void 0 && n !== void 0 ? {
            startLineNumber: t,
            startColumn: n
          } : void 0,
          a = {
            selection: o
          };
        s.group.openEditor(s.editor, o ? a : void 0);
      } else this.openerService.open(e, {
        fromUserGesture: !0,
        fromWorkspace: !0
      });
    }
    _handleHighlightCodeBlock(e) {
      for (const {
        id: t,
        value: n,
        lang: i
      } of e) {
        const r = this.languageService.getLanguageIdByLanguageName(i);
        r && SCi(this.languageService, n, r).then(s => {
          this._disposed || this._sendMessageToWebview({
            type: "tokenizedCodeBlock",
            html: s,
            codeBlockId: t
          });
        });
      }
    }
    async _onDidClickDataLink(e) {
      if (typeof e.data != "string") return;
      const [t, n] = e.data.split(";base64,");
      if (!n || !t) return;
      const i = o1(this.documentUri) === ".interactive" ? this.workspaceContextService.getWorkspace().folders[0]?.uri ?? (await this.fileDialogService.defaultFilePath()) : fl(this.documentUri);
      let r;
      if (e.downloadName) r = e.downloadName;else {
        const c = t.replace(/^data:/, ""),
          l = c && uss(c);
        r = l ? `download${l}` : "download";
      }
      const s = Zr(i, r),
        o = await this.fileDialogService.showSaveDialog({
          defaultUri: s
        });
      if (!o) return;
      const a = iN(n);
      await this.fileService.writeFile(o, a), await this.openerService.open(o);
    }
    _createInset(e, t) {
      this.localResourceRootsCache = this._getResourceRootsCache();
      const n = e.createWebviewElement({
        origin: Fnn.getOriginStore(this.storageService).getOrigin(this.notebookViewType, void 0),
        title: k(8357, null),
        options: {
          purpose: "notebookRenderer",
          enableFindWidget: !1,
          transformCssVariables: _JS
        },
        contentOptions: {
          allowMultipleAPIAcquire: !0,
          allowScripts: !0,
          forwardUntrustedKeypressEvents: !1,
          localResourceRoots: this.localResourceRootsCache
        },
        extension: void 0,
        providedViewType: "notebook.output"
      });
      return n.setHtml(t), n.setContextKeyService(this.contextKeyService), n;
    }
    _getResourceRootsCache() {
      const e = this.contextService.getWorkspace().folders.map(n => n.uri),
        t = this.getNotebookBaseUri();
      return [this.notebookService.getNotebookProviderResourceRoots(), this.notebookService.getRenderers().map(n => fl(n.entrypoint.path)), ...Array.from(this.notebookService.getStaticPreloads(this.notebookViewType), n => [fl(n.entrypoint), ...n.localResourceRoots]), e, t, this.getBuiltinLocalResourceRoots()].flat();
    }
    initializeWebViewState() {
      this._preloadsCache.clear(), this._currentKernel && this._updatePreloadsFromKernel(this._currentKernel);
      for (const [e, t] of this.insetMapping.entries()) this._sendMessageToWebview({
        ...t.cachedCreation,
        initiallyHidden: this.hiddenInsetMapping.has(e)
      });
      if (!this.initializeMarkupPromise?.isFirstInit) {
        const e = [...this.markupPreviewMapping.values()];
        this.markupPreviewMapping.clear(), this.initializeMarkup(e);
      }
      this._updateStyles(), this._updateOptions();
    }
    shouldUpdateInset(e, t, n, i) {
      if (this._disposed || "isOutputCollapsed" in e && e.isOutputCollapsed) return !1;
      if (this.hiddenInsetMapping.has(t)) return !0;
      const r = this.insetMapping.get(t);
      return !(!r || i === r.cachedCreation.outputOffset && n === r.cachedCreation.cellTop);
    }
    ackHeight(e) {
      this._sendMessageToWebview({
        type: "ack-dimension",
        updates: e
      });
    }
    updateScrollTops(e, t) {
      if (this._disposed) return;
      const n = id(e.map(i => {
        const r = this.insetMapping.get(i.output);
        if (!r || !i.forceDisplay && !this.shouldUpdateInset(i.cell, i.output, i.cellTop, i.outputOffset)) return;
        const s = r.outputId;
        return r.cachedCreation.cellTop = i.cellTop, r.cachedCreation.outputOffset = i.outputOffset, this.hiddenInsetMapping.delete(i.output), {
          cellId: i.cell.id,
          outputId: s,
          cellTop: i.cellTop,
          outputOffset: i.outputOffset,
          forceDisplay: i.forceDisplay
        };
      }));
      !n.length && !t.length || this._sendMessageToWebview({
        type: "view-scroll",
        widgets: n,
        markupCells: t
      });
    }
    async createMarkupPreview(e) {
      if (!this._disposed) {
        if (this.markupPreviewMapping.has(e.cellId)) {
          console.error("Trying to create markup preview that already exists");
          return;
        }
        this.markupPreviewMapping.set(e.cellId, e), this._sendMessageToWebview({
          type: "createMarkupCell",
          cell: e
        });
      }
    }
    async showMarkupPreview(e) {
      if (this._disposed) return;
      const t = this.markupPreviewMapping.get(e.cellId);
      if (!t) return this.createMarkupPreview(e);
      const n = e.content === t.content,
        i = Wd(e.metadata, t.metadata);
      (!n || !i || !t.visible) && this._sendMessageToWebview({
        type: "showMarkupCell",
        id: e.cellId,
        handle: e.cellHandle,
        content: n ? void 0 : e.content,
        top: e.offset,
        metadata: i ? void 0 : e.metadata
      }), t.metadata = e.metadata, t.content = e.content, t.offset = e.offset, t.visible = !0;
    }
    async hideMarkupPreviews(e) {
      if (this._disposed) return;
      const t = [];
      for (const n of e) {
        const i = this.markupPreviewMapping.get(n);
        i && i.visible && (t.push(n), i.visible = !1);
      }
      t.length && this._sendMessageToWebview({
        type: "hideMarkupCells",
        ids: t
      });
    }
    async unhideMarkupPreviews(e) {
      if (this._disposed) return;
      const t = [];
      for (const n of e) {
        const i = this.markupPreviewMapping.get(n);
        i ? i.visible || (i.visible = !0, t.push(n)) : console.error(`Trying to unhide a preview that does not exist: ${n}`);
      }
      this._sendMessageToWebview({
        type: "unhideMarkupCells",
        ids: t
      });
    }
    async deleteMarkupPreviews(e) {
      if (!this._disposed) {
        for (const t of e) this.markupPreviewMapping.has(t) || console.error(`Trying to delete a preview that does not exist: ${t}`), this.markupPreviewMapping.delete(t);
        e.length && this._sendMessageToWebview({
          type: "deleteMarkupCell",
          ids: e
        });
      }
    }
    async updateMarkupPreviewSelections(e) {
      this._disposed || this._sendMessageToWebview({
        type: "updateSelectedMarkupCells",
        selectedCellIds: e.filter(t => this.markupPreviewMapping.has(t))
      });
    }
    async initializeMarkup(e) {
      if (this._disposed) return;
      this.initializeMarkupPromise?.p.complete();
      const t = zn();
      this.initializeMarkupPromise = {
        p: new $p(),
        requestId: t,
        isFirstInit: this.firstInit
      }, this.firstInit = !1;
      for (const n of e) this.markupPreviewMapping.set(n.cellId, n);
      return this._sendMessageToWebview({
        type: "initializeMarkup",
        cells: e,
        requestId: t
      }), this.initializeMarkupPromise.p.p;
    }
    _cachedInsetEqual(e, t) {
      return t.type === 1 ? e.renderer?.id === t.renderer.id : e.cachedCreation.type === "html";
    }
    requestCreateOutputWhenWebviewIdle(e, t, n, i) {
      this._disposed || this.insetMapping.has(t.source) || this.pendingWebviewIdleCreationRequest.has(t.source) || this.pendingWebviewIdleInsetMapping.has(t.source) || this.pendingWebviewIdleCreationRequest.set(t.source, jfe(() => {
        const {
          message: r,
          renderer: s,
          transfer: o
        } = this._createOutputCreationMessage(e, t, n, i, !0, !0);
        this._sendMessageToWebview(r, o), this.pendingWebviewIdleInsetMapping.set(t.source, {
          outputId: r.outputId,
          versionId: t.source.model.versionId,
          cellInfo: e,
          renderer: s,
          cachedCreation: r
        }), this.reversedPendingWebviewIdleInsetMapping.set(r.outputId, t.source), this.pendingWebviewIdleCreationRequest.delete(t.source);
      }));
    }
    createOutput(e, t, n, i) {
      if (this._disposed) return;
      const r = this.insetMapping.get(t.source);
      if (this.pendingWebviewIdleCreationRequest.get(t.source)?.dispose(), this.pendingWebviewIdleCreationRequest.delete(t.source), this.pendingWebviewIdleInsetMapping.delete(t.source), r && this.reversedPendingWebviewIdleInsetMapping.delete(r.outputId), r && this._cachedInsetEqual(r, t)) {
        this.hiddenInsetMapping.delete(t.source), this._sendMessageToWebview({
          type: "showOutput",
          cellId: r.cellInfo.cellId,
          outputId: r.outputId,
          cellTop: n,
          outputOffset: i
        });
        return;
      }
      const {
        message: s,
        renderer: o,
        transfer: a
      } = this._createOutputCreationMessage(e, t, n, i, !1, !1);
      this._sendMessageToWebview(s, a), this.insetMapping.set(t.source, {
        outputId: s.outputId,
        versionId: t.source.model.versionId,
        cellInfo: e,
        renderer: o,
        cachedCreation: s
      }), this.hiddenInsetMapping.delete(t.source), this.reversedInsetMapping.set(s.outputId, t.source);
    }
    createMetadata(e, t) {
      if (t.startsWith("image")) {
        const n = e.outputs.find(i => i.mime === "text/plain")?.data.buffer;
        if (n?.length && n?.length > 0) {
          const i = new TextDecoder().decode(n);
          return {
            ...e.metadata,
            vscode_altText: i
          };
        }
      }
      return e.metadata;
    }
    _createOutputCreationMessage(e, t, n, i, r, s) {
      const o = {
          type: "html",
          executionId: e.executionId,
          cellId: e.cellId,
          cellTop: n,
          outputOffset: i,
          left: 0,
          requiredPreloads: [],
          createOnIdle: r
        },
        a = [];
      let c, l;
      if (t.type === 1) {
        const u = t.source.model;
        l = t.renderer;
        const h = u.outputs.find(f => f.mime === t.mimeType),
          p = this.createMetadata(u, t.mimeType),
          g = YTm(h.data.buffer, a);
        c = {
          ...o,
          outputId: u.outputId,
          rendererId: t.renderer.id,
          content: {
            type: 1,
            outputId: u.outputId,
            metadata: p,
            output: {
              mime: h.mime,
              valueBytes: g
            },
            allOutputs: u.outputs.map(f => ({
              mime: f.mime
            }))
          },
          initiallyHidden: s
        };
      } else c = {
        ...o,
        outputId: zn(),
        content: {
          type: t.type,
          htmlContent: t.htmlContent
        },
        initiallyHidden: s
      };
      return {
        message: c,
        renderer: l,
        transfer: a
      };
    }
    updateOutput(e, t, n, i) {
      if (this._disposed) return;
      if (!this.insetMapping.has(t.source)) {
        this.createOutput(e, t, n, i);
        return;
      }
      const r = this.insetMapping.get(t.source);
      if (r.versionId === t.source.model.versionId) return;
      this.hiddenInsetMapping.delete(t.source);
      let s;
      const o = [];
      if (t.type === 1) {
        const a = t.source.model,
          c = a.outputs.find(p => p.mime === t.mimeType),
          l = a.appendedSinceVersion(r.versionId, t.mimeType),
          u = l ? {
            valueBytes: l.buffer,
            previousVersion: r.versionId
          } : void 0,
          h = YTm(c.data.buffer, o);
        s = {
          type: 1,
          outputId: r.outputId,
          metadata: a.metadata,
          output: {
            mime: t.mimeType,
            valueBytes: h,
            appended: u
          },
          allOutputs: a.outputs.map(p => ({
            mime: p.mime
          }))
        };
      }
      this._sendMessageToWebview({
        type: "showOutput",
        cellId: r.cellInfo.cellId,
        outputId: r.outputId,
        cellTop: n,
        outputOffset: i,
        content: s
      }, o), r.versionId = t.source.model.versionId;
    }
    async copyImage(e) {
      this._sendMessageToWebview({
        type: "copyImage",
        outputId: e.model.outputId,
        altOutputId: e.model.alternativeOutputId
      });
    }
    removeInsets(e) {
      if (!this._disposed) for (const t of e) {
        const n = this.insetMapping.get(t);
        if (!n) continue;
        const i = n.outputId;
        this._sendMessageToWebview({
          type: "clearOutput",
          rendererId: n.cachedCreation.rendererId,
          cellUri: n.cellInfo.cellUri.toString(),
          outputId: i,
          cellId: n.cellInfo.cellId
        }), this.insetMapping.delete(t), this.pendingWebviewIdleCreationRequest.get(t)?.dispose(), this.pendingWebviewIdleCreationRequest.delete(t), this.pendingWebviewIdleInsetMapping.delete(t), this.reversedPendingWebviewIdleInsetMapping.delete(i), this.reversedInsetMapping.delete(i);
      }
    }
    hideInset(e) {
      if (this._disposed) return;
      const t = this.insetMapping.get(e);
      t && (this.hiddenInsetMapping.add(e), this._sendMessageToWebview({
        type: "hideOutput",
        outputId: t.outputId,
        cellId: t.cellInfo.cellId
      }));
    }
    focusWebview() {
      this._disposed || this.webview?.focus();
    }
    selectOutputContents(e) {
      if (this._disposed) return;
      const t = e.outputsViewModels.find(i => i.model.outputId === e.focusedOutputId),
        n = t ? this.insetMapping.get(t)?.outputId : void 0;
      this._sendMessageToWebview({
        type: "select-output-contents",
        cellOrOutputId: n || e.id
      });
    }
    selectInputContents(e) {
      if (this._disposed) return;
      const t = e.outputsViewModels.find(i => i.model.outputId === e.focusedOutputId),
        n = t ? this.insetMapping.get(t)?.outputId : void 0;
      this._sendMessageToWebview({
        type: "select-input-contents",
        cellOrOutputId: n || e.id
      });
    }
    focusOutput(e, t, n) {
      this._disposed || (n || this.webview?.focus(), this._sendMessageToWebview({
        type: "focus-output",
        cellOrOutputId: e,
        alternateId: t
      }));
    }
    blurOutput() {
      this._disposed || this._sendMessageToWebview({
        type: "blur-output"
      });
    }
    async find(e, t) {
      if (e === "") return this._sendMessageToWebview({
        type: "findStop",
        ownerID: t.ownerID
      }), [];
      const n = new Promise(r => {
        const s = this.webview?.onMessage(o => {
          o.message.type === "didFind" && (r(o.message.matches), s?.dispose());
        });
      });
      return this._sendMessageToWebview({
        type: "find",
        query: e,
        options: t
      }), await n;
    }
    findStop(e) {
      this._sendMessageToWebview({
        type: "findStop",
        ownerID: e
      });
    }
    async findHighlightCurrent(e, t) {
      const n = new Promise(r => {
        const s = this.webview?.onMessage(o => {
          o.message.type === "didFindHighlightCurrent" && (r(o.message.offset), s?.dispose());
        });
      });
      return this._sendMessageToWebview({
        type: "findHighlightCurrent",
        index: e,
        ownerID: t
      }), await n;
    }
    async findUnHighlightCurrent(e, t) {
      this._sendMessageToWebview({
        type: "findUnHighlightCurrent",
        index: e,
        ownerID: t
      });
    }
    deltaCellOutputContainerClassNames(e, t, n) {
      this._sendMessageToWebview({
        type: "decorations",
        cellId: e,
        addedClassNames: t,
        removedClassNames: n
      });
    }
    deltaMarkupPreviewClassNames(e, t, n) {
      this.markupPreviewMapping.get(e) && this._sendMessageToWebview({
        type: "markupDecorations",
        cellId: e,
        addedClassNames: t,
        removedClassNames: n
      });
    }
    updateOutputRenderers() {
      if (!this.webview) return;
      const e = this.getRendererData();
      this.localResourceRootsCache = this._getResourceRootsCache();
      const t = [...(this.localResourceRootsCache || []), ...(this._currentKernel ? [this._currentKernel.localResourceRoot] : [])];
      this.webview.localResourcesRoot = t, this._sendMessageToWebview({
        type: "updateRenderers",
        rendererData: e
      });
    }
    async updateKernelPreloads(e) {
      if (this._disposed || e === this._currentKernel) return;
      const t = this._currentKernel;
      this._currentKernel = e, t && t.preloadUris.length > 0 ? this.webview?.reload() : e && this._updatePreloadsFromKernel(e);
    }
    _updatePreloadsFromKernel(e) {
      const t = [];
      for (const n of e.preloadUris) {
        const i = this.environmentService.isExtensionDevelopment && (n.scheme === "http" || n.scheme === "https") ? n : this.asWebviewUri(n, void 0);
        this._preloadsCache.has(i.toString()) || (t.push({
          uri: i.toString(),
          originalUri: n.toString()
        }), this._preloadsCache.add(i.toString()));
      }
      t.length && this._updatePreloads(t);
    }
    _updatePreloads(e) {
      if (!this.webview) return;
      const t = [...(this.localResourceRootsCache || []), ...(this._currentKernel ? [this._currentKernel.localResourceRoot] : [])];
      this.webview.localResourcesRoot = t, this._sendMessageToWebview({
        type: "preload",
        resources: e
      });
    }
    _sendMessageToWebview(e, t) {
      this._disposed || this.webview?.postMessage(e, t);
    }
    dispose() {
      this._disposed = !0, this.webview?.dispose(), this.webview = void 0, this.notebookEditor = null, this.insetMapping.clear(), this.pendingWebviewIdleCreationRequest.clear(), super.dispose();
    }
  };