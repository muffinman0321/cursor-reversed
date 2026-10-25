function Cd(e, n, t, a, s, i) {
        switch (t) {
          case "children":
            if ("string" == typeof a) "body" === n || "textarea" === n && "" === a || Dn(e, a);else {
              if ("number" != typeof a && "bigint" != typeof a) return;
              "body" !== n && Dn(e, "" + a);
            }
            break;
          case "className":
            En(e, "class", a);
            break;
          case "tabIndex":
            En(e, "tabindex", a);
            break;
          case "dir":
          case "role":
          case "viewBox":
          case "width":
          case "height":
            En(e, t, a);
            break;
          case "style":
            return void Un(e, a, i);
          case "data":
            if ("object" !== n) {
              En(e, "data", a);
              break;
            }
          case "src":
          case "href":
            if ("" === a && ("a" !== n || "href" !== t)) {
              e.removeAttribute(t);
              break;
            }
            if (null == a || "function" == typeof a || "symbol" == typeof a || "boolean" == typeof a) {
              e.removeAttribute(t);
              break;
            }
            a = Zn(a), e.setAttribute(t, a);
            break;
          case "action":
          case "formAction":
            if ("function" == typeof a) {
              e.setAttribute(t, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
              break;
            }
            if ("function" == typeof i && ("formAction" === t ? ("input" !== n && Cd(e, n, "name", s.name, s, null), Cd(e, n, "formEncType", s.formEncType, s, null), Cd(e, n, "formMethod", s.formMethod, s, null), Cd(e, n, "formTarget", s.formTarget, s, null)) : (Cd(e, n, "encType", s.encType, s, null), Cd(e, n, "method", s.method, s, null), Cd(e, n, "target", s.target, s, null))), null == a || "symbol" == typeof a || "boolean" == typeof a) {
              e.removeAttribute(t);
              break;
            }
            a = Zn(a), e.setAttribute(t, a);
            break;
          case "onClick":
            return void (null != a && (e.onclick = Xn));
          case "onScroll":
            return void (null != a && dd("scroll", e));
          case "onScrollEnd":
            return void (null != a && dd("scrollend", e));
          case "dangerouslySetInnerHTML":
            if (null != a) {
              if ("object" != typeof a || !("__html" in a)) throw Error(r(61));
              if (null != (t = a.__html)) {
                if (null != s.children) throw Error(r(60));
                (null != i ? i.__html : void 0) !== t && (e.innerHTML = t);
              }
            }
            break;
          case "multiple":
            e.multiple = a && "function" != typeof a && "symbol" != typeof a;
            break;
          case "muted":
            e.muted = a && "function" != typeof a && "symbol" != typeof a;
            break;
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "defaultValue":
          case "defaultChecked":
          case "innerHTML":
          case "ref":
          case "autoFocus":
            break;
          case "xlinkHref":
            if (null == a || "function" == typeof a || "boolean" == typeof a || "symbol" == typeof a) {
              e.removeAttribute("xlink:href");
              break;
            }
            t = Zn(a), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", t);
            break;
          case "contentEditable":
          case "spellCheck":
          case "draggable":
          case "value":
          case "autoReverse":
          case "externalResourcesRequired":
          case "focusable":
          case "preserveAlpha":
            null != a && "function" != typeof a && "symbol" != typeof a ? e.setAttribute(t, a) : e.removeAttribute(t);
            break;
          case "inert":
          case "allowFullScreen":
          case "async":
          case "autoPlay":
          case "controls":
          case "credentialless":
          case "default":
          case "defer":
          case "disabled":
          case "disablePictureInPicture":
          case "disableRemotePlayback":
          case "formNoValidate":
          case "hidden":
          case "loop":
          case "noModule":
          case "noValidate":
          case "open":
          case "playsInline":
          case "readOnly":
          case "required":
          case "reversed":
          case "scoped":
          case "seamless":
          case "itemScope":
            a && "function" != typeof a && "symbol" != typeof a ? e.setAttribute(t, "") : e.removeAttribute(t);
            break;
          case "capture":
          case "download":
            !0 === a ? e.setAttribute(t, "") : !1 !== a && null != a && "function" != typeof a && "symbol" != typeof a ? e.setAttribute(t, a) : e.removeAttribute(t);
            break;
          case "cols":
          case "rows":
          case "size":
          case "span":
            null != a && "function" != typeof a && "symbol" != typeof a && !isNaN(a) && 1 <= a ? e.setAttribute(t, a) : e.removeAttribute(t);
            break;
          case "rowSpan":
          case "start":
            null == a || "function" == typeof a || "symbol" == typeof a || isNaN(a) ? e.removeAttribute(t) : e.setAttribute(t, a);
            break;
          case "popover":
            dd("beforetoggle", e), dd("toggle", e), Sn(e, "popover", a);
            break;
          case "xlinkActuate":
            An(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
          case "xlinkArcrole":
            An(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
          case "xlinkRole":
            An(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
          case "xlinkShow":
            An(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
          case "xlinkTitle":
            An(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
          case "xlinkType":
            An(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
          case "xmlBase":
            An(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
          case "xmlLang":
            An(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
          case "xmlSpace":
            An(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
          case "is":
            Sn(e, "is", a);
            break;
          case "innerText":
          case "textContent":
            return;
          default:
            if (2 < t.length && ("o" === t[0] || "O" === t[0]) && ("n" === t[1] || "N" === t[1])) return;
            Sn(e, t = Wn.get(t) || t, a);
        }
        jn = !0;
      }
      function Sd(e, n, t, a, s, i) {
        switch (t) {
          case "style":
            return void Un(e, a, i);
          case "dangerouslySetInnerHTML":
            if (null != a) {
              if ("object" != typeof a || !("__html" in a)) throw Error(r(61));
              if (null != (t = a.__html)) {
                if (null != s.children) throw Error(r(60));
                (null != i ? i.__html : void 0) !== t && (e.innerHTML = t);
              }
            }
            break;
          case "children":
            if ("string" == typeof a) Dn(e, a);else {
              if ("number" != typeof a && "bigint" != typeof a) return;
              Dn(e, "" + a);
            }
            break;
          case "onScroll":
            return void (null != a && dd("scroll", e));
          case "onScrollEnd":
            return void (null != a && dd("scrollend", e));
          case "onClick":
            return void (null != a && (e.onclick = Xn));
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "innerHTML":
          case "ref":
          case "innerText":
          case "textContent":
            return;
          default:
            return void (_n.hasOwnProperty(t) || ("o" !== t[0] || "n" !== t[1] || (s = t.endsWith("Capture"), i = t.slice(2, s ? t.length - 7 : void 0), "function" == typeof (n = null != (n = e[tn] || null) ? n[t] : null) && e.removeEventListener(i, n, s), "function" != typeof a) ? (jn = !0, t in e ? e[t] = a : !0 === a ? e.setAttribute(t, "") : Sn(e, t, a)) : ("function" != typeof n && null !== n && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(i, a, s))));
        }
        jn = !0;
      }
      function Ed(e, n, t) {
        switch (n) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "img":
            dd("error", e), dd("load", e);
            var a,
              s = !1,
              i = !1;
            for (a in t) if (t.hasOwnProperty(a)) {
              var o = t[a];
              if (null != o) switch (a) {
                case "src":
                  s = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, n));
                default:
                  Cd(e, n, a, o, t, null);
              }
            }
            return i && Cd(e, n, "srcSet", t.srcSet, t, null), void (s && Cd(e, n, "src", t.src, t, null));
          case "input":
            dd("invalid", e);
            var l = a = o = i = null,
              c = null,
              u = null;
            for (s in t) if (t.hasOwnProperty(s)) {
              var p = t[s];
              if (null != p) switch (s) {
                case "name":
                  i = p;
                  break;
                case "type":
                  o = p;
                  break;
                case "checked":
                  c = p;
                  break;
                case "defaultChecked":
                  u = p;
                  break;
                case "value":
                  a = p;
                  break;
                case "defaultValue":
                  l = p;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != p) throw Error(r(137, n));
                  break;
                default:
                  Cd(e, n, s, p, t, null);
              }
            }
            return void On(e, a, l, c, u, o, i, !1);
          case "select":
            for (i in dd("invalid", e), s = o = a = null, t) if (t.hasOwnProperty(i) && null != (l = t[i])) switch (i) {
              case "value":
                a = l;
                break;
              case "defaultValue":
                o = l;
                break;
              case "multiple":
                s = l;
              default:
                Cd(e, n, i, l, t, null);
            }
            return n = a, t = o, e.multiple = !!s, void (null != n ? qn(e, !!s, n, !1) : null != t && qn(e, !!s, t, !0));
          case "textarea":
            for (o in dd("invalid", e), a = i = s = null, t) if (t.hasOwnProperty(o) && null != (l = t[o])) switch (o) {
              case "value":
                s = l;
                break;
              case "defaultValue":
                i = l;
                break;
              case "children":
                a = l;
                break;
              case "dangerouslySetInnerHTML":
                if (null != l) throw Error(r(91));
                break;
              default:
                Cd(e, n, o, l, t, null);
            }
            return void Gn(e, s, i, a);
          case "option":
            for (c in t) if (t.hasOwnProperty(c) && null != (s = t[c])) if ("selected" === c) e.selected = s && "function" != typeof s && "symbol" != typeof s;else Cd(e, n, c, s, t, null);
            return;
          case "dialog":
            dd("beforetoggle", e), dd("toggle", e), dd("cancel", e), dd("close", e);
            break;
          case "iframe":
          case "object":
            dd("load", e);
            break;
          case "video":
          case "audio":
            for (s = 0; s < cd.length; s++) dd(cd[s], e);
            break;
          case "image":
            dd("error", e), dd("load", e);
            break;
          case "details":
            dd("toggle", e);
            break;
          case "embed":
          case "source":
          case "link":
            dd("error", e), dd("load", e);
          case "area":
          case "base":
          case "br":
          case "col":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "track":
          case "wbr":
          case "menuitem":
            for (u in t) if (t.hasOwnProperty(u) && null != (s = t[u])) switch (u) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, n));
              default:
                Cd(e, n, u, s, t, null);
            }
            return;
          default:
            if (Vn(n)) {
              for (p in t) t.hasOwnProperty(p) && void 0 !== (s = t[p]) && Sd(e, n, p, s, t, void 0);
              return;
            }
        }
        for (l in t) t.hasOwnProperty(l) && null != (s = t[l]) && Cd(e, n, l, s, t, null);
      }
      var Ad = {};
      function Nd(e) {
        switch (e) {
          case "css":
          case "script":
          case "font":
          case "img":
          case "image":
          case "input":
          case "link":
            return !0;
          default:
            return !1;
        }
      }
      var Td = null,
        Fd = null;
      function Rd(e) {
        return 9 === e.nodeType ? e : e.ownerDocument;
      }
      function Pd(e) {
        switch (e) {
          case "http://www.w3.org/2000/svg":
            return 1;
          case "http://www.w3.org/1998/Math/MathML":
            return 2;
          default:
            return 0;
        }
      }
      function Ld(e, n) {
        if (0 === e) switch (n) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
        return 1 === e && "foreignObject" === n ? 0 : e;
      }
      function Id(e, n, t, a) {
        return (t = Rd(t).createElement(e))[nn] = a, t[tn] = n, Ed(t, e, n), bn(t), t;
      }
      function Od(e, n) {
        return "textarea" === e || "noscript" === e || "string" == typeof n.children || "number" == typeof n.children || "bigint" == typeof n.children || "object" == typeof n.dangerouslySetInnerHTML && null !== n.dangerouslySetInnerHTML && null != n.dangerouslySetInnerHTML.__html;
      }
      var zd = null;
      var qd = "function" == typeof setTimeout ? setTimeout : void 0,
        Md = "function" == typeof clearTimeout ? clearTimeout : void 0,
        Gd = "function" == typeof Promise ? Promise : void 0,
        Dd = "function" == typeof requestAnimationFrame ? requestAnimationFrame : qd,
        Bd = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== Gd ? function (e) {
          return Gd.resolve(null).then(e).catch(Hd);
        } : qd;
      function Hd(e) {
        setTimeout((function () {
          throw e;
        }));
      }
      function Ud(e) {
        return "head" === e;
      }
      function Vd(e, n) {
        var t = n,
          a = 0;
        do {
          var r = t.nextSibling;
          if (e.removeChild(t), r && 8 === r.nodeType) if ("/$" === (t = r.data) || "/&" === t) {
            if (0 === a) return e.removeChild(r), void Bg(n);
            a--;
          } else if ("$" === t || "$?" === t || "$~" === t || "$!" === t || "&" === t) a++;else if ("html" === t) Fm(e.ownerDocument.documentElement);else if ("head" === t) {
            Fm(t = e.ownerDocument.head);
            for (var s = t.firstChild; s;) {
              var i = s.nextSibling,
                o = s.nodeName;
              s[cn] || "SCRIPT" === o || "STYLE" === o || "LINK" === o && "stylesheet" === s.rel.toLowerCase() || t.removeChild(s), s = i;
            }
          } else "body" === t && Fm(e.ownerDocument.body);
          t = r;
        } while (t);
        Bg(n);
      }
      function Wd(e, n) {
        var t = e;
        e = 0;
        do {
          var a = t.nextSibling;
          if (1 === t.nodeType ? n ? (t._stashedDisplay = t.style.display, t.style.display = "none") : (t.style.display = t._stashedDisplay || "", "" === t.getAttribute("style") && t.removeAttribute("style")) : 3 === t.nodeType && (n ? (t._stashedText = t.nodeValue, t.nodeValue = "") : t.nodeValue = t._stashedText || ""), a && 8 === a.nodeType) if ("/$" === (t = a.data)) {
            if (0 === e) break;
            e--;
          } else "$" !== t && "$?" !== t && "$~" !== t && "$!" !== t || e++;
          t = a;
        } while (t);
      }
      function Qd(e, n, t) {
        if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, null != t && (e.style.viewTransitionClass = t), "inline" === (t = getComputedStyle(e)).display) {
          if (1 === (n = e.getClientRects()).length) var a = 1;else for (var r = a = 0; r < n.length; r++) {
            var s = n[r];
            0 < s.width && 0 < s.height && a++;
          }
          1 === a && ((e = e.style).display = 1 === n.length ? "inline-block" : "block", e.marginTop = "-" + t.paddingTop, e.marginBottom = "-" + t.paddingBottom);
        }
      }
      function Zd(e, n) {
        e = e.style;
        var t = null != (n = n.style) ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
        e.viewTransitionName = null == t || "boolean" == typeof t ? "" : ("" + t).trim(), t = null != n ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = null == t || "boolean" == typeof t ? "" : ("" + t).trim(), "inline-block" === e.display && (null == n ? e.display = e.margin = "" : (t = n.display, e.display = null == t || "boolean" == typeof t ? "" : t, null != (t = n.margin) ? e.margin = t : (t = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = null == t || "boolean" == typeof t ? "" : t, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = null == n || "boolean" == typeof n ? "" : n)));
      }
      function Xd(e, n, t) {
        return t = t.ownerDocument.defaultView, {
          rect: e,
          abs: "absolute" === n.position || "fixed" === n.position,
          clip: "none" !== n.clipPath || "visible" !== n.overflow || "none" !== n.filter || "none" !== n.mask || "none" !== n.mask || "0px" !== n.borderRadius,
          view: 0 <= e.bottom && 0 <= e.right && e.top <= t.innerHeight && e.left <= t.innerWidth
        };
      }
      function Kd(e) {
        return Xd(e.getBoundingClientRect(), getComputedStyle(e), e);
      }
      function Yd(e) {
        var n = e.getBoundingClientRect();
        return Xd(n = new DOMRect(n.x + 2e4, n.y + 2e4, n.width, n.height), getComputedStyle(e), e);
      }
      function Jd(e) {
        this.addEventListener("load", e), this.addEventListener("error", e);
      }
      function em(e, n) {
        this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
      }
      function nm(e) {
        return {
          name: e,
          group: new em("group", e),
          imagePair: new em("image-pair", e),
          old: new em("old", e),
          new: new em("new", e)
        };
      }
      function tm(e) {
        this._fragmentFiber = e, this._observers = this._eventListeners = null;
      }
      function am(e, n, t, a) {
        return b(e).addEventListener(n, t, a), !1;
      }
      function rm(e, n, t, a) {
        return b(e).removeEventListener(n, t, a), !1;
      }
      function sm(e) {
        return null != e && "boolean" != typeof e && (!0 === e.once || e.signal instanceof AbortSignal) ? {
          capture: e.capture,
          passive: e.passive
        } : e;
      }
      function im(e) {
        return null == e ? "c=0" : "boolean" == typeof e ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
      }
      function om(e, n, t, a) {
        if (0 === e.length) return -1;
        a = im(a);
        for (var r = 0; r < e.length; r++) {
          var s = e[r];
          if (s.type === n && s.listener === t && im(s.optionsOrUseCapture) === a) return r;
        }
        return -1;
      }
      function lm(e, n) {
        return 6 !== e.tag && function (e, n) {
          function t() {
            a = !0;
          }
          if (e.ownerDocument.activeElement === e) return !0;
          var a = !1;
          try {
            e.ownerDocument.addEventListener("focus", t, !0), (e.focus || HTMLElement.prototype.focus).call(e, n);
          } finally {
            e.ownerDocument.removeEventListener("focus", t, !0);
          }
          return a;
        }(e = b(e), n);
      }
      function cm(e, n) {
        return n.push(e), !1;
      }
      function um(e, n) {
        return 6 !== e.tag && !((e = b(e)) !== n && !e.contains(n)) && (n.blur(), !0);
      }
      function pm(e, n) {
        return 6 === e.tag || (e = b(e), n.observe(e)), !1;
      }
      function dm(e, n) {
        return 6 === e.tag || (e = b(e), n.unobserve(e)), !1;
      }
      em.prototype.animate = function (e, n) {
        return (n = "number" == typeof n ? {
          duration: n
        } : $({}, n)).pseudoElement = this._selector, this._scope.animate(e, n);
      }, em.prototype.getAnimations = function () {
        for (var e = this._scope, n = this._selector, t = e.getAnimations({
            subtree: !0
          }), a = [], r = 0; r < t.length; r++) {
          var s = t[r].effect;
          null !== s && s.target === e && s.pseudoElement === n && a.push(t[r]);
        }
        return a;
      }, em.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }, tm.prototype.addEventListener = function (e, n, t) {
        var a = null,
          r = null;
        if (null == t || "boolean" == typeof t || null === (a = t.signal || null) || !a.aborted) {
          null === this._eventListeners && (this._eventListeners = []);
          var s = this._eventListeners;
          if (-1 === om(s, e, n, t)) {
            var i = this,
              o = n;
            null != t && "boolean" != typeof t && !0 === t.once && (o = function (a) {
              i.removeEventListener(e, n, t), "function" == typeof n ? n.call(this, a) : n.handleEvent(a);
            }), null !== a && (r = i.removeEventListener.bind(i, e, n, t), a.addEventListener("abort", r, {
              once: !0
            }), r = a.removeEventListener.bind(a, "abort", r)), a = sm(t), s.push({
              type: e,
              listener: n,
              optionsOrUseCapture: t,
              attachedListener: o,
              cleanup: r
            }), p(this._fragmentFiber.child, !1, am, e, o, a);
          }
          this._eventListeners = s;
        }
      }, tm.prototype.removeEventListener = function (e, n, t) {
        var a = this._eventListeners;
        if (null !== a && -1 !== (n = om(a, e, n, t))) {
          var r = a[n];
          t = r.attachedListener;
          var s = r.cleanup;
          r = sm(r.optionsOrUseCapture), p(this._fragmentFiber.child, !1, rm, e, t, r), a.splice(n, 1), null !== s && s();
        }
      }, tm.prototype.dispatchEvent = function (e) {
        var n = d(this._fragmentFiber);
        if (null === n) return !0;
        n = b(n);
        var t = this._eventListeners;
        if (null !== t && 0 < t.length || !e.bubbles) {
          var a = 9 === n.nodeType ? n.createComment("") : document.createTextNode("");
          if (t) for (var r = 0; r < t.length; r++) {
            var s = t[r];
            a.addEventListener(s.type, s.attachedListener, sm(s.optionsOrUseCapture));
          }
          if (n.appendChild(a), e = a.dispatchEvent(e), t) for (r = 0; r < t.length; r++) s = t[r], a.removeEventListener(s.type, s.attachedListener, sm(s.optionsOrUseCapture));
          return n.removeChild(a), e;
        }
        return n.dispatchEvent(e);
      }, tm.prototype.focus = function (e) {
        p(this._fragmentFiber.child, !0, lm, e, void 0, void 0);
      }, tm.prototype.focusLast = function (e) {
        var n = [];
        p(this._fragmentFiber.child, !0, cm, n, void 0, void 0);
        for (var t = n.length - 1; 0 <= t && !lm(n[t], e); t--);
      }, tm.prototype.blur = function () {
        var e = d(this._fragmentFiber);
        null !== e && null !== (e = Rd(e = b(e)).activeElement) && p(this._fragmentFiber.child, !1, um, e, void 0, void 0);
      }, tm.prototype.observeUsing = function (e) {
        null === this._observers && (this._observers = new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, pm, e, void 0, void 0);
      }, tm.prototype.unobserveUsing = function (e) {
        var n = this._observers;
        if (null !== n && n.has(e)) {
          n.delete(e), p(this._fragmentFiber.child, !1, dm, e, void 0, void 0);
          for (var t = n = 0; t < mm.length; t++) {
            var a = mm[t];
            a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : mm[n++] = a;
          }
          mm.length = n;
        }
      };
      var mm = [],
        gm = !1;
      function hm(e, n, t) {
        var a;
        mm.push({
          fragmentInstance: e,
          observer: n,
          instance: t
        }), gm || (gm = !0, a = function () {
          gm = !1;
          var e = mm;
          mm = [];
          for (var n = 0; n < e.length; n++) {
            var t = e[n];
            t.observer.unobserve(t.instance);
          }
        }, Dd((function () {
          Dd((function (e) {
            return a(e);
          }));
        })));
      }
      function bm(e, n) {
        if (6 === e.tag) {
          var t = (e = e.stateNode).ownerDocument.createRange();
          t.selectNodeContents(e), n.push.apply(n, t.getClientRects());
        } else e = b(e), n.push.apply(n, e.getClientRects());
        return !1;
      }
      function fm(e, n) {
        var t = e.ownerDocument.createRange();
        t.selectNodeContents(e), e = t.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
      }
      function ym(e, n) {
        return _m(e = b(e), n), !1;
      }
      function _m(e, n) {
        null == e.reactFragments && (e.reactFragments = new Set()), e.reactFragments.add(n);
      }
      function xm(e, n) {
        var t = n._eventListeners;
        if (null !== t) for (var a = 0; a < t.length; a++) {
          var r = t[a];
          e.addEventListener(r.type, r.attachedListener, sm(r.optionsOrUseCapture));
        }
        3 !== e.nodeType && (null !== (t = n._observers) && t.forEach((function (t) {
          for (var a = 0, r = 0; r < mm.length; r++) {
            var s = mm[r];
            s.fragmentInstance === n && s.observer === t && s.instance === e || (mm[a++] = s);
          }
          mm.length = a, t.observe(e);
        })), _m(e, n));
      }
      function km(e, n) {
        var t = n._eventListeners;
        if (null !== t) for (var a = 0; a < t.length; a++) {
          var r = t[a];
          e.removeEventListener(r.type, r.attachedListener, sm(r.optionsOrUseCapture));
        }
        3 !== e.nodeType && (null !== (t = n._observers) && t.forEach((function (t) {
          "string" == typeof t.rootMargin ? hm(n, t, e) : t.unobserve(e);
        })), null != e.reactFragments && e.reactFragments.delete(n));
      }
      function wm(e) {
        var n = e.firstChild;
        for (n && 10 === n.nodeType && (n = n.nextSibling); n;) {
          var t = n;
          switch (n = n.nextSibling, t.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
              wm(t), pn(t);
              continue;
            case "SCRIPT":
            case "STYLE":
              continue;
            case "LINK":
              if ("stylesheet" === t.rel.toLowerCase()) continue;
          }
          e.removeChild(t);
        }
      }
      function $m(e, n) {
        for (; 8 !== e.nodeType;) {
          if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !n) return null;
          if (null === (e = Cm(e.nextSibling))) return null;
        }
        return e;
      }
      function vm(e) {
        return "$?" === e.data || "$~" === e.data;
      }
      function jm(e) {
        return "$!" === e.data || "$?" === e.data && "loading" !== e.ownerDocument.readyState;
      }
      function Cm(e) {
        for (; null != e; e = e.nextSibling) {
          var n = e.nodeType;
          if (1 === n || 3 === n) break;
          if (8 === n) {
            if ("$" === (n = e.data) || "$!" === n || "$?" === n || "$~" === n || "&" === n || "F!" === n || "F" === n) break;
            if ("/$" === n || "/&" === n) return null;
          }
        }
        return e;
      }
      tm.prototype.getClientRects = function () {
        var e = [];
        return p(this._fragmentFiber.child, !1, bm, e, void 0, void 0), e;
      }, tm.prototype.getRootNode = function (e) {
        var n = d(this._fragmentFiber);
        return null === n ? this : b(n).getRootNode(e);
      }, tm.prototype.compareDocumentPosition = function (e) {
        var n = d(this._fragmentFiber);
        if (null === n) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var t = [];
        p(this._fragmentFiber.child, !1, cm, t, void 0, void 0);
        var a = b(n);
        if (0 === t.length) {
          if (t = a, m(this._fragmentFiber)) {
            e: {
              for (n = this._fragmentFiber.return; null !== n;) {
                if (4 === n.tag) {
                  n = n.stateNode.containerInfo;
                  break e;
                }
                if (3 === n.tag || 5 === n.tag || 27 === n.tag) break;
                n = n.return;
              }
              n = null;
            }
            null != n && (t = n);
          }
          n = this._fragmentFiber;
          var r = a = t.compareDocumentPosition(e);
          return t === e ? r = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (null === (t = g(n)[1]) ? r = Node.DOCUMENT_POSITION_PRECEDING : r = 0 === (e = b(t).compareDocumentPosition(e)) || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING), r | Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
        }
        n = b(t[0]), r = b(t[t.length - 1]);
        var s = m(this._fragmentFiber) ? n.parentElement : a;
        if (null == s) return Node.DOCUMENT_POSITION_DISCONNECTED;
        a = s.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        var i = n.compareDocumentPosition(e),
          o = r.compareDocumentPosition(e),
          l = i & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return o = a && s && i & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, (n = a && n === e || s && r === e || l || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && n === e || !s && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i) & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function (e, n, t, a, r) {
          var s = dn(r);
          if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
            if (t = !!s) e: {
              for (; null !== s;) {
                if (7 === s.tag && (s === n || s.alternate === n)) {
                  t = !0;
                  break e;
                }
                s = s.return;
              }
              t = !1;
            }
            return t;
          }
          if (e & Node.DOCUMENT_POSITION_CONTAINS) {
            if (null === s) return r === (s = r.ownerDocument) || r === s.documentElement || r === s.body;
            e: {
              for (s = n, n = d(n); null !== s;) {
                if (!(5 !== s.tag && 3 !== s.tag && 27 !== s.tag || s !== n && s.alternate !== n)) {
                  s = !0;
                  break e;
                }
                s = s.return;
              }
              s = !1;
            }
            return s;
          }
          return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!s) && !(n = s === t) && (null === (n = w(t, s, k)) ? n = !1 : (p(n, !0, _, s, t), s = f, f = null, n = null !== s)), n) : !!(e & Node.DOCUMENT_POSITION_FOLLOWING) && ((n = !!s) && !(n = s === a) && (null === (n = w(a, s, k)) ? n = !1 : (p(n, !0, x, s, a), s = f, y = f = null, n = null !== s)), n);
        }(n, this._fragmentFiber, t[0], t[t.length - 1], e) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }, tm.prototype.scrollIntoView = function (e) {
        if ("object" == typeof e) throw Error(r(566));
        var n = [];
        p(this._fragmentFiber.child, !1, cm, n, void 0, void 0);
        var t = !1 !== e;
        if (0 === n.length) {
          var a = g(this._fragmentFiber);
          if (null === (a = t ? a[1] || a[0] || d(this._fragmentFiber) : a[0] || a[1])) return;
          if (6 === a.tag) return void fm(e = b(a), t);
          if (9 !== (a = b(a)).nodeType) {
            if (11 === a.nodeType) return void (null !== (t = "host" in a ? a.host : null) && t.scrollIntoView(e));
            a.scrollIntoView(e);
          }
        }
        for (a = t ? n.length - 1 : 0; a !== (t ? -1 : n.length);) {
          var s = n[a];
          6 === s.tag ? fm(s = b(s), t) : b(s).scrollIntoView(e), a += t ? -1 : 1;
        }
      };
      var Sm = null;
      function Em(e) {
        e = e.nextSibling;
        for (var n = 0; e;) {
          if (8 === e.nodeType) {
            var t = e.data;
            if ("/$" === t || "/&" === t) {
              if (0 === n) return Cm(e.nextSibling);
              n--;
            } else "$" !== t && "$!" !== t && "$?" !== t && "$~" !== t && "&" !== t || n++;
          }
          e = e.nextSibling;
        }
        return null;
      }
      function Am(e) {
        e = e.previousSibling;
        for (var n = 0; e;) {
          if (8 === e.nodeType) {
            var t = e.data;
            if ("$" === t || "$!" === t || "$?" === t || "$~" === t || "&" === t) {
              if (0 === n) return e;
              n--;
            } else "/$" !== t && "/&" !== t || n++;
          }
          e = e.previousSibling;
        }
        return null;
      }
      function Nm(e, n, t) {
        switch (n = Rd(t), e) {
          case "html":
            if (!(e = n.documentElement)) throw Error(r(452));
            return e;
          case "head":
            if (!(e = n.head)) throw Error(r(453));
            return e;
          case "body":
            if (!(e = n.body)) throw Error(r(454));
            return e;
          default:
            throw Error(r(451));
        }
      }
      function Tm(e, n, t) {
        for (var a in t) {
          var r = t[a];
          t.hasOwnProperty(a) && null != r && Cd(e, n, a, null, Ad, r);
        }
        null != t.dangerouslySetInnerHTML && (e.textContent = ""), e.onclick === Xn && (e.onclick = null), pn(e);
      }
      function Fm(e) {
        for (var n = e.attributes; n.length;) e.removeAttributeNode(n[0]);
        pn(e);
      }
      var Rm = new Map(),
        Pm = new Set();
      function Lm(e) {
        if ("function" == typeof e.getRootNode) {
          var n = e.getRootNode();
          if (9 === n.nodeType || 11 === n.nodeType) return n;
        }
        return 9 === e.nodeType ? e : e.ownerDocument;
      }
      var Im = Q.d;