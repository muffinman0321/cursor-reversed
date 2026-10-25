for (E(), vh(), oZ(), y5 = t_, hPs = "sentryReplaySession", qTv = "replay_event", pPs = "Unable to send Replay", zTv = 3e5, VTv = 9e5, KTv = 5e3, YTv = 5500, XTv = 6e4, QTv = 5e3, ZTv = 3, QJl = 15e4, v4i = 5e3, JTv = 3e3, eEv = 300, mPs = 2e7, tEv = 4999, nEv = 15e3, ZJl = 36e5, iEv = Object.defineProperty, rEv = (t, e, n) => (e in t) ? iEv(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, JJl = (t, e, n) => rEv(t, typeof e != "symbol" ? e + "" : e, n), ZG = (t => (t[t.Document = 0] = "Document", t[t.DocumentType = 1] = "DocumentType", t[t.Element = 2] = "Element", t[t.Text = 3] = "Text", t[t.CDATA = 4] = "CDATA", t[t.Comment = 5] = "Comment", t))(ZG || {}), eec = class {
        constructor() {
          JJl(this, "idNodeMap", new Map()), JJl(this, "nodeMetaMap", new WeakMap());
        }
        getId(t) {
          return t ? this.getMeta(t)?.id ?? -1 : -1;
        }
        getNode(t) {
          return this.idNodeMap.get(t) || null;
        }
        getIds() {
          return Array.from(this.idNodeMap.keys());
        }
        getMeta(t) {
          return this.nodeMetaMap.get(t) || null;
        }
        removeNodeFromMap(t) {
          const e = this.getId(t);
          this.idNodeMap.delete(e), t.childNodes && t.childNodes.forEach(n => this.removeNodeFromMap(n));
        }
        has(t) {
          return this.idNodeMap.has(t);
        }
        hasNode(t) {
          return this.nodeMetaMap.has(t);
        }
        add(t, e) {
          const n = e.id;
          this.idNodeMap.set(n, t), this.nodeMetaMap.set(t, e);
        }
        replace(t, e) {
          const n = this.getNode(t);
          if (n) {
            const i = this.nodeMetaMap.get(n);
            i && this.nodeMetaMap.set(e, i);
          }
          this.idNodeMap.set(t, e);
        }
        reset() {
          this.idNodeMap = new Map(), this.nodeMetaMap = new WeakMap();
        }
      }, tec = "__rrweb_original__", nec = {}, sEv = 1, oEv = new RegExp("[^a-z0-9-_:]"), s6n = -2, lEv = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm, cEv = /^(?:[a-z+]+:)?\/\//i, uEv = /^www\..*/i, dEv = /^(data:)([^,]*),(.*)/i, hEv = /^[^ \t\n\r\u000c]+/, pEv = /^[, \t\n\r\u000c]+/, iec = new WeakMap(), GJt = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`, rec = {
        map: {},
        getId() {
          return console.error(GJt), -1;
        },
        getNode() {
          return console.error(GJt), null;
        },
        removeNodeFromMap() {
          console.error(GJt);
        },
        has() {
          return console.error(GJt), !1;
        },
        reset() {
          console.error(GJt);
        }
      }, typeof window < "u" && window.Proxy && window.Reflect && (rec = new Proxy(rec, {
        get(t, e, n) {
          return e === "map" && console.error(GJt), Reflect.get(t, e, n);
        }
      })), _4i = Date.now, /[1-9][0-9]{12}/.test(Date.now().toString()) || (_4i = () => new Date().getTime()), mEv = class {
        constructor() {
          this.id = 1, this.styleIDMap = new WeakMap(), this.idStyleMap = new Map();
        }
        getId(t) {
          return this.styleIDMap.get(t) ?? -1;
        }
        has(t) {
          return this.styleIDMap.has(t);
        }
        add(t, e) {
          if (this.has(t)) return this.getId(t);
          let n;
          return e === void 0 ? n = this.id++ : n = e, this.styleIDMap.set(t, n), this.idStyleMap.set(n, t), n;
        }
        getStyle(t) {
          return this.idStyleMap.get(t) || null;
        }
        reset() {
          this.styleIDMap = new WeakMap(), this.idStyleMap = new Map(), this.id = 1;
        }
        generateId() {
          return this.id++;
        }
      }, sec = {}, jE = (t => (t[t.DomContentLoaded = 0] = "DomContentLoaded", t[t.Load = 1] = "Load", t[t.FullSnapshot = 2] = "FullSnapshot", t[t.IncrementalSnapshot = 3] = "IncrementalSnapshot", t[t.Meta = 4] = "Meta", t[t.Custom = 5] = "Custom", t[t.Plugin = 6] = "Plugin", t))(jE || {}), ow = (t => (t[t.Mutation = 0] = "Mutation", t[t.MouseMove = 1] = "MouseMove", t[t.MouseInteraction = 2] = "MouseInteraction", t[t.Scroll = 3] = "Scroll", t[t.ViewportResize = 4] = "ViewportResize", t[t.Input = 5] = "Input", t[t.TouchMove = 6] = "TouchMove", t[t.MediaInteraction = 7] = "MediaInteraction", t[t.StyleSheetRule = 8] = "StyleSheetRule", t[t.CanvasMutation = 9] = "CanvasMutation", t[t.Font = 10] = "Font", t[t.Log = 11] = "Log", t[t.Drag = 12] = "Drag", t[t.StyleDeclaration = 13] = "StyleDeclaration", t[t.Selection = 14] = "Selection", t[t.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", t[t.CustomElement = 16] = "CustomElement", t))(ow || {}), pce = (t => (t[t.MouseUp = 0] = "MouseUp", t[t.MouseDown = 1] = "MouseDown", t[t.Click = 2] = "Click", t[t.ContextMenu = 3] = "ContextMenu", t[t.DblClick = 4] = "DblClick", t[t.Focus = 5] = "Focus", t[t.Blur = 6] = "Blur", t[t.TouchStart = 7] = "TouchStart", t[t.TouchMove_Departed = 8] = "TouchMove_Departed", t[t.TouchEnd = 9] = "TouchEnd", t[t.TouchCancel = 10] = "TouchCancel", t))(pce || {}), qKe = (t => (t[t.Mouse = 0] = "Mouse", t[t.Pen = 1] = "Pen", t[t.Touch = 2] = "Touch", t))(qKe || {}), qJt = (t => (t[t.Play = 0] = "Play", t[t.Pause = 1] = "Pause", t[t.Seeked = 2] = "Seeked", t[t.VolumeChange = 3] = "VolumeChange", t[t.RateChange = 4] = "RateChange", t))(qJt || {}), fEv = class {
        constructor() {
          this.length = 0, this.head = null, this.tail = null;
        }
        get(t) {
          if (t >= this.length) throw new Error("Position outside of list range");
          let e = this.head;
          for (let n = 0; n < t; n++) e = e?.next || null;
          return e;
        }
        addNode(t) {
          const e = {
            value: t,
            previous: null,
            next: null
          };
          if (t.__ln = e, t.previousSibling && gTv(t.previousSibling)) {
            const n = t.previousSibling.__ln.next;
            e.next = n, e.previous = t.previousSibling.__ln, t.previousSibling.__ln.next = e, n && (n.previous = e);
          } else if (t.nextSibling && gTv(t.nextSibling) && t.nextSibling.__ln.previous) {
            const n = t.nextSibling.__ln.previous;
            e.previous = n, e.next = t.nextSibling.__ln, t.nextSibling.__ln.previous = e, n && (n.next = e);
          } else this.head && (this.head.previous = e), e.next = this.head, this.head = e;
          e.next === null && (this.tail = e), this.length++;
        }
        removeNode(t) {
          const e = t.__ln;
          this.head && (e.previous ? (e.previous.next = e.next, e.next ? e.next.previous = e.previous : this.tail = e.previous) : (this.head = e.next, this.head ? this.head.previous = null : this.tail = null), t.__ln && delete t.__ln, this.length--);
        }
      }, oec = (t, e) => `${t}@${e}`, gEv = class {
        constructor() {
          this.frozen = !1, this.locked = !1, this.texts = [], this.attributes = [], this.attributeMap = new WeakMap(), this.removes = [], this.mapRemoves = [], this.movedMap = {}, this.addedSet = new Set(), this.movedSet = new Set(), this.droppedSet = new Set(), this.processMutations = t => {
            t.forEach(this.processMutation), this.emit();
          }, this.emit = () => {
            if (this.frozen || this.locked) return;
            const t = [],
              e = new Set(),
              n = new fEv(),
              i = a => {
                let l = a,
                  c = s6n;
                for (; c === s6n;) l = l && l.nextSibling, c = l && this.mirror.getId(l);
                return c;
              },
              r = a => {
                if (!a.parentNode || !fTv(a)) return;
                const l = c4i(a.parentNode) ? this.mirror.getId(mTv(a)) : this.mirror.getId(a.parentNode),
                  c = i(a);
                if (l === -1 || c === -1) return n.addNode(a);
                const u = i6n(a, {
                  doc: this.doc,
                  mirror: this.mirror,
                  blockClass: this.blockClass,
                  blockSelector: this.blockSelector,
                  maskAllText: this.maskAllText,
                  unblockSelector: this.unblockSelector,
                  maskTextClass: this.maskTextClass,
                  unmaskTextClass: this.unmaskTextClass,
                  maskTextSelector: this.maskTextSelector,
                  unmaskTextSelector: this.unmaskTextSelector,
                  skipChild: !0,
                  newlyAddedElement: !0,
                  inlineStylesheet: this.inlineStylesheet,
                  maskInputOptions: this.maskInputOptions,
                  maskAttributeFn: this.maskAttributeFn,
                  maskTextFn: this.maskTextFn,
                  maskInputFn: this.maskInputFn,
                  slimDOMOptions: this.slimDOMOptions,
                  dataURLOptions: this.dataURLOptions,
                  recordCanvas: this.recordCanvas,
                  inlineImages: this.inlineImages,
                  onSerialize: d => {
                    hTv(d, this.mirror) && !sEe(d, this.blockClass, this.blockSelector, this.unblockSelector, !1) && this.iframeManager.addIframe(d), pTv(d, this.mirror) && this.stylesheetManager.trackLinkElement(d), LJl(a) && this.shadowDomManager.addShadowRoot(a.shadowRoot, this.doc);
                  },
                  onIframeLoad: (d, h) => {
                    sEe(d, this.blockClass, this.blockSelector, this.unblockSelector, !1) || (this.iframeManager.attachIframe(d, h), d.contentWindow && this.canvasManager.addWindow(d.contentWindow), this.shadowDomManager.observeAttachShadow(d));
                  },
                  onStylesheetLoad: (d, h) => {
                    this.stylesheetManager.attachLinkElement(d, h);
                  },
                  onBlockedImageLoad: (d, h, {
                    width: p,
                    height: f
                  }) => {
                    this.mutationCb({
                      adds: [],
                      removes: [],
                      texts: [],
                      attributes: [{
                        id: h.id,
                        attributes: {
                          style: {
                            width: `${p}px`,
                            height: `${f}px`
                          }
                        }
                      }]
                    });
                  },
                  ignoreCSSAttributes: this.ignoreCSSAttributes
                });
                u && (t.push({
                  parentId: l,
                  nextId: c,
                  node: u
                }), e.add(u.id));
              };
            for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
            for (const a of this.movedSet) vTv(this.removes, a, this.mirror) && !this.movedSet.has(a.parentNode) || r(a);
            for (const a of this.addedSet) !_Tv(this.droppedSet, a) && !vTv(this.removes, a, this.mirror) || _Tv(this.movedSet, a) ? r(a) : this.droppedSet.add(a);
            let s = null;
            for (; n.length;) {
              let a = null;
              if (s) {
                const l = this.mirror.getId(s.value.parentNode),
                  c = i(s.value);
                l !== -1 && c !== -1 && (a = s);
              }
              if (!a) {
                let l = n.tail;
                for (; l;) {
                  const c = l;
                  if (l = l.previous, c) {
                    const u = this.mirror.getId(c.value.parentNode);
                    if (i(c.value) === -1) continue;
                    if (u !== -1) {
                      a = c;
                      break;
                    } else {
                      const h = c.value;
                      if (h.parentNode && h.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                        const p = h.parentNode.host;
                        if (this.mirror.getId(p) !== -1) {
                          a = c;
                          break;
                        }
                      }
                    }
                  }
                }
              }
              if (!a) {
                for (; n.head;) n.removeNode(n.head.value);
                break;
              }
              s = a.previous, n.removeNode(a.value), r(a.value);
            }
            const o = {
              texts: this.texts.map(a => ({
                id: this.mirror.getId(a.node),
                value: a.value
              })).filter(a => !e.has(a.id)).filter(a => this.mirror.has(a.id)),
              attributes: this.attributes.map(a => {
                const {
                  attributes: l
                } = a;
                if (typeof l.style == "string") {
                  const c = JSON.stringify(a.styleDiff),
                    u = JSON.stringify(a._unchangedStyles);
                  c.length < l.style.length && (c + u).split("var(").length === l.style.split("var(").length && (l.style = a.styleDiff);
                }
                return {
                  id: this.mirror.getId(a.node),
                  attributes: l
                };
              }).filter(a => !e.has(a.id)).filter(a => this.mirror.has(a.id)),
              removes: this.removes,
              adds: t
            };
            !o.texts.length && !o.attributes.length && !o.removes.length && !o.adds.length || (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap(), this.removes = [], this.addedSet = new Set(), this.movedSet = new Set(), this.droppedSet = new Set(), this.movedMap = {}, this.mutationCb(o));
          }, this.processMutation = t => {
            if (!DJl(t.target, this.mirror)) switch (t.type) {
              case "characterData":
                {
                  const e = t.target.textContent;
                  !sEe(t.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) && e !== t.oldValue && this.texts.push({
                    value: n6n(t.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, this.maskAllText) && e ? this.maskTextFn ? this.maskTextFn(e, uTv(t.target)) : e.replace(/[\S]/g, "*") : e,
                    node: t.target
                  });
                  break;
                }
              case "attributes":
                {
                  const e = t.target;
                  let n = t.attributeName,
                    i = t.target.getAttribute(n);
                  if (n === "value") {
                    const s = AJl(e),
                      o = e.tagName;
                    i = ePs(e, o, s);
                    const a = J2s({
                        maskInputOptions: this.maskInputOptions,
                        tagName: o,
                        type: s
                      }),
                      l = n6n(t.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, a);
                    i = d4i({
                      isMasked: l,
                      element: e,
                      value: i,
                      maskInputFn: this.maskInputFn
                    });
                  }
                  if (sEe(t.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) || i === t.oldValue) return;
                  let r = this.attributeMap.get(t.target);
                  if (e.tagName === "IFRAME" && n === "src" && !this.keepIframeSrcFn(i)) if (!FJl(e)) n = "rr_src";else return;
                  if (r || (r = {
                    node: t.target,
                    attributes: {},
                    styleDiff: {},
                    _unchangedStyles: {}
                  }, this.attributes.push(r), this.attributeMap.set(t.target, r)), n === "type" && e.tagName === "INPUT" && (t.oldValue || "").toLowerCase() === "password" && e.setAttribute("data-rr-is-password", "true"), !sTv(e.tagName, n) && (r.attributes[n] = rTv(this.doc, JOn(e.tagName), JOn(n), i, e, this.maskAttributeFn), n === "style")) {
                    if (!this.unattachedDoc) try {
                      this.unattachedDoc = document.implementation.createHTMLDocument();
                    } catch {
                      this.unattachedDoc = this.doc;
                    }
                    const s = this.unattachedDoc.createElement("span");
                    t.oldValue && s.setAttribute("style", t.oldValue);
                    for (const o of Array.from(e.style)) {
                      const a = e.style.getPropertyValue(o),
                        l = e.style.getPropertyPriority(o);
                      a !== s.style.getPropertyValue(o) || l !== s.style.getPropertyPriority(o) ? l === "" ? r.styleDiff[o] = a : r.styleDiff[o] = [a, l] : r._unchangedStyles[o] = [a, l];
                    }
                    for (const o of Array.from(s.style)) e.style.getPropertyValue(o) === "" && (r.styleDiff[o] = !1);
                  }
                  break;
                }
              case "childList":
                {
                  if (sEe(t.target, this.blockClass, this.blockSelector, this.unblockSelector, !0)) return;
                  t.addedNodes.forEach(e => this.genAdds(e, t.target)), t.removedNodes.forEach(e => {
                    const n = this.mirror.getId(e),
                      i = c4i(t.target) ? this.mirror.getId(t.target.host) : this.mirror.getId(t.target);
                    sEe(t.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) || DJl(e, this.mirror) || !_Rw(e, this.mirror) || (this.addedSet.has(e) ? (BJl(this.addedSet, e), this.droppedSet.add(e)) : this.addedSet.has(t.target) && n === -1 || dTv(t.target, this.mirror) || (this.movedSet.has(e) && this.movedMap[oec(n, i)] ? BJl(this.movedSet, e) : this.removes.push({
                      parentId: i,
                      id: n,
                      isShadow: c4i(t.target) && u4i(t.target) ? !0 : void 0
                    })), this.mapRemoves.push(e));
                  });
                  break;
                }
            }
          }, this.genAdds = (t, e) => {
            if (!this.processedNodeManager.inOtherBuffer(t, this) && !(this.addedSet.has(t) || this.movedSet.has(t))) {
              if (this.mirror.hasNode(t)) {
                if (DJl(t, this.mirror)) return;
                this.movedSet.add(t);
                let n = null;
                e && this.mirror.hasNode(e) && (n = this.mirror.getId(e)), n && n !== -1 && (this.movedMap[oec(this.mirror.getId(t), n)] = !0);
              } else this.addedSet.add(t), this.droppedSet.delete(t);
              sEe(t, this.blockClass, this.blockSelector, this.unblockSelector, !1) || (t.childNodes && t.childNodes.forEach(n => this.genAdds(n)), LJl(t) && t.shadowRoot.childNodes.forEach(n => {
                this.processedNodeManager.add(n, this), this.genAdds(n, t);
              }));
            }
          };
        }
        init(t) {
          ["mutationCb", "blockClass", "blockSelector", "unblockSelector", "maskAllText", "maskTextClass", "unmaskTextClass", "maskTextSelector", "unmaskTextSelector", "inlineStylesheet", "maskInputOptions", "maskAttributeFn", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager", "ignoreCSSAttributes"].forEach(e => {
            this[e] = t[e];
          });
        }
        freeze() {
          this.frozen = !0, this.canvasManager.freeze();
        }
        unfreeze() {
          this.frozen = !1, this.canvasManager.unfreeze(), this.emit();
        }
        isFrozen() {
          return this.frozen;
        }
        lock() {
          this.locked = !0, this.canvasManager.lock();
        }
        unlock() {
          this.locked = !1, this.canvasManager.unlock(), this.emit();
        }
        reset() {
          this.shadowDomManager.reset(), this.canvasManager.reset();
        }
      }, NR = t => b4i ? (...n) => {
        try {
          return t(...n);
        } catch (i) {
          if (b4i && b4i(i) === !0) return () => {};
          throw i;
        }
      } : t, BRt = [], vEv = ["INPUT", "TEXTAREA", "SELECT"], aec = new WeakMap(), fPs = class {
        constructor(t) {
          this.generateIdFn = t, this.iframeIdToRemoteIdMap = new WeakMap(), this.iframeRemoteIdToIdMap = new WeakMap();
        }
        getId(t, e, n, i) {
          const r = n || this.getIdToRemoteIdMap(t),
            s = i || this.getRemoteIdToIdMap(t);
          let o = r.get(e);
          return o || (o = this.generateIdFn(), r.set(e, o), s.set(o, e)), o;
        }
        getIds(t, e) {
          const n = this.getIdToRemoteIdMap(t),
            i = this.getRemoteIdToIdMap(t);
          return e.map(r => this.getId(t, r, n, i));
        }
        getRemoteId(t, e, n) {
          const i = n || this.getRemoteIdToIdMap(t);
          if (typeof e != "number") return e;
          const r = i.get(e);
          return r || -1;
        }
        getRemoteIds(t, e) {
          const n = this.getRemoteIdToIdMap(t);
          return e.map(i => this.getRemoteId(t, i, n));
        }
        reset(t) {
          if (!t) {
            this.iframeIdToRemoteIdMap = new WeakMap(), this.iframeRemoteIdToIdMap = new WeakMap();
            return;
          }
          this.iframeIdToRemoteIdMap.delete(t), this.iframeRemoteIdToIdMap.delete(t);
        }
        getIdToRemoteIdMap(t) {
          let e = this.iframeIdToRemoteIdMap.get(t);
          return e || (e = new Map(), this.iframeIdToRemoteIdMap.set(t, e)), e;
        }
        getRemoteIdToIdMap(t) {
          let e = this.iframeRemoteIdToIdMap.get(t);
          return e || (e = new Map(), this.iframeRemoteIdToIdMap.set(t, e)), e;
        }
      }, _Ev = class {
        constructor() {
          this.crossOriginIframeMirror = new fPs(PJl), this.crossOriginIframeRootIdMap = new WeakMap();
        }
        addIframe() {}
        addLoadListener() {}
        attachIframe() {}
      }, bEv = class {
        constructor(t) {
          this.iframes = new WeakMap(), this.crossOriginIframeMap = new WeakMap(), this.crossOriginIframeMirror = new fPs(PJl), this.crossOriginIframeRootIdMap = new WeakMap(), this.mutationCb = t.mutationCb, this.wrappedEmit = t.wrappedEmit, this.stylesheetManager = t.stylesheetManager, this.recordCrossOriginIframes = t.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new fPs(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = t.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this));
        }
        addIframe(t) {
          this.iframes.set(t, !0), t.contentWindow && this.crossOriginIframeMap.set(t.contentWindow, t);
        }
        addLoadListener(t) {
          this.loadListener = t;
        }
        attachIframe(t, e) {
          this.mutationCb({
            adds: [{
              parentId: this.mirror.getId(t),
              nextId: null,
              node: e
            }],
            removes: [],
            texts: [],
            attributes: [],
            isAttachIframe: !0
          }), this.recordCrossOriginIframes && t.contentWindow?.addEventListener("message", this.handleMessage.bind(this)), this.loadListener?.(t);
          const n = FJl(t);
          n && n.adoptedStyleSheets && n.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(n.adoptedStyleSheets, this.mirror.getId(n));
        }
        handleMessage(t) {
          const e = t;
          if (e.data.type !== "rrweb" || e.origin !== e.data.origin || !t.source) return;
          const i = this.crossOriginIframeMap.get(t.source);
          if (!i) return;
          const r = this.transformCrossOriginEvent(i, e.data.event);
          r && this.wrappedEmit(r, e.data.isCheckout);
        }
        transformCrossOriginEvent(t, e) {
          switch (e.type) {
            case jE.FullSnapshot:
              {
                this.crossOriginIframeMirror.reset(t), this.crossOriginIframeStyleMirror.reset(t), this.replaceIdOnNode(e.data.node, t);
                const n = e.data.node.id;
                return this.crossOriginIframeRootIdMap.set(t, n), this.patchRootIdOnNode(e.data.node, n), {
                  timestamp: e.timestamp,
                  type: jE.IncrementalSnapshot,
                  data: {
                    source: ow.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(t),
                      nextId: null,
                      node: e.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                };
              }
            case jE.Meta:
            case jE.Load:
            case jE.DomContentLoaded:
              return !1;
            case jE.Plugin:
              return e;
            case jE.Custom:
              return this.replaceIds(e.data.payload, t, ["id", "parentId", "previousId", "nextId"]), e;
            case jE.IncrementalSnapshot:
              switch (e.data.source) {
                case ow.Mutation:
                  return e.data.adds.forEach(n => {
                    this.replaceIds(n, t, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(n.node, t);
                    const i = this.crossOriginIframeRootIdMap.get(t);
                    i && this.patchRootIdOnNode(n.node, i);
                  }), e.data.removes.forEach(n => {
                    this.replaceIds(n, t, ["parentId", "id"]);
                  }), e.data.attributes.forEach(n => {
                    this.replaceIds(n, t, ["id"]);
                  }), e.data.texts.forEach(n => {
                    this.replaceIds(n, t, ["id"]);
                  }), e;
                case ow.Drag:
                case ow.TouchMove:
                case ow.MouseMove:
                  return e.data.positions.forEach(n => {
                    this.replaceIds(n, t, ["id"]);
                  }), e;
                case ow.ViewportResize:
                  return !1;
                case ow.MediaInteraction:
                case ow.MouseInteraction:
                case ow.Scroll:
                case ow.CanvasMutation:
                case ow.Input:
                  return this.replaceIds(e.data, t, ["id"]), e;
                case ow.StyleSheetRule:
                case ow.StyleDeclaration:
                  return this.replaceIds(e.data, t, ["id"]), this.replaceStyleIds(e.data, t, ["styleId"]), e;
                case ow.Font:
                  return e;
                case ow.Selection:
                  return e.data.ranges.forEach(n => {
                    this.replaceIds(n, t, ["start", "end"]);
                  }), e;
                case ow.AdoptedStyleSheet:
                  return this.replaceIds(e.data, t, ["id"]), this.replaceStyleIds(e.data, t, ["styleIds"]), e.data.styles?.forEach(n => {
                    this.replaceStyleIds(n, t, ["styleId"]);
                  }), e;
              }
          }
          return !1;
        }
        replace(t, e, n, i) {
          for (const r of i) !Array.isArray(e[r]) && typeof e[r] != "number" || (Array.isArray(e[r]) ? e[r] = t.getIds(n, e[r]) : e[r] = t.getId(n, e[r]));
          return e;
        }
        replaceIds(t, e, n) {
          return this.replace(this.crossOriginIframeMirror, t, e, n);
        }
        replaceStyleIds(t, e, n) {
          return this.replace(this.crossOriginIframeStyleMirror, t, e, n);
        }
        replaceIdOnNode(t, e) {
          this.replaceIds(t, e, ["id", "rootId"]), "childNodes" in t && t.childNodes.forEach(n => {
            this.replaceIdOnNode(n, e);
          });
        }
        patchRootIdOnNode(t, e) {
          t.type !== ZG.Document && !t.rootId && (t.rootId = e), "childNodes" in t && t.childNodes.forEach(n => {
            this.patchRootIdOnNode(n, e);
          });
        }
      }, yEv = class {
        init() {}
        addShadowRoot() {}
        observeAttachShadow() {}
        reset() {}
      }, SEv = class {
        constructor(t) {
          this.shadowDoms = new WeakSet(), this.restoreHandlers = [], this.mutationCb = t.mutationCb, this.scrollCb = t.scrollCb, this.bypassOptions = t.bypassOptions, this.mirror = t.mirror, this.init();
        }
        init() {
          this.reset(), this.patchAttachShadow(Element, document);
        }
        addShadowRoot(t, e) {
          if (!u4i(t) || this.shadowDoms.has(t)) return;
          this.shadowDoms.add(t), this.bypassOptions.canvasManager.addShadowRoot(t);
          const n = yTv({
            ...this.bypassOptions,
            doc: e,
            mutationCb: this.mutationCb,
            mirror: this.mirror,
            shadowDomManager: this
          }, t);
          this.restoreHandlers.push(() => n.disconnect()), this.restoreHandlers.push(STv({
            ...this.bypassOptions,
            scrollCb: this.scrollCb,
            doc: t,
            mirror: this.mirror
          })), iPs(() => {
            t.adoptedStyleSheets && t.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(t.adoptedStyleSheets, this.mirror.getId(t.host)), this.restoreHandlers.push(kTv({
              mirror: this.mirror,
              stylesheetManager: this.bypassOptions.stylesheetManager
            }, t));
          }, 0);
        }
        observeAttachShadow(t) {
          const e = FJl(t),
            n = CRw(t);
          !e || !n || this.patchAttachShadow(n.Element, e);
        }
        patchAttachShadow(t, e) {
          const n = this;
          this.restoreHandlers.push(MJl(t.prototype, "attachShadow", function (i) {
            return function (r) {
              const s = i.call(this, r);
              return this.shadowRoot && fTv(this) && n.addShadowRoot(this.shadowRoot, e), s;
            };
          }));
        }
        reset() {
          this.restoreHandlers.forEach(t => {
            try {
              t();
            } catch {}
          }), this.restoreHandlers = [], this.shadowDoms = new WeakSet(), this.bypassOptions.canvasManager.resetShadowRoots();
        }
      }, lec = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", kEv = typeof Uint8Array > "u" ? [] : new Uint8Array(256), nUe = 0; nUe < lec.length; nUe++) kEv[lec.charCodeAt(nUe)] = nUe;
      cec = class {
        reset() {}
        freeze() {}
        unfreeze() {}
        lock() {}
        unlock() {}
        snapshot() {}
        addWindow() {}
        addShadowRoot() {}
        resetShadowRoots() {}
      }, wEv = class {
        constructor(t) {
          this.trackedLinkElements = new WeakSet(), this.styleMirror = new mEv(), this.mutationCb = t.mutationCb, this.adoptedStyleSheetCb = t.adoptedStyleSheetCb;
        }
        attachLinkElement(t, e) {
          "_cssText" in e.attributes && this.mutationCb({
            adds: [],
            removes: [],
            texts: [],
            attributes: [{
              id: e.id,
              attributes: e.attributes
            }]
          }), this.trackLinkElement(t);
        }
        trackLinkElement(t) {
          this.trackedLinkElements.has(t) || (this.trackedLinkElements.add(t), this.trackStylesheetInLinkElement(t));
        }
        adoptStyleSheets(t, e) {
          if (t.length === 0) return;
          const n = {
              id: e,
              styleIds: []
            },
            i = [];
          for (const r of t) {
            let s;
            this.styleMirror.has(r) ? s = this.styleMirror.getId(r) : (s = this.styleMirror.add(r), i.push({
              styleId: s,
              rules: Array.from(r.rules || CSSRule, (o, a) => ({
                rule: JCv(o),
                index: a
              }))
            })), n.styleIds.push(s);
          }
          i.length > 0 && (n.styles = i), this.adoptedStyleSheetCb(n);
        }
        reset() {
          this.styleMirror.reset(), this.trackedLinkElements = new WeakSet();
        }
        trackStylesheetInLinkElement(t) {}
      }, CEv = class {
        constructor() {
          this.nodeMap = new WeakMap(), this.active = !1;
        }
        inOtherBuffer(t, e) {
          const n = this.nodeMap.get(t);
          return n && Array.from(n).some(i => i !== e);
        }
        add(t, e) {
          this.active || (this.active = !0, kRw(() => {
            this.nodeMap = new WeakMap(), this.active = !1;
          })), this.nodeMap.set(t, (this.nodeMap.get(t) || new Set()).add(e));
        }
        destroy() {}
      };
      try {
        if (Array.from([1], t => t * 2)[0] !== 2) {
          const t = document.createElement("iframe");
          document.body.appendChild(t), Array.from = t.contentWindow?.Array.from || Array.from, document.body.removeChild(t);
        }
      } catch (t) {
        console.debug("Unable to override Array.from", t);
      }