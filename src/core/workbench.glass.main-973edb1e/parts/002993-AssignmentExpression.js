EMt = class extends rH {
        render() {
          return this.container;
        }
        showElementAndHideCanvas(t) {
          this.data.hasOwnCanvas && (t.previousSibling?.nodeName === "CANVAS" && (t.previousSibling.hidden = !0), t.hidden = !1);
        }
        _getKeyModifier(t) {
          return sQ.platform.isMac ? t.metaKey : t.ctrlKey;
        }
        _setEventListener(t, e, n, i, r) {
          n.includes("mouse") ? t.addEventListener(n, s => {
            this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: this.data.id,
                name: i,
                value: r(s),
                shift: s.shiftKey,
                modifier: this._getKeyModifier(s)
              }
            });
          }) : t.addEventListener(n, s => {
            if (n === "blur") {
              if (!e.focused || !s.relatedTarget) return;
              e.focused = !1;
            } else if (n === "focus") {
              if (e.focused) return;
              e.focused = !0;
            }
            r && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: this.data.id,
                name: i,
                value: r(s)
              }
            });
          });
        }
        _setEventListeners(t, e, n, i) {
          for (const [r, s] of n) (s === "Action" || this.data.actions?.[s]) && (s !== "Focus" && s !== "Blur" || (e ||= {
            focused: !1
          }), this._setEventListener(t, e, r, s, i), s !== "Focus" || this.data.actions?.Blur ? s !== "Blur" || this.data.actions?.Focus || this._setEventListener(t, e, "focus", "Focus", null) : this._setEventListener(t, e, "blur", "Blur", null));
        }
        _setBackgroundColor(t) {
          const e = this.data.backgroundColor || null;
          t.style.backgroundColor = e === null ? "transparent" : u_.makeHexColor(e[0], e[1], e[2]);
        }
        _setTextStyle(t) {
          const e = ["left", "center", "right"],
            {
              fontColor: n
            } = this.data.defaultAppearanceData,
            i = this.data.defaultAppearanceData.fontSize || 9,
            r = t.style;
          let s;
          const o = a => Math.round(10 * a) / 10;
          if (this.data.multiLine) {
            const a = Math.abs(this.data.rect[3] - this.data.rect[1] - 2),
              l = a / (Math.round(a / (IBs * i)) || 1);
            s = Math.min(i, o(l / IBs));
          } else {
            const a = Math.abs(this.data.rect[3] - this.data.rect[1] - 2);
            s = Math.min(i, o(a / IBs));
          }
          r.fontSize = `calc(${s}px * var(--total-scale-factor))`, r.color = u_.makeHexColor(n[0], n[1], n[2]), this.data.textAlignment !== null && (r.textAlign = e[this.data.textAlignment]);
        }
        _setRequired(t, e) {
          e ? t.setAttribute("required", !0) : t.removeAttribute("required"), t.setAttribute("aria-required", e);
        }
      }, Kk_ = class extends EMt {
        constructor(t) {
          super(t, {
            isRenderable: t.renderForms || t.data.hasOwnCanvas || !t.data.hasAppearance && !!t.data.fieldValue
          });
        }
        setPropertyOnSiblings(t, e, n, i) {
          const r = this.annotationStorage;
          for (const s of this._getElementsByName(t.name, t.id)) s.domElement && (s.domElement[e] = n), r.setValue(s.id, {
            [i]: n
          });
        }
        render() {
          const t = this.annotationStorage,
            e = this.data.id;
          this.container.classList.add("textWidgetAnnotation");
          let n = null;
          if (this.renderForms) {
            const i = t.getValue(e, {
              value: this.data.fieldValue
            });
            let r = i.value || "";
            const s = t.getValue(e, {
              charLimit: this.data.maxLen
            }).charLimit;
            s && r.length > s && (r = r.slice(0, s));
            let o = i.formattedValue || this.data.textContent?.join(`
`) || null;
            o && this.data.comb && (o = o.replaceAll(/\s+/g, ""));
            const a = {
              userValue: r,
              formattedValue: o,
              lastCommittedValue: null,
              commitKey: 1,
              focused: !1
            };
            this.data.multiLine ? (n = document.createElement("textarea"), n.textContent = o ?? r, this.data.doNotScroll && (n.style.overflowY = "hidden")) : (n = document.createElement("input"), n.type = this.data.password ? "password" : "text", n.setAttribute("value", o ?? r), this.data.doNotScroll && (n.style.overflowX = "hidden")), this.data.hasOwnCanvas && (n.hidden = !0), TMt.add(n), n.setAttribute("data-element-id", e), n.disabled = this.data.readOnly, n.name = this.data.fieldName, n.tabIndex = 0;
            const {
                datetimeFormat: l,
                datetimeType: c,
                timeStep: u
              } = this.data,
              d = !!c && this.enableScripting;
            l && (n.title = l), this._setRequired(n, this.data.required), s && (n.maxLength = s), n.addEventListener("input", p => {
              t.setValue(e, {
                value: p.target.value
              }), this.setPropertyOnSiblings(n, "value", p.target.value, "value"), a.formattedValue = null;
            }), n.addEventListener("resetform", p => {
              const f = this.data.defaultFieldValue ?? "";
              n.value = a.userValue = f, a.formattedValue = null;
            });
            let h = p => {
              const {
                formattedValue: f
              } = a;
              f != null && (p.target.value = f), p.target.scrollLeft = 0;
            };
            if (this.enableScripting && this.hasJSActions) {
              n.addEventListener("focus", f => {
                if (a.focused) return;
                const {
                  target: g
                } = f;
                if (d && (g.type = c, u && (g.step = u)), a.userValue) {
                  const _ = a.userValue;
                  if (d) {
                    if (c === "time") {
                      const b = new Date(_),
                        y = [b.getHours(), b.getMinutes(), b.getSeconds()];
                      g.value = y.map(S => S.toString().padStart(2, "0")).join(":");
                    } else g.value = new Date(_ - qk_).toISOString().split(c === "date" ? "T" : ".", 1)[0];
                  } else g.value = _;
                }
                a.lastCommittedValue = g.value, a.commitKey = 1, this.data.actions?.Focus || (a.focused = !0);
              }), n.addEventListener("updatefromsandbox", f => {
                this.showElementAndHideCanvas(f.target);
                const g = {
                  value(_) {
                    a.userValue = _.detail.value ?? "", d || t.setValue(e, {
                      value: a.userValue.toString()
                    }), _.target.value = a.userValue;
                  },
                  formattedValue(_) {
                    const {
                      formattedValue: b
                    } = _.detail;
                    a.formattedValue = b, b != null && _.target !== document.activeElement && (_.target.value = b);
                    const y = {
                      formattedValue: b
                    };
                    d && (y.value = b), t.setValue(e, y);
                  },
                  selRange(_) {
                    _.target.setSelectionRange(..._.detail.selRange);
                  },
                  charLimit: _ => {
                    const {
                        charLimit: b
                      } = _.detail,
                      {
                        target: y
                      } = _;
                    if (b === 0) {
                      y.removeAttribute("maxLength");
                      return;
                    }
                    y.setAttribute("maxLength", b);
                    let S = a.userValue;
                    S && !(S.length <= b) && (S = S.slice(0, b), y.value = a.userValue = S, t.setValue(e, {
                      value: S
                    }), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                      source: this,
                      detail: {
                        id: e,
                        name: "Keystroke",
                        value: S,
                        willCommit: !0,
                        commitKey: 1,
                        selStart: y.selectionStart,
                        selEnd: y.selectionEnd
                      }
                    }));
                  }
                };
                this._dispatchEventFromSandbox(g, f);
              }), n.addEventListener("keydown", f => {
                a.commitKey = 1;
                let g = -1;
                if (f.key === "Escape" ? g = 0 : f.key !== "Enter" || this.data.multiLine ? f.key === "Tab" && (a.commitKey = 3) : g = 2, g === -1) return;
                const {
                  value: _
                } = f.target;
                a.lastCommittedValue !== _ && (a.lastCommittedValue = _, a.userValue = _, this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: _,
                    willCommit: !0,
                    commitKey: g,
                    selStart: f.target.selectionStart,
                    selEnd: f.target.selectionEnd
                  }
                }));
              });
              const p = h;
              h = null, n.addEventListener("blur", f => {
                if (!a.focused || !f.relatedTarget) return;
                this.data.actions?.Blur || (a.focused = !1);
                const {
                  target: g
                } = f;
                let {
                  value: _
                } = g;
                if (d) {
                  if (_ && c === "time") {
                    const b = _.split(":").map(y => parseInt(y, 10));
                    _ = new Date(2e3, 0, 1, b[0], b[1], b[2] || 0).valueOf(), g.step = "";
                  } else _.includes("T") || (_ = `${_}T00:00`), _ = new Date(_).valueOf();
                  g.type = "text";
                }
                a.userValue = _, a.lastCommittedValue !== _ && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: _,
                    willCommit: !0,
                    commitKey: a.commitKey,
                    selStart: f.target.selectionStart,
                    selEnd: f.target.selectionEnd
                  }
                }), p(f);
              }), this.data.actions?.Keystroke && n.addEventListener("beforeinput", f => {
                a.lastCommittedValue = null;
                const {
                    data: g,
                    target: _
                  } = f,
                  {
                    value: b,
                    selectionStart: y,
                    selectionEnd: S
                  } = _;
                let k = y,
                  w = S;
                switch (f.inputType) {
                  case "deleteWordBackward":
                    {
                      const T = b.substring(0, y).match(/\w*[^\w]*$/);
                      T && (k -= T[0].length);
                      break;
                    }
                  case "deleteWordForward":
                    {
                      const T = b.substring(y).match(/^[^\w]*\w*/);
                      T && (w += T[0].length);
                      break;
                    }
                  case "deleteContentBackward":
                    y === S && (k -= 1);
                    break;
                  case "deleteContentForward":
                    y === S && (w += 1);
                }
                f.preventDefault(), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: b,
                    change: g || "",
                    willCommit: !1,
                    selStart: k,
                    selEnd: w
                  }
                });
              }), this._setEventListeners(n, a, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], f => f.target.value);
            }
            if (h && n.addEventListener("blur", h), this.data.comb) {
              const p = (this.data.rect[2] - this.data.rect[0]) / s;
              n.classList.add("comb"), n.style.letterSpacing = `calc(${p}px * var(--total-scale-factor) - 1ch)`;
            }
          } else n = document.createElement("div"), n.textContent = this.data.fieldValue, n.style.verticalAlign = "middle", n.style.display = "table-cell", this.data.hasOwnCanvas && (n.hidden = !0);
          return this._setTextStyle(n), this._setBackgroundColor(n), this._setDefaultPropertiesFromJS(n), this.container.append(n), this.container;
        }
      }, Yk_ = class extends EMt {
        constructor(t) {
          super(t, {
            isRenderable: !!t.data.hasOwnCanvas
          });
        }
      }, Xk_ = class extends EMt {
        constructor(t) {
          super(t, {
            isRenderable: t.renderForms
          });
        }
        render() {
          const t = this.annotationStorage,
            e = this.data,
            n = e.id;
          let i = t.getValue(n, {
            value: e.exportValue === e.fieldValue
          }).value;
          typeof i == "string" && (i = i !== "Off", t.setValue(n, {
            value: i
          })), this.container.classList.add("buttonWidgetAnnotation", "checkBox");
          const r = document.createElement("input");
          return TMt.add(r), r.setAttribute("data-element-id", n), r.disabled = e.readOnly, this._setRequired(r, this.data.required), r.type = "checkbox", r.name = e.fieldName, i && r.setAttribute("checked", !0), r.setAttribute("exportValue", e.exportValue), r.tabIndex = 0, r.addEventListener("change", s => {
            const {
              name: o,
              checked: a
            } = s.target;
            for (const l of this._getElementsByName(o, n)) {
              const c = a && l.exportValue === e.exportValue;
              l.domElement && (l.domElement.checked = c), t.setValue(l.id, {
                value: c
              });
            }
            t.setValue(n, {
              value: a
            });
          }), r.addEventListener("resetform", s => {
            const o = e.defaultFieldValue || "Off";
            s.target.checked = o === e.exportValue;
          }), this.enableScripting && this.hasJSActions && (r.addEventListener("updatefromsandbox", s => {
            const o = {
              value(a) {
                a.target.checked = a.detail.value !== "Off", t.setValue(n, {
                  value: a.target.checked
                });
              }
            };
            this._dispatchEventFromSandbox(o, s);
          }), this._setEventListeners(r, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], s => s.target.checked)), this._setBackgroundColor(r), this._setDefaultPropertiesFromJS(r), this.container.append(r), this.container;
        }
      }, owc = class extends EMt {
        constructor(t) {
          super(t, {
            isRenderable: t.renderForms
          });
        }
        render() {
          this.container.classList.add("buttonWidgetAnnotation", "radioButton");
          const t = this.annotationStorage,
            e = this.data,
            n = e.id;
          let i = t.getValue(n, {
            value: e.fieldValue === e.buttonValue
          }).value;
          if (typeof i == "string" && (i = i !== e.buttonValue, t.setValue(n, {
            value: i
          })), i) for (const s of this._getElementsByName(e.fieldName, n)) t.setValue(s.id, {
            value: !1
          });
          const r = document.createElement("input");
          if (TMt.add(r), r.setAttribute("data-element-id", n), r.disabled = e.readOnly, this._setRequired(r, this.data.required), r.type = "radio", r.name = e.fieldName, i && r.setAttribute("checked", !0), r.tabIndex = 0, r.addEventListener("change", s => {
            const {
              name: o,
              checked: a
            } = s.target;
            for (const l of this._getElementsByName(o, n)) t.setValue(l.id, {
              value: !1
            });
            t.setValue(n, {
              value: a
            });
          }), r.addEventListener("resetform", s => {
            const o = e.defaultFieldValue;
            s.target.checked = o != null && o === e.buttonValue;
          }), this.enableScripting && this.hasJSActions) {
            const s = e.buttonValue;
            r.addEventListener("updatefromsandbox", o => {
              const a = {
                value: l => {
                  const c = s === l.detail.value;
                  for (const u of this._getElementsByName(l.target.name)) {
                    const d = c && u.id === n;
                    u.domElement && (u.domElement.checked = d), t.setValue(u.id, {
                      value: d
                    });
                  }
                }
              };
              this._dispatchEventFromSandbox(a, o);
            }), this._setEventListeners(r, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], o => o.target.checked);
          }
          return this._setBackgroundColor(r), this._setDefaultPropertiesFromJS(r), this.container.append(r), this.container;
        }
      }, Qk_ = class extends XBs {
        constructor(t) {
          super(t, {
            ignoreBorder: t.data.hasAppearance
          });
        }
        render() {
          const t = super.render();
          t.classList.add("buttonWidgetAnnotation", "pushButton");
          const e = t.lastChild;
          return this.enableScripting && this.hasJSActions && e && (this._setDefaultPropertiesFromJS(e), e.addEventListener("updatefromsandbox", n => {
            this._dispatchEventFromSandbox({}, n);
          })), t;
        }
      }, Zk_ = class extends EMt {
        constructor(t) {
          super(t, {
            isRenderable: t.renderForms
          });
        }
        render() {
          this.container.classList.add("choiceWidgetAnnotation");
          const t = this.annotationStorage,
            e = this.data.id,
            n = t.getValue(e, {
              value: this.data.fieldValue
            }),
            i = document.createElement("select");
          TMt.add(i), i.setAttribute("data-element-id", e), i.disabled = this.data.readOnly, this._setRequired(i, this.data.required), i.name = this.data.fieldName, i.tabIndex = 0;
          let r = this.data.combo && this.data.options.length > 0;
          this.data.combo || (i.size = this.data.options.length, this.data.multiSelect && (i.multiple = !0)), i.addEventListener("resetform", c => {
            const u = this.data.defaultFieldValue;
            for (const d of i.options) d.selected = d.value === u;
          });
          for (const c of this.data.options) {
            const u = document.createElement("option");
            u.textContent = c.displayValue, u.value = c.exportValue, n.value.includes(c.exportValue) && (u.setAttribute("selected", !0), r = !1), i.append(u);
          }
          let s = null;
          if (r) {
            const c = document.createElement("option");
            c.value = " ", c.setAttribute("hidden", !0), c.setAttribute("selected", !0), i.prepend(c), s = () => {
              c.remove(), i.removeEventListener("input", s), s = null;
            }, i.addEventListener("input", s);
          }
          const o = c => {
            const u = c ? "value" : "textContent",
              {
                options: d,
                multiple: h
              } = i;
            return h ? Array.prototype.filter.call(d, p => p.selected).map(p => p[u]) : d.selectedIndex === -1 ? null : d[d.selectedIndex][u];
          };
          let a = o(!1);
          const l = c => {
            const u = c.target.options;
            return Array.prototype.map.call(u, d => ({
              displayValue: d.textContent,
              exportValue: d.value
            }));
          };
          return this.enableScripting && this.hasJSActions ? (i.addEventListener("updatefromsandbox", c => {
            const u = {
              value(d) {
                s?.();
                const h = d.detail.value,
                  p = new Set(Array.isArray(h) ? h : [h]);
                for (const f of i.options) f.selected = p.has(f.value);
                t.setValue(e, {
                  value: o(!0)
                }), a = o(!1);
              },
              multipleSelection(d) {
                i.multiple = !0;
              },
              remove(d) {
                const h = i.options,
                  p = d.detail.remove;
                h[p].selected = !1, i.remove(p), h.length > 0 && Array.prototype.findIndex.call(h, f => f.selected) === -1 && (h[0].selected = !0), t.setValue(e, {
                  value: o(!0),
                  items: l(d)
                }), a = o(!1);
              },
              clear(d) {
                for (; i.length !== 0;) i.remove(0);
                t.setValue(e, {
                  value: null,
                  items: []
                }), a = o(!1);
              },
              insert(d) {
                const {
                    index: h,
                    displayValue: p,
                    exportValue: f
                  } = d.detail.insert,
                  g = i.children[h],
                  _ = document.createElement("option");
                _.textContent = p, _.value = f, g ? g.before(_) : i.append(_), t.setValue(e, {
                  value: o(!0),
                  items: l(d)
                }), a = o(!1);
              },
              items(d) {
                const {
                  items: h
                } = d.detail;
                for (; i.length !== 0;) i.remove(0);
                for (const p of h) {
                  const {
                      displayValue: f,
                      exportValue: g
                    } = p,
                    _ = document.createElement("option");
                  _.textContent = f, _.value = g, i.append(_);
                }
                i.options.length > 0 && (i.options[0].selected = !0), t.setValue(e, {
                  value: o(!0),
                  items: l(d)
                }), a = o(!1);
              },
              indices(d) {
                const h = new Set(d.detail.indices);
                for (const p of d.target.options) p.selected = h.has(p.index);
                t.setValue(e, {
                  value: o(!0)
                }), a = o(!1);
              },
              editable(d) {
                d.target.disabled = !d.detail.editable;
              }
            };
            this._dispatchEventFromSandbox(u, c);
          }), i.addEventListener("input", c => {
            const u = o(!0),
              d = o(!1);
            t.setValue(e, {
              value: u
            }), c.preventDefault(), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: e,
                name: "Keystroke",
                value: a,
                change: d,
                changeEx: u,
                willCommit: !1,
                commitKey: 1,
                keyDown: !1
              }
            });
          }), this._setEventListeners(i, null, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"], ["input", "Action"], ["input", "Validate"]], c => c.target.value)) : i.addEventListener("input", function (c) {
            t.setValue(e, {
              value: o(!0)
            });
          }), this.data.combo && this._setTextStyle(i), this._setBackgroundColor(i), this._setDefaultPropertiesFromJS(i), this.container.append(i), this.container;
        }
      }, QBs = class extends rH {
        constructor(t) {
          const {
              data: e,
              elements: n,
              parent: i
            } = t,
            r = !!i._commentManager;
          if (super(t, {
            isRenderable: !r && rH._hasPopupData(e)
          }), this.elements = n, r && rH._hasPopupData(e)) {
            const s = this.popup = this.#e();
            for (const o of n) o.popup = s;
          } else this.popup = null;
        }
        #e() {
          return new Jk_({
            container: this.container,
            color: this.data.color,
            titleObj: this.data.titleObj,
            modificationDate: this.data.modificationDate || this.data.creationDate,
            contentsObj: this.data.contentsObj,
            richText: this.data.richText,
            rect: this.data.rect,
            parentRect: this.data.parentRect || null,
            parent: this.parent,
            elements: this.elements,
            open: this.data.open,
            commentManager: this.parent._commentManager
          });
        }
        render() {
          const {
            container: t
          } = this;
          t.classList.add("popupAnnotation"), t.role = "comment";
          const e = this.popup = this.#e(),
            n = [];
          for (const i of this.elements) i.popup = e, i.container.ariaHasPopup = "dialog", n.push(i.data.id), i.addHighlightArea();
          return this.container.setAttribute("aria-controls", n.map(i => `${DBs}${i}`).join(",")), this.container;
        }
      }