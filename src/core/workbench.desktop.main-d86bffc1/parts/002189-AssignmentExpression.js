S9._instanceIdCounter = 1, re([FU(50)], S9.prototype, "_fireMaximumDimensionsChanged", null), re([FU(500)], S9.prototype, "_refreshShellIntegrationInfoStatus", null), re([FU(1e3)], S9.prototype, "relaunch", null), re([FU(2e3)], S9.prototype, "_updateProcessCwd", null), S9 = re([C(2, Tn), C(3, Jo), C(4, wt), C(5, N8), C(6, lne), C(7, ql), C(8, Mi), C(9, Yr), C(10, pi), C(11, sg), C(12, Oc), C(13, Gr), C(14, qt), C(15, FN), C(16, _n), C(17, Cm), C(18, Ko), C(19, Vs), C(20, nr), C(21, ei), C(22, hn), C(23, cz), C(24, h0), C(25, zs), C(26, Wn), C(27, EY), C(28, P0), C(29, ah)], S9), Mdr = class extends Ee {
        constructor(e, t, n) {
          super(), this._container = e, this._layoutService = t, this._viewDescriptorService = n, this._onDropFile = this._register(new be()), this._onDropTerminal = this._register(new be()), this._register(en(() => this._clearDropOverlay()));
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
        onDragEnter(e) {
          if (EXe(e, CM.FILES, CM.RESOURCES, "Terminals", T$.FILES)) {
            if (this._dropOverlay || (this._dropOverlay = document.createElement("div"), this._dropOverlay.classList.add("terminal-drop-overlay")), EXe(e, "Terminals")) {
              const t = this._getDropSide(e);
              this._dropOverlay.classList.toggle("drop-before", t === "before"), this._dropOverlay.classList.toggle("drop-after", t === "after");
            }
            this._dropOverlay.parentElement || this._container.appendChild(this._dropOverlay);
          }
        }
        onDragLeave(e) {
          this._clearDropOverlay();
        }
        onDragEnd(e) {
          this._clearDropOverlay();
        }
        onDragOver(e) {
          if (!(!e.dataTransfer || !this._dropOverlay)) {
            if (EXe(e, "Terminals")) {
              const t = this._getDropSide(e);
              this._dropOverlay.classList.toggle("drop-before", t === "before"), this._dropOverlay.classList.toggle("drop-after", t === "after");
            }
            this._dropOverlay.style.opacity = "1";
          }
        }
        async onDrop(e) {
          if (this._clearDropOverlay(), !e.dataTransfer) return;
          const t = Hsp(e);
          if (t) {
            for (const s of t) {
              const o = this._getDropSide(e);
              this._onDropTerminal.fire({
                uri: s,
                side: o
              });
            }
            return;
          }
          let n;
          const i = e.dataTransfer.getData(CM.RESOURCES);
          i && (n = Ae.parse(JSON.parse(i)[0]));
          const r = e.dataTransfer.getData(T$.FILES);
          !n && r && (n = Ae.file(JSON.parse(r)[0])), !n && e.dataTransfer.files.length > 0 && Nue(e.dataTransfer.files[0]) && (n = Ae.file(Nue(e.dataTransfer.files[0]))), n && this._onDropFile.fire(n);
        }
        _getDropSide(e) {
          const t = this._container;
          if (!t) return "after";
          const n = t.getBoundingClientRect();
          return this._getViewOrientation() === Ap.HORIZONTAL ? e.clientX - n.left < n.width / 2 ? "before" : "after" : e.clientY - n.top < n.height / 2 ? "before" : "after";
        }
        _getViewOrientation() {
          const e = this._layoutService.getPanelPosition();
          return this._viewDescriptorService.getViewLocationById(O1) === 1 && U2(e) ? Ap.HORIZONTAL : Ap.VERTICAL;
        }
      }, Mdr = re([C(1, Vc), C(2, ah)], Mdr), Ddr = class extends Ee {
        constructor(e, t, n) {
          super(), this._fileService = e, this._terminalConfigurationService = t, this._workspaceContextService = n, this._title = "", this._description = "", this._onDidChangeLabel = this._register(new be()), this.onDidChangeLabel = this._onDidChangeLabel.event;
        }
        get title() {
          return this._title;
        }
        get description() {
          return this._description;
        }
        refreshLabel(e, t) {
          this._title = this.computeLabel(e, this._terminalConfigurationService.config.tabs.title, "title", t), this._description = this.computeLabel(e, this._terminalConfigurationService.config.tabs.description, "description"), (this._title !== e.title || this._description !== e.description || t) && this._onDidChangeLabel.fire({
            title: this._title,
            description: this._description
          });
        }
        computeLabel(e, t, n, i) {
          const r = e.shellLaunchConfig.attachPersistentProcess?.type || e.shellLaunchConfig.type,
            s = e.capabilities.get(2),
            o = s?.promptInputModel,
            a = r === "Task" ? "" : " $(loading~spin)",
            c = {
              cwd: e.cwd || e.initialCwd || "",
              cwdFolder: "",
              workspaceFolderName: e.workspaceFolder?.name,
              workspaceFolder: e.workspaceFolder ? du(e.workspaceFolder.uri.fsPath) : void 0,
              local: r === "Local" ? Bm.typeLocal : void 0,
              process: e.processName,
              sequence: e.sequence,
              task: r === "Task" ? Bm.typeTask : void 0,
              fixedDimensions: e.fixedCols ? e.fixedRows ? `\u2194${e.fixedCols} \u2195${e.fixedRows}` : `\u2194${e.fixedCols}` : e.fixedRows ? `\u2195${e.fixedRows}` : "",
              separator: {
                label: this._terminalConfigurationService.config.tabs.separator
              },
              shellType: e.shellType,
              shellCommand: s?.executingCommand && s.executingCommandConfidence === "high" && o ? o.value + a : void 0,
              shellPromptInput: s?.executingCommand && o ? o.getCombinedString(!0) + a : o?.getCombinedString(!0),
              progress: this._getProgressStateString(e.progressState)
            };
          if (c.workspaceFolderName = e.workspaceFolder?.name ?? c.workspaceFolder, t = t.trim(), !t) return n === "title" && e.processName || "";
          if (!i && e.staticTitle && n === "title") return e.staticTitle.replace(/[\n\r\t]/g, "") || c.process?.replace(/[\n\r\t]/g, "") || "";
          const l = e.capabilities.has(0) || e.capabilities.has(1),
            h = this._workspaceContextService.getWorkspace().folders.length > 1;
          if (c.cwd && l && (!e.shellLaunchConfig.isFeatureTerminal || n === "title")) {
            const g = Ae.from({
              scheme: e.workspaceFolder?.uri.scheme || ft.file,
              path: e.cwd ? $Ke(e.cwd) : void 0
            });
            let f = !1;
            if (h) f = !0;else if (e.workspaceFolder?.uri) {
              const v = this._fileService.hasCapability(e.workspaceFolder.uri, 1024);
              f = g.fsPath.localeCompare(e.workspaceFolder.uri.fsPath, void 0, {
                sensitivity: v ? "case" : "base"
              }) !== 0;
            }
            f && (c.cwdFolder = du(c.cwd));
          }
          const p = u9u(t, c).replace(/[\n\r\t]/g, "").trim();
          return p === "" && n === "title" ? e.processName || "" : p;
        }
        _getProgressStateString(e) {
          if (!e) return "";
          switch (e.state) {
            case 0:
              return "";
            case 1:
              return `${Math.round(e.value)}%`;
            case 2:
              return "$(error)";
            case 3:
              return "$(loading~spin)";
            case 4:
              return "$(alert)";
          }
        }
      }, Ddr = re([C(0, Mi), C(1, N8), C(2, ei)], Ddr), e7n = class {
        constructor(e, t) {
          this._target = e, this._viewDescriptorService = t;
        }
        getBackgroundColor(e) {
          const t = e.getColor(tdr);
          if (t) return t;
          if (this._target.object === Mf.Editor) return e.getColor(Fh);
          const n = this._viewDescriptorService.getViewLocationById(O1);
          return n === 0 || n === 2 ? e.getColor(cj) : e.getColor(w2e);
        }
      }, e7n = re([C(1, ah)], e7n)