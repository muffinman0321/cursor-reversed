Zzt = i(function (e) {
        var a = "<" + e;
        this.classes.length && (a += ' class="' + $0(f$(this.classes)) + '"');
        var s = "";
        for (var l of Object.keys(this.style)) s += KPe(l) + ":" + this.style[l] + ";";
        s && (a += ' style="' + $0(s) + '"');
        for (var u of Object.keys(this.attributes)) {
          if (S7r.test(u)) throw new Fi("Invalid attribute name '" + u + "'");
          a += " " + u + '="' + $0(this.attributes[u]) + '"';
        }
        a += ">";
        for (var p = 0; p < this.children.length; p++) a += this.children[p].toMarkup();
        return a += "</" + e + ">", a;
      }, "toMarkup"), Kzt = class {
        constructor(e, a, s, l) {
          Hzt.call(this, e, s, l), this.children = a || [];
        }
        setAttribute(e, a) {
          this.attributes[e] = a;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          return Vzt.call(this, "span");
        }
        toMarkup() {
          return Zzt.call(this, "span");
        }
      }, i(Kzt, "Span"), dq = Kzt, Xzt = class {
        constructor(e, a, s, l) {
          Hzt.call(this, a, l), this.children = s || [], this.setAttribute("href", e);
        }
        setAttribute(e, a) {
          this.attributes[e] = a;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          return Vzt.call(this, "a");
        }
        toMarkup() {
          return Zzt.call(this, "a");
        }
      }, i(Xzt, "Anchor"), yge = Xzt, Yzt = class {
        constructor(e, a, s) {
          this.alt = a, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = s;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          var e = document.createElement("img");
          e.src = this.src, e.alt = this.alt, e.className = "mord";
          for (var a of Object.keys(this.style)) e.style[a] = this.style[a];
          return e;
        }
        toMarkup() {
          var e = '<img src="' + $0(this.src) + '"' + (' alt="' + $0(this.alt) + '"'),
            a = "";
          for (var s of Object.keys(this.style)) a += KPe(s) + ":" + this.style[s] + ";";
          return a && (e += ' style="' + $0(a) + '"'), e += "'/>", e;
        }
      }, i(Yzt, "Img"), E7r = Yzt, A7r = {
        î: "\u0131\u0302",
        ï: "\u0131\u0308",
        í: "\u0131\u0301",
        ì: "\u0131\u0300"
      }, Jzt = class {
        constructor(e, a, s, l, u, p, m, b) {
          this.text = e, this.height = a || 0, this.depth = s || 0, this.italic = l || 0, this.skew = u || 0, this.width = p || 0, this.classes = m || [], this.style = b || {}, this.maxFontSize = 0;
          var g = XCr(this.text.charCodeAt(0));
          g && this.classes.push(g + "_fallback"), /[îïíì]/.test(this.text) && (this.text = A7r[this.text]);
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          var e = document.createTextNode(this.text),
            a = null;
          this.italic > 0 && (a = document.createElement("span"), a.style.marginRight = Wi(this.italic)), this.classes.length > 0 && (a = a || document.createElement("span"), a.className = f$(this.classes));
          for (var s of Object.keys(this.style)) a = a || document.createElement("span"), a.style[s] = this.style[s];
          return a ? (a.appendChild(e), a) : e;
        }
        toMarkup() {
          var e = !1,
            a = "<span";
          this.classes.length && (e = !0, a += ' class="', a += $0(f$(this.classes)), a += '"');
          var s = "";
          this.italic > 0 && (s += "margin-right:" + Wi(this.italic) + ";");
          for (var l of Object.keys(this.style)) s += KPe(l) + ":" + this.style[l] + ";";
          s && (e = !0, a += ' style="' + $0(s) + '"');
          var u = $0(this.text);
          return e ? (a += ">", a += u, a += "</span>", a) : u;
        }
      }, i(Jzt, "SymbolNode"), ov = Jzt, Qzt = class {
        constructor(e, a) {
          this.children = e || [], this.attributes = a || {};
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            a = document.createElementNS(e, "svg");
          for (var s of Object.keys(this.attributes)) a.setAttribute(s, this.attributes[s]);
          for (var l = 0; l < this.children.length; l++) a.appendChild(this.children[l].toNode());
          return a;
        }
        toMarkup() {
          var e = '<svg xmlns="http://www.w3.org/2000/svg"';
          for (var a of Object.keys(this.attributes)) e += " " + a + '="' + $0(this.attributes[a]) + '"';
          e += ">";
          for (var s = 0; s < this.children.length; s++) e += this.children[s].toMarkup();
          return e += "</svg>", e;
        }
      }, i(Qzt, "SvgNode"), r8 = Qzt, eBt = class {
        constructor(e, a) {
          this.pathName = e, this.alternate = a;
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            a = document.createElementNS(e, "path");
          return this.alternate ? a.setAttribute("d", this.alternate) : a.setAttribute("d", Uzt[this.pathName]), a;
        }
        toMarkup() {
          return this.alternate ? '<path d="' + $0(this.alternate) + '"/>' : '<path d="' + $0(Uzt[this.pathName]) + '"/>';
        }
      }, i(eBt, "PathNode"), h$ = eBt, tBt = class {
        constructor(e) {
          this.attributes = e || {};
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            a = document.createElementNS(e, "line");
          for (var s of Object.keys(this.attributes)) a.setAttribute(s, this.attributes[s]);
          return a;
        }
        toMarkup() {
          var e = "<line";
          for (var a of Object.keys(this.attributes)) e += " " + a + '="' + $0(this.attributes[a]) + '"';
          return e += "/>", e;
        }
      }, i(tBt, "LineNode"), tje = tBt, i(YCr, "assertSymbolDomNode"), i(JCr, "assertSpan"), T7r = i(r => r instanceof dq || r instanceof yge || r instanceof uq, "hasHtmlDomChildren")