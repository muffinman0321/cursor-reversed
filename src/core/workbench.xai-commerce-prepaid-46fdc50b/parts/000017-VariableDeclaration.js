var rR,
  Cg,
  wm,
  oR,
  nR,
  aR,
  iR,
  cR,
  Eg,
  sR,
  mR,
  kg,
  lR,
  TX = N({
    "index.js"() {
      IX(), rR = (function (e) {
        return e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG", e;
      })({}), a(hg, "isLiteralElement"), a(WT, "isArgumentElement"), a(xg, "isNumberElement"), a(gg, "isDateElement"), a(vg, "isTimeElement"), a(bg, "isSelectElement"), a(wg, "isPluralElement"), a($T, "isPoundElement"), a(yg, "isTagElement"), a(Sg, "isNumberSkeleton"), a(cd, "isDateTimeSkeleton"), Cg = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, wm = {
        "001": ["H", "h"],
        419: ["h", "H", "hB", "hb"],
        AC: ["H", "h", "hb", "hB"],
        AD: ["H", "hB"],
        AE: ["h", "hB", "hb", "H"],
        AF: ["H", "hb", "hB", "h"],
        AG: ["h", "hb", "H", "hB"],
        AI: ["H", "h", "hb", "hB"],
        AL: ["h", "H", "hB"],
        AM: ["H", "hB"],
        AO: ["H", "hB"],
        AR: ["h", "H", "hB", "hb"],
        AS: ["h", "H"],
        AT: ["H", "hB"],
        AU: ["h", "hb", "H", "hB"],
        AW: ["H", "hB"],
        AX: ["H"],
        AZ: ["H", "hB", "h"],
        BA: ["H", "hB", "h"],
        BB: ["h", "hb", "H", "hB"],
        BD: ["h", "hB", "H"],
        BE: ["H", "hB"],
        BF: ["H", "hB"],
        BG: ["H", "hB", "h"],
        BH: ["h", "hB", "hb", "H"],
        BI: ["H", "h"],
        BJ: ["H", "hB"],
        BL: ["H", "hB"],
        BM: ["h", "hb", "H", "hB"],
        BN: ["hb", "hB", "h", "H"],
        BO: ["h", "H", "hB", "hb"],
        BQ: ["H"],
        BR: ["H", "hB"],
        BS: ["h", "hb", "H", "hB"],
        BT: ["h", "H"],
        BW: ["H", "h", "hb", "hB"],
        BY: ["H", "h"],
        BZ: ["H", "h", "hb", "hB"],
        CA: ["h", "hb", "H", "hB"],
        CC: ["H", "h", "hb", "hB"],
        CD: ["hB", "H"],
        CF: ["H", "h", "hB"],
        CG: ["H", "hB"],
        CH: ["H", "hB", "h"],
        CI: ["H", "hB"],
        CK: ["H", "h", "hb", "hB"],
        CL: ["h", "H", "hB", "hb"],
        CM: ["H", "h", "hB"],
        CN: ["H", "hB", "hb", "h"],
        CO: ["h", "H", "hB", "hb"],
        CP: ["H"],
        CR: ["h", "H", "hB", "hb"],
        CU: ["h", "H", "hB", "hb"],
        CV: ["H", "hB"],
        CW: ["H", "hB"],
        CX: ["H", "h", "hb", "hB"],
        CY: ["h", "H", "hb", "hB"],
        CZ: ["H"],
        DE: ["H", "hB"],
        DG: ["H", "h", "hb", "hB"],
        DJ: ["h", "H"],
        DK: ["H"],
        DM: ["h", "hb", "H", "hB"],
        DO: ["h", "H", "hB", "hb"],
        DZ: ["h", "hB", "hb", "H"],
        EA: ["H", "h", "hB", "hb"],
        EC: ["h", "H", "hB", "hb"],
        EE: ["H", "hB"],
        EG: ["h", "hB", "hb", "H"],
        EH: ["h", "hB", "hb", "H"],
        ER: ["h", "H"],
        ES: ["H", "hB", "h", "hb"],
        ET: ["hB", "hb", "h", "H"],
        FI: ["H"],
        FJ: ["h", "hb", "H", "hB"],
        FK: ["H", "h", "hb", "hB"],
        FM: ["h", "hb", "H", "hB"],
        FO: ["H", "h"],
        FR: ["H", "hB"],
        GA: ["H", "hB"],
        GB: ["H", "h", "hb", "hB"],
        GD: ["h", "hb", "H", "hB"],
        GE: ["H", "hB", "h"],
        GF: ["H", "hB"],
        GG: ["H", "h", "hb", "hB"],
        GH: ["h", "H"],
        GI: ["H", "h", "hb", "hB"],
        GL: ["H", "h"],
        GM: ["h", "hb", "H", "hB"],
        GN: ["H", "hB"],
        GP: ["H", "hB"],
        GQ: ["H", "hB", "h", "hb"],
        GR: ["h", "H", "hb", "hB"],
        GS: ["H", "h", "hb", "hB"],
        GT: ["h", "H", "hB", "hb"],
        GU: ["h", "hb", "H", "hB"],
        GW: ["H", "hB"],
        GY: ["h", "hb", "H", "hB"],
        HK: ["h", "hB", "hb", "H"],
        HN: ["h", "H", "hB", "hb"],
        HR: ["H", "hB"],
        HU: ["H", "h"],
        IC: ["H", "h", "hB", "hb"],
        ID: ["H"],
        IE: ["H", "h", "hb", "hB"],
        IL: ["H", "hB"],
        IM: ["H", "h", "hb", "hB"],
        IN: ["h", "H"],
        IO: ["H", "h", "hb", "hB"],
        IQ: ["h", "hB", "hb", "H"],
        IR: ["hB", "H"],
        IS: ["H"],
        IT: ["H", "hB"],
        JE: ["H", "h", "hb", "hB"],
        JM: ["h", "hb", "H", "hB"],
        JO: ["h", "hB", "hb", "H"],
        JP: ["H", "K", "h"],
        KE: ["hB", "hb", "H", "h"],
        KG: ["H", "h", "hB", "hb"],
        KH: ["hB", "h", "H", "hb"],
        KI: ["h", "hb", "H", "hB"],
        KM: ["H", "h", "hB", "hb"],
        KN: ["h", "hb", "H", "hB"],
        KP: ["h", "H", "hB", "hb"],
        KR: ["h", "H", "hB", "hb"],
        KW: ["h", "hB", "hb", "H"],
        KY: ["h", "hb", "H", "hB"],
        KZ: ["H", "hB"],
        LA: ["H", "hb", "hB", "h"],
        LB: ["h", "hB", "hb", "H"],
        LC: ["h", "hb", "H", "hB"],
        LI: ["H", "hB", "h"],
        LK: ["H", "h", "hB", "hb"],
        LR: ["h", "hb", "H", "hB"],
        LS: ["h", "H"],
        LT: ["H", "h", "hb", "hB"],
        LU: ["H", "h", "hB"],
        LV: ["H", "hB", "hb", "h"],
        LY: ["h", "hB", "hb", "H"],
        MA: ["H", "h", "hB", "hb"],
        MC: ["H", "hB"],
        MD: ["H", "hB"],
        ME: ["H", "hB", "h"],
        MF: ["H", "hB"],
        MG: ["H", "h"],
        MH: ["h", "hb", "H", "hB"],
        MK: ["H", "h", "hb", "hB"],
        ML: ["H"],
        MM: ["hB", "hb", "H", "h"],
        MN: ["H", "h", "hb", "hB"],
        MO: ["h", "hB", "hb", "H"],
        MP: ["h", "hb", "H", "hB"],
        MQ: ["H", "hB"],
        MR: ["h", "hB", "hb", "H"],
        MS: ["H", "h", "hb", "hB"],
        MT: ["H", "h"],
        MU: ["H", "h"],
        MV: ["H", "h"],
        MW: ["h", "hb", "H", "hB"],
        MX: ["h", "H", "hB", "hb"],
        MY: ["hb", "hB", "h", "H"],
        MZ: ["H", "hB"],
        NA: ["h", "H", "hB", "hb"],
        NC: ["H", "hB"],
        NE: ["H"],
        NF: ["H", "h", "hb", "hB"],
        NG: ["H", "h", "hb", "hB"],
        NI: ["h", "H", "hB", "hb"],
        NL: ["H", "hB"],
        NO: ["H", "h"],
        NP: ["H", "h", "hB"],
        NR: ["H", "h", "hb", "hB"],
        NU: ["H", "h", "hb", "hB"],
        NZ: ["h", "hb", "H", "hB"],
        OM: ["h", "hB", "hb", "H"],
        PA: ["h", "H", "hB", "hb"],
        PE: ["h", "H", "hB", "hb"],
        PF: ["H", "h", "hB"],
        PG: ["h", "H"],
        PH: ["h", "hB", "hb", "H"],
        PK: ["h", "hB", "H"],
        PL: ["H", "h"],
        PM: ["H", "hB"],
        PN: ["H", "h", "hb", "hB"],
        PR: ["h", "H", "hB", "hb"],
        PS: ["h", "hB", "hb", "H"],
        PT: ["H", "hB"],
        PW: ["h", "H"],
        PY: ["h", "H", "hB", "hb"],
        QA: ["h", "hB", "hb", "H"],
        RE: ["H", "hB"],
        RO: ["H", "hB"],
        RS: ["H", "hB", "h"],
        RU: ["H"],
        RW: ["H", "h"],
        SA: ["h", "hB", "hb", "H"],
        SB: ["h", "hb", "H", "hB"],
        SC: ["H", "h", "hB"],
        SD: ["h", "hB", "hb", "H"],
        SE: ["H"],
        SG: ["h", "hb", "H", "hB"],
        SH: ["H", "h", "hb", "hB"],
        SI: ["H", "hB"],
        SJ: ["H"],
        SK: ["H"],
        SL: ["h", "hb", "H", "hB"],
        SM: ["H", "h", "hB"],
        SN: ["H", "h", "hB"],
        SO: ["h", "H"],
        SR: ["H", "hB"],
        SS: ["h", "hb", "H", "hB"],
        ST: ["H", "hB"],
        SV: ["h", "H", "hB", "hb"],
        SX: ["H", "h", "hb", "hB"],
        SY: ["h", "hB", "hb", "H"],
        SZ: ["h", "hb", "H", "hB"],
        TA: ["H", "h", "hb", "hB"],
        TC: ["h", "hb", "H", "hB"],
        TD: ["h", "H", "hB"],
        TF: ["H", "h", "hB"],
        TG: ["H", "hB"],
        TH: ["H", "h"],
        TJ: ["H", "h"],
        TL: ["H", "hB", "hb", "h"],
        TM: ["H", "h"],
        TN: ["h", "hB", "hb", "H"],
        TO: ["h", "H"],
        TR: ["H", "hB"],
        TT: ["h", "hb", "H", "hB"],
        TW: ["hB", "hb", "h", "H"],
        TZ: ["hB", "hb", "H", "h"],
        UA: ["H", "hB", "h"],
        UG: ["hB", "hb", "H", "h"],
        UM: ["h", "hb", "H", "hB"],
        US: ["h", "hb", "H", "hB"],
        UY: ["h", "H", "hB", "hb"],
        UZ: ["H", "hB", "h"],
        VA: ["H", "h", "hB"],
        VC: ["h", "hb", "H", "hB"],
        VE: ["h", "H", "hB", "hb"],
        VG: ["h", "hb", "H", "hB"],
        VI: ["h", "hb", "H", "hB"],
        VN: ["H", "h"],
        VU: ["h", "H"],
        WF: ["H", "hB"],
        WS: ["h", "H"],
        XK: ["H", "hB", "h"],
        YE: ["h", "hB", "hb", "H"],
        YT: ["H", "hB"],
        ZA: ["H", "h", "hb", "hB"],
        ZM: ["h", "hb", "H", "hB"],
        ZW: ["H", "h"],
        "af-ZA": ["H", "h", "hB", "hb"],
        "ar-001": ["h", "hB", "hb", "H"],
        "ca-ES": ["H", "h", "hB"],
        "en-001": ["h", "hb", "H", "hB"],
        "en-HK": ["h", "hb", "H", "hB"],
        "en-IL": ["H", "h", "hb", "hB"],
        "en-MY": ["h", "hb", "H", "hB"],
        "es-BR": ["H", "h", "hB", "hb"],
        "es-ES": ["H", "h", "hB", "hb"],
        "es-GQ": ["H", "h", "hB", "hb"],
        "fr-CA": ["H", "h", "hB"],
        "gl-ES": ["H", "h", "hB"],
        "gu-IN": ["hB", "hb", "h", "H"],
        "hi-IN": ["hB", "h", "H"],
        "it-CH": ["H", "h", "hB"],
        "it-IT": ["H", "h", "hB"],
        "kn-IN": ["hB", "h", "H"],
        "ku-SY": ["H", "hB"],
        "ml-IN": ["hB", "h", "H"],
        "mr-IN": ["hB", "hb", "h", "H"],
        "pa-IN": ["hB", "hb", "h", "H"],
        "ta-IN": ["hB", "h", "hb", "H"],
        "te-IN": ["hB", "h", "H"],
        "zu-ZA": ["H", "hB", "hb", "h"]
      }, a(YT, "getBestPattern"), a(XT, "getDefaultHourSymbolFromLocale"), oR = new RegExp(`^${Cg.source}*`), nR = new RegExp(`${Cg.source}*$`), a(vt, "createLocation"), aR = !!Object.fromEntries, iR = !!String.prototype.trimStart, cR = !!String.prototype.trimEnd, Eg = aR ? Object.fromEntries : a(function (t) {
        const r = {};
        for (const [o, n] of t) r[o] = n;
        return r;
      }, "fromEntries"), sR = a(iR ? function (t) {
        return t.trimStart();
      } : function (t) {
        return t.replace(oR, "");
      }, "trimStart"), mR = a(cR ? function (t) {
        return t.trimEnd();
      } : function (t) {
        return t.replace(nR, "");
      }, "trimEnd"), kg = new RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu"), a(qT, "matchIdentifierAtIndex"), a(ZT, "plainTopLevelEndPosition"), lR = class {
        static {
          a(this, "Parser");
        }
        constructor(e, t = {}) {
          this.message = e, this.position = {
            offset: 0,
            line: 1,
            column: 1
          }, this.ignoreTag = !!t.ignoreTag, this.locale = t.locale, this.requiresOtherClause = !!t.requiresOtherClause, this.shouldParseSkeletons = !!t.shouldParseSkeletons;
        }
        parse() {
          if (this.offset() !== 0) throw Error("parser can only be used once");
          if (this.message.length > 0) {
            const e = this.message.charCodeAt(0);
            if (e !== 35 && e !== 39 && e !== 60 && e !== 123 && e !== 125) {
              const t = ZT(this.message);
              if (t) {
                const r = this.clonePosition();
                return this.position = t, {
                  val: [{
                    type: 0,
                    value: this.message,
                    location: vt(r, this.clonePosition())
                  }],
                  err: null
                };
              }
            }
          }
          return this.parseMessage(0, "", !1);
        }
        parseMessage(e, t, r) {
          let o = [];
          for (; !this.isEOF();) {
            const n = this.char();
            if (n === 123) {
              const i = this.parseArgument(e, r);
              if (i.err) return i;
              o.push(i.val);
            } else {
              if (n === 125 && e > 0) break;
              if (n === 35 && (t === "plural" || t === "selectordinal")) {
                const i = this.clonePosition();
                this.bump(), o.push({
                  type: 7,
                  location: vt(i, this.clonePosition())
                });
              } else if (n === 60 && !this.ignoreTag && this.peek() === 47) {
                if (r) break;
                return this.error(26, vt(this.clonePosition(), this.clonePosition()));
              } else if (n === 60 && !this.ignoreTag && sd(this.peek() || 0)) {
                const i = this.parseTag(e, t);
                if (i.err) return i;
                o.push(i.val);
              } else {
                const i = this.parseLiteral(e, t);
                if (i.err) return i;
                o.push(i.val);
              }
            }
          }
          return {
            val: o,
            err: null
          };
        }
        parseTag(e, t) {
          const r = this.clonePosition();
          this.bump();
          const o = this.parseTagName();
          if (this.bumpSpace(), this.bumpIf("/>")) return {
            val: {
              type: 0,
              value: `<${o}/>`,
              location: vt(r, this.clonePosition())
            },
            err: null
          };
          if (this.bumpIf(">")) {
            const n = this.parseMessage(e + 1, t, !0);
            if (n.err) return n;
            const i = n.val,
              c = this.clonePosition();
            if (this.bumpIf("</")) {
              if (this.isEOF() || !sd(this.char())) return this.error(23, vt(c, this.clonePosition()));
              const s = this.clonePosition();
              return o !== this.parseTagName() ? this.error(26, vt(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
                val: {
                  type: 8,
                  value: o,
                  children: i,
                  location: vt(r, this.clonePosition())
                },
                err: null
              } : this.error(23, vt(c, this.clonePosition())));
            } else return this.error(27, vt(r, this.clonePosition()));
          } else return this.error(23, vt(r, this.clonePosition()));
        }
        parseTagName() {
          const e = this.offset();
          for (this.bump(); !this.isEOF() && JT(this.char());) this.bump();
          return this.message.slice(e, this.offset());
        }
        parseLiteral(e, t) {
          const r = this.clonePosition();
          let o = "";
          for (;;) {
            const i = this.tryParseQuote(t);
            if (i) {
              o += i;
              continue;
            }
            const c = this.tryParseUnquoted(e, t);
            if (c) {
              o += c;
              continue;
            }
            const s = this.tryParseLeftAngleBracket();
            if (s) {
              o += s;
              continue;
            }
            break;
          }
          const n = vt(r, this.clonePosition());
          return {
            val: {
              type: 0,
              value: o,
              location: n
            },
            err: null
          };
        }
        tryParseLeftAngleBracket() {
          return !this.isEOF() && this.char() === 60 && (this.ignoreTag || !QT(this.peek() || 0)) ? (this.bump(), "<") : null;
        }
        tryParseQuote(e) {
          if (this.isEOF() || this.char() !== 39) return null;
          switch (this.peek()) {
            case 39:
              return this.bump(), this.bump(), "'";
            case 123:
            case 60:
            case 62:
            case 125:
              break;
            case 35:
              if (e === "plural" || e === "selectordinal") break;
              return null;
            default:
              return null;
          }
          this.bump();
          const t = [this.char()];
          for (this.bump(); !this.isEOF();) {
            const r = this.char();
            if (r === 39) {
              if (this.peek() === 39) t.push(39), this.bump();else {
                this.bump();
                break;
              }
            } else t.push(r);
            this.bump();
          }
          return String.fromCodePoint(...t);
        }
        tryParseUnquoted(e, t) {
          if (this.isEOF()) return null;
          const r = this.char();
          return r === 60 || r === 123 || r === 35 && (t === "plural" || t === "selectordinal") || r === 125 && e > 0 ? null : (this.bump(), String.fromCodePoint(r));
        }
        parseArgument(e, t) {
          const r = this.clonePosition();
          if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(1, vt(r, this.clonePosition()));
          if (this.char() === 125) return this.bump(), this.error(2, vt(r, this.clonePosition()));
          let o = this.parseIdentifierIfPossible().value;
          if (!o) return this.error(3, vt(r, this.clonePosition()));
          if (this.bumpSpace(), this.isEOF()) return this.error(1, vt(r, this.clonePosition()));
          switch (this.char()) {
            case 125:
              return this.bump(), {
                val: {
                  type: 1,
                  value: o,
                  location: vt(r, this.clonePosition())
                },
                err: null
              };
            case 44:
              return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(1, vt(r, this.clonePosition())) : this.parseArgumentOptions(e, t, o, r);
            default:
              return this.error(3, vt(r, this.clonePosition()));
          }
        }
        parseIdentifierIfPossible() {
          const e = this.clonePosition(),
            t = this.offset(),
            r = qT(this.message, t),
            o = t + r.length;
          return this.bumpTo(o), {
            value: r,
            location: vt(e, this.clonePosition())
          };
        }
        parseArgumentOptions(e, t, r, o) {
          let n = this.clonePosition(),
            i = this.parseIdentifierIfPossible().value,
            c = this.clonePosition();
          switch (i) {
            case "":
              return this.error(4, vt(n, c));
            case "number":
            case "date":
            case "time":
              {
                this.bumpSpace();
                let s = null;
                if (this.bumpIf(",")) {
                  this.bumpSpace();
                  const u = this.clonePosition(),
                    d = this.parseSimpleArgStyleIfPossible();
                  if (d.err) return d;
                  const p = mR(d.val);
                  if (p.length === 0) return this.error(6, vt(this.clonePosition(), this.clonePosition()));
                  s = {
                    style: p,
                    styleLocation: vt(u, this.clonePosition())
                  };
                }
                const m = this.tryParseArgumentClose(o);
                if (m.err) return m;
                const l = vt(o, this.clonePosition());
                if (s && s.style.startsWith("::")) {
                  let u = sR(s.style.slice(2));
                  if (i === "number") {
                    const d = this.parseNumberSkeletonFromString(u, s.styleLocation);
                    return d.err ? d : {
                      val: {
                        type: 2,
                        value: r,
                        location: l,
                        style: d.val
                      },
                      err: null
                    };
                  } else {
                    if (u.length === 0) return this.error(10, l);
                    let d = u;
                    this.locale && (d = YT(u, this.locale));
                    const p = {
                      type: 1,
                      pattern: d,
                      location: s.styleLocation,
                      parsedOptions: this.shouldParseSkeletons ? VT(d) : {}
                    };
                    return {
                      val: {
                        type: i === "date" ? 3 : 4,
                        value: r,
                        location: l,
                        style: p
                      },
                      err: null
                    };
                  }
                }
                return {
                  val: {
                    type: i === "number" ? 2 : i === "date" ? 3 : 4,
                    value: r,
                    location: l,
                    style: s?.style ?? null
                  },
                  err: null
                };
              }
            case "plural":
            case "selectordinal":
            case "select":
              {
                const s = this.clonePosition();
                if (this.bumpSpace(), !this.bumpIf(",")) return this.error(12, vt(s, {
                  ...s
                }));
                this.bumpSpace();
                let m = this.parseIdentifierIfPossible(),
                  l = 0;
                if (i !== "select" && m.value === "offset") {
                  if (!this.bumpIf(":")) return this.error(13, vt(this.clonePosition(), this.clonePosition()));
                  this.bumpSpace();
                  const h = this.tryParseDecimalInteger(13, 14);
                  if (h.err) return h;
                  this.bumpSpace(), m = this.parseIdentifierIfPossible(), l = h.val;
                }
                const u = this.tryParsePluralOrSelectOptions(e, i, t, m);
                if (u.err) return u;
                const d = this.tryParseArgumentClose(o);
                if (d.err) return d;
                const p = vt(o, this.clonePosition());
                return i === "select" ? {
                  val: {
                    type: 5,
                    value: r,
                    options: Eg(u.val),
                    location: p
                  },
                  err: null
                } : {
                  val: {
                    type: 6,
                    value: r,
                    options: Eg(u.val),
                    offset: l,
                    pluralType: i === "plural" ? "cardinal" : "ordinal",
                    location: p
                  },
                  err: null
                };
              }
            default:
              return this.error(5, vt(n, c));
          }
        }
        tryParseArgumentClose(e) {
          return this.isEOF() || this.char() !== 125 ? this.error(1, vt(e, this.clonePosition())) : (this.bump(), {
            val: !0,
            err: null
          });
        }
        parseSimpleArgStyleIfPossible() {
          let e = 0;
          const t = this.clonePosition();
          for (; !this.isEOF();) switch (this.char()) {
            case 39:
              {
                this.bump();
                let r = this.clonePosition();
                if (!this.bumpUntil("'")) return this.error(11, vt(r, this.clonePosition()));
                this.bump();
                break;
              }
            case 123:
              e += 1, this.bump();
              break;
            case 125:
              if (e > 0) e -= 1;else return {
                val: this.message.slice(t.offset, this.offset()),
                err: null
              };
              break;
            default:
              this.bump();
          }
          return {
            val: this.message.slice(t.offset, this.offset()),
            err: null
          };
        }
        parseNumberSkeletonFromString(e, t) {
          let r = [];
          try {
            r = BT(e);
          } catch {
            return this.error(7, t);
          }
          return {
            val: {
              type: 0,
              tokens: r,
              location: t,
              parsedOptions: this.shouldParseSkeletons ? HT(r) : {}
            },
            err: null
          };
        }
        tryParsePluralOrSelectOptions(e, t, r, o) {
          let n = !1;
          const i = [],
            c = new Set();
          let {
            value: s,
            location: m
          } = o;
          for (;;) {
            if (s.length === 0) {
              const p = this.clonePosition();
              if (t !== "select" && this.bumpIf("=")) {
                const h = this.tryParseDecimalInteger(16, 19);
                if (h.err) return h;
                m = vt(p, this.clonePosition()), s = this.message.slice(p.offset, this.offset());
              } else break;
            }
            if (c.has(s)) return this.error(t === "select" ? 21 : 20, m);
            s === "other" && (n = !0), this.bumpSpace();
            const l = this.clonePosition();
            if (!this.bumpIf("{")) return this.error(t === "select" ? 17 : 18, vt(this.clonePosition(), this.clonePosition()));
            const u = this.parseMessage(e + 1, t, r);
            if (u.err) return u;
            const d = this.tryParseArgumentClose(l);
            if (d.err) return d;
            i.push([s, {
              value: u.val,
              location: vt(l, this.clonePosition())
            }]), c.add(s), this.bumpSpace(), {
              value: s,
              location: m
            } = this.parseIdentifierIfPossible();
          }
          return i.length === 0 ? this.error(t === "select" ? 15 : 16, vt(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !n ? this.error(22, vt(this.clonePosition(), this.clonePosition())) : {
            val: i,
            err: null
          };
        }
        tryParseDecimalInteger(e, t) {
          let r = 1;
          const o = this.clonePosition();
          this.bumpIf("+") || this.bumpIf("-") && (r = -1);
          let n = !1,
            i = 0;
          for (; !this.isEOF();) {
            const s = this.char();
            if (s >= 48 && s <= 57) n = !0, i = i * 10 + (s - 48), this.bump();else break;
          }
          const c = vt(o, this.clonePosition());
          return n ? (i *= r, Number.isSafeInteger(i) ? {
            val: i,
            err: null
          } : this.error(t, c)) : this.error(e, c);
        }
        offset() {
          return this.position.offset;
        }
        isEOF() {
          return this.offset() === this.message.length;
        }
        clonePosition() {
          return {
            offset: this.position.offset,
            line: this.position.line,
            column: this.position.column
          };
        }
        char() {
          const e = this.position.offset;
          if (e >= this.message.length) throw Error("out of bound");
          const t = this.message.codePointAt(e);
          if (t === void 0) throw Error(`Offset ${e} is at invalid UTF-16 code unit boundary`);
          return t;
        }
        error(e, t) {
          return {
            val: null,
            err: {
              kind: e,
              message: this.message,
              location: t
            }
          };
        }
        bump() {
          if (this.isEOF()) return;
          const e = this.char();
          e === 10 ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += e < 65536 ? 1 : 2);
        }
        bumpIf(e) {
          if (this.message.startsWith(e, this.offset())) {
            for (let t = 0; t < e.length; t++) this.bump();
            return !0;
          }
          return !1;
        }
        bumpUntil(e) {
          const t = this.offset(),
            r = this.message.indexOf(e, t);
          return r >= 0 ? (this.bumpTo(r), !0) : (this.bumpTo(this.message.length), !1);
        }
        bumpTo(e) {
          if (this.offset() > e) throw Error(`targetOffset ${e} must be greater than or equal to the current offset ${this.offset()}`);
          for (e = Math.min(e, this.message.length);;) {
            const t = this.offset();
            if (t === e) break;
            if (t > e) throw Error(`targetOffset ${e} is at invalid UTF-16 code unit boundary`);
            if (this.bump(), this.isEOF()) break;
          }
        }
        bumpSpace() {
          for (; !this.isEOF() && eR(this.char());) this.bump();
        }
        peek() {
          if (this.isEOF()) return null;
          const e = this.char(),
            t = this.offset();
          return this.message.charCodeAt(t + (e >= 65536 ? 2 : 1)) ?? null;
        }
      }, a(sd, "_isAlpha"), a(QT, "_isAlphaOrSlash"), a(JT, "_isPotentialElementNameChar"), a(eR, "_isWhiteSpace"), a(md, "pruneLocation"), a(tR, "parse");
    }
  });
function uR(e) {
  return e.length < 2 ? e : e.reduce((t, r) => {
    const o = t[t.length - 1];
    return !o || o.type !== 0 || r.type !== 0 ? t.push(r) : o.value += r.value, t;
  }, []);
}
function dR(e) {
  return typeof e == "function";
}
function ym(e, t, r, o, n, i, c) {
  if (e.length === 1 && hg(e[0])) return [{
    type: 0,
    value: e[0].value
  }];
  const s = [];
  for (const m of e) {
    if (hg(m)) {
      s.push({
        type: 0,
        value: m.value
      });
      continue;
    }
    if ($T(m)) {
      typeof i == "number" && s.push({
        type: 0,
        value: r.getNumberFormat(t).format(i)
      });
      continue;
    }
    const {
      value: l
    } = m;
    if (!(n && l in n)) throw new gR(l, c);
    let u = n[l];
    if (WT(m)) {
      (!u || typeof u == "string" || typeof u == "number" || typeof u == "bigint") && (u = typeof u == "string" || typeof u == "number" || typeof u == "bigint" ? String(u) : ""), s.push({
        type: typeof u == "string" ? 0 : 1,
        value: u
      });
      continue;
    }
    if (gg(m)) {
      const d = typeof m.style == "string" ? o.date[m.style] : cd(m.style) ? m.style.parsedOptions : void 0;
      s.push({
        type: 0,
        value: r.getDateTimeFormat(t, d).format(u)
      });
      continue;
    }
    if (vg(m)) {
      const d = typeof m.style == "string" ? o.time[m.style] : cd(m.style) ? m.style.parsedOptions : o.time.medium;
      s.push({
        type: 0,
        value: r.getDateTimeFormat(t, d).format(u)
      });
      continue;
    }
    if (xg(m)) {
      const d = typeof m.style == "string" ? o.number[m.style] : Sg(m.style) ? m.style.parsedOptions : void 0;
      if (d && d.scale) {
        const p = d.scale || 1;
        if (typeof u == "bigint") {
          if (!Number.isInteger(p)) throw new TypeError(`Cannot apply fractional scale ${p} to bigint value. Scale must be an integer when formatting bigint.`);
          u = u * BigInt(p);
        } else u = u * p;
      }
      s.push({
        type: 0,
        value: r.getNumberFormat(t, d).format(u)
      });
      continue;
    }
    if (yg(m)) {
      const {
          children: d,
          value: p
        } = m,
        h = n[p];
      if (!dR(h)) throw new xR(p, "function", c);
      let f = h(ym(d, t, r, o, n, i).map(g => g.value));
      Array.isArray(f) || (f = [f]), s.push(...f.map(g => ({
        type: typeof g == "string" ? 0 : 1,
        value: g
      })));
    }
    if (bg(m)) {
      const d = u,
        p = (Object.prototype.hasOwnProperty.call(m.options, d) ? m.options[d] : void 0) || m.options.other;
      if (!p) throw new Ig(m.value, u, Object.keys(m.options), c);
      s.push(...ym(p.value, t, r, o, n));
      continue;
    }
    if (wg(m)) {
      const d = `=${u}`;
      let p = Object.prototype.hasOwnProperty.call(m.options, d) ? m.options[d] : void 0;
      if (!p) {
        if (!Intl.PluralRules) throw new Sm(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, "MISSING_INTL_API", c);
        const f = typeof u == "bigint" ? Number(u) : u,
          g = r.getPluralRules(t, {
            type: m.pluralType
          }).select(f - (m.offset || 0));
        p = (Object.prototype.hasOwnProperty.call(m.options, g) ? m.options[g] : void 0) || m.options.other;
      }
      if (!p) throw new Ig(m.value, u, Object.keys(m.options), c);
      const h = typeof u == "bigint" ? Number(u) : u;
      s.push(...ym(p.value, t, r, o, n, h - (m.offset || 0)));
      continue;
    }
  }
  return uR(s);
}
function pR(e, t) {
  return t ? {
    ...e,
    ...t,
    ...Object.keys(e).reduce((r, o) => (r[o] = {
      ...e[o],
      ...t[o]
    }, r), {})
  } : e;
}
function fR(e, t) {
  return t ? Object.keys(e).reduce((r, o) => (r[o] = pR(e[o], t[o]), r), {
    ...e
  }) : e;
}
function ld(e) {
  return {
    create() {
      return {
        get(t) {
          return e[t];
        },
        set(t, r) {
          e[t] = r;
        }
      };
    }
  };
}
function hR(e = {
  number: {},
  dateTime: {},
  pluralRules: {}
}) {
  return {
    getNumberFormat: nd((...t) => new Intl.NumberFormat(...t), {
      cache: ld(e.number),
      strategy: id.variadic
    }),
    getDateTimeFormat: nd((...t) => new Intl.DateTimeFormat(...t), {
      cache: ld(e.dateTime),
      strategy: id.variadic
    }),
    getPluralRules: nd((...t) => new Intl.PluralRules(...t), {
      cache: ld(e.pluralRules),
      strategy: id.variadic
    })
  };
}