function nSS(e) {
  const {
      runtime: t,
      bcId: n
    } = e,
    r = t.composerDataHandle().data,
    s = r.fullConversationHeadersOnly,
    o = r.conversationMap,
    a = r.createdFromBackgroundAgent?.kickoffMessageId,
    c = (() => {
      let p = !1,
        g = !1;
      Zzt(s);
      const f = yr(() => s.slice());
      for (const v of f) {
        const b = o[v.bubbleId];
        if (!(b?.type !== kr.AI || !(b.requestId === n || b.bcId === n)) && (!p && (b.text !== void 0 && b.text.trim().length > 0 || b.thinking?.text !== void 0 && b.thinking.text.trim().length > 0 || b.capabilityType !== void 0) && (p = !0), !g && b.errorDetails !== void 0 && (g = !0), p && g)) break;
      }
      return {
        hasStreamed: p,
        hasErrorDetails: g,
        firstToken: Y2h(s, v => o[v]),
        multipleTurns: XyS({
          headers: f,
          kickoffMessageId: a
        })
      };
    })(),
    u = t.backgroundComposerData() ?? t.backgroundComposerDataService.data.backgroundComposers.find(p => p.bcId === n),
    h = NMo(s);
  return {
    isPreparingRequest: r.cloudAgentStartPhase === "preparing-request",
    isLoadingConversation: r.isLoadingBackgroundConversationFromState === !0,
    createdAtMs: new Date(r.createdAt).getTime(),
    firstTokenStreamed: c.firstToken,
    hasAgentOutput: h !== void 0,
    firstAgentOutputAtMs: h?.startedAtMs,
    hasMultipleClientHumanTurns: c.multipleTurns,
    hasStreamedMessagesOnClient: c.hasStreamed,
    hasErrorDetailsOnBubble: c.hasErrorDetails,
    detailedBc: u
  };
}
function iSS(e) {
  const {
      summary: t
    } = e,
    [n, i] = GAt(!1),
    r = QyS(t),
    s = Math.max(t?.totalDurationMs ?? 0, 1e4);
  return AL("div", {
    className: "composer-cloud-agent-turn-timings",
    children: AL(s5n, {
      onToggle: () => i(o => !o),
      open: n,
      title: AL("span", {
        children: "Timeline [internal]"
      }),
      children: r.length === 0 ? AL("div", {
        className: "composer-cloud-agent-turn-timings__loading",
        children: "\u2026"
      }) : HOe("div", {
        className: "composer-cloud-agent-turn-timings__content",
        children: [AL("div", {
          className: "composer-cloud-agent-turn-timings__bar",
          children: r.map((o, a) => {
            const c = r[a - 1],
              l = c === void 0 ? 0 : c.durationMs / s * 100,
              u = o.durationMs / s * 100;
            return AL("div", {
              className: "composer-cloud-agent-turn-timings__bar-segment",
              "data-has-left-separator": l > 0 ? "true" : "false",
              "data-metric": o.key,
              style: {
                left: `${l}%`,
                width: `${Math.max(u - l, 0)}%`
              }
            }, o.key);
          })
        }), AL("div", {
          className: "composer-cloud-agent-turn-timings__metrics",
          children: r.map((o, a) => {
            const c = r[a - 1],
              l = c === void 0 ? 0 : Math.max(0, o.durationMs - c.durationMs);
            return HOe("div", {
              className: "composer-cloud-agent-turn-timings__metric",
              children: [a !== 0 && AL("div", {
                className: "composer-cloud-agent-turn-timings__marker",
                "data-metric": o.key
              }), HOe("div", {
                className: "composer-cloud-agent-turn-timings__metric-text",
                children: [AL("div", {
                  className: "composer-cloud-agent-turn-timings__label",
                  children: o.label
                }), HOe("div", {
                  className: "composer-cloud-agent-turn-timings__time",
                  children: [TGv(o.durationMs), a !== 0 && HOe(Jlm, {
                    children: [" ", "(+", CGv(l), ")"]
                  })]
                })]
              })]
            }, o.key);
          })
        })]
      })
    })
  });
}
function rSS(e) {
  const {
      copyText: t,
      durationLabel: n,
      isOpen: i,
      label: r,
      nestedCommands: s,
      onToggle: o,
      stderrSameColorAsStdout: a
    } = e,
    c = HOe("span", {
      className: "flex min-w-0 items-center gap-1 text-foreground/70",
      children: [AL("span", {
        className: "min-w-0 wrap-break-word",
        children: r
      }), n !== void 0 && HOe("span", {
        className: "text-foreground/55",
        children: ["for ", n]
      })]
    });
  return AL("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--ui-collapsible-content-gap, 4px)"
    },
    children: s.length > 0 ? AL(s5n, {
      onToggle: o,
      open: i,
      title: c,
      children: AL(v1u, {
        commands: s,
        copyText: t,
        stderrSameColorAsStdout: a
      })
    }) : c
  });
}
function sSS(e) {
  const {
      bcId: t,
      internalTimings: n,
      runtime: i,
      snapshot: r
    } = e,
    o = Qlm(i.cloudEnvironmentLogService, t)?.startupLoadingState,
    a = vqn(() => i.cloudAgentStorageService.getCloudAgentStateProperty({
      bcId: t,
      composerId: i.composerDataHandle().composerId
    }), [t, i]),
    c = Mae(a),
    [l, u] = GAt("not_loaded"),
    h = c !== "not_loaded" ? c.numTurns > 0 : l;
  h !== l && u(h);
  const p = vqn(() => i.cloudAgentStorageService.getMetadataProperty(t), [t, i]),
    g = Mae(p),
    f = r.detailedBc,
    v = i.backgroundComposerData() !== void 0 ? UyS(i.backgroundComposerData()?.status, h) : Xlm({
      bcId: t,
      workflowStatus: g === "not_loaded" ? "not_loaded" : g.workflowStatus,
      serverStatus: f?.status,
      hasStreamedMessages: !1,
      hasConversation: h
    }),
    [b, y] = GAt(void 0),
    [w, E] = GAt({}),
    [x, A] = GAt({}),
    [M, D] = GAt(t);
  M !== t && (D(t), y(void 0), E({}), A({})), Olm(() => {
    o && A(oe => {
      let ce;
      for (const le of o.phaseOrder) oe[le] !== !0 && Zlm(o, le) === "completed" && (ce ??= {
        ...oe
      }, ce[le] = !0);
      return ce ?? oe;
    });
  }, [o]);
  const L = v === "archived" || f?.isArchived === !0,
    O = f?.hasStartedVm === !0 && (f.status === yo.RUNNING || f.status === yo.CREATING) && o?.substates.completion.startupCompleted !== !0,
    F = KyS({
      effectiveStatus: v,
      hasStartedVm: f?.hasStartedVm === !0,
      isArchived: L,
      startupState: o
    }),
    H = vqn(() => {
      if (!o) return [];
      let oe = o.phaseOrder.filter((ce, le) => ce === "postStart" ? !1 : ce !== "completion" ? !0 : F && le === o.phaseOrder.length - 1);
      return oe.length === 0 && o.phaseOrder.at(-1) === "completion" && (oe = ["completion"]), oe;
    }, [o, F]),
    B = oe => o === void 0 ? "running" : Zlm(o, oe, x[oe] === !0),
    G = o !== void 0 && H.some(oe => B(oe) === "running"),
    j = O ? !0 : r.hasMultipleClientHumanTurns ? !1 : F || G ? !0 : v === "running" && H.length === 0 && o?.show !== !0 && !r.hasStreamedMessagesOnClient && h !== !0,
    q = YyS({
      isArchived: L,
      isSettingUpEnvironment: j,
      hasVisibleStartupPhases: H.length > 0
    }),
    z = H.length > 0 || q || n !== void 0,
    Y = L ? "Archived" : v === "error" ? "Errored" : v === "expired" ? "Expired" : r.isPreparingRequest ? "Preparing request" : j ? "Setting up environment" : "Environment ready",
    Z = f === void 0 && !r.isLoadingConversation && !r.hasStreamedMessagesOnClient && Date.now() - r.createdAtMs < tSS * 1e3,
    X = Z && !F,
    K = r.isLoadingConversation && !L && !F && v !== "running" && v !== "not_loaded",
    Q = L || r.hasErrorDetailsOnBubble ? !1 : Z || q ? !0 : F && o?.show === !0,
    te = b ?? Q,
    ee = oe => {
      E(ce => ({
        ...ce,
        [oe]: !(ce[oe] ?? !1)
      }));
    },
    ne = oe => {
      i.clipboardService.writeText(oe);
    };
  return HOe(Jlm, {
    children: [X && AL(R2s, {
      message: "Starting up environment"
    }), HOe("div", {
      children: [AL(s5n, {
        loading: r.isPreparingRequest || j,
        onToggle: () => y(!te),
        open: te && z,
        showChevron: z,
        title: Y,
        children: HOe("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "var(--ui-collapsible-content-gap, 4px)",
            fontSize: "var(--conversation-font-size, 13px)",
            lineHeight: AJl.lineHeight
          },
          children: [n, H.map(oe => AL(rSS, {
            copyText: ne,
            durationLabel: o === void 0 ? void 0 : VyS(o, oe),
            isOpen: w[oe] ?? !1,
            label: WyS(oe, B(oe), o),
            nestedCommands: qyS(o, oe),
            onToggle: () => ee(oe),
            stderrSameColorAsStdout: zyS(oe)
          }, oe)), q && AL("div", {
            style: {
              display: "flex",
              alignItems: "center"
            },
            children: AL("span", {
              className: "make-shine",
              style: {
                color: "var(--vscode-foreground)",
                opacity: .8
              },
              children: "Waiting for environment\u2026"
            })
          })]
        })
      }), K && AL("div", {
        children: AL("span", {
          className: "make-shine",
          style: {
            fontSize: "12px",
            color: "var(--vscode-foreground)",
            opacity: .8
          },
          children: "Loading conversation"
        })
      })]
    })]
  });
}
function oSS(e) {
  const {
      bcId: t,
      internalTimings: n,
      runtime: i,
      snapshot: r
    } = e,
    s = Qlm(i.cloudEnvironmentLogService, t),
    o = i.backgroundComposerData() ?? r.detailedBc,
    a = o?.status,
    c = o?.isKilled,
    l = o?.usePrivateWorker,
    u = o?.createdAt,
    {
      hasAgentOutput: h,
      firstAgentOutputAtMs: p
    } = r,
    g = vqn(() => fca(s, gca({
      status: a,
      isKilled: c,
      usePrivateWorker: l,
      runCreatedAtMs: u,
      hasAgentOutput: h,
      firstAgentOutputAtMs: p
    })), [s, a, c, l, u, h, p]),
    [f, v] = GAt(!1);
  r.firstTokenStreamed && !f && v(!0);
  const b = f || r.firstTokenStreamed,
    y = {
      isKilled: o?.isKilled === !0,
      status: o?.status,
      hasStartedVm: o?.hasStartedVm === !0 && !g.isAwaitingPrivateWorkerOutput,
      waterfallComplete: g.isComplete
    },
    w = Vlm(y),
    E = Ylm(y),
    x = !r.isLoadingConversation && !b && !r.hasAgentOutput,
    A = ByS({
      bcId: t,
      isSetupSettled: w,
      isSetupStatusKnown: E,
      warningMayStillChange: x,
      source: i.usedEnvironmentSource
    }),
    M = i.openerService === void 0 ? void 0 : A.environmentLine,
    D = A.startupWarnings.map((O, F) => ({
      key: `startup-warning:${F}`,
      message: O
    })),
    L = {
      overallStatus: g.overallStatus,
      headerLabel: g.headerLabel,
      hasContent: g.hasContent,
      totalWarningCount: g.totalWarningCount,
      totalDurationLabel: g.totalDurationLabel,
      buckets: g.buckets.map(O => ({
        spanId: O.spanId,
        label: O.label,
        status: O.status,
        warnings: O.warnings.map((F, H) => ({
          key: `${O.spanId}:warning:${H}`,
          message: F.message
        })),
        error: O.error === void 0 ? void 0 : {
          key: `${O.spanId}:error`,
          message: O.error.message
        },
        showDuration: O.showDuration,
        durationLabel: O.durationLabel,
        commands: jim(s, O),
        initiallyOpen: g.expandedSpanIds.includes(O.spanId),
        isActive: O.spanId === g.activeBucketSpanId
      }))
    };
  return AL(Wh_, {
    copyText: O => {
      i.clipboardService.writeText(O);
    },
    environmentLine: M,
    internalTimings: n,
    isPreparingRequest: r.isPreparingRequest,
    isVmReady: w,
    onOpenExternal: O => {
      i.openerService?.open(O, {
        openExternal: !0
      });
    },
    startupWarnings: D,
    view: L
  });
}
function aSS(e) {
  const {
      invalidation: t,
      resolvedBcId: n,
      rowId: i,
      runtime: r,
      turnNumber: s
    } = e,
    o = vqn(() => ({
      runtime: r,
      bcId: n
    }), [n, r]),
    a = nce(o, nSS),
    c = byS(null);
  Olm(() => {
    const h = c.current;
    if (h === null) return;
    const p = Ii(h);
    let g;
    const f = new p.ResizeObserver(v => {
      const b = v[0];
      if (b === void 0) return;
      const y = b.borderBoxSize[0]?.blockSize ?? b.target.getBoundingClientRect().height;
      if (Number.isFinite(y)) {
        if (g === void 0) {
          g = y;
          return;
        }
        Math.abs(y - g) <= 1 || (g = y, t.invalidateRow(i, "hydration"));
      }
    });
    return f.observe(h), () => {
      f.disconnect();
    };
  }, [t, i]);
  const u = r.isCloudAgentTimingsVisible() ? AL(iSS, {
    summary: r.cloudAgentTimingSummaryByTurnNumber().get(s) ?? null
  }) : void 0;
  return AL("div", {
    className: "composer-react-transcript-status-muted-outer",
    ref: c,
    children: AL("div", {
      className: "composer-react-transcript-status-muted-inner",
      children: AL(Vh_, {
        children: r.isGlass ? AL(oSS, {
          bcId: n,
          internalTimings: u,
          runtime: r,
          snapshot: a
        }) : AL(sSS, {
          bcId: n,
          internalTimings: u,
          runtime: r,
          snapshot: a
        })
      })
    })
  });
}
I(), mi(), ti(), ro(), Rp(), h9();
var cSS = 2e3;
function lSS(e) {
  switch (e) {
    case yo.CREATING:
      return "creating";
    case yo.RUNNING:
      return "running";
    case yo.ERROR:
      return "error";
    default:
      return;
  }
}
function uSS(e) {
  const {
      runtime: t
    } = e,
    n = () => e.enabled() ? e.resolvedBcId() : void 0,
    [i, r] = $t(void 0);
  sn(() => {
    const B = n();
    if (B === void 0) {
      r(void 0);
      return;
    }
    const G = t.cloudEnvironmentLogService.getState(B);
    r({
      bcId: B,
      state: G.value
    });
    const j = G.onChange(q => r({
      bcId: B,
      state: q
    }));
    Rn(() => {
      j.dispose(), G.dispose();
    });
  });
  const s = He(() => {
      const B = n();
      return B === void 0 ? void 0 : t.cloudAgentStorageService.getMetadataProperty(B);
    }),
    [o, a] = $t(0);
  sn(() => {
    const B = s();
    if (B === void 0) return;
    const G = B.event(() => a(j => j + 1));
    Rn(() => G.dispose());
  });
  const c = He(() => (o(), s()?.nonReactive() ?? "not_loaded")),
    l = He(() => {
      const B = n();
      if (B !== void 0) return t.backgroundComposerData() ?? t.backgroundComposerDataService.data.backgroundComposers.find(G => G.bcId === B);
    }),
    u = He(() => n() === void 0 ? void 0 : NMo(t.composerDataHandle().data.fullConversationHeadersOnly)),
    h = He(() => {
      const B = n(),
        G = i(),
        j = B === void 0 ? void 0 : G !== void 0 && G.bcId === B ? G.state : t.cloudEnvironmentLogService.peekState(B),
        q = l(),
        z = u();
      return fca(j, gca({
        status: q?.status,
        isKilled: q?.isKilled,
        usePrivateWorker: q?.usePrivateWorker,
        runCreatedAtMs: q?.createdAt,
        hasAgentOutput: z !== void 0,
        firstAgentOutputAtMs: z?.startedAtMs
      }));
    });
  let p,
    g = !1;
  const f = He(() => {
      const B = n();
      if (B !== p && (p = B, g = !1), B === void 0) return !1;
      if (!g) {
        const G = t.composerDataHandle().data;
        g = Y2h(G.fullConversationHeadersOnly, j => G.conversationMap[j]);
      }
      return g;
    }),
    v = He(() => t.composerDataHandle().data.isLoadingBackgroundConversationFromState !== !0 && !f() && u() === void 0),
    b = He(() => {
      const B = l(),
        G = h();
      return {
        isKilled: B?.isKilled === !0,
        status: B?.status,
        hasStartedVm: B?.hasStartedVm === !0 && !G.isAwaitingPrivateWorkerOutput,
        waterfallComplete: G.isComplete
      };
    }),
    y = He(() => Vlm(b())),
    w = He(() => Ylm(b())),
    [E, x] = $t(void 0),
    A = He(() => {
      const B = E();
      return B !== void 0 && B.bcId === n() ? B : void 0;
    }),
    M = He(() => A()?.environmentLine === !0),
    D = He(() => A()?.startupWarnings === !0),
    L = t.usedEnvironmentSource,
    O = t.openerService !== void 0;
  if (L !== void 0) {
    const [B, G] = $t(0);
    let j,
      q = !1,
      z;
    sn(() => {
      const Y = n();
      if (B(), Y !== j && (j = Y, q = !1, z = void 0), Y === void 0) return;
      const Z = y(),
        X = w(),
        K = v();
      X && !Z ? (q = !0, z = void 0) : Z && q && (z ??= Date.now());
      let Q = !1,
        te;
      Klm({
        loader: L.loader,
        bcId: Y,
        warningMayStillChange: K
      }).then(ee => {
        Q || (x({
          bcId: Y,
          environmentLine: O && Wlm({
            websiteUrl: L.websiteUrl,
            fields: ee
          }) !== void 0,
          startupWarnings: jlm(ee).length > 0
        }), sda({
          fields: ee,
          isSetupSettled: Z,
          isSetupStatusKnown: X,
          setupSettledAtMs: z,
          warningMayStillChange: K
        }) && (te = rn.setTimeout(() => G(ne => ne + 1), cSS)));
      }), Rn(() => {
        Q = !0, te !== void 0 && rn.clearTimeout(te);
      });
    });
  }
  let F,
    H = !1;
  return He(() => {
    const B = n();
    if (B !== F && (F = B, H = !1), B === void 0) return !1;
    const G = f(),
      j = l()?.status,
      q = c(),
      z = Xlm({
        bcId: B,
        workflowStatus: q === "not_loaded" ? "not_loaded" : q.workflowStatus,
        serverStatus: j,
        hasStreamedMessages: G,
        hasConversation: void 0
      }),
      Y = h().hasContent;
    return H = Clv(H, {
      status: z,
      serverStatus: lSS(j),
      firstTokenStreamed: G,
      hasWaterfallContent: Y,
      isVmReady: y()
    }), Tlv({
      isPreparingRequest: t.composerDataHandle().data.cloudAgentStartPhase === "preparing-request",
      hasWaterfallContent: Y,
      isStartingUp: H,
      hasInternalTimings: t.isCloudAgentTimingsVisible(),
      hasEnvironmentLine: M(),
      hasStartupWarnings: D()
    });
  });
}
I();
function dSS(e) {
  const {
    services: t
  } = e;
  return {
    composerDataHandle: e.composerDataHandle,
    cloudEnvironmentLogService: t.cloudEnvironmentLogService,
    cloudAgentStorageService: t.cloudAgentStorageService,
    backgroundComposerDataService: t.backgroundComposerDataService,
    clipboardService: t.clipboardService,
    openerService: t.openerService,
    usedEnvironmentSource: {
      websiteUrl: t.cursorCredsService.getWebsiteUrl(),
      loader: LyS({
        getCachedDetails: (n, i) => t.backgroundComposerCachedDetailsStorageService.getCachedDetails(n, i),
        getLiveDetails: n => t.backgroundComposerService.getBackgroundComposerInfo(n)
      })
    },
    isGlass: t.workbenchEnvironmentService.isGlass === !0,
    backgroundComposerData: e.backgroundComposerData,
    isCloudAgentTimingsVisible: e.isCloudAgentTimingsVisible,
    cloudAgentTimingSummaryByTurnNumber: e.cloudAgentTimingSummaryByTurnNumber
  };
}
I(), ti(), Nu(), Qt(), Ct(), lo(), N_(), rEe(), NC(), nne(), Tu(), vae(), I(), ii(), hi(), Qt(), Lp(), jc(), Wi(), tr(), Vn(), bqt(), eh(), sE(), I1(), wo(), jr(), hZt();
import { useEffect as hSS, useMemo as pSS, useState as mSS } from "./react-runtime/react/esm-index-production.js";
import { jsx as gSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fSS({
  artifactCacheService: e,
  ...t
}) {
  const {
      bcId: n,
      images: i
    } = t,
    [r, s] = mSS(new Map());
  hSS(() => {
    if (n === void 0) return;
    let a = !1;
    const c = [],
      l = (u, h) => {
        s(p => {
          if (p.get(u) === h) return p;
          const g = new Map(p);
          return g.set(u, h), g;
        });
      };
    for (const u of i) {
      const h = u.path;
      h && e.resolveArtifactUrl(n, h).then(p => {
        a || (l(h, p.url), c.push(p.onDidChange(g => l(h, g))));
      }).catch(() => {});
    }
    return () => {
      a = !0;
      for (const u of c) u.dispose();
    };
  }, [e, n, i]);
  const o = pSS(() => i.map(a => {
    const c = a.path ? r.get(a.path) : void 0;
    return c && c !== a.src ? {
      ...a,
      src: c
    } : a;
  }), [i, r]);
  return gSS(PYp, {
    ...t,
    images: o
  });
}
function vSS(e, t) {
  const n = Ae.file(e.path);
  return {
    src: `${$d.uriToBrowserUri(n).toString()}?t=${e.loadedAt}`,
    alt: `Attached image ${t + 1}`,
    path: e.path
  };
}
function eum(e) {
  if (e.images.length === 0) return;
  const n = e.portalElement.ownerDocument.createElement("div");
  e.portalElement.appendChild(n);
  const {
      instantiationService: i
    } = e,
    {
      artifactCacheService: r,
      isGlass: s,
      services: o
    } = i.invokeFunction(p => ({
      artifactCacheService: p.get(H0t),
      isGlass: p.get(nr).isGlass === !0,
      services: {
        adminSettingsService: p.get(kw),
        aiService: p.get(ju),
        clipboardService: p.get(Fu),
        cursorAuthenticationService: p.get(Xs),
        cursorCredsService: p.get(D1),
        fileDialogService: p.get(Uf),
        fileService: p.get(Mi),
        notificationService: p.get(pi),
        storageService: p.get(_n)
      }
    }));
  let a,
    c,
    l = !1;
  const u = () => {
      l || (l = !0, c !== void 0 && (clearTimeout(c), c = void 0), a?.dispose(), n.remove());
    },
    h = () => {
      c !== void 0 || l || (c = setTimeout(() => {
        c = void 0, u();
      }, 100));
    };
  return a = dZt(fSS, {
    artifactCacheService: r,
    bcId: e.bcId,
    images: e.images,
    initialIndex: e.initialIndex,
    isOpen: !0,
    onAddToChat: s ? p => {
      mat({
        kind: "image",
        image: p
      }, i).catch(Vr);
    } : void 0,
    onClose: h,
    services: o
  }, n), {
    dispose: u
  };
}
function _SS(e) {
  return eum({
    ...e,
    images: e.images.map(vSS)
  });
}
I(), tr(), I(), mi();
async function bSS(e, t) {
  const n = t.richText ? vAv(t.richText) : null;
  n && kCu(t.plainText, n), await e.writeText(t.plainText);
}
function tum(e) {
  const t = e.composer.conversationMap[e.bubbleId];
  return t?.requestId ? t.requestId : e.isLastHumanMessage ? e.composer.latestChatGenerationUUID ?? e.composer.chatGenerationUUID ?? e.composer.createdFromBackgroundAgent?.bcId : e.composer.createdFromBackgroundAgent?.bcId;
}
function ySS(e) {
  const t = {
      plainText: e.promptText,
      richText: e.promptRichText
    },
    n = e.selectedText ? [{
      id: "copySelection",
      label: "Copy",
      onSelect: () => {
        e.clipboardService.writeText(e.selectedText);
      }
    }] : [];
  return CAt({
    addToChat: e.addToChat,
    copy: [...n, {
      id: "composer.standalone.copyPrompt",
      label: "Copy Prompt",
      onSelect: () => {
        bSS(e.clipboardService, t);
      }
    }, {
      id: "composer.standalone.copyRequestId",
      label: "Copy Request ID",
      onSelect: () => {
        if (e.requestId === void 0) {
          e.notificationService.notify({
            message: "No request ID found",
            severity: _i.Info
          });
          return;
        }
        e.clipboardService.writeText(e.requestId), e.notificationService.notify({
          message: "Request ID copied to clipboard",
          severity: _i.Info
        });
      }
    }]
  });
}
z1t(), CC(), q1t(), Tg(), eh(), I(), uu(), Xn(), I(), Jt(), we(), hi(), Qt(), nt(), Na(), Vn(), us(), BA(), Bx(), Xn(), vB(), rl(), KKt(), I(), Ve(), Ve(), ti(), xo(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), Rb(), zo(), Si(), xo(), we(), A5(), Ar(), Qt(), Xn(), Yy(), xae(), I();
function num(e) {
  return e.diff?.fileContentsOmitted === !0 ? !0 : (e.submoduleDiffs ?? []).some(t => !t.errored && t.diff?.fileContentsOmitted === !0);
}
var SSS = "Diff too large to display",
  kSS = "It has too many files, or some files are too large",
  oda = `${SSS}. ${kSS}.`;
dB(), I(), I(), ti();
function ada(e) {
  const t = wSS(e.cacheKey),
    [n, i] = $t(t.hasValue ? t.value : e.defaultValue),
    [r, s] = $t(!t.isInitialized),
    o = async () => {
      try {
        const a = await e.fetchValue();
        t.value = a, t.hasValue = !0, i(() => a);
      } catch (a) {
        console.error("useCachedAsyncValue fetch error:", a), t.value = e.defaultValue, t.hasValue = !0, i(() => e.defaultValue);
      } finally {
        t.isInitialized = !0, s(!1);
      }
    };
  return il(() => {
    if (o(), e.onInvalidate) {
      const a = e.onInvalidate();
      a && Rn(() => {
        a.dispose();
      });
    }
  }), {
    value: n,
    isLoading: r,
    refetch: o
  };
}
var cda = new Map();
function wSS(e) {
  return cda.has(e) || cda.set(e, {
    value: void 0,
    hasValue: !1,
    isInitialized: !1
  }), cda.get(e);
}
I(), Il();
function TSS(e) {
  return e ? "Commit is unavailable until there are reviewable changes" : "Install Git to enable committing from Review Changes";
}
async function ESS(e) {
  return (await e.isGithubRepo()) ? !0 : Ujt(await e.getGitUpstreamURL());
}
async function ium(e, t) {
  try {
    return (await e.executeGitCommand(t, ["rev-parse", "--verify", "--quiet", "HEAD"], {
      caller: "ReviewChangesCommitButton.readHeadRevision",
      retry: !1
    })).trim() || void 0;
  } catch {
    return;
  }
}
function ISS({
  headBefore: e,
  headAfter: t
}) {
  return t !== void 0 && t !== e;
}
function xSS(e) {
  const {
    value: t,
    isLoading: n
  } = ada({
    cacheKey: "git:canCreatePullRequest",
    fetchValue: async () => (e.hasGitContextProvider() || (await e.waitForGitContextProvider()), ESS(e)),
    defaultValue: !1
  });
  return {
    canCreatePullRequest: t,
    isLoading: n
  };
}
I();
function rum(e) {
  const t = async () => {
      if (!e.hasGitContextProvider()) return !1;
      const s = await e.getGitStatusRaw();
      return s ? s.split(`
`).filter(a => a.length > 0).some(a => a[0] !== " " && a[0] !== "?") : !1;
    },
    {
      value: n,
      isLoading: i,
      refetch: r
    } = ada({
      cacheKey: "git:stagedChanges",
      fetchValue: t,
      defaultValue: !1,
      onInvalidate: () => e.onDidRunGitStatus(() => {
        r();
      })
    });
  return {
    hasStagedChanges: n,
    isLoading: i
  };
}
CC(), GLe(), wF(), ho(), I();
var bqn = (e, t) => e.getComposerData(t)?.bugIds ?? [],
  sum = (e, t) => {
    const n = e.getComposerData(t)?.bugIds;
    n && n.length > 0 && e.updateComposerData(t, {
      bugIds: void 0
    });
  },
  ASS = e => {
    e.analyticsService.trackEvent("bug_bot.panel_impression", void 0);
  },
  RSS = e => {
    e.analyticsService.trackEvent("bug_bot.panel_mounted", void 0);
  },
  oum = (e, t, n) => {
    e.analyticsService.trackEvent("bug_bot.diff_accepted", {
      bug_ids: t,
      composerId: n.composerId,
      linesAdded: n.linesAdded,
      linesRemoved: n.linesRemoved,
      fileExtension: n.fileExtension,
      model: n.model,
      uiSource: n.uiSource,
      composerRequestID: n.composerRequestID,
      promptBarID: n.promptBarID,
      isWorktree: n.isWorktree,
      source: n.source
    });
  },
  aum = (e, t, n) => {
    e.analyticsService.trackEvent("bug_bot.diff_rejected", {
      bug_ids: t,
      composerId: n.composerId,
      linesAdded: n.linesAdded,
      linesRemoved: n.linesRemoved,
      fileExtension: n.fileExtension,
      model: n.model,
      uiSource: n.uiSource,
      composerRequestID: n.composerRequestID,
      promptBarID: n.promptBarID,
      isWorktree: n.isWorktree,
      source: n.source
    });
  },
  MSS = (e, t, n) => {
    e.analyticsService.trackEvent("bug_bot.diff_displayed", {
      bug_ids: t,
      composerId: n.composerId,
      linesAdded: n.linesAdded,
      linesRemoved: n.linesRemoved,
      fileExtension: n.fileExtension,
      model: n.model,
      uiSource: n.uiSource,
      composerRequestID: n.composerRequestID,
      promptBarID: n.promptBarID,
      isWorktree: n.isWorktree,
      source: n.source
    });
  },
  cum = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.run_ide_bug_finder_panel", {
      entry: t
    });
  },
  DSS = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.on_bugs_found", {
      issue_count: t
    });
  },
  PSS = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.url_resolution_failed", t);
  },
  lum = (e, t) => {
    e.analyticsService.trackEvent("review_changes.opened", {
      entrypoint: "bugbot_pane",
      composer_id: t
    });
  },
  uum = e => {
    e.analyticsService.trackEvent("bug_bot.fix_ide_bug_sidebar", void 0);
  },
  dum = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.fix_in_cursor", t);
  },
  hum = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.dismiss_ide_bug_sidebar", t);
  },
  pum = e => {
    e.analyticsService.trackEvent("bug_bot.fix_all_ide_bugs_sidebar", void 0);
  },
  LSS = e => {
    e.analyticsService.trackEvent("bug_bot.learn_more_clicked", void 0);
  },
  NSS = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.run_review_clicked", {
      entry: t
    });
  },
  OSS = (e, t) => {
    e.analyticsService.trackEvent("bug_bot.review_again_clicked", {
      entry: t
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), ho(), Jw(), I(), Ve(), Ve(), Ve(), ti();
var FSS = Et('<svg width=14 height=14 viewBox="0 0 14 14"><circle cx=7 cy=7 r=6 fill=none stroke=currentColor stroke-width=1.5 opacity=0.25></circle><circle cx=7 cy=7 r=6 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round>');
function lda(e) {
  const n = 2 * Math.PI * 6,
    i = He(() => {
      const r = n - n * e.progress / 100;
      return Math.max(0, Math.min(n, r));
    });
  return (() => {
    var r = FSS(),
      s = r.firstChild,
      o = s.nextSibling;
    return r.style.setProperty("transform", "rotate(-90deg)"), r.style.setProperty("display", "block"), o.style.setProperty("transition", "stroke-dashoffset 0.2s ease"), Dn(a => {
      var c = `circular-progress-indicator ${e.class || ""}`,
        l = n.toString(),
        u = i();
      return c !== a.e && Bs(r, "class", a.e = c), l !== a.t && Bs(o, "stroke-dasharray", a.t = l), u !== a.a && Bs(o, "stroke-dashoffset", a.a = u), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), r;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Rb(), Si(), Ar(), xae(), sd(), ho(), Jw(), kB(), b_(), Sae();
var BSS = Et("<button class=bugbot-branch-trigger tabindex=-1><span class=bugbot-branch-trigger-text></span><span>"),
  USS = Et("<div class=bugbot-deep-review-row><span class=bugbot-deep-review-text>Approach"),
  $SS = Et('<div class=editor-bugbot-run-btn-chevron title="Select review scope"><span>'),
  HSS = Et("<div class=bugbot-menu-section>"),
  WSS = Et("<div class=bugbot-section-divider>"),
  GSS = Et("<div class=bugbot-menu-section><div class=bugbot-mode-cell><div class=bugbot-mode-cell-label><input><span class=bugbot-mode-text>Agent Changes</span></div></div><div class=bugbot-mode-cell><div class=bugbot-mode-cell-label><input><span class=bugbot-mode-text>Diff Against..."),
  jSS = Et('<div class=bugbot-menu-section><div class=bugbot-mode-cell><div class="bugbot-mode-cell-label bugbot-menu-item"><span class=bugbot-mode-text>Diff Against...'),
  VSS = Et('<div class="editor-bugbot-menu bugbot-review-popup"><div class=bugbot-dropdown-header><textarea class=bugbot-textarea placeholder="Optional Instructions..."></textarea></div><div class=bugbot-dropdown-body></div><div class=bugbot-dropdown-footer><div>'),
  qSS = Et("<span class=scm-review-stop-unified><span class=scm-review-stop-square>"),
  mum = To("agent"),
  gum = To(void 0),
  fum = To([]),
  vum = To(""),
  _um = To(!1),
  bum = To(void 0),
  gCr = e => e.stopPropagation();
function uda(e) {
  return (() => {
    var t = BSS(),
      n = t.firstChild,
      i = n.nextSibling;
    return t.addEventListener("mousedown", r => e.onMouseDown?.(r)), Fe(n, () => e.text), Dn(r => {
      var s = e.disabled,
        o = Ft.asClassName(Oe.chevronDown);
      return s !== r.e && (t.disabled = r.e = s), o !== r.t && Ki(i, r.t = o), r;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })();
}
function yum(e) {
  return (() => {
    var t = USS(),
      n = t.firstChild;
    return t.addEventListener("mousedown", i => {
      if (i.preventDefault(), e.isRunning) return;
      const r = i.currentTarget.querySelector(".bugbot-branch-trigger");
      r && e.onToggle(r.getBoundingClientRect());
    }), Fe(t, _e(uda, {
      get text() {
        return e.deepReview ? "Deep" : "Quick";
      },
      get disabled() {
        return e.isRunning;
      }
    }), null), Dn(i => {
      var r = e.isRunning ? -1 : 0,
        s = e.isRunning;
      return r !== i.e && Bs(t, "tabindex", i.e = r), s !== i.t && Bs(t, "data-disabled", i.t = s), i;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })();
}