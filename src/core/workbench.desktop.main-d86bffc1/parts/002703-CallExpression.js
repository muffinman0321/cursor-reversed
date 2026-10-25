_e(Dt, {
                                  get when() {
                                    return p().shouldShowHistory || p().shouldShowHistoryEditor;
                                  },
                                  children: er => {
                                    const [po, fi, cn] = yae(),
                                      Xi = () => {
                                        cn(), g({
                                          shouldShowHistory: !1,
                                          shouldShowHistoryEditor: !1
                                        });
                                      },
                                      Yi = () => {
                                        const qc = p().shouldShowHistoryEditor ? i.composerViewsService.getEditorGroupForComposer(p().composerId)?.id : void 0,
                                          ca = lm => Array.from(i.window.document.querySelectorAll(lm)).filter(lk => {
                                            if (!lk.isConnected) return !1;
                                            const qB = lk.getBoundingClientRect();
                                            if (!Number.isFinite(qB.left) || !Number.isFinite(qB.top) || qB.width <= 0 || qB.height <= 0) return !1;
                                            const TP = i.window.getComputedStyle(lk);
                                            return TP.display !== "none" && TP.visibility !== "hidden";
                                          }),
                                          Ma = p().shouldShowHistoryEditor ? (qc !== void 0 ? ca(`[${VMe}="${zkt}"][data-history-group-id="${String(qc)}"]`)[0] : void 0) ?? ca(`[${VMe}="${zkt}"][data-history-composer-id="${p().composerId}"]`)[0] : ca(`[${VMe}="${xq}"][data-history-surface="auxiliarybar-header"]`)[0];
                                        if (!Ma) return;
                                        const Yl = Ma.getBoundingClientRect(),
                                          Ep = Ma.getAttribute("data-history-menu-alignment") === "left-edge-below";
                                        fi({
                                          x: Ep ? Yl.left : Yl.right + 3,
                                          y: Ep ? Yl.bottom + 2 : Yl.bottom + 8
                                        });
                                      };
                                    sn(xv(Ss, () => {
                                      Yi();
                                    })), il(() => {
                                      Yi();
                                    });
                                    let vs = !0;
                                    return sn(() => {
                                      const qc = p().shouldShowHistory || p().shouldShowHistoryEditor;
                                      vs && !qc && cn(), vs = qc ?? !1;
                                    }), _e(Dt, {
                                      get when() {
                                        return po();
                                      },
                                      children: qc => _e(PPS, {
                                        get position() {
                                          return qc();
                                        },
                                        get menuId() {
                                          return no();
                                        },
                                        closeHistoryMenu: () => Xi(),
                                        get sourceComposerId() {
                                          return Wr(() => !!p().shouldShowHistoryEditor)() ? p().composerId : void 0;
                                        }
                                      })
                                    });
                                  }
                                })