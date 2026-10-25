var mhe,
  f2,
  c2r,
  iuh,
  kci,
  q1t,
  IZ = L({
    "textEdit.js"() {
      "use strict";

      E(), ho(), gE(), bi(), Da(), qc(), FZo(), Js(), tRe(), mhe = class vGn {
        constructor(e) {
          this.edits = e, Rde(() => s$e(e, (n, i) => n.range.getEndPosition().isBeforeOrEqual(i.range.getStartPosition())));
        }
        static fromOffsetEdit(e, n) {
          const i = e.edits.map(r => new f2(n.getTransformer().getRange(r.replaceRange), r.newText));
          return new vGn(i);
        }
        static single(e, n) {
          return new vGn([new f2(e, n)]);
        }
        static insert(e, n) {
          return new vGn([new f2(zt.fromPositions(e, e), n)]);
        }
        normalize() {
          const e = [];
          for (const n of this.edits) if (e.length > 0 && e[e.length - 1].range.getEndPosition().equals(n.range.getStartPosition())) {
            const i = e[e.length - 1];
            e[e.length - 1] = new f2(i.range.plusRange(n.range), i.text + n.text);
          } else n.isEmpty || e.push(n);
          return new vGn(e);
        }
        mapPosition(e) {
          let n = 0,
            i = 0,
            r = 0;
          for (const s of this.edits) {
            const o = s.range.getStartPosition();
            if (e.isBeforeOrEqual(o)) break;
            const a = s.range.getEndPosition(),
              l = N6.ofText(s.text);
            if (e.isBefore(a)) {
              const c = new rr(o.lineNumber + n, o.column + (o.lineNumber + n === i ? r : 0)),
                u = l.addToPosition(c);
              return l2r(c, u);
            }
            o.lineNumber + n !== i && (r = 0), n += l.lineCount - (s.range.endLineNumber - s.range.startLineNumber), l.lineCount === 0 ? a.lineNumber !== o.lineNumber ? r += l.columnCount - (a.column - 1) : r += l.columnCount - (a.column - o.column) : r = l.columnCount, i = a.lineNumber + n;
          }
          return new rr(e.lineNumber + n, e.column + (e.lineNumber + n === i ? r : 0));
        }
        mapRange(e) {
          function n(o) {
            return o instanceof rr ? o : o.getStartPosition();
          }
          function i(o) {
            return o instanceof rr ? o : o.getEndPosition();
          }
          const r = n(this.mapPosition(e.getStartPosition())),
            s = i(this.mapPosition(e.getEndPosition()));
          return l2r(r, s);
        }
        inverseMapPosition(e, n) {
          return this.inverse(n).mapPosition(e);
        }
        inverseMapRange(e, n) {
          return this.inverse(n).mapRange(e);
        }
        apply(e) {
          let n = "",
            i = new rr(1, 1);
          for (const s of this.edits) {
            const o = s.range,
              a = o.getStartPosition(),
              l = o.getEndPosition(),
              c = l2r(i, a);
            c.isEmpty() || (n += e.getValueOfRange(c)), n += s.text, i = l;
          }
          const r = l2r(i, e.endPositionExclusive);
          return r.isEmpty() || (n += e.getValueOfRange(r)), n;
        }
        applyToString(e) {
          const n = new q1t(e);
          return this.apply(n);
        }
        inverse(e) {
          const n = this.getNewRanges();
          return new vGn(this.edits.map((i, r) => new f2(n[r], e.getValueOfRange(i.range))));
        }
        getNewRanges() {
          const e = [];
          let n = 0,
            i = 0,
            r = 0;
          for (const s of this.edits) {
            const o = N6.ofText(s.text),
              a = rr.lift({
                lineNumber: s.range.startLineNumber + i,
                column: s.range.startColumn + (s.range.startLineNumber === n ? r : 0)
              }),
              l = o.createRange(a);
            e.push(l), i = l.endLineNumber - s.range.endLineNumber, r = l.endColumn - s.range.endColumn, n = s.range.endLineNumber;
          }
          return e;
        }
        toSingle(e) {
          if (this.edits.length === 0) throw new Ph();
          if (this.edits.length === 1) return this.edits[0];
          const n = this.edits[0].range.getStartPosition(),
            i = this.edits[this.edits.length - 1].range.getEndPosition();
          let r = "";
          for (let s = 0; s < this.edits.length; s++) {
            const o = this.edits[s];
            if (r += o.text, s < this.edits.length - 1) {
              const a = this.edits[s + 1],
                l = zt.fromPositions(o.range.getEndPosition(), a.range.getStartPosition()),
                c = e.getValueOfRange(l);
              r += c;
            }
          }
          return new f2(zt.fromPositions(n, i), r);
        }
        equals(e) {
          return dm(this.edits, e.edits, (n, i) => n.equals(i));
        }
      }, f2 = class Tir {
        constructor(e, n) {
          this.range = e, this.text = n;
        }
        static joinEdits(e, n) {
          if (e.length === 0) throw new Ph();
          if (e.length === 1) return e[0];
          const i = e[0].range.getStartPosition(),
            r = e[e.length - 1].range.getEndPosition();
          let s = "";
          for (let o = 0; o < e.length; o++) {
            const a = e[o];
            if (s += a.text, o < e.length - 1) {
              const l = e[o + 1],
                c = zt.fromPositions(a.range.getEndPosition(), l.range.getStartPosition()),
                u = n.getValueOfRange(c);
              s += u;
            }
          }
          return new Tir(zt.fromPositions(i, r), s);
        }
        get isEmpty() {
          return this.range.isEmpty() && this.text.length === 0;
        }
        static equals(e, n) {
          return e.range.equalsRange(n.range) && e.text === n.text;
        }
        toSingleEditOperation() {
          return {
            range: this.range,
            text: this.text
          };
        }
        toEdit() {
          return new mhe([this]);
        }
        equals(e) {
          return Tir.equals(this, e);
        }
        extendToCoverRange(e, n) {
          if (this.range.containsRange(e)) return this;
          const i = this.range.plusRange(e),
            r = n.getValueOfRange(zt.fromPositions(i.getStartPosition(), this.range.getStartPosition())),
            s = n.getValueOfRange(zt.fromPositions(this.range.getEndPosition(), i.getEndPosition())),
            o = r + this.text + s;
          return new Tir(i, o);
        }
        extendToFullLine(e) {
          const n = new zt(this.range.startLineNumber, 1, this.range.endLineNumber, e.getTransformer().getLineLength(this.range.endLineNumber) + 1);
          return this.extendToCoverRange(n, e);
        }
        removeCommonPrefix(e) {
          const n = e.getValueOfRange(this.range).replaceAll(`\r
`, `
`),
            i = this.text.replaceAll(`\r
`, `
`),
            r = xke(n, i),
            s = N6.ofText(n.substring(0, r)).addToPosition(this.range.getStartPosition()),
            o = i.substring(r),
            a = zt.fromPositions(s, this.range.getEndPosition());
          return new Tir(a, o);
        }
        isEffectiveDeletion(e) {
          let n = this.text.replaceAll(`\r
`, `
`),
            i = e.getValueOfRange(this.range).replaceAll(`\r
`, `
`);
          const r = xke(n, i);
          n = n.substring(r), i = i.substring(r);
          const s = Upn(n, i);
          return n = n.substring(0, n.length - s), i = i.substring(0, i.length - s), n === "";
        }
      }, c2r = class {
        constructor() {
          this._transformer = void 0;
        }
        get endPositionExclusive() {
          return this.length.addToPosition(new rr(1, 1));
        }
        get lineRange() {
          return this.length.toLineRange();
        }
        getValue() {
          return this.getValueOfRange(this.length.toRange());
        }
        getLineLength(t) {
          return this.getValueOfRange(new zt(t, 1, t, Number.MAX_SAFE_INTEGER)).length;
        }
        getTransformer() {
          return this._transformer || (this._transformer = new rbn(this.getValue())), this._transformer;
        }
        getLineAt(t) {
          return this.getValueOfRange(new zt(t, 1, t, Number.MAX_SAFE_INTEGER));
        }
        getLines() {
          const t = this.getValue();
          return C0(t);
        }
      }, iuh = class extends c2r {
        constructor(t, e) {
          GPo(e >= 1), super(), this._getLineContent = t, this._lineCount = e;
        }
        getValueOfRange(t) {
          if (t.startLineNumber === t.endLineNumber) return this._getLineContent(t.startLineNumber).substring(t.startColumn - 1, t.endColumn - 1);
          let e = this._getLineContent(t.startLineNumber).substring(t.startColumn - 1);
          for (let n = t.startLineNumber + 1; n < t.endLineNumber; n++) e += `
` + this._getLineContent(n);
          return e += `
` + this._getLineContent(t.endLineNumber).substring(0, t.endColumn - 1), e;
        }
        getLineLength(t) {
          return this._getLineContent(t).length;
        }
        get length() {
          const t = this._getLineContent(this._lineCount);
          return new N6(this._lineCount - 1, t.length);
        }
      }, kci = class extends iuh {
        constructor(t) {
          super(e => t[e - 1], t.length);
        }
      }, q1t = class extends c2r {
        constructor(t) {
          super(), this.value = t, this._t = new rbn(this.value);
        }
        getValueOfRange(t) {
          return this._t.getOffsetRange(t).substring(this.value);
        }
        get length() {
          return this._t.textLength;
        }
      };
    }
  });
function Sbn(t, e) {
  if (t.lineNumber < 1) return new rr(1, 1);
  if (t.lineNumber > e.length) return new rr(e.length, e[e.length - 1].length + 1);
  const n = e[t.lineNumber - 1];
  return t.column > n.length + 1 ? new rr(t.lineNumber, n.length + 1) : t;
}
function ruh(t, e) {
  return t >= 1 && t <= e.length;
}
function u2r(t, e, n, i = !1) {
  const r = [];
  for (const s of Rbr(t.map(o => Tg1(o, e, n)), (o, a) => o.original.overlapOrTouch(a.original) || o.modified.overlapOrTouch(a.modified))) {
    const o = s[0],
      a = s[s.length - 1];
    r.push(new O8(o.original.join(a.original), o.modified.join(a.modified), s.map(l => l.innerChanges[0])));
  }
  return Rde(() => !i && r.length > 0 && (r[0].modified.startLineNumber !== r[0].original.startLineNumber || n.length.lineCount - r[r.length - 1].modified.endLineNumberExclusive !== e.length.lineCount - r[r.length - 1].original.endLineNumberExclusive) ? !1 : s$e(r, (s, o) => o.original.startLineNumber - s.original.endLineNumberExclusive === o.modified.startLineNumber - s.modified.endLineNumberExclusive && s.original.endLineNumberExclusive < o.original.startLineNumber && s.modified.endLineNumberExclusive < o.modified.startLineNumber)), r;
}
function Tg1(t, e, n) {
  let i = 0,
    r = 0;
  t.modifiedRange.endColumn === 1 && t.originalRange.endColumn === 1 && t.originalRange.startLineNumber + i <= t.originalRange.endLineNumber && t.modifiedRange.startLineNumber + i <= t.modifiedRange.endLineNumber && (r = -1), t.modifiedRange.startColumn - 1 >= n.getLineLength(t.modifiedRange.startLineNumber) && t.originalRange.startColumn - 1 >= e.getLineLength(t.originalRange.startLineNumber) && t.originalRange.startLineNumber <= t.originalRange.endLineNumber + r && t.modifiedRange.startLineNumber <= t.modifiedRange.endLineNumber + r && (i = 1);
  const s = new md(t.originalRange.startLineNumber + i, t.originalRange.endLineNumber + 1 + r),
    o = new md(t.modifiedRange.startLineNumber + i, t.modifiedRange.endLineNumber + 1 + r);
  return new O8(s, o, [t]);
}
var S0e,
  O8,
  tne,
  k0e = L({
    "rangeMapping.js"() {
      "use strict";

      E(), ho(), gE(), bi(), yD(), qc(), Js(), IZ(), S0e = class _Gn {
        static inverse(e, n, i) {
          const r = [];
          let s = 1,
            o = 1;
          for (const l of e) {
            const c = new _Gn(new md(s, l.original.startLineNumber), new md(o, l.modified.startLineNumber));
            c.modified.isEmpty || r.push(c), s = l.original.endLineNumberExclusive, o = l.modified.endLineNumberExclusive;
          }
          const a = new _Gn(new md(s, n + 1), new md(o, i + 1));
          return a.modified.isEmpty || r.push(a), r;
        }
        static clip(e, n, i) {
          const r = [];
          for (const s of e) {
            const o = s.original.intersect(n),
              a = s.modified.intersect(i);
            o && !o.isEmpty && a && !a.isEmpty && r.push(new _Gn(o, a));
          }
          return r;
        }
        constructor(e, n) {
          this.original = e, this.modified = n;
        }
        toString() {
          return `{${this.original.toString()}->${this.modified.toString()}}`;
        }
        flip() {
          return new _Gn(this.modified, this.original);
        }
        join(e) {
          return new _Gn(this.original.join(e.original), this.modified.join(e.modified));
        }
        get changedLineCount() {
          return Math.max(this.original.length, this.modified.length);
        }
        toRangeMapping() {
          const e = this.original.toInclusiveRange(),
            n = this.modified.toInclusiveRange();
          if (e && n) return new tne(e, n);
          if (this.original.startLineNumber === 1 || this.modified.startLineNumber === 1) {
            if (!(this.modified.startLineNumber === 1 && this.original.startLineNumber === 1)) throw new Ph("not a valid diff");
            return new tne(new zt(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new zt(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
          } else return new tne(new zt(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), new zt(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER));
        }
        toRangeMapping2(e, n) {
          if (ruh(this.original.endLineNumberExclusive, e) && ruh(this.modified.endLineNumberExclusive, n)) return new tne(new zt(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new zt(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
          if (!this.original.isEmpty && !this.modified.isEmpty) return new tne(zt.fromPositions(new rr(this.original.startLineNumber, 1), Sbn(new rr(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), e)), zt.fromPositions(new rr(this.modified.startLineNumber, 1), Sbn(new rr(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
          if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new tne(zt.fromPositions(Sbn(new rr(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER), e), Sbn(new rr(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), e)), zt.fromPositions(Sbn(new rr(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER), n), Sbn(new rr(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
          throw new Ph();
        }
      }, O8 = class tso extends S0e {
        static fromRangeMappings(e) {
          const n = md.join(e.map(r => md.fromRangeInclusive(r.originalRange))),
            i = md.join(e.map(r => md.fromRangeInclusive(r.modifiedRange)));
          return new tso(n, i, e);
        }
        constructor(e, n, i) {
          super(e, n), this.innerChanges = i;
        }
        flip() {
          return new tso(this.modified, this.original, this.innerChanges?.map(e => e.flip()));
        }
        withInnerChangesFromLineRanges() {
          return new tso(this.original, this.modified, [this.toRangeMapping()]);
        }
      }, tne = class bGn {
        static fromEdit(e) {
          const n = e.getNewRanges();
          return e.edits.map((r, s) => new bGn(r.range, n[s]));
        }
        static fromEditJoin(e) {
          const n = e.getNewRanges(),
            i = e.edits.map((r, s) => new bGn(r.range, n[s]));
          return bGn.join(i);
        }
        static join(e) {
          if (e.length === 0) throw new Ph("Cannot join an empty list of range mappings");
          let n = e[0];
          for (let i = 1; i < e.length; i++) n = n.join(e[i]);
          return n;
        }
        static assertSorted(e) {
          for (let n = 1; n < e.length; n++) {
            const i = e[n - 1],
              r = e[n];
            if (!(i.originalRange.getEndPosition().isBeforeOrEqual(r.originalRange.getStartPosition()) && i.modifiedRange.getEndPosition().isBeforeOrEqual(r.modifiedRange.getStartPosition()))) throw new Ph("Range mappings must be sorted");
          }
        }
        constructor(e, n) {
          this.originalRange = e, this.modifiedRange = n;
        }
        toString() {
          return `{${this.originalRange.toString()}->${this.modifiedRange.toString()}}`;
        }
        flip() {
          return new bGn(this.modifiedRange, this.originalRange);
        }
        toTextEdit(e) {
          const n = e.getValueOfRange(this.modifiedRange);
          return new f2(this.originalRange, n);
        }
        join(e) {
          return new bGn(this.originalRange.plusRange(e.originalRange), this.modifiedRange.plusRange(e.modifiedRange));
        }
      };
    }
  });
function Xa(t, e, n, i) {
  return z1t.registerIcon(t, e, n, i);
}
function x6e() {
  return z1t;
}
function Eg1() {
  const t = eQd();
  for (const e in t) {
    const n = "\\" + t[e].toString(16);
    z1t.registerIcon(e, {
      fontCharacter: n
    });
  }
}
var jJo,
  suh,
  d2r,
  kbn,
  h2r,
  p2r,
  m2r,
  ouh,
  $Jo,
  wci,
  auh,
  z1t,
  f2r,
  HJo,
  WJo,
  g2r,
  luh,
  cuh,
  Ig1,
  GJo,
  v_ = L({
    "iconRegistry.js"() {
      "use strict";

      E(), Xn(), vs(), $Ir(), na(), qt(), Eo(), Sn(), Lt(), hW(), To(), Ve(), jJo = {
        IconContribution: "base.contributions.icons"
      }, (t => {
        function e(n, i) {
          let r = n.defaults;
          for (; ni.isThemeIcon(r);) {
            const s = z1t.getIcon(r.id);
            if (!s) return;
            r = s.defaults;
          }
          return r;
        }
        t.getDefinition = e;
      })(suh || (suh = {})), (t => {
        function e(i) {
          return {
            weight: i.weight,
            style: i.style,
            src: i.src.map(r => ({
              format: r.format,
              location: r.location.toString()
            }))
          };
        }
        t.toJSONObject = e;
        function n(i) {
          const r = s => Zo(s) ? s : void 0;
          if (i && Array.isArray(i.src) && i.src.every(s => Zo(s.format) && Zo(s.location))) return {
            weight: r(i.weight),
            style: r(i.style),
            src: i.src.map(s => ({
              format: s.format,
              location: st.parse(s.location)
            }))
          };
        }
        t.fromJSONObject = n;
      })(d2r || (d2r = {})), kbn = /^([\w_-]+)$/, h2r = /^(normal|italic|(oblique[ \w\s-]+))$/, p2r = /^(normal|bold|lighter|bolder|(\d{0-1000}))$/, m2r = /^([\w_.%+-]+)$/, ouh = /^woff|woff2|truetype|opentype|embedded-opentype|svg$/, $Jo = /^#[0-9a-fA-F]{0,6}$/, wci = D(2541, null), auh = class extends at {
        constructor() {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
            definitions: {
              icons: {
                type: "object",
                properties: {
                  fontId: {
                    type: "string",
                    description: D(2542, null),
                    pattern: kbn.source,
                    patternErrorMessage: wci
                  },
                  fontCharacter: {
                    type: "string",
                    description: D(2543, null)
                  }
                },
                additionalProperties: !1,
                defaultSnippets: [{
                  body: {
                    fontCharacter: "\\\\e030"
                  }
                }]
              }
            },
            type: "object",
            properties: {}
          }, this.iconReferenceSchema = {
            type: "string",
            pattern: `^${ni.iconNameExpression}$`,
            enum: [],
            enumDescriptions: []
          }, this.iconsById = {}, this.iconFontsById = {};
        }
        registerIcon(t, e, n, i) {
          const r = this.iconsById[t];
          if (r) {
            if (n && !r.description) {
              r.description = n, this.iconSchema.properties[t].markdownDescription = `${n} $(${t})`;
              const a = this.iconReferenceSchema.enum.indexOf(t);
              a !== -1 && (this.iconReferenceSchema.enumDescriptions[a] = n), this._onDidChange.fire();
            }
            return r;
          }
          const s = {
            id: t,
            description: n,
            defaults: e,
            deprecationMessage: i
          };
          this.iconsById[t] = s;
          const o = {
            $ref: "#/definitions/icons"
          };
          return i && (o.deprecationMessage = i), n && (o.markdownDescription = `${n}: $(${t})`), this.iconSchema.properties[t] = o, this.iconReferenceSchema.enum.push(t), this.iconReferenceSchema.enumDescriptions.push(n || ""), this._onDidChange.fire(), {
            id: t
          };
        }
        deregisterIcon(t) {
          delete this.iconsById[t], delete this.iconSchema.properties[t];
          const e = this.iconReferenceSchema.enum.indexOf(t);
          e !== -1 && (this.iconReferenceSchema.enum.splice(e, 1), this.iconReferenceSchema.enumDescriptions.splice(e, 1)), this._onDidChange.fire();
        }
        getIcons() {
          return Object.keys(this.iconsById).map(t => this.iconsById[t]);
        }
        getIcon(t) {
          return this.iconsById[t];
        }
        getIconSchema() {
          return this.iconSchema;
        }
        getIconReferenceSchema() {
          return this.iconReferenceSchema;
        }
        registerIconFont(t, e) {
          const n = this.iconFontsById[t];
          return n || (this.iconFontsById[t] = e, this._onDidChange.fire(), e);
        }
        deregisterIconFont(t) {
          delete this.iconFontsById[t];
        }
        getIconFont(t) {
          return this.iconFontsById[t];
        }
        toString() {
          const t = (r, s) => r.id.localeCompare(s.id),
            e = r => {
              for (; ni.isThemeIcon(r.defaults);) r = this.iconsById[r.defaults.id];
              return `codicon codicon-${r ? r.id : ""}`;
            },
            n = [];
          n.push("| preview     | identifier                        | default codicon ID                | description"), n.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
          const i = Object.keys(this.iconsById).map(r => this.iconsById[r]);
          for (const r of i.filter(s => !!s.description).sort(t)) n.push(`|<i class="${e(r)}"></i>|${r.id}|${ni.isThemeIcon(r.defaults) ? r.defaults.id : r.id}|${r.description || ""}|`);
          n.push("| preview     | identifier                        "), n.push("| ----------- | --------------------------------- |");
          for (const r of i.filter(s => !ni.isThemeIcon(s.defaults)).sort(t)) n.push(`|<i class="${e(r)}"></i>|${r.id}|`);
          return n.join(`
`);
        }
      }, z1t = new auh(), Ui.add(jJo.IconContribution, z1t), Eg1(), f2r = "vscode://schemas/icons", HJo = Ui.as(w8.JSONContribution), HJo.registerSchema(f2r, z1t.getIconSchema()), WJo = new Wu(() => HJo.notifySchemaChanged(f2r), 200), z1t.onDidChange(() => {
        WJo.isScheduled() || WJo.schedule();
      }), g2r = Xa("widget-close", yt.close, D(2544, null)), luh = Xa("goto-previous-location", yt.arrowUp, D(2545, null)), cuh = Xa("goto-next-location", yt.arrowDown, D(2546, null)), Ig1 = ni.modify(yt.sync, "spin"), GJo = ni.modify(yt.loading, "spin");
    }
  }),
  xg1 = L({
    "accessibleDiffViewer.css"() {}
  });
function Ag1(t, e, n) {
  const i = [];
  for (const r of Rbr(t, (s, o) => o.modified.startLineNumber - s.modified.endLineNumberExclusive < 2 * wbn)) {
    const s = [];
    s.push(new muh());
    const o = new md(Math.max(1, r[0].original.startLineNumber - wbn), Math.min(r[r.length - 1].original.endLineNumberExclusive + wbn, e + 1)),
      a = new md(Math.max(1, r[0].modified.startLineNumber - wbn), Math.min(r[r.length - 1].modified.endLineNumberExclusive + wbn, n + 1));
    epd(r, (u, d) => {
      const h = new md(u ? u.original.endLineNumberExclusive : o.startLineNumber, d ? d.original.startLineNumber : o.endLineNumberExclusive),
        p = new md(u ? u.modified.endLineNumberExclusive : a.startLineNumber, d ? d.modified.startLineNumber : a.endLineNumberExclusive);
      h.forEach(f => {
        s.push(new vuh(f, p.startLineNumber + (f - h.startLineNumber)));
      }), d && (d.original.forEach(f => {
        s.push(new fuh(d, f));
      }), d.modified.forEach(f => {
        s.push(new guh(d, f));
      }));
    });
    const l = r[0].modified.join(r[r.length - 1].modified),
      c = r[0].original.join(r[r.length - 1].original);
    i.push(new puh(new S0e(l, c), s));
  }
  return i;
}