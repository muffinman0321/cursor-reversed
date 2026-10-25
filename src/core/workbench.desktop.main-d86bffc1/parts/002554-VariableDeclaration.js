var Psa = Et("<div>"),
  DZp = Et("<span>"),
  _4y = Et('<div class="flex items-center composer-context-usage-indicator"><div>'),
  b4y = Et("<span>%"),
  y4y = Et("<div>and <!> more"),
  S4y = Et("<div><div>Active Rules</div><div>"),
  k4y = Et("<span> context used"),
  w4y = Et('<div class="composer-unified-dropdown composer-unified-fake-dropdown disabled"data-mode=agent aria-disabled=true><div></div><span>'),
  C4y = Et('<div class="flex gap-1">'),
  T4y = Et('<div class="composer-turn-runtime-indicator composer-turn-runtime-indicator-reload-required"data-turn-runtime=local-reload-required><span class=composer-turn-runtime-indicator-dot></span>Reload for Local'),
  E4y = Et('<div class="composer-turn-runtime-indicator composer-turn-runtime-indicator-backend-routed"data-turn-runtime=backend-routed><span class=composer-turn-runtime-indicator-dot></span>Backend'),
  I4y = Et("<input type=file multiple>"),
  x4y = Et('<div class=composer-bar-input-buttons><div class="button-container composer-button-area">'),
  A4y = Et("<div class=composer-turn-runtime-indicator data-turn-runtime=local><span class=composer-turn-runtime-indicator-dot></span>Local"),
  R4y = Et("<div class=send-with-mode>"),
  M4y = VI(J6y),
  D4y = VI(m4y);
function P4y(e) {
  const t = xr();
  let n = null;
  return sn(xv(() => e.shouldOpenModelToggleDirectly, (i, r) => {
    if (i && !r) {
      const s = t.composerDataService.selectedComposerId,
        o = e.composerDataHandle.data.composerId;
      s === o && n && n.open("model-selection");
    }
  })), (() => {
    var i = Psa();
    return i.style.setProperty("min-width", "0"), i.style.setProperty("overflow", "hidden"), Fe(i, _e(Y6y, {
      composerDataHandle: () => e.composerDataHandle,
      placement: "bottom-start",
      onHandleReady: r => {
        n = r;
      },
      onClose: () => e.onCloseDropdown?.(),
      get onPostPickerModelWarningRequest() {
        return e.onPostPickerModelWarningRequest;
      },
      get surface() {
        return e.surface;
      },
      get enforceMaxMode() {
        return e.enforceMaxMode;
      }
    })), i;
  })();
}
function L4y(e) {
  const t = He(() => e.disabled ? null : e.position()),
    n = He(() => [{
      type: "items",
      items: [{
        title: "Local",
        icon: Oe.laptop,
        id: "send-mode-local",
        showType: e.selectedMode() === "local" ? "check" : void 0,
        onClick: () => {
          e.onSelectMode("local"), e.onClose();
        }
      }, {
        title: "Cloud",
        icon: Oe.cloud,
        id: "send-mode-cloud",
        showType: e.selectedMode() === "cloud" ? "check" : void 0,
        onClick: () => {
          e.onSelectMode("cloud"), e.onClose();
        }
      }]
    }]);
  return _e(Dt, {
    get when() {
      return t();
    },
    children: i => _e(iSe, {
      shouldMountInPortal: !0,
      get position() {
        return i();
      },
      anchor: "bottom-right",
      get onClose() {
        return e.onClose;
      },
      width: 140,
      maxHeight: 100,
      get sections() {
        return n();
      },
      get nonBlockingRoot() {
        return e.nonBlockingRoot;
      },
      nonBlockingDirection: "vertical",
      onMouseEnter: () => e.onMenuMouseEnter?.(),
      onMouseLeave: () => e.onMenuMouseLeave?.(),
      zIndexModifier: 2e3
    })
  });
}
function PZp(e, t, n) {
  let r = `${Number.isInteger(e) ? e : e.toFixed(1)}%`;
  return t !== void 0 && n !== void 0 ? r += ` \xB7 ${v7e(t)} / ${v7e(n, !1)} context used` : r += " context used", r;
}
function LZp(e) {
  const t = xr(),
    n = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    i = o => {
      if (e.hover) {
        e.hover.show(o);
        return;
      }
      if (!e.isTrayOpen) {
        if (e.isTrayAvailable) {
          n.showHover(o, "Show context usage");
          return;
        }
        e.percentage !== void 0 && n.showHover(o, PZp(e.percentage, e.tokensUsed, e.tokenLimit));
      }
    },
    r = () => {
      if (e.hover) {
        e.hover.hide();
        return;
      }
      n.hideHover();
    },
    s = o => {
      if (!e.isTrayAvailable) return;
      o.stopPropagation(), o.preventDefault(), r();
      const a = !e.isTrayOpen;
      e.onTrayToggle(), a && t.analyticsService.trackEvent("context_usage.tray_opened", {
        viewMode: "classic"
      });
    };
  return (() => {
    var o = _4y(),
      a = o.firstChild;
    return o.addEventListener("mouseleave", r), o.addEventListener("mouseenter", i), o.addEventListener("click", s), o.style.setProperty("height", "20px"), o.style.setProperty("align-items", "center"), o.style.setProperty("justify-content", "center"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "row"), Fe(o, _e(Dt, {
      get when() {
        return e.showLabel;
      },
      get children() {
        var c = DZp();
        return c.style.setProperty("font-size", "12px"), c.style.setProperty("color", "var(--cursor-text-tertiary)"), Fe(c, (() => {
          var l = Wr(() => e.percentage === void 0);
          return () => l() ? "\u2014" : `${Number.isInteger(e.percentage) ? e.percentage : e.percentage.toFixed(0)}%`;
        })()), c;
      }
    }), a), a.style.setProperty("width", "20px"), a.style.setProperty("height", "20px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("padding-top", "1px"), a.style.setProperty("margin-left", "1px"), Fe(a, _e(b9y, {
      get percentage() {
        return e.percentage ?? 0;
      },
      size: 15,
      strokeWidth: 2
    })), Dn(c => {
      var l = e.isTrayAvailable ? !0 : void 0,
        u = e.isTrayAvailable ? "pointer" : "default";
      return l !== c.e && Bs(o, "data-clickable", c.e = l), u !== c.t && ((c.t = u) != null ? o.style.setProperty("cursor", u) : o.style.removeProperty("cursor")), c;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
var NZp = {
  altKey: !1,
  ctrlKey: !1,
  metaKey: !1,
  shiftKey: !1
};