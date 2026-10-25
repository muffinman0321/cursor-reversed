const t = xr(),
    n = t.browserViewStore,
    i = e.browserId,
    r = t.browserAutomationService,
    s = () => n.getView(i),
    [o, a] = $t(0),
    c = () => t.workspaceContextService.getWorkspace().folders.length === 1 ? "short" : "full",
    l = async ir => {
      const Hn = s();
      if (Hn) return Hn.executeJavaScript(ir);
    },
    u = ir => {
      const Hn = s();
      return Hn ? Hn.executeJavaScriptInIsolatedWorld(ir) : Promise.resolve(void 0);
    },
    h = ir => u(`window.__cursorOverlayCommand?.(${JSON.stringify(ir)})`).catch(Hn => {
      t.composerLogService.error("[BrowserEditor] Overlay command failed:", ir.type, Hn);
    }),
    p = He(() => i),
    g = s()?.getTabState(),
    f = r.getLastUrl(i),
    v = g?.url || f || "",
    b = K$e(v) ? "" : v,
    [y, w] = $t(b),
    [E, x] = $t(b),
    [A, M] = $t(g?.isLoading ?? !1),
    [D, L] = $t(!1),
    [O, F] = $t(!1),
    [H, B] = $t(!!b),
    [G, j] = $t(!!b && g?.isLoading !== !0 && !g?.loadError && !g?.certificateError),
    [q, z] = $t(!1),
    [Y, Z] = $t(!1),
    [X, K] = $t(null);
  let Q = null;
  const [te, ee] = $t(!1);
  let ne = !1;
  const [oe, ce] = $t(!1),
    [le, ue] = $t(!1),
    [de, pe] = $t(!1);
  sn(() => {
    const ir = Date.now(),
      Hn = () => {
        try {
          t.analyticsService.trackEvent("browser.heartbeat", {
            durationSeconds: Math.floor((Date.now() - ir) / 1e3),
            tabCount: n.getAllViewIds().length,
            isDevToolsOpen: de()
          });
        } catch {}
      },
      Br = window.setInterval(Hn, 300 * 1e3);
    Rn(() => {
      window.clearInterval(Br), Hn();
    });
  }), sn(xv(y, (ir, Hn) => {
    if (!(ir === Hn || !ir)) try {
      const Br = (() => {
        try {
          const Ys = new URL(ir);
          return Ys.hostname === "localhost" || Ys.hostname === "127.0.0.1" || Ys.hostname === "::1";
        } catch {
          return !1;
        }
      })();
      t.analyticsService.trackEvent("browser.navigation", {
        isLocalhost: Br
      });
    } catch {}
  }, {
    defer: !0
  }));
  const [fe, me] = $t(n.isLocked(i)),
    [Ce, ye] = $t(!1);
  let ke = null;
  const [Re, Ne] = $t(n.getRecordingType(i)),
    Ke = async (ir, Hn = {}) => {
      await t.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: ir,
        inactive: Hn.background ?? !1
      });
    },
    [qe, je] = $t(!1),
    [it, Ge] = $t(!1),
    [Xe, Be] = $t(!1),
    [dt, et] = $t([]),
    [Qe, lt] = $t(-1),
    [xe, rt] = $t(-1),
    [Ue, mt] = $t(""),
    [at, Je] = $t(r.getHistory()),
    ht = () => {
      const ir = dt(),
        Hn = Qe();
      if (ir.length === 0 || !it()) return "";
      const Br = Hn >= 0 ? ir[Hn] : ir[0];
      if (!Br || Br.type === "search") return "";
      const Ys = E().toLowerCase(),
        Xo = Br.url.toLowerCase(),
        as = Xo.replace(/^https?:\/\//, "");
      return Xo.startsWith(Ys) && Xo !== Ys ? Br.url.slice(E().length) : as.startsWith(Ys) && as !== Ys ? Br.url.replace(/^https?:\/\//i, "").slice(Ys.length) : "";
    },
    [Ot, Tt] = $t(g?.loadError ?? null),
    [Wt, Ht] = $t(g?.loadErrorDetails ?? null),
    [Pt, Kt] = $t(g?.loadErrorKind ?? null),
    [gt, st] = $t(g?.certificateError ?? null),
    [tt, St] = $t(!1),
    [kt, bt] = $t(!1),
    Bt = r.getBookmarks(),
    [Xt, tn] = $t(Bt),
    [ln, an] = $t(!1);
  let pn, In;
  const Nn = () => {
      In && (In.classList.remove("is-rotating"), In.offsetWidth, In.classList.add("is-rotating"), setTimeout(() => {
        In?.classList.remove("is-rotating");
      }, 700));
    },
    [Ln, Ni] = $t(void 0),
    [Hi, Qn] = $t(null),
    [Bn, Ti] = $t(null),
    [cr, _r] = $t(!1);
  let Qr = null,
    Dr,
    si,
    Pr = null;
  Rn(() => {
    Qr !== null && (cancelAnimationFrame(Qr), Qr = null), Pr !== null && (clearTimeout(Pr), Pr = null);
  });
  let Tr = null;
  const wr = () => {
    const ir = Tr || t.composerDataService.selectedComposerId;
    if (!ir) return;
    const Hn = t.composerDataService.getHandleIfLoaded(ir);
    if (Hn) return {
      composerId: ir,
      handle: Hn
    };
  };
  let gs = null;
  sn(() => {
    const ir = t.composerDataService.selectedComposerId;
    gs !== null && ir !== gs && ir !== Tr && (Tr = null), gs = ir;
  });
  const Er = async (ir, Hn = !1) => {
      try {
        const Br = t.composerDataService.selectedComposerId,
          Ys = t.composerDataService.resolveComposerIdToSelected(Br) || Br,
          Xo = Xf => !!t.composerDataService.getHandleIfLoaded(Xf);
        let as = null;
        if (Tr && Xo(Tr) && (as = Tr), !as && Xo(Ys) && (as = Ys), !as) {
          const Xf = await t.composerService.createComposer({
            partialState: {
              unifiedMode: "agent"
            },
            autoSubmit: !1,
            openInNewTab: !0
          });
          if (!Xf) {
            t.composerLogService.error("[BrowserEditor] Failed to create composer for element context");
            return;
          }
          as = Xf.composerId;
        }
        Tr = as;
        const Kl = t.composerDataService.getComposerDataIfLoaded(as);
        if (!Kl) {
          t.composerLogService.error("[BrowserEditor] Could not get composer data");
          return;
        }
        const Ns = ir.tagName.toLowerCase(),
          go = zn(),
          va = zn();
        let Ic = "";
        if (ir.id) Ic = `#${ir.id}`;else if (ir.className) Ic = `.${ir.className.split(" ")[0]}`;else {
          const Xf = ir.path.split(" > ");
          Ic = Xf[Xf.length - 1] || "";
        }
        const qh = `<${Ns}> ${Ic}`.trim(),
          Nl = new Set(),
          ml = (ir.attributes || []).map(Xf => ({
            name: Xf.name,
            value: Xf.value
          }));
        ir.id && !ml.some(Xf => Xf.name === "id") && ml.push({
          name: "id",
          value: ir.id
        }), ir.className && !ml.some(Xf => Xf.name === "class") && ml.push({
          name: "class",
          value: ir.className
        });
        const au = [];
        for (const Xf of ml) {
          const ok = Xf.name?.toString() ?? "";
          if (!ok || Nl.has(ok)) continue;
          Nl.add(ok);
          let Zf = (Xf.value ?? "").toString();
          Zf = Zf.replace(/\s+/g, " ").trim(), Zf.length > 200 && (Zf = Zf.slice(0, 200) + "\u2026"), Zf = Zf.replace(/"/g, '\\"'), au.push(`${ok}="${Zf}"`);
        }
        const Hl = au.length > 0 ? `<${Ns} ${au.join(" ")}>` : `<${Ns}>`;
        let Vu = (ir.innerText ?? "").toString();
        Vu = Vu.replace(/\s+/g, " ").trim(), Vu.length > 500 && (Vu = Vu.slice(0, 500) + "\u2026");
        const cp = `</${Ns}>`,
          Eu = `${Hl}${Vu}${cp}`,
          Bp = [];
        if (ir.path && Bp.push(`DOM Path: ${ir.path}`), ir.rect) {
          const {
            top: Xf,
            left: ok,
            width: Zf,
            height: u_
          } = ir.rect;
          Bp.push(`Position: top=${Math.round(Xf)}px, left=${Math.round(ok)}px, width=${Math.round(Zf)}px, height=${Math.round(u_)}px`);
        }
        ir.reactComponent?.name && Bp.push(`React Component: ${ir.reactComponent.name}`), Bp.push(`HTML Element: ${Eu}`);
        const Sv = Bp.join(`
`),
          MT = {
            id: ir.id,
            className: ir.className,
            attributes: ir.attributes,
            styles: ir.styles,
            rect: ir.rect,
            reactComponent: ir.reactComponent,
            uniqueId: ir.uniqueId
          },
          cm = {
            uiElementData: {
              element: Ns,
              xpath: ir.path,
              textContent: ir.innerText || "",
              extra: JSON.stringify(MT),
              component: ir.reactComponent?.name || "",
              componentPropsJson: ir.reactComponent?.props ? JSON.stringify(ir.reactComponent.props) : ""
            }
          },
          Aw = {
            display: qh,
            mentionName: Sv,
            typeaheadType: "ui-element",
            uuid: go,
            storedKey: va,
            metadata: cm
          },
          bE = t.composerViewsService.getInputDelegate(as),
          nS = bE.getRef() !== void 0;
        te() || (ne = !0, t.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), ne = !1), nS || (await new Promise(Xf => setTimeout(Xf, 200))), s()?.blur(), bE.focus(void 0, !0), await new Promise(Xf => setTimeout(Xf, 50));
        let iS = !1;
        if (bE.runEditorUpdate(() => {
          iS = !0;
          const Xf = Qp(),
            ok = Xf.getFirstChild(),
            Zf = dl(),
            u_ = kc(Zf) ? Zf.clone() : null,
            Wv = GEe(Aw.mentionName, void 0, void 0, Xr.ui_element, void 0, Aw.storedKey, void 0, void 0, Aw.display);
          if (Wv.metadata = Aw.metadata, !Hn && ok) {
            const y_ = ok.getChildren();
            let tx = null;
            for (const $1 of y_) Prt($1) && $1.typeaheadType === "ui-element" && (tx = $1);
            if (tx) tx.insertBefore(Wv), tx.remove(), u_ && yoe(u_);else {
              const $1 = Xf.getTextContent(),
                tD = $1.length > 0 && !$1.endsWith(" "),
                nD = [];
              tD && nD.push(q_(" ")), nD.push(Wv), nD.push(q_(" ")), ZWt(nD), Xf.selectEnd();
            }
          } else {
            const y_ = Xf.getTextContent(),
              tx = y_.length > 0 && !y_.endsWith(" "),
              $1 = [];
            tx && $1.push(q_(" ")), $1.push(Wv), $1.push(q_(" ")), ZWt($1), Xf.selectEnd();
          }
        }), !iS) {
          const Xf = t.composerDataService.getHandleIfLoaded(as);
          if (!Xf) return;
          const ok = Kl.richText || "",
            Zf = ETe(ok, [Aw]),
            u_ = (Kl.text || "") + " " + Aw.mentionName + " ";
          t.composerDataService.updateComposerData(Xf, {
            richText: Zf,
            text: u_
          }), t.composerEventService.fireShouldForceText({
            composerId: as,
            bubbleId: void 0
          });
        }
      } catch (Br) {
        t.composerLogService.error("[BrowserEditor] Failed to add element context:", Br);
      }
    },
    so = async ir => {
      try {
        const Hn = wr();
        if (!Hn) return;
        const {
          composerId: Br,
          handle: Ys
        } = Hn;
        te() || (ne = !0, t.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), ne = !1);
        const Xo = t.composerDataService.getComposerDataIfLoaded(Br);
        if (!Xo) return;
        let as = Xo.text || "",
          Kl = Xo.richText || "",
          Ns = !1;
        const go = X();
        if (go) {
          let va = !1;
          try {
            if (Kl) {
              const Ic = JSON.parse(Kl);
              if (Ic?.root?.children) {
                for (const qh of Ic.root.children) if (qh.type === "paragraph" && Array.isArray(qh.children) && (va = qh.children.some(Nl => Nl.type === "mention" && Nl.typeaheadType === "ui-element"), va)) break;
              }
            }
          } catch {}
          if (!va) {
            const Ic = go.tagName.toLowerCase(),
              qh = zn(),
              Nl = zn();
            let ml = "";
            if (go.id) ml = `#${go.id}`;else if (go.className) ml = `.${go.className.split(" ")[0]}`;else {
              const u_ = go.path.split(" > ");
              ml = u_[u_.length - 1] || "";
            }
            const au = `<${Ic}> ${ml}`.trim(),
              Hl = new Set(),
              Vu = (go.attributes || []).map(u_ => ({
                name: u_.name,
                value: u_.value
              }));
            go.id && !Vu.some(u_ => u_.name === "id") && Vu.push({
              name: "id",
              value: go.id
            }), go.className && !Vu.some(u_ => u_.name === "class") && Vu.push({
              name: "class",
              value: go.className
            });
            const cp = [];
            for (const u_ of Vu) {
              const Wv = u_.name?.toString() ?? "";
              if (!Wv || Hl.has(Wv)) continue;
              Hl.add(Wv);
              let y_ = (u_.value ?? "").toString();
              y_ = y_.replace(/\s+/g, " ").trim(), y_.length > 200 && (y_ = y_.slice(0, 200) + "\u2026"), y_ = y_.replace(/"/g, '\\"'), cp.push(`${Wv}="${y_}"`);
            }
            const Eu = cp.length > 0 ? `<${Ic} ${cp.join(" ")}>` : `<${Ic}>`;
            let Bp = (go.innerText ?? "").toString();
            Bp = Bp.replace(/\s+/g, " ").trim(), Bp.length > 500 && (Bp = Bp.slice(0, 500) + "\u2026");
            const Sv = `</${Ic}>`,
              MT = `${Eu}${Bp}${Sv}`,
              cm = [];
            if (go.path && cm.push(`DOM Path: ${go.path}`), go.rect) {
              const {
                top: u_,
                left: Wv,
                width: y_,
                height: tx
              } = go.rect;
              cm.push(`Position: top=${Math.round(u_)}px, left=${Math.round(Wv)}px, width=${Math.round(y_)}px, height=${Math.round(tx)}px`);
            }
            go.reactComponent?.name && cm.push(`React Component: ${go.reactComponent.name}`), cm.push(`HTML Element: ${MT}`);
            const Aw = cm.join(`
`),
              bE = {
                id: go.id,
                className: go.className,
                attributes: go.attributes,
                styles: go.styles,
                rect: go.rect,
                reactComponent: go.reactComponent,
                uniqueId: go.uniqueId
              },
              nS = {
                uiElementData: {
                  element: Ic,
                  xpath: go.path,
                  textContent: go.innerText || "",
                  extra: JSON.stringify(bE),
                  component: go.reactComponent?.name || "",
                  componentPropsJson: go.reactComponent?.props ? JSON.stringify(go.reactComponent.props) : ""
                }
              },
              iS = {
                display: au,
                mentionName: Aw,
                typeaheadType: "ui-element",
                uuid: qh,
                storedKey: Nl,
                metadata: nS
              },
              Xf = {
                type: "mention",
                version: 1,
                detail: 0,
                format: 0,
                mode: "segmented",
                style: "",
                text: iS.display,
                mentionName: iS.mentionName,
                typeaheadType: iS.typeaheadType,
                storedKey: iS.storedKey,
                uuid: iS.uuid,
                metadata: iS.metadata
              },
              ok = {
                type: "text",
                version: 1,
                detail: 0,
                format: 0,
                mode: "normal",
                style: "",
                text: " "
              };
            let Zf = !1;
            try {
              if (Kl) {
                const u_ = JSON.parse(Kl);
                if (u_?.root?.children) {
                  for (const Wv of u_.root.children) if (Wv.type === "paragraph" && Array.isArray(Wv.children)) {
                    Wv.children.unshift(Xf, ok), Zf = !0;
                    break;
                  }
                  Zf && (Kl = JSON.stringify(u_));
                }
              }
            } catch {}
            Zf || (Kl = ETe("", [iS])), as = Aw + " " + as, Ns = !0;
          }
        }
        if (ir) {
          as = as + ir, Ns = !0;
          try {
            if (Kl) {
              const va = JSON.parse(Kl),
                Ic = va.root?.children?.find(qh => qh.type === "paragraph");
              if (Ic && Array.isArray(Ic.children)) {
                const qh = Ic.children[Ic.children.length - 1];
                qh && qh.type === "text" ? qh.text = (qh.text || "") + ir : Ic.children.push({
                  type: "text",
                  version: 1,
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: ir
                }), Kl = JSON.stringify(va);
              }
            }
          } catch {}
        }
        Ns && (t.composerDataService.updateComposerData(Ys, {
          text: as,
          richText: Kl
        }), t.composerEventService.fireShouldForceText({
          composerId: Br
        })), await t.composerService.handleOpenComposer(Br, {
          focusMainInputBox: !0
        }), await new Promise(va => setTimeout(va, 50)), t.composerViewsService.focus(Br, !0);
      } catch (Hn) {
        t.composerLogService.error("[BrowserEditor] Failed to focus composer:", Hn);
      }
    },
    ss = async (ir = 1500) => {
      const Hn = Date.now(),
        Br = Ln();
      return new Promise(Ys => {
        const Xo = () => {
          const as = Br;
          if (as) {
            const Kl = as.getBoundingClientRect();
            if (Kl.width > 0 && Kl.height > 0) {
              Ys(!0);
              return;
            }
          }
          if (Date.now() - Hn >= ir) {
            Ys(!1);
            return;
          }
          requestAnimationFrame(Xo);
        };
        Xo();
      });
    };
  il(() => {
    let ir = !1;
    (async () => {
      try {
        try {
          await t.mcpService.disableServersByName(["Chrome DevTools", "Playwright"]);
        } catch (va) {
          t.composerLogService.error("[BrowserEditor] Failed to disable conflicting MCP servers:", va);
        }
      } catch (va) {
        if (ir) return;
        t.composerLogService.error("[BrowserEditor] Failed to initialize browser automation:", va), Tt(va instanceof Error ? va.message : String(va));
      }
      if (ir) return;
      const Br = Ln();
      if (!Br || ir) return;
      const Ys = n.getView(i);
      if (!Ys) {
        t.composerLogService.debug("[BrowserEditor] No manager found for browserId:", i);
        return;
      }
      try {
        (await Ys?.getWebContentsId()) || (await Ys.createBrowserView());
      } catch (va) {
        t.composerLogService.debug("[BrowserEditor] Failed to check/create browser view:", va);
      }
      if (ir) return;
      await Ys.attachToContainer(Br);
      const Xo = n.getHeadlessContainer(i);
      if (Xo && (Xo.remove(), n.setHeadlessContainer(i, void 0)), await ss(), ir) return;
      const as = Ys?.canGoBack() ?? !1,
        Kl = Ys?.canGoForward() ?? !1,
        Ns = Ys?.getURL() ?? "";
      if (ir) return;
      L(as), F(Kl);
      const go = b;
      if (go) {
        try {
          Ot() || (Ys.setPaneVisible(!0), e.initialPreserveFocus || Ys.focus()), window.dispatchEvent(new Event("resize"));
        } catch (Ic) {
          t.composerLogService.debug("[BrowserEditor] Failed to set browser view visible:", Ic);
        }
        if (!Ns || Ns === "" || Ns !== go) {
          if (await ss(), ir) return;
          await An(go);
        }
      } else if (Ys.setPaneVisible(!0), Ys.updateTabState({
        isLoading: !1
      }), Ge(!0), !e.initialPreserveFocus) {
        const va = (Ic = 0) => {
          ir || (pn ? (pn.focus(), pn.select()) : Ic < 10 && setTimeout(() => va(Ic + 1), 50));
        };
        t.backgroundComposerService.showWindowForBcId({
          bcId: "root"
        }).then(() => {
          setTimeout(() => va(0), 50);
        }).catch(() => {
          setTimeout(() => va(0), 100);
        });
      }
    })().catch(Br => {
      ir || t.composerLogService.error("[BrowserEditor] Initialization error:", Br);
    }), Rn(() => {
      ir = !0;
    });
  }), Rn(() => {
    const ir = n.getView(i);
    if (ir) {
      const Hn = y(),
        Br = ir.getURL();
      (!Hn || !Br || Br === Hn || K$e(Br)) && ir.updateTabState({
        url: Hn
      }), (!n.isHeadless(i) || !n.getHeadlessContainer(i)) && ir.detachFromContainer();
    }
  }), il(() => {
    const ir = n.getView(i);
    if (!ir) return;
    const Hn = ir.onDidChangePaneVisibility(async Br => {
      if (Br) {
        const Ys = Ln();
        if (Ys) {
          await ir.attachToContainer(Ys);
          const Xo = n.getHeadlessContainer(i);
          Xo && (Xo.remove(), n.setHeadlessContainer(i, void 0));
        }
      }
    });
    Rn(() => Hn.dispose());
  }), il(() => {
    const ir = n.onDidChangeLockState(Hn => {
      Hn.viewId === i && (me(Hn.locked), Hn.locked || (ye(!1), ke && (clearTimeout(ke), ke = null)));
    });
    Rn(() => {
      ir.dispose(), ke && clearTimeout(ke);
    });
  }), il(() => {
    const ir = n.onDidChangeRecordingState(Hn => {
      Hn.viewId === i && Ne(Hn.recordingType);
    });
    Rn(() => {
      ir.dispose();
    });
  });
  const ra = () => {
      fe() && (ye(!0), ke && clearTimeout(ke), ke = setTimeout(() => {
        ye(!1), ke = null;
      }, 500));
    },
    Vo = () => {
      n.setLocked(i, !1);
    },
    [li, gr] = $t();
  sn(xv(o, () => {
    const Hn = s()?.tabState ?? r.tabState,
      Br = new We();
    Hn.recomputeInitiallyAndOnChange(Br, gr), Rn(() => Br.dispose());
  }, {
    defer: !1
  }));
  const es = He(() => li()?.pageTitle || ""),
    Ra = He(() => li()?.zoomLevel ?? 0),
    _c = He(() => Dlr(Ra())),
    [ji, hr] = $t();
  sn(xv(o, () => {
    const ir = s();
    if (!ir) {
      hr(void 0);
      return;
    }
    const Hn = new We();
    ir.agentDeviceEmulation.recomputeInitiallyAndOnChange(Hn, hr), Rn(() => Hn.dispose());
  }, {
    defer: !1
  }));
  const Gi = He(() => {
      const ir = ji()?.metrics;
      return ir && ir.width > 0 && ir.height > 0 ? `Device emulation \xB7 ${ir.width}\xD7${ir.height}` : "Device emulation";
    }),
    bs = () => {
      s()?.clearAgentDeviceEmulation();
    };
  il(() => {
    const ir = () => {
      document.visibilityState === "visible" && setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 50);
    };
    document.addEventListener("visibilitychange", ir), Rn(() => document.removeEventListener("visibilitychange", ir));
  }), sn(() => {
    const ir = li();
    if (!ir) return;
    const Hn = n.getView(i);
    if (!Hn) return;
    const Br = Hn.canGoBack(),
      Ys = Hn.canGoForward(),
      Xo = ir.url;
    if (L(Br), F(Ys), Xo && !K$e(Xo)) {
      const as = T9o(Xo);
      if (Q !== as) {
        K(null), Q = as;
        const go = E9o(Xo);
        if (go) {
          const va = r.getHostZoomLevel(go),
            Ic = Hn.getZoomLevel();
          va !== void 0 ? va !== Ic && Hn.setZoomLevel(va) : Ic !== 0 && Hn.resetZoom();
        }
      }
      w(Xo), it() || x(Xo), B(!0);
      const Kl = ir.loadError || ir.certificateError,
        Ns = ir.isLoading;
      if (!Kl && !Ns && !e.transient) {
        r.saveLastUrl(Xo, i);
        const go = ir.pageTitle || "",
          va = T9o(Xo);
        let Ic = "";
        if (va) try {
          Ic = `https://www.google.com/s2/favicons?domain=${new URL(Xo).hostname}&sz=64`;
        } catch {
          Ic = "";
        }
        r.addHistoryEntry(Xo, go, Ic);
      }
    } else K$e(Xo) && (w(""), it() || x(""), B(!1));
  }), sn(() => {
    const ir = Ue();
    if (!it() || !ir || ir.length === 0) {
      et([]), lt(-1);
      return;
    }
    const Br = at(),
      Ys = Xt(),
      Xo = aj_(ir, Br, Ys);
    et(Xo), lt(-1);
  }), sn(() => {
    const ir = n.getView(i);
    if (!ir) return;
    const Hn = ir.onDidFinishLoad(async () => {
      const Br = r.hasPendingDevToolsRequest();
      (!le() || !Y()) && K(null);
      try {
        await u(Ntp);
      } catch (Ys) {
        t.composerLogService.error("[BrowserEditor] Failed to inject area screenshot script:", Ys);
      }
      try {
        await u(Pep), await th();
      } catch (Ys) {
        t.composerLogService.error("[BrowserEditor] Failed to inject overlay script:", Ys);
      }
      try {
        await l(Dep);
      } catch (Ys) {
        t.composerLogService.error("[BrowserEditor] Failed to inject DevTools script:", Ys);
      }
      try {
        const Ys = ir.getURL();
        if (!Ys || Ys === "about:blank") {
          const Xo = f9o();
          if (Ot()) {
            const as = g9o(Xo, {
              errorMessage: Ot() ?? "",
              errorDetails: Wt(),
              errorKind: Pt() ?? "network"
            });
            await u(as);
          } else await u(Lep(Xo));
        }
      } catch (Ys) {
        t.composerLogService.debug("[BrowserEditor] Failed to inject placeholder page:", Ys);
      }
      Br && (r.clearPendingDevToolsRequest(), ue(!0)), Br && (Z(!0), z(!0), await h({
        type: "enable-element-selection",
        selectionType: "composer-chat"
      }));
    });
    Rn(() => {
      Hn.dispose();
    });
  });
  const qo = async (ir, Hn, Br) => {
    const Ys = t.composerDataService.selectedComposerId,
      Xo = t.composerDataService.resolveComposerIdToSelected(Ys) || Ys;
    if (!Xo) return;
    const as = h4_(ir, "browser-screenshot.png"),
      Kl = await EFo([as], {
        environmentService: t.environmentService,
        fileService: t.fileService,
        workspaceContextService: t.workspaceContextService,
        pathService: t.pathService
      });
    if (Kl.length === 0) return;
    const Ns = t.composerDataService.getHandleIfLoaded(Xo);
    t.composerContextService.addContext({
      composerHandle: Ns,
      contextType: "selectedImages",
      value: Kl[0]
    });
  };
  sn(() => {
    const ir = li();
    if (ir) {
      ir.url !== void 0 && H() && (w(ir.url), it() || x(ir.url)), ir.loadError ? (Tt(ir.loadError), Ht(ir.loadErrorDetails || null), Kt(ir.loadErrorKind || null)) : (Tt(null), Ht(null), Kt(null)), ir.certificateError ? st(ir.certificateError) : st(null), ir.isLoading !== void 0 && M(ir.isLoading);
      const Hn = lj_(ir);
      Hn !== void 0 && j(Hn);
    }
  }), sn(() => {
    const ir = Ot();
    if (ir) {
      const Hn = f9o(),
        Br = g9o(Hn, {
          errorMessage: ir,
          errorDetails: Wt(),
          errorKind: Pt() ?? "network"
        });
      u(`window.__cursorPlaceholderInjected = false;
${Br}`).catch(Ys => {
        t.composerLogService.debug("[BrowserEditor] Failed to inject error page:", Ys);
      });
    }
  }), sn(() => {
    const ir = t.themeService.onDidColorThemeChange(() => {
      const Hn = s()?.getURL();
      if (!Hn || Hn === "about:blank") {
        const Br = f9o(),
          Ys = Ot(),
          Xo = Ys ? g9o(Br, {
            errorMessage: Ys,
            errorDetails: Wt(),
            errorKind: Pt() ?? "network"
          }) : Lep(Br);
        u(`window.__cursorPlaceholderInjected = false;
${Xo}`).catch(as => {
          t.composerLogService.debug("[BrowserEditor] Failed to reinject placeholder on theme change:", as);
        });
      }
    });
    Rn(() => ir.dispose());
  });
  let Fa = t.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar", rn);