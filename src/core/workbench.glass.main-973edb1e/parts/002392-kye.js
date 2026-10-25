function kye() {
  return O2g.hasData(wye.prototype) || F2g.hasData(X9e.prototype);
}
function Y9e() {
  if (!fLl.hasData(TR.prototype)) return !1;
  const t = fLl.getData(TR.prototype);
  return Array.isArray(t) && t.length > 0 && t.every(e => MTe(e.identifier.editor.typeId));
}
var X9e,
  wye,
  O2g,
  F2g,
  fLl,
  d3n = L({
    "composerDnd.js"() {
      "use strict";

      E(), dO(), PTe(), gct(), X9e = class {
        constructor(t) {
          this.bcId = t;
        }
      }, wye = class {
        constructor(t) {
          this.composerId = t;
        }
      }, O2g = TD.getInstance(), F2g = TD.getInstance(), fLl = TD.getInstance();
    }
  });
function B2g(t) {
  const o = .8999999999999999,
    a = [];
  for (let l = 0; l < 8; l++) {
    const u = (l * 45 - 90) * Math.PI / 180,
      d = Math.cos(u),
      h = Math.sin(u),
      p = 5.25 + d * 2.625,
      f = 5.25 + h * 2.625,
      g = 5.25 + d * 4.3785,
      _ = 5.25 + h * 4.3785;
    a.push(`<line x1="${p.toFixed(2)}" y1="${f.toFixed(2)}" x2="${g.toFixed(2)}" y2="${_.toFixed(2)}" stroke="${t}" stroke-width="${o.toFixed(2)}" stroke-linecap="round"/>`);
  }
  return `<svg width="12" height="12" viewBox="0 0 ${10.5.toFixed(2)} ${10.5.toFixed(2)}" xmlns="http://www.w3.org/2000/svg" fill="none">${a.join("")}</svg>`;
}
function qR0() {
  const s = .8999999999999999,
    o = "http://www.w3.org/2000/svg",
    a = document.createElementNS(o, "svg");
  a.setAttribute("width", String(12)), a.setAttribute("height", String(12)), a.setAttribute("viewBox", `0 0 ${10.5.toFixed(2)} ${10.5.toFixed(2)}`), a.setAttribute("fill", "none");
  for (let c = 0; c < 8; c++) {
    const d = (c * 45 - 90) * Math.PI / 180,
      h = Math.cos(d),
      p = Math.sin(d),
      f = 5.25 + h * 2.625,
      g = 5.25 + p * 2.625,
      _ = 5.25 + h * 4.3785,
      b = 5.25 + p * 4.3785,
      y = document.createElementNS(o, "line");
    y.setAttribute("x1", f.toFixed(2)), y.setAttribute("y1", g.toFixed(2)), y.setAttribute("x2", _.toFixed(2)), y.setAttribute("y2", b.toFixed(2)), y.setAttribute("stroke", "currentColor"), y.setAttribute("stroke-width", s.toFixed(2)), y.setAttribute("stroke-linecap", "round"), a.appendChild(y);
  }
  const l = document.createElement("div");
  return l.appendChild(a), l;
}
function U2g(t) {
  return t.isBlocked ? yt.question : t.isGenerating || t.isAwaitingBackgroundTaskResume ? uks : t.isDraft ? yt.editTwo : t.isArchived ? yt.archive : yt.checkCircled;
}
var uks,
  j2g,
  $2g,
  zR0,
  gLl = L({
    "agentIconUtils.js"() {
      "use strict";

      E(), vs(), na(), Sn(), uks = {
        id: "loading~spin"
      }, j2g = B2g("#424242"), $2g = B2g("#cccccc"), zR0 = {
        dark: st.parse(`data:image/svg+xml;utf8,${encodeURIComponent($2g)}`),
        light: st.parse(`data:image/svg+xml;utf8,${encodeURIComponent(j2g)}`)
      };
    }
  }),
  xNi,
  H2g = L({
    "composerHistoryActionViewItem.js"() {
      "use strict";

      E(), qn(), xz(), Ve(), g1(), Hl(), xNi = class extends Gve {
        constructor(t, e, n, i, r, s) {
          super(t, e, n), this.getComposerId = i, this.composerService = r, this.composerDataService = s, this.mouseDownListener = this._register(new ei()), this.historyWasOpenOnMouseDown = !1;
        }
        render(t) {
          super.render(t), this.mouseDownListener.value = si(t, Mr.MOUSE_DOWN, () => {
            this.historyWasOpenOnMouseDown = this.isHistoryOpen();
          });
        }
        onClick(t, e = !1) {
          const n = this.historyWasOpenOnMouseDown;
          if (this.historyWasOpenOnMouseDown = !1, !n) {
            super.onClick(t, e);
            return;
          }
          Md.stop(t, !0);
          const i = this.getComposerId(),
            r = i ? this.composerDataService.getHandleIfLoaded(i) : void 0;
          r && this.composerService.hideComposerHistory(r);
        }
        isHistoryOpen() {
          const t = this.getComposerId(),
            e = t ? this.composerDataService.getComposerDataIfLoaded(t) : void 0;
          return !!(e?.shouldShowHistory || e?.shouldShowHistoryEditor);
        }
      }, xNi = Ae([F(4, ep), F(5, no)], xNi);
    }
  }),
  W2g,
  dks,
  vLl = L({
    "ComposerLoading.js"() {
      "use strict";

      E(), ut(), ut(), W2g = Ct("<div class=make-shine>"), dks = t => (() => {
        var e = W2g();
        return e.style.setProperty("display", "flex"), e.style.setProperty("align-items", "center"), e.style.setProperty("justify-content", "center"), e.style.setProperty("gap", "4px"), e.style.setProperty("opacity", "0.5"), e.style.setProperty("height", "100%"), e.style.setProperty("width", "100%"), je(e, () => t.textOverride || "Loading Chat"), e;
      })();
    }
  }),
  G2g,
  q2g,
  _Ll = L({
    "math.js"() {
      "use strict";

      E(), G2g = Math.min, q2g = Math.max;
    }
  });
function z2g(t, e, n) {
  return q2g(t, G2g(e, n));
}
var bLl = L({
    "within.js"() {
      "use strict";

      E(), _Ll();
    }
  }),
  SQt = L({
    "getAlignment.js"() {
      "use strict";

      E();
    }
  }),
  yLl = L({
    "getLengthFromAxis.js"() {
      "use strict";

      E();
    }
  }),
  Hct = L({
    "getSide.js"() {
      "use strict";

      E();
    }
  }),
  kQt = L({
    "getMainAxisFromPlacement.js"() {
      "use strict";

      E(), Hct();
    }
  }),
  VR0 = L({
    "computeCoordsFromPlacement.js"() {
      "use strict";

      E(), SQt(), yLl(), kQt(), Hct();
    }
  }),
  KR0 = L({
    "computePosition.js"() {
      "use strict";

      E(), VR0();
    }
  }),
  YR0 = L({
    "expandPaddingObject.js"() {
      "use strict";

      E();
    }
  }),
  SLl = L({
    "getPaddingObject.js"() {
      "use strict";

      E(), YR0();
    }
  });
function XR0(t) {
  return {
    ...t,
    top: t.y,
    left: t.x,
    right: t.x + t.width,
    bottom: t.y + t.height
  };
}
var kLl = L({
    "rectToClientRect.js"() {
      "use strict";

      E();
    }
  }),
  h3n = L({
    "detectOverflow.js"() {
      "use strict";

      E(), SLl(), kLl();
    }
  }),
  QR0 = L({
    "arrow.js"() {
      "use strict";

      E(), SQt(), yLl(), kQt(), SLl(), bLl();
    }
  }),
  V2g,
  ZR0,
  K2g = L({
    "enums.js"() {
      "use strict";

      E(), V2g = ["top", "right", "bottom", "left"], ZR0 = V2g.reduce((t, e) => t.concat(e, `${e}-start`, `${e}-end`), []);
    }
  }),
  wLl = L({
    "getOppositePlacement.js"() {
      "use strict";

      E();
    }
  }),
  Y2g = L({
    "getAlignmentSides.js"() {
      "use strict";

      E(), SQt(), yLl(), kQt(), wLl();
    }
  }),
  CLl = L({
    "getOppositeAlignmentPlacement.js"() {
      "use strict";

      E();
    }
  }),
  JR0 = L({
    "autoPlacement.js"() {
      "use strict";

      E(), h3n(), K2g(), SQt(), Y2g(), CLl(), Hct();
    }
  }),
  e20 = L({
    "getExpandedPlacements.js"() {
      "use strict";

      E(), CLl(), wLl();
    }
  }),
  t20 = L({
    "getOppositeAxisPlacements.js"() {
      "use strict";

      E(), SQt(), CLl(), Hct();
    }
  }),
  n20 = L({
    "flip.js"() {
      "use strict";

      E(), h3n(), Y2g(), e20(), t20(), wLl(), Hct();
    }
  }),
  i20 = L({
    "hide.js"() {
      "use strict";

      E(), h3n(), K2g();
    }
  }),
  r20 = L({
    "inline.js"() {
      "use strict";

      E(), kQt(), SLl(), Hct(), _Ll(), kLl();
    }
  }),
  s20 = L({
    "offset.js"() {
      "use strict";

      E(), SQt(), kQt(), Hct();
    }
  }),
  o20 = L({
    "getCrossAxis.js"() {
      "use strict";

      E();
    }
  }),
  a20 = L({
    "shift.js"() {
      "use strict";

      E(), h3n(), o20(), kQt(), Hct(), bLl();
    }
  }),
  l20 = L({
    "size.js"() {
      "use strict";

      E(), h3n(), SQt(), kQt(), Hct(), _Ll();
    }
  }),
  c20 = L({
    "core.js"() {
      "use strict";

      E(), KR0(), h3n(), QR0(), JR0(), n20(), i20(), r20(), s20(), a20(), l20(), kLl();
    }
  });
function wQt(t) {
  return t.ownerDocument?.defaultView || Qr(t);
}
var ANi = L({
  "getWindow.js"() {
    "use strict";

    E(), qn();
  }
});
function u20(t) {
  return wQt(t).getComputedStyle(t);
}
var X2g = L({
    "getComputedStyle.js"() {
      "use strict";

      E(), ANi();
    }
  }),
  d20 = L({
    "node.js"() {
      "use strict";

      E(), ANi();
    }
  });
function Q2g(t) {
  return t instanceof wQt(t).HTMLElement;
}
function TLl(t) {
  return t instanceof wQt(t).Element;
}
function h20() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
var RNi = L({
    "is.js"() {
      "use strict";

      E(), X2g(), ANi(), d20();
    }
  }),
  PNi,
  Z2g = L({
    "math.js"() {
      "use strict";

      E(), PNi = Math.round;
    }
  });
function p20(t) {
  const e = u20(t);
  let n = parseFloat(e.width) || 0,
    i = parseFloat(e.height) || 0;
  const r = Q2g(t),
    s = r ? t.offsetWidth : n,
    o = r ? t.offsetHeight : i,
    a = PNi(n) !== s || PNi(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    fallback: a
  };
}
var m20 = L({
  "getCssDimensions.js"() {
    "use strict";

    E(), X2g(), RNi(), Z2g();
  }
});
function J2g(t) {
  return TLl(t) ? t : t.contextElement;
}
var ePg = L({
  "unwrapElement.js"() {
    "use strict";

    E(), RNi();
  }
});
function ELl(t) {
  const e = J2g(t);
  if (!Q2g(e)) return ILl;
  const n = e.getBoundingClientRect(),
    {
      width: i,
      height: r,
      fallback: s
    } = p20(e);
  let o = (s ? PNi(n.width) : n.width) / i,
    a = (s ? PNi(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
var ILl,
  f20 = L({
    "getScale.js"() {
      "use strict";

      E(), m20(), RNi(), Z2g(), ePg(), ILl = {
        x: 1,
        y: 1
      };
    }
  });
function g20(t, e = !0, n) {
  if (!h20()) return xLl;
  const i = t ? wQt(t) : Ut;
  return !n || e && n !== i ? xLl : {
    x: i.visualViewport?.offsetLeft || 0,
    y: i.visualViewport?.offsetTop || 0
  };
}
var xLl,
  v20 = L({
    "getVisualOffsets.js"() {
      "use strict";

      E(), Ns(), ANi(), RNi(), xLl = {
        x: 0,
        y: 0
      };
    }
  });
function ALl(t, e = !1, n = !1, i) {
  const r = t.getBoundingClientRect(),
    s = J2g(t);
  let o = ILl;
  e && (i ? TLl(i) && (o = ELl(i)) : o = ELl(t));
  const a = g20(s, n, i);
  let l = (r.left + a.x) / o.x,
    c = (r.top + a.y) / o.y,
    u = r.width / o.x,
    d = r.height / o.y;
  if (s) {
    const h = wQt(s),
      p = i && TLl(i) ? wQt(i) : i;
    let f = h.frameElement;
    for (; f && i && p !== h;) {
      const g = ELl(f),
        _ = f.getBoundingClientRect(),
        b = h.getComputedStyle(f);
      _.x += (f.clientLeft + parseFloat(b.paddingLeft)) * g.x, _.y += (f.clientTop + parseFloat(b.paddingTop)) * g.y, l *= g.x, c *= g.y, u *= g.x, d *= g.y, l += _.x, c += _.y, f = wQt(f).frameElement;
    }
  }
  return XR0({
    width: u,
    height: d,
    x: l,
    y: c
  });
}
var _20 = L({
  "getBoundingClientRect.js"() {
    "use strict";

    E(), c20(), f20(), v20(), ANi(), RNi(), ePg();
  }
});
function p3n(t) {
  return {
    hasMcpServers: !!t.mcpServers?.length,
    hasSkillsOrRules: !!t.skills?.length || !!t.rules?.length,
    hasCommands: !!t.commands?.length,
    hasSubagents: !!t.subagents?.length
  };
}
async function RLl(t, e) {
  const n = r => Promise.race([r, new Promise(s => setTimeout(s, tPg))]),
    i = [];
  e.hasMcpServers && i.push(n(t.get(Iw).refreshPluginServersAndWait())), e.hasSkillsOrRules && i.push(n(t.get(SR).refresh())), e.hasCommands && i.push(n(t.get(TV).refresh())), e.hasSubagents && i.push(n(t.get(YPe).reload())), await Promise.all(i);
}
var tPg,
  m3n = L({
    "waitForPluginComponents.js"() {
      "use strict";

      E(), DV(), Nze(), kie(), xw(), tPg = 5e3;
    }
  });
function MNi(t) {
  t.allowNextEmptyInstalledSnapshot(), t.notifyPluginsChanged();
}
function DNi(t) {
  const e = t.name ?? t.displayName;
  if (!e) return "";
  const n = t.marketplace;
  return n?.name === "cursor-public" ? e : n?.name ? `${n.name}/${e}` : e;
}
async function b20(t) {
  const {
      scope: e,
      source: n,
      pluginsProviderService: i,
      cursorAuthenticationService: r,
      variables: s
    } = t,
    o = n.parsedPlugin.sourceGitUrl,
    a = n.parsedPlugin.sourceGitRef;
  if (e === "project") {
    await i.installProjectPlugin({
      type: "third-party",
      key: n.pluginKey,
      gitInfo: {
        gitUrl: o || n.repositoryUrl,
        gitRef: a || n.gitRef,
        gitPath: n.gitPath
      }
    });
    return;
  }
  const l = await r.dashboardClient(),
    c = {
      headers: bh(xi())
    },
    d = (await l.registerMarketplaceAndPlugins(new Xqt({
      gitUrl: n.repositoryUrl,
      gitRef: n.gitRef,
      marketplaceName: n.marketplaceName,
      plugins: [new _In({
        name: n.parsedPlugin.name,
        displayName: n.parsedPlugin.displayName,
        description: n.parsedPlugin.description,
        gitPath: n.parsedPlugin.gitPath,
        gitUrl: o ?? "",
        gitRef: a ?? "",
        skills: n.parsedPlugin.skills,
        subagents: n.parsedPlugin.subagents,
        hooks: n.parsedPlugin.hooks,
        rules: n.parsedPlugin.rules,
        mcpServers: n.parsedPlugin.mcpServers,
        commands: n.parsedPlugin.commands,
        logoUrl: n.parsedPlugin.logoUrl,
        variables: n.parsedPlugin.variables
      })]
    }), c)).plugins[0];
  if (!d) throw new Error("Plugin registration failed");
  if (e === "team") {
    const h = r.getTeamId();
    if (!h) {
      if (t.allowUserFallbackWhenTeamIdMissing) return await l.installUserPlugin(new Uot({
        pluginId: d.pluginId,
        variables: s ? _h.fromJson(s) : void 0
      }), c), d.pluginId;
      throw new Error("No team ID available");
    }
    return await l.installTeamPlugin(new vIn({
      pluginId: d.pluginId,
      teamId: h
    }), c), d.pluginId;
  }
  return await l.installUserPlugin(new Uot({
    pluginId: d.pluginId,
    variables: s ? _h.fromJson(s) : void 0
  }), c), d.pluginId;
}
function y20(t, e) {
  const n = e.trim().toLowerCase();
  if (n.length === 0) return;
  const i = t.filter(o => tas(o.marketplace?.name)),
    r = i.find(o => o.name === e);
  if (r !== void 0) return r;
  const s = i.filter(o => o.name.trim().toLowerCase() === n || (o.displayName ?? "").trim().toLowerCase() === n);
  if (s.length === 1) return s[0];
  if (i.length === 1) return i[0];
}
async function nPg(t) {
  const {
      pluginName: e,
      cursorAuthenticationService: n
    } = t,
    r = await (await n.dashboardClient()).listMarketplacePlugins(new VCt({
      search: e
    }), {
      headers: bh(xi())
    });
  return y20(r.plugins, e);
}
async function S20(t) {
  const {
      pluginName: e,
      pluginsProviderService: n,
      cursorAuthenticationService: i
    } = t,
    r = await n.getEffectiveInstalledPlugins(!0),
    s = r.find(p => tas(p.plugin.marketplace?.name) && p.plugin.name === e);
  if (s) return {
    status: "already-installed",
    components: p3n(s.plugin)
  };
  const o = await nPg({
    pluginName: e,
    cursorAuthenticationService: i
  });
  if (!o) return {
    status: "not-found"
  };
  const a = o.id.toString(),
    l = r.find(p => p.plugin.id.toString() === a);
  if (l) return {
    status: "already-installed",
    components: p3n(l.plugin)
  };
  const d = (await (await i.dashboardClient()).installUserPlugin(new Uot({
      pluginId: o.id
    }), {
      headers: bh(xi())
    })).install?.plugin,
    h = xF(d || o);
  return d && n.upsertInstalledPluginInCache({
    plugin: h,
    sources: ["user"]
  }), MNi(n), {
    status: "installed",
    plugin: h,
    components: p3n(h)
  };
}
var CQt = L({
  "pluginInstallHelpers.js"() {
    "use strict";

    E(), lp(), hr(), Mu(), ta(), fT(), jbe(), m3n();
  }
});
function k20(t) {
  return t.hasMcpServers || t.hasSkillsOrRules || t.hasCommands || t.hasSubagents;
}
function w20(t) {
  if (t.scope === "project") return t.excludeTargetWorkspace ? [] : [t.targetWorkspaceIdentifier];
  const e = [],
    n = new Set(),
    i = r => {
      n.has(r.id) || (n.add(r.id), e.push(r));
    };
  for (const r of t.workspaceCollectionService.getMaterializedWorkspaceIdentifiers()) i(r);
  return i(t.targetWorkspaceIdentifier), t.excludeTargetWorkspace ? e.filter(r => r.id !== t.targetWorkspaceIdentifier.id) : e;
}
async function hks({
  workspaceCollectionService: t,
  targetWorkspaceIdentifier: e,
  scope: n,
  components: i,
  excludeTargetWorkspace: r
}) {
  if (!k20(i)) return;
  const s = w20({
    workspaceCollectionService: t,
    targetWorkspaceIdentifier: e,
    scope: n,
    excludeTargetWorkspace: r
  });
  if (s.length === 0) return;
  const a = (await Promise.allSettled(s.map(async l => {
    var c = [];
    try {
      await rPg(c, await t.createWorkspaceReference(l, Oc.Customizations)).object.instantiationService.invokeFunction(f => RLl(f, i));
    } catch (h) {
      var u = h,
        d = !0;
    } finally {
      sPg(c, u, d);
    }
  }))).filter(l => l.status === "rejected").map(l => l.reason);
  if (a.length > 0) throw new AggregateError(a, "Failed to refresh plugin components across one or more Glass workspaces");
}
async function iPg(t) {
  let e = !1;
  try {
    await hks({
      workspaceCollectionService: t.workspaceCollectionService,
      targetWorkspaceIdentifier: t.targetWorkspaceIdentifier,
      scope: t.scope,
      components: t.components,
      excludeTargetWorkspace: !1
    });
  } catch (n) {
    if (!t.components.hasMcpServers) throw n;
    t.logService.warn(`${t.logPrefix} first component refresh pass failed; continuing to MCP settling pass:`, n), e = !0;
  }
  return t.components.hasMcpServers && (await hks({
    workspaceCollectionService: t.workspaceCollectionService,
    targetWorkspaceIdentifier: t.targetWorkspaceIdentifier,
    scope: t.scope,
    components: {
      hasMcpServers: !0,
      hasSkillsOrRules: !1,
      hasCommands: !1,
      hasSubagents: !1
    },
    excludeTargetWorkspace: !1
  })), {
    firstPassFailed: e
  };
}
var PLl,
  MLl,
  rPg,
  sPg,
  DLl = L({
    "refreshPluginComponentsAcrossWorkspaces.js"() {
      "use strict";

      E(), m3n(), zd(), PLl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), MLl = t => {
        throw TypeError(t);
      }, rPg = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && MLl("Object expected");
          var i, r;
          n && (i = e[PLl("asyncDispose")]), i === void 0 && (i = e[PLl("dispose")], n && (r = i)), typeof i != "function" && MLl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, sPg = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      };
    }
  });
function C20(t) {
  hks({
    workspaceCollectionService: t.workspaceCollectionService,
    targetWorkspaceIdentifier: t.targetWorkspaceIdentifier,
    scope: t.scope,
    components: t.components,
    excludeTargetWorkspace: !0
  }).catch(e => {
    console.error(`[${t.loggerName}] Failed to refresh plugin components in other workspaces:`, e);
  });
}
function NNi(t) {
  t.isGlass && C20({
    workspaceCollectionService: t.workspaceCollectionService,
    targetWorkspaceIdentifier: _w(t.workspaceContextService.getWorkspace()),
    scope: t.scope,
    components: p3n(t.plugin),
    loggerName: t.loggerName
  });
}
async function T20(t) {
  const e = BigInt(t.plugin.id);
  let n = !1;
  if (t.scope === "team") {
    const i = t.cursorAuthenticationService.getTeamId();
    if (!i) throw new Error("No team ID available");
    const r = await t.grpcProvider.installTeamPlugin({
      teamId: i,
      pluginId: e
    });
    r.install?.plugin && (t.pluginsProviderService.upsertInstalledPluginInCache({
      plugin: xF(r.install.plugin),
      sources: ["team"]
    }), n = !0);
  } else {
    const i = await t.grpcProvider.installUserPlugin({
      pluginId: e,
      variables: t.variables !== void 0 ? _h.fromJson(t.variables) : void 0
    });
    i.install?.plugin && (t.pluginsProviderService.upsertInstalledPluginInCache({
      plugin: xF(i.install.plugin),
      sources: ["user"]
    }), n = !0);
  }
  n ? t.pluginsProviderService.notifyPluginsChangedWithoutRefetch() : MNi(t.pluginsProviderService), NNi({
    isGlass: t.isGlass,
    workspaceCollectionService: t.workspaceCollectionService,
    workspaceContextService: t.workspaceContextService,
    plugin: t.plugin,
    scope: t.scope,
    loggerName: t.loggerName
  });
}
function NLl(t) {
  if (t instanceof Error && "details" in t) {
    const e = t.details;
    if (Array.isArray(e) && e.length > 0) {
      const n = e[0],
        i = n?.debug?.details ?? n?.details,
        r = i?.detail;
      if (typeof r == "string" && r.length > 0) return r;
      const s = i?.title;
      if (typeof s == "string" && s.length > 0) return s;
    }
  }
  if (t instanceof Error && "rawMessage" in t && typeof t.rawMessage == "string") {
    const e = t.rawMessage;
    if (e && e !== "Error" && e.length > 0) return e;
  }
  if (t instanceof Error && t.message && t.message !== "Error") return t.message;
}
function LNi(t) {
  const {
      notificationService: e,
      commandService: n,
      operation: i,
      pluginDisplayName: r
    } = t,
    s = t.error ? NLl(t.error) : void 0;
  e.notify({
    severity: ii.Error,
    message: i === "mcp-auth" ? `Failed to authenticate MCP server for ${r}, please try again or reload the window.` : `Failed to ${i} ${r}, please try again or reload the window.`,
    source: s,
    actions: {
      primary: [{
        id: "reloadWindow",
        label: "Reload",
        tooltip: "Reload the window",
        class: void 0,
        enabled: !0,
        run: () => n.executeCommand("workbench.action.reloadWindow")
      }]
    }
  });
}
function aAt(t) {
  t.telemetryService.publicLogCapture("plugins.operation.failure", {
    operation: t.operation,
    surface: t.surface,
    scope: t.scope,
    pluginId: t.pluginId
  });
}
var oPg,
  TQt = L({
    "pluginOperationHelpers.js"() {
      "use strict";

      E(), hr(), wr(), Gs(), CQt(), jbe(), DLl(), m3n(), oPg = ["project", "team", "user"];
    }
  });
function E20(t) {
  const e = as(),
    [n, i] = Yt(!1),
    r = t.nonReactiveDelay;
  return tu(() => {
    if (r === 0) {
      i(!0), t.onLoad?.();
      return;
    }
    const s = e.window.requestIdleCallback(() => {
      i(!0), t.onLoad?.();
    }, {
      timeout: r
    });
    Zn(() => clearTimeout(s));
  }), Ie(Bt, {
    get when() {
      return n();
    },
    get fallback() {
      return t.fallback;
    },
    get children() {
      return t.children;
    }
  });
}
var I20 = L({
  "delayedLoad.js"() {
    "use strict";

    E(), ut(), _i(), Vo();
  }
});
function LLl(t) {
  return {
    kind: "queue-item",
    targetId: t.targetId,
    snapshot: {
      text: t.text,
      richText: t.richText,
      context: t.context
    },
    ...(t.restoreSnapshot ? {
      restoreSnapshot: t.restoreSnapshot
    } : {})
  };
}
function aPg(t) {
  return {
    kind: "goal",
    targetId: t.targetId,
    editId: t.editId,
    snapshot: {
      text: t.objective,
      richText: "",
      context: t.emptyContext
    },
    restoreSnapshot: t.restoreSnapshot
  };
}
function lPg(t) {
  return {
    inputEditSession: t,
    editingQueueItemId: void 0,
    editingQueueItemSnapshot: void 0,
    text: t.snapshot.text,
    richText: t.snapshot.richText,
    context: t.snapshot.context
  };
}
function OLl(t) {
  return {
    inputEditSession: void 0,
    editingQueueItemSnapshot: void 0,
    text: t.restoreSnapshot.text,
    richText: t.restoreSnapshot.richText,
    context: t.restoreSnapshot.context
  };
}
function UTe(t) {
  if (t.inputEditSession) return t.inputEditSession;
  const e = t.editingQueueItemSnapshot;
  if (!(!e || t.editingQueueItemId !== e.id)) return LLl({
    targetId: e.id,
    text: e.query,
    richText: e.richText,
    context: e.contextSnapshot
  });
}
function HV(t) {
  const e = UTe(t);
  return e?.kind === "queue-item" ? e : void 0;
}
function lAt(t) {
  const e = UTe(t);
  return e?.kind === "goal" ? e : void 0;
}
function pks(t) {
  return {
    inputEditSession: t,
    editingQueueItemSnapshot: {
      id: t.targetId,
      query: t.snapshot.text,
      richText: t.snapshot.richText,
      contextSnapshot: t.snapshot.context
    }
  };
}
function f3n() {
  return {
    inputEditSession: void 0,
    editingQueueItemSnapshot: void 0
  };
}
function x20(t) {
  return {
    ...f3n(),
    editingQueueItemId: void 0,
    text: t.restoreSnapshot?.text ?? "",
    richText: t.restoreSnapshot?.richText ?? "",
    ...(t.restoreSnapshot ? {
      context: t.restoreSnapshot.context
    } : {})
  };
}
function cPg(t) {
  const e = t.draftObjective.trim();
  return e.length === 0 ? {
    action: "keep-editing"
  } : !t.canMutate || t.currentGoal?.id !== t.session.targetId ? {
    action: "cancel-stale"
  } : e === t.currentGoal.objective.trim() ? {
    action: "cancel-unchanged"
  } : {
    action: "submit",
    objective: e
  };
}
function g3n(t) {
  return ONi(t, {
    queueItem: () => ({
      bannerLabel: "Editing queued message",
      placeholder: "Editing queued message...",
      cancelLabel: "Cancel",
      pillLabel: "Editing",
      pillTitle: "Editing queued message"
    }),
    goal: () => ({
      bannerLabel: "Edit Goal",
      placeholder: "Editing goal...",
      cancelLabel: "Cancel",
      pillLabel: "Edit Goal",
      pillTitle: "Editing goal"
    })
  });
}
function ONi(t, e) {
  switch (t.kind) {
    case "queue-item":
      return e.queueItem(t);
    case "goal":
      return e.goal(t);
  }
}
var Bie = L({
  "composerInputEditSession.js"() {
    "use strict";

    E();
  }
});
function Q9e(t) {
  const e = as(),
    n = t,
    i = vt(() => n().data);
  return {
    composerDataHandle: n,
    currentComposer: i,
    updateCurrentComposer: r => {
      e.composerDataService.updateComposerData(n(), r);
    },
    composerId: () => ws(() => n().data.composerId)
  };
}
function v3n(t) {
  const e = as(),
    n = t,
    i = vt(() => n().data),
    r = d => {
      e.composerDataService.updateComposerData(n(), d);
    },
    s = vt(() => e.composerModesService.getComposerUnifiedMode(n().composerId)),
    o = vt(() => e.composerModesService.getMode(s())),
    a = vt(() => e.modelConfigService.getModelConfig("composer").modelName),
    l = vt(() => {
      const d = s();
      return e.composerModesService.getModeThinkingLevel(d);
    }),
    c = d => {
      e.composerModesService.setModeThinkingLevel(s(), d);
    },
    u = vt(() => i().composerId);
  return {
    composerDataHandle: n,
    currentComposer: i,
    updateCurrentComposer: r,
    unifiedMode: s,
    model: a,
    thinkingLevel: l,
    setThinkingLevel: c,
    composerMode: o,
    composerId: u
  };
}
function uPg(t) {
  const e = [];
  if (t === void 0) return e;
  for (let n = 0, i = t.length; n < i; n++) e.push(t[n]);
  return e;
}
function A20(t) {
  const e = as(),
    n = Wse(() => uPg(t.currentComposer().subComposerIds), (h, p) => p.includes(h)),
    i = Wse(() => uPg(t.currentComposer().subagentComposerIds), (h, p) => p.includes(h)),
    r = (h, p) => {
      if (p === h || n(p) || i(p)) return !0;
      const f = e.composerDataService.getComposerDataIfLoaded(p),
        g = e.composerDataService.getHandleIfLoaded(p),
        _ = e.composerDataService.allComposersData.allComposers.find(y => y.composerId === p);
      return (f?.subagentInfo?.parentComposerId ?? g?.data.subagentInfo?.parentComposerId ?? _?.subagentInfo?.parentComposerId) === h;
    },
    s = () => {
      const h = t.currentComposer(),
        p = h.selectedSubComposerId;
      return LQa(h) ? t.composerId() : p && r(t.composerId(), p) ? p : t.composerId();
    },
    [o, a] = Yt(s()),
    [l, c] = Yt(void 0);
  jn(() => {
    const h = t.currentComposer(),
      p = t.composerId(),
      f = h.selectedSubComposerId;
    if (LQa(h)) {
      a(p), h.selectedSubComposerId !== void 0 && t.composerDataHandle().setData("selectedSubComposerId", void 0);
      return;
    }
    const g = f ? r(p, f) : !1;
    a(f && g ? f : p);
  }), jn(() => {
    const h = o();
    let p = !1;
    if (h === t.composerId()) {
      c(t.composerDataHandle()), Zn(() => {
        p = !0;
      });
      return;
    }
    const f = e.composerDataService.getHandleIfLoaded(h);
    if (f) {
      c(f), Zn(() => {
        p = !0;
      });
      return;
    }
    c(void 0), e.composerDataService.getComposerHandleById(h).then(g => {
      p || c(g ?? void 0);
    }), Zn(() => {
      p = !0;
    });
  });
  const u = vt(() => l() ?? t.composerDataHandle()),
    d = vt(() => {
      const h = o();
      return ((h === t.composerId() ? t.composerDataHandle() : e.composerDataService.getHandleIfLoadedReactive(h))?.data ?? t.currentComposer())?.createdFromBackgroundAgent?.bcId;
    });
  return {
    selectedConversationComposerId: o,
    setSelectedConversationComposerId: a,
    selectedConversationHandle: l,
    resolvedConversationHandle: u,
    resolvedBcId: d
  };
}
var gme = L({
  "useComposerDataHandle.js"() {
    "use strict";

    E(), _i(), Vo(), Vg();
  }
});
function FNi(t) {
  const e = as(),
    {
      composerDataService: n,
      composerCodeBlockService: i
    } = e,
    {
      currentComposer: r,
      composerDataHandle: s
    } = Q9e(t),
    o = vt(() => r()?.status ?? "none"),
    a = vt(() => o() === "generating" ? !1 : Object.values(r()?.codeBlockData ?? {}).some(d => Object.values(d).some(h => h.status === "applying" && !h.isNotApplied))),
    l = d => {
      const h = [];
      for (let p = d.length - 1; p >= 0; p--) {
        const f = d[p];
        if (f.type !== qr.AI) break;
        h.unshift(f);
      }
      return h;
    },
    c = vt(() => {
      if (o() === "generating") return !1;
      const d = n.getLoadedConversation(s());
      if (!d || d.length === 0) return !1;
      const h = l(d);
      if (h.length === 0 || !h.some(_ => {
        const b = _.codeBlocks?.filter(y => !y.unregistered);
        return b && b.length > 0;
      })) return !1;
      const f = o() === "aborted" && h.every(_ => (_.codeBlocks?.length ?? 0) === 0),
        g = h.every(_ => !_.codeBlocks || _.codeBlocks.length === 0 ? !0 : !_.codeBlocks.filter(b => !b.unregistered).some(b => i.getCodeBlockStatus(s(), b.uri, b.codeblockId) !== "cancelled" && i.getCodeBlockStatus(s(), b.uri, b.codeblockId) !== "aborted" && i.getCodeBlockStatus(s(), b.uri, b.codeblockId) !== "rejected"));
      return f || g;
    });
  return vt(() => o() === "generating" ? "generating" : a() ? "applying" : c() ? "cancelled" : o() === "completed" ? "completed" : "cancelled");
}
var BNi = L({
  "useComposerChatStatus.js"() {
    "use strict";

    E(), _i(), ju(), Vo(), gme();
  }
});
function dPg(t) {
  const e = as();
  return vt(() => {
    const i = t();
    if (i) return ws(() => e.composerDataService.allComposersData.allComposers.find(o => o.composerId === i && o.isSpec === !0)?.name);
  });
}
var hPg = L({
  "useProjectName.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function R20(t = {}) {
  const n = as().usageDataService,
    {
      fetchOnMount: i = !0
    } = t;
  return tu(() => {
    n.addConsumer(), i && n.refetch();
  }), Zn(() => {
    n.removeConsumer();
  }), {
    displayMessage: n.displayMessage,
    autoModelSelectedDisplayMessage: n.autoModelSelectedDisplayMessage,
    namedModelSelectedDisplayMessage: n.namedModelSelectedDisplayMessage,
    autoBucketModels: n.autoBucketModels,
    planUsage: n.planUsage,
    spendLimitUsage: n.spendLimitUsage,
    isLoading: n.isLoading,
    error: n.error,
    usageDisplayEnabled: n.usageDisplayEnabled,
    refetch: () => n.refetch()
  };
}
var P20 = L({
  "useUsageData.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function M20(t) {
  const e = new Set();
  for (const n of t) {
    const i = n.toolFormerData;
    if (i) switch (i.tool) {
      case St.MCP:
        for (const r of i.params?.tools ?? []) {
          const s = r.serverName;
          s && e.add(s);
        }
        break;
      case St.LIST_MCP_RESOURCES:
        {
          const r = i.params?.server;
          if (r) {
            e.add(r);
            break;
          }
          for (const s of i.result?.resources ?? []) s.server && e.add(s.server);
          break;
        }
      case St.CALL_MCP_TOOL:
      case St.READ_MCP_RESOURCE:
        {
          const r = i.params?.server;
          r && e.add(r);
          break;
        }
    }
  }
  return e;
}
function D20(t) {
  const e = t.filter(n => {
    const i = n.grouping?.toolFormerTool;
    return i !== void 0 && xds.has(i);
  }).map(n => `${n.bubbleId}${FLl}${n.grouping?.toolFormerStatus ?? ""}`);
  if (e.length !== 0) return e.join(`
`);
}
function N20(t) {
  return t.map(e => e.split(FLl, 1)[0]);
}
async function pPg(t, e) {
  if (t.length === 0) return new Set();
  const n = await e(t);
  return M20(n.bodies.values());
}
async function L20(t, e) {
  return pPg(FPf(t, xds), e);
}
var FLl,
  mPg = L({
    "mcpServersUsedInConversation.js"() {
      "use strict";

      E(), Lu(), Wze(), FLl = "";
    }
  });
function XMe(t, e = {}) {
  const n = Number(t.id);
  return {
    id: Number.isFinite(n) ? n : 0,
    name: t.name,
    displayName: t.displayName,
    description: t.description,
    logoUrl: t.logoUrl,
    publisher: t.publisher,
    skills: t.skills,
    subagents: t.subagents,
    hooks: t.hooks,
    rules: t.rules,
    commands: t.commands,
    mcpServers: t.mcpServers?.map(i => i.name) ?? [],
    curatedCategoryKeys: t.curatedCategoryKeys,
    slashCommandValue: e.slashCommandValue ?? t.name,
    sourceType: e.sourceType ?? (e.thirdPartySource ? "third-party" : "first-party"),
    installedSources: e.installedSources,
    thirdPartySource: e.thirdPartySource
  };
}
function fPg(t, e) {
  return t?.installedPlugins?.find(n => n.plugin.id === e)?.sources;
}
function mks(t, e = "plugin") {
  return t.displayName || t.name || e;
}
function gPg(t) {
  return {
    id: t.id.toString(),
    name: t.name,
    displayName: t.displayName,
    description: t.description ?? "",
    logoUrl: t.logoUrl,
    publisher: t.publisher,
    status: "unspecified",
    tags: [],
    isPublished: !1,
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
    isDeprecated: !1,
    gitUrl: "",
    fullRef: "",
    skills: t.skills ?? [],
    subagents: t.subagents ?? [],
    hooks: t.hooks ?? [],
    rules: t.rules ?? [],
    commands: [],
    mcpServers: [],
    capabilities: [],
    curatedCategoryKeys: [...(t.curatedCategoryKeys ?? [])],
    lifecycleState: "unspecified"
  };
}
function vPg(t) {
  return t.toLowerCase().endsWith(".git") ? t.slice(0, Math.max(0, t.length - 4)) : t;
}
function BLl(t) {
  if (!t) return;
  const e = t.trim();
  if (!e) return;
  const n = e.split("/").filter(Boolean);
  if (!e.includes("://") && !e.startsWith("git@") && n.length >= 2) return `https://github.com/${n[0]}/${vPg(n[1])}`;
  let i = e;
  e.startsWith("git@github.com:") ? i = `https://github.com/${e.slice(15)}` : e.startsWith("ssh://git@github.com/") && (i = `https://github.com/${e.slice(21)}`);
  try {
    const r = new URL(i);
    if (!r.hostname.toLowerCase().includes("github.com")) return e;
    const s = r.pathname.split("/").filter(Boolean).slice(0, 2).map(vPg);
    return s.length < 2 ? void 0 : `https://github.com/${s[0]}/${s[1]}`;
  } catch {
    return;
  }
}
function O20(t) {
  const e = t;
  return BLl(e.repositoryUrl) ?? BLl(e.gitUrl) ?? BLl(e.fullRef);
}