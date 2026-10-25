function (r, s, a) {
          var l = a(20).Options,
            o = a(2).Output,
            c = a(21).Tokenizer,
            h = a(21).TOKEN,
            d = /\r\n|[\r\n]/,
            u = /\r\n|[\r\n]/g,
            b = function (f, p) {
              this.indent_level = 0, this.alignment_size = 0, this.max_preserve_newlines = f.max_preserve_newlines, this.preserve_newlines = f.preserve_newlines, this._output = new o(f, p);
            };
          b.prototype.current_line_has_match = function (f) {
            return this._output.current_line.has_match(f);
          }, b.prototype.set_space_before_token = function (f, p) {
            this._output.space_before_token = f, this._output.non_breaking_space = p;
          }, b.prototype.set_wrap_point = function () {
            this._output.set_indent(this.indent_level, this.alignment_size), this._output.set_wrap_point();
          }, b.prototype.add_raw_token = function (f) {
            this._output.add_raw_token(f);
          }, b.prototype.print_preserved_newlines = function (f) {
            var p = 0;
            f.type !== h.TEXT && f.previous.type !== h.TEXT && (p = f.newlines ? 1 : 0), this.preserve_newlines && (p = f.newlines < this.max_preserve_newlines + 1 ? f.newlines : this.max_preserve_newlines + 1);
            for (var w = 0; w < p; w++) this.print_newline(w > 0);
            return p !== 0;
          }, b.prototype.traverse_whitespace = function (f) {
            return f.whitespace_before || f.newlines ? (this.print_preserved_newlines(f) || (this._output.space_before_token = !0), !0) : !1;
          }, b.prototype.previous_token_wrapped = function () {
            return this._output.previous_token_wrapped;
          }, b.prototype.print_newline = function (f) {
            this._output.add_new_line(f);
          }, b.prototype.print_token = function (f) {
            f.text && (this._output.set_indent(this.indent_level, this.alignment_size), this._output.add_token(f.text));
          }, b.prototype.indent = function () {
            this.indent_level++;
          }, b.prototype.deindent = function () {
            this.indent_level > 0 && (this.indent_level--, this._output.set_indent(this.indent_level, this.alignment_size));
          }, b.prototype.get_full_indent = function (f) {
            return f = this.indent_level + (f || 0), f < 1 ? "" : this._output.get_indent_string(f);
          };
          var M = function (f) {
              for (var p = null, w = f.next; w.type !== h.EOF && f.closed !== w;) {
                if (w.type === h.ATTRIBUTE && w.text === "type") {
                  w.next && w.next.type === h.EQUALS && w.next.next && w.next.next.type === h.VALUE && (p = w.next.next.text);
                  break;
                }
                w = w.next;
              }
              return p;
            },
            y = function (f, p) {
              var w = null,
                z = null;
              return p.closed ? (f === "script" ? w = "text/javascript" : f === "style" && (w = "text/css"), w = M(p) || w, w.search("text/css") > -1 ? z = "css" : w.search(/module|((text|application|dojo)\/(x-)?(javascript|ecmascript|jscript|livescript|(ld\+)?json|method|aspect))/) > -1 ? z = "javascript" : w.search(/(text|application|dojo)\/(x-)?(html)/) > -1 ? z = "html" : w.search(/test\/null/) > -1 && (z = "null"), z) : null;
            };
          function P(f, p) {
            return p.indexOf(f) !== -1;
          }
          function T(f, p, w) {
            this.parent = f || null, this.tag = p ? p.tag_name : "", this.indent_level = w || 0, this.parser_token = p || null;
          }
          function m(f) {
            this._printer = f, this._current_frame = null;
          }
          m.prototype.get_parser_token = function () {
            return this._current_frame ? this._current_frame.parser_token : null;
          }, m.prototype.record_tag = function (f) {
            var p = new T(this._current_frame, f, this._printer.indent_level);
            this._current_frame = p;
          }, m.prototype._try_pop_frame = function (f) {
            var p = null;
            return f && (p = f.parser_token, this._printer.indent_level = f.indent_level, this._current_frame = f.parent), p;
          }, m.prototype._get_frame = function (f, p) {
            for (var w = this._current_frame; w && f.indexOf(w.tag) === -1;) {
              if (p && p.indexOf(w.tag) !== -1) {
                w = null;
                break;
              }
              w = w.parent;
            }
            return w;
          }, m.prototype.try_pop = function (f, p) {
            var w = this._get_frame([f], p);
            return this._try_pop_frame(w);
          }, m.prototype.indent_to_tag = function (f) {
            var p = this._get_frame(f);
            p && (this._printer.indent_level = p.indent_level);
          };
          function v(f, p, w, z) {
            this._source_text = f || "", p = p || {}, this._js_beautify = w, this._css_beautify = z, this._tag_stack = null;
            var x = new l(p, "html");
            this._options = x, this._is_wrap_attributes_force = this._options.wrap_attributes.substr(0, 5) === "force", this._is_wrap_attributes_force_expand_multiline = this._options.wrap_attributes === "force-expand-multiline", this._is_wrap_attributes_force_aligned = this._options.wrap_attributes === "force-aligned", this._is_wrap_attributes_aligned_multiple = this._options.wrap_attributes === "aligned-multiple", this._is_wrap_attributes_preserve = this._options.wrap_attributes.substr(0, 8) === "preserve", this._is_wrap_attributes_preserve_aligned = this._options.wrap_attributes === "preserve-aligned";
          }
          v.prototype.beautify = function () {
            if (this._options.disabled) return this._source_text;
            var f = this._source_text,
              p = this._options.eol;
            this._options.eol === "auto" && (p = `
`, f && d.test(f) && (p = f.match(d)[0])), f = f.replace(u, `
`);
            var w = f.match(/^[\t ]*/)[0],
              z = {
                text: "",
                type: ""
              },
              x = new I(this._options),
              A = new b(this._options, w),
              H = new c(f, this._options).tokenize();
            this._tag_stack = new m(A);
            for (var B = null, S = H.next(); S.type !== h.EOF;) S.type === h.TAG_OPEN || S.type === h.COMMENT ? (B = this._handle_tag_open(A, S, x, z, H), x = B) : S.type === h.ATTRIBUTE || S.type === h.EQUALS || S.type === h.VALUE || S.type === h.TEXT && !x.tag_complete ? B = this._handle_inside_tag(A, S, x, z) : S.type === h.TAG_CLOSE ? B = this._handle_tag_close(A, S, x) : S.type === h.TEXT ? B = this._handle_text(A, S, x) : S.type === h.CONTROL_FLOW_OPEN ? B = this._handle_control_flow_open(A, S) : S.type === h.CONTROL_FLOW_CLOSE ? B = this._handle_control_flow_close(A, S) : A.add_raw_token(S), z = B, S = H.next();
            var E = A._output.get_code(p);
            return E;
          }, v.prototype._handle_control_flow_open = function (f, p) {
            var w = {
              text: p.text,
              type: p.type
            };
            return f.set_space_before_token(p.newlines || p.whitespace_before !== "", !0), p.newlines ? f.print_preserved_newlines(p) : f.set_space_before_token(p.newlines || p.whitespace_before !== "", !0), f.print_token(p), f.indent(), w;
          }, v.prototype._handle_control_flow_close = function (f, p) {
            var w = {
              text: p.text,
              type: p.type
            };
            return f.deindent(), p.newlines ? f.print_preserved_newlines(p) : f.set_space_before_token(p.newlines || p.whitespace_before !== "", !0), f.print_token(p), w;
          }, v.prototype._handle_tag_close = function (f, p, w) {
            var z = {
              text: p.text,
              type: p.type
            };
            return f.alignment_size = 0, w.tag_complete = !0, f.set_space_before_token(p.newlines || p.whitespace_before !== "", !0), w.is_unformatted ? f.add_raw_token(p) : (w.tag_start_char === "<" && (f.set_space_before_token(p.text[0] === "/", !0), this._is_wrap_attributes_force_expand_multiline && w.has_wrapped_attrs && f.print_newline(!1)), f.print_token(p)), w.indent_content && !(w.is_unformatted || w.is_content_unformatted) && (f.indent(), w.indent_content = !1), !w.is_inline_element && !(w.is_unformatted || w.is_content_unformatted) && f.set_wrap_point(), z;
          }, v.prototype._handle_inside_tag = function (f, p, w, z) {
            var x = w.has_wrapped_attrs,
              A = {
                text: p.text,
                type: p.type
              };
            return f.set_space_before_token(p.newlines || p.whitespace_before !== "", !0), w.is_unformatted ? f.add_raw_token(p) : w.tag_start_char === "{" && p.type === h.TEXT ? f.print_preserved_newlines(p) ? (p.newlines = 0, f.add_raw_token(p)) : f.print_token(p) : (p.type === h.ATTRIBUTE ? f.set_space_before_token(!0) : (p.type === h.EQUALS || p.type === h.VALUE && p.previous.type === h.EQUALS) && f.set_space_before_token(!1), p.type === h.ATTRIBUTE && w.tag_start_char === "<" && ((this._is_wrap_attributes_preserve || this._is_wrap_attributes_preserve_aligned) && (f.traverse_whitespace(p), x = x || p.newlines !== 0), this._is_wrap_attributes_force && w.attr_count >= this._options.wrap_attributes_min_attrs && (z.type !== h.TAG_OPEN || this._is_wrap_attributes_force_expand_multiline) && (f.print_newline(!1), x = !0)), f.print_token(p), x = x || f.previous_token_wrapped(), w.has_wrapped_attrs = x), A;
          }, v.prototype._handle_text = function (f, p, w) {
            var z = {
              text: p.text,
              type: "TK_CONTENT"
            };
            return w.custom_beautifier_name ? this._print_custom_beatifier_text(f, p, w) : w.is_unformatted || w.is_content_unformatted ? f.add_raw_token(p) : (f.traverse_whitespace(p), f.print_token(p)), z;
          }, v.prototype._print_custom_beatifier_text = function (f, p, w) {
            var z = this;
            if (p.text !== "") {
              var x = p.text,
                A,
                H = 1,
                B = "",
                S = "";
              w.custom_beautifier_name === "javascript" && typeof this._js_beautify == "function" ? A = this._js_beautify : w.custom_beautifier_name === "css" && typeof this._css_beautify == "function" ? A = this._css_beautify : w.custom_beautifier_name === "html" && (A = function (Y, ie) {
                var he = new v(Y, ie, z._js_beautify, z._css_beautify);
                return he.beautify();
              }), this._options.indent_scripts === "keep" ? H = 0 : this._options.indent_scripts === "separate" && (H = -f.indent_level);
              var E = f.get_full_indent(H);
              if (x = x.replace(/\n[ \t]*$/, ""), w.custom_beautifier_name !== "html" && x[0] === "<" && x.match(/^(<!--|<!\[CDATA\[)/)) {
                var R = /^(<!--[^\n]*|<!\[CDATA\[)(\n?)([ \t\n]*)([\s\S]*)(-->|]]>)$/.exec(x);
                if (!R) {
                  f.add_raw_token(p);
                  return;
                }
                B = E + R[1] + `
`, x = R[4], R[5] && (S = E + R[5]), x = x.replace(/\n[ \t]*$/, ""), (R[2] || R[3].indexOf(`
`) !== -1) && (R = R[3].match(/[ \t]+$/), R && (p.whitespace_before = R[0]));
              }
              if (x) if (A) {
                var j = function () {
                  this.eol = `
`;
                };
                j.prototype = this._options.raw_options;
                var V = new j();
                x = A(E + x, V);
              } else {
                var W = p.whitespace_before;
                W && (x = x.replace(new RegExp(`
(` + W + ")?", "g"), `
`)), x = E + x.replace(/\n/g, `
` + E);
              }
              B && (x ? x = B + x + `
` + S : x = B + S), f.print_newline(!1), x && (p.text = x, p.whitespace_before = "", p.newlines = 0, f.add_raw_token(p), f.print_newline(!0));
            }
          }, v.prototype._handle_tag_open = function (f, p, w, z, x) {
            var A = this._get_tag_open_token(p);
            if ((w.is_unformatted || w.is_content_unformatted) && !w.is_empty_element && p.type === h.TAG_OPEN && !A.is_start_tag ? (f.add_raw_token(p), A.start_tag_token = this._tag_stack.try_pop(A.tag_name)) : (f.traverse_whitespace(p), this._set_tag_position(f, p, A, w, z), A.is_inline_element || f.set_wrap_point(), f.print_token(p)), A.is_start_tag && this._is_wrap_attributes_force) {
              var H = 0,
                B;
              do B = x.peek(H), B.type === h.ATTRIBUTE && (A.attr_count += 1), H += 1; while (B.type !== h.EOF && B.type !== h.TAG_CLOSE);
            }
            return (this._is_wrap_attributes_force_aligned || this._is_wrap_attributes_aligned_multiple || this._is_wrap_attributes_preserve_aligned) && (A.alignment_size = p.text.length + 1), !A.tag_complete && !A.is_unformatted && (f.alignment_size = A.alignment_size), A;
          };
          var I = function (f, p, w) {
            if (this.parent = p || null, this.text = "", this.type = "TK_TAG_OPEN", this.tag_name = "", this.is_inline_element = !1, this.is_unformatted = !1, this.is_content_unformatted = !1, this.is_empty_element = !1, this.is_start_tag = !1, this.is_end_tag = !1, this.indent_content = !1, this.multiline_content = !1, this.custom_beautifier_name = null, this.start_tag_token = null, this.attr_count = 0, this.has_wrapped_attrs = !1, this.alignment_size = 0, this.tag_complete = !1, this.tag_start_char = "", this.tag_check = "", !w) this.tag_complete = !0;else {
              var z;
              this.tag_start_char = w.text[0], this.text = w.text, this.tag_start_char === "<" ? (z = w.text.match(/^<([^\s>]*)/), this.tag_check = z ? z[1] : "") : (z = w.text.match(/^{{~?(?:[\^]|#\*?)?([^\s}]+)/), this.tag_check = z ? z[1] : "", (w.text.startsWith("{{#>") || w.text.startsWith("{{~#>")) && this.tag_check[0] === ">" && (this.tag_check === ">" && w.next !== null ? this.tag_check = w.next.text.split(" ")[0] : this.tag_check = w.text.split(">")[1])), this.tag_check = this.tag_check.toLowerCase(), w.type === h.COMMENT && (this.tag_complete = !0), this.is_start_tag = this.tag_check.charAt(0) !== "/", this.tag_name = this.is_start_tag ? this.tag_check : this.tag_check.substr(1), this.is_end_tag = !this.is_start_tag || w.closed && w.closed.text === "/>";
              var x = 2;
              this.tag_start_char === "{" && this.text.length >= 3 && this.text.charAt(2) === "~" && (x = 3), this.is_end_tag = this.is_end_tag || this.tag_start_char === "{" && (!f.indent_handlebars || this.text.length < 3 || /[^#\^]/.test(this.text.charAt(x)));
            }
          };
          v.prototype._get_tag_open_token = function (f) {
            var p = new I(this._options, this._tag_stack.get_parser_token(), f);
            return p.alignment_size = this._options.wrap_attributes_indent_size, p.is_end_tag = p.is_end_tag || P(p.tag_check, this._options.void_elements), p.is_empty_element = p.tag_complete || p.is_start_tag && p.is_end_tag, p.is_unformatted = !p.tag_complete && P(p.tag_check, this._options.unformatted), p.is_content_unformatted = !p.is_empty_element && P(p.tag_check, this._options.content_unformatted), p.is_inline_element = P(p.tag_name, this._options.inline) || this._options.inline_custom_elements && p.tag_name.includes("-") || p.tag_start_char === "{", p;
          }, v.prototype._set_tag_position = function (f, p, w, z, x) {
            if (w.is_empty_element || (w.is_end_tag ? w.start_tag_token = this._tag_stack.try_pop(w.tag_name) : (this._do_optional_end_element(w) && (w.is_inline_element || f.print_newline(!1)), this._tag_stack.record_tag(w), (w.tag_name === "script" || w.tag_name === "style") && !(w.is_unformatted || w.is_content_unformatted) && (w.custom_beautifier_name = y(w.tag_check, p)))), P(w.tag_check, this._options.extra_liners) && (f.print_newline(!1), f._output.just_added_blankline() || f.print_newline(!0)), w.is_empty_element) {
              if (w.tag_start_char === "{" && w.tag_check === "else") {
                this._tag_stack.indent_to_tag(["if", "unless", "each"]), w.indent_content = !0;
                var A = f.current_line_has_match(/{{#if/);
                A || f.print_newline(!1);
              }
              w.tag_name === "!--" && x.type === h.TAG_CLOSE && z.is_end_tag && w.text.indexOf(`
`) === -1 || (w.is_inline_element || w.is_unformatted || f.print_newline(!1), this._calcluate_parent_multiline(f, w));
            } else if (w.is_end_tag) {
              var H = !1;
              H = w.start_tag_token && w.start_tag_token.multiline_content, H = H || !w.is_inline_element && !(z.is_inline_element || z.is_unformatted) && !(x.type === h.TAG_CLOSE && w.start_tag_token === z) && x.type !== "TK_CONTENT", (w.is_content_unformatted || w.is_unformatted) && (H = !1), H && f.print_newline(!1);
            } else w.indent_content = !w.custom_beautifier_name, w.tag_start_char === "<" && (w.tag_name === "html" ? w.indent_content = this._options.indent_inner_html : w.tag_name === "head" ? w.indent_content = this._options.indent_head_inner_html : w.tag_name === "body" && (w.indent_content = this._options.indent_body_inner_html)), !(w.is_inline_element || w.is_unformatted) && (x.type !== "TK_CONTENT" || w.is_content_unformatted) && f.print_newline(!1), this._calcluate_parent_multiline(f, w);
          }, v.prototype._calcluate_parent_multiline = function (f, p) {
            p.parent && f._output.just_added_newline() && !((p.is_inline_element || p.is_unformatted) && p.parent.is_inline_element) && (p.parent.multiline_content = !0);
          };
          var $ = ["address", "article", "aside", "blockquote", "details", "div", "dl", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "main", "menu", "nav", "ol", "p", "pre", "section", "table", "ul"],
            k = ["a", "audio", "del", "ins", "map", "noscript", "video"];
          v.prototype._do_optional_end_element = function (f) {
            var p = null;
            if (!(f.is_empty_element || !f.is_start_tag || !f.parent)) {
              if (f.tag_name === "body") p = p || this._tag_stack.try_pop("head");else if (f.tag_name === "li") p = p || this._tag_stack.try_pop("li", ["ol", "ul", "menu"]);else if (f.tag_name === "dd" || f.tag_name === "dt") p = p || this._tag_stack.try_pop("dt", ["dl"]), p = p || this._tag_stack.try_pop("dd", ["dl"]);else if (f.parent.tag_name === "p" && $.indexOf(f.tag_name) !== -1) {
                var w = f.parent.parent;
                (!w || k.indexOf(w.tag_name) === -1) && (p = p || this._tag_stack.try_pop("p"));
              } else f.tag_name === "rp" || f.tag_name === "rt" ? (p = p || this._tag_stack.try_pop("rt", ["ruby", "rtc"]), p = p || this._tag_stack.try_pop("rp", ["ruby", "rtc"])) : f.tag_name === "optgroup" ? p = p || this._tag_stack.try_pop("optgroup", ["select"]) : f.tag_name === "option" ? p = p || this._tag_stack.try_pop("option", ["select", "datalist", "optgroup"]) : f.tag_name === "colgroup" ? p = p || this._tag_stack.try_pop("caption", ["table"]) : f.tag_name === "thead" ? (p = p || this._tag_stack.try_pop("caption", ["table"]), p = p || this._tag_stack.try_pop("colgroup", ["table"])) : f.tag_name === "tbody" || f.tag_name === "tfoot" ? (p = p || this._tag_stack.try_pop("caption", ["table"]), p = p || this._tag_stack.try_pop("colgroup", ["table"]), p = p || this._tag_stack.try_pop("thead", ["table"]), p = p || this._tag_stack.try_pop("tbody", ["table"])) : f.tag_name === "tr" ? (p = p || this._tag_stack.try_pop("caption", ["table"]), p = p || this._tag_stack.try_pop("colgroup", ["table"]), p = p || this._tag_stack.try_pop("tr", ["table", "thead", "tbody", "tfoot"])) : (f.tag_name === "th" || f.tag_name === "td") && (p = p || this._tag_stack.try_pop("td", ["table", "thead", "tbody", "tfoot", "tr"]), p = p || this._tag_stack.try_pop("th", ["table", "thead", "tbody", "tfoot", "tr"]));
              return f.parent = this._tag_stack.get_parser_token(), p;
            }
          }, r.exports.Beautifier = v;
        }), (function (r, s, a) {
          var l = a(6).Options;
          function o(c) {
            l.call(this, c, "html"), this.templating.length === 1 && this.templating[0] === "auto" && (this.templating = ["django", "erb", "handlebars", "php"]), this.indent_inner_html = this._get_boolean("indent_inner_html"), this.indent_body_inner_html = this._get_boolean("indent_body_inner_html", !0), this.indent_head_inner_html = this._get_boolean("indent_head_inner_html", !0), this.indent_handlebars = this._get_boolean("indent_handlebars", !0), this.wrap_attributes = this._get_selection("wrap_attributes", ["auto", "force", "force-aligned", "force-expand-multiline", "aligned-multiple", "preserve", "preserve-aligned"]), this.wrap_attributes_min_attrs = this._get_number("wrap_attributes_min_attrs", 2), this.wrap_attributes_indent_size = this._get_number("wrap_attributes_indent_size", this.indent_size), this.extra_liners = this._get_array("extra_liners", ["head", "body", "/html"]), this.inline = this._get_array("inline", ["a", "abbr", "area", "audio", "b", "bdi", "bdo", "br", "button", "canvas", "cite", "code", "data", "datalist", "del", "dfn", "em", "embed", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "map", "mark", "math", "meter", "noscript", "object", "output", "progress", "q", "ruby", "s", "samp", "select", "small", "span", "strong", "sub", "sup", "svg", "template", "textarea", "time", "u", "var", "video", "wbr", "text", "acronym", "big", "strike", "tt"]), this.inline_custom_elements = this._get_boolean("inline_custom_elements", !0), this.void_elements = this._get_array("void_elements", ["area", "base", "br", "col", "embed", "hr", "img", "input", "keygen", "link", "menuitem", "meta", "param", "source", "track", "wbr", "!doctype", "?xml", "basefont", "isindex"]), this.unformatted = this._get_array("unformatted", []), this.content_unformatted = this._get_array("content_unformatted", ["pre", "textarea"]), this.unformatted_content_delimiter = this._get_characters("unformatted_content_delimiter"), this.indent_scripts = this._get_selection("indent_scripts", ["normal", "keep", "separate"]);
          }
          o.prototype = new l(), r.exports.Options = o;
        }), (function (r, s, a) {
          var l = a(9).Tokenizer,
            o = a(9).TOKEN,
            c = a(13).Directives,
            h = a(14).TemplatablePattern,
            d = a(12).Pattern,
            u = {
              TAG_OPEN: "TK_TAG_OPEN",
              TAG_CLOSE: "TK_TAG_CLOSE",
              CONTROL_FLOW_OPEN: "TK_CONTROL_FLOW_OPEN",
              CONTROL_FLOW_CLOSE: "TK_CONTROL_FLOW_CLOSE",
              ATTRIBUTE: "TK_ATTRIBUTE",
              EQUALS: "TK_EQUALS",
              VALUE: "TK_VALUE",
              COMMENT: "TK_COMMENT",
              TEXT: "TK_TEXT",
              UNKNOWN: "TK_UNKNOWN",
              START: o.START,
              RAW: o.RAW,
              EOF: o.EOF
            },
            b = new c(/<\!--/, /-->/),
            M = function (y, P) {
              l.call(this, y, P), this._current_tag_name = "";
              var T = new h(this._input).read_options(this._options),
                m = new d(this._input);
              if (this.__patterns = {
                word: T.until(/[\n\r\t <]/),
                word_control_flow_close_excluded: T.until(/[\n\r\t <}]/),
                single_quote: T.until_after(/'/),
                double_quote: T.until_after(/"/),
                attribute: T.until(/[\n\r\t =>]|\/>/),
                element_name: T.until(/[\n\r\t >\/]/),
                angular_control_flow_start: m.matching(/\@[a-zA-Z]+[^({]*[({]/),
                handlebars_comment: m.starting_with(/{{!--/).until_after(/--}}/),
                handlebars: m.starting_with(/{{/).until_after(/}}/),
                handlebars_open: m.until(/[\n\r\t }]/),
                handlebars_raw_close: m.until(/}}/),
                comment: m.starting_with(/<!--/).until_after(/-->/),
                cdata: m.starting_with(/<!\[CDATA\[/).until_after(/]]>/),
                conditional_comment: m.starting_with(/<!\[/).until_after(/]>/),
                processing: m.starting_with(/<\?/).until_after(/\?>/)
              }, this._options.indent_handlebars && (this.__patterns.word = this.__patterns.word.exclude("handlebars"), this.__patterns.word_control_flow_close_excluded = this.__patterns.word_control_flow_close_excluded.exclude("handlebars")), this._unformatted_content_delimiter = null, this._options.unformatted_content_delimiter) {
                var v = this._input.get_literal_regexp(this._options.unformatted_content_delimiter);
                this.__patterns.unformatted_content_delimiter = m.matching(v).until_after(v);
              }
            };
          M.prototype = new l(), M.prototype._is_comment = function (y) {
            return !1;
          }, M.prototype._is_opening = function (y) {
            return y.type === u.TAG_OPEN || y.type === u.CONTROL_FLOW_OPEN;
          }, M.prototype._is_closing = function (y, P) {
            return y.type === u.TAG_CLOSE && P && ((y.text === ">" || y.text === "/>") && P.text[0] === "<" || y.text === "}}" && P.text[0] === "{" && P.text[1] === "{") || y.type === u.CONTROL_FLOW_CLOSE && y.text === "}" && P.text.endsWith("{");
          }, M.prototype._reset = function () {
            this._current_tag_name = "";
          }, M.prototype._get_next_token = function (y, P) {
            var T = null;
            this._readWhitespace();
            var m = this._input.peek();
            return m === null ? this._create_token(u.EOF, "") : (T = T || this._read_open_handlebars(m, P), T = T || this._read_attribute(m, y, P), T = T || this._read_close(m, P), T = T || this._read_script_and_style(m, y), T = T || this._read_control_flows(m, P), T = T || this._read_raw_content(m, y, P), T = T || this._read_content_word(m, P), T = T || this._read_comment_or_cdata(m), T = T || this._read_processing(m), T = T || this._read_open(m, P), T = T || this._create_token(u.UNKNOWN, this._input.next()), T);
          }, M.prototype._read_comment_or_cdata = function (y) {
            var P = null,
              T = null,
              m = null;
            if (y === "<") {
              var v = this._input.peek(1);
              v === "!" && (T = this.__patterns.comment.read(), T ? (m = b.get_directives(T), m && m.ignore === "start" && (T += b.readIgnored(this._input))) : T = this.__patterns.cdata.read()), T && (P = this._create_token(u.COMMENT, T), P.directives = m);
            }
            return P;
          }, M.prototype._read_processing = function (y) {
            var P = null,
              T = null,
              m = null;
            if (y === "<") {
              var v = this._input.peek(1);
              (v === "!" || v === "?") && (T = this.__patterns.conditional_comment.read(), T = T || this.__patterns.processing.read()), T && (P = this._create_token(u.COMMENT, T), P.directives = m);
            }
            return P;
          }, M.prototype._read_open = function (y, P) {
            var T = null,
              m = null;
            return (!P || P.type === u.CONTROL_FLOW_OPEN) && y === "<" && (T = this._input.next(), this._input.peek() === "/" && (T += this._input.next()), T += this.__patterns.element_name.read(), m = this._create_token(u.TAG_OPEN, T)), m;
          }, M.prototype._read_open_handlebars = function (y, P) {
            var T = null,
              m = null;
            return (!P || P.type === u.CONTROL_FLOW_OPEN) && (this._options.templating.includes("angular") || this._options.indent_handlebars) && y === "{" && this._input.peek(1) === "{" && (this._options.indent_handlebars && this._input.peek(2) === "!" ? (T = this.__patterns.handlebars_comment.read(), T = T || this.__patterns.handlebars.read(), m = this._create_token(u.COMMENT, T)) : (T = this.__patterns.handlebars_open.read(), m = this._create_token(u.TAG_OPEN, T))), m;
          }, M.prototype._read_control_flows = function (y, P) {
            var T = "",
              m = null;
            if (!this._options.templating.includes("angular")) return m;
            if (y === "@") {
              if (T = this.__patterns.angular_control_flow_start.read(), T === "") return m;
              for (var v = T.endsWith("(") ? 1 : 0, I = 0; !(T.endsWith("{") && v === I);) {
                var $ = this._input.next();
                if ($ === null) break;
                $ === "(" ? v++ : $ === ")" && I++, T += $;
              }
              m = this._create_token(u.CONTROL_FLOW_OPEN, T);
            } else y === "}" && P && P.type === u.CONTROL_FLOW_OPEN && (T = this._input.next(), m = this._create_token(u.CONTROL_FLOW_CLOSE, T));
            return m;
          }, M.prototype._read_close = function (y, P) {
            var T = null,
              m = null;
            return P && P.type === u.TAG_OPEN && (P.text[0] === "<" && (y === ">" || y === "/" && this._input.peek(1) === ">") ? (T = this._input.next(), y === "/" && (T += this._input.next()), m = this._create_token(u.TAG_CLOSE, T)) : P.text[0] === "{" && y === "}" && this._input.peek(1) === "}" && (this._input.next(), this._input.next(), m = this._create_token(u.TAG_CLOSE, "}}"))), m;
          }, M.prototype._read_attribute = function (y, P, T) {
            var m = null,
              v = "";
            if (T && T.text[0] === "<") if (y === "=") m = this._create_token(u.EQUALS, this._input.next());else if (y === '"' || y === "'") {
              var I = this._input.next();
              y === '"' ? I += this.__patterns.double_quote.read() : I += this.__patterns.single_quote.read(), m = this._create_token(u.VALUE, I);
            } else v = this.__patterns.attribute.read(), v && (P.type === u.EQUALS ? m = this._create_token(u.VALUE, v) : m = this._create_token(u.ATTRIBUTE, v));
            return m;
          }, M.prototype._is_content_unformatted = function (y) {
            return this._options.void_elements.indexOf(y) === -1 && (this._options.content_unformatted.indexOf(y) !== -1 || this._options.unformatted.indexOf(y) !== -1);
          }, M.prototype._read_raw_content = function (y, P, T) {
            var m = "";
            if (T && T.text[0] === "{") m = this.__patterns.handlebars_raw_close.read();else if (P.type === u.TAG_CLOSE && P.opened.text[0] === "<" && P.text[0] !== "/") {
              var v = P.opened.text.substr(1).toLowerCase();
              this._is_content_unformatted(v) && (m = this._input.readUntil(new RegExp("</" + v + "[\\n\\r\\t ]*?>", "ig")));
            }
            return m ? this._create_token(u.TEXT, m) : null;
          }, M.prototype._read_script_and_style = function (y, P) {
            if (P.type === u.TAG_CLOSE && P.opened.text[0] === "<" && P.text[0] !== "/") {
              var T = P.opened.text.substr(1).toLowerCase();
              if (T === "script" || T === "style") {
                var m = this._read_comment_or_cdata(y);
                if (m) return m.type = u.TEXT, m;
                var v = this._input.readUntil(new RegExp("</" + T + "[\\n\\r\\t ]*?>", "ig"));
                if (v) return this._create_token(u.TEXT, v);
              }
            }
            return null;
          }, M.prototype._read_content_word = function (y, P) {
            var T = "";
            return this._options.unformatted_content_delimiter && y === this._options.unformatted_content_delimiter[0] && (T = this.__patterns.unformatted_content_delimiter.read()), T || (T = P && P.type === u.CONTROL_FLOW_OPEN ? this.__patterns.word_control_flow_close_excluded.read() : this.__patterns.word.read()), T ? this._create_token(u.TEXT, T) : null;
          }, r.exports.Tokenizer = M, r.exports.TOKEN = u;
        }