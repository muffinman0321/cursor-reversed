l5x = class extends at {
    constructor(t, e, n) {
      super(), this.browserViewStore = t, this.redact = e, this.recordCppSessionEvent = n, this.knownViewIds = new Set(), this.viewDisposablesById = this._register(new ua()), this.lastUrlsByViewId = new Map(), this._register(this.browserViewStore.onDidCreateView(i => {
        this.trackView(i);
      })), this._register(this.browserViewStore.onDidDestroyView(i => {
        this.removeView(i);
        const r = performance.now();
        this.recordCppSessionEvent({
          case: "browserEvent",
          viewId: i,
          event: {
            case: "tabClosed",
            value: new qGo()
          }
        }, r);
      }));
      for (const i of this.browserViewStore.getAllViewIds()) this.trackView(i);
    }
    trackView(t) {
      if (this.knownViewIds.has(t)) return;
      this.knownViewIds.add(t);
      const e = performance.now();
      this.recordCppSessionEvent({
        case: "browserEvent",
        viewId: t,
        event: {
          case: "tabCreated",
          value: new GGo()
        }
      }, e), this.attachViewListeners(t);
    }
    removeView(t) {
      this.knownViewIds.delete(t), this.lastUrlsByViewId.delete(t), this.viewDisposablesById.deleteAndDispose(t);
    }
    attachViewListeners(t) {
      const e = this.browserViewStore.getTabState(t);
      if (!e) return;
      const n = new Pt();
      this.viewDisposablesById.set(t, n), e.recomputeInitiallyAndOnChange(n, r => {
        if (!r?.url || r.url === "about:blank") return;
        const s = this.lastUrlsByViewId.get(t);
        if (r.url === s) return;
        this.lastUrlsByViewId.set(t, r.url);
        const o = r.url,
          a = r.pageTitle,
          l = performance.now();
        Promise.all([this.redact(o), a ? this.redact(a) : Promise.resolve(void 0)]).then(([c, u]) => {
          this._store.isDisposed || c !== void 0 && this.recordCppSessionEvent({
            case: "browserEvent",
            viewId: t,
            event: {
              case: "navigation",
              value: new zGo({
                url: c,
                title: u
              })
            }
          }, l);
        }).catch(() => {});
      });
      const i = this.browserViewStore.getView(t);
      i && n.add(i.onIpcMessage(({
        channel: r,
        args: s
      }) => {
        if (r !== "browser-user-interaction") return;
        const o = s[0],
          a = JSON.stringify(o),
          l = i.getTabState()?.url,
          c = performance.now();
        Promise.all([this.redact(a), l ? this.redact(l) : Promise.resolve(void 0)]).then(([u, d]) => {
          this._store.isDisposed || u !== void 0 && this.recordCppSessionEvent({
            case: "browserEvent",
            viewId: t,
            event: {
              case: "toolAction",
              value: new VGo({
                toolName: o.type,
                argsJson: u,
                success: !0,
                postUrl: d,
                source: KGo.MANUAL_USER
              })
            }
          }, c);
        }).catch(() => {});
      }));
    }
  },
  rdu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
      super(), this._workspaceContextService = e, this._productService = n, this.modelService = i, this.metricsService = r, this.environmentService = s, this.editorService = o, this.notificationService = a, this.cursorAuthenticationService = l, this.cursorIgnoreService = c, this.dialogService = u, this.aiServerConfigService = d, this.terminalService = h, this.experimentService = p, this.browserViewStore = f, this.telemEnabled = !1, this._postNukeDroppedModelChanges = 0, this._postNukeDroppedSessionEvents = 0, this._onDidChangeCppSessionId = this._register(new Ze()), this.onDidChangeCppSessionId = this._onDidChangeCppSessionId.event, this._onDidChangeCppTelemEnabled = this._register(new Ze()), this.onDidChangeCppTelemEnabled = this._onDidChangeCppTelemEnabled.event, this.changeTooBigTimestampsByModelId = {}, this._serverEnablement = new HGo({
        on: !0
      }), this.terminalTelemListeners = this._register(new ua()), this.attachedListenersToModels = new Set(), this.avgTimes = [], this.lastModelChangeTimestamp = 0, this.SHOULD_MEASURE_MODEL_CHANGE_PERF = !1, this.counterByModelId = new Map(), this._lastUpdatedTelemEnablement = 0, this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        this._updateCanWeTrackTelem();
      })), this.tTracker = new zty(this._productService, this._workspaceContextService, this.metricsService, this.notificationService, this.dialogService, this.cursorAuthenticationService, this.experimentService), this._onDidChangeCppSessionId.fire(this.tTracker.getSessionId()), this.cursorAuthenticationService.setCppSessionId(this.tTracker.getSessionId()), this._register(this.onDidChangeCppSessionId(_ => {
        this.cursorAuthenticationService.setCppSessionId(_);
      }));
      const g = t.createInstance(gb, {
        service: C4e
      });
      this.clientWrapper = g, this.startRecordingNtpEvents(), this.startRecordingTerminalEvents(), this.startRecordingBrowserEvents();
    }
    registerCppTelemProvider(t) {
      return this.tTracker.registerCppTelemProvider(t);
    }
    getCurrentSessionId() {
      return this.tTracker.getSessionId();
    }
    async flushAll() {
      this.tTracker.flushing ? await new Promise(t => setTimeout(t, 1e3)) : await this.tTracker.flush(performance.now());
    }
    filterOldTimestamps(t = r5x) {
      for (const e of Object.keys(this.changeTooBigTimestampsByModelId)) {
        const n = this.changeTooBigTimestampsByModelId[e];
        n && (this.changeTooBigTimestampsByModelId[e] = n.filter(i => performance.now() - i < t));
      }
    }
    get _noStorageMode() {
      return this.cursorAuthenticationService.reactivePrivacyMode();
    }
    get _trackerShouldExit() {
      return this.tTracker.shouldExit;
    }
    _turnOnTelem() {
      return Rl.localMode || this.environmentService.shadowWindowForWorkspaceId ? !1 : this._serverEnablement.on === !0 && this._noStorageMode === !1;
    }
    async pollTelemEnabled() {
      const t = await (await this.clientWrapper.get()).cppEditHistoryStatus(new $Go({}));
      this._serverEnablement = t;
    }
    _resetTTrackerShouldExit() {
      try {
        (this._postNukeDroppedModelChanges > 0 || this._postNukeDroppedSessionEvents > 0) && (this.metricsService.distribution({
          stat: "cppclient.telem.nuke.postNukeDroppedModelChanges",
          value: this._postNukeDroppedModelChanges
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.postNukeDroppedSessionEvents",
          value: this._postNukeDroppedSessionEvents
        })), this.tTracker.nukeTimestamp !== void 0 && this.metricsService.distribution({
          stat: "cppclient.telem.nuke.disabledDurationMs",
          value: performance.now() - this.tTracker.nukeTimestamp
        });
      } catch (t) {
        console.error("Error emitting post-nuke metrics", t);
      }
      this._postNukeDroppedModelChanges = 0, this._postNukeDroppedSessionEvents = 0, this.tTracker.shouldExit = !1, this.tTracker.dispose(), this.tTracker = new zty(this._productService, this._workspaceContextService, this.metricsService, this.notificationService, this.dialogService, this.cursorAuthenticationService, this.experimentService), this._onDidChangeCppSessionId.fire(this.tTracker.getSessionId());
    }
    _updateTelemTurnedOnStateMachine() {
      if (Date.now() - this._lastUpdatedTelemEnablement < 300 * 1e3) return;
      this._updatedSettingsSoUpdateTimer();
      const t = this._turnOnTelem();
      t === !0 ? (t !== this.telemEnabled || this._trackerShouldExit === !0) && (this.setTelemEnabled(t), this._resetTTrackerShouldExit()) : this.setTelemEnabled(!1);
    }
    setTelemEnabled(t) {
      const e = this.telemEnabled;
      this.telemEnabled = t, e !== t && this._onDidChangeCppTelemEnabled.fire(this.telemEnabled), this._updateCanWeTrackTelem();
    }
    get canWeTrackTelem() {
      return this._updateTelemTurnedOnStateMachine(), this.tTracker.canWeTrackTelem;
    }
    startRecordingTerminalEvents() {
      const t = e => {
        if (this.terminalTelemListeners.has(e)) return;
        const n = new Pt();
        this.terminalTelemListeners.set(e, n), this.recordCppSessionEvent({
          case: "terminalEvent",
          uri: e.resource.toString(),
          event: {
            case: "create",
            value: {
              isRemote: e.isRemote
            }
          }
        }), n.add(e.onExit(() => {
          this.terminalTelemListeners.deleteAndDispose(e), this.recordCppSessionEvent({
            case: "terminalEvent",
            uri: e.resource.toString(),
            event: {
              case: "exit",
              value: {
                exitCode: e.exitCode
              }
            }
          });
        }));
        const i = s => {
          n.add(s.onCommandExecuted(o => {
            const a = performance.now(),
              l = o.command.slice(0, yer);
            this.tTracker.redact(l).then(c => {
              this.recordCppSessionEventWithPerfProvided({
                case: "terminalEvent",
                uri: e.resource.toString(),
                event: {
                  case: "commandStart",
                  value: {
                    pointInTimeModel: c !== void 0 && c.length > 0 ? this.tTracker.createPointInTimeModel({
                      performanceNow: a,
                      relativePath: "",
                      text: c,
                      uri: e.resource.toString()
                    }) : void 0,
                    cwd: o.cwd
                  }
                }
              }, a);
            }).catch(() => {});
          })), n.add(s.onCommandFinished(o => {
            const a = performance.now(),
              l = o.getOutput()?.slice(-yer) ?? "";
            this.tTracker.redact(l).then(c => {
              this.recordCppSessionEventWithPerfProvided({
                case: "terminalEvent",
                uri: e.resource.toString(),
                event: {
                  case: "commandFinish",
                  value: {
                    pointInTimeModel: c !== void 0 && c.length > 0 ? this.tTracker.createPointInTimeModel({
                      performanceNow: a,
                      relativePath: "",
                      text: c,
                      uri: e.resource.toString()
                    }) : void 0,
                    exitCode: o.exitCode
                  }
                }
              }, a);
            }).catch(() => {});
          }));
        };
        let r = e.capabilities.get(2);
        r !== void 0 ? i(r) : n.add(e.capabilities.onDidAddCapability(s => {
          s.id === 2 && s.capability !== void 0 && (r = s.capability, i(s.capability));
        }));
      };
      this._register(this.terminalService.onDidCreateInstance(e => {
        t(e);
      })), this.terminalService.instances.forEach(e => {
        t(e);
      });
    }
    startRecordingBrowserEvents() {
      const t = () => {
        if (!this.experimentService.checkFeatureGate("browser_cpp_telemetry", {
          disableExposureLog: !1
        })) {
          this.browserTelemRecorder !== void 0 && (this._store.delete(this.browserTelemRecorder), this.browserTelemRecorder = void 0);
          return;
        }
        this.browserTelemRecorder === void 0 && (this.browserTelemRecorder = this._register(new l5x(this.browserViewStore, n => this.tTracker.redact(n), (n, i) => this.recordCppSessionEventWithPerfProvided(n, i))));
      };
      this._register(this.experimentService.onDidChangeGates(e => {
        (!e.changedGates || e.changedGates.has("browser_cpp_telemetry")) && t();
      })), t();
    }
    startRecordingNtpEvents() {
      const t = async () => {
        const i = await this.clientWrapper.get(),
          r = performance.timeOrigin + performance.now(),
          s = await i.serverTime({});
        this.recordCppSessionEvent({
          case: "ntpEvent",
          event: {
            originateTimestamp: r,
            receiveTimestamp: s.receiveTimestamp,
            transmitTimestamp: s.transmitTimestamp,
            destinationTimestamp: performance.timeOrigin + performance.now()
          }
        });
      };
      let e;
      const n = () => {
        e !== void 0 && this._store.delete(e), e = ont(Ut, () => t().catch(() => {}), 6e5), this._register(e);
      };
      t().catch(() => {}), n(), this._register(this.onDidChangeCppSessionId(() => {
        t().catch(() => {}), n();
      }));
    }
    async onStartupChangeWatcher() {
      try {
        Promise.allSettled([this.pollTelemEnabled(), this.cursorAuthenticationService.waitForTeamPrivacyModeFetched()]).finally(() => {
          this.setTelemEnabled(this._turnOnTelem()), this._updatedSettingsSoUpdateTimer();
        });
        const t = n => {
            const i = u5x(n);
            i && this.recordCppSessionEvent({
              case: "modelAdded",
              model: n,
              modelVersion: n.getVersionId()
            });
            const r = n.onWillDispose(() => {
              i && this.recordCppSessionEvent({
                case: "tabClose",
                model: n,
                modelVersion: n.getVersionId()
              }), r.dispose();
            });
            if (this.setModelTooBig(n.id, !1), n && idu.includes(n.uri.scheme)) {
              if (n.isTooLargeForTokenization() || n.isTooLargeForSyncing() || Kty(n) || this.cursorIgnoreService.shouldBlockUriFromReading(n.uri)) return;
              if (!this.attachedListenersToModels.has(n.id)) {
                this.attachedListenersToModels.add(n.id);
                let s = !1,
                  o = c => {
                    s = c, this.setModelTooBig(n.id, c), s && this.recordCppSessionEvent({
                      case: "stoppedTrackingModelWhenModelTooLarge",
                      model: n
                    });
                  },
                  a = n.onDidChangeContent(c => {
                    if (s === !0) {
                      a.dispose(), this.attachedListenersToModels.delete(n.id), this.metricsService.increment({
                        stat: "cppclient.telem.droppedModel"
                      });
                      return;
                    }
                    if (n.isTooLargeForTokenization() || n.isTooLargeForSyncing()) {
                      o(!0);
                      return;
                    }
                    if (this.SHOULD_MEASURE_MODEL_CHANGE_PERF === !0) {
                      const u = Date.now() - this.lastModelChangeTimestamp;
                      this.lastModelChangeTimestamp !== 0 && u < 500 && this.avgTimes.push(u), this.lastModelChangeTimestamp = Date.now(), this.avgTimes.length > 200 && this.avgTimes.shift(), console.log("avgtime", this.avgTimes.reduce((d, h) => d + h, 0) / this.avgTimes.length);
                    }
                    if (!c5x(c)) try {
                      this.processModelChangeTelemetry(c, n).then(({
                        modelTooBig: u,
                        changeTooBig: d
                      }) => {
                        if (o(s || u), d) {
                          if (this.filterOldTimestamps(), (this.changeTooBigTimestampsByModelId[n.id]?.length ?? 0) >= i5x) {
                            o(!0), delete this.changeTooBigTimestampsByModelId[n.id];
                            return;
                          }
                          this.changeTooBigTimestampsByModelId[n.id] === void 0 ? this.changeTooBigTimestampsByModelId[n.id] = [performance.now()] : this.changeTooBigTimestampsByModelId[n.id]?.push(performance.now()), this.tTracker.processCppTelemEvent({
                            case: "stoppedTrackingModelWhenChangeTooLarge",
                            model: n
                          }, performance.now(), at.None);
                        }
                      }).catch(u => {
                        this.tTracker.nukeAndExit("processmodelchange-error"), this.setTelemEnabled(!1), this._updatedSettingsSoUpdateTimer();
                      });
                    } catch {
                      this.tTracker.nukeAndExit("processmodelchange-supererror"), this.setTelemEnabled(!1), this._updatedSettingsSoUpdateTimer();
                    }
                  });
                const l = n.onWillDispose(() => {
                  a.dispose(), this.attachedListenersToModels.delete(n.id), !s && (this.processModelWillEnd(n), l.dispose());
                });
              }
            }
          },
          e = this.modelService.getModels();
        for (const n of e) t(n);
        this._register(this.modelService.onModelAdded(n => {
          t(n);
        }));
      } catch (t) {
        console.error("Cpp: error", t);
      }
    }
    async processModelChangeTelemetry(t, e) {
      const n = e.isAttachedToEditor();
      let i = !1;
      const r = e.getVersionId();
      let s = [];
      const o = this.editorService.activeTextEditorControl;
      if (o !== void 0 && Z1(o) && o.getModel()?.id === e.id) {
        i = !0;
        const u = o.getSelections();
        u !== null && (s = u.map(d => ({
          positionColumn: d.positionColumn,
          positionLineNumber: d.positionLineNumber,
          selectionStartColumn: d.selectionStartColumn,
          selectionStartLineNumber: d.selectionStartLineNumber
        })));
      }
      let a = this.counterByModelId.get(e.id);
      a === void 0 && (a = 1), this.counterByModelId.set(e.id, a + 1);
      const l = performance.now();
      if (await new Promise(c => setTimeout(c, 0)), this._weAreNoteGoingToTrackTelemBecauseSomethingBadMightHappen(e)) return {
        modelTooBig: !0,
        changeTooBig: !1
      };
      if (this.canWeTrackTelem) {
        const c = await this.tTracker.processModelChange({
          changeEvent: t,
          model: e,
          relativePath: this._workspaceContextService.asRelativePath(e.uri),
          modelId: e.id,
          modelIsAttachedToEditor: n,
          cursorSelections: s,
          modelIsAttachedToTheActiveEditor: i,
          modelVersionAtMetadataRetrievalTime: r,
          consistencyCounter: a,
          performanceNowTimestamp: l
        });
        switch (c) {
          case "stopTrackingModelForLargeChange":
            return this._updatedSettingsSoUpdateTimer(), {
              modelTooBig: !1,
              changeTooBig: !0
            };
          case "stopTrackingModelForLargeModel":
            return this._updatedSettingsSoUpdateTimer(), this.tTracker.modelsTooBig.add(e.id), this.metricsService.increment({
              stat: "cppclient.telem.somethingWeirdInTtracker"
            }), {
              modelTooBig: !0,
              changeTooBig: !1
            };
          case "updatedSettings":
            {
              this._updatedSettingsSoUpdateTimer();
              break;
            }
          case "ok":
            return {
              modelTooBig: !1,
              changeTooBig: !1
            };
          default:
            {
              const u = c;
              throw new Error(`Unhandled case: ${u}`);
            }
        }
      } else this._trackerShouldExit && this._postNukeDroppedModelChanges++;
      return {
        modelTooBig: !1,
        changeTooBig: !1
      };
    }
    _updatedSettingsSoUpdateTimer() {
      this._lastUpdatedTelemEnablement = Date.now();
    }
    _weAreNoteGoingToTrackTelemBecauseSomethingBadMightHappen(t) {
      return t.isDisposed() ? !0 : this.isModelTooBigFullCheck(t);
    }
    _updateCanWeTrackTelem() {
      const t = this.telemEnabled === !0 && this.tTracker.shouldExit === !1 && this.cursorAuthenticationService.reactivePrivacyMode() !== !0;
      this.tTracker.canWeTrackTelem = t, this.aiServerConfigService.canWeTrackTelem = t;
    }
    processModelWillEnd(t) {
      const e = performance.now();
      if (this.canWeTrackTelem) {
        const n = k9c(t.getValue(), 0);
        try {
          this.tTracker.processFinalModelHash({
            relativePath: this._workspaceContextService.asRelativePath(t.uri),
            modelId: t.id,
            hash: n,
            modelVersion: t.getVersionId(),
            modelIsAttachedToEditor: t.isAttachedToEditor(),
            performanceNowTimestamp: e
          });
        } catch {}
      }
    }
    recordCppSessionEvent(t, e = void 0) {
      const n = performance.now();
      this.recordCppSessionEventWithPerfProvided(t, n, e);
    }
    recordCppSessionEventWithPerfProvided(t, e, n = void 0) {
      const i = n ?? at.None;
      Promise.resolve().then(() => {
        const r = new Pt();
        r.add(i);
        try {
          this.canWeTrackTelem ? (r.deleteAndLeak(i), this.tTracker.processCppTelemEvent(t, e, i).then(s => {
            s === "updatedSettings" && this._updatedSettingsSoUpdateTimer();
          }).catch(s => {})) : this._trackerShouldExit && this._postNukeDroppedSessionEvents++;
        } catch {} finally {
          r.dispose();
        }
      });
    }
    isModelTooBig(t) {
      return this.tTracker.modelsTooBig.has(t);
    }
    markModelAsTooBig(t) {
      this.tTracker.modelsTooBig.add(t);
    }
    setModelTooBig(t, e) {
      e ? this.tTracker.modelsTooBig.add(t) : this.tTracker.modelsTooBig.delete(t);
    }
    isModelTooBigFullCheck(t) {
      return this.isModelTooBig(t.id) ? !0 : Vty(t) ? (this.markModelAsTooBig(t.id), !0) : !1;
    }
  }