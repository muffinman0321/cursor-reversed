function mwf(t) {
  const e = t.match(dpl);
  return e ? t.slice(e[0].length).replace(/^[\r\n]+/, "") : t;
}
function wEt(t) {
  const e = t.match(dpl);
  if (!e) return {
    hasFrontmatter: !1,
    frontmatter: {},
    body: t
  };
  try {
    const n = e[1] ?? "",
      i = vwf(n),
      r = cKt.load(n, {
        json: !0
      });
    return r == null ? {
      hasFrontmatter: !0,
      frontmatter: {},
      body: mwf(t),
      duplicateKeys: i
    } : typeof r != "object" || Array.isArray(r) ? {
      hasFrontmatter: !1,
      frontmatter: {},
      body: t,
      parseError: "Frontmatter must be a YAML object."
    } : {
      hasFrontmatter: !0,
      frontmatter: r,
      body: mwf(t),
      duplicateKeys: i
    };
  } catch (n) {
    return {
      hasFrontmatter: !1,
      frontmatter: {},
      body: t,
      parseError: n instanceof Error ? n.message : "Failed to parse markdown frontmatter."
    };
  }
}
function fwf(t) {
  return cKt.dump(t, _wf).trimEnd();
}
function gwf(t) {
  const e = t.trim();
  return e.startsWith('"') && e.endsWith('"') || e.startsWith("'") && e.endsWith("'") ? e.slice(1, -1) : e;
}
function vwf(t) {
  const e = new Map(),
    n = [];
  for (const i of t.split(/\r?\n/)) {
    if (/^\s/.test(i) || i.trim() === "" || i.startsWith("#")) continue;
    const r = i.match(/^([^:\n]+):(?:\s|$)/);
    if (!r) continue;
    const s = gwf(r[1]),
      o = (e.get(s) ?? 0) + 1;
    e.set(s, o), o === 2 && n.push(s);
  }
  return n;
}
function XKk(t, e) {
  const n = [],
    i = [],
    r = /.*(?:\r?\n|$)/g;
  let s;
  for (; (s = r.exec(t)) !== null;) {
    const o = s[0];
    if (o === "") break;
    i.push({
      start: s.index,
      end: s.index + o.length,
      text: o.replace(/\r?\n$/, "")
    });
  }
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    if (/^\s/.test(a.text) || a.text.trim() === "" || a.text.startsWith("#")) continue;
    const l = a.text.match(/^([^:\n]+):(?:\s|$)/);
    if (!l || gwf(l[1]) !== e) continue;
    let c = a.end;
    for (let u = o + 1; u < i.length; u++) {
      const d = i[u];
      if (d.text.trim() !== "" && !/^\s/.test(d.text)) {
        c = d.start;
        break;
      }
      c = d.end;
    }
    n.push({
      start: a.start,
      end: c
    });
  }
  return n;
}
function QKk(t, e, n) {
  const i = Object.keys(e),
    r = Object.keys(n);
  if (i.length !== r.length || i.some((u, d) => u !== r[d])) return fcs(n);
  const s = t.match(/^(---[ \t]*\r?\n)([\s\S]*?)(\n?---[ \t]*(?:\r?\n)+)$/);
  if (!s) return fcs(n);
  const [, o, a, l] = s;
  let c = a;
  for (const u of r) {
    if (e[u] === n[u]) continue;
    const d = XKk(c, u);
    if (d.length !== 1) return fcs(n);
    const h = d[0],
      p = fwf({
        [u]: n[u]
      }),
      f = c.slice(h.end);
    c = c.slice(0, h.start) + p + (f.length > 0 && !p.endsWith(`
`) ? `
` : "") + f;
  }
  return o + c + l;
}
function fcs(t) {
  const e = YKk(t ?? {}),
    n = Object.keys(e).length > 0,
    i = fwf(n ? e : {});
  return `---
${n ? `${i}
` : ""}---

`;
}
var dpl,
  _wf,
  gcs = L({
    "markdownFrontmatter.js"() {
      "use strict";

      E(), upl(), dpl = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/, _wf = {
        indent: 2,
        lineWidth: -1,
        quotingType: '"',
        forceQuotes: !1,
        sortKeys: !1
      };
    }
  });
function vcs(t) {
  const e = t?.trim();
  return e || void 0;
}
function bwf(t, e, n) {
  if (!e) return {
    publishedByCursor: !1
  };
  const i = vcs(t?.name);
  return {
    displayName: vcs(t?.displayName) ?? i ?? vcs(n),
    logoUrl: vcs(t?.logoUrl),
    publishedByCursor: i !== void 0 && ywf.has(i.toLowerCase())
  };
}
var ywf,
  Swf = L({
    "pluginPublisherPresentation.js"() {
      "use strict";

      E(), ywf = new Set(["cursor", "cursorai", "anysphere"]);
    }
  });
function elt(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function kwf(t) {
  const e = t === void 0 ? void 0 : elt(String(t));
  return e !== void 0 && /^[1-9]\d*$/.test(e) ? e : void 0;
}
function ZKk(t, e, n) {
  if (t === void 0 || e === void 0) return t;
  const i = elt(e({
    pluginId: n,
    displayName: t.displayName
  }));
  return i === void 0 ? t : {
    ...t,
    logoUrl: i
  };
}
function JKk(t, e) {
  const n = elt(t.displayName) ?? elt(t.name);
  if (n === void 0) return;
  const i = Dmn([t]),
    r = bwf(t.publisher, e, n);
  return {
    displayName: n,
    ...(r.displayName === void 0 ? {} : {
      publisherDisplayName: r.displayName
    }),
    ...(i === void 0 ? {} : {
      logoUrl: i
    }),
    ...(r.publishedByCursor ? {
      publishedByCursor: !0
    } : {})
  };
}
function eYk({
  cache: t,
  pluginId: e,
  pluginName: n
}) {
  const i = elt(e),
    r = elt(n);
  if (i === void 0 && r === void 0) return;
  const s = (t?.installedPlugins ?? []).map(h => h.plugin),
    o = [...s, ...(t?.importedExternalPlugins ?? []).map(h => h.plugin), ...(t?.installedCursorThirdPartyPlugins ?? []).map(h => h.plugin)],
    a = i === void 0 ? void 0 : o.find(h => h.id !== void 0 && elt(String(h.id)) === i),
    l = r?.toLowerCase(),
    c = a ?? (l === void 0 ? void 0 : o.find(h => elt(h.name)?.toLowerCase() === l || elt(h.displayName)?.toLowerCase() === l)),
    u = c === void 0 ? void 0 : JKk(c, c === a && s.includes(c));
  if (c !== void 0 && u !== void 0) {
    const h = c === a ? kwf(c.id) : void 0;
    return h === void 0 ? {
      attribution: u
    } : {
      pluginId: h,
      attribution: u
    };
  }
  if (r === void 0) return;
  const d = kwf(e);
  return d === void 0 ? {
    attribution: {
      displayName: r
    }
  } : {
    pluginId: d,
    attribution: {
      displayName: r
    }
  };
}
var tYk = L({
  "slashMenuPluginAttribution.js"() {
    "use strict";

    E(), _a(), Swf();
  }
});
import wwf from "./react-runtime/react/esm-index-production.js";
function nYk(t, e) {
  const n = e?.map(i => `${i.path}\0${i.pathCaseSensitive}\0${i.repoScopeId ?? ""}`).join(`
`) ?? "";
  return `${t ?? ""}\0${n}`;
}
function Cwf(t) {
  if (t.observer !== void 0) try {
    t.observer({
      source: t.source,
      outcome: t.outcome,
      durationMs: Math.max(0, t.now() - t.startedAtMs),
      itemCount: t.itemCount
    });
  } catch {}
}
async function hpl(t) {
  const e = t.now();
  let n = !1;
  const i = s => {
      if (n) return;
      n = !0;
      const o = s.settledAtMs ?? t.now();
      Cwf({
        observer: t.observer,
        source: t.source,
        outcome: s.outcome,
        startedAtMs: e,
        itemCount: s.itemCount,
        now: () => o
      });
    },
    r = t.observer === void 0 ? void 0 : setTimeout(() => {
      i({
        outcome: "timeout",
        itemCount: 0
      });
    }, xwf);
  try {
    const s = await zN(t.fetchItems(), t.token),
      o = t.countItems?.(s) ?? s.length,
      a = t.now();
    return {
      items: s,
      report: () => {
        t.token.isCancellationRequested || i({
          outcome: o > 0 ? "available" : "empty",
          itemCount: o,
          settledAtMs: a
        });
      }
    };
  } catch (s) {
    const o = t.now();
    return {
      items: [],
      report: () => {
        t.token.isCancellationRequested || Ra(s) || i({
          outcome: "error",
          itemCount: 0,
          settledAtMs: o
        });
      }
    };
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}
function iYk(t) {
  const e = {};
  try {
    for (const n of t.allServers()) e[n.identifier] = n.name;
  } catch {}
  return e;
}
function zpe(t) {
  return t.replace(/\\/g, "/");
}
function rYk({
  normalizedFullPath: t,
  folderPath: e,
  pathCaseSensitive: n
}) {
  if (!e) return !1;
  const i = n ? t : t.toLowerCase(),
    r = n ? e : e.toLowerCase(),
    s = r.endsWith("/") ? r : `${r}/`;
  return i === r || i.startsWith(s);
}
function _cs({
  folderPath: t,
  pathCaseSensitive: e,
  trackedRepos: n
}) {
  const i = zpe(t),
    r = e ? i : i.toLowerCase();
  let s,
    o = -1;
  for (const a of n) {
    const l = a.repoUrl?.trim();
    if (!l) continue;
    const c = zpe(a.repoPath),
      u = e ? c : c.toLowerCase(),
      d = u.endsWith("/") ? u : `${u}/`;
    (r === u || r.startsWith(d)) && u.length > o && (s = l, o = u.length);
  }
  return cts(s);
}
function sYk({
  folders: t,
  trackedRepos: e
}) {
  const n = new Set();
  for (const i of t) {
    const r = _cs({
      folderPath: i.path,
      pathCaseSensitive: i.pathCaseSensitive,
      trackedRepos: e
    });
    if (!r) return;
    n.add(r);
  }
  if (t.length > 0 && n.size === 1) {
    const [i] = n;
    return i;
  }
}
function yRn(t, e) {
  let n,
    i = -1;
  for (const r of e) rYk({
    normalizedFullPath: t,
    folderPath: r.path,
    pathCaseSensitive: r.pathCaseSensitive
  }) && r.path.length > i && (n = r, i = r.path.length);
  return n;
}
function oYk({
  folderPath: t,
  workspaceFolders: e
}) {
  if (t !== void 0) {
    const i = e.find(r => r.path === t);
    return Pqe({
      repoScopeId: i?.repoScopeId,
      localFolderPath: t
    });
  }
  const n = new Set();
  for (const i of e) {
    const r = i.repoScopeId?.trim();
    if (!r) return Pqe({});
    n.add(r);
  }
  if (e.length > 0 && n.size === 1) {
    const [i] = n;
    return Pqe({
      repoScopeId: i
    });
  }
  return Pqe({});
}
function aYk(t) {
  if (!t) return;
  const e = t.split(/\r?\n/);
  for (let n = 0; n < e.length; n++) {
    const i = e[n].trim();
    if (!(i.length === 0 || i.startsWith("#"))) {
      if (i === "---") {
        for (n++; n < e.length && e[n].trim() !== "---"; n++);
        continue;
      }
      return i;
    }
  }
}
function lYk(t, e) {
  return t ? {
    review: "magnifying-glass-sparkle",
    "review-bugbot": "bugbot",
    "review-security": "shield",
    schedule: "clock"
  }[e] : void 0;
}
function Twf(t) {
  const e = t.trim().toLowerCase();
  return e.startsWith("agentsdk-") ? {
    searchKeywords: ["Agent SDK", "july"]
  } : Awf[e];
}
function Ewf(t) {
  return t === "autopilot" ? ["babysit"] : void 0;
}
function bcs(t, e) {
  return t.disabledEnvironments?.includes(e) ? !1 : !t.environments || t.environments.length === 0 || t.environments.includes(e);
}
function ycs(t) {
  const e = nch({
    value: t
  }).trim();
  return e.length > 0 ? e : t;
}
function cYk(t) {
  const e = new Map(),
    n = [],
    i = r => (r.pluginAttribution?.publishedByCursor === !0 ? 4 : 0) + (r.slashSubject?.syncEligibility === "server-safe" ? 2 : 0) + (r.pluginAttribution?.logoUrl !== void 0 ? 1 : 0);
  for (const r of t) {
    const s = r.pluginAttribution;
    if (s === void 0) {
      n.push(r);
      continue;
    }
    const o = `${s.displayName.trim().toLowerCase()}\0${r.name.trim().toLowerCase()}`,
      a = e.get(o);
    if (a === void 0) {
      e.set(o, n.length), n.push(r);
      continue;
    }
    const l = n[a];
    l !== void 0 && i(r) > i(l) && (n[a] = r);
  }
  return n;
}
async function Iwf({
  services: t,
  existingRuleIds: e,
  existingSubagentNames: n,
  supportsSkills: i,
  supportsSubagents: r,
  onSelectOption: s,
  includeCloudOnlyGlobalCommands: o = !0,
  workspaceFolders: a = [],
  targetEnvironment: l,
  token: c = Qs.None,
  sourceHydration: u,
  onPartialItems: d
}) {
  try {
    const h = () => performance.now(),
      p = a.map(te => ({
        ...te,
        path: zpe(te.path)
      })),
      f = t.cursorCommandsService.getRecentlyUsedGlobalOrder(),
      g = Date.now(),
      _ = new Map(),
      b = new Map(),
      y = new Map(),
      S = new Map();
    f.forEach((te, ie) => {
      const re = g - ie * 1e3,
        se = `${te.type}:${te.identifier}`;
      _.has(se) || (_.set(se, re), y.set(se, ie));
      const oe = UCi(te.type, te.identifier);
      oe !== void 0 && !b.has(oe) && (b.set(oe, re), S.set(oe, ie));
    });
    const k = (te, ie) => {
        const re = UCi(te, ie);
        if (re !== void 0) {
          const se = b.get(re);
          if (se !== void 0) return se;
        }
        return _.get(`${te}:${ie}`);
      },
      w = (te, ie) => {
        const re = UCi(te, ie);
        if (re !== void 0) {
          const se = S.get(re);
          if (se !== void 0) return se;
        }
        return y.get(`${te}:${ie}`);
      },
      T = 12,
      I = new _be(T),
      A = async () => (await I.yieldNow(), !c.isCancellationRequested),
      P = [],
      M = [],
      N = [];
    let O = 0,
      U = 0;
    const j = () => [...P, ...M, ...N],
      $ = te => te.description == null ? te : {
        ...te,
        description: ycs(te.description)
      },
      H = new Set(),
      W = iYk(t.mcpService),
      z = hpl({
        source: "slash_skills",
        fetchItems: () => i ? t.cursorRulesService.getAllRules(c, {
          awaitTeamRules: !1
        }) : Promise.resolve([]),
        token: c,
        observer: i ? u : void 0,
        now: h,
        countItems: te => te.filter(ie => zpe(ie.fullPath).endsWith("SKILL.md")).length
      }),
      K = hpl({
        source: "slash_commands",
        fetchItems: () => t.cursorCommandsService.getCommands(c),
        token: c,
        observer: u,
        now: h
      }),
      G = hpl({
        source: "slash_subagents",
        fetchItems: () => r ? t.subagentsService.getAllSubagents(c) : Promise.resolve([]),
        token: c,
        observer: r ? u : void 0,
        now: h
      }),
      Y = () => {
        O += 1;
        const te = j();
        if (te.length !== U && !(O === 3 || c.isCancellationRequested)) {
          U = te.length;
          try {
            d?.(te);
          } catch {}
        }
      },
      Q = z.then(async ({
        items: te,
        report: ie
      }) => {
        try {
          if (!i || c.isCancellationRequested) return;
          ie();
          const re = new Set(e),
            se = t.pluginsProviderService?.pluginsCache.get(),
            oe = [];
          for (const le of te) {
            if (I.shouldYield() && !(await A())) return;
            const ce = zpe(le.fullPath);
            if (!ce.endsWith("SKILL.md") || re.has(le.filename) || !(Qat(ce) || $be(ce) || le.plugin !== void 0) || l !== void 0 && !bcs(le, l)) continue;
            const de = fhl(le),
              ue = wEt(le.frontmatter ?? "").frontmatter,
              me = (typeof ue.name == "string" ? ue.name.trim() : "") || de,
              fe = yRn(ce, p),
              be = fe !== void 0,
              ge = $be(ce) && le.plugin === void 0 && !be,
              _e = k("skill", le.filename),
              Ee = w("skill", le.filename),
              ye = lYk(ge, de),
              Te = {
                case: "cursor_skill",
                filename: le.filename,
                displayName: de
              },
              Ce = Tjr({
                icon: ue.icon,
                colorId: ue.color
              }),
              De = le.plugin !== void 0 || le.pluginId !== void 0,
              Re = De ? eYk({
                cache: se,
                pluginId: le.pluginId,
                pluginName: le.plugin
              }) : void 0,
              Me = ZKk(Re?.attribution, t.resolvePluginBrandIcon, Re?.pluginId),
              Fe = be ? Pqe({
                repoScopeId: fe.repoScopeId,
                localFolderPath: fe.path
              }) : void 0,
              we = ge ? "builtin" : De ? "plugin" : be ? "workspace" : "user",
              $e = dts({
                skillId: le.filename,
                skillSource: we,
                pluginId: Re?.pluginId,
                plugin: le.plugin,
                marketplaceId: le.marketplaceId,
                marketplace: le.marketplace,
                repoScopeId: Fe?.syncEligibility === "server-safe" ? Fe.scopeId : void 0,
                localFolderPath: Fe?.syncEligibility === "local-only" ? Fe.scopeId : void 0
              }),
              Le = ge ? Ewf(de) : void 0,
              qe = ge ? Twf(de) : void 0,
              Ue = qe?.searchKeywords,
              Pe = me !== de ? [de, ...(Le ?? [])] : Le;
            oe.push($({
              id: `skill-${le.filename}`,
              name: me,
              commandName: de,
              searchAliases: Pe,
              description: qe?.description ?? le.description,
              searchKeywords: Ue,
              type: "skill",
              slashSubject: $e,
              pluginAttribution: Me,
              leadingIcon: ye,
              badgeAppearance: Ce,
              tooltipPath: ge ? "Built-in Cursor skill" : void 0,
              lastUsedTime: _e,
              legacyMruRank: Ee,
              payload: Te,
              sourceUri: t.cursorRulesService.getRuleUriByFilename?.(le.filename)?.toString(),
              onSelect: () => s(Te, $e)
            }));
          }
          P.push(...cYk(oe));
        } catch {} finally {
          Y();
        }
      }),
      X = K.then(async ({
        items: te,
        report: ie
      }) => {
        try {
          if (c.isCancellationRequested) return;
          ie();
          const re = te.filter(ce => {
            const ae = t.cursorCommandsService.getCommandMetadata?.(ce.filename);
            return ae?.source !== "global" ? !0 : !(!o && ae.globalAvailability === qpe.CloudOnly || o && ae.globalAvailability === qpe.LocalOnly);
          });
          try {
            for (const ce of re) {
              if (I.shouldYield() && !(await A())) return;
              if (H.has(ce.filename)) continue;
              H.add(ce.filename);
              const ae = ce.filename.replace(/\\/g, "/"),
                de = ae.replace(/\.(md|mcp|txt)$/i, ""),
                ue = ae.toLowerCase().endsWith(".mcp");
              let pe;
              if (ue) {
                const De = de.split("/");
                if (De.length > 1) {
                  const Re = De[0],
                    Me = W[Re] ?? Re,
                    Fe = De.slice(1).join("/");
                  pe = `${Me}/${Fe}`;
                } else pe = de;
              } else {
                const De = de.split("/");
                pe = De[De.length - 1] ?? de;
              }
              const me = k("command", ce.filename),
                fe = w("command", ce.filename),
                be = t.cursorCommandsService.getCommandMetadata?.(ce.filename),
                ge = {
                  case: "cursor_command",
                  filename: ce.filename,
                  content: ce.content
                },
                _e = !ue && de.includes("/") ? `/${de}` : void 0,
                Ee = be?.name,
                ye = Ee !== void 0 && Ee !== pe ? Ee : void 0,
                Te = be?.source === "project" ? oYk({
                  folderPath: void 0,
                  workspaceFolders: p
                }) : void 0,
                Ce = Gqm({
                  commandName: ce.filename,
                  source: be?.source,
                  origin: be?.source === "global" ? "built-in" : "external",
                  pluginId: be?.pluginId,
                  plugin: be?.pluginName,
                  marketplaceId: be?.marketplaceId,
                  marketplace: be?.marketplace,
                  repoScopeId: Te?.syncEligibility === "server-safe" ? Te.scopeId : void 0,
                  localFolderPath: Te?.syncEligibility === "local-only" ? Te.scopeId : void 0
                });
              M.push($({
                id: `command-${ce.filename}`,
                name: pe,
                tooltipTitle: ye,
                description: be?.description ?? aYk(ce.content),
                argumentHint: be?.argumentHint,
                tooltipPath: _e,
                type: "command",
                slashSubject: Ce,
                lastUsedTime: me,
                legacyMruRank: fe,
                payload: ge,
                onSelect: () => s(ge, Ce)
              }));
            }
          } catch {}
          const se = h();
          let oe = "empty",
            le = 0;
          try {
            const ce = t.mcpService.promptsCache();
            for (const [ae, de] of Object.entries(ce)) for (const ue of de) {
              if (I.shouldYield() && !(await A())) {
                oe = "cancelled", le = 0;
                return;
              }
              const pe = `${ae}/${ue.name}.mcp`;
              if (H.has(pe)) continue;
              H.add(pe), le += 1;
              const fe = `${W[ae] ?? ae}/${ue.name}`,
                be = k("command", pe),
                ge = w("command", pe),
                _e = {
                  case: "cursor_command",
                  filename: pe,
                  content: ""
                },
                Ee = cJ({
                  kind: "command",
                  scope: "user",
                  identifier: pe,
                  syncEligibility: "local-only"
                });
              M.push($({
                id: `mcp-${pe}`,
                name: fe,
                description: ue.description,
                type: "command",
                slashSubject: Ee,
                lastUsedTime: be,
                legacyMruRank: ge,
                payload: _e,
                onSelect: () => s(_e, Ee)
              }));
            }
            oe = le > 0 ? "available" : "empty";
          } catch {
            oe = c.isCancellationRequested ? "cancelled" : "error", le = 0;
          } finally {
            Cwf({
              observer: u,
              source: "slash_mcp_prompts",
              outcome: oe,
              startedAtMs: se,
              itemCount: le,
              now: h
            });
          }
        } finally {
          Y();
        }
      }),
      ee = G.then(async ({
        items: te,
        report: ie
      }) => {
        try {
          if (!r || c.isCancellationRequested) return;
          ie();
          const re = new Set(n);
          for (const se of te) {
            if (I.shouldYield() && !(await A())) return;
            if (re.has(se.name)) continue;
            const oe = k("subagent", se.name),
              le = w("subagent", se.name),
              ce = {
                case: "subagent",
                name: se.name,
                description: se.description,
                prompt: se.prompt,
                fullPath: se.fullPath
              },
              ae = yRn(zpe(se.fullPath), p),
              de = se.source === "plugin" || se.plugin !== void 0 || se.pluginId !== void 0,
              ue = !de && ae !== void 0 ? Pqe({
                repoScopeId: ae.repoScopeId,
                localFolderPath: ae.path
              }) : void 0,
              pe = de ? "plugin" : ae !== void 0 ? "workspace" : se.source === "builtin" ? "builtin" : se.source,
              me = qqm({
                subagentName: se.name,
                subagentSource: pe,
                pluginId: se.pluginId,
                plugin: se.plugin,
                marketplaceId: se.marketplaceId,
                marketplace: se.marketplace,
                repoScopeId: ue?.syncEligibility === "server-safe" ? ue.scopeId : void 0,
                localFolderPath: ue?.syncEligibility === "local-only" ? ue.scopeId : void 0
              });
            N.push($({
              id: `subagent-${se.name}`,
              name: se.name,
              description: se.description,
              type: "subagent",
              slashSubject: me,
              lastUsedTime: oe,
              legacyMruRank: le,
              payload: ce,
              onSelect: () => s(ce, me)
            }));
          }
        } catch {} finally {
          Y();
        }
      });
    return await Promise.all([Q, X, ee]), c.isCancellationRequested ? [] : j();
  } catch {
    return [];
  }
}
function uYk(t) {
  const e = [];
  return t.reset && e.push({
    id: "action-reset",
    name: "Reset",
    description: "Clear the conversation and start fresh",
    type: "action",
    onSelect: t.reset.onSelect,
    payload: {
      case: "slash_action",
      action: "reset"
    }
  }), t.summarize && e.push({
    id: "action-summarize",
    name: "Summarize",
    description: "Summarize the conversation",
    type: "action",
    onSelect: t.summarize.onSelect,
    payload: {
      case: "slash_action",
      action: "summarize"
    }
  }), t.bugbot && e.push({
    id: "action-bugbot",
    name: "Agent Review",
    description: "Request an agent to review your code",
    type: "action",
    onSelect: t.bugbot.onSelect,
    payload: {
      case: "slash_action",
      action: "bugbot"
    }
  }), t.openBrowser && e.push({
    id: "action-open-browser",
    name: "Open Browser",
    description: "Open a browser for web interactions",
    type: "action",
    onSelect: t.openBrowser.onSelect,
    payload: {
      case: "slash_action",
      action: "open_browser"
    }
  }), t.runEverything && e.push({
    id: "action-run-everything",
    name: "/run-everything",
    description: "Enable Run Everything for this agent",
    type: "action",
    onSelect: t.runEverything.onSelect,
    payload: {
      case: "slash_action",
      action: "run_everything"
    }
  }), t.pluginAdd && e.push({
    id: "action-plugin-add",
    name: "/add-plugin",
    description: "Install a plugin from the marketplace",
    type: "action",
    onSelect: t.pluginAdd.onSelect,
    payload: {
      case: "slash_action",
      action: "plugin_add"
    },
    tooltip: () => wwf.createElement(hT, {
      size: "sm",
      gfm: !1,
      children: "Browse and install plugins from the Cursor marketplace. Type a search query after the command to find plugins."
    })
  }), t.pluginRemove && e.push({
    id: "action-plugin-remove",
    name: "/remove-plugin",
    description: "Uninstall an installed plugin",
    type: "action",
    onSelect: t.pluginRemove.onSelect,
    payload: {
      case: "slash_action",
      action: "plugin_remove"
    },
    tooltip: () => wwf.createElement(hT, {
      size: "sm",
      gfm: !1,
      children: "Remove an installed plugin. Type a search query after the command to find plugins to uninstall."
    })
  }), e;
}
function dYk(t, e) {
  return e.trim().toLowerCase().replace(/^\//, "").length > 0 ? Los(t, e) : xpf(t.filter(r => r.type === "skill" || r.type === "command"));
}
function hYk(t) {
  return Apf(t);
}
var xwf,
  Awf,
  uKt = L({
    "slashMenuData.js"() {
      "use strict";

      E(), lp(), Rt(), zo(), pRn(), xw(), Xn(), Kg(), fo(), bi(), hci(), gcs(), tYk(), xwf = 25e3, Awf = {
        "add-connector": {
          searchKeywords: ["Connect", "Integration", "MCP"]
        },
        autopilot: {
          searchKeywords: ["PR", "CI", "Comments", "Merge"]
        },
        babysit: {
          searchKeywords: ["PR", "CI", "Comments", "Merge"]
        },
        canvas: {
          description: "Create a document, diagram, or small website to express an idea.",
          searchKeywords: ["Dashboard", "Mockup", "Prototype", "Wireframe"]
        },
        clone: {
          description: "Duplicate the current repository in a new workspace.",
          searchKeywords: ["Duplicate", "Copy", "Workspace"]
        },
        automate: {
          description: "Trigger an agent to run based on a trigger or schedule.",
          searchKeywords: ["Workflow", "Schedule", "Trigger"]
        },
        "create-hook": {
          description: "Trigger an action to run when a certain event occurs.",
          searchKeywords: ["Trigger", "Event", "Lifecycle"]
        },
        "create-rule": {
          searchKeywords: ["Instructions", "Guidelines", "Standards", "Conventions"]
        },
        "create-skill": {
          searchKeywords: ["SKILL.md", "Workflow", "Capability"]
        },
        "create-subagent": {
          searchKeywords: ["Delegate", "Specialist", "Agent"]
        },
        cursor: {
          description: "Run a Cursor-specific workflow."
        },
        "cursor-blame": {
          searchKeywords: ["Authorship", "Provenance", "History", "Rationale"]
        },
        sdk: {
          description: "Integrate your app with the Cursor SDK.",
          searchKeywords: ["API", "Programmatic", "Script", "CI/CD"]
        },
        "env-setup": {
          description: "Set up or troubleshoot a Cursor Cloud Agent environment.",
          searchKeywords: ["Cloud", "Environment", "Configuration"]
        },
        goal: {
          searchKeywords: ["Finish", "Objective", "Persistent"]
        },
        "learn-from-demonstration": {
          description: "Turn a recorded demonstration into a reusable skill.",
          searchKeywords: ["Teach", "Recording", "Video"]
        },
        loop: {
          searchKeywords: ["Repeat", "Recurring", "Interval", "Periodic"]
        },
        "migrate-to-skills": {
          description: "Move Cursor rules and commands into Agent Skills.",
          searchKeywords: ["Convert", "MDC", "SKILL.md"]
        },
        onboard: {
          description: "Get started with Cursor.",
          searchKeywords: ["Onboarding", "Setup", "Welcome"]
        },
        review: {
          searchKeywords: ["Audit", "Bugs"]
        },
        "review-bugbot": {
          searchKeywords: ["Audit", "Bugs", "Quality"]
        },
        "review-security": {
          searchKeywords: ["Audit", "Vulnerability"]
        },
        "rename-chat": {
          searchKeywords: ["Chat", "Title"]
        },
        schedule: {
          searchKeywords: ["Reminder", "Cron", "Recurring"]
        },
        shell: {
          description: "Run a shell command in the terminal.",
          searchKeywords: ["Terminal", "Bash", "CLI"]
        },
        "social-sharing-copy": {
          searchKeywords: ["Social", "Marketing", "Announcement", "Launch"]
        },
        "split-to-prs": {
          searchKeywords: ["Separate", "Stacked", "Slice"]
        },
        subscribe: {
          description: "Wait for CI, PR, Slack, or Linear events instead of polling.",
          searchKeywords: ["Wait", "Watch", "Notify", "Event", "Timer", "Webhook"]
        },
        statusline: {
          description: "Customize the Cursor CLI status line.",
          searchKeywords: ["Prompt", "Footer", "Terminal", "Model"]
        },
        "update-cli-config": {
          description: "Change Cursor CLI preferences.",
          searchKeywords: ["Permissions", "Sandbox", "Approval", "Vim"]
        },
        "update-cursor-settings": {
          description: "Change Cursor editor preferences.",
          searchKeywords: ["Theme", "Font", "Formatting", "Keybindings"]
        }
      };
    }
  });
function ppl(t) {
  return (BCi(t) ?? t).toLowerCase();
}
function pYk(t) {
  const e = `${t.type}-`;
  return t.id.startsWith(e) ? t.id.slice(e.length) : t.id;
}
function mpl(t) {
  return `skill:${ppl(t)}`;
}
function mYk(t) {
  return `command:${t.toLowerCase()}`;
}
function fpl(t) {
  return t !== void 0 && t.startsWith(`${dve}/`);
}
function fYk(t, e) {
  const n = e ?? [],
    i = new Map();
  for (const a of n) {
    const l = ppl(a.name);
    i.has(l) || i.set(l, a);
  }
  const r = t.length > 0 ? t : n.map(a => a.name),
    s = new Set(),
    o = [];
  for (const a of r) {
    const l = ppl(a);
    s.has(l) || (s.add(l), o.push(i.get(l) ?? {
      name: a
    }));
  }
  return o;
}
function Scs(t) {
  if (t.type === "skill") return mpl(pYk(t));
  if (t.type === "command") return mYk(t.name);
}
function gYk(t) {
  const {
    delegateItems: e,
    repoInventoryItems: n
  } = t;
  if (e.length === 0 || n.length === 0) return [...e];
  const i = new Set();
  for (const r of n) {
    if (r.slashSubject?.scope === "user") continue;
    const s = Scs(r);
    s !== void 0 && i.add(s);
  }
  return e.map(r => {
    if (r.type !== "skill" && r.type !== "command" || r.slashSubject?.scope === "plugin") return r;
    const s = Pos(r);
    if (s !== "user" && s !== void 0) return r;
    const o = Scs(r);
    return o === void 0 || !i.has(o) ? r : {
      ...r,
      scope: "repo"
    };
  });
}
function Rwf(t) {
  const e = t?.trim();
  if (!e) return;
  const n = /^[a-z][a-z0-9+.-]*:\/\//i.test(e) ? e : `https://${e}`,
    i = EO(n);
  return i.length > 0 ? i : void 0;
}
function Pwf(t, e) {
  const n = [],
    i = new Set(),
    r = cts(e?.repoUrl),
    s = r !== void 0 ? "server-safe" : "local-only",
    o = t.commands !== void 0 && t.commands.length > 0 ? t.commands : t.commandNames.map(l => ({
      name: l
    }));
  for (const l of o) {
    const c = l.name.trim();
    if (c.length === 0) continue;
    const u = `command:${c.toLowerCase()}`;
    if (i.has(u)) continue;
    i.add(u);
    const d = {
        case: "cursor_command",
        filename: c,
        content: ""
      },
      h = l.description !== void 0 ? ycs(l.description) : void 0;
    n.push({
      id: `command-${c}`,
      name: c,
      description: h,
      type: "command",
      slashSubject: cJ({
        kind: "command",
        scope: "workspace",
        identifier: c,
        scopeId: r,
        syncEligibility: s
      }),
      payload: d,
      onSelect: () => {},
      tooltip: h || void 0
    });
  }
  const a = fYk(t.skillNames, t.skills);
  for (const l of a) {
    const c = BCi(l.name) ?? l.name.trim();
    if (c.length === 0) continue;
    const u = `skill:${c.toLowerCase()}`;
    if (i.has(u)) continue;
    i.add(u);
    const d = l.displayName?.trim(),
      h = d !== void 0 && d.length > 0 ? d : c,
      p = {
        case: "cursor_skill",
        filename: c,
        displayName: c
      },
      f = l.description !== void 0 ? ycs(l.description) : void 0,
      g = Tjr({
        icon: l.icon,
        colorId: l.color
      });
    n.push({
      id: `skill-${c}`,
      name: h,
      ...(h !== c ? {
        commandName: c,
        searchAliases: [c]
      } : {}),
      description: f,
      type: "skill",
      slashSubject: cJ({
        kind: "skill",
        scope: fpl(l.sourcePath) ? "user" : "workspace",
        identifier: c,
        scopeId: fpl(l.sourcePath) ? void 0 : r,
        syncEligibility: fpl(l.sourcePath) ? "local-only" : s
      }),
      ...(g !== void 0 ? {
        badgeAppearance: g
      } : {}),
      payload: p,
      onSelect: () => {},
      tooltip: f || void 0
    });
  }
  return n;
}
var vYk = L({
  "cloudAgentRepoSlashCommands.js"() {
    "use strict";

    E(), _a(), lp(), Rt(), zo(), S_(), uKt();
  }
});
function eAi(t) {
  return t === "new" ? "background-composer" : "composer";
}
function tAi(t) {
  return t.type === "new" ? {
    type: "new",
    environment: {
      ...t.environment,
      startTargetSelection: "existingAgent"
    }
  } : t;
}
function Mwf(t) {
  return t.type === "new" ? t.environment.usePrivateWorker : void 0;
}
function gpl(t) {
  return Mwf(t) === !0;
}
function tlt(t) {
  return t.selectedPoolName?.trim() || void 0;
}
function Dwf(t) {
  return t.workspaceBinding !== void 0 && t.privateWorkspaceIdentifier !== void 0 && t.workspaceBinding.id.trim().length > 0;
}
function vpl(t) {
  return tlt(t) !== void 0 && t.usePrivateWorker === !0 && t.workspaceBinding === void 0 && t.privateWorkspaceIdentifier === void 0 && !aIi(t);
}
function Nwf(t) {
  return t.usePrivateWorker === !0 || t.workspaceBinding !== void 0 ? !1 : (t.noRepoCloud === !0 || t.cloudTargetKey?.trim() === eze || t.id.trim() === eze) && !aIi(t);
}
function _Yk(t) {
  return Dwf(t) || vpl(t) || Nwf(t);
}
function Lwf(t, e) {
  return t.usePrivateWorker === !0 && t.selectedPrivateWorkerIsExtension === !0 && e !== void 0 && t.privateWorkspaceIdentifier?.id === e.id;
}
function bYk(t) {
  if (t.type === "existing") {
    if (Kl(t.environment)) return t.environment.uri.authority;
    if (Eh(t.environment)) return t.environment.configPath.authority;
  }
}
function yYk(t) {
  return t.length <= ypl ? t : `${t.slice(0, ypl).trimEnd()}...`;
}
function kcs(t) {
  const e = vQa(t.richText)?.trim() || t.prompt,
    n = e === void 0 ? void 0 : C0(e).map(i => i.trim()).find(i => i.length > 0);
  return yYk(n || t.fallback || wG);
}
function Owf(t) {
  return t.requestedAgentName ?? kcs({
    prompt: t.prompt,
    richText: t.richText,
    fallback: t.setupRunAgentName?.trim() || wG
  });
}
function _pl(t) {
  return t.source === "claude-code" && t.claudeCodeMetadata !== void 0;
}
function nAi(t) {
  return t === Ll.AS_SUBAGENT_FROM_LOCAL || t === Ll.AS_SUBAGENT_FROM_CLOUD;
}
function Fk(t) {
  const e = [],
    n = new Set();
  for (const i of t) {
    const r = i.repoUrl.value?.trim();
    r && !n.has(r) && (n.add(r), e.push(r));
  }
  return e;
}
function wcs(t) {
  return t[0]?.activeBranchName.value;
}
function Ccs(t, e) {
  if (!e) return wcs(t);
  const n = t.find(i => i.repoPath === e);
  return n ? n.activeBranchName.value : wcs(t);
}
function bpl(t, e) {
  if (e) return t.find(n => n.repoPath === e)?.repoUrl.value;
}