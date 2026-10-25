jn(() => {
    const Fi = e.workbenchLayoutService.onDidChangePartVisibility(() => {
      const Kn = e.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar", Ut);
      An && !Kn ? ee || X(!0) : !An && Kn && X(!1), An = Kn;
    });
    Zn(() => Fi.dispose());
  }), jn(() => {
    Ee() && Ce(!1);
  }), jn(() => {
    const Fi = Kn => {
      if (!ge()) return;
      if (Kn.altKey && !Kn.ctrlKey && !Kn.shiftKey && !Kn.metaKey && (Kn.key === "ArrowLeft" && I() ? (Kn.preventDefault(), Hn()) : Kn.key === "ArrowRight" && P() && (Kn.preventDefault(), Rn())), (Kn.metaKey || Kn.ctrlKey) && !Kn.shiftKey && !Kn.altKey) {
        const Gr = Kn.key.toLowerCase();
        Gr === "[" && I() ? (Kn.preventDefault(), Hn()) : Gr === "]" && P() ? (Kn.preventDefault(), Rn()) : Gr === "d" && (Kn.preventDefault(), Bn());
      }
    };
    document.addEventListener("keydown", Fi), Zn(() => document.removeEventListener("keydown", Fi));
  }), jn(() => {
    const Fi = r.onNavigateRequest(Kn => {
      Kn.targetBrowserId && Kn.targetBrowserId !== i || Xt(Kn.url);
    });
    Zn(() => {
      Fi.dispose();
    });
  }), jn(() => {
    const Fi = Kn => {
      Kn.key === "Escape" && ($() || W() || te()) && (Kn.preventDefault(), Kn.stopPropagation(), Jo());
    };
    document.addEventListener("keydown", Fi), Zn(() => document.removeEventListener("keydown", Fi));
  }), jn(q_(o, () => {
    const Fi = s();
    if (!Fi) return;
    const Kn = Fi.onIpcMessage(async dr => {
      const {
        channel: Gr,
        args: es
      } = dr;
      if (Gr === "keyboard-shortcut") {
        const Si = es[0];
        Si.shortcut === "focus-url-bar" ? e.backgroundComposerService.showWindowForBcId({
          bcId: "root"
        }).then(() => {
          ye(!0), setTimeout(() => {
            bt?.focus(), bt?.select();
          }, 50);
        }).catch(Bs => {
          e.composerLogService.error("[BrowserEditor] Failed to show root window:", Bs);
        }) : Si.shortcut === "reload-page" ? (Et(), s()?.reloadIgnoringCache()) : Si.shortcut === "focus-composer" ? e.commandService.executeCommand("composer.focusComposer") : Si.shortcut === "navigate-back" ? Hn() : Si.shortcut === "navigate-forward" ? Rn() : Si.shortcut === "open-devtools" ? s()?.toggleDevTools() : Si.shortcut === "zoom-in" ? kn() : Si.shortcut === "zoom-out" ? Di() : Si.shortcut === "zoom-reset" ? on() : Si.shortcut === "undo" ? W() || s()?.undo() : Si.shortcut === "redo" ? W() || s()?.redo() : Si.shortcut === "new-browser-tab" ? e.commandService.executeCommand("workbench.action.newBrowserTab", {
          sourceBrowserId: i
        }) : Si.shortcut === "toggle-bookmark" && Bn();
      } else if (Gr === "browser-error-action") {
        const Si = s()?.getURL();
        if (!(Je() || !Si || Jlt(Si))) return;
        const Cr = es[0];
        if (!Cr || typeof Cr != "object" || !("action" in Cr) || typeof Cr.action != "string") return;
        if (Cr.action === "reload") it(null), Et(), s()?.reload();else if (Cr.action === "restart") {
          it(null), Et();
          const Hr = s();
          if (Hr) {
            const Us = b() || Hr.getURL();
            try {
              await Hr.destroyBrowserView(), await Hr.createBrowserView();
              const _o = Tt();
              if (_o) {
                await Hr.attachToContainer(_o);
                const Li = n.getHeadlessContainer(i);
                Li && (Li.remove(), n.setHeadlessContainer(i, void 0)), Hr.setPaneVisible(!0);
              }
              Us ? (Hr.updateTabState({
                url: Us,
                loadError: void 0,
                loadErrorDetails: void 0,
                loadErrorKind: void 0,
                isLoading: !0
              }), Hr.navigate(Us)) : Hr.updateTabState({
                url: "",
                loadError: void 0,
                loadErrorDetails: void 0,
                loadErrorKind: void 0,
                isLoading: !1
              });
            } catch (_o) {
              e.composerLogService.error("[BrowserEditor] Failed to restart browser view:", _o), e.notificationService.error("Failed to restart browser view"), Hr.reload();
            }
          }
        } else if (Cr.action === "copy-details") {
          const Hr = rt();
          Hr && e.clipboardService.writeText(Hr).catch(Us => {
            e.composerLogService.error("[BrowserEditor] Failed to copy error details:", Us);
          });
        }
      } else if (Gr === "devtools-opened") le(!0);else if (Gr === "devtools-closed") le(!1);else if (Gr === "element-selected") {
        const Si = es[0],
          Bs = Si.keepSelectionActive === !0;
        G(Si);
        try {
          e.analyticsService.trackEvent("browser.elementSelected");
        } catch {}
        if (W()) {
          Si.isAutoSelected || Vn(Si, Si.shiftKey === !0);
          return;
        }
        const Cr = e.composerDataService.selectedComposerId,
          Hr = e.composerDataService.resolveComposerIdToSelected(Cr) || Cr;
        if (Hr) {
          const Us = Si.tagName.toLowerCase(),
            _o = {
              id: Si.id,
              className: Si.className,
              attributes: Si.attributes,
              styles: Si.styles,
              rect: Si.rect,
              reactComponent: Si.reactComponent,
              uniqueId: Si.uniqueId
            };
          try {
            const Li = e.composerDataService.getComposerDataIfLoaded(Hr);
            if (Li) {
              const cr = xi(),
                ar = xi();
              let Ki = "";
              if (Si.reactComponent?.name) Ki = Si.reactComponent.name;else if (Si.id) Ki = `#${Si.id}`;else if (Si.className) Ki = `.${Si.className.split(" ")[0]}`;else {
                const dd = Si.path.split(" > ");
                Ki = dd[dd.length - 1] || "";
              }
              const _s = Si.reactComponent?.name ? `<${Si.reactComponent.name}>` : `<${Us}> ${Ki}`.trim(),
                Hs = new Set(),
                Is = (Si.attributes || []).map(dd => ({
                  name: dd.name,
                  value: dd.value
                }));
              Si.id && !Is.some(dd => dd.name === "id") && Is.push({
                name: "id",
                value: Si.id
              }), Si.className && !Is.some(dd => dd.name === "class") && Is.push({
                name: "class",
                value: Si.className
              });
              const Ls = [];
              for (const dd of Is) {
                const wd = dd.name?.toString() ?? "";
                if (!wd || Hs.has(wd)) continue;
                Hs.add(wd);
                let Zd = (dd.value ?? "").toString();
                Zd = Zd.replace(/\s+/g, " ").trim(), Zd.length > 200 && (Zd = Zd.slice(0, 200) + "\u2026"), Zd = Zd.replace(/"/g, '\\"'), Ls.push(`${wd}="${Zd}"`);
              }
              const xa = Ls.length > 0 ? `<${Us} ${Ls.join(" ")}>` : `<${Us}>`;
              let pa = (Si.innerText ?? "").toString();
              pa = pa.replace(/\s+/g, " ").trim(), pa.length > 500 && (pa = pa.slice(0, 500) + "\u2026");
              const yl = `</${Us}>`;
              let fr = `${xa}${pa}${yl}`;
              if (Si.reactComponent?.name) {
                const dd = Si.reactComponent.props ? Object.entries(Si.reactComponent.props).map(([Zd, $h]) => $h == null ? `${Zd}={null}` : typeof $h == "string" ? `${Zd}="${$h}"` : typeof $h == "number" || typeof $h == "boolean" ? `${Zd}={${$h}}` : `${Zd}={${$h}}`).join(" ") : "";
                fr = `<${Si.reactComponent.name}${dd ? " " + dd : ""}>${pa}</${Si.reactComponent.name}>` + `
` + fr;
              }
              const Qa = {
                  uiElementData: {
                    element: Si.reactComponent?.name || Us,
                    xpath: Si.path,
                    textContent: Si.innerText || "",
                    extra: JSON.stringify(_o),
                    component: Si.reactComponent?.name || "",
                    componentPropsJson: Si.reactComponent?.props ? JSON.stringify(Si.reactComponent.props) : ""
                  }
                },
                mc = {
                  display: _s,
                  mentionName: fr,
                  typeaheadType: "ui-element",
                  uuid: cr,
                  storedKey: ar,
                  metadata: Qa
                },
                Fc = e.composerDataService.getHandleIfLoaded(Hr);
              if (!Fc) return;
              const ac = Li.richText,
                Bu = WFe(ac, [mc]),
                Qd = (Li.text || "") + " " + fr + " ";
              e.composerDataService.updateComposerData(Fc, {
                richText: Bu,
                text: Qd
              }), e.composerEventService.fireShouldForceText({
                composerId: Hr,
                bubbleId: void 0
              });
            }
          } catch (Li) {
            e.composerLogService.error("[BrowserEditorContent] Error adding context or mention:", Li);
          }
        }
        Bs || (H(!1), d({
          type: "disable-element-selection"
        }), e.commandService.executeCommand("composer.focusComposer"));
      } else if (dr.channel === "element-selection-complete") Jo();else if (dr.channel === "element-updated") {
        const Si = dr.args[0],
          Bs = K(),
          Hr = (Bs?.path === Si.path || Bs?.tagName === Si.tagName && Bs?.id === Si.id && Bs?.className === Si.className) && Bs ? {
            ...Si,
            uniqueId: Si.uniqueId ?? Bs.uniqueId,
            cssVariables: Si.cssVariables ?? Bs.cssVariables,
            reactComponent: Si.reactComponent ?? Bs.reactComponent,
            availableFonts: Si.availableFonts ?? Bs.availableFonts
          } : Si;
        G(Hr), Si.keepSelectionActive && !$() && (H(!0), d({
          type: "enable-element-selection",
          selectionType: "composer-chat"
        }));
      } else if (Gr === "area-screenshot-selected") {
        const Si = es[0];
        if (!Si?.bounds || Si.bounds.width < 5 || Si.bounds.height < 5) return;
        ha({
          skipBrowserMessage: !0
        });
        const Bs = !0;
        e.commandService.executeCommand("cursor.browserAutomation.internal.captureScreenshot", h(), {
          screenshotType: "element",
          bounds: Si.bounds
        }).then(async Cr => {
          if (Cr && Cr.dataUrl) await Pn(Cr.dataUrl, Si.bounds.width, Si.bounds.height), Bs && e.commandService.executeCommand("composer.focusComposer");else throw new Error("Invalid screenshot response");
        }).catch(Cr => {
          e.composerLogService.error("[BrowserEditor] Failed to capture screenshot:", Cr), e.notificationService.error("Failed to capture screenshot: " + Cr.message);
        });
      } else if (Gr === "focus-composer-input") {
        const Si = es[0];
        Ti(Si.initialChar);
      } else if (Gr === "element-deselected") {
        const Si = es[0];
        G(null), Si?.keepSelectionActive || (H(!1), z(!1));
      } else if (Gr === "update-target-url") {
        const Si = es[0];
        d({
          type: "update-target-url",
          url: Si.url
        });
      }
    });
    Zn(() => {
      Kn.dispose();
    });
  }, {
    defer: !1
  }));
  const zn = Fi => {
      const Kn = b();
      if (Kn) {
        const dr = sEl(Kn);
        dr && r.saveHostZoomLevel(dr, Fi);
      }
    },
    kn = () => {
      const Fi = s();
      if (!Fi) return;
      const Kn = FKf(Mi()),
        dr = Uvs(Kn);
      Fi.setZoomLevel(dr), zn(dr);
    },
    Di = () => {
      const Fi = s();
      if (!Fi) return;
      const Kn = BKf(Mi()),
        dr = Uvs(Kn);
      Fi.setZoomLevel(dr), zn(dr);
    },
    on = () => {
      const Fi = s();
      Fi && (Fi.resetZoom(), zn(0));
    },
    Xt = async Fi => {
      if (!Fi) return;
      ($() || W() || te()) && Jo(), Jlt(Fi) || (Fi = yMi(Fi));
      const Kn = Jlt(Fi) ? "" : Fi;
      y(Kn), k(Kn), O(!Jlt(Fi)), it(null), G(null);
      const dr = n.getView(i);
      dr?.updateTabState({
        url: Kn,
        loadError: void 0,
        loadErrorDetails: void 0,
        loadErrorKind: void 0,
        isLoading: !0
      });
      try {
        await new Promise(Si => setTimeout(Si, 100));
        const Gr = Tt();
        if (!Gr) throw new Error("Container element not available");
        try {
          (await dr?.getWebContentsId()) || (await dr?.createBrowserView());
        } catch (Si) {
          e.composerLogService.debug("[BrowserEditor] Failed to check webContentsId:", Si);
        }
        await dr?.attachToContainer(Gr);
        const es = n.getHeadlessContainer(i);
        es && (es.remove(), n.setHeadlessContainer(i, void 0)), dr?.setPaneVisible(!0), dr?.navigate(Fi);
      } catch (Gr) {
        const es = Gr instanceof Error ? Gr.message : String(Gr);
        if (e.composerLogService.error("[BrowserEditor] Navigation error:", es), es.includes("ERR_ABORTED") || es.includes("(-3)")) {
          e.composerLogService.info("[BrowserEditor] Navigation aborted (new navigation started), ignoring error");
          return;
        }
        dr?.updateTabState({
          loadError: es,
          loadErrorKind: void 0,
          isLoading: !1
        });
      }
    },
    vn = () => {
      const Fi = S();
      ye(!1), Fi && Xt(Fi);
    },
    Hn = async () => {
      const Fi = s();
      if (!Fi) return;
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "back"
        });
      } catch {}
      (await Fi.goBack()) && (A(Fi.canGoBack()), M(Fi.canGoForward()));
    },
    Rn = async () => {
      const Fi = s();
      if (!Fi) return;
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "forward"
        });
      } catch {}
      (await Fi.goForward()) && (A(Fi.canGoBack()), M(Fi.canGoForward()));
    };
  jn(() => {
    const Fi = b(),
      Kn = r.isBookmarked(Fi);
    mt(Kn);
  }), jn(() => {
    const Fi = () => {
        const Cr = r.getBookmarks();
        gt(Cr), mt(r.isBookmarked(ws(b)));
      },
      Kn = r.onDidAddBookmark(Fi),
      dr = r.onDidRemoveBookmark(Fi),
      Gr = r.onDidReorderBookmarks(Cr => {
        gt(Cr);
      }),
      es = n.onDidRequestFocusUrlBar(Cr => {
        Cr === i && (ye(!0), setTimeout(() => {
          bt?.focus(), bt?.select();
        }, 0));
      }),
      Si = r.onDidChangeHistory(() => {
        Pe(r.getHistory());
      }),
      Bs = r.onDidChangeBookmarkBar(Fi);
    Zn(() => {
      Kn.dispose(), dr.dispose(), Gr.dispose(), es.dispose(), Si.dispose(), Bs.dispose();
    });
  });
  const Bn = () => {
      if (t.transient) return;
      const Fi = b(),
        Kn = Jn() || Fi;
      if (pt()) r.removeBookmark(Fi);else {
        const Si = `https://www.google.com/s2/favicons?domain=${lYf(Fi).domain}&sz=64`,
          Bs = _Mi(Fi, Jn(), l());
        r.addBookmark(Fi, Kn, Si, Bs);
      }
    },
    Hi = (Fi, Kn) => {
      Fi.metaKey || Fi.ctrlKey ? (Fi.preventDefault(), be(Kn.url, {
        background: !0
      })) : Xt(Kn.url);
    },
    vi = (Fi, Kn) => {
      Fi.button === 1 && (Fi.preventDefault(), Fi.stopPropagation(), be(Kn.url, {
        background: !0
      }));
    },
    nr = (Fi, Kn) => {
      Fi.preventDefault(), Fi.stopPropagation();
      const dr = [];
      dr.push(new rl("bookmark.rename", "Rename Bookmark", void 0, !0, async () => {
        const Gr = Kn.customName || _Mi(Kn.url, Kn.title, l()),
          es = await e.quickInputService.input({
            prompt: "Enter new bookmark name",
            value: Gr,
            validateInput: async Si => !Si || Si.trim().length === 0 ? "Bookmark name cannot be empty" : null
          });
        es && es.trim().length > 0 && r.renameBookmark(Kn.url, es.trim());
      })), dr.push(new Qh()), dr.push(new rl("bookmark.remove", "Remove Bookmark", void 0, !0, async () => {
        r.removeBookmark(Kn.url);
      })), e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: Fi.clientX,
          y: Fi.clientY
        }),
        getActions: () => dr
      });
    },
    $i = () => {
      Tn !== null && (cancelAnimationFrame(Tn), Tn = null);
    },
    mi = Fi => {
      if (!In || !en) return;
      const Kn = In.getBoundingClientRect(),
        dr = 50,
        Gr = 10;
      let es = 0;
      if (Fi < Kn.left + dr) {
        const Si = Kn.left + dr - Fi;
        es = -Math.min(Si * .2, Gr);
      } else if (Fi > Kn.right - dr) {
        const Si = Fi - (Kn.right - dr);
        es = Math.min(Si * .2, Gr);
      }
      if (es !== 0) {
        const Si = en.getCurrentScrollPosition();
        en.setScrollPositionNow({
          scrollLeft: Si.scrollLeft + es
        }), Tn = requestAnimationFrame(() => mi(Fi));
      } else $i();
    },
    _r = () => {
      wn !== null && (clearTimeout(wn), wn = null);
    },
    rs = (Fi, Kn) => {
      _r();
      const dr = Fi.currentTarget;
      wn = window.setTimeout(() => {
        const Gr = Kn.customName || _Mi(Kn.url, Kn.title, l()),
          es = (() => {
            var Si = cYf(),
              Bs = Si.firstChild,
              Cr = Bs.firstChild,
              Hr = Cr.nextSibling,
              Us = Bs.nextSibling;
            return Si.style.setProperty("white-space", "nowrap"), Cr.addEventListener("error", _o => {
              _o.currentTarget.style.display = "none";
            }), Cr.style.setProperty("object-fit", "contain"), je(Hr, Gr), je(Us, () => Kn.url), Wn(() => So(Cr, "src", Kn.favicon)), Si;
          })();
        ml({
          target: dr,
          content: es,
          width: "auto"
        });
      }, 500);
    },
    As = () => {
      _r(), Pa();
    },
    Wr = (Fi, Kn) => {
      if (_r(), Pa(), Ft(Kn), gn(!0), Fi.dataTransfer) {
        Fi.dataTransfer.effectAllowed = "move";
        const dr = ot()[Kn];
        dr && Fi.dataTransfer.setData("text/plain", dr.url);
      }
    },
    Ji = (Fi, Kn) => {
      Fi.preventDefault();
      const dr = jt();
      if (dr === null) return;
      const es = Fi.currentTarget.getBoundingClientRect(),
        Si = es.left + es.width / 2,
        Bs = Fi.clientX;
      let Cr;
      Bs < Si ? Cr = Kn : Cr = Kn + 1, Cr === dr || Cr === dr + 1 ? nn(null) : nn(Cr), Fi.dataTransfer && (Fi.dataTransfer.dropEffect = "move"), $i(), Tn = requestAnimationFrame(() => mi(Fi.clientX));
    },
    gs = Fi => {
      Fi.preventDefault();
    },
    zs = Fi => {
      const Kn = Fi.relatedTarget;
      (!Kn || !In?.contains(Kn)) && nn(null);
    },
    Jr = Fi => {
      Fi.preventDefault(), $i();
      const Kn = jt(),
        dr = Wt();
      if (Kn === null || dr === null) return;
      const es = [...ot()],
        [Si] = es.splice(Kn, 1),
        Bs = dr > Kn ? dr - 1 : dr;
      es.splice(Bs, 0, Si), r.reorderBookmarks(es);
    },
    mo = () => {
      $i(), Ft(null), nn(null), gn(!1), Pa();
    },
    {
      showMenuHover: ml,
      hideMenuHover: Pa,
      MenuHoverPortal: Or
    } = Nvs({
      position: $u.BELOW,
      anchorAlignment: "start",
      offsetY: 4
    }),
    go = Fi => {
      u(`window.__cursorAreaScreenshotCommand?.(${JSON.stringify({
        type: Fi
      })})`).catch(Kn => {
        e.composerLogService.error(`[BrowserEditor] Failed to ${Fi === "start-area-screenshot" ? "start" : "stop"} area screenshot mode:`, Kn);
      });
    };
  async function $s() {
    if (te()) {
      go("start-area-screenshot");
      return;
    }
    $() && W() && (await d({
      type: "enable-element-selection",
      selectionType: "composer-chat"
    }));
  }
  const ha = Fi => {
      te() && (ie(!1), !Fi?.skipBrowserMessage && go("stop-area-screenshot"));
    },
    Jo = () => {
      ha(), H(!1), z(!1), G(null), d({
        type: "disable-element-selection"
      });
    },
    Ol = () => {
      te() || (Jo(), ie(!0), go("start-area-screenshot"));
    },
    Zs = () => {
      if (ha(), W()) {
        z(!1), H(!1), d({
          type: "disable-element-selection"
        });
        return;
      }
      z(!0), H(!0);
      try {
        e.analyticsService.trackEvent("browser.selectElementClick");
      } catch {}
      d({
        type: "enable-element-selection",
        selectionType: "composer-chat"
      });
    },
    io = () => {
      te() ? ha() : Ol();
    },
    Yo = async () => {
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "screenshot"
        });
      } catch {}
      try {
        const Fi = await e.commandService.executeCommand("cursor.browserAutomation.internal.captureScreenshot", h(), {
          screenshotType: "viewport"
        });
        if (Fi && Fi.dataUrl) {
          const Kn = Tt();
          if (Kn) {
            const dr = Kn.getBoundingClientRect();
            await Pn(Fi.dataUrl, dr.width, dr.height), e.commandService.executeCommand("composer.focusComposer");
          }
        } else throw new Error("Invalid screenshot response");
      } catch (Fi) {
        e.composerLogService.error("[BrowserEditor] Failed to capture screenshot:", Fi), e.notificationService.error("Failed to capture screenshot: " + (Fi instanceof Error ? Fi.message : String(Fi)));
      }
    },
    nc = async () => {
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "clear_cookies"
        });
      } catch {}
      await s()?.clearCookies(), e.notificationService.info("Cookies cleared");
    },
    wo = async () => {
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "clear_cache"
        });
      } catch {}
      await s()?.clearCache(), e.notificationService.info("Cache cleared");
    },
    bl = async () => {
      await s()?.clearAcceptedCertificates(), e.notificationService.info("Accepted certificates cleared");
    };
  jn(() => {
    const Fi = Tt();
    if (!Fi) return;
    const Kn = setTimeout(() => {
      const dr = Fi.getBoundingClientRect();
      dr.width > 0 && dr.height > 0 && window.dispatchEvent(new Event("resize"));
    }, 100);
    Zn(() => clearTimeout(Kn));
  });