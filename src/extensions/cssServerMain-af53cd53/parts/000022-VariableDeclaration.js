var Y,
  kr,
  w1 = Z(() => {
    "use strict";

    el();
    Et();
    Y = Ge(gt()), kr = class t extends ei {
      constructor(e, n) {
        super("@", e, n);
      }
      createFunctionProposals(e, n, i, r) {
        for (let s of e) {
          let a = {
            label: s.name,
            detail: s.example,
            documentation: s.description,
            textEdit: V.replace(this.getCompletionRange(n), s.name + "($0)"),
            insertTextFormat: qe.Snippet,
            kind: J.Function
          };
          i && (a.sortText = "z"), r.items.push(a);
        }
        return r;
      }
      getTermProposals(e, n, i) {
        let r = t.builtInProposals;
        return e && (r = r.filter(s => !s.type || !e.restrictions || e.restrictions.indexOf(s.type) !== -1)), this.createFunctionProposals(r, n, !0, i), super.getTermProposals(e, n, i);
      }
      getColorProposals(e, n, i) {
        return this.createFunctionProposals(t.colorProposals, n, !1, i), super.getColorProposals(e, n, i);
      }
      getCompletionsForDeclarationProperty(e, n) {
        return this.getCompletionsForSelector(null, !0, n), super.getCompletionsForDeclarationProperty(e, n);
      }
    };
    kr.builtInProposals = [{
      name: "if",
      example: "if(condition, trueValue [, falseValue]);",
      description: Y.t("returns one of two values depending on a condition.")
    }, {
      name: "boolean",
      example: "boolean(condition);",
      description: Y.t('"store" a boolean test for later evaluation in a guard or if().')
    }, {
      name: "length",
      example: "length(@list);",
      description: Y.t("returns the number of elements in a value list")
    }, {
      name: "extract",
      example: "extract(@list, index);",
      description: Y.t("returns a value at the specified position in the list")
    }, {
      name: "range",
      example: "range([start, ] end [, step]);",
      description: Y.t("generate a list spanning a range of values")
    }, {
      name: "each",
      example: "each(@list, ruleset);",
      description: Y.t("bind the evaluation of a ruleset to each member of a list.")
    }, {
      name: "escape",
      example: "escape(@string);",
      description: Y.t("URL encodes a string")
    }, {
      name: "e",
      example: "e(@string);",
      description: Y.t("escape string content")
    }, {
      name: "replace",
      example: "replace(@string, @pattern, @replacement[, @flags]);",
      description: Y.t("string replace")
    }, {
      name: "unit",
      example: "unit(@dimension, [@unit: '']);",
      description: Y.t("remove or change the unit of a dimension")
    }, {
      name: "color",
      example: "color(@string);",
      description: Y.t("parses a string to a color"),
      type: "color"
    }, {
      name: "convert",
      example: "convert(@value, unit);",
      description: Y.t("converts numbers from one type into another")
    }, {
      name: "data-uri",
      example: "data-uri([mimetype,] url);",
      description: Y.t("inlines a resource and falls back to `url()`"),
      type: "url"
    }, {
      name: "abs",
      description: Y.t("absolute value of a number"),
      example: "abs(number);"
    }, {
      name: "acos",
      description: Y.t("arccosine - inverse of cosine function"),
      example: "acos(number);"
    }, {
      name: "asin",
      description: Y.t("arcsine - inverse of sine function"),
      example: "asin(number);"
    }, {
      name: "ceil",
      example: "ceil(@number);",
      description: Y.t("rounds up to an integer")
    }, {
      name: "cos",
      description: Y.t("cosine function"),
      example: "cos(number);"
    }, {
      name: "floor",
      description: Y.t("rounds down to an integer"),
      example: "floor(@number);"
    }, {
      name: "percentage",
      description: Y.t("converts to a %, e.g. 0.5 > 50%"),
      example: "percentage(@number);",
      type: "percentage"
    }, {
      name: "round",
      description: Y.t("rounds a number to a number of places"),
      example: "round(number, [places: 0]);"
    }, {
      name: "sqrt",
      description: Y.t("calculates square root of a number"),
      example: "sqrt(number);"
    }, {
      name: "sin",
      description: Y.t("sine function"),
      example: "sin(number);"
    }, {
      name: "tan",
      description: Y.t("tangent function"),
      example: "tan(number);"
    }, {
      name: "atan",
      description: Y.t("arctangent - inverse of tangent function"),
      example: "atan(number);"
    }, {
      name: "pi",
      description: Y.t("returns pi"),
      example: "pi();"
    }, {
      name: "pow",
      description: Y.t("first argument raised to the power of the second argument"),
      example: "pow(@base, @exponent);"
    }, {
      name: "mod",
      description: Y.t("first argument modulus second argument"),
      example: "mod(number, number);"
    }, {
      name: "min",
      description: Y.t("returns the lowest of one or more values"),
      example: "min(@x, @y);"
    }, {
      name: "max",
      description: Y.t("returns the lowest of one or more values"),
      example: "max(@x, @y);"
    }];
    kr.colorProposals = [{
      name: "argb",
      example: "argb(@color);",
      description: Y.t("creates a #AARRGGBB")
    }, {
      name: "hsl",
      example: "hsl(@hue, @saturation, @lightness);",
      description: Y.t("creates a color")
    }, {
      name: "hsla",
      example: "hsla(@hue, @saturation, @lightness, @alpha);",
      description: Y.t("creates a color")
    }, {
      name: "hsv",
      example: "hsv(@hue, @saturation, @value);",
      description: Y.t("creates a color")
    }, {
      name: "hsva",
      example: "hsva(@hue, @saturation, @value, @alpha);",
      description: Y.t("creates a color")
    }, {
      name: "hue",
      example: "hue(@color);",
      description: Y.t("returns the `hue` channel of `@color` in the HSL space")
    }, {
      name: "saturation",
      example: "saturation(@color);",
      description: Y.t("returns the `saturation` channel of `@color` in the HSL space")
    }, {
      name: "lightness",
      example: "lightness(@color);",
      description: Y.t("returns the `lightness` channel of `@color` in the HSL space")
    }, {
      name: "hsvhue",
      example: "hsvhue(@color);",
      description: Y.t("returns the `hue` channel of `@color` in the HSV space")
    }, {
      name: "hsvsaturation",
      example: "hsvsaturation(@color);",
      description: Y.t("returns the `saturation` channel of `@color` in the HSV space")
    }, {
      name: "hsvvalue",
      example: "hsvvalue(@color);",
      description: Y.t("returns the `value` channel of `@color` in the HSV space")
    }, {
      name: "red",
      example: "red(@color);",
      description: Y.t("returns the `red` channel of `@color`")
    }, {
      name: "green",
      example: "green(@color);",
      description: Y.t("returns the `green` channel of `@color`")
    }, {
      name: "blue",
      example: "blue(@color);",
      description: Y.t("returns the `blue` channel of `@color`")
    }, {
      name: "alpha",
      example: "alpha(@color);",
      description: Y.t("returns the `alpha` channel of `@color`")
    }, {
      name: "luma",
      example: "luma(@color);",
      description: Y.t("returns the `luma` value (perceptual brightness) of `@color`")
    }, {
      name: "saturate",
      example: "saturate(@color, 10%);",
      description: Y.t("return `@color` 10% points more saturated")
    }, {
      name: "desaturate",
      example: "desaturate(@color, 10%);",
      description: Y.t("return `@color` 10% points less saturated")
    }, {
      name: "lighten",
      example: "lighten(@color, 10%);",
      description: Y.t("return `@color` 10% points lighter")
    }, {
      name: "darken",
      example: "darken(@color, 10%);",
      description: Y.t("return `@color` 10% points darker")
    }, {
      name: "fadein",
      example: "fadein(@color, 10%);",
      description: Y.t("return `@color` 10% points less transparent")
    }, {
      name: "fadeout",
      example: "fadeout(@color, 10%);",
      description: Y.t("return `@color` 10% points more transparent")
    }, {
      name: "fade",
      example: "fade(@color, 50%);",
      description: Y.t("return `@color` with 50% transparency")
    }, {
      name: "spin",
      example: "spin(@color, 10);",
      description: Y.t("return `@color` with a 10 degree larger in hue")
    }, {
      name: "mix",
      example: "mix(@color1, @color2, [@weight: 50%]);",
      description: Y.t("return a mix of `@color1` and `@color2`")
    }, {
      name: "greyscale",
      example: "greyscale(@color);",
      description: Y.t("returns a grey, 100% desaturated color")
    }, {
      name: "contrast",
      example: "contrast(@color1, [@darkcolor: black], [@lightcolor: white], [@threshold: 43%]);",
      description: Y.t("return `@darkcolor` if `@color1 is> 43% luma` otherwise return `@lightcolor`, see notes")
    }, {
      name: "multiply",
      example: "multiply(@color1, @color2);"
    }, {
      name: "screen",
      example: "screen(@color1, @color2);"
    }, {
      name: "overlay",
      example: "overlay(@color1, @color2);"
    }, {
      name: "softlight",
      example: "softlight(@color1, @color2);"
    }, {
      name: "hardlight",
      example: "hardlight(@color1, @color2);"
    }, {
      name: "difference",
      example: "difference(@color1, @color2);"
    }, {
      name: "exclusion",
      example: "exclusion(@color1, @color2);"
    }, {
      name: "average",
      example: "average(@color1, @color2);"
    }, {
      name: "negation",
      example: "negation(@color1, @color2);"
    }];
  });
function S1(t, e) {
  let n = dy(t);
  return hy(n, e);
}
function dy(t) {
  function e(h) {
    return t.positionAt(h.offset).line;
  }
  function n(h) {
    return t.positionAt(h.offset + h.len).line;
  }
  function i() {
    switch (t.languageId) {
      case "scss":
        return new xr();
      case "less":
        return new Er();
      default:
        return new Dt();
    }
  }
  function r(h, m) {
    let w = e(h),
      y = n(h);
    return w !== y ? {
      startLine: w,
      endLine: y,
      kind: m
    } : null;
  }
  let s = [],
    a = [],
    o = i();
  o.ignoreComment = !1, o.setSource(t.getText());
  let l = o.scan(),
    c = null;
  for (; l.type !== d.EOF;) {
    switch (l.type) {
      case d.CurlyL:
      case Ar:
        {
          a.push({
            line: e(l),
            type: "brace",
            isStart: !0
          });
          break;
        }
      case d.CurlyR:
        {
          if (a.length !== 0) {
            let h = _1(a, "brace");
            if (!h) break;
            let m = n(l);
            h.type === "brace" && (c && n(c) !== m && m--, h.line !== m && s.push({
              startLine: h.line,
              endLine: m,
              kind: void 0
            }));
          }
          break;
        }
      case d.Comment:
        {
          let h = y => y === "#region" ? {
              line: e(l),
              type: "comment",
              isStart: !0
            } : {
              line: n(l),
              type: "comment",
              isStart: !1
            },
            w = (y => {
              let O = y.text.match(/^\s*\/\*\s*(#region|#endregion)\b\s*(.*?)\s*\*\//);
              if (O) return h(O[1]);
              if (t.languageId === "scss" || t.languageId === "less") {
                let H = y.text.match(/^\s*\/\/\s*(#region|#endregion)\b\s*(.*?)\s*/);
                if (H) return h(H[1]);
              }
              return null;
            })(l);
          if (w) {
            if (w.isStart) a.push(w);else {
              let y = _1(a, "comment");
              if (!y) break;
              y.type === "comment" && y.line !== w.line && s.push({
                startLine: y.line,
                endLine: w.line,
                kind: "region"
              });
            }
          } else {
            let y = r(l, "comment");
            y && s.push(y);
          }
          break;
        }
    }
    c = l, l = o.scan();
  }
  return s;
}
function _1(t, e) {
  if (t.length === 0) return null;
  for (let n = t.length - 1; n >= 0; n--) if (t[n].type === e && t[n].isStart) return t.splice(n, 1)[0];
  return null;
}
function hy(t, e) {
  let n = e && e.rangeLimit || Number.MAX_VALUE,
    i = t.sort((a, o) => {
      let l = a.startLine - o.startLine;
      return l === 0 && (l = a.endLine - o.endLine), l;
    }),
    r = [],
    s = -1;
  return i.forEach(a => {
    a.startLine < s && s < a.endLine || (r.push(a), s = a.endLine);
  }), r.length < n ? r : r.slice(0, n);
}
var y1 = Z(() => {
  "use strict";

  Vn();
  hp();
  mp();
});