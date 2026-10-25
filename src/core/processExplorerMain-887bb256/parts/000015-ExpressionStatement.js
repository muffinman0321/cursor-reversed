(e => {
  let t;
  (i => {
    let s;
    (n => {
      function r(y) {
        return y.rgba.a === 1 ? `rgb(${y.rgba.r}, ${y.rgba.g}, ${y.rgba.b})` : e.Format.CSS.formatRGBA(y);
      }
      n.formatRGB = r;
      function o(y) {
        return `rgba(${y.rgba.r}, ${y.rgba.g}, ${y.rgba.b}, ${+y.rgba.a.toFixed(2)})`;
      }
      n.formatRGBA = o;
      function a(y) {
        return y.hsla.a === 1 ? `hsl(${y.hsla.h}, ${(y.hsla.s * 100).toFixed(2)}%, ${(y.hsla.l * 100).toFixed(2)}%)` : e.Format.CSS.formatHSLA(y);
      }
      n.formatHSL = a;
      function c(y) {
        return `hsla(${y.hsla.h}, ${(y.hsla.s * 100).toFixed(2)}%, ${(y.hsla.l * 100).toFixed(2)}%, ${y.hsla.a.toFixed(2)})`;
      }
      n.formatHSLA = c;
      function h(y) {
        const C = y.toString(16);
        return C.length !== 2 ? "0" + C : C;
      }
      function d(y) {
        return `#${h(y.rgba.r)}${h(y.rgba.g)}${h(y.rgba.b)}`;
      }
      n.formatHex = d;
      function u(y, C = !1) {
        return C && y.rgba.a === 1 ? e.Format.CSS.formatHex(y) : `#${h(y.rgba.r)}${h(y.rgba.g)}${h(y.rgba.b)}${h(Math.round(y.rgba.a * 255))}`;
      }
      n.formatHexA = u;
      function f(y) {
        return y.isOpaque() ? e.Format.CSS.formatHex(y) : e.Format.CSS.formatRGBA(y);
      }
      n.format = f;
      function p(y) {
        if (y === "transparent") return e.transparent;
        if (y.startsWith("#")) return _(y);
        if (y.startsWith("rgba(")) {
          const C = y.match(/rgba\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+), *(?<a>(?:\+|-)?\d+(\.\d+)?)\)/);
          if (!C) throw new Error("Invalid color format " + y);
          const D = parseInt(C.groups?.r ?? "0"),
            E = parseInt(C.groups?.g ?? "0"),
            w = parseInt(C.groups?.b ?? "0"),
            S = parseFloat(C.groups?.a ?? "0");
          return new e(new b(D, E, w, S));
        }
        if (y.startsWith("rgb(")) {
          const C = y.match(/rgb\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+)\)/);
          if (!C) throw new Error("Invalid color format " + y);
          const D = parseInt(C.groups?.r ?? "0"),
            E = parseInt(C.groups?.g ?? "0"),
            w = parseInt(C.groups?.b ?? "0");
          return new e(new b(D, E, w));
        }
        return m(y);
      }
      n.parse = p;
      function m(y) {
        switch (y) {
          case "aliceblue":
            return new e(new b(240, 248, 255, 1));
          case "antiquewhite":
            return new e(new b(250, 235, 215, 1));
          case "aqua":
            return new e(new b(0, 255, 255, 1));
          case "aquamarine":
            return new e(new b(127, 255, 212, 1));
          case "azure":
            return new e(new b(240, 255, 255, 1));
          case "beige":
            return new e(new b(245, 245, 220, 1));
          case "bisque":
            return new e(new b(255, 228, 196, 1));
          case "black":
            return new e(new b(0, 0, 0, 1));
          case "blanchedalmond":
            return new e(new b(255, 235, 205, 1));
          case "blue":
            return new e(new b(0, 0, 255, 1));
          case "blueviolet":
            return new e(new b(138, 43, 226, 1));
          case "brown":
            return new e(new b(165, 42, 42, 1));
          case "burlywood":
            return new e(new b(222, 184, 135, 1));
          case "cadetblue":
            return new e(new b(95, 158, 160, 1));
          case "chartreuse":
            return new e(new b(127, 255, 0, 1));
          case "chocolate":
            return new e(new b(210, 105, 30, 1));
          case "coral":
            return new e(new b(255, 127, 80, 1));
          case "cornflowerblue":
            return new e(new b(100, 149, 237, 1));
          case "cornsilk":
            return new e(new b(255, 248, 220, 1));
          case "crimson":
            return new e(new b(220, 20, 60, 1));
          case "cyan":
            return new e(new b(0, 255, 255, 1));
          case "darkblue":
            return new e(new b(0, 0, 139, 1));
          case "darkcyan":
            return new e(new b(0, 139, 139, 1));
          case "darkgoldenrod":
            return new e(new b(184, 134, 11, 1));
          case "darkgray":
            return new e(new b(169, 169, 169, 1));
          case "darkgreen":
            return new e(new b(0, 100, 0, 1));
          case "darkgrey":
            return new e(new b(169, 169, 169, 1));
          case "darkkhaki":
            return new e(new b(189, 183, 107, 1));
          case "darkmagenta":
            return new e(new b(139, 0, 139, 1));
          case "darkolivegreen":
            return new e(new b(85, 107, 47, 1));
          case "darkorange":
            return new e(new b(255, 140, 0, 1));
          case "darkorchid":
            return new e(new b(153, 50, 204, 1));
          case "darkred":
            return new e(new b(139, 0, 0, 1));
          case "darksalmon":
            return new e(new b(233, 150, 122, 1));
          case "darkseagreen":
            return new e(new b(143, 188, 143, 1));
          case "darkslateblue":
            return new e(new b(72, 61, 139, 1));
          case "darkslategray":
            return new e(new b(47, 79, 79, 1));
          case "darkslategrey":
            return new e(new b(47, 79, 79, 1));
          case "darkturquoise":
            return new e(new b(0, 206, 209, 1));
          case "darkviolet":
            return new e(new b(148, 0, 211, 1));
          case "deeppink":
            return new e(new b(255, 20, 147, 1));
          case "deepskyblue":
            return new e(new b(0, 191, 255, 1));
          case "dimgray":
            return new e(new b(105, 105, 105, 1));
          case "dimgrey":
            return new e(new b(105, 105, 105, 1));
          case "dodgerblue":
            return new e(new b(30, 144, 255, 1));
          case "firebrick":
            return new e(new b(178, 34, 34, 1));
          case "floralwhite":
            return new e(new b(255, 250, 240, 1));
          case "forestgreen":
            return new e(new b(34, 139, 34, 1));
          case "fuchsia":
            return new e(new b(255, 0, 255, 1));
          case "gainsboro":
            return new e(new b(220, 220, 220, 1));
          case "ghostwhite":
            return new e(new b(248, 248, 255, 1));
          case "gold":
            return new e(new b(255, 215, 0, 1));
          case "goldenrod":
            return new e(new b(218, 165, 32, 1));
          case "gray":
            return new e(new b(128, 128, 128, 1));
          case "green":
            return new e(new b(0, 128, 0, 1));
          case "greenyellow":
            return new e(new b(173, 255, 47, 1));
          case "grey":
            return new e(new b(128, 128, 128, 1));
          case "honeydew":
            return new e(new b(240, 255, 240, 1));
          case "hotpink":
            return new e(new b(255, 105, 180, 1));
          case "indianred":
            return new e(new b(205, 92, 92, 1));
          case "indigo":
            return new e(new b(75, 0, 130, 1));
          case "ivory":
            return new e(new b(255, 255, 240, 1));
          case "khaki":
            return new e(new b(240, 230, 140, 1));
          case "lavender":
            return new e(new b(230, 230, 250, 1));
          case "lavenderblush":
            return new e(new b(255, 240, 245, 1));
          case "lawngreen":
            return new e(new b(124, 252, 0, 1));
          case "lemonchiffon":
            return new e(new b(255, 250, 205, 1));
          case "lightblue":
            return new e(new b(173, 216, 230, 1));
          case "lightcoral":
            return new e(new b(240, 128, 128, 1));
          case "lightcyan":
            return new e(new b(224, 255, 255, 1));
          case "lightgoldenrodyellow":
            return new e(new b(250, 250, 210, 1));
          case "lightgray":
            return new e(new b(211, 211, 211, 1));
          case "lightgreen":
            return new e(new b(144, 238, 144, 1));
          case "lightgrey":
            return new e(new b(211, 211, 211, 1));
          case "lightpink":
            return new e(new b(255, 182, 193, 1));
          case "lightsalmon":
            return new e(new b(255, 160, 122, 1));
          case "lightseagreen":
            return new e(new b(32, 178, 170, 1));
          case "lightskyblue":
            return new e(new b(135, 206, 250, 1));
          case "lightslategray":
            return new e(new b(119, 136, 153, 1));
          case "lightslategrey":
            return new e(new b(119, 136, 153, 1));
          case "lightsteelblue":
            return new e(new b(176, 196, 222, 1));
          case "lightyellow":
            return new e(new b(255, 255, 224, 1));
          case "lime":
            return new e(new b(0, 255, 0, 1));
          case "limegreen":
            return new e(new b(50, 205, 50, 1));
          case "linen":
            return new e(new b(250, 240, 230, 1));
          case "magenta":
            return new e(new b(255, 0, 255, 1));
          case "maroon":
            return new e(new b(128, 0, 0, 1));
          case "mediumaquamarine":
            return new e(new b(102, 205, 170, 1));
          case "mediumblue":
            return new e(new b(0, 0, 205, 1));
          case "mediumorchid":
            return new e(new b(186, 85, 211, 1));
          case "mediumpurple":
            return new e(new b(147, 112, 219, 1));
          case "mediumseagreen":
            return new e(new b(60, 179, 113, 1));
          case "mediumslateblue":
            return new e(new b(123, 104, 238, 1));
          case "mediumspringgreen":
            return new e(new b(0, 250, 154, 1));
          case "mediumturquoise":
            return new e(new b(72, 209, 204, 1));
          case "mediumvioletred":
            return new e(new b(199, 21, 133, 1));
          case "midnightblue":
            return new e(new b(25, 25, 112, 1));
          case "mintcream":
            return new e(new b(245, 255, 250, 1));
          case "mistyrose":
            return new e(new b(255, 228, 225, 1));
          case "moccasin":
            return new e(new b(255, 228, 181, 1));
          case "navajowhite":
            return new e(new b(255, 222, 173, 1));
          case "navy":
            return new e(new b(0, 0, 128, 1));
          case "oldlace":
            return new e(new b(253, 245, 230, 1));
          case "olive":
            return new e(new b(128, 128, 0, 1));
          case "olivedrab":
            return new e(new b(107, 142, 35, 1));
          case "orange":
            return new e(new b(255, 165, 0, 1));
          case "orangered":
            return new e(new b(255, 69, 0, 1));
          case "orchid":
            return new e(new b(218, 112, 214, 1));
          case "palegoldenrod":
            return new e(new b(238, 232, 170, 1));
          case "palegreen":
            return new e(new b(152, 251, 152, 1));
          case "paleturquoise":
            return new e(new b(175, 238, 238, 1));
          case "palevioletred":
            return new e(new b(219, 112, 147, 1));
          case "papayawhip":
            return new e(new b(255, 239, 213, 1));
          case "peachpuff":
            return new e(new b(255, 218, 185, 1));
          case "peru":
            return new e(new b(205, 133, 63, 1));
          case "pink":
            return new e(new b(255, 192, 203, 1));
          case "plum":
            return new e(new b(221, 160, 221, 1));
          case "powderblue":
            return new e(new b(176, 224, 230, 1));
          case "purple":
            return new e(new b(128, 0, 128, 1));
          case "rebeccapurple":
            return new e(new b(102, 51, 153, 1));
          case "red":
            return new e(new b(255, 0, 0, 1));
          case "rosybrown":
            return new e(new b(188, 143, 143, 1));
          case "royalblue":
            return new e(new b(65, 105, 225, 1));
          case "saddlebrown":
            return new e(new b(139, 69, 19, 1));
          case "salmon":
            return new e(new b(250, 128, 114, 1));
          case "sandybrown":
            return new e(new b(244, 164, 96, 1));
          case "seagreen":
            return new e(new b(46, 139, 87, 1));
          case "seashell":
            return new e(new b(255, 245, 238, 1));
          case "sienna":
            return new e(new b(160, 82, 45, 1));
          case "silver":
            return new e(new b(192, 192, 192, 1));
          case "skyblue":
            return new e(new b(135, 206, 235, 1));
          case "slateblue":
            return new e(new b(106, 90, 205, 1));
          case "slategray":
            return new e(new b(112, 128, 144, 1));
          case "slategrey":
            return new e(new b(112, 128, 144, 1));
          case "snow":
            return new e(new b(255, 250, 250, 1));
          case "springgreen":
            return new e(new b(0, 255, 127, 1));
          case "steelblue":
            return new e(new b(70, 130, 180, 1));
          case "tan":
            return new e(new b(210, 180, 140, 1));
          case "teal":
            return new e(new b(0, 128, 128, 1));
          case "thistle":
            return new e(new b(216, 191, 216, 1));
          case "tomato":
            return new e(new b(255, 99, 71, 1));
          case "turquoise":
            return new e(new b(64, 224, 208, 1));
          case "violet":
            return new e(new b(238, 130, 238, 1));
          case "wheat":
            return new e(new b(245, 222, 179, 1));
          case "white":
            return new e(new b(255, 255, 255, 1));
          case "whitesmoke":
            return new e(new b(245, 245, 245, 1));
          case "yellow":
            return new e(new b(255, 255, 0, 1));
          case "yellowgreen":
            return new e(new b(154, 205, 50, 1));
          default:
            return null;
        }
      }
      function _(y) {
        const C = y.length;
        if (C === 0 || y.charCodeAt(0) !== 35) return null;
        if (C === 7) {
          const D = 16 * v(y.charCodeAt(1)) + v(y.charCodeAt(2)),
            E = 16 * v(y.charCodeAt(3)) + v(y.charCodeAt(4)),
            w = 16 * v(y.charCodeAt(5)) + v(y.charCodeAt(6));
          return new e(new b(D, E, w, 1));
        }
        if (C === 9) {
          const D = 16 * v(y.charCodeAt(1)) + v(y.charCodeAt(2)),
            E = 16 * v(y.charCodeAt(3)) + v(y.charCodeAt(4)),
            w = 16 * v(y.charCodeAt(5)) + v(y.charCodeAt(6)),
            S = 16 * v(y.charCodeAt(7)) + v(y.charCodeAt(8));
          return new e(new b(D, E, w, S / 255));
        }
        if (C === 4) {
          const D = v(y.charCodeAt(1)),
            E = v(y.charCodeAt(2)),
            w = v(y.charCodeAt(3));
          return new e(new b(16 * D + D, 16 * E + E, 16 * w + w));
        }
        if (C === 5) {
          const D = v(y.charCodeAt(1)),
            E = v(y.charCodeAt(2)),
            w = v(y.charCodeAt(3)),
            S = v(y.charCodeAt(4));
          return new e(new b(16 * D + D, 16 * E + E, 16 * w + w, (16 * S + S) / 255));
        }
        return null;
      }
      n.parseHex = _;
      function v(y) {
        switch (y) {
          case 48:
            return 0;
          case 49:
            return 1;
          case 50:
            return 2;
          case 51:
            return 3;
          case 52:
            return 4;
          case 53:
            return 5;
          case 54:
            return 6;
          case 55:
            return 7;
          case 56:
            return 8;
          case 57:
            return 9;
          case 97:
            return 10;
          case 65:
            return 10;
          case 98:
            return 11;
          case 66:
            return 11;
          case 99:
            return 12;
          case 67:
            return 12;
          case 100:
            return 13;
          case 68:
            return 13;
          case 101:
            return 14;
          case 69:
            return 14;
          case 102:
            return 15;
          case 70:
            return 15;
        }
        return 0;
      }
    })(s = i.CSS || (i.CSS = {}));
  })(t = e.Format || (e.Format = {}));
})(Ws || (Ws = {}));
var wi = class extends Error {
    constructor(e, t) {
      super(`ListError [${e}] ${t}`);
    }
  },
  s2 = class {
    constructor(e) {
      this.domNode = e, this._maxWidth = "", this._width = "", this._height = "", this._top = "", this._left = "", this._bottom = "", this._right = "", this._paddingTop = "", this._paddingLeft = "", this._paddingBottom = "", this._paddingRight = "", this._fontFamily = "", this._fontWeight = "", this._fontSize = "", this._fontStyle = "", this._fontFeatureSettings = "", this._fontVariationSettings = "", this._textDecoration = "", this._lineHeight = "", this._letterSpacing = "", this._className = "", this._display = "", this._position = "", this._visibility = "", this._color = "", this._backgroundColor = "", this._layerHint = !1, this._contain = "none", this._boxShadow = "";
    }
    focus() {
      this.domNode.focus();
    }
    setMaxWidth(e) {
      const t = Ze(e);
      this._maxWidth !== t && (this._maxWidth = t, this.domNode.style.maxWidth = this._maxWidth);
    }
    setWidth(e) {
      const t = Ze(e);
      this._width !== t && (this._width = t, this.domNode.style.width = this._width);
    }
    setHeight(e) {
      const t = Ze(e);
      this._height !== t && (this._height = t, this.domNode.style.height = this._height);
    }
    setTop(e) {
      const t = Ze(e);
      this._top !== t && (this._top = t, this.domNode.style.top = this._top);
    }
    setLeft(e) {
      const t = Ze(e);
      this._left !== t && (this._left = t, this.domNode.style.left = this._left);
    }
    setBottom(e) {
      const t = Ze(e);
      this._bottom !== t && (this._bottom = t, this.domNode.style.bottom = this._bottom);
    }
    setRight(e) {
      const t = Ze(e);
      this._right !== t && (this._right = t, this.domNode.style.right = this._right);
    }
    setPaddingTop(e) {
      const t = Ze(e);
      this._paddingTop !== t && (this._paddingTop = t, this.domNode.style.paddingTop = this._paddingTop);
    }
    setPaddingLeft(e) {
      const t = Ze(e);
      this._paddingLeft !== t && (this._paddingLeft = t, this.domNode.style.paddingLeft = this._paddingLeft);
    }
    setPaddingBottom(e) {
      const t = Ze(e);
      this._paddingBottom !== t && (this._paddingBottom = t, this.domNode.style.paddingBottom = this._paddingBottom);
    }
    setPaddingRight(e) {
      const t = Ze(e);
      this._paddingRight !== t && (this._paddingRight = t, this.domNode.style.paddingRight = this._paddingRight);
    }
    setFontFamily(e) {
      this._fontFamily !== e && (this._fontFamily = e, this.domNode.style.fontFamily = this._fontFamily);
    }
    setFontWeight(e) {
      this._fontWeight !== e && (this._fontWeight = e, this.domNode.style.fontWeight = this._fontWeight);
    }
    setFontSize(e) {
      const t = Ze(e);
      this._fontSize !== t && (this._fontSize = t, this.domNode.style.fontSize = this._fontSize);
    }
    setFontStyle(e) {
      this._fontStyle !== e && (this._fontStyle = e, this.domNode.style.fontStyle = this._fontStyle);
    }
    setFontFeatureSettings(e) {
      this._fontFeatureSettings !== e && (this._fontFeatureSettings = e, this.domNode.style.fontFeatureSettings = this._fontFeatureSettings);
    }
    setFontVariationSettings(e) {
      this._fontVariationSettings !== e && (this._fontVariationSettings = e, this.domNode.style.fontVariationSettings = this._fontVariationSettings);
    }
    setTextDecoration(e) {
      this._textDecoration !== e && (this._textDecoration = e, this.domNode.style.textDecoration = this._textDecoration);
    }
    setLineHeight(e) {
      const t = Ze(e);
      this._lineHeight !== t && (this._lineHeight = t, this.domNode.style.lineHeight = this._lineHeight);
    }
    setLetterSpacing(e) {
      const t = Ze(e);
      this._letterSpacing !== t && (this._letterSpacing = t, this.domNode.style.letterSpacing = this._letterSpacing);
    }
    setClassName(e) {
      this._className !== e && (this._className = e, this.domNode.className = this._className);
    }
    toggleClassName(e, t) {
      this.domNode.classList.toggle(e, t), this._className = this.domNode.className;
    }
    setDisplay(e) {
      this._display !== e && (this._display = e, this.domNode.style.display = this._display);
    }
    setPosition(e) {
      this._position !== e && (this._position = e, this.domNode.style.position = this._position);
    }
    setVisibility(e) {
      this._visibility !== e && (this._visibility = e, this.domNode.style.visibility = this._visibility);
    }
    setColor(e) {
      this._color !== e && (this._color = e, this.domNode.style.color = this._color);
    }
    setBackgroundColor(e) {
      this._backgroundColor !== e && (this._backgroundColor = e, this.domNode.style.backgroundColor = this._backgroundColor);
    }
    setLayerHinting(e) {
      this._layerHint !== e && (this._layerHint = e, this.domNode.style.transform = this._layerHint ? "translate3d(0px, 0px, 0px)" : "");
    }
    setBoxShadow(e) {
      this._boxShadow !== e && (this._boxShadow = e, this.domNode.style.boxShadow = e);
    }
    setContain(e) {
      this._contain !== e && (this._contain = e, this.domNode.style.contain = this._contain);
    }
    setAttribute(e, t) {
      this.domNode.setAttribute(e, t);
    }
    removeAttribute(e) {
      this.domNode.removeAttribute(e);
    }
    appendChild(e) {
      this.domNode.appendChild(e.domNode);
    }
    removeChild(e) {
      this.domNode.removeChild(e.domNode);
    }
  };
function Ze(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function Vs(e) {
  return new s2(e);
}