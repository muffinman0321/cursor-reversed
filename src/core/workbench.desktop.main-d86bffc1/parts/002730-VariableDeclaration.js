var Rfm = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.container = e, this.message = t, this.options = i, this.modalElement = this.container.appendChild(ze(".monaco-dialog-modal-block.dimmed")), this.shadowElement = this.modalElement.appendChild(ze(".dialog-shadow")), this.element = this.shadowElement.appendChild(ze(".monaco-dialog-box")), this.element.setAttribute("role", "dialog"), this.element.tabIndex = -1, xp(this.element), this.buttonStyles = i.buttonStyles, Array.isArray(n) && n.length > 0 ? this.buttons = n : this.options.disableDefaultAction ? this.buttons = [] : this.buttons = [k(2, null)];
    const r = this.element.appendChild(ze(".dialog-buttons-row"));
    this.buttonsContainer = r.appendChild(ze(".dialog-buttons"));
    const s = this.element.appendChild(ze(".dialog-message-row"));
    if (this.iconElement = s.appendChild(ze("#monaco-dialog-icon.dialog-icon")), this.iconElement.setAttribute("aria-label", this.getIconAriaLabel()), this.messageContainer = s.appendChild(ze(".dialog-message-container")), this.options.detail || this.options.renderBody) {
      const c = this.messageContainer.appendChild(ze(".dialog-message")).appendChild(ze("#monaco-dialog-message-text.dialog-message-text"));
      c.innerText = this.message;
    }
    if (this.messageDetailElement = this.messageContainer.appendChild(ze("#monaco-dialog-message-detail.dialog-message-detail")), this.options.detail || !this.options.renderBody ? this.messageDetailElement.innerText = this.options.detail ? this.options.detail : t : this.messageDetailElement.style.display = "none", this.options.renderBody) {
      const a = this.messageContainer.appendChild(ze("#monaco-dialog-message-body.dialog-message-body"));
      this.options.renderBody(a);
      for (const c of this.messageContainer.querySelectorAll("a")) c.tabIndex = 0;
    }
    if (this.options.inputs ? this.inputs = this.options.inputs.map(a => {
      const c = this.messageContainer.appendChild(ze(".dialog-message-input")),
        l = this._register(new L5(c, void 0, {
          placeholder: a.placeholder,
          type: a.type ?? "text",
          inputBoxStyles: i.inputBoxStyles
        }));
      return a.value && (l.value = a.value), l;
    }) : this.inputs = [], this.options.checkboxLabel) {
      const a = this.messageContainer.appendChild(ze(".dialog-checkbox-row")),
        c = this.checkbox = this._register(new h9t(this.options.checkboxLabel, !!this.options.checkboxChecked, i.checkboxStyles));
      a.appendChild(c.domNode);
      const l = a.appendChild(ze(".dialog-checkbox-message"));
      l.innerText = this.options.checkboxLabel, this._register(Yt(l, On.CLICK, () => c.checked = !c.checked));
    }
    const o = this.element.appendChild(ze(".dialog-toolbar-row"));
    this.toolbarContainer = o.appendChild(ze(".dialog-toolbar")), this.applyStyles();
  }
  getIconAriaLabel() {
    let e = k(3, null);
    switch (this.options.type) {
      case "error":
        e = k(4, null);
        break;
      case "warning":
        e = k(5, null);
        break;
      case "pending":
        e = k(6, null);
        break;
      case "none":
      case "info":
      case "question":
      default:
        break;
    }
    return e;
  }
  updateMessage(e) {
    this.messageDetailElement.innerText = e;
  }
  async show() {
    return this.focusToReturn = this.container.ownerDocument.activeElement, new Promise(e => {
      Hd(this.buttonsContainer);
      const t = () => {
        e({
          button: this.options.cancelId || 0,
          checkboxChecked: this.checkbox ? this.checkbox.checked : void 0
        });
      };
      this._register(en(t));
      const n = this.buttonBar = this._register(new EIt(this.buttonsContainer)),
        i = this.rearrangeButtons(this.buttons, this.options.cancelId),
        r = a => {
          e({
            button: i[a].index,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(c => c.value) : void 0
          });
        };
      i.forEach((a, c) => {
        const l = i[c].index === 0;
        let u;
        if (l && this.options?.primaryButtonDropdown) {
          const h = tKg(this.options.primaryButtonDropdown.actions) ? this.options.primaryButtonDropdown.actions.getActions() : this.options.primaryButtonDropdown.actions;
          u = this._register(n.addButtonWithDropdown({
            ...this.options.primaryButtonDropdown,
            ...this.buttonStyles,
            dropdownLayer: 2600,
            actions: h.map(p => uh({
              ...p,
              run: async () => {
                await p.run(), r(c);
              }
            }))
          }));
        } else this.options.buttonDetails ? u = this._register(n.addButtonWithDescription({
          secondary: !l,
          ...this.buttonStyles
        })) : u = this._register(n.addButton({
          secondary: !l,
          ...this.buttonStyles
        }));
        u.label = ALn(i[c].label, !0), u instanceof _Mp && (u.description = this.options.buttonDetails[i[c].index]), this._register(u.onDidClick(h => {
          h && Xc.stop(h), r(c);
        }));
      });
      const s = Ii(this.container);
      this._register(Yt(s, "keydown", a => {
        if (!this.isOnScreen()) return;
        const c = new Cu(a);
        if (c.equals(512) && c.preventDefault(), c.equals(3)) {
          this.inputs.some(u => u.hasFocus()) && (Xc.stop(a), e({
            button: i.find(u => u.index !== this.options.cancelId)?.index ?? 0,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(u => u.value) : void 0
          }));
          return;
        }
        if (Di && c.equals(2082)) {
          Xc.stop(a);
          const u = i.find(h => h.index === 1 && h.index !== this.options.cancelId);
          u && e({
            button: u.index,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(h => h.value) : void 0
          });
          return;
        }
        if (c.equals(10)) return;
        let l = !1;
        if (c.equals(2) || c.equals(17) || c.equals(1026) || c.equals(15)) {
          const u = [];
          let h = -1;
          if (this.messageContainer) {
            const p = this.messageContainer.querySelectorAll("a");
            for (const g of p) u.push(g), yD(g) && (h = u.length - 1);
          }
          for (const p of this.inputs) u.push(p), p.hasFocus() && (h = u.length - 1);
          if (this.checkbox && (u.push(this.checkbox), this.checkbox.hasFocus() && (h = u.length - 1)), this.buttonBar) for (const p of this.buttonBar.buttons) p instanceof tHn ? (u.push(p.primaryButton), p.primaryButton.hasFocus() && (h = u.length - 1), u.push(p.dropdownButton), p.dropdownButton.hasFocus() && (h = u.length - 1)) : (u.push(p), p.hasFocus() && (h = u.length - 1));
          if (c.equals(2) || c.equals(17)) {
            const p = (h + 1) % u.length;
            u[p].focus();
          } else {
            h === -1 && (h = u.length);
            let p = h - 1;
            p === -1 && (p = u.length - 1), u[p].focus();
          }
          l = !0;
        }
        l ? Xc.stop(a, !0) : this.options.keyEventProcessor && this.options.keyEventProcessor(c);
      }, !0)), this._register(Yt(s, "keyup", a => {
        if (!this.isOnScreen()) return;
        Xc.stop(a, !0);
        const c = new Cu(a);
        !this.options.disableCloseAction && c.equals(9) && t();
      }, !0)), this._register(Yt(this.element, "focusout", a => {
        a.relatedTarget && this.element && (lw(a.relatedTarget, this.element) || (this.focusToReturn = a.relatedTarget, a.target && (a.target.focus(), Xc.stop(a, !0))));
      }, !1));
      const o = "codicon-modifier-spin";
      if (this.iconElement.classList.remove(...Ft.asClassNameArray(Oe.dialogError), ...Ft.asClassNameArray(Oe.dialogWarning), ...Ft.asClassNameArray(Oe.dialogInfo), ...Ft.asClassNameArray(Oe.loading), o), this.options.icon) this.iconElement.classList.add(...Ft.asClassNameArray(this.options.icon));else switch (this.options.type) {
        case "error":
          this.iconElement.classList.add(...Ft.asClassNameArray(Oe.dialogError));
          break;
        case "warning":
          this.iconElement.classList.add(...Ft.asClassNameArray(Oe.dialogWarning));
          break;
        case "pending":
          this.iconElement.classList.add(...Ft.asClassNameArray(Oe.loading), o);
          break;
        case "none":
          this.iconElement.classList.add("no-codicon");
          break;
        case "info":
        case "question":
        default:
          this.iconElement.classList.add(...Ft.asClassNameArray(Oe.dialogInfo));
          break;
      }
      if (!this.options.disableCloseAction) {
        const a = this._register(new pm(this.toolbarContainer, {})),
          c = this._register(new dr("dialog.close", k(7, null), Ft.asClassName(Oe.dialogClose), !0, async () => {
            e({
              button: this.options.cancelId || 0,
              checkboxChecked: this.checkbox ? this.checkbox.checked : void 0
            });
          }));
        a.push(c, {
          icon: !0,
          label: !1
        });
      }
      this.applyStyles(), this.element.setAttribute("aria-modal", "true"), this.element.setAttribute("aria-labelledby", "monaco-dialog-icon monaco-dialog-message-text"), this.element.setAttribute("aria-describedby", "monaco-dialog-icon monaco-dialog-message-text monaco-dialog-message-detail monaco-dialog-message-body"), Jg(this.element), this.inputs.length > 0 ? (this.inputs[0].focus(), this.inputs[0].select()) : i.forEach((a, c) => {
        a.index === 0 && n.buttons[c].focus();
      });
    });
  }
  isOnScreen() {
    const e = this.modalElement ?? this.element;
    if (!e.isConnected) return !1;
    const t = Ii(e);
    for (let n = e; n; n = n.parentElement) {
      const i = t.getComputedStyle(n);
      if (i.display === "none" || i.visibility === "hidden") return !1;
    }
    return !0;
  }
  applyStyles() {
    const e = this.options.dialogStyles,
      t = e.dialogForeground,
      n = e.dialogBackground,
      i = e.dialogShadow ? `0 0px 8px ${e.dialogShadow}` : "",
      r = e.dialogBorder ? `1px solid ${e.dialogBorder}` : "",
      s = e.textLinkForeground;
    if (this.shadowElement.style.boxShadow = i, this.element.style.color = t ?? "", this.element.style.backgroundColor = n ?? "", this.element.style.border = r, s) for (const a of this.messageContainer.getElementsByTagName("a")) a.style.color = s;
    let o;
    switch (this.options.type) {
      case "none":
        break;
      case "error":
        o = e.errorIconForeground;
        break;
      case "warning":
        o = e.warningIconForeground;
        break;
      default:
        o = e.infoIconForeground;
        break;
    }
    o && (this.iconElement.style.color = o);
  }
  dispose() {
    super.dispose(), this.modalElement && (this.modalElement.remove(), this.modalElement = void 0), this.focusToReturn && lw(this.focusToReturn, this.container.ownerDocument.body) && (this.focusToReturn.focus(), this.focusToReturn = void 0);
  }
  rearrangeButtons(e, t) {
    const n = e.map((i, r) => ({
      label: i,
      index: r
    }));
    if (e.length < 2) return n;
    if (Di || ff) {
      if (typeof t == "number" && n[t]) {
        const i = n.splice(t, 1)[0];
        n.splice(1, 0, i);
      }
      n.reverse();
    } else if (Ho && typeof t == "number" && n[t]) {
      const i = n.splice(t, 1)[0];
      n.push(i);
    }
    return n;
  }
};
ao(), bd(), Op(), Gx(), eG(), xo(), I(), Jt(), rf();
var FOS = ["workbench.action.quit", "workbench.action.reloadWindow", "copy", "cut", "editor.action.selectAll", "editor.action.clipboardCopyAction", "editor.action.clipboardCutAction", "editor.action.clipboardPasteAction"];
function Mfm(e, t, n, i = FOS) {
  return {
    keyEventProcessor: r => {
      const s = t.softDispatch(r, n.activeContainer);
      s.kind === 2 && s.commandId && (i.includes(s.commandId) || Xc.stop(r, !0));
    },
    buttonStyles: RI,
    checkboxStyles: K5t,
    inputBoxStyles: uN,
    dialogStyles: snl,
    ...e
  };
}
var ema = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.activityService = e, this.paneCompositeService = t, this.viewDescriptorService = n, this.viewsService = i, this.notificationService = r, this.statusbarService = s, this.layoutService = o, this.keybindingService = a, this.userActivityService = c, this.windowProgressStack = [], this.windowProgressStatusEntry = void 0;
  }
  async withProgress(e, t, n) {
    const {
        location: i
      } = e,
      r = async o => {
        const a = this.userActivityService.markActive({
          whenHeldFor: 15e3
        });
        try {
          return await t(o);
        } finally {
          a.dispose();
        }
      },
      s = o => {
        if (o.startsWith(fSi)) {
          if (o = o.slice(fSi.length), this.viewDescriptorService.getViewDescriptorById(o) !== null) return this.withViewProgress(o, r, {
            ...e,
            location: o
          });
        } else if (o.startsWith(Sis)) return o = o.slice(Sis.length), this.withWindowProgress({
          ...e,
          location: 10
        }, r);
        const a = this.viewDescriptorService.getViewContainerById(o);
        if (a) {
          const c = this.viewDescriptorService.getViewContainerLocation(a);
          if (c !== null) return this.withPaneCompositeProgress(o, c, r, {
            ...e,
            location: o
          });
        }
        if (this.viewDescriptorService.getViewDescriptorById(o) !== null) return this.withViewProgress(o, r, {
          ...e,
          location: o
        });
        throw new Error(`Bad progress location: ${o}`);
      };
    if (typeof i == "string") return s(i);
    switch (i) {
      case 15:
        {
          let o = e.priority;
          return o !== Cy.URGENT && (this.notificationService.getFilter() === Ok.ERROR || jki(e.source) && this.notificationService.getFilter(e.source) === Ok.ERROR) && (o = Cy.SILENT), this.withNotificationProgress({
            ...e,
            location: i,
            priority: o
          }, r, n);
        }
      case 10:
        {
          const o = e.type;
          return e.command ? this.withWindowProgress({
            ...e,
            location: i,
            type: o
          }, r) : this.withNotificationProgress({
            delay: 150,
            ...e,
            priority: Cy.SILENT,
            location: 15,
            type: o
          }, r, n);
        }
      case 1:
        return this.withPaneCompositeProgress("workbench.view.explorer", 0, r, {
          ...e,
          location: i
        });
      case 3:
        return s("workbench.scm");
      case 5:
        return this.withPaneCompositeProgress("workbench.view.extensions", 0, r, {
          ...e,
          location: i
        });
      case 20:
        return this.withDialogProgress(e, r, n);
      default:
        throw new Error(`Bad progress location: ${i}`);
    }
  }
  withWindowProgress(e, t) {
    const n = [e, new Iue(() => this.updateWindowProgress())],
      i = t(n[1]);
    let r = setTimeout(() => {
      r = void 0, this.windowProgressStack.unshift(n), this.updateWindowProgress(), Promise.all([$l(150), i]).finally(() => {
        const s = this.windowProgressStack.indexOf(n);
        this.windowProgressStack.splice(s, 1), this.updateWindowProgress();
      });
    }, 150);
    return i.finally(() => clearTimeout(r));
  }
  updateWindowProgress(e = 0) {
    if (e < this.windowProgressStack.length) {
      const [t, n] = this.windowProgressStack[e],
        i = t.title,
        r = n.value && n.value.message,
        s = t.command;
      let o, a;
      const c = t.source && typeof t.source != "string" ? t.source.label : t.source;
      if (i && r) o = k(12977, null, i, r), a = c ? k(12978, null, c, i, r) : o;else if (i) o = i, a = c ? k(12979, null, c, i) : o;else if (r) o = r, a = c ? k(12980, null, c, r) : o;else {
        this.updateWindowProgress(e + 1);
        return;
      }
      const l = {
        name: k(12981, null),
        text: o,
        showProgress: t.type || !0,
        ariaLabel: o,
        tooltip: vse(a).trim(),
        command: s
      };
      this.windowProgressStatusEntry ? this.windowProgressStatusEntry.update(l) : this.windowProgressStatusEntry = this.statusbarService.addEntry(l, "status.progress", 0, -Number.MAX_VALUE);
    } else this.windowProgressStatusEntry?.dispose(), this.windowProgressStatusEntry = void 0;
  }
  withNotificationProgress(e, t, n) {
    const i = new class extends Ee {
        constructor() {
          super(), this._onDidReport = this._register(new be()), this.onDidReport = this._onDidReport.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this._step = void 0, this._done = !1, this.promise = t(this), this.promise.finally(() => {
            this.dispose();
          });
        }
        get step() {
          return this._step;
        }
        get done() {
          return this._done;
        }
        report(p) {
          this._step = p, this._onDidReport.fire(p);
        }
        cancel(p) {
          n?.(p), this.dispose();
        }
        dispose() {
          this._done = !0, this._onWillDispose.fire(), super.dispose();
        }
      }(),
      r = () => {
        const p = new $p();
        return this.withWindowProgress({
          location: 10,
          title: e.title ? DIe(e.title).toString() : void 0,
          command: "notifications.showList",
          type: e.type
        }, g => {
          function f(b) {
            b.message && g.report({
              message: DIe(b.message).toString()
            });
          }
          i.step && f(i.step);
          const v = i.onDidReport(b => f(b));
          return p.p.finally(() => v.dispose()), It.once(i.onWillDispose)(() => p.complete()), p.p;
        }), en(() => p.complete());
      },
      s = (p, g, f) => {
        const v = new We(),
          b = e.primaryActions ? Array.from(e.primaryActions) : [],
          y = e.secondaryActions ? Array.from(e.secondaryActions) : [];
        if (e.buttons && e.buttons.forEach((A, M) => {
          const D = new class extends dr {
            constructor() {
              super(`progress.button.${A}`, A, void 0, !0);
            }
            async run() {
              i.cancel(M);
            }
          }();
          v.add(D), b.push(D);
        }), e.cancellable) {
          const A = new class extends dr {
            constructor() {
              super("progress.cancel", typeof e.cancellable == "string" ? e.cancellable : k(12982, null), void 0, !0);
            }
            async run() {
              i.cancel();
            }
          }();
          v.add(A), b.push(A);
        }
        const w = this.notificationService.notify({
          severity: _i.Info,
          message: vse(p),
          source: e.source,
          actions: {
            primary: b,
            secondary: y
          },
          progress: typeof f == "number" && f >= 0 ? {
            total: 100,
            worked: f
          } : {
            infinite: !0
          },
          priority: g
        });
        let E;
        const x = A => {
          Oo(E), !A && !i.done && (E = r());
        };
        return v.add(w.onDidChangeVisibility(x)), g === Cy.SILENT && x(!1), It.once(w.onDidClose)(() => {
          v.dispose(), Oo(E);
        }), w;
      },
      o = (p, g) => {
        typeof g == "number" && g >= 0 ? (p.progress.total(100), p.progress.worked(g)) : p.progress.infinite();
      };
    let a, c, l;
    const u = p => {
      p?.message && e.title ? l = `${e.title}: ${p.message}` : l = e.title || p?.message, !a && l && (typeof e.delay == "number" && e.delay > 0 ? typeof c != "number" && (c = setTimeout(() => a = s(l, e.priority, p?.increment), e.delay)) : a = s(l, e.priority, p?.increment)), a && (l && a.updateMessage(l), typeof p?.increment == "number" && o(a, p.increment));
    };
    u(i.step);
    const h = i.onDidReport(p => u(p));
    return It.once(i.onWillDispose)(() => h.dispose()), (async () => {
      try {
        typeof e.delay == "number" && e.delay > 0 ? await i.promise : await Promise.all([$l(800), i.promise]);
      } finally {
        clearTimeout(c), a?.close();
      }
    })(), i.promise;
  }
  withPaneCompositeProgress(e, t, n, i) {
    const r = this.paneCompositeService.getProgressIndicator(e, t),
      s = r ? this.withCompositeProgress(r, n, i) : n({
        report: () => {}
      });
    return t === 0 && this.showOnActivityBar(e, i, s), s;
  }
  withViewProgress(e, t, n) {
    const i = this.viewsService.getViewProgressIndicator(e),
      r = i ? this.withCompositeProgress(i, t, n) : t({
        report: () => {}
      }),
      s = this.viewDescriptorService.getViewContainerByViewId(e)?.id;
    return s === void 0 || this.showOnActivityBar(s, n, r), r;
  }
  showOnActivityBar(e, t, n) {
    let i,
      r = setTimeout(() => {
        r = void 0;
        const s = this.activityService.showViewContainerActivity(e, {
            badge: new nen(() => "")
          }),
          o = Date.now(),
          a = 300;
        i = {
          dispose() {
            const c = Date.now() - o;
            c < a ? setTimeout(() => s.dispose(), a - c) : s.dispose();
          }
        };
      }, t.delay || 300);
    n.finally(() => {
      clearTimeout(r), Oo(i);
    });
  }
  withCompositeProgress(e, t, n) {
    let i;
    function r(o) {
      let a, c;
      return typeof o < "u" && (typeof o == "number" ? a = o : typeof o.increment == "number" && (a = o.total ?? 100, c = o.increment)), typeof a == "number" ? (i || (i = e.show(a, n.delay), s.catch(() => {}).finally(() => i?.done())), typeof c == "number" && i.worked(c)) : (i?.done(), e.showWhile(s, n.delay)), i;
    }
    const s = t({
      report: o => {
        r(o);
      }
    });
    return r(n.total), s;
  }
  withDialogProgress(e, t, n) {
    const i = new We();
    let r,
      s = !1;
    const o = p => {
      const g = e.buttons || [];
      return e.sticky || g.push(e.cancellable ? typeof e.cancellable == "boolean" ? k(12983, null) : e.cancellable : k(12984, null)), r = new Rfm(this.layoutService.activeContainer, p, g, Mfm({
        type: "pending",
        detail: e.detail,
        cancelId: g.length - 1,
        disableCloseAction: e.sticky,
        disableDefaultAction: e.sticky
      }, this.keybindingService, this.layoutService)), i.add(r), r.show().then(f => {
        s || n?.(f.button), Oo(r);
      }), r;
    };
    let a = e.delay ?? 0,
      c;
    const l = i.add(new sc(() => {
        a = 0, c && !r ? r = o(c) : c && r.updateMessage(c);
      }, 0)),
      u = function (p) {
        c = p, l.isScheduled() || l.schedule(a);
      },
      h = t({
        report: p => {
          u(p.message);
        }
      });
    return h.finally(() => {
      s = !0, Oo(i);
    }), e.title && u(e.title), h;
  }
};
ema = re([C(0, MB), C(1, UC), C(2, ah), C(3, Oc), C(4, pi), C(5, CS), C(6, kC), C(7, Yr), C(8, cxt)], ema), un(Om, ema, 1), I(), Dv(), I(), Jt(), cw(), eF(), Ct(), we(), l2(), Ls(), Qt(), zCe(), Ab(), us();
var tma = class extends Ee {
  constructor(e) {
    super(), this._themeService = e, this._onWillCreateCodeEditor = this._register(new be()), this.onWillCreateCodeEditor = this._onWillCreateCodeEditor.event, this._onCodeEditorAdd = this._register(new be()), this.onCodeEditorAdd = this._onCodeEditorAdd.event, this._onCodeEditorRemove = this._register(new be()), this.onCodeEditorRemove = this._onCodeEditorRemove.event, this._onWillCreateDiffEditor = this._register(new be()), this.onWillCreateDiffEditor = this._onWillCreateDiffEditor.event, this._onDiffEditorAdd = this._register(new be()), this.onDiffEditorAdd = this._onDiffEditorAdd.event, this._onDiffEditorRemove = this._register(new be()), this.onDiffEditorRemove = this._onDiffEditorRemove.event, this._onDidChangeTransientModelProperty = this._register(new be()), this.onDidChangeTransientModelProperty = this._onDidChangeTransientModelProperty.event, this._onDecorationTypeRegistered = this._register(new be()), this.onDecorationTypeRegistered = this._onDecorationTypeRegistered.event, this._decorationOptionProviders = new Map(), this._editorStyleSheets = new Map(), this._codeEditorOpenHandlers = new hA(), this._transientWatchers = this._register(new fo()), this._modelProperties = new Map(), this._codeEditors = Object.create(null), this._diffEditors = Object.create(null), this._globalStyleSheet = null;
  }
  willCreateCodeEditor() {
    this._onWillCreateCodeEditor.fire();
  }
  addCodeEditor(e) {
    this._codeEditors[e.getId()] = e, this._onCodeEditorAdd.fire(e);
  }
  removeCodeEditor(e) {
    delete this._codeEditors[e.getId()] && this._onCodeEditorRemove.fire(e);
  }
  listCodeEditors() {
    return Object.keys(this._codeEditors).map(e => this._codeEditors[e]);
  }
  willCreateDiffEditor() {
    this._onWillCreateDiffEditor.fire();
  }
  addDiffEditor(e) {
    this._diffEditors[e.getId()] = e, this._onDiffEditorAdd.fire(e);
  }
  removeDiffEditor(e) {
    delete this._diffEditors[e.getId()] && this._onDiffEditorRemove.fire(e);
  }
  listDiffEditors() {
    return Object.keys(this._diffEditors).map(e => this._diffEditors[e]);
  }
  getFocusedCodeEditor() {
    let e = null;
    const t = this.listCodeEditors();
    for (const n of t) {
      if (n.hasTextFocus()) return n;
      n.hasWidgetFocus() && (e = n);
    }
    return e;
  }
  _getOrCreateGlobalStyleSheet() {
    return this._globalStyleSheet || (this._globalStyleSheet = this._createGlobalStyleSheet()), this._globalStyleSheet;
  }
  _createGlobalStyleSheet() {
    return new $OS(pS());
  }
  _getOrCreateStyleSheet(e) {
    if (!e) return this._getOrCreateGlobalStyleSheet();
    const t = e.getContainerDomNode();
    if (!q_n(t)) return this._getOrCreateGlobalStyleSheet();
    const n = e.getId();
    if (!this._editorStyleSheets.has(n)) {
      const i = new UOS(this, n, pS(t));
      this._editorStyleSheets.set(n, i);
    }
    return this._editorStyleSheets.get(n);
  }
  _removeEditorStyleSheets(e) {
    this._editorStyleSheets.delete(e);
  }
  registerDecorationType(e, t, n, i, r) {
    let s = this._decorationOptionProviders.get(t);
    if (!s) {
      const o = this._getOrCreateStyleSheet(r),
        a = {
          styleSheet: o,
          key: t,
          parentTypeKey: i,
          options: n || Object.create(null)
        };
      i ? s = new HOS(this._themeService, o, a) : s = new WOS(e, this._themeService, o, a), this._decorationOptionProviders.set(t, s), this._onDecorationTypeRegistered.fire(t);
    }
    return s.refCount++, {
      dispose: () => {
        this.removeDecorationType(t);
      }
    };
  }
  listDecorationTypes() {
    return Array.from(this._decorationOptionProviders.keys());
  }
  removeDecorationType(e) {
    const t = this._decorationOptionProviders.get(e);
    t && (t.refCount--, t.refCount <= 0 && (this._decorationOptionProviders.delete(e), t.dispose(), this.listCodeEditors().forEach(n => n.removeDecorationsByType(e))));
  }
  resolveDecorationOptions(e, t) {
    const n = this._decorationOptionProviders.get(e);
    if (!n) throw new Error("Unknown decoration type key: " + e);
    return n.getOptions(this, t);
  }
  resolveDecorationCSSRules(e) {
    const t = this._decorationOptionProviders.get(e);
    return t ? t.resolveDecorationCSSRules() : null;
  }
  setModelProperty(e, t, n) {
    const i = e.toString();
    let r;
    this._modelProperties.has(i) ? r = this._modelProperties.get(i) : (r = new Map(), this._modelProperties.set(i, r)), r.set(t, n);
  }
  getModelProperty(e, t) {
    const n = e.toString();
    if (this._modelProperties.has(n)) return this._modelProperties.get(n).get(t);
  }
  setTransientModelProperty(e, t, n) {
    const i = e.uri.toString();
    let r = this._transientWatchers.get(i);
    r || (r = new BOS(i, e, this), this._transientWatchers.set(i, r)), r.get(t) !== n && (r.set(t, n), this._onDidChangeTransientModelProperty.fire(e));
  }
  getTransientModelProperty(e, t) {
    const n = e.uri.toString(),
      i = this._transientWatchers.get(n);
    if (i) return i.get(t);
  }
  getTransientModelProperties(e) {
    const t = e.uri.toString(),
      n = this._transientWatchers.get(t);
    if (n) return n.keys().map(i => [i, n.get(i)]);
  }
  _removeWatcher(e) {
    this._transientWatchers.deleteAndDispose(e.uri);
  }
  async openCodeEditor(e, t, n) {
    for (const i of this._codeEditorOpenHandlers) {
      const r = await i(e, t, n);
      if (r !== null) return r;
    }
    return null;
  }
  registerCodeEditorOpenHandler(e) {
    const t = this._codeEditorOpenHandlers.unshift(e);
    return en(t);
  }
};
tma = re([C(0, Gr)], tma);