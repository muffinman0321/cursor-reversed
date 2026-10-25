Ie(Bt, {
                                  get when() {
                                    return h().shouldShowHistory || h().shouldShowHistoryEditor;
                                  },
                                  children: Er => {
                                    const [Go, Wi, Dn] = tye(),
                                      Oi = () => {
                                        Dn(), p({
                                          shouldShowHistory: !1,
                                          shouldShowHistoryEditor: !1
                                        });
                                      },
                                      or = () => {
                                        const Ea = h().shouldShowHistoryEditor ? i.composerViewsService.getEditorGroupForComposer(h().composerId)?.id : void 0,
                                          xo = hh => Array.from(i.window.document.querySelectorAll(hh)).filter($f => {
                                            if (!$f.isConnected) return !1;
                                            const $b = $f.getBoundingClientRect();
                                            if (!Number.isFinite($b.left) || !Number.isFinite($b.top) || $b.width <= 0 || $b.height <= 0) return !1;
                                            const Sl = i.window.getComputedStyle($f);
                                            return Sl.display !== "none" && Sl.visibility !== "hidden";
                                          }),
                                          va = h().shouldShowHistoryEditor ? (Ea !== void 0 ? xo(`[${THe}="${XGt}"][data-history-group-id="${String(Ea)}"]`)[0] : void 0) ?? xo(`[${THe}="${XGt}"][data-history-composer-id="${h().composerId}"]`)[0] : xo(`[${THe}="${Jne}"][data-history-surface="auxiliarybar-header"]`)[0];
                                        if (!va) return;
                                        const Ml = va.getBoundingClientRect(),
                                          sd = va.getAttribute("data-history-menu-alignment") === "left-edge-below";
                                        Wi({
                                          x: sd ? Ml.left : Ml.right + 3,
                                          y: sd ? Ml.bottom + 2 : Ml.bottom + 8
                                        });
                                      };
                                    jn(q_(kn, () => {
                                      or();
                                    })), tu(() => {
                                      or();
                                    });
                                    let ns = !0;
                                    return jn(() => {
                                      const Ea = h().shouldShowHistory || h().shouldShowHistoryEditor;
                                      ns && !Ea && Dn(), ns = Ea ?? !1;
                                    }), Ie(Bt, {
                                      get when() {
                                        return Go();
                                      },
                                      children: Ea => Ie(vTw, {
                                        get position() {
                                          return Ea();
                                        },
                                        get menuId() {
                                          return Hi();
                                        },
                                        closeHistoryMenu: () => Oi(),
                                        get sourceComposerId() {
                                          return Kr(() => !!h().shouldShowHistoryEditor)() ? h().composerId : void 0;
                                        }
                                      })
                                    });
                                  }
                                })