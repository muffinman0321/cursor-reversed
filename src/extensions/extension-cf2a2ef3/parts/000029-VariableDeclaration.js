let De = [["mathbf", "textbf", "Main-Bold"], ["mathbf", "textbf", "Main-Bold"], ["mathnormal", "textit", "Math-Italic"], ["mathnormal", "textit", "Math-Italic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["mathscr", "textscr", "Script-Regular"], ["", "", ""], ["", "", ""], ["", "", ""], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["", "", ""], ["", "", ""], ["mathtt", "texttt", "Typewriter-Regular"], ["mathtt", "texttt", "Typewriter-Regular"]],
        Kt = [["mathbf", "textbf", "Main-Bold"], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathtt", "texttt", "Typewriter-Regular"]],
        Kn = (t, e) => {
          let r = t.charCodeAt(0),
            n = t.charCodeAt(1),
            s = (r - 55296) * 1024 + (n - 56320) + 65536,
            o = e === "math" ? 0 : 1;
          if (119808 <= s && s < 120484) {
            let a = Math.floor((s - 119808) / 26);
            return [De[a][2], De[a][o]];
          } else if (120782 <= s && s <= 120831) {
            let a = Math.floor((s - 120782) / 10);
            return [Kt[a][2], Kt[a][o]];
          } else {
            if (s === 120485 || s === 120486) return [De[0][2], De[0][o]];
            if (120486 < s && s < 120782) return ["", ""];
            throw new k("Unsupported character: " + t);
          }
        },
        qe = function (t, e, r) {
          if (i0[r][t]) {
            let n = i0[r][t].replace;
            n && (t = n);
          }
          return {
            value: t,
            metrics: lt(t, e, r)
          };
        },
        v0 = function (t, e, r, n, s) {
          let o = qe(t, e, r),
            a = o.metrics;
          t = o.value;
          let u;
          if (a) {
            let m = a.italic;
            (r === "text" || n && n.font === "mathit") && (m = 0), u = new z0(t, a.height, a.depth, m, a.skew, a.width, s);
          } else typeof console < "u" && console.warn("No character metrics " + ("for '" + t + "' in style '" + e + "' and mode '" + r + "'")), u = new z0(t, 0, 0, 0, 0, 0, s);
          if (n) {
            u.maxFontSize = n.sizeMultiplier, n.style.isTight() && u.classes.push("mtight");
            let m = n.getColor();
            m && (u.style.color = m);
          }
          return u;
        },
        at = function (t, e, r, n) {
          return n === void 0 && (n = []), r.font === "boldsymbol" && qe(t, "Main-Bold", e).metrics ? v0(t, "Main-Bold", e, r, n.concat(["mathbf"])) : t === "\\" || i0[e][t].font === "main" ? v0(t, "Main-Regular", e, r, n) : v0(t, "AMS-Regular", e, r, n.concat(["amsrm"]));
        },
        Jn = function (t, e, r, n, s) {
          return s !== "textord" && qe(t, "Math-BoldItalic", e).metrics ? {
            fontName: "Math-BoldItalic",
            fontClass: "boldsymbol"
          } : {
            fontName: "Main-Bold",
            fontClass: "mathbf"
          };
        },
        Ne = function (t, e, r) {
          let n = t.mode,
            s = t.text,
            o = ["mord"],
            a = n === "math" || n === "text" && e.font,
            u = a ? e.font : e.fontFamily,
            m = "",
            p = "";
          if (s.charCodeAt(0) === 55349 && ([m, p] = Kn(s, n)), m.length > 0) return v0(s, m, n, e, o.concat(p));
          if (u) {
            let b, y;
            if (u === "boldsymbol") {
              let w = Jn(s, n, e, o, r);
              b = w.fontName, y = [w.fontClass];
            } else a ? (b = ut[u].fontName, y = [u]) : (b = Ee(u, e.fontWeight, e.fontShape), y = [u, e.fontWeight, e.fontShape]);
            if (qe(s, b, n).metrics) return v0(s, b, n, e, o.concat(y));
            if (Xt.hasOwnProperty(s) && b.slice(0, 10) === "Typewriter") {
              let w = [];
              for (let v = 0; v < s.length; v++) w.push(v0(s[v], b, n, e, o.concat(y)));
              return $0(w);
            }
          }
          if (r === "mathord") return v0(s, "Math-Italic", n, e, o.concat(["mathnormal"]));
          if (r === "textord") {
            let b = i0[n][s] && i0[n][s].font;
            if (b === "ams") {
              let y = Ee("amsrm", e.fontWeight, e.fontShape);
              return v0(s, y, n, e, o.concat("amsrm", e.fontWeight, e.fontShape));
            } else if (b === "main" || !b) {
              let y = Ee("textrm", e.fontWeight, e.fontShape);
              return v0(s, y, n, e, o.concat(e.fontWeight, e.fontShape));
            } else {
              let y = Ee(b, e.fontWeight, e.fontShape);
              return v0(s, y, n, e, o.concat(y, e.fontWeight, e.fontShape));
            }
          } else throw new Error("unexpected type: " + r + " in makeOrd");
        },
        Qn = (t, e) => {
          if (X0(t.classes) !== X0(e.classes) || t.skew !== e.skew || t.maxFontSize !== e.maxFontSize || t.italic !== 0 && t.hasClass("mathnormal")) return !1;
          if (t.classes.length === 1) {
            let r = t.classes[0];
            if (r === "mbin" || r === "mord") return !1;
          }
          for (let r of Object.keys(t.style)) if (t.style[r] !== e.style[r]) return !1;
          for (let r of Object.keys(e.style)) if (t.style[r] !== e.style[r]) return !1;
          return !0;
        },
        Jt = t => {
          for (let e = 0; e < t.length - 1; e++) {
            let r = t[e],
              n = t[e + 1];
            r instanceof z0 && n instanceof z0 && Qn(r, n) && (r.text += n.text, r.height = Math.max(r.height, n.height), r.depth = Math.max(r.depth, n.depth), r.italic = n.italic, t.splice(e + 1, 1), e--);
          }
          return t;
        },
        ct = function (t) {
          let e = 0,
            r = 0,
            n = 0;
          for (let s = 0; s < t.children.length; s++) {
            let o = t.children[s];
            o.height > e && (e = o.height), o.depth > r && (r = o.depth), o.maxFontSize > n && (n = o.maxFontSize);
          }
          t.height = e, t.depth = r, t.maxFontSize = n;
        },
        M = function (t, e, r, n) {
          let s = new oe(t, e, r, n);
          return ct(s), s;
        },
        Z0 = (t, e, r, n) => new oe(t, e, r, n),
        ce = function (t, e, r) {
          let n = M([t], [], e);
          return n.height = Math.max(r || e.fontMetrics().defaultRuleThickness, e.minRuleThickness), n.style.borderBottomWidth = A(n.height), n.maxFontSize = 1, n;
        },
        e1 = function (t, e, r, n) {
          let s = new Ae(t, e, r, n);
          return ct(s), s;
        },
        $0 = function (t) {
          let e = new ie(t);
          return ct(e), e;
        },
        ue = function (t, e) {
          return t instanceof ie ? M([], [t], e) : t;
        },
        t1 = function (t) {
          if (t.positionType === "individualShift") {
            let r = t.children,
              n = [r[0]],
              s = -r[0].shift - r[0].elem.depth,
              o = s;
            for (let a = 1; a < r.length; a++) {
              let u = -r[a].shift - o - r[a].elem.depth,
                m = u - (r[a - 1].elem.height + r[a - 1].elem.depth);
              o = o + u, n.push({
                type: "kern",
                size: m
              }), n.push(r[a]);
            }
            return {
              children: n,
              depth: s
            };
          }
          let e;
          if (t.positionType === "top") {
            let r = t.positionData;
            for (let n = 0; n < t.children.length; n++) {
              let s = t.children[n];
              r -= s.type === "kern" ? s.size : s.elem.height + s.elem.depth;
            }
            e = r;
          } else if (t.positionType === "bottom") e = -t.positionData;else {
            let r = t.children[0];
            if (r.type !== "elem") throw new Error('First child must have type "elem".');
            if (t.positionType === "shift") e = -r.elem.depth - t.positionData;else if (t.positionType === "firstBaseline") e = -r.elem.depth;else throw new Error("Invalid positionType " + t.positionType + ".");
          }
          return {
            children: t.children,
            depth: e
          };
        },
        U = function (t, e) {
          let {
              children: r,
              depth: n
            } = t1(t),
            s = 0;
          for (let v = 0; v < r.length; v++) {
            let B = r[v];
            if (B.type === "elem") {
              let q = B.elem;
              s = Math.max(s, q.maxFontSize, q.height);
            }
          }
          s += 2;
          let o = M(["pstrut"], []);
          o.style.height = A(s);
          let a = [],
            u = n,
            m = n,
            p = n;
          for (let v = 0; v < r.length; v++) {
            let B = r[v];
            if (B.type === "kern") p += B.size;else {
              let q = B.elem,
                P = B.wrapperClasses || [],
                H = B.wrapperStyle || {},
                G = M(P, [o, q], void 0, H);
              G.style.top = A(-s - p - q.depth), B.marginLeft && (G.style.marginLeft = B.marginLeft), B.marginRight && (G.style.marginRight = B.marginRight), a.push(G), p += q.height + q.depth;
            }
            u = Math.min(u, p), m = Math.max(m, p);
          }
          let b = M(["vlist"], a);
          b.style.height = A(m);
          let y;
          if (u < 0) {
            let v = M([], []),
              B = M(["vlist"], [v]);
            B.style.height = A(-u);
            let q = M(["vlist-s"], [new z0("\u200B")]);
            y = [M(["vlist-r"], [b, q]), M(["vlist-r"], [B])];
          } else y = [M(["vlist-r"], [b])];
          let w = M(["vlist-t"], y);
          return y.length === 2 && w.classes.push("vlist-t2"), w.height = m, w.depth = -u, w;
        },
        Qt = (t, e) => {
          let r = M(["mspace"], [], e),
            n = n0(t, e);
          return r.style.marginRight = A(n), r;
        },
        Ee = function (t, e, r) {
          let n = "";
          switch (t) {
            case "amsrm":
              n = "AMS";
              break;
            case "textrm":
              n = "Main";
              break;
            case "textsf":
              n = "SansSerif";
              break;
            case "texttt":
              n = "Typewriter";
              break;
            default:
              n = t;
          }
          let s;
          return e === "textbf" && r === "textit" ? s = "BoldItalic" : e === "textbf" ? s = "Bold" : e === "textit" ? s = "Italic" : s = "Regular", n + "-" + s;
        },
        ut = {
          mathbf: {
            variant: "bold",
            fontName: "Main-Bold"
          },
          mathrm: {
            variant: "normal",
            fontName: "Main-Regular"
          },
          textit: {
            variant: "italic",
            fontName: "Main-Italic"
          },
          mathit: {
            variant: "italic",
            fontName: "Main-Italic"
          },
          mathnormal: {
            variant: "italic",
            fontName: "Math-Italic"
          },
          mathsfit: {
            variant: "sans-serif-italic",
            fontName: "SansSerif-Italic"
          },
          mathbb: {
            variant: "double-struck",
            fontName: "AMS-Regular"
          },
          mathcal: {
            variant: "script",
            fontName: "Caligraphic-Regular"
          },
          mathfrak: {
            variant: "fraktur",
            fontName: "Fraktur-Regular"
          },
          mathscr: {
            variant: "script",
            fontName: "Script-Regular"
          },
          mathsf: {
            variant: "sans-serif",
            fontName: "SansSerif-Regular"
          },
          mathtt: {
            variant: "monospace",
            fontName: "Typewriter-Regular"
          }
        },
        er = {
          vec: ["vec", .471, .714],
          oiintSize1: ["oiintSize1", .957, .499],
          oiintSize2: ["oiintSize2", 1.472, .659],
          oiiintSize1: ["oiiintSize1", 1.304, .499],
          oiiintSize2: ["oiiintSize2", 1.98, .659]
        },
        tr = function (t, e) {
          let [r, n, s] = er[t],
            o = new Y0(r),
            a = new P0([o], {
              width: A(n),
              height: A(s),
              style: "width:" + A(n),
              viewBox: "0 0 " + 1e3 * n + " " + 1e3 * s,
              preserveAspectRatio: "xMinYMin"
            }),
            u = Z0(["overlay"], [a], e);
          return u.height = s, u.style.height = A(s), u.style.width = A(n), u;
        },
        s0 = {
          number: 3,
          unit: "mu"
        },
        te = {
          number: 4,
          unit: "mu"
        },
        U0 = {
          number: 5,
          unit: "mu"
        },
        r1 = {
          mord: {
            mop: s0,
            mbin: te,
            mrel: U0,
            minner: s0
          },
          mop: {
            mord: s0,
            mop: s0,
            mrel: U0,
            minner: s0
          },
          mbin: {
            mord: te,
            mop: te,
            mopen: te,
            minner: te
          },
          mrel: {
            mord: U0,
            mop: U0,
            mopen: U0,
            minner: U0
          },
          mopen: {},
          mclose: {
            mop: s0,
            mbin: te,
            mrel: U0,
            minner: s0
          },
          mpunct: {
            mord: s0,
            mop: s0,
            mrel: U0,
            mopen: s0,
            mclose: s0,
            mpunct: s0,
            minner: s0
          },
          minner: {
            mord: s0,
            mop: s0,
            mbin: te,
            mrel: U0,
            mopen: s0,
            mpunct: s0,
            minner: s0
          }
        },
        n1 = {
          mord: {
            mop: s0
          },
          mop: {
            mord: s0,
            mop: s0
          },
          mbin: {},
          mrel: {},
          mopen: {},
          mclose: {
            mop: s0
          },
          mpunct: {},
          minner: {
            mop: s0
          }
        },
        rr = {},
        Ie = {},
        Re = {};
      function C(t) {
        let {
            type: e,
            names: r,
            props: n,
            handler: s,
            htmlBuilder: o,
            mathmlBuilder: a
          } = t,
          u = {
            type: e,
            numArgs: n.numArgs,
            argTypes: n.argTypes,
            allowedInArgument: !!n.allowedInArgument,
            allowedInText: !!n.allowedInText,
            allowedInMath: n.allowedInMath === void 0 ? !0 : n.allowedInMath,
            numOptionalArgs: n.numOptionalArgs || 0,
            infix: !!n.infix,
            primitive: !!n.primitive,
            handler: s
          };
        for (let m = 0; m < r.length; ++m) rr[r[m]] = u;
        e && (o && (Ie[e] = o), a && (Re[e] = a));
      }
      function re(t) {
        let {
          type: e,
          htmlBuilder: r,
          mathmlBuilder: n
        } = t;
        C({
          type: e,
          names: [],
          props: {
            numArgs: 0
          },
          handler() {
            throw new Error("Should never be called.");
          },
          htmlBuilder: r,
          mathmlBuilder: n
        });
      }
      let Oe = function (t) {
          return t.type === "ordgroup" && t.body.length === 1 ? t.body[0] : t;
        },
        c0 = function (t) {
          return t.type === "ordgroup" ? t.body : [t];
        },
        s1 = new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]),
        l1 = new Set(["rightmost", "mrel", "mclose", "mpunct"]),
        i1 = {
          display: L.DISPLAY,
          text: L.TEXT,
          script: L.SCRIPT,
          scriptscript: L.SCRIPTSCRIPT
        },
        o1 = {
          mord: "mord",
          mop: "mop",
          mbin: "mbin",
          mrel: "mrel",
          mopen: "mopen",
          mclose: "mclose",
          mpunct: "mpunct",
          minner: "minner"
        },
        p0 = function (t, e, r, n) {
          n === void 0 && (n = [null, null]);
          let s = [];
          for (let p = 0; p < t.length; p++) {
            let b = W(t[p], e);
            if (b instanceof ie) {
              let y = b.children;
              s.push(...y);
            } else s.push(b);
          }
          if (Jt(s), !r) return s;
          let o = e;
          if (t.length === 1) {
            let p = t[0];
            p.type === "sizing" ? o = e.havingSize(p.size) : p.type === "styling" && (o = e.havingStyle(i1[p.style]));
          }
          let a = M([n[0] || "leftmost"], [], e),
            u = M([n[1] || "rightmost"], [], e),
            m = r === "root";
          return ht(s, (p, b) => {
            let y = b.classes[0],
              w = p.classes[0];
            y === "mbin" && l1.has(w) ? b.classes[0] = "mord" : w === "mbin" && s1.has(y) && (p.classes[0] = "mord");
          }, {
            node: a
          }, u, m), ht(s, (p, b) => {
            var y, w;
            let v = dt(b),
              B = dt(p),
              q = v && B ? p.hasClass("mtight") ? (y = n1[v]) == null ? void 0 : y[B] : (w = r1[v]) == null ? void 0 : w[B] : null;
            if (q) return Qt(q, o);
          }, {
            node: a
          }, u, m), s;
        },
        ht = function (t, e, r, n, s) {
          n && t.push(n);
          let o = 0;
          for (; o < t.length; o++) {
            let a = t[o],
              u = nr(a);
            if (u) {
              ht(u.children, e, r, null, s);
              continue;
            }
            let m = !a.hasClass("mspace");
            if (m) {
              let p = e(a, r.node);
              p && (r.insertAfter ? r.insertAfter(p) : (t.unshift(p), o++));
            }
            m ? r.node = a : s && a.hasClass("newline") && (r.node = M(["leftmost"])), r.insertAfter = (p => b => {
              t.splice(p + 1, 0, b), o++;
            })(o);
          }
          n && t.pop();
        },
        nr = function (t) {
          return t instanceof ie || t instanceof Ae || t instanceof oe && t.hasClass("enclosing") ? t : null;
        },
        mt = function (t, e) {
          let r = nr(t);
          if (r) {
            let n = r.children;
            if (n.length) {
              if (e === "right") return mt(n[n.length - 1], "right");
              if (e === "left") return mt(n[0], "left");
            }
          }
          return t;
        },
        dt = function (t, e) {
          if (!t) return null;
          e && (t = mt(t, e));
          let r = t.classes[0];
          return o1[r] || null;
        },
        ye = function (t, e) {
          let r = ["nulldelimiter"].concat(t.baseSizingClasses());
          return M(e.concat(r));
        },
        W = function (t, e, r) {
          if (!t) return M();
          if (Ie[t.type]) {
            let n = Ie[t.type](t, e);
            if (r && e.size !== r.size) {
              n = M(e.sizingClasses(r), [n], e);
              let s = e.sizeMultiplier / r.sizeMultiplier;
              n.height *= s, n.depth *= s;
            }
            return n;
          } else throw new k("Got group of unknown type: '" + t.type + "'");
        };
      function He(t, e) {
        let r = M(["base"], t, e),
          n = M(["strut"]);
        return n.style.height = A(r.height + r.depth), r.depth && (n.style.verticalAlign = A(-r.depth)), r.children.unshift(n), r;
      }
      function ft(t, e) {
        let r = null;
        t.length === 1 && t[0].type === "tag" && (r = t[0].tag, t = t[0].body);
        let n = p0(t, e, "root"),
          s;
        n.length === 2 && n[1].hasClass("tag") && (s = n.pop());
        let o = [],
          a = [];
        for (let p = 0; p < n.length; p++) if (a.push(n[p]), n[p].hasClass("mbin") || n[p].hasClass("mrel") || n[p].hasClass("allowbreak")) {
          let b = !1;
          for (; p < n.length - 1 && n[p + 1].hasClass("mspace") && !n[p + 1].hasClass("newline");) p++, a.push(n[p]), n[p].hasClass("nobreak") && (b = !0);
          b || (o.push(He(a, e)), a = []);
        } else n[p].hasClass("newline") && (a.pop(), a.length > 0 && (o.push(He(a, e)), a = []), o.push(n[p]));
        a.length > 0 && o.push(He(a, e));
        let u;
        r ? (u = He(p0(r, e, !0), e), u.classes = ["tag"], o.push(u)) : s && o.push(s);
        let m = M(["katex-html"], o);
        if (m.setAttribute("aria-hidden", "true"), u) {
          let p = u.children[0];
          p.style.height = A(m.height + m.depth), m.depth && (p.style.verticalAlign = A(-m.depth));
        }
        return m;
      }
      function sr(t) {
        return new ie(t);
      }
      class z {
        constructor(e, r, n) {
          this.type = e, this.attributes = {}, this.children = r || [], this.classes = n || [];
        }
        setAttribute(e, r) {
          this.attributes[e] = r;
        }
        getAttribute(e) {
          return this.attributes[e];
        }
        toNode() {
          let e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
          for (let r in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, r) && e.setAttribute(r, this.attributes[r]);
          this.classes.length > 0 && (e.className = X0(this.classes));
          for (let r = 0; r < this.children.length; r++) if (this.children[r] instanceof u0 && this.children[r + 1] instanceof u0) {
            let n = this.children[r].toText() + this.children[++r].toText();
            for (; this.children[r + 1] instanceof u0;) n += this.children[++r].toText();
            e.appendChild(new u0(n).toNode());
          } else e.appendChild(this.children[r].toNode());
          return e;
        }
        toMarkup() {
          let e = "<" + this.type;
          for (let r in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, r) && (e += " " + r + '="', e += $(this.attributes[r]), e += '"');
          this.classes.length > 0 && (e += ' class ="' + $(X0(this.classes)) + '"'), e += ">";
          for (let r = 0; r < this.children.length; r++) e += this.children[r].toMarkup();
          return e += "</" + this.type + ">", e;
        }
        toText() {
          return this.children.map(e => e.toText()).join("");
        }
      }
      class u0 {
        constructor(e) {
          this.text = e;
        }
        toNode() {
          return document.createTextNode(this.text);
        }
        toMarkup() {
          return $(this.toText());
        }
        toText() {
          return this.text;
        }
      }
      class lr {
        constructor(e) {
          this.width = e, e >= .05555 && e <= .05556 ? this.character = "\u200A" : e >= .1666 && e <= .1667 ? this.character = "\u2009" : e >= .2222 && e <= .2223 ? this.character = "\u2005" : e >= .2777 && e <= .2778 ? this.character = "\u2005\u200A" : e >= -.05556 && e <= -.05555 ? this.character = "\u200A\u2063" : e >= -.1667 && e <= -.1666 ? this.character = "\u2009\u2063" : e >= -.2223 && e <= -.2222 ? this.character = "\u205F\u2063" : e >= -.2778 && e <= -.2777 ? this.character = "\u2005\u2063" : this.character = null;
        }
        toNode() {
          if (this.character) return document.createTextNode(this.character);
          {
            let e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
            return e.setAttribute("width", A(this.width)), e;
          }
        }
        toMarkup() {
          return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + A(this.width) + '"/>';
        }
        toText() {
          return this.character ? this.character : " ";
        }
      }
      let a1 = new Set(["\\imath", "\\jmath"]),
        c1 = new Set(["mrow", "mtable"]),
        q0 = function (t, e, r) {
          return i0[e][t] && i0[e][t].replace && t.charCodeAt(0) !== 55349 && !(Xt.hasOwnProperty(t) && r && (r.fontFamily && r.fontFamily.slice(4, 6) === "tt" || r.font && r.font.slice(4, 6) === "tt")) && (t = i0[e][t].replace), new u0(t);
        },
        pt = function (t) {
          return t.length === 1 ? t[0] : new z("mrow", t);
        },
        gt = function (t, e) {
          if (e.fontFamily === "texttt") return "monospace";
          if (e.fontFamily === "textsf") return e.fontShape === "textit" && e.fontWeight === "textbf" ? "sans-serif-bold-italic" : e.fontShape === "textit" ? "sans-serif-italic" : e.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
          if (e.fontShape === "textit" && e.fontWeight === "textbf") return "bold-italic";
          if (e.fontShape === "textit") return "italic";
          if (e.fontWeight === "textbf") return "bold";
          let r = e.font;
          if (!r || r === "mathnormal") return null;
          let n = t.mode;
          if (r === "mathit") return "italic";
          if (r === "boldsymbol") return t.type === "textord" ? "bold" : "bold-italic";
          if (r === "mathbf") return "bold";
          if (r === "mathbb") return "double-struck";
          if (r === "mathsfit") return "sans-serif-italic";
          if (r === "mathfrak") return "fraktur";
          if (r === "mathscr" || r === "mathcal") return "script";
          if (r === "mathsf") return "sans-serif";
          if (r === "mathtt") return "monospace";
          let s = t.text;
          if (a1.has(s)) return null;
          if (i0[n][s]) {
            let a = i0[n][s].replace;
            a && (s = a);
          }
          let o = ut[r].fontName;
          return lt(s, o, n) ? ut[r].variant : null;
        };
      function bt(t) {
        if (!t) return !1;
        if (t.type === "mi" && t.children.length === 1) {
          let e = t.children[0];
          return e instanceof u0 && e.text === ".";
        } else if (t.type === "mo" && t.children.length === 1 && t.getAttribute("separator") === "true" && t.getAttribute("lspace") === "0em" && t.getAttribute("rspace") === "0em") {
          let e = t.children[0];
          return e instanceof u0 && e.text === ",";
        } else return !1;
      }
      let T0 = function (t, e, r) {
          if (t.length === 1) {
            let o = Z(t[0], e);
            return r && o instanceof z && o.type === "mo" && (o.setAttribute("lspace", "0em"), o.setAttribute("rspace", "0em")), [o];
          }
          let n = [],
            s;
          for (let o = 0; o < t.length; o++) {
            let a = Z(t[o], e);
            if (a instanceof z && s instanceof z) {
              if (a.type === "mtext" && s.type === "mtext" && a.getAttribute("mathvariant") === s.getAttribute("mathvariant")) {
                s.children.push(...a.children);
                continue;
              } else if (a.type === "mn" && s.type === "mn") {
                s.children.push(...a.children);
                continue;
              } else if (bt(a) && s.type === "mn") {
                s.children.push(...a.children);
                continue;
              } else if (a.type === "mn" && bt(s)) a.children = [...s.children, ...a.children], n.pop();else if ((a.type === "msup" || a.type === "msub") && a.children.length >= 1 && (s.type === "mn" || bt(s))) {
                let u = a.children[0];
                u instanceof z && u.type === "mn" && (u.children = [...s.children, ...u.children], n.pop());
              } else if (s.type === "mi" && s.children.length === 1) {
                let u = s.children[0];
                if (u instanceof u0 && u.text === "\u0338" && (a.type === "mo" || a.type === "mi" || a.type === "mn")) {
                  let m = a.children[0];
                  m instanceof u0 && m.text.length > 0 && (m.text = m.text.slice(0, 1) + "\u0338" + m.text.slice(1), n.pop());
                }
              }
            }
            n.push(a), s = a;
          }
          return n;
        },
        K0 = function (t, e, r) {
          return pt(T0(t, e, r));
        },
        Z = function (t, e) {
          if (!t) return new z("mrow");
          if (Re[t.type]) return Re[t.type](t, e);
          throw new k("Got group of unknown type: '" + t.type + "'");
        };
      function ir(t, e, r, n, s) {
        let o = T0(t, r),
          a;
        o.length === 1 && o[0] instanceof z && c1.has(o[0].type) ? a = o[0] : a = new z("mrow", o);
        let u = new z("annotation", [new u0(e)]);
        u.setAttribute("encoding", "application/x-tex");
        let m = new z("semantics", [a, u]),
          p = new z("math", [m]);
        return p.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), n && p.setAttribute("display", "block"), M([s ? "katex" : "katex-mathml"], [p]);
      }
      let u1 = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]],
        or = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488],
        ar = function (t, e) {
          return e.size < 2 ? t : u1[t - 1][e.size - 1];
        };
      class W0 {
        constructor(e) {
          this.style = e.style, this.color = e.color, this.size = e.size || W0.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = or[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this._fontMetrics = void 0;
        }
        extend(e) {
          let r = {
            style: this.style,
            size: this.size,
            textSize: this.textSize,
            color: this.color,
            phantom: this.phantom,
            font: this.font,
            fontFamily: this.fontFamily,
            fontWeight: this.fontWeight,
            fontShape: this.fontShape,
            maxSize: this.maxSize,
            minRuleThickness: this.minRuleThickness
          };
          return Object.assign(r, e), new W0(r);
        }
        havingStyle(e) {
          return this.style === e ? this : this.extend({
            style: e,
            size: ar(this.textSize, e)
          });
        }
        havingCrampedStyle() {
          return this.havingStyle(this.style.cramp());
        }
        havingSize(e) {
          return this.size === e && this.textSize === e ? this : this.extend({
            style: this.style.text(),
            size: e,
            textSize: e,
            sizeMultiplier: or[e - 1]
          });
        }
        havingBaseStyle(e) {
          e = e || this.style.text();
          let r = ar(W0.BASESIZE, e);
          return this.size === r && this.textSize === W0.BASESIZE && this.style === e ? this : this.extend({
            style: e,
            size: r
          });
        }
        havingBaseSizing() {
          let e;
          switch (this.style.id) {
            case 4:
            case 5:
              e = 3;
              break;
            case 6:
            case 7:
              e = 1;
              break;
            default:
              e = 6;
          }
          return this.extend({
            style: this.style.text(),
            size: e
          });
        }
        withColor(e) {
          return this.extend({
            color: e
          });
        }
        withPhantom() {
          return this.extend({
            phantom: !0
          });
        }
        withFont(e) {
          return this.extend({
            font: e
          });
        }
        withTextFontFamily(e) {
          return this.extend({
            fontFamily: e,
            font: ""
          });
        }
        withTextFontWeight(e) {
          return this.extend({
            fontWeight: e,
            font: ""
          });
        }
        withTextFontShape(e) {
          return this.extend({
            fontShape: e,
            font: ""
          });
        }
        sizingClasses(e) {
          return e.size !== this.size ? ["sizing", "reset-size" + e.size, "size" + this.size] : [];
        }
        baseSizingClasses() {
          return this.size !== W0.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + W0.BASESIZE] : [];
        }
        fontMetrics() {
          return this._fontMetrics || (this._fontMetrics = Xn(this.size)), this._fontMetrics;
        }
        getColor() {
          return this.phantom ? "transparent" : this.color;
        }
      }
      W0.BASESIZE = 6;
      var h1 = W0;
      let cr = function (t) {
          return new h1({
            style: t.displayMode ? L.DISPLAY : L.TEXT,
            maxSize: t.maxSize,
            minRuleThickness: t.minRuleThickness
          });
        },
        ur = function (t, e) {
          if (e.displayMode) {
            let r = ["katex-display"];
            e.leqno && r.push("leqno"), e.fleqn && r.push("fleqn"), t = M(r, [t]);
          }
          return t;
        },
        m1 = function (t, e, r) {
          let n = cr(r),
            s;
          if (r.output === "mathml") return ir(t, e, n, r.displayMode, !0);
          if (r.output === "html") {
            let o = ft(t, n);
            s = M(["katex"], [o]);
          } else {
            let o = ir(t, e, n, r.displayMode, !1),
              a = ft(t, n);
            s = M(["katex"], [o, a]);
          }
          return ur(s, r);
        },
        d1 = function (t, e, r) {
          let n = cr(r),
            s = ft(t, n),
            o = M(["katex"], [s]);
          return ur(o, r);
        };
      var ks = null;