var require_html = __commonJS({
  "node_modules/node-html-parser/dist/nodes/html.js"(exports) {
    "use strict";

    var __extends = exports && exports.__extends || /* @__PURE__ */(function () {
      var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf || {
          __proto__: []
        } instanceof Array && function (d2, b2) {
          d2.__proto__ = b2;
        } || function (d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      return function (d, b) {
        if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function () {
      __assign = Object.assign || function (t8) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t8[p] = s[p];
        }
        return t8;
      };
      return __assign.apply(this, arguments);
    };
    var __spreadArray = exports && exports.__spreadArray || function (to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    var __importDefault = exports && exports.__importDefault || function (mod) {
      return mod && mod.__esModule ? mod : {
        "default": mod
      };
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.parse = exports.base_parse = void 0;
    var css_select_1 = require_lib7();
    var he_1 = __importDefault(require_he());
    var back_1 = __importDefault(require_back());
    var matcher_1 = __importDefault(require_matcher());
    var void_tag_1 = __importDefault(require_void_tag());
    var comment_1 = __importDefault(require_comment());
    var node_1 = __importDefault(require_node4());
    var text_1 = __importDefault(require_text());
    var type_1 = __importDefault(require_type());
    function decode(val) {
      return JSON.parse(JSON.stringify(he_1.default.decode(val)));
    }
    var Htags = ["h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup"];
    var Dtags = ["details", "dialog", "dd", "div", "dt"];
    var Ftags = ["fieldset", "figcaption", "figure", "footer", "form"];
    var tableTags = ["table", "td", "tr"];
    var htmlTags = ["address", "article", "aside", "blockquote", "br", "hr", "li", "main", "nav", "ol", "p", "pre", "section", "ul"];
    var kBlockElements = /* @__PURE__ */new Set();
    function addToKBlockElement() {
      var args = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
      }
      var addToSet = function (array) {
        for (var index = 0; index < array.length; index++) {
          var element = array[index];
          kBlockElements.add(element);
          kBlockElements.add(element.toUpperCase());
        }
      };
      for (var _a3 = 0, args_1 = args; _a3 < args_1.length; _a3++) {
        var arg = args_1[_a3];
        addToSet(arg);
      }
    }
    addToKBlockElement(Htags, Dtags, Ftags, tableTags, htmlTags);
    var DOMTokenList = /** @class */
    (function () {
      function DOMTokenList2(valuesInit, afterUpdate) {
        if (valuesInit === void 0) {
          valuesInit = [];
        }
        if (afterUpdate === void 0) {
          afterUpdate = function () {
            return null;
          };
        }
        this._set = new Set(valuesInit);
        this._afterUpdate = afterUpdate;
      }
      DOMTokenList2.prototype._validate = function (c) {
        if (/\s/.test(c)) {
          throw new Error("DOMException in DOMTokenList.add: The token '".concat(c, "' contains HTML space characters, which are not valid in tokens."));
        }
      };
      DOMTokenList2.prototype.add = function (c) {
        this._validate(c);
        this._set.add(c);
        this._afterUpdate(this);
      };
      DOMTokenList2.prototype.replace = function (c1, c2) {
        this._validate(c2);
        this._set.delete(c1);
        this._set.add(c2);
        this._afterUpdate(this);
      };
      DOMTokenList2.prototype.remove = function (c) {
        this._set.delete(c) && this._afterUpdate(this);
      };
      DOMTokenList2.prototype.toggle = function (c) {
        this._validate(c);
        if (this._set.has(c)) this._set.delete(c);else this._set.add(c);
        this._afterUpdate(this);
      };
      DOMTokenList2.prototype.contains = function (c) {
        return this._set.has(c);
      };
      Object.defineProperty(DOMTokenList2.prototype, "length", {
        get: function () {
          return this._set.size;
        },
        enumerable: false,
        configurable: true
      });
      DOMTokenList2.prototype.values = function () {
        return this._set.values();
      };
      Object.defineProperty(DOMTokenList2.prototype, "value", {
        get: function () {
          return Array.from(this._set.values());
        },
        enumerable: false,
        configurable: true
      });
      DOMTokenList2.prototype.toString = function () {
        return Array.from(this._set.values()).join(" ");
      };
      return DOMTokenList2;
    })();
    var HTMLElement3 = /** @class */
    (function (_super) {
      __extends(HTMLElement4, _super);
      function HTMLElement4(tagName, keyAttrs, rawAttrs, parentNode, range, voidTag, _parseOptions) {
        if (rawAttrs === void 0) {
          rawAttrs = "";
        }
        if (parentNode === void 0) {
          parentNode = null;
        }
        if (voidTag === void 0) {
          voidTag = new void_tag_1.default();
        }
        if (_parseOptions === void 0) {
          _parseOptions = {};
        }
        var _this = _super.call(this, parentNode, range) || this;
        _this.rawAttrs = rawAttrs;
        _this.voidTag = voidTag;
        _this.nodeType = type_1.default.ELEMENT_NODE;
        _this.rawTagName = tagName;
        _this.rawAttrs = rawAttrs || "";
        _this.id = keyAttrs.id || "";
        _this.childNodes = [];
        _this._parseOptions = _parseOptions;
        _this.classList = new DOMTokenList(keyAttrs.class ? keyAttrs.class.split(/\s+/) : [], function (classList) {
          return _this.setAttribute("class", classList.toString());
        }
        // eslint-disable-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        );
        if (keyAttrs.id) {
          if (!rawAttrs) {
            _this.rawAttrs = 'id="'.concat(keyAttrs.id, '"');
          }
        }
        if (keyAttrs.class) {
          if (!rawAttrs) {
            var cls = 'class="'.concat(_this.classList.toString(), '"');
            if (_this.rawAttrs) {
              _this.rawAttrs += " ".concat(cls);
            } else {
              _this.rawAttrs = cls;
            }
          }
        }
        return _this;
      }
      HTMLElement4.prototype.quoteAttribute = function (attr) {
        if (attr == null) {
          return "null";
        }
        return JSON.stringify(attr.replace(/"/g, "&quot;")).replace(/\\t/g, "	").replace(/\\n/g, "\n").replace(/\\r/g, "\r").replace(/\\/g, "");
      };
      HTMLElement4.prototype.removeChild = function (node) {
        this.childNodes = this.childNodes.filter(function (child) {
          return child !== node;
        });
        return this;
      };
      HTMLElement4.prototype.exchangeChild = function (oldNode, newNode) {
        var children = this.childNodes;
        this.childNodes = children.map(function (child) {
          if (child === oldNode) {
            return newNode;
          }
          return child;
        });
        return this;
      };
      Object.defineProperty(HTMLElement4.prototype, "tagName", {
        get: function () {
          return this.rawTagName ? this.rawTagName.toUpperCase() : this.rawTagName;
        },
        set: function (newname) {
          this.rawTagName = newname.toLowerCase();
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "localName", {
        get: function () {
          return this.rawTagName.toLowerCase();
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "isVoidElement", {
        get: function () {
          return this.voidTag.isVoidElement(this.localName);
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "rawText", {
        /**
         * Get escpaed (as-it) text value of current node and its children.
         * @return {string} text content
         */
        get: function () {
          if (/^br$/i.test(this.rawTagName)) {
            return "\n";
          }
          return this.childNodes.reduce(function (pre, cur) {
            return pre += cur.rawText;
          }, "");
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "textContent", {
        get: function () {
          return decode(this.rawText);
        },
        set: function (val) {
          var content = [new text_1.default(val, this)];
          this.childNodes = content;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "text", {
        /**
         * Get unescaped text value of current node and its children.
         * @return {string} text content
         */
        get: function () {
          return decode(this.rawText);
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "structuredText", {
        /**
         * Get structured Text (with '\n' etc.)
         * @return {string} structured text
         */
        get: function () {
          var currentBlock = [];
          var blocks = [currentBlock];
          function dfs(node) {
            if (node.nodeType === type_1.default.ELEMENT_NODE) {
              if (kBlockElements.has(node.rawTagName)) {
                if (currentBlock.length > 0) {
                  blocks.push(currentBlock = []);
                }
                node.childNodes.forEach(dfs);
                if (currentBlock.length > 0) {
                  blocks.push(currentBlock = []);
                }
              } else {
                node.childNodes.forEach(dfs);
              }
            } else if (node.nodeType === type_1.default.TEXT_NODE) {
              if (node.isWhitespace) {
                currentBlock.prependWhitespace = true;
              } else {
                var text = node.trimmedText;
                if (currentBlock.prependWhitespace) {
                  text = " ".concat(text);
                  currentBlock.prependWhitespace = false;
                }
                currentBlock.push(text);
              }
            }
          }
          dfs(this);
          return blocks.map(function (block) {
            return block.join("").replace(/\s{2,}/g, " ");
          }).join("\n").replace(/\s+$/, "");
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.toString = function () {
        var tag = this.rawTagName;
        if (tag) {
          var attrs = this.rawAttrs ? " ".concat(this.rawAttrs) : "";
          return this.voidTag.formatNode(tag, attrs, this.innerHTML);
        }
        return this.innerHTML;
      };
      Object.defineProperty(HTMLElement4.prototype, "innerHTML", {
        get: function () {
          return this.childNodes.map(function (child) {
            return child.toString();
          }).join("");
        },
        set: function (content) {
          var r2 = parse3(content, this._parseOptions);
          var nodes = r2.childNodes.length ? r2.childNodes : [new text_1.default(content, this)];
          resetParent(nodes, this);
          resetParent(this.childNodes, null);
          this.childNodes = nodes;
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.set_content = function (content, options) {
        if (options === void 0) {
          options = {};
        }
        if (content instanceof node_1.default) {
          content = [content];
        } else if (typeof content == "string") {
          options = __assign(__assign({}, this._parseOptions), options);
          var r2 = parse3(content, options);
          content = r2.childNodes.length ? r2.childNodes : [new text_1.default(r2.innerHTML, this)];
        }
        resetParent(this.childNodes, null);
        resetParent(content, this);
        this.childNodes = content;
        return this;
      };
      HTMLElement4.prototype.replaceWith = function () {
        var _this = this;
        var nodes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          nodes[_i] = arguments[_i];
        }
        var parent = this.parentNode;
        var content = nodes.map(function (node) {
          if (node instanceof node_1.default) {
            return [node];
          } else if (typeof node == "string") {
            var r2 = parse3(node, _this._parseOptions);
            return r2.childNodes.length ? r2.childNodes : [new text_1.default(node, _this)];
          }
          return [];
        }).flat();
        var idx = parent.childNodes.findIndex(function (child) {
          return child === _this;
        });
        resetParent([this], null);
        parent.childNodes = __spreadArray(__spreadArray(__spreadArray([], parent.childNodes.slice(0, idx), true), resetParent(content, parent), true), parent.childNodes.slice(idx + 1), true);
        return this;
      };
      Object.defineProperty(HTMLElement4.prototype, "outerHTML", {
        get: function () {
          return this.toString();
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.trimRight = function (pattern) {
        for (var i = 0; i < this.childNodes.length; i++) {
          var childNode = this.childNodes[i];
          if (childNode.nodeType === type_1.default.ELEMENT_NODE) {
            childNode.trimRight(pattern);
          } else {
            var index = childNode.rawText.search(pattern);
            if (index > -1) {
              childNode.rawText = childNode.rawText.substr(0, index);
              this.childNodes.length = i + 1;
            }
          }
        }
        return this;
      };
      Object.defineProperty(HTMLElement4.prototype, "structure", {
        /**
         * Get DOM structure
         * @return {string} structure
         */
        get: function () {
          var res = [];
          var indention = 0;
          function write(str) {
            res.push("  ".repeat(indention) + str);
          }
          function dfs(node) {
            var idStr = node.id ? "#".concat(node.id) : "";
            var classStr = node.classList.length ? ".".concat(node.classList.value.join(".")) : "";
            write("".concat(node.rawTagName).concat(idStr).concat(classStr));
            indention++;
            node.childNodes.forEach(function (childNode) {
              if (childNode.nodeType === type_1.default.ELEMENT_NODE) {
                dfs(childNode);
              } else if (childNode.nodeType === type_1.default.TEXT_NODE) {
                if (!childNode.isWhitespace) {
                  write("#text");
                }
              }
            });
            indention--;
          }
          dfs(this);
          return res.join("\n");
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.removeWhitespace = function () {
        var _this = this;
        var o = 0;
        this.childNodes.forEach(function (node) {
          if (node.nodeType === type_1.default.TEXT_NODE) {
            if (node.isWhitespace) {
              return;
            }
            node.rawText = node.trimmedRawText;
          } else if (node.nodeType === type_1.default.ELEMENT_NODE) {
            node.removeWhitespace();
          }
          _this.childNodes[o++] = node;
        });
        this.childNodes.length = o;
        return this;
      };
      HTMLElement4.prototype.querySelectorAll = function (selector) {
        return (0, css_select_1.selectAll)(selector, this, {
          xmlMode: true,
          adapter: matcher_1.default
        });
      };
      HTMLElement4.prototype.querySelector = function (selector) {
        return (0, css_select_1.selectOne)(selector, this, {
          xmlMode: true,
          adapter: matcher_1.default
        });
      };
      HTMLElement4.prototype.getElementsByTagName = function (tagName) {
        var upperCasedTagName = tagName.toUpperCase();
        var re = [];
        var stack = [];
        var currentNodeReference = this;
        var index = 0;
        while (index !== void 0) {
          var child = void 0;
          do {
            child = currentNodeReference.childNodes[index++];
          } while (index < currentNodeReference.childNodes.length && child === void 0);
          if (child === void 0) {
            currentNodeReference = currentNodeReference.parentNode;
            index = stack.pop();
            continue;
          }
          if (child.nodeType === type_1.default.ELEMENT_NODE) {
            if (tagName === "*" || child.tagName === upperCasedTagName) re.push(child);
            if (child.childNodes.length > 0) {
              stack.push(index);
              currentNodeReference = child;
              index = 0;
            }
          }
        }
        return re;
      };
      HTMLElement4.prototype.getElementById = function (id) {
        var stack = [];
        var currentNodeReference = this;
        var index = 0;
        while (index !== void 0) {
          var child = void 0;
          do {
            child = currentNodeReference.childNodes[index++];
          } while (index < currentNodeReference.childNodes.length && child === void 0);
          if (child === void 0) {
            currentNodeReference = currentNodeReference.parentNode;
            index = stack.pop();
            continue;
          }
          if (child.nodeType === type_1.default.ELEMENT_NODE) {
            if (child.id === id) {
              return child;
            }
            ;
            if (child.childNodes.length > 0) {
              stack.push(index);
              currentNodeReference = child;
              index = 0;
            }
          }
        }
        return null;
      };
      HTMLElement4.prototype.closest = function (selector) {
        var mapChild = /* @__PURE__ */new Map();
        var el = this;
        var old = null;
        function findOne(test, elems) {
          var elem = null;
          for (var i = 0, l = elems.length; i < l && !elem; i++) {
            var el_1 = elems[i];
            if (test(el_1)) {
              elem = el_1;
            } else {
              var child = mapChild.get(el_1);
              if (child) {
                elem = findOne(test, [child]);
              }
            }
          }
          return elem;
        }
        while (el) {
          mapChild.set(el, old);
          old = el;
          el = el.parentNode;
        }
        el = this;
        while (el) {
          var e = (0, css_select_1.selectOne)(selector, el, {
            xmlMode: true,
            adapter: __assign(__assign({}, matcher_1.default), {
              getChildren: function (node) {
                var child = mapChild.get(node);
                return child && [child];
              },
              getSiblings: function (node) {
                return [node];
              },
              findOne,
              findAll: function () {
                return [];
              }
            })
          });
          if (e) {
            return e;
          }
          el = el.parentNode;
        }
        return null;
      };
      HTMLElement4.prototype.appendChild = function (node) {
        node.remove();
        this.childNodes.push(node);
        node.parentNode = this;
        return node;
      };
      Object.defineProperty(HTMLElement4.prototype, "firstChild", {
        /**
         * Get first child node
         * @return {Node | undefined} first child node; or undefined if none
         */
        get: function () {
          return this.childNodes[0];
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "lastChild", {
        /**
         * Get last child node
         * @return {Node | undefined} last child node; or undefined if none
         */
        get: function () {
          return (0, back_1.default)(this.childNodes);
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "attrs", {
        /**
         * Get attributes
         * @access private
         * @return {Object} parsed and unescaped attributes
         */
        get: function () {
          if (this._attrs) {
            return this._attrs;
          }
          this._attrs = {};
          var attrs = this.rawAttributes;
          for (var key in attrs) {
            var val = attrs[key] || "";
            this._attrs[key.toLowerCase()] = decode(val);
          }
          return this._attrs;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "attributes", {
        get: function () {
          var ret_attrs = {};
          var attrs = this.rawAttributes;
          for (var key in attrs) {
            var val = attrs[key] || "";
            ret_attrs[key] = decode(val);
          }
          return ret_attrs;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "rawAttributes", {
        /**
         * Get escaped (as-is) attributes
         * @return {Object} parsed attributes
         */
        get: function () {
          if (this._rawAttrs) {
            return this._rawAttrs;
          }
          var attrs = {};
          if (this.rawAttrs) {
            var re = /([a-zA-Z()[\]#@$.?:][a-zA-Z0-9-_:()[\]#]*)(?:\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+))?/g;
            var match = void 0;
            while (match = re.exec(this.rawAttrs)) {
              var key = match[1];
              var val = match[2] || null;
              if (val && (val[0] === "'" || val[0] === '"')) val = val.slice(1, val.length - 1);
              attrs[key] = attrs[key] || val;
            }
          }
          this._rawAttrs = attrs;
          return attrs;
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.removeAttribute = function (key) {
        var _this = this;
        var attrs = this.rawAttributes;
        delete attrs[key];
        if (this._attrs) {
          delete this._attrs[key];
        }
        this.rawAttrs = Object.keys(attrs).map(function (name) {
          var val = _this.quoteAttribute(attrs[name]);
          if (val === "null" || val === '""') return name;
          return "".concat(name, "=").concat(val);
        }).join(" ");
        if (key === "id") {
          this.id = "";
        }
        return this;
      };
      HTMLElement4.prototype.hasAttribute = function (key) {
        return key.toLowerCase() in this.attrs;
      };
      HTMLElement4.prototype.getAttribute = function (key) {
        return this.attrs[key.toLowerCase()];
      };
      HTMLElement4.prototype.setAttribute = function (key, value) {
        var _this = this;
        if (arguments.length < 2) {
          throw new Error("Failed to execute 'setAttribute' on 'Element'");
        }
        var k2 = key.toLowerCase();
        var attrs = this.rawAttributes;
        for (var k in attrs) {
          if (k.toLowerCase() === k2) {
            key = k;
            break;
          }
        }
        attrs[key] = String(value);
        if (this._attrs) {
          this._attrs[k2] = decode(attrs[key]);
        }
        this.rawAttrs = Object.keys(attrs).map(function (name) {
          var val = _this.quoteAttribute(attrs[name]);
          if (val === "null" || val === '""') return name;
          return "".concat(name, "=").concat(val);
        }).join(" ");
        if (key === "id") {
          this.id = value;
        }
        return this;
      };
      HTMLElement4.prototype.setAttributes = function (attributes) {
        var _this = this;
        if (this._attrs) {
          delete this._attrs;
        }
        if (this._rawAttrs) {
          delete this._rawAttrs;
        }
        this.rawAttrs = Object.keys(attributes).map(function (name) {
          var val = attributes[name];
          if (val === "null" || val === '""') return name;
          return "".concat(name, "=").concat(_this.quoteAttribute(String(val)));
        }).join(" ");
        return this;
      };
      HTMLElement4.prototype.insertAdjacentHTML = function (where, html) {
        var _a3, _b, _c;
        var _this = this;
        if (arguments.length < 2) {
          throw new Error("2 arguments required");
        }
        var p = parse3(html, this._parseOptions);
        if (where === "afterend") {
          var idx = this.parentNode.childNodes.findIndex(function (child) {
            return child === _this;
          });
          resetParent(p.childNodes, this.parentNode);
          (_a3 = this.parentNode.childNodes).splice.apply(_a3, __spreadArray([idx + 1, 0], p.childNodes, false));
        } else if (where === "afterbegin") {
          resetParent(p.childNodes, this);
          (_b = this.childNodes).unshift.apply(_b, p.childNodes);
        } else if (where === "beforeend") {
          p.childNodes.forEach(function (n) {
            _this.appendChild(n);
          });
        } else if (where === "beforebegin") {
          var idx = this.parentNode.childNodes.findIndex(function (child) {
            return child === _this;
          });
          resetParent(p.childNodes, this.parentNode);
          (_c = this.parentNode.childNodes).splice.apply(_c, __spreadArray([idx, 0], p.childNodes, false));
        } else {
          throw new Error("The value provided ('".concat(where, "') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'"));
        }
        return this;
      };
      Object.defineProperty(HTMLElement4.prototype, "nextSibling", {
        get: function () {
          if (this.parentNode) {
            var children = this.parentNode.childNodes;
            var i = 0;
            while (i < children.length) {
              var child = children[i++];
              if (this === child) return children[i] || null;
            }
            return null;
          }
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "nextElementSibling", {
        get: function () {
          if (this.parentNode) {
            var children = this.parentNode.childNodes;
            var i = 0;
            var find = false;
            while (i < children.length) {
              var child = children[i++];
              if (find) {
                if (child instanceof HTMLElement4) {
                  return child || null;
                }
              } else if (this === child) {
                find = true;
              }
            }
            return null;
          }
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "previousSibling", {
        get: function () {
          if (this.parentNode) {
            var children = this.parentNode.childNodes;
            var i = children.length;
            while (i > 0) {
              var child = children[--i];
              if (this === child) return children[i - 1] || null;
            }
            return null;
          }
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "previousElementSibling", {
        get: function () {
          if (this.parentNode) {
            var children = this.parentNode.childNodes;
            var i = children.length;
            var find = false;
            while (i > 0) {
              var child = children[--i];
              if (find) {
                if (child instanceof HTMLElement4) {
                  return child || null;
                }
              } else if (this === child) {
                find = true;
              }
            }
            return null;
          }
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(HTMLElement4.prototype, "classNames", {
        get: function () {
          return this.classList.toString();
        },
        enumerable: false,
        configurable: true
      });
      HTMLElement4.prototype.clone = function () {
        return parse3(this.toString(), this._parseOptions).firstChild;
      };
      return HTMLElement4;
    })(node_1.default);
    exports.default = HTMLElement3;
    var kMarkupPattern = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/g;
    var kAttributePattern = /(?:^|\s)(id|class)\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+)/gi;
    var kElementsClosedByOpening = {
      li: {
        li: true,
        LI: true
      },
      LI: {
        li: true,
        LI: true
      },
      p: {
        p: true,
        div: true,
        P: true,
        DIV: true
      },
      P: {
        p: true,
        div: true,
        P: true,
        DIV: true
      },
      b: {
        div: true,
        DIV: true
      },
      B: {
        div: true,
        DIV: true
      },
      td: {
        td: true,
        th: true,
        TD: true,
        TH: true
      },
      TD: {
        td: true,
        th: true,
        TD: true,
        TH: true
      },
      th: {
        td: true,
        th: true,
        TD: true,
        TH: true
      },
      TH: {
        td: true,
        th: true,
        TD: true,
        TH: true
      },
      h1: {
        h1: true,
        H1: true
      },
      H1: {
        h1: true,
        H1: true
      },
      h2: {
        h2: true,
        H2: true
      },
      H2: {
        h2: true,
        H2: true
      },
      h3: {
        h3: true,
        H3: true
      },
      H3: {
        h3: true,
        H3: true
      },
      h4: {
        h4: true,
        H4: true
      },
      H4: {
        h4: true,
        H4: true
      },
      h5: {
        h5: true,
        H5: true
      },
      H5: {
        h5: true,
        H5: true
      },
      h6: {
        h6: true,
        H6: true
      },
      H6: {
        h6: true,
        H6: true
      }
    };
    var kElementsClosedByClosing = {
      li: {
        ul: true,
        ol: true,
        UL: true,
        OL: true
      },
      LI: {
        ul: true,
        ol: true,
        UL: true,
        OL: true
      },
      a: {
        div: true,
        DIV: true
      },
      A: {
        div: true,
        DIV: true
      },
      b: {
        div: true,
        DIV: true
      },
      B: {
        div: true,
        DIV: true
      },
      i: {
        div: true,
        DIV: true
      },
      I: {
        div: true,
        DIV: true
      },
      p: {
        div: true,
        DIV: true
      },
      P: {
        div: true,
        DIV: true
      },
      td: {
        tr: true,
        table: true,
        TR: true,
        TABLE: true
      },
      TD: {
        tr: true,
        table: true,
        TR: true,
        TABLE: true
      },
      th: {
        tr: true,
        table: true,
        TR: true,
        TABLE: true
      },
      TH: {
        tr: true,
        table: true,
        TR: true,
        TABLE: true
      }
    };
    var frameflag = "documentfragmentcontainer";
    function base_parse(data, options) {
      var _a3, _b;
      if (options === void 0) {
        options = {};
      }
      var voidTag = new void_tag_1.default((_a3 = options === null || options === void 0 ? void 0 : options.voidTag) === null || _a3 === void 0 ? void 0 : _a3.closingSlash, (_b = options === null || options === void 0 ? void 0 : options.voidTag) === null || _b === void 0 ? void 0 : _b.tags);
      var elements = options.blockTextElements || {
        script: true,
        noscript: true,
        style: true,
        pre: true
      };
      var element_names = Object.keys(elements);
      var kBlockTextElements = element_names.map(function (it) {
        return new RegExp("^".concat(it, "$"), "i");
      });
      var kIgnoreElements = element_names.filter(function (it) {
        return Boolean(elements[it]);
      }).map(function (it) {
        return new RegExp("^".concat(it, "$"), "i");
      });
      function element_should_be_ignore(tag) {
        return kIgnoreElements.some(function (it) {
          return it.test(tag);
        });
      }
      function is_block_text_element(tag) {
        return kBlockTextElements.some(function (it) {
          return it.test(tag);
        });
      }
      var createRange = function (startPos, endPos) {
        return [startPos - frameFlagOffset, endPos - frameFlagOffset];
      };
      var root = new HTMLElement3(null, {}, "", null, [0, data.length], voidTag, options);
      var currentParent = root;
      var stack = [root];
      var lastTextPos = -1;
      var noNestedTagIndex = void 0;
      var match;
      data = "<".concat(frameflag, ">").concat(data, "</").concat(frameflag, ">");
      var lowerCaseTagName = options.lowerCaseTagName,
        fixNestedATags = options.fixNestedATags;
      var dataEndPos = data.length - (frameflag.length + 2);
      var frameFlagOffset = frameflag.length + 2;
      while (match = kMarkupPattern.exec(data)) {
        var matchText = match[0],
          leadingSlash = match[1],
          tagName = match[2],
          attributes = match[3],
          closingSlash = match[4];
        var matchLength = matchText.length;
        var tagStartPos = kMarkupPattern.lastIndex - matchLength;
        var tagEndPos = kMarkupPattern.lastIndex;
        if (lastTextPos > -1) {
          if (lastTextPos + matchLength < tagEndPos) {
            var text = data.substring(lastTextPos, tagStartPos);
            currentParent.appendChild(new text_1.default(text, currentParent, createRange(lastTextPos, tagStartPos)));
          }
        }
        lastTextPos = kMarkupPattern.lastIndex;
        if (tagName === frameflag) continue;
        if (matchText[1] === "!") {
          if (options.comment) {
            var text = data.substring(tagStartPos + 4, tagEndPos - 3);
            currentParent.appendChild(new comment_1.default(text, currentParent, createRange(tagStartPos, tagEndPos)));
          }
          continue;
        }
        if (lowerCaseTagName) tagName = tagName.toLowerCase();
        if (!leadingSlash) {
          var attrs = {};
          for (var attMatch = void 0; attMatch = kAttributePattern.exec(attributes);) {
            var key = attMatch[1],
              val = attMatch[2];
            var isQuoted = val[0] === "'" || val[0] === '"';
            attrs[key.toLowerCase()] = isQuoted ? val.slice(1, val.length - 1) : val;
          }
          var parentTagName = currentParent.rawTagName;
          if (!closingSlash && kElementsClosedByOpening[parentTagName]) {
            if (kElementsClosedByOpening[parentTagName][tagName]) {
              stack.pop();
              currentParent = (0, back_1.default)(stack);
            }
          }
          if (fixNestedATags && (tagName === "a" || tagName === "A")) {
            if (noNestedTagIndex !== void 0) {
              stack.splice(noNestedTagIndex);
              currentParent = (0, back_1.default)(stack);
            }
            noNestedTagIndex = stack.length;
          }
          var tagEndPos_1 = kMarkupPattern.lastIndex;
          var tagStartPos_1 = tagEndPos_1 - matchLength;
          currentParent = currentParent.appendChild(
          // Initialize range (end position updated later for closed tags)
          new HTMLElement3(tagName, attrs, attributes.slice(1), null, createRange(tagStartPos_1, tagEndPos_1), voidTag, options));
          stack.push(currentParent);
          if (is_block_text_element(tagName)) {
            var closeMarkup = "</".concat(tagName, ">");
            var closeIndex = lowerCaseTagName ? data.toLocaleLowerCase().indexOf(closeMarkup, kMarkupPattern.lastIndex) : data.indexOf(closeMarkup, kMarkupPattern.lastIndex);
            var textEndPos = closeIndex === -1 ? dataEndPos : closeIndex;
            if (element_should_be_ignore(tagName)) {
              var text = data.substring(tagEndPos_1, textEndPos);
              if (text.length > 0 && /\S/.test(text)) {
                currentParent.appendChild(new text_1.default(text, currentParent, createRange(tagEndPos_1, textEndPos)));
              }
            }
            if (closeIndex === -1) {
              lastTextPos = kMarkupPattern.lastIndex = data.length + 1;
            } else {
              lastTextPos = kMarkupPattern.lastIndex = closeIndex + closeMarkup.length;
              leadingSlash = "/";
            }
          }
        }
        if (leadingSlash || closingSlash || voidTag.isVoidElement(tagName)) {
          while (true) {
            if (noNestedTagIndex != null && (tagName === "a" || tagName === "A")) noNestedTagIndex = void 0;
            if (currentParent.rawTagName === tagName) {
              currentParent.range[1] = createRange(-1, Math.max(lastTextPos, tagEndPos))[1];
              stack.pop();
              currentParent = (0, back_1.default)(stack);
              break;
            } else {
              var parentTagName = currentParent.tagName;
              if (kElementsClosedByClosing[parentTagName]) {
                if (kElementsClosedByClosing[parentTagName][tagName]) {
                  stack.pop();
                  currentParent = (0, back_1.default)(stack);
                  continue;
                }
              }
              break;
            }
          }
        }
      }
      return stack;
    }
    exports.base_parse = base_parse;
    function parse3(data, options) {
      if (options === void 0) {
        options = {};
      }
      var stack = base_parse(data, options);
      var root = stack[0];
      var _loop_1 = function () {
        var last = stack.pop();
        var oneBefore = (0, back_1.default)(stack);
        if (last.parentNode && last.parentNode.parentNode) {
          if (last.parentNode === oneBefore && last.tagName === oneBefore.tagName) {
            if (options.parseNoneClosedTags !== true) {
              oneBefore.removeChild(last);
              last.childNodes.forEach(function (child) {
                oneBefore.parentNode.appendChild(child);
              });
              stack.pop();
            }
          } else {
            if (options.parseNoneClosedTags !== true) {
              oneBefore.removeChild(last);
              last.childNodes.forEach(function (child) {
                oneBefore.appendChild(child);
              });
            }
          }
        } else {}
      };
      while (stack.length > 1) {
        _loop_1();
      }
      return root;
    }
    exports.parse = parse3;
    function resetParent(nodes, parent) {
      return nodes.map(function (node) {
        node.parentNode = parent;
        return node;
      });
    }
  }
});