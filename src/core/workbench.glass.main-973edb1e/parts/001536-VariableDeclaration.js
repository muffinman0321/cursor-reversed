var HXr,
  SUa,
  PEn,
  MEn,
  jx = L({
    "labels.js"() {
      "use strict";

      E(), JR(), Gl(), Ri(), Rr(), Da(), HXr = Object.create(null), SUa = "\u2026", PEn = "\\\\", MEn = "~";
    }
  }),
  nJp,
  kUa,
  wUa,
  CUa,
  TUa,
  k0i,
  DEn,
  EUa,
  IUa,
  xUa,
  iJp = L({
    "snippetVariables.js"() {
      "use strict";

      E(), jx(), Gl(), Rr(), Da(), ta(), vD(), P6e(), Lt(), wr(), nJp = Object.freeze({
        CURRENT_YEAR: !0,
        CURRENT_YEAR_SHORT: !0,
        CURRENT_MONTH: !0,
        CURRENT_DATE: !0,
        CURRENT_HOUR: !0,
        CURRENT_MINUTE: !0,
        CURRENT_SECOND: !0,
        CURRENT_DAY_NAME: !0,
        CURRENT_DAY_NAME_SHORT: !0,
        CURRENT_MONTH_NAME: !0,
        CURRENT_MONTH_NAME_SHORT: !0,
        CURRENT_SECONDS_UNIX: !0,
        CURRENT_TIMEZONE_OFFSET: !0,
        SELECTION: !0,
        CLIPBOARD: !0,
        TM_SELECTED_TEXT: !0,
        TM_CURRENT_LINE: !0,
        TM_CURRENT_WORD: !0,
        TM_LINE_INDEX: !0,
        TM_LINE_NUMBER: !0,
        TM_FILENAME: !0,
        TM_FILENAME_BASE: !0,
        TM_DIRECTORY: !0,
        TM_FILEPATH: !0,
        CURSOR_INDEX: !0,
        CURSOR_NUMBER: !0,
        RELATIVE_FILEPATH: !0,
        BLOCK_COMMENT_START: !0,
        BLOCK_COMMENT_END: !0,
        LINE_COMMENT: !0,
        WORKSPACE_NAME: !0,
        WORKSPACE_FOLDER: !0,
        RANDOM: !0,
        RANDOM_HEX: !0,
        UUID: !0
      }), kUa = class {
        constructor(t) {
          this._delegates = t;
        }
        resolve(t) {
          for (const e of this._delegates) {
            const n = e.resolve(t);
            if (n !== void 0) return n;
          }
        }
      }, wUa = class {
        constructor(t, e, n, i) {
          this._model = t, this._selection = e, this._selectionIdx = n, this._overtypingCapturer = i;
        }
        resolve(t) {
          const {
            name: e
          } = t;
          if (e === "SELECTION" || e === "TM_SELECTED_TEXT") {
            let n = this._model.getValueInRange(this._selection) || void 0,
              i = this._selection.startLineNumber !== this._selection.endLineNumber;
            if (!n && this._overtypingCapturer) {
              const r = this._overtypingCapturer.getLastOvertypedInfo(this._selectionIdx);
              r && (n = r.value, i = r.multiline);
            }
            if (n && i && t.snippet) {
              const r = this._model.getLineContent(this._selection.startLineNumber),
                s = LI(r, 0, this._selection.startColumn - 1);
              let o = s;
              t.snippet.walk(l => l === t ? !1 : (l instanceof nne && (o = LI(C0(l.value).pop())), !0));
              const a = xke(o, s);
              n = n.replace(/(\r\n|\r|\n)(.*)/g, (l, c, u) => `${c}${o.substr(a)}${u}`);
            }
            return n;
          } else {
            if (e === "TM_CURRENT_LINE") return this._model.getLineContent(this._selection.positionLineNumber);
            if (e === "TM_CURRENT_WORD") {
              const n = this._model.getWordAtPosition({
                lineNumber: this._selection.positionLineNumber,
                column: this._selection.positionColumn
              });
              return n && n.word || void 0;
            } else {
              if (e === "TM_LINE_INDEX") return String(this._selection.positionLineNumber - 1);
              if (e === "TM_LINE_NUMBER") return String(this._selection.positionLineNumber);
              if (e === "CURSOR_INDEX") return String(this._selectionIdx);
              if (e === "CURSOR_NUMBER") return String(this._selectionIdx + 1);
            }
          }
        }
      }, CUa = class {
        constructor(t, e) {
          this._labelService = t, this._model = e;
        }
        resolve(t) {
          const {
            name: e
          } = t;
          if (e === "TM_FILENAME") return Yu(this._model.uri.fsPath);
          if (e === "TM_FILENAME_BASE") {
            const n = Yu(this._model.uri.fsPath),
              i = n.lastIndexOf(".");
            return i <= 0 ? n : n.slice(0, i);
          } else {
            if (e === "TM_DIRECTORY") return m4(this._model.uri.fsPath) === "." ? "" : this._labelService.getUriLabel(Dc(this._model.uri));
            if (e === "TM_FILEPATH") return this._labelService.getUriLabel(this._model.uri);
            if (e === "RELATIVE_FILEPATH") return this._labelService.getUriLabel(this._model.uri, {
              relative: !0,
              noPrefix: !0
            });
          }
        }
      }, TUa = class {
        constructor(t, e, n, i) {
          this._readClipboardText = t, this._selectionIdx = e, this._selectionCount = n, this._spread = i;
        }
        resolve(t) {
          if (t.name !== "CLIPBOARD") return;
          const e = this._readClipboardText();
          if (e) {
            if (this._spread) {
              const n = e.split(/\r\n|\n|\r/).filter(i => !lz(i));
              if (n.length === this._selectionCount) return n[this._selectionIdx];
            }
            return e;
          }
        }
      }, k0i = class {
        constructor(t, e, n) {
          this._model = t, this._selection = e, this._languageConfigurationService = n;
        }
        resolve(t) {
          const {
              name: e
            } = t,
            n = this._model.getLanguageIdAtPosition(this._selection.selectionStartLineNumber, this._selection.selectionStartColumn),
            i = this._languageConfigurationService.getLanguageConfiguration(n).comments;
          if (i) {
            if (e === "LINE_COMMENT") return i.lineCommentToken || void 0;
            if (e === "BLOCK_COMMENT_START") return i.blockCommentStartToken || void 0;
            if (e === "BLOCK_COMMENT_END") return i.blockCommentEndToken || void 0;
          }
        }
      }, k0i = Ae([F(2, yA)], k0i), DEn = class Oir {
        constructor() {
          this._date = new Date();
        }
        resolve(e) {
          const {
            name: n
          } = e;
          if (n === "CURRENT_YEAR") return String(this._date.getFullYear());
          if (n === "CURRENT_YEAR_SHORT") return String(this._date.getFullYear()).slice(-2);
          if (n === "CURRENT_MONTH") return String(this._date.getMonth().valueOf() + 1).padStart(2, "0");
          if (n === "CURRENT_DATE") return String(this._date.getDate().valueOf()).padStart(2, "0");
          if (n === "CURRENT_HOUR") return String(this._date.getHours().valueOf()).padStart(2, "0");
          if (n === "CURRENT_MINUTE") return String(this._date.getMinutes().valueOf()).padStart(2, "0");
          if (n === "CURRENT_SECOND") return String(this._date.getSeconds().valueOf()).padStart(2, "0");
          if (n === "CURRENT_DAY_NAME") return Oir.dayNames[this._date.getDay()];
          if (n === "CURRENT_DAY_NAME_SHORT") return Oir.dayNamesShort[this._date.getDay()];
          if (n === "CURRENT_MONTH_NAME") return Oir.monthNames[this._date.getMonth()];
          if (n === "CURRENT_MONTH_NAME_SHORT") return Oir.monthNamesShort[this._date.getMonth()];
          if (n === "CURRENT_SECONDS_UNIX") return String(Math.floor(this._date.getTime() / 1e3));
          if (n === "CURRENT_TIMEZONE_OFFSET") {
            const i = this._date.getTimezoneOffset(),
              r = i > 0 ? "-" : "+",
              s = Math.trunc(Math.abs(i / 60)),
              o = s < 10 ? "0" + s : s,
              a = Math.abs(i) - s * 60,
              l = a < 10 ? "0" + a : a;
            return r + o + ":" + l;
          }
        }
      }, DEn.dayNames = [D(1540, null), D(1541, null), D(1542, null), D(1543, null), D(1544, null), D(1545, null), D(1546, null)], DEn.dayNamesShort = [D(1547, null), D(1548, null), D(1549, null), D(1550, null), D(1551, null), D(1552, null), D(1553, null)], DEn.monthNames = [D(1554, null), D(1555, null), D(1556, null), D(1557, null), D(1558, null), D(1559, null), D(1560, null), D(1561, null), D(1562, null), D(1563, null), D(1564, null), D(1565, null)], DEn.monthNamesShort = [D(1566, null), D(1567, null), D(1568, null), D(1569, null), D(1570, null), D(1571, null), D(1572, null), D(1573, null), D(1574, null), D(1575, null), D(1576, null), D(1577, null)], EUa = DEn, IUa = class {
        constructor(t) {
          this._workspaceService = t;
        }
        resolve(t) {
          if (!this._workspaceService) return;
          const e = _w(this._workspaceService.getWorkspace());
          if (!bA(e)) {
            if (t.name === "WORKSPACE_NAME") return this._resolveWorkspaceName(e);
            if (t.name === "WORKSPACE_FOLDER") return this._resoveWorkspacePath(e);
          }
        }
        _resolveWorkspaceName(t) {
          if (Kl(t)) return Yu(t.uri.path);
          let e = Yu(t.configPath.path);
          return e.endsWith(jde) && (e = e.substr(0, e.length - jde.length - 1)), e;
        }
        _resoveWorkspacePath(t) {
          if (Kl(t)) return AFe(t.uri.fsPath);
          const e = Yu(t.configPath.path);
          let n = t.configPath.fsPath;
          return n.endsWith(e) && (n = n.substr(0, n.length - e.length - 1)), n ? AFe(n) : "/";
        }
      }, xUa = class {
        resolve(t) {
          const {
            name: e
          } = t;
          if (e === "RANDOM") return Math.random().toString().slice(-6);
          if (e === "RANDOM_HEX") return Math.random().toString(16).slice(-6);
          if (e === "UUID") return xi();
        }
      };
    }
  }),
  AUa,
  RUa,
  PUa,
  nbe,
  rJp = L({
    "snippetSession.js"() {
      "use strict";

      E(), ho(), T0(), Ve(), Da(), ivk(), $j(), Js(), wy(), vD(), AC(), Xf(), wr(), P6e(), iJp(), AUa = class bZe {
        constructor(e, n, i) {
          this._editor = e, this._snippet = n, this._snippetLineLeadingWhitespace = i, this._offset = -1, this._nestingLevel = 1, this._placeholderGroups = lei(n.placeholders, Vve.compareByIndex), this._placeholderGroupsIdx = -1;
        }
        initialize(e) {
          this._offset = e.newPosition;
        }
        dispose() {
          this._placeholderDecorations && this._editor.removeDecorations([...this._placeholderDecorations.values()]), this._placeholderGroups.length = 0;
        }
        _initDecorations() {
          if (this._offset === -1) throw new Error("Snippet not initialized!");
          if (this._placeholderDecorations) return;
          this._placeholderDecorations = new Map();
          const e = this._editor.getModel();
          this._editor.changeDecorations(n => {
            for (const i of this._snippet.placeholders) {
              const r = this._snippet.offset(i),
                s = this._snippet.fullLen(i),
                o = zt.fromPositions(e.getPositionAt(this._offset + r), e.getPositionAt(this._offset + r + s)),
                a = i.isFinalTabstop ? bZe._decor.inactiveFinal : bZe._decor.inactive,
                l = n.addDecoration(o, a);
              this._placeholderDecorations.set(i, l);
            }
          });
        }
        move(e) {
          if (!this._editor.hasModel()) return [];
          if (this._initDecorations(), this._placeholderGroupsIdx >= 0) {
            const r = [];
            for (const s of this._placeholderGroups[this._placeholderGroupsIdx]) if (s.transform) {
              const o = this._placeholderDecorations.get(s),
                a = this._editor.getModel().getDecorationRange(o),
                l = this._editor.getModel().getValueInRange(a),
                c = s.transform.resolve(l).split(/\r\n|\r|\n/);
              for (let u = 1; u < c.length; u++) c[u] = this._editor.getModel().normalizeIndentation(this._snippetLineLeadingWhitespace + c[u]);
              r.push(Ak.replace(a, c.join(this._editor.getModel().getEOL())));
            }
            r.length > 0 && this._editor.executeEdits("snippet.placeholderTransform", r);
          }
          let n = !1;
          e === !0 && this._placeholderGroupsIdx < this._placeholderGroups.length - 1 ? (this._placeholderGroupsIdx += 1, n = !0) : e === !1 && this._placeholderGroupsIdx > 0 && (this._placeholderGroupsIdx -= 1, n = !0);
          const i = this._editor.getModel().changeDecorations(r => {
            const s = new Set(),
              o = [];
            for (const a of this._placeholderGroups[this._placeholderGroupsIdx]) {
              const l = this._placeholderDecorations.get(a),
                c = this._editor.getModel().getDecorationRange(l);
              o.push(new _u(c.startLineNumber, c.startColumn, c.endLineNumber, c.endColumn)), n = n && this._hasPlaceholderBeenCollapsed(a), r.changeDecorationOptions(l, a.isFinalTabstop ? bZe._decor.activeFinal : bZe._decor.active), s.add(a);
              for (const u of this._snippet.enclosingPlaceholders(a)) {
                const d = this._placeholderDecorations.get(u);
                r.changeDecorationOptions(d, u.isFinalTabstop ? bZe._decor.activeFinal : bZe._decor.active), s.add(u);
              }
            }
            for (const [a, l] of this._placeholderDecorations) s.has(a) || r.changeDecorationOptions(l, a.isFinalTabstop ? bZe._decor.inactiveFinal : bZe._decor.inactive);
            return o;
          });
          return n ? this.move(e) : i ?? [];
        }
        _hasPlaceholderBeenCollapsed(e) {
          let n = e;
          for (; n;) {
            if (n instanceof Vve) {
              const i = this._placeholderDecorations.get(n);
              if (this._editor.getModel().getDecorationRange(i).isEmpty() && n.toString().length > 0) return !0;
            }
            n = n.parent;
          }
          return !1;
        }
        get isAtFirstPlaceholder() {
          return this._placeholderGroupsIdx <= 0 || this._placeholderGroups.length === 0;
        }
        get isAtLastPlaceholder() {
          return this._placeholderGroupsIdx === this._placeholderGroups.length - 1;
        }
        get hasPlaceholder() {
          return this._snippet.placeholders.length > 0;
        }
        get isTrivialSnippet() {
          if (this._snippet.placeholders.length === 0) return !0;
          if (this._snippet.placeholders.length === 1) {
            const [e] = this._snippet.placeholders;
            if (e.isFinalTabstop && this._snippet.rightMostDescendant === e) return !0;
          }
          return !1;
        }
        computePossibleSelections() {
          const e = new Map();
          for (const n of this._placeholderGroups) {
            let i;
            for (const r of n) {
              if (r.isFinalTabstop) break;
              i || (i = [], e.set(r.index, i));
              const s = this._placeholderDecorations.get(r),
                o = this._editor.getModel().getDecorationRange(s);
              if (!o) {
                e.delete(r.index);
                break;
              }
              i.push(o);
            }
          }
          return e;
        }
        get activeChoice() {
          if (!this._placeholderDecorations) return;
          const e = this._placeholderGroups[this._placeholderGroupsIdx][0];
          if (!e?.choice) return;
          const n = this._placeholderDecorations.get(e);
          if (!n) return;
          const i = this._editor.getModel().getDecorationRange(n);
          if (i) return {
            range: i,
            choice: e.choice
          };
        }
        get hasChoice() {
          let e = !1;
          return this._snippet.walk(n => (e = n instanceof Xci, !e)), e;
        }
        merge(e) {
          const n = this._editor.getModel();
          this._nestingLevel *= 10, this._editor.changeDecorations(i => {
            for (const r of this._placeholderGroups[this._placeholderGroupsIdx]) {
              const s = e.shift();
              console.assert(s._offset !== -1), console.assert(!s._placeholderDecorations);
              const o = s._snippet.placeholderInfo.last.index;
              for (const l of s._snippet.placeholderInfo.all) l.isFinalTabstop ? l.index = r.index + (o + 1) / this._nestingLevel : l.index = r.index + l.index / this._nestingLevel;
              this._snippet.replace(r, s._snippet.children);
              const a = this._placeholderDecorations.get(r);
              i.removeDecoration(a), this._placeholderDecorations.delete(r);
              for (const l of s._snippet.placeholders) {
                const c = s._snippet.offset(l),
                  u = s._snippet.fullLen(l),
                  d = zt.fromPositions(n.getPositionAt(s._offset + c), n.getPositionAt(s._offset + c + u)),
                  h = i.addDecoration(d, bZe._decor.inactive);
                this._placeholderDecorations.set(l, h);
              }
            }
            this._placeholderGroups = lei(this._snippet.placeholders, Vve.compareByIndex);
          });
        }
        getEnclosingRange() {
          let e;
          const n = this._editor.getModel();
          for (const i of this._placeholderDecorations.values()) {
            const r = n.getDecorationRange(i) ?? void 0;
            e ? e = e.plusRange(r) : e = r;
          }
          return e;
        }
      }, AUa._decor = {
        active: eg.register({
          description: "snippet-placeholder-1",
          stickiness: 0,
          className: "snippet-placeholder"
        }),
        inactive: eg.register({
          description: "snippet-placeholder-2",
          stickiness: 1,
          className: "snippet-placeholder"
        }),
        activeFinal: eg.register({
          description: "snippet-placeholder-3",
          stickiness: 1,
          className: "finish-snippet-placeholder"
        }),
        inactiveFinal: eg.register({
          description: "snippet-placeholder-4",
          stickiness: 1,
          className: "finish-snippet-placeholder"
        })
      }, RUa = AUa, PUa = {
        overwriteBefore: 0,
        overwriteAfter: 0,
        adjustWhitespace: !0,
        clipboardText: void 0,
        overtypingCapturer: void 0
      }, nbe = class {
        constructor(t, e, n = PUa, i) {
          this._editor = t, this._template = e, this._options = n, this._languageConfigurationService = i, this._templateMerges = [], this._snippets = [];
        }
        static adjustWhitespace(t, e, n, i, r) {
          const s = t.getLineContent(e.lineNumber),
            o = LI(s, 0, e.column - 1);
          let a;
          return i.walk(l => {
            if (!(l instanceof nne) || l.parent instanceof Xci || r && !r.has(l)) return !0;
            const c = l.value.split(/\r\n|\r|\n/);
            if (n) {
              const d = i.offset(l);
              if (d === 0) c[0] = t.normalizeIndentation(c[0]);else {
                a = a ?? i.toString();
                const h = a.charCodeAt(d - 1);
                (h === li.LineFeed || h === li.CarriageReturn) && (c[0] = t.normalizeIndentation(o + c[0]));
              }
              for (let h = 1; h < c.length; h++) c[h] = t.normalizeIndentation(o + c[h]);
            }
            const u = c.join(t.getEOL());
            return u !== l.value && (l.parent.replace(l, [new nne(u)]), a = void 0), !0;
          }), o;
        }
        static adjustSelection(t, e, n, i) {
          if (n !== 0 || i !== 0) {
            const {
                positionLineNumber: r,
                positionColumn: s
              } = e,
              o = s - n,
              a = s + i,
              l = t.validateRange({
                startLineNumber: r,
                startColumn: o,
                endLineNumber: r,
                endColumn: a
              });
            e = _u.createWithDirection(l.startLineNumber, l.startColumn, l.endLineNumber, l.endColumn, e.getDirection());
          }
          return e;
        }
        static createEditsAndSnippetsFromSelections(t, e, n, i, r, s, o, a, l) {
          const c = [],
            u = [];
          if (!t.hasModel()) return {
            edits: c,
            snippets: u
          };
          const d = t.getModel(),
            h = t.invokeWithinContext(S => S.get(kr)),
            p = t.invokeWithinContext(S => new CUa(S.get(Kp), d)),
            f = () => o,
            g = d.getValueInRange(nbe.adjustSelection(d, t.getSelection(), n, 0)),
            _ = d.getValueInRange(nbe.adjustSelection(d, t.getSelection(), 0, i)),
            b = d.getLineFirstNonWhitespaceColumn(t.getSelection().positionLineNumber),
            y = t.getSelections().map((S, k) => ({
              selection: S,
              idx: k
            })).sort((S, k) => zt.compareRangesUsingStarts(S.selection, k.selection));
          for (const {
            selection: S,
            idx: k
          } of y) {
            let w = nbe.adjustSelection(d, S, n, 0),
              T = nbe.adjustSelection(d, S, 0, i);
            g !== d.getValueInRange(w) && (w = S), _ !== d.getValueInRange(T) && (T = S);
            const I = S.setStartPosition(w.startLineNumber, w.startColumn).setEndPosition(T.endLineNumber, T.endColumn),
              A = new T0e().parse(e, !0, r),
              P = I.getStartPosition(),
              M = nbe.adjustWhitespace(d, P, s || k > 0 && b !== d.getLineFirstNonWhitespaceColumn(S.positionLineNumber), A);
            A.resolveVariables(new kUa([p, new TUa(f, k, y.length, t.getOption(80) === "spread"), new wUa(d, S, k, a), new k0i(d, S, l), new EUa(), new IUa(h), new xUa()])), c[k] = Ak.replace(I, A.toString()), c[k].identifier = {
              major: k,
              minor: 0
            }, c[k]._isTracked = !0, u[k] = new RUa(t, A, M);
          }
          return {
            edits: c,
            snippets: u
          };
        }
        static createEditsAndSnippetsFromEdits(t, e, n, i, r, s, o) {
          if (!t.hasModel() || e.length === 0) return {
            edits: [],
            snippets: []
          };
          const a = [],
            l = t.getModel(),
            c = new T0e(),
            u = new iPr(),
            d = new kUa([t.invokeWithinContext(p => new CUa(p.get(Kp), l)), new TUa(() => r, 0, t.getSelections().length, t.getOption(80) === "spread"), new wUa(l, t.getSelection(), 0, s), new k0i(l, t.getSelection(), o), new EUa(), new IUa(t.invokeWithinContext(p => p.get(kr))), new xUa()]);
          e = e.sort((p, f) => zt.compareRangesUsingStarts(p.range, f.range));
          let h = 0;
          for (let p = 0; p < e.length; p++) {
            const {
              range: f,
              template: g,
              keepWhitespace: _
            } = e[p];
            if (p > 0) {
              const w = e[p - 1].range,
                T = zt.fromPositions(w.getEndPosition(), f.getStartPosition()),
                I = new nne(l.getValueInRange(T));
              u.appendChild(I), h += I.value.length;
            }
            const b = c.parseFragment(g, u);
            nbe.adjustWhitespace(l, f.getStartPosition(), _ !== void 0 ? !_ : i, u, new Set(b)), u.resolveVariables(d);
            const y = u.toString(),
              S = y.slice(h);
            h = y.length;
            const k = Ak.replace(f, S);
            k.identifier = {
              major: p,
              minor: 0
            }, k._isTracked = !0, a.push(k);
          }
          return c.ensureFinalTabstop(u, n, !0), {
            edits: a,
            snippets: [new RUa(t, u, "")]
          };
        }
        dispose() {
          Bc(this._snippets);
        }
        _logInfo() {
          return `template="${this._template}", merged_templates="${this._templateMerges.join(" -> ")}"`;
        }
        insert() {
          if (!this._editor.hasModel()) return;
          const {
            edits: t,
            snippets: e
          } = typeof this._template == "string" ? nbe.createEditsAndSnippetsFromSelections(this._editor, this._template, this._options.overwriteBefore, this._options.overwriteAfter, !1, this._options.adjustWhitespace, this._options.clipboardText, this._options.overtypingCapturer, this._languageConfigurationService) : nbe.createEditsAndSnippetsFromEdits(this._editor, this._template, !1, this._options.adjustWhitespace, this._options.clipboardText, this._options.overtypingCapturer, this._languageConfigurationService);
          this._snippets = e, this._editor.executeEdits("snippet", t, n => {
            const i = n.filter(r => !!r.identifier);
            for (let r = 0; r < e.length; r++) e[r].initialize(i[r].textChange);
            return this._snippets[0].hasPlaceholder ? this._move(!0) : i.map(r => _u.fromPositions(r.range.getEndPosition()));
          }), this._editor.revealRange(this._editor.getSelections()[0]);
        }
        merge(t, e = PUa) {
          if (!this._editor.hasModel()) return;
          this._templateMerges.push([this._snippets[0]._nestingLevel, this._snippets[0]._placeholderGroupsIdx, t]);
          const {
            edits: n,
            snippets: i
          } = nbe.createEditsAndSnippetsFromSelections(this._editor, t, e.overwriteBefore, e.overwriteAfter, !0, e.adjustWhitespace, e.clipboardText, e.overtypingCapturer, this._languageConfigurationService);
          this._editor.executeEdits("snippet", n, r => {
            const s = r.filter(a => !!a.identifier);
            for (let a = 0; a < i.length; a++) i[a].initialize(s[a].textChange);
            const o = i[0].isTrivialSnippet;
            if (!o) {
              for (const a of this._snippets) a.merge(i);
              console.assert(i.length === 0);
            }
            return this._snippets[0].hasPlaceholder && !o ? this._move(void 0) : s.map(a => _u.fromPositions(a.range.getEndPosition()));
          });
        }
        next() {
          const t = this._move(!0);
          this._editor.setSelections(t), this._editor.revealPositionInCenterIfOutsideViewport(t[0].getPosition());
        }
        prev() {
          const t = this._move(!1);
          this._editor.setSelections(t), this._editor.revealPositionInCenterIfOutsideViewport(t[0].getPosition());
        }
        _move(t) {
          const e = [];
          for (const n of this._snippets) {
            const i = n.move(t);
            e.push(...i);
          }
          return e;
        }
        get isAtFirstPlaceholder() {
          return this._snippets[0].isAtFirstPlaceholder;
        }
        get isAtLastPlaceholder() {
          return this._snippets[0].isAtLastPlaceholder;
        }
        get hasPlaceholder() {
          return this._snippets[0].hasPlaceholder;
        }
        get hasChoice() {
          return this._snippets[0].hasChoice;
        }
        get activeChoice() {
          return this._snippets[0].activeChoice;
        }
        isSelectionWithinPlaceholders() {
          if (!this.hasPlaceholder) return !1;
          const t = this._editor.getSelections();
          if (t.length < this._snippets.length) return !1;
          const e = new Map();
          for (const n of this._snippets) {
            const i = n.computePossibleSelections();
            if (e.size === 0) for (const [r, s] of i) {
              s.sort(zt.compareRangesUsingStarts);
              for (const o of t) if (s[0].containsRange(o)) {
                e.set(r, []);
                break;
              }
            }
            if (e.size === 0) return !1;
            e.forEach((r, s) => {
              r.push(...i.get(s));
            });
          }
          t.sort(zt.compareRangesUsingStarts);
          for (const [n, i] of e) {
            if (i.length !== t.length) {
              e.delete(n);
              continue;
            }
            i.sort(zt.compareRangesUsingStarts);
            for (let r = 0; r < i.length; r++) if (!i[r].containsRange(t[r])) {
              e.delete(n);
              continue;
            }
          }
          return e.size > 0;
        }
        getEnclosingRange() {
          let t;
          for (const e of this._snippets) {
            const n = e.getEnclosingRange();
            t ? t = t.plusRange(n) : t = n;
          }
          return t;
        }
      }, nbe = Ae([F(3, yA)], nbe);
    }
  }),
  w0i,
  $x,
  C0i,
  tCe = L({
    "snippetController2.js"() {
      "use strict";

      E(), Oa(), Ve(), Eo(), Fd(), qc(), hf(), vD(), Bf(), vot(), Lt(), Vi(), Xi(), rJp(), w0i = {
        overwriteBefore: 0,
        overwriteAfter: 0,
        undoStopBefore: !0,
        undoStopAfter: !0,
        adjustWhitespace: !0,
        clipboardText: void 0,
        overtypingCapturer: void 0
      }, $x = class {
        constructor(t, e, n, i, r) {
          this._editor = t, this._logService = e, this._languageFeaturesService = n, this._languageConfigurationService = r, this._snippetListener = new Pt(), this._modelVersionId = -1, this._inSnippet = $x.InSnippetMode.bindTo(i), this._hasNextTabstop = $x.HasNextTabstop.bindTo(i), this._hasPrevTabstop = $x.HasPrevTabstop.bindTo(i);
        }
        static get(t) {
          return t.getContribution($x.ID);
        }
        dispose() {
          this._inSnippet.reset(), this._hasPrevTabstop.reset(), this._hasNextTabstop.reset(), this._session?.dispose(), this._snippetListener.dispose();
        }
        apply(t, e) {
          try {
            this._doInsert(t, typeof e > "u" ? w0i : {
              ...w0i,
              ...e
            });
          } catch (n) {
            this.cancel(), this._logService.error(n), this._logService.error("snippet_error"), this._logService.error("insert_edits=", t), this._logService.error("existing_template=", this._session ? this._session._logInfo() : "<no_session>");
          }
        }
        insert(t, e) {
          try {
            this._doInsert(t, typeof e > "u" ? w0i : {
              ...w0i,
              ...e
            });
          } catch (n) {
            this.cancel(), this._logService.error(n), this._logService.error("snippet_error"), this._logService.error("insert_template=", t), this._logService.error("existing_template=", this._session ? this._session._logInfo() : "<no_session>");
          }
        }
        _doInsert(t, e) {
          if (this._editor.hasModel()) {
            if (this._snippetListener.clear(), e.undoStopBefore && this._editor.getModel().pushStackElement(), this._session && typeof t != "string" && this.cancel(), this._session ? (Gv(typeof t == "string"), this._session.merge(t, e)) : (this._modelVersionId = this._editor.getModel().getAlternativeVersionId(), this._session = new nbe(this._editor, t, e, this._languageConfigurationService), this._session.insert()), e.undoStopAfter && this._editor.getModel().pushStackElement(), this._session?.hasChoice) {
              const n = {
                  _debugDisplayName: "snippetChoiceCompletions",
                  provideCompletionItems: (l, c) => {
                    if (!this._session || l !== this._editor.getModel() || !rr.equals(this._editor.getPosition(), c)) return;
                    const {
                      activeChoice: u
                    } = this._session;
                    if (!u || u.choice.options.length === 0) return;
                    const d = l.getValueInRange(u.range),
                      h = !!u.choice.options.find(f => f.value === d),
                      p = [];
                    for (let f = 0; f < u.choice.options.length; f++) {
                      const g = u.choice.options[f];
                      p.push({
                        kind: 13,
                        label: g.value,
                        insertText: g.value,
                        sortText: "a".repeat(f + 1),
                        range: u.range,
                        filterText: h ? `${d}_${g.value}` : void 0,
                        command: {
                          id: "jumpToNextSnippetPlaceholder",
                          title: D(1539, null)
                        }
                      });
                    }
                    return {
                      suggestions: p
                    };
                  }
                },
                i = this._editor.getModel();
              let r,
                s = !1;
              const o = () => {
                  r?.dispose(), s = !1;
                },
                a = () => {
                  s || (r = this._languageFeaturesService.completionProvider.register({
                    language: i.getLanguageId(),
                    pattern: i.uri.fsPath,
                    scheme: i.uri.scheme,
                    exclusive: !0
                  }, n), this._snippetListener.add(r), s = !0);
                };
              this._choiceCompletions = {
                provider: n,
                enable: a,
                disable: o
              };
            }
            this._updateState(), this._snippetListener.add(this._editor.onDidChangeModelContent(n => n.isFlush && this.cancel())), this._snippetListener.add(this._editor.onDidChangeModel(() => this.cancel())), this._snippetListener.add(this._editor.onDidChangeCursorSelection(() => this._updateState()));
          }
        }
        _updateState() {
          if (!(!this._session || !this._editor.hasModel())) {
            if (this._modelVersionId === this._editor.getModel().getAlternativeVersionId()) return this.cancel();
            if (!this._session.hasPlaceholder) return this.cancel();
            if (this._session.isAtLastPlaceholder || !this._session.isSelectionWithinPlaceholders()) return this._editor.getModel().pushStackElement(), this.cancel();
            this._inSnippet.set(!0), this._hasPrevTabstop.set(!this._session.isAtFirstPlaceholder), this._hasNextTabstop.set(!this._session.isAtLastPlaceholder), this._handleChoice();
          }
        }
        _handleChoice() {
          if (!this._session || !this._editor.hasModel()) {
            this._currentChoice = void 0;
            return;
          }
          const {
            activeChoice: t
          } = this._session;
          if (!t || !this._choiceCompletions) {
            this._choiceCompletions?.disable(), this._currentChoice = void 0;
            return;
          }
          this._currentChoice !== t.choice && (this._currentChoice = t.choice, this._choiceCompletions.enable(), queueMicrotask(() => {
            XZp(this._editor, this._choiceCompletions.provider);
          }));
        }
        finish() {
          for (; this._inSnippet.get();) this.next();
        }
        cancel(t = !1) {
          this._inSnippet.reset(), this._hasPrevTabstop.reset(), this._hasNextTabstop.reset(), this._snippetListener.clear(), this._currentChoice = void 0, this._session?.dispose(), this._session = void 0, this._modelVersionId = -1, t && this._editor.setSelections([this._editor.getSelection()]);
        }
        prev() {
          this._session?.prev(), this._updateState();
        }
        next() {
          this._session?.next(), this._updateState();
        }
        isInSnippet() {
          return !!this._inSnippet.get();
        }
        getSessionEnclosingRange() {
          if (this._session) return this._session.getEnclosingRange();
        }
      }, $x.ID = "snippetController2", $x.InSnippetMode = new pn("inSnippetMode", !1, D(1536, null)), $x.HasNextTabstop = new pn("hasNextTabstop", !1, D(1537, null)), $x.HasPrevTabstop = new pn("hasPrevTabstop", !1, D(1538, null)), $x = Ae([F(1, Ni), F(2, Dd), F(3, Dr), F(4, yA)], $x), nv($x.ID, $x, 4), C0i = Uj.bindToContribution($x.get), Zc(new C0i({
        id: "jumpToNextSnippetPlaceholder",
        precondition: ft.and($x.InSnippetMode, $x.HasNextTabstop),
        handler: t => t.next(),
        kbOpts: {
          weight: 130,
          kbExpr: ui.textInputFocus,
          primary: Xe.Tab
        }
      })), Zc(new C0i({
        id: "jumpToPrevSnippetPlaceholder",
        precondition: ft.and($x.InSnippetMode, $x.HasPrevTabstop),
        handler: t => t.prev(),
        kbOpts: {
          weight: 130,
          kbExpr: ui.textInputFocus,
          primary: dt.Shift | Xe.Tab
        }
      })), Zc(new C0i({
        id: "leaveSnippet",
        precondition: $x.InSnippetMode,
        handler: t => t.cancel(!0),
        kbOpts: {
          weight: 130,
          kbExpr: ui.textInputFocus,
          primary: Xe.Escape,
          secondary: [dt.Shift | Xe.Escape]
        }
      })), Zc(new C0i({
        id: "acceptSnippet",
        precondition: $x.InSnippetMode,
        handler: t => t.finish()
      }));
    }
  });
function svk() {
  return aJp;
}
function ovk(t, e) {
  return new rr(t.lineNumber + e.lineNumber - 1, e.lineNumber === 1 ? t.column + e.column - 1 : e.column);
}
function sJp(t, e) {
  return new rr(t.lineNumber - e.lineNumber + 1, t.lineNumber - e.lineNumber === 0 ? t.column - e.column + 1 : t.column);
}
function avk(t, e) {
  const i = new rbn(t).getOffset(e);
  return t.substring(i);
}
function MUa(t) {
  return oJp(t).map(n => n.getEndPosition());
}