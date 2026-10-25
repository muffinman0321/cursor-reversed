function (r) {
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
        }), (function (r) {
          function s(a, l, o, c) {
            this.type = a, this.text = l, this.comments_before = null, this.newlines = o || 0, this.whitespace_before = c || "", this.parent = null, this.next = null, this.previous = null, this.opened = null, this.closed = null, this.directives = null;
          }
          r.exports.Token = s;
        }),,, (function (r) {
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
        }), (function (r, s, a) {
          var l = a(8).InputScanner,
            o = a(3).Token,
            c = a(10).TokenStream,
            h = a(11).WhitespacePattern,
            d = {
              START: "TK_START",
              RAW: "TK_RAW",
              EOF: "TK_EOF"
            },
            u = function (b, M) {
              this._input = new l(b), this._options = M || {}, this.__tokens = null, this._patterns = {}, this._patterns.whitespace = new h(this._input);
            };
          u.prototype.tokenize = function () {
            this._input.restart(), this.__tokens = new c(), this._reset();
            for (var b, M = new o(d.START, ""), y = null, P = [], T = new c(); M.type !== d.EOF;) {
              for (b = this._get_next_token(M, y); this._is_comment(b);) T.add(b), b = this._get_next_token(M, y);
              T.isEmpty() || (b.comments_before = T, T = new c()), b.parent = y, this._is_opening(b) ? (P.push(y), y = b) : y && this._is_closing(b, y) && (b.opened = y, y.closed = b, y = P.pop(), b.parent = y), b.previous = M, M.next = b, this.__tokens.add(b), M = b;
            }
            return this.__tokens;
          }, u.prototype._is_first_token = function () {
            return this.__tokens.isEmpty();
          }, u.prototype._reset = function () {}, u.prototype._get_next_token = function (b, M) {
            this._readWhitespace();
            var y = this._input.read(/.+/g);
            return y ? this._create_token(d.RAW, y) : this._create_token(d.EOF, "");
          }, u.prototype._is_comment = function (b) {
            return !1;
          }, u.prototype._is_opening = function (b) {
            return !1;
          }, u.prototype._is_closing = function (b, M) {
            return !1;
          }, u.prototype._create_token = function (b, M) {
            var y = new o(b, M, this._patterns.whitespace.newline_count, this._patterns.whitespace.whitespace_before_token);
            return y;
          }, u.prototype._readWhitespace = function () {
            return this._patterns.whitespace.read();
          }, r.exports.Tokenizer = u, r.exports.TOKEN = d;
        }), (function (r) {
          function s(a) {
            this.__tokens = [], this.__tokens_length = this.__tokens.length, this.__position = 0, this.__parent_token = a;
          }
          s.prototype.restart = function () {
            this.__position = 0;
          }, s.prototype.isEmpty = function () {
            return this.__tokens_length === 0;
          }, s.prototype.hasNext = function () {
            return this.__position < this.__tokens_length;
          }, s.prototype.next = function () {
            var a = null;
            return this.hasNext() && (a = this.__tokens[this.__position], this.__position += 1), a;
          }, s.prototype.peek = function (a) {
            var l = null;
            return a = a || 0, a += this.__position, a >= 0 && a < this.__tokens_length && (l = this.__tokens[a]), l;
          }, s.prototype.add = function (a) {
            this.__parent_token && (a.parent = this.__parent_token), this.__tokens.push(a), this.__tokens_length += 1;
          }, r.exports.TokenStream = s;
        }), (function (r, s, a) {
          var l = a(12).Pattern;
          function o(c, h) {
            l.call(this, c, h), h ? this._line_regexp = this._input.get_regexp(h._line_regexp) : this.__set_whitespace_patterns("", ""), this.newline_count = 0, this.whitespace_before_token = "";
          }
          o.prototype = new l(), o.prototype.__set_whitespace_patterns = function (c, h) {
            c += "\\t ", h += "\\n\\r", this._match_pattern = this._input.get_regexp("[" + c + h + "]+", !0), this._newline_regexp = this._input.get_regexp("\\r\\n|[" + h + "]");
          }, o.prototype.read = function () {
            this.newline_count = 0, this.whitespace_before_token = "";
            var c = this._input.read(this._match_pattern);
            if (c === " ") this.whitespace_before_token = " ";else if (c) {
              var h = this.__split(this._newline_regexp, c);
              this.newline_count = h.length - 1, this.whitespace_before_token = h[this.newline_count];
            }
            return c;
          }, o.prototype.matching = function (c, h) {
            var d = this._create();
            return d.__set_whitespace_patterns(c, h), d._update(), d;
          }, o.prototype._create = function () {
            return new o(this._input, this);
          }, o.prototype.__split = function (c, h) {
            c.lastIndex = 0;
            for (var d = 0, u = [], b = c.exec(h); b;) u.push(h.substring(d, b.index)), d = b.index + b[0].length, b = c.exec(h);
            return d < h.length ? u.push(h.substring(d, h.length)) : u.push(""), u;
          }, r.exports.WhitespacePattern = o;
        }), (function (r) {
          function s(a, l) {
            this._input = a, this._starting_pattern = null, this._match_pattern = null, this._until_pattern = null, this._until_after = !1, l && (this._starting_pattern = this._input.get_regexp(l._starting_pattern, !0), this._match_pattern = this._input.get_regexp(l._match_pattern, !0), this._until_pattern = this._input.get_regexp(l._until_pattern), this._until_after = l._until_after);
          }
          s.prototype.read = function () {
            var a = this._input.read(this._starting_pattern);
            return (!this._starting_pattern || a) && (a += this._input.read(this._match_pattern, this._until_pattern, this._until_after)), a;
          }, s.prototype.read_match = function () {
            return this._input.match(this._match_pattern);
          }, s.prototype.until_after = function (a) {
            var l = this._create();
            return l._until_after = !0, l._until_pattern = this._input.get_regexp(a), l._update(), l;
          }, s.prototype.until = function (a) {
            var l = this._create();
            return l._until_after = !1, l._until_pattern = this._input.get_regexp(a), l._update(), l;
          }, s.prototype.starting_with = function (a) {
            var l = this._create();
            return l._starting_pattern = this._input.get_regexp(a, !0), l._update(), l;
          }, s.prototype.matching = function (a) {
            var l = this._create();
            return l._match_pattern = this._input.get_regexp(a, !0), l._update(), l;
          }, s.prototype._create = function () {
            return new s(this._input, this);
          }, s.prototype._update = function () {}, r.exports.Pattern = s;
        }), (function (r) {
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
        }), (function (r, s, a) {
          var l = a(12).Pattern,
            o = {
              django: !1,
              erb: !1,
              handlebars: !1,
              php: !1,
              smarty: !1,
              angular: !1
            };
          function c(h, d) {
            l.call(this, h, d), this.__template_pattern = null, this._disabled = Object.assign({}, o), this._excluded = Object.assign({}, o), d && (this.__template_pattern = this._input.get_regexp(d.__template_pattern), this._excluded = Object.assign(this._excluded, d._excluded), this._disabled = Object.assign(this._disabled, d._disabled));
            var u = new l(h);
            this.__patterns = {
              handlebars_comment: u.starting_with(/{{!--/).until_after(/--}}/),
              handlebars_unescaped: u.starting_with(/{{{/).until_after(/}}}/),
              handlebars: u.starting_with(/{{/).until_after(/}}/),
              php: u.starting_with(/<\?(?:[= ]|php)/).until_after(/\?>/),
              erb: u.starting_with(/<%[^%]/).until_after(/[^%]%>/),
              django: u.starting_with(/{%/).until_after(/%}/),
              django_value: u.starting_with(/{{/).until_after(/}}/),
              django_comment: u.starting_with(/{#/).until_after(/#}/),
              smarty: u.starting_with(/{(?=[^}{\s\n])/).until_after(/[^\s\n]}/),
              smarty_comment: u.starting_with(/{\*/).until_after(/\*}/),
              smarty_literal: u.starting_with(/{literal}/).until_after(/{\/literal}/)
            };
          }
          c.prototype = new l(), c.prototype._create = function () {
            return new c(this._input, this);
          }, c.prototype._update = function () {
            this.__set_templated_pattern();
          }, c.prototype.disable = function (h) {
            var d = this._create();
            return d._disabled[h] = !0, d._update(), d;
          }, c.prototype.read_options = function (h) {
            var d = this._create();
            for (var u in o) d._disabled[u] = h.templating.indexOf(u) === -1;
            return d._update(), d;
          }, c.prototype.exclude = function (h) {
            var d = this._create();
            return d._excluded[h] = !0, d._update(), d;
          }, c.prototype.read = function () {
            var h = "";
            this._match_pattern ? h = this._input.read(this._starting_pattern) : h = this._input.read(this._starting_pattern, this.__template_pattern);
            for (var d = this._read_template(); d;) this._match_pattern ? d += this._input.read(this._match_pattern) : d += this._input.readUntil(this.__template_pattern), h += d, d = this._read_template();
            return this._until_after && (h += this._input.readUntilAfter(this._until_pattern)), h;
          }, c.prototype.__set_templated_pattern = function () {
            var h = [];
            this._disabled.php || h.push(this.__patterns.php._starting_pattern.source), this._disabled.handlebars || h.push(this.__patterns.handlebars._starting_pattern.source), this._disabled.angular || h.push(this.__patterns.handlebars._starting_pattern.source), this._disabled.erb || h.push(this.__patterns.erb._starting_pattern.source), this._disabled.django || (h.push(this.__patterns.django._starting_pattern.source), h.push(this.__patterns.django_value._starting_pattern.source), h.push(this.__patterns.django_comment._starting_pattern.source)), this._disabled.smarty || h.push(this.__patterns.smarty._starting_pattern.source), this._until_pattern && h.push(this._until_pattern.source), this.__template_pattern = this._input.get_regexp("(?:" + h.join("|") + ")");
          }, c.prototype._read_template = function () {
            var h = "",
              d = this._input.peek();
            if (d === "<") {
              var u = this._input.peek(1);
              !this._disabled.php && !this._excluded.php && u === "?" && (h = h || this.__patterns.php.read()), !this._disabled.erb && !this._excluded.erb && u === "%" && (h = h || this.__patterns.erb.read());
            } else d === "{" && (!this._disabled.handlebars && !this._excluded.handlebars && (h = h || this.__patterns.handlebars_comment.read(), h = h || this.__patterns.handlebars_unescaped.read(), h = h || this.__patterns.handlebars.read()), this._disabled.django || (!this._excluded.django && !this._excluded.handlebars && (h = h || this.__patterns.django_value.read()), this._excluded.django || (h = h || this.__patterns.django_comment.read(), h = h || this.__patterns.django.read())), this._disabled.smarty || this._disabled.django && this._disabled.handlebars && (h = h || this.__patterns.smarty_comment.read(), h = h || this.__patterns.smarty_literal.read(), h = h || this.__patterns.smarty.read()));
            return h;
          }, r.exports.TemplatablePattern = c;
        }),,,, (function (r, s, a) {
          var l = a(19).Beautifier,
            o = a(20).Options;
          function c(h, d, u, b) {
            var M = new l(h, d, u, b);
            return M.beautify();
          }
          r.exports = c, r.exports.defaultOptions = function () {
            return new o();
          };
        }