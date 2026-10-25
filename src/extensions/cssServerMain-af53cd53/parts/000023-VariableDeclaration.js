var v1,
  F1,
  C1 = Z(() => {
    "use strict";

    (function () {
      "use strict";

      var t = [,, (function (r) {
          function s(l) {
            this.__parent = l, this.__character_count = 0, this.__indent_count = -1, this.__alignment_count = 0, this.__wrap_point_index = 0, this.__wrap_point_character_count = 0, this.__wrap_point_indent_count = -1, this.__wrap_point_alignment_count = 0, this.__items = [];
          }
          s.prototype.clone_empty = function () {
            var l = new s(this.__parent);
            return l.set_indent(this.__indent_count, this.__alignment_count), l;
          }, s.prototype.item = function (l) {
            return l < 0 ? this.__items[this.__items.length + l] : this.__items[l];
          }, s.prototype.has_match = function (l) {
            for (var c = this.__items.length - 1; c >= 0; c--) if (this.__items[c].match(l)) return !0;
            return !1;
          }, s.prototype.set_indent = function (l, c) {
            this.is_empty() && (this.__indent_count = l || 0, this.__alignment_count = c || 0, this.__character_count = this.__parent.get_indent_size(this.__indent_count, this.__alignment_count));
          }, s.prototype._set_wrap_point = function () {
            this.__parent.wrap_line_length && (this.__wrap_point_index = this.__items.length, this.__wrap_point_character_count = this.__character_count, this.__wrap_point_indent_count = this.__parent.next_line.__indent_count, this.__wrap_point_alignment_count = this.__parent.next_line.__alignment_count);
          }, s.prototype._should_wrap = function () {
            return this.__wrap_point_index && this.__character_count > this.__parent.wrap_line_length && this.__wrap_point_character_count > this.__parent.next_line.__character_count;
          }, s.prototype._allow_wrap = function () {
            if (this._should_wrap()) {
              this.__parent.add_new_line();
              var l = this.__parent.current_line;
              return l.set_indent(this.__wrap_point_indent_count, this.__wrap_point_alignment_count), l.__items = this.__items.slice(this.__wrap_point_index), this.__items = this.__items.slice(0, this.__wrap_point_index), l.__character_count += this.__character_count - this.__wrap_point_character_count, this.__character_count = this.__wrap_point_character_count, l.__items[0] === " " && (l.__items.splice(0, 1), l.__character_count -= 1), !0;
            }
            return !1;
          }, s.prototype.is_empty = function () {
            return this.__items.length === 0;
          }, s.prototype.last = function () {
            return this.is_empty() ? null : this.__items[this.__items.length - 1];
          }, s.prototype.push = function (l) {
            this.__items.push(l);
            var c = l.lastIndexOf(`
`);
            c !== -1 ? this.__character_count = l.length - c : this.__character_count += l.length;
          }, s.prototype.pop = function () {
            var l = null;
            return this.is_empty() || (l = this.__items.pop(), this.__character_count -= l.length), l;
          }, s.prototype._remove_indent = function () {
            this.__indent_count > 0 && (this.__indent_count -= 1, this.__character_count -= this.__parent.indent_size);
          }, s.prototype._remove_wrap_indent = function () {
            this.__wrap_point_indent_count > 0 && (this.__wrap_point_indent_count -= 1);
          }, s.prototype.trim = function () {
            for (; this.last() === " ";) this.__items.pop(), this.__character_count -= 1;
          }, s.prototype.toString = function () {
            var l = "";
            return this.is_empty() ? this.__parent.indent_empty_lines && (l = this.__parent.get_indent_string(this.__indent_count)) : (l = this.__parent.get_indent_string(this.__indent_count, this.__alignment_count), l += this.__items.join("")), l;
          };
          function a(l, c) {
            this.__cache = [""], this.__indent_size = l.indent_size, this.__indent_string = l.indent_char, l.indent_with_tabs || (this.__indent_string = new Array(l.indent_size + 1).join(l.indent_char)), c = c || "", l.indent_level > 0 && (c = new Array(l.indent_level + 1).join(this.__indent_string)), this.__base_string = c, this.__base_string_length = c.length;
          }
          a.prototype.get_indent_size = function (l, c) {
            var h = this.__base_string_length;
            return c = c || 0, l < 0 && (h = 0), h += l * this.__indent_size, h += c, h;
          }, a.prototype.get_indent_string = function (l, c) {
            var h = this.__base_string;
            return c = c || 0, l < 0 && (l = 0, h = ""), c += l * this.__indent_size, this.__ensure_cache(c), h += this.__cache[c], h;
          }, a.prototype.__ensure_cache = function (l) {
            for (; l >= this.__cache.length;) this.__add_column();
          }, a.prototype.__add_column = function () {
            var l = this.__cache.length,
              c = 0,
              h = "";
            this.__indent_size && l >= this.__indent_size && (c = Math.floor(l / this.__indent_size), l -= c * this.__indent_size, h = new Array(c + 1).join(this.__indent_string)), l && (h += new Array(l + 1).join(" ")), this.__cache.push(h);
          };
          function o(l, c) {
            this.__indent_cache = new a(l, c), this.raw = !1, this._end_with_newline = l.end_with_newline, this.indent_size = l.indent_size, this.wrap_line_length = l.wrap_line_length, this.indent_empty_lines = l.indent_empty_lines, this.__lines = [], this.previous_line = null, this.current_line = null, this.next_line = new s(this), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1, this.__add_outputline();
          }
          o.prototype.__add_outputline = function () {
            this.previous_line = this.current_line, this.current_line = this.next_line.clone_empty(), this.__lines.push(this.current_line);
          }, o.prototype.get_line_number = function () {
            return this.__lines.length;
          }, o.prototype.get_indent_string = function (l, c) {
            return this.__indent_cache.get_indent_string(l, c);
          }, o.prototype.get_indent_size = function (l, c) {
            return this.__indent_cache.get_indent_size(l, c);
          }, o.prototype.is_empty = function () {
            return !this.previous_line && this.current_line.is_empty();
          }, o.prototype.add_new_line = function (l) {
            return this.is_empty() || !l && this.just_added_newline() ? !1 : (this.raw || this.__add_outputline(), !0);
          }, o.prototype.get_code = function (l) {
            this.trim(!0);
            var c = this.current_line.pop();
            c && (c[c.length - 1] === `
` && (c = c.replace(/\n+$/g, "")), this.current_line.push(c)), this._end_with_newline && this.__add_outputline();
            var h = this.__lines.join(`
`);
            return l !== `
` && (h = h.replace(/[\n]/g, l)), h;
          }, o.prototype.set_wrap_point = function () {
            this.current_line._set_wrap_point();
          }, o.prototype.set_indent = function (l, c) {
            return l = l || 0, c = c || 0, this.next_line.set_indent(l, c), this.__lines.length > 1 ? (this.current_line.set_indent(l, c), !0) : (this.current_line.set_indent(), !1);
          }, o.prototype.add_raw_token = function (l) {
            for (var c = 0; c < l.newlines; c++) this.__add_outputline();
            this.current_line.set_indent(-1), this.current_line.push(l.whitespace_before), this.current_line.push(l.text), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1;
          }, o.prototype.add_token = function (l) {
            this.__add_space_before_token(), this.current_line.push(l), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = this.current_line._allow_wrap();
          }, o.prototype.__add_space_before_token = function () {
            this.space_before_token && !this.just_added_newline() && (this.non_breaking_space || this.set_wrap_point(), this.current_line.push(" "));
          }, o.prototype.remove_indent = function (l) {
            for (var c = this.__lines.length; l < c;) this.__lines[l]._remove_indent(), l++;
            this.current_line._remove_wrap_indent();
          }, o.prototype.trim = function (l) {
            for (l = l === void 0 ? !1 : l, this.current_line.trim(); l && this.__lines.length > 1 && this.current_line.is_empty();) this.__lines.pop(), this.current_line = this.__lines[this.__lines.length - 1], this.current_line.trim();
            this.previous_line = this.__lines.length > 1 ? this.__lines[this.__lines.length - 2] : null;
          }, o.prototype.just_added_newline = function () {
            return this.current_line.is_empty();
          }, o.prototype.just_added_blankline = function () {
            return this.is_empty() || this.current_line.is_empty() && this.previous_line.is_empty();
          }, o.prototype.ensure_empty_line_above = function (l, c) {
            for (var h = this.__lines.length - 2; h >= 0;) {
              var m = this.__lines[h];
              if (m.is_empty()) break;
              if (m.item(0).indexOf(l) !== 0 && m.item(-1) !== c) {
                this.__lines.splice(h + 1, 0, new s(this)), this.previous_line = this.__lines[this.__lines.length - 2];
                break;
              }
              h--;
            }
          }, r.exports.Output = o;
        }),,,, (function (r) {
          function s(l, c) {
            this.raw_options = a(l, c), this.disabled = this._get_boolean("disabled"), this.eol = this._get_characters("eol", "auto"), this.end_with_newline = this._get_boolean("end_with_newline"), this.indent_size = this._get_number("indent_size", 4), this.indent_char = this._get_characters("indent_char", " "), this.indent_level = this._get_number("indent_level"), this.preserve_newlines = this._get_boolean("preserve_newlines", !0), this.max_preserve_newlines = this._get_number("max_preserve_newlines", 32786), this.preserve_newlines || (this.max_preserve_newlines = 0), this.indent_with_tabs = this._get_boolean("indent_with_tabs", this.indent_char === "	"), this.indent_with_tabs && (this.indent_char = "	", this.indent_size === 1 && (this.indent_size = 4)), this.wrap_line_length = this._get_number("wrap_line_length", this._get_number("max_char")), this.indent_empty_lines = this._get_boolean("indent_empty_lines"), this.templating = this._get_selection_list("templating", ["auto", "none", "angular", "django", "erb", "handlebars", "php", "smarty"], ["auto"]);
          }
          s.prototype._get_array = function (l, c) {
            var h = this.raw_options[l],
              m = c || [];
            return typeof h == "object" ? h !== null && typeof h.concat == "function" && (m = h.concat()) : typeof h == "string" && (m = h.split(/[^a-zA-Z0-9_\/\-]+/)), m;
          }, s.prototype._get_boolean = function (l, c) {
            var h = this.raw_options[l],
              m = h === void 0 ? !!c : !!h;
            return m;
          }, s.prototype._get_characters = function (l, c) {
            var h = this.raw_options[l],
              m = c || "";
            return typeof h == "string" && (m = h.replace(/\\r/, "\r").replace(/\\n/, `
`).replace(/\\t/, "	")), m;
          }, s.prototype._get_number = function (l, c) {
            var h = this.raw_options[l];
            c = parseInt(c, 10), isNaN(c) && (c = 0);
            var m = parseInt(h, 10);
            return isNaN(m) && (m = c), m;
          }, s.prototype._get_selection = function (l, c, h) {
            var m = this._get_selection_list(l, c, h);
            if (m.length !== 1) throw new Error("Invalid Option Value: The option '" + l + `' can only be one of the following values:
` + c + `
You passed in: '` + this.raw_options[l] + "'");
            return m[0];
          }, s.prototype._get_selection_list = function (l, c, h) {
            if (!c || c.length === 0) throw new Error("Selection list cannot be empty.");
            if (h = h || [c[0]], !this._is_valid_selection(h, c)) throw new Error("Invalid Default Value!");
            var m = this._get_array(l, h);
            if (!this._is_valid_selection(m, c)) throw new Error("Invalid Option Value: The option '" + l + `' can contain only the following values:
` + c + `
You passed in: '` + this.raw_options[l] + "'");
            return m;
          }, s.prototype._is_valid_selection = function (l, c) {
            return l.length && c.length && !l.some(function (h) {
              return c.indexOf(h) === -1;
            });
          };
          function a(l, c) {
            var h = {};
            l = o(l);
            var m;
            for (m in l) m !== c && (h[m] = l[m]);
            if (c && l[c]) for (m in l[c]) h[m] = l[c][m];
            return h;
          }
          function o(l) {
            var c = {},
              h;
            for (h in l) {
              var m = h.replace(/-/g, "_");
              c[m] = l[h];
            }
            return c;
          }
          r.exports.Options = s, r.exports.normalizeOpts = o, r.exports.mergeOpts = a;
        }),, (function (r) {
          var s = RegExp.prototype.hasOwnProperty("sticky");
          function a(o) {
            this.__input = o || "", this.__input_length = this.__input.length, this.__position = 0;
          }
          a.prototype.restart = function () {
            this.__position = 0;
          }, a.prototype.back = function () {
            this.__position > 0 && (this.__position -= 1);
          }, a.prototype.hasNext = function () {
            return this.__position < this.__input_length;
          }, a.prototype.next = function () {
            var o = null;
            return this.hasNext() && (o = this.__input.charAt(this.__position), this.__position += 1), o;
          }, a.prototype.peek = function (o) {
            var l = null;
            return o = o || 0, o += this.__position, o >= 0 && o < this.__input_length && (l = this.__input.charAt(o)), l;
          }, a.prototype.__match = function (o, l) {
            o.lastIndex = l;
            var c = o.exec(this.__input);
            return c && !(s && o.sticky) && c.index !== l && (c = null), c;
          }, a.prototype.test = function (o, l) {
            return l = l || 0, l += this.__position, l >= 0 && l < this.__input_length ? !!this.__match(o, l) : !1;
          }, a.prototype.testChar = function (o, l) {
            var c = this.peek(l);
            return o.lastIndex = 0, c !== null && o.test(c);
          }, a.prototype.match = function (o) {
            var l = this.__match(o, this.__position);
            return l ? this.__position += l[0].length : l = null, l;
          }, a.prototype.read = function (o, l, c) {
            var h = "",
              m;
            return o && (m = this.match(o), m && (h += m[0])), l && (m || !o) && (h += this.readUntil(l, c)), h;
          }, a.prototype.readUntil = function (o, l) {
            var c = "",
              h = this.__position;
            o.lastIndex = this.__position;
            var m = o.exec(this.__input);
            return m ? (h = m.index, l && (h += m[0].length)) : h = this.__input_length, c = this.__input.substring(this.__position, h), this.__position = h, c;
          }, a.prototype.readUntilAfter = function (o) {
            return this.readUntil(o, !0);
          }, a.prototype.get_regexp = function (o, l) {
            var c = null,
              h = "g";
            return l && s && (h = "y"), typeof o == "string" && o !== "" ? c = new RegExp(o, h) : o && (c = new RegExp(o.source, h)), c;
          }, a.prototype.get_literal_regexp = function (o) {
            return RegExp(o.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"));
          }, a.prototype.peekUntilAfter = function (o) {
            var l = this.__position,
              c = this.readUntilAfter(o);
            return this.__position = l, c;
          }, a.prototype.lookBack = function (o) {
            var l = this.__position - 1;
            return l >= o.length && this.__input.substring(l - o.length, l).toLowerCase() === o;
          }, r.exports.InputScanner = a;
        }),,,,, (function (r) {
          function s(a, o) {
            a = typeof a == "string" ? a : a.source, o = typeof o == "string" ? o : o.source, this.__directives_block_pattern = new RegExp(a + / beautify( \w+[:]\w+)+ /.source + o, "g"), this.__directive_pattern = / (\w+)[:](\w+)/g, this.__directives_end_ignore_pattern = new RegExp(a + /\sbeautify\signore:end\s/.source + o, "g");
          }
          s.prototype.get_directives = function (a) {
            if (!a.match(this.__directives_block_pattern)) return null;
            var o = {};
            this.__directive_pattern.lastIndex = 0;
            for (var l = this.__directive_pattern.exec(a); l;) o[l[1]] = l[2], l = this.__directive_pattern.exec(a);
            return o;
          }, s.prototype.readIgnored = function (a) {
            return a.readUntilAfter(this.__directives_end_ignore_pattern);
          }, r.exports.Directives = s;
        }),, (function (r, s, a) {
          var o = a(16).Beautifier,
            l = a(17).Options;
          function c(h, m) {
            var w = new o(h, m);
            return w.beautify();
          }
          r.exports = c, r.exports.defaultOptions = function () {
            return new l();
          };
        }), (function (r, s, a) {
          var o = a(17).Options,
            l = a(2).Output,
            c = a(8).InputScanner,
            h = a(13).Directives,
            m = new h(/\/\*/, /\*\//),
            w = /\r\n|[\r\n]/,
            y = /\r\n|[\r\n]/g,
            O = /\s/,
            H = /(?:\s|\n)+/g,
            oe = /\/\*(?:[\s\S]*?)((?:\*\/)|$)/g,
            X = /\/\/(?:[^\n\r\u2028\u2029]*)/g;
          function S(_, b) {
            this._source_text = _ || "", this._options = new o(b), this._ch = null, this._input = null, this.NESTED_AT_RULE = {
              page: !0,
              "font-face": !0,
              keyframes: !0,
              media: !0,
              supports: !0,
              document: !0
            }, this.CONDITIONAL_GROUP_RULE = {
              media: !0,
              supports: !0,
              document: !0
            }, this.NON_SEMICOLON_NEWLINE_PROPERTY = ["grid-template-areas", "grid-template"];
          }
          S.prototype.eatString = function (_) {
            var b = "";
            for (this._ch = this._input.next(); this._ch;) {
              if (b += this._ch, this._ch === "\\") b += this._input.next();else if (_.indexOf(this._ch) !== -1 || this._ch === `
`) break;
              this._ch = this._input.next();
            }
            return b;
          }, S.prototype.eatWhitespace = function (_) {
            for (var b = O.test(this._input.peek()), R = 0; O.test(this._input.peek());) this._ch = this._input.next(), _ && this._ch === `
` && (R === 0 || R < this._options.max_preserve_newlines) && (R++, this._output.add_new_line(!0));
            return b;
          }, S.prototype.foundNestedPseudoClass = function () {
            for (var _ = 0, b = 1, R = this._input.peek(b); R;) {
              if (R === "{") return !0;
              if (R === "(") _ += 1;else if (R === ")") {
                if (_ === 0) return !1;
                _ -= 1;
              } else if (R === ";" || R === "}") return !1;
              b++, R = this._input.peek(b);
            }
            return !1;
          }, S.prototype.print_string = function (_) {
            this._output.set_indent(this._indentLevel), this._output.non_breaking_space = !0, this._output.add_token(_);
          }, S.prototype.preserveSingleSpace = function (_) {
            _ && (this._output.space_before_token = !0);
          }, S.prototype.indent = function () {
            this._indentLevel++;
          }, S.prototype.outdent = function () {
            this._indentLevel > 0 && this._indentLevel--;
          }, S.prototype.beautify = function () {
            if (this._options.disabled) return this._source_text;
            var _ = this._source_text,
              b = this._options.eol;
            b === "auto" && (b = `
`, _ && w.test(_ || "") && (b = _.match(w)[0])), _ = _.replace(y, `
`);
            var R = _.match(/^[\t ]*/)[0];
            this._output = new l(this._options, R), this._input = new c(_), this._indentLevel = 0, this._nestedLevel = 0, this._ch = null;
            for (var E = 0, U = !1, se = !1, Ne = !1, ht = !1, I = !1, C = this._ch, W = !1, N, x, k; N = this._input.read(H), x = N !== "", k = C, this._ch = this._input.next(), this._ch === "\\" && this._input.hasNext() && (this._ch += this._input.next()), C = this._ch, this._ch;) if (this._ch === "/" && this._input.peek() === "*") {
              this._output.add_new_line(), this._input.back();
              var D = this._input.read(oe),
                L = m.get_directives(D);
              L && L.ignore === "start" && (D += m.readIgnored(this._input)), this.print_string(D), this.eatWhitespace(!0), this._output.add_new_line();
            } else if (this._ch === "/" && this._input.peek() === "/") this._output.space_before_token = !0, this._input.back(), this.print_string(this._input.read(X)), this.eatWhitespace(!0);else if (this._ch === "$") {
              this.preserveSingleSpace(x), this.print_string(this._ch);
              var B = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
              B.match(/[ :]$/) && (B = this.eatString(": ").replace(/\s+$/, ""), this.print_string(B), this._output.space_before_token = !0), E === 0 && B.indexOf(":") !== -1 && (se = !0, this.indent());
            } else if (this._ch === "@") {
              if (this.preserveSingleSpace(x), this._input.peek() === "{") this.print_string(this._ch + this.eatString("}"));else {
                this.print_string(this._ch);
                var j = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
                j.match(/[ :]$/) && (j = this.eatString(": ").replace(/\s+$/, ""), this.print_string(j), this._output.space_before_token = !0), E === 0 && j.indexOf(":") !== -1 ? (se = !0, this.indent()) : j in this.NESTED_AT_RULE ? (this._nestedLevel += 1, j in this.CONDITIONAL_GROUP_RULE && (Ne = !0)) : E === 0 && !se && (ht = !0);
              }
            } else if (this._ch === "#" && this._input.peek() === "{") this.preserveSingleSpace(x), this.print_string(this._ch + this.eatString("}"));else if (this._ch === "{") se && (se = !1, this.outdent()), ht = !1, Ne ? (Ne = !1, U = this._indentLevel >= this._nestedLevel) : U = this._indentLevel >= this._nestedLevel - 1, this._options.newline_between_rules && U && this._output.previous_line && this._output.previous_line.item(-1) !== "{" && this._output.ensure_empty_line_above("/", ","), this._output.space_before_token = !0, this._options.brace_style === "expand" ? (this._output.add_new_line(), this.print_string(this._ch), this.indent(), this._output.set_indent(this._indentLevel)) : (k === "(" ? this._output.space_before_token = !1 : k !== "," && this.indent(), this.print_string(this._ch)), this.eatWhitespace(!0), this._output.add_new_line();else if (this._ch === "}") this.outdent(), this._output.add_new_line(), k === "{" && this._output.trim(!0), se && (this.outdent(), se = !1), this.print_string(this._ch), U = !1, this._nestedLevel && this._nestedLevel--, this.eatWhitespace(!0), this._output.add_new_line(), this._options.newline_between_rules && !this._output.just_added_blankline() && this._input.peek() !== "}" && this._output.add_new_line(!0), this._input.peek() === ")" && (this._output.trim(!0), this._options.brace_style === "expand" && this._output.add_new_line(!0));else if (this._ch === ":") {
              for (var te = 0; te < this.NON_SEMICOLON_NEWLINE_PROPERTY.length; te++) if (this._input.lookBack(this.NON_SEMICOLON_NEWLINE_PROPERTY[te])) {
                W = !0;
                break;
              }
              (U || Ne) && !(this._input.lookBack("&") || this.foundNestedPseudoClass()) && !this._input.lookBack("(") && !ht && E === 0 ? (this.print_string(":"), se || (se = !0, this._output.space_before_token = !0, this.eatWhitespace(!0), this.indent())) : (this._input.lookBack(" ") && (this._output.space_before_token = !0), this._input.peek() === ":" ? (this._ch = this._input.next(), this.print_string("::")) : this.print_string(":"));
            } else if (this._ch === '"' || this._ch === "'") {
              var ae = k === '"' || k === "'";
              this.preserveSingleSpace(ae || x), this.print_string(this._ch + this.eatString(this._ch)), this.eatWhitespace(!0);
            } else if (this._ch === ";") W = !1, E === 0 ? (se && (this.outdent(), se = !1), ht = !1, this.print_string(this._ch), this.eatWhitespace(!0), this._input.peek() !== "/" && this._output.add_new_line()) : (this.print_string(this._ch), this.eatWhitespace(!0), this._output.space_before_token = !0);else if (this._ch === "(") {
              if (this._input.lookBack("url")) this.print_string(this._ch), this.eatWhitespace(), E++, this.indent(), this._ch = this._input.next(), this._ch === ")" || this._ch === '"' || this._ch === "'" ? this._input.back() : this._ch && (this.print_string(this._ch + this.eatString(")")), E && (E--, this.outdent()));else {
                var De = !1;
                this._input.lookBack("with") && (De = !0), this.preserveSingleSpace(x || De), this.print_string(this._ch), se && k === "$" && this._options.selector_separator_newline ? (this._output.add_new_line(), I = !0) : (this.eatWhitespace(), E++, this.indent());
              }
            } else if (this._ch === ")") E && (E--, this.outdent()), I && this._input.peek() === ";" && this._options.selector_separator_newline && (I = !1, this.outdent(), this._output.add_new_line()), this.print_string(this._ch);else if (this._ch === ",") this.print_string(this._ch), this.eatWhitespace(!0), this._options.selector_separator_newline && (!se || I) && E === 0 && !ht ? this._output.add_new_line() : this._output.space_before_token = !0;else if ((this._ch === ">" || this._ch === "+" || this._ch === "~") && !se && E === 0) this._options.space_around_combinator ? (this._output.space_before_token = !0, this.print_string(this._ch), this._output.space_before_token = !0) : (this.print_string(this._ch), this.eatWhitespace(), this._ch && O.test(this._ch) && (this._ch = ""));else if (this._ch === "]") this.print_string(this._ch);else if (this._ch === "[") this.preserveSingleSpace(x), this.print_string(this._ch);else if (this._ch === "=") this.eatWhitespace(), this.print_string("="), O.test(this._ch) && (this._ch = "");else if (this._ch === "!" && !this._input.lookBack("\\")) this._output.space_before_token = !0, this.print_string(this._ch);else {
              var fe = k === '"' || k === "'";
              this.preserveSingleSpace(fe || x), this.print_string(this._ch), !this._output.just_added_newline() && this._input.peek() === `
` && W && this._output.add_new_line();
            }
            var kt = this._output.get_code(b);
            return kt;
          }, r.exports.Beautifier = S;
        }), (function (r, s, a) {
          var o = a(6).Options;
          function l(c) {
            o.call(this, c, "css"), this.selector_separator_newline = this._get_boolean("selector_separator_newline", !0), this.newline_between_rules = this._get_boolean("newline_between_rules", !0);
            var h = this._get_boolean("space_around_selector_separator");
            this.space_around_combinator = this._get_boolean("space_around_combinator") || h;
            var m = this._get_selection_list("brace_style", ["collapse", "expand", "end-expand", "none", "preserve-inline"]);
            this.brace_style = "collapse";
            for (var w = 0; w < m.length; w++) m[w] !== "expand" ? this.brace_style = "collapse" : this.brace_style = m[w];
          }
          l.prototype = new o(), r.exports.Options = l;
        })],
        e = {};
      function n(r) {
        var s = e[r];
        if (s !== void 0) return s.exports;
        var a = e[r] = {
          exports: {}
        };
        return t[r](a, a.exports, n), a.exports;
      }
      var i = n(15);
      v1 = i;
    })();
    F1 = v1;
  });
function k1(t, e, n) {
  let i = t.getText(),
    r = !0,
    s = 0,
    a = !1,
    o = n.tabSize || 4;
  if (e) {
    let h = t.offsetAt(e.start),
      m = h;
    for (; m > 0 && E1(i, m - 1);) m--;
    m === 0 || A1(i, m - 1) ? h = m : m < h && (h = m + 1);
    let w = t.offsetAt(e.end),
      y = w;
    for (; y < i.length && E1(i, y);) y++;
    if ((y === i.length || A1(i, y)) && (w = y), e = ee.create(t.positionAt(h), t.positionAt(w)), a = my(i, h), r = w === i.length, i = i.substring(h, w), h !== 0) {
      let O = t.offsetAt(Ee.create(e.start.line, 0));
      s = fy(t.getText(), O, n);
    }
    a && (i = `{
${x1(i)}`);
  } else e = ee.create(Ee.create(0, 0), t.positionAt(i.length));
  let l = {
      indent_size: o,
      indent_char: n.insertSpaces ? " " : "	",
      end_with_newline: r && En(n, "insertFinalNewline", !1),
      selector_separator_newline: En(n, "newlineBetweenSelectors", !0),
      newline_between_rules: En(n, "newlineBetweenRules", !0),
      space_around_selector_separator: En(n, "spaceAroundSelectorSeparator", !1),
      brace_style: En(n, "braceStyle", "collapse"),
      indent_empty_lines: En(n, "indentEmptyLines", !1),
      max_preserve_newlines: En(n, "maxPreserveNewLines", void 0),
      preserve_newlines: En(n, "preserveNewLines", !0),
      wrap_line_length: En(n, "wrapLineLength", void 0),
      eol: `
`
    },
    c = F1(i, l);
  if (a && (c = x1(c.substring(2))), s > 0) {
    let h = n.insertSpaces ? kh(" ", o * s) : kh("	", s);
    c = c.split(`
`).join(`
` + h), e.start.character === 0 && (c = h + c);
  }
  return [{
    range: e,
    newText: c
  }];
}
function x1(t) {
  return t.replace(/^\s+/, "");
}
function my(t, e) {
  for (; e >= 0;) {
    let n = t.charCodeAt(e);
    if (n === py) return !0;
    if (n === uy) return !1;
    e--;
  }
  return !1;
}
function En(t, e, n) {
  if (t && t.hasOwnProperty(e)) {
    let i = t[e];
    if (i !== null) return i;
  }
  return n;
}
function fy(t, e, n) {
  let i = e,
    r = 0,
    s = n.tabSize || 4;
  for (; i < t.length;) {
    let a = t.charAt(i);
    if (a === " ") r++;else if (a === "	") r += s;else break;
    i++;
  }
  return Math.floor(r / s);
}
function A1(t, e) {
  return `\r
`.indexOf(t.charAt(e)) !== -1;
}
function E1(t, e) {
  return " 	".indexOf(t.charAt(e)) !== -1;
}
var py,
  uy,
  M1 = Z(() => {
    "use strict";

    Et();
    C1();
    wn();
    py = 123, uy = 125;
  });