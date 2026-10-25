function bRC({
  theme: t,
  onApplied: e,
  onEdit: n,
  onBack: i
}) {
  const r = Qe(gre),
    s = Qe(S7),
    o = Qe(a_),
    a = Qe(Lc),
    l = Qe(el),
    c = Qe(r9),
    {
      alert: u
    } = XGe(),
    d = wFs(() => {
      r.applyThemeBySettingsId(t.settingsId), e();
    }, [e, t, r]),
    h = wFs(async () => {
      try {
        const _ = r.exportThemeAsYaml(t.settingsId),
          b = await c.userHome({
            preferLocal: !0
          }),
          y = st.joinPath(b, "Downloads"),
          S = t.name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "").slice(0, 32) || "theme",
          k = st.joinPath(y, `${S}.yaml`),
          w = await s.showSaveDialog({
            saveLabel: "Export",
            title: `Export "${t.name}"`,
            defaultUri: k,
            filters: [Da_]
          });
        if (!w) return;
        await o.writeFile(w, Ar.fromString(_)), l.info(`Exported theme "${t.name}".`);
      } catch (_) {
        a.error("[ThemePaletteActionsView] Failed to export theme", _), l.error("Failed to export theme.");
      }
    }, [s, o, a, l, c, t, r]),
    p = wFs(() => {
      try {
        r.duplicateThemeBySettingsId(t.settingsId), l.info(`Duplicated theme "${t.name}".`), i();
      } catch (_) {
        a.error("[ThemePaletteActionsView] Failed to duplicate theme", _), l.error("Failed to duplicate theme.");
      }
    }, [a, l, i, t, r]),
    f = wFs(() => {
      u({
        title: `Delete "${t.name}"?`,
        description: "This will remove the custom theme from your saved themes.",
        regretAction: {
          label: "Cancel",
          action: ({
            dismiss: _
          }) => _()
        },
        destructiveAction: {
          label: "Delete",
          action: ({
            dismiss: _
          }) => {
            try {
              r.removeCustomTheme(t.id), _(), l.info(`Deleted theme "${t.name}".`), i();
            } catch (b) {
              a.error("[ThemePaletteActionsView] Failed to delete theme", b), l.error("Failed to delete theme.");
            }
          }
        }
      });
    }, [u, a, l, i, t, r]),
    g = t.source === "built-in";
  return Ma_(_RC, {
    children: [_7e(Pce, {}), Ma_(Rp.Section, {
      heading: "Manage",
      children: [_7e(Rp.Item, {
        keywords: ["apply", "use", "switch", "theme"],
        leading: _7e($t, {
          name: "check"
        }),
        onSelect: d,
        value: "apply-theme",
        children: "Apply"
      }), _7e(Rp.Item, {
        disabled: g,
        keywords: ["edit", "customize", "builder", "theme"],
        leading: _7e($t, {
          name: "edit"
        }),
        onSelect: () => n(t),
        value: "edit-theme",
        children: "Edit"
      }), _7e(Rp.Item, {
        keywords: ["export", "download", "yaml", "theme"],
        leading: _7e($t, {
          name: "arrow-square-up"
        }),
        onSelect: h,
        value: "export-theme",
        children: "Export"
      }), _7e(Rp.Item, {
        keywords: ["duplicate", "copy", "clone", "theme"],
        leading: _7e($t, {
          name: "copy"
        }),
        onSelect: p,
        value: "duplicate-theme",
        children: "Duplicate"
      }), _7e(Rp.Item, {
        disabled: g,
        keywords: ["delete", "remove", "trash", "theme"],
        leading: _7e($t, {
          name: "trash"
        }),
        onSelect: f,
        value: "delete-theme",
        children: "Delete"
      })]
    })]
  });
}
var Da_,
  yRC = L({
    "theme-palette-actions-view.react.js"() {
      "use strict";

      E(), EL(), q$(), Rt(), za(), Sn(), vv(), Yn(), kEe(), Cu(), xc(), t3e(), Da_ = {
        name: "YAML files",
        extensions: ["yaml", "yml"]
      };
    }
  });
function Na_(t) {
  return [t.name, lvc[t.bucket].label, t.source];
}
var SRC = L({
  "theme-palette-search.js"() {
    "use strict";

    E(), cvc();
  }
});
import { useCallback as Z8i, useEffect as kRC, useMemo as Evc, useState as wRC } from "./react-runtime/react/esm-index-production.js";
import { jsx as mK, jsxs as Ivc, Fragment as CRC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TRC(t) {
  const e = t.map(n => n.label);
  return e.length <= 10 ? e.join(`
`) : `${e.slice(0, 10).join(`
`)}
... ${e.length - 10} more`;
}
function La_(t) {
  const {
      searchValue: e,
      mode: n
    } = t,
    i = n === "selection" ? t.slot : void 0,
    r = n === "selection" ? t.onClose : void 0,
    s = n === "management" ? t.onCreateTheme : void 0,
    o = n === "selection" ? t.onOpenManageThemes : void 0,
    a = n === "selection" ? t.onPicked : void 0,
    l = n === "management" ? t.onOpenThemeActions : void 0,
    c = Qe(gre),
    u = Qe(S7),
    d = Qe(a_),
    h = Qe(Lc),
    p = Qe(el),
    {
      alert: f
    } = XGe(),
    g = nFs(c),
    _ = _l("glass_custom_theme_support"),
    [b, y] = wRC(null),
    S = Evc(() => i === void 0 ? g.allThemes : g.allThemes.filter(H => V8i(i, H.bucket)), [i, g.allThemes]),
    k = Evc(() => {
      const H = e.trim();
      return H ? S.map(W => ({
        theme: W,
        score: rC.scoreSingle(W.name, H, Na_(W))
      })).filter(W => W.score > 0).sort((W, z) => z.score - W.score).map(W => W.theme) : S;
    }, [e, S]),
    w = Evc(() => {
      const H = i === void 0 || i === "explicit" ? [] : i === "highContrast" ? ["lightHighContrast", "darkHighContrast"] : [i];
      return [...H, ...Fa_.filter(z => !H.includes(z))].map(z => ({
        bucket: z,
        heading: Ba_[z],
        themes: k.filter(K => K.bucket === z)
      })).filter(z => z.themes.length > 0);
    }, [k, i]),
    T = i === void 0 ? void 0 : Co_(i, g),
    I = Z8i((H, W) => {
      To_(c, H, W), a?.(W);
    }, [a, c]),
    A = Z8i(H => {
      if (i !== void 0) {
        I(i, H.settingsId), r?.();
        return;
      }
      l?.(H);
    }, [r, l, I, i]),
    P = Z8i(() => {
      i !== void 0 && c.setDetectColorScheme(!g.detectColorScheme);
    }, [i, c, g.detectColorScheme]);
  kRC(() => {
    if (n !== "management") return;
    let H = !1,
      W = 0;
    const z = () => {
      const G = ++W;
      c.listImportableWorkbenchThemes().then(Y => {
        H || G !== W || y(Y.length);
      }).catch(Y => {
        H || G !== W || h.error("[ThemePaletteManagementView] Failed to preload editor themes for import", Y);
      });
    };
    z();
    const K = c.onDidChangeCustomThemes(z);
    return () => {
      H = !0, K.dispose();
    };
  }, [h, n, c]);
  const M = Z8i(async () => {
      try {
        const H = await c.listImportableWorkbenchThemes();
        if (H.length === 0) {
          f({
            title: "No themes importable from IDE",
            regretAction: {
              label: "OK"
            }
          });
          return;
        }
        f({
          title: `Import ${H.length} theme${H.length === 1 ? "" : "s"} from IDE?`,
          description: TRC(H),
          suggestedAction: {
            label: "Yes",
            action: async ({
              dismiss: W,
              setIsLoading: z
            }) => {
              z(!0);
              let K = 0,
                G = 0;
              for (const Y of H) try {
                await c.importThemeFromWorkbenchSettingsId(Y.settingsId), K++;
              } catch (Q) {
                G++, h.error(`[ThemePaletteManagementView] Failed to import editor theme "${Y.label}" (${Y.settingsId})`, Q);
              }
              W(), K > 0 && p.info(`Imported ${K} theme${K === 1 ? "" : "s"} from the IDE.`), G > 0 && p.error(`Failed to import ${G} editor theme${G === 1 ? "" : "s"}.`);
            }
          },
          regretAction: {
            label: "No"
          }
        });
      } catch (H) {
        h.error("[ThemePaletteManagementView] Failed to load editor themes for import", H), p.error("Failed to import themes from the IDE.");
      }
    }, [f, h, p, c]),
    N = Z8i(async () => {
      try {
        const H = await u.showOpenDialog({
          title: "Import theme from file",
          filters: [Oa_],
          canSelectFiles: !0,
          canSelectFolders: !1,
          canSelectMany: !1,
          availableFileSystems: [Mt.file]
        });
        if (!H || H.length === 0) return;
        const W = H[0],
          K = (await d.readFile(W)).value.toString(),
          G = W.path.toLowerCase().endsWith(".json") ? c.importThemeFromVsCodeJson(K) : c.importThemeFromYaml(K);
        i === "explicit" ? (G.bucket === "dark" || G.bucket === "darkHighContrast" ? "dark" : "light") === c.themeType && c.applyThemeBySettingsId(G.settingsId) : i !== void 0 && V8i(i, G.bucket) && I(i, G.settingsId), p.info("Imported theme from file.");
      } catch (H) {
        h.error("[ThemePaletteManagementView] Failed to import theme from file", H), p.error("Failed to import theme from file.");
      }
    }, [u, d, h, p, I, i, c]),
    O = e.trim().length > 0,
    U = k.length > 0,
    j = Ivc(Rp.Section, {
      heading: "Actions",
      children: [mK(Rp.Item, {
        "aria-describedby": IPt,
        keywords: ["manage", "themes", "theme", "customize", "edit"],
        leading: mK($t, {
          name: "settings-gear"
        }),
        onSelect: () => o?.(),
        trailing: mK(Y5s, {}),
        value: "manage-themes",
        children: "Manage Themes"
      }), mK(Rp.Item, {
        keywords: ["follow", "system", "theme", "appearance", "color", "scheme"],
        leading: mK($t, {
          name: "color-mode"
        }),
        onSelect: P,
        trailing: mK("span", {
          className: "glass-2lah0s glass-v5sl7z glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-14s4slr",
          children: g.detectColorScheme ? "Enabled" : "Disabled"
        }),
        value: "toggle-follow-system-theme",
        children: "Following System Color Scheme"
      })]
    }),
    $ = Ivc(Rp.Section, {
      heading: "Actions",
      children: [mK(Rp.Item, {
        keywords: ["new", "create", "theme", "custom"],
        leading: mK($t, {
          name: "plus"
        }),
        onSelect: () => s?.(),
        value: "create-theme",
        children: "New Theme"
      }), mK(Rp.Item, {
        keywords: ["import", "file", "theme", "yaml", "json"],
        leading: mK($t, {
          name: "arrow-square-down"
        }),
        onSelect: N,
        value: "import-theme-from-file",
        children: "Import from File"
      }), b !== 0 ? mK(Rp.Item, {
        keywords: ["import", "editor", "window", "theme", "themes", "vscode"],
        leading: mK($t, {
          name: "arrow-square-down"
        }),
        onSelect: M,
        value: "import-themes-from-editor-window",
        children: b === null ? "Import from IDE" : `Import from IDE (${b})`
      }) : null]
    });
  return Ivc(CRC, {
    children: [n === "management" ? $ : null, U ? null : O ? mK(Pce, {}) : mK(xPt, {
      body: "Create a new theme to get started",
      title: "No Themes Yet"
    }), w.map(({
      bucket: H,
      heading: W,
      themes: z
    }) => mK(Rp.Section, {
      heading: W,
      children: z.map(K => {
        const G = K.settingsId === T,
          Y = Na_(K);
        return mK(Rp.Item, {
          "aria-describedby": n === "management" ? IPt : void 0,
          keywords: Y,
          leading: _ ? mK(jr_, {
            settingsId: K.settingsId
          }) : mK($t, {
            name: lvc[K.bucket].icon
          }),
          onSelect: () => A(K),
          trailing: n === "management" ? mK(Y5s, {}) : G ? mK($t, {
            "aria-label": "Current theme",
            color: "tertiary",
            name: "check"
          }) : void 0,
          value: K.settingsId,
          children: K.name
        }, K.settingsId);
      })
    }, H)), n === "selection" ? j : null]
  });
}
var Oa_,
  Fa_,
  Ba_,
  ERC = L({
    "theme-palette-management-view.react.js"() {
      "use strict";

      E(), EL(), Rt(), Yi(), vv(), Ygc(), pu(), Yn(), kEe(), Cu(), xc(), cvc(), bgc(), ygc(), t4n(), dFs(), SRC(), t3e(), Oa_ = {
        name: "Theme files",
        extensions: ["yaml", "yml", "json"]
      }, Fa_ = ["light", "dark", "lightHighContrast", "darkHighContrast"], Ba_ = {
        light: "Light",
        dark: "Dark",
        lightHighContrast: "Light High Contrast",
        darkHighContrast: "Dark High Contrast"
      };
    }
  });
function xvc(t) {
  const e = t.getWorkspaceFolder()?.uri;
  if (e) return e.scheme === "file" ? e.fsPath : e.path;
}
function IRC(t) {
  return Cd.isAbsolute(t) || Xw.isAbsolute(t);
}
function xRC(t) {
  return /^[a-zA-Z]:[\\/]/.test(t) || t.startsWith("\\\\");
}
function ARC(t, e) {
  return xRC(t) ? Xw.join(t, e) : Cd.join(t, e);
}
function v4n(t, e) {
  const n = xvc(e);
  return n ? t.split(Va_).join(n) : t;
}
function RRC(t) {
  const e = t.command.options?.cwd;
  if (e === void 0) return xvc(t);
  const n = v4n(e, t);
  if (IRC(n)) return n;
  const i = xvc(t);
  return i ? ARC(i, n) : n;
}
function CFs(t) {
  return typeof t != "string";
}
function PRC(t) {
  return /^[A-Za-z0-9_/:=+.,@%-]+$/.test(t);
}
function MRC(t, e) {
  return typeof t == "string" && /\$\{[^}]+\}/.test(v4n(t, e));
}
function Ua_(t, e) {
  return v4n(VVe.value(t), e);
}
function DRC(t) {
  const e = new Set();
  e.add(t._label), e.add(t._id);
  const n = t.getKey();
  n && e.add(n), t.configurationProperties.identifier && e.add(t.configurationProperties.identifier);
  const i = t.getDefinition()?._key;
  return i && e.add(i), Array.from(e);
}
function NRC(t) {
  return t.getWorkspaceFolder()?.uri.toString();
}
function LRC(t) {
  const e = t.uri;
  if (e) return typeof e == "string" ? e : e.toString();
}
function Avc(t, e) {
  return `${t}${Ka_}${e}`;
}
function ja_(t) {
  const e = new Map();
  for (const n of t) {
    e.set(n.getMapKey(), n);
    const i = NRC(n);
    for (const r of DRC(n)) i && e.set(Avc(i, r), n), e.has(r) || e.set(r, n);
  }
  return e;
}
function ORC(t, e) {
  const n = t.task,
    i = LRC(t);
  if (typeof n == "string") {
    if (i) {
      const r = e.get(Avc(i, n));
      if (r) return r;
    }
    return e.get(n);
  }
  if (n?._key) {
    if (i) {
      const r = e.get(Avc(i, n._key));
      if (r) return r;
    }
    return e.get(n._key);
  }
}
function $a_(t) {
  return Array.from(t.values()).flatMap(e => [...(e.set?.tasks ?? []), ...Object.values(e.configurations?.byIdentifier ?? {})]);
}
function FRC(t, e) {
  return t.find(n => n.getMapKey() === e);
}
function Rvc(t, e) {
  return t !== void 0 && /\$\{[^}]+\}/.test(v4n(t, e));
}
function BRC(t) {
  const e = t.command.args ?? [];
  return CFs(t.command.name) || e.some(CFs) ? !0 : e.some(n => MRC(n, t));
}
function URC(t) {
  const e = t.command.args ?? [];
  return e.length === 0 ? !1 : [t.command.name, ...e].map(n => Ua_(n, t)).some(n => !PRC(n));
}
function jRC(t, e) {
  if (t) return Object.fromEntries(Object.entries(t).map(([n, i]) => [n, v4n(i, e)]));
}
function Ha_(t) {
  if (LX.is(t)) return "Extension-provided tasks are not supported in Glass task terminals yet.";
  if (!sx.is(t)) return "Only configured shell/process tasks are supported in Glass task terminals.";
  const e = t.command.runtime;
  if (e !== h5.Shell && e !== h5.Process) return "Only shell/process tasks are supported in Glass task terminals.";
  if (!t.command.name) return "Task does not define a command.";
  if (BRC(t)) return "Custom command or argument quoting is not supported in Glass task terminals yet.";
  if (URC(t)) return "Task arguments that require shell quoting are not supported in Glass task terminals yet.";
  const n = VVe.value(t.command.name);
  if (Rvc(n, t) || Rvc(t.command.options?.cwd, t) || Object.values(t.command.options?.env ?? {}).some(i => Rvc(i, t))) return "Task uses unsupported VS Code variables.";
}
function $RC(t) {
  const e = t.command.name;
  if (!e || CFs(e)) throw new Error(`Task "${t._label}" cannot run in a Glass terminal yet.`);
  const n = t.command.args ?? [];
  return n.length === 0 ? v4n(e, t) : [e, ...n].map(i => Ua_(i, t)).join(" ");
}
function HRC(t) {
  const e = t.command.name;
  if (!e || CFs(e)) throw new Error(`Task "${t._label}" cannot run in a Glass terminal yet.`);
  return {
    name: t._label,
    commandLine: $RC(t),
    cwd: RRC(t),
    env: jRC(t.command.options?.env, t)
  };
}
function Pvc(t) {
  if (!(!sx.is(t) || Ha_(t) !== void 0)) return HRC(t);
}
function Wa_(t) {
  return sx.is(t) && t.command.name !== void 0;
}
function WRC(t, e) {
  const n = Object.entries(t ?? {}).sort(([r], [s]) => r.localeCompare(s)),
    i = Object.entries(e ?? {}).sort(([r], [s]) => r.localeCompare(s));
  if (n.length !== i.length) return !1;
  for (let r = 0; r < n.length; r += 1) {
    const s = n[r],
      o = i[r];
    if (!s || !o || s[0] !== o[0] || s[1] !== o[1]) return !1;
  }
  return !0;
}
function Mvc(t, e) {
  if (!sx.is(t) || !t.configurationProperties.dependsOn?.length) return {
    kind: "not-composite"
  };
  const n = [];
  for (const i of t.configurationProperties.dependsOn) {
    const r = ORC(i, e);
    if (!r) return {
      kind: "missing-dependency"
    };
    n.push(r);
  }
  return {
    kind: "composite",
    dependencies: n
  };
}
function Ga_(t, e, n = new Set()) {
  const i = t.getMapKey();
  if (n.has(i)) return !1;
  const r = new Set(n);
  r.add(i);
  const s = Mvc(t, e),
    o = Pvc(t);
  return s.kind === "missing-dependency" ? !1 : s.kind !== "composite" ? o !== void 0 : !s.dependencies.every(l => Ga_(l, e, r)) || sx.is(t) && t.configurationProperties.dependsOrder === "sequence" && !za_(t, e, n) ? !1 : Wa_(t) ? o !== void 0 : !0;
}
function qa_(t, e, n = {
  seenMapKeys: new Set(),
  flattenedMapKeys: new Set()
}) {
  const {
      seenMapKeys: i,
      flattenedMapKeys: r
    } = n,
    s = t.getMapKey();
  if (i.has(s)) return;
  if (r.has(s)) return [];
  const o = new Set(i);
  o.add(s);
  const a = Mvc(t, e);
  if (a.kind === "missing-dependency") return;
  const l = a.kind === "composite" ? a.dependencies : void 0,
    c = Pvc(t);
  if (!l && !c) return;
  const u = [];
  if (l) {
    if (!sx.is(t) || t.configurationProperties.dependsOrder !== "sequence") return;
    for (const d of l) {
      const h = qa_(d, e, {
        seenMapKeys: o,
        flattenedMapKeys: r
      });
      if (!h) return;
      u.push(...h);
    }
  }
  return c && u.push(c), r.add(s), u;
}
function za_(t, e, n) {
  if (!sx.is(t) || t.configurationProperties.dependsOrder !== "sequence") return;
  const i = qa_(t, e, {
    seenMapKeys: n,
    flattenedMapKeys: new Set()
  });
  if (!i) return;
  const [r] = i;
  if (!(!r || !i.every(o => o.cwd === r.cwd && WRC(o.env, r.env)))) return {
    commandLine: i.map(o => o.commandLine).join(" && "),
    cwd: r.cwd,
    env: r.env
  };
}
async function GRC(t, e, n) {
  const i = e.getActiveAgentId();
  if (i) {
    const s = fle(t, i, n);
    if (s === void 0) throw new Error("Active agent workspace is unavailable.");
    return s;
  }
  const r = t.getEmptyStateDraft();
  if (_b(r.workspaceIdentifier)) throw new Error("No active agent workspace.");
  return n(r);
}
var Dvc,
  Va_,
  Ka_,
  TFs,
  qRC = L({
    "glass-workspace-task-runner-service.js"() {
      "use strict";

      E(), Gl(), Un(), kt(), $9e(), U9e(), OM(), ul(), Eie(), i1(), gv(), zd(), WO(), dx(), Dvc = gl("glassWorkspaceTaskRunnerService"), Va_ = "${workspaceFolder}", Ka_ = "::", TFs = class {
        constructor(t, e) {
          this._agentRepositoryService = t, this._activeAgentService = e, this._tasksByKey = new Map(), this._listTasksVersion = 0;
        }
        async listTasks() {
          const t = ++this._listTasksVersion;
          return GRC(this._agentRepositoryService, this._activeAgentService, async e => {
            const {
                workspaceFactory: n
              } = e,
              i = await AG(n, Oc.Tasks),
              r = dg(i, j9e),
              s = r.createSorter(),
              o = await r.getWorkspaceTasks(),
              a = $a_(o),
              l = ja_(a),
              c = new Map(),
              u = [];
            for (const d of a) {
              if (d.configurationProperties.hide || !Ga_(d, l)) continue;
              const h = `${d.getKey() ?? d._id}:${u.length}`;
              c.set(h, {
                task: d,
                workspaceFactory: n
              }), u.push({
                task: d,
                key: h,
                label: d._label,
                description: r.getTaskDescription(d),
                detail: d.configurationProperties.detail
              });
            }
            if (u.sort((d, h) => s.compare(d.task, h.task)), t === this._listTasksVersion) {
              this._tasksByKey.clear();
              for (const [d, h] of c) this._tasksByKey.set(d, h);
            }
            return u.map(({
              task: d,
              ...h
            }) => h);
          });
        }
        async runTask(t) {
          const e = this._tasksByKey.get(t);
          if (!e) throw new Error("Task is no longer available.");
          const {
              task: n,
              workspaceFactory: i
            } = e,
            r = await AG(i, Oc.Tasks),
            s = dg(r, j9e),
            o = dg(r, dh),
            a = await s.getWorkspaceTasks(),
            l = $a_(a),
            c = FRC(l, n.getMapKey());
          if (!c) throw new Error("Task is no longer available.");
          const u = ja_(l);
          await this._runTask(c, u, o, new Set(), new Map());
        }
        async _runTask(t, e, n, i = new Set(), r = new Map()) {
          const s = t.getMapKey();
          if (i.has(s)) throw new Error(`Task "${t._label}" has a dependency cycle.`);
          const o = r.get(s);
          if (o) {
            await o;
            return;
          }
          const a = new Set(i);
          a.add(s);
          const l = (async () => {
            const c = Mvc(t, e);
            if (c.kind === "missing-dependency") throw new Error(`Task "${t._label}" cannot run because one or more dependencies could not be resolved.`);
            const u = c.kind === "composite" ? c.dependencies : void 0,
              d = Pvc(t);
            if (u && Wa_(t) && d === void 0) {
              const h = Ha_(t) ?? "Task command is not supported in Glass task terminals.";
              throw new Error(`Task "${t._label}" cannot run: ${h}`);
            }
            if (!u && !d) throw new Error(`Task "${t._label}" cannot run in a terminal yet.`);
            if (u && sx.is(t) && t.configurationProperties.dependsOrder === "sequence") {
              const h = za_(t, e, i);
              if (!h) throw new Error(`Task "${t._label}" uses sequential dependencies that are not supported in Glass task terminals.`);
              await n.runCommandInTerminal({
                name: t._label,
                commandLine: h.commandLine,
                cwd: h.cwd,
                env: h.env
              });
              return;
            }
            u && (await Promise.all(u.map(h => this._runTask(h, e, n, new Set(a), r)))), d && (await n.runCommandInTerminal(d));
          })();
          r.set(s, l), await l;
        }
      }, TFs = Ae([F(0, oa), F(1, Jp)], TFs), Cn(Dvc, TFs, 1, 1);
    }
  });
import { c as zRC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VRC, useState as KRC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Xdt, jsxs as YRC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XRC(t) {
  const e = zRC(22),
    {
      searchValue: n,
      onClose: i
    } = t,
    r = Qe(el),
    s = Qe(Dvc),
    [o, a] = KRC(void 0);
  let l, c;
  e[0] !== r || e[1] !== s ? (l = () => {
    let _ = !1;
    return s.listTasks().then(b => {
      _ || a(b);
    }).catch(b => {
      if (_) return;
      const y = b instanceof Error ? b.message : String(b);
      r.error(`Failed to load workspace tasks: ${y}`), a([]);
    }), () => {
      _ = !0;
    };
  }, c = [r, s], e[0] = r, e[1] = s, e[2] = l, e[3] = c) : (l = e[2], c = e[3]), VRC(l, c);
  let u;
  if (e[4] !== n || e[5] !== o) {
    e: {
      if (!o) {
        let b;
        e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = [], e[7] = b) : b = e[7], u = b;
        break e;
      }
      const _ = n.trim();
      if (!_) {
        u = o;
        break e;
      }
      u = o.map(b => ({
        task: b,
        score: rC.scoreSingle(b.label, _, [b.description ?? "", b.detail ?? "", "task", "run", "workspace"])
      })).filter(e2C).sort(JRC).map(ZRC);
    }
    e[4] = n, e[5] = o, e[6] = u;
  } else u = e[6];
  const d = u;
  let h;
  e[8] !== r || e[9] !== i || e[10] !== s ? (h = _ => {
    i(), s.runTask(_).catch(b => {
      const y = b instanceof Error ? b.message : String(b);
      r.error(`Failed to run task: ${y}`);
    });
  }, e[8] = r, e[9] = i, e[10] = s, e[11] = h) : h = e[11];
  const p = h;
  if (!o) {
    let _;
    return e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = Xdt(Rp.Empty, {
      children: Xdt(iJ, {
        label: "Loading tasks"
      })
    }), e[12] = _) : _ = e[12], _;
  }
  if (o.length === 0) {
    let _;
    return e[13] === Symbol.for("react.memo_cache_sentinel") ? (_ = Xdt(xPt, {
      body: "Create a workspace task to get started",
      title: "No Tasks Yet"
    }), e[13] = _) : _ = e[13], _;
  }
  if (d.length === 0) {
    let _;
    return e[14] === Symbol.for("react.memo_cache_sentinel") ? (_ = Xdt(Pce, {}), e[14] = _) : _ = e[14], _;
  }
  let f;
  if (e[15] !== d || e[16] !== p) {
    let _;
    e[18] !== p ? (_ = b => Xdt(Rp.Item, {
      keywords: [b.label, b.description ?? "", b.detail ?? "", "task", "run", "workspace"],
      leading: Xdt($t, {
        name: "terminal"
      }),
      onSelect: () => p(b.key),
      value: b.key,
      children: YRC("div", {
        ...Ma(h7e.line),
        children: [Xdt(Jt, {
          size: "md",
          truncate: !0,
          children: b.label
        }), (b.description || b.detail) && Xdt(Jt, {
          className: Ma(h7e.detail).className,
          color: "tertiary",
          size: "md",
          truncate: !0,
          children: [b.description, b.detail].filter(QRC).join(" - ")
        })]
      })
    }, b.key), e[18] = p, e[19] = _) : _ = e[19], f = d.map(_), e[15] = d, e[16] = p, e[17] = f;
  } else f = e[17];
  let g;
  return e[20] !== f ? (g = Xdt(Rp.Section, {
    heading: "Configured",
    children: f
  }), e[20] = f, e[21] = g) : g = e[21], g;
}
function QRC(t, e, n) {
  return t ? n.indexOf(t) === e : !1;
}
function ZRC(t) {
  const {
    task: e
  } = t;
  return e;
}
function JRC(t, e) {
  return e.score - t.score;
}
function e2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
var t2C = L({
    "workspace-tasks-view.react.js"() {
      "use strict";

      E(), Rt(), nf(), Yn(), xc(), qRC(), x8i(), t3e();
    }
  }),
  EFs = L({
    "index.js"() {
      "use strict";

      E(), iEC(), pEC(), yEC(), PEC(), WEC(), YEC(), Z5s(), t3e(), vRC(), yRC(), ERC(), t2C();
    }
  });
import { c as Ya_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Qme, Fragment as Xa_, jsxs as Nvc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function n2C(t) {
  const e = Ya_(17),
    {
      ctx: n
    } = t,
    i = Qe(Fv);
  let r;
  e[0] !== i ? (r = i.getCredentials(), e[0] = i, e[1] = r) : r = e[1];
  const s = r.credentialsDisplayName;
  let o;
  e[2] !== i.namingMap ? (o = Object.entries(i.namingMap).filter(r2C), e[2] = i.namingMap, e[3] = o) : o = e[3];
  let a;
  e[4] !== s || e[5] !== o ? (a = o.map(g => {
    const [_] = g;
    return {
      name: _,
      current: _ === s
    };
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6];
  const l = a;
  let c;
  e[7] !== n || e[8] !== i ? (c = g => {
    const _ = i.namingMap[g];
    if (typeof _ == "function") {
      const b = i.getAuth0ClientId();
      _(), i.reloginIfNeeded(b);
    }
    n.close();
  }, e[7] = n, e[8] = i, e[9] = c) : c = e[9];
  const u = c;
  let d;
  e[10] !== l || e[11] !== u ? (d = l.map(g => ({
    ...g,
    value: `backend-${g.name}`,
    handleSelect: () => u(g.name)
  })), e[10] = l, e[11] = u, e[12] = d) : d = e[12];
  const h = d;
  if (l.length === 0) {
    let g;
    return e[13] === Symbol.for("react.memo_cache_sentinel") ? (g = Qme(xPt, {
      body: "This build has no servers to switch to",
      title: "No Backend Servers"
    }), e[13] = g) : g = e[13], g;
  }
  let p;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (p = Qme(Pce, {}), e[14] = p) : p = e[14];
  let f;
  return e[15] !== h ? (f = Nvc(Xa_, {
    children: [p, Qme(Rp.Section, {
      heading: "Backend Server",
      children: h.map(i2C)
    })]
  }), e[15] = h, e[16] = f) : f = e[16], f;
}
function i2C(t) {
  return Qme(Rp.Item, {
    keywords: [t.name, "backend", "server", "switch", "environment", "local", "staging", "prod"],
    leading: Qme($t, {
      name: "server",
      size: "base"
    }),
    onSelect: t.handleSelect,
    trailing: t.current ? Qme(Jt, {
      color: "tertiary",
      size: "sm",
      children: "Current"
    }) : void 0,
    value: t.value,
    children: `Switch to ${t.name} Backend`
  }, t.name);
}
function r2C(t) {
  const [, e] = t;
  return typeof e == "function";
}
function s2C() {
  return {
    id: "backend-selection",
    placeholder: "Select backend server...",
    render: t => Qme(n2C, {
      ctx: t
    })
  };
}
function o2C(t) {
  const e = Ya_(15),
    {
      ctx: n
    } = t,
    i = Qe(v$),
    r = zl(i, l2C);
  let s;
  e[0] !== r ? (s = Qa_.map(f => ({
    ...f,
    current: f.stage === null ? r?.isDevOverride !== !0 : r?.isDevOverride === !0 && r.stage === f.stage
  })), e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n || e[3] !== i ? (a = f => {
    i.setDevStageOverride(f), n.close();
  }, e[2] = n, e[3] = i, e[4] = a) : a = e[4];
  const l = a;
  let c;
  if (e[5] !== l || e[6] !== o) {
    let f;
    e[8] !== l ? (f = g => ({
      ...g,
      value: `limit-hit-stage-${g.description}`,
      handleSelect: () => l(g.stage)
    }), e[8] = l, e[9] = f) : f = e[9], c = o.map(f), e[5] = l, e[6] = o, e[7] = c;
  } else c = e[7];
  const u = c;
  let d;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (d = Qme(Pce, {}), e[10] = d) : d = e[10];
  let h;
  e[11] !== u ? (h = u.map(a2C), e[11] = u, e[12] = h) : h = e[12];
  let p;
  return e[13] !== h ? (p = Nvc(Xa_, {
    children: [d, Qme(Rp.Section, {
      heading: "Limit Hit Stage",
      children: h
    })]
  }), e[13] = h, e[14] = p) : p = e[14], p;
}
function a2C(t) {
  return Qme(Rp.Item, {
    keywords: [t.label, t.description, ...t.keywords],
    leading: Qme($t, {
      name: "settings-gear",
      size: "base"
    }),
    onSelect: t.handleSelect,
    trailing: t.current ? Qme(Jt, {
      color: "tertiary",
      size: "sm",
      children: "Current"
    }) : void 0,
    value: t.value,
    children: Nvc("div", {
      ...Ma(h7e.line),
      children: [Qme(Jt, {
        size: "md",
        truncate: !0,
        children: t.stage === null ? t.label : `Simulate ${t.label}`
      }), Qme(Jt, {
        className: Ma(h7e.detail).className,
        color: "tertiary",
        size: "md",
        truncate: !0,
        children: t.detail
      })]
    })
  }, t.description);
}
function l2C(t) {
  return t.status();
}
function c2C() {
  return {
    id: "limit-hit-stage-selection",
    placeholder: "Select limit-hit stage...",
    render: t => Qme(o2C, {
      ctx: t
    })
  };
}
var Qa_,
  u2C = L({
    "palette-developer-steps.react.js"() {
      "use strict";

      E(), Rt(), nf(), Mu(), pG(), s_(), Yn(), zf(), EFs(), x8i(), Qa_ = [{
        stage: null,
        label: "Clear Simulation",
        description: "clear",
        detail: "Clear limit-hit simulation and restore normal status.",
        keywords: ["clear", "reset", "limit", "usage", "simulate", "debug"]
      }, {
        stage: Nk.SLOW_POOL,
        label: "Slow Pool",
        description: "slow_pool",
        detail: "Simulate slower responses with the new limit-hit tray.",
        keywords: ["slow", "pool", "limit", "usage", "simulate", "debug"]
      }, {
        stage: Nk.AUTO_SWITCH,
        label: "Auto Switch",
        description: "auto_switch",
        detail: "Simulate the model auto-switch notice.",
        keywords: ["auto", "switch", "model", "limit", "usage", "simulate", "debug"]
      }, {
        stage: Nk.HARD_BLOCK,
        label: "Hard Block",
        description: "hard_block",
        detail: "Simulate the out-of-usage hard block.",
        keywords: ["hard", "block", "out", "usage", "limit", "simulate", "debug"]
      }, {
        stage: Nk.WEEKLY_LIMIT,
        label: "Weekly Limit",
        description: "weekly_limit",
        detail: "Simulate the unified SKU weekly usage-limit notice.",
        keywords: ["weekly", "limit", "usage", "simulate", "debug"]
      }];
    }
  });
import { c as Za_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as LPt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function d2C(t) {
  const e = Za_(9),
    {
      ctx: n,
      name: i,
      renderDetail: r
    } = t;
  let s;
  e[0] !== n ? (s = () => n.clearSearch(), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = () => n.close(), e[2] = n, e[3] = a) : a = e[3];
  const l = a;
  let c;
  return e[4] !== o || e[5] !== l || e[6] !== i || e[7] !== r ? (c = r({
    name: i,
    onClearSearch: o,
    onClose: l
  }), e[4] = o, e[5] = l, e[6] = i, e[7] = r, e[8] = c) : c = e[8], c;
}
function h2C(t) {
  const e = Za_(8),
    {
      ctx: n,
      spec: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i.detailId || e[2] !== i.renderDetail ? (r = a => n.push({
    id: i.detailId,
    placeholder: a,
    dimensions: ss_,
    render: l => LPt(d2C, {
      ctx: l,
      name: a,
      renderDetail: i.renderDetail
    })
  }), e[0] = n, e[1] = i.detailId, e[2] = i.renderDetail, e[3] = r) : r = e[3];
  const s = r;
  let o;
  return e[4] !== n.searchValue || e[5] !== s || e[6] !== i ? (o = i.renderList({
    searchValue: n.searchValue,
    onSelect: s
  }), e[4] = n.searchValue, e[5] = s, e[6] = i, e[7] = o) : o = e[7], o;
}
function Lvc(t) {
  return {
    id: t.id,
    placeholder: t.placeholder,
    render: e => LPt(h2C, {
      ctx: e,
      spec: t
    })
  };
}
function p2C() {
  return Lvc({
    id: "feature-flags",
    placeholder: "Search feature flags...",
    detailId: "flag-actions",
    renderList: ({
      searchValue: t,
      onSelect: e
    }) => LPt(UEC, {
      onSelectFlag: e,
      searchValue: t
    }),
    renderDetail: ({
      name: t,
      onClearSearch: e,
      onClose: n
    }) => LPt(KEC, {
      flag: t,
      onClearSearch: e,
      onClose: n
    })
  });
}
function m2C() {
  return Lvc({
    id: "dynamic-configs",
    placeholder: "Search dynamic configs...",
    detailId: "dynamic-config-actions",
    renderList: ({
      searchValue: t,
      onSelect: e
    }) => LPt(cEC, {
      onSelectConfig: e,
      searchValue: t
    }),
    renderDetail: ({
      name: t,
      onClearSearch: e,
      onClose: n
    }) => LPt(nEC, {
      configName: t,
      onClearSearch: e,
      onClose: n
    })
  });
}
function f2C() {
  return Lvc({
    id: "experiments",
    placeholder: "Search experiments...",
    detailId: "experiment-actions",
    renderList: ({
      searchValue: t,
      onSelect: e
    }) => LPt(EEC, {
      onSelectExperiment: e,
      searchValue: t
    }),
    renderDetail: ({
      name: t,
      onClearSearch: e,
      onClose: n
    }) => LPt(_EC, {
      experimentName: t,
      onClearSearch: e,
      onClose: n
    })
  });
}
var g2C = L({
  "palette-override-steps.react.js"() {
    "use strict";

    E(), EFs();
  }
});
import { c as Ovc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _4n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function v2C(t) {
  const e = Ovc(10),
    {
      ctx: n,
      slot: i,
      onPicked: r
    } = t;
  let s;
  e[0] !== n ? (s = () => n.push(Ja_()), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = () => n.close(), e[2] = n, e[3] = a) : a = e[3];
  let l;
  return e[4] !== n.searchValue || e[5] !== o || e[6] !== r || e[7] !== i || e[8] !== a ? (l = _4n(La_, {
    mode: "selection",
    onClose: a,
    onOpenManageThemes: o,
    onPicked: r,
    searchValue: n.searchValue,
    slot: i
  }), e[4] = n.searchValue, e[5] = o, e[6] = r, e[7] = i, e[8] = a, e[9] = l) : l = e[9], l;
}
function _2C(t, e) {
  return {
    id: "theme-selection",
    placeholder: `Select ${mvc(t)}...`,
    render: n => _4n(v2C, {
      ctx: n,
      onPicked: e,
      slot: t
    })
  };
}