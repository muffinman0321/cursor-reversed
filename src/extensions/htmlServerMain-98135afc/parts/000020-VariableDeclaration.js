var mw,
  fw,
  gw = J(() => {
    "use strict";

    (function () {
      "use strict";

      var t = [,, (function (r) {
          function s(o) {
            this.__parent = o, this.__character_count = 0, this.__indent_count = -1, this.__alignment_count = 0, this.__wrap_point_index = 0, this.__wrap_point_character_count = 0, this.__wrap_point_indent_count = -1, this.__wrap_point_alignment_count = 0, this.__items = [];
          }
          s.prototype.clone_empty = function () {
            var o = new s(this.__parent);
            return o.set_indent(this.__indent_count, this.__alignment_count), o;
          }, s.prototype.item = function (o) {
            return o < 0 ? this.__items[this.__items.length + o] : this.__items[o];
          }, s.prototype.has_match = function (o) {
            for (var c = this.__items.length - 1; c >= 0; c--) if (this.__items[c].match(o)) return !0;
            return !1;
          }, s.prototype.set_indent = function (o, c) {
            this.is_empty() && (this.__indent_count = o || 0, this.__alignment_count = c || 0, this.__character_count = this.__parent.get_indent_size(this.__indent_count, this.__alignment_count));
          }, s.prototype._set_wrap_point = function () {
            this.__parent.wrap_line_length && (this.__wrap_point_index = this.__items.length, this.__wrap_point_character_count = this.__character_count, this.__wrap_point_indent_count = this.__parent.next_line.__indent_count, this.__wrap_point_alignment_count = this.__parent.next_line.__alignment_count);
          }, s.prototype._should_wrap = function () {
            return this.__wrap_point_index && this.__character_count > this.__parent.wrap_line_length && this.__wrap_point_character_count > this.__parent.next_line.__character_count;
          }, s.prototype._allow_wrap = function () {
            if (this._should_wrap()) {
              this.__parent.add_new_line();
              var o = this.__parent.current_line;
              return o.set_indent(this.__wrap_point_indent_count, this.__wrap_point_alignment_count), o.__items = this.__items.slice(this.__wrap_point_index), this.__items = this.__items.slice(0, this.__wrap_point_index), o.__character_count += this.__character_count - this.__wrap_point_character_count, this.__character_count = this.__wrap_point_character_count, o.__items[0] === " " && (o.__items.splice(0, 1), o.__character_count -= 1), !0;
            }
            return !1;
          }, s.prototype.is_empty = function () {
            return this.__items.length === 0;
          }, s.prototype.last = function () {
            return this.is_empty() ? null : this.__items[this.__items.length - 1];
          }, s.prototype.push = function (o) {
            this.__items.push(o);
            var c = o.lastIndexOf(`
`);
            c !== -1 ? this.__character_count = o.length - c : this.__character_count += o.length;
          }, s.prototype.pop = function () {
            var o = null;
            return this.is_empty() || (o = this.__items.pop(), this.__character_count -= o.length), o;
          }, s.prototype._remove_indent = function () {
            this.__indent_count > 0 && (this.__indent_count -= 1, this.__character_count -= this.__parent.indent_size);
          }, s.prototype._remove_wrap_indent = function () {
            this.__wrap_point_indent_count > 0 && (this.__wrap_point_indent_count -= 1);
          }, s.prototype.trim = function () {
            for (; this.last() === " ";) this.__items.pop(), this.__character_count -= 1;
          }, s.prototype.toString = function () {
            var o = "";
            return this.is_empty() ? this.__parent.indent_empty_lines && (o = this.__parent.get_indent_string(this.__indent_count)) : (o = this.__parent.get_indent_string(this.__indent_count, this.__alignment_count), o += this.__items.join("")), o;
          };
          function a(o, c) {
            this.__cache = [""], this.__indent_size = o.indent_size, this.__indent_string = o.indent_char, o.indent_with_tabs || (this.__indent_string = new Array(o.indent_size + 1).join(o.indent_char)), c = c || "", o.indent_level > 0 && (c = new Array(o.indent_level + 1).join(this.__indent_string)), this.__base_string = c, this.__base_string_length = c.length;
          }
          a.prototype.get_indent_size = function (o, c) {
            var h = this.__base_string_length;
            return c = c || 0, o < 0 && (h = 0), h += o * this.__indent_size, h += c, h;
          }, a.prototype.get_indent_string = function (o, c) {
            var h = this.__base_string;
            return c = c || 0, o < 0 && (o = 0, h = ""), c += o * this.__indent_size, this.__ensure_cache(c), h += this.__cache[c], h;
          }, a.prototype.__ensure_cache = function (o) {
            for (; o >= this.__cache.length;) this.__add_column();
          }, a.prototype.__add_column = function () {
            var o = this.__cache.length,
              c = 0,
              h = "";
            this.__indent_size && o >= this.__indent_size && (c = Math.floor(o / this.__indent_size), o -= c * this.__indent_size, h = new Array(c + 1).join(this.__indent_string)), o && (h += new Array(o + 1).join(" ")), this.__cache.push(h);
          };
          function l(o, c) {
            this.__indent_cache = new a(o, c), this.raw = !1, this._end_with_newline = o.end_with_newline, this.indent_size = o.indent_size, this.wrap_line_length = o.wrap_line_length, this.indent_empty_lines = o.indent_empty_lines, this.__lines = [], this.previous_line = null, this.current_line = null, this.next_line = new s(this), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1, this.__add_outputline();
          }
          l.prototype.__add_outputline = function () {
            this.previous_line = this.current_line, this.current_line = this.next_line.clone_empty(), this.__lines.push(this.current_line);
          }, l.prototype.get_line_number = function () {
            return this.__lines.length;
          }, l.prototype.get_indent_string = function (o, c) {
            return this.__indent_cache.get_indent_string(o, c);
          }, l.prototype.get_indent_size = function (o, c) {
            return this.__indent_cache.get_indent_size(o, c);
          }, l.prototype.is_empty = function () {
            return !this.previous_line && this.current_line.is_empty();
          }, l.prototype.add_new_line = function (o) {
            return this.is_empty() || !o && this.just_added_newline() ? !1 : (this.raw || this.__add_outputline(), !0);
          }, l.prototype.get_code = function (o) {
            this.trim(!0);
            var c = this.current_line.pop();
            c && (c[c.length - 1] === `
` && (c = c.replace(/\n+$/g, "")), this.current_line.push(c)), this._end_with_newline && this.__add_outputline();
            var h = this.__lines.join(`
`);
            return o !== `
` && (h = h.replace(/[\n]/g, o)), h;
          }, l.prototype.set_wrap_point = function () {
            this.current_line._set_wrap_point();
          }, l.prototype.set_indent = function (o, c) {
            return o = o || 0, c = c || 0, this.next_line.set_indent(o, c), this.__lines.length > 1 ? (this.current_line.set_indent(o, c), !0) : (this.current_line.set_indent(), !1);
          }, l.prototype.add_raw_token = function (o) {
            for (var c = 0; c < o.newlines; c++) this.__add_outputline();
            this.current_line.set_indent(-1), this.current_line.push(o.whitespace_before), this.current_line.push(o.text), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1;
          }, l.prototype.add_token = function (o) {
            this.__add_space_before_token(), this.current_line.push(o), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = this.current_line._allow_wrap();
          }, l.prototype.__add_space_before_token = function () {
            this.space_before_token && !this.just_added_newline() && (this.non_breaking_space || this.set_wrap_point(), this.current_line.push(" "));
          }, l.prototype.remove_indent = function (o) {
            for (var c = this.__lines.length; o < c;) this.__lines[o]._remove_indent(), o++;
            this.current_line._remove_wrap_indent();
          }, l.prototype.trim = function (o) {
            for (o = o === void 0 ? !1 : o, this.current_line.trim(); o && this.__lines.length > 1 && this.current_line.is_empty();) this.__lines.pop(), this.current_line = this.__lines[this.__lines.length - 1], this.current_line.trim();
            this.previous_line = this.__lines.length > 1 ? this.__lines[this.__lines.length - 2] : null;
          }, l.prototype.just_added_newline = function () {
            return this.current_line.is_empty();
          }, l.prototype.just_added_blankline = function () {
            return this.is_empty() || this.current_line.is_empty() && this.previous_line.is_empty();
          }, l.prototype.ensure_empty_line_above = function (o, c) {
            for (var h = this.__lines.length - 2; h >= 0;) {
              var d = this.__lines[h];
              if (d.is_empty()) break;
              if (d.item(0).indexOf(o) !== 0 && d.item(-1) !== c) {
                this.__lines.splice(h + 1, 0, new s(this)), this.previous_line = this.__lines[this.__lines.length - 2];
                break;
              }
              h--;
            }
          }, r.exports.Output = l;
        }),,,, (function (r) {
          function s(o, c) {
            this.raw_options = a(o, c), this.disabled = this._get_boolean("disabled"), this.eol = this._get_characters("eol", "auto"), this.end_with_newline = this._get_boolean("end_with_newline"), this.indent_size = this._get_number("indent_size", 4), this.indent_char = this._get_characters("indent_char", " "), this.indent_level = this._get_number("indent_level"), this.preserve_newlines = this._get_boolean("preserve_newlines", !0), this.max_preserve_newlines = this._get_number("max_preserve_newlines", 32786), this.preserve_newlines || (this.max_preserve_newlines = 0), this.indent_with_tabs = this._get_boolean("indent_with_tabs", this.indent_char === "	"), this.indent_with_tabs && (this.indent_char = "	", this.indent_size === 1 && (this.indent_size = 4)), this.wrap_line_length = this._get_number("wrap_line_length", this._get_number("max_char")), this.indent_empty_lines = this._get_boolean("indent_empty_lines"), this.templating = this._get_selection_list("templating", ["auto", "none", "angular", "django", "erb", "handlebars", "php", "smarty"], ["auto"]);
          }
          s.prototype._get_array = function (o, c) {
            var h = this.raw_options[o],
              d = c || [];
            return typeof h == "object" ? h !== null && typeof h.concat == "function" && (d = h.concat()) : typeof h == "string" && (d = h.split(/[^a-zA-Z0-9_\/\-]+/)), d;
          }, s.prototype._get_boolean = function (o, c) {
            var h = this.raw_options[o],
              d = h === void 0 ? !!c : !!h;
            return d;
          }, s.prototype._get_characters = function (o, c) {
            var h = this.raw_options[o],
              d = c || "";
            return typeof h == "string" && (d = h.replace(/\\r/, "\r").replace(/\\n/, `
`).replace(/\\t/, "	")), d;
          }, s.prototype._get_number = function (o, c) {
            var h = this.raw_options[o];
            c = parseInt(c, 10), isNaN(c) && (c = 0);
            var d = parseInt(h, 10);
            return isNaN(d) && (d = c), d;
          }, s.prototype._get_selection = function (o, c, h) {
            var d = this._get_selection_list(o, c, h);
            if (d.length !== 1) throw new Error("Invalid Option Value: The option '" + o + `' can only be one of the following values:
` + c + `
You passed in: '` + this.raw_options[o] + "'");
            return d[0];
          }, s.prototype._get_selection_list = function (o, c, h) {
            if (!c || c.length === 0) throw new Error("Selection list cannot be empty.");
            if (h = h || [c[0]], !this._is_valid_selection(h, c)) throw new Error("Invalid Default Value!");
            var d = this._get_array(o, h);
            if (!this._is_valid_selection(d, c)) throw new Error("Invalid Option Value: The option '" + o + `' can contain only the following values:
` + c + `
You passed in: '` + this.raw_options[o] + "'");
            return d;
          }, s.prototype._is_valid_selection = function (o, c) {
            return o.length && c.length && !o.some(function (h) {
              return c.indexOf(h) === -1;
            });
          };
          function a(o, c) {
            var h = {};
            o = l(o);
            var d;
            for (d in o) d !== c && (h[d] = o[d]);
            if (c && o[c]) for (d in o[c]) h[d] = o[c][d];
            return h;
          }
          function l(o) {
            var c = {},
              h;
            for (h in o) {
              var d = h.replace(/-/g, "_");
              c[d] = o[h];
            }
            return c;
          }
          r.exports.Options = s, r.exports.normalizeOpts = l, r.exports.mergeOpts = a;
        }),, (function (r) {
          var s = RegExp.prototype.hasOwnProperty("sticky");
          function a(l) {
            this.__input = l || "", this.__input_length = this.__input.length, this.__position = 0;
          }
          a.prototype.restart = function () {
            this.__position = 0;
          }, a.prototype.back = function () {
            this.__position > 0 && (this.__position -= 1);
          }, a.prototype.hasNext = function () {
            return this.__position < this.__input_length;
          }, a.prototype.next = function () {
            var l = null;
            return this.hasNext() && (l = this.__input.charAt(this.__position), this.__position += 1), l;
          }, a.prototype.peek = function (l) {
            var o = null;
            return l = l || 0, l += this.__position, l >= 0 && l < this.__input_length && (o = this.__input.charAt(l)), o;
          }, a.prototype.__match = function (l, o) {
            l.lastIndex = o;
            var c = l.exec(this.__input);
            return c && !(s && l.sticky) && c.index !== o && (c = null), c;
          }, a.prototype.test = function (l, o) {
            return o = o || 0, o += this.__position, o >= 0 && o < this.__input_length ? !!this.__match(l, o) : !1;
          }, a.prototype.testChar = function (l, o) {
            var c = this.peek(o);
            return l.lastIndex = 0, c !== null && l.test(c);
          }, a.prototype.match = function (l) {
            var o = this.__match(l, this.__position);
            return o ? this.__position += o[0].length : o = null, o;
          }, a.prototype.read = function (l, o, c) {
            var h = "",
              d;
            return l && (d = this.match(l), d && (h += d[0])), o && (d || !l) && (h += this.readUntil(o, c)), h;
          }, a.prototype.readUntil = function (l, o) {
            var c = "",
              h = this.__position;
            l.lastIndex = this.__position;
            var d = l.exec(this.__input);
            return d ? (h = d.index, o && (h += d[0].length)) : h = this.__input_length, c = this.__input.substring(this.__position, h), this.__position = h, c;
          }, a.prototype.readUntilAfter = function (l) {
            return this.readUntil(l, !0);
          }, a.prototype.get_regexp = function (l, o) {
            var c = null,
              h = "g";
            return o && s && (h = "y"), typeof l == "string" && l !== "" ? c = new RegExp(l, h) : l && (c = new RegExp(l.source, h)), c;
          }, a.prototype.get_literal_regexp = function (l) {
            return RegExp(l.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"));
          }, a.prototype.peekUntilAfter = function (l) {
            var o = this.__position,
              c = this.readUntilAfter(l);
            return this.__position = o, c;
          }, a.prototype.lookBack = function (l) {
            var o = this.__position - 1;
            return o >= l.length && this.__input.substring(o - l.length, o).toLowerCase() === l;
          }, r.exports.InputScanner = a;
        }),,,,, (function (r) {
          function s(a, l) {
            a = typeof a == "string" ? a : a.source, l = typeof l == "string" ? l : l.source, this.__directives_block_pattern = new RegExp(a + / beautify( \w+[:]\w+)+ /.source + l, "g"), this.__directive_pattern = / (\w+)[:](\w+)/g, this.__directives_end_ignore_pattern = new RegExp(a + /\sbeautify\signore:end\s/.source + l, "g");
          }
          s.prototype.get_directives = function (a) {
            if (!a.match(this.__directives_block_pattern)) return null;
            var l = {};
            this.__directive_pattern.lastIndex = 0;
            for (var o = this.__directive_pattern.exec(a); o;) l[o[1]] = o[2], o = this.__directive_pattern.exec(a);
            return l;
          }, s.prototype.readIgnored = function (a) {
            return a.readUntilAfter(this.__directives_end_ignore_pattern);
          }, r.exports.Directives = s;
        }),, (function (r, s, a) {
          var l = a(16).Beautifier,
            o = a(17).Options;
          function c(h, d) {
            var u = new l(h, d);
            return u.beautify();
          }
          r.exports = c, r.exports.defaultOptions = function () {
            return new o();
          };
        }), (function (r, s, a) {
          var l = a(17).Options,
            o = a(2).Output,
            c = a(8).InputScanner,
            h = a(13).Directives,
            d = new h(/\/\*/, /\*\//),
            u = /\r\n|[\r\n]/,
            b = /\r\n|[\r\n]/g,
            M = /\s/,
            y = /(?:\s|\n)+/g,
            P = /\/\*(?:[\s\S]*?)((?:\*\/)|$)/g,
            T = /\/\/(?:[^\n\r\u2028\u2029]*)/g;
          function m(v, I) {
            this._source_text = v || "", this._options = new l(I), this._ch = null, this._input = null, this.NESTED_AT_RULE = {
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
          m.prototype.eatString = function (v) {
            var I = "";
            for (this._ch = this._input.next(); this._ch;) {
              if (I += this._ch, this._ch === "\\") I += this._input.next();else if (v.indexOf(this._ch) !== -1 || this._ch === `
`) break;
              this._ch = this._input.next();
            }
            return I;
          }, m.prototype.eatWhitespace = function (v) {
            for (var I = M.test(this._input.peek()), $ = 0; M.test(this._input.peek());) this._ch = this._input.next(), v && this._ch === `
` && ($ === 0 || $ < this._options.max_preserve_newlines) && ($++, this._output.add_new_line(!0));
            return I;
          }, m.prototype.foundNestedPseudoClass = function () {
            for (var v = 0, I = 1, $ = this._input.peek(I); $;) {
              if ($ === "{") return !0;
              if ($ === "(") v += 1;else if ($ === ")") {
                if (v === 0) return !1;
                v -= 1;
              } else if ($ === ";" || $ === "}") return !1;
              I++, $ = this._input.peek(I);
            }
            return !1;
          }, m.prototype.print_string = function (v) {
            this._output.set_indent(this._indentLevel), this._output.non_breaking_space = !0, this._output.add_token(v);
          }, m.prototype.preserveSingleSpace = function (v) {
            v && (this._output.space_before_token = !0);
          }, m.prototype.indent = function () {
            this._indentLevel++;
          }, m.prototype.outdent = function () {
            this._indentLevel > 0 && this._indentLevel--;
          }, m.prototype.beautify = function () {
            if (this._options.disabled) return this._source_text;
            var v = this._source_text,
              I = this._options.eol;
            I === "auto" && (I = `
`, v && u.test(v || "") && (I = v.match(u)[0])), v = v.replace(b, `
`);
            var $ = v.match(/^[\t ]*/)[0];
            this._output = new o(this._options, $), this._input = new c(v), this._indentLevel = 0, this._nestedLevel = 0, this._ch = null;
            for (var k = 0, f = !1, p = !1, w = !1, z = !1, x = !1, A = this._ch, H = !1, B, S, E; B = this._input.read(y), S = B !== "", E = A, this._ch = this._input.next(), this._ch === "\\" && this._input.hasNext() && (this._ch += this._input.next()), A = this._ch, this._ch;) if (this._ch === "/" && this._input.peek() === "*") {
              this._output.add_new_line(), this._input.back();
              var R = this._input.read(P),
                j = d.get_directives(R);
              j && j.ignore === "start" && (R += d.readIgnored(this._input)), this.print_string(R), this.eatWhitespace(!0), this._output.add_new_line();
            } else if (this._ch === "/" && this._input.peek() === "/") this._output.space_before_token = !0, this._input.back(), this.print_string(this._input.read(T)), this.eatWhitespace(!0);else if (this._ch === "$") {
              this.preserveSingleSpace(S), this.print_string(this._ch);
              var V = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
              V.match(/[ :]$/) && (V = this.eatString(": ").replace(/\s+$/, ""), this.print_string(V), this._output.space_before_token = !0), k === 0 && V.indexOf(":") !== -1 && (p = !0, this.indent());
            } else if (this._ch === "@") {
              if (this.preserveSingleSpace(S), this._input.peek() === "{") this.print_string(this._ch + this.eatString("}"));else {
                this.print_string(this._ch);
                var W = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
                W.match(/[ :]$/) && (W = this.eatString(": ").replace(/\s+$/, ""), this.print_string(W), this._output.space_before_token = !0), k === 0 && W.indexOf(":") !== -1 ? (p = !0, this.indent()) : W in this.NESTED_AT_RULE ? (this._nestedLevel += 1, W in this.CONDITIONAL_GROUP_RULE && (w = !0)) : k === 0 && !p && (z = !0);
              }
            } else if (this._ch === "#" && this._input.peek() === "{") this.preserveSingleSpace(S), this.print_string(this._ch + this.eatString("}"));else if (this._ch === "{") p && (p = !1, this.outdent()), z = !1, w ? (w = !1, f = this._indentLevel >= this._nestedLevel) : f = this._indentLevel >= this._nestedLevel - 1, this._options.newline_between_rules && f && this._output.previous_line && this._output.previous_line.item(-1) !== "{" && this._output.ensure_empty_line_above("/", ","), this._output.space_before_token = !0, this._options.brace_style === "expand" ? (this._output.add_new_line(), this.print_string(this._ch), this.indent(), this._output.set_indent(this._indentLevel)) : (E === "(" ? this._output.space_before_token = !1 : E !== "," && this.indent(), this.print_string(this._ch)), this.eatWhitespace(!0), this._output.add_new_line();else if (this._ch === "}") this.outdent(), this._output.add_new_line(), E === "{" && this._output.trim(!0), p && (this.outdent(), p = !1), this.print_string(this._ch), f = !1, this._nestedLevel && this._nestedLevel--, this.eatWhitespace(!0), this._output.add_new_line(), this._options.newline_between_rules && !this._output.just_added_blankline() && this._input.peek() !== "}" && this._output.add_new_line(!0), this._input.peek() === ")" && (this._output.trim(!0), this._options.brace_style === "expand" && this._output.add_new_line(!0));else if (this._ch === ":") {
              for (var Y = 0; Y < this.NON_SEMICOLON_NEWLINE_PROPERTY.length; Y++) if (this._input.lookBack(this.NON_SEMICOLON_NEWLINE_PROPERTY[Y])) {
                H = !0;
                break;
              }
              (f || w) && !(this._input.lookBack("&") || this.foundNestedPseudoClass()) && !this._input.lookBack("(") && !z && k === 0 ? (this.print_string(":"), p || (p = !0, this._output.space_before_token = !0, this.eatWhitespace(!0), this.indent())) : (this._input.lookBack(" ") && (this._output.space_before_token = !0), this._input.peek() === ":" ? (this._ch = this._input.next(), this.print_string("::")) : this.print_string(":"));
            } else if (this._ch === '"' || this._ch === "'") {
              var ie = E === '"' || E === "'";
              this.preserveSingleSpace(ie || S), this.print_string(this._ch + this.eatString(this._ch)), this.eatWhitespace(!0);
            } else if (this._ch === ";") H = !1, k === 0 ? (p && (this.outdent(), p = !1), z = !1, this.print_string(this._ch), this.eatWhitespace(!0), this._input.peek() !== "/" && this._output.add_new_line()) : (this.print_string(this._ch), this.eatWhitespace(!0), this._output.space_before_token = !0);else if (this._ch === "(") {
              if (this._input.lookBack("url")) this.print_string(this._ch), this.eatWhitespace(), k++, this.indent(), this._ch = this._input.next(), this._ch === ")" || this._ch === '"' || this._ch === "'" ? this._input.back() : this._ch && (this.print_string(this._ch + this.eatString(")")), k && (k--, this.outdent()));else {
                var he = !1;
                this._input.lookBack("with") && (he = !0), this.preserveSingleSpace(S || he), this.print_string(this._ch), p && E === "$" && this._options.selector_separator_newline ? (this._output.add_new_line(), x = !0) : (this.eatWhitespace(), k++, this.indent());
              }
            } else if (this._ch === ")") k && (k--, this.outdent()), x && this._input.peek() === ";" && this._options.selector_separator_newline && (x = !1, this.outdent(), this._output.add_new_line()), this.print_string(this._ch);else if (this._ch === ",") this.print_string(this._ch), this.eatWhitespace(!0), this._options.selector_separator_newline && (!p || x) && k === 0 && !z ? this._output.add_new_line() : this._output.space_before_token = !0;else if ((this._ch === ">" || this._ch === "+" || this._ch === "~") && !p && k === 0) this._options.space_around_combinator ? (this._output.space_before_token = !0, this.print_string(this._ch), this._output.space_before_token = !0) : (this.print_string(this._ch), this.eatWhitespace(), this._ch && M.test(this._ch) && (this._ch = ""));else if (this._ch === "]") this.print_string(this._ch);else if (this._ch === "[") this.preserveSingleSpace(S), this.print_string(this._ch);else if (this._ch === "=") this.eatWhitespace(), this.print_string("="), M.test(this._ch) && (this._ch = "");else if (this._ch === "!" && !this._input.lookBack("\\")) this._output.space_before_token = !0, this.print_string(this._ch);else {
              var pe = E === '"' || E === "'";
              this.preserveSingleSpace(pe || S), this.print_string(this._ch), !this._output.just_added_newline() && this._input.peek() === `
` && H && this._output.add_new_line();
            }
            var Ke = this._output.get_code(I);
            return Ke;
          }, r.exports.Beautifier = m;
        }), (function (r, s, a) {
          var l = a(6).Options;
          function o(c) {
            l.call(this, c, "css"), this.selector_separator_newline = this._get_boolean("selector_separator_newline", !0), this.newline_between_rules = this._get_boolean("newline_between_rules", !0);
            var h = this._get_boolean("space_around_selector_separator");
            this.space_around_combinator = this._get_boolean("space_around_combinator") || h;
            var d = this._get_selection_list("brace_style", ["collapse", "expand", "end-expand", "none", "preserve-inline"]);
            this.brace_style = "collapse";
            for (var u = 0; u < d.length; u++) d[u] !== "expand" ? this.brace_style = "collapse" : this.brace_style = d[u];
          }
          o.prototype = new l(), r.exports.Options = o;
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
      mw = i;
    })();
    fw = mw;
  });
function vw(t, e, n) {
  let i = t.getText(),
    r = !0,
    s = 0,
    a = !1,
    l = n.tabSize || 4;
  if (e) {
    let h = t.offsetAt(e.start),
      d = h;
    for (; d > 0 && _w(i, d - 1);) d--;
    d === 0 || ww(i, d - 1) ? h = d : d < h && (h = d + 1);
    let u = t.offsetAt(e.end),
      b = u;
    for (; b < i.length && _w(i, b);) b++;
    if ((b === i.length || ww(i, b)) && (u = b), e = te.create(t.positionAt(h), t.positionAt(u)), a = _F(i, h), r = u === i.length, i = i.substring(h, u), h !== 0) {
      let M = t.offsetAt(be.create(e.start.line, 0));
      s = vF(t.getText(), M, n);
    }
    a && (i = `{
${bw(i)}`);
  } else e = te.create(be.create(0, 0), t.positionAt(i.length));
  let o = {
      indent_size: l,
      indent_char: n.insertSpaces ? " " : "	",
      end_with_newline: r && In(n, "insertFinalNewline", !1),
      selector_separator_newline: In(n, "newlineBetweenSelectors", !0),
      newline_between_rules: In(n, "newlineBetweenRules", !0),
      space_around_selector_separator: In(n, "spaceAroundSelectorSeparator", !1),
      brace_style: In(n, "braceStyle", "collapse"),
      indent_empty_lines: In(n, "indentEmptyLines", !1),
      max_preserve_newlines: In(n, "maxPreserveNewLines", void 0),
      preserve_newlines: In(n, "preserveNewLines", !0),
      wrap_line_length: In(n, "wrapLineLength", void 0),
      eol: `
`
    },
    c = fw(i, o);
  if (a && (c = bw(c.substring(2))), s > 0) {
    let h = n.insertSpaces ? Kd(" ", l * s) : Kd("	", s);
    c = c.split(`
`).join(`
` + h), e.start.character === 0 && (c = h + c);
  }
  return [{
    range: e,
    newText: c
  }];
}
function bw(t) {
  return t.replace(/^\s+/, "");
}
function _F(t, e) {
  for (; e >= 0;) {
    let n = t.charCodeAt(e);
    if (n === bF) return !0;
    if (n === wF) return !1;
    e--;
  }
  return !1;
}
function In(t, e, n) {
  if (t && t.hasOwnProperty(e)) {
    let i = t[e];
    if (i !== null) return i;
  }
  return n;
}
function vF(t, e, n) {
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
function ww(t, e) {
  return `\r
`.indexOf(t.charAt(e)) !== -1;
}
function _w(t, e) {
  return " 	".indexOf(t.charAt(e)) !== -1;
}
var bF,
  wF,
  Sw = J(() => {
    "use strict";

    Rt();
    gw();
    An();
    bF = 123, wF = 125;
  });