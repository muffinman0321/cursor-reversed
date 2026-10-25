let nt = {
          pt: 1,
          mm: 7227 / 2540,
          cm: 7227 / 254,
          in: 72.27,
          bp: 803 / 800,
          pc: 12,
          dd: 1238 / 1157,
          cc: 14856 / 1157,
          nd: 685 / 642,
          nc: 1370 / 107,
          sp: 1 / 65536,
          px: 803 / 800
        },
        _n = {
          ex: !0,
          em: !0,
          mu: !0
        },
        $t = function (t) {
          return typeof t != "string" && (t = t.unit), t in nt || t in _n || t === "ex";
        },
        n0 = function (t, e) {
          let r;
          if (t.unit in nt) r = nt[t.unit] / e.fontMetrics().ptPerEm / e.sizeMultiplier;else if (t.unit === "mu") r = e.fontMetrics().cssEmPerMu;else {
            let n;
            if (e.style.isTight() ? n = e.havingStyle(e.style.text()) : n = e, t.unit === "ex") r = n.fontMetrics().xHeight;else if (t.unit === "em") r = n.fontMetrics().quad;else throw new k("Invalid unit: '" + t.unit + "'");
            n !== e && (r *= n.sizeMultiplier / e.sizeMultiplier);
          }
          return Math.min(t.number * r, e.maxSize);
        },
        A = function (t) {
          return +t.toFixed(4) + "em";
        },
        X0 = function (t) {
          return t.filter(e => e).join(" ");
        },
        Ut = function (t, e, r) {
          if (this.classes = t || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = r || {}, e) {
            e.style.isTight() && this.classes.push("mtight");
            let n = e.getColor();
            n && (this.style.color = n);
          }
        },
        Wt = function (t) {
          let e = document.createElement(t);
          e.className = X0(this.classes);
          for (let r of Object.keys(this.style)) e.style[r] = this.style[r];
          for (let r of Object.keys(this.attributes)) e.setAttribute(r, this.attributes[r]);
          for (let r = 0; r < this.children.length; r++) e.appendChild(this.children[r].toNode());
          return e;
        },
        Pn = /[\s"'>/=\x00-\x1f]/,
        Vt = function (t) {
          let e = "<" + t;
          this.classes.length && (e += ' class="' + $(X0(this.classes)) + '"');
          let r = "";
          for (let n of Object.keys(this.style)) r += E(n) + ":" + this.style[n] + ";";
          r && (e += ' style="' + $(r) + '"');
          for (let n of Object.keys(this.attributes)) {
            if (Pn.test(n)) throw new k("Invalid attribute name '" + n + "'");
            e += " " + n + '="' + $(this.attributes[n]) + '"';
          }
          e += ">";
          for (let n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
          return e += "</" + t + ">", e;
        };
      class oe {
        constructor(e, r, n, s) {
          Ut.call(this, e, n, s), this.children = r || [];
        }
        setAttribute(e, r) {
          this.attributes[e] = r;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          return Wt.call(this, "span");
        }
        toMarkup() {
          return Vt.call(this, "span");
        }
      }
      class Ae {
        constructor(e, r, n, s) {
          Ut.call(this, r, s), this.children = n || [], this.setAttribute("href", e);
        }
        setAttribute(e, r) {
          this.attributes[e] = r;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          return Wt.call(this, "a");
        }
        toMarkup() {
          return Vt.call(this, "a");
        }
      }
      class Gn {
        constructor(e, r, n) {
          this.alt = r, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          let e = document.createElement("img");
          e.src = this.src, e.alt = this.alt, e.className = "mord";
          for (let r of Object.keys(this.style)) e.style[r] = this.style[r];
          return e;
        }
        toMarkup() {
          let e = '<img src="' + $(this.src) + '"' + (' alt="' + $(this.alt) + '"'),
            r = "";
          for (let n of Object.keys(this.style)) r += E(n) + ":" + this.style[n] + ";";
          return r && (e += ' style="' + $(r) + '"'), e += "'/>", e;
        }
      }
      let $n = {
        î: "\u0131\u0302",
        ï: "\u0131\u0308",
        í: "\u0131\u0301",
        ì: "\u0131\u0300"
      };
      class z0 {
        constructor(e, r, n, s, o, a, u, m) {
          this.text = e, this.height = r || 0, this.depth = n || 0, this.italic = s || 0, this.skew = o || 0, this.width = a || 0, this.classes = u || [], this.style = m || {}, this.maxFontSize = 0;
          let p = Cn(this.text.charCodeAt(0));
          p && this.classes.push(p + "_fallback"), /[îïíì]/.test(this.text) && (this.text = $n[this.text]);
        }
        hasClass(e) {
          return this.classes.includes(e);
        }
        toNode() {
          let e = document.createTextNode(this.text),
            r = null;
          this.italic > 0 && (r = document.createElement("span"), r.style.marginRight = A(this.italic)), this.classes.length > 0 && (r = r || document.createElement("span"), r.className = X0(this.classes));
          for (let n of Object.keys(this.style)) r = r || document.createElement("span"), r.style[n] = this.style[n];
          return r ? (r.appendChild(e), r) : e;
        }
        toMarkup() {
          let e = !1,
            r = "<span";
          this.classes.length && (e = !0, r += ' class="', r += $(X0(this.classes)), r += '"');
          let n = "";
          this.italic > 0 && (n += "margin-right:" + A(this.italic) + ";");
          for (let o of Object.keys(this.style)) n += E(o) + ":" + this.style[o] + ";";
          n && (e = !0, r += ' style="' + $(n) + '"');
          let s = $(this.text);
          return e ? (r += ">", r += s, r += "</span>", r) : s;
        }
      }
      class P0 {
        constructor(e, r) {
          this.children = e || [], this.attributes = r || {};
        }
        toNode() {
          let r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          for (let n of Object.keys(this.attributes)) r.setAttribute(n, this.attributes[n]);
          for (let n = 0; n < this.children.length; n++) r.appendChild(this.children[n].toNode());
          return r;
        }
        toMarkup() {
          let e = '<svg xmlns="http://www.w3.org/2000/svg"';
          for (let r of Object.keys(this.attributes)) e += " " + r + '="' + $(this.attributes[r]) + '"';
          e += ">";
          for (let r = 0; r < this.children.length; r++) e += this.children[r].toMarkup();
          return e += "</svg>", e;
        }
      }
      class Y0 {
        constructor(e, r) {
          this.pathName = e, this.alternate = r;
        }
        toNode() {
          let r = document.createElementNS("http://www.w3.org/2000/svg", "path");
          return this.alternate ? r.setAttribute("d", this.alternate) : r.setAttribute("d", Gt[this.pathName]), r;
        }
        toMarkup() {
          return this.alternate ? '<path d="' + $(this.alternate) + '"/>' : '<path d="' + $(Gt[this.pathName]) + '"/>';
        }
      }
      class st {
        constructor(e) {
          this.attributes = e || {};
        }
        toNode() {
          let r = document.createElementNS("http://www.w3.org/2000/svg", "line");
          for (let n of Object.keys(this.attributes)) r.setAttribute(n, this.attributes[n]);
          return r;
        }
        toMarkup() {
          let e = "<line";
          for (let r of Object.keys(this.attributes)) e += " " + r + '="' + $(this.attributes[r]) + '"';
          return e += "/>", e;
        }
      }
      function Un(t) {
        if (t instanceof z0) return t;
        throw new Error("Expected symbolNode but got " + String(t) + ".");
      }
      function Wn(t) {
        if (t instanceof oe) return t;
        throw new Error("Expected span<HtmlDomNode> but got " + String(t) + ".");
      }
      let Vn = t => t instanceof oe || t instanceof Ae || t instanceof ie;