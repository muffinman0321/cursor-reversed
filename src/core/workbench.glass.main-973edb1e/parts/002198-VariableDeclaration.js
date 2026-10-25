const e = as(),
    n = e.browserViewStore,
    i = t.browserId,
    r = e.browserAutomationService,
    s = () => n.getView(i),
    [o, a] = Yt(0),
    l = () => e.workspaceContextService.getWorkspace().folders.length === 1 ? "short" : "full",
    c = async Fi => {
      const Kn = s();
      if (Kn) return Kn.executeJavaScript(Fi);
    },
    u = Fi => {
      const Kn = s();
      return Kn ? Kn.executeJavaScriptInIsolatedWorld(Fi) : Promise.resolve(void 0);
    },
    d = Fi => u(`window.__cursorOverlayCommand?.(${JSON.stringify(Fi)})`).catch(Kn => {
      e.composerLogService.error("[BrowserEditor] Overlay command failed:", Fi.type, Kn);
    }),
    h = vt(() => i),
    p = s()?.getTabState(),
    f = r.getLastUrl(i),
    g = p?.url || f || "",
    _ = Jlt(g) ? "" : g,
    [b, y] = Yt(_),
    [S, k] = Yt(_),
    [w, T] = Yt(p?.isLoading ?? !1),
    [I, A] = Yt(!1),
    [P, M] = Yt(!1),
    [N, O] = Yt(!!_),
    [U, j] = Yt(!!_ && p?.isLoading !== !0 && !p?.loadError && !p?.certificateError),
    [$, H] = Yt(!1),
    [W, z] = Yt(!1),
    [K, G] = Yt(null);
  let Y = null;
  const [Q, X] = Yt(!1);
  let ee = !1;
  const [te, ie] = Yt(!1),
    [re, se] = Yt(!1),
    [oe, le] = Yt(!1);
  jn(() => {
    const Fi = Date.now(),
      Kn = () => {
        try {
          e.analyticsService.trackEvent("browser.heartbeat", {
            durationSeconds: Math.floor((Date.now() - Fi) / 1e3),
            tabCount: n.getAllViewIds().length,
            isDevToolsOpen: oe()
          });
        } catch {}
      },
      dr = window.setInterval(Kn, 300 * 1e3);
    Zn(() => {
      window.clearInterval(dr), Kn();
    });
  }), jn(q_(b, (Fi, Kn) => {
    if (!(Fi === Kn || !Fi)) try {
      const dr = (() => {
        try {
          const Gr = new URL(Fi);
          return Gr.hostname === "localhost" || Gr.hostname === "127.0.0.1" || Gr.hostname === "::1";
        } catch {
          return !1;
        }
      })();
      e.analyticsService.trackEvent("browser.navigation", {
        isLocalhost: dr
      });
    } catch {}
  }, {
    defer: !0
  }));
  const [ce, ae] = Yt(n.isLocked(i)),
    [de, ue] = Yt(!1);
  let pe = null;
  const [me, fe] = Yt(n.getRecordingType(i)),
    be = async (Fi, Kn = {}) => {
      await e.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: Fi,
        inactive: Kn.background ?? !1
      });
    },
    [ge, _e] = Yt(!1),
    [Ee, ye] = Yt(!1),
    [Te, Ce] = Yt(!1),
    [De, Re] = Yt([]),
    [Me, Fe] = Yt(-1),
    [we, $e] = Yt(-1),
    [Le, qe] = Yt(""),
    [Ue, Pe] = Yt(r.getHistory()),
    Oe = () => {
      const Fi = De(),
        Kn = Me();
      if (Fi.length === 0 || !Ee()) return "";
      const dr = Kn >= 0 ? Fi[Kn] : Fi[0];
      if (!dr || dr.type === "search") return "";
      const Gr = S().toLowerCase(),
        es = dr.url.toLowerCase(),
        Si = es.replace(/^https?:\/\//, "");
      return es.startsWith(Gr) && es !== Gr ? dr.url.slice(S().length) : Si.startsWith(Gr) && Si !== Gr ? dr.url.replace(/^https?:\/\//i, "").slice(Gr.length) : "";
    },
    [Je, it] = Yt(p?.loadError ?? null),
    [rt, Ke] = Yt(p?.loadErrorDetails ?? null),
    [nt, ze] = Yt(p?.loadErrorKind ?? null),
    [ct, ht] = Yt(p?.certificateError ?? null),
    [xe, lt] = Yt(!1),
    [He, Ne] = Yt(!1),
    tt = r.getBookmarks(),
    [ot, gt] = Yt(tt),
    [pt, mt] = Yt(!1);
  let bt, It;
  const Et = () => {
      It && (It.classList.remove("is-rotating"), It.offsetWidth, It.classList.add("is-rotating"), setTimeout(() => {
        It?.classList.remove("is-rotating");
      }, 700));
    },
    [Tt, Gt] = Yt(void 0),
    [jt, Ft] = Yt(null),
    [Wt, nn] = Yt(null),
    [tn, gn] = Yt(!1);
  let Tn = null,
    In,
    en,
    wn = null;
  Zn(() => {
    Tn !== null && (cancelAnimationFrame(Tn), Tn = null), wn !== null && (clearTimeout(wn), wn = null);
  });
  let fn = null;
  const xn = () => {
    const Fi = fn || e.composerDataService.selectedComposerId;
    if (!Fi) return;
    const Kn = e.composerDataService.getHandleIfLoaded(Fi);
    if (Kn) return {
      composerId: Fi,
      handle: Kn
    };
  };
  let di = null;
  jn(() => {
    const Fi = e.composerDataService.selectedComposerId;
    di !== null && Fi !== di && Fi !== fn && (fn = null), di = Fi;
  });
  const Vn = async (Fi, Kn = !1) => {
      try {
        const dr = e.composerDataService.selectedComposerId,
          Gr = e.composerDataService.resolveComposerIdToSelected(dr) || dr,
          es = Bu => !!e.composerDataService.getHandleIfLoaded(Bu);
        let Si = null;
        if (fn && es(fn) && (Si = fn), !Si && es(Gr) && (Si = Gr), !Si) {
          const Bu = await e.composerService.createComposer({
            partialState: {
              unifiedMode: "agent"
            },
            autoSubmit: !1,
            openInNewTab: !0
          });
          if (!Bu) {
            e.composerLogService.error("[BrowserEditor] Failed to create composer for element context");
            return;
          }
          Si = Bu.composerId;
        }
        fn = Si;
        const Bs = e.composerDataService.getComposerDataIfLoaded(Si);
        if (!Bs) {
          e.composerLogService.error("[BrowserEditor] Could not get composer data");
          return;
        }
        const Cr = Fi.tagName.toLowerCase(),
          Hr = xi(),
          Us = xi();
        let _o = "";
        if (Fi.id) _o = `#${Fi.id}`;else if (Fi.className) _o = `.${Fi.className.split(" ")[0]}`;else {
          const Bu = Fi.path.split(" > ");
          _o = Bu[Bu.length - 1] || "";
        }
        const Li = `<${Cr}> ${_o}`.trim(),
          cr = new Set(),
          ar = (Fi.attributes || []).map(Bu => ({
            name: Bu.name,
            value: Bu.value
          }));
        Fi.id && !ar.some(Bu => Bu.name === "id") && ar.push({
          name: "id",
          value: Fi.id
        }), Fi.className && !ar.some(Bu => Bu.name === "class") && ar.push({
          name: "class",
          value: Fi.className
        });
        const Ki = [];
        for (const Bu of ar) {
          const Qd = Bu.name?.toString() ?? "";
          if (!Qd || cr.has(Qd)) continue;
          cr.add(Qd);
          let dd = (Bu.value ?? "").toString();
          dd = dd.replace(/\s+/g, " ").trim(), dd.length > 200 && (dd = dd.slice(0, 200) + "\u2026"), dd = dd.replace(/"/g, '\\"'), Ki.push(`${Qd}="${dd}"`);
        }
        const _s = Ki.length > 0 ? `<${Cr} ${Ki.join(" ")}>` : `<${Cr}>`;
        let Hs = (Fi.innerText ?? "").toString();
        Hs = Hs.replace(/\s+/g, " ").trim(), Hs.length > 500 && (Hs = Hs.slice(0, 500) + "\u2026");
        const Is = `</${Cr}>`,
          Ls = `${_s}${Hs}${Is}`,
          xa = [];
        if (Fi.path && xa.push(`DOM Path: ${Fi.path}`), Fi.rect) {
          const {
            top: Bu,
            left: Qd,
            width: dd,
            height: wd
          } = Fi.rect;
          xa.push(`Position: top=${Math.round(Bu)}px, left=${Math.round(Qd)}px, width=${Math.round(dd)}px, height=${Math.round(wd)}px`);
        }
        Fi.reactComponent?.name && xa.push(`React Component: ${Fi.reactComponent.name}`), xa.push(`HTML Element: ${Ls}`);
        const pa = xa.join(`
`),
          yl = {
            id: Fi.id,
            className: Fi.className,
            attributes: Fi.attributes,
            styles: Fi.styles,
            rect: Fi.rect,
            reactComponent: Fi.reactComponent,
            uniqueId: Fi.uniqueId
          },
          fr = {
            uiElementData: {
              element: Cr,
              xpath: Fi.path,
              textContent: Fi.innerText || "",
              extra: JSON.stringify(yl),
              component: Fi.reactComponent?.name || "",
              componentPropsJson: Fi.reactComponent?.props ? JSON.stringify(Fi.reactComponent.props) : ""
            }
          },
          Qa = {
            display: Li,
            mentionName: pa,
            typeaheadType: "ui-element",
            uuid: Hr,
            storedKey: Us,
            metadata: fr
          },
          mc = e.composerViewsService.getInputDelegate(Si),
          Fc = mc.getRef() !== void 0;
        Q() || (ee = !0, e.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), ee = !1), Fc || (await new Promise(Bu => setTimeout(Bu, 200))), s()?.blur(), mc.focus(void 0, !0), await new Promise(Bu => setTimeout(Bu, 50));
        let ac = !1;
        if (mc.runEditorUpdate(() => {
          ac = !0;
          const Bu = fg(),
            Qd = Bu.getFirstChild(),
            dd = ku(),
            wd = Pc(dd) ? dd.clone() : null,
            Zd = d9e(Qa.mentionName, void 0, void 0, ro.ui_element, void 0, Qa.storedKey, void 0, void 0, Qa.display);
          if (Zd.metadata = Qa.metadata, !Kn && Qd) {
            const $h = Qd.getChildren();
            let eo = null;
            for (const Vl of $h) HIt(Vl) && Vl.typeaheadType === "ui-element" && (eo = Vl);
            if (eo) eo.insertBefore(Zd), eo.remove(), wd && rbe(wd);else {
              const Vl = Bu.getTextContent(),
                Ms = Vl.length > 0 && !Vl.endsWith(" "),
                da = [];
              Ms && da.push(tS(" ")), da.push(Zd), da.push(tS(" ")), $En(da), Bu.selectEnd();
            }
          } else {
            const $h = Bu.getTextContent(),
              eo = $h.length > 0 && !$h.endsWith(" "),
              Vl = [];
            eo && Vl.push(tS(" ")), Vl.push(Zd), Vl.push(tS(" ")), $En(Vl), Bu.selectEnd();
          }
        }), !ac) {
          const Bu = e.composerDataService.getHandleIfLoaded(Si);
          if (!Bu) return;
          const Qd = Bs.richText || "",
            dd = WFe(Qd, [Qa]),
            wd = (Bs.text || "") + " " + Qa.mentionName + " ";
          e.composerDataService.updateComposerData(Bu, {
            richText: dd,
            text: wd
          }), e.composerEventService.fireShouldForceText({
            composerId: Si,
            bubbleId: void 0
          });
        }
      } catch (dr) {
        e.composerLogService.error("[BrowserEditor] Failed to add element context:", dr);
      }
    },
    Ti = async Fi => {
      try {
        const Kn = xn();
        if (!Kn) return;
        const {
          composerId: dr,
          handle: Gr
        } = Kn;
        Q() || (ee = !0, e.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), ee = !1);
        const es = e.composerDataService.getComposerDataIfLoaded(dr);
        if (!es) return;
        let Si = es.text || "",
          Bs = es.richText || "",
          Cr = !1;
        const Hr = K();
        if (Hr) {
          let Us = !1;
          try {
            if (Bs) {
              const _o = JSON.parse(Bs);
              if (_o?.root?.children) {
                for (const Li of _o.root.children) if (Li.type === "paragraph" && Array.isArray(Li.children) && (Us = Li.children.some(cr => cr.type === "mention" && cr.typeaheadType === "ui-element"), Us)) break;
              }
            }
          } catch {}
          if (!Us) {
            const _o = Hr.tagName.toLowerCase(),
              Li = xi(),
              cr = xi();
            let ar = "";
            if (Hr.id) ar = `#${Hr.id}`;else if (Hr.className) ar = `.${Hr.className.split(" ")[0]}`;else {
              const wd = Hr.path.split(" > ");
              ar = wd[wd.length - 1] || "";
            }
            const Ki = `<${_o}> ${ar}`.trim(),
              _s = new Set(),
              Hs = (Hr.attributes || []).map(wd => ({
                name: wd.name,
                value: wd.value
              }));
            Hr.id && !Hs.some(wd => wd.name === "id") && Hs.push({
              name: "id",
              value: Hr.id
            }), Hr.className && !Hs.some(wd => wd.name === "class") && Hs.push({
              name: "class",
              value: Hr.className
            });
            const Is = [];
            for (const wd of Hs) {
              const Zd = wd.name?.toString() ?? "";
              if (!Zd || _s.has(Zd)) continue;
              _s.add(Zd);
              let $h = (wd.value ?? "").toString();
              $h = $h.replace(/\s+/g, " ").trim(), $h.length > 200 && ($h = $h.slice(0, 200) + "\u2026"), $h = $h.replace(/"/g, '\\"'), Is.push(`${Zd}="${$h}"`);
            }
            const Ls = Is.length > 0 ? `<${_o} ${Is.join(" ")}>` : `<${_o}>`;
            let xa = (Hr.innerText ?? "").toString();
            xa = xa.replace(/\s+/g, " ").trim(), xa.length > 500 && (xa = xa.slice(0, 500) + "\u2026");
            const pa = `</${_o}>`,
              yl = `${Ls}${xa}${pa}`,
              fr = [];
            if (Hr.path && fr.push(`DOM Path: ${Hr.path}`), Hr.rect) {
              const {
                top: wd,
                left: Zd,
                width: $h,
                height: eo
              } = Hr.rect;
              fr.push(`Position: top=${Math.round(wd)}px, left=${Math.round(Zd)}px, width=${Math.round($h)}px, height=${Math.round(eo)}px`);
            }
            Hr.reactComponent?.name && fr.push(`React Component: ${Hr.reactComponent.name}`), fr.push(`HTML Element: ${yl}`);
            const Qa = fr.join(`
`),
              mc = {
                id: Hr.id,
                className: Hr.className,
                attributes: Hr.attributes,
                styles: Hr.styles,
                rect: Hr.rect,
                reactComponent: Hr.reactComponent,
                uniqueId: Hr.uniqueId
              },
              Fc = {
                uiElementData: {
                  element: _o,
                  xpath: Hr.path,
                  textContent: Hr.innerText || "",
                  extra: JSON.stringify(mc),
                  component: Hr.reactComponent?.name || "",
                  componentPropsJson: Hr.reactComponent?.props ? JSON.stringify(Hr.reactComponent.props) : ""
                }
              },
              ac = {
                display: Ki,
                mentionName: Qa,
                typeaheadType: "ui-element",
                uuid: Li,
                storedKey: cr,
                metadata: Fc
              },
              Bu = {
                type: "mention",
                version: 1,
                detail: 0,
                format: 0,
                mode: "segmented",
                style: "",
                text: ac.display,
                mentionName: ac.mentionName,
                typeaheadType: ac.typeaheadType,
                storedKey: ac.storedKey,
                uuid: ac.uuid,
                metadata: ac.metadata
              },
              Qd = {
                type: "text",
                version: 1,
                detail: 0,
                format: 0,
                mode: "normal",
                style: "",
                text: " "
              };
            let dd = !1;
            try {
              if (Bs) {
                const wd = JSON.parse(Bs);
                if (wd?.root?.children) {
                  for (const Zd of wd.root.children) if (Zd.type === "paragraph" && Array.isArray(Zd.children)) {
                    Zd.children.unshift(Bu, Qd), dd = !0;
                    break;
                  }
                  dd && (Bs = JSON.stringify(wd));
                }
              }
            } catch {}
            dd || (Bs = WFe("", [ac])), Si = Qa + " " + Si, Cr = !0;
          }
        }
        if (Fi) {
          Si = Si + Fi, Cr = !0;
          try {
            if (Bs) {
              const Us = JSON.parse(Bs),
                _o = Us.root?.children?.find(Li => Li.type === "paragraph");
              if (_o && Array.isArray(_o.children)) {
                const Li = _o.children[_o.children.length - 1];
                Li && Li.type === "text" ? Li.text = (Li.text || "") + Fi : _o.children.push({
                  type: "text",
                  version: 1,
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: Fi
                }), Bs = JSON.stringify(Us);
              }
            }
          } catch {}
        }
        Cr && (e.composerDataService.updateComposerData(Gr, {
          text: Si,
          richText: Bs
        }), e.composerEventService.fireShouldForceText({
          composerId: dr
        })), await e.composerService.handleOpenComposer(dr, {
          focusMainInputBox: !0
        }), await new Promise(Us => setTimeout(Us, 50)), e.composerViewsService.focus(dr, !0);
      } catch (Kn) {
        e.composerLogService.error("[BrowserEditor] Failed to focus composer:", Kn);
      }
    },
    hi = async (Fi = 1500) => {
      const Kn = Date.now(),
        dr = Tt();
      return new Promise(Gr => {
        const es = () => {
          const Si = dr;
          if (Si) {
            const Bs = Si.getBoundingClientRect();
            if (Bs.width > 0 && Bs.height > 0) {
              Gr(!0);
              return;
            }
          }
          if (Date.now() - Kn >= Fi) {
            Gr(!1);
            return;
          }
          requestAnimationFrame(es);
        };
        es();
      });
    };
  tu(() => {
    let Fi = !1;
    (async () => {
      try {
        try {
          await e.mcpService.disableServersByName(["Chrome DevTools", "Playwright"]);
        } catch (Us) {
          e.composerLogService.error("[BrowserEditor] Failed to disable conflicting MCP servers:", Us);
        }
      } catch (Us) {
        if (Fi) return;
        e.composerLogService.error("[BrowserEditor] Failed to initialize browser automation:", Us), it(Us instanceof Error ? Us.message : String(Us));
      }
      if (Fi) return;
      const dr = Tt();
      if (!dr || Fi) return;
      const Gr = n.getView(i);
      if (!Gr) {
        e.composerLogService.debug("[BrowserEditor] No manager found for browserId:", i);
        return;
      }
      try {
        (await Gr?.getWebContentsId()) || (await Gr.createBrowserView());
      } catch (Us) {
        e.composerLogService.debug("[BrowserEditor] Failed to check/create browser view:", Us);
      }
      if (Fi) return;
      await Gr.attachToContainer(dr);
      const es = n.getHeadlessContainer(i);
      if (es && (es.remove(), n.setHeadlessContainer(i, void 0)), await hi(), Fi) return;
      const Si = Gr?.canGoBack() ?? !1,
        Bs = Gr?.canGoForward() ?? !1,
        Cr = Gr?.getURL() ?? "";
      if (Fi) return;
      A(Si), M(Bs);
      const Hr = _;
      if (Hr) {
        try {
          Je() || (Gr.setPaneVisible(!0), t.initialPreserveFocus || Gr.focus()), window.dispatchEvent(new Event("resize"));
        } catch (_o) {
          e.composerLogService.debug("[BrowserEditor] Failed to set browser view visible:", _o);
        }
        if (!Cr || Cr === "" || Cr !== Hr) {
          if (await hi(), Fi) return;
          await Xt(Hr);
        }
      } else if (Gr.setPaneVisible(!0), Gr.updateTabState({
        isLoading: !1
      }), ye(!0), !t.initialPreserveFocus) {
        const Us = (_o = 0) => {
          Fi || (bt ? (bt.focus(), bt.select()) : _o < 10 && setTimeout(() => Us(_o + 1), 50));
        };
        e.backgroundComposerService.showWindowForBcId({
          bcId: "root"
        }).then(() => {
          setTimeout(() => Us(0), 50);
        }).catch(() => {
          setTimeout(() => Us(0), 100);
        });
      }
    })().catch(dr => {
      Fi || e.composerLogService.error("[BrowserEditor] Initialization error:", dr);
    }), Zn(() => {
      Fi = !0;
    });
  }), Zn(() => {
    const Fi = n.getView(i);
    if (Fi) {
      const Kn = b(),
        dr = Fi.getURL();
      (!Kn || !dr || dr === Kn || Jlt(dr)) && Fi.updateTabState({
        url: Kn
      }), (!n.isHeadless(i) || !n.getHeadlessContainer(i)) && Fi.detachFromContainer();
    }
  }), tu(() => {
    const Fi = n.getView(i);
    if (!Fi) return;
    const Kn = Fi.onDidChangePaneVisibility(async dr => {
      if (dr) {
        const Gr = Tt();
        if (Gr) {
          await Fi.attachToContainer(Gr);
          const es = n.getHeadlessContainer(i);
          es && (es.remove(), n.setHeadlessContainer(i, void 0));
        }
      }
    });
    Zn(() => Kn.dispose());
  }), tu(() => {
    const Fi = n.onDidChangeLockState(Kn => {
      Kn.viewId === i && (ae(Kn.locked), Kn.locked || (ue(!1), pe && (clearTimeout(pe), pe = null)));
    });
    Zn(() => {
      Fi.dispose(), pe && clearTimeout(pe);
    });
  }), tu(() => {
    const Fi = n.onDidChangeRecordingState(Kn => {
      Kn.viewId === i && fe(Kn.recordingType);
    });
    Zn(() => {
      Fi.dispose();
    });
  });
  const Ai = () => {
      ce() && (ue(!0), pe && clearTimeout(pe), pe = setTimeout(() => {
        ue(!1), pe = null;
      }, 500));
    },
    Ci = () => {
      n.setLocked(i, !1);
    },
    [un, Ln] = Yt();
  jn(q_(o, () => {
    const Kn = s()?.tabState ?? r.tabState,
      dr = new Pt();
    Kn.recomputeInitiallyAndOnChange(dr, Ln), Zn(() => dr.dispose());
  }, {
    defer: !1
  }));
  const Jn = vt(() => un()?.pageTitle || ""),
    Pi = vt(() => un()?.zoomLevel ?? 0),
    Mi = vt(() => Bvs(Pi())),
    [$n, Nn] = Yt();
  jn(q_(o, () => {
    const Fi = s();
    if (!Fi) {
      Nn(void 0);
      return;
    }
    const Kn = new Pt();
    Fi.agentDeviceEmulation.recomputeInitiallyAndOnChange(Kn, Nn), Zn(() => Kn.dispose());
  }, {
    defer: !1
  }));
  const Gn = vt(() => {
      const Fi = $n()?.metrics;
      return Fi && Fi.width > 0 && Fi.height > 0 ? `Device emulation \xB7 ${Fi.width}\xD7${Fi.height}` : "Device emulation";
    }),
    Ei = () => {
      s()?.clearAgentDeviceEmulation();
    };
  tu(() => {
    const Fi = () => {
      document.visibilityState === "visible" && setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 50);
    };
    document.addEventListener("visibilitychange", Fi), Zn(() => document.removeEventListener("visibilitychange", Fi));
  }), jn(() => {
    const Fi = un();
    if (!Fi) return;
    const Kn = n.getView(i);
    if (!Kn) return;
    const dr = Kn.canGoBack(),
      Gr = Kn.canGoForward(),
      es = Fi.url;
    if (A(dr), M(Gr), es && !Jlt(es)) {
      const Si = rEl(es);
      if (Y !== Si) {
        G(null), Y = Si;
        const Hr = sEl(es);
        if (Hr) {
          const Us = r.getHostZoomLevel(Hr),
            _o = Kn.getZoomLevel();
          Us !== void 0 ? Us !== _o && Kn.setZoomLevel(Us) : _o !== 0 && Kn.resetZoom();
        }
      }
      y(es), Ee() || k(es), O(!0);
      const Bs = Fi.loadError || Fi.certificateError,
        Cr = Fi.isLoading;
      if (!Bs && !Cr && !t.transient) {
        r.saveLastUrl(es, i);
        const Hr = Fi.pageTitle || "",
          Us = rEl(es);
        let _o = "";
        if (Us) try {
          _o = `https://www.google.com/s2/favicons?domain=${new URL(es).hostname}&sz=64`;
        } catch {
          _o = "";
        }
        r.addHistoryEntry(es, Hr, _o);
      }
    } else Jlt(es) && (y(""), Ee() || k(""), O(!1));
  }), jn(() => {
    const Fi = Le();
    if (!Ee() || !Fi || Fi.length === 0) {
      Re([]), Fe(-1);
      return;
    }
    const dr = Ue(),
      Gr = ot(),
      es = Gvs(Fi, dr, Gr);
    Re(es), Fe(-1);
  }), jn(() => {
    const Fi = n.getView(i);
    if (!Fi) return;
    const Kn = Fi.onDidFinishLoad(async () => {
      const dr = r.hasPendingDevToolsRequest();
      (!re() || !W()) && G(null);
      try {
        await u(OYf);
      } catch (Gr) {
        e.composerLogService.error("[BrowserEditor] Failed to inject area screenshot script:", Gr);
      }
      try {
        await u(DKf), await $s();
      } catch (Gr) {
        e.composerLogService.error("[BrowserEditor] Failed to inject overlay script:", Gr);
      }
      try {
        await c(MKf);
      } catch (Gr) {
        e.composerLogService.error("[BrowserEditor] Failed to inject DevTools script:", Gr);
      }
      try {
        const Gr = Fi.getURL();
        if (!Gr || Gr === "about:blank") {
          const es = KTl();
          if (Je()) {
            const Si = VTl(es, {
              errorMessage: Je() ?? "",
              errorDetails: rt(),
              errorKind: nt() ?? "network"
            });
            await u(Si);
          } else await u(NKf(es));
        }
      } catch (Gr) {
        e.composerLogService.debug("[BrowserEditor] Failed to inject placeholder page:", Gr);
      }
      dr && (r.clearPendingDevToolsRequest(), se(!0)), dr && (z(!0), H(!0), await d({
        type: "enable-element-selection",
        selectionType: "composer-chat"
      }));
    });
    Zn(() => {
      Kn.dispose();
    });
  });
  const Pn = async (Fi, Kn, dr) => {
    const Gr = e.composerDataService.selectedComposerId,
      es = e.composerDataService.resolveComposerIdToSelected(Gr) || Gr;
    if (!es) return;
    const Si = Kkl(Fi, "browser-screenshot.png"),
      Bs = await aPi([Si], {
        environmentService: e.environmentService,
        fileService: e.fileService,
        workspaceContextService: e.workspaceContextService,
        pathService: e.pathService
      });
    if (Bs.length === 0) return;
    const Cr = e.composerDataService.getHandleIfLoaded(es);
    e.composerContextService.addContext({
      composerHandle: Cr,
      contextType: "selectedImages",
      value: Bs[0]
    });
  };
  jn(() => {
    const Fi = un();
    if (Fi) {
      Fi.url !== void 0 && N() && (y(Fi.url), Ee() || k(Fi.url)), Fi.loadError ? (it(Fi.loadError), Ke(Fi.loadErrorDetails || null), ze(Fi.loadErrorKind || null)) : (it(null), Ke(null), ze(null)), Fi.certificateError ? ht(Fi.certificateError) : ht(null), Fi.isLoading !== void 0 && T(Fi.isLoading);
      const Kn = cS0(Fi);
      Kn !== void 0 && j(Kn);
    }
  }), jn(() => {
    const Fi = Je();
    if (Fi) {
      const Kn = KTl(),
        dr = VTl(Kn, {
          errorMessage: Fi,
          errorDetails: rt(),
          errorKind: nt() ?? "network"
        });
      u(`window.__cursorPlaceholderInjected = false;
${dr}`).catch(Gr => {
        e.composerLogService.debug("[BrowserEditor] Failed to inject error page:", Gr);
      });
    }
  }), jn(() => {
    const Fi = e.themeService.onDidColorThemeChange(() => {
      const Kn = s()?.getURL();
      if (!Kn || Kn === "about:blank") {
        const dr = KTl(),
          Gr = Je(),
          es = Gr ? VTl(dr, {
            errorMessage: Gr,
            errorDetails: rt(),
            errorKind: nt() ?? "network"
          }) : NKf(dr);
        u(`window.__cursorPlaceholderInjected = false;
${es}`).catch(Si => {
          e.composerLogService.debug("[BrowserEditor] Failed to reinject placeholder on theme change:", Si);
        });
      }
    });
    Zn(() => Fi.dispose());
  });
  let An = e.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar", Ut);