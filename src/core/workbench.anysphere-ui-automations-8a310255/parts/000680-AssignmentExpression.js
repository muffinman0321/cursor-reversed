xge = [["mathbf", "textbf", "Main-Bold"], ["mathbf", "textbf", "Main-Bold"], ["mathnormal", "textit", "Math-Italic"], ["mathnormal", "textit", "Math-Italic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["mathscr", "textscr", "Script-Regular"], ["", "", ""], ["", "", ""], ["", "", ""], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathboldfrak", "textboldfrak", "Fraktur-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["", "", ""], ["", "", ""], ["mathtt", "texttt", "Typewriter-Regular"], ["mathtt", "texttt", "Typewriter-Regular"]], cBt = [["mathbf", "textbf", "Main-Bold"], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathtt", "texttt", "Typewriter-Regular"]], N7r = i((r, e) => {
        var a = r.charCodeAt(0),
          s = r.charCodeAt(1),
          l = (a - 55296) * 1024 + (s - 56320) + 65536,
          u = e === "math" ? 0 : 1;
        if (119808 <= l && l < 120484) {
          var p = Math.floor((l - 119808) / 26);
          return [xge[p][2], xge[p][u]];
        } else if (120782 <= l && l <= 120831) {
          var m = Math.floor((l - 120782) / 10);
          return [cBt[m][2], cBt[m][u]];
        } else {
          if (l === 120485 || l === 120486) return [xge[0][2], xge[0][u]];
          if (120486 < l && l < 120782) return ["", ""];
          throw new Fi("Unsupported character: " + r);
        }
      }, "wideCharacterFont"), Cge = i(function (e, a, s) {
        if (mm[s][e]) {
          var l = mm[s][e].replace;
          l && (e = l);
        }
        return {
          value: e,
          metrics: GPe(e, a, s)
        };
      }, "lookupSymbol"), Zy = i(function (e, a, s, l, u) {
        var p = Cge(e, a, s),
          m = p.metrics;
        e = p.value;
        var b;
        if (m) {
          var g = m.italic;
          (s === "text" || l && l.font === "mathit") && (g = 0), b = new ov(e, m.height, m.depth, g, m.skew, m.width, u);
        } else typeof console < "u" && console.warn("No character metrics " + ("for '" + e + "' in style '" + a + "' and mode '" + s + "'")), b = new ov(e, 0, 0, 0, 0, 0, u);
        if (l) {
          b.maxFontSize = l.sizeMultiplier, l.style.isTight() && b.classes.push("mtight");
          var _ = l.getColor();
          _ && (b.style.color = _);
        }
        return b;
      }, "makeSymbol"), cje = i(function (e, a, s, l) {
        return l === void 0 && (l = []), s.font === "boldsymbol" && Cge(e, "Main-Bold", a).metrics ? Zy(e, "Main-Bold", a, s, l.concat(["mathbf"])) : e === "\\" || mm[a][e].font === "main" ? Zy(e, "Main-Regular", a, s, l) : Zy(e, "AMS-Regular", a, s, l.concat(["amsrm"]));
      }, "mathsym"), R7r = i(function (e, a, s, l, u) {
        return u !== "textord" && Cge(e, "Math-BoldItalic", a).metrics ? {
          fontName: "Math-BoldItalic",
          fontClass: "boldsymbol"
        } : {
          fontName: "Main-Bold",
          fontClass: "mathbf"
        };
      }, "boldsymbol"), Sge = i(function (e, a, s) {
        var l = e.mode,
          u = e.text,
          p = ["mord"],
          m = l === "math" || l === "text" && a.font,
          b = m ? a.font : a.fontFamily,
          g = "",
          _ = "";
        if (u.charCodeAt(0) === 55349 && ([g, _] = N7r(u, l)), g.length > 0) return Zy(u, g, l, a, p.concat(_));
        if (b) {
          var k, x;
          if (b === "boldsymbol") {
            var C = R7r(u, l, a, p, s);
            k = C.fontName, x = [C.fontClass];
          } else m ? (k = uje[b].fontName, x = [b]) : (k = Ege(b, a.fontWeight, a.fontShape), x = [b, a.fontWeight, a.fontShape]);
          if (Cge(u, k, l).metrics) return Zy(u, k, l, a, p.concat(x));
          if (rBt.hasOwnProperty(u) && k.slice(0, 10) === "Typewriter") {
            for (var E = [], A = 0; A < u.length; A++) E.push(Zy(u[A], k, l, a, p.concat(x)));
            return a8(E);
          }
        }
        if (s === "mathord") return Zy(u, "Math-Italic", l, a, p.concat(["mathnormal"]));
        if (s === "textord") {
          var $ = mm[l][u] && mm[l][u].font;
          if ($ === "ams") {
            var I = Ege("amsrm", a.fontWeight, a.fontShape);
            return Zy(u, I, l, a, p.concat("amsrm", a.fontWeight, a.fontShape));
          } else if ($ === "main" || !$) {
            var R = Ege("textrm", a.fontWeight, a.fontShape);
            return Zy(u, R, l, a, p.concat(a.fontWeight, a.fontShape));
          } else {
            var M = Ege($, a.fontWeight, a.fontShape);
            return Zy(u, M, l, a, p.concat(M, a.fontWeight, a.fontShape));
          }
        } else throw new Error("unexpected type: " + s + " in makeOrd");
      }, "makeOrd"), M7r = i((r, e) => {
        if (f$(r.classes) !== f$(e.classes) || r.skew !== e.skew || r.maxFontSize !== e.maxFontSize || r.italic !== 0 && r.hasClass("mathnormal")) return !1;
        if (r.classes.length === 1) {
          var a = r.classes[0];
          if (a === "mbin" || a === "mord") return !1;
        }
        for (var s of Object.keys(r.style)) if (r.style[s] !== e.style[s]) return !1;
        for (var l of Object.keys(e.style)) if (r.style[l] !== e.style[l]) return !1;
        return !0;
      }, "canCombine"), lBt = i(r => {
        for (var e = 0; e < r.length - 1; e++) {
          var a = r[e],
            s = r[e + 1];
          a instanceof ov && s instanceof ov && M7r(a, s) && (a.text += s.text, a.height = Math.max(a.height, s.height), a.depth = Math.max(a.depth, s.depth), a.italic = s.italic, r.splice(e + 1, 1), e--);
        }
        return r;
      }, "tryCombineChars"), lje = i(function (e) {
        for (var a = 0, s = 0, l = 0, u = 0; u < e.children.length; u++) {
          var p = e.children[u];
          p.height > a && (a = p.height), p.depth > s && (s = p.depth), p.maxFontSize > l && (l = p.maxFontSize);
        }
        e.height = a, e.depth = s, e.maxFontSize = l;
      }, "sizeElementFromChildren"), _i = i(function (e, a, s, l) {
        var u = new dq(e, a, s, l);
        return lje(u), u;
      }, "makeSpan"), b$ = i((r, e, a, s) => new dq(r, e, a, s), "makeSvgSpan"), mq = i(function (e, a, s) {
        var l = _i([e], [], a);
        return l.height = Math.max(s || a.fontMetrics().defaultRuleThickness, a.minRuleThickness), l.style.borderBottomWidth = Wi(l.height), l.maxFontSize = 1, l;
      }, "makeLineSpan"), P7r = i(function (e, a, s, l) {
        var u = new yge(e, a, s, l);
        return lje(u), u;
      }, "makeAnchor"), a8 = i(function (e) {
        var a = new uq(e);
        return lje(a), a;
      }, "makeFragment"), fq = i(function (e, a) {
        return e instanceof uq ? _i([], [e], a) : e;
      }, "wrapFragment"), j7r = i(function (e) {
        if (e.positionType === "individualShift") {
          for (var a = e.children, s = [a[0]], l = -a[0].shift - a[0].elem.depth, u = l, p = 1; p < a.length; p++) {
            var m = -a[p].shift - u - a[p].elem.depth,
              b = m - (a[p - 1].elem.height + a[p - 1].elem.depth);
            u = u + m, s.push({
              type: "kern",
              size: b
            }), s.push(a[p]);
          }
          return {
            children: s,
            depth: l
          };
        }
        var g;
        if (e.positionType === "top") {
          for (var _ = e.positionData, k = 0; k < e.children.length; k++) {
            var x = e.children[k];
            _ -= x.type === "kern" ? x.size : x.elem.height + x.elem.depth;
          }
          g = _;
        } else if (e.positionType === "bottom") g = -e.positionData;else {
          var C = e.children[0];
          if (C.type !== "elem") throw new Error('First child must have type "elem".');
          if (e.positionType === "shift") g = -C.elem.depth - e.positionData;else if (e.positionType === "firstBaseline") g = -C.elem.depth;else throw new Error("Invalid positionType " + e.positionType + ".");
        }
        return {
          children: e.children,
          depth: g
        };
      }, "getVListChildrenAndDepth"), Bu = i(function (e, a) {
        for (var {
            children: s,
            depth: l
          } = j7r(e), u = 0, p = 0; p < s.length; p++) {
          var m = s[p];
          if (m.type === "elem") {
            var b = m.elem;
            u = Math.max(u, b.maxFontSize, b.height);
          }
        }
        u += 2;
        var g = _i(["pstrut"], []);
        g.style.height = Wi(u);
        for (var _ = [], k = l, x = l, C = l, E = 0; E < s.length; E++) {
          var A = s[E];
          if (A.type === "kern") C += A.size;else {
            var $ = A.elem,
              I = A.wrapperClasses || [],
              R = A.wrapperStyle || {},
              M = _i(I, [g, $], void 0, R);
            M.style.top = Wi(-u - C - $.depth), A.marginLeft && (M.style.marginLeft = A.marginLeft), A.marginRight && (M.style.marginRight = A.marginRight), _.push(M), C += $.height + $.depth;
          }
          k = Math.min(k, C), x = Math.max(x, C);
        }
        var P = _i(["vlist"], _);
        P.style.height = Wi(x);
        var j;
        if (k < 0) {
          var L = _i([], []),
            z = _i(["vlist"], [L]);
          z.style.height = Wi(-k);
          var B = _i(["vlist-s"], [new ov("\u200B")]);
          j = [_i(["vlist-r"], [P, B]), _i(["vlist-r"], [z])];
        } else j = [_i(["vlist-r"], [P])];
        var F = _i(["vlist-t"], j);
        return j.length === 2 && F.classes.push("vlist-t2"), F.height = x, F.depth = -k, F;
      }, "makeVList"), uBt = i((r, e) => {
        var a = _i(["mspace"], [], e),
          s = Ym(r, e);
        return a.style.marginRight = Wi(s), a;
      }, "makeGlue"), Ege = i(function (e, a, s) {
        var l = "";
        switch (e) {
          case "amsrm":
            l = "AMS";
            break;
          case "textrm":
            l = "Main";
            break;
          case "textsf":
            l = "SansSerif";
            break;
          case "texttt":
            l = "Typewriter";
            break;
          default:
            l = e;
        }
        var u;
        return a === "textbf" && s === "textit" ? u = "BoldItalic" : a === "textbf" ? u = "Bold" : a === "textit" ? u = "Italic" : u = "Regular", l + "-" + u;
      }, "retrieveTextFontName"), uje = {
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
      }, dBt = {
        vec: ["vec", .471, .714],
        oiintSize1: ["oiintSize1", .957, .499],
        oiintSize2: ["oiintSize2", 1.472, .659],
        oiiintSize1: ["oiiintSize1", 1.304, .499],
        oiiintSize2: ["oiiintSize2", 1.98, .659]
      }, pBt = i(function (e, a) {
        var [s, l, u] = dBt[e],
          p = new h$(s),
          m = new r8([p], {
            width: Wi(l),
            height: Wi(u),
            style: "width:" + Wi(l),
            viewBox: "0 0 " + 1e3 * l + " " + 1e3 * u,
            preserveAspectRatio: "xMinYMin"
          }),
          b = b$(["overlay"], [m], a);
        return b.height = u, b.style.height = Wi(u), b.style.width = Wi(l), b;
      }, "staticSvg"), Jm = {
        number: 3,
        unit: "mu"
      }, LP = {
        number: 4,
        unit: "mu"
      }, o8 = {
        number: 5,
        unit: "mu"
      }, L7r = {
        mord: {
          mop: Jm,
          mbin: LP,
          mrel: o8,
          minner: Jm
        },
        mop: {
          mord: Jm,
          mop: Jm,
          mrel: o8,
          minner: Jm
        },
        mbin: {
          mord: LP,
          mop: LP,
          mopen: LP,
          minner: LP
        },
        mrel: {
          mord: o8,
          mop: o8,
          mopen: o8,
          minner: o8
        },
        mopen: {},
        mclose: {
          mop: Jm,
          mbin: LP,
          mrel: o8,
          minner: Jm
        },
        mpunct: {
          mord: Jm,
          mop: Jm,
          mrel: o8,
          mopen: Jm,
          mclose: Jm,
          mpunct: Jm,
          minner: Jm
        },
        minner: {
          mord: Jm,
          mop: Jm,
          mbin: LP,
          mrel: o8,
          mopen: Jm,
          mpunct: Jm,
          minner: Jm
        }
      }, D7r = {
        mord: {
          mop: Jm
        },
        mop: {
          mord: Jm,
          mop: Jm
        },
        mbin: {},
        mrel: {},
        mopen: {},
        mclose: {
          mop: Jm
        },
        mpunct: {},
        minner: {
          mop: Jm
        }
      }, mBt = {}, Age = {}, Tge = {}, i(ka, "defineFunction"), i(PP, "defineFunctionBuilders"), $ge = i(function (e) {
        return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
      }, "normalizeArgument"), eg = i(function (e) {
        return e.type === "ordgroup" ? e.body : [e];
      }, "ordargument"), F7r = new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), O7r = new Set(["rightmost", "mrel", "mclose", "mpunct"]), z7r = {
        display: nc.DISPLAY,
        text: nc.TEXT,
        script: nc.SCRIPT,
        scriptscript: nc.SCRIPTSCRIPT
      }, B7r = {
        mord: "mord",
        mop: "mop",
        mbin: "mbin",
        mrel: "mrel",
        mopen: "mopen",
        mclose: "mclose",
        mpunct: "mpunct",
        minner: "minner"
      }, Dg = i(function (e, a, s, l) {
        l === void 0 && (l = [null, null]);
        for (var u = [], p = 0; p < e.length; p++) {
          var m = qu(e[p], a);
          if (m instanceof uq) {
            var b = m.children;
            u.push(...b);
          } else u.push(m);
        }
        if (lBt(u), !s) return u;
        var g = a;
        if (e.length === 1) {
          var _ = e[0];
          _.type === "sizing" ? g = a.havingSize(_.size) : _.type === "styling" && (g = a.havingStyle(z7r[_.style]));
        }
        var k = _i([l[0] || "leftmost"], [], a),
          x = _i([l[1] || "rightmost"], [], a),
          C = s === "root";
        return dje(u, (E, A) => {
          var $ = A.classes[0],
            I = E.classes[0];
          $ === "mbin" && O7r.has(I) ? A.classes[0] = "mord" : I === "mbin" && F7r.has($) && (E.classes[0] = "mord");
        }, {
          node: k
        }, x, C), dje(u, (E, A) => {
          var $,
            I,
            R = mje(A),
            M = mje(E),
            P = R && M ? E.hasClass("mtight") ? ($ = D7r[R]) == null ? void 0 : $[M] : (I = L7r[R]) == null ? void 0 : I[M] : null;
          if (P) return uBt(P, g);
        }, {
          node: k
        }, x, C), u;
      }, "buildExpression"), dje = i(function (e, a, s, l, u) {
        l && e.push(l);
        for (var p = 0; p < e.length; p++) {
          var m = e[p],
            b = fBt(m);
          if (b) {
            dje(b.children, a, s, null, u);
            continue;
          }
          var g = !m.hasClass("mspace");
          if (g) {
            var _ = a(m, s.node);
            _ && (s.insertAfter ? s.insertAfter(_) : (e.unshift(_), p++));
          }
          g ? s.node = m : u && m.hasClass("newline") && (s.node = _i(["leftmost"])), s.insertAfter = (k => x => {
            e.splice(k + 1, 0, x), p++;
          })(p);
        }
        l && e.pop();
      }, "traverseNonSpaceNodes"), fBt = i(function (e) {
        return e instanceof uq || e instanceof yge || e instanceof dq && e.hasClass("enclosing") ? e : null;
      }, "checkPartialGroup"), pje = i(function (e, a) {
        var s = fBt(e);
        if (s) {
          var l = s.children;
          if (l.length) {
            if (a === "right") return pje(l[l.length - 1], "right");
            if (a === "left") return pje(l[0], "left");
          }
        }
        return e;
      }, "getOutermostNode"), mje = i(function (e, a) {
        if (!e) return null;
        a && (e = pje(e, a));
        var s = e.classes[0];
        return B7r[s] || null;
      }, "getTypeOfDomTree"), mQ = i(function (e, a) {
        var s = ["nulldelimiter"].concat(e.baseSizingClasses());
        return _i(a.concat(s));
      }, "makeNullDelimiter"), qu = i(function (e, a, s) {
        if (!e) return _i();
        if (Age[e.type]) {
          var l = Age[e.type](e, a);
          if (s && a.size !== s.size) {
            l = _i(a.sizingClasses(s), [l], a);
            var u = a.sizeMultiplier / s.sizeMultiplier;
            l.height *= u, l.depth *= u;
          }
          return l;
        } else throw new Fi("Got group of unknown type: '" + e.type + "'");
      }, "buildGroup"), i(dge, "buildHTMLUnbreakable"), i(WPe, "buildHTML"), i(Mzt, "newDocumentFragment"), hBt = class {
        constructor(e, a, s) {
          this.type = e, this.attributes = {}, this.children = a || [], this.classes = s || [];
        }
        setAttribute(e, a) {
          this.attributes[e] = a;
        }
        getAttribute(e) {
          return this.attributes[e];
        }
        toNode() {
          var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
          for (var a in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, a) && e.setAttribute(a, this.attributes[a]);
          this.classes.length > 0 && (e.className = f$(this.classes));
          for (var s = 0; s < this.children.length; s++) if (this.children[s] instanceof tg && this.children[s + 1] instanceof tg) {
            for (var l = this.children[s].toText() + this.children[++s].toText(); this.children[s + 1] instanceof tg;) l += this.children[++s].toText();
            e.appendChild(new tg(l).toNode());
          } else e.appendChild(this.children[s].toNode());
          return e;
        }
        toMarkup() {
          var e = "<" + this.type;
          for (var a in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, a) && (e += " " + a + '="', e += $0(this.attributes[a]), e += '"');
          this.classes.length > 0 && (e += ' class ="' + $0(f$(this.classes)) + '"'), e += ">";
          for (var s = 0; s < this.children.length; s++) e += this.children[s].toMarkup();
          return e += "</" + this.type + ">", e;
        }
        toText() {
          return this.children.map(e => e.toText()).join("");
        }
      }, i(hBt, "MathNode"), Ri = hBt, gBt = class {
        constructor(e) {
          this.text = e;
        }
        toNode() {
          return document.createTextNode(this.text);
        }
        toMarkup() {
          return $0(this.toText());
        }
        toText() {
          return this.text;
        }
      }, i(gBt, "TextNode"), tg = gBt, bBt = class {
        constructor(e) {
          this.width = e, e >= .05555 && e <= .05556 ? this.character = "\u200A" : e >= .1666 && e <= .1667 ? this.character = "\u2009" : e >= .2222 && e <= .2223 ? this.character = "\u2005" : e >= .2777 && e <= .2778 ? this.character = "\u2005\u200A" : e >= -.05556 && e <= -.05555 ? this.character = "\u200A\u2063" : e >= -.1667 && e <= -.1666 ? this.character = "\u2009\u2063" : e >= -.2223 && e <= -.2222 ? this.character = "\u205F\u2063" : e >= -.2778 && e <= -.2777 ? this.character = "\u2005\u2063" : this.character = null;
        }
        toNode() {
          if (this.character) return document.createTextNode(this.character);
          var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
          return e.setAttribute("width", Wi(this.width)), e;
        }
        toMarkup() {
          return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + Wi(this.width) + '"/>';
        }
        toText() {
          return this.character ? this.character : " ";
        }
      }, i(bBt, "SpaceNode"), yBt = bBt, q7r = new Set(["\\imath", "\\jmath"]), U7r = new Set(["mrow", "mtable"]), y3 = i(function (e, a, s) {
        return mm[a][e] && mm[a][e].replace && e.charCodeAt(0) !== 55349 && !(rBt.hasOwnProperty(e) && s && (s.fontFamily && s.fontFamily.slice(4, 6) === "tt" || s.font && s.font.slice(4, 6) === "tt")) && (e = mm[a][e].replace), new tg(e);
      }, "makeText"), fje = i(function (e) {
        return e.length === 1 ? e[0] : new Ri("mrow", e);
      }, "makeRow"), hje = i(function (e, a) {
        if (a.fontFamily === "texttt") return "monospace";
        if (a.fontFamily === "textsf") return a.fontShape === "textit" && a.fontWeight === "textbf" ? "sans-serif-bold-italic" : a.fontShape === "textit" ? "sans-serif-italic" : a.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
        if (a.fontShape === "textit" && a.fontWeight === "textbf") return "bold-italic";
        if (a.fontShape === "textit") return "italic";
        if (a.fontWeight === "textbf") return "bold";
        var s = a.font;
        if (!s || s === "mathnormal") return null;
        var l = e.mode;
        if (s === "mathit") return "italic";
        if (s === "boldsymbol") return e.type === "textord" ? "bold" : "bold-italic";
        if (s === "mathbf") return "bold";
        if (s === "mathbb") return "double-struck";
        if (s === "mathsfit") return "sans-serif-italic";
        if (s === "mathfrak") return "fraktur";
        if (s === "mathscr" || s === "mathcal") return "script";
        if (s === "mathsf") return "sans-serif";
        if (s === "mathtt") return "monospace";
        var u = e.text;
        if (q7r.has(u)) return null;
        if (mm[l][u]) {
          var p = mm[l][u].replace;
          p && (u = p);
        }
        var m = uje[s].fontName;
        return GPe(u, m, l) ? uje[s].variant : null;
      }, "getVariant"), i(HPe, "isNumberPunctuation"), cv = i(function (e, a, s) {
        if (e.length === 1) {
          var l = ap(e[0], a);
          return s && l instanceof Ri && l.type === "mo" && (l.setAttribute("lspace", "0em"), l.setAttribute("rspace", "0em")), [l];
        }
        for (var u = [], p, m = 0; m < e.length; m++) {
          var b = ap(e[m], a);
          if (b instanceof Ri && p instanceof Ri) {
            if (b.type === "mtext" && p.type === "mtext" && b.getAttribute("mathvariant") === p.getAttribute("mathvariant")) {
              p.children.push(...b.children);
              continue;
            } else if (b.type === "mn" && p.type === "mn") {
              p.children.push(...b.children);
              continue;
            } else if (HPe(b) && p.type === "mn") {
              p.children.push(...b.children);
              continue;
            } else if (b.type === "mn" && HPe(p)) b.children = [...p.children, ...b.children], u.pop();else if ((b.type === "msup" || b.type === "msub") && b.children.length >= 1 && (p.type === "mn" || HPe(p))) {
              var g = b.children[0];
              g instanceof Ri && g.type === "mn" && (g.children = [...p.children, ...g.children], u.pop());
            } else if (p.type === "mi" && p.children.length === 1) {
              var _ = p.children[0];
              if (_ instanceof tg && _.text === "\u0338" && (b.type === "mo" || b.type === "mi" || b.type === "mn")) {
                var k = b.children[0];
                k instanceof tg && k.text.length > 0 && (k.text = k.text.slice(0, 1) + "\u0338" + k.text.slice(1), u.pop());
              }
            }
          }
          u.push(b), p = b;
        }
        return u;
      }, "buildExpression"), y$ = i(function (e, a, s) {
        return fje(cv(e, a, s));
      }, "buildExpressionRow"), ap = i(function (e, a) {
        if (!e) return new Ri("mrow");
        if (Tge[e.type]) {
          var s = Tge[e.type](e, a);
          return s;
        } else throw new Fi("Got group of unknown type: '" + e.type + "'");
      }, "buildGroup"), i(Pzt, "buildMathML"), G7r = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], wBt = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], _Bt = i(function (e, a) {
        return a.size < 2 ? e : G7r[e - 1][a.size - 1];
      }, "sizeAtStyle"), vBt = class cU {
        constructor(e) {
          this.style = e.style, this.color = e.color, this.size = e.size || cU.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = wBt[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this._fontMetrics = void 0;
        }
        extend(e) {
          var a = {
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
          return Object.assign(a, e), new cU(a);
        }
        havingStyle(e) {
          return this.style === e ? this : this.extend({
            style: e,
            size: _Bt(this.textSize, e)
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
            sizeMultiplier: wBt[e - 1]
          });
        }
        havingBaseStyle(e) {
          e = e || this.style.text();
          var a = _Bt(cU.BASESIZE, e);
          return this.size === a && this.textSize === cU.BASESIZE && this.style === e ? this : this.extend({
            style: e,
            size: a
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
          return this.size !== cU.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + cU.BASESIZE] : [];
        }
        fontMetrics() {
          return this._fontMetrics || (this._fontMetrics = e7r(this.size)), this._fontMetrics;
        }
        getColor() {
          return this.phantom ? "transparent" : this.color;
        }
      }, i(vBt, "Options"), kBt = vBt, kBt.BASESIZE = 6, xBt = i(function (e) {
        return new kBt({
          style: e.displayMode ? nc.DISPLAY : nc.TEXT,
          maxSize: e.maxSize,
          minRuleThickness: e.minRuleThickness
        });
      }, "optionsFromSettings"), CBt = i(function (e, a) {
        if (a.displayMode) {
          var s = ["katex-display"];
          a.leqno && s.push("leqno"), a.fleqn && s.push("fleqn"), e = _i(s, [e]);
        }
        return e;
      }, "displayWrap"), W7r = i(function (e, a, s) {
        var l = xBt(s),
          u;
        if (s.output === "mathml") return Pzt(e, a, l, s.displayMode, !0);
        if (s.output === "html") {
          var p = WPe(e, l);
          u = _i(["katex"], [p]);
        } else {
          var m = Pzt(e, a, l, s.displayMode, !1),
            b = WPe(e, l);
          u = _i(["katex"], [m, b]);
        }
        return CBt(u, s);
      }, "buildTree"), H7r = i(function (e, a, s) {
        var l = xBt(s),
          u = WPe(e, l),
          p = _i(["katex"], [u]);
        return CBt(p, s);
      }, "buildHTMLTree"), V7r = {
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
      }, Ige = i(function (e) {
        var a = new Ri("mo", [new tg(V7r[e.replace(/^\\/, "")])]);
        return a.setAttribute("stretchy", "true"), a;
      }, "stretchyMathML"), Z7r = {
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
      }, K7r = new Set(["widehat", "widecheck", "widetilde", "utilde"])