function JLS(e) {
  const t = xr(),
    [n] = Z$e(sYe, t.configurationService, yYs),
    i = He(() => {
      const g = n();
      return typeof g != "number" || !Number.isFinite(g) || g <= 0 ? yYs : Math.round(g);
    }),
    r = LPS(() => e.composerId, () => e.composerDataHandle),
    s = He(() => e.composerDataHandle ?? r()),
    o = Bk(t.composerStorageService.state),
    a = He(() => o()?.shouldShowComposerSkeleton ?? !1),
    [c, l] = $t("pending");
  sn(() => {
    const g = e.composerId;
    if (s()) {
      l("loaded");
      return;
    }
    l("pending"), t.composerDataService.getComposerHandleById(g).then(v => {
      e.composerId === g && l(dLS(v));
    });
  });
  const u = He(() => hLS({
      handle: s(),
      lookupState: c(),
      isReferenced: () => {
        const {
          allComposers: g,
          selectedComposerIds: f
        } = t.composerDataService.allComposersData;
        return g.some(v => v.composerId === e.composerId) || f.includes(e.composerId);
      }
    })),
    h = He(() => s() && !a());
  return _e(Dt, {
    get when() {
      return !u();
    },
    get fallback() {
      return (() => {
        var g = NLS(),
          f = g.firstChild,
          v = f.nextSibling;
        return g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), g.style.setProperty("justify-content", "center"), g.style.setProperty("height", "100%"), g.style.setProperty("width", "100%"), g.style.setProperty("opacity", "0.5"), g.style.setProperty("flex-direction", "column"), g.style.setProperty("gap", "8px"), v.style.setProperty("font-size", "12px"), g;
      })();
    },
    get children() {
      return _e(Dt, {
        get when() {
          return Wr(() => !!h())() ? s() : !1;
        },
        get fallback() {
          return _e(bra, {});
        },
        children: g => _e(eNS, Fk(e, {
          composerDataHandle: g,
          composerPaneMaxWidth: i,
          get composerHeader() {
            return e.composerHeader;
          }
        }))
      });
    }
  });
}