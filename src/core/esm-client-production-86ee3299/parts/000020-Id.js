function Id(l, t, u, a, e, n, f, c, i) {
        var h = t.nodeType === 9 ? t : t.ownerDocument;
        try {
          var g = h.startViewTransition({
            update: function () {
              var m = h.defaultView,
                o = m.navigation && m.navigation.transition,
                s = h.fonts.status;
              a();
              var O = [];
              if (s === "loaded" && (Wd(h), h.fonts.status === "loading" && O.push(h.fonts.ready)), s = O.length, l !== null) for (var U = l.suspenseyImages, y = 0, v = 0; v < U.length; v++) {
                var d = U[v];
                if (!d.complete) {
                  var z = d.getBoundingClientRect();
                  if (0 < z.bottom && 0 < z.right && z.top < m.innerHeight && z.left < m.innerWidth) {
                    if (y += Ay(d), y > Of) {
                      O.length = s;
                      break;
                    }
                    d = new Promise(Fd.bind(d)), O.push(d);
                  }
                }
              }
              if (0 < O.length) return m = Promise.race([Promise.all(O), new Promise(function (E) {
                return setTimeout(E, 500);
              })]).then(e, e), (o ? Promise.allSettled([o.finished, m]) : m).then(n, n);
              if (e(), o) return o.finished.then(n, n);
              n();
            },
            types: u
          });
          h.__reactViewTransition = g;
          var T = [];
          return g.ready.then(function () {
            for (var m = h.documentElement.getAnimations({
                subtree: !0
              }), o = 0; o < m.length; o++) {
              var s = m[o],
                O = s.effect,
                U = O.pseudoElement;
              if (U != null && U.startsWith("::view-transition")) {
                T.push(s), s = O.getKeyframes();
                for (var y = U = void 0, v = !0, d = 0; d < s.length; d++) {
                  var z = s[d],
                    E = z.width;
                  if (U === void 0) U = E;else if (U !== E) {
                    v = !1;
                    break;
                  }
                  if (E = z.height, y === void 0) y = E;else if (y !== E) {
                    v = !1;
                    break;
                  }
                  delete z.width, delete z.height, z.transform === "none" && delete z.transform;
                }
                v && U !== void 0 && y !== void 0 && (O.setKeyframes(s), v = getComputedStyle(O.target, O.pseudoElement), v.width !== U || v.height !== y) && (v = s[0], v.width = U, v.height = y, v = s[s.length - 1], v.width = U, v.height = y, O.setKeyframes(s));
              }
            }
            f();
          }, function (m) {
            h.__reactViewTransition === g && (h.__reactViewTransition = null);
            try {
              if (typeof m == "object" && m !== null) switch (m.name) {
                case "InvalidStateError":
                  (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null);
              }
              m !== null && i(m);
            } finally {
              a(), e(), f();
            }
          }), g.finished.finally(function () {
            for (var m = 0; m < T.length; m++) T[m].cancel();
            h.__reactViewTransition === g && (h.__reactViewTransition = null), c();
          }), g;
        } catch {
          return a(), e(), f(), null;
        }
      }
      function Fu(l, t) {
        this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
      }
      Fu.prototype.animate = function (l, t) {
        return t = typeof t == "number" ? {
          duration: t
        } : Z({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
      }, Fu.prototype.getAnimations = function () {
        for (var l = this._scope, t = this._selector, u = l.getAnimations({
            subtree: !0
          }), a = [], e = 0; e < u.length; e++) {
          var n = u[e].effect;
          n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
        }
        return a;
      }, Fu.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      };
      function ey(l) {
        return {
          name: l,
          group: new Fu("group", l),
          imagePair: new Fu("image-pair", l),
          old: new Fu("old", l),
          new: new Fu("new", l)
        };
      }
      function wl(l) {
        this._fragmentFiber = l, this._observers = this._eventListeners = null;
      }
      wl.prototype.addEventListener = function (l, t, u) {
        var a = null,
          e = null;
        if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
          this._eventListeners === null && (this._eventListeners = []);
          var n = this._eventListeners;
          if (fy(n, l, t, u) === -1) {
            var f = this,
              c = t;
            u != null && typeof u != "boolean" && u.once === !0 && (c = function (i) {
              f.removeEventListener(l, t, u), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
            }), a !== null && (e = f.removeEventListener.bind(f, l, t, u), a.addEventListener("abort", e, {
              once: !0
            }), e = a.removeEventListener.bind(a, "abort", e)), a = Ka(u), n.push({
              type: l,
              listener: t,
              optionsOrUseCapture: u,
              attachedListener: c,
              cleanup: e
            }), Q(this._fragmentFiber.child, !1, kd, l, c, a);
          }
          this._eventListeners = n;
        }
      };
      function kd(l, t, u, a) {
        return tl(l).addEventListener(t, u, a), !1;
      }
      wl.prototype.removeEventListener = function (l, t, u) {
        var a = this._eventListeners;
        if (a !== null && (t = fy(a, l, t, u), t !== -1)) {
          var e = a[t];
          u = e.attachedListener;
          var n = e.cleanup;
          e = Ka(e.optionsOrUseCapture), Q(this._fragmentFiber.child, !1, Pd, l, u, e), a.splice(t, 1), n !== null && n();
        }
      };
      function Pd(l, t, u, a) {
        return tl(l).removeEventListener(t, u, a), !1;
      }
      function Ka(l) {
        return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? {
          capture: l.capture,
          passive: l.passive
        } : l;
      }
      function ny(l) {
        return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
      }
      function fy(l, t, u, a) {
        if (l.length === 0) return -1;
        a = ny(a);
        for (var e = 0; e < l.length; e++) {
          var n = l[e];
          if (n.type === t && n.listener === u && ny(n.optionsOrUseCapture) === a) return e;
        }
        return -1;
      }
      wl.prototype.dispatchEvent = function (l) {
        var t = nt(this._fragmentFiber);
        if (t === null) return !0;
        t = tl(t);
        var u = this._eventListeners;
        if (u !== null && 0 < u.length || !l.bubbles) {
          var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
          if (u) for (var e = 0; e < u.length; e++) {
            var n = u[e];
            a.addEventListener(n.type, n.attachedListener, Ka(n.optionsOrUseCapture));
          }
          if (t.appendChild(a), l = a.dispatchEvent(l), u) for (e = 0; e < u.length; e++) n = u[e], a.removeEventListener(n.type, n.attachedListener, Ka(n.optionsOrUseCapture));
          return t.removeChild(a), l;
        }
        return t.dispatchEvent(l);
      }, wl.prototype.focus = function (l) {
        Q(this._fragmentFiber.child, !0, cy, l, void 0, void 0);
      };
      function cy(l, t) {
        return l.tag === 6 ? !1 : (l = tl(l), yo(l, t));
      }
      wl.prototype.focusLast = function (l) {
        var t = [];
        Q(this._fragmentFiber.child, !0, Ii, t, void 0, void 0);
        for (var u = t.length - 1; 0 <= u && !cy(t[u], l); u--);
      };
      function Ii(l, t) {
        return t.push(l), !1;
      }
      wl.prototype.blur = function () {
        var l = nt(this._fragmentFiber);
        l !== null && (l = tl(l), l = Ze(l).activeElement, l !== null && Q(this._fragmentFiber.child, !1, lo, l, void 0, void 0));
      };
      function lo(l, t) {
        return l.tag === 6 ? !1 : (l = tl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
      }
      wl.prototype.observeUsing = function (l) {
        this._observers === null && (this._observers = new Set()), this._observers.add(l), Q(this._fragmentFiber.child, !1, to, l, void 0, void 0);
      };
      function to(l, t) {
        return l.tag === 6 || (l = tl(l), t.observe(l)), !1;
      }
      wl.prototype.unobserveUsing = function (l) {
        var t = this._observers;
        if (t !== null && t.has(l)) {
          t.delete(l), Q(this._fragmentFiber.child, !1, uo, l, void 0, void 0);
          for (var u = t = 0; u < yt.length; u++) {
            var a = yt[u];
            a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : yt[t++] = a;
          }
          yt.length = t;
        }
      };
      function uo(l, t) {
        return l.tag === 6 || (l = tl(l), t.unobserve(l)), !1;
      }
      var yt = [],
        ki = !1;
      function ao(l, t, u) {
        yt.push({
          fragmentInstance: l,
          observer: t,
          instance: u
        }), ki || (ki = !0, ho(function () {
          ki = !1;
          var a = yt;
          yt = [];
          for (var e = 0; e < a.length; e++) {
            var n = a[e];
            n.observer.unobserve(n.instance);
          }
        }));
      }
      wl.prototype.getClientRects = function () {
        var l = [];
        return Q(this._fragmentFiber.child, !1, eo, l, void 0, void 0), l;
      };
      function eo(l, t) {
        if (l.tag === 6) {
          l = l.stateNode;
          var u = l.ownerDocument.createRange();
          u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
        } else l = tl(l), t.push.apply(t, l.getClientRects());
        return !1;
      }
      wl.prototype.getRootNode = function (l) {
        var t = nt(this._fragmentFiber);
        return t === null ? this : tl(t).getRootNode(l);
      }, wl.prototype.compareDocumentPosition = function (l) {
        var t = nt(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var u = [];
        Q(this._fragmentFiber.child, !1, Ii, u, void 0, void 0);
        var a = tl(t);
        if (u.length === 0) {
          if (u = a, wt(this._fragmentFiber)) {
            l: {
              for (t = this._fragmentFiber.return; t !== null;) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break l;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (u = t);
          }
          t = this._fragmentFiber;
          var e = a = u.compareDocumentPosition(l);
          return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = $t(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = tl(u).compareDocumentPosition(l), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
        }
        t = tl(u[0]), e = tl(u[u.length - 1]);
        var n = wt(this._fragmentFiber) ? t.parentElement : a;
        if (n == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        var f = t.compareDocumentPosition(l),
          c = e.compareDocumentPosition(l),
          i = f & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return c = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || i || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || no(t, this._fragmentFiber, u[0], u[u.length - 1], l) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      };
      function no(l, t, u, a, e) {
        var n = Hu(e);
        if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
          if (u = !!n) l: {
            for (; n !== null;) {
              if (n.tag === 7 && (n === t || n.alternate === t)) {
                u = !0;
                break l;
              }
              n = n.return;
            }
            u = !1;
          }
          return u;
        }
        if (l & Node.DOCUMENT_POSITION_CONTAINS) {
          if (n === null) return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
          l: {
            for (n = t, t = nt(t); n !== null;) {
              if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
                n = !0;
                break l;
              }
              n = n.return;
            }
            n = !1;
          }
          return n;
        }
        return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = Ut(u, n, Mt), t === null ? t = !1 : (Q(t, !0, Pu, n, u), n = Dt, Dt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Ut(a, n, Mt), t === null ? t = !1 : (Q(t, !0, Ia, n, a), n = Dt, ku = Dt = null, t = n !== null)), t) : !1;
      }
      function iy(l, t) {
        var u = l.ownerDocument.createRange();
        u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(window.scrollX + l.left, t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight);
      }
      wl.prototype.scrollIntoView = function (l) {
        if (typeof l == "object") throw Error(S(566));
        var t = [];
        Q(this._fragmentFiber.child, !1, Ii, t, void 0, void 0);
        var u = l !== !1;
        if (t.length === 0) {
          var a = $t(this._fragmentFiber);
          if (a = u ? a[1] || a[0] || nt(this._fragmentFiber) : a[0] || a[1], a === null) return;
          if (a.tag === 6) {
            l = tl(a), iy(l, u);
            return;
          }
          if (a = tl(a), a.nodeType !== 9) {
            if (a.nodeType === 11) {
              u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
              return;
            }
            a.scrollIntoView(l);
          }
        }
        for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length);) {
          var e = t[a];
          e.tag === 6 ? (e = tl(e), iy(e, u)) : tl(e).scrollIntoView(l), a += u ? -1 : 1;
        }
      };
      function fo(l, t) {
        return l = tl(l), vy(l, t), !1;
      }
      function vy(l, t) {
        l.reactFragments == null && (l.reactFragments = new Set()), l.reactFragments.add(t);
      }
      function my(l, t) {
        var u = t._eventListeners;
        if (u !== null) for (var a = 0; a < u.length; a++) {
          var e = u[a];
          l.addEventListener(e.type, e.attachedListener, Ka(e.optionsOrUseCapture));
        }
        l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function (n) {
          for (var f = 0, c = 0; c < yt.length; c++) {
            var i = yt[c];
            (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (yt[f++] = i);
          }
          yt.length = f, n.observe(l);
        }), vy(l, t));
      }
      function co(l, t) {
        var u = t._eventListeners;
        if (u !== null) for (var a = 0; a < u.length; a++) {
          var e = u[a];
          l.removeEventListener(e.type, e.attachedListener, Ka(e.optionsOrUseCapture));
        }
        l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function (n) {
          typeof n.rootMargin == "string" ? ao(t, n, l) : n.unobserve(l);
        }), l.reactFragments != null && l.reactFragments.delete(t));
      }
      function Pi(l) {
        var t = l.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
          var u = t;
          switch (t = t.nextSibling, u.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
              Pi(u), nn(u);
              continue;
            case "SCRIPT":
            case "STYLE":
              continue;
            case "LINK":
              if (u.rel.toLowerCase() === "stylesheet") continue;
          }
          l.removeChild(u);
        }
      }
      function io(l, t, u, a) {
        for (; l.nodeType === 1;) {
          var e = u;
          if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
            if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
          } else if (a) {
            if (!l[ne]) switch (t) {
              case "meta":
                if (!l.hasAttribute("itemprop")) break;
                return l;
              case "link":
                if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence")) break;
                if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title)) break;
                return l;
              case "style":
                if (l.hasAttribute("data-precedence")) break;
                return l;
              case "script":
                if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop")) break;
                return l;
              default:
                return l;
            }
          } else if (t === "input" && l.type === "hidden") {
            var n = e.name == null ? null : "" + e.name;
            if (e.type === "hidden" && l.getAttribute("name") === n) return l;
          } else return l;
          if (l = ut(l.nextSibling), l === null) break;
        }
        return null;
      }
      function vo(l, t, u) {
        if (t === "") return null;
        for (; l.nodeType !== 3;) if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = ut(l.nextSibling), l === null)) return null;
        return l;
      }
      function yy(l, t) {
        for (; l.nodeType !== 8;) if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = ut(l.nextSibling), l === null)) return null;
        return l;
      }
      function lv(l) {
        return l.data === "$?" || l.data === "$~";
      }
      function tv(l) {
        return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
      }
      function mo(l, t) {
        var u = l.ownerDocument;
        if (l.data === "$~") l._reactRetry = t;else if (l.data !== "$?" || u.readyState !== "loading") t();else {
          var a = function () {
            t(), u.removeEventListener("DOMContentLoaded", a);
          };
          u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
        }
      }
      function ut(l) {
        for (; l != null; l = l.nextSibling) {
          var t = l.nodeType;
          if (t === 1 || t === 3) break;
          if (t === 8) {
            if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
            if (t === "/$" || t === "/&") return null;
          }
        }
        return l;
      }
      var uv = null;
      function hy(l) {
        l = l.nextSibling;
        for (var t = 0; l;) {
          if (l.nodeType === 8) {
            var u = l.data;
            if (u === "/$" || u === "/&") {
              if (t === 0) return ut(l.nextSibling);
              t--;
            } else u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
          }
          l = l.nextSibling;
        }
        return null;
      }
      function dy(l) {
        l = l.previousSibling;
        for (var t = 0; l;) {
          if (l.nodeType === 8) {
            var u = l.data;
            if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
              if (t === 0) return l;
              t--;
            } else u !== "/$" && u !== "/&" || t++;
          }
          l = l.previousSibling;
        }
        return null;
      }
      function yo(l, t) {
        function u() {
          a = !0;
        }
        if (l.ownerDocument.activeElement === l) return !0;
        var a = !1;
        try {
          l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
        } finally {
          l.ownerDocument.removeEventListener("focus", u, !0);
        }
        return a;
      }
      function ho(l) {
        k1(function () {
          k1(function (t) {
            return l(t);
          });
        });
      }
      function oy(l, t, u) {
        switch (t = Ze(u), l) {
          case "html":
            if (l = t.documentElement, !l) throw Error(S(452));
            return l;
          case "head":
            if (l = t.head, !l) throw Error(S(453));
            return l;
          case "body":
            if (l = t.body, !l) throw Error(S(454));
            return l;
          default:
            throw Error(S(451));
        }
      }
      function gy(l, t, u) {
        for (var a in u) {
          var e = u[a];
          u.hasOwnProperty(a) && e != null && J(l, t, a, null, Vd, e);
        }
        u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === ot && (l.onclick = null), nn(l);
      }
      function av(l) {
        for (var t = l.attributes; t.length;) l.removeAttributeNode(t[0]);
        nn(l);
      }
      var at = new Map(),
        Sy = new Set();
      function Ve(l) {
        if (typeof l.getRootNode == "function") {
          var t = l.getRootNode();
          if (t.nodeType === 9 || t.nodeType === 11) return t;
        }
        return l.nodeType === 9 ? l : l.ownerDocument;
      }
      var Jt = X.d;
      X.d = {
        f: oo,
        r: go,
        D: So,
        C: zo,
        L: To,
        m: so,
        X: Eo,
        S: bo,
        M: Oo
      };
      function oo() {
        var l = Jt.f(),
          t = yf();
        return l || t;
      }
      function go(l) {
        var t = fa(l);
        t !== null && t.tag === 5 && t.type === "form" ? gm(t) : Jt.r(l);
      }
      var xa = typeof document > "u" ? null : document;
      function zy(l, t, u) {
        var a = xa;
        if (a && typeof t == "string" && t) {
          var e = Wl(t);
          e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Sy.has(e) || (Sy.add(e), l = {
            rel: l,
            crossOrigin: u,
            href: t
          }, a.querySelector(e) === null && (t = a.createElement("link"), El(t, "link", l), yl(t), a.head.appendChild(t)));
        }
      }
      function So(l) {
        Jt.D(l), zy("dns-prefetch", l, null);
      }
      function zo(l, t) {
        Jt.C(l, t), zy("preconnect", l, t);
      }
      function To(l, t, u) {
        Jt.L(l, t, u);
        var a = xa;
        if (a && l && t) {
          var e = 'link[rel="preload"][as="' + Wl(t) + '"]';
          t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + Wl(u.imageSrcSet) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + Wl(u.imageSizes) + '"]')) : e += '[href="' + Wl(l) + '"]';
          var n = e;
          switch (t) {
            case "style":
              n = La(l);
              break;
            case "script":
              n = Ja(l);
          }
          if (!(at.has(n) || (l = Z({
            rel: "preload",
            href: t === "image" && u && u.imageSrcSet ? void 0 : l,
            as: t
          }, u), at.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Ke(n)) || t === "script" && a.querySelector(xe(n))))) {
            var f = a.createElement("link");
            El(f, "link", l), t === "style" && (f[en] = !0, f.onload = f.onerror = function () {
              Uv(f);
            }), yl(f), a.head.appendChild(f);
          }
        }
      }
      function so(l, t) {
        Jt.m(l, t);
        var u = xa;
        if (u && l) {
          var a = t && typeof t.as == "string" ? t.as : "script",
            e = 'link[rel="modulepreload"][as="' + Wl(a) + '"][href="' + Wl(l) + '"]',
            n = e;
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              n = Ja(l);
          }
          if (!at.has(n) && (l = Z({
            rel: "modulepreload",
            href: l
          }, t), at.set(n, l), u.querySelector(e) === null)) {
            switch (a) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (u.querySelector(xe(n))) return;
            }
            a = u.createElement("link"), El(a, "link", l), yl(a), u.head.appendChild(a);
          }
        }
      }
      function bo(l, t, u) {
        Jt.S(l, t, u);
        var a = xa;
        if (a && l) {
          var e = ca(a).hoistableStyles,
            n = La(l);
          t = t || "default";
          var f = e.get(n);
          if (!f) {
            var c = {
              loading: 0,
              preload: null
            };
            if (f = a.querySelector(Ke(n))) c.loading = 5;else {
              l = Z({
                rel: "stylesheet",
                href: l,
                "data-precedence": t
              }, u), (u = at.get(n)) && ev(l, u);
              var i = f = a.createElement("link");
              yl(i), El(i, "link", l), i._p = new Promise(function (h, g) {
                i.onload = h, i.onerror = g;
              }), i.addEventListener("load", function () {
                c.loading |= 1;
              }), i.addEventListener("error", function () {
                c.loading |= 2;
              }), c.loading |= 4, bf(f, t, a);
            }
            f = {
              type: "stylesheet",
              instance: f,
              count: 1,
              state: c
            }, e.set(n, f);
          }
        }
      }
      function Eo(l, t) {
        Jt.X(l, t);
        var u = xa;
        if (u && l) {
          var a = ca(u).hoistableScripts,
            e = Ja(l),
            n = a.get(e);
          n || (n = u.querySelector(xe(e)), n || (l = Z({
            src: l,
            async: !0
          }, t), (t = at.get(e)) && nv(l, t), n = u.createElement("script"), yl(n), El(n, "link", l), u.head.appendChild(n)), n = {
            type: "script",
            instance: n,
            count: 1,
            state: null
          }, a.set(e, n));
        }
      }
      function Oo(l, t) {
        Jt.M(l, t);
        var u = xa;
        if (u && l) {
          var a = ca(u).hoistableScripts,
            e = Ja(l),
            n = a.get(e);
          n || (n = u.querySelector(xe(e)), n || (l = Z({
            src: l,
            async: !0,
            type: "module"
          }, t), (t = at.get(e)) && nv(l, t), n = u.createElement("script"), yl(n), El(n, "link", l), u.head.appendChild(n)), n = {
            type: "script",
            instance: n,
            count: 1,
            state: null
          }, a.set(e, n));
        }
      }
      function Ty(l, t, u, a) {
        var e = (e = It.current) ? Ve(e) : null;
        if (!e) throw Error(S(446));
        switch (l) {
          case "meta":
          case "title":
            return null;
          case "style":
            return typeof u.precedence == "string" && typeof u.href == "string" ? (u = La(u.href), t = ca(e).hoistableStyles, a = t.get(u), a || (a = {
              type: "style",
              instance: null,
              count: 0,
              state: null
            }, t.set(u, a)), a) : {
              type: "void",
              instance: null,
              count: 0,
              state: null
            };
          case "link":
            if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
              l = La(u.href);
              var n = ca(e).hoistableStyles,
                f = n.get(l);
              if (f || (e = e.ownerDocument || e, f = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: {
                  loading: 0,
                  preload: null
                }
              }, n.set(l, f), (n = e.querySelector(Ke(l))) ? n._p || (f.instance = n, f.state.loading = 5) : (n = at.get(l), n || (n = {
                rel: "preload",
                as: "style",
                href: u.href,
                crossOrigin: u.crossOrigin,
                integrity: u.integrity,
                media: u.media,
                hrefLang: u.hrefLang,
                referrerPolicy: u.referrerPolicy
              }, at.set(l, n)), No(e, l, n, f.state))), t && a === null) throw Error(S(528, ""));
              return f;
            }
            if (t && a !== null) throw Error(S(529, ""));
            return null;
          case "script":
            return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = Ja(u), t = ca(e).hoistableScripts, a = t.get(u), a || (a = {
              type: "script",
              instance: null,
              count: 0,
              state: null
            }, t.set(u, a)), a) : {
              type: "void",
              instance: null,
              count: 0,
              state: null
            };
          default:
            throw Error(S(444, l));
        }
      }
      function La(l) {
        return 'href="' + Wl(l) + '"';
      }
      function Ke(l) {
        return 'link[rel="stylesheet"][' + l + "]";
      }
      function sy(l) {
        return Z({}, l, {
          "data-precedence": l.precedence,
          precedence: null
        });
      }
      function No(l, t, u, a) {
        if (t = l.querySelector('link[rel="preload"][as="style"][' + t + "]")) {
          if (t[en] !== !0) {
            a.loading = 1;
            return;
          }
        } else t = l.createElement("link"), t[en] = !0, t.onload = t.onerror = Uv.bind(null, t), El(t, "link", u), yl(t), l.head.appendChild(t);
        a.preload = t, t.addEventListener("load", function () {
          return a.loading |= 1;
        }), t.addEventListener("error", function () {
          return a.loading |= 2;
        });
      }
      function Ja(l) {
        return '[src="' + Wl(l) + '"]';
      }
      function xe(l) {
        return "script[async]" + l;
      }
      function by(l, t, u) {
        if (t.count++, t.instance === null) switch (t.type) {
          case "style":
            var a = l.querySelector('style[data-href~="' + Wl(u.href) + '"]');
            if (a) return t.instance = a, yl(a), a;
            var e = Z({}, u, {
              "data-href": u.href,
              "data-precedence": u.precedence,
              href: null,
              precedence: null
            });
            return a = (l.ownerDocument || l).createElement("style"), yl(a), El(a, "style", e), bf(a, u.precedence, l), t.instance = a;
          case "stylesheet":
            e = La(u.href);
            var n = l.querySelector(Ke(e));
            if (n) return t.state.loading |= 4, t.instance = n, yl(n), n;
            a = sy(u), (e = at.get(e)) && ev(a, e), n = (l.ownerDocument || l).createElement("link"), yl(n);
            var f = n;
            return f._p = new Promise(function (c, i) {
              f.onload = c, f.onerror = i;
            }), El(n, "link", a), t.state.loading |= 4, bf(n, u.precedence, l), t.instance = n;
          case "script":
            return n = Ja(u.src), (e = l.querySelector(xe(n))) ? (t.instance = e, yl(e), e) : (a = u, (e = at.get(n)) && (a = Z({}, u), nv(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), yl(e), El(e, "link", a), l.head.appendChild(e), t.instance = e);
          case "void":
            return null;
          default:
            throw Error(S(443, t.type));
        } else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, bf(a, u.precedence, l));
        return t.instance;
      }
      function bf(l, t, u) {
        for (var a = u.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
          var c = a[f];
          if (c.dataset.precedence === t) n = c;else if (n !== e) break;
        }
        n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
      }
      function ev(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
      }
      function nv(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
      }
      var Ef = null;
      function Ey(l, t, u) {
        if (Ef === null) {
          var a = new Map(),
            e = Ef = new Map();
          e.set(u, a);
        } else e = Ef, a = e.get(u), a || (a = new Map(), e.set(u, a));
        if (a.has(l)) return a;
        for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
          var n = u[e];
          if (!(n[ne] || n[Sl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
            var f = n.getAttribute(t) || "";
            f = l + f;
            var c = a.get(f);
            c ? c.push(n) : a.set(f, [n]);
          }
        }
        return a;
      }
      function fv(l, t, u) {
        l = l.ownerDocument || l, l.head.insertBefore(u, t === "title" ? l.querySelector("head > title") : null);
      }
      function Ao(l, t, u) {
        if (u === 1 || t.itemProp != null) return !1;
        switch (l) {
          case "meta":
          case "title":
            return !0;
          case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
            return !0;
          case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
            switch (t.rel) {
              case "stylesheet":
                return l = t.disabled, typeof t.precedence == "string" && l == null;
              default:
                return !0;
            }
          case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
        }
        return !1;
      }
      function Oy(l, t) {
        return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
      }
      function Ny(l) {
        return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
      }
      function Ay(l) {
        return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
      }
      function _y(l, t) {
        typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Ay(t), l.suspenseyImages.push(t)), l = Mo.bind(l), t.decode().then(l, l));
      }