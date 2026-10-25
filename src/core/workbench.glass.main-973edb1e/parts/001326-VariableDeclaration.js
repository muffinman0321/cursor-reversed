var oXh,
  aXh,
  lXh,
  A9r,
  R5e,
  cXh,
  uXh,
  dXh,
  hXh,
  pXh,
  mXh,
  eSa,
  tSa,
  fXh,
  gXh,
  vXh,
  _Xh,
  bXh,
  yXh,
  wS,
  Ny,
  CS,
  v1,
  d2e,
  Z0e,
  P5e,
  h2e,
  qkt,
  SXh,
  nSa,
  hgi,
  pgi,
  kXh,
  wXh,
  CXh,
  TXh,
  EXh,
  iSa,
  rSa,
  IXh,
  xXh,
  AXh,
  RXh,
  PXh,
  MXh,
  DXh,
  NXh,
  LXh,
  OXh,
  FXh,
  BXh,
  UXh,
  jXh,
  $Xh,
  mgi,
  sSa,
  oSa,
  HXh,
  WXh,
  GXh,
  qXh,
  gX1,
  GS,
  AD,
  ykn,
  gF,
  xne,
  zkt,
  R9r,
  Skn,
  kkn,
  wA,
  Y8,
  fgi,
  ggi,
  Bhe,
  qWe,
  P9r,
  __,
  SB,
  Y3,
  zXh,
  VXh,
  vX1 = L({
    "index.js"() {
      E(), Zz1(), rV1(), N1a(), oXh = Object.defineProperty, aXh = (t, e, n) => e in t ? oXh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, lXh = (t, e, n) => aXh(t, typeof e != "symbol" ? e + "" : e, n), A9r = {
        bg: "#FFFFFF",
        fg: "#27272A"
      }, R5e = {
        text: 100,
        textSec: 60,
        textMuted: 40,
        textFaint: 25,
        line: 50,
        arrow: 85,
        nodeFill: 3,
        nodeStroke: 20,
        groupHeader: 5,
        innerStroke: 12,
        keyBadge: 10
      }, cXh = {
        "zinc-light": {
          bg: "#FFFFFF",
          fg: "#27272A"
        },
        "zinc-dark": {
          bg: "#18181B",
          fg: "#FAFAFA"
        },
        "tokyo-night": {
          bg: "#1a1b26",
          fg: "#a9b1d6",
          line: "#3d59a1",
          accent: "#7aa2f7",
          muted: "#565f89"
        },
        "tokyo-night-storm": {
          bg: "#24283b",
          fg: "#a9b1d6",
          line: "#3d59a1",
          accent: "#7aa2f7",
          muted: "#565f89"
        },
        "tokyo-night-light": {
          bg: "#d5d6db",
          fg: "#343b58",
          line: "#34548a",
          accent: "#34548a",
          muted: "#9699a3"
        },
        "catppuccin-mocha": {
          bg: "#1e1e2e",
          fg: "#cdd6f4",
          line: "#585b70",
          accent: "#cba6f7",
          muted: "#6c7086"
        },
        "catppuccin-latte": {
          bg: "#eff1f5",
          fg: "#4c4f69",
          line: "#9ca0b0",
          accent: "#8839ef",
          muted: "#9ca0b0"
        },
        nord: {
          bg: "#2e3440",
          fg: "#d8dee9",
          line: "#4c566a",
          accent: "#88c0d0",
          muted: "#616e88"
        },
        "nord-light": {
          bg: "#eceff4",
          fg: "#2e3440",
          line: "#aab1c0",
          accent: "#5e81ac",
          muted: "#7b88a1"
        },
        dracula: {
          bg: "#282a36",
          fg: "#f8f8f2",
          line: "#6272a4",
          accent: "#bd93f9",
          muted: "#6272a4"
        },
        "github-light": {
          bg: "#ffffff",
          fg: "#1f2328",
          line: "#d1d9e0",
          accent: "#0969da",
          muted: "#59636e"
        },
        "github-dark": {
          bg: "#0d1117",
          fg: "#e6edf3",
          line: "#3d444d",
          accent: "#4493f8",
          muted: "#9198a1"
        },
        "solarized-light": {
          bg: "#fdf6e3",
          fg: "#657b83",
          line: "#93a1a1",
          accent: "#268bd2",
          muted: "#93a1a1"
        },
        "solarized-dark": {
          bg: "#002b36",
          fg: "#839496",
          line: "#586e75",
          accent: "#268bd2",
          muted: "#586e75"
        },
        "one-dark": {
          bg: "#282c34",
          fg: "#abb2bf",
          line: "#4b5263",
          accent: "#c678dd",
          muted: "#5c6370"
        }
      }, uXh = new Set(["i", "l", "t", "f", "j", "I", "1", "!", "|", ".", ",", ":", ";", "'"]), dXh = new Set(["W", "M", "w", "m", "@", "%"]), hXh = new Set(["W", "M"]), pXh = new Set(["(", ")", "[", "]", "{", "}", "/", "\\", "-", '"', "`"]), mXh = /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u, eSa = 1.3, tSa = /<(\/)?(?:(b|strong)|(i|em)|(u)|(s|del))\s*>/gi, fXh = /<\/?(?:b|strong|i|em|u|s|del)\s*>/i, gXh = /^(<)?(-->|-.->|==>|---|-\.-|===)(?:\|([^|]*)\|)?/, vXh = /^(<)?(--|-\.|==)\s+(.+?)\s+(-->|---|\.\->|-\.\-|==>|===)/, _Xh = [{
        regex: /^([\w-]+)\(\(\((.+?)\)\)\)/,
        shape: "doublecircle"
      }, {
        regex: /^([\w-]+)\(\[(.+?)\]\)/,
        shape: "stadium"
      }, {
        regex: /^([\w-]+)\(\((.+?)\)\)/,
        shape: "circle"
      }, {
        regex: /^([\w-]+)\[\[(.+?)\]\]/,
        shape: "subroutine"
      }, {
        regex: /^([\w-]+)\[\((.+?)\)\]/,
        shape: "cylinder"
      }, {
        regex: /^([\w-]+)\[\/(.+?)\\\]/,
        shape: "trapezoid"
      }, {
        regex: /^([\w-]+)\[\\(.+?)\/\]/,
        shape: "trapezoid-alt"
      }, {
        regex: /^([\w-]+)>(.+?)\]/,
        shape: "asymmetric"
      }, {
        regex: /^([\w-]+)\{\{(.+?)\}\}/,
        shape: "hexagon"
      }, {
        regex: /^([\w-]+)\[(.+?)\]/,
        shape: "rectangle"
      }, {
        regex: /^([\w-]+)\((.+?)\)/,
        shape: "rounded"
      }, {
        regex: /^([\w-]+)\{(.+?)\}/,
        shape: "diamond"
      }], bXh = /^([\w-]+)/, yXh = /^:::([\w][\w-]*)/, wS = {
        x: 1,
        y: 0
      }, Ny = {
        x: 1,
        y: 2
      }, CS = {
        x: 0,
        y: 1
      }, v1 = {
        x: 2,
        y: 1
      }, d2e = {
        x: 2,
        y: 0
      }, Z0e = {
        x: 0,
        y: 0
      }, P5e = {
        x: 2,
        y: 2
      }, h2e = {
        x: 0,
        y: 2
      }, qkt = {
        x: 1,
        y: 1
      }, SXh = {
        name: "",
        styles: {}
      }, nSa = {
        fg: "#27272a",
        border: "#a1a1aa",
        line: "#71717a",
        arrow: "#52525b",
        corner: "#71717a",
        junction: "#a1a1aa"
      }, hgi = "\x1B[", pgi = `${hgi}0m`, kXh = new Set(["\u2500", "\u2502", "\u250C", "\u2510", "\u2514", "\u2518", "\u251C", "\u2524", "\u252C", "\u2534", "\u253C", "\u2574", "\u2575", "\u2576", "\u2577"]), wXh = {
        "\u2500": {
          "\u2502": "\u253C",
          "\u250C": "\u252C",
          "\u2510": "\u252C",
          "\u2514": "\u2534",
          "\u2518": "\u2534",
          "\u251C": "\u253C",
          "\u2524": "\u253C",
          "\u252C": "\u252C",
          "\u2534": "\u2534"
        },
        "\u2502": {
          "\u2500": "\u253C",
          "\u250C": "\u251C",
          "\u2510": "\u2524",
          "\u2514": "\u251C",
          "\u2518": "\u2524",
          "\u251C": "\u251C",
          "\u2524": "\u2524",
          "\u252C": "\u253C",
          "\u2534": "\u253C"
        },
        "\u250C": {
          "\u2500": "\u252C",
          "\u2502": "\u251C",
          "\u2510": "\u252C",
          "\u2514": "\u251C",
          "\u2518": "\u253C",
          "\u251C": "\u251C",
          "\u2524": "\u253C",
          "\u252C": "\u252C",
          "\u2534": "\u253C"
        },
        "\u2510": {
          "\u2500": "\u252C",
          "\u2502": "\u2524",
          "\u250C": "\u252C",
          "\u2514": "\u253C",
          "\u2518": "\u2524",
          "\u251C": "\u253C",
          "\u2524": "\u2524",
          "\u252C": "\u252C",
          "\u2534": "\u253C"
        },
        "\u2514": {
          "\u2500": "\u2534",
          "\u2502": "\u251C",
          "\u250C": "\u251C",
          "\u2510": "\u253C",
          "\u2518": "\u2534",
          "\u251C": "\u251C",
          "\u2524": "\u253C",
          "\u252C": "\u253C",
          "\u2534": "\u2534"
        },
        "\u2518": {
          "\u2500": "\u2534",
          "\u2502": "\u2524",
          "\u250C": "\u253C",
          "\u2510": "\u2524",
          "\u2514": "\u2534",
          "\u251C": "\u253C",
          "\u2524": "\u2524",
          "\u252C": "\u253C",
          "\u2534": "\u2534"
        },
        "\u251C": {
          "\u2500": "\u253C",
          "\u2502": "\u251C",
          "\u250C": "\u251C",
          "\u2510": "\u253C",
          "\u2514": "\u251C",
          "\u2518": "\u253C",
          "\u2524": "\u253C",
          "\u252C": "\u253C",
          "\u2534": "\u253C"
        },
        "\u2524": {
          "\u2500": "\u253C",
          "\u2502": "\u2524",
          "\u250C": "\u253C",
          "\u2510": "\u2524",
          "\u2514": "\u253C",
          "\u2518": "\u2524",
          "\u251C": "\u253C",
          "\u252C": "\u253C",
          "\u2534": "\u253C"
        },
        "\u252C": {
          "\u2500": "\u252C",
          "\u2502": "\u253C",
          "\u250C": "\u252C",
          "\u2510": "\u252C",
          "\u2514": "\u253C",
          "\u2518": "\u253C",
          "\u251C": "\u253C",
          "\u2524": "\u253C",
          "\u2534": "\u253C"
        },
        "\u2534": {
          "\u2500": "\u2534",
          "\u2502": "\u253C",
          "\u250C": "\u253C",
          "\u2510": "\u253C",
          "\u2514": "\u2534",
          "\u2518": "\u2534",
          "\u251C": "\u253C",
          "\u2524": "\u253C",
          "\u252C": "\u253C"
        }
      }, CXh = {
        "\u25B2": "\u25BC",
        "\u25BC": "\u25B2",
        "\u25E4": "\u25E3",
        "\u25E3": "\u25E4",
        "\u25E5": "\u25E2",
        "\u25E2": "\u25E5",
        "^": "v",
        v: "^",
        "\u250C": "\u2514",
        "\u2514": "\u250C",
        "\u2510": "\u2518",
        "\u2518": "\u2510",
        "\u252C": "\u2534",
        "\u2534": "\u252C",
        "\u2575": "\u2577",
        "\u2577": "\u2575"
      }, TXh = class {
        constructor() {
          lXh(this, "items", []);
        }
        get length() {
          return this.items.length;
        }
        push(t) {
          this.items.push(t), this.bubbleUp(this.items.length - 1);
        }
        pop() {
          if (this.items.length === 0) return;
          const t = this.items[0],
            e = this.items.pop();
          return this.items.length > 0 && (this.items[0] = e, this.sinkDown(0)), t;
        }
        bubbleUp(t) {
          for (; t > 0;) {
            const e = t - 1 >> 1;
            if (this.items[t].priority < this.items[e].priority) [this.items[t], this.items[e]] = [this.items[e], this.items[t]], t = e;else break;
          }
        }
        sinkDown(t) {
          const e = this.items.length;
          for (;;) {
            let n = t;
            const i = 2 * t + 1,
              r = 2 * t + 2;
            if (i < e && this.items[i].priority < this.items[n].priority && (n = i), r < e && this.items[r].priority < this.items[n].priority && (n = r), n !== t) [this.items[t], this.items[n]] = [this.items[n], this.items[t]], t = n;else break;
          }
        }
      }, EXh = [{
        x: 1,
        y: 0
      }, {
        x: -1,
        y: 0
      }, {
        x: 0,
        y: 1
      }, {
        x: 0,
        y: -1
      }], iSa = {
        rectangle: {
          unicode: {
            tl: "\u250C",
            tr: "\u2510",
            bl: "\u2514",
            br: "\u2518"
          },
          ascii: {
            tl: "+",
            tr: "+",
            bl: "+",
            br: "+"
          }
        },
        rounded: {
          unicode: {
            tl: "\u256D",
            tr: "\u256E",
            bl: "\u2570",
            br: "\u256F"
          },
          ascii: {
            tl: ".",
            tr: ".",
            bl: "'",
            br: "'"
          }
        },
        circle: {
          unicode: {
            tl: "\u25EF",
            tr: "\u25EF",
            bl: "\u25EF",
            br: "\u25EF"
          },
          ascii: {
            tl: "o",
            tr: "o",
            bl: "o",
            br: "o"
          }
        },
        doublecircle: {
          unicode: {
            tl: "\u25CE",
            tr: "\u25CE",
            bl: "\u25CE",
            br: "\u25CE"
          },
          ascii: {
            tl: "@",
            tr: "@",
            bl: "@",
            br: "@"
          }
        },
        diamond: {
          unicode: {
            tl: "\u25C7",
            tr: "\u25C7",
            bl: "\u25C7",
            br: "\u25C7"
          },
          ascii: {
            tl: "<",
            tr: ">",
            bl: "<",
            br: ">"
          }
        },
        hexagon: {
          unicode: {
            tl: "\u231C",
            tr: "\u231D",
            bl: "\u231E",
            br: "\u231F"
          },
          ascii: {
            tl: "*",
            tr: "*",
            bl: "*",
            br: "*"
          }
        },
        stadium: {
          unicode: {
            tl: "(",
            tr: ")",
            bl: "(",
            br: ")"
          },
          ascii: {
            tl: "(",
            tr: ")",
            bl: "(",
            br: ")"
          }
        },
        subroutine: {
          unicode: {
            tl: "\u255F",
            tr: "\u2562",
            bl: "\u255F",
            br: "\u2562"
          },
          ascii: {
            tl: "|",
            tr: "|",
            bl: "|",
            br: "|"
          }
        },
        cylinder: {
          unicode: {
            tl: "\u256D",
            tr: "\u256E",
            bl: "\u2570",
            br: "\u256F"
          },
          ascii: {
            tl: ".",
            tr: ".",
            bl: "'",
            br: "'"
          }
        },
        asymmetric: {
          unicode: {
            tl: "\u25B7",
            tr: "\u2510",
            bl: "\u25B7",
            br: "\u2518"
          },
          ascii: {
            tl: ">",
            tr: "+",
            bl: ">",
            br: "+"
          }
        },
        trapezoid: {
          unicode: {
            tl: "/",
            tr: "\\",
            bl: "\u2514",
            br: "\u2518"
          },
          ascii: {
            tl: "/",
            tr: "\\",
            bl: "+",
            br: "+"
          }
        },
        "trapezoid-alt": {
          unicode: {
            tl: "\u250C",
            tr: "\u2510",
            bl: "\\",
            br: "/"
          },
          ascii: {
            tl: "+",
            tr: "+",
            bl: "\\",
            br: "/"
          }
        },
        "state-start": {
          unicode: {
            tl: "\u25CF",
            tr: "\u25CF",
            bl: "\u25CF",
            br: "\u25CF"
          },
          ascii: {
            tl: "*",
            tr: "*",
            bl: "*",
            br: "*"
          }
        },
        "state-end": {
          unicode: {
            tl: "\u25C9",
            tr: "\u25C9",
            bl: "\u25C9",
            br: "\u25C9"
          },
          ascii: {
            tl: "@",
            tr: "@",
            bl: "@",
            br: "@"
          }
        }
      }, rSa = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("rectangle", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, IXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("diamond", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, xXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("circle", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, AXh = {
        getDimensions(t, e) {
          return {
            width: 5,
            height: 3,
            labelArea: {
              x: 2,
              y: 1,
              width: 1,
              height: 1
            },
            gridColumns: [1, 3, 1],
            gridRows: [1, 1, 1]
          };
        },
        render(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = QY(i - 1, r - 1),
            o = Math.floor(i / 2);
          return n.useAscii ? (s[0][0] = ".", s[1][0] = "-", s[2][0] = "-", s[3][0] = "-", s[4][0] = ".", s[0][1] = "|", s[o][1] = "*", s[4][1] = "|", s[0][2] = "'", s[1][2] = "-", s[2][2] = "-", s[3][2] = "-", s[4][2] = "'") : (s[0][0] = "\u256D", s[1][0] = "\u2500", s[2][0] = "\u2500", s[3][0] = "\u2500", s[4][0] = "\u256E", s[0][1] = "\u2502", s[o][1] = "\u25CF", s[4][1] = "\u2502", s[0][2] = "\u2570", s[1][2] = "\u2500", s[2][2] = "\u2500", s[3][2] = "\u2500", s[4][2] = "\u256F"), s;
        },
        getAttachmentPoint(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = n.x + Math.floor(i / 2),
            o = n.y + Math.floor(r / 2);
          return bc(t, wS) ? {
            x: s,
            y: n.y
          } : bc(t, Ny) ? {
            x: s,
            y: n.y + r - 1
          } : bc(t, CS) ? {
            x: n.x,
            y: o
          } : bc(t, v1) ? {
            x: n.x + i - 1,
            y: o
          } : {
            x: s,
            y: o
          };
        }
      }, RXh = {
        getDimensions(t, e) {
          return {
            width: 5,
            height: 3,
            labelArea: {
              x: 2,
              y: 1,
              width: 1,
              height: 1
            },
            gridColumns: [1, 3, 1],
            gridRows: [1, 1, 1]
          };
        },
        render(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = QY(i - 1, r - 1),
            o = Math.floor(i / 2);
          return n.useAscii ? (s[0][0] = "#", s[1][0] = "=", s[2][0] = "=", s[3][0] = "=", s[4][0] = "#", s[0][1] = "#", s[o][1] = "*", s[4][1] = "#", s[0][2] = "#", s[1][2] = "=", s[2][2] = "=", s[3][2] = "=", s[4][2] = "#") : (s[0][0] = "\u2554", s[1][0] = "\u2550", s[2][0] = "\u2550", s[3][0] = "\u2550", s[4][0] = "\u2557", s[0][1] = "\u2551", s[o][1] = "\u25CE", s[4][1] = "\u2551", s[0][2] = "\u255A", s[1][2] = "\u2550", s[2][2] = "\u2550", s[3][2] = "\u2550", s[4][2] = "\u255D"), s;
        },
        getAttachmentPoint(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = n.x + Math.floor(i / 2),
            o = n.y + Math.floor(r / 2);
          return bc(t, wS) ? {
            x: s,
            y: n.y
          } : bc(t, Ny) ? {
            x: s,
            y: n.y + r - 1
          } : bc(t, CS) ? {
            x: n.x,
            y: o
          } : bc(t, v1) ? {
            x: n.x + i - 1,
            y: o
          } : {
            x: s,
            y: o
          };
        }
      }, PXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("rounded", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, MXh = {
        getDimensions(t, e) {
          const n = t$(t),
            i = Math.max(...n.map(c => c.length), 0),
            r = n.length,
            s = 2 * e.padding + i,
            o = s + 4,
            a = r + 2 * e.padding,
            l = Math.max(a + 2, 3);
          return {
            width: o,
            height: l,
            labelArea: {
              x: 2 + e.padding,
              y: 1 + e.padding,
              width: i,
              height: r
            },
            gridColumns: [2, s, 2],
            gridRows: [1, a, 1]
          };
        },
        render(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = QY(i - 1, r - 1),
            o = Math.floor(r / 2),
            a = n.useAscii ? "-" : "\u2500";
          if (r === 3) s[0][o] = "(", s[i - 1][o] = ")";else if (n.useAscii) {
            for (let u = 0; u < r; u++) s[0][u] = "(", s[i - 1][u] = ")";
            for (let u = 1; u < i - 1; u++) s[u][0] = a, s[u][r - 1] = a;
          } else {
            s[0][0] = "\u256D";
            for (let u = 1; u < i - 1; u++) s[u][0] = a;
            s[i - 1][0] = "\u256E";
            for (let u = 1; u < r - 1; u++) s[0][u] = "\u2502", s[i - 1][u] = "\u2502";
            s[0][r - 1] = "\u2570";
            for (let u = 1; u < i - 1; u++) s[u][r - 1] = a;
            s[i - 1][r - 1] = "\u256F";
          }
          const l = t$(t),
            c = o - Math.floor((l.length - 1) / 2);
          for (let u = 0; u < l.length; u++) {
            const d = l[u],
              h = Math.floor(i / 2) - Math.floor(d.length / 2);
            for (let p = 0; p < d.length; p++) {
              const f = h + p,
                g = c + u;
              f > 0 && f < i - 1 && g >= 0 && g < r && (s[f][g] = d[p]);
            }
          }
          return s;
        },
        getAttachmentPoint: u2e
      }, DXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("hexagon", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, NXh = {
        getDimensions(t, e) {
          const n = t$(t),
            i = Math.max(...n.map(c => c.length), 0),
            r = n.length,
            s = 2 * e.padding + i,
            o = s + 4,
            a = r + 2 * e.padding,
            l = a + 2;
          return {
            width: o,
            height: l,
            labelArea: {
              x: 2 + e.padding,
              y: 1 + e.padding,
              width: i,
              height: r
            },
            gridColumns: [2, s, 2],
            gridRows: [1, a, 1]
          };
        },
        render(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = QY(i - 1, r - 1),
            o = n.useAscii ? "-" : "\u2500",
            a = n.useAscii ? "|" : "\u2502";
          s[0][0] = n.useAscii ? "+" : "\u250C", s[1][0] = n.useAscii ? "+" : "\u252C";
          for (let d = 2; d < i - 2; d++) s[d][0] = o;
          s[i - 2][0] = n.useAscii ? "+" : "\u252C", s[i - 1][0] = n.useAscii ? "+" : "\u2510";
          for (let d = 1; d < r - 1; d++) s[0][d] = a, s[1][d] = a, s[i - 2][d] = a, s[i - 1][d] = a;
          s[0][r - 1] = n.useAscii ? "+" : "\u2514", s[1][r - 1] = n.useAscii ? "+" : "\u2534";
          for (let d = 2; d < i - 2; d++) s[d][r - 1] = o;
          s[i - 2][r - 1] = n.useAscii ? "+" : "\u2534", s[i - 1][r - 1] = n.useAscii ? "+" : "\u2518";
          const l = t$(t),
            u = Math.floor(r / 2) - Math.floor((l.length - 1) / 2);
          for (let d = 0; d < l.length; d++) {
            const h = l[d],
              p = Math.floor(i / 2) - Math.floor(h.length / 2);
            for (let f = 0; f < h.length; f++) {
              const g = p + f,
                _ = u + d;
              g > 1 && g < i - 2 && _ > 0 && _ < r - 1 && (s[g][_] = h[f]);
            }
          }
          return s;
        },
        getAttachmentPoint: u2e
      }, LXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("doublecircle", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, OXh = {
        getDimensions(t, e) {
          const n = t$(t),
            i = Math.max(...n.map(c => c.length), 0),
            r = n.length,
            s = 2 * e.padding + i,
            o = s + 2,
            a = r + 2 * e.padding + 2,
            l = a + 2;
          return {
            width: o,
            height: l,
            labelArea: {
              x: 1 + e.padding,
              y: 2 + e.padding,
              width: i,
              height: r
            },
            gridColumns: [1, s, 1],
            gridRows: [2, a - 2, 2]
          };
        },
        render(t, e, n) {
          const {
              width: i,
              height: r
            } = e,
            s = QY(i - 1, r - 1),
            o = n.useAscii ? "-" : "\u2500",
            a = n.useAscii ? "|" : "\u2502";
          s[0][0] = n.useAscii ? "." : "\u256D";
          for (let d = 1; d < i - 1; d++) s[d][0] = o;
          s[i - 1][0] = n.useAscii ? "." : "\u256E", s[0][1] = a;
          for (let d = 1; d < i - 1; d++) s[d][1] = o;
          s[i - 1][1] = a;
          for (let d = 2; d < r - 2; d++) s[0][d] = a, s[i - 1][d] = a;
          s[0][r - 2] = a;
          for (let d = 1; d < i - 1; d++) s[d][r - 2] = o;
          s[i - 1][r - 2] = a, s[0][r - 1] = n.useAscii ? "'" : "\u2570";
          for (let d = 1; d < i - 1; d++) s[d][r - 1] = o;
          s[i - 1][r - 1] = n.useAscii ? "'" : "\u256F";
          const l = t$(t),
            u = Math.floor(r / 2) - Math.floor((l.length - 1) / 2);
          for (let d = 0; d < l.length; d++) {
            const h = l[d],
              p = Math.floor(i / 2) - Math.floor(h.length / 2);
            for (let f = 0; f < h.length; f++) {
              const g = p + f,
                _ = u + d;
              g > 0 && g < i - 1 && _ > 1 && _ < r - 2 && (s[g][_] = h[f]);
            }
          }
          return s;
        },
        getAttachmentPoint: u2e
      }, FXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("asymmetric", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, BXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("trapezoid", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, UXh = {
        getDimensions: Trt,
        render(t, e, n) {
          const i = WWe("trapezoid-alt", n.useAscii);
          return Ert(t, e, i, n.useAscii);
        },
        getAttachmentPoint: u2e
      }, jXh = new Map([["rectangle", rSa], ["rounded", PXh], ["diamond", IXh], ["stadium", MXh], ["circle", xXh], ["subroutine", NXh], ["doublecircle", LXh], ["hexagon", DXh], ["cylinder", OXh], ["asymmetric", FXh], ["trapezoid", BXh], ["trapezoid-alt", UXh], ["state-start", AXh], ["state-end", RXh]]), $Xh = {
        solid: {
          h: {
            unicode: "\u2500",
            ascii: "-"
          },
          v: {
            unicode: "\u2502",
            ascii: "|"
          }
        },
        dotted: {
          h: {
            unicode: "\u2504",
            ascii: "."
          },
          v: {
            unicode: "\u2506",
            ascii: ":"
          }
        },
        thick: {
          h: {
            unicode: "\u2501",
            ascii: "="
          },
          v: {
            unicode: "\u2503",
            ascii: "\u2016"
          }
        }
      }, mgi = "#3b82f6", sSa = 60, oSa = 20, HXh = {
        hLine: "\u2500",
        vLine: "\u2502",
        origin: "\u253C",
        yTick: "\u2524",
        xTick: "\u252C",
        bar: "\u2588",
        grid: "\xB7",
        cornerTL: "\u256D",
        cornerTR: "\u256E",
        cornerBL: "\u2570",
        cornerBR: "\u256F"
      }, WXh = {
        hLine: "-",
        vLine: "|",
        origin: "+",
        yTick: "+",
        xTick: "+",
        bar: "#",
        grid: ".",
        cornerTL: "+",
        cornerTR: "+",
        cornerBL: "+",
        cornerBR: "+"
      }, GXh = OYh, qXh = "'JetBrains Mono'", gX1 = `${qXh}, 'SF Mono', 'Fira Code', ui-monospace, monospace`, GS = {
        nodeLabel: 13,
        edgeLabel: 11,
        groupHeader: 12
      }, AD = {
        nodeLabel: 500,
        edgeLabel: 400,
        groupHeader: 600
      }, ykn = {
        horizontal: 20,
        vertical: 10,
        diamondExtra: 24
      }, gF = {
        outerBox: 1,
        innerBox: .75,
        connector: 1
      }, xne = "0.35em", zkt = {
        width: 8,
        height: 5
      }, R9r = null, Skn = null, kkn = {
        font: "Inter",
        padding: 40,
        nodeSpacing: 28,
        layerSpacing: 48,
        mergeEdges: !0,
        thoroughness: 3
      }, wA = {
        padding: 30,
        actorGap: 140,
        actorHeight: 40,
        actorPadX: 16,
        headerGap: 20,
        messageRowHeight: 40,
        selfMessageHeight: 30,
        activationWidth: 10,
        blockPadX: 10,
        blockPadTop: 40,
        blockPadBottom: 8,
        blockHeaderExtra: 28,
        dividerExtra: 24,
        noteWidth: 60,
        notePadX: 12,
        notePadY: 6,
        noteGap: 10
      }, Y8 = {
        padding: 40,
        boxPadX: 8,
        headerBaseHeight: 32,
        annotationHeight: 16,
        memberRowHeight: 20,
        sectionPadY: 8,
        emptySectionHeight: 8,
        minWidth: 120,
        memberFontSize: 11,
        memberFontWeight: 400,
        nodeSpacing: 40,
        layerSpacing: 60
      }, fgi = {
        memberSize: 11,
        memberWeight: 400,
        annotationSize: 10,
        annotationWeight: 500
      }, ggi = rgi, Bhe = {
        padding: 40,
        boxPadX: 14,
        headerHeight: 34,
        rowHeight: 22,
        minWidth: 140,
        attrFontSize: 11,
        attrFontWeight: 400,
        nodeSpacing: 70,
        layerSpacing: 90
      }, qWe = {
        attrSize: 11,
        attrWeight: 400,
        keySize: 9,
        keyWeight: 600
      }, P9r = rgi, __ = {
        plotWidth: 600,
        plotHeight: 340,
        padding: 22,
        titleFontSize: 18,
        titleFontWeight: 600,
        titleHeight: 42,
        axisLabelFontSize: 14,
        axisLabelFontWeight: 400,
        axisTitleFontSize: 15,
        axisTitleFontWeight: 500,
        xLabelHeight: 38,
        yLabelWidth: 58,
        yLabelGap: 18,
        axisTitlePad: 30,
        tickLength: 4,
        barPadRatio: .2,
        barGroupGap: 0,
        maxBarWidth: 40,
        legendFontSize: 14,
        legendFontWeight: 400,
        legendHeight: 28,
        legendSwatchW: 14,
        legendSwatchH: 14,
        legendGap: 6,
        legendItemGap: 16
      }, SB = {
        titleSize: 18,
        titleWeight: 600,
        axisTitleSize: 15,
        axisTitleWeight: 500,
        labelSize: 14,
        labelWeight: 400,
        legendSize: 14,
        legendWeight: 400,
        dotRadius: 5,
        lineWidth: 2.5,
        barRadius: 8
      }, Y3 = {
        fontSize: 15,
        fontWeight: 500,
        height: 32,
        padX: 14,
        offsetY: 12,
        rx: 8,
        minY: 4,
        pointerSize: 6
      }, zXh = J1a, VXh = sXh;
    }
  });
import { jsxs as M9r, jsx as wkn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as KXh, useState as aSa, useCallback as YXh, useEffect as _X1 } from "./react-runtime/react/esm-index-production.js";
function bX1() {
  return zWe.root;
}
function yX1() {
  return zWe.loading;
}
function SX1() {
  return zWe.error;
}
function kX1() {
  return zWe.errorHeader;
}
function wX1() {
  return zWe.errorIcon;
}
function CX1() {
  return zWe.errorDetails;
}
function TX1() {
  return zWe.errorDetailsSummary;
}
function EX1() {
  return zWe.errorSource;
}
function IX1() {
  return zWe.content;
}
function xX1(t) {
  const e = t.split(`
`);
  if (e.length === 0) return t;
  let n = 0;
  for (; n < e.length && e[n].trim() === "";) n++;
  if (n >= e.length || e[n].trim() !== "---") return t;
  let i = -1;
  for (let o = n + 1; o < e.length; o++) if (e[o].trim() === "---") {
    i = o;
    break;
  }
  if (i === -1) return t;
  const r = e.slice(i + 1),
    s = r.findIndex(o => o.trim() !== "");
  return s === -1 ? "" : r.slice(s).join(`
`);
}
function AX1(t) {
  const e = t.trim();
  if (e === "" || URL.canParse(e)) return !1;
  let n;
  try {
    n = new URL(e, lSa);
  } catch {
    return !1;
  }
  return n.origin === JXh;
}
function RX1(t) {
  const e = new Map();
  return {
    content: t.replace(QXh, (i, r, s) => {
      const o = ZXh.exec(s.trim())?.[1];
      return o !== void 0 && AX1(o) && e.set(r, o.trim()), "";
    }),
    links: e
  };
}
function PX1(t, e) {
  if (e.size !== 0) for (const n of t.querySelectorAll("g.node[data-id]")) {
    const i = e.get(n.getAttribute("data-id") ?? "");
    if (i === void 0) continue;
    const r = document.createElementNS(eQh, "a");
    r.setAttribute("href", i), r.setAttribute("class", "ui-mermaid-diagram__node-link"), r.replaceChildren(...n.childNodes), n.replaceChildren(r);
  }
}
function MX1(t) {
  for (const e of t.querySelectorAll("g.node")) {
    let n = !1;
    for (const i of e.querySelectorAll("text")) if (i.getAttribute("fill")?.startsWith("var(") !== !0) {
      n = !0;
      break;
    }
    n || e.setAttribute("data-fade-fill", "");
  }
}
function DX1(t) {
  if (!t) return t;
  let e = xX1(t);
  e = e.replace(/(-+>(?:\|[^|]*\|)?)\s{2,}([A-Za-z0-9_]+)/g, "$1 $2");
  const n = i => /^(https?:)?\/\//i.test(i);
  return e = e.replace(/<img[^>]*\ssrc\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (i, r, s) => {
    const o = r || s;
    return o && n(o) ? "" : i;
  }), e = e.replace(/<(?:image|use|feimage)[^>]*\s(?:href|xlink:href)\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (i, r, s) => {
    const o = r || s;
    return o && n(o) ? "" : i;
  }), e = e.replace(/\ssrcset\s*=\s*['"]([^'"]*)['"]/gi, (i, r) => /(https?:)?\/\//i.test(r) ? "" : i), e = e.replace(/\sstyle=['"]([^'"]*)['"](?=\s|>|$)/gi, (i, r) => ` style="${r.replace(/url\(\s*['"]?(https?:)?\/\/[^)]*\)/gi, "")}"`), e = e.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, i => /url\(\s*['"]?(https?:)?\/\//i.test(i) ? "" : i), e;
}
async function NX1() {
  return D9r || (D9r = (await Promise.resolve().then(() => (vX1(), GKh))).renderMermaidSVG), D9r;
}
function LX1() {
  N9r !== null || typeof MutationObserver > "u" || typeof document > "u" || (N9r = new MutationObserver(() => {
    _gi = null;
  }), N9r.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["style", "class"]
  }));
}
function OX1() {
  if (_gi !== null) return _gi;
  if (typeof document > "u") return "system-ui, sans-serif";
  const t = getComputedStyle(document.documentElement).getPropertyValue("--cursor-font-family-sans").trim(),
    e = t || "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  return t && (_gi = e, LX1()), e;
}
function FX1(t) {
  const e = Number(t.dataset.xychartColors);
  if (!(!Number.isSafeInteger(e) || e < 0)) for (let n = 0; n <= e; n++) t.style.setProperty(`--xychart-color-${n}`, cSa[n % cSa.length]);
}
function BX1(t) {
  t.style.setProperty("--bg", "var(--cursor-bg-editor)"), t.style.setProperty("--fg", "var(--cursor-text-primary)"), t.style.setProperty("--line", "var(--cursor-icon-tertiary)"), t.style.setProperty("--accent", "var(--cursor-text-cyan-primary)"), t.style.setProperty("--muted", "var(--cursor-text-secondary)"), t.style.setProperty("--surface", "var(--cursor-bg-tertiary)"), t.style.setProperty("--border", "var(--cursor-icon-tertiary)"), FX1(t);
}