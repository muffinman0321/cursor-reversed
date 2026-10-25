Ofi = [["mathbf", "textbf", "Main-Bold"], ["mathbf", "textbf", "Main-Bold"], ["mathnormal", "textit", "Math-Italic"], ["mathnormal", "textit", "Math-Italic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["mathscr", "textscr", "Script-Regular"], ["", "", ""], ["", "", ""], ["", "", ""], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["", "", ""], ["", "", ""], ["mathtt", "texttt", "Typewriter-Regular"], ["mathtt", "texttt", "Typewriter-Regular"]], Gba = [["mathbf", "textbf", "Main-Bold"], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathtt", "texttt", "Typewriter-Regular"]], $qh = (t, e) => {
        var n = t.charCodeAt(0),
          i = t.charCodeAt(1),
          r = (n - 55296) * 1024 + (i - 56320) + 65536,
          s = e === "math" ? 0 : 1;
        if (119808 <= r && r < 120484) {
          var o = Math.floor((r - 119808) / 26);
          return [Ofi[o][2], Ofi[o][s]];
        } else if (120782 <= r && r <= 120831) {
          var a = Math.floor((r - 120782) / 10);
          return [Gba[a][2], Gba[a][s]];
        } else {
          if (r === 120485 || r === 120486) return [Ofi[0][2], Ofi[0][s]];
          if (120486 < r && r < 120782) return ["", ""];
          throw new Lm("Unsupported character: " + t);
        }
      }, Ffi = function (e, n, i) {
        if (A4[i][e]) {
          var r = A4[i][e].replace;
          r && (e = r);
        }
        return {
          value: e,
          metrics: xba(e, n, i)
        };
      }, tae = function (e, n, i, r, s) {
        var o = Ffi(e, n, i),
          a = o.metrics;
        e = o.value;
        var l;
        if (a) {
          var c = a.italic;
          (i === "text" || r && r.font === "mathit") && (c = 0), l = new v_e(e, a.height, a.depth, c, a.skew, a.width, s);
        } else typeof console < "u" && console.warn("No character metrics " + ("for '" + e + "' in style '" + n + "' and mode '" + i + "'")), l = new v_e(e, 0, 0, 0, 0, 0, s);
        if (r) {
          l.maxFontSize = r.sizeMultiplier, r.style.isTight() && l.classes.push("mtight");
          var u = r.getColor();
          u && (l.style.color = u);
        }
        return l;
      }, T4r = function (e, n, i, r) {
        return r === void 0 && (r = []), i.font === "boldsymbol" && Ffi(e, "Main-Bold", n).metrics ? tae(e, "Main-Bold", n, i, r.concat(["mathbf"])) : e === "\\" || A4[n][e].font === "main" ? tae(e, "Main-Regular", n, i, r) : tae(e, "AMS-Regular", n, i, r.concat(["amsrm"]));
      }, Hqh = function (e, n, i, r, s) {
        return s !== "textord" && Ffi(e, "Math-BoldItalic", n).metrics ? {
          fontName: "Math-BoldItalic",
          fontClass: "boldsymbol"
        } : {
          fontName: "Main-Bold",
          fontClass: "mathbf"
        };
      }, Bfi = function (e, n, i) {
        var r = e.mode,
          s = e.text,
          o = ["mord"],
          a = r === "math" || r === "text" && n.font,
          l = a ? n.font : n.fontFamily,
          c = "",
          u = "";
        if (s.charCodeAt(0) === 55349 && ([c, u] = $qh(s, r)), c.length > 0) return tae(s, c, r, n, o.concat(u));
        if (l) {
          var d, h;
          if (l === "boldsymbol") {
            var p = Hqh(s, r, n, o, i);
            d = p.fontName, h = [p.fontClass];
          } else a ? (d = I4r[l].fontName, h = [l]) : (d = Ufi(l, n.fontWeight, n.fontShape), h = [l, n.fontWeight, n.fontShape]);
          if (Ffi(s, d, r).metrics) return tae(s, d, r, n, o.concat(h));
          if (Uba.hasOwnProperty(s) && d.slice(0, 10) === "Typewriter") {
            for (var f = [], g = 0; g < s.length; g++) f.push(tae(s[g], d, r, n, o.concat(h)));
            return jWe(f);
          }
        }
        if (i === "mathord") return tae(s, "Math-Italic", r, n, o.concat(["mathnormal"]));
        if (i === "textord") {
          var _ = A4[r][s] && A4[r][s].font;
          if (_ === "ams") {
            var b = Ufi("amsrm", n.fontWeight, n.fontShape);
            return tae(s, b, r, n, o.concat("amsrm", n.fontWeight, n.fontShape));
          } else if (_ === "main" || !_) {
            var y = Ufi("textrm", n.fontWeight, n.fontShape);
            return tae(s, y, r, n, o.concat(n.fontWeight, n.fontShape));
          } else {
            var S = Ufi(_, n.fontWeight, n.fontShape);
            return tae(s, S, r, n, o.concat(S, n.fontWeight, n.fontShape));
          }
        } else throw new Error("unexpected type: " + i + " in makeOrd");
      }, Wqh = (t, e) => {
        if (vrt(t.classes) !== vrt(e.classes) || t.skew !== e.skew || t.maxFontSize !== e.maxFontSize || t.italic !== 0 && t.hasClass("mathnormal")) return !1;
        if (t.classes.length === 1) {
          var n = t.classes[0];
          if (n === "mbin" || n === "mord") return !1;
        }
        for (var i of Object.keys(t.style)) if (t.style[i] !== e.style[i]) return !1;
        for (var r of Object.keys(e.style)) if (t.style[r] !== e.style[r]) return !1;
        return !0;
      }, qba = t => {
        for (var e = 0; e < t.length - 1; e++) {
          var n = t[e],
            i = t[e + 1];
          n instanceof v_e && i instanceof v_e && Wqh(n, i) && (n.text += i.text, n.height = Math.max(n.height, i.height), n.depth = Math.max(n.depth, i.depth), n.italic = i.italic, t.splice(e + 1, 1), e--);
        }
        return t;
      }, E4r = function (e) {
        for (var n = 0, i = 0, r = 0, s = 0; s < e.children.length; s++) {
          var o = e.children[s];
          o.height > n && (n = o.height), o.depth > i && (i = o.depth), o.maxFontSize > r && (r = o.maxFontSize);
        }
        e.height = n, e.depth = i, e.maxFontSize = r;
      }, Ap = function (e, n, i, r) {
        var s = new g$t(e, n, i, r);
        return E4r(s), s;
      }, yrt = (t, e, n, i) => new g$t(t, e, n, i), _$t = function (e, n, i) {
        var r = Ap([e], [], n);
        return r.height = Math.max(i || n.fontMetrics().defaultRuleThickness, n.minRuleThickness), r.style.borderBottomWidth = Jm(r.height), r.maxFontSize = 1, r;
      }, Gqh = function (e, n, i, r) {
        var s = new Pfi(e, n, i, r);
        return E4r(s), s;
      }, jWe = function (e) {
        var n = new f$t(e);
        return E4r(n), n;
      }, b$t = function (e, n) {
        return e instanceof f$t ? Ap([], [e], n) : e;
      }, qqh = function (e) {
        if (e.positionType === "individualShift") {
          for (var n = e.children, i = [n[0]], r = -n[0].shift - n[0].elem.depth, s = r, o = 1; o < n.length; o++) {
            var a = -n[o].shift - s - n[o].elem.depth,
              l = a - (n[o - 1].elem.height + n[o - 1].elem.depth);
            s = s + a, i.push({
              type: "kern",
              size: l
            }), i.push(n[o]);
          }
          return {
            children: i,
            depth: r
          };
        }
        var c;
        if (e.positionType === "top") {
          for (var u = e.positionData, d = 0; d < e.children.length; d++) {
            var h = e.children[d];
            u -= h.type === "kern" ? h.size : h.elem.height + h.elem.depth;
          }
          c = u;
        } else if (e.positionType === "bottom") c = -e.positionData;else {
          var p = e.children[0];
          if (p.type !== "elem") throw new Error('First child must have type "elem".');
          if (e.positionType === "shift") c = -p.elem.depth - e.positionData;else if (e.positionType === "firstBaseline") c = -p.elem.depth;else throw new Error("Invalid positionType " + e.positionType + ".");
        }
        return {
          children: e.children,
          depth: c
        };
      }, _M = function (e, n) {
        for (var {
            children: i,
            depth: r
          } = qqh(e), s = 0, o = 0; o < i.length; o++) {
          var a = i[o];
          if (a.type === "elem") {
            var l = a.elem;
            s = Math.max(s, l.maxFontSize, l.height);
          }
        }
        s += 2;
        var c = Ap(["pstrut"], []);
        c.style.height = Jm(s);
        for (var u = [], d = r, h = r, p = r, f = 0; f < i.length; f++) {
          var g = i[f];
          if (g.type === "kern") p += g.size;else {
            var _ = g.elem,
              b = g.wrapperClasses || [],
              y = g.wrapperStyle || {},
              S = Ap(b, [c, _], void 0, y);
            S.style.top = Jm(-s - p - _.depth), g.marginLeft && (S.style.marginLeft = g.marginLeft), g.marginRight && (S.style.marginRight = g.marginRight), u.push(S), p += _.height + _.depth;
          }
          d = Math.min(d, p), h = Math.max(h, p);
        }
        var k = Ap(["vlist"], u);
        k.style.height = Jm(h);
        var w;
        if (d < 0) {
          var T = Ap([], []),
            I = Ap(["vlist"], [T]);
          I.style.height = Jm(-d);
          var A = Ap(["vlist-s"], [new v_e("\u200B")]);
          w = [Ap(["vlist-r"], [k, A]), Ap(["vlist-r"], [I])];
        } else w = [Ap(["vlist-r"], [k])];
        var P = Ap(["vlist-t"], w);
        return w.length === 2 && P.classes.push("vlist-t2"), P.height = h, P.depth = -d, P;
      }, zba = (t, e) => {
        var n = Ap(["mspace"], [], e),
          i = bB(t, e);
        return n.style.marginRight = Jm(i), n;
      }, Ufi = function (e, n, i) {
        var r = "";
        switch (e) {
          case "amsrm":
            r = "AMS";
            break;
          case "textrm":
            r = "Main";
            break;
          case "textsf":
            r = "SansSerif";
            break;
          case "texttt":
            r = "Typewriter";
            break;
          default:
            r = e;
        }
        var s;
        return n === "textbf" && i === "textit" ? s = "BoldItalic" : n === "textbf" ? s = "Bold" : n === "textit" ? s = "Italic" : s = "Regular", r + "-" + s;
      }, I4r = {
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
      }, Vba = {
        vec: ["vec", .471, .714],
        oiintSize1: ["oiintSize1", .957, .499],
        oiintSize2: ["oiintSize2", 1.472, .659],
        oiiintSize1: ["oiiintSize1", 1.304, .499],
        oiiintSize2: ["oiiintSize2", 1.98, .659]
      }, Kba = function (e, n) {
        var [i, r, s] = Vba[e],
          o = new _rt(i),
          a = new BWe([o], {
            width: Jm(r),
            height: Jm(s),
            style: "width:" + Jm(r),
            viewBox: "0 0 " + 1e3 * r + " " + 1e3 * s,
            preserveAspectRatio: "xMinYMin"
          }),
          l = yrt(["overlay"], [a], n);
        return l.height = s, l.style.height = Jm(s), l.style.width = Jm(r), l;
      }, yB = {
        number: 3,
        unit: "mu"
      }, Lkt = {
        number: 4,
        unit: "mu"
      }, $We = {
        number: 5,
        unit: "mu"
      }, zqh = {
        mord: {
          mop: yB,
          mbin: Lkt,
          mrel: $We,
          minner: yB
        },
        mop: {
          mord: yB,
          mop: yB,
          mrel: $We,
          minner: yB
        },
        mbin: {
          mord: Lkt,
          mop: Lkt,
          mopen: Lkt,
          minner: Lkt
        },
        mrel: {
          mord: $We,
          mop: $We,
          mopen: $We,
          minner: $We
        },
        mopen: {},
        mclose: {
          mop: yB,
          mbin: Lkt,
          mrel: $We,
          minner: yB
        },
        mpunct: {
          mord: yB,
          mop: yB,
          mrel: $We,
          mopen: yB,
          mclose: yB,
          mpunct: yB,
          minner: yB
        },
        minner: {
          mord: yB,
          mop: yB,
          mbin: Lkt,
          mrel: $We,
          mopen: yB,
          mpunct: yB,
          minner: yB
        }
      }, Vqh = {
        mord: {
          mop: yB
        },
        mop: {
          mord: yB,
          mop: yB
        },
        mbin: {},
        mrel: {},
        mopen: {},
        mclose: {
          mop: yB
        },
        mpunct: {},
        minner: {
          mop: yB
        }
      }, Yba = {}, jfi = {}, $fi = {}, Hfi = function (e) {
        return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
      }, KW = function (e) {
        return e.type === "ordgroup" ? e.body : [e];
      }, Kqh = new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), Yqh = new Set(["rightmost", "mrel", "mclose", "mpunct"]), Xqh = {
        display: J0.DISPLAY,
        text: J0.TEXT,
        script: J0.SCRIPT,
        scriptscript: J0.SCRIPTSCRIPT
      }, Qqh = {
        mord: "mord",
        mop: "mop",
        mbin: "mbin",
        mrel: "mrel",
        mopen: "mopen",
        mclose: "mclose",
        mpunct: "mpunct",
        minner: "minner"
      }, qz = function (e, n, i, r) {
        r === void 0 && (r = [null, null]);
        for (var s = [], o = 0; o < e.length; o++) {
          var a = bM(e[o], n);
          if (a instanceof f$t) {
            var l = a.children;
            s.push(...l);
          } else s.push(a);
        }
        if (qba(s), !i) return s;
        var c = n;
        if (e.length === 1) {
          var u = e[0];
          u.type === "sizing" ? c = n.havingSize(u.size) : u.type === "styling" && (c = n.havingStyle(Xqh[u.style]));
        }
        var d = Ap([r[0] || "leftmost"], [], n),
          h = Ap([r[1] || "rightmost"], [], n),
          p = i === "root";
        return x4r(s, (f, g) => {
          var _ = g.classes[0],
            b = f.classes[0];
          _ === "mbin" && Yqh.has(b) ? g.classes[0] = "mord" : b === "mbin" && Kqh.has(_) && (f.classes[0] = "mord");
        }, {
          node: d
        }, h, p), x4r(s, (f, g) => {
          var _,
            b,
            y = R4r(g),
            S = R4r(f),
            k = y && S ? f.hasClass("mtight") ? (_ = Vqh[y]) == null ? void 0 : _[S] : (b = zqh[y]) == null ? void 0 : b[S] : null;
          if (k) return zba(k, c);
        }, {
          node: d
        }, h, p), s;
      }, x4r = function (e, n, i, r, s) {
        r && e.push(r);
        for (var o = 0; o < e.length; o++) {
          var a = e[o],
            l = Xba(a);
          if (l) {
            x4r(l.children, n, i, null, s);
            continue;
          }
          var c = !a.hasClass("mspace");
          if (c) {
            var u = n(a, i.node);
            u && (i.insertAfter ? i.insertAfter(u) : (e.unshift(u), o++));
          }
          c ? i.node = a : s && a.hasClass("newline") && (i.node = Ap(["leftmost"])), i.insertAfter = (d => h => {
            e.splice(d + 1, 0, h), o++;
          })(o);
        }
        r && e.pop();
      }, Xba = function (e) {
        return e instanceof f$t || e instanceof Pfi || e instanceof g$t && e.hasClass("enclosing") ? e : null;
      }, A4r = function (e, n) {
        var i = Xba(e);
        if (i) {
          var r = i.children;
          if (r.length) {
            if (n === "right") return A4r(r[r.length - 1], "right");
            if (n === "left") return A4r(r[0], "left");
          }
        }
        return e;
      }, R4r = function (e, n) {
        if (!e) return null;
        n && (e = A4r(e, n));
        var i = e.classes[0];
        return Qqh[i] || null;
      }, ckn = function (e, n) {
        var i = ["nulldelimiter"].concat(e.baseSizingClasses());
        return Ap(n.concat(i));
      }, bM = function (e, n, i) {
        if (!e) return Ap();
        if (jfi[e.type]) {
          var r = jfi[e.type](e, n);
          if (i && n.size !== i.size) {
            r = Ap(n.sizingClasses(i), [r], n);
            var s = n.sizeMultiplier / i.sizeMultiplier;
            r.height *= s, r.depth *= s;
          }
          return r;
        } else throw new Lm("Got group of unknown type: '" + e.type + "'");
      }, pm = class {
        constructor(t, e, n) {
          this.type = t, this.attributes = {}, this.children = e || [], this.classes = n || [];
        }
        setAttribute(t, e) {
          this.attributes[t] = e;
        }
        getAttribute(t) {
          return this.attributes[t];
        }
        toNode() {
          var t = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
          for (var e in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e) && t.setAttribute(e, this.attributes[e]);
          this.classes.length > 0 && (t.className = vrt(this.classes));
          for (var n = 0; n < this.children.length; n++) if (this.children[n] instanceof YW && this.children[n + 1] instanceof YW) {
            for (var i = this.children[n].toText() + this.children[++n].toText(); this.children[n + 1] instanceof YW;) i += this.children[++n].toText();
            t.appendChild(new YW(i).toNode());
          } else t.appendChild(this.children[n].toNode());
          return t;
        }
        toMarkup() {
          var t = "<" + this.type;
          for (var e in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e) && (t += " " + e + '="', t += Cne(this.attributes[e]), t += '"');
          this.classes.length > 0 && (t += ' class ="' + Cne(vrt(this.classes)) + '"'), t += ">";
          for (var n = 0; n < this.children.length; n++) t += this.children[n].toMarkup();
          return t += "</" + this.type + ">", t;
        }
        toText() {
          return this.children.map(t => t.toText()).join("");
        }
      }, YW = class {
        constructor(t) {
          this.text = t;
        }
        toNode() {
          return document.createTextNode(this.text);
        }
        toMarkup() {
          return Cne(this.toText());
        }
        toText() {
          return this.text;
        }
      }, Qba = class {
        constructor(t) {
          this.width = t, t >= .05555 && t <= .05556 ? this.character = "\u200A" : t >= .1666 && t <= .1667 ? this.character = "\u2009" : t >= .2222 && t <= .2223 ? this.character = "\u2005" : t >= .2777 && t <= .2778 ? this.character = "\u2005\u200A" : t >= -.05556 && t <= -.05555 ? this.character = "\u200A\u2063" : t >= -.1667 && t <= -.1666 ? this.character = "\u2009\u2063" : t >= -.2223 && t <= -.2222 ? this.character = "\u205F\u2063" : t >= -.2778 && t <= -.2777 ? this.character = "\u2005\u2063" : this.character = null;
        }
        toNode() {
          if (this.character) return document.createTextNode(this.character);
          var t = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
          return t.setAttribute("width", Jm(this.width)), t;
        }
        toMarkup() {
          return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + Jm(this.width) + '"/>';
        }
        toText() {
          return this.character ? this.character : " ";
        }
      }, Zqh = new Set(["\\imath", "\\jmath"]), Jqh = new Set(["mrow", "mtable"]), X0e = function (e, n, i) {
        return A4[n][e] && A4[n][e].replace && e.charCodeAt(0) !== 55349 && !(Uba.hasOwnProperty(e) && i && (i.fontFamily && i.fontFamily.slice(4, 6) === "tt" || i.font && i.font.slice(4, 6) === "tt")) && (e = A4[n][e].replace), new YW(e);
      }, P4r = function (e) {
        return e.length === 1 ? e[0] : new pm("mrow", e);
      }, M4r = function (e, n) {
        if (n.fontFamily === "texttt") return "monospace";
        if (n.fontFamily === "textsf") return n.fontShape === "textit" && n.fontWeight === "textbf" ? "sans-serif-bold-italic" : n.fontShape === "textit" ? "sans-serif-italic" : n.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
        if (n.fontShape === "textit" && n.fontWeight === "textbf") return "bold-italic";
        if (n.fontShape === "textit") return "italic";
        if (n.fontWeight === "textbf") return "bold";
        var i = n.font;
        if (!i || i === "mathnormal") return null;
        var r = e.mode;
        if (i === "mathit") return "italic";
        if (i === "boldsymbol") return e.type === "textord" ? "bold" : "bold-italic";
        if (i === "mathbf") return "bold";
        if (i === "mathbb") return "double-struck";
        if (i === "mathsfit") return "sans-serif-italic";
        if (i === "mathfrak") return "fraktur";
        if (i === "mathscr" || i === "mathcal") return "script";
        if (i === "mathsf") return "sans-serif";
        if (i === "mathtt") return "monospace";
        var s = e.text;
        if (Zqh.has(s)) return null;
        if (A4[r][s]) {
          var o = A4[r][s].replace;
          o && (s = o);
        }
        var a = I4r[i].fontName;
        return xba(s, a, r) ? I4r[i].variant : null;
      }, b_e = function (e, n, i) {
        if (e.length === 1) {
          var r = bO(e[0], n);
          return i && r instanceof pm && r.type === "mo" && (r.setAttribute("lspace", "0em"), r.setAttribute("rspace", "0em")), [r];
        }
        for (var s = [], o, a = 0; a < e.length; a++) {
          var l = bO(e[a], n);
          if (l instanceof pm && o instanceof pm) {
            if (l.type === "mtext" && o.type === "mtext" && l.getAttribute("mathvariant") === o.getAttribute("mathvariant")) {
              o.children.push(...l.children);
              continue;
            } else if (l.type === "mn" && o.type === "mn") {
              o.children.push(...l.children);
              continue;
            } else if (Rba(l) && o.type === "mn") {
              o.children.push(...l.children);
              continue;
            } else if (l.type === "mn" && Rba(o)) l.children = [...o.children, ...l.children], s.pop();else if ((l.type === "msup" || l.type === "msub") && l.children.length >= 1 && (o.type === "mn" || Rba(o))) {
              var c = l.children[0];
              c instanceof pm && c.type === "mn" && (c.children = [...o.children, ...c.children], s.pop());
            } else if (o.type === "mi" && o.children.length === 1) {
              var u = o.children[0];
              if (u instanceof YW && u.text === "\u0338" && (l.type === "mo" || l.type === "mi" || l.type === "mn")) {
                var d = l.children[0];
                d instanceof YW && d.text.length > 0 && (d.text = d.text.slice(0, 1) + "\u0338" + d.text.slice(1), s.pop());
              }
            }
          }
          s.push(l), o = l;
        }
        return s;
      }, Srt = function (e, n, i) {
        return P4r(b_e(e, n, i));
      }, bO = function (e, n) {
        if (!e) return new pm("mrow");
        if ($fi[e.type]) {
          var i = $fi[e.type](e, n);
          return i;
        } else throw new Lm("Got group of unknown type: '" + e.type + "'");
      }, ezh = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], Zba = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], Jba = function (e, n) {
        return n.size < 2 ? e : ezh[e - 1][n.size - 1];
      }, eya = class Jan {
        constructor(e) {
          this.style = e.style, this.color = e.color, this.size = e.size || Jan.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = Zba[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this._fontMetrics = void 0;
        }
        extend(e) {
          var n = {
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
          return Object.assign(n, e), new Jan(n);
        }
        havingStyle(e) {
          return this.style === e ? this : this.extend({
            style: e,
            size: Jba(this.textSize, e)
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
            sizeMultiplier: Zba[e - 1]
          });
        }
        havingBaseStyle(e) {
          e = e || this.style.text();
          var n = Jba(Jan.BASESIZE, e);
          return this.size === n && this.textSize === Jan.BASESIZE && this.style === e ? this : this.extend({
            style: e,
            size: n
          });
        }
        havingBaseSizing() {
          var e;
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
          return this.size !== Jan.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + Jan.BASESIZE] : [];
        }
        fontMetrics() {
          return this._fontMetrics || (this._fontMetrics = nG1(this.size)), this._fontMetrics;
        }
        getColor() {
          return this.phantom ? "transparent" : this.color;
        }
      }, eya.BASESIZE = 6, tya = function (e) {
        return new eya({
          style: e.displayMode ? J0.DISPLAY : J0.TEXT,
          maxSize: e.maxSize,
          minRuleThickness: e.minRuleThickness
        });
      }, nya = function (e, n) {
        if (n.displayMode) {
          var i = ["katex-display"];
          n.leqno && i.push("leqno"), n.fleqn && i.push("fleqn"), e = Ap(i, [e]);
        }
        return e;
      }, tzh = function (e, n, i) {
        var r = tya(i),
          s;
        if (i.output === "mathml") return aqh(e, n, r, i.displayMode, !0);
        if (i.output === "html") {
          var o = Aba(e, r);
          s = Ap(["katex"], [o]);
        } else {
          var a = aqh(e, n, r, i.displayMode, !1),
            l = Aba(e, r);
          s = Ap(["katex"], [a, l]);
        }
        return nya(s, i);
      }, nzh = function (e, n, i) {
        var r = tya(i),
          s = Aba(e, r),
          o = Ap(["katex"], [s]);
        return nya(o, i);
      }, izh = {
        widehat: "^",
        widecheck: "\u02C7",
        widetilde: "~",
        utilde: "~",
        overleftarrow: "\u2190",
        underleftarrow: "\u2190",
        xleftarrow: "\u2190",
        overrightarrow: "\u2192",
        underrightarrow: "\u2192",
        xrightarrow: "\u2192",
        underbrace: "\u23DF",
        overbrace: "\u23DE",
        underbracket: "\u23B5",
        overbracket: "\u23B4",
        overgroup: "\u23E0",
        undergroup: "\u23E1",
        overleftrightarrow: "\u2194",
        underleftrightarrow: "\u2194",
        xleftrightarrow: "\u2194",
        Overrightarrow: "\u21D2",
        xRightarrow: "\u21D2",
        overleftharpoon: "\u21BC",
        xleftharpoonup: "\u21BC",
        overrightharpoon: "\u21C0",
        xrightharpoonup: "\u21C0",
        xLeftarrow: "\u21D0",
        xLeftrightarrow: "\u21D4",
        xhookleftarrow: "\u21A9",
        xhookrightarrow: "\u21AA",
        xmapsto: "\u21A6",
        xrightharpoondown: "\u21C1",
        xleftharpoondown: "\u21BD",
        xrightleftharpoons: "\u21CC",
        xleftrightharpoons: "\u21CB",
        xtwoheadleftarrow: "\u219E",
        xtwoheadrightarrow: "\u21A0",
        xlongequal: "=",
        xtofrom: "\u21C4",
        xrightleftarrows: "\u21C4",
        xrightequilibrium: "\u21CC",
        xleftequilibrium: "\u21CB",
        "\\cdrightarrow": "\u2192",
        "\\cdleftarrow": "\u2190",
        "\\cdlongequal": "="
      }, Wfi = function (e) {
        var n = new pm("mo", [new YW(izh[e.replace(/^\\/, "")])]);
        return n.setAttribute("stretchy", "true"), n;
      }, rzh = {
        overrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
        overleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
        underrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
        underleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
        xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"],
        "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"],
        xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"],
        "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"],
        Overrightarrow: [["doublerightarrow"], .888, 560, "xMaxYMin"],
        xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"],
        xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"],
        overleftharpoon: [["leftharpoon"], .888, 522, "xMinYMin"],
        xleftharpoonup: [["leftharpoon"], .888, 522, "xMinYMin"],
        xleftharpoondown: [["leftharpoondown"], .888, 522, "xMinYMin"],
        overrightharpoon: [["rightharpoon"], .888, 522, "xMaxYMin"],
        xrightharpoonup: [["rightharpoon"], .888, 522, "xMaxYMin"],
        xrightharpoondown: [["rightharpoondown"], .888, 522, "xMaxYMin"],
        xlongequal: [["longequal"], .888, 334, "xMinYMin"],
        "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"],
        xtwoheadleftarrow: [["twoheadleftarrow"], .888, 334, "xMinYMin"],
        xtwoheadrightarrow: [["twoheadrightarrow"], .888, 334, "xMaxYMin"],
        overleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
        overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548],
        underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548],
        underleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
        xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522],
        xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560],
        xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716],
        xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716],
        xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522],
        xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522],
        overlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
        underlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
        overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440],
        underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410],
        overgroup: [["leftgroup", "rightgroup"], .888, 342],
        undergroup: [["leftgroupunder", "rightgroupunder"], .888, 342],
        xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522],
        xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528],
        xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901],
        xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716],
        xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716]
      }, szh = new Set(["widehat", "widecheck", "widetilde", "utilde"]), Gfi = function (e, n) {
        function i() {
          var a = 4e5,
            l = e.label.slice(1);
          if (szh.has(l)) {
            var c = e,
              u = c.base.type === "ordgroup" ? c.base.body.length : 1,
              d,
              h,
              p;
            if (u > 5) l === "widehat" || l === "widecheck" ? (d = 420, a = 2364, p = .42, h = l + "4") : (d = 312, a = 2340, p = .34, h = "tilde4");else {
              var f = [1, 1, 2, 2, 3, 3][u];
              l === "widehat" || l === "widecheck" ? (a = [0, 1062, 2364, 2364, 2364][f], d = [0, 239, 300, 360, 420][f], p = [0, .24, .3, .3, .36, .42][f], h = l + f) : (a = [0, 600, 1033, 2339, 2340][f], d = [0, 260, 286, 306, 312][f], p = [0, .26, .286, .3, .306, .34][f], h = "tilde" + f);
            }
            var g = new _rt(h),
              _ = new BWe([g], {
                width: "100%",
                height: Jm(p),
                viewBox: "0 0 " + a + " " + d,
                preserveAspectRatio: "none"
              });
            return {
              span: yrt([], [_], n),
              minWidth: 0,
              height: p
            };
          } else {
            var b = [],
              y = rzh[l],
              [S, k, w] = y,
              T = w / 1e3,
              I = S.length,
              A,
              P;
            if (I === 1) {
              var M = y[3];
              A = ["hide-tail"], P = [M];
            } else if (I === 2) A = ["halfarrow-left", "halfarrow-right"], P = ["xMinYMin", "xMaxYMin"];else if (I === 3) A = ["brace-left", "brace-center", "brace-right"], P = ["xMinYMin", "xMidYMin", "xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    ` + I + " children.");
            for (var N = 0; N < I; N++) {
              var O = new _rt(S[N]),
                U = new BWe([O], {
                  width: "400em",
                  height: Jm(T),
                  viewBox: "0 0 " + a + " " + w,
                  preserveAspectRatio: P[N] + " slice"
                }),
                j = yrt([A[N]], [U], n);
              if (I === 1) return {
                span: j,
                minWidth: k,
                height: T
              };
              j.style.height = Jm(T), b.push(j);
            }
            return {
              span: Ap(["stretchy"], b, n),
              minWidth: k,
              height: T
            };
          }
        }
        var {
          span: r,
          minWidth: s,
          height: o
        } = i();
        return r.height = o, r.style.height = Jm(o), s > 0 && (r.style.minWidth = Jm(s)), r;
      }