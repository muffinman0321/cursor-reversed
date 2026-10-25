g$t = class {
        constructor(t, e, n, i) {
          Lba.call(this, t, n, i), this.children = e || [];
        }
        setAttribute(t, e) {
          this.attributes[t] = e;
        }
        hasClass(t) {
          return this.classes.includes(t);
        }
        toNode() {
          return Oba.call(this, "span");
        }
        toMarkup() {
          return Fba.call(this, "span");
        }
      }, Pfi = class {
        constructor(t, e, n, i) {
          Lba.call(this, e, i), this.children = n || [], this.setAttribute("href", t);
        }
        setAttribute(t, e) {
          this.attributes[t] = e;
        }
        hasClass(t) {
          return this.classes.includes(t);
        }
        toNode() {
          return Oba.call(this, "a");
        }
        toMarkup() {
          return Fba.call(this, "a");
        }
      }, Oqh = class {
        constructor(t, e, n) {
          this.alt = e, this.src = t, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
        }
        hasClass(t) {
          return this.classes.includes(t);
        }
        toNode() {
          var t = document.createElement("img");
          t.src = this.src, t.alt = this.alt, t.className = "mord";
          for (var e of Object.keys(this.style)) t.style[e] = this.style[e];
          return t;
        }
        toMarkup() {
          var t = '<img src="' + Cne(this.src) + '"' + (' alt="' + Cne(this.alt) + '"'),
            e = "";
          for (var n of Object.keys(this.style)) e += f4r(n) + ":" + this.style[n] + ";";
          return e && (t += ' style="' + Cne(e) + '"'), t += "'/>", t;
        }
      }, Fqh = {
        î: "\u0131\u0302",
        ï: "\u0131\u0308",
        í: "\u0131\u0301",
        ì: "\u0131\u0300"
      }, v_e = class {
        constructor(t, e, n, i, r, s, o, a) {
          this.text = t, this.height = e || 0, this.depth = n || 0, this.italic = i || 0, this.skew = r || 0, this.width = s || 0, this.classes = o || [], this.style = a || {}, this.maxFontSize = 0;
          var l = ZW1(this.text.charCodeAt(0));
          l && this.classes.push(l + "_fallback"), /[îïíì]/.test(this.text) && (this.text = Fqh[this.text]);
        }
        hasClass(t) {
          return this.classes.includes(t);
        }
        toNode() {
          var t = document.createTextNode(this.text),
            e = null;
          this.italic > 0 && (e = document.createElement("span"), e.style.marginRight = Jm(this.italic)), this.classes.length > 0 && (e = e || document.createElement("span"), e.className = vrt(this.classes));
          for (var n of Object.keys(this.style)) e = e || document.createElement("span"), e.style[n] = this.style[n];
          return e ? (e.appendChild(t), e) : t;
        }
        toMarkup() {
          var t = !1,
            e = "<span";
          this.classes.length && (t = !0, e += ' class="', e += Cne(vrt(this.classes)), e += '"');
          var n = "";
          this.italic > 0 && (n += "margin-right:" + Jm(this.italic) + ";");
          for (var i of Object.keys(this.style)) n += f4r(i) + ":" + this.style[i] + ";";
          n && (t = !0, e += ' style="' + Cne(n) + '"');
          var r = Cne(this.text);
          return t ? (e += ">", e += r, e += "</span>", e) : r;
        }
      }, BWe = class {
        constructor(t, e) {
          this.children = t || [], this.attributes = e || {};
        }
        toNode() {
          var t = "http://www.w3.org/2000/svg",
            e = document.createElementNS(t, "svg");
          for (var n of Object.keys(this.attributes)) e.setAttribute(n, this.attributes[n]);
          for (var i = 0; i < this.children.length; i++) e.appendChild(this.children[i].toNode());
          return e;
        }
        toMarkup() {
          var t = '<svg xmlns="http://www.w3.org/2000/svg"';
          for (var e of Object.keys(this.attributes)) t += " " + e + '="' + Cne(this.attributes[e]) + '"';
          t += ">";
          for (var n = 0; n < this.children.length; n++) t += this.children[n].toMarkup();
          return t += "</svg>", t;
        }
      }, _rt = class {
        constructor(t, e) {
          this.pathName = t, this.alternate = e;
        }
        toNode() {
          var t = "http://www.w3.org/2000/svg",
            e = document.createElementNS(t, "path");
          return this.alternate ? e.setAttribute("d", this.alternate) : e.setAttribute("d", Dba[this.pathName]), e;
        }
        toMarkup() {
          return this.alternate ? '<path d="' + Cne(this.alternate) + '"/>' : '<path d="' + Cne(Dba[this.pathName]) + '"/>';
        }
      }, S4r = class {
        constructor(t) {
          this.attributes = t || {};
        }
        toNode() {
          var t = "http://www.w3.org/2000/svg",
            e = document.createElementNS(t, "line");
          for (var n of Object.keys(this.attributes)) e.setAttribute(n, this.attributes[n]);
          return e;
        }
        toMarkup() {
          var t = "<line";
          for (var e of Object.keys(this.attributes)) t += " " + e + '="' + Cne(this.attributes[e]) + '"';
          return t += "/>", t;
        }
      }, Bqh = t => t instanceof g$t || t instanceof Pfi || t instanceof f$t