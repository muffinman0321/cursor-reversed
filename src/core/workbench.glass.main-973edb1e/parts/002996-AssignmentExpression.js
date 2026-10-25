mwc = class CQ extends u9 {
        #e = null;
        #t = 0;
        #i;
        #n = null;
        #r = null;
        #s = null;
        #o = null;
        #a = 0;
        #c = null;
        #l = null;
        #h = null;
        #d = !1;
        #p = null;
        #g = null;
        #m = null;
        #u = "";
        #f;
        #v = "";
        static _defaultColor = null;
        static _defaultOpacity = 1;
        static _defaultThickness = 12;
        static _type = "highlight";
        static _editorType = Fw.HIGHLIGHT;
        static _freeHighlightId = -1;
        static _freeHighlight = null;
        static _freeHighlightClipId = "";
        static get _keyboardManager() {
          const e = CQ.prototype;
          return nE(this, "_keyboardManager", new I9n([[["ArrowLeft", "mac+ArrowLeft"], e._moveCaret, {
            args: [0]
          }], [["ArrowRight", "mac+ArrowRight"], e._moveCaret, {
            args: [1]
          }], [["ArrowUp", "mac+ArrowUp"], e._moveCaret, {
            args: [2]
          }], [["ArrowDown", "mac+ArrowDown"], e._moveCaret, {
            args: [3]
          }]]));
        }
        constructor(e) {
          super({
            ...e,
            name: "highlightEditor"
          }), this.color = e.color || CQ._defaultColor, this.#f = e.thickness || CQ._defaultThickness, this.opacity = e.opacity || CQ._defaultOpacity, this.#i = e.boxes || null, this.#v = e.methodOfCreation || "", this.#u = e.text || "", this._isDraggable = !1, this.defaultL10nId = "pdfjs-editor-highlight-editor", e.highlightId > -1 ? (this.#d = !0, this.#_(e), this.#w()) : this.#i && (this.#e = e.anchorNode, this.#t = e.anchorOffset, this.#o = e.focusNode, this.#a = e.focusOffset, this.#b(), this.#w(), this.rotate(this.rotation)), this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-highlight-added-alert");
        }
        get telemetryInitialData() {
          return {
            action: "added",
            type: this.#d ? "free_highlight" : "highlight",
            color: this._uiManager.getNonHCMColorName(this.color),
            thickness: this.#f,
            methodOfCreation: this.#v
          };
        }
        get telemetryFinalData() {
          return {
            type: "highlight",
            color: this._uiManager.getNonHCMColorName(this.color)
          };
        }
        static computeTelemetryFinalData(e) {
          return {
            numberOfColors: e.get("color").size
          };
        }
        #b() {
          const e = new JBs(this.#i, .001);
          this.#l = e.getOutlines(), [this.x, this.y, this.width, this.height] = this.#l.box;
          const n = new JBs(this.#i, .0025, .001, this._uiManager.direction === "ltr");
          this.#s = n.getOutlines();
          const {
            firstPoint: i
          } = this.#l;
          this.#p = [(i[0] - this.x) / this.width, (i[1] - this.y) / this.height];
          const {
            lastPoint: r
          } = this.#s;
          this.#g = [(r[0] - this.x) / this.width, (r[1] - this.y) / this.height];
        }
        #_({
          highlightOutlines: e,
          highlightId: n,
          clipPathId: i
        }) {
          if (this.#l = e, this.#s = e.getNewOutline(this.#f / 2 + 1.5, .0025), n >= 0) this.#h = n, this.#n = i, this.parent.drawLayer.finalizeDraw(n, {
            bbox: e.box,
            path: {
              d: e.toSVGPath()
            }
          }), this.#m = this.parent.drawLayer.drawOutline({
            rootClass: {
              highlightOutline: !0,
              free: !0
            },
            bbox: this.#s.box,
            path: {
              d: this.#s.toSVGPath()
            }
          }, !0);else if (this.parent) {
            const u = this.parent.viewport.rotation;
            this.parent.drawLayer.updateProperties(this.#h, {
              bbox: CQ.#T(this.#l.box, (u - this.rotation + 360) % 360),
              path: {
                d: e.toSVGPath()
              }
            }), this.parent.drawLayer.updateProperties(this.#m, {
              bbox: CQ.#T(this.#s.box, u),
              path: {
                d: this.#s.toSVGPath()
              }
            });
          }
          const [r, s, o, a] = e.box;
          switch (this.rotation) {
            case 0:
              this.x = r, this.y = s, this.width = o, this.height = a;
              break;
            case 90:
              {
                const [u, d] = this.parentDimensions;
                this.x = s, this.y = 1 - r, this.width = o * d / u, this.height = a * u / d;
                break;
              }
            case 180:
              this.x = 1 - r, this.y = 1 - s, this.width = o, this.height = a;
              break;
            case 270:
              {
                const [u, d] = this.parentDimensions;
                this.x = 1 - s, this.y = r, this.width = o * d / u, this.height = a * u / d;
                break;
              }
          }
          const {
            firstPoint: l
          } = e;
          this.#p = [(l[0] - r) / o, (l[1] - s) / a];
          const {
            lastPoint: c
          } = this.#s;
          this.#g = [(c[0] - r) / o, (c[1] - s) / a];
        }
        static initialize(e, n) {
          u9.initialize(e, n), CQ._defaultColor ||= n.highlightColors?.values().next().value || "#fff066";
        }
        static updateDefaultParams(e, n) {
          switch (e) {
            case Jx.HIGHLIGHT_COLOR:
              CQ._defaultColor = n;
              break;
            case Jx.HIGHLIGHT_THICKNESS:
              CQ._defaultThickness = n;
          }
        }
        translateInPage(e, n) {}
        get toolbarPosition() {
          return this.#g;
        }
        get commentButtonPosition() {
          return this.#p;
        }
        updateParams(e, n) {
          switch (e) {
            case Jx.HIGHLIGHT_COLOR:
              this.#C(n);
              break;
            case Jx.HIGHLIGHT_THICKNESS:
              this.#k(n);
          }
        }
        static get defaultPropertiesToUpdate() {
          return [[Jx.HIGHLIGHT_COLOR, CQ._defaultColor], [Jx.HIGHLIGHT_THICKNESS, CQ._defaultThickness]];
        }
        get propertiesToUpdate() {
          return [[Jx.HIGHLIGHT_COLOR, this.color || CQ._defaultColor], [Jx.HIGHLIGHT_THICKNESS, this.#f || CQ._defaultThickness], [Jx.HIGHLIGHT_FREE, this.#d]];
        }
        onUpdatedColor() {
          this.parent?.drawLayer.updateProperties(this.#h, {
            root: {
              fill: this.color,
              "fill-opacity": this.opacity
            }
          }), this.#r?.updateColor(this.color), super.onUpdatedColor();
        }
        #C(e) {
          const n = (s, o) => {
              this.color = s, this.opacity = o, this.onUpdatedColor();
            },
            i = this.color,
            r = this.opacity;
          this.addCommands({
            cmd: n.bind(this, e, CQ._defaultOpacity),
            undo: n.bind(this, i, r),
            post: this._uiManager.updateUI.bind(this._uiManager, this),
            mustExec: !0,
            type: Jx.HIGHLIGHT_COLOR,
            overwriteIfSameType: !0,
            keepUndo: !0
          }), this._reportTelemetry({
            action: "color_changed",
            color: this._uiManager.getNonHCMColorName(e)
          }, !0);
        }
        #k(e) {
          const n = this.#f,
            i = r => {
              this.#f = r, this.#y(r);
            };
          this.addCommands({
            cmd: i.bind(this, e),
            undo: i.bind(this, n),
            post: this._uiManager.updateUI.bind(this._uiManager, this),
            mustExec: !0,
            type: Jx.INK_THICKNESS,
            overwriteIfSameType: !0,
            keepUndo: !0
          }), this._reportTelemetry({
            action: "thickness_changed",
            thickness: e
          }, !0);
        }
        get toolbarButtons() {
          return this._uiManager.highlightColors ? [["colorPicker", this.#r = new YBs({
            editor: this
          })]] : super.toolbarButtons;
        }
        disableEditing() {
          super.disableEditing(), this.div.classList.toggle("disabled", !0);
        }
        enableEditing() {
          super.enableEditing(), this.div.classList.toggle("disabled", !1);
        }
        fixAndSetPosition() {
          return super.fixAndSetPosition(this.#A());
        }
        getBaseTranslation() {
          return [0, 0];
        }
        getRect(e, n) {
          return super.getRect(e, n, this.#A());
        }
        onceAdded(e) {
          this.annotationElementId || this.parent.addUndoableEditor(this), e && this.div.focus();
        }
        remove() {
          this.#E(), this._reportTelemetry({
            action: "deleted"
          }), super.remove();
        }
        rebuild() {
          this.parent && (super.rebuild(), this.div !== null && (this.#w(), this.isAttachedToDOM || this.parent.add(this)));
        }
        setParent(e) {
          let n = !1;
          this.parent && !e ? this.#E() : e && (this.#w(e), n = !this.parent && this.div?.classList.contains("selectedEditor")), super.setParent(e), this.show(this._isVisible), n && this.select();
        }
        #y(e) {
          this.#d && (this.#_({
            highlightOutlines: this.#l.getNewOutline(e / 2)
          }), this.fixAndSetPosition(), this.setDims(this.width, this.height));
        }
        #E() {
          this.#h !== null && this.parent && (this.parent.drawLayer.remove(this.#h), this.#h = null, this.parent.drawLayer.remove(this.#m), this.#m = null);
        }
        #w(e = this.parent) {
          this.#h === null && ({
            id: this.#h,
            clipPathId: this.#n
          } = e.drawLayer.draw({
            bbox: this.#l.box,
            root: {
              viewBox: "0 0 1 1",
              fill: this.color,
              "fill-opacity": this.opacity
            },
            rootClass: {
              highlight: !0,
              free: this.#d
            },
            path: {
              d: this.#l.toSVGPath()
            }
          }, !1, !0), this.#m = e.drawLayer.drawOutline({
            rootClass: {
              highlightOutline: !0,
              free: this.#d
            },
            bbox: this.#s.box,
            path: {
              d: this.#s.toSVGPath()
            }
          }, this.#d), this.#c && (this.#c.style.clipPath = this.#n));
        }
        static #T([e, n, i, r], s) {
          switch (s) {
            case 90:
              return [1 - n - r, e, r, i];
            case 180:
              return [1 - e - i, 1 - n - r, i, r];
            case 270:
              return [n, 1 - e - i, r, i];
          }
          return [e, n, i, r];
        }
        rotate(e) {
          const {
            drawLayer: n
          } = this.parent;
          let i;
          this.#d ? (e = (e - this.rotation + 360) % 360, i = CQ.#T(this.#l.box, e)) : i = CQ.#T([this.x, this.y, this.width, this.height], e), n.updateProperties(this.#h, {
            bbox: i,
            root: {
              "data-main-rotation": e
            }
          }), n.updateProperties(this.#m, {
            bbox: CQ.#T(this.#s.box, e),
            root: {
              "data-main-rotation": e
            }
          });
        }
        render() {
          if (this.div) return this.div;
          const e = super.render();
          this.#u && (e.setAttribute("aria-label", this.#u), e.setAttribute("role", "mark")), this.#d ? e.classList.add("free") : this.div.addEventListener("keydown", this.#R.bind(this), {
            signal: this._uiManager._signal
          });
          const n = this.#c = document.createElement("div");
          return e.append(n), n.setAttribute("aria-hidden", "true"), n.className = "internal", n.style.clipPath = this.#n, this.setDims(this.width, this.height), dS_(this, this.#c, ["pointerover", "pointerleave"]), this.enableEditing(), e;
        }
        pointerover() {
          this.isSelected || this.parent?.drawLayer.updateProperties(this.#m, {
            rootClass: {
              hovered: !0
            }
          });
        }
        pointerleave() {
          this.isSelected || this.parent?.drawLayer.updateProperties(this.#m, {
            rootClass: {
              hovered: !1
            }
          });
        }
        #R(e) {
          CQ._keyboardManager.exec(this, e);
        }
        _moveCaret(e) {
          switch (this.parent.unselect(this), e) {
            case 0:
            case 2:
              this.#x(!0);
              break;
            case 1:
            case 3:
              this.#x(!1);
          }
        }
        #x(e) {
          if (!this.#e) return;
          const n = window.getSelection();
          e ? n.setPosition(this.#e, this.#t) : n.setPosition(this.#o, this.#a);
        }
        select() {
          super.select(), this.#m && this.parent?.drawLayer.updateProperties(this.#m, {
            rootClass: {
              hovered: !1,
              selected: !0
            }
          });
        }
        unselect() {
          super.unselect(), this.#m && (this.parent?.drawLayer.updateProperties(this.#m, {
            rootClass: {
              selected: !1
            }
          }), this.#d || this.#x(!1));
        }
        get _mustFixPosition() {
          return !this.#d;
        }
        show(e = this._isVisible) {
          super.show(e), this.parent && (this.parent.drawLayer.updateProperties(this.#h, {
            rootClass: {
              hidden: !e
            }
          }), this.parent.drawLayer.updateProperties(this.#m, {
            rootClass: {
              hidden: !e
            }
          }));
        }
        #A() {
          return this.#d ? this.rotation : 0;
        }
        #F() {
          if (this.#d) return null;
          const [e, n] = this.pageDimensions,
            [i, r] = this.pageTranslation,
            s = this.#i,
            o = new Float32Array(8 * s.length);
          let a = 0;
          for (const {
            x: l,
            y: c,
            width: u,
            height: d
          } of s) {
            const h = l * e + i,
              p = (1 - c) * n + r;
            o[a] = o[a + 4] = h, o[a + 1] = o[a + 3] = p, o[a + 2] = o[a + 6] = h + u * e, o[a + 5] = o[a + 7] = p - d * n, a += 8;
          }
          return o;
        }
        #M(e) {
          return this.#l.serialize(e, this.#A());
        }
        static startHighlighting(e, n, {
          target: i,
          x: r,
          y: s
        }) {
          const {
              x: o,
              y: a,
              width: l,
              height: c
            } = i.getBoundingClientRect(),
            u = new AbortController(),
            d = e.combinedSignal(u),
            h = p => {
              u.abort(), this.#B(e, p);
            };
          window.addEventListener("blur", h, {
            signal: d
          }), window.addEventListener("pointerup", h, {
            signal: d
          }), window.addEventListener("pointerdown", RU, {
            capture: !0,
            passive: !1,
            signal: d
          }), window.addEventListener("contextmenu", AEe, {
            signal: d
          }), i.addEventListener("pointermove", this.#N.bind(this, e), {
            signal: d
          }), this._freeHighlight = new e7s({
            x: r,
            y: s
          }, [o, a, l, c], e.scale, this._defaultThickness / 2, n, .001), {
            id: this._freeHighlightId,
            clipPathId: this._freeHighlightClipId
          } = e.drawLayer.draw({
            bbox: [0, 0, 1, 1],
            root: {
              viewBox: "0 0 1 1",
              fill: this._defaultColor,
              "fill-opacity": this._defaultOpacity
            },
            rootClass: {
              highlight: !0,
              free: !0
            },
            path: {
              d: this._freeHighlight.toSVGPath()
            }
          }, !0, !0);
        }
        static #N(e, n) {
          this._freeHighlight.add(n) && e.drawLayer.updateProperties(this._freeHighlightId, {
            path: {
              d: this._freeHighlight.toSVGPath()
            }
          });
        }
        static #B(e, n) {
          this._freeHighlight.isEmpty() ? e.drawLayer.remove(this._freeHighlightId) : e.createAndAddNewEditor(n, !1, {
            highlightId: this._freeHighlightId,
            highlightOutlines: this._freeHighlight.getOutlines(),
            clipPathId: this._freeHighlightClipId,
            methodOfCreation: "main_toolbar"
          }), this._freeHighlightId = -1, this._freeHighlight = null, this._freeHighlightClipId = "";
        }
        static async deserialize(e, n, i) {
          let r = null;
          if (e instanceof cwc) {
            const {
              data: {
                quadPoints: f,
                rect: g,
                rotation: _,
                id: b,
                color: y,
                opacity: S,
                popupRef: k,
                richText: w,
                contentsObj: T,
                creationDate: I,
                modificationDate: A
              },
              parent: {
                page: {
                  pageNumber: P
                }
              }
            } = e;
            r = e = {
              annotationType: Fw.HIGHLIGHT,
              color: Array.from(y),
              opacity: S,
              quadPoints: f,
              boxes: null,
              pageIndex: P - 1,
              rect: g.slice(0),
              rotation: _,
              annotationElementId: b,
              id: b,
              deleted: !1,
              popupRef: k,
              richText: w,
              comment: T?.str || null,
              creationDate: I,
              modificationDate: A
            };
          } else if (e instanceof ZBs) {
            const {
              data: {
                inkLists: f,
                rect: g,
                rotation: _,
                id: b,
                color: y,
                borderStyle: {
                  rawWidth: S
                },
                popupRef: k,
                richText: w,
                contentsObj: T,
                creationDate: I,
                modificationDate: A
              },
              parent: {
                page: {
                  pageNumber: P
                }
              }
            } = e;
            r = e = {
              annotationType: Fw.HIGHLIGHT,
              color: Array.from(y),
              thickness: S,
              inkLists: f,
              boxes: null,
              pageIndex: P - 1,
              rect: g.slice(0),
              rotation: _,
              annotationElementId: b,
              id: b,
              deleted: !1,
              popupRef: k,
              richText: w,
              comment: T?.str || null,
              creationDate: I,
              modificationDate: A
            };
          }
          const {
              color: s,
              quadPoints: o,
              inkLists: a,
              opacity: l
            } = e,
            c = await super.deserialize(e, n, i);
          c.color = u_.makeHexColor(...s), c.opacity = l || 1, a && (c.#f = e.thickness), c._initialData = r, e.comment && c.setCommentData(e);
          const [u, d] = c.pageDimensions,
            [h, p] = c.pageTranslation;
          if (o) {
            const f = c.#i = [];
            for (let g = 0; g < o.length; g += 8) f.push({
              x: (o[g] - h) / u,
              y: 1 - (o[g + 1] - p) / d,
              width: (o[g + 2] - o[g]) / u,
              height: (o[g + 1] - o[g + 5]) / d
            });
            c.#b(), c.#w(), c.rotate(c.rotation);
          } else if (a) {
            c.#d = !0;
            const f = a[0],
              g = {
                x: f[0] - h,
                y: d - (f[1] - p)
              },
              _ = new e7s(g, [0, 0, u, d], 1, c.#f / 2, !0, .001);
            for (let S = 0, k = f.length; S < k; S += 2) g.x = f[S] - h, g.y = d - (f[S + 1] - p), _.add(g);
            const {
              id: b,
              clipPathId: y
            } = n.drawLayer.draw({
              bbox: [0, 0, 1, 1],
              root: {
                viewBox: "0 0 1 1",
                fill: c.color,
                "fill-opacity": c._defaultOpacity
              },
              rootClass: {
                highlight: !0,
                free: !0
              },
              path: {
                d: _.toSVGPath()
              }
            }, !0, !0);
            c.#_({
              highlightOutlines: _.getOutlines(),
              highlightId: b,
              clipPathId: y
            }), c.#w(), c.rotate(c.parentRotation);
          }
          return c;
        }
        serialize(e = !1) {
          if (this.isEmpty() || e) return null;
          if (this.deleted) return this.serializeDeleted();
          const n = u9._colorManager.convert(this._uiManager.getNonHCMColor(this.color)),
            i = super.serialize(e);
          return Object.assign(i, {
            color: n,
            opacity: this.opacity,
            thickness: this.#f,
            quadPoints: this.#F(),
            outlines: this.#M(i.rect)
          }), this.addComment(i), this.annotationElementId && !this.#L(i) ? null : (i.id = this.annotationElementId, i);
        }
        #L(e) {
          const {
            color: n
          } = this._initialData;
          return this.hasEditedComment || e.color.some((i, r) => i !== n[r]);
        }
        renderAnnotationElement(e) {
          return this.deleted ? (e.hide(), null) : (e.updateEdited({
            rect: this.getPDFRect(),
            popup: this.comment
          }), null);
        }
        static canCreateNewEmptyEditor() {
          return !1;
        }
      }, fwc = class {
        #e = Object.create(null);
        updateProperty(t, e) {
          this[t] = e, this.updateSVGProperty(t, e);
        }
        updateProperties(t) {
          if (t) for (const [e, n] of Object.entries(t)) e.startsWith("_") || this.updateProperty(e, n);
        }
        updateSVGProperty(t, e) {
          this.#e[t] = e;
        }
        toSVGProperties() {
          const t = this.#e;
          return this.#e = Object.create(null), {
            root: t
          };
        }
        reset() {
          this.#e = Object.create(null);
        }
        updateAll(t = this) {
          this.updateProperties(t);
        }
        clone() {
          E5("Not implemented");
        }
      }