var wee,
  FE,
  z0i,
  Vel,
  PSn,
  bXe,
  tG = W({
    "textEdit.js"() {
      "use strict";

      I(), br(), qC(), ii(), Ls(), ya(), hus(), rr(), lve(), wee = class Oan {
        constructor(t) {
          this.edits = t, nee(() => YRe(t, (n, i) => n.range.getEndPosition().isBeforeOrEqual(i.range.getStartPosition())));
        }
        static fromOffsetEdit(t, n) {
          const i = t.edits.map(r => new FE(n.getTransformer().getRange(r.replaceRange), r.newText));
          return new Oan(i);
        }
        static single(t, n) {
          return new Oan([new FE(t, n)]);
        }
        static insert(t, n) {
          return new Oan([new FE(_t.fromPositions(t, t), n)]);
        }
        normalize() {
          const t = [];
          for (const n of this.edits) if (t.length > 0 && t[t.length - 1].range.getEndPosition().equals(n.range.getStartPosition())) {
            const i = t[t.length - 1];
            t[t.length - 1] = new FE(i.range.plusRange(n.range), i.text + n.text);
          } else n.isEmpty || t.push(n);
          return new Oan(t);
        }
        mapPosition(t) {
          let n = 0,
            i = 0,
            r = 0;
          for (const s of this.edits) {
            const o = s.range.getStartPosition();
            if (t.isBeforeOrEqual(o)) break;
            const a = s.range.getEndPosition(),
              c = jP.ofText(s.text);
            if (t.isBefore(a)) {
              const l = new Yn(o.lineNumber + n, o.column + (o.lineNumber + n === i ? r : 0)),
                u = c.addToPosition(l);
              return q0i(l, u);
            }
            o.lineNumber + n !== i && (r = 0), n += c.lineCount - (s.range.endLineNumber - s.range.startLineNumber), c.lineCount === 0 ? a.lineNumber !== o.lineNumber ? r += c.columnCount - (a.column - 1) : r += c.columnCount - (a.column - o.column) : r = c.columnCount, i = a.lineNumber + n;
          }
          return new Yn(t.lineNumber + n, t.column + (t.lineNumber + n === i ? r : 0));
        }
        mapRange(t) {
          function n(o) {
            return o instanceof Yn ? o : o.getStartPosition();
          }
          function i(o) {
            return o instanceof Yn ? o : o.getEndPosition();
          }
          const r = n(this.mapPosition(t.getStartPosition())),
            s = i(this.mapPosition(t.getEndPosition()));
          return q0i(r, s);
        }
        inverseMapPosition(t, n) {
          return this.inverse(n).mapPosition(t);
        }
        inverseMapRange(t, n) {
          return this.inverse(n).mapRange(t);
        }
        apply(t) {
          let n = "",
            i = new Yn(1, 1);
          for (const s of this.edits) {
            const o = s.range,
              a = o.getStartPosition(),
              c = o.getEndPosition(),
              l = q0i(i, a);
            l.isEmpty() || (n += t.getValueOfRange(l)), n += s.text, i = c;
          }
          const r = q0i(i, t.endPositionExclusive);
          return r.isEmpty() || (n += t.getValueOfRange(r)), n;
        }
        applyToString(t) {
          const n = new bXe(t);
          return this.apply(n);
        }
        inverse(t) {
          const n = this.getNewRanges();
          return new Oan(this.edits.map((i, r) => new FE(n[r], t.getValueOfRange(i.range))));
        }
        getNewRanges() {
          const t = [];
          let n = 0,
            i = 0,
            r = 0;
          for (const s of this.edits) {
            const o = jP.ofText(s.text),
              a = Yn.lift({
                lineNumber: s.range.startLineNumber + i,
                column: s.range.startColumn + (s.range.startLineNumber === n ? r : 0)
              }),
              c = o.createRange(a);
            t.push(c), i = c.endLineNumber - s.range.endLineNumber, r = c.endColumn - s.range.endColumn, n = s.range.endLineNumber;
          }
          return t;
        }
        toSingle(t) {
          if (this.edits.length === 0) throw new ld();
          if (this.edits.length === 1) return this.edits[0];
          const n = this.edits[0].range.getStartPosition(),
            i = this.edits[this.edits.length - 1].range.getEndPosition();
          let r = "";
          for (let s = 0; s < this.edits.length; s++) {
            const o = this.edits[s];
            if (r += o.text, s < this.edits.length - 1) {
              const a = this.edits[s + 1],
                c = _t.fromPositions(o.range.getEndPosition(), a.range.getStartPosition()),
                l = t.getValueOfRange(c);
              r += l;
            }
          }
          return new FE(_t.fromPositions(n, i), r);
        }
        equals(t) {
          return nh(this.edits, t.edits, (n, i) => n.equals(i));
        }
      }, FE = class Jni {
        constructor(t, n) {
          this.range = t, this.text = n;
        }
        static joinEdits(t, n) {
          if (t.length === 0) throw new ld();
          if (t.length === 1) return t[0];
          const i = t[0].range.getStartPosition(),
            r = t[t.length - 1].range.getEndPosition();
          let s = "";
          for (let o = 0; o < t.length; o++) {
            const a = t[o];
            if (s += a.text, o < t.length - 1) {
              const c = t[o + 1],
                l = _t.fromPositions(a.range.getEndPosition(), c.range.getStartPosition()),
                u = n.getValueOfRange(l);
              s += u;
            }
          }
          return new Jni(_t.fromPositions(i, r), s);
        }
        get isEmpty() {
          return this.range.isEmpty() && this.text.length === 0;
        }
        static equals(t, n) {
          return t.range.equalsRange(n.range) && t.text === n.text;
        }
        toSingleEditOperation() {
          return {
            range: this.range,
            text: this.text
          };
        }
        toEdit() {
          return new wee([this]);
        }
        equals(t) {
          return Jni.equals(this, t);
        }
        extendToCoverRange(t, n) {
          if (this.range.containsRange(t)) return this;
          const i = this.range.plusRange(t),
            r = n.getValueOfRange(_t.fromPositions(i.getStartPosition(), this.range.getStartPosition())),
            s = n.getValueOfRange(_t.fromPositions(this.range.getEndPosition(), i.getEndPosition())),
            o = r + this.text + s;
          return new Jni(i, o);
        }
        extendToFullLine(t) {
          const n = new _t(this.range.startLineNumber, 1, this.range.endLineNumber, t.getTransformer().getLineLength(this.range.endLineNumber) + 1);
          return this.extendToCoverRange(n, t);
        }
        removeCommonPrefix(t) {
          const n = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`),
            i = this.text.replaceAll(`\r
`, `
`),
            r = Vre(n, i),
            s = jP.ofText(n.substring(0, r)).addToPosition(this.range.getStartPosition()),
            o = i.substring(r),
            a = _t.fromPositions(s, this.range.getEndPosition());
          return new Jni(a, o);
        }
        isEffectiveDeletion(t) {
          let n = this.text.replaceAll(`\r
`, `
`),
            i = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`);
          const r = Vre(n, i);
          n = n.substring(r), i = i.substring(r);
          const s = GKe(n, i);
          return n = n.substring(0, n.length - s), i = i.substring(0, i.length - s), n === "";
        }
      }, z0i = class {
        constructor() {
          this._transformer = void 0;
        }
        get endPositionExclusive() {
          return this.length.addToPosition(new Yn(1, 1));
        }
        get lineRange() {
          return this.length.toLineRange();
        }
        getValue() {
          return this.getValueOfRange(this.length.toRange());
        }
        getLineLength(e) {
          return this.getValueOfRange(new _t(e, 1, e, Number.MAX_SAFE_INTEGER)).length;
        }
        getTransformer() {
          return this._transformer || (this._transformer = new b5t(this.getValue())), this._transformer;
        }
        getLineAt(e) {
          return this.getValueOfRange(new _t(e, 1, e, Number.MAX_SAFE_INTEGER));
        }
        getLines() {
          const e = this.getValue();
          return ry(e);
        }
      }, Vel = class extends z0i {
        constructor(e, t) {
          Uvn(t >= 1), super(), this._getLineContent = e, this._lineCount = t;
        }
        getValueOfRange(e) {
          if (e.startLineNumber === e.endLineNumber) return this._getLineContent(e.startLineNumber).substring(e.startColumn - 1, e.endColumn - 1);
          let t = this._getLineContent(e.startLineNumber).substring(e.startColumn - 1);
          for (let n = e.startLineNumber + 1; n < e.endLineNumber; n++) t += `
` + this._getLineContent(n);
          return t += `
` + this._getLineContent(e.endLineNumber).substring(0, e.endColumn - 1), t;
        }
        getLineLength(e) {
          return this._getLineContent(e).length;
        }
        get length() {
          const e = this._getLineContent(this._lineCount);
          return new jP(this._lineCount - 1, e.length);
        }
      }, PSn = class extends Vel {
        constructor(e) {
          super(t => e[t - 1], e.length);
        }
      }, bXe = class extends z0i {
        constructor(e) {
          super(), this.value = e, this._t = new b5t(this.value);
        }
        getValueOfRange(e) {
          return this._t.getOffsetRange(e).substring(this.value);
        }
        get length() {
          return this._t.textLength;
        }
      };
    }
  });
function O5t(e, t) {
  if (e.lineNumber < 1) return new Yn(1, 1);
  if (e.lineNumber > t.length) return new Yn(t.length, t[t.length - 1].length + 1);
  const n = t[e.lineNumber - 1];
  return e.column > n.length + 1 ? new Yn(e.lineNumber, n.length + 1) : e;
}
function qel(e, t) {
  return e >= 1 && e <= t.length;
}
function K0i(e, t, n, i = !1) {
  const r = [];
  for (const s of qbi(e.map(o => _zg(o, t, n)), (o, a) => o.original.overlapOrTouch(a.original) || o.modified.overlapOrTouch(a.modified))) {
    const o = s[0],
      a = s[s.length - 1];
    r.push(new j3(o.original.join(a.original), o.modified.join(a.modified), s.map(c => c.innerChanges[0])));
  }
  return nee(() => !i && r.length > 0 && (r[0].modified.startLineNumber !== r[0].original.startLineNumber || n.length.lineCount - r[r.length - 1].modified.endLineNumberExclusive !== t.length.lineCount - r[r.length - 1].original.endLineNumberExclusive) ? !1 : YRe(r, (s, o) => o.original.startLineNumber - s.original.endLineNumberExclusive === o.modified.startLineNumber - s.modified.endLineNumberExclusive && s.original.endLineNumberExclusive < o.original.startLineNumber && s.modified.endLineNumberExclusive < o.modified.startLineNumber)), r;
}
function _zg(e, t, n) {
  let i = 0,
    r = 0;
  e.modifiedRange.endColumn === 1 && e.originalRange.endColumn === 1 && e.originalRange.startLineNumber + i <= e.originalRange.endLineNumber && e.modifiedRange.startLineNumber + i <= e.modifiedRange.endLineNumber && (r = -1), e.modifiedRange.startColumn - 1 >= n.getLineLength(e.modifiedRange.startLineNumber) && e.originalRange.startColumn - 1 >= t.getLineLength(e.originalRange.startLineNumber) && e.originalRange.startLineNumber <= e.originalRange.endLineNumber + r && e.modifiedRange.startLineNumber <= e.modifiedRange.endLineNumber + r && (i = 1);
  const s = new Zl(e.originalRange.startLineNumber + i, e.originalRange.endLineNumber + 1 + r),
    o = new Zl(e.modifiedRange.startLineNumber + i, e.modifiedRange.endLineNumber + 1 + r);
  return new j3(s, o, [e]);
}
var Mue,
  j3,
  FV,
  Due = W({
    "rangeMapping.js"() {
      "use strict";

      I(), br(), qC(), ii(), bA(), ya(), rr(), tG(), Mue = class Fan {
        static inverse(t, n, i) {
          const r = [];
          let s = 1,
            o = 1;
          for (const c of t) {
            const l = new Fan(new Zl(s, c.original.startLineNumber), new Zl(o, c.modified.startLineNumber));
            l.modified.isEmpty || r.push(l), s = c.original.endLineNumberExclusive, o = c.modified.endLineNumberExclusive;
          }
          const a = new Fan(new Zl(s, n + 1), new Zl(o, i + 1));
          return a.modified.isEmpty || r.push(a), r;
        }
        static clip(t, n, i) {
          const r = [];
          for (const s of t) {
            const o = s.original.intersect(n),
              a = s.modified.intersect(i);
            o && !o.isEmpty && a && !a.isEmpty && r.push(new Fan(o, a));
          }
          return r;
        }
        constructor(t, n) {
          this.original = t, this.modified = n;
        }
        toString() {
          return `{${this.original.toString()}->${this.modified.toString()}}`;
        }
        flip() {
          return new Fan(this.modified, this.original);
        }
        join(t) {
          return new Fan(this.original.join(t.original), this.modified.join(t.modified));
        }
        get changedLineCount() {
          return Math.max(this.original.length, this.modified.length);
        }
        toRangeMapping() {
          const t = this.original.toInclusiveRange(),
            n = this.modified.toInclusiveRange();
          if (t && n) return new FV(t, n);
          if (this.original.startLineNumber === 1 || this.modified.startLineNumber === 1) {
            if (!(this.modified.startLineNumber === 1 && this.original.startLineNumber === 1)) throw new ld("not a valid diff");
            return new FV(new _t(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new _t(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
          } else return new FV(new _t(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), new _t(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER));
        }
        toRangeMapping2(t, n) {
          if (qel(this.original.endLineNumberExclusive, t) && qel(this.modified.endLineNumberExclusive, n)) return new FV(new _t(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new _t(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
          if (!this.original.isEmpty && !this.modified.isEmpty) return new FV(_t.fromPositions(new Yn(this.original.startLineNumber, 1), O5t(new Yn(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), _t.fromPositions(new Yn(this.modified.startLineNumber, 1), O5t(new Yn(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
          if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new FV(_t.fromPositions(O5t(new Yn(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER), t), O5t(new Yn(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), _t.fromPositions(O5t(new Yn(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER), n), O5t(new Yn(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
          throw new ld();
        }
      }, j3 = class uPr extends Mue {
        static fromRangeMappings(t) {
          const n = Zl.join(t.map(r => Zl.fromRangeInclusive(r.originalRange))),
            i = Zl.join(t.map(r => Zl.fromRangeInclusive(r.modifiedRange)));
          return new uPr(n, i, t);
        }
        constructor(t, n, i) {
          super(t, n), this.innerChanges = i;
        }
        flip() {
          return new uPr(this.modified, this.original, this.innerChanges?.map(t => t.flip()));
        }
        withInnerChangesFromLineRanges() {
          return new uPr(this.original, this.modified, [this.toRangeMapping()]);
        }
      }, FV = class Ban {
        static fromEdit(t) {
          const n = t.getNewRanges();
          return t.edits.map((r, s) => new Ban(r.range, n[s]));
        }
        static fromEditJoin(t) {
          const n = t.getNewRanges(),
            i = t.edits.map((r, s) => new Ban(r.range, n[s]));
          return Ban.join(i);
        }
        static join(t) {
          if (t.length === 0) throw new ld("Cannot join an empty list of range mappings");
          let n = t[0];
          for (let i = 1; i < t.length; i++) n = n.join(t[i]);
          return n;
        }
        static assertSorted(t) {
          for (let n = 1; n < t.length; n++) {
            const i = t[n - 1],
              r = t[n];
            if (!(i.originalRange.getEndPosition().isBeforeOrEqual(r.originalRange.getStartPosition()) && i.modifiedRange.getEndPosition().isBeforeOrEqual(r.modifiedRange.getStartPosition()))) throw new ld("Range mappings must be sorted");
          }
        }
        constructor(t, n) {
          this.originalRange = t, this.modifiedRange = n;
        }
        toString() {
          return `{${this.originalRange.toString()}->${this.modifiedRange.toString()}}`;
        }
        flip() {
          return new Ban(this.modifiedRange, this.originalRange);
        }
        toTextEdit(t) {
          const n = t.getValueOfRange(this.modifiedRange);
          return new FE(this.originalRange, n);
        }
        join(t) {
          return new Ban(this.originalRange.plusRange(t.originalRange), this.modifiedRange.plusRange(t.modifiedRange));
        }
      };
    }
  });
function Fi(e, t, n, i) {
  return yXe.registerIcon(e, t, n, i);
}
function u0e() {
  return yXe;
}
function bzg() {
  const e = b$c();
  for (const t in e) {
    const n = "\\" + e[t].toString(16);
    yXe.registerIcon(t, {
      fontCharacter: n
    });
  }
}
var gds,
  zel,
  Y0i,
  F5t,
  X0i,
  Z0i,
  Q0i,
  Kel,
  fds,
  LSn,
  Yel,
  yXe,
  J0i,
  vds,
  _ds,
  f6e,
  Xel,
  Zel,
  Qel,
  B5t,
  hh = W({
    "iconRegistry.js"() {
      "use strict";

      I(), gn(), Si(), YSi(), Ar(), Ct(), Ir(), Qt(), ut(), F3(), pr(), we(), gds = {
        IconContribution: "base.contributions.icons"
      }, (e => {
        function t(n, i) {
          let r = n.defaults;
          for (; Ft.isThemeIcon(r);) {
            const s = yXe.getIcon(r.id);
            if (!s) return;
            r = s.defaults;
          }
          return r;
        }
        e.getDefinition = t;
      })(zel || (zel = {})), (e => {
        function t(i) {
          return {
            weight: i.weight,
            style: i.style,
            src: i.src.map(r => ({
              format: r.format,
              location: r.location.toString()
            }))
          };
        }
        e.toJSONObject = t;
        function n(i) {
          const r = s => ns(s) ? s : void 0;
          if (i && Array.isArray(i.src) && i.src.every(s => ns(s.format) && ns(s.location))) return {
            weight: r(i.weight),
            style: r(i.style),
            src: i.src.map(s => ({
              format: s.format,
              location: Ae.parse(s.location)
            }))
          };
        }
        e.fromJSONObject = n;
      })(Y0i || (Y0i = {})), F5t = /^([\w_-]+)$/, X0i = /^(normal|italic|(oblique[ \w\s-]+))$/, Z0i = /^(normal|bold|lighter|bolder|(\d{0-1000}))$/, Q0i = /^([\w_.%+-]+)$/, Kel = /^woff|woff2|truetype|opentype|embedded-opentype|svg$/, fds = /^#[0-9a-fA-F]{0,6}$/, LSn = k(2541, null), Yel = class extends Ee {
        constructor() {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
            definitions: {
              icons: {
                type: "object",
                properties: {
                  fontId: {
                    type: "string",
                    description: k(2542, null),
                    pattern: F5t.source,
                    patternErrorMessage: LSn
                  },
                  fontCharacter: {
                    type: "string",
                    description: k(2543, null)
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
            pattern: `^${Ft.iconNameExpression}$`,
            enum: [],
            enumDescriptions: []
          }, this.iconsById = {}, this.iconFontsById = {};
        }
        registerIcon(e, t, n, i) {
          const r = this.iconsById[e];
          if (r) {
            if (n && !r.description) {
              r.description = n, this.iconSchema.properties[e].markdownDescription = `${n} $(${e})`;
              const a = this.iconReferenceSchema.enum.indexOf(e);
              a !== -1 && (this.iconReferenceSchema.enumDescriptions[a] = n), this._onDidChange.fire();
            }
            return r;
          }
          const s = {
            id: e,
            description: n,
            defaults: t,
            deprecationMessage: i
          };
          this.iconsById[e] = s;
          const o = {
            $ref: "#/definitions/icons"
          };
          return i && (o.deprecationMessage = i), n && (o.markdownDescription = `${n}: $(${e})`), this.iconSchema.properties[e] = o, this.iconReferenceSchema.enum.push(e), this.iconReferenceSchema.enumDescriptions.push(n || ""), this._onDidChange.fire(), {
            id: e
          };
        }
        deregisterIcon(e) {
          delete this.iconsById[e], delete this.iconSchema.properties[e];
          const t = this.iconReferenceSchema.enum.indexOf(e);
          t !== -1 && (this.iconReferenceSchema.enum.splice(t, 1), this.iconReferenceSchema.enumDescriptions.splice(t, 1)), this._onDidChange.fire();
        }
        getIcons() {
          return Object.keys(this.iconsById).map(e => this.iconsById[e]);
        }
        getIcon(e) {
          return this.iconsById[e];
        }
        getIconSchema() {
          return this.iconSchema;
        }
        getIconReferenceSchema() {
          return this.iconReferenceSchema;
        }
        registerIconFont(e, t) {
          const n = this.iconFontsById[e];
          return n || (this.iconFontsById[e] = t, this._onDidChange.fire(), t);
        }
        deregisterIconFont(e) {
          delete this.iconFontsById[e];
        }
        getIconFont(e) {
          return this.iconFontsById[e];
        }
        toString() {
          const e = (r, s) => r.id.localeCompare(s.id),
            t = r => {
              for (; Ft.isThemeIcon(r.defaults);) r = this.iconsById[r.defaults.id];
              return `codicon codicon-${r ? r.id : ""}`;
            },
            n = [];
          n.push("| preview     | identifier                        | default codicon ID                | description"), n.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
          const i = Object.keys(this.iconsById).map(r => this.iconsById[r]);
          for (const r of i.filter(s => !!s.description).sort(e)) n.push(`|<i class="${t(r)}"></i>|${r.id}|${Ft.isThemeIcon(r.defaults) ? r.defaults.id : r.id}|${r.description || ""}|`);
          n.push("| preview     | identifier                        "), n.push("| ----------- | --------------------------------- |");
          for (const r of i.filter(s => !Ft.isThemeIcon(s.defaults)).sort(e)) n.push(`|<i class="${t(r)}"></i>|${r.id}|`);
          return n.join(`
`);
        }
      }, yXe = new Yel(), yn.add(gds.IconContribution, yXe), bzg(), J0i = "vscode://schemas/icons", vds = yn.as(p2.JSONContribution), vds.registerSchema(J0i, yXe.getIconSchema()), _ds = new sc(() => vds.notifySchemaChanged(J0i), 200), yXe.onDidChange(() => {
        _ds.isScheduled() || _ds.schedule();
      }), f6e = Fi("widget-close", Oe.close, k(2544, null)), Xel = Fi("goto-previous-location", Oe.arrowUp, k(2545, null)), Zel = Fi("goto-next-location", Oe.arrowDown, k(2546, null)), Qel = Ft.modify(Oe.sync, "spin"), B5t = Ft.modify(Oe.loading, "spin");
    }
  }),
  yzg = W({
    "accessibleDiffViewer.css"() {}
  });
function Szg(e, t, n) {
  const i = [];
  for (const r of qbi(e, (s, o) => o.modified.startLineNumber - s.modified.endLineNumberExclusive < 2 * U5t)) {
    const s = [];
    s.push(new itl());
    const o = new Zl(Math.max(1, r[0].original.startLineNumber - U5t), Math.min(r[r.length - 1].original.endLineNumberExclusive + U5t, t + 1)),
      a = new Zl(Math.max(1, r[0].modified.startLineNumber - U5t), Math.min(r[r.length - 1].modified.endLineNumberExclusive + U5t, n + 1));
    r6c(r, (u, h) => {
      const p = new Zl(u ? u.original.endLineNumberExclusive : o.startLineNumber, h ? h.original.startLineNumber : o.endLineNumberExclusive),
        g = new Zl(u ? u.modified.endLineNumberExclusive : a.startLineNumber, h ? h.modified.startLineNumber : a.endLineNumberExclusive);
      p.forEach(f => {
        s.push(new otl(f, g.startLineNumber + (f - p.startLineNumber)));
      }), h && (h.original.forEach(f => {
        s.push(new rtl(h, f));
      }), h.modified.forEach(f => {
        s.push(new stl(h, f));
      }));
    });
    const c = r[0].modified.join(r[r.length - 1].modified),
      l = r[0].original.join(r[r.length - 1].original);
    i.push(new ntl(new Mue(c, l), s));
  }
  return i;
}