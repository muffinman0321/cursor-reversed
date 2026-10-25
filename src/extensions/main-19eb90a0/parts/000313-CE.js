class CE {
        constructor(e) {
          this.decoder = new TextDecoder("utf-8"), this.bufferOffset = 0, this.string = "", this.byteLength = 0, this.buffer = new Uint8Array(e);
        }
        appendChar(e) {
          this.bufferOffset >= this.buffer.length && this.flushStringBuffer(), this.buffer[this.bufferOffset++] = e, this.byteLength += 1;
        }
        appendBuf(e, t = 0, r = e.length) {
          const n = r - t;
          this.bufferOffset + n > this.buffer.length && this.flushStringBuffer(), this.buffer.set(e.subarray(t, r), this.bufferOffset), this.bufferOffset += n, this.byteLength += n;
        }
        flushStringBuffer() {
          this.string += this.decoder.decode(this.buffer.subarray(0, this.bufferOffset)), this.bufferOffset = 0;
        }
        reset() {
          this.string = "", this.bufferOffset = 0, this.byteLength = 0;
        }
        toString() {
          return this.flushStringBuffer(), this.string;
        }
      }
      var TE;
      !function (e) {
        e[e.LEFT_BRACE = 0] = "LEFT_BRACE", e[e.RIGHT_BRACE = 1] = "RIGHT_BRACE", e[e.LEFT_BRACKET = 2] = "LEFT_BRACKET", e[e.RIGHT_BRACKET = 3] = "RIGHT_BRACKET", e[e.COLON = 4] = "COLON", e[e.COMMA = 5] = "COMMA", e[e.TRUE = 6] = "TRUE", e[e.FALSE = 7] = "FALSE", e[e.NULL = 8] = "NULL", e[e.STRING = 9] = "STRING", e[e.NUMBER = 10] = "NUMBER", e[e.SEPARATOR = 11] = "SEPARATOR";
      }(TE || (TE = {}));
      const PE = TE;
      var AE;
      function JE(e) {
        return ["START", "ENDED", "ERROR", "TRUE1", "TRUE2", "TRUE3", "FALSE1", "FALSE2", "FALSE3", "FALSE4", "NULL1", "NULL2", "NULL3", "STRING_DEFAULT", "STRING_AFTER_BACKSLASH", "STRING_UNICODE_DIGIT_1", "STRING_UNICODE_DIGIT_2", "STRING_UNICODE_DIGIT_3", "STRING_UNICODE_DIGIT_4", "STRING_INCOMPLETE_CHAR", "NUMBER_AFTER_INITIAL_MINUS", "NUMBER_AFTER_INITIAL_ZERO", "NUMBER_AFTER_INITIAL_NON_ZERO", "NUMBER_AFTER_FULL_STOP", "NUMBER_AFTER_DECIMAL", "NUMBER_AFTER_E", "NUMBER_AFTER_E_AND_SIGN", "NUMBER_AFTER_E_AND_DIGIT", "SEPARATOR", "BOM_OR_START", "BOM"][e];
      }
      !function (e) {
        e[e.START = 0] = "START", e[e.ENDED = 1] = "ENDED", e[e.ERROR = 2] = "ERROR", e[e.TRUE1 = 3] = "TRUE1", e[e.TRUE2 = 4] = "TRUE2", e[e.TRUE3 = 5] = "TRUE3", e[e.FALSE1 = 6] = "FALSE1", e[e.FALSE2 = 7] = "FALSE2", e[e.FALSE3 = 8] = "FALSE3", e[e.FALSE4 = 9] = "FALSE4", e[e.NULL1 = 10] = "NULL1", e[e.NULL2 = 11] = "NULL2", e[e.NULL3 = 12] = "NULL3", e[e.STRING_DEFAULT = 13] = "STRING_DEFAULT", e[e.STRING_AFTER_BACKSLASH = 14] = "STRING_AFTER_BACKSLASH", e[e.STRING_UNICODE_DIGIT_1 = 15] = "STRING_UNICODE_DIGIT_1", e[e.STRING_UNICODE_DIGIT_2 = 16] = "STRING_UNICODE_DIGIT_2", e[e.STRING_UNICODE_DIGIT_3 = 17] = "STRING_UNICODE_DIGIT_3", e[e.STRING_UNICODE_DIGIT_4 = 18] = "STRING_UNICODE_DIGIT_4", e[e.STRING_INCOMPLETE_CHAR = 19] = "STRING_INCOMPLETE_CHAR", e[e.NUMBER_AFTER_INITIAL_MINUS = 20] = "NUMBER_AFTER_INITIAL_MINUS", e[e.NUMBER_AFTER_INITIAL_ZERO = 21] = "NUMBER_AFTER_INITIAL_ZERO", e[e.NUMBER_AFTER_INITIAL_NON_ZERO = 22] = "NUMBER_AFTER_INITIAL_NON_ZERO", e[e.NUMBER_AFTER_FULL_STOP = 23] = "NUMBER_AFTER_FULL_STOP", e[e.NUMBER_AFTER_DECIMAL = 24] = "NUMBER_AFTER_DECIMAL", e[e.NUMBER_AFTER_E = 25] = "NUMBER_AFTER_E", e[e.NUMBER_AFTER_E_AND_SIGN = 26] = "NUMBER_AFTER_E_AND_SIGN", e[e.NUMBER_AFTER_E_AND_DIGIT = 27] = "NUMBER_AFTER_E_AND_DIGIT", e[e.SEPARATOR = 28] = "SEPARATOR", e[e.BOM_OR_START = 29] = "BOM_OR_START", e[e.BOM = 30] = "BOM";
      }(AE || (AE = {}));
      const RE = {
        stringBufferSize: 0,
        numberBufferSize: 0,
        separator: void 0,
        emitPartialTokens: !1
      };
      class BE extends Error {
        constructor(e) {
          super(e), Object.setPrototypeOf(this, BE.prototype);
        }
      }
      class ME {
        constructor(e) {
          this.state = AE.BOM_OR_START, this.bomIndex = 0, this.separatorIndex = 0, this.bytes_remaining = 0, this.bytes_in_sequence = 0, this.char_split_buffer = new Uint8Array(4), this.encoder = new TextEncoder(), this.offset = -1, e = Object.assign(Object.assign({}, RE), e), this.emitPartialTokens = !0 === e.emitPartialTokens, this.bufferedString = e.stringBufferSize && e.stringBufferSize > 4 ? new CE(e.stringBufferSize) : new EE(), this.bufferedNumber = e.numberBufferSize && e.numberBufferSize > 0 ? new CE(e.numberBufferSize) : new EE(), this.separator = e.separator, this.separatorBytes = e.separator ? this.encoder.encode(e.separator) : void 0;
        }
        get isEnded() {
          return this.state === AE.ENDED;
        }
        write(e) {
          try {
            let t;
            if (e instanceof Uint8Array) t = e;else if ("string" == typeof e) t = this.encoder.encode(e);else if (Array.isArray(e)) t = Uint8Array.from(e);else {
              if (!ArrayBuffer.isView(e)) throw new TypeError("Unexpected type. The `write` function only accepts Arrays, TypedArrays and Strings.");
              t = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
            }
            for (let r = 0; r < t.length; r += 1) {
              const n = t[r];
              switch (this.state) {
                case AE.BOM_OR_START:
                  if (e instanceof Uint8Array && 239 === n) {
                    this.bom = [239, 187, 191], this.bomIndex += 1, this.state = AE.BOM;
                    continue;
                  }
                  if (e instanceof Uint16Array) {
                    if (254 === n) {
                      this.bom = [254, 255], this.bomIndex += 1, this.state = AE.BOM;
                      continue;
                    }
                    if (255 === n) {
                      this.bom = [255, 254], this.bomIndex += 1, this.state = AE.BOM;
                      continue;
                    }
                  }
                  if (e instanceof Uint32Array) {
                    if (0 === n) {
                      this.bom = [0, 0, 254, 255], this.bomIndex += 1, this.state = AE.BOM;
                      continue;
                    }
                    if (255 === n) {
                      this.bom = [255, 254, 0, 0], this.bomIndex += 1, this.state = AE.BOM;
                      continue;
                    }
                  }
                case AE.START:
                  if (this.offset += 1, this.separatorBytes && n === this.separatorBytes[0]) {
                    if (1 === this.separatorBytes.length) {
                      this.state = AE.START, this.onToken({
                        token: PE.SEPARATOR,
                        value: this.separator,
                        offset: this.offset + this.separatorBytes.length - 1
                      });
                      continue;
                    }
                    this.state = AE.SEPARATOR;
                    continue;
                  }
                  if (n === IE.SPACE || n === IE.NEWLINE || n === IE.CARRIAGE_RETURN || n === IE.TAB) continue;
                  if (n === IE.LEFT_CURLY_BRACKET) {
                    this.onToken({
                      token: PE.LEFT_BRACE,
                      value: "{",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.RIGHT_CURLY_BRACKET) {
                    this.onToken({
                      token: PE.RIGHT_BRACE,
                      value: "}",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.LEFT_SQUARE_BRACKET) {
                    this.onToken({
                      token: PE.LEFT_BRACKET,
                      value: "[",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.RIGHT_SQUARE_BRACKET) {
                    this.onToken({
                      token: PE.RIGHT_BRACKET,
                      value: "]",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.COLON) {
                    this.onToken({
                      token: PE.COLON,
                      value: ":",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.COMMA) {
                    this.onToken({
                      token: PE.COMMA,
                      value: ",",
                      offset: this.offset
                    });
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_T) {
                    this.state = AE.TRUE1;
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_F) {
                    this.state = AE.FALSE1;
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_N) {
                    this.state = AE.NULL1;
                    continue;
                  }
                  if (n === IE.QUOTATION_MARK) {
                    this.bufferedString.reset(), this.state = AE.STRING_DEFAULT;
                    continue;
                  }
                  if (n >= IE.DIGIT_ONE && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.reset(), this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_INITIAL_NON_ZERO;
                    continue;
                  }
                  if (n === IE.DIGIT_ZERO) {
                    this.bufferedNumber.reset(), this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_INITIAL_ZERO;
                    continue;
                  }
                  if (n === IE.HYPHEN_MINUS) {
                    this.bufferedNumber.reset(), this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_INITIAL_MINUS;
                    continue;
                  }
                  break;
                case AE.STRING_DEFAULT:
                  if (n === IE.QUOTATION_MARK) {
                    const e = this.bufferedString.toString();
                    this.state = AE.START, this.onToken({
                      token: PE.STRING,
                      value: e,
                      offset: this.offset
                    }), this.offset += this.bufferedString.byteLength + 1;
                    continue;
                  }
                  if (n === IE.REVERSE_SOLIDUS) {
                    this.state = AE.STRING_AFTER_BACKSLASH;
                    continue;
                  }
                  if (n >= 128) {
                    if (this.bytes_in_sequence = n >= 194 && n <= 223 ? 2 : n <= 239 ? 3 : 4, this.bytes_in_sequence <= t.length - r) {
                      this.bufferedString.appendBuf(t, r, r + this.bytes_in_sequence), r += this.bytes_in_sequence - 1;
                      continue;
                    }
                    this.bytes_remaining = r + this.bytes_in_sequence - t.length, this.char_split_buffer.set(t.subarray(r)), r = t.length - 1, this.state = AE.STRING_INCOMPLETE_CHAR;
                    continue;
                  }
                  if (n >= IE.SPACE) {
                    this.bufferedString.appendChar(n);
                    continue;
                  }
                  break;
                case AE.STRING_INCOMPLETE_CHAR:
                  this.char_split_buffer.set(t.subarray(r, r + this.bytes_remaining), this.bytes_in_sequence - this.bytes_remaining), this.bufferedString.appendBuf(this.char_split_buffer, 0, this.bytes_in_sequence), r = this.bytes_remaining - 1, this.state = AE.STRING_DEFAULT;
                  continue;
                case AE.STRING_AFTER_BACKSLASH:
                  const s = xE[n];
                  if (s) {
                    this.bufferedString.appendChar(s), this.state = AE.STRING_DEFAULT;
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_U) {
                    this.unicode = "", this.state = AE.STRING_UNICODE_DIGIT_1;
                    continue;
                  }
                  break;
                case AE.STRING_UNICODE_DIGIT_1:
                case AE.STRING_UNICODE_DIGIT_2:
                case AE.STRING_UNICODE_DIGIT_3:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE || n >= IE.LATIN_CAPITAL_LETTER_A && n <= IE.LATIN_CAPITAL_LETTER_F || n >= IE.LATIN_SMALL_LETTER_A && n <= IE.LATIN_SMALL_LETTER_F) {
                    this.unicode += String.fromCharCode(n), this.state += 1;
                    continue;
                  }
                  break;
                case AE.STRING_UNICODE_DIGIT_4:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE || n >= IE.LATIN_CAPITAL_LETTER_A && n <= IE.LATIN_CAPITAL_LETTER_F || n >= IE.LATIN_SMALL_LETTER_A && n <= IE.LATIN_SMALL_LETTER_F) {
                    const e = parseInt(this.unicode + String.fromCharCode(n), 16);
                    void 0 === this.highSurrogate ? e >= 55296 && e <= 56319 ? this.highSurrogate = e : this.bufferedString.appendBuf(this.encoder.encode(String.fromCharCode(e))) : (e >= 56320 && e <= 57343 ? this.bufferedString.appendBuf(this.encoder.encode(String.fromCharCode(this.highSurrogate, e))) : this.bufferedString.appendBuf(this.encoder.encode(String.fromCharCode(this.highSurrogate))), this.highSurrogate = void 0), this.state = AE.STRING_DEFAULT;
                    continue;
                  }
                  break;
                case AE.NUMBER_AFTER_INITIAL_MINUS:
                  if (n === IE.DIGIT_ZERO) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_INITIAL_ZERO;
                    continue;
                  }
                  if (n >= IE.DIGIT_ONE && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_INITIAL_NON_ZERO;
                    continue;
                  }
                  break;
                case AE.NUMBER_AFTER_INITIAL_ZERO:
                  if (n === IE.FULL_STOP) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_FULL_STOP;
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_E || n === IE.LATIN_CAPITAL_LETTER_E) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_E;
                    continue;
                  }
                  r -= 1, this.state = AE.START, this.emitNumber();
                  continue;
                case AE.NUMBER_AFTER_INITIAL_NON_ZERO:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n);
                    continue;
                  }
                  if (n === IE.FULL_STOP) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_FULL_STOP;
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_E || n === IE.LATIN_CAPITAL_LETTER_E) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_E;
                    continue;
                  }
                  r -= 1, this.state = AE.START, this.emitNumber();
                  continue;
                case AE.NUMBER_AFTER_FULL_STOP:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_DECIMAL;
                    continue;
                  }
                  break;
                case AE.NUMBER_AFTER_DECIMAL:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n);
                    continue;
                  }
                  if (n === IE.LATIN_SMALL_LETTER_E || n === IE.LATIN_CAPITAL_LETTER_E) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_E;
                    continue;
                  }
                  r -= 1, this.state = AE.START, this.emitNumber();
                  continue;
                case AE.NUMBER_AFTER_E:
                  if (n === IE.PLUS_SIGN || n === IE.HYPHEN_MINUS) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_E_AND_SIGN;
                    continue;
                  }
                case AE.NUMBER_AFTER_E_AND_SIGN:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n), this.state = AE.NUMBER_AFTER_E_AND_DIGIT;
                    continue;
                  }
                  break;
                case AE.NUMBER_AFTER_E_AND_DIGIT:
                  if (n >= IE.DIGIT_ZERO && n <= IE.DIGIT_NINE) {
                    this.bufferedNumber.appendChar(n);
                    continue;
                  }
                  r -= 1, this.state = AE.START, this.emitNumber();
                  continue;
                case AE.TRUE1:
                  if (n === IE.LATIN_SMALL_LETTER_R) {
                    this.state = AE.TRUE2;
                    continue;
                  }
                  break;
                case AE.TRUE2:
                  if (n === IE.LATIN_SMALL_LETTER_U) {
                    this.state = AE.TRUE3;
                    continue;
                  }
                  break;
                case AE.TRUE3:
                  if (n === IE.LATIN_SMALL_LETTER_E) {
                    this.state = AE.START, this.onToken({
                      token: PE.TRUE,
                      value: !0,
                      offset: this.offset
                    }), this.offset += 3;
                    continue;
                  }
                  break;
                case AE.FALSE1:
                  if (n === IE.LATIN_SMALL_LETTER_A) {
                    this.state = AE.FALSE2;
                    continue;
                  }
                  break;
                case AE.FALSE2:
                  if (n === IE.LATIN_SMALL_LETTER_L) {
                    this.state = AE.FALSE3;
                    continue;
                  }
                  break;
                case AE.FALSE3:
                  if (n === IE.LATIN_SMALL_LETTER_S) {
                    this.state = AE.FALSE4;
                    continue;
                  }
                  break;
                case AE.FALSE4:
                  if (n === IE.LATIN_SMALL_LETTER_E) {
                    this.state = AE.START, this.onToken({
                      token: PE.FALSE,
                      value: !1,
                      offset: this.offset
                    }), this.offset += 4;
                    continue;
                  }
                  break;
                case AE.NULL1:
                  if (n === IE.LATIN_SMALL_LETTER_U) {
                    this.state = AE.NULL2;
                    continue;
                  }
                  break;
                case AE.NULL2:
                  if (n === IE.LATIN_SMALL_LETTER_L) {
                    this.state = AE.NULL3;
                    continue;
                  }
                  break;
                case AE.NULL3:
                  if (n === IE.LATIN_SMALL_LETTER_L) {
                    this.state = AE.START, this.onToken({
                      token: PE.NULL,
                      value: null,
                      offset: this.offset
                    }), this.offset += 3;
                    continue;
                  }
                  break;
                case AE.SEPARATOR:
                  if (this.separatorIndex += 1, !this.separatorBytes || n !== this.separatorBytes[this.separatorIndex]) break;
                  this.separatorIndex === this.separatorBytes.length - 1 && (this.state = AE.START, this.onToken({
                    token: PE.SEPARATOR,
                    value: this.separator,
                    offset: this.offset + this.separatorIndex
                  }), this.separatorIndex = 0);
                  continue;
                case AE.BOM:
                  if (n === this.bom[this.bomIndex]) {
                    if (this.bomIndex === this.bom.length - 1) {
                      this.state = AE.START, this.bom = void 0, this.bomIndex = 0;
                      continue;
                    }
                    this.bomIndex += 1;
                    continue;
                  }
                  break;
                case AE.ENDED:
                  if (n === IE.SPACE || n === IE.NEWLINE || n === IE.CARRIAGE_RETURN || n === IE.TAB) continue;
              }
              throw new BE(`Unexpected "${String.fromCharCode(n)}" at position "${r}" in state ${JE(this.state)}`);
            }
            if (this.emitPartialTokens) switch (this.state) {
              case AE.TRUE1:
              case AE.TRUE2:
              case AE.TRUE3:
                this.onToken({
                  token: PE.TRUE,
                  value: !0,
                  offset: this.offset,
                  partial: !0
                });
                break;
              case AE.FALSE1:
              case AE.FALSE2:
              case AE.FALSE3:
              case AE.FALSE4:
                this.onToken({
                  token: PE.FALSE,
                  value: !1,
                  offset: this.offset,
                  partial: !0
                });
                break;
              case AE.NULL1:
              case AE.NULL2:
              case AE.NULL3:
                this.onToken({
                  token: PE.NULL,
                  value: null,
                  offset: this.offset,
                  partial: !0
                });
                break;
              case AE.STRING_DEFAULT:
                {
                  const e = this.bufferedString.toString();
                  this.onToken({
                    token: PE.STRING,
                    value: e,
                    offset: this.offset,
                    partial: !0
                  });
                  break;
                }
              case AE.NUMBER_AFTER_INITIAL_ZERO:
              case AE.NUMBER_AFTER_INITIAL_NON_ZERO:
              case AE.NUMBER_AFTER_DECIMAL:
              case AE.NUMBER_AFTER_E_AND_DIGIT:
                try {
                  this.onToken({
                    token: PE.NUMBER,
                    value: this.parseNumber(this.bufferedNumber.toString()),
                    offset: this.offset,
                    partial: !0
                  });
                } catch (e) {}
            }
          } catch (e) {
            this.error(e);
          }
        }
        emitNumber() {
          this.onToken({
            token: PE.NUMBER,
            value: this.parseNumber(this.bufferedNumber.toString()),
            offset: this.offset
          }), this.offset += this.bufferedNumber.byteLength - 1;
        }
        parseNumber(e) {
          return Number(e);
        }
        error(e) {
          this.state !== AE.ENDED && (this.state = AE.ERROR), this.onError(e);
        }
        end() {
          switch (this.state) {
            case AE.NUMBER_AFTER_INITIAL_ZERO:
            case AE.NUMBER_AFTER_INITIAL_NON_ZERO:
            case AE.NUMBER_AFTER_DECIMAL:
            case AE.NUMBER_AFTER_E_AND_DIGIT:
              this.state = AE.ENDED, this.emitNumber(), this.onEnd();
              break;
            case AE.BOM_OR_START:
            case AE.START:
            case AE.ERROR:
            case AE.SEPARATOR:
              this.state = AE.ENDED, this.onEnd();
              break;
            default:
              this.error(new BE(`Tokenizer ended in the middle of a token (state: ${JE(this.state)}). Either not all the data was received or the data was invalid.`));
          }
        }
        onToken(e) {
          throw new BE('Can\'t emit tokens before the "onToken" callback has been set up.');
        }
        onError(e) {
          throw e;
        }
        onEnd() {}
      }
      var qE, OE;
      function DE(e) {
        return ["VALUE", "KEY", "COLON", "COMMA", "ENDED", "ERROR", "SEPARATOR"][e];
      }
      !function (e) {
        e[e.OBJECT = 0] = "OBJECT", e[e.ARRAY = 1] = "ARRAY";
      }(qE || (qE = {})), function (e) {
        e[e.VALUE = 0] = "VALUE", e[e.KEY = 1] = "KEY", e[e.COLON = 2] = "COLON", e[e.COMMA = 3] = "COMMA", e[e.ENDED = 4] = "ENDED", e[e.ERROR = 5] = "ERROR", e[e.SEPARATOR = 6] = "SEPARATOR";
      }(OE || (OE = {}));
      const NE = {
        paths: void 0,
        keepStack: !0,
        separator: void 0,
        emitPartialValues: !1
      };
      class UE extends Error {
        constructor(e) {
          super(e), Object.setPrototypeOf(this, UE.prototype);
        }
      }
      class FE {
        constructor(e) {
          this.state = OE.VALUE, this.mode = void 0, this.key = void 0, this.value = void 0, this.stack = [], (e = Object.assign(Object.assign({}, NE), e)).paths && (this.paths = e.paths.map(e => {
            if (void 0 === e || "$*" === e) return;
            if (!e.startsWith("$")) throw new UE(`Invalid selector "${e}". Should start with "$".`);
            const t = e.split(".").slice(1);
            if (t.includes("")) throw new UE(`Invalid selector "${e}". ".." syntax not supported.`);
            return t;
          })), this.keepStack = e.keepStack || !1, this.separator = e.separator, e.emitPartialValues || (this.emitPartial = () => {});
        }
        shouldEmit() {
          return !this.paths || this.paths.some(e => {
            var t;
            if (void 0 === e) return !0;
            if (e.length !== this.stack.length) return !1;
            for (let t = 0; t < e.length - 1; t++) {
              const r = e[t],
                n = this.stack[t + 1].key;
              if ("*" !== r && r !== n) return !1;
            }
            const r = e[e.length - 1];
            return "*" === r || r === (null === (t = this.key) || void 0 === t ? void 0 : t.toString());
          });
        }
        push() {
          this.stack.push({
            key: this.key,
            value: this.value,
            mode: this.mode,
            emit: this.shouldEmit()
          });
        }
        pop() {
          const e = this.value;
          let t;
          ({
            key: this.key,
            value: this.value,
            mode: this.mode,
            emit: t
          } = this.stack.pop()), this.state = void 0 !== this.mode ? OE.COMMA : OE.VALUE, this.emit(e, t);
        }
        emit(e, t) {
          !this.keepStack && this.value && this.stack.every(e => !e.emit) && delete this.value[this.key], t && this.onValue({
            value: e,
            key: this.key,
            parent: this.value,
            stack: this.stack
          }), 0 === this.stack.length && (this.separator ? this.state = OE.SEPARATOR : void 0 === this.separator && this.end());
        }
        emitPartial(e) {
          this.shouldEmit() && (this.state !== OE.KEY ? this.onValue({
            value: e,
            key: this.key,
            parent: this.value,
            stack: this.stack,
            partial: !0
          }) : this.onValue({
            value: void 0,
            key: e,
            parent: this.value,
            stack: this.stack,
            partial: !0
          }));
        }
        get isEnded() {
          return this.state === OE.ENDED;
        }
        write({
          token: e,
          value: t,
          partial: r
        }) {
          try {
            if (r) return void this.emitPartial(t);
            if (this.state === OE.VALUE) {
              if (e === PE.STRING || e === PE.NUMBER || e === PE.TRUE || e === PE.FALSE || e === PE.NULL) return this.mode === qE.OBJECT ? (this.value[this.key] = t, this.state = OE.COMMA) : this.mode === qE.ARRAY && (this.value.push(t), this.state = OE.COMMA), void this.emit(t, this.shouldEmit());
              if (e === PE.LEFT_BRACE) {
                if (this.push(), this.mode === qE.OBJECT) this.value = this.value[this.key] = {};else if (this.mode === qE.ARRAY) {
                  const e = {};
                  this.value.push(e), this.value = e;
                } else this.value = {};
                return this.mode = qE.OBJECT, this.state = OE.KEY, this.key = void 0, void this.emitPartial();
              }
              if (e === PE.LEFT_BRACKET) {
                if (this.push(), this.mode === qE.OBJECT) this.value = this.value[this.key] = [];else if (this.mode === qE.ARRAY) {
                  const e = [];
                  this.value.push(e), this.value = e;
                } else this.value = [];
                return this.mode = qE.ARRAY, this.state = OE.VALUE, this.key = 0, void this.emitPartial();
              }
              if (this.mode === qE.ARRAY && e === PE.RIGHT_BRACKET && 0 === this.value.length) return void this.pop();
            }
            if (this.state === OE.KEY) {
              if (e === PE.STRING) return this.key = t, this.state = OE.COLON, void this.emitPartial();
              if (e === PE.RIGHT_BRACE && 0 === Object.keys(this.value).length) return void this.pop();
            }
            if (this.state === OE.COLON && e === PE.COLON) return void (this.state = OE.VALUE);
            if (this.state === OE.COMMA) {
              if (e === PE.COMMA) {
                if (this.mode === qE.ARRAY) return this.state = OE.VALUE, void (this.key += 1);
                if (this.mode === qE.OBJECT) return void (this.state = OE.KEY);
              }
              if (e === PE.RIGHT_BRACE && this.mode === qE.OBJECT || e === PE.RIGHT_BRACKET && this.mode === qE.ARRAY) return void this.pop();
            }
            if (this.state === OE.SEPARATOR && e === PE.SEPARATOR && t === this.separator) return void (this.state = OE.VALUE);
            if (e === PE.SEPARATOR && this.state !== OE.SEPARATOR && Array.from(t).map(e => e.charCodeAt(0)).every(e => e === IE.SPACE || e === IE.NEWLINE || e === IE.CARRIAGE_RETURN || e === IE.TAB)) return;
            throw new UE(`Unexpected ${PE[e]} (${JSON.stringify(t)}) in state ${DE(this.state)}`);
          } catch (e) {
            this.error(e);
          }
        }
        error(e) {
          this.state !== OE.ENDED && (this.state = OE.ERROR), this.onError(e);
        }
        end() {
          this.state !== OE.VALUE && this.state !== OE.SEPARATOR || this.stack.length > 0 ? this.error(new Error(`Parser ended in mid-parsing (state: ${DE(this.state)}). Either not all the data was received or the data was invalid.`)) : (this.state = OE.ENDED, this.onEnd());
        }
        onValue(e) {
          throw new UE('Can\'t emit data before the "onValue" callback has been set up.');
        }
        onError(e) {
          throw e;
        }
        onEnd() {}
      }
      class $E {
        constructor(e = {}) {
          this.tokenizer = new ME(e), this.tokenParser = new FE(e), this.tokenizer.onToken = this.tokenParser.write.bind(this.tokenParser), this.tokenizer.onEnd = () => {
            this.tokenParser.isEnded || this.tokenParser.end();
          }, this.tokenParser.onError = this.tokenizer.error.bind(this.tokenizer), this.tokenParser.onEnd = () => {
            this.tokenizer.isEnded || this.tokenizer.end();
          };
        }
        get isEnded() {
          return this.tokenizer.isEnded && this.tokenParser.isEnded;
        }
        write(e) {
          this.tokenizer.write(e);
        }
        end() {
          this.tokenizer.end();
        }
        set onToken(e) {
          this.tokenizer.onToken = t => {
            e(t), this.tokenParser.write(t);
          };
        }
        set onValue(e) {
          this.tokenParser.onValue = e;
        }
        set onError(e) {
          this.tokenizer.onError = e;
        }
        set onEnd(e) {
          this.tokenParser.onEnd = () => {
            this.tokenizer.isEnded || this.tokenizer.end(), e.call(this.tokenParser);
          };
        }
      }
      const LE = U({
        name: "enum_casing"
      });
      function jE(e) {
        let t = 0,
          r = !1;
        const n = () => {
          e(), t = Date.now(), r = !1;
        };
        return {
          emit: () => {
            Date.now() - t >= 500 ? n() : r = !0;
          },
          emitNow: n,
          flush: () => {
            r && n();
          }
        };
      }
      const GE = (zE = nt.k5(["pending", "in_progress", "completed", "cancelled"]), nt.vk(e => function (e, t) {
        if ("string" != typeof e || t.includes(e)) return e;
        const r = e.toLowerCase(),
          n = t.filter(e => e.toLowerCase() === r);
        return 1 === n.length ? G(LE.applied(n[0])).value : e;
      }(e, zE.options), zE));
      var zE;
      const HE = nt.Ik({
        id: nt.Yj(),
        content: nt.Yj().optional(),
        status: GE
      });
      function WE(e) {
        switch (e) {
          case "pending":
            return is.Vj.PENDING;
          case "in_progress":
            return is.Vj.IN_PROGRESS;
          case "completed":
            return is.Vj.COMPLETED;
          case "cancelled":
            return is.Vj.CANCELLED;
          default:
            return is.Vj.UNSPECIFIED;
        }
      }
      function KE(e) {
        switch (e) {
          case is.Vj.PENDING:
            return "pending";
          case is.Vj.IN_PROGRESS:
            return "in_progress";
          case is.Vj.COMPLETED:
            return "completed";
          case is.Vj.CANCELLED:
            return "cancelled";
          default:
            return "unspecified";
        }
      }
      function VE(e) {
        const t = e.map((e, t) => ({
          todo: e,
          index: t
        })).filter(({
          todo: e
        }) => function (e) {
          return e.status === is.Vj.COMPLETED || e.status === is.Vj.CANCELLED;
        }(e));
        if (t.length <= 50) return e;
        const r = [...t].sort((e, t) => {
            const r = e.todo.updatedAt || e.todo.createdAt || BigInt(0),
              n = t.todo.updatedAt || t.todo.createdAt || BigInt(0);
            return r !== n ? r > n ? -1 : 1 : t.index - e.index;
          }),
          n = new Set(r.slice(50).map(({
            index: e
          }) => e));
        return e.filter((e, t) => !n.has(t));
      }
      function YE(e, t) {
        return new is.kW({
          id: e.id,
          content: e.content || t?.content || "",
          status: WE(e.status),
          createdAt: t?.createdAt || BigInt(Date.now()),
          updatedAt: BigInt(Date.now())
        });
      }
      function ZE(e) {
        return new ts.Dm_({
          tool: {
            case: "updateTodosToolCall",
            value: e
          }
        });
      }
      var QE = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        XE = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });