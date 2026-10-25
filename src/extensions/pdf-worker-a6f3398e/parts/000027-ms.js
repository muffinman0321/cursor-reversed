class ms extends gs {
    constructor(t) {
      super(t, {
        isRenderable: t.renderForms || t.data.hasOwnCanvas || !t.data.hasAppearance && !!t.data.fieldValue
      });
    }
    setPropertyOnSiblings(t, e, i, s) {
      const n = this.annotationStorage;
      for (const r of this._getElementsByName(t.name, t.id)) r.domElement && (r.domElement[e] = i), n.setValue(r.id, {
        [s]: i
      });
    }
    render() {
      const t = this.annotationStorage,
        e = this.data.id;
      this.container.classList.add("textWidgetAnnotation");
      let i = null;
      if (this.renderForms) {
        const s = t.getValue(e, {
          value: this.data.fieldValue
        });
        let n = s.value || "";
        const r = t.getValue(e, {
          charLimit: this.data.maxLen
        }).charLimit;
        r && n.length > r && (n = n.slice(0, r));
        let a = s.formattedValue || this.data.textContent?.join("\n") || null;
        a && this.data.comb && (a = a.replaceAll(/\s+/g, ""));
        const o = {
          userValue: n,
          formattedValue: a,
          lastCommittedValue: null,
          commitKey: 1,
          focused: !1
        };
        this.data.multiLine ? (i = document.createElement("textarea"), i.textContent = a ?? n, this.data.doNotScroll && (i.style.overflowY = "hidden")) : (i = document.createElement("input"), i.type = this.data.password ? "password" : "text", i.setAttribute("value", a ?? n), this.data.doNotScroll && (i.style.overflowX = "hidden")), this.data.hasOwnCanvas && (i.hidden = !0), os.add(i), i.setAttribute("data-element-id", e), i.disabled = this.data.readOnly, i.name = this.data.fieldName, i.tabIndex = 0;
        const {
            datetimeFormat: l,
            datetimeType: h,
            timeStep: c
          } = this.data,
          d = !!h && this.enableScripting;
        l && (i.title = l), this._setRequired(i, this.data.required), r && (i.maxLength = r), i.addEventListener("input", s => {
          t.setValue(e, {
            value: s.target.value
          }), this.setPropertyOnSiblings(i, "value", s.target.value, "value"), o.formattedValue = null;
        }), i.addEventListener("resetform", t => {
          const e = this.data.defaultFieldValue ?? "";
          i.value = o.userValue = e, o.formattedValue = null;
        });
        let u = t => {
          const {
            formattedValue: e
          } = o;
          null != e && (t.target.value = e), t.target.scrollLeft = 0;
        };
        if (this.enableScripting && this.hasJSActions) {
          i.addEventListener("focus", t => {
            if (o.focused) return;
            const {
              target: e
            } = t;
            if (d && (e.type = h, c && (e.step = c)), o.userValue) {
              const t = o.userValue;
              if (d) {
                if ("time" === h) {
                  const i = new Date(t),
                    s = [i.getHours(), i.getMinutes(), i.getSeconds()];
                  e.value = s.map(t => t.toString().padStart(2, "0")).join(":");
                } else e.value = new Date(t - ls).toISOString().split("date" === h ? "T" : ".", 1)[0];
              } else e.value = t;
            }
            o.lastCommittedValue = e.value, o.commitKey = 1, this.data.actions?.Focus || (o.focused = !0);
          }), i.addEventListener("updatefromsandbox", i => {
            this.showElementAndHideCanvas(i.target);
            const s = {
              value(i) {
                o.userValue = i.detail.value ?? "", d || t.setValue(e, {
                  value: o.userValue.toString()
                }), i.target.value = o.userValue;
              },
              formattedValue(i) {
                const {
                  formattedValue: s
                } = i.detail;
                o.formattedValue = s, null != s && i.target !== document.activeElement && (i.target.value = s);
                const n = {
                  formattedValue: s
                };
                d && (n.value = s), t.setValue(e, n);
              },
              selRange(t) {
                t.target.setSelectionRange(...t.detail.selRange);
              },
              charLimit: i => {
                const {
                    charLimit: s
                  } = i.detail,
                  {
                    target: n
                  } = i;
                if (0 === s) return void n.removeAttribute("maxLength");
                n.setAttribute("maxLength", s);
                let r = o.userValue;
                !r || r.length <= s || (r = r.slice(0, s), n.value = o.userValue = r, t.setValue(e, {
                  value: r
                }), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: r,
                    willCommit: !0,
                    commitKey: 1,
                    selStart: n.selectionStart,
                    selEnd: n.selectionEnd
                  }
                }));
              }
            };
            this._dispatchEventFromSandbox(s, i);
          }), i.addEventListener("keydown", t => {
            o.commitKey = 1;
            let i = -1;
            if ("Escape" === t.key ? i = 0 : "Enter" !== t.key || this.data.multiLine ? "Tab" === t.key && (o.commitKey = 3) : i = 2, -1 === i) return;
            const {
              value: s
            } = t.target;
            o.lastCommittedValue !== s && (o.lastCommittedValue = s, o.userValue = s, this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: e,
                name: "Keystroke",
                value: s,
                willCommit: !0,
                commitKey: i,
                selStart: t.target.selectionStart,
                selEnd: t.target.selectionEnd
              }
            }));
          });
          const s = u;
          u = null, i.addEventListener("blur", t => {
            if (!o.focused || !t.relatedTarget) return;
            this.data.actions?.Blur || (o.focused = !1);
            const {
              target: i
            } = t;
            let {
              value: n
            } = i;
            if (d) {
              if (n && "time" === h) {
                const t = n.split(":").map(t => parseInt(t, 10));
                n = new Date(2e3, 0, 1, t[0], t[1], t[2] || 0).valueOf(), i.step = "";
              } else n.includes("T") || (n = `${n}T00:00`), n = new Date(n).valueOf();
              i.type = "text";
            }
            o.userValue = n, o.lastCommittedValue !== n && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: e,
                name: "Keystroke",
                value: n,
                willCommit: !0,
                commitKey: o.commitKey,
                selStart: t.target.selectionStart,
                selEnd: t.target.selectionEnd
              }
            }), s(t);
          }), this.data.actions?.Keystroke && i.addEventListener("beforeinput", t => {
            o.lastCommittedValue = null;
            const {
                data: i,
                target: s
              } = t,
              {
                value: n,
                selectionStart: r,
                selectionEnd: a
              } = s;
            let l = r,
              h = a;
            switch (t.inputType) {
              case "deleteWordBackward":
                {
                  const t = n.substring(0, r).match(/\w*[^\w]*$/);
                  t && (l -= t[0].length);
                  break;
                }
              case "deleteWordForward":
                {
                  const t = n.substring(r).match(/^[^\w]*\w*/);
                  t && (h += t[0].length);
                  break;
                }
              case "deleteContentBackward":
                r === a && (l -= 1);
                break;
              case "deleteContentForward":
                r === a && (h += 1);
            }
            t.preventDefault(), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: e,
                name: "Keystroke",
                value: n,
                change: i || "",
                willCommit: !1,
                selStart: l,
                selEnd: h
              }
            });
          }), this._setEventListeners(i, o, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.value);
        }
        if (u && i.addEventListener("blur", u), this.data.comb) {
          const t = (this.data.rect[2] - this.data.rect[0]) / r;
          i.classList.add("comb"), i.style.letterSpacing = `calc(${t}px * var(--total-scale-factor) - 1ch)`;
        }
      } else i = document.createElement("div"), i.textContent = this.data.fieldValue, i.style.verticalAlign = "middle", i.style.display = "table-cell", this.data.hasOwnCanvas && (i.hidden = !0);
      return this._setTextStyle(i), this._setBackgroundColor(i), this._setDefaultPropertiesFromJS(i), this.container.append(i), this.container;
    }
  }
  class fs extends gs {
    constructor(t) {
      super(t, {
        isRenderable: !!t.data.hasOwnCanvas
      });
    }
  }
  class bs extends gs {
    constructor(t) {
      super(t, {
        isRenderable: t.renderForms
      });
    }
    render() {
      const t = this.annotationStorage,
        e = this.data,
        i = e.id;
      let s = t.getValue(i, {
        value: e.exportValue === e.fieldValue
      }).value;
      "string" == typeof s && (s = "Off" !== s, t.setValue(i, {
        value: s
      })), this.container.classList.add("buttonWidgetAnnotation", "checkBox");
      const n = document.createElement("input");
      return os.add(n), n.setAttribute("data-element-id", i), n.disabled = e.readOnly, this._setRequired(n, this.data.required), n.type = "checkbox", n.name = e.fieldName, s && n.setAttribute("checked", !0), n.setAttribute("exportValue", e.exportValue), n.tabIndex = 0, n.addEventListener("change", s => {
        const {
          name: n,
          checked: r
        } = s.target;
        for (const s of this._getElementsByName(n, i)) {
          const i = r && s.exportValue === e.exportValue;
          s.domElement && (s.domElement.checked = i), t.setValue(s.id, {
            value: i
          });
        }
        t.setValue(i, {
          value: r
        });
      }), n.addEventListener("resetform", t => {
        const i = e.defaultFieldValue || "Off";
        t.target.checked = i === e.exportValue;
      }), this.enableScripting && this.hasJSActions && (n.addEventListener("updatefromsandbox", e => {
        const s = {
          value(e) {
            e.target.checked = "Off" !== e.detail.value, t.setValue(i, {
              value: e.target.checked
            });
          }
        };
        this._dispatchEventFromSandbox(s, e);
      }), this._setEventListeners(n, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.checked)), this._setBackgroundColor(n), this._setDefaultPropertiesFromJS(n), this.container.append(n), this.container;
    }
  }
  class vs extends gs {
    constructor(t) {
      super(t, {
        isRenderable: t.renderForms
      });
    }
    render() {
      this.container.classList.add("buttonWidgetAnnotation", "radioButton");
      const t = this.annotationStorage,
        e = this.data,
        i = e.id;
      let s = t.getValue(i, {
        value: e.fieldValue === e.buttonValue
      }).value;
      if ("string" == typeof s && (s = s !== e.buttonValue, t.setValue(i, {
        value: s
      })), s) for (const s of this._getElementsByName(e.fieldName, i)) t.setValue(s.id, {
        value: !1
      });
      const n = document.createElement("input");
      if (os.add(n), n.setAttribute("data-element-id", i), n.disabled = e.readOnly, this._setRequired(n, this.data.required), n.type = "radio", n.name = e.fieldName, s && n.setAttribute("checked", !0), n.tabIndex = 0, n.addEventListener("change", e => {
        const {
          name: s,
          checked: n
        } = e.target;
        for (const e of this._getElementsByName(s, i)) t.setValue(e.id, {
          value: !1
        });
        t.setValue(i, {
          value: n
        });
      }), n.addEventListener("resetform", t => {
        const i = e.defaultFieldValue;
        t.target.checked = null != i && i === e.buttonValue;
      }), this.enableScripting && this.hasJSActions) {
        const s = e.buttonValue;
        n.addEventListener("updatefromsandbox", e => {
          const n = {
            value: e => {
              const n = s === e.detail.value;
              for (const s of this._getElementsByName(e.target.name)) {
                const e = n && s.id === i;
                s.domElement && (s.domElement.checked = e), t.setValue(s.id, {
                  value: e
                });
              }
            }
          };
          this._dispatchEventFromSandbox(n, e);
        }), this._setEventListeners(n, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.checked);
      }
      return this._setBackgroundColor(n), this._setDefaultPropertiesFromJS(n), this.container.append(n), this.container;
    }
  }
  class ys extends us {
    constructor(t) {
      super(t, {
        ignoreBorder: t.data.hasAppearance
      });
    }
    render() {
      const t = super.render();
      t.classList.add("buttonWidgetAnnotation", "pushButton");
      const e = t.lastChild;
      return this.enableScripting && this.hasJSActions && e && (this._setDefaultPropertiesFromJS(e), e.addEventListener("updatefromsandbox", t => {
        this._dispatchEventFromSandbox({}, t);
      })), t;
    }
  }
  class ws extends gs {
    constructor(t) {
      super(t, {
        isRenderable: t.renderForms
      });
    }
    render() {
      this.container.classList.add("choiceWidgetAnnotation");
      const t = this.annotationStorage,
        e = this.data.id,
        i = t.getValue(e, {
          value: this.data.fieldValue
        }),
        s = document.createElement("select");
      os.add(s), s.setAttribute("data-element-id", e), s.disabled = this.data.readOnly, this._setRequired(s, this.data.required), s.name = this.data.fieldName, s.tabIndex = 0;
      let n = this.data.combo && this.data.options.length > 0;
      this.data.combo || (s.size = this.data.options.length, this.data.multiSelect && (s.multiple = !0)), s.addEventListener("resetform", t => {
        const e = this.data.defaultFieldValue;
        for (const t of s.options) t.selected = t.value === e;
      });
      for (const t of this.data.options) {
        const e = document.createElement("option");
        e.textContent = t.displayValue, e.value = t.exportValue, i.value.includes(t.exportValue) && (e.setAttribute("selected", !0), n = !1), s.append(e);
      }
      let r = null;
      if (n) {
        const t = document.createElement("option");
        t.value = " ", t.setAttribute("hidden", !0), t.setAttribute("selected", !0), s.prepend(t), r = () => {
          t.remove(), s.removeEventListener("input", r), r = null;
        }, s.addEventListener("input", r);
      }
      const a = t => {
        const e = t ? "value" : "textContent",
          {
            options: i,
            multiple: n
          } = s;
        return n ? Array.prototype.filter.call(i, t => t.selected).map(t => t[e]) : -1 === i.selectedIndex ? null : i[i.selectedIndex][e];
      };
      let o = a(!1);
      const l = t => {
        const e = t.target.options;
        return Array.prototype.map.call(e, t => ({
          displayValue: t.textContent,
          exportValue: t.value
        }));
      };
      return this.enableScripting && this.hasJSActions ? (s.addEventListener("updatefromsandbox", i => {
        const n = {
          value(i) {
            r?.();
            const n = i.detail.value,
              l = new Set(Array.isArray(n) ? n : [n]);
            for (const t of s.options) t.selected = l.has(t.value);
            t.setValue(e, {
              value: a(!0)
            }), o = a(!1);
          },
          multipleSelection(t) {
            s.multiple = !0;
          },
          remove(i) {
            const n = s.options,
              r = i.detail.remove;
            n[r].selected = !1, s.remove(r), n.length > 0 && -1 === Array.prototype.findIndex.call(n, t => t.selected) && (n[0].selected = !0), t.setValue(e, {
              value: a(!0),
              items: l(i)
            }), o = a(!1);
          },
          clear(i) {
            for (; 0 !== s.length;) s.remove(0);
            t.setValue(e, {
              value: null,
              items: []
            }), o = a(!1);
          },
          insert(i) {
            const {
                index: n,
                displayValue: r,
                exportValue: h
              } = i.detail.insert,
              c = s.children[n],
              d = document.createElement("option");
            d.textContent = r, d.value = h, c ? c.before(d) : s.append(d), t.setValue(e, {
              value: a(!0),
              items: l(i)
            }), o = a(!1);
          },
          items(i) {
            const {
              items: n
            } = i.detail;
            for (; 0 !== s.length;) s.remove(0);
            for (const t of n) {
              const {
                  displayValue: e,
                  exportValue: i
                } = t,
                n = document.createElement("option");
              n.textContent = e, n.value = i, s.append(n);
            }
            s.options.length > 0 && (s.options[0].selected = !0), t.setValue(e, {
              value: a(!0),
              items: l(i)
            }), o = a(!1);
          },
          indices(i) {
            const s = new Set(i.detail.indices);
            for (const t of i.target.options) t.selected = s.has(t.index);
            t.setValue(e, {
              value: a(!0)
            }), o = a(!1);
          },
          editable(t) {
            t.target.disabled = !t.detail.editable;
          }
        };
        this._dispatchEventFromSandbox(n, i);
      }), s.addEventListener("input", i => {
        const s = a(!0),
          n = a(!1);
        t.setValue(e, {
          value: s
        }), i.preventDefault(), this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
          source: this,
          detail: {
            id: e,
            name: "Keystroke",
            value: o,
            change: n,
            changeEx: s,
            willCommit: !1,
            commitKey: 1,
            keyDown: !1
          }
        });
      }), this._setEventListeners(s, null, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"], ["input", "Action"], ["input", "Validate"]], t => t.target.value)) : s.addEventListener("input", (function (i) {
        t.setValue(e, {
          value: a(!0)
        });
      })), this.data.combo && this._setTextStyle(s), this._setBackgroundColor(s), this._setDefaultPropertiesFromJS(s), this.container.append(s), this.container;
    }
  }
  class xs extends cs {
    constructor(t) {
      const {
          data: e,
          elements: i,
          parent: s
        } = t,
        n = !!s._commentManager;
      if (super(t, {
        isRenderable: !n && cs._hasPopupData(e)
      }), this.elements = i, n && cs._hasPopupData(e)) {
        const t = this.popup = this.#fr();
        for (const e of i) e.popup = t;
      } else this.popup = null;
    }
    #fr() {
      return new As({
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
      const e = this.popup = this.#fr(),
        i = [];
      for (const t of this.elements) t.popup = e, t.container.ariaHasPopup = "dialog", i.push(t.data.id), t.addHighlightArea();
      return this.container.setAttribute("aria-controls", i.map(t => `${G}${t}`).join(",")), this.container;
    }
  }
  class As {
    #U = null;
    #br = this.#nr.bind(this);
    #vr = this.#yr.bind(this);
    #wr = this.#xr.bind(this);
    #Ar = this.#_r.bind(this);
    #Sr = null;
    #xt = null;
    #Er = null;
    #Cr = null;
    #Tr = null;
    #Mr = null;
    #kr = null;
    #Dr = !1;
    #Pr = null;
    #Ir = null;
    #M = null;
    #Rr = null;
    #Lr = null;
    #pe = null;
    #Br = null;
    #he = null;
    #Fr = null;
    #hr = null;
    #Or = !1;
    #Nr = null;
    #Ur = null;
    constructor({
      container: t,
      color: e,
      elements: i,
      titleObj: s,
      modificationDate: n,
      contentsObj: r,
      richText: a,
      parent: o,
      rect: l,
      parentRect: h,
      open: c,
      commentManager: d = null
    }) {
      this.#xt = t, this.#Fr = s, this.#Er = r, this.#he = a, this.#Mr = o, this.#Sr = e, this.#Br = l, this.#kr = h, this.#Tr = i, this.#U = d, this.#Nr = i[0], this.#Cr = ht.toDateObject(n), this.trigger = i.flatMap(t => t.getElementsToTriggerPopup()), d ? this.renderCommentButton() : (this.#zr(), this.#xt.hidden = !0, c && this.#_r());
    }
    #zr() {
      if (this.#Ir) return;
      this.#Ir = new AbortController();
      const {
        signal: t
      } = this.#Ir;
      for (const e of this.trigger) e.addEventListener("click", this.#Ar, {
        signal: t
      }), e.addEventListener("pointerenter", this.#wr, {
        signal: t
      }), e.addEventListener("pointerleave", this.#vr, {
        signal: t
      }), e.classList.add("popupTriggerArea");
      for (const e of this.#Tr) e.container?.addEventListener("keydown", this.#br, {
        signal: t
      });
    }
    #Hr() {
      const t = this.#Tr.find(t => t.hasCommentButton);
      t && (this.#Lr = t._normalizePoint(t.commentButtonPosition));
    }
    renderCommentButton() {
      if (this.#Rr) return;
      if (this.#Lr || this.#Hr(), !this.#Lr) return;
      const {
          signal: t
        } = this.#Ir = new AbortController(),
        e = !!this.#Nr.extraPopupElement,
        i = () => {
          this.#U.toggleCommentPopup(this, !0, void 0, !e);
        },
        s = () => {
          this.#U.toggleCommentPopup(this, !1, !0, !e);
        },
        n = () => {
          this.#U.toggleCommentPopup(this, !1, !1);
        };
      if (e) {
        this.#Rr = this.#Nr.container;
        for (const e of this.trigger) e.ariaHasPopup = "dialog", e.ariaControls = "commentPopup", e.addEventListener("keydown", this.#br, {
          signal: t
        }), e.addEventListener("click", i, {
          signal: t
        }), e.addEventListener("pointerenter", s, {
          signal: t
        }), e.addEventListener("pointerleave", n, {
          signal: t
        }), e.classList.add("popupTriggerArea");
      } else {
        const e = this.#Rr = document.createElement("button");
        e.className = "annotationCommentButton";
        const r = this.#Nr.container;
        e.style.zIndex = r.style.zIndex + 1, e.tabIndex = 0, e.ariaHasPopup = "dialog", e.ariaControls = "commentPopup", e.setAttribute("data-l10n-id", "pdfjs-show-comment-button"), this.#jr(), this.#$r(), e.addEventListener("keydown", this.#br, {
          signal: t
        }), e.addEventListener("click", i, {
          signal: t
        }), e.addEventListener("pointerenter", s, {
          signal: t
        }), e.addEventListener("pointerleave", n, {
          signal: t
        }), r.after(e);
      }
    }
    #$r() {
      if (this.#Nr.extraPopupElement && !this.#Nr.editor) return;
      this.renderCommentButton();
      const [t, e] = this.#Lr,
        {
          style: i
        } = this.#Rr;
      i.left = `calc(${t}%)`, i.top = `calc(${e}% - var(--comment-button-dim))`;
    }
    #jr() {
      this.#Nr.extraPopupElement || (this.renderCommentButton(), this.#Rr.style.backgroundColor = this.commentButtonColor || "");
    }
    get commentButtonColor() {
      const {
        color: t,
        opacity: e
      } = this.#Nr.commentData;
      return t ? this.#Mr._commentManager.makeCommentColor(t, e) : null;
    }
    focusCommentButton() {
      setTimeout(() => {
        this.#Rr?.focus();
      }, 0);
    }
    getData() {
      const {
        richText: t,
        color: e,
        opacity: i,
        creationDate: s,
        modificationDate: n
      } = this.#Nr.commentData;
      return {
        contentsObj: {
          str: this.comment
        },
        richText: t,
        color: e,
        opacity: i,
        creationDate: s,
        modificationDate: n
      };
    }
    get elementBeforePopup() {
      return this.#Rr;
    }
    get comment() {
      return this.#Ur ||= this.#Nr.commentText, this.#Ur;
    }
    set comment(t) {
      t !== this.comment && (this.#Nr.commentText = this.#Ur = t);
    }
    get parentBoundingClientRect() {
      return this.#Nr.layer.getBoundingClientRect();
    }
    setCommentButtonStates({
      selected: t,
      hasPopup: e
    }) {
      this.#Rr && (this.#Rr.classList.toggle("selected", t), this.#Rr.ariaExpanded = e);
    }
    setSelectedCommentButton(t) {
      this.#Rr.classList.toggle("selected", t);
    }
    get commentPopupPosition() {
      if (this.#pe) return this.#pe;
      const {
          x: t,
          y: e,
          height: i
        } = this.#Rr.getBoundingClientRect(),
        {
          x: s,
          y: n,
          width: r,
          height: a
        } = this.#Nr.layer.getBoundingClientRect();
      return [(t - s) / r, (e + i - n) / a];
    }
    set commentPopupPosition(t) {
      this.#pe = t;
    }
    hasDefaultPopupPosition() {
      return null === this.#pe;
    }
    get commentButtonPosition() {
      return this.#Lr;
    }
    get commentButtonWidth() {
      return this.#Rr.getBoundingClientRect().width / this.parentBoundingClientRect.width;
    }
    editComment(t) {
      const [e, i] = this.#pe || this.commentButtonPosition.map(t => t / 100),
        s = this.parentBoundingClientRect,
        {
          x: n,
          y: r,
          width: a,
          height: o
        } = s;
      this.#U.showDialog(null, this, n + e * a, r + i * o, {
        ...t,
        parentDimensions: s
      });
    }
    render() {
      if (this.#Pr) return;
      const t = this.#Pr = document.createElement("div");
      if (t.className = "popup", this.#Sr) {
        const e = t.style.outlineColor = z.makeHexColor(...this.#Sr);
        t.style.backgroundColor = `color-mix(in srgb, ${e} 30%, white)`;
      }
      const e = document.createElement("span");
      if (e.className = "header", this.#Fr?.str) {
        const t = document.createElement("span");
        t.className = "title", e.append(t), {
          dir: t.dir,
          str: t.textContent
        } = this.#Fr;
      }
      if (t.append(e), this.#Cr) {
        const t = document.createElement("time");
        t.className = "popupDate", t.setAttribute("data-l10n-id", "pdfjs-annotation-date-time-string"), t.setAttribute("data-l10n-args", JSON.stringify({
          dateObj: this.#Cr.valueOf()
        })), t.dateTime = this.#Cr.toISOString(), e.append(t);
      }
      Ct({
        html: this.#Vr || this.#Er.str,
        dir: this.#Er?.dir,
        className: "popupContent"
      }, t), this.#xt.append(t);
    }
    get #Vr() {
      const t = this.#he,
        e = this.#Er;
      return !t?.str || e?.str && e.str !== t.str ? null : this.#he.html || null;
    }
    get #Gr() {
      return this.#Vr?.attributes?.style?.fontSize || 0;
    }
    get #Wr() {
      return this.#Vr?.attributes?.style?.color || null;
    }
    #qr(t) {
      const e = [],
        i = {
          str: t,
          html: {
            name: "div",
            attributes: {
              dir: "auto"
            },
            children: [{
              name: "p",
              children: e
            }]
          }
        },
        s = {
          style: {
            color: this.#Wr,
            fontSize: this.#Gr ? `calc(${this.#Gr}px * var(--total-scale-factor))` : ""
          }
        };
      for (const i of t.split("\n")) e.push({
        name: "span",
        value: i,
        attributes: s
      });
      return i;
    }
    #nr(t) {
      t.altKey || t.shiftKey || t.ctrlKey || t.metaKey || ("Enter" === t.key || "Escape" === t.key && this.#Dr) && this.#_r();
    }
    updateEdited({
      rect: t,
      popup: e,
      deleted: i
    }) {
      if (this.#U) return i ? (this.remove(), this.#Ur = null) : e && (e.deleted ? this.remove() : (this.#jr(), this.#Ur = e.text)), void (t && (this.#Lr = null, this.#Hr(), this.#$r()));
      i || e?.deleted ? this.remove() : (this.#zr(), this.#hr ||= {
        contentsObj: this.#Er,
        richText: this.#he
      }, t && (this.#M = null), e && e.text && (this.#he = this.#qr(e.text), this.#Cr = ht.toDateObject(e.date), this.#Er = null), this.#Pr?.remove(), this.#Pr = null);
    }
    resetEdited() {
      this.#hr && ({
        contentsObj: this.#Er,
        richText: this.#he
      } = this.#hr, this.#hr = null, this.#Pr?.remove(), this.#Pr = null, this.#M = null);
    }
    remove() {
      if (this.#Ir?.abort(), this.#Ir = null, this.#Pr?.remove(), this.#Pr = null, this.#Or = !1, this.#Dr = !1, this.#Rr?.remove(), this.#Rr = null, this.trigger) for (const t of this.trigger) t.classList.remove("popupTriggerArea");
    }
    #Xr() {
      if (null !== this.#M) return;
      const {
        page: {
          view: t
        },
        viewport: {
          rawDims: {
            pageWidth: e,
            pageHeight: i,
            pageX: s,
            pageY: n
          }
        }
      } = this.#Mr;
      let r = !!this.#kr,
        a = r ? this.#kr : this.#Br;
      for (const t of this.#Tr) if (!a || null !== z.intersect(t.data.rect, a)) {
        a = t.data.rect, r = !0;
        break;
      }
      const o = z.normalizeRect([a[0], t[3] - a[1] + t[1], a[2], t[3] - a[3] + t[1]]),
        l = r ? a[2] - a[0] + 5 : 0,
        h = o[0] + l,
        c = o[1];
      this.#M = [100 * (h - s) / e, 100 * (c - n) / i];
      const {
        style: d
      } = this.#xt;
      d.left = `${this.#M[0]}%`, d.top = `${this.#M[1]}%`;
    }
    #_r() {
      this.#U ? this.#U.toggleCommentPopup(this, !1) : (this.#Dr = !this.#Dr, this.#Dr ? (this.#xr(), this.#xt.addEventListener("click", this.#Ar), this.#xt.addEventListener("keydown", this.#br)) : (this.#yr(), this.#xt.removeEventListener("click", this.#Ar), this.#xt.removeEventListener("keydown", this.#br)));
    }
    #xr() {
      this.#Pr || this.render(), this.isVisible ? this.#Dr && this.#xt.classList.add("focused") : (this.#Xr(), this.#xt.hidden = !1, this.#xt.style.zIndex = parseInt(this.#xt.style.zIndex) + 1e3);
    }
    #yr() {
      this.#xt.classList.remove("focused"), !this.#Dr && this.isVisible && (this.#xt.hidden = !0, this.#xt.style.zIndex = parseInt(this.#xt.style.zIndex) - 1e3);
    }
    forceHide() {
      this.#Or = this.isVisible, this.#Or && (this.#xt.hidden = !0);
    }
    maybeShow() {
      this.#U || (this.#zr(), this.#Or && (this.#Pr || this.#xr(), this.#Or = !1, this.#xt.hidden = !1));
    }
    get isVisible() {
      return !this.#U && !1 === this.#xt.hidden;
    }
  }
  class _s extends cs {
    constructor(t) {
      super(t, {
        isRenderable: !0,
        ignoreBorder: !0
      }), this.textContent = t.data.textContent, this.textPosition = t.data.textPosition, this.annotationEditorType = d.FREETEXT;
    }
    render() {
      if (this.container.classList.add("freeTextAnnotation"), this.textContent) {
        const t = document.createElement("div");
        t.classList.add("annotationTextContent"), t.setAttribute("role", "comment");
        for (const e of this.textContent) {
          const i = document.createElement("span");
          i.textContent = e, t.append(i);
        }
        this.container.append(t);
      }
      return !this.data.popupRef && this.hasPopupData && this._createPopup(), this._editOnDoubleClick(), this.container;
    }
  }
  class Ss extends cs {
    #Yr = null;
    constructor(t) {
      super(t, {
        isRenderable: !0,
        ignoreBorder: !0
      });
    }
    render() {
      this.container.classList.add("lineAnnotation");
      const {
          data: t,
          width: e,
          height: i
        } = this,
        s = this.svgFactory.create(e, i, !0),
        n = this.#Yr = this.svgFactory.createElement("svg:line");
      return n.setAttribute("x1", t.rect[2] - t.lineCoordinates[0]), n.setAttribute("y1", t.rect[3] - t.lineCoordinates[1]), n.setAttribute("x2", t.rect[2] - t.lineCoordinates[2]), n.setAttribute("y2", t.rect[3] - t.lineCoordinates[3]), n.setAttribute("stroke-width", t.borderStyle.width || 1), n.setAttribute("stroke", "transparent"), n.setAttribute("fill", "transparent"), s.append(n), this.container.append(s), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
    }
    getElementsToTriggerPopup() {
      return this.#Yr;
    }
    addHighlightArea() {
      this.container.classList.add("highlightArea");
    }
  }
  class Es extends cs {
    #Kr = null;
    constructor(t) {
      super(t, {
        isRenderable: !0,
        ignoreBorder: !0
      });
    }
    render() {
      this.container.classList.add("squareAnnotation");
      const {
          data: t,
          width: e,
          height: i
        } = this,
        s = this.svgFactory.create(e, i, !0),
        n = t.borderStyle.width,
        r = this.#Kr = this.svgFactory.createElement("svg:rect");
      return r.setAttribute("x", n / 2), r.setAttribute("y", n / 2), r.setAttribute("width", e - n), r.setAttribute("height", i - n), r.setAttribute("stroke-width", n || 1), r.setAttribute("stroke", "transparent"), r.setAttribute("fill", "transparent"), s.append(r), this.container.append(s), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
    }
    getElementsToTriggerPopup() {
      return this.#Kr;
    }
    addHighlightArea() {
      this.container.classList.add("highlightArea");
    }
  }
  class Cs extends cs {
    #Qr = null;
    constructor(t) {
      super(t, {
        isRenderable: !0,
        ignoreBorder: !0
      });
    }
    render() {
      this.container.classList.add("circleAnnotation");
      const {
          data: t,
          width: e,
          height: i
        } = this,
        s = this.svgFactory.create(e, i, !0),
        n = t.borderStyle.width,
        r = this.#Qr = this.svgFactory.createElement("svg:ellipse");
      return r.setAttribute("cx", e / 2), r.setAttribute("cy", i / 2), r.setAttribute("rx", e / 2 - n / 2), r.setAttribute("ry", i / 2 - n / 2), r.setAttribute("stroke-width", n || 1), r.setAttribute("stroke", "transparent"), r.setAttribute("fill", "transparent"), s.append(r), this.container.append(s), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
    }
    getElementsToTriggerPopup() {
      return this.#Qr;
    }
    addHighlightArea() {
      this.container.classList.add("highlightArea");
    }
  }