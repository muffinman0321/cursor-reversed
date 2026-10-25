var TVl,
  EVl,
  IVl,
  H2i,
  c1e,
  xVl,
  AVl,
  RVl,
  MVl,
  DVl,
  PVl,
  JMs,
  eDs,
  LVl,
  NVl,
  OVl,
  FVl,
  BVl,
  UVl,
  ub,
  jv,
  db,
  p_,
  T_e,
  gde,
  l1e,
  E_e,
  IQe,
  $Vl,
  tDs,
  IIn,
  xIn,
  HVl,
  WVl,
  GVl,
  jVl,
  VVl,
  nDs,
  iDs,
  qVl,
  zVl,
  KVl,
  YVl,
  XVl,
  ZVl,
  QVl,
  JVl,
  eql,
  tql,
  nql,
  iql,
  rql,
  sql,
  oql,
  AIn,
  rDs,
  sDs,
  aql,
  cql,
  lql,
  uql,
  eBf,
  Pb,
  wA,
  m8t,
  bN,
  mq,
  xQe,
  W2i,
  g8t,
  f8t,
  sT,
  eB,
  RIn,
  MIn,
  Xee,
  sPe,
  G2i,
  qg,
  mF,
  IR,
  dql,
  hql,
  tBf = W({
    "index.js"() {
      I(), O2f(), W2f(), PMs(), TVl = Object.defineProperty, EVl = (e, t, n) => t in e ? TVl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, IVl = (e, t, n) => EVl(e, typeof t != "symbol" ? t + "" : t, n), H2i = {
        bg: "#FFFFFF",
        fg: "#27272A"
      }, c1e = {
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
      }, xVl = {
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
      }, AVl = new Set(["i", "l", "t", "f", "j", "I", "1", "!", "|", ".", ",", ":", ";", "'"]), RVl = new Set(["W", "M", "w", "m", "@", "%"]), MVl = new Set(["W", "M"]), DVl = new Set(["(", ")", "[", "]", "{", "}", "/", "\\", "-", '"', "`"]), PVl = /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u, JMs = 1.3, eDs = /<(\/)?(?:(b|strong)|(i|em)|(u)|(s|del))\s*>/gi, LVl = /<\/?(?:b|strong|i|em|u|s|del)\s*>/i, NVl = /^(<)?(-->|-.->|==>|---|-\.-|===)(?:\|([^|]*)\|)?/, OVl = /^(<)?(--|-\.|==)\s+(.+?)\s+(-->|---|\.\->|-\.\-|==>|===)/, FVl = [{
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
      }], BVl = /^([\w-]+)/, UVl = /^:::([\w][\w-]*)/, ub = {
        x: 1,
        y: 0
      }, jv = {
        x: 1,
        y: 2
      }, db = {
        x: 0,
        y: 1
      }, p_ = {
        x: 2,
        y: 1
      }, T_e = {
        x: 2,
        y: 0
      }, gde = {
        x: 0,
        y: 0
      }, l1e = {
        x: 2,
        y: 2
      }, E_e = {
        x: 0,
        y: 2
      }, IQe = {
        x: 1,
        y: 1
      }, $Vl = {
        name: "",
        styles: {}
      }, tDs = {
        fg: "#27272a",
        border: "#a1a1aa",
        line: "#71717a",
        arrow: "#52525b",
        corner: "#71717a",
        junction: "#a1a1aa"
      }, IIn = "\x1B[", xIn = `${IIn}0m`, HVl = new Set(["\u2500", "\u2502", "\u250C", "\u2510", "\u2514", "\u2518", "\u251C", "\u2524", "\u252C", "\u2534", "\u253C", "\u2574", "\u2575", "\u2576", "\u2577"]), WVl = {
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
      }, GVl = {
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
      }, jVl = class {
        constructor() {
          IVl(this, "items", []);
        }
        get length() {
          return this.items.length;
        }
        push(e) {
          this.items.push(e), this.bubbleUp(this.items.length - 1);
        }
        pop() {
          if (this.items.length === 0) return;
          const e = this.items[0],
            t = this.items.pop();
          return this.items.length > 0 && (this.items[0] = t, this.sinkDown(0)), e;
        }
        bubbleUp(e) {
          for (; e > 0;) {
            const t = e - 1 >> 1;
            if (this.items[e].priority < this.items[t].priority) [this.items[e], this.items[t]] = [this.items[t], this.items[e]], e = t;else break;
          }
        }
        sinkDown(e) {
          const t = this.items.length;
          for (;;) {
            let n = e;
            const i = 2 * e + 1,
              r = 2 * e + 2;
            if (i < t && this.items[i].priority < this.items[n].priority && (n = i), r < t && this.items[r].priority < this.items[n].priority && (n = r), n !== e) [this.items[e], this.items[n]] = [this.items[n], this.items[e]], e = n;else break;
          }
        }
      }, VVl = [{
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
      }], nDs = {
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
      }, iDs = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("rectangle", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, qVl = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("diamond", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, zVl = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("circle", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, KVl = {
        getDimensions(e, t) {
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
        render(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = U$(i - 1, r - 1),
            o = Math.floor(i / 2);
          return n.useAscii ? (s[0][0] = ".", s[1][0] = "-", s[2][0] = "-", s[3][0] = "-", s[4][0] = ".", s[0][1] = "|", s[o][1] = "*", s[4][1] = "|", s[0][2] = "'", s[1][2] = "-", s[2][2] = "-", s[3][2] = "-", s[4][2] = "'") : (s[0][0] = "\u256D", s[1][0] = "\u2500", s[2][0] = "\u2500", s[3][0] = "\u2500", s[4][0] = "\u256E", s[0][1] = "\u2502", s[o][1] = "\u25CF", s[4][1] = "\u2502", s[0][2] = "\u2570", s[1][2] = "\u2500", s[2][2] = "\u2500", s[3][2] = "\u2500", s[4][2] = "\u256F"), s;
        },
        getAttachmentPoint(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = n.x + Math.floor(i / 2),
            o = n.y + Math.floor(r / 2);
          return nc(e, ub) ? {
            x: s,
            y: n.y
          } : nc(e, jv) ? {
            x: s,
            y: n.y + r - 1
          } : nc(e, db) ? {
            x: n.x,
            y: o
          } : nc(e, p_) ? {
            x: n.x + i - 1,
            y: o
          } : {
            x: s,
            y: o
          };
        }
      }, YVl = {
        getDimensions(e, t) {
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
        render(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = U$(i - 1, r - 1),
            o = Math.floor(i / 2);
          return n.useAscii ? (s[0][0] = "#", s[1][0] = "=", s[2][0] = "=", s[3][0] = "=", s[4][0] = "#", s[0][1] = "#", s[o][1] = "*", s[4][1] = "#", s[0][2] = "#", s[1][2] = "=", s[2][2] = "=", s[3][2] = "=", s[4][2] = "#") : (s[0][0] = "\u2554", s[1][0] = "\u2550", s[2][0] = "\u2550", s[3][0] = "\u2550", s[4][0] = "\u2557", s[0][1] = "\u2551", s[o][1] = "\u25CE", s[4][1] = "\u2551", s[0][2] = "\u255A", s[1][2] = "\u2550", s[2][2] = "\u2550", s[3][2] = "\u2550", s[4][2] = "\u255D"), s;
        },
        getAttachmentPoint(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = n.x + Math.floor(i / 2),
            o = n.y + Math.floor(r / 2);
          return nc(e, ub) ? {
            x: s,
            y: n.y
          } : nc(e, jv) ? {
            x: s,
            y: n.y + r - 1
          } : nc(e, db) ? {
            x: n.x,
            y: o
          } : nc(e, p_) ? {
            x: n.x + i - 1,
            y: o
          } : {
            x: s,
            y: o
          };
        }
      }, XVl = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("rounded", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, ZVl = {
        getDimensions(e, t) {
          const n = q5(e),
            i = Math.max(...n.map(l => l.length), 0),
            r = n.length,
            s = 2 * t.padding + i,
            o = s + 4,
            a = r + 2 * t.padding,
            c = Math.max(a + 2, 3);
          return {
            width: o,
            height: c,
            labelArea: {
              x: 2 + t.padding,
              y: 1 + t.padding,
              width: i,
              height: r
            },
            gridColumns: [2, s, 2],
            gridRows: [1, a, 1]
          };
        },
        render(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = U$(i - 1, r - 1),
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
          const c = q5(e),
            l = o - Math.floor((c.length - 1) / 2);
          for (let u = 0; u < c.length; u++) {
            const h = c[u],
              p = Math.floor(i / 2) - Math.floor(h.length / 2);
            for (let g = 0; g < h.length; g++) {
              const f = p + g,
                v = l + u;
              f > 0 && f < i - 1 && v >= 0 && v < r && (s[f][v] = h[g]);
            }
          }
          return s;
        },
        getAttachmentPoint: C_e
      }, QVl = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("hexagon", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, JVl = {
        getDimensions(e, t) {
          const n = q5(e),
            i = Math.max(...n.map(l => l.length), 0),
            r = n.length,
            s = 2 * t.padding + i,
            o = s + 4,
            a = r + 2 * t.padding,
            c = a + 2;
          return {
            width: o,
            height: c,
            labelArea: {
              x: 2 + t.padding,
              y: 1 + t.padding,
              width: i,
              height: r
            },
            gridColumns: [2, s, 2],
            gridRows: [1, a, 1]
          };
        },
        render(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = U$(i - 1, r - 1),
            o = n.useAscii ? "-" : "\u2500",
            a = n.useAscii ? "|" : "\u2502";
          s[0][0] = n.useAscii ? "+" : "\u250C", s[1][0] = n.useAscii ? "+" : "\u252C";
          for (let h = 2; h < i - 2; h++) s[h][0] = o;
          s[i - 2][0] = n.useAscii ? "+" : "\u252C", s[i - 1][0] = n.useAscii ? "+" : "\u2510";
          for (let h = 1; h < r - 1; h++) s[0][h] = a, s[1][h] = a, s[i - 2][h] = a, s[i - 1][h] = a;
          s[0][r - 1] = n.useAscii ? "+" : "\u2514", s[1][r - 1] = n.useAscii ? "+" : "\u2534";
          for (let h = 2; h < i - 2; h++) s[h][r - 1] = o;
          s[i - 2][r - 1] = n.useAscii ? "+" : "\u2534", s[i - 1][r - 1] = n.useAscii ? "+" : "\u2518";
          const c = q5(e),
            u = Math.floor(r / 2) - Math.floor((c.length - 1) / 2);
          for (let h = 0; h < c.length; h++) {
            const p = c[h],
              g = Math.floor(i / 2) - Math.floor(p.length / 2);
            for (let f = 0; f < p.length; f++) {
              const v = g + f,
                b = u + h;
              v > 1 && v < i - 2 && b > 0 && b < r - 1 && (s[v][b] = p[f]);
            }
          }
          return s;
        },
        getAttachmentPoint: C_e
      }, eql = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("doublecircle", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, tql = {
        getDimensions(e, t) {
          const n = q5(e),
            i = Math.max(...n.map(l => l.length), 0),
            r = n.length,
            s = 2 * t.padding + i,
            o = s + 2,
            a = r + 2 * t.padding + 2,
            c = a + 2;
          return {
            width: o,
            height: c,
            labelArea: {
              x: 1 + t.padding,
              y: 2 + t.padding,
              width: i,
              height: r
            },
            gridColumns: [1, s, 1],
            gridRows: [2, a - 2, 2]
          };
        },
        render(e, t, n) {
          const {
              width: i,
              height: r
            } = t,
            s = U$(i - 1, r - 1),
            o = n.useAscii ? "-" : "\u2500",
            a = n.useAscii ? "|" : "\u2502";
          s[0][0] = n.useAscii ? "." : "\u256D";
          for (let h = 1; h < i - 1; h++) s[h][0] = o;
          s[i - 1][0] = n.useAscii ? "." : "\u256E", s[0][1] = a;
          for (let h = 1; h < i - 1; h++) s[h][1] = o;
          s[i - 1][1] = a;
          for (let h = 2; h < r - 2; h++) s[0][h] = a, s[i - 1][h] = a;
          s[0][r - 2] = a;
          for (let h = 1; h < i - 1; h++) s[h][r - 2] = o;
          s[i - 1][r - 2] = a, s[0][r - 1] = n.useAscii ? "'" : "\u2570";
          for (let h = 1; h < i - 1; h++) s[h][r - 1] = o;
          s[i - 1][r - 1] = n.useAscii ? "'" : "\u256F";
          const c = q5(e),
            u = Math.floor(r / 2) - Math.floor((c.length - 1) / 2);
          for (let h = 0; h < c.length; h++) {
            const p = c[h],
              g = Math.floor(i / 2) - Math.floor(p.length / 2);
            for (let f = 0; f < p.length; f++) {
              const v = g + f,
                b = u + h;
              v > 0 && v < i - 1 && b > 1 && b < r - 2 && (s[v][b] = p[f]);
            }
          }
          return s;
        },
        getAttachmentPoint: C_e
      }, nql = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("asymmetric", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, iql = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("trapezoid", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, rql = {
        getDimensions: $4e,
        render(e, t, n) {
          const i = iPe("trapezoid-alt", n.useAscii);
          return H4e(e, t, i, n.useAscii);
        },
        getAttachmentPoint: C_e
      }, sql = new Map([["rectangle", iDs], ["rounded", XVl], ["diamond", qVl], ["stadium", ZVl], ["circle", zVl], ["subroutine", JVl], ["doublecircle", eql], ["hexagon", QVl], ["cylinder", tql], ["asymmetric", nql], ["trapezoid", iql], ["trapezoid-alt", rql], ["state-start", KVl], ["state-end", YVl]]), oql = {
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
      }, AIn = "#3b82f6", rDs = 60, sDs = 20, aql = {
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
      }, cql = {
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
      }, lql = tVl, uql = "'JetBrains Mono'", eBf = `${uql}, 'SF Mono', 'Fira Code', ui-monospace, monospace`, Pb = {
        nodeLabel: 13,
        edgeLabel: 11,
        groupHeader: 12
      }, wA = {
        nodeLabel: 500,
        edgeLabel: 400,
        groupHeader: 600
      }, m8t = {
        horizontal: 20,
        vertical: 10,
        diamondExtra: 24
      }, bN = {
        outerBox: 1,
        innerBox: .75,
        connector: 1
      }, mq = "0.35em", xQe = {
        width: 8,
        height: 5
      }, W2i = null, g8t = null, f8t = {
        font: "Inter",
        padding: 40,
        nodeSpacing: 28,
        layerSpacing: 48,
        mergeEdges: !0,
        thoroughness: 3
      }, sT = {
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
      }, eB = {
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
      }, RIn = {
        memberSize: 11,
        memberWeight: 400,
        annotationSize: 10,
        annotationWeight: 500
      }, MIn = bIn, Xee = {
        padding: 40,
        boxPadX: 14,
        headerHeight: 34,
        rowHeight: 22,
        minWidth: 140,
        attrFontSize: 11,
        attrFontWeight: 400,
        nodeSpacing: 70,
        layerSpacing: 90
      }, sPe = {
        attrSize: 11,
        attrWeight: 400,
        keySize: 9,
        keyWeight: 600
      }, G2i = bIn, qg = {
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
      }, mF = {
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
      }, IR = {
        fontSize: 15,
        fontWeight: 500,
        height: 32,
        padX: 14,
        offsetY: 12,
        rx: 8,
        minY: 4,
        pointerSize: 6
      }, dql = QMs, hql = CVl;
    }
  });
import { jsxs as j2i, jsx as v8t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as pql, useState as oDs, useCallback as mql, useEffect as nBf } from "./react-runtime/react/esm-index-production.js";
function iBf() {
  return oPe.root;
}
function rBf() {
  return oPe.loading;
}
function sBf() {
  return oPe.error;
}
function oBf() {
  return oPe.errorHeader;
}
function aBf() {
  return oPe.errorIcon;
}
function cBf() {
  return oPe.errorDetails;
}
function lBf() {
  return oPe.errorDetailsSummary;
}
function uBf() {
  return oPe.errorSource;
}
function dBf() {
  return oPe.content;
}
function hBf(e) {
  const t = e.split(`
`);
  if (t.length === 0) return e;
  let n = 0;
  for (; n < t.length && t[n].trim() === "";) n++;
  if (n >= t.length || t[n].trim() !== "---") return e;
  let i = -1;
  for (let o = n + 1; o < t.length; o++) if (t[o].trim() === "---") {
    i = o;
    break;
  }
  if (i === -1) return e;
  const r = t.slice(i + 1),
    s = r.findIndex(o => o.trim() !== "");
  return s === -1 ? "" : r.slice(s).join(`
`);
}
function pBf(e) {
  const t = e.trim();
  if (t === "" || URL.canParse(t)) return !1;
  let n;
  try {
    n = new URL(t, aDs);
  } catch {
    return !1;
  }
  return n.origin === _ql;
}
function mBf(e) {
  const t = new Map();
  return {
    content: e.replace(fql, (i, r, s) => {
      const o = vql.exec(s.trim())?.[1];
      return o !== void 0 && pBf(o) && t.set(r, o.trim()), "";
    }),
    links: t
  };
}
function gBf(e, t) {
  if (t.size !== 0) for (const n of e.querySelectorAll("g.node[data-id]")) {
    const i = t.get(n.getAttribute("data-id") ?? "");
    if (i === void 0) continue;
    const r = document.createElementNS(bql, "a");
    r.setAttribute("href", i), r.setAttribute("class", "ui-mermaid-diagram__node-link"), r.replaceChildren(...n.childNodes), n.replaceChildren(r);
  }
}
function fBf(e) {
  for (const t of e.querySelectorAll("g.node")) {
    let n = !1;
    for (const i of t.querySelectorAll("text")) if (i.getAttribute("fill")?.startsWith("var(") !== !0) {
      n = !0;
      break;
    }
    n || t.setAttribute("data-fade-fill", "");
  }
}
function vBf(e) {
  if (!e) return e;
  let t = hBf(e);
  t = t.replace(/(-+>(?:\|[^|]*\|)?)\s{2,}([A-Za-z0-9_]+)/g, "$1 $2");
  const n = i => /^(https?:)?\/\//i.test(i);
  return t = t.replace(/<img[^>]*\ssrc\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (i, r, s) => {
    const o = r || s;
    return o && n(o) ? "" : i;
  }), t = t.replace(/<(?:image|use|feimage)[^>]*\s(?:href|xlink:href)\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (i, r, s) => {
    const o = r || s;
    return o && n(o) ? "" : i;
  }), t = t.replace(/\ssrcset\s*=\s*['"]([^'"]*)['"]/gi, (i, r) => /(https?:)?\/\//i.test(r) ? "" : i), t = t.replace(/\sstyle=['"]([^'"]*)['"](?=\s|>|$)/gi, (i, r) => ` style="${r.replace(/url\(\s*['"]?(https?:)?\/\/[^)]*\)/gi, "")}"`), t = t.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, i => /url\(\s*['"]?(https?:)?\/\//i.test(i) ? "" : i), t;
}
async function _Bf() {
  return q2i || (q2i = (await Promise.resolve().then(() => (tBf(), ljl))).renderMermaidSVG), q2i;
}
function bBf() {
  z2i !== null || typeof MutationObserver > "u" || typeof document > "u" || (z2i = new MutationObserver(() => {
    DIn = null;
  }), z2i.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["style", "class"]
  }));
}
function yBf() {
  if (DIn !== null) return DIn;
  if (typeof document > "u") return "system-ui, sans-serif";
  const e = getComputedStyle(document.documentElement).getPropertyValue("--cursor-font-family-sans").trim(),
    t = e || "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  return e && (DIn = t, bBf()), t;
}
function SBf(e) {
  const t = Number(e.dataset.xychartColors);
  if (!(!Number.isSafeInteger(t) || t < 0)) for (let n = 0; n <= t; n++) e.style.setProperty(`--xychart-color-${n}`, cDs[n % cDs.length]);
}
function kBf(e) {
  e.style.setProperty("--bg", "var(--cursor-bg-editor)"), e.style.setProperty("--fg", "var(--cursor-text-primary)"), e.style.setProperty("--line", "var(--cursor-icon-tertiary)"), e.style.setProperty("--accent", "var(--cursor-text-cyan-primary)"), e.style.setProperty("--muted", "var(--cursor-text-secondary)"), e.style.setProperty("--surface", "var(--cursor-bg-tertiary)"), e.style.setProperty("--border", "var(--cursor-icon-tertiary)"), SBf(e);
}