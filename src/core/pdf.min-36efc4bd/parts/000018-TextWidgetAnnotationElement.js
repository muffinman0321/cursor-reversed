class TextWidgetAnnotationElement extends WidgetAnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: t.renderForms || t.data.hasOwnCanvas || !t.data.hasAppearance && !!t.data.fieldValue
    });
  }
  setPropertyOnSiblings(t, e, i, s) {
    const n = this.annotationStorage;
    for (const r of this._getElementsByName(t.name, t.id)) {
      r.domElement && (r.domElement[e] = i);
      n.setValue(r.id, {
        [s]: i
      });
    }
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
      if (this.data.multiLine) {
        i = document.createElement("textarea");
        i.textContent = a ?? n;
        this.data.doNotScroll && (i.style.overflowY = "hidden");
      } else {
        i = document.createElement("input");
        i.type = this.data.password ? "password" : "text";
        i.setAttribute("value", a ?? n);
        this.data.doNotScroll && (i.style.overflowX = "hidden");
      }
      this.data.hasOwnCanvas && (i.hidden = !0);
      Lt.add(i);
      i.setAttribute("data-element-id", e);
      i.disabled = this.data.readOnly;
      i.name = this.data.fieldName;
      i.tabIndex = 0;
      const {
          datetimeFormat: l,
          datetimeType: h,
          timeStep: d
        } = this.data,
        c = !!h && this.enableScripting;
      l && (i.title = l);
      this._setRequired(i, this.data.required);
      r && (i.maxLength = r);
      i.addEventListener("input", s => {
        t.setValue(e, {
          value: s.target.value
        });
        this.setPropertyOnSiblings(i, "value", s.target.value, "value");
        o.formattedValue = null;
      });
      i.addEventListener("resetform", t => {
        const e = this.data.defaultFieldValue ?? "";
        i.value = o.userValue = e;
        o.formattedValue = null;
      });
      let blurListener = t => {
        const {
          formattedValue: e
        } = o;
        null != e && (t.target.value = e);
        t.target.scrollLeft = 0;
      };
      if (this.enableScripting && this.hasJSActions) {
        i.addEventListener("focus", t => {
          if (o.focused) return;
          const {
            target: e
          } = t;
          if (c) {
            e.type = h;
            d && (e.step = d);
          }
          if (o.userValue) {
            const t = o.userValue;
            if (c) {
              if ("time" === h) {
                const i = new Date(t),
                  s = [i.getHours(), i.getMinutes(), i.getSeconds()];
                e.value = s.map(t => t.toString().padStart(2, "0")).join(":");
              } else e.value = new Date(t - Bt).toISOString().split("date" === h ? "T" : ".", 1)[0];
            } else e.value = t;
          }
          o.lastCommittedValue = e.value;
          o.commitKey = 1;
          this.data.actions?.Focus || (o.focused = !0);
        });
        i.addEventListener("updatefromsandbox", i => {
          this.showElementAndHideCanvas(i.target);
          const s = {
            value(i) {
              o.userValue = i.detail.value ?? "";
              c || t.setValue(e, {
                value: o.userValue.toString()
              });
              i.target.value = o.userValue;
            },
            formattedValue(i) {
              const {
                formattedValue: s
              } = i.detail;
              o.formattedValue = s;
              null != s && i.target !== document.activeElement && (i.target.value = s);
              const n = {
                formattedValue: s
              };
              c && (n.value = s);
              t.setValue(e, n);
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
              if (0 === s) {
                n.removeAttribute("maxLength");
                return;
              }
              n.setAttribute("maxLength", s);
              let r = o.userValue;
              if (r && !(r.length <= s)) {
                r = r.slice(0, s);
                n.value = o.userValue = r;
                t.setValue(e, {
                  value: r
                });
                this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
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
                });
              }
            }
          };
          this._dispatchEventFromSandbox(s, i);
        });
        i.addEventListener("keydown", t => {
          o.commitKey = 1;
          let i = -1;
          "Escape" === t.key ? i = 0 : "Enter" !== t.key || this.data.multiLine ? "Tab" === t.key && (o.commitKey = 3) : i = 2;
          if (-1 === i) return;
          const {
            value: s
          } = t.target;
          if (o.lastCommittedValue !== s) {
            o.lastCommittedValue = s;
            o.userValue = s;
            this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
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
            });
          }
        });
        const s = blurListener;
        blurListener = null;
        i.addEventListener("blur", t => {
          if (!o.focused || !t.relatedTarget) return;
          this.data.actions?.Blur || (o.focused = !1);
          const {
            target: i
          } = t;
          let {
            value: n
          } = i;
          if (c) {
            if (n && "time" === h) {
              const t = n.split(":").map(t => parseInt(t, 10));
              n = new Date(2e3, 0, 1, t[0], t[1], t[2] || 0).valueOf();
              i.step = "";
            } else {
              n.includes("T") || (n = `${n}T00:00`);
              n = new Date(n).valueOf();
            }
            i.type = "text";
          }
          o.userValue = n;
          o.lastCommittedValue !== n && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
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
          });
          s(t);
        });
        this.data.actions?.Keystroke && i.addEventListener("beforeinput", t => {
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
          t.preventDefault();
          this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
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
        });
        this._setEventListeners(i, o, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.value);
      }
      blurListener && i.addEventListener("blur", blurListener);
      if (this.data.comb) {
        const t = (this.data.rect[2] - this.data.rect[0]) / r;
        i.classList.add("comb");
        i.style.letterSpacing = `calc(${t}px * var(--total-scale-factor) - 1ch)`;
      }
    } else {
      i = document.createElement("div");
      i.textContent = this.data.fieldValue;
      i.style.verticalAlign = "middle";
      i.style.display = "table-cell";
      this.data.hasOwnCanvas && (i.hidden = !0);
    }
    this._setTextStyle(i);
    this._setBackgroundColor(i);
    this._setDefaultPropertiesFromJS(i);
    this.container.append(i);
    return this.container;
  }
}
class SignatureWidgetAnnotationElement extends WidgetAnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !!t.data.hasOwnCanvas
    });
  }
}
class CheckboxWidgetAnnotationElement extends WidgetAnnotationElement {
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
    if ("string" == typeof s) {
      s = "Off" !== s;
      t.setValue(i, {
        value: s
      });
    }
    this.container.classList.add("buttonWidgetAnnotation", "checkBox");
    const n = document.createElement("input");
    Lt.add(n);
    n.setAttribute("data-element-id", i);
    n.disabled = e.readOnly;
    this._setRequired(n, this.data.required);
    n.type = "checkbox";
    n.name = e.fieldName;
    s && n.setAttribute("checked", !0);
    n.setAttribute("exportValue", e.exportValue);
    n.tabIndex = 0;
    n.addEventListener("change", s => {
      const {
        name: n,
        checked: r
      } = s.target;
      for (const s of this._getElementsByName(n, i)) {
        const i = r && s.exportValue === e.exportValue;
        s.domElement && (s.domElement.checked = i);
        t.setValue(s.id, {
          value: i
        });
      }
      t.setValue(i, {
        value: r
      });
    });
    n.addEventListener("resetform", t => {
      const i = e.defaultFieldValue || "Off";
      t.target.checked = i === e.exportValue;
    });
    if (this.enableScripting && this.hasJSActions) {
      n.addEventListener("updatefromsandbox", e => {
        const s = {
          value(e) {
            e.target.checked = "Off" !== e.detail.value;
            t.setValue(i, {
              value: e.target.checked
            });
          }
        };
        this._dispatchEventFromSandbox(s, e);
      });
      this._setEventListeners(n, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.checked);
    }
    this._setBackgroundColor(n);
    this._setDefaultPropertiesFromJS(n);
    this.container.append(n);
    return this.container;
  }
}
class RadioButtonWidgetAnnotationElement extends WidgetAnnotationElement {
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
    if ("string" == typeof s) {
      s = s !== e.buttonValue;
      t.setValue(i, {
        value: s
      });
    }
    if (s) for (const s of this._getElementsByName(e.fieldName, i)) t.setValue(s.id, {
      value: !1
    });
    const n = document.createElement("input");
    Lt.add(n);
    n.setAttribute("data-element-id", i);
    n.disabled = e.readOnly;
    this._setRequired(n, this.data.required);
    n.type = "radio";
    n.name = e.fieldName;
    s && n.setAttribute("checked", !0);
    n.tabIndex = 0;
    n.addEventListener("change", e => {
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
    });
    n.addEventListener("resetform", t => {
      const i = e.defaultFieldValue;
      t.target.checked = null != i && i === e.buttonValue;
    });
    if (this.enableScripting && this.hasJSActions) {
      const s = e.buttonValue;
      n.addEventListener("updatefromsandbox", e => {
        const n = {
          value: e => {
            const n = s === e.detail.value;
            for (const s of this._getElementsByName(e.target.name)) {
              const e = n && s.id === i;
              s.domElement && (s.domElement.checked = e);
              t.setValue(s.id, {
                value: e
              });
            }
          }
        };
        this._dispatchEventFromSandbox(n, e);
      });
      this._setEventListeners(n, null, [["change", "Validate"], ["change", "Action"], ["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"]], t => t.target.checked);
    }
    this._setBackgroundColor(n);
    this._setDefaultPropertiesFromJS(n);
    this.container.append(n);
    return this.container;
  }
}
class PushButtonWidgetAnnotationElement extends LinkAnnotationElement {
  constructor(t) {
    super(t, {
      ignoreBorder: t.data.hasAppearance
    });
  }
  render() {
    const t = super.render();
    t.classList.add("buttonWidgetAnnotation", "pushButton");
    const e = t.lastChild;
    if (this.enableScripting && this.hasJSActions && e) {
      this._setDefaultPropertiesFromJS(e);
      e.addEventListener("updatefromsandbox", t => {
        this._dispatchEventFromSandbox({}, t);
      });
    }
    return t;
  }
}
class ChoiceWidgetAnnotationElement extends WidgetAnnotationElement {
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
    Lt.add(s);
    s.setAttribute("data-element-id", e);
    s.disabled = this.data.readOnly;
    this._setRequired(s, this.data.required);
    s.name = this.data.fieldName;
    s.tabIndex = 0;
    let n = this.data.combo && this.data.options.length > 0;
    if (!this.data.combo) {
      s.size = this.data.options.length;
      this.data.multiSelect && (s.multiple = !0);
    }
    s.addEventListener("resetform", t => {
      const e = this.data.defaultFieldValue;
      for (const t of s.options) t.selected = t.value === e;
    });
    for (const t of this.data.options) {
      const e = document.createElement("option");
      e.textContent = t.displayValue;
      e.value = t.exportValue;
      if (i.value.includes(t.exportValue)) {
        e.setAttribute("selected", !0);
        n = !1;
      }
      s.append(e);
    }
    let r = null;
    if (n) {
      const t = document.createElement("option");
      t.value = " ";
      t.setAttribute("hidden", !0);
      t.setAttribute("selected", !0);
      s.prepend(t);
      r = () => {
        t.remove();
        s.removeEventListener("input", r);
        r = null;
      };
      s.addEventListener("input", r);
    }
    const getValue = t => {
      const e = t ? "value" : "textContent",
        {
          options: i,
          multiple: n
        } = s;
      return n ? Array.prototype.filter.call(i, t => t.selected).map(t => t[e]) : -1 === i.selectedIndex ? null : i[i.selectedIndex][e];
    };
    let a = getValue(!1);
    const getItems = t => {
      const e = t.target.options;
      return Array.prototype.map.call(e, t => ({
        displayValue: t.textContent,
        exportValue: t.value
      }));
    };
    if (this.enableScripting && this.hasJSActions) {
      s.addEventListener("updatefromsandbox", i => {
        const n = {
          value(i) {
            r?.();
            const n = i.detail.value,
              o = new Set(Array.isArray(n) ? n : [n]);
            for (const t of s.options) t.selected = o.has(t.value);
            t.setValue(e, {
              value: getValue(!0)
            });
            a = getValue(!1);
          },
          multipleSelection(t) {
            s.multiple = !0;
          },
          remove(i) {
            const n = s.options,
              r = i.detail.remove;
            n[r].selected = !1;
            s.remove(r);
            if (n.length > 0) {
              -1 === Array.prototype.findIndex.call(n, t => t.selected) && (n[0].selected = !0);
            }
            t.setValue(e, {
              value: getValue(!0),
              items: getItems(i)
            });
            a = getValue(!1);
          },
          clear(i) {
            for (; 0 !== s.length;) s.remove(0);
            t.setValue(e, {
              value: null,
              items: []
            });
            a = getValue(!1);
          },
          insert(i) {
            const {
                index: n,
                displayValue: r,
                exportValue: o
              } = i.detail.insert,
              l = s.children[n],
              h = document.createElement("option");
            h.textContent = r;
            h.value = o;
            l ? l.before(h) : s.append(h);
            t.setValue(e, {
              value: getValue(!0),
              items: getItems(i)
            });
            a = getValue(!1);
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
              n.textContent = e;
              n.value = i;
              s.append(n);
            }
            s.options.length > 0 && (s.options[0].selected = !0);
            t.setValue(e, {
              value: getValue(!0),
              items: getItems(i)
            });
            a = getValue(!1);
          },
          indices(i) {
            const s = new Set(i.detail.indices);
            for (const t of i.target.options) t.selected = s.has(t.index);
            t.setValue(e, {
              value: getValue(!0)
            });
            a = getValue(!1);
          },
          editable(t) {
            t.target.disabled = !t.detail.editable;
          }
        };
        this._dispatchEventFromSandbox(n, i);
      });
      s.addEventListener("input", i => {
        const s = getValue(!0),
          n = getValue(!1);
        t.setValue(e, {
          value: s
        });
        i.preventDefault();
        this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
          source: this,
          detail: {
            id: e,
            name: "Keystroke",
            value: a,
            change: n,
            changeEx: s,
            willCommit: !1,
            commitKey: 1,
            keyDown: !1
          }
        });
      });
      this._setEventListeners(s, null, [["focus", "Focus"], ["blur", "Blur"], ["mousedown", "Mouse Down"], ["mouseenter", "Mouse Enter"], ["mouseleave", "Mouse Exit"], ["mouseup", "Mouse Up"], ["input", "Action"], ["input", "Validate"]], t => t.target.value);
    } else s.addEventListener("input", function (i) {
      t.setValue(e, {
        value: getValue(!0)
      });
    });
    this.data.combo && this._setTextStyle(s);
    this._setBackgroundColor(s);
    this._setDefaultPropertiesFromJS(s);
    this.container.append(s);
    return this.container;
  }
}
class PopupAnnotationElement extends AnnotationElement {
  constructor(t) {
    const {
        data: e,
        elements: i,
        parent: s
      } = t,
      n = !!s._commentManager;
    super(t, {
      isRenderable: !n && AnnotationElement._hasPopupData(e)
    });
    this.elements = i;
    if (n && AnnotationElement._hasPopupData(e)) {
      const t = this.popup = this.#fr();
      for (const e of i) e.popup = t;
    } else this.popup = null;
  }
  #fr() {
    return new PopupElement({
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
    t.classList.add("popupAnnotation");
    t.role = "comment";
    const e = this.popup = this.#fr(),
      i = [];
    for (const t of this.elements) {
      t.popup = e;
      t.container.ariaHasPopup = "dialog";
      i.push(t.data.id);
      t.addHighlightArea();
    }
    this.container.setAttribute("aria-controls", i.map(t => `${z}${t}`).join(","));
    return this.container;
  }
}
class PopupElement {
  #U = null;
  #br = this.#nr.bind(this);
  #wr = this.#yr.bind(this);
  #Ar = this.#vr.bind(this);
  #xr = this.#Er.bind(this);
  #Cr = null;
  #vt = null;
  #_r = null;
  #Sr = null;
  #Tr = null;
  #Dr = null;
  #Mr = null;
  #kr = !1;
  #Pr = null;
  #Ir = null;
  #D = null;
  #Fr = null;
  #Rr = null;
  #pe = null;
  #Lr = null;
  #he = null;
  #Br = null;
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
    open: d,
    commentManager: c = null
  }) {
    this.#vt = t;
    this.#Br = s;
    this.#_r = r;
    this.#he = a;
    this.#Dr = o;
    this.#Cr = e;
    this.#Lr = l;
    this.#Mr = h;
    this.#Tr = i;
    this.#U = c;
    this.#Nr = i[0];
    this.#Sr = PDFDateString.toDateObject(n);
    this.trigger = i.flatMap(t => t.getElementsToTriggerPopup());
    if (c) this.renderCommentButton();else {
      this.#Hr();
      this.#vt.hidden = !0;
      d && this.#Er();
    }
  }
  #Hr() {
    if (this.#Ir) return;
    this.#Ir = new AbortController();
    const {
      signal: t
    } = this.#Ir;
    for (const e of this.trigger) {
      e.addEventListener("click", this.#xr, {
        signal: t
      });
      e.addEventListener("pointerenter", this.#Ar, {
        signal: t
      });
      e.addEventListener("pointerleave", this.#wr, {
        signal: t
      });
      e.classList.add("popupTriggerArea");
    }
    for (const e of this.#Tr) e.container?.addEventListener("keydown", this.#br, {
      signal: t
    });
  }
  #zr() {
    const t = this.#Tr.find(t => t.hasCommentButton);
    t && (this.#Rr = t._normalizePoint(t.commentButtonPosition));
  }
  renderCommentButton() {
    if (this.#Fr) return;
    this.#Rr || this.#zr();
    if (!this.#Rr) return;
    const {
        signal: t
      } = this.#Ir = new AbortController(),
      e = !!this.#Nr.extraPopupElement,
      togglePopup = () => {
        this.#U.toggleCommentPopup(this, !0, void 0, !e);
      },
      showPopup = () => {
        this.#U.toggleCommentPopup(this, !1, !0, !e);
      },
      hidePopup = () => {
        this.#U.toggleCommentPopup(this, !1, !1);
      };
    if (e) {
      this.#Fr = this.#Nr.container;
      for (const e of this.trigger) {
        e.ariaHasPopup = "dialog";
        e.ariaControls = "commentPopup";
        e.addEventListener("keydown", this.#br, {
          signal: t
        });
        e.addEventListener("click", togglePopup, {
          signal: t
        });
        e.addEventListener("pointerenter", showPopup, {
          signal: t
        });
        e.addEventListener("pointerleave", hidePopup, {
          signal: t
        });
        e.classList.add("popupTriggerArea");
      }
    } else {
      const e = this.#Fr = document.createElement("button");
      e.className = "annotationCommentButton";
      const i = this.#Nr.container;
      e.style.zIndex = i.style.zIndex + 1;
      e.tabIndex = 0;
      e.ariaHasPopup = "dialog";
      e.ariaControls = "commentPopup";
      e.setAttribute("data-l10n-id", "pdfjs-show-comment-button");
      this.#Gr();
      this.#Wr();
      e.addEventListener("keydown", this.#br, {
        signal: t
      });
      e.addEventListener("click", togglePopup, {
        signal: t
      });
      e.addEventListener("pointerenter", showPopup, {
        signal: t
      });
      e.addEventListener("pointerleave", hidePopup, {
        signal: t
      });
      i.after(e);
    }
  }
  #Wr() {
    if (this.#Nr.extraPopupElement && !this.#Nr.editor) return;
    this.renderCommentButton();
    const [t, e] = this.#Rr,
      {
        style: i
      } = this.#Fr;
    i.left = `calc(${t}%)`;
    i.top = `calc(${e}% - var(--comment-button-dim))`;
  }
  #Gr() {
    if (!this.#Nr.extraPopupElement) {
      this.renderCommentButton();
      this.#Fr.style.backgroundColor = this.commentButtonColor || "";
    }
  }
  get commentButtonColor() {
    const {
      color: t,
      opacity: e
    } = this.#Nr.commentData;
    return t ? this.#Dr._commentManager.makeCommentColor(t, e) : null;
  }
  focusCommentButton() {
    setTimeout(() => {
      this.#Fr?.focus();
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
    return this.#Fr;
  }
  get comment() {
    this.#Ur ||= this.#Nr.commentText;
    return this.#Ur;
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
    if (this.#Fr) {
      this.#Fr.classList.toggle("selected", t);
      this.#Fr.ariaExpanded = e;
    }
  }
  setSelectedCommentButton(t) {
    this.#Fr.classList.toggle("selected", t);
  }
  get commentPopupPosition() {
    if (this.#pe) return this.#pe;
    const {
        x: t,
        y: e,
        height: i
      } = this.#Fr.getBoundingClientRect(),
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
    return this.#Rr;
  }
  get commentButtonWidth() {
    return this.#Fr.getBoundingClientRect().width / this.parentBoundingClientRect.width;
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
    t.className = "popup";
    if (this.#Cr) {
      const e = t.style.outlineColor = Util.makeHexColor(...this.#Cr);
      t.style.backgroundColor = `color-mix(in srgb, ${e} 30%, white)`;
    }
    const e = document.createElement("span");
    e.className = "header";
    if (this.#Br?.str) {
      const t = document.createElement("span");
      t.className = "title";
      e.append(t);
      ({
        dir: t.dir,
        str: t.textContent
      } = this.#Br);
    }
    t.append(e);
    if (this.#Sr) {
      const t = document.createElement("time");
      t.className = "popupDate";
      t.setAttribute("data-l10n-id", "pdfjs-annotation-date-time-string");
      t.setAttribute("data-l10n-args", JSON.stringify({
        dateObj: this.#Sr.valueOf()
      }));
      t.dateTime = this.#Sr.toISOString();
      e.append(t);
    }
    renderRichText({
      html: this.#Vr || this.#_r.str,
      dir: this.#_r?.dir,
      className: "popupContent"
    }, t);
    this.#vt.append(t);
  }
  get #Vr() {
    const t = this.#he,
      e = this.#_r;
    return !t?.str || e?.str && e.str !== t.str ? null : this.#he.html || null;
  }
  get #$r() {
    return this.#Vr?.attributes?.style?.fontSize || 0;
  }
  get #jr() {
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
          color: this.#jr,
          fontSize: this.#$r ? `calc(${this.#$r}px * var(--total-scale-factor))` : ""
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
    t.altKey || t.shiftKey || t.ctrlKey || t.metaKey || ("Enter" === t.key || "Escape" === t.key && this.#kr) && this.#Er();
  }
  updateEdited({
    rect: t,
    popup: e,
    deleted: i
  }) {
    if (this.#U) {
      if (i) {
        this.remove();
        this.#Ur = null;
      } else if (e) if (e.deleted) this.remove();else {
        this.#Gr();
        this.#Ur = e.text;
      }
      if (t) {
        this.#Rr = null;
        this.#zr();
        this.#Wr();
      }
    } else if (i || e?.deleted) this.remove();else {
      this.#Hr();
      this.#hr ||= {
        contentsObj: this.#_r,
        richText: this.#he
      };
      t && (this.#D = null);
      if (e && e.text) {
        this.#he = this.#qr(e.text);
        this.#Sr = PDFDateString.toDateObject(e.date);
        this.#_r = null;
      }
      this.#Pr?.remove();
      this.#Pr = null;
    }
  }
  resetEdited() {
    if (this.#hr) {
      ({
        contentsObj: this.#_r,
        richText: this.#he
      } = this.#hr);
      this.#hr = null;
      this.#Pr?.remove();
      this.#Pr = null;
      this.#D = null;
    }
  }
  remove() {
    this.#Ir?.abort();
    this.#Ir = null;
    this.#Pr?.remove();
    this.#Pr = null;
    this.#Or = !1;
    this.#kr = !1;
    this.#Fr?.remove();
    this.#Fr = null;
    if (this.trigger) for (const t of this.trigger) t.classList.remove("popupTriggerArea");
  }
  #Xr() {
    if (null !== this.#D) return;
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
    } = this.#Dr;
    let r = !!this.#Mr,
      a = r ? this.#Mr : this.#Lr;
    for (const t of this.#Tr) if (!a || null !== Util.intersect(t.data.rect, a)) {
      a = t.data.rect;
      r = !0;
      break;
    }
    const o = Util.normalizeRect([a[0], t[3] - a[1] + t[1], a[2], t[3] - a[3] + t[1]]),
      l = r ? a[2] - a[0] + 5 : 0,
      h = o[0] + l,
      d = o[1];
    this.#D = [100 * (h - s) / e, 100 * (d - n) / i];
    const {
      style: c
    } = this.#vt;
    c.left = `${this.#D[0]}%`;
    c.top = `${this.#D[1]}%`;
  }
  #Er() {
    if (this.#U) this.#U.toggleCommentPopup(this, !1);else {
      this.#kr = !this.#kr;
      if (this.#kr) {
        this.#vr();
        this.#vt.addEventListener("click", this.#xr);
        this.#vt.addEventListener("keydown", this.#br);
      } else {
        this.#yr();
        this.#vt.removeEventListener("click", this.#xr);
        this.#vt.removeEventListener("keydown", this.#br);
      }
    }
  }
  #vr() {
    this.#Pr || this.render();
    if (this.isVisible) this.#kr && this.#vt.classList.add("focused");else {
      this.#Xr();
      this.#vt.hidden = !1;
      this.#vt.style.zIndex = parseInt(this.#vt.style.zIndex) + 1e3;
    }
  }
  #yr() {
    this.#vt.classList.remove("focused");
    if (!this.#kr && this.isVisible) {
      this.#vt.hidden = !0;
      this.#vt.style.zIndex = parseInt(this.#vt.style.zIndex) - 1e3;
    }
  }
  forceHide() {
    this.#Or = this.isVisible;
    this.#Or && (this.#vt.hidden = !0);
  }
  maybeShow() {
    if (!this.#U) {
      this.#Hr();
      if (this.#Or) {
        this.#Pr || this.#vr();
        this.#Or = !1;
        this.#vt.hidden = !1;
      }
    }
  }
  get isVisible() {
    return !this.#U && !1 === this.#vt.hidden;
  }
}
class FreeTextAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
    this.textContent = t.data.textContent;
    this.textPosition = t.data.textPosition;
    this.annotationEditorType = p.FREETEXT;
  }
  render() {
    this.container.classList.add("freeTextAnnotation");
    if (this.textContent) {
      const t = document.createElement("div");
      t.classList.add("annotationTextContent");
      t.setAttribute("role", "comment");
      for (const e of this.textContent) {
        const i = document.createElement("span");
        i.textContent = e;
        t.append(i);
      }
      this.container.append(t);
    }
    !this.data.popupRef && this.hasPopupData && this._createPopup();
    this._editOnDoubleClick();
    return this.container;
  }
}
class LineAnnotationElement extends AnnotationElement {
  #Kr = null;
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
      n = this.#Kr = this.svgFactory.createElement("svg:line");
    n.setAttribute("x1", t.rect[2] - t.lineCoordinates[0]);
    n.setAttribute("y1", t.rect[3] - t.lineCoordinates[1]);
    n.setAttribute("x2", t.rect[2] - t.lineCoordinates[2]);
    n.setAttribute("y2", t.rect[3] - t.lineCoordinates[3]);
    n.setAttribute("stroke-width", t.borderStyle.width || 1);
    n.setAttribute("stroke", "transparent");
    n.setAttribute("fill", "transparent");
    s.append(n);
    this.container.append(s);
    !t.popupRef && this.hasPopupData && this._createPopup();
    return this.container;
  }
  getElementsToTriggerPopup() {
    return this.#Kr;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class SquareAnnotationElement extends AnnotationElement {
  #Yr = null;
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
      r = this.#Yr = this.svgFactory.createElement("svg:rect");
    r.setAttribute("x", n / 2);
    r.setAttribute("y", n / 2);
    r.setAttribute("width", e - n);
    r.setAttribute("height", i - n);
    r.setAttribute("stroke-width", n || 1);
    r.setAttribute("stroke", "transparent");
    r.setAttribute("fill", "transparent");
    s.append(r);
    this.container.append(s);
    !t.popupRef && this.hasPopupData && this._createPopup();
    return this.container;
  }
  getElementsToTriggerPopup() {
    return this.#Yr;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}