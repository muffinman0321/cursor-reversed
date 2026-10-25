E(), QXt(), YDe(), qn(), Cbe(), ho(), Kg(), Xn(), fo(), qt(), yy(), Ve(), tB(), Yi(), Gl(), Rr(), Sn(), GAr(), boe(), _Re(), Js(), wy(), Ep(), kt(), IW(), sXt(), eic(), FDn(), bs(), ZI(), y_(), I9e(), I__(), F_(), Av(), JX(), Ntn(), aFs(), q__(), s0(), mJt(), vv(), Cu(), fu(), Sd(), wOs(), yGC(), fme(), kGC(), xGC(), AGC(), P2t(), sji = class lln {
        constructor(e) {
          this._doc = e, this._shadows = new Set(), this._sheets = [], this._mirroredSheetByOwner = new Map(), this._rulesByOwner = new Map(), this._headChangedWhileDormant = !1, this._deferImmediateRebuild = !1, this._listeners = new Pt(), this._pendingRebuild = this._listeners.add(new ei()), nF(this._listeners), this._scheduler = new Wu(() => this._rebuild(), 150), this._listeners.add(this._scheduler);
          const n = e.defaultView;
          if (n) {
            const i = new n.MutationObserver(s => {
              if (this._shadows.size === 0) {
                this._headChangedWhileDormant = !0;
                return;
              }
              let o = !1,
                a = !1;
              const l = new Set();
              for (const c of s) {
                const u = this._styleElementForContentMutation(c);
                u ? l.add(u) : (o = !0, a ||= this._mutationAddsOrRemovesStyle(c));
              }
              if (a) {
                this._deferImmediateRebuild ? (this._pendingRebuild.clear(), this._scheduler.schedule(0)) : this._rebuild();
                return;
              }
              for (const c of l) this._refreshMirroredStyleElement(c) || (o = !0);
              o && this._scheduler.schedule();
            });
            i.observe(e.head, {
              childList: !0,
              subtree: !0,
              characterData: !0,
              attributes: !0,
              attributeFilter: ["href", "media", "disabled"]
            }), this._observer = i, this._listeners.add(On(() => i.disconnect()));
            const r = s => {
              const o = s.target;
              o && (o.tagName === "LINK" || o.tagName === "STYLE") && (this._shadows.size === 0 ? this._headChangedWhileDormant = !0 : this._scheduler.schedule());
            };
            e.addEventListener("load", r, !0), this._listeners.add(On(() => e.removeEventListener("load", r, !0)));
          }
        }
        static register(e, n, i = !1) {
          let r = lln._perDocument.get(n);
          return r || (r = new lln(n), lln._perDocument.set(n, r)), r._deferImmediateRebuild = i, r._add(e);
        }
        _add(e) {
          const n = this._shadows.size === 0;
          return this._shadows.add(e), n && this._observer && this._observer.takeRecords().length > 0 && (this._headChangedWhileDormant = !0), this._apply(e), (this._sheets.length === 0 || this._headChangedWhileDormant) && (this._headChangedWhileDormant = !1, this._scheduler.schedule(0)), On(() => {
            this._shadows.delete(e);
            try {
              e.adoptedStyleSheets = [];
            } catch {}
            this._shadows.size === 0 && (this._deferImmediateRebuild = !1, this._scheduler.isScheduled() && (this._scheduler.cancel(), this._headChangedWhileDormant = !0), this._pendingRebuild.value && (this._pendingRebuild.clear(), this._headChangedWhileDormant = !0));
          });
        }
        _rebuild() {
          this._scheduler.cancel(), this._pendingRebuild.clear();
          const e = this._doc.defaultView,
            n = e?.CSSStyleSheet;
          if (!e || !n) return;
          const i = Array.from(this._doc.styleSheets),
            r = [],
            s = new Map(),
            o = new Map();
          let a = 0;
          const l = c => {
            this._pendingRebuild.clear();
            const u = new _be(lln._REBUILD_SLICE_BUDGET_MS);
            for (; a < i.length;) {
              const d = i[a++],
                h = d.ownerNode,
                p = lln._rules(d),
                f = h ? this._mirroredSheetByOwner.get(h) : void 0;
              if (h && f && p && dm(this._rulesByOwner.get(h), p)) {
                r.push(f), s.set(h, f), o.set(h, p);
                continue;
              }
              const g = this._readStyleSheet(d);
              if (g !== void 0) {
                try {
                  const _ = f ?? new n();
                  _.replaceSync(g), r.push(_), h && (s.set(h, _), p && o.set(h, p));
                } catch {}
                if (a < i.length && (u.shouldYield() || c !== void 0 && !c.didTimeout && c.timeRemaining() <= 0)) {
                  this._pendingRebuild.value = _4(e, l, lln._REBUILD_SLICE_IDLE_TIMEOUT_MS);
                  return;
                }
              }
            }
            this._sheets = r, this._mirroredSheetByOwner = s, this._rulesByOwner = o;
            for (const d of this._shadows) this._apply(d);
          };
          l();
        }
        static _rules(e) {
          try {
            return Array.from(e.cssRules);
          } catch {
            return;
          }
        }
        _styleElementForContentMutation(e) {
          if (e.type !== "childList" && e.type !== "characterData") return;
          const i = (e.target.nodeType === Node.ELEMENT_NODE ? e.target : e.target.parentElement)?.closest("style");
          return i && this._isStyleElement(i) && i.ownerDocument === this._doc ? i : void 0;
        }
        _mutationAddsOrRemovesStyle(e) {
          return [...e.addedNodes, ...e.removedNodes].some(n => this._isStyleElement(n));
        }
        _isStyleElement(e) {
          const n = this._doc.defaultView?.HTMLStyleElement;
          return n !== void 0 && e instanceof n;
        }
        _refreshMirroredStyleElement(e) {
          const n = this._mirroredSheetByOwner.get(e);
          if (!n) return !1;
          try {
            return n.replaceSync(e.textContent ?? ""), !0;
          } catch {
            return !1;
          }
        }
        _readStyleSheet(e) {
          let n;
          try {
            n = e.cssRules;
          } catch {
            return;
          }
          const i = [];
          for (const r of Array.from(n)) {
            const s = r.cssText;
            s.startsWith("@import") || i.push(s);
          }
          return i.join(`
`);
        }
        _apply(e) {
          try {
            e.adoptedStyleSheets = this._sheets;
          } catch {}
        }
      }, sji._perDocument = new WeakMap(), sji._REBUILD_SLICE_BUDGET_MS = 8, sji._REBUILD_SLICE_IDLE_TIMEOUT_MS = 16, tb_ = sji