constructor(e, t) {
          this.environment = t, this.listeners = new Set(), this.outerElements = new Map(), this.outerRowIdsByElement = new Map(), this.boundaryStyledElements = new WeakSet(), this.measurementElements = new Map(), this.measurementRowIdsByElement = new Map(), this.rowRefs = new Map(), this.splitRowRefs = new Map(), this.pendingMeasurements = new Map(), this.heldMeasurements = new Map(), this.mounted = !1, this.replanAfterRemount = !1, this.lifecycleGeneration = 0, this.lastObservedHeightPx = new WeakMap(), this.observerDrainScheduled = !1, this.viewportResizePending = !1, this.surfaceHidden = !1, this.scrollElement = null, this.planeElement = null, this.listenersElement = null, this.pointerDocument = null, this.userInputState = {
            kind: "idle"
          }, this.scrollInputCount = 0, this.programmaticScrollState = {
            kind: "idle"
          }, this.programmaticScrollGeneration = 0, this.activeNavigationState = {
            kind: "idle"
          }, this.latestNavigationId = pgp, this.followFrameOwedAtQuietInput = !1, this.correctionWriteState = {
            kind: "idle"
          }, this.isScrolling = !1, this.followState = {
            kind: "active"
          }, this.streamingFollowEligible = !1, this.bottomOverscrollPx = 0, this.latestMeasurementOrder = hgp, this.pinTrace = [], this.subscribe = i => (this.listeners.add(i), () => {
            this.listeners.delete(i);
          }), this.getSnapshot = () => this.snapshot, this.getDebugState = () => ({
            lastPlan: this.lastPlan,
            heldProposals: [...this.heldMeasurements.values()].map(i => ({
              proposal: i,
              reason: "above-fold-during-motion"
            })),
            defects: this.lastPlan?.defects ?? [],
            pinTrace: [...this.pinTrace],
            bottomPinState: this.snapshot.geometry.viewport.mode.kind === "pinned-bottom" ? {
              kind: "pinned"
            } : {
              kind: "released"
            },
            userInputState: this.userInputState,
            programmaticScrollState: this.programmaticScrollState,
            activeNavigationState: this.activeNavigationState,
            latestNavigationCompletion: this.latestNavigationCompletion,
            followState: this.followState
          }), this.getInteractionState = () => {
            const i = this.observeUserInput(this.environment.now());
            return {
              isScrolling: this.isScrolling,
              isUserInputActive: i.state.kind !== "idle",
              scrollInputCount: this.scrollInputCount,
              direction: i.direction,
              bottomPin: this.snapshot.geometry.viewport.mode.kind === "pinned-bottom" ? {
                kind: "pinned"
              } : {
                kind: "released"
              },
              follow: this.followState,
              navigation: this.activeNavigationState
            };
          }, this.scrollElementRef = i => {
            i !== this.scrollElement && (i !== null && this.assertScrollElementAvailable(i), this.detachScrollElement(), this.scrollElement = i, i !== null && (IHe.set(i, this), this.applyPendingBoundCorrection(), this.mounted && (this.attachScrollElement(), this.syncViewport())));
          }, this.planeElementRef = i => {
            if (i !== this.planeElement) {
              if (this.planeElement = i, i === null) {
                this.cancelFollowUnlessNavigating(), this.reduceProgrammaticScroll({
                  kind: "element-unbound"
                });
                return;
              }
              ifp(i, this.snapshot), this.scrollTopShadow = void 0, this.applyPendingBoundCorrection();
            }
          }, this.setBottomOverscrollPx = i => {
            const r = Number.isFinite(i) ? Math.max(0, i) : 0;
            r !== this.bottomOverscrollPx && (this.bottomOverscrollPx = r);
          }, this.handleResizeObservations = i => {
            for (const s of i) this.lastObservedHeightPx.set(s.target, s.heightPx);
            if (!this.mounted) return;
            const r = i.find(s => s.target === this.scrollElement);
            if (r !== void 0) {
              const s = this.scrollPath.observeSurface(this.scrollElement, r.heightPx);
              if (r.heightPx <= 0) this.noteSurfaceHidden();else {
                this.surfaceHidden && this.latestOptions.surfaceHidden !== !0 && this.restoreViewportAfterSurfaceShown(), this.viewportResizePending = !0, this.invalidateViewportShadow(), s && this.applyPendingBoundCorrection();
                const o = this.latestOptions.readContentWidthPx;
                o !== void 0 && this.scrollElement !== null && this.readWidthEpoch.observe(o(this.scrollElement));
              }
            }
            for (const s of i) {
              if (s.target === this.scrollElement || this.surfaceHidden) continue;
              const o = this.measurementRowIdsByElement.get(s.target),
                a = o === void 0 ? void 0 : this.measurementElements.get(o);
              o === void 0 || a === void 0 || a.element !== s.target || (this.observedHeights.record(s.target, s.heightPx), this.enqueueMeasurement(o, Ohr(Math.max(0, s.heightPx)), {
                kind: a.box,
                element: a.element
              }));
            }
            this.scheduleObserverDrain();
          }, this.handleScroll = () => {
            if (this.scrollPath.deferScroll(this.handleScroll)) return;
            const i = this.readLiveScrollTop();
            if (this.surfaceHidden) return;
            if (this.correctionWriteState.kind === "writing") {
              this.correctionWriteState.echoObserved = !0;
              return;
            }
            this.nativeFollow !== void 0 && Math.abs(i - this.nativeFollow.targetScrollTopPx) < uE && (this.nativeFollow = void 0);
            const s = this.readLiveViewportHeight(),
              o = {
                scrollTopPx: i,
                viewportHeightPx: s
              },
              a = this.scrollPath.resizedLater(o, this.snapshot);
            a && (this.viewportHeightShadow = this.snapshot.geometry.viewport.viewportHeightPx);
            const c = !this.isScrolling && this.programmaticScrollState.kind === "awaiting-observation" && i === this.programmaticScrollState.targetScrollTopPx;
            this.userInputState.kind === "pointer-held" && (this.scrollInputCount += 1), c || (this.isScrolling = !0, this.scheduleScrollIdle());
            const l = this.snapshot.geometry.viewport.scrollTopPx,
              u = i - l;
            if (u !== 0 && (this.userInputState = JEt(this.userInputState, {
              kind: "scroll-direction",
              direction: u > 0 ? 1 : -1
            })), i === l && s === this.snapshot.geometry.viewport.viewportHeightPx) {
              this.reduceProgrammaticScroll({
                kind: "scroll-observed"
              }), this.syncNavigationPacer();
              return;
            }
            this.scrollPath.commitScroll(() => {
              const h = this.programmaticScrollGeneration;
              this.commitFrame([], "scroll"), a && (this.viewportHeightShadow = o.viewportHeightPx || void 0), this.programmaticScrollGeneration === h && this.reduceProgrammaticScroll({
                kind: "scroll-observed"
              });
            });
          }, this.handleScrollEnd = () => {
            this.scrollPath.deferScrollEnd(this.handleScrollEnd) || (this.isScrolling = !1, this.cancelScrollIdle(), this.publishInteractionChange(), this.activeNavigationState.kind === "smooth" && this.syncNavigationPacer());
          }, this.handleWheel = i => {
            const r = i.deltaY > 0 ? 1 : i.deltaY < 0 ? -1 : 0;
            this.recordPinTrace({
              kind: "input",
              atMs: this.environment.now(),
              input: "wheel",
              direction: r,
              deltaY: i.deltaY,
              deltaMode: i.deltaMode
            }), this.recordUserInput(r, i.ctrlKey ? "zoom" : "scroll");
          }, this.handleKeyDown = i => {
            const r = WQ_(i);
            r !== void 0 && (this.recordPinTrace({
              kind: "input",
              atMs: this.environment.now(),
              input: "keydown",
              direction: r
            }), this.recordUserInput(r, "scroll"));
          }, this.handlePointerDown = () => {
            this.recordPinTrace({
              kind: "input",
              atMs: this.environment.now(),
              input: "pointer-down",
              direction: 0
            }), this.userInputState = JEt(this.userInputState, {
              kind: "pointer-down",
              atMs: this.environment.now()
            }), this.cancelSmoothFollowUnderInput(this.yieldToUserInput(0)), this.scheduleHeldReplay(), this.publishInteractionChange();
          }, this.handlePointerUp = () => {
            if (this.userInputState.kind !== "pointer-held") return;
            this.userInputState = JEt(this.userInputState, {
              kind: "pointer-up"
            });
            const i = this.createFrameInput("input");
            if (this.heldMeasurements.size > 0 && this.shouldReplayHeld(i)) {
              this.commitFrame([], "input");
              return;
            }
            this.scheduleHeldReplay();
          }, this.observedHeights = new bfp(t), this.scrollPath = new Ifp(t, e.config), this.resizeObserver = new Sfp(t, e.config), this.modelState = CJ_(e), this.latestOptions = e, this.readWidthEpoch = new yfp(e.epoch), this.streamingFollowEligible = e.streamingFollowEligible ?? !1;
          const n = nQ_({
            epoch: e.epoch,
            seeds: TJ_(this.modelState),
            scrollTopPx: e.initialViewport.scrollTopPx,
            viewportHeightPx: e.initialViewport.viewportHeightPx,
            mode: e.initialViewport.mode,
            gapPx: e.config.gapPx
          });
          this.snapshot = xfp(this.modelState, n), this.reduceProgrammaticScroll({
            kind: "unbound-correction-requested",
            targetScrollTopPx: e.initialViewport.scrollTopPx
          });
        }
        mount() {
          if (!this.mounted) {
            this.scrollElement !== null && this.assertScrollElementAvailable(this.scrollElement), this.mounted = !0, this.lifecycleGeneration += 1, this.resizeObserver.ensure(this.handleResizeObservations);
            for (const e of this.measurementElements.values()) this.resizeObserver.observe(e.element);
            this.attachScrollElement(), this.syncViewport(), this.replanAfterRemount && (this.replanAfterRemount = !1, this.commitFrame([], "options")), this.scheduleHeldReplay(), this.pendingMeasurements.size > 0 && this.scheduleObserverDrain();
          }
        }
        unmount() {
          this.mounted && (this.replanAfterRemount = this.replanAfterRemount || this.activeNavigationState.kind !== "idle" || this.followState.kind !== "active", this.mounted = !1, this.lifecycleGeneration += 1, this.disposeActiveNavigation(), this.followState = {
            kind: "active"
          }, this.userInputState = JEt(this.userInputState, {
            kind: "reset"
          }), this.isScrolling = !1, this.detachScrollElement(), this.resizeObserver.disconnect(), this.pendingMeasurements.clear(), this.viewportResizePending = !1, this.readWidthEpoch.release(), this.observerDrainScheduled = !1, this.cancelHeldReplay(), this.cancelScrollIdle());
        }
        updateOptions(e) {
          this.updateOptionsInternal(e);
        }
        updateOptionsInternal(e) {
          this.scrollPath.flushScroll(), this.observeScrollAhead();
          const t = this.readWidthEpoch.forHost(e, this.snapshot.geometry.epoch);
          this.latestOptions = t;
          const n = $Q_({
            hidden: t.surfaceHidden,
            parked: this.surfaceHidden,
            scrollElement: this.scrollElement
          });
          n === "park" ? this.noteSurfaceHidden() : n === "unpark" && this.restoreViewportAfterSurfaceShown();
          const i = t.followState !== void 0 && t.followState.kind !== this.followState.kind;
          i && t.followState?.kind === "suspended" && this.cancelFollowUnlessNavigating(), t.followState !== void 0 && (this.followState = t.followState), this.streamingFollowEligible = t.streamingFollowEligible ?? !1;
          const r = this.prepareOptionUpdate(t);
          if (r.kind === "unchanged") {
            i && this.followState.kind === "active" && this.commitFrame([], "options");
            return;
          }
          this.commitOptionUpdate(r, {
            kind: "host",
            epochId: t.epoch.id
          });
        }
        prepareOptionUpdate(e) {
          return IJ_({
            current: this.modelState,
            geometry: this.snapshot.geometry,
            options: e,
            viewportTopPx: this.smoothFollow?.startScrollTopPx ?? this.nativeFollow?.startScrollTopPx,
            registeredRowIds: new Set([...this.outerElements.keys(), ...this.measurementElements.keys()])
          });
        }
        commitOptionUpdate(e, t) {
          const n = YQ_({
            source: t,
            geometry: this.snapshot.geometry,
            previous: this.modelState.modelsById,
            next: e.next.modelsById,
            measuredRowIds: e.measuredRowsToReobserve,
            isCurrentSource: r => this.isCurrentMeasurementSource(r),
            measurementElements: this.measurementElements,
            revisedRowSampler: this.observedHeights.sampler(this.modelState.config, this.surfaceHidden),
            lastObservedHeightPx: r => this.lastObservedHeightPx.get(r),
            tolerancePx: this.modelState.config.driftTolerancePx,
            latestMeasurementOrder: this.latestMeasurementOrder
          });
          this.latestMeasurementOrder = n.latestMeasurementOrder, this.modelState = e.next, this.pruneRowState(), this.pruneHeldMeasurements();
          const i = this.commitFrame([...e.proposals, ...n.proposals], t.kind === "host" ? "options" : "observer", e.identityOf);
          this.modelState = EJ_(this.modelState, i), this.reobserveMeasuredRows(n.reobserve);
        }
        syncViewport() {
          if (this.scrollElement === null) return;
          const t = this.readFrameScrollTop(),
            n = this.readTrackedViewportHeight();
          if (n <= 0 || Math.abs(t - this.snapshot.geometry.viewport.scrollTopPx) < uE && n === this.snapshot.geometry.viewport.viewportHeightPx) return;
          const i = this.layoutSyncedViewportInput;
          i !== void 0 && Math.abs(t - i.scrollTopPx) < uE && n === i.viewportHeightPx || (this.layoutSyncedViewportInput = {
            scrollTopPx: t,
            viewportHeightPx: n
          }, this.commitFrame([], "layout"));
        }
        getRowRef(e) {
          const t = this.rowRefs.get(e);
          if (t !== void 0) return t;
          const n = i => {
            if (i === null) {
              this.setMeasurementElement(e, null, "border-box"), this.setOuterElement(e, null);
              return;
            }
            this.setOuterElement(e, i), this.setMeasurementElement(e, i, "border-box");
          };
          return this.rowRefs.set(e, n), n;
        }
        getRowRefs(e) {
          const t = this.splitRowRefs.get(e);
          if (t !== void 0) return t;
          const n = {
            outerRef: i => {
              this.setOuterElement(e, i);
            },
            measurementRef: i => {
              this.setMeasurementElement(e, i, "measured-part");
            }
          };
          return this.splitRowRefs.set(e, n), n;
        }
        reportMeasurement(e, t) {
          if (!this.mounted || this.surfaceHidden) return !1;
          const n = this.enqueueMeasurement(e, Ohr(t), {
            kind: "reported"
          });
          return n && this.scheduleObserverDrain(), n;
        }
        navigate(e) {
          const t = LZ_(this.latestNavigationId),
            n = sJ_({
              navigationId: t,
              motion: eJ_({
                request: e,
                reducedMotion: this.environment.reducedMotion()
              }),
              snapshot: this.snapshot.geometry,
              startedAtMs: this.environment.now()
            });
          if (n.kind === "unresolved") return n;
          const i = this.activeNavigationState;
          return i.kind !== "idle" && this.completeNavigation(i.navigationId, {
            kind: "replaced",
            replacementNavigationId: t
          }, {
            kind: "none"
          }), this.cancelSmoothFollow(), this.latestNavigationId = t, this.activeNavigationState = n.state, n.state.kind === "instant" ? (this.completeNavigation(n.state.navigationId, n.state.reason === "reduced-motion" ? {
            kind: "reduced-motion"
          } : {
            kind: "target-reached"
          }, {
            kind: "semantic-target"
          }), n) : this.isNavigationTargetReached(n.state) ? (this.completeNavigation(n.state.navigationId, {
            kind: "target-reached"
          }, {
            kind: "semantic-target"
          }), n) : (n.state.target.kind !== "bottom" && this.snapshot.geometry.viewport.mode.kind === "pinned-bottom" && this.releaseBottomPinForNavigationAway(n.state), this.publishInteractionChange(), this.scheduleNavigationWatchdog(n.state), this.syncNavigationPacer(), n);
        }
        releaseBottomPinForNavigationAway(e) {
          const t = this.readLiveScrollTop();
          this.commitFrame([{
            kind: "scroll-intent",
            cause: "user-navigation",
            target: this.freeOffsetTarget(t, e.resolvedTarget.targetScrollTopPx < t ? -1 : 1)
          }], "navigation");
        }
        writeUserInputProxyOffset(e) {
          this.scrollPath.flushScroll();
          const t = this.readLiveScrollTop(),
            n = this.clampScrollTop(e),
            i = n > t ? 1 : n < t ? -1 : 0;
          this.recordUserInput(i, "scroll"), this.scrollElement !== null && (this.scrollElement.scrollTop = n, this.scrollTopShadow = this.scrollElement.scrollTop), this.commitFrame([{
            kind: "scroll-intent",
            cause: "user-navigation",
            target: this.freeOffsetTarget(n, i)
          }], "input");
        }
        scrollTo(e) {
          return this.activeNavigationState.kind !== "idle" ? !1 : (this.scrollInputCount += 1, this.commitScrollTarget(e, "user-navigation"));
        }
        restoreTo(e) {
          return this.commitScrollTarget(e, "restore");
        }
        commitScrollTarget(e, t) {
          return e.kind === "row" && this.snapshot.geometry.indexOf(e.rowId) === void 0 ? !1 : (this.commitFrame([{
            kind: "scroll-intent",
            cause: t,
            target: e
          }], "options"), !0);
        }
        preserveAnchor(e) {
          if (this.scrollPath.flushScroll(), this.activeNavigationState.kind !== "idle") return !1;
          const t = this.snapshot.geometry.offsetOf(e);
          if (t === void 0) return !1;
          const n = t - this.readFrameScrollTop();
          return this.restoreTo({
            kind: "row",
            rowId: e,
            edgeOffsetPx: n
          });
        }
        assertScrollElementAvailable(e) {
          const t = IHe.get(e);
          if (t !== void 0 && t !== this) throw new RangeError("a scroll element cannot be bound to more than one committed geometry controller");
        }
        recordPinTrace(e) {
          this.pinTrace.push(e), this.pinTrace.length > f$o && this.pinTrace.splice(0, this.pinTrace.length - f$o);
        }
        observeUserInput(e, t = !0) {
          const n = MQ_({
            state: this.userInputState,
            nowMs: e,
            inputWindowMs: this.modelState.config.userInputWindowMs
          });
          return t && (this.userInputState = n.state), n;
        }
        recordUserInput(e, t) {
          const n = this.observeUserInput(this.environment.now(), !1).state.kind === "idle";
          this.userInputState = JEt(this.userInputState, {
            kind: "input",
            atMs: this.environment.now(),
            input: e === 0 ? {
              kind: "undirected"
            } : {
              kind: t,
              direction: e
            }
          }), this.cancelSmoothFollowUnderInput(this.yieldToUserInput(e)), this.scheduleHeldReplay(), n && this.publishInteractionChange();
        }
        yieldToUserInput(e) {
          this.scrollInputCount += 1, this.reduceProgrammaticScroll({
            kind: "user-input"
          });
          const t = this.activeNavigationState;
          return t.kind === "idle" ? !1 : (this.completeNavigation(t.navigationId, {
            kind: "user-cancelled"
          }, {
            kind: "observed-offset",
            direction: e
          }), !0);
        }
        completeNavigation(e, t, n) {
          const i = this.activeNavigationState;
          if (i.kind === "idle" || i.navigationId !== e) return !1;
          const r = oJ_(i, {
            navigationId: e,
            outcome: t
          });
          if (r.kind === "stale") return !1;
          let s;
          switch (n.kind) {
            case "semantic-target":
              {
                const o = ufp({
                  state: i,
                  snapshot: this.snapshot.geometry
                });
                s = o.kind === "retargeted" ? o.state.resolvedTarget.arrivalTarget : this.freeOffsetTarget(this.readLiveScrollTop(), 0);
                break;
              }
            case "observed-offset":
              s = this.freeOffsetTarget(this.readLiveScrollTop(), n.direction);
              break;
            case "none":
              break;
            default:
              {
                const o = n;
                throw new TypeError(`unknown navigation settlement ${JSON.stringify(o)}`);
              }
          }
          return this.cancelNavigationWatchdog(e), this.activeNavigationState = r.state, this.cancelSmoothFollow(), this.latestNavigationCompletion = {
            navigationId: e,
            outcome: t
          }, this.isScrolling = !1, this.cancelScrollIdle(), s !== void 0 && this.commitFrame([{
            kind: "scroll-intent",
            cause: "user-navigation",
            target: s
          }], "navigation"), !0;
        }
        disposeActiveNavigation() {
          const e = this.activeNavigationState;
          if (e.kind === "idle") {
            this.cancelNavigationWatchdog();
            return;
          }
          this.completeNavigation(e.navigationId, {
            kind: "disposed"
          }, {
            kind: "none"
          });
        }
        scheduleNavigationWatchdog(e, t = e.watchdogDeadlineMs - e.startedAtMs) {
          this.cancelNavigationWatchdog();
          const n = e.navigationId,
            i = this.environment.scheduleDeadline(() => {
              this.navigationWatchdog?.navigationId === n && (this.navigationWatchdog = void 0), this.completeNavigation(n, {
                kind: "watchdog-expired"
              }, {
                kind: "semantic-target"
              });
            }, Math.max(0, e.watchdogDeadlineMs - this.environment.now()));
          this.navigationWatchdog = {
            navigationId: n,
            timeoutMs: t,
            cancel: i
          };
        }
        extendNavigationWatchdog(e) {
          const t = this.navigationWatchdog?.timeoutMs ?? e.watchdogDeadlineMs - e.startedAtMs,
            n = this.environment.now() + t;
          if (n <= e.watchdogDeadlineMs) return e;
          const i = {
            ...e,
            watchdogDeadlineMs: n
          };
          return this.scheduleNavigationWatchdog(i, t), i;
        }
        cancelNavigationWatchdog(e) {
          const t = this.navigationWatchdog;
          t === void 0 || e !== void 0 && t.navigationId !== e || (t.cancel(), this.navigationWatchdog = void 0);
        }
        syncNavigationPacer() {
          const e = this.activeNavigationState;
          if (e.kind !== "smooth") return;
          const t = ufp({
            state: e,
            snapshot: this.snapshot.geometry
          });
          if (t.kind === "unresolved") {
            this.completeNavigation(e.navigationId, {
              kind: "target-unresolved"
            }, {
              kind: "observed-offset",
              direction: 0
            });
            return;
          }
          const n = this.readTrackedScrollTop(),
            i = t.state.resolvedTarget.targetScrollTopPx,
            r = this.smoothFollow,
            o = r !== void 0 && Math.abs(i - n) > Math.abs(r.targetScrollTopPx - r.positionPx) + qhr ? this.extendNavigationWatchdog(t.state) : t.state;
          if (this.activeNavigationState = o, this.isNavigationTargetReached(o)) {
            this.completeNavigation(o.navigationId, {
              kind: "target-reached"
            }, {
              kind: "semantic-target"
            });
            return;
          }
          this.applySmoothFollow(i, {
            maxVelocityPxPerMs: cJ_({
              distancePx: i - n,
              remainingTravelMs: o.startedAtMs + m$o - this.environment.now()
            })
          });
        }
        isNavigationTargetReached(e) {
          return Math.abs(this.readLiveScrollTop() - e.resolvedTarget.targetScrollTopPx) <= qhr;
        }
        freeOffsetTarget(e, t) {
          return {
            kind: "offset",
            scrollTopPx: e,
            arrivalMode: {
              kind: "free",
              lastUserDirection: t
            }
          };
        }
        clampScrollTop(e) {
          if (!Number.isFinite(e)) throw new RangeError(`scroll offset must be finite, got ${e}`);
          return Math.min(Math.max(0, this.snapshot.geometry.totalSizePx - this.snapshot.geometry.viewport.viewportHeightPx), Math.max(0, e));
        }
        setOuterElement(e, t) {
          const n = this.outerElements.get(e);
          n !== t && (n !== void 0 && (this.outerRowIdsByElement.delete(n), this.outerElements.delete(e)), !(t === null || !this.modelState.modelsById.has(e)) && (this.assertRowElementAvailable(e, t), this.outerElements.set(e, t), this.outerRowIdsByElement.set(t, e), rfp(this.snapshot, e, t, this.boundaryStyledElements)));
        }
        setMeasurementElement(e, t, n) {
          const i = this.measurementElements.get(e);
          i?.element === t && i.box === n || (i !== void 0 && (this.resizeObserver.unobserve(i.element), this.measurementRowIdsByElement.delete(i.element), this.measurementElements.delete(e)), !(t === null || !this.modelState.modelsById.has(e)) && (this.assertRowElementAvailable(e, t), this.measurementElements.set(e, {
            element: t,
            box: n
          }), this.measurementRowIdsByElement.set(t, e), this.mounted && (this.resizeObserver.ensure(this.handleResizeObservations), this.resizeObserver.observe(t))));
        }
        assertRowElementAvailable(e, t) {
          const n = this.outerRowIdsByElement.get(t) ?? this.measurementRowIdsByElement.get(t);
          if (n !== void 0 && n !== e) throw new RangeError(`one row element cannot register both "${n}" and "${e}"`);
        }
        reobserveMeasuredRows(e) {
          const t = this.mounted ? this.resizeObserver : void 0;
          XQ_(t, this.measurementElements, e);
        }
        enqueueMeasurement(e, t, n) {
          const i = this.modelState.modelsById.get(e);
          return i === void 0 || !i.parts.some(r => r.kind === "measured") ? !1 : (this.latestMeasurementOrder = ugp(this.latestMeasurementOrder), this.pendingMeasurements.set(e, {
            rowId: e,
            revision: i.revision,
            epochId: this.readWidthEpoch.current()?.id ?? this.snapshot.geometry.epoch.id,
            heightPx: t,
            measurementOrder: this.latestMeasurementOrder,
            source: n
          }), !0);
        }
        scheduleObserverDrain() {
          if (this.observerDrainScheduled) return;
          this.observerDrainScheduled = !0;
          const e = this.lifecycleGeneration;
          this.environment.queueObserverMicrotask(() => {
            if (this.observerDrainScheduled = !1, !!this.mounted) {
              if (e !== this.lifecycleGeneration) {
                this.scheduleObserverDrain();
                return;
              }
              this.resizeObserver.turn(() => this.drainObserverBatch());
            }
          });
        }
        drainObserverBatch() {
          this.scrollPath.flushScroll(), this.observeScrollAhead();
          const e = this.viewportResizePending;
          this.viewportResizePending = !1;
          const t = [...this.pendingMeasurements.values()];
          this.pendingMeasurements.clear();
          const n = this.readWidthEpoch.current();
          if (n !== void 0 && n.id !== this.snapshot.geometry.epoch.id) {
            this.commitReadWidthEpoch(n, t);
            return;
          }
          const i = this.readWidthEpoch.release(),
            {
              proposals: r,
              reverified: s
            } = VQ_({
              samples: t,
              models: this.modelState.modelsById,
              geometry: this.snapshot.geometry,
              isCurrentSource: o => this.isCurrentMeasurementSource(o),
              tolerancePx: this.modelState.config.driftTolerancePx
            });
          for (const o of s) this.heldMeasurements.delete(o);
          r.length === 0 && !e && !i || this.commitFrame(r, "observer");
        }
        commitReadWidthEpoch(e, t) {
          this.latestOptions = {
            ...this.latestOptions,
            epoch: e
          };
          const n = this.prepareOptionUpdate(this.latestOptions);
          n.kind === "commit" && (this.readWidthEpoch.retain([...this.measurementElements.keys()]), this.commitOptionUpdate(n, {
            kind: "surface-fold",
            epochId: e.id,
            samples: t
          }), this.reobserveMeasuredRows(this.readWidthEpoch.keepOutsideBand(this.snapshot)));
        }
        isCurrentMeasurementSource(e) {
          if (e.source.kind === "reported") return !0;
          const t = this.measurementElements.get(e.rowId);
          return t?.element === e.source.element && t.box === e.source.kind;
        }
        commitFrame(e, t, n = i => this.modelState.modelsById.get(i)?.identity) {
          this.scrollPath.flushScroll(), t !== "layout" && (this.layoutSyncedViewportInput = void 0);
          for (const c of e) c.kind === "measured-verification" && this.heldMeasurements.delete(c.rowId);
          const i = this.createFrameInput(t),
            r = ZQ_(this.heldMeasurements, {
              releaseHeldShrinkAtCommittedBox: this.modelState.config.releaseHeldShrinkAtCommittedBox,
              isDue: t === "scroll" || this.shouldReplayHeld(i)
            }),
            s = QQ_(r, e),
            o = ZZ_(this.snapshot.geometry, s, i, this.planConfig(n));
          this.recordPinTrace({
            kind: "commit",
            atMs: this.environment.now(),
            source: t,
            scrollTopPx: i.scrollTopPx,
            resolution: o.pinResolution,
            scrollWriteTargetPx: o.scroll?.targetScrollTopPx,
            scrollWriteReason: o.scroll?.reason
          });
          for (const c of o.held) c.reason === "above-fold-during-motion" && c.proposal.kind === "measured-verification" && this.heldMeasurements.set(c.proposal.rowId, c.proposal);
          const a = () => {
            const c = this.scrollElement,
              l = this.readTrackedViewportHeight(),
              u = (o.scroll?.motion === "smooth" || this.nativeFollow !== void 0 && dJ_(this.readTrackedScrollTop(), o.scroll, l)) && this.environment.reducedMotion().kind !== "reduce" && this.hasCorrectionWriteSurface() && c !== null && IHe.get(c) === this;
            this.snapshot = xfp(this.readWidthEpoch.withRetainedRows(this.modelState), LQ_(o, u, this.readTrackedScrollTop())), this.lastPlan = o, this.followFrameOwedAtQuietInput = o.next.viewport.mode.kind === "pinned-bottom" && (o.followAwaitsQuietInput || this.followFrameOwedAtQuietInput && !BQ_(i, this.modelState.config.userInputWindowMs));
            const h = this.scrollTopShadow;
            if (AQ_(this.snapshot, this.planeElement, this.outerElements, this.boundaryStyledElements), this.invalidateShadowIfClampPossible(this.snapshot), o.scroll !== void 0) {
              if (u) this.applyNativeFollow(o.scroll.targetScrollTopPx);else if (c === null || IHe.get(c) !== this || !this.hasCorrectionWriteSurface() || Math.abs(o.scroll.targetScrollTopPx - this.readTrackedScrollTop()) >= uE) this.cancelFollowUnlessNavigating(), this.applyCorrection(o.scroll.targetScrollTopPx);else {
                this.cancelFollowUnlessNavigating();
                const p = this.readTrackedScrollTop();
                p !== h && p !== o.scroll.targetScrollTopPx ? this.reduceProgrammaticScroll({
                  kind: "clamp-observed",
                  observedScrollTopPx: p
                }) : p === o.scroll.targetScrollTopPx && this.programmaticScrollState.kind === "awaiting-observation" && this.reduceProgrammaticScroll({
                  kind: "write-skipped"
                });
              }
            } else !this.hasCorrectionWriteSurface() && this.programmaticScrollState.kind === "pending-bind" && this.reduceProgrammaticScroll({
              kind: "unbound-correction-requested",
              targetScrollTopPx: o.next.viewport.scrollTopPx
            });
            this.syncNavigationPacer();
            for (const p of [...this.listeners]) p();
          };
          return t === "observer" ? this.environment.publishObserverUpdate(a) : a(), this.scheduleHeldReplay(), o;
        }
        applyCorrection(e) {
          this.nativeFollow = void 0;
          const t = this.readTrackedScrollTop(),
            n = this.scrollElement;
          if (!this.hasCorrectionWriteSurface() || n === null || IHe.get(n) !== this) {
            this.reduceProgrammaticScroll({
              kind: "unbound-correction-requested",
              targetScrollTopPx: e
            });
            return;
          }
          if (this.reduceProgrammaticScroll({
            kind: "bound-correction-requested",
            targetScrollTopPx: e
          }), t === e && !this.scrollPath.unseen) {
            this.reduceProgrammaticScroll({
              kind: "write-skipped"
            });
            return;
          }
          const i = {
            kind: "writing",
            echoObserved: !1
          };
          this.correctionWriteState = i;
          try {
            n.scrollTop = e;
          } finally {
            this.correctionWriteState = {
              kind: "idle"
            };
          }
          const r = i.echoObserved ? this.readTrackedScrollTop() : n.scrollTop;
          if (this.scrollTopShadow = r, this.reduceProgrammaticScroll({
            kind: "write-applied",
            observedScrollTopPx: r
          }), i.echoObserved) {
            const s = this.programmaticScrollGeneration;
            this.commitFrame([], "scroll"), this.programmaticScrollGeneration === s && this.reduceProgrammaticScroll({
              kind: "scroll-observed"
            });
          }
        }
        applySmoothFollow(e, t) {
          const n = this.smoothFollow;
          if (n !== void 0) {
            uJ_(n, {
              targetPx: e,
              pace: t
            });
            return;
          }
          if (this.scrollElement === null) {
            this.applyCorrection(e);
            return;
          }
          const i = lJ_({
            targetScrollTopPx: e,
            startScrollTopPx: this.readTrackedScrollTop(),
            nowMs: this.environment.now(),
            pace: t
          });
          this.smoothFollow = i, this.scheduleSmoothFollowTick(i);
        }
        applyNativeFollow(e) {
          const t = this.scrollElement;
          if (t === null) {
            this.applyCorrection(e);
            return;
          }
          const n = this.readTrackedScrollTop();
          if (Math.abs(e - n) < uE) {
            this.nativeFollow = void 0;
            return;
          }
          this.nativeFollow?.targetScrollTopPx !== e && (this.nativeFollow = {
            startScrollTopPx: this.nativeFollow?.startScrollTopPx ?? n,
            targetScrollTopPx: e
          }, t.scrollTo({
            top: e,
            behavior: "smooth"
          }));
        }
        scheduleSmoothFollowTick(e) {
          e.cancelFrame = this.scrollPath.requestFrame(t => {
            this.smoothFollow === e && this.tickSmoothFollow(e, t);
          }), this.armSmoothFollowDeadline(e);
        }