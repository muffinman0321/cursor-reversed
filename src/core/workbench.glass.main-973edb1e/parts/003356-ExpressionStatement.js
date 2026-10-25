(t => {
  function e(p) {
    return typeof p.command == "string";
  }
  t.isMenuItem = e;
  function n(p, f) {
    return typeof p.command != "string" ? (f.error(D(12152, null, "command")), !1) : p.alt && typeof p.alt != "string" ? (f.error(D(12153, null, "alt")), !1) : p.when && typeof p.when != "string" ? (f.error(D(12154, null, "when")), !1) : p.group && typeof p.group != "string" ? (f.error(D(12155, null, "group")), !1) : !0;
  }
  t.isValidMenuItem = n;
  function i(p, f) {
    return typeof p.submenu != "string" ? (f.error(D(12156, null, "submenu")), !1) : p.when && typeof p.when != "string" ? (f.error(D(12157, null, "when")), !1) : p.group && typeof p.group != "string" ? (f.error(D(12158, null, "group")), !1) : !0;
  }
  t.isValidSubmenuItem = i;
  function r(p, f) {
    if (!Array.isArray(p)) return f.error(D(12159, null)), !1;
    for (const g of p) if (e(g)) {
      if (!n(g, f)) return !1;
    } else if (!i(g, f)) return !1;
    return !0;
  }
  t.isValidItems = r;
  function s(p, f) {
    return typeof p != "object" ? (f.error(D(12160, null)), !1) : typeof p.id != "string" ? (f.error(D(12161, null, "id")), !1) : typeof p.label != "string" ? (f.error(D(12162, null, "label")), !1) : !0;
  }
  t.isValidSubmenu = s;
  const o = {
      type: "object",
      required: ["command"],
      properties: {
        command: {
          description: D(12163, null),
          type: "string"
        },
        alt: {
          description: D(12164, null),
          type: "string"
        },
        when: {
          description: D(12165, null),
          type: "string"
        },
        group: {
          description: D(12166, null),
          type: "string"
        }
      }
    },
    a = {
      type: "object",
      required: ["submenu"],
      properties: {
        submenu: {
          description: D(12167, null),
          type: "string"
        },
        when: {
          description: D(12168, null),
          type: "string"
        },
        group: {
          description: D(12169, null),
          type: "string"
        }
      }
    },
    l = {
      type: "object",
      required: ["id", "label"],
      properties: {
        id: {
          description: D(12170, null),
          type: "string"
        },
        label: {
          description: D(12171, null),
          type: "string"
        },
        icon: {
          description: D(12172, null),
          anyOf: [{
            type: "string"
          }, {
            type: "object",
            properties: {
              light: {
                description: D(12173, null),
                type: "string"
              },
              dark: {
                description: D(12174, null),
                type: "string"
              }
            }
          }]
        }
      }
    };
  t.menusContribution = {
    description: D(12175, null),
    type: "object",
    properties: cei(Dkb, p => p.key, p => ({
      markdownDescription: p.proposed ? D(12176, null, p.proposed, p.description) : p.description,
      type: "array",
      items: p.supportsSubmenus === !1 ? o : {
        oneOf: [o, a]
      }
    })),
    additionalProperties: {
      description: "Submenu",
      type: "array",
      items: {
        oneOf: [o, a]
      }
    }
  }, t.submenusContribution = {
    description: D(12177, null),
    type: "array",
    items: l
  };
  function c(p, f) {
    return p ? lz(p.command) ? (f.error(D(12179, null, "command")), !1) : !d(p.title, f, "title") || p.shortTitle && !d(p.shortTitle, f, "shortTitle") ? !1 : p.enablement && typeof p.enablement != "string" ? (f.error(D(12180, null, "precondition")), !1) : !(p.category && !d(p.category, f, "category") || !u(p.icon, f)) : (f.error(D(12178, null)), !1);
  }
  t.isValidCommand = c;
  function u(p, f) {
    return typeof p > "u" || typeof p == "string" || typeof p.dark == "string" && typeof p.light == "string" ? !0 : (f.error(D(12181, null)), !1);
  }
  function d(p, f, g) {
    return typeof p > "u" ? (f.error(D(12182, null, g)), !1) : typeof p == "string" && lz(p) ? (f.error(D(12183, null, g)), !1) : typeof p != "string" && (lz(p.original) || lz(p.value)) ? (f.error(D(12184, null, `${g}.value`, `${g}.original`)), !1) : !0;
  }
  const h = {
    type: "object",
    required: ["command", "title"],
    properties: {
      command: {
        description: D(12185, null),
        type: "string"
      },
      title: {
        description: D(12186, null),
        type: "string"
      },
      shortTitle: {
        markdownDescription: D(12187, null),
        type: "string"
      },
      category: {
        description: D(12188, null),
        type: "string"
      },
      enablement: {
        description: D(12189, null),
        type: "string"
      },
      icon: {
        description: D(12190, null),
        anyOf: [{
          type: "string"
        }, {
          type: "object",
          properties: {
            light: {
              description: D(12191, null),
              type: "string"
            },
            dark: {
              description: D(12192, null),
              type: "string"
            }
          }
        }]
      }
    }
  };
  t.commandsContribution = {
    description: D(12193, null),
    oneOf: [h, {
      type: "array",
      items: h
    }]
  };
})(Opt || (Opt = {}));
var Nkb = new Pt(),
  Lkb = vI.registerExtensionPoint({
    extensionPoint: "commands",
    jsonSchema: Opt.commandsContribution,
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.command && e.push(`onCommand:${n.command}`);
    }
  });
Lkb.setHandler(t => {
  function e(n, i) {
    if (!Opt.isValidCommand(n, i.collector)) return;
    const {
      icon: r,
      enablement: s,
      category: o,
      title: a,
      shortTitle: l,
      command: c
    } = n;
    let u;
    r && (typeof r == "string" ? u = ni.fromString(r) ?? {
      dark: js(i.description.extensionLocation, r),
      light: js(i.description.extensionLocation, r)
    } : u = {
      dark: js(i.description.extensionLocation, r.dark),
      light: js(i.description.extensionLocation, r.light)
    });
    const d = Gi.getCommand(c);
    d && (d.source ? i.collector.info(D(12194, null, n.command, d.source.title, d.source.id)) : i.collector.info(D(12195, null, n.command))), Nkb.add(Gi.addCommand({
      id: c,
      title: a,
      source: {
        id: i.description.identifier.value,
        title: i.description.displayName ?? i.description.name
      },
      shortTitle: l,
      tooltip: a,
      category: o,
      precondition: ft.deserialize(s),
      icon: u
    }));
  }
  Nkb.clear();
  for (const n of t) {
    const {
      value: i
    } = n;
    if (Array.isArray(i)) for (const r of i) e(r, n);else e(i, n);
  }
});
var Zzi = new Map(),
  Okb = vI.registerExtensionPoint({
    extensionPoint: "submenus",
    jsonSchema: Opt.submenusContribution
  });
Okb.setHandler(t => {
  Zzi.clear();
  for (const e of t) {
    const {
      value: n,
      collector: i
    } = e;
    for (const [, r] of Object.entries(n)) {
      if (!Opt.isValidSubmenu(r, i)) continue;
      if (!r.id) {
        i.warn(D(12196, null, r.id));
        continue;
      }
      if (Zzi.has(r.id)) {
        i.info(D(12197, null, r.id));
        continue;
      }
      if (!r.label) {
        i.warn(D(12198, null, r.label));
        continue;
      }
      let s;
      r.icon && (typeof r.icon == "string" ? s = ni.fromString(r.icon) || {
        dark: js(e.description.extensionLocation, r.icon)
      } : s = {
        dark: js(e.description.extensionLocation, r.icon.dark),
        light: js(e.description.extensionLocation, r.icon.light)
      });
      const o = {
        id: Nt.for(`api:${r.id}`),
        label: r.label,
        icon: s
      };
      Zzi.set(r.id, o);
    }
  }
});
var BWE = new Map(Dkb.map(t => [t.key, t])),
  Fkb = new Pt(),
  tjc = new Map(),
  UWE = vI.registerExtensionPoint({
    extensionPoint: "menus",
    jsonSchema: Opt.menusContribution,
    deps: [Okb]
  });
UWE.setHandler(t => {
  Fkb.clear(), tjc.clear();
  for (const e of t) {
    const {
      value: n,
      collector: i
    } = e;
    for (const r of Object.entries(n)) {
      if (!Opt.isValidItems(r[1], i)) continue;
      let s = BWE.get(r[0]);
      if (!s) {
        const o = Zzi.get(r[0]);
        o && (s = {
          key: r[0],
          id: o.id,
          description: ""
        });
      }
      if (s) {
        if (s.proposed && !nlt(e.description, s.proposed)) {
          i.error(D(12199, null, r[0], s.proposed, e.description.identifier.value));
          continue;
        }
        for (const o of r[1]) {
          let a;
          if (Opt.isMenuItem(o)) {
            const l = Gi.getCommand(o.command),
              c = o.alt && Gi.getCommand(o.alt) || void 0;
            if (!l) {
              i.error(D(12200, null, o.command));
              continue;
            }
            o.alt && !c && i.warn(D(12201, null, o.alt)), o.command === o.alt && i.info(D(12202, null)), a = {
              command: l,
              alt: c,
              group: void 0,
              order: void 0,
              when: void 0
            };
          } else {
            if (s.supportsSubmenus === !1) {
              i.error(D(12203, null));
              continue;
            }
            const l = Zzi.get(o.submenu);
            if (!l) {
              i.error(D(12204, null, o.submenu));
              continue;
            }
            let c = tjc.get(s.id.id);
            if (c || (c = new Set(), tjc.set(s.id.id, c)), c.has(l.id.id)) {
              i.warn(D(12205, null, o.submenu, r[0]));
              continue;
            }
            c.add(l.id.id), a = {
              submenu: l.id,
              icon: l.icon,
              title: l.label,
              group: void 0,
              order: void 0,
              when: void 0
            };
          }
          if (o.group) {
            const l = o.group.lastIndexOf("@");
            l > 0 ? (a.group = o.group.substr(0, l), a.order = Number(o.group.substr(l + 1)) || void 0) : a.group = o.group;
          }
          if (s.id === Nt.ViewContainerTitle && !o.when?.includes("viewContainer == workbench.view.debug")) {
            i.error(D(12206, null, "`viewContainer/title`", "`viewContainer == workbench.view.debug`", '"when"'));
            continue;
          }
          a.when = ft.deserialize(o.when), Fkb.add(Gi.appendMenuItem(s.id, a));
        }
      }
    }
  }
});
var njc = class extends at {
  constructor(t) {
    super(), this._keybindingService = t, this.type = "table";
  }
  shouldRender(t) {
    return !!t.contributes?.commands;
  }
  render(t) {
    const n = (t.contributes?.commands || []).map(c => ({
        id: c.command,
        title: c.title,
        keybindings: [],
        menus: []
      })),
      i = cei(n, c => c.id),
      r = t.contributes?.menus || {},
      s = cei(n, c => c.id);
    if (r.commandPalette) for (const c of r.commandPalette) delete s[c.command];
    if (Object.keys(s).length) {
      r.commandPalette || (r.commandPalette = []);
      for (const c in s) r.commandPalette.push({
        command: c
      });
    }
    for (const c in r) for (const u of r[c]) if (u.when !== "false" && u.command) {
      let d = i[u.command];
      d ? d.menus.includes(c) || d.menus.push(c) : (d = {
        id: u.command,
        title: "",
        keybindings: [],
        menus: [c]
      }, i[d.id] = d, n.push(d));
    }
    if ((t.contributes?.keybindings ? Array.isArray(t.contributes.keybindings) ? t.contributes.keybindings : [t.contributes.keybindings] : []).forEach(c => {
      const u = this.resolveKeybinding(c);
      if (!u) return;
      let d = i[c.command];
      d ? d.keybindings.push(u) : (d = {
        id: c.command,
        title: "",
        keybindings: [u],
        menus: []
      }, i[d.id] = d, n.push(d));
    }), !n.length) return {
      data: {
        headers: [],
        rows: []
      },
      dispose: () => {}
    };
    const a = [D(12207, null), D(12208, null), D(12209, null), D(12210, null)],
      l = n.sort((c, u) => c.id.localeCompare(u.id)).map(c => [new zg().appendMarkdown(`\`${c.id}\``), typeof c.title == "string" ? c.title : c.title.value, c.keybindings, new zg().appendMarkdown(`${c.menus.sort((u, d) => u.localeCompare(d)).map(u => `\`${u}\``).join("&nbsp;")}`)]);
    return {
      data: {
        headers: a,
        rows: l
      },
      dispose: () => {}
    };
  }
  resolveKeybinding(t) {
    let e;
    switch (V_t) {
      case "win32":
        e = t.win;
        break;
      case "linux":
        e = t.linux;
        break;
      case "darwin":
        e = t.mac;
        break;
    }
    return this._keybindingService.resolveUserBinding(e ?? t.key)[0];
  }
};
njc = Ae([FWE(0, Nl)], njc), Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "commands",
  label: D(12211, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(njc)
}), E(), Lt(), sp(), To(), d5(), Jf(), hW(), E(), ur(), kt();
var Jzi = ".vscode",
  jKs = "settings",
  jWE = `${Jzi}/${jKs}.json`,
  $WE = "vscode://schemas/settings/default",
  HWE = "vscode://schemas/settings/user",
  WWE = "vscode://schemas/settings/profile",
  GWE = "vscode://schemas/settings/machine",
  Bkb = "vscode://schemas/settings/workspace",
  qWE = "vscode://schemas/settings/folder",
  zWE = "vscode://schemas/launch",
  eVi = "vscode://schemas/tasks",
  VWE = "vscode://schemas/mcp",
  msn = [1, 3],
  KWE = [2, 4, 5, 6, 7],
  Ukb = [4, 5, 6],
  YWE = [1, ...Ukb],
  ijc = [2, 3, 4, 5, 6, 7],
  tVi = [4, 5, 6, 7],
  rjc = [5, 6, 7],
  B1e = "tasks",
  C3t = "launch",
  aQe = "mcp",
  $Ks = Object.create(null);
$Ks[B1e] = `${Jzi}/${B1e}.json`, $Ks[C3t] = `${Jzi}/${C3t}.json`, $Ks[aQe] = `${Jzi}/${aQe}.json`;
var sjc = Object.create(null);
sjc[B1e] = `${B1e}.json`, sjc[aQe] = `${aQe}.json`;
var Fpt = fi,
  XWE = `{
	"version": "2.0.0",
	"tasks": []
}`,
  k8e = "workbench.settings.applyToAllProfiles";
Eo(), M0(), Ve(), US(), Rk(), cz();
var QWE = Ui.as(w8.JSONContribution),
  HKs = Ui.as(_p.Configuration),
  jkb = {
    type: "object",
    defaultSnippets: [{
      body: {
        title: "",
        properties: {}
      }
    }],
    properties: {
      title: {
        description: D(2867, null),
        type: "string"
      },
      order: {
        description: D(2868, null),
        type: "integer"
      },
      properties: {
        description: D(2869, null),
        type: "object",
        propertyNames: {
          pattern: "\\S+",
          patternErrorMessage: D(2870, null)
        },
        additionalProperties: {
          anyOf: [{
            title: D(2871, null),
            $ref: "http://json-schema.org/draft-07/schema#"
          }, {
            type: "object",
            properties: {
              scope: {
                type: "string",
                enum: ["application", "machine", "window", "resource", "language-overridable", "machine-overridable"],
                default: "window",
                enumDescriptions: [D(2872, null), D(2873, null), D(2874, null), D(2875, null), D(2876, null), D(2877, null)],
                markdownDescription: D(2878, null)
              },
              enumDescriptions: {
                type: "array",
                items: {
                  type: "string"
                },
                description: D(2879, null)
              },
              markdownEnumDescriptions: {
                type: "array",
                items: {
                  type: "string"
                },
                description: D(2880, null)
              },
              enumItemLabels: {
                type: "array",
                items: {
                  type: "string"
                },
                markdownDescription: D(2881, null, "`enum`")
              },
              markdownDescription: {
                type: "string",
                description: D(2882, null)
              },
              deprecationMessage: {
                type: "string",
                description: D(2883, null)
              },
              markdownDeprecationMessage: {
                type: "string",
                description: D(2884, null)
              },
              editPresentation: {
                type: "string",
                enum: ["singlelineText", "multilineText"],
                enumDescriptions: [D(2885, null), D(2886, null)],
                default: "singlelineText",
                description: D(2887, null)
              },
              order: {
                type: "integer",
                description: D(2888, null)
              },
              ignoreSync: {
                type: "boolean",
                description: D(2889, null)
              },
              tags: {
                type: "array",
                items: {
                  type: "string"
                },
                markdownDescription: D(2890, null)
              }
            }
          }]
        }
      }
    }
  },
  iIe,
  $kb = vI.registerExtensionPoint({
    extensionPoint: "configurationDefaults",
    jsonSchema: {
      $ref: O4o
    },
    canHandleResolver: !0
  });
$kb.setHandler((t, {
  added: e,
  removed: n
}) => {
  iIe && HKs.deltaConfiguration(iIe);
  const i = iIe = {};
  if (queueMicrotask(() => {
    iIe === i && (HKs.deltaConfiguration(iIe), iIe = void 0);
  }), n.length) {
    const r = n.map(s => ({
      overrides: Zh(s.value),
      source: {
        id: s.description.identifier.value,
        displayName: s.description.displayName
      }
    }));
    iIe.removedDefaults = r;
  }
  if (e.length) {
    const r = HKs.getConfigurationProperties(),
      s = [7, 4, 5, 6],
      o = e.map(a => {
        const l = Zh(a.value);
        for (const c of Object.keys(l)) {
          const u = r[c];
          if (u?.disallowConfigurationDefault) {
            a.collector.warn(D(2891, null, c)), delete l[c];
            continue;
          }
          if (!fz.test(c) && u?.scope && !s.includes(u.scope)) {
            a.collector.warn(D(2892, null, c)), delete l[c];
            continue;
          }
        }
        return {
          overrides: l,
          source: {
            id: a.description.identifier.value,
            displayName: a.description.displayName
          }
        };
      });
    iIe.addedDefaults = o;
  }
});
var ZWE = vI.registerExtensionPoint({
    extensionPoint: "configuration",
    deps: [$kb],
    jsonSchema: {
      description: D(2893, null),
      oneOf: [jkb, {
        type: "array",
        items: jkb
      }]
    },
    canHandleResolver: !0
  }),
  ojc = new D4();
ZWE.setHandler((t, {
  added: e,
  removed: n
}) => {
  if (iIe ??= {}, n.length) {
    const o = [];
    for (const a of n) o.push(...(ojc.get(a.description.identifier) || [])), ojc.delete(a.description.identifier);
    iIe.removedConfigurations = o;
  }
  const i = new Set();
  function r(o, a) {
    const l = Zh(o);
    return l.title && typeof l.title != "string" && a.collector.error(D(2894, null)), s(l, a), l.id = o.id || a.description.identifier.value, l.extensionInfo = {
      id: a.description.identifier.value,
      displayName: a.description.displayName
    }, l.restrictedProperties = a.description.capabilities?.untrustedWorkspaces?.supported === "limited" ? a.description.capabilities?.untrustedWorkspaces.restrictedConfigurations : void 0, l.title = l.title || a.description.displayName || a.description.identifier.value, l;
  }
  function s(o, a) {
    const l = o.properties,
      c = Qw.extensionConfigurationPolicy;
    if (l) {
      typeof l != "object" && (a.collector.error(D(2895, null)), o.properties = {});
      for (const d in l) {
        const h = l[d],
          p = PEd(d, h);
        if (p) {
          delete l[d], a.collector.warn(p);
          continue;
        }
        if (i.has(d)) {
          delete l[d], a.collector.warn(D(2896, null, d));
          continue;
        }
        if (!Sg(h)) {
          delete l[d], a.collector.error(D(2897, null, d));
          continue;
        }
        c?.[d] && (h.policy = c?.[d]), i.add(d), h.scope = h.scope ? DEd(h.scope.toString()) : 4;
      }
    }
    const u = o.allOf;
    if (u) {
      a.collector.error(D(2898, null));
      for (const d of u) s(d, a);
    }
  }
  if (e.length) {
    const o = [];
    for (const a of e) {
      const l = [],
        c = a.value;
      Array.isArray(c) ? c.forEach(u => l.push(r(u, a))) : l.push(r(c, a)), ojc.set(a.description.identifier, l), o.push(...l);
    }
    iIe.addedConfigurations = o;
  }
  HKs.deltaConfiguration(iIe), iIe = void 0;
}), QWE.registerSchema("vscode://schemas/workspaceConfig", {
  allowComments: !0,
  allowTrailingCommas: !0,
  default: {
    folders: [{
      path: ""
    }],
    settings: {}
  },
  required: ["folders"],
  properties: {
    folders: {
      minItems: 0,
      uniqueItems: !0,
      description: D(2899, null),
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            path: "$1"
          }
        }],
        oneOf: [{
          properties: {
            path: {
              type: "string",
              description: D(2900, null)
            },
            name: {
              type: "string",
              description: D(2901, null)
            }
          },
          required: ["path"]
        }, {
          properties: {
            uri: {
              type: "string",
              description: D(2902, null)
            },
            name: {
              type: "string",
              description: D(2903, null)
            }
          },
          required: ["uri"]
        }]
      }
    },
    settings: {
      type: "object",
      default: {},
      description: D(2904, null),
      $ref: Bkb
    },
    launch: {
      type: "object",
      default: {
        configurations: [],
        compounds: []
      },
      description: D(2905, null),
      $ref: zWE
    },
    tasks: {
      type: "object",
      default: {
        version: "2.0.0",
        tasks: []
      },
      description: D(2906, null),
      $ref: eVi
    },
    mcp: {
      type: "object",
      default: {
        inputs: [],
        servers: {
          "mcp-server-time": {
            command: "python",
            args: ["-m", "mcp_server_time", "--local-timezone=America/Los_Angeles"]
          }
        }
      },
      description: D(2907, null),
      $ref: VWE
    },
    extensions: {
      type: "object",
      default: {},
      description: D(2908, null),
      $ref: "vscode://schemas/extensions"
    },
    remoteAuthority: {
      type: "string",
      doNotSuggest: !0,
      description: D(2909, null)
    },
    transient: {
      type: "boolean",
      doNotSuggest: !0,
      description: D(2910, null)
    }
  },
  errorMessage: D(2911, null)
});
var JWE = class extends at {
  constructor() {
    super(...arguments), this.type = "table";
  }
  shouldRender(t) {
    return !!t.contributes?.configuration;
  }
  render(t) {
    const e = t.contributes?.configuration ? Array.isArray(t.contributes.configuration) ? t.contributes.configuration : [t.contributes.configuration] : [],
      n = MEd(e),
      i = n ? Object.keys(n) : [],
      r = [D(2912, null), D(2913, null), D(2914, null)],
      s = i.sort((o, a) => o.localeCompare(a)).map(o => [new zg().appendMarkdown(`\`${o}\``), n[o].markdownDescription ? new zg(n[o].markdownDescription, !1) : n[o].description ?? "", new zg().appendCodeblock("json", JSON.stringify(Dv(n[o].default) ? L4o(n[o].type) : n[o].default, null, 2))]);
    return {
      data: {
        headers: r,
        rows: s
      },
      dispose: () => {}
    };
  }
};
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "configuration",
  label: D(2915, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(JWE)
}), E(), Rr(), Da(), Lt(), Vi(), M0(), US(), kt(), To(), na(), E(), To(), mVf(), kt(), gu(), ss(), wg(), er(), jl(), wr(), E(), qn(), l2(), lO(), w0e(), E(), R_(), v0e(), qn(), voe(), iT(), lO(), pb(), qt(), Ve(), Lt(), wRe(), ybn();
var Hkb = class c_u extends at {
  constructor(e) {
    super(), this.expandedSize = void 0, this._headerVisible = !0, this._collapsible = !0, this._bodyRendered = !1, this.styles = {
      dropBackground: void 0,
      headerBackground: void 0,
      headerBorder: void 0,
      headerForeground: void 0,
      leftBorder: void 0
    }, this.animationTimer = void 0, this.headerDisposables = this._register(new Pt()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidChangeExpansionState = this._register(new Ze()), this.onDidChangeExpansionState = this._onDidChangeExpansionState.event, this.orthogonalSize = 0, this._expanded = typeof e.expanded > "u" ? !0 : !!e.expanded, this._orientation = typeof e.orientation > "u" ? 0 : e.orientation, this._ariaHeaderLabel = this.getAriaHeaderLabel(e.title), this._minimumBodySize = typeof e.minimumBodySize == "number" ? e.minimumBodySize : this._orientation === 1 ? 200 : 120, this._maximumBodySize = typeof e.maximumBodySize == "number" ? e.maximumBodySize : Number.POSITIVE_INFINITY, this.element = wi(".pane");
  }
  get ariaHeaderLabel() {
    return this._ariaHeaderLabel;
  }
  set ariaHeaderLabel(e) {
    this._ariaHeaderLabel = e, this.header?.setAttribute("aria-label", this.ariaHeaderLabel);
  }
  get draggableElement() {
    return this.header;
  }
  get dropTargetElement() {
    return this.element;
  }
  get dropBackground() {
    return this.styles.dropBackground;
  }
  get minimumBodySize() {
    return this._minimumBodySize;
  }
  set minimumBodySize(e) {
    this._minimumBodySize = e, this._onDidChange.fire(void 0);
  }
  get maximumBodySize() {
    return this._maximumBodySize;
  }
  set maximumBodySize(e) {
    this._maximumBodySize = e, this._onDidChange.fire(void 0);
  }
  get headerSize() {
    return this.headerVisible ? c_u.HEADER_SIZE : 0;
  }
  get minimumSize() {
    const e = this.headerSize,
      i = !this.headerVisible || this.isExpanded() ? this.minimumBodySize : 0;
    return e + i;
  }
  get maximumSize() {
    const e = this.headerSize,
      i = !this.headerVisible || this.isExpanded() ? this.maximumBodySize : 0;
    return e + i;
  }
  getAriaHeaderLabel(e) {
    return D(29, null, e);
  }
  isExpanded() {
    return this._expanded;
  }
  setExpanded(e) {
    return !e && !this.collapsible || this._expanded === !!e ? !1 : (this.element?.classList.toggle("expanded", e), this._expanded = !!e, this.updateHeader(), e ? (this._bodyRendered || (this.renderBody(this.body), this._bodyRendered = !0), typeof this.animationTimer == "number" && Qr(this.element).clearTimeout(this.animationTimer), gr(this.element, this.body)) : this.animationTimer = Qr(this.element).setTimeout(() => {
      this.body.remove();
    }, 200), this._onDidChangeExpansionState.fire(e), this._onDidChange.fire(e ? this.expandedSize : void 0), !0);
  }
  get headerVisible() {
    return this._headerVisible;
  }
  set headerVisible(e) {
    this._headerVisible !== !!e && (this._headerVisible = !!e, this.updateHeader(), this._onDidChange.fire(void 0));
  }
  get collapsible() {
    return this._collapsible;
  }
  set collapsible(e) {
    this._collapsible !== !!e && (this._collapsible = !!e, this.updateHeader());
  }
  get orientation() {
    return this._orientation;
  }
  set orientation(e) {
    this._orientation !== e && (this._orientation = e, this.element && (this.element.classList.toggle("horizontal", this.orientation === 1), this.element.classList.toggle("vertical", this.orientation === 0)), this.header && this.updateHeader());
  }
  render() {
    this.headerDisposables.clear(), this.element.classList.toggle("expanded", this.isExpanded()), this.element.classList.toggle("horizontal", this.orientation === 1), this.element.classList.toggle("vertical", this.orientation === 0), this.header = wi(".pane-header"), gr(this.element, this.header), this.header.setAttribute("tabindex", "0"), this.header.setAttribute("role", "button"), this.header.setAttribute("aria-label", this.ariaHeaderLabel), this.renderHeader(this.header);
    const e = U3(this.header);
    this.headerDisposables.add(e), this.headerDisposables.add(e.onDidFocus(() => this.header?.classList.add("focused"), null)), this.headerDisposables.add(e.onDidBlur(() => this.header?.classList.remove("focused"), null)), this.updateHeader();
    const n = this._register(new Pt()),
      i = this._register(new Yf(this.header, "keydown")),
      r = sn.map(i.event, o => new tv(o), n);
    this._register(sn.filter(r, o => o.keyCode === 3 || o.keyCode === 10, n)(() => this.setExpanded(!this.isExpanded()), null)), this._register(sn.filter(r, o => o.keyCode === 15, n)(() => this.setExpanded(!1), null)), this._register(sn.filter(r, o => o.keyCode === 17, n)(() => this.setExpanded(!0), null)), this._register(dM.addTarget(this.header));
    const s = this.header;
    [Mr.CLICK, m1.Tap].forEach(o => {
      this.headerDisposables.add(si(s, o, a => {
        a.defaultPrevented || this.setExpanded(!this.isExpanded());
      }));
    }), this.body = gr(this.element, wi(".pane-body")), !this._bodyRendered && this.isExpanded() && (this.renderBody(this.body), this._bodyRendered = !0), this.isExpanded() || this.body.remove();
  }
  layout(e) {
    const n = this.headerVisible ? c_u.HEADER_SIZE : 0,
      i = this._orientation === 0 ? this.orthogonalSize : e,
      r = this._orientation === 0 ? e - n : this.orthogonalSize - n;
    this.isExpanded() && (this.body.classList.toggle("wide", i >= 600), this.layoutBody(r, i), this.expandedSize = e);
  }
  style(e) {
    this.styles = e, this.header && this.updateHeader();
  }
  updateHeader() {
    if (!this.header) return;
    const e = !this.headerVisible || this.isExpanded();
    this.collapsible ? (this.header.setAttribute("tabindex", "0"), this.header.setAttribute("role", "button")) : (this.header.removeAttribute("tabindex"), this.header.removeAttribute("role")), this.header.style.lineHeight = `${this.headerSize}px`, this.header.classList.toggle("hidden", !this.headerVisible), this.header.classList.toggle("expanded", e), this.header.classList.toggle("not-collapsible", !this.collapsible), this.header.setAttribute("aria-expanded", String(e)), this.header.style.color = this.collapsible ? this.styles.headerForeground ?? "" : "", this.header.style.backgroundColor = (this.collapsible ? this.styles.headerBackground : "transparent") ?? "", this.header.style.borderTop = this.styles.headerBorder && this.orientation === 0 ? `1px solid ${this.styles.headerBorder}` : "", this.element.style.borderLeft = this.styles.leftBorder && this.orientation === 1 ? `1px solid ${this.styles.leftBorder}` : "";
  }
};
Hkb.HEADER_SIZE = 22;
var eGE = Hkb,
  Wkb = class Dmy extends at {
    constructor(e, n, i) {
      super(), this.pane = e, this.dnd = n, this.context = i, this.dragOverCounter = 0, this._onDidDrop = this._register(new Ze()), this.onDidDrop = this._onDidDrop.event, e.draggableElement.draggable = !0, this._register(si(e.draggableElement, "dragstart", r => this.onDragStart(r))), this._register(si(e.dropTargetElement, "dragenter", r => this.onDragEnter(r))), this._register(si(e.dropTargetElement, "dragleave", r => this.onDragLeave(r))), this._register(si(e.dropTargetElement, "dragend", r => this.onDragEnd(r))), this._register(si(e.dropTargetElement, "drop", r => this.onDrop(r)));
    }
    onDragStart(e) {
      if (!this.dnd.canDrag(this.pane) || !e.dataTransfer) {
        e.preventDefault(), e.stopPropagation();
        return;
      }
      const n = this.pane.draggableElement?.textContent || "";
      e.dataTransfer.effectAllowed = "move", I8 && e.dataTransfer?.setData(dF.TEXT, n), bbn(e, this.pane.element, n), this.context.draggable = this;
    }
    onDragEnter(e) {
      !this.context.draggable || this.context.draggable === this || this.dnd.canDrop(this.context.draggable.pane, this.pane) && (this.dragOverCounter++, this.render());
    }
    onDragLeave(e) {
      !this.context.draggable || this.context.draggable === this || this.dnd.canDrop(this.context.draggable.pane, this.pane) && (this.dragOverCounter--, this.dragOverCounter === 0 && this.render());
    }
    onDragEnd(e) {
      this.context.draggable && (this.dragOverCounter = 0, this.render(), this.context.draggable = null);
    }
    onDrop(e) {
      this.context.draggable && (Md.stop(e), this.dragOverCounter = 0, this.render(), this.dnd.canDrop(this.context.draggable.pane, this.pane) && this.context.draggable !== this && this._onDidDrop.fire({
        from: this.context.draggable.pane,
        to: this.pane
      }), this.context.draggable = null);
    }
    render() {
      let e = null;
      this.dragOverCounter > 0 && (e = this.pane.dropBackground ?? Dmy.DefaultDragOverBackgroundColor.toString()), this.pane.dropTargetElement.style.backgroundColor = e || "";
    }
  };
Wkb.DefaultDragOverBackgroundColor = new hs(new ca(128, 128, 128, .5));