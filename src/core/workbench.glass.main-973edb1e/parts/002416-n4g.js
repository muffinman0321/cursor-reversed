function n4g(t) {
  const e = as(),
    n = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    i = o => {
      if (t.hover) {
        t.hover.show(o);
        return;
      }
      if (!t.isTrayOpen) {
        if (t.isTrayAvailable) {
          n.showHover(o, "Show context usage");
          return;
        }
        t.percentage !== void 0 && n.showHover(o, t4g(t.percentage, t.tokensUsed, t.tokenLimit));
      }
    },
    r = () => {
      if (t.hover) {
        t.hover.hide();
        return;
      }
      n.hideHover();
    },
    s = o => {
      if (!t.isTrayAvailable) return;
      o.stopPropagation(), o.preventDefault(), r();
      const a = !t.isTrayOpen;
      t.onTrayToggle(), a && e.analyticsService.trackEvent("context_usage.tray_opened", {
        viewMode: "classic"
      });
    };
  return (() => {
    var o = i4g(),
      a = o.firstChild;
    return o.addEventListener("mouseleave", r), o.addEventListener("mouseenter", i), o.addEventListener("click", s), o.style.setProperty("height", "20px"), o.style.setProperty("align-items", "center"), o.style.setProperty("justify-content", "center"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "row"), je(o, Ie(Bt, {
      get when() {
        return t.showLabel;
      },
      get children() {
        var l = BFl();
        return l.style.setProperty("font-size", "12px"), l.style.setProperty("color", "var(--cursor-text-tertiary)"), je(l, (() => {
          var c = Kr(() => t.percentage === void 0);
          return () => c() ? "\u2014" : `${Number.isInteger(t.percentage) ? t.percentage : t.percentage.toFixed(0)}%`;
        })()), l;
      }
    }), a), a.style.setProperty("width", "20px"), a.style.setProperty("height", "20px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("padding-top", "1px"), a.style.setProperty("margin-left", "1px"), je(a, Ie(S30, {
      get percentage() {
        return t.percentage ?? 0;
      },
      size: 15,
      strokeWidth: 2
    })), Wn(l => {
      var c = t.isTrayAvailable ? !0 : void 0,
        u = t.isTrayAvailable ? "pointer" : "default";
      return c !== l.e && So(o, "data-clickable", l.e = c), u !== l.t && ((l.t = u) != null ? o.style.setProperty("cursor", u) : o.style.removeProperty("cursor")), l;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}