YEn = class {
        constructor(e, t, n, i) {
          LAs.call(this, t, i), this.children = n || [], this.setAttribute("href", e);
        }
        setAttribute(e, t) {
          this.attributes[e] = t;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          return NAs.call(this, "a");
        }
        toMarkup() {
          return OAs.call(this, "a");
        }
      }, _Hl = class {
        constructor(e, t, n) {
          this.alt = t, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          var e = document.createElement("img");
          e.src = this.src, e.alt = this.alt, e.className = "mord";
          for (var t of Object.keys(this.style)) e.style[t] = this.style[t];
          return e;
        }
        toMarkup() {
          var e = '<img src="' + uq(this.src) + '"' + (' alt="' + uq(this.alt) + '"'),
            t = "";
          for (var n of Object.keys(this.style)) t += INi(n) + ":" + this.style[n] + ";";
          return t && (e += ' style="' + uq(t) + '"'), e += "'/>", e;
        }
      }, bHl = {
        î: "\u0131\u0302",
        ï: "\u0131\u0308",
        í: "\u0131\u0301",
        ì: "\u0131\u0300"
      }, $se = class {
        constructor(e, t, n, i, r, s, o, a) {
          this.text = e, this.height = t || 0, this.depth = n || 0, this.italic = i || 0, this.skew = r || 0, this.width = s || 0, this.classes = o || [], this.style = a || {}, this.maxFontSize = 0;
          var c = gPf(this.text.charCodeAt(0));
          c && this.classes.push(c + "_fallback"), /[îïíì]/.test(this.text) && (this.text = bHl[this.text]);
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          var e = document.createTextNode(this.text),
            t = null;
          this.italic > 0 && (t = document.createElement("span"), t.style.marginRight = Qh(this.italic)), this.classes.length > 0 && (t = t || document.createElement("span"), t.className = D4e(this.classes));
          for (var n of Object.keys(this.style)) t = t || document.createElement("span"), t.style[n] = this.style[n];
          return t ? (t.appendChild(e), t) : e;
        }
        toMarkup() {
          var e = !1,
            t = "<span";
          this.classes.length && (e = !0, t += ' class="', t += uq(D4e(this.classes)), t += '"');
          var n = "";
          this.italic > 0 && (n += "margin-right:" + Qh(this.italic) + ";");
          for (var i of Object.keys(this.style)) n += INi(i) + ":" + this.style[i] + ";";
          n && (e = !0, t += ' style="' + uq(n) + '"');
          var r = uq(this.text);
          return e ? (t += ">", t += r, t += "</span>", t) : r;
        }
      }, QDe = class {
        constructor(e, t) {
          this.children = e || [], this.attributes = t || {};
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            t = document.createElementNS(e, "svg");
          for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
          for (var i = 0; i < this.children.length; i++) t.appendChild(this.children[i].toNode());
          return t;
        }
        toMarkup() {
          var e = '<svg xmlns="http://www.w3.org/2000/svg"';
          for (var t of Object.keys(this.attributes)) e += " " + t + '="' + uq(this.attributes[t]) + '"';
          e += ">";
          for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
          return e += "</svg>", e;
        }
      }, P4e = class {
        constructor(e, t) {
          this.pathName = e, this.alternate = t;
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            t = document.createElementNS(e, "path");
          return this.alternate ? t.setAttribute("d", this.alternate) : t.setAttribute("d", DAs[this.pathName]), t;
        }
        toMarkup() {
          return this.alternate ? '<path d="' + uq(this.alternate) + '"/>' : '<path d="' + uq(DAs[this.pathName]) + '"/>';
        }
      }, PNi = class {
        constructor(e) {
          this.attributes = e || {};
        }
        toNode() {
          var e = "http://www.w3.org/2000/svg",
            t = document.createElementNS(e, "line");
          for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
          return t;
        }
        toMarkup() {
          var e = "<line";
          for (var t of Object.keys(this.attributes)) e += " " + t + '="' + uq(this.attributes[t]) + '"';
          return e += "/>", e;
        }
      }, yHl = e => e instanceof jbt || e instanceof YEn || e instanceof Gbt