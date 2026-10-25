for (I(), Xu(), MW(), kL = Og, smr = "sentryReplaySession", i0p = "replay_event", omr = "Unable to send Replay", r0p = 3e5, s0p = 9e5, o0p = 5e3, a0p = 5500, c0p = 6e4, l0p = 5e3, u0p = 3, bGo = 15e4, y$n = 5e3, d0p = 3e3, h0p = 300, amr = 2e7, p0p = 4999, m0p = 15e3, yGo = 36e5, g0p = Object.defineProperty, f0p = (e, t, n) => (t in e) ? g0p(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, SGo = (e, t, n) => f0p(e, typeof t != "symbol" ? t + "" : t, n), R4 = (e => (e[e.Document = 0] = "Document", e[e.DocumentType = 1] = "DocumentType", e[e.Element = 2] = "Element", e[e.Text = 3] = "Text", e[e.CDATA = 4] = "CDATA", e[e.Comment = 5] = "Comment", e))(R4 || {}), kGo = class {
        constructor() {
          SGo(this, "idNodeMap", new Map()), SGo(this, "nodeMetaMap", new WeakMap());
        }
        getId(e) {
          return e ? this.getMeta(e)?.id ?? -1 : -1;
        }
        getNode(e) {
          return this.idNodeMap.get(e) || null;
        }
        getIds() {
          return Array.from(this.idNodeMap.keys());
        }
        getMeta(e) {
          return this.nodeMetaMap.get(e) || null;
        }
        removeNodeFromMap(e) {
          const t = this.getId(e);
          this.idNodeMap.delete(t), e.childNodes && e.childNodes.forEach(n => this.removeNodeFromMap(n));
        }
        has(e) {
          return this.idNodeMap.has(e);
        }
        hasNode(e) {
          return this.nodeMetaMap.has(e);
        }
        add(e, t) {
          const n = t.id;
          this.idNodeMap.set(n, e), this.nodeMetaMap.set(e, t);
        }
        replace(e, t) {
          const n = this.getNode(e);
          if (n) {
            const i = this.nodeMetaMap.get(n);
            i && this.nodeMetaMap.set(t, i);
          }
          this.idNodeMap.set(e, t);
        }
        reset() {
          this.idNodeMap = new Map(), this.nodeMetaMap = new WeakMap();
        }
      }, wGo = "__rrweb_original__", CGo = {}, v0p = 1, _0p = new RegExp("[^a-z0-9-_:]"), QZt = -2, y0p = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm, S0p = /^(?:[a-z+]+:)?\/\//i, k0p = /^www\..*/i, w0p = /^(data:)([^,]*),(.*)/i, C0p = /^[^ \t\n\r\u000c]+/, T0p = /^[, \t\n\r\u000c]+/, TGo = new WeakMap(), dIt = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`, EGo = {
        map: {},
        getId() {
          return console.error(dIt), -1;
        },
        getNode() {
          return console.error(dIt), null;
        },
        removeNodeFromMap() {
          console.error(dIt);
        },
        has() {
          return console.error(dIt), !1;
        },
        reset() {
          console.error(dIt);
        }
      }, typeof window < "u" && window.Proxy && window.Reflect && (EGo = new Proxy(EGo, {
        get(e, t, n) {
          return t === "map" && console.error(dIt), Reflect.get(e, t, n);
        }
      })), S$n = Date.now, /[1-9][0-9]{12}/.test(Date.now().toString()) || (S$n = () => new Date().getTime()), E0p = class {
        constructor() {
          this.id = 1, this.styleIDMap = new WeakMap(), this.idStyleMap = new Map();
        }
        getId(e) {
          return this.styleIDMap.get(e) ?? -1;
        }
        has(e) {
          return this.styleIDMap.has(e);
        }
        add(e, t) {
          if (this.has(e)) return this.getId(e);
          let n;
          return t === void 0 ? n = this.id++ : n = t, this.styleIDMap.set(e, n), this.idStyleMap.set(n, e), n;
        }
        getStyle(e) {
          return this.idStyleMap.get(e) || null;
        }
        reset() {
          this.styleIDMap = new WeakMap(), this.idStyleMap = new Map(), this.id = 1;
        }
        generateId() {
          return this.id++;
        }
      }, IGo = {}, $C = (e => (e[e.DomContentLoaded = 0] = "DomContentLoaded", e[e.Load = 1] = "Load", e[e.FullSnapshot = 2] = "FullSnapshot", e[e.IncrementalSnapshot = 3] = "IncrementalSnapshot", e[e.Meta = 4] = "Meta", e[e.Custom = 5] = "Custom", e[e.Plugin = 6] = "Plugin", e))($C || {}), AS = (e => (e[e.Mutation = 0] = "Mutation", e[e.MouseMove = 1] = "MouseMove", e[e.MouseInteraction = 2] = "MouseInteraction", e[e.Scroll = 3] = "Scroll", e[e.ViewportResize = 4] = "ViewportResize", e[e.Input = 5] = "Input", e[e.TouchMove = 6] = "TouchMove", e[e.MediaInteraction = 7] = "MediaInteraction", e[e.StyleSheetRule = 8] = "StyleSheetRule", e[e.CanvasMutation = 9] = "CanvasMutation", e[e.Font = 10] = "Font", e[e.Log = 11] = "Log", e[e.Drag = 12] = "Drag", e[e.StyleDeclaration = 13] = "StyleDeclaration", e[e.Selection = 14] = "Selection", e[e.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", e[e.CustomElement = 16] = "CustomElement", e))(AS || {}), dQ = (e => (e[e.MouseUp = 0] = "MouseUp", e[e.MouseDown = 1] = "MouseDown", e[e.Click = 2] = "Click", e[e.ContextMenu = 3] = "ContextMenu", e[e.DblClick = 4] = "DblClick", e[e.Focus = 5] = "Focus", e[e.Blur = 6] = "Blur", e[e.TouchStart = 7] = "TouchStart", e[e.TouchMove_Departed = 8] = "TouchMove_Departed", e[e.TouchEnd = 9] = "TouchEnd", e[e.TouchCancel = 10] = "TouchCancel", e))(dQ || {}), $2e = (e => (e[e.Mouse = 0] = "Mouse", e[e.Pen = 1] = "Pen", e[e.Touch = 2] = "Touch", e))($2e || {}), hIt = (e => (e[e.Play = 0] = "Play", e[e.Pause = 1] = "Pause", e[e.Seeked = 2] = "Seeked", e[e.VolumeChange = 3] = "VolumeChange", e[e.RateChange = 4] = "RateChange", e))(hIt || {}), I0p = class {
        constructor() {
          this.length = 0, this.head = null, this.tail = null;
        }
        get(e) {
          if (e >= this.length) throw new Error("Position outside of list range");
          let t = this.head;
          for (let n = 0; n < e; n++) t = t?.next || null;
          return t;
        }
        addNode(e) {
          const t = {
            value: e,
            previous: null,
            next: null
          };
          if (e.__ln = t, e.previousSibling && xCp(e.previousSibling)) {
            const n = e.previousSibling.__ln.next;
            t.next = n, t.previous = e.previousSibling.__ln, e.previousSibling.__ln.next = t, n && (n.previous = t);
          } else if (e.nextSibling && xCp(e.nextSibling) && e.nextSibling.__ln.previous) {
            const n = e.nextSibling.__ln.previous;
            t.previous = n, t.next = e.nextSibling.__ln, e.nextSibling.__ln.previous = t, n && (n.next = t);
          } else this.head && (this.head.previous = t), t.next = this.head, this.head = t;
          t.next === null && (this.tail = t), this.length++;
        }
        removeNode(e) {
          const t = e.__ln;
          this.head && (t.previous ? (t.previous.next = t.next, t.next ? t.next.previous = t.previous : this.tail = t.previous) : (this.head = t.next, this.head ? this.head.previous = null : this.tail = null), e.__ln && delete e.__ln, this.length--);
        }
      }, xGo = (e, t) => `${e}@${t}`, x0p = class {
        constructor() {
          this.frozen = !1, this.locked = !1, this.texts = [], this.attributes = [], this.attributeMap = new WeakMap(), this.removes = [], this.mapRemoves = [], this.movedMap = {}, this.addedSet = new Set(), this.movedSet = new Set(), this.droppedSet = new Set(), this.processMutations = e => {
            e.forEach(this.processMutation), this.emit();
          }, this.emit = () => {
            if (this.frozen || this.locked) return;
            const e = [],
              t = new Set(),
              n = new I0p(),
              i = a => {
                let c = a,
                  l = QZt;
                for (; l === QZt;) c = c && c.nextSibling, l = c && this.mirror.getId(c);
                return l;
              },
              r = a => {
                if (!a.parentNode || !ICp(a)) return;
                const c = h$n(a.parentNode) ? this.mirror.getId(ECp(a)) : this.mirror.getId(a.parentNode),
                  l = i(a);
                if (c === -1 || l === -1) return n.addNode(a);
                const u = XZt(a, {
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
                  onSerialize: h => {
                    CCp(h, this.mirror) && !Bpe(h, this.blockClass, this.blockSelector, this.unblockSelector, !1) && this.iframeManager.addIframe(h), TCp(h, this.mirror) && this.stylesheetManager.trackLinkElement(h), iGo(a) && this.shadowDomManager.addShadowRoot(a.shadowRoot, this.doc);
                  },
                  onIframeLoad: (h, p) => {
                    Bpe(h, this.blockClass, this.blockSelector, this.unblockSelector, !1) || (this.iframeManager.attachIframe(h, p), h.contentWindow && this.canvasManager.addWindow(h.contentWindow), this.shadowDomManager.observeAttachShadow(h));
                  },
                  onStylesheetLoad: (h, p) => {
                    this.stylesheetManager.attachLinkElement(h, p);
                  },
                  onBlockedImageLoad: (h, p, {
                    width: g,
                    height: f
                  }) => {
                    this.mutationCb({
                      adds: [],
                      removes: [],
                      texts: [],
                      attributes: [{
                        id: p.id,
                        attributes: {
                          style: {
                            width: `${g}px`,
                            height: `${f}px`
                          }
                        }
                      }]
                    });
                  },
                  ignoreCSSAttributes: this.ignoreCSSAttributes
                });
                u && (e.push({
                  parentId: c,
                  nextId: l,
                  node: u
                }), t.add(u.id));
              };
            for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
            for (const a of this.movedSet) ACp(this.removes, a, this.mirror) && !this.movedSet.has(a.parentNode) || r(a);
            for (const a of this.addedSet) !RCp(this.droppedSet, a) && !ACp(this.removes, a, this.mirror) || RCp(this.movedSet, a) ? r(a) : this.droppedSet.add(a);
            let s = null;
            for (; n.length;) {
              let a = null;
              if (s) {
                const c = this.mirror.getId(s.value.parentNode),
                  l = i(s.value);
                c !== -1 && l !== -1 && (a = s);
              }
              if (!a) {
                let c = n.tail;
                for (; c;) {
                  const l = c;
                  if (c = c.previous, l) {
                    const u = this.mirror.getId(l.value.parentNode);
                    if (i(l.value) === -1) continue;
                    if (u !== -1) {
                      a = l;
                      break;
                    } else {
                      const p = l.value;
                      if (p.parentNode && p.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                        const g = p.parentNode.host;
                        if (this.mirror.getId(g) !== -1) {
                          a = l;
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
              })).filter(a => !t.has(a.id)).filter(a => this.mirror.has(a.id)),
              attributes: this.attributes.map(a => {
                const {
                  attributes: c
                } = a;
                if (typeof c.style == "string") {
                  const l = JSON.stringify(a.styleDiff),
                    u = JSON.stringify(a._unchangedStyles);
                  l.length < c.style.length && (l + u).split("var(").length === c.style.split("var(").length && (c.style = a.styleDiff);
                }
                return {
                  id: this.mirror.getId(a.node),
                  attributes: c
                };
              }).filter(a => !t.has(a.id)).filter(a => this.mirror.has(a.id)),
              removes: this.removes,
              adds: e
            };
            !o.texts.length && !o.attributes.length && !o.removes.length && !o.adds.length || (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap(), this.removes = [], this.addedSet = new Set(), this.movedSet = new Set(), this.droppedSet = new Set(), this.movedMap = {}, this.mutationCb(o));
          }, this.processMutation = e => {
            if (!tGo(e.target, this.mirror)) switch (e.type) {
              case "characterData":
                {
                  const t = e.target.textContent;
                  !Bpe(e.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) && t !== e.oldValue && this.texts.push({
                    value: YZt(e.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, this.maskAllText) && t ? this.maskTextFn ? this.maskTextFn(t, kCp(e.target)) : t.replace(/[\S]/g, "*") : t,
                    node: e.target
                  });
                  break;
                }
              case "attributes":
                {
                  const t = e.target;
                  let n = e.attributeName,
                    i = e.target.getAttribute(n);
                  if (n === "value") {
                    const s = ZWo(t),
                      o = t.tagName;
                    i = zpr(t, o, s);
                    const a = qpr({
                        maskInputOptions: this.maskInputOptions,
                        tagName: o,
                        type: s
                      }),
                      c = YZt(e.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, a);
                    i = m$n({
                      isMasked: c,
                      element: t,
                      value: i,
                      maskInputFn: this.maskInputFn
                    });
                  }
                  if (Bpe(e.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) || i === e.oldValue) return;
                  let r = this.attributeMap.get(e.target);
                  if (t.tagName === "IFRAME" && n === "src" && !this.keepIframeSrcFn(i)) if (!sGo(t)) n = "rr_src";else return;
                  if (r || (r = {
                    node: e.target,
                    attributes: {},
                    styleDiff: {},
                    _unchangedStyles: {}
                  }, this.attributes.push(r), this.attributeMap.set(e.target, r)), n === "type" && t.tagName === "INPUT" && (e.oldValue || "").toLowerCase() === "password" && t.setAttribute("data-rr-is-password", "true"), !vCp(t.tagName, n) && (r.attributes[n] = fCp(this.doc, qZt(t.tagName), qZt(n), i, t, this.maskAttributeFn), n === "style")) {
                    if (!this.unattachedDoc) try {
                      this.unattachedDoc = document.implementation.createHTMLDocument();
                    } catch {
                      this.unattachedDoc = this.doc;
                    }
                    const s = this.unattachedDoc.createElement("span");
                    e.oldValue && s.setAttribute("style", e.oldValue);
                    for (const o of Array.from(t.style)) {
                      const a = t.style.getPropertyValue(o),
                        c = t.style.getPropertyPriority(o);
                      a !== s.style.getPropertyValue(o) || c !== s.style.getPropertyPriority(o) ? c === "" ? r.styleDiff[o] = a : r.styleDiff[o] = [a, c] : r._unchangedStyles[o] = [a, c];
                    }
                    for (const o of Array.from(s.style)) t.style.getPropertyValue(o) === "" && (r.styleDiff[o] = !1);
                  }
                  break;
                }
              case "childList":
                {
                  if (Bpe(e.target, this.blockClass, this.blockSelector, this.unblockSelector, !0)) return;
                  e.addedNodes.forEach(t => this.genAdds(t, e.target)), e.removedNodes.forEach(t => {
                    const n = this.mirror.getId(t),
                      i = h$n(e.target) ? this.mirror.getId(e.target.host) : this.mirror.getId(e.target);
                    Bpe(e.target, this.blockClass, this.blockSelector, this.unblockSelector, !1) || tGo(t, this.mirror) || !kob(t, this.mirror) || (this.addedSet.has(t) ? (oGo(this.addedSet, t), this.droppedSet.add(t)) : this.addedSet.has(e.target) && n === -1 || wCp(e.target, this.mirror) || (this.movedSet.has(t) && this.movedMap[xGo(n, i)] ? oGo(this.movedSet, t) : this.removes.push({
                      parentId: i,
                      id: n,
                      isShadow: h$n(e.target) && p$n(e.target) ? !0 : void 0
                    })), this.mapRemoves.push(t));
                  });
                  break;
                }
            }
          }, this.genAdds = (e, t) => {
            if (!this.processedNodeManager.inOtherBuffer(e, this) && !(this.addedSet.has(e) || this.movedSet.has(e))) {
              if (this.mirror.hasNode(e)) {
                if (tGo(e, this.mirror)) return;
                this.movedSet.add(e);
                let n = null;
                t && this.mirror.hasNode(t) && (n = this.mirror.getId(t)), n && n !== -1 && (this.movedMap[xGo(this.mirror.getId(e), n)] = !0);
              } else this.addedSet.add(e), this.droppedSet.delete(e);
              Bpe(e, this.blockClass, this.blockSelector, this.unblockSelector, !1) || (e.childNodes && e.childNodes.forEach(n => this.genAdds(n)), iGo(e) && e.shadowRoot.childNodes.forEach(n => {
                this.processedNodeManager.add(n, this), this.genAdds(n, e);
              }));
            }
          };
        }
        init(e) {
          ["mutationCb", "blockClass", "blockSelector", "unblockSelector", "maskAllText", "maskTextClass", "unmaskTextClass", "maskTextSelector", "unmaskTextSelector", "inlineStylesheet", "maskInputOptions", "maskAttributeFn", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager", "ignoreCSSAttributes"].forEach(t => {
            this[t] = e[t];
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
      }, hE = e => k$n ? (...n) => {
        try {
          return e(...n);
        } catch (i) {
          if (k$n && k$n(i) === !0) return () => {};
          throw i;
        }
      } : e, Rst = [], A0p = ["INPUT", "TEXTAREA", "SELECT"], AGo = new WeakMap(), cmr = class {
        constructor(e) {
          this.generateIdFn = e, this.iframeIdToRemoteIdMap = new WeakMap(), this.iframeRemoteIdToIdMap = new WeakMap();
        }
        getId(e, t, n, i) {
          const r = n || this.getIdToRemoteIdMap(e),
            s = i || this.getRemoteIdToIdMap(e);
          let o = r.get(t);
          return o || (o = this.generateIdFn(), r.set(t, o), s.set(o, t)), o;
        }
        getIds(e, t) {
          const n = this.getIdToRemoteIdMap(e),
            i = this.getRemoteIdToIdMap(e);
          return t.map(r => this.getId(e, r, n, i));
        }
        getRemoteId(e, t, n) {
          const i = n || this.getRemoteIdToIdMap(e);
          if (typeof t != "number") return t;
          const r = i.get(t);
          return r || -1;
        }
        getRemoteIds(e, t) {
          const n = this.getRemoteIdToIdMap(e);
          return t.map(i => this.getRemoteId(e, i, n));
        }
        reset(e) {
          if (!e) {
            this.iframeIdToRemoteIdMap = new WeakMap(), this.iframeRemoteIdToIdMap = new WeakMap();
            return;
          }
          this.iframeIdToRemoteIdMap.delete(e), this.iframeRemoteIdToIdMap.delete(e);
        }
        getIdToRemoteIdMap(e) {
          let t = this.iframeIdToRemoteIdMap.get(e);
          return t || (t = new Map(), this.iframeIdToRemoteIdMap.set(e, t)), t;
        }
        getRemoteIdToIdMap(e) {
          let t = this.iframeRemoteIdToIdMap.get(e);
          return t || (t = new Map(), this.iframeRemoteIdToIdMap.set(e, t)), t;
        }
      }, R0p = class {
        constructor() {
          this.crossOriginIframeMirror = new cmr(JWo), this.crossOriginIframeRootIdMap = new WeakMap();
        }
        addIframe() {}
        addLoadListener() {}
        attachIframe() {}
      }, M0p = class {
        constructor(e) {
          this.iframes = new WeakMap(), this.crossOriginIframeMap = new WeakMap(), this.crossOriginIframeMirror = new cmr(JWo), this.crossOriginIframeRootIdMap = new WeakMap(), this.mutationCb = e.mutationCb, this.wrappedEmit = e.wrappedEmit, this.stylesheetManager = e.stylesheetManager, this.recordCrossOriginIframes = e.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new cmr(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = e.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this));
        }
        addIframe(e) {
          this.iframes.set(e, !0), e.contentWindow && this.crossOriginIframeMap.set(e.contentWindow, e);
        }
        addLoadListener(e) {
          this.loadListener = e;
        }
        attachIframe(e, t) {
          this.mutationCb({
            adds: [{
              parentId: this.mirror.getId(e),
              nextId: null,
              node: t
            }],
            removes: [],
            texts: [],
            attributes: [],
            isAttachIframe: !0
          }), this.recordCrossOriginIframes && e.contentWindow?.addEventListener("message", this.handleMessage.bind(this)), this.loadListener?.(e);
          const n = sGo(e);
          n && n.adoptedStyleSheets && n.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(n.adoptedStyleSheets, this.mirror.getId(n));
        }
        handleMessage(e) {
          const t = e;
          if (t.data.type !== "rrweb" || t.origin !== t.data.origin || !e.source) return;
          const i = this.crossOriginIframeMap.get(e.source);
          if (!i) return;
          const r = this.transformCrossOriginEvent(i, t.data.event);
          r && this.wrappedEmit(r, t.data.isCheckout);
        }
        transformCrossOriginEvent(e, t) {
          switch (t.type) {
            case $C.FullSnapshot:
              {
                this.crossOriginIframeMirror.reset(e), this.crossOriginIframeStyleMirror.reset(e), this.replaceIdOnNode(t.data.node, e);
                const n = t.data.node.id;
                return this.crossOriginIframeRootIdMap.set(e, n), this.patchRootIdOnNode(t.data.node, n), {
                  timestamp: t.timestamp,
                  type: $C.IncrementalSnapshot,
                  data: {
                    source: AS.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(e),
                      nextId: null,
                      node: t.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                };
              }
            case $C.Meta:
            case $C.Load:
            case $C.DomContentLoaded:
              return !1;
            case $C.Plugin:
              return t;
            case $C.Custom:
              return this.replaceIds(t.data.payload, e, ["id", "parentId", "previousId", "nextId"]), t;
            case $C.IncrementalSnapshot:
              switch (t.data.source) {
                case AS.Mutation:
                  return t.data.adds.forEach(n => {
                    this.replaceIds(n, e, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(n.node, e);
                    const i = this.crossOriginIframeRootIdMap.get(e);
                    i && this.patchRootIdOnNode(n.node, i);
                  }), t.data.removes.forEach(n => {
                    this.replaceIds(n, e, ["parentId", "id"]);
                  }), t.data.attributes.forEach(n => {
                    this.replaceIds(n, e, ["id"]);
                  }), t.data.texts.forEach(n => {
                    this.replaceIds(n, e, ["id"]);
                  }), t;
                case AS.Drag:
                case AS.TouchMove:
                case AS.MouseMove:
                  return t.data.positions.forEach(n => {
                    this.replaceIds(n, e, ["id"]);
                  }), t;
                case AS.ViewportResize:
                  return !1;
                case AS.MediaInteraction:
                case AS.MouseInteraction:
                case AS.Scroll:
                case AS.CanvasMutation:
                case AS.Input:
                  return this.replaceIds(t.data, e, ["id"]), t;
                case AS.StyleSheetRule:
                case AS.StyleDeclaration:
                  return this.replaceIds(t.data, e, ["id"]), this.replaceStyleIds(t.data, e, ["styleId"]), t;
                case AS.Font:
                  return t;
                case AS.Selection:
                  return t.data.ranges.forEach(n => {
                    this.replaceIds(n, e, ["start", "end"]);
                  }), t;
                case AS.AdoptedStyleSheet:
                  return this.replaceIds(t.data, e, ["id"]), this.replaceStyleIds(t.data, e, ["styleIds"]), t.data.styles?.forEach(n => {
                    this.replaceStyleIds(n, e, ["styleId"]);
                  }), t;
              }
          }
          return !1;
        }
        replace(e, t, n, i) {
          for (const r of i) !Array.isArray(t[r]) && typeof t[r] != "number" || (Array.isArray(t[r]) ? t[r] = e.getIds(n, t[r]) : t[r] = e.getId(n, t[r]));
          return t;
        }
        replaceIds(e, t, n) {
          return this.replace(this.crossOriginIframeMirror, e, t, n);
        }
        replaceStyleIds(e, t, n) {
          return this.replace(this.crossOriginIframeStyleMirror, e, t, n);
        }
        replaceIdOnNode(e, t) {
          this.replaceIds(e, t, ["id", "rootId"]), "childNodes" in e && e.childNodes.forEach(n => {
            this.replaceIdOnNode(n, t);
          });
        }
        patchRootIdOnNode(e, t) {
          e.type !== R4.Document && !e.rootId && (e.rootId = t), "childNodes" in e && e.childNodes.forEach(n => {
            this.patchRootIdOnNode(n, t);
          });
        }
      }, D0p = class {
        init() {}
        addShadowRoot() {}
        observeAttachShadow() {}
        reset() {}
      }, P0p = class {
        constructor(e) {
          this.shadowDoms = new WeakSet(), this.restoreHandlers = [], this.mutationCb = e.mutationCb, this.scrollCb = e.scrollCb, this.bypassOptions = e.bypassOptions, this.mirror = e.mirror, this.init();
        }
        init() {
          this.reset(), this.patchAttachShadow(Element, document);
        }
        addShadowRoot(e, t) {
          if (!p$n(e) || this.shadowDoms.has(e)) return;
          this.shadowDoms.add(e), this.bypassOptions.canvasManager.addShadowRoot(e);
          const n = DCp({
            ...this.bypassOptions,
            doc: t,
            mutationCb: this.mutationCb,
            mirror: this.mirror,
            shadowDomManager: this
          }, e);
          this.restoreHandlers.push(() => n.disconnect()), this.restoreHandlers.push(PCp({
            ...this.bypassOptions,
            scrollCb: this.scrollCb,
            doc: e,
            mirror: this.mirror
          })), Xpr(() => {
            e.adoptedStyleSheets && e.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(e.adoptedStyleSheets, this.mirror.getId(e.host)), this.restoreHandlers.push(LCp({
              mirror: this.mirror,
              stylesheetManager: this.bypassOptions.stylesheetManager
            }, e));
          }, 0);
        }
        observeAttachShadow(e) {
          const t = sGo(e),
            n = xob(e);
          !t || !n || this.patchAttachShadow(n.Element, t);
        }
        patchAttachShadow(e, t) {
          const n = this;
          this.restoreHandlers.push(eGo(e.prototype, "attachShadow", function (i) {
            return function (r) {
              const s = i.call(this, r);
              return this.shadowRoot && ICp(this) && n.addShadowRoot(this.shadowRoot, t), s;
            };
          }));
        }
        reset() {
          this.restoreHandlers.forEach(e => {
            try {
              e();
            } catch {}
          }), this.restoreHandlers = [], this.shadowDoms = new WeakSet(), this.bypassOptions.canvasManager.resetShadowRoots();
        }
      }, RGo = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", L0p = typeof Uint8Array > "u" ? [] : new Uint8Array(256), jxe = 0; jxe < RGo.length; jxe++) L0p[RGo.charCodeAt(jxe)] = jxe;
      MGo = class {
        reset() {}
        freeze() {}
        unfreeze() {}
        lock() {}
        unlock() {}
        snapshot() {}
        addWindow() {}
        addShadowRoot() {}
        resetShadowRoots() {}
      }, N0p = class {
        constructor(e) {
          this.trackedLinkElements = new WeakSet(), this.styleMirror = new E0p(), this.mutationCb = e.mutationCb, this.adoptedStyleSheetCb = e.adoptedStyleSheetCb;
        }
        attachLinkElement(e, t) {
          "_cssText" in t.attributes && this.mutationCb({
            adds: [],
            removes: [],
            texts: [],
            attributes: [{
              id: t.id,
              attributes: t.attributes
            }]
          }), this.trackLinkElement(e);
        }
        trackLinkElement(e) {
          this.trackedLinkElements.has(e) || (this.trackedLinkElements.add(e), this.trackStylesheetInLinkElement(e));
        }
        adoptStyleSheets(e, t) {
          if (e.length === 0) return;
          const n = {
              id: t,
              styleIds: []
            },
            i = [];
          for (const r of e) {
            let s;
            this.styleMirror.has(r) ? s = this.styleMirror.getId(r) : (s = this.styleMirror.add(r), i.push({
              styleId: s,
              rules: Array.from(r.rules || CSSRule, (o, a) => ({
                rule: dCp(o),
                index: a
              }))
            })), n.styleIds.push(s);
          }
          i.length > 0 && (n.styles = i), this.adoptedStyleSheetCb(n);
        }
        reset() {
          this.styleMirror.reset(), this.trackedLinkElements = new WeakSet();
        }
        trackStylesheetInLinkElement(e) {}
      }, O0p = class {
        constructor() {
          this.nodeMap = new WeakMap(), this.active = !1;
        }
        inOtherBuffer(e, t) {
          const n = this.nodeMap.get(e);
          return n && Array.from(n).some(i => i !== t);
        }
        add(e, t) {
          this.active || (this.active = !0, Eob(() => {
            this.nodeMap = new WeakMap(), this.active = !1;
          })), this.nodeMap.set(e, (this.nodeMap.get(e) || new Set()).add(t));
        }
        destroy() {}
      };
      try {
        if (Array.from([1], e => e * 2)[0] !== 2) {
          const e = document.createElement("iframe");
          document.body.appendChild(e), Array.from = e.contentWindow?.Array.from || Array.from, document.body.removeChild(e);
        }
      } catch (e) {
        console.debug("Unable to override Array.from", e);
      }