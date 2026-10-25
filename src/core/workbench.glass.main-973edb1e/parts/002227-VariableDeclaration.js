var Gig,
  qig,
  zig,
  jy,
  tys,
  Vig,
  jG = L({
    "terminalActions.js"() {
      "use strict";

      E(), qn(), gu(), fo(), vs(), PT(), Oa(), Yi(), Gl(), Ri(), Rr(), Eo(), Sn(), lf(), Vp(), NB(), Ep(), Lt(), Cy(), ss(), ds(), ur(), Vi(), fs(), Xf(), g2(), Gs(), kc(), Gu(), UC(), dbs(), jl(), wr(), tDi(), $J(), wle(), bYt(), oxt(), Nd(), $o(), ao(), jM(), If(), xze(), wR(), ex(), cye(), xv(), aDn(), Ext(), kDi(), bE0(), Flt(), Gig = "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", qig = D(10209, null), zig = jg.actionCategory, jy = (() => {
        const t = ft.or(is.processSupported, is.terminalHasBeenCreated);
        return {
          terminalAvailable: t,
          terminalAvailable_and_opened: ft.and(t, is.isOpen),
          terminalAvailable_and_editorActive: ft.and(t, is.terminalEditorActive),
          terminalAvailable_and_singularSelection: ft.and(t, is.tabsSingularSelection),
          focusInAny_and_normalBuffer: ft.and(is.focusInAny, is.altBufferActive.negate())
        };
      })(), tys = class extends rl {
        constructor(t) {
          super("workbench.action.terminal.launchHelp", D(10211, null)), this._openerService = t;
        }
        async run() {
          this._openerService.open("https://aka.ms/vscode-troubleshoot-terminal-launch");
        }
      }, tys = Ae([F(0, oc)], tys);
    }
  }),
  jV,
  TDi = L({
    "terminalEditorInput.js"() {
      "use strict";

      E(), Lt(), rb(), Ve(), jl(), na(), BO(), xv(), Ext(), kt(), UC(), jp(), Vi(), ur(), ex(), _d(), qt(), jV = class extends MA {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.resource = t, this._terminalInstance = e, this._themeService = n, this._terminalInstanceService = i, this._instantiationService = r, this._configurationService = s, this._lifecycleService = o, this._contextKeyService = a, this._dialogService = l, this.closeHandler = this, this._isDetached = !1, this._isShuttingDown = !1, this._isReverted = !1, this._onDidRequestAttach = this._register(new Ze()), this.onDidRequestAttach = this._onDidRequestAttach.event, this._terminalEditorFocusContextKey = is.editorFocus.bindTo(a), e && this._setupInstanceListeners();
        }
        setGroup(t) {
          this._group = t, t?.scopedContextKeyService && this._terminalInstance?.setParentContextKeyService(t.scopedContextKeyService);
        }
        get group() {
          return this._group;
        }
        get typeId() {
          return jV.ID;
        }
        get editorId() {
          return IKt;
        }
        get capabilities() {
          return 202;
        }
        setTerminalInstance(t) {
          if (this._terminalInstance) throw new Error("cannot set instance that has already been set");
          this._terminalInstance = t, this._setupInstanceListeners();
        }
        copy() {
          const t = this._terminalInstanceService.createInstance(this._copyLaunchConfig || {}, Jb.Editor);
          return t.focusWhenReady(), this._copyLaunchConfig = void 0, this._instantiationService.createInstance(jV, t.resource, t);
        }
        setCopyLaunchConfig(t) {
          this._copyLaunchConfig = t;
        }
        get terminalInstance() {
          return this._isDetached ? void 0 : this._terminalInstance;
        }
        showConfirm() {
          if (this._isReverted) return !1;
          const t = this._configurationService.getValue("terminal.integrated.confirmOnKill");
          return (t === "editor" || t === "always") && this._terminalInstance?.hasChildProcesses || !1;
        }
        async confirm(t) {
          const {
            confirmed: e
          } = await this._dialogService.confirm({
            type: Wa.Warning,
            message: D(10272, null),
            primaryButton: D(10273, null),
            detail: t.length > 1 ? t.map(n => n.editor.getName()).join(`
`) + `

` + D(10274, null) : D(10275, null)
          });
          return e ? 1 : 2;
        }
        async revert() {
          this._isReverted = !0;
        }
        _setupInstanceListeners() {
          const t = this._terminalInstance;
          if (!t) return;
          const e = t.onDidFocus(() => this._terminalEditorFocusContextKey.set(!0)),
            n = t.onDidBlur(() => this._terminalEditorFocusContextKey.reset());
          this._register(On(() => {
            !this._isDetached && !this._isShuttingDown && t.dispose(MG.User), Bc([e, n]);
          }));
          const i = [t.onExit(r => {
            t.waitOnExit || this.dispose();
          }), t.onDisposed(() => this.dispose()), t.onTitleChanged(() => this._onDidChangeLabel.fire()), t.onIconChanged(() => this._onDidChangeLabel.fire()), e, n, t.statusList.onDidChangePrimaryStatus(() => this._onDidChangeLabel.fire())];
          this._lifecycleService.onWillShutdown(r => {
            this._isShuttingDown = !0, Bc(i), this._configurationService.getValue("terminal.integrated.enablePersistentSessions") && (r.reason === 3 || r.context === "no-refs") ? t.detachProcessAndDispose(MG.Shutdown) : t.dispose(MG.Shutdown);
          });
        }
        getName() {
          return this._terminalInstance?.title || this.resource.fragment;
        }
        getIcon() {
          if (!(!this._terminalInstance || !ni.isThemeIcon(this._terminalInstance.icon))) return this._terminalInstance.icon;
        }
        getLabelExtraClasses() {
          if (!this._terminalInstance) return [];
          const t = ["terminal-tab", "predefined-file-icon"],
            e = FVe(this._terminalInstance);
          e && t.push(e);
          const n = cDn(this._terminalInstance, this._themeService.getColorTheme().type);
          return n && t.push(...n), (this._terminalInstance.hasContributedActions || this._terminalInstance.hasContributedAttention) && t.push("terminal-contribution-icon"), t;
        }
        detachInstance() {
          this._isShuttingDown || (this._terminalInstance?.detachFromElement(), this._terminalInstance?.setParentContextKeyService(this._contextKeyService), this._isDetached = !0);
        }
        getDescription() {
          return this._terminalInstance?.description;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: IKt,
              pinned: !0,
              forceReload: !0
            }
          };
        }
      }, jV.ID = "workbench.editors.terminal", jV = Ae([F(2, Ul), F(3, xJ), F(4, _n), F(5, fi), F(6, Cp), F(7, Dr), F(8, ud)], jV);
    }
  });
function IE0(t, e, n, i, r) {
  const s = new Pt(),
    o = s.add(new Tke()),
    a = s.add(new ua());
  function l(d, h) {
    const p = o.add(sn.map(r(h), g => ({
      instance: d,
      data: g
    })));
    let f = a.get(d.instanceId);
    f || (f = new ua(), a.set(d.instanceId, f)), f.set(h, p);
  }
  for (const d of t) {
    const h = d.capabilities.get(i);
    h && l(d, h);
  }
  s.add(n(d => {
    a.deleteAndDispose(d.instanceId);
  }));
  const c = s.add(new Vbr(t, e, n, d => sn.map(d.capabilities.onDidAddCapability, h => ({
    instance: d,
    changeEvent: h
  }))));
  s.add(c.event(d => {
    d.changeEvent.id === i && l(d.instance, d.changeEvent.capability);
  }));
  const u = s.add(new Vbr(t, e, n, d => sn.map(d.capabilities.onDidRemoveCapability, h => ({
    instance: d,
    changeEvent: h
  }))));
  return s.add(u.event(d => {
    d.changeEvent.id === i && a.get(d.instance.instanceId)?.deleteAndDispose(d.changeEvent.id);
  })), {
    dispose: () => s.dispose(),
    event: o.event
  };
}
var xE0 = L({
  "terminalEvents.js"() {
    "use strict";

    E(), qt(), Ve();
  }
});
function nys(t) {
  return [...t.entries()];
}
function LAl(t) {
  return t ? [...t.entries()] : [];
}
function OAl(t) {
  return new Map(t);
}
function FAl(t) {
  return new Map(t ?? []);
}
function Kig(t) {
  return Array.from(t.entries()).map(e => [e[0], nys(e[1].map), LAl(e[1].descriptionMap)]);
}
function AE0(t) {
  return new Map(t.map(e => [e[0], {
    map: OAl(e[1]),
    descriptionMap: FAl(e[2])
  }]));
}
var EDi = L({
  "environmentVariableShared.js"() {
    "use strict";

    E();
  }
});
function RE0(t, ...e) {
  const n = e.reduce((s, o) => (s[o] = !0, s), {}),
    i = [/^ELECTRON_.+$/, /^VSCODE_(?!(PORTABLE|SHELL_LOGIN|ENV_REPLACE|ENV_APPEND|ENV_PREPEND)).+$/, /^SNAP(|_.*)$/, /^GDK_PIXBUF_.+$/];
  Object.keys(t).filter(s => !n[s]).forEach(s => {
    for (let o = 0; o < i.length; o++) if (s.search(i[o]) !== -1) {
      delete t[s];
      break;
    }
  });
}
function PE0(t) {
  if (!t) return;
  const e = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const n of Object.keys(t)) e.has(n.toUpperCase()) && delete t[n];
}
var iys,
  rys = L({
    "processes.js"() {
      "use strict";

      E(), iys = (t => (t[t.Success = 0] = "Success", t[t.Unknown = 1] = "Unknown", t[t.AccessDenied = 2] = "AccessDenied", t[t.ProcessNotFound = 3] = "ProcessNotFound", t))(iys || {});
    }
  });
function Yig(t) {
  return t.replace(Zig, "");
}
function Xig(t, e) {
  let n = Yig(t);
  n.includes("\\") && (n = n.replace(/\\/g, "\\\\"));
  let i;
  switch (e) {
    case "bash":
    case "sh":
    case "zsh":
    case "gitbash":
      i = {
        bothQuotes: s => `$'${s.replace(/'/g, "\\'")}'`,
        singleQuotes: s => `'${s.replace(/'/g, "\\'")}'`,
        noSingleQuotes: s => `'${s}'`
      };
      break;
    case "fish":
      i = {
        bothQuotes: s => `"${s.replace(/"/g, '\\"')}"`,
        singleQuotes: s => `'${s.replace(/'/g, "\\'")}'`,
        noSingleQuotes: s => `'${s}'`
      };
      break;
    case "pwsh":
      i = {
        bothQuotes: s => `"${s.replace(/"/g, '`"')}"`,
        singleQuotes: s => `'${s.replace(/'/g, "''")}'`,
        noSingleQuotes: s => `'${s}'`
      };
      break;
    default:
      i = {
        bothQuotes: s => `$'${s.replace(/'/g, "\\'")}'`,
        singleQuotes: s => `'${s.replace(/'/g, "\\'")}'`,
        noSingleQuotes: s => `'${s}'`
      };
      break;
  }
  const r = /[\`\$\|\&\>\~\#\!\^\*\;\<]/g;
  return n = n.replace(r, ""), n.includes("'") && n.includes('"') ? i.bothQuotes(n) : n.includes("'") ? i.singleQuotes(n) : i.noSingleQuotes(n);
}
function ME0(t, e, n) {
  if (!t) return "";
  if (!e) return t;
  e.match(/[\/\\]$/) && (e = e.slice(0, e.length - 1));
  const i = t.replace(/\\/g, "/").toLowerCase(),
    r = e.replace(/\\/g, "/").toLowerCase();
  return i.includes(r) ? `~${n}${t.slice(e.length + 1)}` : t;
}
function BAl(t) {
  return t.match(/^['"].*['"]$/) && (t = t.substring(1, t.length - 1)), Hf === Ju.Windows && t && t[1] === ":" ? t[0].toUpperCase() + t.substring(1) : t;
}
function Qig(t) {
  return !t.strictEnv;
}
var Zig,
  IDi = L({
    "terminalEnvironment.js"() {
      "use strict";

      E(), Ri(), Zig = /[\u0000-\u001F\u007F]/g;
    }
  });
function Jig(t, e) {
  if (e) if (La) for (const n in e) {
    let i = n;
    for (const s in t) if (n.toLowerCase() === s.toLowerCase()) {
      i = s;
      break;
    }
    const r = e[n];
    r !== void 0 && erg(t, i, r);
  } else Object.keys(e).forEach(n => {
    const i = e[n];
    i !== void 0 && erg(t, n, i);
  });
}
function erg(t, e, n) {
  typeof n == "string" ? t[e] = n : delete t[e];
}
function DE0(t, e, n, i) {
  t.TERM_PROGRAM = "vscode", e && (t.TERM_PROGRAM_VERSION = e), NE0(t, i) && (t.LANG = LE0(n)), t.COLORTERM = "truecolor";
}
function trg(t, e) {
  if (e) for (const n of Object.keys(e)) {
    const i = e[n];
    i != null && (t[n] = i);
  }
}
async function nrg(t, e) {
  return await Promise.all(Object.entries(e).map(async ([n, i]) => {
    if (typeof i == "string") try {
      e[n] = await t(i);
    } catch {
      e[n] = i;
    }
  })), e;
}
function NE0(t, e) {
  if (e === "on") return !0;
  if (e === "auto") {
    const n = t.LANG;
    return !n || n.search(/\.UTF\-8$/) === -1 && n.search(/\.utf8$/) === -1 && n.search(/\.euc.+/) === -1;
  }
  return !1;
}
function LE0(t) {
  const e = t ? t.split("-") : [],
    n = e.length;
  if (n === 0) return "en_US.UTF-8";
  if (n === 1) {
    const i = {
      af: "ZA",
      am: "ET",
      be: "BY",
      bg: "BG",
      ca: "ES",
      cs: "CZ",
      da: "DK",
      de: "DE",
      el: "GR",
      en: "US",
      es: "ES",
      et: "EE",
      eu: "ES",
      fi: "FI",
      fr: "FR",
      he: "IL",
      hr: "HR",
      hu: "HU",
      hy: "AM",
      is: "IS",
      it: "IT",
      ja: "JP",
      kk: "KZ",
      ko: "KR",
      lt: "LT",
      nl: "NL",
      no: "NO",
      pl: "PL",
      pt: "BR",
      ro: "RO",
      ru: "RU",
      sk: "SK",
      sl: "SI",
      sr: "YU",
      sv: "SE",
      tr: "TR",
      uk: "UA",
      zh: "CN"
    };
    e[0] in i && e.push(i[e[0]]);
  } else e[1] = e[1].toUpperCase();
  return e.join("_") + ".UTF-8";
}
async function OE0(t, e, n, i, r, s) {
  if (t.cwd) {
    const a = typeof t.cwd == "object" ? t.cwd.fsPath : t.cwd,
      l = await irg(a, n);
    return BAl(l || a);
  }
  let o;
  return !t.ignoreConfigurationCwd && r && (n && (r = await irg(r, n, s)), r && (Aj(r) ? o = r : i && (o = MT(i.fsPath, r)))), o || (o = i ? i.fsPath : e || ""), BAl(o);
}
async function irg(t, e, n) {
  if (e) try {
    return await e(t);
  } catch (i) {
    n?.error("Could not resolve terminal cwd", i);
    return;
  }
  return t;
}
function rrg(t, e, n) {
  if (n) return i => n.resolveWithEnvironment(e, t, i);
}
async function srg(t, e, n, i, r, s) {
  const o = {};
  if (t.strictEnv) trg(o, t.env);else {
    trg(o, s);
    const a = {
      ...e
    };
    n && (a && (await nrg(n, a)), t.env && (await nrg(n, t.env))), vr && (o.VSCODE_NODE_OPTIONS && (o.NODE_OPTIONS = o.VSCODE_NODE_OPTIONS, delete o.VSCODE_NODE_OPTIONS), o.VSCODE_NODE_REPL_EXTERNAL_MODULE && (o.NODE_REPL_EXTERNAL_MODULE = o.VSCODE_NODE_REPL_EXTERNAL_MODULE, delete o.VSCODE_NODE_REPL_EXTERNAL_MODULE)), RE0(o, "VSCODE_IPC_HOOK_CLI"), Jig(o, a), Jig(o, t.env), DE0(o, i, oM, r);
  }
  return o;
}
async function org(t, e, n, i, r, s, o = La) {
  let a;
  if (Zo(t) ? a = t : (a = t.fsPath, o && s !== Ju.Windows ? a = a.replace(/\\/g, "/") : !o && s === Ju.Windows && (a = a.replace(/\//g, "\\"))), a = Yig(a), !e) return a;
  const l = a.includes(" "),
    c = a.includes("(") || a.includes(")"),
    u = Yu(e, ".exe"),
    d = u === "pwsh" || n === "pwsh" || u === "powershell" || n === "powershell";
  if (d && (l || a.includes("'"))) return `& '${a.replace(/'/g, "''")}'`;
  if (c && d) return `& '${a}'`;
  if (s === Ju.Windows) {
    if (i !== void 0) return i === "gitbash" ? Xig(a.replace(/\\/g, "/"), i) : i === "wsl" ? r?.getWslPath(a, "win-to-unix") || a : l ? `"${a}"` : a;
    const h = e.toLowerCase();
    return h.includes("wsl") || h.includes("bash.exe") && !h.toLowerCase().includes("git") ? r?.getWslPath(a, "win-to-unix") || a : l ? `"${a}"` : a;
  }
  return Xig(a, i);
}
async function FE0(t, e, n, i, r = La) {
  let s = Zo(t) ? t : t.fsPath;
  return i === Ju.Windows ? n === "wsl" ? e.getWslPath(s.replaceAll("/", "\\"), "win-to-unix") : n === "gitbash" ? s.replaceAll("\\", "/").replace(/^([a-zA-Z]):\//, "/$1/") : (s = Zo(t) ? s : t9t(t, !0), r ? s : s.replaceAll("/", "\\")) : r ? s.replaceAll("\\", "/") : s;
}
function sys(t, e, n) {
  const i = typeof t == "string" ? st.parse(t) : t;
  let r = i ? e.getWorkspaceFolder(i) ?? void 0 : void 0;
  if (!r) {
    const s = n.getLastActiveWorkspaceRoot();
    r = s ? e.getWorkspaceFolder(s) ?? void 0 : void 0;
  }
  return r;
}
var oys = L({
  "terminalEnvironment.js"() {
    "use strict";

    E(), Gl(), Sn(), rys(), Ri(), IDi(), Eo();
  }
});
function BE0(t, e) {
  const n = t.length;
  let i = 0,
    r = 0;
  for (; r < n;) {
    const s = t.indexOf(arg, r);
    if (s === -1 || s + 7 >= n) break;
    const o = t.charCodeAt(s + 2),
      a = t.charCodeAt(s + 3),
      l = t.charCodeAt(s + 4),
      c = t.charCodeAt(s + 5);
    if (o !== 49 && o !== 54 || a !== 51 || l !== 51 || c !== 59) {
      r = s + 2;
      continue;
    }
    const u = t.charCodeAt(s + 6);
    if (u === 67) {
      if (t.charCodeAt(s + 7) === 7) {
        e(t.substring(i, s)), e(t.substring(s, s + 8)), i = s + 8, r = i;
        continue;
      }
      r = s + 2;
      continue;
    }
    if (u === 68) {
      if (t.charCodeAt(s + 7) === 7) {
        e(t.substring(i, s)), e(t.substring(s, s + 8)), i = s + 8, r = i;
        continue;
      }
      if (t.charCodeAt(s + 7) === 59 && s + 8 < n) {
        const d = t.charCodeAt(s + 8);
        if (d >= 48 && d <= 57) {
          let h = s + 9;
          for (; h < n;) {
            const p = t.charCodeAt(h);
            if (p < 48 || p > 57) break;
            h++;
          }
          if (h < n && t.charCodeAt(h) === 7) {
            e(t.substring(i, s)), e(t.substring(s, h + 1)), i = h + 1, r = i;
            continue;
          }
        }
      }
      r = s + 2;
      continue;
    }
    r = s + 2;
  }
  return t.substring(i);
}
var arg,
  UE0 = L({
    "terminalProcessDataSegment.js"() {
      "use strict";

      E(), arg = "\x1B]";
    }
  }),
  jE0 = L({
    "iconSelectBox.css"() {}
  }),
  UAl,
  lrg,
  $E0 = L({
    "iconSelectBox.js"() {
      "use strict";

      E(), jE0(), qn(), gD(), Jnt(), aB(), qt(), Ve(), na(), Lt(), tMr(), UAl = class Xdy extends at {
        constructor(e) {
          super(), this.options = e, this.domId = `icon_select_box_id_${++Xdy.InstanceCount}`, this._onDidSelect = this._register(new Ze()), this.onDidSelect = this._onDidSelect.event, this.renderedIcons = [], this.focusedItemIndex = 0, this.numberOfElementsPerRow = 1, this.iconContainerWidth = 36, this.iconContainerHeight = 36, this.domNode = wi(".icon-select-box"), this._register(this.create());
        }
        create() {
          const e = new Pt(),
            n = gr(this.domNode, wi(".icon-select-box-container"));
          n.style.margin = "10px 15px";
          const i = gr(n, wi(".icon-select-input-container"));
          i.style.paddingBottom = "10px", this.inputBox = e.add(new Qbn(i, void 0, {
            placeholder: D(17, null),
            inputBoxStyles: this.options.inputBoxStyles
          }));
          const r = this.iconsContainer = wi(".icon-select-icons-container", {
            id: `${this.domId}_icons`
          });
          r.role = "listbox", r.tabIndex = 0, this.scrollableElement = e.add(new f0e(r, {
            useShadows: !1,
            horizontal: 2
          })), gr(n, this.scrollableElement.getDomNode()), this.options.showIconInfo && (this.iconIdElement = this._register(new iit(gr(gr(n, wi(".icon-select-id-container")), wi(".icon-select-id-label")))));
          const s = e.add(new ei());
          return s.value = this.renderIcons(this.options.icons, [], r), this.scrollableElement.scanDomNode(), e.add(this.inputBox.onDidChange(o => {
            const a = [],
              l = [];
            for (const c of this.options.icons) {
              const u = this.matchesContiguous(o, c.id);
              u && (a.push(c), l.push(u));
            }
            a.length && (s.value = this.renderIcons(a, l, r), this.scrollableElement?.scanDomNode());
          })), this.inputBox.inputElement.role = "combobox", this.inputBox.inputElement.ariaHasPopup = "menu", this.inputBox.inputElement.ariaAutoComplete = "list", this.inputBox.inputElement.ariaExpanded = "true", this.inputBox.inputElement.setAttribute("aria-controls", r.id), e;
        }
        renderIcons(e, n, i) {
          const r = new Pt();
          ay(i);
          const s = this.renderedIcons[this.focusedItemIndex]?.icon;
          let o = 0;
          const a = [];
          if (e.length) for (let l = 0; l < e.length; l++) {
            const c = e[l],
              u = gr(i, wi(".icon-container", {
                id: `${this.domId}_icons_${l}`
              }));
            u.style.width = `${this.iconContainerWidth}px`, u.style.height = `${this.iconContainerHeight}px`, u.title = c.id, u.role = "button", u.setAttribute("aria-setsize", `${e.length}`), u.setAttribute("aria-posinset", `${l + 1}`), gr(u, wi(ni.asCSSSelector(c))), a.push({
              icon: c,
              element: u,
              highlightMatches: n[l]
            }), r.add(si(u, Mr.CLICK, d => {
              d.stopPropagation(), this.setSelection(l);
            })), c === s && (o = l);
          } else {
            const l = D(18, null);
            gr(i, wi(".icon-no-results", void 0, l)), R8(l);
          }
          return this.renderedIcons.splice(0, this.renderedIcons.length, ...a), this.focusIcon(o), r;
        }
        focusIcon(e) {
          const n = this.renderedIcons[this.focusedItemIndex];
          n && n.element.classList.remove("focused"), this.focusedItemIndex = e;
          const i = this.renderedIcons[e];
          i && i.element.classList.add("focused"), this.inputBox && (i ? this.inputBox.inputElement.setAttribute("aria-activedescendant", i.element.id) : this.inputBox.inputElement.removeAttribute("aria-activedescendant")), this.iconIdElement && (i ? this.iconIdElement.set(i.icon.id, i.highlightMatches) : this.iconIdElement.set("")), this.reveal(e);
        }
        reveal(e) {
          if (!this.scrollableElement || e < 0 || e >= this.renderedIcons.length) return;
          const n = this.renderedIcons[e].element;
          if (!n) return;
          const {
              height: i
            } = this.scrollableElement.getScrollDimensions(),
            {
              scrollTop: r
            } = this.scrollableElement.getScrollPosition();
          n.offsetTop + this.iconContainerHeight > r + i ? this.scrollableElement.setScrollPosition({
            scrollTop: n.offsetTop + this.iconContainerHeight - i
          }) : n.offsetTop < r && this.scrollableElement.setScrollPosition({
            scrollTop: n.offsetTop
          });
        }
        matchesContiguous(e, n) {
          const i = n.toLowerCase().indexOf(e.toLowerCase());
          return i !== -1 ? [{
            start: i,
            end: i + e.length
          }] : null;
        }
        layout(e) {
          this.domNode.style.width = `${e.width}px`, this.domNode.style.height = `${e.height}px`;
          const n = e.width - 30;
          if (this.numberOfElementsPerRow = Math.floor(n / this.iconContainerWidth), this.numberOfElementsPerRow === 0) throw new Error("Insufficient width");
          const i = n % this.iconContainerWidth,
            r = Math.floor(i / this.numberOfElementsPerRow);
          for (const {
            element: o
          } of this.renderedIcons) o.style.marginRight = `${r}px`;
          const s = i % this.numberOfElementsPerRow;
          this.iconsContainer && (this.iconsContainer.style.paddingLeft = `${Math.floor(s / 2)}px`, this.iconsContainer.style.paddingRight = `${Math.ceil(s / 2)}px`), this.scrollableElement && (this.scrollableElement.getDomNode().style.height = `${this.iconIdElement ? e.height - 80 : e.height - 40}px`, this.scrollableElement.scanDomNode());
        }
        getFocus() {
          return [this.focusedItemIndex];
        }
        setSelection(e) {
          if (e < 0 || e >= this.renderedIcons.length) throw new Error(`Invalid index ${e}`);
          this.focusIcon(e), this._onDidSelect.fire(this.renderedIcons[e].icon);
        }
        clearInput() {
          this.inputBox && (this.inputBox.value = "");
        }
        focus() {
          this.inputBox?.focus(), this.focusIcon(0);
        }
        focusNext() {
          this.focusIcon((this.focusedItemIndex + 1) % this.renderedIcons.length);
        }
        focusPrevious() {
          this.focusIcon((this.focusedItemIndex - 1 + this.renderedIcons.length) % this.renderedIcons.length);
        }
        focusNextRow() {
          let e = this.focusedItemIndex + this.numberOfElementsPerRow;
          e >= this.renderedIcons.length && (e = (e + 1) % this.numberOfElementsPerRow, e = e >= this.renderedIcons.length ? 0 : e), this.focusIcon(e);
        }
        focusPreviousRow() {
          let e = this.focusedItemIndex - this.numberOfElementsPerRow;
          if (e < 0) {
            const n = Math.floor(this.renderedIcons.length / this.numberOfElementsPerRow);
            e = this.focusedItemIndex + this.numberOfElementsPerRow * n - 1, e = e < 0 ? this.renderedIcons.length - 1 : e >= this.renderedIcons.length ? e - this.numberOfElementsPerRow : e;
          }
          this.focusIcon(e);
        }
        getFocusedIcon() {
          return this.renderedIcons[this.focusedItemIndex].icon;
        }
      }, UAl.InstanceCount = 0, lrg = UAl;
    }
  }),
  jXt,
  ays,
  lys,
  x9e,
  HE0 = L({
    "iconSelectBox.js"() {
      "use strict";

      E(), $E0(), Oa(), qn(), Vi(), NT(), jXt = new pn("iconSelectBoxFocus", !0), ays = new pn("iconSelectBoxInputFocus", !0), lys = new pn("iconSelectBoxInputEmpty", !0), x9e = class extends lrg {
        static getFocusedWidget() {
          return x9e.focusedWidget;
        }
        constructor(t, e) {
          if (super(t), this.contextKeyService = this._register(e.createScoped(this.domNode)), jXt.bindTo(this.contextKeyService), this.inputFocusContextKey = ays.bindTo(this.contextKeyService), this.inputEmptyContextKey = lys.bindTo(this.contextKeyService), this.inputBox) {
            const n = this._register(U3(this.inputBox.inputElement));
            this._register(n.onDidFocus(() => this.inputFocusContextKey.set(!0))), this._register(n.onDidBlur(() => this.inputFocusContextKey.set(!1))), this._register(this.inputBox.onDidChange(() => this.inputEmptyContextKey.set(this.inputBox?.value.length === 0)));
          }
        }
        focus() {
          super.focus(), x9e.focusedWidget = this;
        }
      }, x9e = Ae([F(1, Dr)], x9e), Ga.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusUp",
        weight: 200,
        when: jXt,
        primary: Xe.UpArrow,
        handler: () => {
          const t = x9e.getFocusedWidget();
          t && t.focusPreviousRow();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusDown",
        weight: 200,
        when: jXt,
        primary: Xe.DownArrow,
        handler: () => {
          const t = x9e.getFocusedWidget();
          t && t.focusNextRow();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusNext",
        weight: 200,
        when: ft.and(jXt, ft.or(lys, ays.toNegated())),
        primary: Xe.RightArrow,
        handler: () => {
          const t = x9e.getFocusedWidget();
          t && t.focusNext();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusPrevious",
        weight: 200,
        when: ft.and(jXt, ft.or(lys, ays.toNegated())),
        primary: Xe.LeftArrow,
        handler: () => {
          const t = x9e.getFocusedWidget();
          t && t.focusPrevious();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "iconSelectBox.selectFocused",
        weight: 200,
        when: jXt,
        primary: Xe.Enter,
        handler: () => {
          const t = x9e.getFocusedWidget();
          t && t.setSelection(t.getFocus()[0]);
        }
      });
    }
  }),
  crg,
  cys,
  WE0 = L({
    "terminalIconPicker.js"() {
      "use strict";

      E(), qn(), x0(), tQd(), cP(), Ve(), f1(), kt(), ED(), pM(), v_(), HE0(), crg = new A1(() => {
        const t = x6e().getIcons(),
          e = new Set();
        return t.filter(i => i.id === eKo.blank.id || !("fontCharacter" in i.defaults) || e.has(i.defaults.fontCharacter) ? !1 : (e.add(i.defaults.fontCharacter), !0));
      }), cys = class extends at {
        constructor(t, e, n) {
          super(), this._hoverService = e, this._layoutService = n, this._iconSelectBox = t.createInstance(x9e, {
            icons: crg.value,
            inputBoxStyles: gRe
          });
        }
        async pickIcons() {
          const t = new ed(486, 260);
          return new Promise(e => {
            this._register(this._iconSelectBox.onDidSelect(s => {
              e(s), this._iconSelectBox.dispose();
            })), this._iconSelectBox.clearInput();
            const n = bE().body,
              i = n.getBoundingClientRect(),
              r = this._hoverService.showInstantHover({
                content: this._iconSelectBox.domNode,
                target: {
                  targetElements: [n],
                  x: i.left + (i.width - t.width) / 2,
                  y: i.top + this._layoutService.activeContainerOffset.quickPickTop - 2
                },
                position: {
                  hoverPosition: $u.BELOW
                },
                persistence: {
                  sticky: !0
                }
              }, !0);
            r && this._register(r), this._iconSelectBox.layout(t), this._iconSelectBox.focus();
          });
        }
      }, cys = Ae([F(0, _n), F(1, iv), F(2, WI)], cys);
    }
  }),
  urg,
  GE0 = L({
    "naiveCwdDetectionCapability.js"() {
      "use strict";

      E(), qt(), urg = class {
        constructor(t) {
          this._process = t, this.type = 1, this._cwd = "", this._onDidChangeCwd = new Ze(), this.onDidChangeCwd = this._onDidChangeCwd.event;
        }
        async getCwd() {
          if (!this._process) return Promise.resolve("");
          const t = await this._process.getCwd();
          return t !== this._cwd && this._onDidChangeCwd.fire(t), this._cwd = t, this._cwd;
        }
      };
    }
  }),
  drg,
  qE0 = L({
    "terminalRecorder.js"() {
      "use strict";

      E(), drg = class {
        constructor(t, e) {
          this._totalDataLength = 0, this._entries = [{
            cols: t,
            rows: e,
            data: []
          }];
        }
        handleResize(t, e) {
          if (this._entries.length > 0 && this._entries[this._entries.length - 1].data.length === 0 && this._entries.pop(), this._entries.length > 0) {
            const n = this._entries[this._entries.length - 1];
            if (n.cols === t && n.rows === e) return;
            if (n.cols === 0 && n.rows === 0) {
              n.cols = t, n.rows = e;
              return;
            }
          }
          this._entries.push({
            cols: t,
            rows: e,
            data: []
          });
        }
        handleData(t) {
          for (this._entries[this._entries.length - 1].data.push(t), this._totalDataLength += t.length; this._totalDataLength > 10485760;) {
            const n = this._entries[0],
              i = this._totalDataLength - 10485760;
            i >= n.data[0].length ? (this._totalDataLength -= n.data[0].length, n.data.shift(), n.data.length === 0 && this._entries.shift()) : (n.data[0] = n.data[0].substr(i), this._totalDataLength -= i);
          }
        }
        generateReplayEventSync() {
          return this._entries.forEach(t => {
            t.data.length > 0 && (t.data = [t.data.join("")]);
          }), {
            events: this._entries.map(t => ({
              cols: t.cols,
              rows: t.rows,
              data: t.data[0] ?? ""
            })),
            commands: {
              isWindowsPty: !1,
              hasRichCommandDetection: !1,
              commands: [],
              promptInputModel: void 0
            }
          };
        }
        async generateReplayEvent() {
          return this.generateReplayEventSync();
        }
      };
    }
  });
function hrg(t, e, n, i) {
  const r = [`
`],
    s = t.getDescriptionMap(void 0),
    o = t.getDescriptionMap(e);
  for (const a of i) {
    const l = s.get(a);
    l && (r.push(`
- \`${jAl(a, n)}\``), r.push(`: ${l}`));
    const c = o.get(a);
    if (c) {
      const u = l ? ` (${D(10204, null)})` : "";
      r.push(`
- \`${jAl(a, n)}${u}\``), r.push(`: ${c}`);
    }
    !l && !c && r.push(`
- \`${jAl(a, n)}\``);
  }
  return r.join("");
}
function uys(t, e) {
  for (const n of e) for (const i of n) t.add(i.extensionIdentifier);
}
function jAl(t, e) {
  return e.extensions.find(n => n.id === t)?.displayName || t;
}
var xDi,
  pDn,
  zE0 = L({
    "environmentVariableInfo.js"() {
      "use strict";

      E(), xv(), Lt(), vs(), rb(), ds(), id(), xDi = class {
        constructor(t, e, n, i, r) {
          this._diff = t, this._terminalId = e, this._collection = n, this._terminalService = i, this._extensionService = r, this.requiresAction = !0;
        }
        _getInfo(t) {
          const e = new Set();
          uys(e, this._diff.added.values()), uys(e, this._diff.removed.values()), uys(e, this._diff.changed.values());
          let n = D(10200, null);
          return n += hrg(this._collection, t, this._extensionService, e), n;
        }
        _getActions() {
          return [{
            label: D(10201, null),
            run: () => this._terminalService.getInstanceFromId(this._terminalId)?.relaunch(),
            commandId: "workbench.action.terminal.relaunch"
          }];
        }
        getStatus(t) {
          return {
            id: "relaunch-needed",
            severity: Wa.Warning,
            icon: yt.warning,
            tooltip: this._getInfo(t),
            hoverActions: this._getActions()
          };
        }
      }, xDi = Ae([F(3, uy), F(4, nd)], xDi), pDn = class {
        constructor(t, e, n) {
          this._collection = t, this._commandService = e, this._extensionService = n, this.requiresAction = !1;
        }
        _getInfo(t) {
          const e = new Set();
          uys(e, this._collection.getVariableMap(t).values());
          let n = D(10202, null);
          return n += hrg(this._collection, t, this._extensionService, e), n;
        }
        _getActions(t) {
          return [{
            label: D(10203, null),
            run: () => this._commandService.executeCommand("workbench.action.terminal.showEnvironmentContributions", t),
            commandId: "workbench.action.terminal.showEnvironmentContributions"
          }];
        }
        getStatus(t) {
          return {
            id: "env-var-info-changes-active",
            severity: Wa.Info,
            tooltip: void 0,
            detailedTooltip: this._getInfo(t),
            hoverActions: this._getActions(t)
          };
        }
      }, pDn = Ae([F(1, sr), F(2, nd)], pDn);
    }
  }),
  mDn,
  ADi = L({
    "environmentVariable.js"() {
      "use strict";

      E(), kt(), mDn = Qn("environmentVariableService");
    }
  }),
  A9e,
  prg = L({
    "environmentVariable.js"() {
      "use strict";

      E(), A9e = (t => (t[t.Replace = 1] = "Replace", t[t.Append = 2] = "Append", t[t.Prepend = 3] = "Prepend", t))(A9e || {});
    }
  });
function mrg(t, e, n = !1) {
  return t.scope ? !!(t.scope.workspaceFolder && e?.workspaceFolder && t.scope.workspaceFolder.index === e.workspaceFolder.index) : n ? e === t.scope : !0;
}
function frg(t, e) {
  if (!e) return t;
  const n = new Set();
  e.forEach(r => n.add(r.extensionIdentifier));
  const i = [];
  return t.forEach(r => {
    n.has(r.extensionIdentifier) || i.push(r);
  }), i.length === 0 ? void 0 : i;
}
function VE0(t, e) {
  if (!e) return;
  const n = new Map();
  e.forEach(r => n.set(r.extensionIdentifier, r));
  const i = [];
  return t.forEach(r => {
    const s = n.get(r.extensionIdentifier);
    s && (r.type !== s.type || r.value !== s.value || r.scope?.workspaceFolder?.index !== s.scope?.workspaceFolder?.index) && i.push(s);
  }), i.length === 0 ? void 0 : i;
}