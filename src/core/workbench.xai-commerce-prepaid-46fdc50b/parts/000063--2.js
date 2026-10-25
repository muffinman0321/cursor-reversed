function $2({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: r,
  checkIsScrollRoot: o,
  resetTransform: n
}) {
  return class {
    static {
      a(this, "ProjectionNode");
    }
    constructor(c = {}, s = t?.()) {
      this.id = kte++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
        x: 1,
        y: 1
      }, this.eventHandlers = new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, Ls.value && (ac.nodes = ac.calculatedTargetDeltas = ac.calculatedProjections = 0), this.nodes.forEach(n6), this.nodes.forEach(u6), this.nodes.forEach(d6), this.nodes.forEach(a6), Ls.addProjectionMetrics && Ls.addProjectionMetrics(ac);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map(), this.latestValues = c, this.root = s ? s.root || s : this, this.path = s ? [...s.path, s] : [], this.parent = s, this.depth = s ? s.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++) this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Ste());
    }
    addEventListener(c, s) {
      return this.eventHandlers.has(c) || this.eventHandlers.set(c, new pf()), this.eventHandlers.get(c).add(s);
    }
    notifyListeners(c, ...s) {
      const m = this.eventHandlers.get(c);
      m && m.notify(...s);
    }
    hasListeners(c) {
      return this.eventHandlers.has(c);
    }
    mount(c) {
      if (this.instance) return;
      this.isSVG = nc(c) && !AB(c), this.instance = c;
      const {
        layoutId: s,
        layout: m,
        visualElement: l
      } = this.options;
      if (l && !l.current && l.mount(c), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || s) && (this.isLayoutDirty = !0), e) {
        let u,
          d = 0;
        const p = a(() => this.root.updateBlockedByResize = !1, "resizeUnblockUpdate");
        Pt.read(() => {
          d = window.innerWidth;
        }), e(c, () => {
          const h = window.innerWidth;
          h !== d && (d = h, this.root.updateBlockedByResize = !0, u && u(), u = t6(p, 250), Qf.hasAnimatedSinceResize && (Qf.hasAnimatedSinceResize = !1, this.nodes.forEach(q2)));
        });
      }
      s && this.root.registerSharedNode(s, this), this.options.animate !== !1 && l && (s || m) && this.addEventListener("didUpdate", ({
        delta: u,
        hasLayoutChanged: d,
        hasRelativeLayoutChanged: p,
        layout: h
      }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const f = this.options.transition || l.getDefaultTransition() || Ite,
          {
            onLayoutAnimationStart: g,
            onLayoutAnimationComplete: x
          } = l.getProps(),
          v = !this.targetLayout || !B2(this.targetLayout, h),
          w = !d && p;
        if (this.options.layoutRoot || this.resumeFrom || w || d && (v || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const y = {
            ...Pf(f, "layout"),
            onPlay: g,
            onComplete: x
          };
          (l.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0, y.type = !1), this.startAnimation(y), this.setAnimationOrigin(u, w, y.path);
        } else d || q2(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = h;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const c = this.getStack();
      c && c.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Aa(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(p6), this.animationId++);
    }
    getTransformTemplate() {
      const {
        visualElement: c
      } = this.options;
      return c && c.getProps().transformTemplate;
    }
    willUpdate(c = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && W2(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const d = this.path[u];
        d.shouldResetTransform = !0, (typeof d.latestValues.x == "string" || typeof d.latestValues.y == "string") && (d.isLayoutDirty = !0), d.updateScroll("snapshot"), d.options.layoutRoot && d.willUpdate(!1);
      }
      const {
        layoutId: s,
        layout: m
      } = this.options;
      if (s === void 0 && !m) return;
      const l = this.getTransformTemplate();
      this.prevTransformTemplateValue = l ? l(this.latestValues, "") : void 0, this.updateSnapshot(), c && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(c6), this.nodes.forEach(Y2);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(X2);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(s6), this.nodes.forEach(m6), this.nodes.forEach(l6), this.nodes.forEach(r6), this.nodes.forEach(o6)) : this.nodes.forEach(X2), this.clearAllSnapshots();
      const s = Br.now();
      Pr.delta = wn(0, 1e3 / 60, s - Pr.timestamp), Pr.timestamp = s, Pr.isProcessing = !0, qy.update.process(Pr), qy.preRender.process(Pr), qy.render.process(Pr), Pr.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, s2.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(i6), this.sharedNodes.forEach(f6);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Pt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Pt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Qr(this.snapshot.measuredBox.x) && !Qr(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
      if (this.resumeFrom && !this.resumeFrom.instance) for (let m = 0; m < this.path.length; m++) this.path[m].updateScroll();
      const c = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = kr()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const {
        visualElement: s
      } = this.options;
      s && s.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0);
    }
    updateScroll(c = "measure") {
      let s = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (s = !1), s && this.instance) {
        const m = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: c,
          isRoot: m,
          offset: r(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!n) return;
      const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
        s = this.projectionDelta && !L2(this.projectionDelta),
        m = this.getTransformTemplate(),
        l = m ? m(this.latestValues, "") : void 0,
        u = l !== this.prevTransformTemplateValue;
      c && this.instance && (s || ui(this.latestValues) || u) && (n(this.instance, l), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(c = !0) {
      const s = this.measurePageBox();
      let m = this.removeElementScroll(s);
      return c && (m = this.removeTransform(m)), b6(m), {
        animationId: this.root.animationId,
        measuredBox: s,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const {
        visualElement: c
      } = this.options;
      if (!c) return kr();
      const s = c.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(w6))) {
        const {
          scroll: l
        } = this.root;
        l && (Sn(s.x, l.offset.x), Sn(s.y, l.offset.y));
      }
      return s;
    }
    removeElementScroll(c) {
      const s = kr();
      if (Xo(s, c), this.scroll?.wasRoot) return s;
      for (let m = 0; m < this.path.length; m++) {
        const l = this.path[m],
          {
            scroll: u,
            options: d
          } = l;
        l !== this.root && u && d.layoutScroll && (u.wasRoot && Xo(s, c), Sn(s.x, u.offset.x), Sn(s.y, u.offset.y));
      }
      return s;
    }
    applyTransform(c, s = !1, m) {
      const l = m || kr();
      Xo(l, c);
      for (let u = 0; u < this.path.length; u++) {
        const d = this.path[u];
        !s && d.options.layoutScroll && d.scroll && d !== d.root && (Sn(l.x, -d.scroll.offset.x), Sn(l.y, -d.scroll.offset.y)), ui(d.latestValues) && jl(l, d.latestValues, d.layout?.layoutBox);
      }
      return ui(this.latestValues) && jl(l, this.latestValues, this.layout?.layoutBox), l;
    }
    removeTransform(c) {
      const s = kr();
      Xo(s, c);
      for (let m = 0; m < this.path.length; m++) {
        const l = this.path[m];
        if (!ui(l.latestValues)) continue;
        let u;
        l.instance && (Bf(l.latestValues) && l.updateSnapshot(), u = kr(), Xo(u, l.measurePageBox())), O2(s, l.latestValues, l.snapshot?.layoutBox, u);
      }
      return ui(this.latestValues) && O2(s, this.latestValues), s;
    }
    setTargetDelta(c) {
      this.targetDelta = c, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(c) {
      this.options = {
        ...this.options,
        ...c,
        crossfade: c.crossfade !== void 0 ? c.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Pr.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(c = !1) {
      const s = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = s.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = s.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = s.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== s;
      if (!(c || m && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
      const {
        layout: u,
        layoutId: d
      } = this.options;
      if (!this.layout || !(u || d)) return;
      this.resolvedRelativeTargetAt = Pr.timestamp;
      const p = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && p && p.layout ? this.createRelativeTarget(p, this.layout.layoutBox, p.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = kr(), this.targetWithTransforms = kr()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), YB(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Xo(this.target, this.layout.layoutBox), a2(this.target, this.targetDelta)) : Xo(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && p && !!p.resumingFrom == !!this.resumingFrom && !p.options.layoutScroll && p.target && this.animationProgress !== 1 ? this.createRelativeTarget(p, this.target, p.target) : this.relativeParent = this.relativeTarget = void 0), Ls.value && ac.calculatedTargetDeltas++);
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Bf(this.parent.latestValues) || r2(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(c, s, m) {
      this.relativeParent = c, this.forceRelativeParentToResolveTarget(), this.relativeTarget = kr(), this.relativeTargetOrigin = kr(), Kl(this.relativeTargetOrigin, s, m, this.options.layoutAnchor || void 0), Xo(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const c = this.getLead(),
        s = !!this.resumingFrom || this !== c;
      let m = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1), s && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Pr.timestamp && (m = !1), m) return;
      const {
        layout: l,
        layoutId: u
      } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(l || u)) return;
      Xo(this.layoutCorrected, this.layout.layoutBox);
      const d = this.treeScale.x,
        p = this.treeScale.y;
      uB(this.layoutCorrected, this.treeScale, this.path, s), c.layout && !c.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (c.target = c.layout.layoutBox, c.targetWithTransforms = kr());
      const {
        target: h
      } = c;
      if (!h) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (R2(this.prevProjectionDelta.x, this.projectionDelta.x), R2(this.prevProjectionDelta.y, this.projectionDelta.y)), Bs(this.projectionDelta, this.layoutCorrected, h, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== p || !j2(this.projectionDelta.x, this.prevProjectionDelta.x) || !j2(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", h)), Ls.value && ac.calculatedProjections++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(c = !0) {
      if (this.options.visualElement?.scheduleRender(), c) {
        const s = this.getStack();
        s && s.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Fs(), this.projectionDelta = Fs(), this.projectionDeltaWithTransform = Fs();
    }
    setAnimationOrigin(c, s = !1, m) {
      const l = this.snapshot,
        u = l ? l.latestValues : {},
        d = {
          ...this.latestValues
        },
        p = Fs();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !s;
      const h = kr(),
        f = l ? l.source : void 0,
        g = this.layout ? this.layout.source : void 0,
        x = f !== g,
        v = this.getStack(),
        w = !v || v.members.length <= 1,
        y = !!(x && !w && this.options.crossfade === !0 && !this.path.some(x6));
      this.animationProgress = 0;
      let b;
      const C = m?.interpolateProjection(c);
      this.mixTargetDelta = I => {
        const E = I / 1e3,
          S = C?.(E);
        S ? (p.x.translate = S.x, p.x.scale = Ft(c.x.scale, 1, E), p.x.origin = c.x.origin, p.x.originPoint = c.x.originPoint, p.y.translate = S.y, p.y.scale = Ft(c.y.scale, 1, E), p.y.origin = c.y.origin, p.y.originPoint = c.y.originPoint) : (Z2(p.x, c.x, E), Z2(p.y, c.y, E)), this.setTargetDelta(p), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Kl(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), h6(this.relativeTarget, this.relativeTargetOrigin, h, E), b && qB(this.relativeTarget, b) && (this.isProjectionDirty = !1), b || (b = kr()), Xo(b, this.relativeTarget)), x && (this.animationValues = d, e6(d, u, this.latestValues, E, y, w)), S && S.rotate !== void 0 && (this.animationValues || (this.animationValues = d), this.animationValues.pathRotation = S.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = E;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(c) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Aa(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Pt.update(() => {
        Qf.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = na(0)), this.motionValue.jump(0, !1), this.currentAnimation = G2(this.motionValue, [0, 1e3], {
          ...c,
          velocity: 0,
          isSync: !0,
          onUpdate: a(s => {
            this.mixTargetDelta(s), c.onUpdate && c.onUpdate(s);
          }, "onUpdate"),
          onComplete: a(() => {
            c.onComplete && c.onComplete(), this.completeAnimation();
          }, "onComplete")
        }), cV(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const c = this.getStack();
      c && c.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Ete), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const c = this.getLead(),
        {
          targetWithTransforms: s,
          layout: m,
          latestValues: l
        } = c;
      let {
        target: u
      } = c;
      if (!(!s || !u || !m)) {
        if (this !== c && this.layout && m && eS(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          u = this.target || kr();
          const d = Qr(this.layout.layoutBox.x);
          u.x.min = c.target.x.min, u.x.max = u.x.min + d;
          const p = Qr(this.layout.layoutBox.y);
          u.y.min = c.target.y.min, u.y.max = u.y.min + p;
        }
        Xo(s, u), jl(s, l), Bs(this.projectionDeltaWithTransform, this.layoutCorrected, s, l);
      }
    }
    registerSharedNode(c, s) {
      this.sharedNodes.has(c) || this.sharedNodes.set(c, new Cte()), this.sharedNodes.get(c).add(s);
      const l = s.options.initialPromotionConfig;
      s.promote({
        transition: l ? l.transition : void 0,
        preserveFollowOpacity: l && l.shouldPreserveFollowOpacity ? l.shouldPreserveFollowOpacity(s) : void 0
      });
    }
    isLead() {
      const c = this.getStack();
      return c ? c.lead === this : !0;
    }
    getLead() {
      const {
        layoutId: c
      } = this.options;
      return c ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const {
        layoutId: c
      } = this.options;
      return c ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const {
        layoutId: c
      } = this.options;
      if (c) return this.root.sharedNodes.get(c);
    }
    promote({
      needsReset: c,
      transition: s,
      preserveFollowOpacity: m
    } = {}) {
      const l = this.getStack();
      l && l.promote(this, m), c && (this.projectionDelta = void 0, this.needsReset = !0), s && this.setOptions({
        transition: s
      });
    }
    relegate() {
      const c = this.getStack();
      return c ? c.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const {
        visualElement: c
      } = this.options;
      if (!c) return;
      let s = !1;
      const {
        latestValues: m
      } = c;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (s = !0), !s) return;
      const l = {};
      m.z && Jf("z", c, l, this.animationValues);
      for (let u = 0; u < K2.length; u++) Jf(`rotate${K2[u]}`, c, l, this.animationValues), Jf(`skew${K2[u]}`, c, l, this.animationValues);
      c.render();
      for (const u in l) c.setStaticValue(u, l[u]), this.animationValues && (this.animationValues[u] = l[u]);
      c.scheduleRender();
    }
    applyProjectionStyles(c, s) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        c.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, c.visibility = "", c.opacity = "", c.pointerEvents = Wl(s?.pointerEvents) || "", c.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const l = this.getLead();
      if (!this.projectionDelta || !this.layout || !l.target) {
        this.options.layoutId && (c.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, c.pointerEvents = Wl(s?.pointerEvents) || ""), this.hasProjected && !ui(this.latestValues) && (c.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      c.visibility = "";
      const u = l.animationValues || l.latestValues;
      this.applyTransformsToTarget();
      let d = ZB(this.projectionDeltaWithTransform, this.treeScale, u);
      m && (d = m(u, d)), c.transform = d;
      const {
        x: p,
        y: h
      } = this.projectionDelta;
      c.transformOrigin = `${p.origin * 100}% ${h.origin * 100}% 0`, l.animationValues ? c.opacity = l === this ? u.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : u.opacityExit : c.opacity = l === this ? u.opacity !== void 0 ? u.opacity : "" : u.opacityExit !== void 0 ? u.opacityExit : 0;
      for (const f in S2) {
        if (u[f] === void 0) continue;
        const {
            correct: g,
            applyTo: x,
            isCSSVariable: v
          } = S2[f],
          w = d === "none" ? u[f] : g(u[f], l);
        if (x) {
          const y = x.length;
          for (let b = 0; b < y; b++) c[x[b]] = w;
        } else v ? this.options.visualElement.renderState.vars[f] = w : c[f] = w;
      }
      this.options.layoutId && (c.pointerEvents = l === this ? Wl(s?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach(c => c.currentAnimation?.stop()), this.root.nodes.forEach(Y2), this.root.sharedNodes.clear();
    }
  };
}
a($2, "createProjectionNode");
function r6(e) {
  e.updateLayout();
}
a(r6, "updateLayout");
function o6(e) {
  const t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const {
        layoutBox: r,
        measuredBox: o
      } = e.layout,
      {
        animationType: n
      } = e.options,
      i = t.source !== e.layout.source;
    if (n === "size") En(u => {
      const d = i ? t.measuredBox[u] : t.layoutBox[u],
        p = Qr(d);
      d.min = r[u].min, d.max = d.min + p;
    });else if (n === "x" || n === "y") {
      const u = n === "x" ? "y" : "x";
      Zf(i ? t.measuredBox[u] : t.layoutBox[u], r[u]);
    } else eS(n, t.layoutBox, r) && En(u => {
      const d = i ? t.measuredBox[u] : t.layoutBox[u],
        p = Qr(r[u]);
      d.max = d.min + p, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[u].max = e.relativeTarget[u].min + p);
    });
    const c = Fs();
    Bs(c, r, t.layoutBox);
    const s = Fs();
    i ? Bs(s, e.applyTransform(o, !0), t.measuredBox) : Bs(s, r, t.layoutBox);
    const m = !L2(c);
    let l = !1;
    if (!e.resumeFrom) {
      const u = e.getClosestProjectingParent();
      if (u && !u.resumeFrom) {
        const {
          snapshot: d,
          layout: p
        } = u;
        if (d && p) {
          const h = e.options.layoutAnchor || void 0,
            f = kr();
          Kl(f, t.layoutBox, d.layoutBox, h);
          const g = kr();
          Kl(g, r, p.layoutBox, h), B2(f, g) || (l = !0), u.options.layoutRoot && (e.relativeTarget = g, e.relativeTargetOrigin = f, e.relativeParent = u);
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: t,
      delta: s,
      layoutDelta: c,
      hasLayoutChanged: m,
      hasRelativeLayoutChanged: l
    });
  } else if (e.isLead()) {
    const {
      onExitComplete: r
    } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
a(o6, "notifyLayoutUpdate");
function n6(e) {
  Ls.value && ac.nodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
a(n6, "propagateDirtyNodes");
function a6(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
a(a6, "cleanDirtyNodes");
function i6(e) {
  e.clearSnapshot();
}
a(i6, "clearSnapshot");
function Y2(e) {
  e.clearMeasurements();
}
a(Y2, "clearMeasurements");
function c6(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
a(c6, "forceLayoutMeasure");
function X2(e) {
  e.isLayoutDirty = !1;
}
a(X2, "clearIsLayoutDirty");
function s6(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = !0);
}
a(s6, "ensureDraggedNodesSnapshotted");
function m6(e) {
  e.relativeTarget && e.relativeParent?.isLayoutDirty && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
a(m6, "syncRelativeLayout");
function l6(e) {
  const {
    visualElement: t
  } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
a(l6, "resetTransformStyle");
function q2(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
a(q2, "finishAnimation");
function u6(e) {
  e.resolveTargetDelta();
}
a(u6, "resolveTargetDelta");
function d6(e) {
  e.calcProjection();
}
a(d6, "calcProjection");
function p6(e) {
  e.resetSkewAndRotation();
}
a(p6, "resetSkewAndRotation");
function f6(e) {
  e.removeLeadSnapshot();
}
a(f6, "removeLeadSnapshots");
function Z2(e, t, r) {
  e.translate = Ft(t.translate, 0, r), e.scale = Ft(t.scale, 1, r), e.origin = t.origin, e.originPoint = t.originPoint;
}
a(Z2, "mixAxisDeltaLinear");
function Q2(e, t, r, o) {
  e.min = Ft(t.min, r.min, o), e.max = Ft(t.max, r.max, o);
}
a(Q2, "mixAxis");
function h6(e, t, r, o) {
  Q2(e.x, t.x, r.x, o), Q2(e.y, t.y, r.y, o);
}
a(h6, "mixBox");
function x6(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
a(x6, "hasOpacityCrossfade");
var Ite = {
    duration: .45,
    ease: [.4, 0, .1, 1]
  },
  g6 = a(e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), "userAgentContains"),
  v6 = g6("applewebkit/") && !g6("chrome/") ? Math.round : yn;
function J2(e) {
  e.min = v6(e.min), e.max = v6(e.max);
}
a(J2, "roundAxis");
function b6(e) {
  J2(e.x), J2(e.y);
}
a(b6, "roundBox");
function eS(e, t, r) {
  return e === "position" || e === "preserve-aspect" && !$B(U2(t), U2(r), .2);
}
a(eS, "shouldAnimatePositionOnly");
function w6(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
a(w6, "checkNodeWasScrollRoot");
var Tte = $2({
    attachResizeListener: a((e, t) => Us(e, "resize", t), "attachResizeListener"),
    measureScroll: a(() => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0
    }), "measureScroll"),
    checkIsScrollRoot: a(() => !0, "checkIsScrollRoot")
  }),
  tS = {
    current: void 0
  },
  y6 = $2({
    measureScroll: a(e => ({
      x: e.scrollLeft,
      y: e.scrollTop
    }), "measureScroll"),
    defaultParent: a(() => {
      if (!tS.current) {
        const e = new Tte({});
        e.mount(window), e.setOptions({
          layoutScroll: !0
        }), tS.current = e;
      }
      return tS.current;
    }, "defaultParent"),
    resetTransform: a((e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    }, "resetTransform"),
    checkIsScrollRoot: a(e => window.getComputedStyle(e).position === "fixed", "checkIsScrollRoot")
  }),
  eh = ZW({
    transformPagePoint: a(e => e, "transformPagePoint"),
    isStatic: !1,
    reducedMotion: "never"
  });
function rS(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
a(rS, "setRef");
function S6(...e) {
  return t => {
    let r = !1;
    const o = e.map(n => {
      const i = rS(n, t);
      return !r && typeof i == "function" && (r = !0), i;
    });
    if (r) return () => {
      for (let n = 0; n < o.length; n++) {
        const i = o[n];
        typeof i == "function" ? i() : rS(e[n], null);
      }
    };
  };
}
a(S6, "composeRefs");
function C6(...e) {
  return QW.useCallback(S6(...e), e);
}
a(C6, "useComposedRefs");
var Rte = class extends dI.Component {
  static {
    a(this, "PopChildMeasure");
  }
  getSnapshotBeforeUpdate(e) {
    const t = this.props.childRef.current;
    if (oc(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const r = t.offsetParent,
        o = oc(r) && r.offsetWidth || 0,
        n = oc(r) && r.offsetHeight || 0,
        i = getComputedStyle(t),
        c = this.props.sizeRef.current;
      c.height = parseFloat(i.height), c.width = parseFloat(i.width), c.top = t.offsetTop, c.left = t.offsetLeft, c.right = o - c.width - c.left, c.bottom = n - c.height - c.top, c.direction = i.direction;
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
};
function E6({
  children: e,
  isPresent: t,
  anchorX: r,
  anchorY: o,
  root: n,
  pop: i
}) {
  const c = YW(),
    s = pI(null),
    m = pI({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      direction: "ltr"
    }),
    {
      nonce: l
    } = XW(eh),
    u = i !== !1 ? e.props?.ref ?? e?.ref : void 0,
    d = C6(s, u);
  return qW(() => {
    const {
      width: p,
      height: h,
      top: f,
      left: g,
      right: x,
      bottom: v,
      direction: w
    } = m.current;
    if (t || i === !1 || !s.current || !p || !h) return;
    const y = w === "rtl",
      b = r === "left" ? y ? `right: ${x}` : `left: ${g}` : y ? `left: ${g}` : `right: ${x}`,
      C = o === "bottom" ? `bottom: ${v}` : `top: ${f}`;
    s.current.dataset.motionPopId = c;
    const I = document.createElement("style");
    l && (I.nonce = l);
    const E = n ?? document.head;
    return E.appendChild(I), I.sheet && I.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${p}px !important;
            height: ${h}px !important;
            ${b}px !important;
            ${C}px !important;
          }
        `), () => {
      s.current?.removeAttribute("data-motion-pop-id"), E.contains(I) && E.removeChild(I);
    };
  }, [t]), $W(Rte, {
    isPresent: t,
    childRef: s,
    sizeRef: m,
    pop: i,
    children: i === !1 ? e : dI.cloneElement(e, {
      ref: d
    })
  });
}
a(E6, "PopChild");
var Ate = a(({
  children: e,
  initial: t,
  isPresent: r,
  onExitComplete: o,
  custom: n,
  presenceAffectsLayout: i,
  mode: c,
  anchorX: s,
  anchorY: m,
  root: l
}) => {
  const u = ci(k6),
    d = KW(),
    p = lI(r),
    h = lI(o);
  ks(() => {
    p.current = r, h.current = o;
  });
  let f = !0,
    g = uI(() => (f = !1, {
      id: d,
      initial: t,
      isPresent: r,
      custom: n,
      onExitComplete: a(x => {
        u.set(x, !0);
        for (const v of u.values()) if (!v) return;
        o && o();
      }, "onExitComplete"),
      register: a(x => (u.set(x, !1), () => {
        u.delete(x), !p.current && !u.size && h.current?.();
      }), "register")
    }), [r, u, o]);
  return i && f && (g = {
    ...g
  }), uI(() => {
    u.forEach((x, v) => u.set(v, !1));
  }, [r]), GW.useEffect(() => {
    !r && !u.size && o && o();
  }, [r]), e = mI(E6, {
    pop: c === "popLayout",
    isPresent: r,
    anchorX: s,
    anchorY: m,
    root: l,
    children: e
  }), mI(uf.Provider, {
    value: g,
    children: e
  });
}, "PresenceChild");
function k6() {
  return new Map();
}
a(k6, "newChildrenMap");
function oS(e = !0) {
  const t = JW(uf);
  if (t === null) return [!0, null];
  const {
      isPresent: r,
      onExitComplete: o,
      register: n
    } = t,
    i = e$();
  t$(() => {
    if (e) return n(i);
  }, [e]);
  const c = r$(() => e && o && o(i), [i, o, e]);
  return !r && o ? [!1, c] : [!0];
}
a(oS, "usePresence");
var th = a(e => e.key || "", "getChildKey");
function nS(e) {
  const t = [];
  return o$.forEach(e, r => {
    n$(r) && t.push(r);
  }), t;
}
a(nS, "onlyElements");