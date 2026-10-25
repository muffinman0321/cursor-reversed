function rhe(e) {
  return `var(--cursor-${IUt(e)})`;
}
function w6v(e) {
  const t = e.inset ? "inset " : "",
    n = `${e.x}px ${e.y}px ${e.blur}px ${e.spread}px`;
  return "literalColor" in e ? `${t}${n} ${e.literalColor}` : "shadowToken" in e ? `${t}${n} ${rhe(e.shadowToken)}` : `${t}${n} color-mix(in srgb, ${rhe("shadowPrimary")} ${e.primaryMixPercent}%, transparent)`;
}
function C6v(e) {
  return e.map(t => w6v(t)).join(", ");
}
function T6v(e) {
  switch (e.op) {
    case "mixTransparent":
    case "mixTransparentOverlay":
      return `color-mix(in srgb, ${rhe(e.ref)} ${e.percent}%, transparent)`;
    case "mixTwo":
      return `color-mix(in srgb, ${rhe(e.k1)} ${e.p1}%, ${rhe(e.k2)})`;
    case "mixTwoOklab":
      return `color-mix(in oklab, ${rhe(e.k1)} ${e.p1}%, ${rhe(e.k2)})`;
    case "mixWhiteRef":
      return `color-mix(in srgb, ${rhe(e.ref)} ${e.colorPercent}%, white)`;
    case "mixBlackRef":
      return `color-mix(in srgb, ${rhe(e.ref)} ${e.colorPercent}%, black)`;
    case "mixBlackChrome":
      return `color-mix(in srgb, oklch(0 0 0) ${e.blackPercent}%, ${rhe("chrome")})`;
    case "mixBlack":
      return `color-mix(in srgb, oklch(0 0 0) ${e.blackPercent}%, transparent)`;
    case "mixWhite":
      return `color-mix(in srgb, oklch(1 0 0) ${e.whitePercent}%, transparent)`;
    case "ref":
      return e.fadePercent !== void 0 ? `color-mix(in srgb, ${rhe(e.ref)} ${e.fadePercent}%, transparent)` : rhe(e.ref);
    case "shadow":
      return C6v(e.candidates);
    case "mixTransparentAlpha":
      return `color-mix(in srgb, ${rhe(e.key)} ${e.percent}%, transparent)`;
    default:
      return e;
  }
}
function E6v(e) {
  const t = NMu[e];
  return Object.entries(LMu).map(([n, i]) => ({
    name: IUt(n),
    expr: t[n] ?? i
  }));
}
function I6v(e) {
  const t = E6v(e),
    n = [];
  for (const {
    name: i,
    expr: r
  } of t) n.push(`	--cursor-${i}: ${T6v(r)};`);
  return n;
}
var x6v = W({
  "semantic-evaluate.js"() {
    "use strict";

    I(), tLi(), k6v();
  }
});
function A6v(e) {
  return `--vscode-${e.replace(/\./g, "-")}`;
}
function R6v() {
  const e = [":root {"];
  for (const t of rHs) {
    const n = OMu[t],
      i = IUt(t);
    e.push(`  --cursor-${i}: var(${A6v(n)});`);
  }
  return e.push("}"), e.join(`
`);
}
function BUi(e, t) {
  const n = I6v(t).join(`
`);
  return `${e} {
${n}
}`;
}
function M6v() {
  return `${[R6v(), BUi(FMu, "dark"), BUi(BMu, "light"), BUi(UMu, "darkHighContrast"), BUi($Mu, "lightHighContrast")].join(`

`)}
`;
}
var OMu,
  FMu,
  BMu,
  UMu,
  $Mu,
  D6v = W({
    "legacy-workbench-core-css.js"() {
      "use strict";

      I(), tLi(), x6v(), DMu(), OMu = {
        sidebar: "sideBar.background",
        chrome: "panel.background",
        editor: "editor.background",
        base: "editor.foreground",
        accent: "button.background",
        accentForegroundBright: "button.background",
        onPrimary: "button.foreground",
        brand: "charts.blue",
        focus: "focusBorder",
        success: "terminal.ansiGreen",
        successFill: "terminal.ansiGreen",
        successFillHover: "terminal.ansiGreen",
        successFillPressed: "terminal.ansiGreen",
        successFillBright: "terminal.ansiGreen",
        successForeground: "terminal.ansiGreen",
        successForegroundHover: "terminal.ansiGreen",
        successForegroundBright: "terminal.ansiGreen",
        warn: "list.warningForeground",
        warnFill: "list.warningForeground",
        warnFillHover: "list.warningForeground",
        warnFillPressed: "list.warningForeground",
        warnFillBright: "list.warningForeground",
        warnForeground: "list.warningForeground",
        warnForegroundHover: "list.warningForeground",
        warnForegroundBright: "list.warningForeground",
        danger: "errorForeground",
        dangerFill: "errorForeground",
        dangerFillHover: "errorForeground",
        dangerFillPressed: "errorForeground",
        dangerFillBright: "errorForeground",
        dangerForeground: "errorForeground",
        dangerForegroundHover: "errorForeground",
        dangerForegroundBright: "errorForeground",
        added: "gitDecoration.addedResourceForeground",
        addedForegroundBright: "gitDecoration.addedResourceForeground",
        modified: "gitDecoration.modifiedResourceForeground",
        modifiedForegroundBright: "gitDecoration.modifiedResourceForeground",
        removed: "gitDecoration.deletedResourceForeground",
        removedForegroundBright: "gitDecoration.deletedResourceForeground",
        untracked: "gitDecoration.untrackedResourceForeground",
        untrackedForegroundBright: "gitDecoration.untrackedResourceForeground",
        terminalAnsiBlack: "terminal.ansiBlack",
        terminalAnsiRed: "terminal.ansiRed",
        terminalAnsiYellow: "terminal.ansiYellow",
        terminalAnsiGreen: "terminal.ansiGreen",
        terminalAnsiCyan: "terminal.ansiCyan",
        terminalAnsiBlue: "terminal.ansiBlue",
        terminalAnsiMagenta: "terminal.ansiMagenta",
        terminalAnsiWhite: "terminal.ansiWhite",
        terminalAnsiBrightBlack: "terminal.ansiBrightBlack",
        terminalAnsiBrightRed: "terminal.ansiBrightRed",
        terminalAnsiBrightYellow: "terminal.ansiBrightYellow",
        terminalAnsiBrightGreen: "terminal.ansiBrightGreen",
        terminalAnsiBrightCyan: "terminal.ansiBrightCyan",
        terminalAnsiBrightBlue: "terminal.ansiBrightBlue",
        terminalAnsiBrightMagenta: "terminal.ansiBrightMagenta",
        terminalAnsiBrightWhite: "terminal.ansiBrightWhite",
        red: "charts.red",
        redFill: "charts.red",
        redFillHover: "charts.red",
        redFillPressed: "charts.red",
        redFillBright: "charts.red",
        redForeground: "charts.red",
        redForegroundHover: "charts.red",
        redForegroundBright: "charts.red",
        orange: "charts.orange",
        orangeFill: "charts.orange",
        orangeFillHover: "charts.orange",
        orangeFillPressed: "charts.orange",
        orangeFillBright: "charts.orange",
        orangeForeground: "charts.orange",
        orangeForegroundHover: "charts.orange",
        orangeForegroundBright: "charts.orange",
        yellow: "charts.yellow",
        yellowFill: "charts.yellow",
        yellowFillHover: "charts.yellow",
        yellowFillPressed: "charts.yellow",
        yellowFillBright: "charts.yellow",
        yellowForeground: "charts.yellow",
        yellowForegroundHover: "charts.yellow",
        yellowForegroundBright: "charts.yellow",
        green: "charts.green",
        greenFill: "charts.green",
        greenFillHover: "charts.green",
        greenFillPressed: "charts.green",
        greenFillBright: "charts.green",
        greenForeground: "charts.green",
        greenForegroundHover: "charts.green",
        greenForegroundBright: "charts.green",
        cyan: "terminal.ansiCyan",
        cyanFill: "terminal.ansiCyan",
        cyanFillHover: "terminal.ansiCyan",
        cyanFillPressed: "terminal.ansiCyan",
        cyanFillBright: "terminal.ansiCyan",
        cyanForeground: "terminal.ansiCyan",
        cyanForegroundHover: "terminal.ansiCyan",
        cyanForegroundBright: "terminal.ansiCyan",
        blue: "terminal.ansiBlue",
        blueFill: "terminal.ansiBlue",
        blueFillHover: "terminal.ansiBlue",
        blueFillPressed: "terminal.ansiBlue",
        blueFillBright: "terminal.ansiBlue",
        blueForeground: "terminal.ansiBlue",
        blueForegroundHover: "terminal.ansiBlue",
        blueForegroundBright: "terminal.ansiBlue",
        magenta: "terminal.ansiMagenta",
        magentaFill: "terminal.ansiMagenta",
        magentaFillHover: "terminal.ansiMagenta",
        magentaFillPressed: "terminal.ansiMagenta",
        magentaFillBright: "terminal.ansiMagenta",
        magentaForeground: "terminal.ansiMagenta",
        magentaForegroundHover: "terminal.ansiMagenta",
        magentaForegroundBright: "terminal.ansiMagenta",
        purple: "charts.purple",
        purpleFill: "charts.purple",
        purpleFillHover: "charts.purple",
        purpleFillPressed: "charts.purple",
        purpleFillBright: "charts.purple",
        purpleForeground: "charts.purple",
        purpleForegroundHover: "charts.purple",
        purpleForegroundBright: "charts.purple",
        brown: "charts.orange",
        brownFill: "charts.orange",
        brownFillHover: "charts.orange",
        brownFillPressed: "charts.orange",
        brownFillBright: "charts.orange",
        brownForeground: "charts.orange",
        brownForegroundHover: "charts.orange",
        brownForegroundBright: "charts.orange",
        diffAddedLineBackground: "diffEditor.insertedLineBackground",
        diffAddedTextBackground: "diffEditor.insertedTextBackground",
        diffRemovedLineBackground: "diffEditor.removedLineBackground",
        diffRemovedTextBackground: "diffEditor.removedTextBackground"
      }, FMu = ".monaco-workbench.vs-dark", BMu = ".monaco-workbench.vs", UMu = ".monaco-workbench.hc-black", $Mu = ".monaco-workbench.hc-light";
    }
  });
function P6v(e, t) {
  const n = IUt(t.replace(/\./g, "-"));
  return `--cursor-${e}-${n}`;
}
function GUe(e, t, n, i = "") {
  for (const [r, s] of Object.entries(t)) {
    const o = typeof s == "number" ? `${s}${i}` : s;
    n.push(`  ${P6v(e, r)}: ${o};`);
  }
}
function L6v(e = {}) {
  const t = e.selector ?? ":root",
    n = e.theme ?? HMu,
    i = [`${t} {`];
  for (const {
    key: r,
    cssMid: s
  } of WMu) for (const [o, a] of Object.entries(n[r])) i.push(`  --cursor-${s}-${IUt(o)}: ${a};`);
  return GUe("duration", X5i, i, "ms"), GUe("easing", P5s, i), GUe("spacing", Nmu, i, "px"), GUe("radius", Omu, i, "px"), GUe("height", Fmu, i, "px"), GUe("font-size", Bmu, i, "px"), GUe("line-height", Umu, i, "px"), GUe("letter-spacing", $mu, i, "px"), GUe("elevation", Lmu, i), i.push("}"), i.join(`
`);
}
function N6v(e) {
  return `${M6v()}
${L6v(e?.nonColor)}`;
}
var HMu,
  WMu,
  O6v = W({
    "cursor-token-css.js"() {
      "use strict";

      I(), tLi(), D6v(), L5s(), HMu = {
        fontFamily: Y5i.fontFamily,
        scrollbar: Y5i.scrollbar,
        syntax: Y5i.syntax
      }, WMu = [{
        key: "fontFamily",
        cssMid: "font-family"
      }, {
        key: "scrollbar",
        cssMid: "scrollbar"
      }, {
        key: "syntax",
        cssMid: "syntax"
      }];
    }
  }),
  GMu,
  jMu,
  ZPe,
  UUi,
  F6v = W({
    "sparse-diff.js"() {
      "use strict";

      I(), j4e(), GMu = Object.defineProperty, jMu = (e, t, n) => t in e ? GMu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, ZPe = (e, t, n) => jMu(e, typeof t != "symbol" ? t + "" : t, n), UUi = class Glt {
        constructor(t) {
          this.chunks = t, ZPe(this, "originalLines", []), ZPe(this, "modifiedLines", []), ZPe(this, "resultLines", []), ZPe(this, "pendingRemovedRows", []), ZPe(this, "pendingAddedRows", []), ZPe(this, "originalTokenLineNumber", 1), ZPe(this, "modifiedTokenLineNumber", 1), ZPe(this, "lastOriginalAbsoluteLine"), ZPe(this, "lastModifiedAbsoluteLine");
        }
        static build(t) {
          return Glt.buildFromChunks(Glt.parsePatchToChunks(t.patch));
        }
        static buildFromChunks(t) {
          if (!(!t || t.length === 0)) return new Glt(t).run();
        }
        static countStatsFromChunks(t) {
          let n = 0,
            i = 0;
          for (const r of t) {
            const s = Glt.chunkLines(r);
            let o = !s.some(a => a.startsWith("@@"));
            for (const a of s) {
              if (a.startsWith("@@")) {
                o = !0;
                continue;
              }
              !o || a.startsWith("\\ No newline at end of file") || (a.startsWith("+") ? n++ : a.startsWith("-") && i++);
            }
          }
          return {
            additions: n,
            deletions: i
          };
        }
        static chunkLines(t) {
          return t.lines && t.lines.length > 0 ? t.lines : t.content ? u1e(t.content) : [];
        }
        static parsePatchToChunks(t) {
          if (!t) return [];
          const n = u1e(t),
            i = [];
          let r;
          for (const s of n) {
            if (s.startsWith("@@")) {
              r && r.length > 0 && i.push({
                lines: r
              }), r = [s];
              continue;
            }
            r && r.push(s);
          }
          return r && r.length > 0 && i.push({
            lines: r
          }), i;
        }
        static chunkStartLines(t) {
          if (t.oldStart !== void 0 && t.newStart !== void 0 && t.oldStart > 0 && t.newStart > 0) return {
            oldStart: t.oldStart,
            newStart: t.newStart
          };
          const n = Glt.chunkLines(t).find(i => i.startsWith("@@"));
          if (n) {
            const i = /^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/.exec(n);
            if (i) return {
              oldStart: Number.parseInt(i[1], 10),
              newStart: Number.parseInt(i[2], 10)
            };
          }
          return {
            oldStart: t.oldStart ?? 1,
            newStart: t.newStart ?? 1
          };
        }
        run() {
          for (const t of this.chunks) this.appendChunk(t);
          if (!(this.originalLines.length === 0 && this.modifiedLines.length === 0)) return {
            contents: {
              original: this.originalLines.join(`
`),
              modified: this.modifiedLines.join(`
`)
            },
            diff: {
              lines: this.resultLines,
              hasChanges: this.resultLines.some(t => t.type !== "unchanged")
            }
          };
        }
        appendChunk(t) {
          const n = Glt.chunkLines(t),
            i = n.findIndex(u => u.startsWith("@@")),
            r = n.slice(i + 1),
            s = Glt.chunkStartLines(t);
          let o = !1,
            a = !1;
          for (const u of r) u.startsWith("@@") || u.startsWith("\\ No newline at end of file") || u.length === 0 || (u.startsWith("+") ? a = !0 : u.startsWith("-") ? o = !0 : (o = !0, a = !0));
          let c = o ? s.oldStart : s.oldStart + 1,
            l = a ? s.newStart : s.newStart + 1;
          for (const u of r) {
            if (u.startsWith("@@") || u.startsWith("\\ No newline at end of file")) continue;
            if (u.startsWith("+")) {
              this.appendSyntheticGapIfNeeded(c, l);
              const p = u.slice(1);
              this.modifiedLines.push(p);
              const g = {
                type: "added",
                content: p,
                originalLineNumber: void 0,
                modifiedLineNumber: l++,
                modifiedTokenLineNumber: this.modifiedTokenLineNumber++
              };
              this.resultLines.push(g), this.pendingAddedRows.push(g), this.lastModifiedAbsoluteLine = l - 1;
              continue;
            }
            if (u.startsWith("-")) {
              this.pendingAddedRows.length > 0 && this.attachInlineChangesToPendingRows(), this.appendSyntheticGapIfNeeded(c, l);
              const p = u.slice(1);
              this.originalLines.push(p);
              const g = {
                type: "removed",
                content: p,
                originalLineNumber: c++,
                modifiedLineNumber: void 0,
                originalTokenLineNumber: this.originalTokenLineNumber++
              };
              this.resultLines.push(g), this.pendingRemovedRows.push(g), this.lastOriginalAbsoluteLine = c - 1;
              continue;
            }
            if (this.attachInlineChangesToPendingRows(), u.length === 0) continue;
            const h = u.startsWith(" ") ? u.slice(1) : u;
            this.appendSyntheticGapIfNeeded(c, l), this.originalLines.push(h), this.modifiedLines.push(h), this.resultLines.push({
              type: "unchanged",
              content: h,
              originalLineNumber: c++,
              modifiedLineNumber: l++,
              originalTokenLineNumber: this.originalTokenLineNumber++,
              modifiedTokenLineNumber: this.modifiedTokenLineNumber++
            }), this.lastOriginalAbsoluteLine = c - 1, this.lastModifiedAbsoluteLine = l - 1;
          }
          this.attachInlineChangesToPendingRows();
        }
        attachInlineChangesToPendingRows() {
          const t = Math.min(this.pendingRemovedRows.length, this.pendingAddedRows.length);
          for (let n = 0; n < t; n++) {
            const i = this.pendingRemovedRows[n],
              r = this.pendingAddedRows[n],
              {
                oldChanges: s,
                newChanges: o
              } = xql(i.content, r.content);
            s.length > 0 && (i.inlineChanges = s), o.length > 0 && (r.inlineChanges = o);
          }
          this.pendingRemovedRows.length = 0, this.pendingAddedRows.length = 0;
        }
        appendSyntheticGapIfNeeded(t, n) {
          if (this.lastOriginalAbsoluteLine === void 0 || this.lastModifiedAbsoluteLine === void 0) return;
          const i = t - this.lastOriginalAbsoluteLine - 1,
            r = n - this.lastModifiedAbsoluteLine - 1;
          if (i <= 0 || i !== r) {
            t - 1 > this.lastOriginalAbsoluteLine && (this.lastOriginalAbsoluteLine = t - 1), n - 1 > this.lastModifiedAbsoluteLine && (this.lastModifiedAbsoluteLine = n - 1);
            return;
          }
          for (let s = 1; s <= i; s++) this.resultLines.push({
            type: "unchanged",
            content: "",
            originalLineNumber: this.lastOriginalAbsoluteLine + s,
            modifiedLineNumber: this.lastModifiedAbsoluteLine + s,
            isSyntheticUnchanged: !0
          });
          this.lastOriginalAbsoluteLine = t - 1, this.lastModifiedAbsoluteLine = n - 1;
        }
      };
    }
  });
function B6v(e) {
  const t = (e ?? "").trim().toLowerCase();
  return t === "" ? aHs : t;
}
function oHs(e) {
  return B6v(e) === aHs;
}
var aHs,
  U6v = W({
    "model.js"() {
      "use strict";

      I(), aHs = "default";
    }
  });
function $Ui(e) {
  return e !== void 0 && Number.isFinite(e) ? e : void 0;
}
function VMu(e) {
  return {
    minutes: $Ui(e?.minutes) ?? 0,
    seconds: $Ui(e?.seconds) ?? 0
  };
}
function $6v(e) {
  const t = new Map();
  for (const n of e) !n.artifactPath || !n.annotation || t.set(n.artifactPath, {
    labeledChapters: n.annotation.labeledChapters.map(i => ({
      startTime: VMu(i.startTime),
      label: i.label,
      shouldHide: i.shouldHide
    })),
    thumbnailTimestamp: VMu(n.annotation.thumbnailTimestamp),
    trimStartSeconds: $Ui(n.annotation.trimStartSeconds),
    trimEndSeconds: $Ui(n.annotation.trimEndSeconds)
  });
  return t;
}
function cHs(e) {
  return e.minutes * 60 + e.seconds;
}
function H6v(e) {
  const t = e?.trimStartSeconds ?? 0,
    n = e?.labeledChapters?.find(i => !i.shouldHide);
  if (n) {
    const i = cHs(n.startTime);
    return Math.max(i, t);
  }
  return Math.max(t, 0);
}
var dHt,
  qMu = W({
    "video-annotations.js"() {
      "use strict";

      I(), dHt = new Map();
    }
  });
function W6v(e) {
  return (e?.labeledChapters ?? []).filter(t => !t.shouldHide).map((t, n) => {
    const i = cHs(t.startTime);
    return {
      id: `chapter-${n}-${i}`,
      timestamp: h1e(i),
      startTimeSeconds: i,
      description: t.label,
      iconType: "none"
    };
  });
}
function G6v(e) {
  return (e?.labeledChapters ?? []).filter(t => !t.shouldHide).map(t => ({
    title: t.label,
    startTime: cHs(t.startTime)
  }));
}
var j6v = W({
  "video-annotation-player.js"() {
    "use strict";

    I(), GIn(), qMu();
  }
});
function zMu(e) {
  const t = e.error?.details?.[0]?.details?.detail;
  if (typeof t == "string") return t;
  const n = e.error?.message;
  return typeof n == "string" && n !== "Error" ? n : null;
}
function KMu(e, t) {
  if (e instanceof Error) try {
    const n = JSON.parse(e.message),
      i = zMu(n);
    if (i) return i;
  } catch {
    if (e.message && e.message !== "Error") return e.message;
  }
  if (typeof e == "object" && e !== null) {
    const n = zMu(e);
    if (n) return n;
  }
  return t;
}
var V6v = W({
  "extractErrorMessage.js"() {
    "use strict";

    I();
  }
});
function uet(e, t, n, i) {
  if (t.trim() === "") return [...e];
  const r = e.map(s => {
    const {
      value: o,
      keywords: a
    } = n(s);
    return {
      item: s,
      score: ND.scoreSingle(o, t, a)
    };
  });
  return r.sort((s, o) => o.score - s.score || (i ? i(s.item, o.item) : 0)), r.map(s => s.item);
}