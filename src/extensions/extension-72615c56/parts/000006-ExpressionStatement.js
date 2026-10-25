p.prototype = {
    diff: function (t, e) {
      var n,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        o = r.callback;
      "function" == typeof r && (o = r, r = {}), this.options = r;
      var s = this;
      function i(t) {
        return o ? (setTimeout((function () {
          o(void 0, t);
        }), 0), !0) : t;
      }
      t = this.castInput(t), e = this.castInput(e), t = this.removeEmpty(this.tokenize(t));
      var a = (e = this.removeEmpty(this.tokenize(e))).length,
        l = t.length,
        c = 1,
        d = a + l;
      r.maxEditLength && (d = Math.min(d, r.maxEditLength));
      var u = null !== (n = r.timeout) && void 0 !== n ? n : 1 / 0,
        p = Date.now() + u,
        m = [{
          oldPos: -1,
          lastComponent: void 0
        }],
        h = this.extractCommon(m[0], e, t, 0);
      if (m[0].oldPos + 1 >= l && h + 1 >= a) return i([{
        value: this.join(e),
        count: e.length
      }]);
      var g = -1 / 0,
        w = 1 / 0;
      function b() {
        for (var n = Math.max(g, -c); n <= Math.min(w, c); n += 2) {
          var r = void 0,
            o = m[n - 1],
            d = m[n + 1];
          o && (m[n - 1] = void 0);
          var u = !1;
          if (d) {
            var p = d.oldPos - n;
            u = d && 0 <= p && p < a;
          }
          var b = o && o.oldPos + 1 < l;
          if (u || b) {
            if (r = !b || u && o.oldPos + 1 < d.oldPos ? s.addToPath(d, !0, void 0, 0) : s.addToPath(o, void 0, !0, 1), h = s.extractCommon(r, e, t, n), r.oldPos + 1 >= l && h + 1 >= a) return i(f(s, r.lastComponent, e, t, s.useLongestToken));
            m[n] = r, r.oldPos + 1 >= l && (w = Math.min(w, n - 1)), h + 1 >= a && (g = Math.max(g, n + 1));
          } else m[n] = void 0;
        }
        c++;
      }
      if (o) !function t() {
        setTimeout((function () {
          if (c > d || Date.now() > p) return o();
          b() || t();
        }), 0);
      }();else for (; c <= d && Date.now() <= p;) {
        var y = b();
        if (y) return y;
      }
    },
    addToPath: function (t, e, n, r) {
      var o = t.lastComponent;
      return o && o.added === e && o.removed === n ? {
        oldPos: t.oldPos + r,
        lastComponent: {
          count: o.count + 1,
          added: e,
          removed: n,
          previousComponent: o.previousComponent
        }
      } : {
        oldPos: t.oldPos + r,
        lastComponent: {
          count: 1,
          added: e,
          removed: n,
          previousComponent: o
        }
      };
    },
    extractCommon: function (t, e, n, r) {
      for (var o = e.length, s = n.length, i = t.oldPos, a = i - r, l = 0; a + 1 < o && i + 1 < s && this.equals(e[a + 1], n[i + 1]);) a++, i++, l++;
      return l && (t.lastComponent = {
        count: l,
        previousComponent: t.lastComponent
      }), t.oldPos = i, a;
    },
    equals: function (t, e) {
      return this.options.comparator ? this.options.comparator(t, e) : t === e || this.options.ignoreCase && t.toLowerCase() === e.toLowerCase();
    },
    removeEmpty: function (t) {
      for (var e = [], n = 0; n < t.length; n++) t[n] && e.push(t[n]);
      return e;
    },
    castInput: function (t) {
      return t;
    },
    tokenize: function (t) {
      return t.split("");
    },
    join: function (t) {
      return t.join("");
    }
  };
  new p();
  var m = /^[A-Za-z\xC0-\u02C6\u02C8-\u02D7\u02DE-\u02FF\u1E00-\u1EFF]+$/,
    h = /\S/,
    g = new p();
  g.equals = function (t, e) {
    return this.options.ignoreCase && (t = t.toLowerCase(), e = e.toLowerCase()), t === e || this.options.ignoreWhitespace && !h.test(t) && !h.test(e);
  }, g.tokenize = function (t) {
    for (var e = t.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/), n = 0; n < e.length - 1; n++) !e[n + 1] && e[n + 2] && m.test(e[n]) && m.test(e[n + 2]) && (e[n] += e[n + 2], e.splice(n + 1, 2), n--);
    return e;
  };
  var w = new p();
  w.tokenize = function (t) {
    this.options.stripTrailingCr && (t = t.replace(/\r\n/g, "\n"));
    var e = [],
      n = t.split(/(\n|\r\n)/);
    n[n.length - 1] || n.pop();
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      r % 2 && !this.options.newlineIsToken ? e[e.length - 1] += o : (this.options.ignoreWhitespace && (o = o.trim()), e.push(o));
    }
    return e;
  };
  var b = new p();
  b.tokenize = function (t) {
    return t.split(/(\S.+?[.!?])(?=\s+|$)/);
  };
  var y = new p();
  function v(t) {
    return v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (t) {
      return typeof t;
    } : function (t) {
      return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
    }, v(t);
  }
  function x(t) {
    return function (t) {
      if (Array.isArray(t)) return E(t);
    }(t) || function (t) {
      if ("undefined" != typeof Symbol && Symbol.iterator in Object(t)) return Array.from(t);
    }(t) || function (t, e) {
      if (!t) return;
      if ("string" == typeof t) return E(t, e);
      var n = Object.prototype.toString.call(t).slice(8, -1);
      "Object" === n && t.constructor && (n = t.constructor.name);
      if ("Map" === n || "Set" === n) return Array.from(t);
      if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return E(t, e);
    }(t) || function () {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }();
  }
  function E(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for (var n = 0, r = new Array(e); n < e; n++) r[n] = t[n];
    return r;
  }
  y.tokenize = function (t) {
    return t.split(/([{}:;,]|\s+)/);
  };
  var k = Object.prototype.toString,
    S = new p();
  function R(t, e, n, r, o) {
    var s, i;
    for (e = e || [], n = n || [], r && (t = r(o, t)), s = 0; s < e.length; s += 1) if (e[s] === t) return n[s];
    if ("[object Array]" === k.call(t)) {
      for (e.push(t), i = new Array(t.length), n.push(i), s = 0; s < t.length; s += 1) i[s] = R(t[s], e, n, r, o);
      return e.pop(), n.pop(), i;
    }
    if (t && t.toJSON && (t = t.toJSON()), "object" === v(t) && null !== t) {
      e.push(t), i = {}, n.push(i);
      var a,
        l = [];
      for (a in t) t.hasOwnProperty(a) && l.push(a);
      for (l.sort(), s = 0; s < l.length; s += 1) i[a = l[s]] = R(t[a], e, n, r, a);
      e.pop(), n.pop();
    } else i = t;
    return i;
  }
  S.useLongestToken = !0, S.tokenize = w.tokenize, S.castInput = function (t) {
    var e = this.options,
      n = e.undefinedReplacement,
      r = e.stringifyReplacer,
      o = void 0 === r ? function (t, e) {
        return void 0 === e ? n : e;
      } : r;
    return "string" == typeof t ? t : JSON.stringify(R(t, null, null, o), o, "  ");
  }, S.equals = function (t, e) {
    return p.prototype.equals.call(S, t.replace(/,([\r\n])/g, "$1"), e.replace(/,([\r\n])/g, "$1"));
  };
  var C = new p();
  function T(t, e, n, r, o, s, i) {
    i || (i = {}), void 0 === i.context && (i.context = 4);
    var a = function (t, e, n) {
      return w.diff(t, e, n);
    }(n, r, i);
    if (a) {
      a.push({
        value: "",
        lines: []
      });
      for (var l = [], c = 0, d = 0, u = [], p = 1, f = 1, m = function (t) {
          var e = a[t],
            o = e.lines || e.value.replace(/\n$/, "").split("\n");
          if (e.lines = o, e.added || e.removed) {
            var s;
            if (!c) {
              var m = a[t - 1];
              c = p, d = f, m && (u = i.context > 0 ? g(m.lines.slice(-i.context)) : [], c -= u.length, d -= u.length);
            }
            (s = u).push.apply(s, x(o.map((function (t) {
              return (e.added ? "+" : "-") + t;
            })))), e.added ? f += o.length : p += o.length;
          } else {
            if (c) if (o.length <= 2 * i.context && t < a.length - 2) {
              var h;
              (h = u).push.apply(h, x(g(o)));
            } else {
              var w,
                b = Math.min(o.length, i.context);
              (w = u).push.apply(w, x(g(o.slice(0, b))));
              var y = {
                oldStart: c,
                oldLines: p - c + b,
                newStart: d,
                newLines: f - d + b,
                lines: u
              };
              if (t >= a.length - 2 && o.length <= i.context) {
                var v = /\n$/.test(n),
                  E = /\n$/.test(r),
                  k = 0 == o.length && u.length > y.oldLines;
                !v && k && n.length > 0 && u.splice(y.oldLines, 0, "\\ No newline at end of file"), (v || k) && E || u.push("\\ No newline at end of file");
              }
              l.push(y), c = 0, d = 0, u = [];
            }
            p += o.length, f += o.length;
          }
        }, h = 0; h < a.length; h++) m(h);
      return {
        oldFileName: t,
        newFileName: e,
        oldHeader: o,
        newHeader: s,
        hunks: l
      };
    }
    function g(t) {
      return t.map((function (t) {
        return " " + t;
      }));
    }
  }
  function I(t) {
    if (Array.isArray(t)) return t.map(I).join("\n");
    var e = [];
    t.oldFileName == t.newFileName && e.push("Index: " + t.oldFileName), e.push("==================================================================="), e.push("--- " + t.oldFileName + (void 0 === t.oldHeader ? "" : "\t" + t.oldHeader)), e.push("+++ " + t.newFileName + (void 0 === t.newHeader ? "" : "\t" + t.newHeader));
    for (var n = 0; n < t.hunks.length; n++) {
      var r = t.hunks[n];
      0 === r.oldLines && (r.oldStart -= 1), 0 === r.newLines && (r.newStart -= 1), e.push("@@ -" + r.oldStart + "," + r.oldLines + " +" + r.newStart + "," + r.newLines + " @@"), e.push.apply(e, r.lines);
    }
    return e.join("\n") + "\n";
  }
  function A(t, e, n, r, o, s) {
    return function (t, e, n, r, o, s, i) {
      return I(T(t, e, n, r, o, s, i));
    }(t, t, e, n, r, o, s);
  }
  let D;
  function _() {
    if (void 0 === D) {
      const t = async function () {
        const [{
          createJimp: t
        }, {
          default: e
        }, {
          default: r
        }, {
          default: o,
          msBmp: s
        }, {
          default: i
        }, {
          default: a
        }, {
          methods: l
        }] = await Promise.all([Promise.all([n.e(746), n.e(716), n.e(273)]).then(n.bind(n, 5273)), n.e(621).then(n.bind(n, 7621)), n.e(502).then(n.bind(n, 6502)), Promise.all([n.e(716), n.e(691)]).then(n.bind(n, 3691)), n.e(46).then(n.bind(n, 3046)), n.e(928).then(n.bind(n, 9928)), Promise.all([n.e(746), n.e(853)]).then(n.bind(n, 5853))]);
        return t({
          formats: [e, r, o, s, i, a],
          plugins: [l]
        });
      }().catch(e => {
        throw D === t && (D = void 0), e;
      });
      D = t;
    }
    return D;
  }
  C.tokenize = function (t) {
    return t.slice();
  }, C.join = C.removeEmpty = function (t) {
    return t;
  };
  const $ = 1024,
    P = 1048576,
    N = new Map();
  function M(t) {
    const e = t.match(/^data:([^;]+);base64,(.+)$/);
    if (e) return {
      mimeType: e[1],
      base64Data: e[2]
    };
  }
  function O(t) {
    return /^image\//i.test(t);
  }
  function L(t) {
    const e = M(t);
    if (e && O(e.mimeType)) return {
      type: "image",
      data: e.base64Data,
      mimeType: e.mimeType
    };
  }
  async function B(t, e) {
    const n = M(t);
    if (n && O(n.mimeType)) try {
      const r = Buffer.from(n.base64Data, "base64"),
        o = await _(),
        s = await o.read(r),
        i = function (t, e) {
          return function (t) {
            switch (t) {
              case "image/png":
              case "image/bmp":
              case "image/tiff":
              case "image/x-ms-bmp":
              case "image/gif":
              case "image/jpeg":
                return !0;
              default:
                return !1;
            }
          }(t.mime) ? t.mime : "image/jpeg" === e ? e : "image/png";
        }(s, n.mimeType),
        a = s.width,
        l = s.height,
        c = function (t, e) {
          let n = t,
            r = e;
          return t > e ? t > $ && (n = $, r = Math.max(1, Math.round(e * $ / t))) : e > $ && (r = $, n = Math.max(1, Math.round(t * $ / e))), {
            width: n,
            height: r
          };
        }(a, l),
        d = c.width !== a || c.height !== l;
      let u = r,
        p = a,
        f = l;
      if (d || r.length > P) {
        const t = s.clone();
        for (d && t.resize({
          w: c.width,
          h: c.height
        }), u = await t.getBuffer(i), p = t.width, f = t.height; u.length > P && p > 1 && f > 1;) p = Math.max(1, Math.round(.8 * p)), f = Math.max(1, Math.round(.8 * f)), t.resize({
          w: p,
          h: f
        }), u = await t.getBuffer(i);
      }
      return {
        originalDataUrl: t,
        imageContent: {
          type: "image",
          data: u.toString("base64"),
          mimeType: i
        },
        metadata: {
          ...e,
          originalImageWidth: a,
          originalImageHeight: l,
          sentImageWidth: p,
          sentImageHeight: f,
          mimeType: i
        }
      };
    } catch {
      return;
    }
  }
  function F(t) {
    N.delete(t);
  }
  const Y = 20480,
    X = d.join(u.homedir(), ".cursor", "browser-logs"),
    V = "cursor.browserView.getURL",
    j = new Map(),
    H = new Map(),
    K = new Map();
  function W(t) {
    if (!t) return t;
    const e = t.trim();
    return e.startsWith("@") ? e.substring(1) : e.startsWith("ref=") ? e.substring(4) : e;
  }
  const U = "\nfunction getParentElementAcrossShadow(element) {\n\tif (!element) return null;\n\tif (element.parentElement) return element.parentElement;\n\tconst root = element.getRootNode ? element.getRootNode() : null;\n\tif (root && root.host && root.host.nodeType === Node.ELEMENT_NODE) {\n\t\treturn root.host;\n\t}\n\treturn null;\n}\n\nfunction composedContains(ancestor, node) {\n\tlet current = node;\n\twhile (current) {\n\t\tif (current === ancestor) {\n\t\t\treturn true;\n\t\t}\n\t\tcurrent = getParentElementAcrossShadow(current);\n\t}\n\treturn false;\n}\n\nfunction getDeepElementFromPoint(root, x, y) {\n\tif (!root || typeof root.elementFromPoint !== 'function') {\n\t\treturn null;\n\t}\n\tlet element = root.elementFromPoint(x, y);\n\twhile (element && element.shadowRoot && element.shadowRoot.mode === 'open' && typeof element.shadowRoot.elementFromPoint === 'function') {\n\t\tconst nested = element.shadowRoot.elementFromPoint(x, y);\n\t\tif (!nested || nested === element) {\n\t\t\tbreak;\n\t\t}\n\t\telement = nested;\n\t}\n\treturn element;\n}\n\nfunction walkComposedElements(root, visitor) {\n\tfunction visitContainer(container) {\n\t\tconst children = container && container.children ? Array.from(container.children) : [];\n\t\tfor (const child of children) {\n\t\t\tif (visitElement(child)) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\n\tfunction visitElement(element) {\n\t\tif (visitor(element)) {\n\t\t\treturn true;\n\t\t}\n\t\tif (element.shadowRoot && element.shadowRoot.mode === 'open') {\n\t\t\tif (visitContainer(element.shadowRoot)) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn visitContainer(element);\n\t}\n\n\treturn visitContainer(root);\n}\n\nfunction querySelectorAllIncludingOpenShadowRoots(selector) {\n\tconst matches = [];\n\twalkComposedElements(document, (element) => {\n\t\ttry {\n\t\t\tif (element.matches && element.matches(selector)) {\n\t\t\t\tmatches.push(element);\n\t\t\t}\n\t\t} catch (_) { }\n\t\treturn false;\n\t});\n\treturn matches;\n}\n\nfunction findElementByRef(ref) {\n\tlet element = null;\n\twalkComposedElements(document, (candidate) => {\n\t\tif (candidate.getAttribute && candidate.getAttribute('data-cursor-ref') === ref) {\n\t\t\telement = candidate;\n\t\t\treturn true;\n\t\t}\n\t\treturn false;\n\t});\n\tif (element) {\n\t\treturn { element, method: 'ref-attribute' };\n\t}\n\treturn { element: null, method: 'not-found' };\n}\n\nfunction getElementDescription(element) {\n\tif (!element) return '';\n\tconst tag = element.tagName?.toLowerCase() || '';\n\tconst role = element.getAttribute('role') || '';\n\tconst ariaLabel = element.getAttribute('aria-label') || '';\n\tconst text = (element.textContent || '').trim().substring(0, 50);\n\tconst parts = [];\n\tif (tag) parts.push(tag);\n\tif (role) parts.push('role=' + role);\n\tif (ariaLabel) parts.push('aria-label=\"' + ariaLabel + '\"');\n\telse if (text) parts.push('text=\"' + text + '\"');\n\treturn parts.length > 0 ? ' (' + parts.join(', ') + ')' : '';\n}\n\nfunction assertDescriptionMatches(element, ref, expectedDescription) {\n\tconst actualDescription = getElementDescription(element);\n\tif (expectedDescription) {\n\t\tconst expectedLower = expectedDescription.toLowerCase();\n\t\tconst actualLower = actualDescription.toLowerCase();\n\n\t\tconst actualTextMatch = actualLower.match(/text=\"([^\"]+)\"/);\n\t\tconst actualText = actualTextMatch ? actualTextMatch[1] : '';\n\n\t\tconst actualTag = element.tagName?.toLowerCase() || '';\n\t\tconst actualRole = element.getAttribute?.('role')?.toLowerCase() || '';\n\n\t\tconst expectedMentionsButton = expectedLower.includes('button');\n\t\tconst actualIsButton = actualTag === 'button' || actualRole === 'button' || actualLower.includes('button');\n\n\t\tif (expectedMentionsButton && !actualIsButton) {\n\t\t\tthrow new Error('Stale element reference: ' + ref + ' expected a button but found ' + actualDescription + '. The page may have changed. Take a new snapshot.');\n\t\t}\n\n\t\tconst expectedWords = expectedLower.replace(/button|link|input|checkbox|radio/g, '').trim().split(/\\s+/).filter(w => w.length > 2);\n\t\tif (expectedWords.length > 0 && actualText) {\n\t\t\tconst hasMatchingWord = expectedWords.some(word => actualText.includes(word));\n\t\t\tif (!hasMatchingWord) {\n\t\t\t\tthrow new Error('Stale element reference: ' + ref + ' now points to' + actualDescription + ' but was expected to be \"' + expectedDescription + '\". The page may have changed. Take a new snapshot.');\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction validateElementForInteraction(element, ref, action, expectedDescription) {\n\tif (!element) {\n\t\tthrow new Error('Element not found: ' + ref + '. Take a snapshot to get updated refs.');\n\t}\n\n\tassertDescriptionMatches(element, ref, expectedDescription);\n\n\tconst actualDescription = getElementDescription(element);\n\n\tconst rect = element.getBoundingClientRect();\n\tif (rect.width === 0 && rect.height === 0) {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' is not visible (zero dimensions). It may be hidden or collapsed.');\n\t}\n\n\tconst style = window.getComputedStyle(element);\n\tif (style.display === 'none') {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' is hidden (display: none).');\n\t}\n\tif (style.visibility === 'hidden') {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' is hidden (visibility: hidden).');\n\t}\n\tif (parseFloat(style.opacity) === 0) {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' is not visible (opacity: 0). Wait for it to appear.');\n\t}\n\tif (style.pointerEvents === 'none' && action !== 'type' && action !== 'fill') {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' has pointer-events: none and cannot receive ' + action + ' interactions. Try clicking a parent element or waiting for a loading state to complete.');\n\t}\n\n\tif (element.disabled) {\n\t\tthrow new Error('Element ' + ref + actualDescription + ' is disabled and cannot be interacted with. Enable the element first or interact with a different element.');\n\t}\n\tlet parent = getParentElementAcrossShadow(element);\n\twhile (parent) {\n\t\tif (parent.tagName === 'FIELDSET' && parent.disabled) {\n\t\t\tthrow new Error('Element ' + ref + actualDescription + ' is inside a disabled fieldset and cannot be interacted with. Enable the fieldset first or interact with elements outside it.');\n\t\t}\n\t\tparent = getParentElementAcrossShadow(parent);\n\t}\n\n\tif (action === 'type' || action === 'fill') {\n\t\tconst tag = element.tagName?.toLowerCase();\n\t\tconst isContentEditable = element.isContentEditable || element.getAttribute('contenteditable') === 'true';\n\t\tconst isReadonly = element.readOnly || element.getAttribute('readonly') !== null;\n\t\tconst isTextInput = (tag === 'input' && !['button', 'submit', 'reset', 'checkbox', 'radio', 'file', 'image', 'hidden'].includes(element.type?.toLowerCase())) ||\n\t\t\ttag === 'textarea' ||\n\t\t\tisContentEditable;\n\t\tif (!isTextInput) {\n\t\t\tthrow new Error('Element ' + ref + actualDescription + ' is not a text input, textarea, or contenteditable element. Use browser_cdp with DOM and Input commands if you want to interact with this element.');\n\t\t}\n\t\tif (isReadonly && !isContentEditable) {\n\t\t\tthrow new Error('Element ' + ref + actualDescription + ' is readonly and cannot be modified. The value is set programmatically and cannot be changed by user input.');\n\t\t}\n\t}\n\n\treturn true;\n}\n\nfunction previewNode(element) {\n\tif (!element) return 'null';\n\tconst tag = element.tagName?.toLowerCase() || 'unknown';\n\tconst attrs = [];\n\tif (element.id) attrs.push('id=\"' + element.id + '\"');\n\tif (element.className && typeof element.className === 'string') {\n\t\tconst classes = element.className.trim().split(/\\s+/).slice(0, 2).join(' ');\n\t\tif (classes) attrs.push('class=\"' + classes + '\"');\n\t}\n\tif (element.getAttribute && element.getAttribute('role')) {\n\t\tattrs.push('role=\"' + element.getAttribute('role') + '\"');\n\t}\n\tif (element.getAttribute && element.getAttribute('data-cursor-ref')) {\n\t\tattrs.push('ref=\"' + element.getAttribute('data-cursor-ref') + '\"');\n\t}\n\tconst text = (element.textContent || '').trim().substring(0, 30);\n\tconst textPart = text ? '>' + text + '...' : '';\n\treturn '<' + tag + (attrs.length ? ' ' + attrs.join(' ') : '') + textPart + '>';\n}\n\nfunction expectHitTarget(hitPoint, targetElement, targetRef) {\n\tconst doc = hitPoint.ownerDocument || document;\n\tlet hitElement = getDeepElementFromPoint(doc, hitPoint.x, hitPoint.y);\n\n\tif (!hitElement) {\n\t\treturn {\n\t\t\thit: false,\n\t\t\tinterceptedBy: 'nothing (coordinates outside viewport)',\n\t\t\terror: 'Click coordinates (' + hitPoint.x + ', ' + hitPoint.y + ') are outside the visible viewport.',\n\t\t\tsuggestion: 'The element may be scrolled out of view. Use browser_cdp with Runtime.evaluate or DOM commands to scroll it into view first.'\n\t\t};\n\t}\n\n\tif (hitElement === targetElement || composedContains(targetElement, hitElement)) {\n\t\treturn { hit: true };\n\t}\n\n\tif (composedContains(targetElement, getParentElementAcrossShadow(hitElement))) {\n\t\treturn { hit: true };\n\t}\n\n\tfunction isScrollContainer(el) {\n\t\tconst style = window.getComputedStyle(el);\n\t\tconst overflowY = style.overflowY;\n\t\tconst overflowX = style.overflowX;\n\t\treturn (overflowY === 'auto' || overflowY === 'scroll' || overflowX === 'auto' || overflowX === 'scroll') &&\n\t\t\t(el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth);\n\t}\n\n\tfunction isElementClippedByContainer(el, container) {\n\t\tconst elRect = el.getBoundingClientRect();\n\t\tconst containerRect = container.getBoundingClientRect();\n\t\treturn elRect.top < containerRect.top || elRect.bottom > containerRect.bottom ||\n\t\t\telRect.left < containerRect.left || elRect.right > containerRect.right;\n\t}\n\n\tlet current = hitElement;\n\twhile (current && current !== targetElement && current !== document.body) {\n\t\tconst tagName = current.tagName?.toLowerCase() || '';\n\t\tconst role = current.getAttribute?.('role') || '';\n\t\tconst style = window.getComputedStyle(current);\n\t\tconst position = style.position;\n\t\tconst zIndex = parseInt(style.zIndex, 10);\n\t\tconst hasHighZIndex = !isNaN(zIndex) && zIndex > 100;\n\t\tconst isFixed = position === 'fixed' || position === 'absolute';\n\n\t\tconst isDialog = tagName === 'dialog' || role === 'dialog' || role === 'alertdialog';\n\t\tconst isModal = current.getAttribute?.('aria-modal') === 'true';\n\t\tconst isIframe = tagName === 'iframe';\n\t\tconst isNavOrHeader = tagName === 'nav' || tagName === 'header' || role === 'navigation' || role === 'banner';\n\n\t\tif (isIframe) {\n\t\t\tconst hitRef = current.getAttribute('data-cursor-ref');\n\t\t\tconst preview = previewNode(current);\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'iframe',\n\t\t\t\terror: 'Click would hit an iframe instead of the target element.',\n\t\t\t\tsuggestion: 'The target is behind an iframe. Iframe content cannot be interacted with directly. ' + (hitRef ? 'The iframe has ref ' + hitRef + '.' : 'Navigate to the iframe URL directly if you need to interact with its content.')\n\t\t\t};\n\t\t}\n\n\t\tif (isDialog || isModal) {\n\t\t\tconst hitRef = current.getAttribute('data-cursor-ref');\n\t\t\tconst preview = previewNode(current);\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'modal',\n\t\t\t\terror: 'Click would hit a modal/dialog instead of the target element.',\n\t\t\t\tsuggestion: 'A modal or dialog is blocking the target. Close it first with browser_cdp using Runtime.evaluate or by clicking its close button.'\n\t\t\t};\n\t\t}\n\n\t\tif (isScrollContainer(current)) {\n\t\t\tif (targetElement.closest && composedContains(current, targetElement)) {\n\t\t\t\tif (isElementClippedByContainer(targetElement, current)) {\n\t\t\t\t\tconst hitRef = current.getAttribute('data-cursor-ref');\n\t\t\t\t\tconst preview = previewNode(current);\n\t\t\t\t\treturn {\n\t\t\t\t\t\thit: false,\n\t\t\t\t\t\tinterceptedBy: preview,\n\t\t\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\t\t\tblockingType: 'scroll-container',\n\t\t\t\t\t\terror: 'The target element is clipped by a scroll container (' + preview + '). The element exists but is not visible within its scrollable parent.',\n\t\t\t\t\t\tsuggestion: 'Use browser_cdp with Runtime.evaluate to scroll the element into view within its container.' + (hitRef ? ' The scroll container has ref ' + hitRef + '.' : '')\n\t\t\t\t\t};\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\tif (isNavOrHeader && isFixed) {\n\t\t\tconst hitRef = current.getAttribute('data-cursor-ref');\n\t\t\tconst preview = previewNode(current);\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'fixed-header',\n\t\t\t\terror: 'Click would hit a fixed header/navigation bar instead of the target.',\n\t\t\t\tsuggestion: 'A fixed header/navigation bar is blocking the target. Try scrolling the page so the target is not behind the fixed element, or click directly on the header element if that is the intent.'\n\t\t\t};\n\t\t}\n\n\t\tif (hasHighZIndex && isFixed && !isScrollContainer(current)) {\n\t\t\tconst hitRef = current.getAttribute('data-cursor-ref');\n\t\t\tconst preview = previewNode(current);\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'overlay',\n\t\t\t\terror: 'Click would hit an overlay element (' + preview + ') instead of the target.',\n\t\t\t\tsuggestion: hitRef\n\t\t\t\t\t? 'An overlay (ref: ' + hitRef + ') is blocking the target. Either click that element directly, or dismiss/close the overlay first.'\n\t\t\t\t\t: 'An overlay element is blocking the target. Close or dismiss this overlay before interacting with elements behind it. Try pressing Escape or looking for a close button.'\n\t\t\t};\n\t\t}\n\n\t\tcurrent = getParentElementAcrossShadow(current);\n\t}\n\n\tif (current !== targetElement && !composedContains(targetElement, hitElement)) {\n\t\tconst hitRef = hitElement.getAttribute('data-cursor-ref');\n\t\tconst preview = previewNode(hitElement);\n\t\tconst targetRect = targetElement.getBoundingClientRect();\n\t\tconst isTargetOffscreen = targetRect.bottom < 0 || targetRect.top > window.innerHeight ||\n\t\t\ttargetRect.right < 0 || targetRect.left > window.innerWidth;\n\n\t\tif (isTargetOffscreen) {\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'offscreen',\n\t\t\t\terror: 'The target element is outside the visible viewport.',\n\t\t\t\tsuggestion: 'Use browser_cdp with Runtime.evaluate to bring the target into view first.'\n\t\t\t};\n\t\t}\n\n\t\tconst hitElementStyle = window.getComputedStyle(hitElement);\n\t\tconst hitTagName = hitElement.tagName?.toLowerCase() || '';\n\t\tconst isHitScrollContainer = isScrollContainer(hitElement);\n\n\t\tif (isHitScrollContainer && composedContains(hitElement, targetElement)) {\n\t\t\treturn {\n\t\t\t\thit: false,\n\t\t\t\tinterceptedBy: preview,\n\t\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\t\tblockingType: 'scroll-container',\n\t\t\t\terror: 'The target is inside a scroll container but not in the visible scroll area. The click would hit the scroll container instead.',\n\t\t\t\tsuggestion: 'Use browser_cdp with Runtime.evaluate to scroll the element into view within its container.'\n\t\t\t};\n\t\t}\n\n\t\treturn {\n\t\t\thit: false,\n\t\t\tinterceptedBy: preview,\n\t\t\tinterceptedRef: hitRef || undefined,\n\t\t\tblockingType: 'sibling',\n\t\t\terror: 'Click would hit a different element (' + preview + ') instead of the target.',\n\t\t\tsuggestion: hitRef\n\t\t\t\t? 'The element at the click position has ref ' + hitRef + '. Click that ref if it is the intended target, or take a snapshot to see updated element positions.'\n\t\t\t\t: 'Another element is at the click position. Take a snapshot to see the current page layout and find the correct element ref.'\n\t\t};\n\t}\n\n\treturn { hit: true };\n}\n",
    q = [{
      patterns: ["element not found", "cannot find"],
      getMessage: t => "Element not found" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "Take a snapshot first to see the current page state and available element refs. The refs might have changed since the last snapshot.",
      recovery: "browser_snapshot"
    }, {
      patterns: ["is not a text input", "use click instead"],
      getMessage: t => "Element is not a text input" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "This element cannot accept text input. If you need to interact with it, use browser_cdp with DOM and Runtime.evaluate commands. If you need to type, find the actual input element.",
      recovery: "browser_cdp or browser_snapshot to find correct input"
    }, {
      patterns: ["timeout", "timed out"],
      getMessage: () => "Operation timed out",
      suggestion: "The page might be slow to respond. Try waiting a bit and then taking a snapshot to check the current state.",
      recovery: "browser_cdp polling with Runtime.evaluate"
    }, {
      patterns: ["not visible", "hidden", "obscured", "zero dimensions"],
      getMessage: t => "Element is not visible or interactable" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "The element might be hidden, covered by another element, or outside the viewport. Try scrolling to bring it into view, or dismiss any overlays first.",
      recovery: "browser_cdp with Runtime.evaluate"
    }, {
      patterns: ["multiple elements", "ambiguous"],
      getMessage: t => "Multiple elements match the selector" + (t?.selector ? `: ${t.selector}` : ""),
      suggestion: "Use a more specific selector or take a snapshot to see the element refs, then use the ref directly.",
      recovery: "browser_snapshot to get specific refs"
    }, {
      patterns: ["pointer-events: none", "pointer-events:none"],
      getMessage: t => "Element has pointer-events: none CSS property" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "This element cannot receive pointer events due to its CSS. The element may be decorative or the interaction should target a different element.",
      recovery: "browser_snapshot to find an alternative clickable element"
    }, {
      patterns: ["blocked by an overlay", "blocked by a modal"],
      getMessage: (t, e) => e || "Element is blocked by an overlay or modal" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "Close the modal or overlay first before interacting with elements behind it. If no modal is visible, try taking a fresh snapshot as element refs may be stale.",
      recovery: "browser_snapshot to refresh refs, or browser_cdp with Runtime.evaluate"
    }, {
      patterns: ["failed to focus"],
      getMessage: (t, e) => e || "Failed to focus element" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "The element could not receive focus. Check if another element is covering it, if it has a negative tabindex, or if it is disabled. Take a snapshot to verify current element state.",
      recovery: "browser_snapshot to check element state"
    }, {
      patterns: ["navigation", "redirect"],
      getMessage: () => "Navigation occurred during the operation",
      suggestion: "Wait for navigation to complete and take a new snapshot to see the updated page state.",
      recovery: "browser_snapshot after navigation completes"
    }, {
      patterns: ["detached", "stale"],
      getMessage: () => "Element reference is stale (page has changed)",
      suggestion: "The page content has changed since the last snapshot. Take a new snapshot to get updated refs.",
      recovery: "browser_snapshot"
    }, {
      patterns: ["disabled fieldset"],
      getMessage: t => "Element is inside a disabled fieldset" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "The element is inside a <fieldset disabled> and cannot be interacted with. Enable the fieldset first or interact with elements outside of it.",
      recovery: "browser_snapshot to find alternative elements"
    }, {
      patterns: ["opacity: 0", "opacity:0"],
      getMessage: t => "Element has opacity: 0 and is not visible" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "This element is invisible due to CSS opacity. Wait for it to become visible or interact with a different element.",
      recovery: "browser_cdp polling or browser_snapshot"
    }, {
      patterns: ["option", "not found"],
      allRequired: !0,
      getMessage: () => "Option value not found in select element",
      suggestion: "Take a snapshot to see the available options in the select element.",
      recovery: "browser_snapshot"
    }, {
      patterns: ["readonly", "disabled"],
      getMessage: t => "Element is readonly or disabled" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "This element cannot be modified directly. Check if there is a way to enable it first.",
      recovery: "Check element states in snapshot"
    }, {
      patterns: ["clipped by a scroll container", "scroll container"],
      getMessage: (t, e) => e || "Element is clipped by a scroll container" + (t?.ref ? `: ${t.ref}` : ""),
      suggestion: "The element is inside a scrollable container but not in the visible scroll area. Use browser_cdp with Runtime.evaluate to scroll it into view.",
      recovery: "browser_cdp with Runtime.evaluate"
    }, {
      patterns: ["coordinates", "outside", "viewport"],
      allRequired: !0,
      getMessage: t => "Click coordinates are outside the visible viewport" + (t?.ref ? ` for element ${t.ref}` : ""),
      suggestion: "The element may be in a nested scroll container. Try using browser_cdp with Runtime.evaluate to scroll it into view first.",
      recovery: "browser_cdp with Runtime.evaluate"
    }];