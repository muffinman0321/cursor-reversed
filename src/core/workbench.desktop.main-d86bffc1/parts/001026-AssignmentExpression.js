eIn = [["mathbf", "textbf", "Main-Bold"], ["mathbf", "textbf", "Main-Bold"], ["mathnormal", "textit", "Math-Italic"], ["mathnormal", "textit", "Math-Italic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["mathscr", "textscr", "Script-Regular"], ["", "", ""], ["", "", ""], ["", "", ""], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["", "", ""], ["", "", ""], ["mathtt", "texttt", "Typewriter-Regular"], ["mathtt", "texttt", "Typewriter-Regular"]], GAs = [["mathbf", "textbf", "Main-Bold"], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathtt", "texttt", "Typewriter-Regular"]], wHl = (e, t) => {
        var n = e.charCodeAt(0),
          i = e.charCodeAt(1),
          r = (n - 55296) * 1024 + (i - 56320) + 65536,
          s = t === "math" ? 0 : 1;
        if (119808 <= r && r < 120484) {
          var o = Math.floor((r - 119808) / 26);
          return [eIn[o][2], eIn[o][s]];
        } else if (120782 <= r && r <= 120831) {
          var a = Math.floor((r - 120782) / 10);
          return [GAs[a][2], GAs[a][s]];
        } else {
          if (r === 120485 || r === 120486) return [eIn[0][2], eIn[0][s]];
          if (120486 < r && r < 120782) return ["", ""];
          throw new Wh("Unsupported character: " + e);
        }
      }, tIn = function (t, n, i) {
        if (x2[i][t]) {
          var r = x2[i][t].replace;
          r && (t = r);
        }
        return {
          value: t,
          metrics: IAs(t, n, i)
        };
      }, SX = function (t, n, i, r, s) {
        var o = tIn(t, n, i),
          a = o.metrics;
        t = o.value;
        var c;
        if (a) {
          var l = a.italic;
          (i === "text" || r && r.font === "mathit") && (l = 0), c = new $se(t, a.height, a.depth, l, a.skew, a.width, s);
        } else typeof console < "u" && console.warn("No character metrics " + ("for '" + t + "' in style '" + n + "' and mode '" + i + "'")), c = new $se(t, 0, 0, 0, 0, 0, s);
        if (r) {
          c.maxFontSize = r.sizeMultiplier, r.style.isTight() && c.classes.push("mtight");
          var u = r.getColor();
          u && (c.style.color = u);
        }
        return c;
      }, UNi = function (t, n, i, r) {
        return r === void 0 && (r = []), i.font === "boldsymbol" && tIn(t, "Main-Bold", n).metrics ? SX(t, "Main-Bold", n, i, r.concat(["mathbf"])) : t === "\\" || x2[n][t].font === "main" ? SX(t, "Main-Regular", n, i, r) : SX(t, "AMS-Regular", n, i, r.concat(["amsrm"]));
      }, CHl = function (t, n, i, r, s) {
        return s !== "textord" && tIn(t, "Math-BoldItalic", n).metrics ? {
          fontName: "Math-BoldItalic",
          fontClass: "boldsymbol"
        } : {
          fontName: "Main-Bold",
          fontClass: "mathbf"
        };
      }, nIn = function (t, n, i) {
        var r = t.mode,
          s = t.text,
          o = ["mord"],
          a = r === "math" || r === "text" && n.font,
          c = a ? n.font : n.fontFamily,
          l = "",
          u = "";
        if (s.charCodeAt(0) === 55349 && ([l, u] = wHl(s, r)), l.length > 0) return SX(s, l, r, n, o.concat(u));
        if (c) {
          var h, p;
          if (c === "boldsymbol") {
            var g = CHl(s, r, n, o, i);
            h = g.fontName, p = [g.fontClass];
          } else a ? (h = HNi[c].fontName, p = [c]) : (h = iIn(c, n.fontWeight, n.fontShape), p = [c, n.fontWeight, n.fontShape]);
          if (tIn(s, h, r).metrics) return SX(s, h, r, n, o.concat(p));
          if (BAs.hasOwnProperty(s) && h.slice(0, 10) === "Typewriter") {
            for (var f = [], v = 0; v < s.length; v++) f.push(SX(s[v], h, r, n, o.concat(p)));
            return ePe(f);
          }
        }
        if (i === "mathord") return SX(s, "Math-Italic", r, n, o.concat(["mathnormal"]));
        if (i === "textord") {
          var b = x2[r][s] && x2[r][s].font;
          if (b === "ams") {
            var y = iIn("amsrm", n.fontWeight, n.fontShape);
            return SX(s, y, r, n, o.concat("amsrm", n.fontWeight, n.fontShape));
          } else if (b === "main" || !b) {
            var w = iIn("textrm", n.fontWeight, n.fontShape);
            return SX(s, w, r, n, o.concat(n.fontWeight, n.fontShape));
          } else {
            var E = iIn(b, n.fontWeight, n.fontShape);
            return SX(s, E, r, n, o.concat(E, n.fontWeight, n.fontShape));
          }
        } else throw new Error("unexpected type: " + i + " in makeOrd");
      }, THl = (e, t) => {
        if (D4e(e.classes) !== D4e(t.classes) || e.skew !== t.skew || e.maxFontSize !== t.maxFontSize || e.italic !== 0 && e.hasClass("mathnormal")) return !1;
        if (e.classes.length === 1) {
          var n = e.classes[0];
          if (n === "mbin" || n === "mord") return !1;
        }
        for (var i of Object.keys(e.style)) if (e.style[i] !== t.style[i]) return !1;
        for (var r of Object.keys(t.style)) if (e.style[r] !== t.style[r]) return !1;
        return !0;
      }, jAs = e => {
        for (var t = 0; t < e.length - 1; t++) {
          var n = e[t],
            i = e[t + 1];
          n instanceof $se && i instanceof $se && THl(n, i) && (n.text += i.text, n.height = Math.max(n.height, i.height), n.depth = Math.max(n.depth, i.depth), n.italic = i.italic, e.splice(t + 1, 1), t--);
        }
        return e;
      }, $Ni = function (t) {
        for (var n = 0, i = 0, r = 0, s = 0; s < t.children.length; s++) {
          var o = t.children[s];
          o.height > n && (n = o.height), o.depth > i && (i = o.depth), o.maxFontSize > r && (r = o.maxFontSize);
        }
        t.height = n, t.depth = i, t.maxFontSize = r;
      }, Vd = function (t, n, i, r) {
        var s = new jbt(t, n, i, r);
        return $Ni(s), s;
      }, N4e = (e, t, n, i) => new jbt(e, t, n, i), qbt = function (t, n, i) {
        var r = Vd([t], [], n);
        return r.height = Math.max(i || n.fontMetrics().defaultRuleThickness, n.minRuleThickness), r.style.borderBottomWidth = Qh(r.height), r.maxFontSize = 1, r;
      }, EHl = function (t, n, i, r) {
        var s = new YEn(t, n, i, r);
        return $Ni(s), s;
      }, ePe = function (t) {
        var n = new Gbt(t);
        return $Ni(n), n;
      }, zbt = function (t, n) {
        return t instanceof Gbt ? Vd([], [t], n) : t;
      }, IHl = function (t) {
        if (t.positionType === "individualShift") {
          for (var n = t.children, i = [n[0]], r = -n[0].shift - n[0].elem.depth, s = r, o = 1; o < n.length; o++) {
            var a = -n[o].shift - s - n[o].elem.depth,
              c = a - (n[o - 1].elem.height + n[o - 1].elem.depth);
            s = s + a, i.push({
              type: "kern",
              size: c
            }), i.push(n[o]);
          }
          return {
            children: i,
            depth: r
          };
        }
        var l;
        if (t.positionType === "top") {
          for (var u = t.positionData, h = 0; h < t.children.length; h++) {
            var p = t.children[h];
            u -= p.type === "kern" ? p.size : p.elem.height + p.elem.depth;
          }
          l = u;
        } else if (t.positionType === "bottom") l = -t.positionData;else {
          var g = t.children[0];
          if (g.type !== "elem") throw new Error('First child must have type "elem".');
          if (t.positionType === "shift") l = -g.elem.depth - t.positionData;else if (t.positionType === "firstBaseline") l = -g.elem.depth;else throw new Error("Invalid positionType " + t.positionType + ".");
        }
        return {
          children: t.children,
          depth: l
        };
      }, Ex = function (t, n) {
        for (var {
            children: i,
            depth: r
          } = IHl(t), s = 0, o = 0; o < i.length; o++) {
          var a = i[o];
          if (a.type === "elem") {
            var c = a.elem;
            s = Math.max(s, c.maxFontSize, c.height);
          }
        }
        s += 2;
        var l = Vd(["pstrut"], []);
        l.style.height = Qh(s);
        for (var u = [], h = r, p = r, g = r, f = 0; f < i.length; f++) {
          var v = i[f];
          if (v.type === "kern") g += v.size;else {
            var b = v.elem,
              y = v.wrapperClasses || [],
              w = v.wrapperStyle || {},
              E = Vd(y, [l, b], void 0, w);
            E.style.top = Qh(-s - g - b.depth), v.marginLeft && (E.style.marginLeft = v.marginLeft), v.marginRight && (E.style.marginRight = v.marginRight), u.push(E), g += b.height + b.depth;
          }
          h = Math.min(h, g), p = Math.max(p, g);
        }
        var x = Vd(["vlist"], u);
        x.style.height = Qh(p);
        var A;
        if (h < 0) {
          var M = Vd([], []),
            D = Vd(["vlist"], [M]);
          D.style.height = Qh(-h);
          var L = Vd(["vlist-s"], [new $se("\u200B")]);
          A = [Vd(["vlist-r"], [x, L]), Vd(["vlist-r"], [D])];
        } else A = [Vd(["vlist-r"], [x])];
        var O = Vd(["vlist-t"], A);
        return A.length === 2 && O.classes.push("vlist-t2"), O.height = p, O.depth = -h, O;
      }, VAs = (e, t) => {
        var n = Vd(["mspace"], [], t),
          i = dF(e, t);
        return n.style.marginRight = Qh(i), n;
      }, iIn = function (t, n, i) {
        var r = "";
        switch (t) {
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
            r = t;
        }
        var s;
        return n === "textbf" && i === "textit" ? s = "BoldItalic" : n === "textbf" ? s = "Bold" : n === "textit" ? s = "Italic" : s = "Regular", r + "-" + s;
      }, HNi = {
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
      }, qAs = {
        vec: ["vec", .471, .714],
        oiintSize1: ["oiintSize1", .957, .499],
        oiintSize2: ["oiintSize2", 1.472, .659],
        oiiintSize1: ["oiiintSize1", 1.304, .499],
        oiiintSize2: ["oiiintSize2", 1.98, .659]
      }, zAs = function (t, n) {
        var [i, r, s] = qAs[t],
          o = new P4e(i),
          a = new QDe([o], {
            width: Qh(r),
            height: Qh(s),
            style: "width:" + Qh(r),
            viewBox: "0 0 " + 1e3 * r + " " + 1e3 * s,
            preserveAspectRatio: "xMinYMin"
          }),
          c = N4e(["overlay"], [a], n);
        return c.height = s, c.style.height = Qh(s), c.style.width = Qh(r), c;
      }, hF = {
        number: 3,
        unit: "mu"
      }, vQe = {
        number: 4,
        unit: "mu"
      }, tPe = {
        number: 5,
        unit: "mu"
      }, xHl = {
        mord: {
          mop: hF,
          mbin: vQe,
          mrel: tPe,
          minner: hF
        },
        mop: {
          mord: hF,
          mop: hF,
          mrel: tPe,
          minner: hF
        },
        mbin: {
          mord: vQe,
          mop: vQe,
          mopen: vQe,
          minner: vQe
        },
        mrel: {
          mord: tPe,
          mop: tPe,
          mopen: tPe,
          minner: tPe
        },
        mopen: {},
        mclose: {
          mop: hF,
          mbin: vQe,
          mrel: tPe,
          minner: hF
        },
        mpunct: {
          mord: hF,
          mop: hF,
          mrel: tPe,
          mopen: hF,
          mclose: hF,
          mpunct: hF,
          minner: hF
        },
        minner: {
          mord: hF,
          mop: hF,
          mbin: vQe,
          mrel: tPe,
          mopen: hF,
          mpunct: hF,
          minner: hF
        }
      }, AHl = {
        mord: {
          mop: hF
        },
        mop: {
          mord: hF,
          mop: hF
        },
        mbin: {},
        mrel: {},
        mopen: {},
        mclose: {
          mop: hF
        },
        mpunct: {},
        minner: {
          mop: hF
        }
      }, KAs = {}, rIn = {}, sIn = {}, oIn = function (t) {
        return t.type === "ordgroup" && t.body.length === 1 ? t.body[0] : t;
      }, K6 = function (t) {
        return t.type === "ordgroup" ? t.body : [t];
      }, RHl = new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), MHl = new Set(["rightmost", "mrel", "mclose", "mpunct"]), DHl = {
        display: kS.DISPLAY,
        text: kS.TEXT,
        script: kS.SCRIPT,
        scriptscript: kS.SCRIPTSCRIPT
      }, PHl = {
        mord: "mord",
        mop: "mop",
        mbin: "mbin",
        mrel: "mrel",
        mopen: "mopen",
        mclose: "mclose",
        mpunct: "mpunct",
        minner: "minner"
      }, a8 = function (t, n, i, r) {
        r === void 0 && (r = [null, null]);
        for (var s = [], o = 0; o < t.length; o++) {
          var a = Ix(t[o], n);
          if (a instanceof Gbt) {
            var c = a.children;
            s.push(...c);
          } else s.push(a);
        }
        if (jAs(s), !i) return s;
        var l = n;
        if (t.length === 1) {
          var u = t[0];
          u.type === "sizing" ? l = n.havingSize(u.size) : u.type === "styling" && (l = n.havingStyle(DHl[u.style]));
        }
        var h = Vd([r[0] || "leftmost"], [], n),
          p = Vd([r[1] || "rightmost"], [], n),
          g = i === "root";
        return WNi(s, (f, v) => {
          var b = v.classes[0],
            y = f.classes[0];
          b === "mbin" && MHl.has(y) ? v.classes[0] = "mord" : y === "mbin" && RHl.has(b) && (f.classes[0] = "mord");
        }, {
          node: h
        }, p, g), WNi(s, (f, v) => {
          var b,
            y,
            w = jNi(v),
            E = jNi(f),
            x = w && E ? f.hasClass("mtight") ? (b = AHl[w]) == null ? void 0 : b[E] : (y = xHl[w]) == null ? void 0 : y[E] : null;
          if (x) return VAs(x, l);
        }, {
          node: h
        }, p, g), s;
      }, WNi = function (t, n, i, r, s) {
        r && t.push(r);
        for (var o = 0; o < t.length; o++) {
          var a = t[o],
            c = YAs(a);
          if (c) {
            WNi(c.children, n, i, null, s);
            continue;
          }
          var l = !a.hasClass("mspace");
          if (l) {
            var u = n(a, i.node);
            u && (i.insertAfter ? i.insertAfter(u) : (t.unshift(u), o++));
          }
          l ? i.node = a : s && a.hasClass("newline") && (i.node = Vd(["leftmost"])), i.insertAfter = (h => p => {
            t.splice(h + 1, 0, p), o++;
          })(o);
        }
        r && t.pop();
      }, YAs = function (t) {
        return t instanceof Gbt || t instanceof YEn || t instanceof jbt && t.hasClass("enclosing") ? t : null;
      }, GNi = function (t, n) {
        var i = YAs(t);
        if (i) {
          var r = i.children;
          if (r.length) {
            if (n === "right") return GNi(r[r.length - 1], "right");
            if (n === "left") return GNi(r[0], "left");
          }
        }
        return t;
      }, jNi = function (t, n) {
        if (!t) return null;
        n && (t = GNi(t, n));
        var i = t.classes[0];
        return PHl[i] || null;
      }, n8t = function (t, n) {
        var i = ["nulldelimiter"].concat(t.baseSizingClasses());
        return Vd(n.concat(i));
      }, Ix = function (t, n, i) {
        if (!t) return Vd();
        if (rIn[t.type]) {
          var r = rIn[t.type](t, n);
          if (i && n.size !== i.size) {
            r = Vd(n.sizingClasses(i), [r], n);
            var s = n.sizeMultiplier / i.sizeMultiplier;
            r.height *= s, r.depth *= s;
          }
          return r;
        } else throw new Wh("Got group of unknown type: '" + t.type + "'");
      }, xh = class {
        constructor(e, t, n) {
          this.type = e, this.attributes = {}, this.children = t || [], this.classes = n || [];
        }
        setAttribute(e, t) {
          this.attributes[e] = t;
        }
        getAttribute(e) {
          return this.attributes[e];
        }
        toNode() {
          var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
          for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && e.setAttribute(t, this.attributes[t]);
          this.classes.length > 0 && (e.className = D4e(this.classes));
          for (var n = 0; n < this.children.length; n++) if (this.children[n] instanceof Y6 && this.children[n + 1] instanceof Y6) {
            for (var i = this.children[n].toText() + this.children[++n].toText(); this.children[n + 1] instanceof Y6;) i += this.children[++n].toText();
            e.appendChild(new Y6(i).toNode());
          } else e.appendChild(this.children[n].toNode());
          return e;
        }
        toMarkup() {
          var e = "<" + this.type;
          for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && (e += " " + t + '="', e += uq(this.attributes[t]), e += '"');
          this.classes.length > 0 && (e += ' class ="' + uq(D4e(this.classes)) + '"'), e += ">";
          for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
          return e += "</" + this.type + ">", e;
        }
        toText() {
          return this.children.map(e => e.toText()).join("");
        }
      }, Y6 = class {
        constructor(e) {
          this.text = e;
        }
        toNode() {
          return document.createTextNode(this.text);
        }
        toMarkup() {
          return uq(this.toText());
        }
        toText() {
          return this.text;
        }
      }, XAs = class {
        constructor(e) {
          this.width = e, e >= .05555 && e <= .05556 ? this.character = "\u200A" : e >= .1666 && e <= .1667 ? this.character = "\u2009" : e >= .2222 && e <= .2223 ? this.character = "\u2005" : e >= .2777 && e <= .2778 ? this.character = "\u2005\u200A" : e >= -.05556 && e <= -.05555 ? this.character = "\u200A\u2063" : e >= -.1667 && e <= -.1666 ? this.character = "\u2009\u2063" : e >= -.2223 && e <= -.2222 ? this.character = "\u205F\u2063" : e >= -.2778 && e <= -.2777 ? this.character = "\u2005\u2063" : this.character = null;
        }
        toNode() {
          if (this.character) return document.createTextNode(this.character);
          var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
          return e.setAttribute("width", Qh(this.width)), e;
        }
        toMarkup() {
          return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + Qh(this.width) + '"/>';
        }
        toText() {
          return this.character ? this.character : " ";
        }
      }, LHl = new Set(["\\imath", "\\jmath"]), NHl = new Set(["mrow", "mtable"]), pde = function (t, n, i) {
        return x2[n][t] && x2[n][t].replace && t.charCodeAt(0) !== 55349 && !(BAs.hasOwnProperty(t) && i && (i.fontFamily && i.fontFamily.slice(4, 6) === "tt" || i.font && i.font.slice(4, 6) === "tt")) && (t = x2[n][t].replace), new Y6(t);
      }, VNi = function (t) {
        return t.length === 1 ? t[0] : new xh("mrow", t);
      }, qNi = function (t, n) {
        if (n.fontFamily === "texttt") return "monospace";
        if (n.fontFamily === "textsf") return n.fontShape === "textit" && n.fontWeight === "textbf" ? "sans-serif-bold-italic" : n.fontShape === "textit" ? "sans-serif-italic" : n.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
        if (n.fontShape === "textit" && n.fontWeight === "textbf") return "bold-italic";
        if (n.fontShape === "textit") return "italic";
        if (n.fontWeight === "textbf") return "bold";
        var i = n.font;
        if (!i || i === "mathnormal") return null;
        var r = t.mode;
        if (i === "mathit") return "italic";
        if (i === "boldsymbol") return t.type === "textord" ? "bold" : "bold-italic";
        if (i === "mathbf") return "bold";
        if (i === "mathbb") return "double-struck";
        if (i === "mathsfit") return "sans-serif-italic";
        if (i === "mathfrak") return "fraktur";
        if (i === "mathscr" || i === "mathcal") return "script";
        if (i === "mathsf") return "sans-serif";
        if (i === "mathtt") return "monospace";
        var s = t.text;
        if (LHl.has(s)) return null;
        if (x2[r][s]) {
          var o = x2[r][s].replace;
          o && (s = o);
        }
        var a = HNi[i].fontName;
        return IAs(s, a, r) ? HNi[i].variant : null;
      }, Wse = function (t, n, i) {
        if (t.length === 1) {
          var r = OD(t[0], n);
          return i && r instanceof xh && r.type === "mo" && (r.setAttribute("lspace", "0em"), r.setAttribute("rspace", "0em")), [r];
        }
        for (var s = [], o, a = 0; a < t.length; a++) {
          var c = OD(t[a], n);
          if (c instanceof xh && o instanceof xh) {
            if (c.type === "mtext" && o.type === "mtext" && c.getAttribute("mathvariant") === o.getAttribute("mathvariant")) {
              o.children.push(...c.children);
              continue;
            } else if (c.type === "mn" && o.type === "mn") {
              o.children.push(...c.children);
              continue;
            } else if (AAs(c) && o.type === "mn") {
              o.children.push(...c.children);
              continue;
            } else if (c.type === "mn" && AAs(o)) c.children = [...o.children, ...c.children], s.pop();else if ((c.type === "msup" || c.type === "msub") && c.children.length >= 1 && (o.type === "mn" || AAs(o))) {
              var l = c.children[0];
              l instanceof xh && l.type === "mn" && (l.children = [...o.children, ...l.children], s.pop());
            } else if (o.type === "mi" && o.children.length === 1) {
              var u = o.children[0];
              if (u instanceof Y6 && u.text === "\u0338" && (c.type === "mo" || c.type === "mi" || c.type === "mn")) {
                var h = c.children[0];
                h instanceof Y6 && h.text.length > 0 && (h.text = h.text.slice(0, 1) + "\u0338" + h.text.slice(1), s.pop());
              }
            }
          }
          s.push(c), o = c;
        }
        return s;
      }, O4e = function (t, n, i) {
        return VNi(Wse(t, n, i));
      }, OD = function (t, n) {
        if (!t) return new xh("mrow");
        if (sIn[t.type]) {
          var i = sIn[t.type](t, n);
          return i;
        } else throw new Wh("Got group of unknown type: '" + t.type + "'");
      }, OHl = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], ZAs = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], QAs = function (t, n) {
        return n.size < 2 ? t : OHl[t - 1][n.size - 1];
      }, JAs = class zDt {
        constructor(t) {
          this.style = t.style, this.color = t.color, this.size = t.size || zDt.BASESIZE, this.textSize = t.textSize || this.size, this.phantom = !!t.phantom, this.font = t.font || "", this.fontFamily = t.fontFamily || "", this.fontWeight = t.fontWeight || "", this.fontShape = t.fontShape || "", this.sizeMultiplier = ZAs[this.size - 1], this.maxSize = t.maxSize, this.minRuleThickness = t.minRuleThickness, this._fontMetrics = void 0;
        }
        extend(t) {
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
          return Object.assign(n, t), new zDt(n);
        }
        havingStyle(t) {
          return this.style === t ? this : this.extend({
            style: t,
            size: QAs(this.textSize, t)
          });
        }
        havingCrampedStyle() {
          return this.havingStyle(this.style.cramp());
        }
        havingSize(t) {
          return this.size === t && this.textSize === t ? this : this.extend({
            style: this.style.text(),
            size: t,
            textSize: t,
            sizeMultiplier: ZAs[t - 1]
          });
        }
        havingBaseStyle(t) {
          t = t || this.style.text();
          var n = QAs(zDt.BASESIZE, t);
          return this.size === n && this.textSize === zDt.BASESIZE && this.style === t ? this : this.extend({
            style: t,
            size: n
          });
        }
        havingBaseSizing() {
          var t;
          switch (this.style.id) {
            case 4:
            case 5:
              t = 3;
              break;
            case 6:
            case 7:
              t = 1;
              break;
            default:
              t = 6;
          }
          return this.extend({
            style: this.style.text(),
            size: t
          });
        }
        withColor(t) {
          return this.extend({
            color: t
          });
        }
        withPhantom() {
          return this.extend({
            phantom: !0
          });
        }
        withFont(t) {
          return this.extend({
            font: t
          });
        }
        withTextFontFamily(t) {
          return this.extend({
            fontFamily: t,
            font: ""
          });
        }
        withTextFontWeight(t) {
          return this.extend({
            fontWeight: t,
            font: ""
          });
        }
        withTextFontShape(t) {
          return this.extend({
            fontShape: t,
            font: ""
          });
        }
        sizingClasses(t) {
          return t.size !== this.size ? ["sizing", "reset-size" + t.size, "size" + this.size] : [];
        }
        baseSizingClasses() {
          return this.size !== zDt.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + zDt.BASESIZE] : [];
        }
        fontMetrics() {
          return this._fontMetrics || (this._fontMetrics = bPf(this.size)), this._fontMetrics;
        }
        getColor() {
          return this.phantom ? "transparent" : this.color;
        }
      }, JAs.BASESIZE = 6, eRs = function (t) {
        return new JAs({
          style: t.displayMode ? kS.DISPLAY : kS.TEXT,
          maxSize: t.maxSize,
          minRuleThickness: t.minRuleThickness
        });
      }, tRs = function (t, n) {
        if (n.displayMode) {
          var i = ["katex-display"];
          n.leqno && i.push("leqno"), n.fleqn && i.push("fleqn"), t = Vd(i, [t]);
        }
        return t;
      }, FHl = function (t, n, i) {
        var r = eRs(i),
          s;
        if (i.output === "mathml") return G$l(t, n, r, i.displayMode, !0);
        if (i.output === "html") {
          var o = xAs(t, r);
          s = Vd(["katex"], [o]);
        } else {
          var a = G$l(t, n, r, i.displayMode, !1),
            c = xAs(t, r);
          s = Vd(["katex"], [a, c]);
        }
        return tRs(s, i);
      }, BHl = function (t, n, i) {
        var r = eRs(i),
          s = xAs(t, r),
          o = Vd(["katex"], [s]);
        return tRs(o, i);
      }, UHl = {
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
      }, aIn = function (t) {
        var n = new xh("mo", [new Y6(UHl[t.replace(/^\\/, "")])]);
        return n.setAttribute("stretchy", "true"), n;
      }, $Hl = {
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
      }, HHl = new Set(["widehat", "widecheck", "widetilde", "utilde"]), cIn = function (t, n) {
        function i() {
          var a = 4e5,
            c = t.label.slice(1);
          if (HHl.has(c)) {
            var l = t,
              u = l.base.type === "ordgroup" ? l.base.body.length : 1,
              h,
              p,
              g;
            if (u > 5) c === "widehat" || c === "widecheck" ? (h = 420, a = 2364, g = .42, p = c + "4") : (h = 312, a = 2340, g = .34, p = "tilde4");else {
              var f = [1, 1, 2, 2, 3, 3][u];
              c === "widehat" || c === "widecheck" ? (a = [0, 1062, 2364, 2364, 2364][f], h = [0, 239, 300, 360, 420][f], g = [0, .24, .3, .3, .36, .42][f], p = c + f) : (a = [0, 600, 1033, 2339, 2340][f], h = [0, 260, 286, 306, 312][f], g = [0, .26, .286, .3, .306, .34][f], p = "tilde" + f);
            }
            var v = new P4e(p),
              b = new QDe([v], {
                width: "100%",
                height: Qh(g),
                viewBox: "0 0 " + a + " " + h,
                preserveAspectRatio: "none"
              });
            return {
              span: N4e([], [b], n),
              minWidth: 0,
              height: g
            };
          } else {
            var y = [],
              w = $Hl[c],
              [E, x, A] = w,
              M = A / 1e3,
              D = E.length,
              L,
              O;
            if (D === 1) {
              var F = w[3];
              L = ["hide-tail"], O = [F];
            } else if (D === 2) L = ["halfarrow-left", "halfarrow-right"], O = ["xMinYMin", "xMaxYMin"];else if (D === 3) L = ["brace-left", "brace-center", "brace-right"], O = ["xMinYMin", "xMidYMin", "xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    ` + D + " children.");
            for (var H = 0; H < D; H++) {
              var B = new P4e(E[H]),
                G = new QDe([B], {
                  width: "400em",
                  height: Qh(M),
                  viewBox: "0 0 " + a + " " + A,
                  preserveAspectRatio: O[H] + " slice"
                }),
                j = N4e([L[H]], [G], n);
              if (D === 1) return {
                span: j,
                minWidth: x,
                height: M
              };
              j.style.height = Qh(M), y.push(j);
            }
            return {
              span: Vd(["stretchy"], y, n),
              minWidth: x,
              height: M
            };
          }
        }
        var {
          span: r,
          minWidth: s,
          height: o
        } = i();
        return r.height = o, r.style.height = Qh(o), s > 0 && (r.style.minWidth = Qh(s)), r;
      }