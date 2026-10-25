sn(() => {
    const ir = t.workbenchLayoutService.onDidChangePartVisibility(() => {
      const Hn = t.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar", rn);
      Fa && !Hn ? ne || ee(!0) : !Fa && Hn && ee(!1), Fa = Hn;
    });
    Rn(() => ir.dispose());
  }), sn(() => {
    it() && Be(!1);
  }), sn(() => {
    const ir = Hn => {
      if (!qe()) return;
      if (Hn.altKey && !Hn.ctrlKey && !Hn.shiftKey && !Hn.metaKey && (Hn.key === "ArrowLeft" && D() ? (Hn.preventDefault(), or()) : Hn.key === "ArrowRight" && O() && (Hn.preventDefault(), $n())), (Hn.metaKey || Hn.ctrlKey) && !Hn.shiftKey && !Hn.altKey) {
        const Ys = Hn.key.toLowerCase();
        Ys === "[" && D() ? (Hn.preventDefault(), or()) : Ys === "]" && O() ? (Hn.preventDefault(), $n()) : Ys === "d" && (Hn.preventDefault(), vi());
      }
    };
    document.addEventListener("keydown", ir), Rn(() => document.removeEventListener("keydown", ir));
  }), sn(() => {
    const ir = r.onNavigateRequest(Hn => {
      Hn.targetBrowserId && Hn.targetBrowserId !== i || An(Hn.url);
    });
    Rn(() => {
      ir.dispose();
    });
  }), sn(() => {
    const ir = Hn => {
      Hn.key === "Escape" && (q() || Y() || oe()) && (Hn.preventDefault(), Hn.stopPropagation(), sh());
    };
    document.addEventListener("keydown", ir), Rn(() => document.removeEventListener("keydown", ir));
  }), sn(xv(o, () => {
    const ir = s();
    if (!ir) return;
    const Hn = ir.onIpcMessage(async Br => {
      const {
        channel: Ys,
        args: Xo
      } = Br;
      if (Ys === "keyboard-shortcut") {
        const as = Xo[0];
        as.shortcut === "focus-url-bar" ? t.backgroundComposerService.showWindowForBcId({
          bcId: "root"
        }).then(() => {
          Ge(!0), setTimeout(() => {
            pn?.focus(), pn?.select();
          }, 50);
        }).catch(Kl => {
          t.composerLogService.error("[BrowserEditor] Failed to show root window:", Kl);
        }) : as.shortcut === "reload-page" ? (Nn(), s()?.reloadIgnoringCache()) : as.shortcut === "focus-composer" ? t.commandService.executeCommand("composer.focusComposer") : as.shortcut === "navigate-back" ? or() : as.shortcut === "navigate-forward" ? $n() : as.shortcut === "open-devtools" ? s()?.toggleDevTools() : as.shortcut === "zoom-in" ? Ss() : as.shortcut === "zoom-out" ? la() : as.shortcut === "zoom-reset" ? xn() : as.shortcut === "undo" ? Y() || s()?.undo() : as.shortcut === "redo" ? Y() || s()?.redo() : as.shortcut === "new-browser-tab" ? t.commandService.executeCommand("workbench.action.newBrowserTab", {
          sourceBrowserId: i
        }) : as.shortcut === "toggle-bookmark" && vi();
      } else if (Ys === "browser-error-action") {
        const as = s()?.getURL();
        if (!(Ot() || !as || K$e(as))) return;
        const Ns = Xo[0];
        if (!Ns || typeof Ns != "object" || !("action" in Ns) || typeof Ns.action != "string") return;
        if (Ns.action === "reload") Tt(null), Nn(), s()?.reload();else if (Ns.action === "restart") {
          Tt(null), Nn();
          const go = s();
          if (go) {
            const va = y() || go.getURL();
            try {
              await go.destroyBrowserView(), await go.createBrowserView();
              const Ic = Ln();
              if (Ic) {
                await go.attachToContainer(Ic);
                const qh = n.getHeadlessContainer(i);
                qh && (qh.remove(), n.setHeadlessContainer(i, void 0)), go.setPaneVisible(!0);
              }
              va ? (go.updateTabState({
                url: va,
                loadError: void 0,
                loadErrorDetails: void 0,
                loadErrorKind: void 0,
                isLoading: !0
              }), go.navigate(va)) : go.updateTabState({
                url: "",
                loadError: void 0,
                loadErrorDetails: void 0,
                loadErrorKind: void 0,
                isLoading: !1
              });
            } catch (Ic) {
              t.composerLogService.error("[BrowserEditor] Failed to restart browser view:", Ic), t.notificationService.error("Failed to restart browser view"), go.reload();
            }
          }
        } else if (Ns.action === "copy-details") {
          const go = Wt();
          go && t.clipboardService.writeText(go).catch(va => {
            t.composerLogService.error("[BrowserEditor] Failed to copy error details:", va);
          });
        }
      } else if (Ys === "devtools-opened") pe(!0);else if (Ys === "devtools-closed") pe(!1);else if (Ys === "element-selected") {
        const as = Xo[0],
          Kl = as.keepSelectionActive === !0;
        K(as);
        try {
          t.analyticsService.trackEvent("browser.elementSelected");
        } catch {}
        if (Y()) {
          as.isAutoSelected || Er(as, as.shiftKey === !0);
          return;
        }
        const Ns = t.composerDataService.selectedComposerId,
          go = t.composerDataService.resolveComposerIdToSelected(Ns) || Ns;
        if (go) {
          const va = as.tagName.toLowerCase(),
            Ic = {
              id: as.id,
              className: as.className,
              attributes: as.attributes,
              styles: as.styles,
              rect: as.rect,
              reactComponent: as.reactComponent,
              uniqueId: as.uniqueId
            };
          try {
            const qh = t.composerDataService.getComposerDataIfLoaded(go);
            if (qh) {
              const Nl = zn(),
                ml = zn();
              let au = "";
              if (as.reactComponent?.name) au = as.reactComponent.name;else if (as.id) au = `#${as.id}`;else if (as.className) au = `.${as.className.split(" ")[0]}`;else {
                const Zf = as.path.split(" > ");
                au = Zf[Zf.length - 1] || "";
              }
              const Hl = as.reactComponent?.name ? `<${as.reactComponent.name}>` : `<${va}> ${au}`.trim(),
                Vu = new Set(),
                cp = (as.attributes || []).map(Zf => ({
                  name: Zf.name,
                  value: Zf.value
                }));
              as.id && !cp.some(Zf => Zf.name === "id") && cp.push({
                name: "id",
                value: as.id
              }), as.className && !cp.some(Zf => Zf.name === "class") && cp.push({
                name: "class",
                value: as.className
              });
              const Eu = [];
              for (const Zf of cp) {
                const u_ = Zf.name?.toString() ?? "";
                if (!u_ || Vu.has(u_)) continue;
                Vu.add(u_);
                let Wv = (Zf.value ?? "").toString();
                Wv = Wv.replace(/\s+/g, " ").trim(), Wv.length > 200 && (Wv = Wv.slice(0, 200) + "\u2026"), Wv = Wv.replace(/"/g, '\\"'), Eu.push(`${u_}="${Wv}"`);
              }
              const Bp = Eu.length > 0 ? `<${va} ${Eu.join(" ")}>` : `<${va}>`;
              let Sv = (as.innerText ?? "").toString();
              Sv = Sv.replace(/\s+/g, " ").trim(), Sv.length > 500 && (Sv = Sv.slice(0, 500) + "\u2026");
              const MT = `</${va}>`;
              let cm = `${Bp}${Sv}${MT}`;
              if (as.reactComponent?.name) {
                const Zf = as.reactComponent.props ? Object.entries(as.reactComponent.props).map(([Wv, y_]) => y_ == null ? `${Wv}={null}` : typeof y_ == "string" ? `${Wv}="${y_}"` : typeof y_ == "number" || typeof y_ == "boolean" ? `${Wv}={${y_}}` : `${Wv}={${y_}}`).join(" ") : "";
                cm = `<${as.reactComponent.name}${Zf ? " " + Zf : ""}>${Sv}</${as.reactComponent.name}>` + `
` + cm;
              }
              const Aw = {
                  uiElementData: {
                    element: as.reactComponent?.name || va,
                    xpath: as.path,
                    textContent: as.innerText || "",
                    extra: JSON.stringify(Ic),
                    component: as.reactComponent?.name || "",
                    componentPropsJson: as.reactComponent?.props ? JSON.stringify(as.reactComponent.props) : ""
                  }
                },
                bE = {
                  display: Hl,
                  mentionName: cm,
                  typeaheadType: "ui-element",
                  uuid: Nl,
                  storedKey: ml,
                  metadata: Aw
                },
                nS = t.composerDataService.getHandleIfLoaded(go);
              if (!nS) return;
              const iS = qh.richText,
                Xf = ETe(iS, [bE]),
                ok = (qh.text || "") + " " + cm + " ";
              t.composerDataService.updateComposerData(nS, {
                richText: Xf,
                text: ok
              }), t.composerEventService.fireShouldForceText({
                composerId: go,
                bubbleId: void 0
              });
            }
          } catch (qh) {
            t.composerLogService.error("[BrowserEditorContent] Error adding context or mention:", qh);
          }
        }
        Kl || (z(!1), h({
          type: "disable-element-selection"
        }), t.commandService.executeCommand("composer.focusComposer"));
      } else if (Br.channel === "element-selection-complete") sh();else if (Br.channel === "element-updated") {
        const as = Br.args[0],
          Kl = X(),
          go = (Kl?.path === as.path || Kl?.tagName === as.tagName && Kl?.id === as.id && Kl?.className === as.className) && Kl ? {
            ...as,
            uniqueId: as.uniqueId ?? Kl.uniqueId,
            cssVariables: as.cssVariables ?? Kl.cssVariables,
            reactComponent: as.reactComponent ?? Kl.reactComponent,
            availableFonts: as.availableFonts ?? Kl.availableFonts
          } : as;
        K(go), as.keepSelectionActive && !q() && (z(!0), h({
          type: "enable-element-selection",
          selectionType: "composer-chat"
        }));
      } else if (Ys === "area-screenshot-selected") {
        const as = Xo[0];
        if (!as?.bounds || as.bounds.width < 5 || as.bounds.height < 5) return;
        Mh({
          skipBrowserMessage: !0
        });
        const Kl = !0;
        t.commandService.executeCommand("cursor.browserAutomation.internal.captureScreenshot", p(), {
          screenshotType: "element",
          bounds: as.bounds
        }).then(async Ns => {
          if (Ns && Ns.dataUrl) await qo(Ns.dataUrl, as.bounds.width, as.bounds.height), Kl && t.commandService.executeCommand("composer.focusComposer");else throw new Error("Invalid screenshot response");
        }).catch(Ns => {
          t.composerLogService.error("[BrowserEditor] Failed to capture screenshot:", Ns), t.notificationService.error("Failed to capture screenshot: " + Ns.message);
        });
      } else if (Ys === "focus-composer-input") {
        const as = Xo[0];
        so(as.initialChar);
      } else if (Ys === "element-deselected") {
        const as = Xo[0];
        K(null), as?.keepSelectionActive || (z(!1), Z(!1));
      } else if (Ys === "update-target-url") {
        const as = Xo[0];
        h({
          type: "update-target-url",
          url: as.url
        });
      }
    });
    Rn(() => {
      Hn.dispose();
    });
  }, {
    defer: !1
  }));
  const ta = ir => {
      const Hn = y();
      if (Hn) {
        const Br = E9o(Hn);
        Br && r.saveHostZoomLevel(Br, ir);
      }
    },
    Ss = () => {
      const ir = s();
      if (!ir) return;
      const Hn = Fep(_c()),
        Br = Plr(Hn);
      ir.setZoomLevel(Br), ta(Br);
    },
    la = () => {
      const ir = s();
      if (!ir) return;
      const Hn = Bep(_c()),
        Br = Plr(Hn);
      ir.setZoomLevel(Br), ta(Br);
    },
    xn = () => {
      const ir = s();
      ir && (ir.resetZoom(), ta(0));
    },
    An = async ir => {
      if (!ir) return;
      (q() || Y() || oe()) && sh(), K$e(ir) || (ir = sj_(ir));
      const Hn = K$e(ir) ? "" : ir;
      w(Hn), x(Hn), B(!K$e(ir)), Tt(null), K(null);
      const Br = n.getView(i);
      Br?.updateTabState({
        url: Hn,
        loadError: void 0,
        loadErrorDetails: void 0,
        loadErrorKind: void 0,
        isLoading: !0
      });
      try {
        await new Promise(as => setTimeout(as, 100));
        const Ys = Ln();
        if (!Ys) throw new Error("Container element not available");
        try {
          (await Br?.getWebContentsId()) || (await Br?.createBrowserView());
        } catch (as) {
          t.composerLogService.debug("[BrowserEditor] Failed to check webContentsId:", as);
        }
        await Br?.attachToContainer(Ys);
        const Xo = n.getHeadlessContainer(i);
        Xo && (Xo.remove(), n.setHeadlessContainer(i, void 0)), Br?.setPaneVisible(!0), Br?.navigate(ir);
      } catch (Ys) {
        const Xo = Ys instanceof Error ? Ys.message : String(Ys);
        if (t.composerLogService.error("[BrowserEditor] Navigation error:", Xo), Xo.includes("ERR_ABORTED") || Xo.includes("(-3)")) {
          t.composerLogService.info("[BrowserEditor] Navigation aborted (new navigation started), ignoring error");
          return;
        }
        Br?.updateTabState({
          loadError: Xo,
          loadErrorKind: void 0,
          isLoading: !1
        });
      }
    },
    Jn = () => {
      const ir = E();
      Ge(!1), ir && An(ir);
    },
    or = async () => {
      const ir = s();
      if (!ir) return;
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "back"
        });
      } catch {}
      (await ir.goBack()) && (L(ir.canGoBack()), F(ir.canGoForward()));
    },
    $n = async () => {
      const ir = s();
      if (!ir) return;
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "forward"
        });
      } catch {}
      (await ir.goForward()) && (L(ir.canGoBack()), F(ir.canGoForward()));
    };
  sn(() => {
    const ir = y(),
      Hn = r.isBookmarked(ir);
    an(Hn);
  }), sn(() => {
    const ir = () => {
        const Ns = r.getBookmarks();
        tn(Ns), an(r.isBookmarked(yr(y)));
      },
      Hn = r.onDidAddBookmark(ir),
      Br = r.onDidRemoveBookmark(ir),
      Ys = r.onDidReorderBookmarks(Ns => {
        tn(Ns);
      }),
      Xo = n.onDidRequestFocusUrlBar(Ns => {
        Ns === i && (Ge(!0), setTimeout(() => {
          pn?.focus(), pn?.select();
        }, 0));
      }),
      as = r.onDidChangeHistory(() => {
        Je(r.getHistory());
      }),
      Kl = r.onDidChangeBookmarkBar(ir);
    Rn(() => {
      Hn.dispose(), Br.dispose(), Ys.dispose(), Xo.dispose(), as.dispose(), Kl.dispose();
    });
  });
  const vi = () => {
      if (e.transient) return;
      const ir = y(),
        Hn = es() || ir;
      if (ln()) r.removeBookmark(ir);else {
        const as = `https://www.google.com/s2/favicons?domain=${atp(ir).domain}&sz=64`,
          Kl = Llr(ir, es(), c());
        r.addBookmark(ir, Hn, as, Kl);
      }
    },
    no = (ir, Hn) => {
      ir.metaKey || ir.ctrlKey ? (ir.preventDefault(), Ke(Hn.url, {
        background: !0
      })) : An(Hn.url);
    },
    oo = (ir, Hn) => {
      ir.button === 1 && (ir.preventDefault(), ir.stopPropagation(), Ke(Hn.url, {
        background: !0
      }));
    },
    jo = (ir, Hn) => {
      ir.preventDefault(), ir.stopPropagation();
      const Br = [];
      Br.push(new dr("bookmark.rename", "Rename Bookmark", void 0, !0, async () => {
        const Ys = Hn.customName || Llr(Hn.url, Hn.title, c()),
          Xo = await t.quickInputService.input({
            prompt: "Enter new bookmark name",
            value: Ys,
            validateInput: async as => !as || as.trim().length === 0 ? "Bookmark name cannot be empty" : null
          });
        Xo && Xo.trim().length > 0 && r.renameBookmark(Hn.url, Xo.trim());
      })), Br.push(new Jc()), Br.push(new dr("bookmark.remove", "Remove Bookmark", void 0, !0, async () => {
        r.removeBookmark(Hn.url);
      })), t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ir.clientX,
          y: ir.clientY
        }),
        getActions: () => Br
      });
    },
    qs = () => {
      Qr !== null && (cancelAnimationFrame(Qr), Qr = null);
    },
    Ba = ir => {
      if (!Dr || !si) return;
      const Hn = Dr.getBoundingClientRect(),
        Br = 50,
        Ys = 10;
      let Xo = 0;
      if (ir < Hn.left + Br) {
        const as = Hn.left + Br - ir;
        Xo = -Math.min(as * .2, Ys);
      } else if (ir > Hn.right - Br) {
        const as = ir - (Hn.right - Br);
        Xo = Math.min(as * .2, Ys);
      }
      if (Xo !== 0) {
        const as = si.getCurrentScrollPosition();
        si.setScrollPositionNow({
          scrollLeft: as.scrollLeft + Xo
        }), Qr = requestAnimationFrame(() => Ba(ir));
      } else qs();
    },
    Fc = () => {
      Pr !== null && (clearTimeout(Pr), Pr = null);
    },
    iu = (ir, Hn) => {
      Fc();
      const Br = ir.currentTarget;
      Pr = window.setTimeout(() => {
        const Ys = Hn.customName || Llr(Hn.url, Hn.title, c()),
          Xo = (() => {
            var as = ctp(),
              Kl = as.firstChild,
              Ns = Kl.firstChild,
              go = Ns.nextSibling,
              va = Kl.nextSibling;
            return as.style.setProperty("white-space", "nowrap"), Ns.addEventListener("error", Ic => {
              Ic.currentTarget.style.display = "none";
            }), Ns.style.setProperty("object-fit", "contain"), Fe(go, Ys), Fe(va, () => Hn.url), Dn(() => Bs(Ns, "src", Hn.favicon)), as;
          })();
        om({
          target: Br,
          content: Xo,
          width: "auto"
        });
      }, 500);
    },
    gh = () => {
      Fc(), am();
    },
    Kp = (ir, Hn) => {
      if (Fc(), am(), Qn(Hn), _r(!0), ir.dataTransfer) {
        ir.dataTransfer.effectAllowed = "move";
        const Br = Xt()[Hn];
        Br && ir.dataTransfer.setData("text/plain", Br.url);
      }
    },
    na = (ir, Hn) => {
      ir.preventDefault();
      const Br = Hi();
      if (Br === null) return;
      const Xo = ir.currentTarget.getBoundingClientRect(),
        as = Xo.left + Xo.width / 2,
        Kl = ir.clientX;
      let Ns;
      Kl < as ? Ns = Hn : Ns = Hn + 1, Ns === Br || Ns === Br + 1 ? Ti(null) : Ti(Ns), ir.dataTransfer && (ir.dataTransfer.dropEffect = "move"), qs(), Qr = requestAnimationFrame(() => Ba(ir.clientX));
    },
    Zc = ir => {
      ir.preventDefault();
    },
    pl = ir => {
      const Hn = ir.relatedTarget;
      (!Hn || !Dr?.contains(Hn)) && Ti(null);
    },
    ia = ir => {
      ir.preventDefault(), qs();
      const Hn = Hi(),
        Br = Bn();
      if (Hn === null || Br === null) return;
      const Xo = [...Xt()],
        [as] = Xo.splice(Hn, 1),
        Kl = Br > Hn ? Br - 1 : Br;
      Xo.splice(Kl, 0, as), r.reorderBookmarks(Xo);
    },
    Ll = () => {
      qs(), Qn(null), Ti(null), _r(!1), am();
    },
    {
      showMenuHover: om,
      hideMenuHover: am,
      MenuHoverPortal: Ro
    } = xlr({
      position: Al.BELOW,
      anchorAlignment: "start",
      offsetY: 4
    }),
    zl = ir => {
      u(`window.__cursorAreaScreenshotCommand?.(${JSON.stringify({
        type: ir
      })})`).catch(Hn => {
        t.composerLogService.error(`[BrowserEditor] Failed to ${ir === "start-area-screenshot" ? "start" : "stop"} area screenshot mode:`, Hn);
      });
    };
  async function th() {
    if (oe()) {
      zl("start-area-screenshot");
      return;
    }
    q() && Y() && (await h({
      type: "enable-element-selection",
      selectionType: "composer-chat"
    }));
  }
  const Mh = ir => {
      oe() && (ce(!1), !ir?.skipBrowserMessage && zl("stop-area-screenshot"));
    },
    sh = () => {
      Mh(), z(!1), Z(!1), K(null), h({
        type: "disable-element-selection"
      });
    },
    Xv = () => {
      oe() || (sh(), ce(!0), zl("start-area-screenshot"));
    },
    Ha = () => {
      if (Mh(), Y()) {
        Z(!1), z(!1), h({
          type: "disable-element-selection"
        });
        return;
      }
      Z(!0), z(!0);
      try {
        t.analyticsService.trackEvent("browser.selectElementClick");
      } catch {}
      h({
        type: "enable-element-selection",
        selectionType: "composer-chat"
      });
    },
    ch = () => {
      oe() ? Mh() : Xv();
    },
    tp = async () => {
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "screenshot"
        });
      } catch {}
      try {
        const ir = await t.commandService.executeCommand("cursor.browserAutomation.internal.captureScreenshot", p(), {
          screenshotType: "viewport"
        });
        if (ir && ir.dataUrl) {
          const Hn = Ln();
          if (Hn) {
            const Br = Hn.getBoundingClientRect();
            await qo(ir.dataUrl, Br.width, Br.height), t.commandService.executeCommand("composer.focusComposer");
          }
        } else throw new Error("Invalid screenshot response");
      } catch (ir) {
        t.composerLogService.error("[BrowserEditor] Failed to capture screenshot:", ir), t.notificationService.error("Failed to capture screenshot: " + (ir instanceof Error ? ir.message : String(ir)));
      }
    },
    J_ = async () => {
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "clear_cookies"
        });
      } catch {}
      await s()?.clearCookies(), t.notificationService.info("Cookies cleared");
    },
    sk = async () => {
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "clear_cache"
        });
      } catch {}
      await s()?.clearCache(), t.notificationService.info("Cache cleared");
    },
    ex = async () => {
      await s()?.clearAcceptedCertificates(), t.notificationService.info("Accepted certificates cleared");
    };
  sn(() => {
    const ir = Ln();
    if (!ir) return;
    const Hn = setTimeout(() => {
      const Br = ir.getBoundingClientRect();
      Br.width > 0 && Br.height > 0 && window.dispatchEvent(new Event("resize"));
    }, 100);
    Rn(() => clearTimeout(Hn));
  });