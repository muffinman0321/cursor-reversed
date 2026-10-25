gU._instanceIdCounter = 1, Ae([CZ(50)], gU.prototype, "_fireMaximumDimensionsChanged", null), Ae([CZ(500)], gU.prototype, "_refreshShellIntegrationInfoStatus", null), Ae([CZ(1e3)], gU.prototype, "relaunch", null), Ae([CZ(2e3)], gU.prototype, "_updateProcessCwd", null), gU = Ae([F(2, Dr), F(3, Og), F(4, _n), F(5, IJ), F(6, hTe), F(7, yd), F(8, Vr), F(9, Nl), F(10, $r), F(11, xy), F(12, bb), F(13, Ul), F(14, fi), F(15, K4), F(16, yi), F(17, Q1), F(18, _c), F(19, Pl), F(20, cs), F(21, kr), F(22, mr), F(23, zCe), F(24, hI), F(25, oc), F(26, sr), F(27, ohe), F(28, Fx), F(29, KS)], gU), yys = class extends at {
        constructor(t, e, n) {
          super(), this._container = t, this._layoutService = e, this._viewDescriptorService = n, this._onDropFile = this._register(new Ze()), this._onDropTerminal = this._register(new Ze()), this._register(On(() => this._clearDropOverlay()));
        }
        get onDropFile() {
          return this._onDropFile.event;
        }
        get onDropTerminal() {
          return this._onDropTerminal.event;
        }
        _clearDropOverlay() {
          this._dropOverlay?.remove(), this._dropOverlay = void 0;
        }
        onDragEnter(t) {
          if (Nbn(t, dF.FILES, dF.RESOURCES, "Terminals", woe.FILES)) {
            if (this._dropOverlay || (this._dropOverlay = document.createElement("div"), this._dropOverlay.classList.add("terminal-drop-overlay")), Nbn(t, "Terminals")) {
              const e = this._getDropSide(t);
              this._dropOverlay.classList.toggle("drop-before", e === "before"), this._dropOverlay.classList.toggle("drop-after", e === "after");
            }
            this._dropOverlay.parentElement || this._container.appendChild(this._dropOverlay);
          }
        }
        onDragLeave(t) {
          this._clearDropOverlay();
        }
        onDragEnd(t) {
          this._clearDropOverlay();
        }
        onDragOver(t) {
          if (!(!t.dataTransfer || !this._dropOverlay)) {
            if (Nbn(t, "Terminals")) {
              const e = this._getDropSide(t);
              this._dropOverlay.classList.toggle("drop-before", e === "before"), this._dropOverlay.classList.toggle("drop-after", e === "after");
            }
            this._dropOverlay.style.opacity = "1";
          }
        }
        async onDrop(t) {
          if (this._clearDropOverlay(), !t.dataTransfer) return;
          const e = Fig(t);
          if (e) {
            for (const s of e) {
              const o = this._getDropSide(t);
              this._onDropTerminal.fire({
                uri: s,
                side: o
              });
            }
            return;
          }
          let n;
          const i = t.dataTransfer.getData(dF.RESOURCES);
          i && (n = st.parse(JSON.parse(i)[0]));
          const r = t.dataTransfer.getData(woe.FILES);
          !n && r && (n = st.file(JSON.parse(r)[0])), !n && t.dataTransfer.files.length > 0 && koe(t.dataTransfer.files[0]) && (n = st.file(koe(t.dataTransfer.files[0]))), n && this._onDropFile.fire(n);
        }
        _getDropSide(t) {
          const e = this._container;
          if (!e) return "after";
          const n = e.getBoundingClientRect();
          return this._getViewOrientation() === D_.HORIZONTAL ? t.clientX - n.left < n.width / 2 ? "before" : "after" : t.clientY - n.top < n.height / 2 ? "before" : "after";
        }
        _getViewOrientation() {
          const t = this._layoutService.getPanelPosition();
          return this._viewDescriptorService.getViewLocationById(OA) === 1 && $4(t) ? D_.HORIZONTAL : D_.VERTICAL;
        }
      }, yys = Ae([F(1, Td), F(2, KS)], yys), Sys = class extends at {
        constructor(t, e, n) {
          super(), this._fileService = t, this._terminalConfigurationService = e, this._workspaceContextService = n, this._title = "", this._description = "", this._onDidChangeLabel = this._register(new Ze()), this.onDidChangeLabel = this._onDidChangeLabel.event;
        }
        get title() {
          return this._title;
        }
        get description() {
          return this._description;
        }
        refreshLabel(t, e) {
          this._title = this.computeLabel(t, this._terminalConfigurationService.config.tabs.title, "title", e), this._description = this.computeLabel(t, this._terminalConfigurationService.config.tabs.description, "description"), (this._title !== t.title || this._description !== t.description || e) && this._onDidChangeLabel.fire({
            title: this._title,
            description: this._description
          });
        }
        computeLabel(t, e, n, i) {
          const r = t.shellLaunchConfig.attachPersistentProcess?.type || t.shellLaunchConfig.type,
            s = t.capabilities.get(2),
            o = s?.promptInputModel,
            a = r === "Task" ? "" : " $(loading~spin)",
            l = {
              cwd: t.cwd || t.initialCwd || "",
              cwdFolder: "",
              workspaceFolderName: t.workspaceFolder?.name,
              workspaceFolder: t.workspaceFolder ? Yu(t.workspaceFolder.uri.fsPath) : void 0,
              local: r === "Local" ? jg.typeLocal : void 0,
              process: t.processName,
              sequence: t.sequence,
              task: r === "Task" ? jg.typeTask : void 0,
              fixedDimensions: t.fixedCols ? t.fixedRows ? `\u2194${t.fixedCols} \u2195${t.fixedRows}` : `\u2194${t.fixedCols}` : t.fixedRows ? `\u2195${t.fixedRows}` : "",
              separator: {
                label: this._terminalConfigurationService.config.tabs.separator
              },
              shellType: t.shellType,
              shellCommand: s?.executingCommand && s.executingCommandConfidence === "high" && o ? o.value + a : void 0,
              shellPromptInput: s?.executingCommand && o ? o.getCombinedString(!0) + a : o?.getCombinedString(!0),
              progress: this._getProgressStateString(t.progressState)
            };
          if (l.workspaceFolderName = t.workspaceFolder?.name ?? l.workspaceFolder, e = e.trim(), !e) return n === "title" && t.processName || "";
          if (!i && t.staticTitle && n === "title") return t.staticTitle.replace(/[\n\r\t]/g, "") || l.process?.replace(/[\n\r\t]/g, "") || "";
          const c = t.capabilities.has(0) || t.capabilities.has(1),
            d = this._workspaceContextService.getWorkspace().folders.length > 1;
          if (l.cwd && c && (!t.shellLaunchConfig.isFeatureTerminal || n === "title")) {
            const p = st.from({
              scheme: t.workspaceFolder?.uri.scheme || Mt.file,
              path: t.cwd ? u$e(t.cwd) : void 0
            });
            let f = !1;
            if (d) f = !0;else if (t.workspaceFolder?.uri) {
              const g = this._fileService.hasCapability(t.workspaceFolder.uri, 1024);
              f = p.fsPath.localeCompare(t.workspaceFolder.uri.fsPath, void 0, {
                sensitivity: g ? "case" : "base"
              }) !== 0;
            }
            f && (l.cwdFolder = Yu(l.cwd));
          }
          const h = JZp(e, l).replace(/[\n\r\t]/g, "").trim();
          return h === "" && n === "title" ? t.processName || "" : h;
        }
        _getProgressStateString(t) {
          if (!t) return "";
          switch (t.state) {
            case 0:
              return "";
            case 1:
              return `${Math.round(t.value)}%`;
            case 2:
              return "$(error)";
            case 3:
              return "$(loading~spin)";
            case 4:
              return "$(alert)";
          }
        }
      }, Sys = Ae([F(0, Vr), F(1, IJ), F(2, kr)], Sys), ODi = class {
        constructor(t, e) {
          this._target = t, this._viewDescriptorService = e;
        }
        getBackgroundColor(t) {
          const e = t.getColor(qbs);
          if (e) return e;
          if (this._target.object === Jb.Editor) return t.getColor(Jk);
          const n = this._viewDescriptorService.getViewLocationById(OA);
          return n === 0 || n === 2 ? t.getColor(NMe) : t.getColor(pct);
        }
      }, ODi = Ae([F(1, KS)], ODi)