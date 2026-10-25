function xi(l, t, u, a, e) {
        var n = a;
        if ((t & 1) === 0 && (t & 2) === 0 && a !== null) l: for (;;) {
          if (a === null) return;
          var f = a.tag;
          if (f === 3 || f === 4) {
            var c = a.stateNode.containerInfo;
            if (c === e) break;
            if (f === 4) for (f = a.return; f !== null;) {
              var i = f.tag;
              if ((i === 3 || i === 4) && f.stateNode.containerInfo === e) return;
              f = f.return;
            }
            for (; c !== null;) {
              if (f = Hu(c), f === null) return;
              if (i = f.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                a = n = f;
                continue l;
              }
              c = c.parentNode;
            }
          }
          a = a.return;
        }
        Kv(function () {
          var h = n,
            g = Ff(u),
            T = [];
          l: {
            var m = g0.get(l);
            if (m !== void 0) {
              var o = dn,
                s = l;
              switch (l) {
                case "keypress":
                  if (yn(u) === 0) break l;
                case "keydown":
                case "keyup":
                  o = Nh;
                  break;
                case "focusin":
                  s = "focus", o = uc;
                  break;
                case "focusout":
                  s = "blur", o = uc;
                  break;
                case "beforeblur":
                case "afterblur":
                  o = uc;
                  break;
                case "click":
                  if (u.button === 2) break l;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  o = Jv;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  o = yh;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  o = Uh;
                  break;
                case y0:
                case h0:
                case d0:
                  o = oh;
                  break;
                case o0:
                  o = Ch;
                  break;
                case "scroll":
                case "scrollend":
                  o = vh;
                  break;
                case "wheel":
                  o = Bh;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  o = Sh;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  o = wv;
                  break;
                case "submit":
                  o = Dh;
                  break;
                case "toggle":
                case "beforetoggle":
                  o = qh;
              }
              var O = (t & 4) !== 0,
                U = !O && (l === "scroll" || l === "scrollend"),
                y = O ? m !== null ? m + "Capture" : null : m;
              O = [];
              for (var v = h, d; v !== null;) {
                var z = v;
                if (d = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || d === null || y === null || (z = ce(v, y), z != null && O.push(je(v, z, d))), U) break;
                v = v.return;
              }
              0 < O.length && (m = new o(m, s, null, u, g), T.push({
                event: m,
                listeners: O
              }));
            }
          }
          if ((t & 7) === 0) {
            l: {
              if (o = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", o && u !== Wf && (s = u.relatedTarget || u.fromElement) && (Hu(s) || s[na])) break l;
              (m || o) && (s = g.window === g ? g : (o = g.ownerDocument) ? o.defaultView || o.parentWindow : window, m ? (o = u.relatedTarget || u.toElement, m = h, o = o ? Hu(o) : null, o !== null && (U = _t(o), O = o.tag, o !== U || O !== 5 && O !== 27 && O !== 6) && (o = null)) : (m = null, o = h), m !== o && (O = Jv, z = "onMouseLeave", y = "onMouseEnter", v = "mouse", (l === "pointerout" || l === "pointerover") && (O = wv, z = "onPointerLeave", y = "onPointerEnter", v = "pointer"), U = m == null ? s : fe(m), d = o == null ? s : fe(o), s = new O(z, v + "leave", m, u, g), s.target = U, s.relatedTarget = d, z = null, Hu(g) === h && (O = new O(y, v + "enter", o, u, g), O.target = d, O.relatedTarget = U, z = O), U = z, O = m && o ? Ut(m, o, Xd) : null, m !== null && L1(T, s, m, O, !1), o !== null && U !== null && L1(T, U, o, O, !0)));
            }
            l: {
              if (m = h ? fe(h) : window, o = m.nodeName && m.nodeName.toLowerCase(), o === "select" || o === "input" && m.type === "file") var E = t0;else if (Pv(m)) {
                if (u0) E = Lh;else {
                  E = Kh;
                  var q = Vh;
                }
              } else o = m.nodeName, !o || o.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? h && $f(h.elementType) && (E = t0) : E = xh;
              if (E && (E = E(l, h))) {
                l0(T, E, u, g);
                break l;
              }
              q && q(l, m, h);
            }
            switch (q = h ? fe(h) : window, l) {
              case "focusin":
                (Pv(q) || q.contentEditable === "true") && (ga = q, vc = h, oe = null);
                break;
              case "focusout":
                oe = vc = ga = null;
                break;
              case "mousedown":
                mc = !0;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                mc = !1, v0(T, u, g);
                break;
              case "selectionchange":
                if (ph) break;
              case "keydown":
              case "keyup":
                v0(T, u, g);
            }
            var N;
            if (ec) l: {
              switch (l) {
                case "compositionstart":
                  var A = "onCompositionStart";
                  break l;
                case "compositionend":
                  A = "onCompositionEnd";
                  break l;
                case "compositionupdate":
                  A = "onCompositionUpdate";
                  break l;
              }
              A = void 0;
            } else oa ? Iv(l, u) && (A = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (A = "onCompositionStart");
            A && ($v && u.locale !== "ko" && (oa || A !== "onCompositionStart" ? A === "onCompositionEnd" && oa && (N = xv()) : (lu = g, Pf = "value" in lu ? lu.value : lu.textContent, oa = !0)), q = sf(h, A), 0 < q.length && (A = new pv(A, l, null, u, g), T.push({
              event: A,
              listeners: q
            }), N ? A.data = N : (N = kv(u), N !== null && (A.data = N)))), (N = Gh ? Qh(l, u) : Xh(l, u)) && (A = sf(h, "onBeforeInput"), 0 < A.length && (q = new pv("onBeforeInput", "beforeinput", null, u, g), T.push({
              event: q,
              listeners: A
            }), q.data = N)), Gd(T, l, h, u, g);
          }
          K1(T, t);
        });
      }
      function je(l, t, u) {
        return {
          instance: l,
          listener: t,
          currentTarget: u
        };
      }
      function sf(l, t) {
        for (var u = t + "Capture", a = []; l !== null;) {
          var e = l,
            n = e.stateNode;
          if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = ce(l, u), e != null && a.unshift(je(l, e, n)), e = ce(l, t), e != null && a.push(je(l, e, n))), l.tag === 3) return a;
          l = l.return;
        }
        return [];
      }
      function Xd(l) {
        if (l === null) return null;
        do l = l.return; while (l && l.tag !== 5 && l.tag !== 27);
        return l || null;
      }
      function L1(l, t, u, a, e) {
        for (var n = t._reactName, f = []; u !== null && u !== a;) {
          var c = u,
            i = c.alternate,
            h = c.stateNode;
          if (c = c.tag, i !== null && i === a) break;
          c !== 5 && c !== 26 && c !== 27 || h === null || (i = h, e ? (h = ce(u, n), h != null && f.unshift(je(u, h, i))) : e || (h = ce(u, n), h != null && f.push(je(u, h, i)))), u = u.return;
        }
        f.length !== 0 && l.push({
          event: t,
          listeners: f
        });
      }
      var jd = /\r\n?/g,
        Zd = /\u0000|\uFFFD/g;
      function J1(l) {
        return (typeof l == "string" ? l : "" + l).replace(jd, `
`).replace(Zd, "");
      }
      function p1(l, t) {
        return t = J1(t), J1(l) === t;
      }
      function J(l, t, u, a, e, n) {
        switch (u) {
          case "children":
            if (typeof a == "string") t === "body" || t === "textarea" && a === "" || ma(l, a);else if (typeof a == "number" || typeof a == "bigint") t !== "body" && ma(l, "" + a);else return;
            break;
          case "className":
            cn(l, "class", a);
            break;
          case "tabIndex":
            cn(l, "tabindex", a);
            break;
          case "dir":
          case "role":
          case "viewBox":
          case "width":
          case "height":
            cn(l, u, a);
            break;
          case "style":
            Zv(l, a, n);
            return;
          case "data":
            if (t !== "object") {
              cn(l, "data", a);
              break;
            }
          case "src":
          case "href":
            if (a === "" && (t !== "a" || u !== "href")) {
              l.removeAttribute(u);
              break;
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
              l.removeAttribute(u);
              break;
            }
            a = vn(a), l.setAttribute(u, a);
            break;
          case "action":
          case "formAction":
            if (typeof a == "function") {
              l.setAttribute(u, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
              break;
            } else typeof n == "function" && (u === "formAction" ? (t !== "input" && J(l, t, "name", e.name, e, null), J(l, t, "formEncType", e.formEncType, e, null), J(l, t, "formMethod", e.formMethod, e, null), J(l, t, "formTarget", e.formTarget, e, null)) : (J(l, t, "encType", e.encType, e, null), J(l, t, "method", e.method, e, null), J(l, t, "target", e.target, e, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
              l.removeAttribute(u);
              break;
            }
            a = vn(a), l.setAttribute(u, a);
            break;
          case "onClick":
            a != null && (l.onclick = ot);
            return;
          case "onScroll":
            a != null && B("scroll", l);
            return;
          case "onScrollEnd":
            a != null && B("scrollend", l);
            return;
          case "dangerouslySetInnerHTML":
            if (a != null) {
              if (typeof a != "object" || !("__html" in a)) throw Error(S(61));
              if (u = a.__html, u != null) {
                if (e.children != null) throw Error(S(60));
                n?.__html !== u && (l.innerHTML = u);
              }
            }
            break;
          case "multiple":
            l.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
          case "muted":
            l.muted = a && typeof a != "function" && typeof a != "symbol";
            break;
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "defaultValue":
          case "defaultChecked":
          case "innerHTML":
          case "ref":
            break;
          case "autoFocus":
            break;
          case "xlinkHref":
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
              l.removeAttribute("xlink:href");
              break;
            }
            u = vn(a), l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", u);
            break;
          case "contentEditable":
          case "spellCheck":
          case "draggable":
          case "value":
          case "autoReverse":
          case "externalResourcesRequired":
          case "focusable":
          case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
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
            a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
            break;
          case "capture":
          case "download":
            a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
            break;
          case "cols":
          case "rows":
          case "size":
          case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
            break;
          case "rowSpan":
          case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
            break;
          case "popover":
            B("beforetoggle", l), B("toggle", l), fn(l, "popover", a);
            break;
          case "xlinkActuate":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
          case "xlinkArcrole":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
          case "xlinkRole":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
          case "xlinkShow":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
          case "xlinkTitle":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
          case "xlinkType":
            Bt(l, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
          case "xmlBase":
            Bt(l, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
          case "xmlLang":
            Bt(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
          case "xmlSpace":
            Bt(l, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
          case "is":
            fn(l, "is", a);
            break;
          case "innerText":
          case "textContent":
            return;
          default:
            if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N") u = ch.get(u) || u, fn(l, u, a);else return;
        }
        G = !0;
      }
      function Li(l, t, u, a, e, n) {
        switch (u) {
          case "style":
            Zv(l, a, n);
            return;
          case "dangerouslySetInnerHTML":
            if (a != null) {
              if (typeof a != "object" || !("__html" in a)) throw Error(S(61));
              if (u = a.__html, u != null) {
                if (e.children != null) throw Error(S(60));
                n?.__html !== u && (l.innerHTML = u);
              }
            }
            break;
          case "children":
            if (typeof a == "string") ma(l, a);else if (typeof a == "number" || typeof a == "bigint") ma(l, "" + a);else return;
            break;
          case "onScroll":
            a != null && B("scroll", l);
            return;
          case "onScrollEnd":
            a != null && B("scrollend", l);
            return;
          case "onClick":
            a != null && (l.onclick = ot);
            return;
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "innerHTML":
          case "ref":
            return;
          case "innerText":
          case "textContent":
            return;
          default:
            if (!Cv.hasOwnProperty(u)) l: {
              if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[Hl] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
                typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
                break l;
              }
              G = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : fn(l, u, a);
            }
            return;
        }
        G = !0;
      }
      function El(l, t, u) {
        switch (t) {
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
            B("error", l), B("load", l);
            var a = !1,
              e = !1,
              n;
            for (n in u) if (u.hasOwnProperty(n)) {
              var f = u[n];
              if (f != null) switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(S(137, t));
                default:
                  J(l, t, n, f, u, null);
              }
            }
            e && J(l, t, "srcSet", u.srcSet, u, null), a && J(l, t, "src", u.src, u, null);
            return;
          case "input":
            B("invalid", l);
            var c = n = f = e = null,
              i = null,
              h = null;
            for (a in u) if (u.hasOwnProperty(a)) {
              var g = u[a];
              if (g != null) switch (a) {
                case "name":
                  e = g;
                  break;
                case "type":
                  f = g;
                  break;
                case "checked":
                  i = g;
                  break;
                case "defaultChecked":
                  h = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(S(137, t));
                  break;
                default:
                  J(l, t, a, g, u, null);
              }
            }
            Gv(l, n, c, i, h, f, e, !1);
            return;
          case "select":
            B("invalid", l), a = f = n = null;
            for (e in u) if (u.hasOwnProperty(e) && (c = u[e], c != null)) switch (e) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                f = c;
                break;
              case "multiple":
                a = c;
              default:
                J(l, t, e, c, u, null);
            }
            t = n, u = f, l.multiple = !!a, t != null ? va(l, !!a, t, !1) : u != null && va(l, !!a, u, !0);
            return;
          case "textarea":
            B("invalid", l), n = e = a = null;
            for (f in u) if (u.hasOwnProperty(f) && (c = u[f], c != null)) switch (f) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                e = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(S(91));
                break;
              default:
                J(l, t, f, c, u, null);
            }
            Xv(l, a, e, n);
            return;
          case "option":
            for (i in u) if (u.hasOwnProperty(i) && (a = u[i], a != null)) switch (i) {
              case "selected":
                l.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                J(l, t, i, a, u, null);
            }
            return;
          case "dialog":
            B("beforetoggle", l), B("toggle", l), B("cancel", l), B("close", l);
            break;
          case "iframe":
          case "object":
            B("load", l);
            break;
          case "video":
          case "audio":
            for (a = 0; a < Xe.length; a++) B(Xe[a], l);
            break;
          case "image":
            B("error", l), B("load", l);
            break;
          case "details":
            B("toggle", l);
            break;
          case "embed":
          case "source":
          case "link":
            B("error", l), B("load", l);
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
            for (h in u) if (u.hasOwnProperty(h) && (a = u[h], a != null)) switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(S(137, t));
              default:
                J(l, t, h, a, u, null);
            }
            return;
          default:
            if ($f(t)) {
              for (g in u) u.hasOwnProperty(g) && (a = u[g], a !== void 0 && Li(l, t, g, a, u, void 0));
              return;
            }
        }
        for (c in u) u.hasOwnProperty(c) && (a = u[c], a != null && J(l, t, c, a, u, null));
      }
      var Vd = {};
      function Kd(l, t, u, a) {
        switch (t) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "input":
            var e = null,
              n = null,
              f = null,
              c = null,
              i = null,
              h = null,
              g = null;
            for (o in u) {
              var T = u[o];
              if (u.hasOwnProperty(o) && T != null) switch (o) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  i = T;
                default:
                  a.hasOwnProperty(o) || J(l, t, o, null, a, T);
              }
            }
            for (var m in a) {
              var o = a[m];
              if (T = u[m], a.hasOwnProperty(m) && (o != null || T != null)) switch (m) {
                case "type":
                  o !== T && (G = !0), n = o;
                  break;
                case "name":
                  o !== T && (G = !0), e = o;
                  break;
                case "checked":
                  o !== T && (G = !0), h = o;
                  break;
                case "defaultChecked":
                  o !== T && (G = !0), g = o;
                  break;
                case "value":
                  o !== T && (G = !0), f = o;
                  break;
                case "defaultValue":
                  o !== T && (G = !0), c = o;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(S(137, t));
                  break;
                default:
                  o !== T && J(l, t, m, o, a, T);
              }
            }
            pf(l, f, c, i, h, g, n, e);
            return;
          case "select":
            o = f = c = m = null;
            for (n in u) if (i = u[n], u.hasOwnProperty(n) && i != null) switch (n) {
              case "value":
                break;
              case "multiple":
                o = i;
              default:
                a.hasOwnProperty(n) || J(l, t, n, null, a, i);
            }
            for (e in a) if (n = a[e], i = u[e], a.hasOwnProperty(e) && (n != null || i != null)) switch (e) {
              case "value":
                n !== i && (G = !0), m = n;
                break;
              case "defaultValue":
                n !== i && (G = !0), c = n;
                break;
              case "multiple":
                n !== i && (G = !0), f = n;
              default:
                n !== i && J(l, t, e, n, a, i);
            }
            t = c, u = f, a = o, m != null ? va(l, !!u, m, !1) : !!a != !!u && (t != null ? va(l, !!u, t, !0) : va(l, !!u, u ? [] : "", !1));
            return;
          case "textarea":
            o = m = null;
            for (c in u) if (e = u[c], u.hasOwnProperty(c) && e != null && !a.hasOwnProperty(c)) switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                J(l, t, c, null, a, e);
            }
            for (f in a) if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null)) switch (f) {
              case "value":
                e !== n && (G = !0), m = e;
                break;
              case "defaultValue":
                e !== n && (G = !0), o = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(S(91));
                break;
              default:
                e !== n && J(l, t, f, e, a, n);
            }
            Qv(l, m, o);
            return;
          case "option":
            for (var s in u) if (m = u[s], u.hasOwnProperty(s) && m != null && !a.hasOwnProperty(s)) switch (s) {
              case "selected":
                l.selected = !1;
                break;
              default:
                J(l, t, s, null, a, m);
            }
            for (i in a) if (m = a[i], o = u[i], a.hasOwnProperty(i) && m !== o && (m != null || o != null)) switch (i) {
              case "selected":
                m !== o && (G = !0), l.selected = m && typeof m != "function" && typeof m != "symbol";
                break;
              default:
                J(l, t, i, m, a, o);
            }
            return;
          case "img":
          case "link":
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
          case "menuitem":
            for (var O in u) m = u[O], u.hasOwnProperty(O) && m != null && !a.hasOwnProperty(O) && J(l, t, O, null, a, m);
            for (h in a) if (m = a[h], o = u[h], a.hasOwnProperty(h) && m !== o && (m != null || o != null)) switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(S(137, t));
                break;
              default:
                J(l, t, h, m, a, o);
            }
            return;
          default:
            if ($f(t)) {
              for (var U in u) m = u[U], u.hasOwnProperty(U) && m !== void 0 && !a.hasOwnProperty(U) && Li(l, t, U, void 0, a, m);
              for (g in a) m = a[g], o = u[g], !a.hasOwnProperty(g) || m === o || m === void 0 && o === void 0 || Li(l, t, g, m, a, o);
              return;
            }
        }
        for (var y in u) m = u[y], u.hasOwnProperty(y) && m != null && !a.hasOwnProperty(y) && J(l, t, y, null, a, m);
        for (T in a) m = a[T], o = u[T], !a.hasOwnProperty(T) || m === o || m == null && o == null || J(l, t, T, m, a, o);
      }
      function w1(l) {
        switch (l) {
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
      function xd() {
        if (typeof performance.getEntriesByType == "function") {
          for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
            var e = u[a],
              n = e.transferSize,
              f = e.initiatorType,
              c = e.duration;
            if (n && c && w1(f)) {
              for (f = 0, c = e.responseEnd, a += 1; a < u.length; a++) {
                var i = u[a],
                  h = i.startTime;
                if (h > c) break;
                var g = i.transferSize,
                  T = i.initiatorType;
                g && w1(T) && (i = i.responseEnd, f += g * (i < c ? 1 : (c - h) / (i - h)));
              }
              if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
            }
          }
          if (0 < l) return t / l / 1e6;
        }
        return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
      }
      var Ji = null,
        pi = null;
      function Ze(l) {
        return l.nodeType === 9 ? l : l.ownerDocument;
      }
      function $1(l) {
        switch (l) {
          case "http://www.w3.org/2000/svg":
            return 1;
          case "http://www.w3.org/1998/Math/MathML":
            return 2;
          default:
            return 0;
        }
      }
      function W1(l, t) {
        if (l === 0) switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
        return l === 1 && t === "foreignObject" ? 0 : l;
      }
      function F1(l, t, u, a) {
        return u = Ze(u).createElement(l), u[Sl] = a, u[Hl] = t, El(u, l, t), yl(u), u;
      }
      function wi(l, t) {
        return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
      }
      var $i = null;
      function Ld() {
        var l = window.event;
        return l && l.type === "popstate" ? l === $i ? !1 : ($i = l, !0) : ($i = null, !1);
      }
      var Wi = typeof setTimeout == "function" ? setTimeout : void 0,
        Jd = typeof clearTimeout == "function" ? clearTimeout : void 0,
        I1 = typeof Promise == "function" ? Promise : void 0,
        k1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Wi,
        pd = typeof queueMicrotask == "function" ? queueMicrotask : typeof I1 < "u" ? function (l) {
          return I1.resolve(null).then(l).catch(wd);
        } : Wi;
      function wd(l) {
        setTimeout(function () {
          throw l;
        });
      }
      function bu(l) {
        return l === "head";
      }
      function P1(l, t) {
        var u = t,
          a = 0;
        do {
          var e = u.nextSibling;
          if (l.removeChild(u), e && e.nodeType === 8) if (u = e.data, u === "/$" || u === "/&") {
            if (a === 0) {
              l.removeChild(e), $a(t);
              return;
            }
            a--;
          } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&") a++;else if (u === "html") av(l.ownerDocument.documentElement);else if (u === "head") {
            u = l.ownerDocument.head, av(u);
            for (var n = u.firstChild; n;) {
              var f = n.nextSibling,
                c = n.nodeName;
              n[ne] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
            }
          } else u === "body" && av(l.ownerDocument.body);
          u = e;
        } while (u);
        $a(t);
      }
      function ly(l, t) {
        var u = l;
        l = 0;
        do {
          var a = u.nextSibling;
          if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8) if (u = a.data, u === "/$") {
            if (l === 0) break;
            l--;
          } else u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
          u = a;
        } while (u);
      }
      function ty(l, t, u) {
        if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
          if (t = l.getClientRects(), t.length === 1) var a = 1;else for (var e = a = 0; e < t.length; e++) {
            var n = t[e];
            0 < n.width && 0 < n.height && a++;
          }
          a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
        }
      }
      function uy(l, t) {
        l = l.style, t = t.style;
        var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
        l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
      }
      function ay(l, t, u) {
        return u = u.ownerDocument.defaultView, {
          rect: l,
          abs: t.position === "absolute" || t.position === "fixed",
          clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
          view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
        };
      }
      function Fi(l) {
        var t = l.getBoundingClientRect(),
          u = getComputedStyle(l);
        return ay(t, u, l);
      }
      function $d(l) {
        var t = l.getBoundingClientRect();
        t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
        var u = getComputedStyle(l);
        return ay(t, u, l);
      }
      function Wd(l) {
        return l.documentElement.clientHeight;
      }
      function Fd(l) {
        this.addEventListener("load", l), this.addEventListener("error", l);
      }