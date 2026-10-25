var q4o,
  z4o,
  Ysp,
  Kv,
  hdr,
  Xsp,
  wB = W({
    "terminalActions.js"() {
      "use strict";

      I(), Jt(), zo(), Lr(), Si(), Ag(), Hr(), hi(), ga(), qn(), Ui(), Ir(), Qt(), kd(), El(), VD(), Gl(), ut(), Hp(), ni(), wi(), Sn(), dn(), Wi(), xu(), Em(), tr(), lo(), tc(), Tw(), vur(), us(), di(), DXt(), x4(), tj(), TTt(), zEe(), Gc(), $i(), jr(), QS(), Mp(), npe(), fT(), jI(), Mpe(), rg(), BEt(), vHe(), ZXt(), Wsp(), L$e(), q4o = "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", z4o = k(10209, null), Ysp = Bm.actionCategory, Kv = (() => {
        const e = he.or(Or.processSupported, Or.terminalHasBeenCreated);
        return {
          terminalAvailable: e,
          terminalAvailable_and_opened: he.and(e, Or.isOpen),
          terminalAvailable_and_editorActive: he.and(e, Or.terminalEditorActive),
          terminalAvailable_and_singularSelection: he.and(e, Or.tabsSingularSelection),
          focusInAny_and_normalBuffer: he.and(Or.focusInAny, Or.altBufferActive.negate())
        };
      })(), hdr = class extends dr {
        constructor(e) {
          super("workbench.action.terminal.launchHelp", k(10211, null)), this._openerService = e;
        }
        async run() {
          this._openerService.open("https://aka.ms/vscode-troubleshoot-terminal-launch");
        }
      }, hdr = re([C(0, zs)], hdr);
    }
  }),
  K8,
  G8n = W({
    "terminalEditorInput.js"() {
      "use strict";

      I(), ut(), Zp(), we(), us(), Ar(), Bx(), rg(), vHe(), nt(), Tw(), Nd(), dn(), Sn(), jI(), jc(), Ct(), K8 = class extends p0 {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this.resource = e, this._terminalInstance = t, this._themeService = n, this._terminalInstanceService = i, this._instantiationService = r, this._configurationService = s, this._lifecycleService = o, this._contextKeyService = a, this._dialogService = c, this.closeHandler = this, this._isDetached = !1, this._isShuttingDown = !1, this._isReverted = !1, this._onDidRequestAttach = this._register(new be()), this.onDidRequestAttach = this._onDidRequestAttach.event, this._terminalEditorFocusContextKey = Or.editorFocus.bindTo(a), t && this._setupInstanceListeners();
        }
        setGroup(e) {
          this._group = e, e?.scopedContextKeyService && this._terminalInstance?.setParentContextKeyService(e.scopedContextKeyService);
        }
        get group() {
          return this._group;
        }
        get typeId() {
          return K8.ID;
        }
        get editorId() {
          return U1t;
        }
        get capabilities() {
          return 202;
        }
        setTerminalInstance(e) {
          if (this._terminalInstance) throw new Error("cannot set instance that has already been set");
          this._terminalInstance = e, this._setupInstanceListeners();
        }
        copy() {
          const e = this._terminalInstanceService.createInstance(this._copyLaunchConfig || {}, Mf.Editor);
          return e.focusWhenReady(), this._copyLaunchConfig = void 0, this._instantiationService.createInstance(K8, e.resource, e);
        }
        setCopyLaunchConfig(e) {
          this._copyLaunchConfig = e;
        }
        get terminalInstance() {
          return this._isDetached ? void 0 : this._terminalInstance;
        }
        showConfirm() {
          if (this._isReverted) return !1;
          const e = this._configurationService.getValue("terminal.integrated.confirmOnKill");
          return (e === "editor" || e === "always") && this._terminalInstance?.hasChildProcesses || !1;
        }
        async confirm(e) {
          const {
            confirmed: t
          } = await this._dialogService.confirm({
            type: Ws.Warning,
            message: k(10272, null),
            primaryButton: k(10273, null),
            detail: e.length > 1 ? e.map(n => n.editor.getName()).join(`
`) + `

` + k(10274, null) : k(10275, null)
          });
          return t ? 1 : 2;
        }
        async revert() {
          this._isReverted = !0;
        }
        _setupInstanceListeners() {
          const e = this._terminalInstance;
          if (!e) return;
          const t = e.onDidFocus(() => this._terminalEditorFocusContextKey.set(!0)),
            n = e.onDidBlur(() => this._terminalEditorFocusContextKey.reset());
          this._register(en(() => {
            !this._isDetached && !this._isShuttingDown && e.dispose(rj.User), Oo([t, n]);
          }));
          const i = [e.onExit(r => {
            e.waitOnExit || this.dispose();
          }), e.onDisposed(() => this.dispose()), e.onTitleChanged(() => this._onDidChangeLabel.fire()), e.onIconChanged(() => this._onDidChangeLabel.fire()), t, n, e.statusList.onDidChangePrimaryStatus(() => this._onDidChangeLabel.fire())];
          this._lifecycleService.onWillShutdown(r => {
            this._isShuttingDown = !0, Oo(i), this._configurationService.getValue("terminal.integrated.enablePersistentSessions") && (r.reason === 3 || r.context === "no-refs") ? e.detachProcessAndDispose(rj.Shutdown) : e.dispose(rj.Shutdown);
          });
        }
        getName() {
          return this._terminalInstance?.title || this.resource.fragment;
        }
        getIcon() {
          if (!(!this._terminalInstance || !Ft.isThemeIcon(this._terminalInstance.icon))) return this._terminalInstance.icon;
        }
        getLabelExtraClasses() {
          if (!this._terminalInstance) return [];
          const e = ["terminal-tab", "predefined-file-icon"],
            t = Uye(this._terminalInstance);
          t && e.push(t);
          const n = ist(this._terminalInstance, this._themeService.getColorTheme().type);
          return n && e.push(...n), (this._terminalInstance.hasContributedActions || this._terminalInstance.hasContributedAttention) && e.push("terminal-contribution-icon"), e;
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
              override: U1t,
              pinned: !0,
              forceReload: !0
            }
          };
        }
      }, K8.ID = "workbench.editors.terminal", K8 = re([C(2, Gr), C(3, dz), C(4, wt), C(5, qt), C(6, Ed), C(7, Tn), C(8, Mc)], K8);
    }
  });
function rz_(e, t, n, i, r) {
  const s = new We(),
    o = s.add(new Hre()),
    a = s.add(new fo());
  function c(h, p) {
    const g = o.add(It.map(r(p), v => ({
      instance: h,
      data: v
    })));
    let f = a.get(h.instanceId);
    f || (f = new fo(), a.set(h.instanceId, f)), f.set(p, g);
  }
  for (const h of e) {
    const p = h.capabilities.get(i);
    p && c(h, p);
  }
  s.add(n(h => {
    a.deleteAndDispose(h.instanceId);
  }));
  const l = s.add(new ayi(e, t, n, h => It.map(h.capabilities.onDidAddCapability, p => ({
    instance: h,
    changeEvent: p
  }))));
  s.add(l.event(h => {
    h.changeEvent.id === i && c(h.instance, h.changeEvent.capability);
  }));
  const u = s.add(new ayi(e, t, n, h => It.map(h.capabilities.onDidRemoveCapability, p => ({
    instance: h,
    changeEvent: p
  }))));
  return s.add(u.event(h => {
    h.changeEvent.id === i && a.get(h.instance.instanceId)?.deleteAndDispose(h.changeEvent.id);
  })), {
    dispose: () => s.dispose(),
    event: o.event
  };
}
var sz_ = W({
  "terminalEvents.js"() {
    "use strict";

    I(), Ct(), we();
  }
});
function pdr(e) {
  return [...e.entries()];
}
function K4o(e) {
  return e ? [...e.entries()] : [];
}
function Y4o(e) {
  return new Map(e);
}
function X4o(e) {
  return new Map(e ?? []);
}
function Zsp(e) {
  return Array.from(e.entries()).map(t => [t[0], pdr(t[1].map), K4o(t[1].descriptionMap)]);
}
function oz_(e) {
  return new Map(e.map(t => [t[0], {
    map: Y4o(t[1]),
    descriptionMap: X4o(t[2])
  }]));
}
var j8n = W({
  "environmentVariableShared.js"() {
    "use strict";

    I();
  }
});
function az_(e, ...t) {
  const n = t.reduce((s, o) => (s[o] = !0, s), {}),
    i = [/^ELECTRON_.+$/, /^VSCODE_(?!(PORTABLE|SHELL_LOGIN|ENV_REPLACE|ENV_APPEND|ENV_PREPEND)).+$/, /^SNAP(|_.*)$/, /^GDK_PIXBUF_.+$/];
  Object.keys(e).filter(s => !n[s]).forEach(s => {
    for (let o = 0; o < i.length; o++) if (s.search(i[o]) !== -1) {
      delete e[s];
      break;
    }
  });
}
function cz_(e) {
  if (!e) return;
  const t = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const n of Object.keys(e)) t.has(n.toUpperCase()) && delete e[n];
}
var mdr,
  gdr = W({
    "processes.js"() {
      "use strict";

      I(), mdr = (e => (e[e.Success = 0] = "Success", e[e.Unknown = 1] = "Unknown", e[e.AccessDenied = 2] = "AccessDenied", e[e.ProcessNotFound = 3] = "ProcessNotFound", e))(mdr || {});
    }
  });
function Qsp(e) {
  return e.replace(top, "");
}
function Jsp(e, t) {
  let n = Qsp(e);
  n.includes("\\") && (n = n.replace(/\\/g, "\\\\"));
  let i;
  switch (t) {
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
function lz_(e, t, n) {
  if (!e) return "";
  if (!t) return e;
  t.match(/[\/\\]$/) && (t = t.slice(0, t.length - 1));
  const i = e.replace(/\\/g, "/").toLowerCase(),
    r = t.replace(/\\/g, "/").toLowerCase();
  return i.includes(r) ? `~${n}${e.slice(t.length + 1)}` : e;
}
function Z4o(e) {
  return e.match(/^['"].*['"]$/) && (e = e.substring(1, e.length - 1)), dp === Wl.Windows && e && e[1] === ":" ? e[0].toUpperCase() + e.substring(1) : e;
}
function eop(e) {
  return !e.strictEnv;
}
var top,
  V8n = W({
    "terminalEnvironment.js"() {
      "use strict";

      I(), qn(), top = /[\u0000-\u001F\u007F]/g;
    }
  });
function nop(e, t) {
  if (t) if (Ho) for (const n in t) {
    let i = n;
    for (const s in e) if (n.toLowerCase() === s.toLowerCase()) {
      i = s;
      break;
    }
    const r = t[n];
    r !== void 0 && iop(e, i, r);
  } else Object.keys(t).forEach(n => {
    const i = t[n];
    i !== void 0 && iop(e, n, i);
  });
}
function iop(e, t, n) {
  typeof n == "string" ? e[t] = n : delete e[t];
}
function uz_(e, t, n, i) {
  e.TERM_PROGRAM = "vscode", t && (e.TERM_PROGRAM_VERSION = t), dz_(e, i) && (e.LANG = hz_(n)), e.COLORTERM = "truecolor";
}
function rop(e, t) {
  if (t) for (const n of Object.keys(t)) {
    const i = t[n];
    i != null && (e[n] = i);
  }
}
async function sop(e, t) {
  return await Promise.all(Object.entries(t).map(async ([n, i]) => {
    if (typeof i == "string") try {
      t[n] = await e(i);
    } catch {
      t[n] = i;
    }
  })), t;
}
function dz_(e, t) {
  if (t === "on") return !0;
  if (t === "auto") {
    const n = e.LANG;
    return !n || n.search(/\.UTF\-8$/) === -1 && n.search(/\.utf8$/) === -1 && n.search(/\.euc.+/) === -1;
  }
  return !1;
}
function hz_(e) {
  const t = e ? e.split("-") : [],
    n = t.length;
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
    t[0] in i && t.push(i[t[0]]);
  } else t[1] = t[1].toUpperCase();
  return t.join("_") + ".UTF-8";
}
async function pz_(e, t, n, i, r, s) {
  if (e.cwd) {
    const a = typeof e.cwd == "object" ? e.cwd.fsPath : e.cwd,
      c = await oop(a, n);
    return Z4o(c || a);
  }
  let o;
  return !e.ignoreConfigurationCwd && r && (n && (r = await oop(r, n, s)), r && (nN(r) ? o = r : i && (o = Lw(i.fsPath, r)))), o || (o = i ? i.fsPath : t || ""), Z4o(o);
}
async function oop(e, t, n) {
  if (t) try {
    return await t(e);
  } catch (i) {
    n?.error("Could not resolve terminal cwd", i);
    return;
  }
  return e;
}
function aop(e, t, n) {
  if (n) return i => n.resolveWithEnvironment(t, e, i);
}
async function cop(e, t, n, i, r, s) {
  const o = {};
  if (e.strictEnv) rop(o, e.env);else {
    rop(o, s);
    const a = {
      ...t
    };
    n && (a && (await sop(n, a)), e.env && (await sop(n, e.env))), Di && (o.VSCODE_NODE_OPTIONS && (o.NODE_OPTIONS = o.VSCODE_NODE_OPTIONS, delete o.VSCODE_NODE_OPTIONS), o.VSCODE_NODE_REPL_EXTERNAL_MODULE && (o.NODE_REPL_EXTERNAL_MODULE = o.VSCODE_NODE_REPL_EXTERNAL_MODULE, delete o.VSCODE_NODE_REPL_EXTERNAL_MODULE)), az_(o, "VSCODE_IPC_HOOK_CLI"), nop(o, a), nop(o, e.env), uz_(o, i, nw, r);
  }
  return o;
}
async function lop(e, t, n, i, r, s, o = Ho) {
  let a;
  if (ns(e) ? a = e : (a = e.fsPath, o && s !== Wl.Windows ? a = a.replace(/\\/g, "/") : !o && s === Wl.Windows && (a = a.replace(/\//g, "\\"))), a = Qsp(a), !t) return a;
  const c = a.includes(" "),
    l = a.includes("(") || a.includes(")"),
    u = du(t, ".exe"),
    h = u === "pwsh" || n === "pwsh" || u === "powershell" || n === "powershell";
  if (h && (c || a.includes("'"))) return `& '${a.replace(/'/g, "''")}'`;
  if (l && h) return `& '${a}'`;
  if (s === Wl.Windows) {
    if (i !== void 0) return i === "gitbash" ? Jsp(a.replace(/\\/g, "/"), i) : i === "wsl" ? r?.getWslPath(a, "win-to-unix") || a : c ? `"${a}"` : a;
    const p = t.toLowerCase();
    return p.includes("wsl") || p.includes("bash.exe") && !p.toLowerCase().includes("git") ? r?.getWslPath(a, "win-to-unix") || a : c ? `"${a}"` : a;
  }
  return Jsp(a, i);
}
async function mz_(e, t, n, i, r = Ho) {
  let s = ns(e) ? e : e.fsPath;
  return i === Wl.Windows ? n === "wsl" ? t.getWslPath(s.replaceAll("/", "\\"), "win-to-unix") : n === "gitbash" ? s.replaceAll("\\", "/").replace(/^([a-zA-Z]):\//, "/$1/") : (s = ns(e) ? s : rgt(e, !0), r ? s : s.replaceAll("/", "\\")) : r ? s.replaceAll("\\", "/") : s;
}
function fdr(e, t, n) {
  const i = typeof e == "string" ? Ae.parse(e) : e;
  let r = i ? t.getWorkspaceFolder(i) ?? void 0 : void 0;
  if (!r) {
    const s = n.getLastActiveWorkspaceRoot();
    r = s ? t.getWorkspaceFolder(s) ?? void 0 : void 0;
  }
  return r;
}
var vdr = W({
  "terminalEnvironment.js"() {
    "use strict";

    I(), ga(), Qt(), gdr(), qn(), V8n(), Ir();
  }
});
function gz_(e, t) {
  const n = e.length;
  let i = 0,
    r = 0;
  for (; r < n;) {
    const s = e.indexOf(uop, r);
    if (s === -1 || s + 7 >= n) break;
    const o = e.charCodeAt(s + 2),
      a = e.charCodeAt(s + 3),
      c = e.charCodeAt(s + 4),
      l = e.charCodeAt(s + 5);
    if (o !== 49 && o !== 54 || a !== 51 || c !== 51 || l !== 59) {
      r = s + 2;
      continue;
    }
    const u = e.charCodeAt(s + 6);
    if (u === 67) {
      if (e.charCodeAt(s + 7) === 7) {
        t(e.substring(i, s)), t(e.substring(s, s + 8)), i = s + 8, r = i;
        continue;
      }
      r = s + 2;
      continue;
    }
    if (u === 68) {
      if (e.charCodeAt(s + 7) === 7) {
        t(e.substring(i, s)), t(e.substring(s, s + 8)), i = s + 8, r = i;
        continue;
      }
      if (e.charCodeAt(s + 7) === 59 && s + 8 < n) {
        const h = e.charCodeAt(s + 8);
        if (h >= 48 && h <= 57) {
          let p = s + 9;
          for (; p < n;) {
            const g = e.charCodeAt(p);
            if (g < 48 || g > 57) break;
            p++;
          }
          if (p < n && e.charCodeAt(p) === 7) {
            t(e.substring(i, s)), t(e.substring(s, p + 1)), i = p + 1, r = i;
            continue;
          }
        }
      }
      r = s + 2;
      continue;
    }
    r = s + 2;
  }
  return e.substring(i);
}
var uop,
  fz_ = W({
    "terminalProcessDataSegment.js"() {
      "use strict";

      I(), uop = "\x1B]";
    }
  }),
  vz_ = W({
    "iconSelectBox.css"() {}
  }),
  Q4o,
  dop,
  _z_ = W({
    "iconSelectBox.js"() {
      "use strict";

      I(), vz_(), Jt(), gS(), sG(), kx(), Ct(), we(), Ar(), ut(), Pve(), Q4o = class _Zm extends Ee {
        constructor(t) {
          super(), this.options = t, this.domId = `icon_select_box_id_${++_Zm.InstanceCount}`, this._onDidSelect = this._register(new be()), this.onDidSelect = this._onDidSelect.event, this.renderedIcons = [], this.focusedItemIndex = 0, this.numberOfElementsPerRow = 1, this.iconContainerWidth = 36, this.iconContainerHeight = 36, this.domNode = ze(".icon-select-box"), this._register(this.create());
        }
        create() {
          const t = new We(),
            n = Ze(this.domNode, ze(".icon-select-box-container"));
          n.style.margin = "10px 15px";
          const i = Ze(n, ze(".icon-select-input-container"));
          i.style.paddingBottom = "10px", this.inputBox = t.add(new L5(i, void 0, {
            placeholder: k(17, null),
            inputBoxStyles: this.options.inputBoxStyles
          }));
          const r = this.iconsContainer = ze(".icon-select-icons-container", {
            id: `${this.domId}_icons`
          });
          r.role = "listbox", r.tabIndex = 0, this.scrollableElement = t.add(new JO(r, {
            useShadows: !1,
            horizontal: 2
          })), Ze(n, this.scrollableElement.getDomNode()), this.options.showIconInfo && (this.iconIdElement = this._register(new nT(Ze(Ze(n, ze(".icon-select-id-container")), ze(".icon-select-id-label")))));
          const s = t.add(new on());
          return s.value = this.renderIcons(this.options.icons, [], r), this.scrollableElement.scanDomNode(), t.add(this.inputBox.onDidChange(o => {
            const a = [],
              c = [];
            for (const l of this.options.icons) {
              const u = this.matchesContiguous(o, l.id);
              u && (a.push(l), c.push(u));
            }
            a.length && (s.value = this.renderIcons(a, c, r), this.scrollableElement?.scanDomNode());
          })), this.inputBox.inputElement.role = "combobox", this.inputBox.inputElement.ariaHasPopup = "menu", this.inputBox.inputElement.ariaAutoComplete = "list", this.inputBox.inputElement.ariaExpanded = "true", this.inputBox.inputElement.setAttribute("aria-controls", r.id), t;
        }
        renderIcons(t, n, i) {
          const r = new We();
          Hd(i);
          const s = this.renderedIcons[this.focusedItemIndex]?.icon;
          let o = 0;
          const a = [];
          if (t.length) for (let c = 0; c < t.length; c++) {
            const l = t[c],
              u = Ze(i, ze(".icon-container", {
                id: `${this.domId}_icons_${c}`
              }));
            u.style.width = `${this.iconContainerWidth}px`, u.style.height = `${this.iconContainerHeight}px`, u.title = l.id, u.role = "button", u.setAttribute("aria-setsize", `${t.length}`), u.setAttribute("aria-posinset", `${c + 1}`), Ze(u, ze(Ft.asCSSSelector(l))), a.push({
              icon: l,
              element: u,
              highlightMatches: n[c]
            }), r.add(Yt(u, On.CLICK, h => {
              h.stopPropagation(), this.setSelection(c);
            })), l === s && (o = c);
          } else {
            const c = k(18, null);
            Ze(i, ze(".icon-no-results", void 0, c)), Gy(c);
          }
          return this.renderedIcons.splice(0, this.renderedIcons.length, ...a), this.focusIcon(o), r;
        }
        focusIcon(t) {
          const n = this.renderedIcons[this.focusedItemIndex];
          n && n.element.classList.remove("focused"), this.focusedItemIndex = t;
          const i = this.renderedIcons[t];
          i && i.element.classList.add("focused"), this.inputBox && (i ? this.inputBox.inputElement.setAttribute("aria-activedescendant", i.element.id) : this.inputBox.inputElement.removeAttribute("aria-activedescendant")), this.iconIdElement && (i ? this.iconIdElement.set(i.icon.id, i.highlightMatches) : this.iconIdElement.set("")), this.reveal(t);
        }
        reveal(t) {
          if (!this.scrollableElement || t < 0 || t >= this.renderedIcons.length) return;
          const n = this.renderedIcons[t].element;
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
        matchesContiguous(t, n) {
          const i = n.toLowerCase().indexOf(t.toLowerCase());
          return i !== -1 ? [{
            start: i,
            end: i + t.length
          }] : null;
        }
        layout(t) {
          this.domNode.style.width = `${t.width}px`, this.domNode.style.height = `${t.height}px`;
          const n = t.width - 30;
          if (this.numberOfElementsPerRow = Math.floor(n / this.iconContainerWidth), this.numberOfElementsPerRow === 0) throw new Error("Insufficient width");
          const i = n % this.iconContainerWidth,
            r = Math.floor(i / this.numberOfElementsPerRow);
          for (const {
            element: o
          } of this.renderedIcons) o.style.marginRight = `${r}px`;
          const s = i % this.numberOfElementsPerRow;
          this.iconsContainer && (this.iconsContainer.style.paddingLeft = `${Math.floor(s / 2)}px`, this.iconsContainer.style.paddingRight = `${Math.ceil(s / 2)}px`), this.scrollableElement && (this.scrollableElement.getDomNode().style.height = `${this.iconIdElement ? t.height - 80 : t.height - 40}px`, this.scrollableElement.scanDomNode());
        }
        getFocus() {
          return [this.focusedItemIndex];
        }
        setSelection(t) {
          if (t < 0 || t >= this.renderedIcons.length) throw new Error(`Invalid index ${t}`);
          this.focusIcon(t), this._onDidSelect.fire(this.renderedIcons[t].icon);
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
          let t = this.focusedItemIndex + this.numberOfElementsPerRow;
          t >= this.renderedIcons.length && (t = (t + 1) % this.numberOfElementsPerRow, t = t >= this.renderedIcons.length ? 0 : t), this.focusIcon(t);
        }
        focusPreviousRow() {
          let t = this.focusedItemIndex - this.numberOfElementsPerRow;
          if (t < 0) {
            const n = Math.floor(this.renderedIcons.length / this.numberOfElementsPerRow);
            t = this.focusedItemIndex + this.numberOfElementsPerRow * n - 1, t = t < 0 ? this.renderedIcons.length - 1 : t >= this.renderedIcons.length ? t - this.numberOfElementsPerRow : t;
          }
          this.focusIcon(t);
        }
        getFocusedIcon() {
          return this.renderedIcons[this.focusedItemIndex].icon;
        }
      }, Q4o.InstanceCount = 0, dop = Q4o;
    }
  }),
  WEt,
  _dr,
  bdr,
  $ye,
  hop = W({
    "iconSelectBox.js"() {
      "use strict";

      I(), _z_(), Hr(), Jt(), dn(), ob(), WEt = new Mt("iconSelectBoxFocus", !0), _dr = new Mt("iconSelectBoxInputFocus", !0), bdr = new Mt("iconSelectBoxInputEmpty", !0), $ye = class extends dop {
        static getFocusedWidget() {
          return $ye.focusedWidget;
        }
        constructor(e, t) {
          if (super(e), this.contextKeyService = this._register(t.createScoped(this.domNode)), WEt.bindTo(this.contextKeyService), this.inputFocusContextKey = _dr.bindTo(this.contextKeyService), this.inputEmptyContextKey = bdr.bindTo(this.contextKeyService), this.inputBox) {
            const n = this._register(uw(this.inputBox.inputElement));
            this._register(n.onDidFocus(() => this.inputFocusContextKey.set(!0))), this._register(n.onDidBlur(() => this.inputFocusContextKey.set(!1))), this._register(this.inputBox.onDidChange(() => this.inputEmptyContextKey.set(this.inputBox?.value.length === 0)));
          }
        }
        focus() {
          super.focus(), $ye.focusedWidget = this;
        }
      }, $ye = re([C(1, Tn)], $ye), rs.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusUp",
        weight: 200,
        when: WEt,
        primary: ve.UpArrow,
        handler: () => {
          const e = $ye.getFocusedWidget();
          e && e.focusPreviousRow();
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusDown",
        weight: 200,
        when: WEt,
        primary: ve.DownArrow,
        handler: () => {
          const e = $ye.getFocusedWidget();
          e && e.focusNextRow();
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusNext",
        weight: 200,
        when: he.and(WEt, he.or(bdr, _dr.toNegated())),
        primary: ve.RightArrow,
        handler: () => {
          const e = $ye.getFocusedWidget();
          e && e.focusNext();
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "iconSelectBox.focusPrevious",
        weight: 200,
        when: he.and(WEt, he.or(bdr, _dr.toNegated())),
        primary: ve.LeftArrow,
        handler: () => {
          const e = $ye.getFocusedWidget();
          e && e.focusPrevious();
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "iconSelectBox.selectFocused",
        weight: 200,
        when: WEt,
        primary: ve.Enter,
        handler: () => {
          const e = $ye.getFocusedWidget();
          e && e.setSelection(e.getFocus()[0]);
        }
      });
    }
  }),
  pop,
  ydr,
  bz_ = W({
    "terminalIconPicker.js"() {
      "use strict";

      I(), Jt(), Rb(), y$c(), zC(), we(), yu(), nt(), DI(), rf(), hh(), hop(), pop = new zf(() => {
        const e = u0e().getIcons(),
          t = new Set();
        return e.filter(i => i.id === xrs.blank.id || !("fontCharacter" in i.defaults) || t.has(i.defaults.fontCharacter) ? !1 : (t.add(i.defaults.fontCharacter), !0));
      }), ydr = class extends Ee {
        constructor(e, t, n) {
          super(), this._hoverService = t, this._layoutService = n, this._iconSelectBox = e.createInstance($ye, {
            icons: pop.value,
            inputBoxStyles: uN
          });
        }
        async pickIcons() {
          const e = new Pc(486, 260);
          return new Promise(t => {
            this._register(this._iconSelectBox.onDidSelect(s => {
              t(s), this._iconSelectBox.dispose();
            })), this._iconSelectBox.clearInput();
            const n = _C().body,
              i = n.getBoundingClientRect(),
              r = this._hoverService.showInstantHover({
                content: this._iconSelectBox.domNode,
                target: {
                  targetElements: [n],
                  x: i.left + (i.width - e.width) / 2,
                  y: i.top + this._layoutService.activeContainerOffset.quickPickTop - 2
                },
                position: {
                  hoverPosition: Al.BELOW
                },
                persistence: {
                  sticky: !0
                }
              }, !0);
            r && this._register(r), this._iconSelectBox.layout(e), this._iconSelectBox.focus();
          });
        }
      }, ydr = re([C(0, wt), C(1, _a), C(2, kC)], ydr);
    }
  }),
  mop,
  yz_ = W({
    "naiveCwdDetectionCapability.js"() {
      "use strict";

      I(), Ct(), mop = class {
        constructor(e) {
          this._process = e, this.type = 1, this._cwd = "", this._onDidChangeCwd = new be(), this.onDidChangeCwd = this._onDidChangeCwd.event;
        }
        async getCwd() {
          if (!this._process) return Promise.resolve("");
          const e = await this._process.getCwd();
          return e !== this._cwd && this._onDidChangeCwd.fire(e), this._cwd = e, this._cwd;
        }
      };
    }
  }),
  gop,
  Sz_ = W({
    "terminalRecorder.js"() {
      "use strict";

      I(), gop = class {
        constructor(e, t) {
          this._totalDataLength = 0, this._entries = [{
            cols: e,
            rows: t,
            data: []
          }];
        }
        handleResize(e, t) {
          if (this._entries.length > 0 && this._entries[this._entries.length - 1].data.length === 0 && this._entries.pop(), this._entries.length > 0) {
            const n = this._entries[this._entries.length - 1];
            if (n.cols === e && n.rows === t) return;
            if (n.cols === 0 && n.rows === 0) {
              n.cols = e, n.rows = t;
              return;
            }
          }
          this._entries.push({
            cols: e,
            rows: t,
            data: []
          });
        }
        handleData(e) {
          for (this._entries[this._entries.length - 1].data.push(e), this._totalDataLength += e.length; this._totalDataLength > 10485760;) {
            const n = this._entries[0],
              i = this._totalDataLength - 10485760;
            i >= n.data[0].length ? (this._totalDataLength -= n.data[0].length, n.data.shift(), n.data.length === 0 && this._entries.shift()) : (n.data[0] = n.data[0].substr(i), this._totalDataLength -= i);
          }
        }
        generateReplayEventSync() {
          return this._entries.forEach(e => {
            e.data.length > 0 && (e.data = [e.data.join("")]);
          }), {
            events: this._entries.map(e => ({
              cols: e.cols,
              rows: e.rows,
              data: e.data[0] ?? ""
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
function fop(e, t, n, i) {
  const r = [`
`],
    s = e.getDescriptionMap(void 0),
    o = e.getDescriptionMap(t);
  for (const a of i) {
    const c = s.get(a);
    c && (r.push(`
- \`${J4o(a, n)}\``), r.push(`: ${c}`));
    const l = o.get(a);
    if (l) {
      const u = c ? ` (${k(10204, null)})` : "";
      r.push(`
- \`${J4o(a, n)}${u}\``), r.push(`: ${l}`);
    }
    !c && !l && r.push(`
- \`${J4o(a, n)}\``);
  }
  return r.join("");
}
function Sdr(e, t) {
  for (const n of t) for (const i of n) e.add(i.extensionIdentifier);
}
function J4o(e, t) {
  return t.extensions.find(n => n.id === e)?.displayName || e;
}
var q8n,
  JXt,
  kz_ = W({
    "environmentVariableInfo.js"() {
      "use strict";

      I(), rg(), ut(), Si(), Zp(), wi(), mc(), q8n = class {
        constructor(e, t, n, i, r) {
          this._diff = e, this._terminalId = t, this._collection = n, this._terminalService = i, this._extensionService = r, this.requiresAction = !0;
        }
        _getInfo(e) {
          const t = new Set();
          Sdr(t, this._diff.added.values()), Sdr(t, this._diff.removed.values()), Sdr(t, this._diff.changed.values());
          let n = k(10200, null);
          return n += fop(this._collection, e, this._extensionService, t), n;
        }
        _getActions() {
          return [{
            label: k(10201, null),
            run: () => this._terminalService.getInstanceFromId(this._terminalId)?.relaunch(),
            commandId: "workbench.action.terminal.relaunch"
          }];
        }
        getStatus(e) {
          return {
            id: "relaunch-needed",
            severity: Ws.Warning,
            icon: Oe.warning,
            tooltip: this._getInfo(e),
            hoverActions: this._getActions()
          };
        }
      }, q8n = re([C(3, Af), C(4, Ua)], q8n), JXt = class {
        constructor(e, t, n) {
          this._collection = e, this._commandService = t, this._extensionService = n, this.requiresAction = !1;
        }
        _getInfo(e) {
          const t = new Set();
          Sdr(t, this._collection.getVariableMap(e).values());
          let n = k(10202, null);
          return n += fop(this._collection, e, this._extensionService, t), n;
        }
        _getActions(e) {
          return [{
            label: k(10203, null),
            run: () => this._commandService.executeCommand("workbench.action.terminal.showEnvironmentContributions", e),
            commandId: "workbench.action.terminal.showEnvironmentContributions"
          }];
        }
        getStatus(e) {
          return {
            id: "env-var-info-changes-active",
            severity: Ws.Info,
            tooltip: void 0,
            detailedTooltip: this._getInfo(e),
            hoverActions: this._getActions(e)
          };
        }
      }, JXt = re([C(1, Wn), C(2, Ua)], JXt);
    }
  }),
  eZt,
  z8n = W({
    "environmentVariable.js"() {
      "use strict";

      I(), nt(), eZt = vn("environmentVariableService");
    }
  }),
  JEe,
  vop = W({
    "environmentVariable.js"() {
      "use strict";

      I(), JEe = (e => (e[e.Replace = 1] = "Replace", e[e.Append = 2] = "Append", e[e.Prepend = 3] = "Prepend", e))(JEe || {});
    }
  });
function _op(e, t, n = !1) {
  return e.scope ? !!(e.scope.workspaceFolder && t?.workspaceFolder && e.scope.workspaceFolder.index === t.workspaceFolder.index) : n ? t === e.scope : !0;
}
function bop(e, t) {
  if (!t) return e;
  const n = new Set();
  t.forEach(r => n.add(r.extensionIdentifier));
  const i = [];
  return e.forEach(r => {
    n.has(r.extensionIdentifier) || i.push(r);
  }), i.length === 0 ? void 0 : i;
}
function wz_(e, t) {
  if (!t) return;
  const n = new Map();
  t.forEach(r => n.set(r.extensionIdentifier, r));
  const i = [];
  return e.forEach(r => {
    const s = n.get(r.extensionIdentifier);
    s && (r.type !== s.type || r.value !== s.value || r.scope?.workspaceFolder?.index !== s.scope?.workspaceFolder?.index) && i.push(s);
  }), i.length === 0 ? void 0 : i;
}