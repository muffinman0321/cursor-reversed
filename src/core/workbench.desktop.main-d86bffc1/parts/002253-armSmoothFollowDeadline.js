armSmoothFollowDeadline(e) {
          e.cancelWatchdog(), e.cancelWatchdog = this.environment.scheduleDeadline(() => {
            if (this.smoothFollow !== e) return;
            if (this.environment.isFrameClockPaused?.() !== !0) {
              this.armSmoothFollowDeadline(e);
              return;
            }
            e.cancelFrame(), this.smoothFollow = void 0;
            const t = Math.abs(e.targetScrollTopPx - this.readTrackedScrollTop()) < uE;
            if (t || this.applyCorrection(e.targetScrollTopPx), !this.completeNavigationAtClamp(e.targetScrollTopPx)) {
              if (t) {
                this.syncNavigationPacer();
                return;
              }
              this.commitFrame([], "deadline");
            }
          }, dfp);
        }
        tickSmoothFollow(e, t) {
          const n = Math.max(t - e.lastTickMs, 0);
          e.lastTickMs = t;
          const i = this.readTrackedScrollTop();
          Math.abs(i - e.landedPx) > g$o && (e.positionPx = i);
          const r = hJ_(e, e.targetScrollTopPx, n);
          if (e.positionPx = r.positionPx, e.velocityPxPerMs = r.velocityPxPerMs, Math.abs(e.targetScrollTopPx - e.positionPx) < g$o) {
            e.cancelWatchdog(), this.smoothFollow = void 0, this.applyCorrection(e.targetScrollTopPx), this.completeNavigationAtClamp(e.targetScrollTopPx) || this.syncNavigationPacer();
            return;
          }
          this.applyCorrection(e.positionPx), e.landedPx = this.readTrackedScrollTop(), this.scheduleSmoothFollowTick(e);
        }
        completeNavigationAtClamp(e) {
          const t = this.activeNavigationState;
          return t.kind !== "smooth" || Math.abs(this.readLiveScrollTop() - e) <= qhr ? !1 : (this.completeNavigation(t.navigationId, {
            kind: "target-reached"
          }, {
            kind: "semantic-target"
          }), !0);
        }
        cancelSmoothFollow() {
          if (this.activeNavigationState.kind === "smooth") throw new TypeError("a paced navigation owns the spring until it completes or lands; cancel the streaming follow through cancelFollowUnlessNavigating");
          this.nativeFollow = void 0;
          const e = this.smoothFollow;
          e !== void 0 && (e.cancelFrame(), e.cancelWatchdog(), this.smoothFollow = void 0);
        }
        cancelSmoothFollowUnderInput(e) {
          this.followFrameOwedAtQuietInput ||= !e && this.nativeFollow !== void 0, this.cancelSmoothFollow();
        }
        cancelFollowUnlessNavigating() {
          this.activeNavigationState.kind !== "smooth" && this.cancelSmoothFollow();
        }
        hasCorrectionWriteSurface() {
          return !this.surfaceHidden && this.scrollElement?.isConnected === !0 && this.planeElement?.isConnected === !0;
        }
        applyPendingBoundCorrection() {
          this.programmaticScrollState.kind === "pending-bind" && this.applyCorrection(this.programmaticScrollState.targetScrollTopPx);
        }
        noteSurfaceHidden() {
          this.surfaceHidden || (this.surfaceHidden = !0, this.pendingMeasurements.clear());
        }
        restoreViewportAfterSurfaceShown() {
          if (this.surfaceHidden = !1, this.invalidateViewportShadow(), this.programmaticScrollState.kind === "pending-bind") this.applyPendingBoundCorrection();else {
            const e = this.snapshot.geometry.viewport.scrollTopPx;
            Math.abs(this.readLiveScrollTop() - e) >= uE && this.applyCorrection(e);
          }
          this.reobserveMeasuredRows([...this.measurementElements.keys()]);
        }
        createFrameInput(e) {
          const t = this.environment.now(),
            n = this.readFrameScrollTop(),
            i = this.observeUserInput(t);
          return FQ_({
            source: e,
            userInput: i,
            followState: this.followState,
            followOwedAtQuietInput: this.followFrameOwedAtQuietInput,
            programmaticMotionActive: this.activeNavigationState.kind === "smooth" || this.nativeFollow !== void 0,
            offsetMatchesProgrammaticWrite: PQ_(this.programmaticScrollState, n),
            facts: {
              nowMs: t,
              scrollTopPx: n,
              viewportHeightPx: this.readTrackedViewportHeight(),
              isGenerating: this.modelState.isGenerating,
              streamingFollowEligible: this.streamingFollowEligible,
              navigation: this.activeNavigationState.kind === "idle" ? {
                kind: "idle"
              } : {
                kind: "in-flight"
              },
              bottomOverscrollPx: this.bottomOverscrollPx
            }
          });
        }
        planConfig(e) {
          return {
            ...this.modelState.config,
            identityOf: t => {
              const n = e(t.rowId);
              if (n === void 0) throw new RangeError(`missing anchor identity for row "${t.rowId}"`);
              return n;
            }
          };
        }
        shouldReplayHeld(e) {
          return !ygp({
            isGenerating: e.isGenerating,
            isPinnedBottom: this.snapshot.geometry.viewport.mode.kind === "pinned-bottom",
            isUserPointerDown: e.isUserPointerDown,
            msSinceUserScrollInput: e.msSinceUserScrollInput,
            userInputWindowMs: this.modelState.config.userInputWindowMs
          });
        }
        scheduleHeldReplay() {
          this.cancelHeldReplay();
          const e = this.observeUserInput(this.environment.now());
          if (!this.mounted || this.heldMeasurements.size === 0 && !this.followFrameOwedAtQuietInput || e.isPointerHeld) return;
          const t = Math.max(0, this.modelState.config.userInputWindowMs - e.msSinceUserInput + 1);
          this.cancelHeldDeadline = this.scrollPath.scheduleHeldReplay(() => {
            if (this.cancelHeldDeadline = void 0, !this.mounted) return;
            const n = this.createFrameInput("held-replay");
            if (!this.shouldReplayHeld(n)) {
              this.scheduleHeldReplay();
              return;
            }
            const i = this.followFrameOwedAtQuietInput;
            this.followFrameOwedAtQuietInput = !1, this.commitFrame([], i ? "input-quiet" : "held-replay");
          }, t);
        }
        cancelHeldReplay() {
          this.cancelHeldDeadline?.(), this.cancelHeldDeadline = void 0;
        }
        scheduleScrollIdle() {
          this.cancelScrollIdle();
          const e = this.lifecycleGeneration,
            t = Math.max(1, this.modelState.config.userInputWindowMs);
          this.cancelScrollIdleDeadline = this.scrollPath.scheduleScrollIdle(() => {
            this.cancelScrollIdleDeadline = void 0, !(!this.mounted || e !== this.lifecycleGeneration || !this.isScrolling) && (this.isScrolling = !1, this.publishInteractionChange());
          }, t);
        }
        cancelScrollIdle() {
          this.cancelScrollIdleDeadline?.(), this.cancelScrollIdleDeadline = void 0;
        }
        reduceProgrammaticScroll(e) {
          this.programmaticScrollState = DQ_(this.programmaticScrollState, e), this.programmaticScrollGeneration += 1;
        }
        publishInteractionChange() {
          this.snapshot = {
            ...this.snapshot
          };
          for (const e of [...this.listeners]) e();
        }
        readLiveScrollTop() {
          if (!this.surfaceHidden && !this.scrollPath.hasBox(this.scrollElement) && this.noteSurfaceHidden(), this.surfaceHidden) return this.scrollTopShadow ?? this.snapshot.geometry.viewport.scrollTopPx;
          const e = this.scrollElement?.scrollTop ?? this.snapshot.geometry.viewport.scrollTopPx;
          return this.scrollElement !== null && (this.scrollTopShadow = e), e;
        }
        observeScrollAhead() {
          const e = this.userInputState.kind !== "idle" && !this.surfaceHidden,
            {
              config: t
            } = this.modelState;
          fJ_(t, this.scrollElement, this.scrollTopShadow, e) && (this.handleScroll(), this.scrollPath.flushScroll());
        }
        readTrackedScrollTop() {
          const e = this.scrollPath.beforeFirstLook(this.scrollElement, this.snapshot);
          return this.scrollTopShadow ?? e?.scrollTopPx ?? this.readLiveScrollTop();
        }
        readLiveViewportHeight() {
          if (this.surfaceHidden) return this.viewportHeightShadow ?? this.snapshot.geometry.viewport.viewportHeightPx;
          const e = this.scrollElement?.clientHeight ?? this.snapshot.geometry.viewport.viewportHeightPx;
          return this.scrollElement !== null && e > 0 && (this.viewportHeightShadow = e), e;
        }
        readTrackedViewportHeight() {
          const e = this.scrollPath.beforeFirstLook(this.scrollElement, this.snapshot);
          return this.viewportHeightShadow ?? e?.viewportHeightPx ?? this.readLiveViewportHeight();
        }
        invalidateViewportShadow() {
          this.scrollPath.unseen || (this.scrollTopShadow = void 0), this.viewportHeightShadow = void 0;
        }
        invalidateShadowIfClampPossible(e) {
          mJ_(this.modelState.config, this.scrollTopShadow, e) && (this.scrollTopShadow = void 0);
        }
        readFrameScrollTop() {
          return this.programmaticScrollState.kind === "pending-bind" ? this.programmaticScrollState.targetScrollTopPx : this.readTrackedScrollTop();
        }
        attachScrollElement() {
          const e = this.scrollElement;
          e !== null && (this.assertScrollElementAvailable(e), IHe.set(e, this), this.invalidateViewportShadow(), this.applyPendingBoundCorrection(), this.resizeObserver.ensure(this.handleResizeObservations), this.resizeObserver.observe(e), this.listenersElement !== e && (this.detachScrollListeners(), this.listenersElement = e, e.addEventListener("scroll", this.handleScroll, {
            passive: !0
          }), e.addEventListener("scrollend", this.handleScrollEnd), e.addEventListener("wheel", this.handleWheel, {
            passive: !0
          }), e.addEventListener("keydown", this.handleKeyDown), e.addEventListener("pointerdown", this.handlePointerDown), this.pointerDocument = e.ownerDocument, this.pointerDocument.addEventListener("pointerup", this.handlePointerUp, {
            capture: !0
          }), this.pointerDocument.addEventListener("pointercancel", this.handlePointerUp, {
            capture: !0
          })));
        }
        detachScrollElement() {
          this.scrollPath.flushScroll(), this.cancelFollowUnlessNavigating();
          const e = this.scrollElement,
            t = this.surfaceHidden ? this.snapshot.geometry.viewport.scrollTopPx : gJ_(this.modelState.config, e, this.scrollTopShadow, this.snapshot);
          this.invalidateViewportShadow(), this.scrollPath.forgetSurface(), this.surfaceHidden = !1, e !== null && (this.resizeObserver.unobserve(e), IHe.get(e) === this && IHe.delete(e)), this.detachScrollListeners();
          const n = this.isScrolling;
          this.isScrolling = !1, this.cancelScrollIdle(), n && this.mounted && this.publishInteractionChange(), this.reduceProgrammaticScroll({
            kind: "element-unbound"
          }), this.programmaticScrollState.kind === "idle" && t !== void 0 && this.reduceProgrammaticScroll({
            kind: "unbound-correction-requested",
            targetScrollTopPx: t
          });
        }
        detachScrollListeners() {
          this.scrollPath.cancelScroll();
          const e = this.listenersElement;
          e !== null && (e.removeEventListener("scroll", this.handleScroll), e.removeEventListener("scrollend", this.handleScrollEnd), e.removeEventListener("wheel", this.handleWheel), e.removeEventListener("keydown", this.handleKeyDown), e.removeEventListener("pointerdown", this.handlePointerDown)), this.pointerDocument?.removeEventListener("pointerup", this.handlePointerUp, {
            capture: !0
          }), this.pointerDocument?.removeEventListener("pointercancel", this.handlePointerUp, {
            capture: !0
          }), this.userInputState.kind === "pointer-held" && (this.userInputState = JEt(this.userInputState, {
            kind: "pointer-up"
          }), this.scheduleHeldReplay()), this.listenersElement = null, this.pointerDocument = null;
        }
        pruneRowState() {
          const e = this.modelState.modelsById;
          for (const [t, n] of this.outerElements) e.has(t) || (this.outerElements.delete(t), this.outerRowIdsByElement.delete(n), this.rowRefs.delete(t), this.splitRowRefs.delete(t));
          for (const [t, n] of this.measurementElements) e.has(t) || (this.resizeObserver.unobserve(n.element), this.measurementElements.delete(t), this.measurementRowIdsByElement.delete(n.element), this.rowRefs.delete(t), this.splitRowRefs.delete(t));
        }
        pruneHeldMeasurements() {
          for (const [e, t] of this.heldMeasurements) this.modelState.modelsById.get(t.rowId)?.revision === t.revision && this.snapshot.geometry.epoch.id === t.epochId || this.heldMeasurements.delete(e);
        }