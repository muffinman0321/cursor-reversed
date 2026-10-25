var Er = BSv();
                                  Er.addEventListener("drop", Wi => {
                                    if (Wi.defaultPrevented || Wi.hardCodedStopper) {
                                      Tt();
                                      return;
                                    }
                                    if (Or()) {
                                      const or = !!Wi.target?.closest(".aislash-editor-input, .full-input-box"),
                                        ns = kye() || Y9e();
                                      if (!or || ns) {
                                        Tt();
                                        return;
                                      }
                                      Wi.stopImmediatePropagation();
                                      const Ea = pt?.querySelector(FQl);
                                      Ea ? Gt(Wi, Ea, !0) : (Tt(), Md.stop(Wi, !0));
                                      return;
                                    }
                                    const Dn = Tn();
                                    if (Dn) {
                                      Gt(Wi, Dn, In());
                                      return;
                                    }
                                    Tt();
                                  }), Er.addEventListener("dragleave", () => {
                                    clearTimeout(Et), Et = setTimeout(() => {
                                      It(!1);
                                    }, 50);
                                  }), Er.addEventListener("dragover", Wi => {
                                    const Oi = !!Wi.target?.closest(".aislash-editor-input, .full-input-box"),
                                      or = kye() || Y9e();
                                    Or() && (!Oi || or) || (Wi.preventDefault(), clearTimeout(Et), It(!0), Or() && Wi.stopPropagation());
                                  }), Er.addEventListener("dragenter", Wi => {
                                    const Oi = !!Wi.target?.closest(".aislash-editor-input, .full-input-box"),
                                      or = kye() || Y9e();
                                    Or() && (!Oi || or) || (Wi.preventDefault(), clearTimeout(Et), It(!0), Or() && Wi.stopPropagation());
                                  }), Er.addEventListener("click", () => {
                                    const Wi = al().document.activeElement;
                                    (!Wi || !pt?.contains(Wi)) && pt?.focus();
                                    const Dn = !!Wi && (Wi.closest(".aislash-editor-input") || Wi.closest(".composer-bar-input-buttons") || Wi.closest(".ui-prompt-input")),
                                      Oi = k(),
                                      or = Oi?.data.editingBubbleId,
                                      ns = Oi?.data.currentBubbleId;
                                    or !== ns && !Dn && Oi && Oi.setData("editingBubbleId", void 0);
                                  }), Er.addEventListener("blur", Wi => {
                                    const Dn = Wi.relatedTarget;
                                    pt && (!Dn || !pt.contains(Dn)) && i.composerViewsService.blur(_(), {
                                      restoreFocus: !1
                                    });
                                  }), Er.addEventListener("focusout", () => {
                                    xn(!1), f_.set(!1);
                                  }), Er.addEventListener("focusin", () => {
                                    xn(!0), f_.set(!0);
                                  }), Er.addEventListener("keydown", Wt);
                                  var Go = pt;