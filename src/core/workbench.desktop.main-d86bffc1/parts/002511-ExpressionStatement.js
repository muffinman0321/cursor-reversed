(e => {
  function t(g) {
    return typeof g.command == "string";
  }
  e.isMenuItem = t;
  function n(g, f) {
    return typeof g.command != "string" ? (f.error(k(12152, null, "command")), !1) : g.alt && typeof g.alt != "string" ? (f.error(k(12153, null, "alt")), !1) : g.when && typeof g.when != "string" ? (f.error(k(12154, null, "when")), !1) : g.group && typeof g.group != "string" ? (f.error(k(12155, null, "group")), !1) : !0;
  }
  e.isValidMenuItem = n;
  function i(g, f) {
    return typeof g.submenu != "string" ? (f.error(k(12156, null, "submenu")), !1) : g.when && typeof g.when != "string" ? (f.error(k(12157, null, "when")), !1) : g.group && typeof g.group != "string" ? (f.error(k(12158, null, "group")), !1) : !0;
  }
  e.isValidSubmenuItem = i;
  function r(g, f) {
    if (!Array.isArray(g)) return f.error(k(12159, null)), !1;
    for (const v of g) if (t(v)) {
      if (!n(v, f)) return !1;
    } else if (!i(v, f)) return !1;
    return !0;
  }
  e.isValidItems = r;
  function s(g, f) {
    return typeof g != "object" ? (f.error(k(12160, null)), !1) : typeof g.id != "string" ? (f.error(k(12161, null, "id")), !1) : typeof g.label != "string" ? (f.error(k(12162, null, "label")), !1) : !0;
  }
  e.isValidSubmenu = s;
  const o = {
      type: "object",
      required: ["command"],
      properties: {
        command: {
          description: k(12163, null),
          type: "string"
        },
        alt: {
          description: k(12164, null),
          type: "string"
        },
        when: {
          description: k(12165, null),
          type: "string"
        },
        group: {
          description: k(12166, null),
          type: "string"
        }
      }
    },
    a = {
      type: "object",
      required: ["submenu"],
      properties: {
        submenu: {
          description: k(12167, null),
          type: "string"
        },
        when: {
          description: k(12168, null),
          type: "string"
        },
        group: {
          description: k(12169, null),
          type: "string"
        }
      }
    },
    c = {
      type: "object",
      required: ["id", "label"],
      properties: {
        id: {
          description: k(12170, null),
          type: "string"
        },
        label: {
          description: k(12171, null),
          type: "string"
        },
        icon: {
          description: k(12172, null),
          anyOf: [{
            type: "string"
          }, {
            type: "object",
            properties: {
              light: {
                description: k(12173, null),
                type: "string"
              },
              dark: {
                description: k(12174, null),
                type: "string"
              }
            }
          }]
        }
      }
    };
  e.menusContribution = {
    description: k(12175, null),
    type: "object",
    properties: Nvn(GVp, g => g.key, g => ({
      markdownDescription: g.proposed ? k(12176, null, g.proposed, g.description) : g.description,
      type: "array",
      items: g.supportsSubmenus === !1 ? o : {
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
  }, e.submenusContribution = {
    description: k(12177, null),
    type: "array",
    items: c
  };
  function l(g, f) {
    return g ? S5(g.command) ? (f.error(k(12179, null, "command")), !1) : !h(g.title, f, "title") || g.shortTitle && !h(g.shortTitle, f, "shortTitle") ? !1 : g.enablement && typeof g.enablement != "string" ? (f.error(k(12180, null, "precondition")), !1) : !(g.category && !h(g.category, f, "category") || !u(g.icon, f)) : (f.error(k(12178, null)), !1);
  }
  e.isValidCommand = l;
  function u(g, f) {
    return typeof g > "u" || typeof g == "string" || typeof g.dark == "string" && typeof g.light == "string" ? !0 : (f.error(k(12181, null)), !1);
  }
  function h(g, f, v) {
    return typeof g > "u" ? (f.error(k(12182, null, v)), !1) : typeof g == "string" && S5(g) ? (f.error(k(12183, null, v)), !1) : typeof g != "string" && (S5(g.original) || S5(g.value)) ? (f.error(k(12184, null, `${v}.value`, `${v}.original`)), !1) : !0;
  }
  const p = {
    type: "object",
    required: ["command", "title"],
    properties: {
      command: {
        description: k(12185, null),
        type: "string"
      },
      title: {
        description: k(12186, null),
        type: "string"
      },
      shortTitle: {
        markdownDescription: k(12187, null),
        type: "string"
      },
      category: {
        description: k(12188, null),
        type: "string"
      },
      enablement: {
        description: k(12189, null),
        type: "string"
      },
      icon: {
        description: k(12190, null),
        anyOf: [{
          type: "string"
        }, {
          type: "object",
          properties: {
            light: {
              description: k(12191, null),
              type: "string"
            },
            dark: {
              description: k(12192, null),
              type: "string"
            }
          }
        }]
      }
    }
  };
  e.commandsContribution = {
    description: k(12193, null),
    oneOf: [p, {
      type: "array",
      items: p
    }]
  };
})(EWe || (EWe = {}));
var jVp = new We(),
  VVp = Iw.registerExtensionPoint({
    extensionPoint: "commands",
    jsonSchema: EWe.commandsContribution,
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.command && t.push(`onCommand:${n.command}`);
    }
  });
VVp.setHandler(e => {
  function t(n, i) {
    if (!EWe.isValidCommand(n, i.collector)) return;
    const {
      icon: r,
      enablement: s,
      category: o,
      title: a,
      shortTitle: c,
      command: l
    } = n;
    let u;
    r && (typeof r == "string" ? u = Ft.fromString(r) ?? {
      dark: Zr(i.description.extensionLocation, r),
      light: Zr(i.description.extensionLocation, r)
    } : u = {
      dark: Zr(i.description.extensionLocation, r.dark),
      light: Zr(i.description.extensionLocation, r.light)
    });
    const h = Fn.getCommand(l);
    h && (h.source ? i.collector.info(k(12194, null, n.command, h.source.title, h.source.id)) : i.collector.info(k(12195, null, n.command))), jVp.add(Fn.addCommand({
      id: l,
      title: a,
      source: {
        id: i.description.identifier.value,
        title: i.description.displayName ?? i.description.name
      },
      shortTitle: c,
      tooltip: a,
      category: o,
      precondition: he.deserialize(s),
      icon: u
    }));
  }
  jVp.clear();
  for (const n of e) {
    const {
      value: i
    } = n;
    if (Array.isArray(i)) for (const r of i) t(r, n);else t(i, n);
  }
});
var JGn = new Map(),
  qVp = Iw.registerExtensionPoint({
    extensionPoint: "submenus",
    jsonSchema: EWe.submenusContribution
  });
qVp.setHandler(e => {
  JGn.clear();
  for (const t of e) {
    const {
      value: n,
      collector: i
    } = t;
    for (const [, r] of Object.entries(n)) {
      if (!EWe.isValidSubmenu(r, i)) continue;
      if (!r.id) {
        i.warn(k(12196, null, r.id));
        continue;
      }
      if (JGn.has(r.id)) {
        i.info(k(12197, null, r.id));
        continue;
      }
      if (!r.label) {
        i.warn(k(12198, null, r.label));
        continue;
      }
      let s;
      r.icon && (typeof r.icon == "string" ? s = Ft.fromString(r.icon) || {
        dark: Zr(t.description.extensionLocation, r.icon)
      } : s = {
        dark: Zr(t.description.extensionLocation, r.icon.dark),
        light: Zr(t.description.extensionLocation, r.icon.light)
      });
      const o = {
        id: Le.for(`api:${r.id}`),
        label: r.label,
        icon: s
      };
      JGn.set(r.id, o);
    }
  }
});
var LDy = new Map(GVp.map(e => [e.key, e])),
  zVp = new We(),
  Xna = new Map(),
  NDy = Iw.registerExtensionPoint({
    extensionPoint: "menus",
    jsonSchema: EWe.menusContribution,
    deps: [qVp]
  });
NDy.setHandler(e => {
  zVp.clear(), Xna.clear();
  for (const t of e) {
    const {
      value: n,
      collector: i
    } = t;
    for (const r of Object.entries(n)) {
      if (!EWe.isValidItems(r[1], i)) continue;
      let s = LDy.get(r[0]);
      if (!s) {
        const o = JGn.get(r[0]);
        o && (s = {
          key: r[0],
          id: o.id,
          description: ""
        });
      }
      if (s) {
        if (s.proposed && !MNe(t.description, s.proposed)) {
          i.error(k(12199, null, r[0], s.proposed, t.description.identifier.value));
          continue;
        }
        for (const o of r[1]) {
          let a;
          if (EWe.isMenuItem(o)) {
            const c = Fn.getCommand(o.command),
              l = o.alt && Fn.getCommand(o.alt) || void 0;
            if (!c) {
              i.error(k(12200, null, o.command));
              continue;
            }
            o.alt && !l && i.warn(k(12201, null, o.alt)), o.command === o.alt && i.info(k(12202, null)), a = {
              command: c,
              alt: l,
              group: void 0,
              order: void 0,
              when: void 0
            };
          } else {
            if (s.supportsSubmenus === !1) {
              i.error(k(12203, null));
              continue;
            }
            const c = JGn.get(o.submenu);
            if (!c) {
              i.error(k(12204, null, o.submenu));
              continue;
            }
            let l = Xna.get(s.id.id);
            if (l || (l = new Set(), Xna.set(s.id.id, l)), l.has(c.id.id)) {
              i.warn(k(12205, null, o.submenu, r[0]));
              continue;
            }
            l.add(c.id.id), a = {
              submenu: c.id,
              icon: c.icon,
              title: c.label,
              group: void 0,
              order: void 0,
              when: void 0
            };
          }
          if (o.group) {
            const c = o.group.lastIndexOf("@");
            c > 0 ? (a.group = o.group.substr(0, c), a.order = Number(o.group.substr(c + 1)) || void 0) : a.group = o.group;
          }
          if (s.id === Le.ViewContainerTitle && !o.when?.includes("viewContainer == workbench.view.debug")) {
            i.error(k(12206, null, "`viewContainer/title`", "`viewContainer == workbench.view.debug`", '"when"'));
            continue;
          }
          a.when = he.deserialize(o.when), zVp.add(Fn.appendMenuItem(s.id, a));
        }
      }
    }
  }
});
var Zna = class extends Ee {
  constructor(e) {
    super(), this._keybindingService = e, this.type = "table";
  }
  shouldRender(e) {
    return !!e.contributes?.commands;
  }
  render(e) {
    const n = (e.contributes?.commands || []).map(l => ({
        id: l.command,
        title: l.title,
        keybindings: [],
        menus: []
      })),
      i = Nvn(n, l => l.id),
      r = e.contributes?.menus || {},
      s = Nvn(n, l => l.id);
    if (r.commandPalette) for (const l of r.commandPalette) delete s[l.command];
    if (Object.keys(s).length) {
      r.commandPalette || (r.commandPalette = []);
      for (const l in s) r.commandPalette.push({
        command: l
      });
    }
    for (const l in r) for (const u of r[l]) if (u.when !== "false" && u.command) {
      let h = i[u.command];
      h ? h.menus.includes(l) || h.menus.push(l) : (h = {
        id: u.command,
        title: "",
        keybindings: [],
        menus: [l]
      }, i[h.id] = h, n.push(h));
    }
    if ((e.contributes?.keybindings ? Array.isArray(e.contributes.keybindings) ? e.contributes.keybindings : [e.contributes.keybindings] : []).forEach(l => {
      const u = this.resolveKeybinding(l);
      if (!u) return;
      let h = i[l.command];
      h ? h.keybindings.push(u) : (h = {
        id: l.command,
        title: "",
        keybindings: [u],
        menus: []
      }, i[h.id] = h, n.push(h));
    }), !n.length) return {
      data: {
        headers: [],
        rows: []
      },
      dispose: () => {}
    };
    const a = [k(12207, null), k(12208, null), k(12209, null), k(12210, null)],
      c = n.sort((l, u) => l.id.localeCompare(u.id)).map(l => [new Lc().appendMarkdown(`\`${l.id}\``), typeof l.title == "string" ? l.title : l.title.value, l.keybindings, new Lc().appendMarkdown(`${l.menus.sort((u, h) => u.localeCompare(h)).map(u => `\`${u}\``).join("&nbsp;")}`)]);
    return {
      data: {
        headers: a,
        rows: c
      },
      dispose: () => {}
    };
  }
  resolveKeybinding(e) {
    let t;
    switch (BKe) {
      case "win32":
        t = e.win;
        break;
      case "linux":
        t = e.linux;
        break;
      case "darwin":
        t = e.mac;
        break;
    }
    return this._keybindingService.resolveUserBinding(t ?? e.key)[0];
  }
};
Zna = re([PDy(0, Yr)], Zna), yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "commands",
  label: k(12211, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(Zna)
}), I(), ut(), bu(), pr(), _h(), F3(), I(), Sn(), nt();
var ejn = ".vscode",
  Oyr = "settings",
  ODy = `${ejn}/${Oyr}.json`,
  FDy = "vscode://schemas/settings/default",
  BDy = "vscode://schemas/settings/user",
  UDy = "vscode://schemas/settings/profile",
  $Dy = "vscode://schemas/settings/machine",
  KVp = "vscode://schemas/settings/workspace",
  HDy = "vscode://schemas/settings/folder",
  QJt = "vscode://schemas/launch",
  tjn = "vscode://schemas/tasks",
  WDy = "vscode://schemas/mcp",
  NIe = [1, 3],
  GDy = [2, 4, 5, 6, 7],
  YVp = [4, 5, 6],
  XVp = [1, ...YVp],
  Fyr = [2, 3, 4, 5, 6, 7],
  JJt = [4, 5, 6, 7],
  Byr = [5, 6, 7],
  Qae = "tasks",
  Vot = "launch",
  kOe = "mcp",
  Uyr = Object.create(null);
Uyr[Qae] = `${ejn}/${Qae}.json`, Uyr[Vot] = `${ejn}/${Vot}.json`, Uyr[kOe] = `${ejn}/${kOe}.json`;
var Qna = Object.create(null);
Qna[Qae] = `${Qae}.json`, Qna[kOe] = `${kOe}.json`;
var Une = qt,
  jDy = `{
	"version": "2.0.0",
	"tasks": []
}`,
  Gz = "workbench.settings.applyToAllProfiles";
Ir(), V_(), we(), wm(), kg(), OW();
var VDy = yn.as(p2.JSONContribution),
  $yr = yn.as(gu.Configuration),
  ZVp = {
    type: "object",
    defaultSnippets: [{
      body: {
        title: "",
        properties: {}
      }
    }],
    properties: {
      title: {
        description: k(2867, null),
        type: "string"
      },
      order: {
        description: k(2868, null),
        type: "integer"
      },
      properties: {
        description: k(2869, null),
        type: "object",
        propertyNames: {
          pattern: "\\S+",
          patternErrorMessage: k(2870, null)
        },
        additionalProperties: {
          anyOf: [{
            title: k(2871, null),
            $ref: "http://json-schema.org/draft-07/schema#"
          }, {
            type: "object",
            properties: {
              scope: {
                type: "string",
                enum: ["application", "machine", "window", "resource", "language-overridable", "machine-overridable"],
                default: "window",
                enumDescriptions: [k(2872, null), k(2873, null), k(2874, null), k(2875, null), k(2876, null), k(2877, null)],
                markdownDescription: k(2878, null)
              },
              enumDescriptions: {
                type: "array",
                items: {
                  type: "string"
                },
                description: k(2879, null)
              },
              markdownEnumDescriptions: {
                type: "array",
                items: {
                  type: "string"
                },
                description: k(2880, null)
              },
              enumItemLabels: {
                type: "array",
                items: {
                  type: "string"
                },
                markdownDescription: k(2881, null, "`enum`")
              },
              markdownDescription: {
                type: "string",
                description: k(2882, null)
              },
              deprecationMessage: {
                type: "string",
                description: k(2883, null)
              },
              markdownDeprecationMessage: {
                type: "string",
                description: k(2884, null)
              },
              editPresentation: {
                type: "string",
                enum: ["singlelineText", "multilineText"],
                enumDescriptions: [k(2885, null), k(2886, null)],
                default: "singlelineText",
                description: k(2887, null)
              },
              order: {
                type: "integer",
                description: k(2888, null)
              },
              ignoreSync: {
                type: "boolean",
                description: k(2889, null)
              },
              tags: {
                type: "array",
                items: {
                  type: "string"
                },
                markdownDescription: k(2890, null)
              }
            }
          }]
        }
      }
    }
  },
  rme,
  QVp = Iw.registerExtensionPoint({
    extensionPoint: "configurationDefaults",
    jsonSchema: {
      $ref: pss
    },
    canHandleResolver: !0
  });
QVp.setHandler((e, {
  added: t,
  removed: n
}) => {
  rme && $yr.deltaConfiguration(rme);
  const i = rme = {};
  if (queueMicrotask(() => {
    rme === i && ($yr.deltaConfiguration(rme), rme = void 0);
  }), n.length) {
    const r = n.map(s => ({
      overrides: lu(s.value),
      source: {
        id: s.description.identifier.value,
        displayName: s.description.displayName
      }
    }));
    rme.removedDefaults = r;
  }
  if (t.length) {
    const r = $yr.getConfigurationProperties(),
      s = [7, 4, 5, 6],
      o = t.map(a => {
        const c = lu(a.value);
        for (const l of Object.keys(c)) {
          const u = r[l];
          if (u?.disallowConfigurationDefault) {
            a.collector.warn(k(2891, null, l)), delete c[l];
            continue;
          }
          if (!IU.test(l) && u?.scope && !s.includes(u.scope)) {
            a.collector.warn(k(2892, null, l)), delete c[l];
            continue;
          }
        }
        return {
          overrides: c,
          source: {
            id: a.description.identifier.value,
            displayName: a.description.displayName
          }
        };
      });
    rme.addedDefaults = o;
  }
});
var qDy = Iw.registerExtensionPoint({
    extensionPoint: "configuration",
    deps: [QVp],
    jsonSchema: {
      description: k(2893, null),
      oneOf: [ZVp, {
        type: "array",
        items: ZVp
      }]
    },
    canHandleResolver: !0
  }),
  Jna = new CN();
qDy.setHandler((e, {
  added: t,
  removed: n
}) => {
  if (rme ??= {}, n.length) {
    const o = [];
    for (const a of n) o.push(...(Jna.get(a.description.identifier) || [])), Jna.delete(a.description.identifier);
    rme.removedConfigurations = o;
  }
  const i = new Set();
  function r(o, a) {
    const c = lu(o);
    return c.title && typeof c.title != "string" && a.collector.error(k(2894, null)), s(c, a), c.id = o.id || a.description.identifier.value, c.extensionInfo = {
      id: a.description.identifier.value,
      displayName: a.description.displayName
    }, c.restrictedProperties = a.description.capabilities?.untrustedWorkspaces?.supported === "limited" ? a.description.capabilities?.untrustedWorkspaces.restrictedConfigurations : void 0, c.title = c.title || a.description.displayName || a.description.identifier.value, c;
  }
  function s(o, a) {
    const c = o.properties,
      l = sw.extensionConfigurationPolicy;
    if (c) {
      typeof c != "object" && (a.collector.error(k(2895, null)), o.properties = {});
      for (const h in c) {
        const p = c[h],
          g = BHc(h, p);
        if (g) {
          delete c[h], a.collector.warn(g);
          continue;
        }
        if (i.has(h)) {
          delete c[h], a.collector.warn(k(2896, null, h));
          continue;
        }
        if (!up(p)) {
          delete c[h], a.collector.error(k(2897, null, h));
          continue;
        }
        l?.[h] && (p.policy = l?.[h]), i.add(h), p.scope = p.scope ? $Hc(p.scope.toString()) : 4;
      }
    }
    const u = o.allOf;
    if (u) {
      a.collector.error(k(2898, null));
      for (const h of u) s(h, a);
    }
  }
  if (t.length) {
    const o = [];
    for (const a of t) {
      const c = [],
        l = a.value;
      Array.isArray(l) ? l.forEach(u => c.push(r(u, a))) : c.push(r(l, a)), Jna.set(a.description.identifier, c), o.push(...c);
    }
    rme.addedConfigurations = o;
  }
  $yr.deltaConfiguration(rme), rme = void 0;
}), VDy.registerSchema("vscode://schemas/workspaceConfig", {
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
      description: k(2899, null),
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
              description: k(2900, null)
            },
            name: {
              type: "string",
              description: k(2901, null)
            }
          },
          required: ["path"]
        }, {
          properties: {
            uri: {
              type: "string",
              description: k(2902, null)
            },
            name: {
              type: "string",
              description: k(2903, null)
            }
          },
          required: ["uri"]
        }]
      }
    },
    settings: {
      type: "object",
      default: {},
      description: k(2904, null),
      $ref: KVp
    },
    launch: {
      type: "object",
      default: {
        configurations: [],
        compounds: []
      },
      description: k(2905, null),
      $ref: QJt
    },
    tasks: {
      type: "object",
      default: {
        version: "2.0.0",
        tasks: []
      },
      description: k(2906, null),
      $ref: tjn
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
      description: k(2907, null),
      $ref: WDy
    },
    extensions: {
      type: "object",
      default: {},
      description: k(2908, null),
      $ref: "vscode://schemas/extensions"
    },
    remoteAuthority: {
      type: "string",
      doNotSuggest: !0,
      description: k(2909, null)
    },
    transient: {
      type: "boolean",
      doNotSuggest: !0,
      description: k(2910, null)
    }
  },
  errorMessage: k(2911, null)
});
var zDy = class extends Ee {
  constructor() {
    super(...arguments), this.type = "table";
  }
  shouldRender(e) {
    return !!e.contributes?.configuration;
  }
  render(e) {
    const t = e.contributes?.configuration ? Array.isArray(e.contributes.configuration) ? e.contributes.configuration : [e.contributes.configuration] : [],
      n = UHc(t),
      i = n ? Object.keys(n) : [],
      r = [k(2912, null), k(2913, null), k(2914, null)],
      s = i.sort((o, a) => o.localeCompare(a)).map(o => [new Lc().appendMarkdown(`\`${o}\``), n[o].markdownDescription ? new Lc(n[o].markdownDescription, !1) : n[o].description ?? "", new Lc().appendCodeblock("json", JSON.stringify(dm(n[o].default) ? dss(n[o].type) : n[o].default, null, 2))]);
    return {
      data: {
        headers: r,
        rows: s
      },
      dispose: () => {}
    };
  }
};
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "configuration",
  label: k(2915, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(zDy)
}), I(), Ui(), Ls(), ut(), dn(), V_(), wm(), nt(), pr(), Ar(), I(), pr(), aJh(), nt(), zo(), ni(), ka(), Vn(), us(), di(), I(), Jt(), ow(), xI(), UY(), I(), e_(), BY(), Jt(), f$(), jg(), xI(), Tm(), Ct(), we(), ut(), I$(), Kft();
var JVp = class v8a extends Ee {
  constructor(t) {
    super(), this.expandedSize = void 0, this._headerVisible = !0, this._collapsible = !0, this._bodyRendered = !1, this.styles = {
      dropBackground: void 0,
      headerBackground: void 0,
      headerBorder: void 0,
      headerForeground: void 0,
      leftBorder: void 0
    }, this.animationTimer = void 0, this.headerDisposables = this._register(new We()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onDidChangeExpansionState = this._register(new be()), this.onDidChangeExpansionState = this._onDidChangeExpansionState.event, this.orthogonalSize = 0, this._expanded = typeof t.expanded > "u" ? !0 : !!t.expanded, this._orientation = typeof t.orientation > "u" ? 0 : t.orientation, this._ariaHeaderLabel = this.getAriaHeaderLabel(t.title), this._minimumBodySize = typeof t.minimumBodySize == "number" ? t.minimumBodySize : this._orientation === 1 ? 200 : 120, this._maximumBodySize = typeof t.maximumBodySize == "number" ? t.maximumBodySize : Number.POSITIVE_INFINITY, this.element = ze(".pane");
  }
  get ariaHeaderLabel() {
    return this._ariaHeaderLabel;
  }
  set ariaHeaderLabel(t) {
    this._ariaHeaderLabel = t, this.header?.setAttribute("aria-label", this.ariaHeaderLabel);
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
  set minimumBodySize(t) {
    this._minimumBodySize = t, this._onDidChange.fire(void 0);
  }
  get maximumBodySize() {
    return this._maximumBodySize;
  }
  set maximumBodySize(t) {
    this._maximumBodySize = t, this._onDidChange.fire(void 0);
  }
  get headerSize() {
    return this.headerVisible ? v8a.HEADER_SIZE : 0;
  }
  get minimumSize() {
    const t = this.headerSize,
      i = !this.headerVisible || this.isExpanded() ? this.minimumBodySize : 0;
    return t + i;
  }
  get maximumSize() {
    const t = this.headerSize,
      i = !this.headerVisible || this.isExpanded() ? this.maximumBodySize : 0;
    return t + i;
  }
  getAriaHeaderLabel(t) {
    return k(29, null, t);
  }
  isExpanded() {
    return this._expanded;
  }
  setExpanded(t) {
    return !t && !this.collapsible || this._expanded === !!t ? !1 : (this.element?.classList.toggle("expanded", t), this._expanded = !!t, this.updateHeader(), t ? (this._bodyRendered || (this.renderBody(this.body), this._bodyRendered = !0), typeof this.animationTimer == "number" && Ii(this.element).clearTimeout(this.animationTimer), Ze(this.element, this.body)) : this.animationTimer = Ii(this.element).setTimeout(() => {
      this.body.remove();
    }, 200), this._onDidChangeExpansionState.fire(t), this._onDidChange.fire(t ? this.expandedSize : void 0), !0);
  }
  get headerVisible() {
    return this._headerVisible;
  }
  set headerVisible(t) {
    this._headerVisible !== !!t && (this._headerVisible = !!t, this.updateHeader(), this._onDidChange.fire(void 0));
  }
  get collapsible() {
    return this._collapsible;
  }
  set collapsible(t) {
    this._collapsible !== !!t && (this._collapsible = !!t, this.updateHeader());
  }
  get orientation() {
    return this._orientation;
  }
  set orientation(t) {
    this._orientation !== t && (this._orientation = t, this.element && (this.element.classList.toggle("horizontal", this.orientation === 1), this.element.classList.toggle("vertical", this.orientation === 0)), this.header && this.updateHeader());
  }
  render() {
    this.headerDisposables.clear(), this.element.classList.toggle("expanded", this.isExpanded()), this.element.classList.toggle("horizontal", this.orientation === 1), this.element.classList.toggle("vertical", this.orientation === 0), this.header = ze(".pane-header"), Ze(this.element, this.header), this.header.setAttribute("tabindex", "0"), this.header.setAttribute("role", "button"), this.header.setAttribute("aria-label", this.ariaHeaderLabel), this.renderHeader(this.header);
    const t = uw(this.header);
    this.headerDisposables.add(t), this.headerDisposables.add(t.onDidFocus(() => this.header?.classList.add("focused"), null)), this.headerDisposables.add(t.onDidBlur(() => this.header?.classList.remove("focused"), null)), this.updateHeader();
    const n = this._register(new We()),
      i = this._register(new _p(this.header, "keydown")),
      r = It.map(i.event, o => new Cu(o), n);
    this._register(It.filter(r, o => o.keyCode === 3 || o.keyCode === 10, n)(() => this.setExpanded(!this.isExpanded()), null)), this._register(It.filter(r, o => o.keyCode === 15, n)(() => this.setExpanded(!1), null)), this._register(It.filter(r, o => o.keyCode === 17, n)(() => this.setExpanded(!0), null)), this._register(ZT.addTarget(this.header));
    const s = this.header;
    [On.CLICK, sv.Tap].forEach(o => {
      this.headerDisposables.add(Yt(s, o, a => {
        a.defaultPrevented || this.setExpanded(!this.isExpanded());
      }));
    }), this.body = Ze(this.element, ze(".pane-body")), !this._bodyRendered && this.isExpanded() && (this.renderBody(this.body), this._bodyRendered = !0), this.isExpanded() || this.body.remove();
  }
  layout(t) {
    const n = this.headerVisible ? v8a.HEADER_SIZE : 0,
      i = this._orientation === 0 ? this.orthogonalSize : t,
      r = this._orientation === 0 ? t - n : this.orthogonalSize - n;
    this.isExpanded() && (this.body.classList.toggle("wide", i >= 600), this.layoutBody(r, i), this.expandedSize = t);
  }
  style(t) {
    this.styles = t, this.header && this.updateHeader();
  }
  updateHeader() {
    if (!this.header) return;
    const t = !this.headerVisible || this.isExpanded();
    this.collapsible ? (this.header.setAttribute("tabindex", "0"), this.header.setAttribute("role", "button")) : (this.header.removeAttribute("tabindex"), this.header.removeAttribute("role")), this.header.style.lineHeight = `${this.headerSize}px`, this.header.classList.toggle("hidden", !this.headerVisible), this.header.classList.toggle("expanded", t), this.header.classList.toggle("not-collapsible", !this.collapsible), this.header.setAttribute("aria-expanded", String(t)), this.header.style.color = this.collapsible ? this.styles.headerForeground ?? "" : "", this.header.style.backgroundColor = (this.collapsible ? this.styles.headerBackground : "transparent") ?? "", this.header.style.borderTop = this.styles.headerBorder && this.orientation === 0 ? `1px solid ${this.styles.headerBorder}` : "", this.element.style.borderLeft = this.styles.leftBorder && this.orientation === 1 ? `1px solid ${this.styles.leftBorder}` : "";
  }
};
JVp.HEADER_SIZE = 22;
var KDy = JVp,
  eqp = class HJm extends Ee {
    constructor(t, n, i) {
      super(), this.pane = t, this.dnd = n, this.context = i, this.dragOverCounter = 0, this._onDidDrop = this._register(new be()), this.onDidDrop = this._onDidDrop.event, t.draggableElement.draggable = !0, this._register(Yt(t.draggableElement, "dragstart", r => this.onDragStart(r))), this._register(Yt(t.dropTargetElement, "dragenter", r => this.onDragEnter(r))), this._register(Yt(t.dropTargetElement, "dragleave", r => this.onDragLeave(r))), this._register(Yt(t.dropTargetElement, "dragend", r => this.onDragEnd(r))), this._register(Yt(t.dropTargetElement, "drop", r => this.onDrop(r)));
    }
    onDragStart(t) {
      if (!this.dnd.canDrag(this.pane) || !t.dataTransfer) {
        t.preventDefault(), t.stopPropagation();
        return;
      }
      const n = this.pane.draggableElement?.textContent || "";
      t.dataTransfer.effectAllowed = "move", w5 && t.dataTransfer?.setData(CM.TEXT, n), zft(t, this.pane.element, n), this.context.draggable = this;
    }
    onDragEnter(t) {
      !this.context.draggable || this.context.draggable === this || this.dnd.canDrop(this.context.draggable.pane, this.pane) && (this.dragOverCounter++, this.render());
    }
    onDragLeave(t) {
      !this.context.draggable || this.context.draggable === this || this.dnd.canDrop(this.context.draggable.pane, this.pane) && (this.dragOverCounter--, this.dragOverCounter === 0 && this.render());
    }
    onDragEnd(t) {
      this.context.draggable && (this.dragOverCounter = 0, this.render(), this.context.draggable = null);
    }
    onDrop(t) {
      this.context.draggable && (Xc.stop(t), this.dragOverCounter = 0, this.render(), this.dnd.canDrop(this.context.draggable.pane, this.pane) && this.context.draggable !== this && this._onDidDrop.fire({
        from: this.context.draggable.pane,
        to: this.pane
      }), this.context.draggable = null);
    }
    render() {
      let t = null;
      this.dragOverCounter > 0 && (t = this.pane.dropBackground ?? HJm.DefaultDragOverBackgroundColor.toString()), this.pane.dropTargetElement.style.backgroundColor = t || "";
    }
  };
eqp.DefaultDragOverBackgroundColor = new Ri(new Gs(128, 128, 128, .5));