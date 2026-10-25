var y2x = class {
    constructor(t) {
      this._paneByName = new Map(), this._orderedPanes = [...t.panes].sort((e, n) => e.order - n.order), this._responsivePaneLayout = t.responsivePaneLayout;
      for (const e of this._orderedPanes) {
        if (this._paneByName.has(e.name)) throw new Error(`Duplicate pane descriptor for ${e.name}`);
        this._paneByName.set(e.name, e);
      }
      this._responsivePaneLayout !== void 0 && (this._assertRequiredPane(this._responsivePaneLayout.dockedPaneName, "fixed"), this._assertRequiredPane(this._responsivePaneLayout.fillPaneName, "fill"), this._assertRequiredPane(this._responsivePaneLayout.ratioPaneName, "ratio"));
    }
    clampStoredPaneSize(t, e) {
      const n = this._getPaneDescriptor(t);
      return R1(e, n.minSize, n.maxSize);
    }
    getPaneBounds(t, e) {
      if (!this._isPaneActive(t, e)) return {
        min: 0,
        max: 0
      };
      const n = this._getPaneDescriptor(t),
        i = this._getActivePanes(e).filter(o => o.name !== t && this._isPaneIncludedInProRatedSizing(o, e)).reduce((o, a) => o + a.minSize, 0),
        r = Math.max(0, e.viewportSize - i),
        s = n.maxSize === 1 / 0 ? r : Math.min(n.maxSize, r);
      return this._normalizeBounds(n.minSize, s);
    }
    getMaxPaneSize(t, e) {
      return this.getPaneBounds(t, e).max;
    }
    clampPaneSize(t, e, n) {
      const {
        min: i,
        max: r
      } = this.getPaneBounds(t, n);
      return R1(e, i, r);
    }
    getEffectivePaneSize(t) {
      return t.visible && !t.overlayMode ? t.storedSize : 0;
    }
    paneViewportSize({
      viewportSize: t,
      dockedPaneSize: e,
      ratioPaneVisible: n,
      paneGap: i = 0
    }) {
      const r = (e > 0 ? 1 : 0) + (n ? 1 : 0);
      return t - i * (2 + r);
    }
    spaceBesideDockedPane(t) {
      return this.paneViewportSize(t) - t.dockedPaneSize;
    }
    computeDockedPaneShowAdjustment(t) {
      const e = this._requireResponsivePaneLayoutConfig(),
        {
          viewportSize: n,
          storedDockedPaneSize: i,
          currentRatioPaneSize: r,
          ratioPaneVisible: s,
          keepRatioPaneSize: o,
          paneGap: a
        } = t,
        l = this.clampStoredPaneSize(e.dockedPaneName, i),
        c = this.spaceBesideDockedPane({
          viewportSize: n,
          dockedPaneSize: l,
          ratioPaneVisible: s,
          paneGap: a
        }),
        u = this._getPaneDescriptor(e.fillPaneName).minSize,
        d = this._getPaneDescriptor(e.ratioPaneName).minSize;
      if (!s) return c < u ? {
        action: "enterOverlayMode"
      } : {
        action: "none"
      };
      const h = o ? Math.min(r, c - u) : r - l;
      return h >= d ? {
        action: "shrinkRatioPane",
        newRatio: this._pixelsToRatio(h, c, e.defaultRatio)
      } : c - d >= u ? {
        action: "useRatioPaneMin",
        newRatio: this._pixelsToRatio(d, c, e.defaultRatio)
      } : {
        action: "enterOverlayMode"
      };
    }
    computeResponsivePaneLayout(t) {
      const e = this._requireResponsivePaneLayoutConfig(),
        {
          viewportSize: n,
          storedDockedPaneSize: i,
          ratioPaneRatio: r,
          dockedPaneVisible: s,
          ratioPaneVisible: o,
          currentDockedPaneOverlayMode: a,
          paneGap: l
        } = t,
        c = this.clampStoredPaneSize(e.dockedPaneName, i),
        u = this._getPaneDescriptor(e.fillPaneName).minSize,
        d = this._getPaneDescriptor(e.ratioPaneName).minSize,
        h = s && !a,
        p = this.spaceBesideDockedPane({
          viewportSize: n,
          dockedPaneSize: c,
          ratioPaneVisible: o,
          paneGap: l
        }),
        f = this.paneViewportSize({
          viewportSize: n,
          dockedPaneSize: 0,
          ratioPaneVisible: o,
          paneGap: l
        });
      if (!h && !o) {
        const T = p < u;
        return {
          dockedPaneSize: c,
          ratioPaneSize: 0,
          dockedPaneOverlayMode: s && T,
          isNarrow: f < e.narrowThreshold,
          shouldHideRatioPane: !1,
          shouldHideDockedPane: !1,
          enteringOverlayMode: !1
        };
      }
      if (h && !o) {
        const T = p,
          I = T < u,
          A = I ? f : T,
          P = I && !a;
        return {
          dockedPaneSize: c,
          ratioPaneSize: 0,
          dockedPaneOverlayMode: I,
          isNarrow: A < e.narrowThreshold,
          shouldHideRatioPane: !1,
          shouldHideDockedPane: P || f < u,
          enteringOverlayMode: P
        };
      }
      if (!h && o) {
        const T = this._calculateRatioPaneLayout(f, r, e);
        let A = p - T.ratioPaneSize < u;
        return A && T.ratioPaneSize > d && (A = p - d < u), {
          dockedPaneSize: c,
          ratioPaneSize: T.ratioPaneSize,
          dockedPaneOverlayMode: s && A,
          isNarrow: T.fillPaneSize < e.narrowThreshold,
          shouldHideRatioPane: T.shouldHideRatioPane,
          shouldHideDockedPane: !1,
          enteringOverlayMode: !1
        };
      }
      const g = p,
        _ = this._calculateRatioPaneLayout(g, r, e);
      let b = _.ratioPaneSize,
        y = g - b,
        S = a,
        k = !1,
        w = _.shouldHideRatioPane;
      if (y < u) {
        k = !a, S = !0;
        const T = this._calculateRatioPaneLayout(f, r, e);
        b = T.ratioPaneSize, y = T.fillPaneSize, w = T.shouldHideRatioPane;
      }
      return {
        dockedPaneSize: c,
        ratioPaneSize: b,
        dockedPaneOverlayMode: S,
        isNarrow: y < e.narrowThreshold,
        shouldHideRatioPane: w,
        shouldHideDockedPane: k || y < u,
        enteringOverlayMode: k
      };
    }
    _assertRequiredPane(t, e) {
      if (this._getPaneDescriptor(t).sizing !== e) throw new Error(`Expected ${t} pane to use ${e} sizing`);
    }
    _getPaneDescriptor(t) {
      const e = this._paneByName.get(t);
      if (!e) throw new Error(`Missing pane descriptor for ${t}`);
      return e;
    }
    _getActivePanes(t) {
      const e = t.activePaneNames !== void 0,
        n = t.activePaneNames ?? this._paneByName.keys(),
        i = new Set(n),
        r = new Set(t.hiddenPaneNames ?? []);
      return this._orderedPanes.filter(s => i.has(s.name) && !r.has(s.name) && (!s.hiddenByDefault || e));
    }
    _normalizeBounds(t, e) {
      return e < t ? {
        min: e,
        max: e
      } : {
        min: t,
        max: e
      };
    }
    _pixelsToRatio(t, e, n) {
      return e <= 0 ? n : R1(t / e, 0, 1);
    }
    _calculateRatioPaneLayout(t, e, n) {
      const i = this.getPaneBounds(n.ratioPaneName, {
          viewportSize: t,
          activePaneNames: [n.fillPaneName, n.ratioPaneName]
        }),
        r = Math.round(e * t),
        s = R1(r, i.min, i.max),
        o = t - s,
        a = this._getPaneDescriptor(n.fillPaneName).minSize,
        l = n.autoHideThresholds?.[n.ratioPaneName] ?? 0,
        c = o < a || s < l;
      return {
        ratioPaneSize: s,
        fillPaneSize: o,
        shouldHideRatioPane: c
      };
    }
    _isPaneActive(t, e) {
      return this._getActivePanes(e).some(n => n.name === t);
    }
    _isPaneIncludedInProRatedSizing(t, e) {
      return t.excludeFromProRatedResizing ? !1 : !new Set(e.excludedFromProRatedResizingPaneNames ?? []).has(t.name);
    }
    _requireResponsivePaneLayoutConfig() {
      if (this._responsivePaneLayout === void 0) throw new Error("computeResponsivePaneLayout requires `responsivePaneLayout` configuration");
      return this._responsivePaneLayout;
    }
  },
  RZb = 448,
  Pq = {
    docked: "sidebar",
    fill: "center",
    ratio: "editor"
  },
  Y8e = new y2x({
    panes: [{
      name: Pq.docked,
      minSize: Dye.minPx,
      maxSize: Dye.maxPx,
      order: 1,
      sizing: "fixed"
    }, {
      name: Pq.fill,
      minSize: VLn,
      maxSize: 1 / 0,
      order: 2,
      sizing: "fill"
    }, {
      name: Pq.ratio,
      minSize: Rme.minPx,
      maxSize: Rme.maxPx,
      order: 3,
      sizing: "ratio"
    }],
    responsivePaneLayout: {
      dockedPaneName: Pq.docked,
      fillPaneName: Pq.fill,
      ratioPaneName: Pq.ratio,
      narrowThreshold: RZb,
      defaultRatio: Rme.defaultRatio,
      autoHideThresholds: {
        [Pq.ratio]: yIs
      }
    }
  });
function S2x(t) {
  return {
    leftSidebarWidth: t.dockedPaneSize,
    editorPanelWidth: t.ratioPaneSize,
    sidebarOverlayMode: t.dockedPaneOverlayMode,
    isNarrow: t.isNarrow,
    shouldHideEditorPanel: t.shouldHideRatioPane,
    shouldHideSidebar: t.shouldHideDockedPane,
    enteringOverlayMode: t.enteringOverlayMode
  };
}
function k2x(t) {
  const e = Y8e.computeDockedPaneShowAdjustment({
    viewportSize: t.viewportWidth,
    storedDockedPaneSize: t.storedSidebarWidth,
    currentRatioPaneSize: t.currentEditorPanelWidth,
    ratioPaneVisible: t.editorPanelVisible,
    keepRatioPaneSize: t.keepEditorPanelWidth,
    paneGap: t.paneGap
  });
  switch (e.action) {
    case "shrinkRatioPane":
    case "useRatioPaneMin":
      return {
        action: "setEditorPanelRatio",
        newRatio: e.newRatio
      };
    case "enterOverlayMode":
      return {
        action: "enterOverlayMode"
      };
    case "none":
      return {
        action: "none"
      };
    default:
      {
        const n = e;
        throw new Error(`Unhandled sidebar adjustment result action: ${n}`);
      }
  }
}
function w2x(t) {
  return {
    viewportSize: t.viewportWidth,
    storedDockedPaneSize: t.storedSidebarWidth,
    ratioPaneRatio: t.editorPanelRatio,
    dockedPaneVisible: t.sidebarVisible,
    ratioPaneVisible: t.editorPanelVisible,
    currentDockedPaneOverlayMode: t.currentOverlayMode,
    paneGap: t.paneGap
  };
}
function C2x(t) {
  const e = Y8e.computeResponsivePaneLayout(w2x(t));
  return S2x(e);
}
function T2x(t) {
  return t.viewportWidth - t.dockedSidebarWidth - yIs < VLn ? {
    needsResize: !0,
    additionalWidth: yIs
  } : {
    needsResize: !1,
    additionalWidth: 0
  };
}