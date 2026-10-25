rs.registerCommandAndKeybindingRule({
  id: fFe,
  weight: 200,
  primary: Me.Shift | ve.F5,
  when: he.and(zae, DS),
  handler: (e, t, n) => gwa(e, t, n, !0)
}), xi.registerCommand({
  id: cEr,
  handler: (e, t, n) => gwa(e, t, n, !0, !0)
}), rs.registerCommandAndKeybindingRule({
  id: QSe,
  weight: 200,
  primary: Me.Shift | ve.F5,
  when: he.and(zae.toNegated(), DS),
  handler: (e, t, n) => gwa(e, t, n, !1)
}), xi.registerCommand({
  id: cIm,
  handler: async (e, t, n) => {
    const i = e.get(nu),
      r = e.get(pi),
      s = SIm(i, n);
    if (s) try {
      await s.restart();
    } catch (o) {
      r.error(o);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: eMt,
  weight: 210,
  primary: ve.F5,
  when: O_.isEqualTo("stopped"),
  handler: async (e, t, n) => {
    await Tme(e, n, i => i.continue());
  }
}), xi.registerCommand({
  id: gIm,
  handler: async e => {
    await itk(e);
  }
}), xi.registerCommand({
  id: "debug.startFromConfig",
  handler: async (e, t) => {
    await e.get(nu).startDebugging(void 0, t);
  }
}), xi.registerCommand({
  id: uEr,
  handler: async (e, t) => {
    const n = e.get(nu),
      i = e.get(hn),
      r = n.getModel().getSessions().find(o => o.parentSession === t && o.state === 2);
    r && t.state !== 2 && (t = r), await n.focusStackFrame(void 0, void 0, t, {
      explicit: !0
    });
    const s = n.getViewModel().focusedStackFrame;
    s && (await s.openInEditor(i, !0));
  }
}), xi.registerCommand({
  id: din,
  handler: async (e, t, n) => {
    const i = e.get(Vs),
      r = e.get(nu);
    if (t) {
      const s = r.getConfigurationManager(),
        o = await s.getDynamicProviders();
      for (const a of o) if (a.type === t) {
        const c = await a.pick();
        if (c) {
          await s.selectConfiguration(c.launch, c.config.name, c.config, {
            type: a.type
          }), r.startDebugging(c.launch, c.config, {
            noDebug: n?.noDebug,
            startedByUser: !0
          });
          return;
        }
      }
    }
    i.quickAccess.show(dwa);
  }
}), xi.registerCommand({
  id: rwa,
  handler: async e => {
    e.get(Vs).quickAccess.show(hwa);
  }
}), xi.registerCommand({
  id: lIm,
  handler: async e => {
    otk(e, din);
  }
}), rs.registerCommandAndKeybindingRule({
  id: YGe,
  weight: 200,
  primary: ve.F5,
  when: he.and(PS, O_.isEqualTo("inactive")),
  handler: async (e, t) => {
    const n = e.get(nu);
    await Tta(e.get(qt), e.get(hn));
    const {
        launch: i,
        name: r,
        getConfig: s
      } = n.getConfigurationManager().selectedConfiguration,
      o = await s(),
      a = o ? Object.assign(lu(o), t?.config) : r;
    await n.startDebugging(i, a, {
      noDebug: t?.noDebug,
      startedByUser: !0
    }, !1);
  }
}), rs.registerCommandAndKeybindingRule({
  id: dEr,
  weight: 200,
  primary: Me.CtrlCmd | ve.F5,
  mac: {
    primary: Me.WinCtrl | ve.F5
  },
  when: he.and(PS, O_.notEqualsTo(Oot(1))),
  handler: async e => {
    await e.get(Wn).executeCommand(YGe, {
      noDebug: !0
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.toggleBreakpoint",
  weight: 205,
  when: he.and(Wbr, VU.toNegated()),
  primary: ve.Space,
  handler: e => {
    const t = e.get(fu),
      n = e.get(nu),
      i = t.lastFocusedList;
    if (i instanceof gR) {
      const r = i.getFocusedElements();
      r && r.length && n.enableOrDisableBreakpoints(!r[0].enabled, r[0]);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.enableOrDisableBreakpoint",
  weight: 200,
  primary: void 0,
  when: mn.editorTextFocus,
  handler: e => {
    const t = e.get(nu),
      i = e.get(hn).activeTextEditorControl;
    if (Wp(i)) {
      const r = i.getModel();
      if (r) {
        const s = i.getPosition();
        if (s) {
          const o = t.getModel().getBreakpoints({
            uri: r.uri,
            lineNumber: s.lineNumber
          });
          o.length && t.enableOrDisableBreakpoints(!o[0].enabled, o[0]);
        }
      }
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: uIm,
  weight: 205,
  when: mta,
  primary: ve.F2,
  mac: {
    primary: ve.Enter
  },
  handler: (e, t) => {
    const n = e.get(nu);
    if (!(t instanceof KR)) {
      const r = e.get(fu).lastFocusedList;
      if (r) {
        const s = r.getFocus();
        Array.isArray(s) && s[0] instanceof KR && (t = s[0]);
      }
    }
    t instanceof KR && n.getViewModel().setSelectedExpression(t, !1);
  }
}), xi.registerCommand({
  id: dIm,
  handler: async (e, t) => {
    const n = e.get(nu);
    (t instanceof KR || t instanceof Yx) && n.getViewModel().setSelectedExpression(t, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.setVariable",
  weight: 205,
  when: aWp,
  primary: ve.F2,
  mac: {
    primary: ve.Enter
  },
  handler: e => {
    const t = e.get(fu),
      n = e.get(nu),
      i = t.lastFocusedList;
    if (i) {
      const r = i.getFocus();
      Array.isArray(r) && r[0] instanceof Yx && n.getViewModel().setSelectedExpression(r[0], !1);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: hIm,
  weight: 200,
  when: he.and(mta, jbr.toNegated()),
  primary: ve.Delete,
  mac: {
    primary: Me.CtrlCmd | ve.Backspace
  },
  handler: (e, t) => {
    const n = e.get(nu);
    if (t instanceof KR) {
      n.removeWatchExpressions(t.getId());
      return;
    }
    const r = e.get(fu).lastFocusedList;
    if (r) {
      let s = r.getFocus();
      if (Array.isArray(s) && s[0] instanceof KR) {
        const o = r.getSelection();
        o && o.indexOf(s[0]) >= 0 && (s = o), s.forEach(a => n.removeWatchExpressions(a.getId()));
      }
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.removeBreakpoint",
  weight: 200,
  when: he.and(Wbr, cWp.toNegated()),
  primary: ve.Delete,
  mac: {
    primary: Me.CtrlCmd | ve.Backspace
  },
  handler: e => {
    const t = e.get(fu),
      n = e.get(nu),
      i = t.lastFocusedList;
    if (i instanceof gR) {
      const r = i.getFocusedElements(),
        s = r.length ? r[0] : void 0;
      s instanceof Hz ? n.removeBreakpoints(s.getId()) : s instanceof Kae ? n.removeFunctionBreakpoints(s.getId()) : s instanceof nme && n.removeDataBreakpoints(s.getId());
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.installAdditionalDebuggers",
  weight: 200,
  when: void 0,
  primary: void 0,
  handler: async (e, t) => {
    const n = e.get(mh);
    let i = "@category:debuggers";
    return typeof t == "string" && (i += ` ${t}`), n.openSearch(i);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: oEr,
      title: De(5669, "Add Configuration..."),
      category: $Yn,
      f1: !0,
      menu: {
        id: Le.EditorContent,
        when: he.and(he.regex(Ru.Path.key, /\.vscode[/\\]launch\.json$/), Uv.isEqualTo(MEt))
      }
    });
  }
  async run(t, n) {
    const i = t.get(nu).getConfigurationManager(),
      r = i.getLaunches().find(s => s.uri.toString() === n) || i.selectedConfiguration.launch;
    if (r) {
      const {
        editor: s,
        created: o
      } = await r.openConfigFile({
        preserveFocus: !1
      });
      if (s && !o) {
        const a = s.getControl();
        a && (await a.getContribution(OJt)?.addLaunchConfiguration());
      }
    }
  }
});
var Itk = e => {
  const t = e.get(nu),
    i = e.get(hn).activeTextEditorControl;
  if (Wp(i)) {
    const r = i.getPosition();
    if (r && i.hasModel() && t.canSetBreakpointsIn(i.getModel())) {
      const s = i.getModel().uri;
      t.getModel().getBreakpoints({
        lineNumber: r.lineNumber,
        uri: s
      }).some(a => a.sessionAgnosticData.column === r.column || !a.column && r.column <= 1) || t.addBreakpoints(s, [{
        lineNumber: r.lineNumber,
        column: r.column > 1 ? r.column : void 0
      }]);
    }
  }
};
rs.registerCommandAndKeybindingRule({
  weight: 200,
  primary: Me.Shift | ve.F9,
  when: mn.editorTextFocus,
  id: aEr,
  handler: Itk
}), Fn.appendMenuItem(Le.EditorContext, {
  command: {
    id: aEr,
    title: k(5639, null),
    category: $Yn
  },
  when: he.and(DS, wrt.toNegated(), mn.editorTextFocus),
  group: "debug",
  order: 1
}), rs.registerCommandAndKeybindingRule({
  id: "debug.openBreakpointToSide",
  weight: 200,
  when: Wbr,
  primary: Me.CtrlCmd | ve.Enter,
  secondary: [Me.Alt | ve.Enter],
  handler: e => {
    const n = e.get(fu).lastFocusedList;
    if (n instanceof gR) {
      const i = n.getFocusedElements();
      if (i.length && i[0] instanceof Hz) return sEr(i[0], !0, !1, !0, e.get(nu), e.get(hn));
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "debug.openView",
  weight: 200,
  when: PS.toNegated(),
  primary: ve.F5,
  secondary: [Me.CtrlCmd | ve.F5],
  handler: async e => {
    await e.get(UC).openPaneComposite(PH, 0, !0);
  }
}), I(), Jt(), jg(), Ff(), Hr(), hi(), ga(), qn(), Qt(), ut(), Sn(), Wi(), yu(), lo(), B2(), $i(), jr(), Tu(), Ag();
var IIm = "\\u0000-\\u0020\\u007f-\\u009f",
  xtk = new RegExp("(?:[a-zA-Z][a-zA-Z0-9+.-]{2,}:\\/\\/|data:|www\\.)[^\\s" + IIm + '"]{2,}[^\\s' + IIm + `"')}\\],:;.!?]`, "ug"),
  Atk = /(?:[a-zA-Z]:(?:(?:\\|\/)[\w\.-]*)+)/,
  Rtk = /(?:(?:\~|\.)(?:(?:\\|\/)[\w\.-]*)+)/,
  Mtk = new RegExp(`(${Atk.source}|${Rtk.source})`),
  Dtk = /((?:\~|\.)?(?:\/[\w\.-]*)+)/,
  Ptk = /(?:\:([\d]+))?(?:\:([\d]+))?/,
  Ltk = new RegExp(`${Ho ? Mtk.source : Dtk.source}${Ptk.source}`, "g"),
  Ntk = /:([\d]+)(?::([\d]+))?$/,
  Otk = 2e3,
  pEr = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.editorService = e, this.fileService = t, this.openerService = n, this.pathService = i, this.tunnelService = r, this.environmentService = s, this.configurationService = o, this.hoverService = a;
    }
    linkify(e, t, n, i, r, s) {
      return this._linkify(e, t, n, i, r, s);
    }
    _linkify(e, t, n, i, r, s, o) {
      if (t) {
        const c = e.split(`
`);
        for (let h = 0; h < c.length - 1; h++) c[h] = c[h] + `
`;
        c[c.length - 1] || c.pop();
        const l = c.map(h => this._linkify(h, !1, n, i, r, s, o));
        if (l.length === 1) return l[0];
        const u = document.createElement("span");
        return l.forEach(h => u.appendChild(h)), u;
      }
      const a = document.createElement("span");
      for (const c of this.detectLinks(e)) try {
        let l;
        switch (c.kind) {
          case "text":
            l = o ? this.linkifyLocation(c.value, o.locationReference, o.session, r) : document.createTextNode(c.value);
            break;
          case "web":
            l = this.createWebLink(i ? e : void 0, c.value, r);
            break;
          case "path":
            {
              const u = c.captures[0],
                h = c.captures[1] ? Number(c.captures[1]) : 0,
                p = c.captures[2] ? Number(c.captures[2]) : 0;
              l = this.createPathLink(i ? e : void 0, c.value, u, h, p, n, r);
              break;
            }
          default:
            l = document.createTextNode(c.value);
        }
        a.append(...this.applyHighlights(l, c.index, c.value.length, s));
      } catch {
        a.appendChild(document.createTextNode(c.value));
      }
      return a;
    }
    applyHighlights(e, t, n, i) {
      const r = [];
      let s = t;
      const o = t + n;
      for (const a of i || []) {
        if (a.end <= s || a.start >= o) continue;
        a.start > s && (r.push(e.textContent.substring(s - t, a.start - t)), s = a.start);
        const c = Math.min(a.end, o),
          l = e.textContent.substring(s - t, c - t),
          u = document.createElement("span");
        u.classList.add("highlight"), a.extraClasses && u.classList.add(...a.extraClasses), u.textContent = l, r.push(u), s = c;
      }
      return s === t ? ba.single(e) : (s < o && r.push(e.textContent.substring(s - t)), cu(e) ? (Cp(e, ...r), ba.single(e)) : r);
    }
    linkifyLocation(e, t, n, i) {
      const r = this.createLink(e);
      return this.decorateLink(r, void 0, e, i, async s => {
        const o = await n.resolveLocationReference(t);
        await o.source.openInEditor(this.editorService, {
          startLineNumber: o.line,
          startColumn: o.column,
          endLineNumber: o.endLine ?? o.line,
          endColumn: o.endColumn ?? o.column
        }, s);
      }), r;
    }
    makeReferencedLinkDetector(e, t) {
      return {
        linkify: (n, i, r, s, o, a) => this._linkify(n, i, r, s, o, a, {
          locationReference: e,
          session: t
        }),
        linkifyLocation: this.linkifyLocation.bind(this)
      };
    }
    createWebLink(e, t, n) {
      const i = this.createLink(t);
      let r = Ae.parse(t);
      const s = Ntk.exec(r.path);
      return s && (r = r.with({
        path: r.path.slice(0, s.index),
        fragment: `L${s[0].slice(1)}`
      })), this.decorateLink(i, r, e, n, async () => {
        if (r.scheme === ft.file) {
          const o = r.fsPath,
            a = await this.pathService.path,
            c = yM(a.sep === su.sep && Ho ? o.replace(/\\/g, su.sep) : o),
            l = Ae.parse(c);
          if (!(await this.fileService.exists(l))) return;
          await this.editorService.openEditor({
            resource: l,
            options: {
              pinned: !0,
              selection: s ? {
                startLineNumber: +s[1],
                startColumn: +s[2]
              } : void 0
            }
          });
          return;
        }
        this.openerService.open(t, {
          allowTunneling: !!this.environmentService.remoteAuthority && this.configurationService.getValue("remote.forwardOnOpen"),
          githubLinkTelemetrySource: "debug_console_link"
        });
      }), i;
    }
    createPathLink(e, t, n, i, r, s, o) {
      if (n[0] === "/" && n[1] === "/") return document.createTextNode(t);
      const a = {
        selection: {
          startLineNumber: i,
          startColumn: r
        }
      };
      if (n[0] === ".") {
        if (!s) return document.createTextNode(t);
        const u = s.toResource(n),
          h = this.createLink(t);
        return this.decorateLink(h, u, e, o, p => this.editorService.openEditor({
          resource: u,
          options: {
            ...a,
            preserveFocus: p
          }
        })), h;
      }
      if (n[0] === "~") {
        const u = this.pathService.resolvedUserHome;
        u && (n = Lw(u.fsPath, n.substring(1)));
      }
      const c = this.createLink(t);
      c.tabIndex = 0;
      const l = Ae.file(yM(n));
      return this.fileService.stat(l).then(u => {
        u.isDirectory || this.decorateLink(c, l, e, o, h => this.editorService.openEditor({
          resource: l,
          options: {
            ...a,
            preserveFocus: h
          }
        }));
      }).catch(() => {}), c;
    }
    createLink(e) {
      const t = document.createElement("a");
      return t.textContent = e, t;
    }
    decorateLink(e, t, n, i, r) {
      e.classList.add("link");
      const s = t && this.tunnelService.canTunnel(t) ? k(5881, null) : k(5882, null),
        o = e.ariaLabel = n ? k(Di ? 5883 : 5884, null, s, n) : k(Di ? 5885 : 5886, null, s);
      i?.type === 0 ? i.store.add(this.hoverService.setupManagedHover(dh("element"), e, o)) : i?.type !== 2 && (e.title = o), e.onmousemove = a => {
        e.classList.toggle("pointer", Di ? a.metaKey : a.ctrlKey);
      }, e.onmouseleave = () => e.classList.remove("pointer"), e.onclick = a => {
        const c = Ii(e).getSelection();
        !c || c.type === "Range" || (Di ? a.metaKey : a.ctrlKey) && (a.preventDefault(), a.stopImmediatePropagation(), r(!1));
      }, e.onkeydown = a => {
        const c = new Cu(a);
        (c.keyCode === ve.Enter || c.keyCode === ve.Space) && (c.preventDefault(), c.stopPropagation(), r(c.keyCode === ve.Space));
      };
    }
    detectLinks(e) {
      if (e.length > Otk) return [{
        kind: "text",
        value: e,
        captures: [],
        index: 0
      }];
      const t = [xtk, Ltk],
        n = ["web", "path"],
        i = [],
        r = (s, o, a) => {
          if (o >= t.length) {
            i.push({
              value: s,
              kind: "text",
              captures: [],
              index: a
            });
            return;
          }
          const c = t[o];
          let l = 0,
            u;
          for (c.lastIndex = 0; (u = c.exec(s)) !== null;) {
            const p = s.substring(l, u.index);
            p && r(p, o + 1, a + l);
            const g = u[0];
            i.push({
              value: g,
              kind: n[o],
              captures: u.slice(1),
              index: a + u.index
            }), l = u.index + g.length;
          }
          const h = s.substring(l);
          h && r(h, o + 1, a + l);
        };
      return r(e, 0, 0), i;
    }
  };
pEr = re([C(0, hn), C(1, Mi), C(2, zs), C(3, ql), C(4, hL), C(5, nr), C(6, qt), C(7, _a)], pEr);
var Ftk = 1024,
  Btk = /^(true|false)$/i,
  Utk = /^(['"]).*\1$/,
  $tk = Object.keys({
    value: 0,
    unavailable: 0,
    error: 0,
    changed: 0,
    boolean: 0,
    string: 0,
    number: 0
  }),
  nMt = class {
    constructor(e, t, n, i, r) {
      this.commandService = e, this.hoverService = i, this.workbenchCommandRegistry = r, this.linkDetector = n.createInstance(pEr), this.displayType = JW("debug.showVariableTypes", !1, t);
    }
    renderVariable(e, t, n = {}) {
      const i = this.displayType.get(),
        r = Qek(t, n.highlights || []);
      if (t.available) {
        e.type.textContent = "";
        let o = t.name;
        t.value && typeof t.name == "string" && (t.type && i ? (o += ": ", e.type.textContent = t.type + " =") : o += " ="), e.label.set(o, r.name, t.type && !i ? t.type : t.name), e.name.classList.toggle("virtual", t.presentationHint?.kind === "virtual"), e.name.classList.toggle("internal", t.presentationHint?.visibility === "internal");
      } else t.value && typeof t.name == "string" && t.name && e.label.set(":");
      e.expression.classList.toggle("lazy", !!t.presentationHint?.lazy);
      const s = [{
        id: hin,
        args: [t, [t]]
      }];
      return t.evaluateName && s.push({
        id: hEr,
        args: [{
          variable: t
        }]
      }), this.renderValue(e.value, t, {
        showChanged: n.showChanged,
        maxValueLength: Ftk,
        hover: {
          commands: s
        },
        highlights: r.value,
        colorize: !0,
        session: t.getSession()
      });
    }
    renderValue(e, t, n = {}) {
      const i = new We(),
        r = n.session?.rememberedCapabilities?.supportsANSIStyling ?? n.wasANSI ?? !1;
      let s = typeof t == "string" ? t : t.value;
      for (const u of $tk) e.classList.remove(u);
      e.classList.add("value"), s === null || (t instanceof KR || t instanceof Yx || t instanceof YRt) && !t.available ? (e.classList.add("unavailable"), s !== KR.DEFAULT_VALUE && e.classList.add("error")) : (typeof t != "string" && n.showChanged && t.valueChanged && s !== KR.DEFAULT_VALUE && (e.classList.add("changed"), t.valueChanged = !1), n.colorize && typeof t != "string" && (t.type === "number" || t.type === "boolean" || t.type === "string" ? e.classList.add(t.type) : isNaN(+s) ? Btk.test(s) ? e.classList.add("boolean") : Utk.test(s) && e.classList.add("string") : e.classList.add("number"))), n.maxValueLength && s && s.length > n.maxValueLength && (s = s.substring(0, n.maxValueLength) + "..."), s || (s = "");
      const o = n.session ?? (t instanceof Fot ? t.getSession() : void 0),
        a = n.hover === !1 ? {
          type: 0,
          store: i
        } : {
          type: 2
        };
      Hd(e);
      const c = n.locationReference ?? (t instanceof Fot && t.valueLocationReference);
      let l = this.linkDetector;
      if (c && o && (l = this.linkDetector.makeReferencedLinkDetector(c, o)), r ? e.appendChild(GEm(s, l, o ? o.root : void 0, n.highlights)) : e.appendChild(l.linkify(s, !1, o?.root, !0, a, n.highlights)), n.hover !== !1) {
        const {
          commands: u = []
        } = n.hover || {};
        i.add(this.hoverService.setupManagedHover(dh("mouse"), e, () => {
          const h = ze("div"),
            p = ze("div.hover-row"),
            g = Ze(p, ze("div.hover-contents")),
            f = Ze(g, ze("pre.debug-var-hover-pre"));
          return r ? f.appendChild(GEm(s, this.linkDetector, o ? o.root : void 0, n.highlights)) : f.textContent = s, h.appendChild(p), h;
        }, {
          actions: u.map(({
            id: h,
            args: p
          }) => {
            const g = this.workbenchCommandRegistry.getCommand(h)?.metadata?.description;
            return {
              label: typeof g == "string" ? g : g ? g.value : h,
              commandId: h,
              run: () => this.commandService.executeCommand(h, ...p)
            };
          })
        }));
      }
      return i;
    }
  };
nMt = re([C(0, Wn), C(1, qt), C(2, wt), C(3, _a), C(4, f4)], nMt);
var fwa = ze,
  Htk = 1024,
  Wtk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return min.ID;
    }
  },
  min = class {
    get templateId() {
      return min.ID;
    }
    constructor(e) {
      this.expressionRenderer = e.createInstance(nMt);
    }
    renderTemplate(e) {
      const t = Ze(e, fwa(".expression")),
        n = Ze(t, fwa("span.name")),
        i = Ze(t, fwa("span.value"));
      return {
        expression: t,
        name: n,
        value: i,
        elementDisposables: new We()
      };
    }
    renderElement(e, t, n) {
      const i = e.element.value.trim() !== "" ? `${e.element.name}:` : e.element.name;
      n.name.textContent = i, n.name.title = e.element.type ?? "", n.elementDisposables.add(this.expressionRenderer.renderValue(n.value, e.element, {
        colorize: !0,
        maxValueLength: Htk,
        session: void 0
      }));
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.elementDisposables.dispose();
    }
  };
min.ID = "variableElement", min = re([C(0, wt)], min);
var Gtk = class {
  getWidgetAriaLabel() {
    return k(7963, null);
  }
  getAriaLabel(e) {
    return k(7964, null, e.name, e.value);
  }
};
Kg(), $i(), ZZ();
var _ct = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(e, r, s, a, o, l, c, u, g, f), this.editorService = t, this.notebookKernelService = n, this.notebookExecutionStateService = i, this.quickInputService = h, this.commandService = p, this.menuService = v, this._register(this.editorService.onDidActiveEditorChange(() => this.handleActiveEditorChange())), this._register(this.notebookKernelService.onDidNotebookVariablesUpdate(this.handleVariablesChanged.bind(this))), this._register(this.notebookExecutionStateService.onDidChangeExecution(this.handleExecutionStateChange.bind(this))), this._register(this.editorService.onDidCloseEditor(b => this.handleCloseEditor(b))), this.handleActiveEditorChange(!1), this.dataSource = new zek(this.notebookKernelService), this.updateScheduler = new sc(() => this.tree?.updateChildren(), 100);
  }
  renderBody(e) {
    super.renderBody(e), this.element.classList.add("debug-pane"), this.tree = this.instantiationService.createInstance(qU, "notebookVariablesTree", e, new Wtk(), [this.instantiationService.createInstance(min)], this.dataSource, {
      accessibilityProvider: new Gtk(),
      identityProvider: {
        getId: t => t.id
      }
    }), this.tree.layout(), this.activeNotebook && this.tree.setInput({
      kind: "root",
      notebook: this.activeNotebook
    }), this._register(this.tree.onContextMenu(t => this.onContextMenu(t)));
  }
  onContextMenu(e) {
    if (!e.element) return;
    const t = e.element,
      n = {
        source: t.notebook.uri.toString(),
        name: t.name,
        value: t.value,
        type: t.type,
        expression: t.expression,
        language: t.language,
        extensionId: t.extensionId
      },
      i = this.contextKeyService.createOverlay([[vWp.key, t.name], [kta.key, t.value], [fWp.key, t.type], [Txy.key, t.interfaces], [Exy.key, t.language], [Ixy.key, t.extensionId]]),
      r = this.menuService.getMenuActions(Le.NotebookVariablesContext, i, {
        arg: n,
        shouldForwardArgs: !0
      }),
      s = yse(r);
    this.contextMenuService.showContextMenu({
      getAnchor: () => e.anchor,
      getActions: () => s
    });
  }
  focus() {
    super.focus(), this.tree?.domFocus();
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.tree?.layout(e, t);
  }
  setActiveNotebook(e, t, n = !0) {
    this.activeNotebook = e, MYt(t.input) ? this.updateTitle(_ct.REPL_TITLE.value) : this.updateTitle(_ct.NOTEBOOK_TITLE.value), n && (this.tree?.setInput({
      kind: "root",
      notebook: e
    }), this.updateScheduler.schedule());
  }
  getActiveNotebook() {
    const e = this.editorService.activeEditorPane,
      t = zv(e)?.textModel;
    return t && e ? {
      notebookDocument: t,
      notebookEditor: e
    } : void 0;
  }
  handleCloseEditor(e) {
    e.editor.resource && e.editor.resource.toString() === this.activeNotebook?.uri.toString() && (this.tree?.setInput({
      kind: "empty"
    }), this.updateScheduler.schedule());
  }
  handleActiveEditorChange(e = !0) {
    const t = this.getActiveNotebook();
    t && t.notebookDocument !== this.activeNotebook && this.setActiveNotebook(t.notebookDocument, t.notebookEditor, e);
  }
  handleExecutionStateChange(e) {
    this.activeNotebook && e.affectsNotebook(this.activeNotebook.uri) ? (this.dataSource.cancel(), e.changed === void 0 ? this.updateScheduler.schedule() : this.updateScheduler.cancel()) : this.getActiveNotebook() || this.editorService.visibleEditorPanes.forEach(t => {
      const n = zv(t)?.textModel;
      n && e.affectsNotebook(n.uri) && this.setActiveNotebook(n, t);
    });
  }
  handleVariablesChanged(e) {
    this.activeNotebook && e.toString() === this.activeNotebook.uri.toString() ? this.updateScheduler.schedule() : this.getActiveNotebook() || this.editorService.visibleEditorPanes.forEach(t => {
      const n = zv(t)?.textModel;
      n && n.uri.toString() === e.toString() && this.setActiveNotebook(n, t);
    });
  }
};
_ct.ID = "notebookVariablesView", _ct.NOTEBOOK_TITLE = De(7965, "Notebook Variables"), _ct.REPL_TITLE = De(7966, "REPL Variables"), _ct = re([C(1, hn), C(2, ZF), C(3, ET), C(4, Yr), C(5, Jo), C(6, Tn), C(7, qt), C(8, wt), C(9, ah), C(10, zs), C(11, Vs), C(12, Wn), C(13, Gr), C(14, _a), C(15, hu)], _ct), Kg(), dd(), zw(), $i();
var vwa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.configurationService = t, this.editorService = n, this.notebookExecutionStateService = i, this.notebookKernelService = r, this.notebookDocumentService = s, this.viewDescriptorService = o, this._initListeners = this._register(new on()), this.initialized = !1, this.viewEnabled = bYn.bindTo(e);
    const a = new We();
    a.add(this.editorService.onDidActiveEditorChange(() => this.handleInitEvent())), a.add(this.notebookExecutionStateService.onDidChangeExecution(c => this.handleInitEvent(c.notebook))), this._initListeners.value = a, this._register(t.onDidChangeConfiguration(c => this.handleConfigChange(c)));
  }
  handleConfigChange(e) {
    e.affectsConfiguration(Kr.notebookVariablesView) && this.handleInitEvent();
  }
  handleInitEvent(e) {
    (this.editorService.activeEditorPane?.getId() === "workbench.editor.repl" || this.configurationService.getValue(Kr.notebookVariablesView) || this.configurationService.getValue("notebook.experimental.variablesView")) && (e || this.editorService.activeEditorPane?.getId() === "workbench.editor.notebook") && this.hasVariableProvider(e) && !this.initialized && this.initializeView() && (this.viewEnabled.set(!0), this.initialized = !0, this._initListeners.clear());
  }
  hasVariableProvider(e) {
    const t = e ? this.notebookDocumentService.getNotebookTextModel(e) : zv(this.editorService.activeEditorPane)?.getViewModel()?.notebookDocument;
    return t && this.notebookKernelService.getMatchingKernel(t).selected?.hasVariableProvider;
  }
  initializeView() {
    const e = this.viewDescriptorService.getViewContainerById(PH);
    if (e) {
      const t = yn.as(Am.ViewsRegistry),
        n = {
          id: "workbench.notebook.variables",
          name: De(7961, "Notebook Variables"),
          containerIcon: NZS,
          ctorDescriptor: new uc(_ct),
          order: 50,
          weight: 5,
          canToggleVisibility: !0,
          canMoveView: !0,
          collapsed: !1,
          when: bYn
        };
      return t.registerViews([n], e), !0;
    }
    return !1;
  }
};
vwa = re([C(0, Tn), C(1, qt), C(2, hn), C(3, ET), C(4, ZF), C(5, P_), C(6, ah)], vwa), I(), dn(), XC(), bp(), I(), lc(), we(), Gc(), nt(), ZZ(), Ct(), $i(), dn(), bp();
var _wa = class {
  constructor(e, t, n, i) {
    this.editorGroupService = e, this.instantiationService = i, this._tokenPool = 1, this._disposables = new We(), this._notebookEditors = new Map(), this.groupListener = new Map(), this._onNotebookEditorAdd = new be(), this._onNotebookEditorsRemove = new be(), this.onDidAddNotebookEditor = this._onNotebookEditorAdd.event, this.onDidRemoveNotebookEditor = this._onNotebookEditorsRemove.event, this._borrowableEditors = new Map();
    const r = o => {
      const {
          id: a
        } = o,
        c = [];
      c.push(o.onDidCloseEditor(l => {
        const u = this._borrowableEditors.get(o.id);
        if (!u) return;
        (l.editor instanceof BC || l.editor instanceof wme ? [l.editor] : MYt(l.editor) ? l.editor.editorInputs : []).forEach(p => {
          const g = u.get(p.resource),
            f = g?.findIndex(b => b.editorType === p.typeId);
          if (!g || f === void 0 || f === -1) return;
          const v = g.splice(f, 1)[0];
          v.token = void 0, this._disposeWidget(v.widget), v.disposableStore.dispose(), v.widget = void 0;
        });
      })), c.push(o.onWillMoveEditor(l => {
        Q3o(l.editor) && this._allowWidgetMove(l.editor, l.groupId, l.target), MYt(l.editor) && l.editor.editorInputs.forEach(u => {
          this._allowWidgetMove(u, l.groupId, l.target);
        });
      })), this.groupListener.set(a, c);
    };
    this._disposables.add(e.onDidAddGroup(r)), e.whenReady.then(() => e.groups.forEach(r)), this._disposables.add(e.onDidRemoveGroup(o => {
      const a = this.groupListener.get(o.id);
      a && (a.forEach(l => l.dispose()), this.groupListener.delete(o.id));
      const c = this._borrowableEditors.get(o.id);
      if (this._borrowableEditors.delete(o.id), c) for (const l of c.values()) for (const u of l) u.token = void 0, this._disposeWidget(u.widget), u.disposableStore.dispose();
    })), this._mostRecentRepl = FRt.bindTo(n);
    const s = w1m.bindTo(n);
    this._disposables.add(t.onDidEditorsChange(o => {
      o.event.kind === 5 && !s.get() ? t.editors.find(a => MYt(a)) && s.set(!0) : o.event.kind === 6 && s.get() && (t.editors.find(a => MYt(a)) || s.set(!1));
    }));
  }
  dispose() {
    this._disposables.dispose(), this._onNotebookEditorAdd.dispose(), this._onNotebookEditorsRemove.dispose(), this.groupListener.forEach(e => {
      e.forEach(t => t.dispose());
    }), this.groupListener.clear(), this._borrowableEditors.forEach(e => {
      e.forEach(t => {
        t.forEach(n => n.disposableStore.dispose());
      });
    });
  }
  _disposeWidget(e) {
    e.onWillHide();
    const t = e.getDomNode();
    e.dispose(), t.remove();
  }
  _allowWidgetMove(e, t, n) {
    const i = this.editorGroupService.getPart(t),
      r = this.editorGroupService.getPart(n);
    if (i.windowId !== r.windowId) return;
    const s = this._borrowableEditors.get(n)?.get(e.resource)?.findIndex(u => u.editorType === e.typeId);
    if (s !== void 0 && s !== -1) return;
    const o = this._borrowableEditors.get(t)?.get(e.resource)?.find(u => u.editorType === e.typeId);
    if (!o) throw new Error("no widget at source group");
    const a = this._borrowableEditors.get(t)?.get(e.resource);
    if (a) {
      const u = a.findIndex(h => h.editorType === e.typeId);
      u !== -1 && a.splice(u, 1);
    }
    let c = this._borrowableEditors.get(n);
    c || (c = new $c(), this._borrowableEditors.set(n, c));
    const l = c.get(e.resource) ?? [];
    l?.push(o), c.set(e.resource, l);
  }
  retrieveExistingWidgetFromURI(e) {
    for (const t of this._borrowableEditors.values()) {
      const n = t.get(e);
      if (n && n.length > 0) return this._createBorrowValue(n[0].token, n[0]);
    }
  }
  retrieveAllExistingWidgets() {
    const e = [];
    for (const t of this._borrowableEditors.values()) for (const n of t.values()) for (const i of n) e.push(this._createBorrowValue(i.token, i));
    return e;
  }
  retrieveWidget(e, t, n, i, r, s) {
    let o = this._borrowableEditors.get(t)?.get(n.resource)?.find(a => a.editorType === n.typeId);
    if (o) o.token = this._tokenPool++;else {
      const a = e.get(Tn),
        c = e.get(_2),
        l = new We(),
        u = this.createWidget(a, l, c, i, s, r),
        h = this._tokenPool++;
      o = {
        widget: u,
        editorType: n.typeId,
        token: h,
        disposableStore: l
      };
      let p = this._borrowableEditors.get(t);
      p || (p = new $c(), this._borrowableEditors.set(t, p));
      const g = p.get(n.resource) ?? [];
      g.push(o), p.set(n.resource, g);
    }
    return this._createBorrowValue(o.token, o);
  }
  createWidget(e, t, n, i, r, s) {
    throw new Error("Notebook editor widgets are unavailable in this workbench: no widget-capable INotebookEditorService is registered");
  }
  _createBorrowValue(e, t) {
    return {
      get value() {
        return t.token === e ? t.widget : void 0;
      }
    };
  }
  addNotebookEditor(e) {
    this._notebookEditors.set(e.getId(), e), this._onNotebookEditorAdd.fire(e);
  }
  removeNotebookEditor(e) {
    const t = e.getViewModel()?.notebookDocument.uri;
    this._notebookEditors.has(e.getId()) && (this._notebookEditors.delete(e.getId()), this._onNotebookEditorsRemove.fire(e)), this._mostRecentRepl.get() === t?.toString() && this._mostRecentRepl.reset();
  }
  getNotebookEditor(e) {
    return this._notebookEditors.get(e);
  }
  getNotebookEditorByCellEditorId(e) {
    for (const t of this._notebookEditors.values()) if (t.codeEditors.some(n => n[1].getId() === e)) return t;
  }
  getCellEditorsBeforeCellEditorId(e) {
    for (const t of this._notebookEditors.values()) if (t.codeEditors.some(n => n[1].getId() === e)) {
      const n = t.codeEditors.findIndex(r => r[1].getId() === e),
        i = t.codeEditors[n][0];
      return t.codeEditors.slice(0, n).map(r => r[1]);
    }
  }
  listNotebookEditors() {
    return [...this._notebookEditors].map(e => e[1]);
  }
  updateReplContextKey(e) {
    this._mostRecentRepl.set(e);
  }
};
_wa = re([C(0, ys), C(1, hn), C(2, Tn), C(3, wt)], _wa);
var jtk = class extends _wa {
  createWidget(e, t, n, i, r, s) {
    const o = t.add(this.instantiationService.createChild(new wy([Tn, e], [_2, n]))),
      a = i ?? Tka();
    return o.createInstance(GTr, {
      ...a,
      codeWindow: r ?? a.codeWindow
    }, s);
  }
};
we(), Ct(), f2(), Ui(), Ir(), Qt(), Sn(), nt(), Gc(), $i(), mc(), dd(), aae(), I(), nt();
var Vtk = vn("notebookKeymapService");
zw(), I(), we(), ut(), wi(), OC(), dd();