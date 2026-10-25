Bow = class extends Ee {
    constructor(e, t, n) {
      super(), this.browserViewStore = e, this.redact = t, this.recordCppSessionEvent = n, this.knownViewIds = new Set(), this.viewDisposablesById = this._register(new fo()), this.lastUrlsByViewId = new Map(), this._register(this.browserViewStore.onDidCreateView(i => {
        this.trackView(i);
      })), this._register(this.browserViewStore.onDidDestroyView(i => {
        this.removeView(i);
        const r = performance.now();
        this.recordCppSessionEvent({
          case: "browserEvent",
          viewId: i,
          event: {
            case: "tabClosed",
            value: new Pio()
          }
        }, r);
      }));
      for (const i of this.browserViewStore.getAllViewIds()) this.trackView(i);
    }
    trackView(e) {
      if (this.knownViewIds.has(e)) return;
      this.knownViewIds.add(e);
      const t = performance.now();
      this.recordCppSessionEvent({
        case: "browserEvent",
        viewId: e,
        event: {
          case: "tabCreated",
          value: new Dio()
        }
      }, t), this.attachViewListeners(e);
    }
    removeView(e) {
      this.knownViewIds.delete(e), this.lastUrlsByViewId.delete(e), this.viewDisposablesById.deleteAndDispose(e);
    }
    attachViewListeners(e) {
      const t = this.browserViewStore.getTabState(e);
      if (!t) return;
      const n = new We();
      this.viewDisposablesById.set(e, n), t.recomputeInitiallyAndOnChange(n, r => {
        if (!r?.url || r.url === "about:blank") return;
        const s = this.lastUrlsByViewId.get(e);
        if (r.url === s) return;
        this.lastUrlsByViewId.set(e, r.url);
        const o = r.url,
          a = r.pageTitle,
          c = performance.now();
        Promise.all([this.redact(o), a ? this.redact(a) : Promise.resolve(void 0)]).then(([l, u]) => {
          this._store.isDisposed || l !== void 0 && this.recordCppSessionEvent({
            case: "browserEvent",
            viewId: e,
            event: {
              case: "navigation",
              value: new Lio({
                url: l,
                title: u
              })
            }
          }, c);
        }).catch(() => {});
      });
      const i = this.browserViewStore.getView(e);
      i && n.add(i.onIpcMessage(({
        channel: r,
        args: s
      }) => {
        if (r !== "browser-user-interaction") return;
        const o = s[0],
          a = JSON.stringify(o),
          c = i.getTabState()?.url,
          l = performance.now();
        Promise.all([this.redact(a), c ? this.redact(c) : Promise.resolve(void 0)]).then(([u, h]) => {
          this._store.isDisposed || u !== void 0 && this.recordCppSessionEvent({
            case: "browserEvent",
            viewId: e,
            event: {
              case: "toolAction",
              value: new Nio({
                toolName: o.type,
                argsJson: u,
                success: !0,
                postUrl: h,
                source: Oio.MANUAL_USER
              })
            }
          }, l);
        }).catch(() => {});
      }));
    }
  },
  J5a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(), this._workspaceContextService = t, this._productService = n, this.modelService = i, this.metricsService = r, this.environmentService = s, this.editorService = o, this.notificationService = a, this.cursorAuthenticationService = c, this.cursorIgnoreService = l, this.dialogService = u, this.aiServerConfigService = h, this.terminalService = p, this.experimentService = g, this.browserViewStore = f, this.telemEnabled = !1, this._postNukeDroppedModelChanges = 0, this._postNukeDroppedSessionEvents = 0, this._onDidChangeCppSessionId = this._register(new be()), this.onDidChangeCppSessionId = this._onDidChangeCppSessionId.event, this._onDidChangeCppTelemEnabled = this._register(new be()), this.onDidChangeCppTelemEnabled = this._onDidChangeCppTelemEnabled.event, this.changeTooBigTimestampsByModelId = {}, this._serverEnablement = new Rio({
        on: !0
      }), this.terminalTelemListeners = this._register(new fo()), this.attachedListenersToModels = new Set(), this.avgTimes = [], this.lastModelChangeTimestamp = 0, this.SHOULD_MEASURE_MODEL_CHANGE_PERF = !1, this.counterByModelId = new Map(), this._lastUpdatedTelemEnablement = 0, this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        this._updateCanWeTrackTelem();
      })), this.tTracker = new ljm(this._productService, this._workspaceContextService, this.metricsService, this.notificationService, this.dialogService, this.cursorAuthenticationService, this.experimentService), this._onDidChangeCppSessionId.fire(this.tTracker.getSessionId()), this.cursorAuthenticationService.setCppSessionId(this.tTracker.getSessionId()), this._register(this.onDidChangeCppSessionId(b => {
        this.cursorAuthenticationService.setCppSessionId(b);
      }));
      const v = e.createInstance(fb, {
        service: tEe
      });
      this.clientWrapper = v, this.startRecordingNtpEvents(), this.startRecordingTerminalEvents(), this.startRecordingBrowserEvents();
    }
    registerCppTelemProvider(e) {
      return this.tTracker.registerCppTelemProvider(e);
    }
    getCurrentSessionId() {
      return this.tTracker.getSessionId();
    }
    async flushAll() {
      this.tTracker.flushing ? await new Promise(e => setTimeout(e, 1e3)) : await this.tTracker.flush(performance.now());
    }
    filterOldTimestamps(e = Low) {
      for (const t of Object.keys(this.changeTooBigTimestampsByModelId)) {
        const n = this.changeTooBigTimestampsByModelId[t];
        n && (this.changeTooBigTimestampsByModelId[t] = n.filter(i => performance.now() - i < e));
      }
    }
    get _noStorageMode() {
      return this.cursorAuthenticationService.reactivePrivacyMode();
    }
    get _trackerShouldExit() {
      return this.tTracker.shouldExit;
    }
    _turnOnTelem() {
      return Dc.localMode || this.environmentService.shadowWindowForWorkspaceId ? !1 : this._serverEnablement.on === !0 && this._noStorageMode === !1;
    }
    async pollTelemEnabled() {
      const e = await (await this.clientWrapper.get()).cppEditHistoryStatus(new Aio({}));
      this._serverEnablement = e;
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
      } catch (e) {
        console.error("Error emitting post-nuke metrics", e);
      }
      this._postNukeDroppedModelChanges = 0, this._postNukeDroppedSessionEvents = 0, this.tTracker.shouldExit = !1, this.tTracker.dispose(), this.tTracker = new ljm(this._productService, this._workspaceContextService, this.metricsService, this.notificationService, this.dialogService, this.cursorAuthenticationService, this.experimentService), this._onDidChangeCppSessionId.fire(this.tTracker.getSessionId());
    }
    _updateTelemTurnedOnStateMachine() {
      if (Date.now() - this._lastUpdatedTelemEnablement < 300 * 1e3) return;
      this._updatedSettingsSoUpdateTimer();
      const e = this._turnOnTelem();
      e === !0 ? (e !== this.telemEnabled || this._trackerShouldExit === !0) && (this.setTelemEnabled(e), this._resetTTrackerShouldExit()) : this.setTelemEnabled(!1);
    }
    setTelemEnabled(e) {
      const t = this.telemEnabled;
      this.telemEnabled = e, t !== e && this._onDidChangeCppTelemEnabled.fire(this.telemEnabled), this._updateCanWeTrackTelem();
    }
    get canWeTrackTelem() {
      return this._updateTelemTurnedOnStateMachine(), this.tTracker.canWeTrackTelem;
    }
    startRecordingTerminalEvents() {
      const e = t => {
        if (this.terminalTelemListeners.has(t)) return;
        const n = new We();
        this.terminalTelemListeners.set(t, n), this.recordCppSessionEvent({
          case: "terminalEvent",
          uri: t.resource.toString(),
          event: {
            case: "create",
            value: {
              isRemote: t.isRemote
            }
          }
        }), n.add(t.onExit(() => {
          this.terminalTelemListeners.deleteAndDispose(t), this.recordCppSessionEvent({
            case: "terminalEvent",
            uri: t.resource.toString(),
            event: {
              case: "exit",
              value: {
                exitCode: t.exitCode
              }
            }
          });
        }));
        const i = s => {
          n.add(s.onCommandExecuted(o => {
            const a = performance.now(),
              c = o.command.slice(0, Vti);
            this.tTracker.redact(c).then(l => {
              this.recordCppSessionEventWithPerfProvided({
                case: "terminalEvent",
                uri: t.resource.toString(),
                event: {
                  case: "commandStart",
                  value: {
                    pointInTimeModel: l !== void 0 && l.length > 0 ? this.tTracker.createPointInTimeModel({
                      performanceNow: a,
                      relativePath: "",
                      text: l,
                      uri: t.resource.toString()
                    }) : void 0,
                    cwd: o.cwd
                  }
                }
              }, a);
            }).catch(() => {});
          })), n.add(s.onCommandFinished(o => {
            const a = performance.now(),
              c = o.getOutput()?.slice(-Vti) ?? "";
            this.tTracker.redact(c).then(l => {
              this.recordCppSessionEventWithPerfProvided({
                case: "terminalEvent",
                uri: t.resource.toString(),
                event: {
                  case: "commandFinish",
                  value: {
                    pointInTimeModel: l !== void 0 && l.length > 0 ? this.tTracker.createPointInTimeModel({
                      performanceNow: a,
                      relativePath: "",
                      text: l,
                      uri: t.resource.toString()
                    }) : void 0,
                    exitCode: o.exitCode
                  }
                }
              }, a);
            }).catch(() => {});
          }));
        };
        let r = t.capabilities.get(2);
        r !== void 0 ? i(r) : n.add(t.capabilities.onDidAddCapability(s => {
          s.id === 2 && s.capability !== void 0 && (r = s.capability, i(s.capability));
        }));
      };
      this._register(this.terminalService.onDidCreateInstance(t => {
        e(t);
      })), this.terminalService.instances.forEach(t => {
        e(t);
      });
    }
    startRecordingBrowserEvents() {
      const e = () => {
        if (!this.experimentService.checkFeatureGate("browser_cpp_telemetry", {
          disableExposureLog: !1
        })) {
          this.browserTelemRecorder !== void 0 && (this._store.delete(this.browserTelemRecorder), this.browserTelemRecorder = void 0);
          return;
        }
        this.browserTelemRecorder === void 0 && (this.browserTelemRecorder = this._register(new Bow(this.browserViewStore, n => this.tTracker.redact(n), (n, i) => this.recordCppSessionEventWithPerfProvided(n, i))));
      };
      this._register(this.experimentService.onDidChangeGates(t => {
        (!t.changedGates || t.changedGates.has("browser_cpp_telemetry")) && e();
      })), e();
    }
    startRecordingNtpEvents() {
      const e = async () => {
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
      let t;
      const n = () => {
        t !== void 0 && this._store.delete(t), t = pMe(rn, () => e().catch(() => {}), 6e5), this._register(t);
      };
      e().catch(() => {}), n(), this._register(this.onDidChangeCppSessionId(() => {
        e().catch(() => {}), n();
      }));
    }
    async onStartupChangeWatcher() {
      try {
        Promise.allSettled([this.pollTelemEnabled(), this.cursorAuthenticationService.waitForTeamPrivacyModeFetched()]).finally(() => {
          this.setTelemEnabled(this._turnOnTelem()), this._updatedSettingsSoUpdateTimer();
        });
        const e = n => {
            const i = $ow(n);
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
            if (this.setModelTooBig(n.id, !1), n && Q5a.includes(n.uri.scheme)) {
              if (n.isTooLargeForTokenization() || n.isTooLargeForSyncing() || djm(n) || this.cursorIgnoreService.shouldBlockUriFromReading(n.uri)) return;
              if (!this.attachedListenersToModels.has(n.id)) {
                this.attachedListenersToModels.add(n.id);
                let s = !1,
                  o = l => {
                    s = l, this.setModelTooBig(n.id, l), s && this.recordCppSessionEvent({
                      case: "stoppedTrackingModelWhenModelTooLarge",
                      model: n
                    });
                  },
                  a = n.onDidChangeContent(l => {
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
                      this.lastModelChangeTimestamp !== 0 && u < 500 && this.avgTimes.push(u), this.lastModelChangeTimestamp = Date.now(), this.avgTimes.length > 200 && this.avgTimes.shift(), console.log("avgtime", this.avgTimes.reduce((h, p) => h + p, 0) / this.avgTimes.length);
                    }
                    if (!Uow(l)) try {
                      this.processModelChangeTelemetry(l, n).then(({
                        modelTooBig: u,
                        changeTooBig: h
                      }) => {
                        if (o(s || u), h) {
                          if (this.filterOldTimestamps(), (this.changeTooBigTimestampsByModelId[n.id]?.length ?? 0) >= Pow) {
                            o(!0), delete this.changeTooBigTimestampsByModelId[n.id];
                            return;
                          }
                          this.changeTooBigTimestampsByModelId[n.id] === void 0 ? this.changeTooBigTimestampsByModelId[n.id] = [performance.now()] : this.changeTooBigTimestampsByModelId[n.id]?.push(performance.now()), this.tTracker.processCppTelemEvent({
                            case: "stoppedTrackingModelWhenChangeTooLarge",
                            model: n
                          }, performance.now(), Ee.None);
                        }
                      }).catch(u => {
                        this.tTracker.nukeAndExit("processmodelchange-error"), this.setTelemEnabled(!1), this._updatedSettingsSoUpdateTimer();
                      });
                    } catch {
                      this.tTracker.nukeAndExit("processmodelchange-supererror"), this.setTelemEnabled(!1), this._updatedSettingsSoUpdateTimer();
                    }
                  });
                const c = n.onWillDispose(() => {
                  a.dispose(), this.attachedListenersToModels.delete(n.id), !s && (this.processModelWillEnd(n), c.dispose());
                });
              }
            }
          },
          t = this.modelService.getModels();
        for (const n of t) e(n);
        this._register(this.modelService.onModelAdded(n => {
          e(n);
        }));
      } catch (e) {
        console.error("Cpp: error", e);
      }
    }
    async processModelChangeTelemetry(e, t) {
      const n = t.isAttachedToEditor();
      let i = !1;
      const r = t.getVersionId();
      let s = [];
      const o = this.editorService.activeTextEditorControl;
      if (o !== void 0 && Wp(o) && o.getModel()?.id === t.id) {
        i = !0;
        const u = o.getSelections();
        u !== null && (s = u.map(h => ({
          positionColumn: h.positionColumn,
          positionLineNumber: h.positionLineNumber,
          selectionStartColumn: h.selectionStartColumn,
          selectionStartLineNumber: h.selectionStartLineNumber
        })));
      }
      let a = this.counterByModelId.get(t.id);
      a === void 0 && (a = 1), this.counterByModelId.set(t.id, a + 1);
      const c = performance.now();
      if (await new Promise(l => setTimeout(l, 0)), this._weAreNoteGoingToTrackTelemBecauseSomethingBadMightHappen(t)) return {
        modelTooBig: !0,
        changeTooBig: !1
      };
      if (this.canWeTrackTelem) {
        const l = await this.tTracker.processModelChange({
          changeEvent: e,
          model: t,
          relativePath: this._workspaceContextService.asRelativePath(t.uri),
          modelId: t.id,
          modelIsAttachedToEditor: n,
          cursorSelections: s,
          modelIsAttachedToTheActiveEditor: i,
          modelVersionAtMetadataRetrievalTime: r,
          consistencyCounter: a,
          performanceNowTimestamp: c
        });
        switch (l) {
          case "stopTrackingModelForLargeChange":
            return this._updatedSettingsSoUpdateTimer(), {
              modelTooBig: !1,
              changeTooBig: !0
            };
          case "stopTrackingModelForLargeModel":
            return this._updatedSettingsSoUpdateTimer(), this.tTracker.modelsTooBig.add(t.id), this.metricsService.increment({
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
              const u = l;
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
    _weAreNoteGoingToTrackTelemBecauseSomethingBadMightHappen(e) {
      return e.isDisposed() ? !0 : this.isModelTooBigFullCheck(e);
    }
    _updateCanWeTrackTelem() {
      const e = this.telemEnabled === !0 && this.tTracker.shouldExit === !1 && this.cursorAuthenticationService.reactivePrivacyMode() !== !0;
      this.tTracker.canWeTrackTelem = e, this.aiServerConfigService.canWeTrackTelem = e;
    }
    processModelWillEnd(e) {
      const t = performance.now();
      if (this.canWeTrackTelem) {
        const n = CKo(e.getValue(), 0);
        try {
          this.tTracker.processFinalModelHash({
            relativePath: this._workspaceContextService.asRelativePath(e.uri),
            modelId: e.id,
            hash: n,
            modelVersion: e.getVersionId(),
            modelIsAttachedToEditor: e.isAttachedToEditor(),
            performanceNowTimestamp: t
          });
        } catch {}
      }
    }
    recordCppSessionEvent(e, t = void 0) {
      const n = performance.now();
      this.recordCppSessionEventWithPerfProvided(e, n, t);
    }
    recordCppSessionEventWithPerfProvided(e, t, n = void 0) {
      const i = n ?? Ee.None;
      Promise.resolve().then(() => {
        const r = new We();
        r.add(i);
        try {
          this.canWeTrackTelem ? (r.deleteAndLeak(i), this.tTracker.processCppTelemEvent(e, t, i).then(s => {
            s === "updatedSettings" && this._updatedSettingsSoUpdateTimer();
          }).catch(s => {})) : this._trackerShouldExit && this._postNukeDroppedSessionEvents++;
        } catch {} finally {
          r.dispose();
        }
      });
    }
    isModelTooBig(e) {
      return this.tTracker.modelsTooBig.has(e);
    }
    markModelAsTooBig(e) {
      this.tTracker.modelsTooBig.add(e);
    }
    setModelTooBig(e, t) {
      t ? this.tTracker.modelsTooBig.add(e) : this.tTracker.modelsTooBig.delete(e);
    }
    isModelTooBigFullCheck(e) {
      return this.isModelTooBig(e.id) ? !0 : ujm(e) ? (this.markModelAsTooBig(e.id), !0) : !1;
    }
  }