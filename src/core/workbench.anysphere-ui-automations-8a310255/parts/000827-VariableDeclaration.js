var uTr,
  oLe,
  zC,
  dTr,
  pTr,
  mTr,
  fTr,
  hTr,
  gTr,
  pGt,
  mGt,
  bTr,
  yTr,
  wTr,
  _Tr,
  vTr,
  kTr,
  ps,
  jo,
  ms,
  Vo,
  e6,
  v3,
  BC,
  t6,
  BP,
  xTr,
  fGt,
  Xge,
  Yge,
  CTr,
  STr,
  ETr,
  hGt,
  ATr,
  TTr,
  gGt,
  bGt,
  $Tr,
  ITr,
  NTr,
  RTr,
  MTr,
  PTr,
  jTr,
  LTr,
  DTr,
  FTr,
  OTr,
  zTr,
  BTr,
  qTr,
  UTr,
  Jge,
  yGt,
  wGt,
  GTr,
  WTr,
  HTr,
  VTr,
  ESi,
  ks,
  id,
  AQ,
  Vp,
  M0,
  qP,
  sLe,
  TQ,
  $Q,
  zl,
  Rf,
  Qge,
  ebe,
  kw,
  u8,
  cLe,
  Wa,
  Qm,
  kd,
  ZTr,
  KTr,
  ASi = Te({
    "index.js"() {
      CSi(), uTr = Z$e(SSi(), 1), oLe = {
        bg: "#FFFFFF",
        fg: "#27272A"
      }, zC = {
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
      }, dTr = {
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
      }, i(QSr, "fromShikiTheme"), i(bQ, "buildStyleBlock"), i(yQ, "svgOpenTag"), pTr = new Set(["i", "l", "t", "f", "j", "I", "1", "!", "|", ".", ",", ":", ";", "'"]), mTr = new Set(["W", "M", "w", "m", "@", "%"]), fTr = new Set(["W", "M"]), hTr = new Set(["(", ")", "[", "]", "{", "}", "/", "\\", "-", '"', "`"]), i(e8r, "isCombiningMark"), i(t8r, "isFullwidth"), gTr = /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u, i(n8r, "isEmoji"), i(r8r, "getCharWidth"), i(Yqt, "measureTextWidth"), pGt = 1.3, i(_$, "measureMultilineText"), i(Fg, "normalizeBrTags"), i(wQ, "escapeXml"), mGt = /<(\/)?(?:(b|strong)|(i|em)|(u)|(s|del))\s*>/gi, i(i8r, "parseInlineFormatting"), bTr = /<\/?(?:b|strong|i|em|u|s|del)\s*>/i, i(Jqt, "renderLineContent"), i(I0, "renderMultilineText"), i(a8r, "renderMultilineTextWithBackground"), i(qje, "parseMermaid"), i(o8r, "parseFlowchart"), i(s8r, "parseStateDiagram"), i(_Q, "registerStateNode"), i(Qqt, "ensureStateNode"), i(zge, "parseStyleProps"), yTr = /^(<)?(-->|-.->|==>|---|-\.-|===)(?:\|([^|]*)\|)?/, wTr = /^(<)?(--|-\.|==)\s+(.+?)\s+(-->|---|\.\->|-\.\-|==>|===)/, _Tr = [{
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
      }], vTr = /^([\w-]+)/, kTr = /^:::([\w][\w-]*)/, i(c8r, "parseEdgeLine"), i(eUt, "consumeNodeGroup"), i(tUt, "consumeNode"), i(nUt, "registerNode"), i(l8r, "trackInSubgraph"), i(u8r, "arrowStyleFromOp"), i(d8r, "textArrowStyleFromOps"), ps = {
        x: 1,
        y: 0
      }, jo = {
        x: 1,
        y: 2
      }, ms = {
        x: 0,
        y: 1
      }, Vo = {
        x: 2,
        y: 1
      }, e6 = {
        x: 2,
        y: 0
      }, v3 = {
        x: 0,
        y: 0
      }, BC = {
        x: 2,
        y: 2
      }, t6 = {
        x: 0,
        y: 2
      }, BP = {
        x: 1,
        y: 1
      }, i(rUt, "gridCoordEquals"), i(Uje, "drawingCoordEquals"), i(Bge, "gridCoordDirection"), i(v$, "gridKey"), xTr = {
        name: "",
        styles: {}
      }, fGt = {
        fg: "#27272a",
        border: "#a1a1aa",
        line: "#71717a",
        arrow: "#52525b",
        corner: "#71717a",
        junction: "#a1a1aa"
      }, i(p8r, "detectColorMode"), i(Gje, "parseHex"), Xge = "\x1B[", Yge = `${Xge}0m`, i(iUt, "truecolorFg"), i(m8r, "rgbTo256"), i(aUt, "ansi256Fg"), i(oUt, "ansi16Fg"), i(sUt, "escapeHtml"), i(cUt, "htmlSpan"), i(lUt, "getRoleColor"), i(Wje, "getAnsiColor"), i(f8r, "colorizeLine"), i(h8r, "colorizeLineHtml"), i(Hje, "colorizeText"), i(Og, "mkCanvas"), i(Mb, "copyCanvas"), i(vQ, "mkRoleCanvas"), i(OP, "increaseRoleCanvasSize"), i(kQ, "setRole"), i(xQ, "getCanvasSize"), i(k$, "increaseSize"), CTr = new Set(["\u2500", "\u2502", "\u250C", "\u2510", "\u2514", "\u2518", "\u251C", "\u2524", "\u252C", "\u2534", "\u253C", "\u2574", "\u2575", "\u2576", "\u2577"]), i(uUt, "isJunctionChar"), i(dUt, "isAlphanumeric"), STr = {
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
      }, i(g8r, "mergeJunctions"), i(DC, "mergeCanvases"), i(qge, "canvasToString"), ETr = {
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
      }, i(b8r, "flipCanvasVertically"), i(y8r, "flipRoleCanvasVertically"), i(w8r, "drawText"), i(_8r, "setCanvasSizeToGrid"), i(v8r, "setRoleCanvasSizeToGrid"), i(k8r, "convertToAsciiGraph"), i(pUt, "convertSubgraph"), i(x8r, "deduplicateSubgraphNodes"), i(C8r, "isAncestorOrSelf"), i(S8r, "buildSgMap"), ATr = (hGt = class {
        constructor() {
          Ye(this, "items", []);
        }
        get length() {
          return this.items.length;
        }
        push(r) {
          this.items.push(r), this.bubbleUp(this.items.length - 1);
        }
        pop() {
          if (this.items.length === 0) return;
          const r = this.items[0],
            e = this.items.pop();
          return this.items.length > 0 && (this.items[0] = e, this.sinkDown(0)), r;
        }
        bubbleUp(r) {
          for (; r > 0;) {
            const e = r - 1 >> 1;
            if (this.items[r].priority < this.items[e].priority) [this.items[r], this.items[e]] = [this.items[e], this.items[r]], r = e;else break;
          }
        }
        sinkDown(r) {
          const e = this.items.length;
          for (;;) {
            let a = r;
            const s = 2 * r + 1,
              l = 2 * r + 2;
            if (s < e && this.items[s].priority < this.items[a].priority && (a = s), l < e && this.items[l].priority < this.items[a].priority && (a = l), a !== r) [this.items[r], this.items[a]] = [this.items[a], this.items[r]], r = a;else break;
          }
        }
      }, i(hGt, "MinHeap"), hGt), i(E8r, "heuristic"), TTr = [{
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
      }], i(A8r, "isFreeInGrid"), i(gq, "getPath"), i(x$, "mergePath"), i(Uge, "getOpposite"), i(cr, "dirEquals"), i(N0, "determineDirection"), i(T8r, "selfReferenceDirection"), i($8r, "determineStartAndEndDir"), i(I8r, "determinePath"), i(mUt, "determineLabelLine"), i(N8r, "calculateLineWidth"), i(R8r, "analyzeEdgeBundles"), i(fUt, "canBundle"), i(M8r, "calculateJunctionPoint"), i(P8r, "routeBundledEdges"), i(j8r, "processBundles"), i(Nf, "splitLines"), i(Vje, "maxLineWidth"), i(hUt, "lineCount"), gGt = {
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
      }, i(FC, "getCorners"), i(s8, "getBoxDimensions"), i(c8, "renderBox"), i(_3, "getBoxAttachmentPoint"), bGt = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("rectangle", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, $Tr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("diamond", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, ITr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("circle", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, NTr = {
        getDimensions(r, e) {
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
        render(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = Og(s - 1, l - 1),
            p = Math.floor(s / 2);
          return a.useAscii ? (u[0][0] = ".", u[1][0] = "-", u[2][0] = "-", u[3][0] = "-", u[4][0] = ".", u[0][1] = "|", u[p][1] = "*", u[4][1] = "|", u[0][2] = "'", u[1][2] = "-", u[2][2] = "-", u[3][2] = "-", u[4][2] = "'") : (u[0][0] = "\u256D", u[1][0] = "\u2500", u[2][0] = "\u2500", u[3][0] = "\u2500", u[4][0] = "\u256E", u[0][1] = "\u2502", u[p][1] = "\u25CF", u[4][1] = "\u2502", u[0][2] = "\u2570", u[1][2] = "\u2500", u[2][2] = "\u2500", u[3][2] = "\u2500", u[4][2] = "\u256F"), u;
        },
        getAttachmentPoint(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = a.x + Math.floor(s / 2),
            p = a.y + Math.floor(l / 2);
          return cr(r, ps) ? {
            x: u,
            y: a.y
          } : cr(r, jo) ? {
            x: u,
            y: a.y + l - 1
          } : cr(r, ms) ? {
            x: a.x,
            y: p
          } : cr(r, Vo) ? {
            x: a.x + s - 1,
            y: p
          } : {
            x: u,
            y: p
          };
        }
      }, RTr = {
        getDimensions(r, e) {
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
        render(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = Og(s - 1, l - 1),
            p = Math.floor(s / 2);
          return a.useAscii ? (u[0][0] = "#", u[1][0] = "=", u[2][0] = "=", u[3][0] = "=", u[4][0] = "#", u[0][1] = "#", u[p][1] = "*", u[4][1] = "#", u[0][2] = "#", u[1][2] = "=", u[2][2] = "=", u[3][2] = "=", u[4][2] = "#") : (u[0][0] = "\u2554", u[1][0] = "\u2550", u[2][0] = "\u2550", u[3][0] = "\u2550", u[4][0] = "\u2557", u[0][1] = "\u2551", u[p][1] = "\u25CE", u[4][1] = "\u2551", u[0][2] = "\u255A", u[1][2] = "\u2550", u[2][2] = "\u2550", u[3][2] = "\u2550", u[4][2] = "\u255D"), u;
        },
        getAttachmentPoint(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = a.x + Math.floor(s / 2),
            p = a.y + Math.floor(l / 2);
          return cr(r, ps) ? {
            x: u,
            y: a.y
          } : cr(r, jo) ? {
            x: u,
            y: a.y + l - 1
          } : cr(r, ms) ? {
            x: a.x,
            y: p
          } : cr(r, Vo) ? {
            x: a.x + s - 1,
            y: p
          } : {
            x: u,
            y: p
          };
        }
      }, MTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("rounded", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, PTr = {
        getDimensions(r, e) {
          const a = Nf(r),
            s = Math.max(...a.map(g => g.length), 0),
            l = a.length,
            u = 2 * e.padding + s,
            p = u + 4,
            m = l + 2 * e.padding,
            b = Math.max(m + 2, 3);
          return {
            width: p,
            height: b,
            labelArea: {
              x: 2 + e.padding,
              y: 1 + e.padding,
              width: s,
              height: l
            },
            gridColumns: [2, u, 2],
            gridRows: [1, m, 1]
          };
        },
        render(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = Og(s - 1, l - 1),
            p = Math.floor(l / 2),
            m = a.useAscii ? "-" : "\u2500";
          if (l === 3) u[0][p] = "(", u[s - 1][p] = ")";else if (a.useAscii) {
            for (let _ = 0; _ < l; _++) u[0][_] = "(", u[s - 1][_] = ")";
            for (let _ = 1; _ < s - 1; _++) u[_][0] = m, u[_][l - 1] = m;
          } else {
            u[0][0] = "\u256D";
            for (let _ = 1; _ < s - 1; _++) u[_][0] = m;
            u[s - 1][0] = "\u256E";
            for (let _ = 1; _ < l - 1; _++) u[0][_] = "\u2502", u[s - 1][_] = "\u2502";
            u[0][l - 1] = "\u2570";
            for (let _ = 1; _ < s - 1; _++) u[_][l - 1] = m;
            u[s - 1][l - 1] = "\u256F";
          }
          const b = Nf(r),
            g = p - Math.floor((b.length - 1) / 2);
          for (let _ = 0; _ < b.length; _++) {
            const k = b[_],
              x = Math.floor(s / 2) - Math.floor(k.length / 2);
            for (let C = 0; C < k.length; C++) {
              const E = x + C,
                A = g + _;
              E > 0 && E < s - 1 && A >= 0 && A < l && (u[E][A] = k[C]);
            }
          }
          return u;
        },
        getAttachmentPoint: _3
      }, jTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("hexagon", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, LTr = {
        getDimensions(r, e) {
          const a = Nf(r),
            s = Math.max(...a.map(g => g.length), 0),
            l = a.length,
            u = 2 * e.padding + s,
            p = u + 4,
            m = l + 2 * e.padding,
            b = m + 2;
          return {
            width: p,
            height: b,
            labelArea: {
              x: 2 + e.padding,
              y: 1 + e.padding,
              width: s,
              height: l
            },
            gridColumns: [2, u, 2],
            gridRows: [1, m, 1]
          };
        },
        render(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = Og(s - 1, l - 1),
            p = a.useAscii ? "-" : "\u2500",
            m = a.useAscii ? "|" : "\u2502";
          u[0][0] = a.useAscii ? "+" : "\u250C", u[1][0] = a.useAscii ? "+" : "\u252C";
          for (let k = 2; k < s - 2; k++) u[k][0] = p;
          u[s - 2][0] = a.useAscii ? "+" : "\u252C", u[s - 1][0] = a.useAscii ? "+" : "\u2510";
          for (let k = 1; k < l - 1; k++) u[0][k] = m, u[1][k] = m, u[s - 2][k] = m, u[s - 1][k] = m;
          u[0][l - 1] = a.useAscii ? "+" : "\u2514", u[1][l - 1] = a.useAscii ? "+" : "\u2534";
          for (let k = 2; k < s - 2; k++) u[k][l - 1] = p;
          u[s - 2][l - 1] = a.useAscii ? "+" : "\u2534", u[s - 1][l - 1] = a.useAscii ? "+" : "\u2518";
          const b = Nf(r),
            _ = Math.floor(l / 2) - Math.floor((b.length - 1) / 2);
          for (let k = 0; k < b.length; k++) {
            const x = b[k],
              C = Math.floor(s / 2) - Math.floor(x.length / 2);
            for (let E = 0; E < x.length; E++) {
              const A = C + E,
                $ = _ + k;
              A > 1 && A < s - 2 && $ > 0 && $ < l - 1 && (u[A][$] = x[E]);
            }
          }
          return u;
        },
        getAttachmentPoint: _3
      }, DTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("doublecircle", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, FTr = {
        getDimensions(r, e) {
          const a = Nf(r),
            s = Math.max(...a.map(g => g.length), 0),
            l = a.length,
            u = 2 * e.padding + s,
            p = u + 2,
            m = l + 2 * e.padding + 2,
            b = m + 2;
          return {
            width: p,
            height: b,
            labelArea: {
              x: 1 + e.padding,
              y: 2 + e.padding,
              width: s,
              height: l
            },
            gridColumns: [1, u, 1],
            gridRows: [2, m - 2, 2]
          };
        },
        render(r, e, a) {
          const {
              width: s,
              height: l
            } = e,
            u = Og(s - 1, l - 1),
            p = a.useAscii ? "-" : "\u2500",
            m = a.useAscii ? "|" : "\u2502";
          u[0][0] = a.useAscii ? "." : "\u256D";
          for (let k = 1; k < s - 1; k++) u[k][0] = p;
          u[s - 1][0] = a.useAscii ? "." : "\u256E", u[0][1] = m;
          for (let k = 1; k < s - 1; k++) u[k][1] = p;
          u[s - 1][1] = m;
          for (let k = 2; k < l - 2; k++) u[0][k] = m, u[s - 1][k] = m;
          u[0][l - 2] = m;
          for (let k = 1; k < s - 1; k++) u[k][l - 2] = p;
          u[s - 1][l - 2] = m, u[0][l - 1] = a.useAscii ? "'" : "\u2570";
          for (let k = 1; k < s - 1; k++) u[k][l - 1] = p;
          u[s - 1][l - 1] = a.useAscii ? "'" : "\u256F";
          const b = Nf(r),
            _ = Math.floor(l / 2) - Math.floor((b.length - 1) / 2);
          for (let k = 0; k < b.length; k++) {
            const x = b[k],
              C = Math.floor(s / 2) - Math.floor(x.length / 2);
            for (let E = 0; E < x.length; E++) {
              const A = C + E,
                $ = _ + k;
              A > 0 && A < s - 1 && $ > 1 && $ < l - 2 && (u[A][$] = x[E]);
            }
          }
          return u;
        },
        getAttachmentPoint: _3
      }, OTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("asymmetric", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, zTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("trapezoid", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, BTr = {
        getDimensions: s8,
        render(r, e, a) {
          const s = FC("trapezoid-alt", a.useAscii);
          return c8(r, e, s, a.useAscii);
        },
        getAttachmentPoint: _3
      }, qTr = new Map([["rectangle", bGt], ["rounded", MTr], ["diamond", $Tr], ["stadium", PTr], ["circle", ITr], ["subroutine", LTr], ["doublecircle", DTr], ["hexagon", jTr], ["cylinder", FTr], ["asymmetric", OTr], ["trapezoid", zTr], ["trapezoid-alt", BTr], ["state-start", NTr], ["state-end", RTr]]), i(gUt, "getShapeRenderer"), i(L8r, "getShapeDimensions"), i(D8r, "getShapeAttachmentPoint"), i(F8r, "drawNode"), i(O8r, "drawBoxWithGridDimensions"), i(z8r, "drawBox"), i(bUt, "drawMultiBox"), UTr = {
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
      }, i(Zje, "drawLine"), i(B8r, "drawArrow"), i(q8r, "reverseDirection"), i(U8r, "drawPath"), i(G8r, "drawBoxStart"), i(yUt, "drawArrowHead"), i(W8r, "drawCorners"), i(H8r, "drawArrowLabel"), i(V8r, "drawTextOnLine"), i(bq, "getNodeAttachmentPoint"), i(Z8r, "drawBundledEdgeSegment"), i(K8r, "drawBundleSharedPath"), i(X8r, "drawBundleArrowhead"), i(Y8r, "drawBundledEdgeArrowhead"), i(J8r, "drawJunctionCharacter"), i(Q8r, "drawSubgraphBox"), i(eEr, "drawSubgraphLabel"), i(tEr, "sortSubgraphsByDepth"), i(Kje, "fillRolesFromCanvas"), i(zP, "fillRolesFromCanvases"), i(nEr, "fillRolesForNodeBox"), i(rEr, "drawGraph"), i(OC, "gridToDrawingCoord"), i(iEr, "lineToDrawing"), i(CQ, "reserveSpotInGrid"), i(aEr, "setColumnWidth"), i(wUt, "increaseGridSizeForPath"), i(Xje, "isNodeInAnySubgraph"), i(vw, "getNodeSubgraph"), i(oEr, "isAncestorOrSelf2"), i(sEr, "getEffectiveDirection2"), i(cEr, "hasIncomingEdgeFromOutsideSubgraph"), i(_Ut, "calculateSubgraphBoundingBox"), i(lEr, "ensureSubgraphSpacing"), i(uEr, "calculateSubgraphBoundingBoxes"), i(dEr, "offsetDrawingForSubgraphs"), i(pEr, "createMapping"), i(mEr, "getEdgesFromNode"), i(Yje, "getChildren"), i(vUt, "parseSequenceDiagram"), i(SQ, "ensureActor"), i(fEr, "renderSequenceAscii"), i(kUt, "parseClassDiagram"), i(yq, "ensureClass"), i(xUt, "parseMember"), i(hEr, "parseRelationship"), i(gEr, "parseArrow"), i(bEr, "classifyBoxChar"), i(CUt, "formatMember"), i(yEr, "buildClassSections"), i(wEr, "getRelMarker"), i(C$, "getMarkerShape"), i(_Er, "renderClassAscii"), i(SUt, "parseErDiagram"), i(Jje, "ensureEntity"), i(vEr, "parseAttribute"), i(kEr, "parseRelationshipLine"), i(EUt, "parseCardinality"), i(xEr, "classifyBoxChar2"), i(CEr, "formatAttribute"), i(SEr, "buildEntitySections"), i(Gge, "getCrowsFootChars"), i(EEr, "findConnectedComponents"), i(AEr, "renderErAscii"), i(AUt, "parseXYChart"), i(TUt, "parseNumericArray"), Jge = "#3b82f6", i($Ut, "hexToHsl"), i(TEr, "hslToHex"), i(IUt, "isValidHex"), i($Er, "isDarkBackground"), i(NUt, "getSeriesColor"), yGt = 60, wGt = 20, GTr = {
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
      }, WTr = {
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
      }, i(RUt, "getSeriesColors"), i(IEr, "roleToHex"), i(NEr, "renderXYChartAscii"), i(REr, "renderVertical"), i(MEr, "renderHorizontal"), i(PEr, "drawStaircaseLine"), i(jEr, "drawHorizontalStaircaseLine"), i(MUt, "drawLegend"), i(PUt, "createCanvas"), i(jUt, "createRoleCanvas"), i(LUt, "createHexCanvas"), i(C1, "set"), i(DUt, "get"), i(l8, "writeText"), i(FUt, "canvasToString2"), i(LEr, "colorizeRow"), i(OUt, "getDataCount"), i(zUt, "getCategoryLabels"), i(BUt, "niceTickValues"), i(Wge, "formatTickValue"), i(DEr, "detectDiagramType"), i(qUt, "renderMermaidASCII"), HTr = qUt, i(R0, "estimateTextWidth"), i(UUt, "estimateMonoTextWidth"), VTr = "'JetBrains Mono'", ESi = `${VTr}, 'SF Mono', 'Fira Code', ui-monospace, monospace`, ks = {
        nodeLabel: 13,
        edgeLabel: 11,
        groupHeader: 12
      }, id = {
        nodeLabel: 500,
        edgeLabel: 400,
        groupHeader: 600
      }, AQ = {
        horizontal: 20,
        vertical: 10,
        diamondExtra: 24
      }, Vp = {
        outerBox: 1,
        innerBox: .75,
        connector: 1
      }, M0 = "0.35em", qP = {
        width: 8,
        height: 5
      }, sLe = null, TQ = null, i(FEr, "ensureElk"), i(Qje, "elkLayoutSync"), i(GUt, "clipEdgeToShape"), i(WUt, "clipToDiamond"), i(Hge, "intersectHorizontalRayWithEdge"), i(Vge, "intersectVerticalRayWithEdge"), $Q = {
        font: "Inter",
        padding: 40,
        nodeSpacing: 28,
        layerSpacing: 48,
        mergeEdges: !0,
        thoroughness: 3
      }, i(HUt, "directionToElk"), i(VUt, "estimateNodeSize"), i(OEr, "mermaidToElk"), i(ZUt, "subgraphToElk"), i(KUt, "collectSubgraphNodeIds"), i(zEr, "buildNodeToSubgraphMap"), i(XUt, "flattenGroupBounds"), i(BEr, "elkToPositioned"), i(eLe, "extractNodesAndGroups"), i(YUt, "calculatePathMidpoint"), i(qEr, "extractEdgesRecursively"), i(UEr, "orthogonalizeEdgePoints"), i(JUt, "collectEdgeSegments"), i(QUt, "findSubgraph"), i(eGt, "collectAllSubgraphIds"), i(GEr, "resolveNodeStyle"), i(WEr, "resolveEdgeStyle"), i(HEr, "alignLayerNodes"), i(tLe, "findGroupsContainingPoint"), i(Zge, "adjustJunctionForGroups"), i(VEr, "bundleEdgePaths"), i(ZEr, "layoutGraphSync"), i(KEr, "renderSvg"), i(XEr, "arrowMarkerDefs"), i(YEr, "arrowMarkerDefsForColor"), i(tGt, "markerSuffix"), i(nGt, "renderGroup"), i(JEr, "renderEdge"), i(QEr, "pointsToPolylinePath"), i(eAr, "renderEdgeLabel"), i(tAr, "edgeMidpoint"), i(rGt, "dist"), i(nAr, "renderNode"), i(rAr, "renderNodeShape"), i(iAr, "renderRect"), i(aAr, "renderRoundedRect"), i(oAr, "renderStadium"), i(sAr, "renderCircle"), i(cAr, "renderDiamond"), i(lAr, "renderSubroutine"), i(uAr, "renderDoubleCircle"), i(dAr, "renderHexagon"), i(pAr, "renderCylinder"), i(mAr, "renderAsymmetric"), i(fAr, "renderTrapezoid"), i(hAr, "renderTrapezoidAlt"), i(gAr, "renderStateStart"), i(bAr, "renderStateEnd"), i(yAr, "renderNodeLabel"), i(S1, "escapeAttr"), zl = {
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
      }, i(wAr, "layoutSequenceDiagram"), i(_Ar, "renderSequenceSvg"), i(vAr, "arrowMarkerDefs2"), i(kAr, "renderActor"), i(xAr, "renderLifeline"), i(CAr, "renderActivation"), i(SAr, "renderMessage"), i(EAr, "renderBlock"), i(AAr, "renderNote"), i(Q4, "escapeAttr2"), Rf = {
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
      }, i(TAr, "buildClassElkGraph"), i($Ar, "extractClassLayout"), i(IAr, "layoutClassDiagramSync"), i(iGt, "maxMemberWidth"), i(NAr, "memberToString"), Qge = {
        memberSize: 11,
        memberWeight: 400,
        annotationSize: 10,
        annotationWeight: 500
      }, i(RAr, "renderClassSvg"), i(MAr, "relationshipMarkerDefs"), i(PAr, "renderClassBox"), i(aGt, "renderMember"), i(jAr, "renderRelationship"), i(LAr, "getRelationshipMarkers"), i(DAr, "getMarkerDefId"), i(FAr, "renderRelationshipLabels"), i(OAr, "midpoint"), i(oGt, "cardinalityOffset"), ebe = wQ, i(S$, "escapeAttr3"), kw = {
        padding: 40,
        boxPadX: 14,
        headerHeight: 34,
        rowHeight: 22,
        minWidth: 140,
        attrFontSize: 11,
        attrFontWeight: 400,
        nodeSpacing: 70,
        layerSpacing: 90
      }, i(zAr, "buildErElkGraph"), i(BAr, "extractErLayout"), i(qAr, "layoutErDiagramSync"), u8 = {
        attrSize: 11,
        attrWeight: 400,
        keySize: 9,
        keyWeight: 600
      }, i(UAr, "renderErSvg"), i(GAr, "renderEntityBox"), i(WAr, "renderAttribute"), i(HAr, "renderRelationshipLine"), i(VAr, "renderRelationshipLabel"), i(ZAr, "renderCardinality"), i(sGt, "renderCrowsFoot"), i(KAr, "midpoint2"), cLe = wQ, i(EQ, "escapeAttr4"), Wa = {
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
      }, i(XAr, "layoutXYChart"), i(YAr, "layoutVertical"), i(JAr, "layoutHorizontal"), i(nLe, "getDataCount2"), i(rLe, "getCategoryLabels2"), i(QAr, "buildXTicks"), i(eTr, "layoutBars"), i(tTr, "layoutLines"), i(cGt, "niceTickValues2"), i(Kge, "formatTickValue2"), i(lGt, "buildLegendItems"), Qm = {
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
      }, kd = {
        fontSize: 15,
        fontWeight: 500,
        height: 32,
        padX: 14,
        offsetY: 12,
        rx: 8,
        minY: 4,
        pointerSize: 6
      }, i(nTr, "renderXYChartSvg"), i(rTr, "chartStyles"), i(iTr, "roundedTopBarPath"), i(aTr, "roundedRightBarPath"), i(oTr, "smoothCurvePath"), i(sTr, "multiTooltipAbove"), i(uGt, "tooltipAbove"), i(iLe, "formatTipValue"), i(Mr, "r"), i(E1, "escapeXml5"), i(cTr, "detectDiagramType2"), i(lTr, "buildColors"), i(aLe, "renderMermaidSVG"), i(dGt, "renderMermaidSVGAsync"), ZTr = aLe, KTr = dGt;
    }
  });