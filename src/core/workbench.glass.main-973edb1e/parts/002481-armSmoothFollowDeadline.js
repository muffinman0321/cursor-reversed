armSmoothFollowDeadline(t) {
          t.cancelWatchdog(), t.cancelWatchdog = this.environment.scheduleDeadline(() => {
            if (this.smoothFollow !== t) return;
            if (this.environment.isFrameClockPaused?.() !== !0) {
              this.armSmoothFollowDeadline(t);
              return;
            }
            t.cancelFrame(), this.smoothFollow = void 0;
            const e = Math.abs(t.targetScrollTopPx - this.readTrackedScrollTop()) < AR;
            if (e || this.applyCorrection(t.targetScrollTopPx), !this.completeNavigationAtClamp(t.targetScrollTopPx)) {
              if (e) {
                this.syncNavigationPacer();
                return;
              }
              this.commitFrame([], "deadline");
            }
          }, TUg);
        }
        tickSmoothFollow(t, e) {
          const n = Math.max(e - t.lastTickMs, 0);
          t.lastTickMs = e;
          const i = this.readTrackedScrollTop();
          Math.abs(i - t.landedPx) > b9l && (t.positionPx = i);
          const r = c70(t, t.targetScrollTopPx, n);
          if (t.positionPx = r.positionPx, t.velocityPxPerMs = r.velocityPxPerMs, Math.abs(t.targetScrollTopPx - t.positionPx) < b9l) {
            t.cancelWatchdog(), this.smoothFollow = void 0, this.applyCorrection(t.targetScrollTopPx), this.completeNavigationAtClamp(t.targetScrollTopPx) || this.syncNavigationPacer();
            return;
          }
          this.applyCorrection(t.positionPx), t.landedPx = this.readTrackedScrollTop(), this.scheduleSmoothFollowTick(t);
        }
        completeNavigationAtClamp(t) {
          const e = this.activeNavigationState;
          return e.kind !== "smooth" || Math.abs(this.readLiveScrollTop() - t) <= lCs ? !1 : (this.completeNavigation(e.navigationId, {
            kind: "target-reached"
          }, {
            kind: "semantic-target"
          }), !0);
        }
        cancelSmoothFollow() {
          if (this.activeNavigationState.kind === "smooth") throw new TypeError("a paced navigation owns the spring until it completes or lands; cancel the streaming follow through cancelFollowUnlessNavigating");
          this.nativeFollow = void 0;
          const t = this.smoothFollow;
          t !== void 0 && (t.cancelFrame(), t.cancelWatchdog(), this.smoothFollow = void 0);
        }
        cancelSmoothFollowUnderInput(t) {
          this.followFrameOwedAtQuietInput ||= !t && this.nativeFollow !== void 0, this.cancelSmoothFollow();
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
            const t = this.snapshot.geometry.viewport.scrollTopPx;
            Math.abs(this.readLiveScrollTop() - t) >= AR && this.applyCorrection(t);
          }
          this.reobserveMeasuredRows([...this.measurementElements.keys()]);
        }
        createFrameInput(t) {
          const e = this.environment.now(),
            n = this.readFrameScrollTop(),
            i = this.observeUserInput(e);
          return NB0({
            source: t,
            userInput: i,
            followState: this.followState,
            followOwedAtQuietInput: this.followFrameOwedAtQuietInput,
            programmaticMotionActive: this.activeNavigationState.kind === "smooth" || this.nativeFollow !== void 0,
            offsetMatchesProgrammaticWrite: RB0(this.programmaticScrollState, n),
            facts: {
              nowMs: e,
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
        planConfig(t) {
          return {
            ...this.modelState.config,
            identityOf: e => {
              const n = t(e.rowId);
              if (n === void 0) throw new RangeError(`missing anchor identity for row "${e.rowId}"`);
              return n;
            }
          };
        }
        shouldReplayHeld(t) {
          return !D8g({
            isGenerating: t.isGenerating,
            isPinnedBottom: this.snapshot.geometry.viewport.mode.kind === "pinned-bottom",
            isUserPointerDown: t.isUserPointerDown,
            msSinceUserScrollInput: t.msSinceUserScrollInput,
            userInputWindowMs: this.modelState.config.userInputWindowMs
          });
        }
        scheduleHeldReplay() {
          this.cancelHeldReplay();
          const t = this.observeUserInput(this.environment.now());
          if (!this.mounted || this.heldMeasurements.size === 0 && !this.followFrameOwedAtQuietInput || t.isPointerHeld) return;
          const e = Math.max(0, this.modelState.config.userInputWindowMs - t.msSinceUserInput + 1);
          this.cancelHeldDeadline = this.scrollPath.scheduleHeldReplay(() => {
            if (this.cancelHeldDeadline = void 0, !this.mounted) return;
            const n = this.createFrameInput("held-replay");
            if (!this.shouldReplayHeld(n)) {
              this.scheduleHeldReplay();
              return;
            }
            const i = this.followFrameOwedAtQuietInput;
            this.followFrameOwedAtQuietInput = !1, this.commitFrame([], i ? "input-quiet" : "held-replay");
          }, e);
        }
        cancelHeldReplay() {
          this.cancelHeldDeadline?.(), this.cancelHeldDeadline = void 0;
        }
        scheduleScrollIdle() {
          this.cancelScrollIdle();
          const t = this.lifecycleGeneration,
            e = Math.max(1, this.modelState.config.userInputWindowMs);
          this.cancelScrollIdleDeadline = this.scrollPath.scheduleScrollIdle(() => {
            this.cancelScrollIdleDeadline = void 0, !(!this.mounted || t !== this.lifecycleGeneration || !this.isScrolling) && (this.isScrolling = !1, this.publishInteractionChange());
          }, e);
        }
        cancelScrollIdle() {
          this.cancelScrollIdleDeadline?.(), this.cancelScrollIdleDeadline = void 0;
        }
        reduceProgrammaticScroll(t) {
          this.programmaticScrollState = AB0(this.programmaticScrollState, t), this.programmaticScrollGeneration += 1;
        }
        publishInteractionChange() {
          this.snapshot = {
            ...this.snapshot
          };
          for (const t of [...this.listeners]) t();
        }
        readLiveScrollTop() {
          if (!this.surfaceHidden && !this.scrollPath.hasBox(this.scrollElement) && this.noteSurfaceHidden(), this.surfaceHidden) return this.scrollTopShadow ?? this.snapshot.geometry.viewport.scrollTopPx;
          const t = this.scrollElement?.scrollTop ?? this.snapshot.geometry.viewport.scrollTopPx;
          return this.scrollElement !== null && (this.scrollTopShadow = t), t;
        }
        observeScrollAhead() {
          const t = this.userInputState.kind !== "idle" && !this.surfaceHidden,
            {
              config: e
            } = this.modelState;
          p70(e, this.scrollElement, this.scrollTopShadow, t) && (this.handleScroll(), this.scrollPath.flushScroll());
        }
        readTrackedScrollTop() {
          const t = this.scrollPath.beforeFirstLook(this.scrollElement, this.snapshot);
          return this.scrollTopShadow ?? t?.scrollTopPx ?? this.readLiveScrollTop();
        }
        readLiveViewportHeight() {
          if (this.surfaceHidden) return this.viewportHeightShadow ?? this.snapshot.geometry.viewport.viewportHeightPx;
          const t = this.scrollElement?.clientHeight ?? this.snapshot.geometry.viewport.viewportHeightPx;
          return this.scrollElement !== null && t > 0 && (this.viewportHeightShadow = t), t;
        }
        readTrackedViewportHeight() {
          const t = this.scrollPath.beforeFirstLook(this.scrollElement, this.snapshot);
          return this.viewportHeightShadow ?? t?.viewportHeightPx ?? this.readLiveViewportHeight();
        }
        invalidateViewportShadow() {
          this.scrollPath.unseen || (this.scrollTopShadow = void 0), this.viewportHeightShadow = void 0;
        }
        invalidateShadowIfClampPossible(t) {
          d70(this.modelState.config, this.scrollTopShadow, t) && (this.scrollTopShadow = void 0);
        }
        readFrameScrollTop() {
          return this.programmaticScrollState.kind === "pending-bind" ? this.programmaticScrollState.targetScrollTopPx : this.readTrackedScrollTop();
        }
        attachScrollElement() {
          const t = this.scrollElement;
          t !== null && (this.assertScrollElementAvailable(t), sut.set(t, this), this.invalidateViewportShadow(), this.applyPendingBoundCorrection(), this.resizeObserver.ensure(this.handleResizeObservations), this.resizeObserver.observe(t), this.listenersElement !== t && (this.detachScrollListeners(), this.listenersElement = t, t.addEventListener("scroll", this.handleScroll, {
            passive: !0
          }), t.addEventListener("scrollend", this.handleScrollEnd), t.addEventListener("wheel", this.handleWheel, {
            passive: !0
          }), t.addEventListener("keydown", this.handleKeyDown), t.addEventListener("pointerdown", this.handlePointerDown), this.pointerDocument = t.ownerDocument, this.pointerDocument.addEventListener("pointerup", this.handlePointerUp, {
            capture: !0
          }), this.pointerDocument.addEventListener("pointercancel", this.handlePointerUp, {
            capture: !0
          })));
        }
        detachScrollElement() {
          this.scrollPath.flushScroll(), this.cancelFollowUnlessNavigating();
          const t = this.scrollElement,
            e = this.surfaceHidden ? this.snapshot.geometry.viewport.scrollTopPx : h70(this.modelState.config, t, this.scrollTopShadow, this.snapshot);
          this.invalidateViewportShadow(), this.scrollPath.forgetSurface(), this.surfaceHidden = !1, t !== null && (this.resizeObserver.unobserve(t), sut.get(t) === this && sut.delete(t)), this.detachScrollListeners();
          const n = this.isScrolling;
          this.isScrolling = !1, this.cancelScrollIdle(), n && this.mounted && this.publishInteractionChange(), this.reduceProgrammaticScroll({
            kind: "element-unbound"
          }), this.programmaticScrollState.kind === "idle" && e !== void 0 && this.reduceProgrammaticScroll({
            kind: "unbound-correction-requested",
            targetScrollTopPx: e
          });
        }
        detachScrollListeners() {
          this.scrollPath.cancelScroll();
          const t = this.listenersElement;
          t !== null && (t.removeEventListener("scroll", this.handleScroll), t.removeEventListener("scrollend", this.handleScrollEnd), t.removeEventListener("wheel", this.handleWheel), t.removeEventListener("keydown", this.handleKeyDown), t.removeEventListener("pointerdown", this.handlePointerDown)), this.pointerDocument?.removeEventListener("pointerup", this.handlePointerUp, {
            capture: !0
          }), this.pointerDocument?.removeEventListener("pointercancel", this.handlePointerUp, {
            capture: !0
          }), this.userInputState.kind === "pointer-held" && (this.userInputState = JQt(this.userInputState, {
            kind: "pointer-up"
          }), this.scheduleHeldReplay()), this.listenersElement = null, this.pointerDocument = null;
        }
        pruneRowState() {
          const t = this.modelState.modelsById;
          for (const [e, n] of this.outerElements) t.has(e) || (this.outerElements.delete(e), this.outerRowIdsByElement.delete(n), this.rowRefs.delete(e), this.splitRowRefs.delete(e));
          for (const [e, n] of this.measurementElements) t.has(e) || (this.resizeObserver.unobserve(n.element), this.measurementElements.delete(e), this.measurementRowIdsByElement.delete(n.element), this.rowRefs.delete(e), this.splitRowRefs.delete(e));
        }
        pruneHeldMeasurements() {
          for (const [t, e] of this.heldMeasurements) this.modelState.modelsById.get(e.rowId)?.revision === e.revision && this.snapshot.geometry.epoch.id === e.epochId || this.heldMeasurements.delete(t);
        }