function _zt(e) {
  const t = e.match(Gxo);
  if (!t) return {
    hasFrontmatter: !1,
    frontmatter: {},
    body: e
  };
  try {
    const n = t[1] ?? "",
      i = EAh(n),
      r = _9n.load(n, {
        json: !0
      });
    return r == null ? {
      hasFrontmatter: !0,
      frontmatter: {},
      body: wAh(e),
      duplicateKeys: i
    } : typeof r != "object" || Array.isArray(r) ? {
      hasFrontmatter: !1,
      frontmatter: {},
      body: e,
      parseError: "Frontmatter must be a YAML object."
    } : {
      hasFrontmatter: !0,
      frontmatter: r,
      body: wAh(e),
      duplicateKeys: i
    };
  } catch (n) {
    return {
      hasFrontmatter: !1,
      frontmatter: {},
      body: e,
      parseError: n instanceof Error ? n.message : "Failed to parse markdown frontmatter."
    };
  }
}
function CAh(e) {
  return _9n.dump(e, IAh).trimEnd();
}
function TAh(e) {
  const t = e.trim();
  return t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? t.slice(1, -1) : t;
}
function EAh(e) {
  const t = new Map(),
    n = [];
  for (const i of e.split(/\r?\n/)) {
    if (/^\s/.test(i) || i.trim() === "" || i.startsWith("#")) continue;
    const r = i.match(/^([^:\n]+):(?:\s|$)/);
    if (!r) continue;
    const s = TAh(r[1]),
      o = (t.get(s) ?? 0) + 1;
    t.set(s, o), o === 2 && n.push(s);
  }
  return n;
}
function y0_(e, t) {
  const n = [],
    i = [],
    r = /.*(?:\r?\n|$)/g;
  let s;
  for (; (s = r.exec(e)) !== null;) {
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
    const c = a.text.match(/^([^:\n]+):(?:\s|$)/);
    if (!c || TAh(c[1]) !== t) continue;
    let l = a.end;
    for (let u = o + 1; u < i.length; u++) {
      const h = i[u];
      if (h.text.trim() !== "" && !/^\s/.test(h.text)) {
        l = h.start;
        break;
      }
      l = h.end;
    }
    n.push({
      start: a.start,
      end: l
    });
  }
  return n;
}
function S0_(e, t, n) {
  const i = Object.keys(t),
    r = Object.keys(n);
  if (i.length !== r.length || i.some((u, h) => u !== r[h])) return Ntr(n);
  const s = e.match(/^(---[ \t]*\r?\n)([\s\S]*?)(\n?---[ \t]*(?:\r?\n)+)$/);
  if (!s) return Ntr(n);
  const [, o, a, c] = s;
  let l = a;
  for (const u of r) {
    if (t[u] === n[u]) continue;
    const h = y0_(l, u);
    if (h.length !== 1) return Ntr(n);
    const p = h[0],
      g = CAh({
        [u]: n[u]
      }),
      f = l.slice(p.end);
    l = l.slice(0, p.start) + g + (f.length > 0 && !g.endsWith(`
`) ? `
` : "") + f;
  }
  return o + l + c;
}
function Ntr(e) {
  const t = b0_(e ?? {}),
    n = Object.keys(t).length > 0,
    i = CAh(n ? t : {});
  return `---
${n ? `${i}
` : ""}---

`;
}
var Gxo,
  IAh,
  jxo = W({
    "markdownFrontmatter.js"() {
      "use strict";

      I(), kAh(), Gxo = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/, IAh = {
        indent: 2,
        lineWidth: -1,
        quotingType: '"',
        forceQuotes: !1,
        sortKeys: !1
      };
    }
  });
function Otr(e) {
  const t = e?.trim();
  return t || void 0;
}
function k0_(e, t, n) {
  if (!t) return {
    publishedByCursor: !1
  };
  const i = Otr(e?.name);
  return {
    displayName: Otr(e?.displayName) ?? i ?? Otr(n),
    logoUrl: Otr(e?.logoUrl),
    publishedByCursor: i !== void 0 && xAh.has(i.toLowerCase())
  };
}
var xAh,
  AAh = W({
    "pluginPublisherPresentation.js"() {
      "use strict";

      I(), xAh = new Set(["cursor", "cursorai", "anysphere"]);
    }
  });
function t$e(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : void 0;
}
function RAh(e) {
  const t = e === void 0 ? void 0 : t$e(String(e));
  return t !== void 0 && /^[1-9]\d*$/.test(t) ? t : void 0;
}
function w0_(e, t, n) {
  if (e === void 0 || t === void 0) return e;
  const i = t$e(t({
    pluginId: n,
    displayName: e.displayName
  }));
  return i === void 0 ? e : {
    ...e,
    logoUrl: i
  };
}
function C0_(e, t) {
  const n = t$e(e.displayName) ?? t$e(e.name);
  if (n === void 0) return;
  const i = xEi([e]),
    r = k0_(e.publisher, t, n);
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
function T0_({
  cache: e,
  pluginId: t,
  pluginName: n
}) {
  const i = t$e(t),
    r = t$e(n);
  if (i === void 0 && r === void 0) return;
  const s = (e?.installedPlugins ?? []).map(p => p.plugin),
    o = [...s, ...(e?.importedExternalPlugins ?? []).map(p => p.plugin), ...(e?.installedCursorThirdPartyPlugins ?? []).map(p => p.plugin)],
    a = i === void 0 ? void 0 : o.find(p => p.id !== void 0 && t$e(String(p.id)) === i),
    c = r?.toLowerCase(),
    l = a ?? (c === void 0 ? void 0 : o.find(p => t$e(p.name)?.toLowerCase() === c || t$e(p.displayName)?.toLowerCase() === c)),
    u = l === void 0 ? void 0 : C0_(l, l === a && s.includes(l));
  if (l !== void 0 && u !== void 0) {
    const p = l === a ? RAh(l.id) : void 0;
    return p === void 0 ? {
      attribution: u
    } : {
      pluginId: p,
      attribution: u
    };
  }
  if (r === void 0) return;
  const h = RAh(t);
  return h === void 0 ? {
    attribution: {
      displayName: r
    }
  } : {
    pluginId: h,
    attribution: {
      displayName: r
    }
  };
}
var E0_ = W({
  "slashMenuPluginAttribution.js"() {
    "use strict";

    I(), Sc(), AAh();
  }
});
import MAh from "./react-runtime/react/esm-index-production.js";
function I0_(e, t) {
  const n = t?.map(i => `${i.path}\0${i.pathCaseSensitive}\0${i.repoScopeId ?? ""}`).join(`
`) ?? "";
  return `${e ?? ""}\0${n}`;
}
function DAh(e) {
  if (e.observer !== void 0) try {
    e.observer({
      source: e.source,
      outcome: e.outcome,
      durationMs: Math.max(0, e.now() - e.startedAtMs),
      itemCount: e.itemCount
    });
  } catch {}
}
async function Vxo(e) {
  const t = e.now();
  let n = !1;
  const i = s => {
      if (n) return;
      n = !0;
      const o = s.settledAtMs ?? e.now();
      DAh({
        observer: e.observer,
        source: e.source,
        outcome: s.outcome,
        startedAtMs: t,
        itemCount: s.itemCount,
        now: () => o
      });
    },
    r = e.observer === void 0 ? void 0 : setTimeout(() => {
      i({
        outcome: "timeout",
        itemCount: 0
      });
    }, OAh);
  try {
    const s = await BP(e.fetchItems(), e.token),
      o = e.countItems?.(s) ?? s.length,
      a = e.now();
    return {
      items: s,
      report: () => {
        e.token.isCancellationRequested || i({
          outcome: o > 0 ? "available" : "empty",
          itemCount: o,
          settledAtMs: a
        });
      }
    };
  } catch (s) {
    const o = e.now();
    return {
      items: [],
      report: () => {
        e.token.isCancellationRequested || Ia(s) || i({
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
function x0_(e) {
  const t = {};
  try {
    for (const n of e.allServers()) t[n.identifier] = n.name;
  } catch {}
  return t;
}
function Qte(e) {
  return e.replace(/\\/g, "/");
}
function A0_({
  normalizedFullPath: e,
  folderPath: t,
  pathCaseSensitive: n
}) {
  if (!t) return !1;
  const i = n ? e : e.toLowerCase(),
    r = n ? t : t.toLowerCase(),
    s = r.endsWith("/") ? r : `${r}/`;
  return i === r || i.startsWith(s);
}
function Ftr({
  folderPath: e,
  pathCaseSensitive: t,
  trackedRepos: n
}) {
  const i = Qte(e),
    r = t ? i : i.toLowerCase();
  let s,
    o = -1;
  for (const a of n) {
    const c = a.repoUrl?.trim();
    if (!c) continue;
    const l = Qte(a.repoPath),
      u = t ? l : l.toLowerCase(),
      h = u.endsWith("/") ? u : `${u}/`;
    (r === u || r.startsWith(h)) && u.length > o && (s = c, o = u.length);
  }
  return Azi(s);
}
function R0_({
  folders: e,
  trackedRepos: t
}) {
  const n = new Set();
  for (const i of e) {
    const r = Ftr({
      folderPath: i.path,
      pathCaseSensitive: i.pathCaseSensitive,
      trackedRepos: t
    });
    if (!r) return;
    n.add(r);
  }
  if (e.length > 0 && n.size === 1) {
    const [i] = n;
    return i;
  }
}
function bzt(e, t) {
  let n,
    i = -1;
  for (const r of t) A0_({
    normalizedFullPath: e,
    folderPath: r.path,
    pathCaseSensitive: r.pathCaseSensitive
  }) && r.path.length > i && (n = r, i = r.path.length);
  return n;
}
function M0_({
  folderPath: e,
  workspaceFolders: t
}) {
  if (e !== void 0) {
    const i = t.find(r => r.path === e);
    return $Le({
      repoScopeId: i?.repoScopeId,
      localFolderPath: e
    });
  }
  const n = new Set();
  for (const i of t) {
    const r = i.repoScopeId?.trim();
    if (!r) return $Le({});
    n.add(r);
  }
  if (t.length > 0 && n.size === 1) {
    const [i] = n;
    return $Le({
      repoScopeId: i
    });
  }
  return $Le({});
}
function D0_(e) {
  if (!e) return;
  const t = e.split(/\r?\n/);
  for (let n = 0; n < t.length; n++) {
    const i = t[n].trim();
    if (!(i.length === 0 || i.startsWith("#"))) {
      if (i === "---") {
        for (n++; n < t.length && t[n].trim() !== "---"; n++);
        continue;
      }
      return i;
    }
  }
}
function P0_(e, t) {
  return e ? {
    review: "magnifying-glass-sparkle",
    "review-bugbot": "bugbot",
    "review-security": "shield",
    schedule: "clock"
  }[t] : void 0;
}
function PAh(e) {
  const t = e.trim().toLowerCase();
  return t.startsWith("agentsdk-") ? {
    searchKeywords: ["Agent SDK", "july"]
  } : FAh[t];
}
function LAh(e) {
  return e === "autopilot" ? ["babysit"] : void 0;
}
function Btr(e, t) {
  return e.disabledEnvironments?.includes(t) ? !1 : !e.environments || e.environments.length === 0 || e.environments.includes(t);
}
function Utr(e) {
  const t = JJc({
    value: e
  }).trim();
  return t.length > 0 ? t : e;
}
function L0_(e) {
  const t = new Map(),
    n = [],
    i = r => (r.pluginAttribution?.publishedByCursor === !0 ? 4 : 0) + (r.slashSubject?.syncEligibility === "server-safe" ? 2 : 0) + (r.pluginAttribution?.logoUrl !== void 0 ? 1 : 0);
  for (const r of e) {
    const s = r.pluginAttribution;
    if (s === void 0) {
      n.push(r);
      continue;
    }
    const o = `${s.displayName.trim().toLowerCase()}\0${r.name.trim().toLowerCase()}`,
      a = t.get(o);
    if (a === void 0) {
      t.set(o, n.length), n.push(r);
      continue;
    }
    const c = n[a];
    c !== void 0 && i(r) > i(c) && (n[a] = r);
  }
  return n;
}
async function NAh({
  services: e,
  existingRuleIds: t,
  existingSubagentNames: n,
  supportsSkills: i,
  supportsSubagents: r,
  onSelectOption: s,
  includeCloudOnlyGlobalCommands: o = !0,
  workspaceFolders: a = [],
  targetEnvironment: c,
  token: l = ur.None,
  sourceHydration: u,
  onPartialItems: h
}) {
  try {
    const p = () => performance.now(),
      g = a.map(oe => ({
        ...oe,
        path: Qte(oe.path)
      })),
      f = e.cursorCommandsService.getRecentlyUsedGlobalOrder(),
      v = Date.now(),
      b = new Map(),
      y = new Map(),
      w = new Map(),
      E = new Map();
    f.forEach((oe, ce) => {
      const le = v - ce * 1e3,
        ue = `${oe.type}:${oe.identifier}`;
      b.has(ue) || (b.set(ue, le), w.set(ue, ce));
      const de = pFn(oe.type, oe.identifier);
      de !== void 0 && !y.has(de) && (y.set(de, le), E.set(de, ce));
    });
    const x = (oe, ce) => {
        const le = pFn(oe, ce);
        if (le !== void 0) {
          const ue = y.get(le);
          if (ue !== void 0) return ue;
        }
        return b.get(`${oe}:${ce}`);
      },
      A = (oe, ce) => {
        const le = pFn(oe, ce);
        if (le !== void 0) {
          const ue = E.get(le);
          if (ue !== void 0) return ue;
        }
        return w.get(`${oe}:${ce}`);
      },
      M = 12,
      D = new wbe(M),
      L = async () => (await D.yieldNow(), !l.isCancellationRequested),
      O = [],
      F = [],
      H = [];
    let B = 0,
      G = 0;
    const j = () => [...O, ...F, ...H],
      q = oe => oe.description == null ? oe : {
        ...oe,
        description: Utr(oe.description)
      },
      z = new Set(),
      Y = x0_(e.mcpService),
      Z = Vxo({
        source: "slash_skills",
        fetchItems: () => i ? e.cursorRulesService.getAllRules(l, {
          awaitTeamRules: !1
        }) : Promise.resolve([]),
        token: l,
        observer: i ? u : void 0,
        now: p,
        countItems: oe => oe.filter(ce => Qte(ce.fullPath).endsWith("SKILL.md")).length
      }),
      X = Vxo({
        source: "slash_commands",
        fetchItems: () => e.cursorCommandsService.getCommands(l),
        token: l,
        observer: u,
        now: p
      }),
      K = Vxo({
        source: "slash_subagents",
        fetchItems: () => r ? e.subagentsService.getAllSubagents(l) : Promise.resolve([]),
        token: l,
        observer: r ? u : void 0,
        now: p
      }),
      Q = () => {
        B += 1;
        const oe = j();
        if (oe.length !== G && !(B === 3 || l.isCancellationRequested)) {
          G = oe.length;
          try {
            h?.(oe);
          } catch {}
        }
      },
      te = Z.then(async ({
        items: oe,
        report: ce
      }) => {
        try {
          if (!i || l.isCancellationRequested) return;
          ce();
          const le = new Set(t),
            ue = e.pluginsProviderService?.pluginsCache.get(),
            de = [];
          for (const pe of oe) {
            if (D.shouldYield() && !(await L())) return;
            const fe = Qte(pe.fullPath);
            if (!fe.endsWith("SKILL.md") || le.has(pe.filename) || !(bit(fe) || epe(fe) || pe.plugin !== void 0) || c !== void 0 && !Btr(pe, c)) continue;
            const Ce = zIh(pe),
              ye = _zt(pe.frontmatter ?? "").frontmatter,
              Re = (typeof ye.name == "string" ? ye.name.trim() : "") || Ce,
              Ne = bzt(fe, g),
              Ke = Ne !== void 0,
              qe = epe(fe) && pe.plugin === void 0 && !Ke,
              je = x("skill", pe.filename),
              it = A("skill", pe.filename),
              Ge = P0_(qe, Ce),
              Xe = {
                case: "cursor_skill",
                filename: pe.filename,
                displayName: Ce
              },
              Be = h3s({
                icon: ye.icon,
                colorId: ye.color
              }),
              dt = pe.plugin !== void 0 || pe.pluginId !== void 0,
              et = dt ? T0_({
                cache: ue,
                pluginId: pe.pluginId,
                pluginName: pe.plugin
              }) : void 0,
              Qe = w0_(et?.attribution, e.resolvePluginBrandIcon, et?.pluginId),
              lt = Ke ? $Le({
                repoScopeId: Ne.repoScopeId,
                localFolderPath: Ne.path
              }) : void 0,
              xe = qe ? "builtin" : dt ? "plugin" : Ke ? "workspace" : "user",
              rt = Jpo({
                skillId: pe.filename,
                skillSource: xe,
                pluginId: et?.pluginId,
                plugin: pe.plugin,
                marketplaceId: pe.marketplaceId,
                marketplace: pe.marketplace,
                repoScopeId: lt?.syncEligibility === "server-safe" ? lt.scopeId : void 0,
                localFolderPath: lt?.syncEligibility === "local-only" ? lt.scopeId : void 0
              }),
              Ue = qe ? LAh(Ce) : void 0,
              mt = qe ? PAh(Ce) : void 0,
              at = mt?.searchKeywords,
              Je = Re !== Ce ? [Ce, ...(Ue ?? [])] : Ue;
            de.push(q({
              id: `skill-${pe.filename}`,
              name: Re,
              commandName: Ce,
              searchAliases: Je,
              description: mt?.description ?? pe.description,
              searchKeywords: at,
              type: "skill",
              slashSubject: rt,
              pluginAttribution: Qe,
              leadingIcon: Ge,
              badgeAppearance: Be,
              tooltipPath: qe ? "Built-in Cursor skill" : void 0,
              lastUsedTime: je,
              legacyMruRank: it,
              payload: Xe,
              sourceUri: e.cursorRulesService.getRuleUriByFilename?.(pe.filename)?.toString(),
              onSelect: () => s(Xe, rt)
            }));
          }
          O.push(...L0_(de));
        } catch {} finally {
          Q();
        }
      }),
      ee = X.then(async ({
        items: oe,
        report: ce
      }) => {
        try {
          if (l.isCancellationRequested) return;
          ce();
          const le = oe.filter(fe => {
            const me = e.cursorCommandsService.getCommandMetadata?.(fe.filename);
            return me?.source !== "global" ? !0 : !(!o && me.globalAvailability === Zte.CloudOnly || o && me.globalAvailability === Zte.LocalOnly);
          });
          try {
            for (const fe of le) {
              if (D.shouldYield() && !(await L())) return;
              if (z.has(fe.filename)) continue;
              z.add(fe.filename);
              const me = fe.filename.replace(/\\/g, "/"),
                Ce = me.replace(/\.(md|mcp|txt)$/i, ""),
                ye = me.toLowerCase().endsWith(".mcp");
              let ke;
              if (ye) {
                const dt = Ce.split("/");
                if (dt.length > 1) {
                  const et = dt[0],
                    Qe = Y[et] ?? et,
                    lt = dt.slice(1).join("/");
                  ke = `${Qe}/${lt}`;
                } else ke = Ce;
              } else {
                const dt = Ce.split("/");
                ke = dt[dt.length - 1] ?? Ce;
              }
              const Re = x("command", fe.filename),
                Ne = A("command", fe.filename),
                Ke = e.cursorCommandsService.getCommandMetadata?.(fe.filename),
                qe = {
                  case: "cursor_command",
                  filename: fe.filename,
                  content: fe.content
                },
                je = !ye && Ce.includes("/") ? `/${Ce}` : void 0,
                it = Ke?.name,
                Ge = it !== void 0 && it !== ke ? it : void 0,
                Xe = Ke?.source === "project" ? M0_({
                  folderPath: void 0,
                  workspaceFolders: g
                }) : void 0,
                Be = dYd({
                  commandName: fe.filename,
                  source: Ke?.source,
                  origin: Ke?.source === "global" ? "built-in" : "external",
                  pluginId: Ke?.pluginId,
                  plugin: Ke?.pluginName,
                  marketplaceId: Ke?.marketplaceId,
                  marketplace: Ke?.marketplace,
                  repoScopeId: Xe?.syncEligibility === "server-safe" ? Xe.scopeId : void 0,
                  localFolderPath: Xe?.syncEligibility === "local-only" ? Xe.scopeId : void 0
                });
              F.push(q({
                id: `command-${fe.filename}`,
                name: ke,
                tooltipTitle: Ge,
                description: Ke?.description ?? D0_(fe.content),
                argumentHint: Ke?.argumentHint,
                tooltipPath: je,
                type: "command",
                slashSubject: Be,
                lastUsedTime: Re,
                legacyMruRank: Ne,
                payload: qe,
                onSelect: () => s(qe, Be)
              }));
            }
          } catch {}
          const ue = p();
          let de = "empty",
            pe = 0;
          try {
            const fe = e.mcpService.promptsCache();
            for (const [me, Ce] of Object.entries(fe)) for (const ye of Ce) {
              if (D.shouldYield() && !(await L())) {
                de = "cancelled", pe = 0;
                return;
              }
              const ke = `${me}/${ye.name}.mcp`;
              if (z.has(ke)) continue;
              z.add(ke), pe += 1;
              const Ne = `${Y[me] ?? me}/${ye.name}`,
                Ke = x("command", ke),
                qe = A("command", ke),
                je = {
                  case: "cursor_command",
                  filename: ke,
                  content: ""
                },
                it = Bq({
                  kind: "command",
                  scope: "user",
                  identifier: ke,
                  syncEligibility: "local-only"
                });
              F.push(q({
                id: `mcp-${ke}`,
                name: Ne,
                description: ye.description,
                type: "command",
                slashSubject: it,
                lastUsedTime: Ke,
                legacyMruRank: qe,
                payload: je,
                onSelect: () => s(je, it)
              }));
            }
            de = pe > 0 ? "available" : "empty";
          } catch {
            de = l.isCancellationRequested ? "cancelled" : "error", pe = 0;
          } finally {
            DAh({
              observer: u,
              source: "slash_mcp_prompts",
              outcome: de,
              startedAtMs: ue,
              itemCount: pe,
              now: p
            });
          }
        } finally {
          Q();
        }
      }),
      ne = K.then(async ({
        items: oe,
        report: ce
      }) => {
        try {
          if (!r || l.isCancellationRequested) return;
          ce();
          const le = new Set(n);
          for (const ue of oe) {
            if (D.shouldYield() && !(await L())) return;
            if (le.has(ue.name)) continue;
            const de = x("subagent", ue.name),
              pe = A("subagent", ue.name),
              fe = {
                case: "subagent",
                name: ue.name,
                description: ue.description,
                prompt: ue.prompt,
                fullPath: ue.fullPath
              },
              me = bzt(Qte(ue.fullPath), g),
              Ce = ue.source === "plugin" || ue.plugin !== void 0 || ue.pluginId !== void 0,
              ye = !Ce && me !== void 0 ? $Le({
                repoScopeId: me.repoScopeId,
                localFolderPath: me.path
              }) : void 0,
              ke = Ce ? "plugin" : me !== void 0 ? "workspace" : ue.source === "builtin" ? "builtin" : ue.source,
              Re = hYd({
                subagentName: ue.name,
                subagentSource: ke,
                pluginId: ue.pluginId,
                plugin: ue.plugin,
                marketplaceId: ue.marketplaceId,
                marketplace: ue.marketplace,
                repoScopeId: ye?.syncEligibility === "server-safe" ? ye.scopeId : void 0,
                localFolderPath: ye?.syncEligibility === "local-only" ? ye.scopeId : void 0
              });
            H.push(q({
              id: `subagent-${ue.name}`,
              name: ue.name,
              description: ue.description,
              type: "subagent",
              slashSubject: Re,
              lastUsedTime: de,
              legacyMruRank: pe,
              payload: fe,
              onSelect: () => s(fe, Re)
            }));
          }
        } catch {} finally {
          Q();
        }
      });
    return await Promise.all([te, ee, ne]), l.isCancellationRequested ? [] : j();
  } catch {
    return [];
  }
}
function N0_(e) {
  const t = [];
  return e.reset && t.push({
    id: "action-reset",
    name: "Reset",
    description: "Clear the conversation and start fresh",
    type: "action",
    onSelect: e.reset.onSelect,
    payload: {
      case: "slash_action",
      action: "reset"
    }
  }), e.summarize && t.push({
    id: "action-summarize",
    name: "Summarize",
    description: "Summarize the conversation",
    type: "action",
    onSelect: e.summarize.onSelect,
    payload: {
      case: "slash_action",
      action: "summarize"
    }
  }), e.bugbot && t.push({
    id: "action-bugbot",
    name: "Agent Review",
    description: "Request an agent to review your code",
    type: "action",
    onSelect: e.bugbot.onSelect,
    payload: {
      case: "slash_action",
      action: "bugbot"
    }
  }), e.openBrowser && t.push({
    id: "action-open-browser",
    name: "Open Browser",
    description: "Open a browser for web interactions",
    type: "action",
    onSelect: e.openBrowser.onSelect,
    payload: {
      case: "slash_action",
      action: "open_browser"
    }
  }), e.runEverything && t.push({
    id: "action-run-everything",
    name: "/run-everything",
    description: "Enable Run Everything for this agent",
    type: "action",
    onSelect: e.runEverything.onSelect,
    payload: {
      case: "slash_action",
      action: "run_everything"
    }
  }), e.pluginAdd && t.push({
    id: "action-plugin-add",
    name: "/add-plugin",
    description: "Install a plugin from the marketplace",
    type: "action",
    onSelect: e.pluginAdd.onSelect,
    payload: {
      case: "slash_action",
      action: "plugin_add"
    },
    tooltip: () => MAh.createElement(nB, {
      size: "sm",
      gfm: !1,
      children: "Browse and install plugins from the Cursor marketplace. Type a search query after the command to find plugins."
    })
  }), e.pluginRemove && t.push({
    id: "action-plugin-remove",
    name: "/remove-plugin",
    description: "Uninstall an installed plugin",
    type: "action",
    onSelect: e.pluginRemove.onSelect,
    payload: {
      case: "slash_action",
      action: "plugin_remove"
    },
    tooltip: () => MAh.createElement(nB, {
      size: "sm",
      gfm: !1,
      children: "Remove an installed plugin. Type a search query after the command to find plugins to uninstall."
    })
  }), t;
}
function O0_(e, t) {
  return t.trim().toLowerCase().replace(/^\//, "").length > 0 ? pJi(e, t) : syh(e.filter(r => r.type === "skill" || r.type === "command"));
}
function F0_(e) {
  return oyh(e);
}
var OAh,
  FAh,
  T1t = W({
    "slashMenuData.js"() {
      "use strict";

      I(), a_(), mi(), Il(), dzt(), NC(), gn(), Ov(), Lr(), ii(), wSn(), jxo(), E0_(), OAh = 25e3, FAh = {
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
function qxo(e) {
  return (hFn(e) ?? e).toLowerCase();
}
function B0_(e) {
  const t = `${e.type}-`;
  return e.id.startsWith(t) ? e.id.slice(t.length) : e.id;
}
function zxo(e) {
  return `skill:${qxo(e)}`;
}
function U0_(e) {
  return `command:${e.toLowerCase()}`;
}
function Kxo(e) {
  return e !== void 0 && e.startsWith(`${Ise}/`);
}
function $0_(e, t) {
  const n = t ?? [],
    i = new Map();
  for (const a of n) {
    const c = qxo(a.name);
    i.has(c) || i.set(c, a);
  }
  const r = e.length > 0 ? e : n.map(a => a.name),
    s = new Set(),
    o = [];
  for (const a of r) {
    const c = qxo(a);
    s.has(c) || (s.add(c), o.push(i.get(c) ?? {
      name: a
    }));
  }
  return o;
}
function $tr(e) {
  if (e.type === "skill") return zxo(B0_(e));
  if (e.type === "command") return U0_(e.name);
}
function H0_(e) {
  const {
    delegateItems: t,
    repoInventoryItems: n
  } = e;
  if (t.length === 0 || n.length === 0) return [...t];
  const i = new Set();
  for (const r of n) {
    if (r.slashSubject?.scope === "user") continue;
    const s = $tr(r);
    s !== void 0 && i.add(s);
  }
  return t.map(r => {
    if (r.type !== "skill" && r.type !== "command" || r.slashSubject?.scope === "plugin") return r;
    const s = lJi(r);
    if (s !== "user" && s !== void 0) return r;
    const o = $tr(r);
    return o === void 0 || !i.has(o) ? r : {
      ...r,
      scope: "repo"
    };
  });
}
function BAh(e) {
  const t = e?.trim();
  if (!t) return;
  const n = /^[a-z][a-z0-9+.-]*:\/\//i.test(t) ? t : `https://${t}`,
    i = Doe(n);
  return i.length > 0 ? i : void 0;
}
function UAh(e, t) {
  const n = [],
    i = new Set(),
    r = Azi(t?.repoUrl),
    s = r !== void 0 ? "server-safe" : "local-only",
    o = e.commands !== void 0 && e.commands.length > 0 ? e.commands : e.commandNames.map(c => ({
      name: c
    }));
  for (const c of o) {
    const l = c.name.trim();
    if (l.length === 0) continue;
    const u = `command:${l.toLowerCase()}`;
    if (i.has(u)) continue;
    i.add(u);
    const h = {
        case: "cursor_command",
        filename: l,
        content: ""
      },
      p = c.description !== void 0 ? Utr(c.description) : void 0;
    n.push({
      id: `command-${l}`,
      name: l,
      description: p,
      type: "command",
      slashSubject: Bq({
        kind: "command",
        scope: "workspace",
        identifier: l,
        scopeId: r,
        syncEligibility: s
      }),
      payload: h,
      onSelect: () => {},
      tooltip: p || void 0
    });
  }
  const a = $0_(e.skillNames, e.skills);
  for (const c of a) {
    const l = hFn(c.name) ?? c.name.trim();
    if (l.length === 0) continue;
    const u = `skill:${l.toLowerCase()}`;
    if (i.has(u)) continue;
    i.add(u);
    const h = c.displayName?.trim(),
      p = h !== void 0 && h.length > 0 ? h : l,
      g = {
        case: "cursor_skill",
        filename: l,
        displayName: l
      },
      f = c.description !== void 0 ? Utr(c.description) : void 0,
      v = h3s({
        icon: c.icon,
        colorId: c.color
      });
    n.push({
      id: `skill-${l}`,
      name: p,
      ...(p !== l ? {
        commandName: l,
        searchAliases: [l]
      } : {}),
      description: f,
      type: "skill",
      slashSubject: Bq({
        kind: "skill",
        scope: Kxo(c.sourcePath) ? "user" : "workspace",
        identifier: l,
        scopeId: Kxo(c.sourcePath) ? void 0 : r,
        syncEligibility: Kxo(c.sourcePath) ? "local-only" : s
      }),
      ...(v !== void 0 ? {
        badgeAppearance: v
      } : {}),
      payload: g,
      onSelect: () => {},
      tooltip: f || void 0
    });
  }
  return n;
}
var W0_ = W({
  "cloudAgentRepoSlashCommands.js"() {
    "use strict";

    I(), Sc(), a_(), mi(), Il(), Kw(), T1t();
  }
});
function G0_(e) {
  return e.type === "new" ? e.environment.usePrivateWorker : void 0;
}
function b9n(e) {
  return e.selectedPoolName?.trim() || void 0;
}
function j0_(e) {
  return e.workspaceBinding !== void 0 && e.privateWorkspaceIdentifier !== void 0 && e.workspaceBinding.id.trim().length > 0;
}
function V0_(e) {
  return b9n(e) !== void 0 && e.usePrivateWorker === !0 && e.workspaceBinding === void 0 && e.privateWorkspaceIdentifier === void 0 && !UBn(e);
}
function q0_(e) {
  return e.usePrivateWorker === !0 || e.workspaceBinding !== void 0 ? !1 : (e.noRepoCloud === !0 || e.cloudTargetKey?.trim() === qnt || e.id.trim() === qnt) && !UBn(e);
}
function z0_(e) {
  return j0_(e) || V0_(e) || q0_(e);
}
function K0_(e, t) {
  return e.usePrivateWorker === !0 && e.selectedPrivateWorkerIsExtension === !0 && t !== void 0 && e.privateWorkspaceIdentifier?.id === t.id;
}
function Y0_(e) {
  if (e.type === "existing") {
    if (hp(e.environment)) return e.environment.uri.authority;
    if (mk(e.environment)) return e.environment.configPath.authority;
  }
}
function X0_(e) {
  return e.length <= Xxo ? e : `${e.slice(0, Xxo).trimEnd()}...`;
}
function $Ah(e) {
  const t = WYd(e.richText)?.trim() || e.prompt,
    n = t === void 0 ? void 0 : ry(t).map(i => i.trim()).find(i => i.length > 0);
  return X0_(n || e.fallback || n$e);
}
function HAh(e) {
  return e.requestedAgentName ?? $Ah({
    prompt: e.prompt,
    richText: e.richText,
    fallback: e.setupRunAgentName?.trim() || n$e
  });
}
function Yxo(e) {
  return e.source === "claude-code" && e.claudeCodeMetadata !== void 0;
}
function Htr(e) {
  return e === Rc.AS_SUBAGENT_FROM_LOCAL || e === Rc.AS_SUBAGENT_FROM_CLOUD;
}
function RNe(e) {
  const t = [],
    n = new Set();
  for (const i of e) {
    const r = i.repoUrl.value?.trim();
    r && !n.has(r) && (n.add(r), t.push(r));
  }
  return t;
}
function Z0_(e) {
  return e[0]?.activeBranchName.value;
}
var n$e,
  Xxo,
  a9 = W({
    "agentRepositoryService.js"() {
      "use strict";

      I(), Ls(), Rp(), di(), $zi(), Wbe(), n$e = "New Agent", Xxo = 48;
    }
  });
function Q0_() {
  return !!globalThis[WAh];
}