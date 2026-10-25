var er = KLS();
                                  er.addEventListener("drop", fi => {
                                    if (fi.defaultPrevented || fi.hardCodedStopper) {
                                      Ln();
                                      return;
                                    }
                                    if (Ro()) {
                                      const Yi = !!fi.target?.closest(".aislash-editor-input, .full-input-box"),
                                        vs = Jae() || UIe();
                                      if (!Yi || vs) {
                                        Ln();
                                        return;
                                      }
                                      fi.stopImmediatePropagation();
                                      const qc = ln?.querySelector(Nmm);
                                      qc ? Ni(fi, qc, !0) : (Ln(), Xc.stop(fi, !0));
                                      return;
                                    }
                                    const cn = Qr();
                                    if (cn) {
                                      Ni(fi, cn, Dr());
                                      return;
                                    }
                                    Ln();
                                  }), er.addEventListener("dragleave", () => {
                                    clearTimeout(Nn), Nn = setTimeout(() => {
                                      In(!1);
                                    }, 50);
                                  }), er.addEventListener("dragover", fi => {
                                    const Xi = !!fi.target?.closest(".aislash-editor-input, .full-input-box"),
                                      Yi = Jae() || UIe();
                                    Ro() && (!Xi || Yi) || (fi.preventDefault(), clearTimeout(Nn), In(!0), Ro() && fi.stopPropagation());
                                  }), er.addEventListener("dragenter", fi => {
                                    const Xi = !!fi.target?.closest(".aislash-editor-input, .full-input-box"),
                                      Yi = Jae() || UIe();
                                    Ro() && (!Xi || Yi) || (fi.preventDefault(), clearTimeout(Nn), In(!0), Ro() && fi.stopPropagation());
                                  }), er.addEventListener("click", () => {
                                    const fi = ua().document.activeElement;
                                    (!fi || !ln?.contains(fi)) && ln?.focus();
                                    const cn = !!fi && (fi.closest(".aislash-editor-input") || fi.closest(".composer-bar-input-buttons") || fi.closest(".ui-prompt-input")),
                                      Xi = x(),
                                      Yi = Xi?.data.editingBubbleId,
                                      vs = Xi?.data.currentBubbleId;
                                    Yi !== vs && !cn && Xi && Xi.setData("editingBubbleId", void 0);
                                  }), er.addEventListener("blur", fi => {
                                    const cn = fi.relatedTarget;
                                    ln && (!cn || !ln.contains(cn)) && i.composerViewsService.blur(b(), {
                                      restoreFocus: !1
                                    });
                                  }), er.addEventListener("focusout", () => {
                                    wr(!1), vO.set(!1);
                                  }), er.addEventListener("focusin", () => {
                                    wr(!0), vO.set(!0);
                                  }), er.addEventListener("keydown", Bn);
                                  var po = ln;