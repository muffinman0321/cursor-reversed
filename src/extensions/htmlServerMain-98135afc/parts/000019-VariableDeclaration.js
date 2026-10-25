var oe,
  na,
  hw = J(() => {
    "use strict";

    dl();
    Rt();
    oe = He(ot()), na = class t extends mi {
      constructor(e, n) {
        super("@", e, n);
      }
      createFunctionProposals(e, n, i, r) {
        for (let s of e) {
          let a = {
            label: s.name,
            detail: s.example,
            documentation: s.description,
            textEdit: Z.replace(this.getCompletionRange(n), s.name + "($0)"),
            insertTextFormat: ye.Snippet,
            kind: ee.Function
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
    na.builtInProposals = [{
      name: "if",
      example: "if(condition, trueValue [, falseValue]);",
      description: oe.t("returns one of two values depending on a condition.")
    }, {
      name: "boolean",
      example: "boolean(condition);",
      description: oe.t('"store" a boolean test for later evaluation in a guard or if().')
    }, {
      name: "length",
      example: "length(@list);",
      description: oe.t("returns the number of elements in a value list")
    }, {
      name: "extract",
      example: "extract(@list, index);",
      description: oe.t("returns a value at the specified position in the list")
    }, {
      name: "range",
      example: "range([start, ] end [, step]);",
      description: oe.t("generate a list spanning a range of values")
    }, {
      name: "each",
      example: "each(@list, ruleset);",
      description: oe.t("bind the evaluation of a ruleset to each member of a list.")
    }, {
      name: "escape",
      example: "escape(@string);",
      description: oe.t("URL encodes a string")
    }, {
      name: "e",
      example: "e(@string);",
      description: oe.t("escape string content")
    }, {
      name: "replace",
      example: "replace(@string, @pattern, @replacement[, @flags]);",
      description: oe.t("string replace")
    }, {
      name: "unit",
      example: "unit(@dimension, [@unit: '']);",
      description: oe.t("remove or change the unit of a dimension")
    }, {
      name: "color",
      example: "color(@string);",
      description: oe.t("parses a string to a color"),
      type: "color"
    }, {
      name: "convert",
      example: "convert(@value, unit);",
      description: oe.t("converts numbers from one type into another")
    }, {
      name: "data-uri",
      example: "data-uri([mimetype,] url);",
      description: oe.t("inlines a resource and falls back to `url()`"),
      type: "url"
    }, {
      name: "abs",
      description: oe.t("absolute value of a number"),
      example: "abs(number);"
    }, {
      name: "acos",
      description: oe.t("arccosine - inverse of cosine function"),
      example: "acos(number);"
    }, {
      name: "asin",
      description: oe.t("arcsine - inverse of sine function"),
      example: "asin(number);"
    }, {
      name: "ceil",
      example: "ceil(@number);",
      description: oe.t("rounds up to an integer")
    }, {
      name: "cos",
      description: oe.t("cosine function"),
      example: "cos(number);"
    }, {
      name: "floor",
      description: oe.t("rounds down to an integer"),
      example: "floor(@number);"
    }, {
      name: "percentage",
      description: oe.t("converts to a %, e.g. 0.5 > 50%"),
      example: "percentage(@number);",
      type: "percentage"
    }, {
      name: "round",
      description: oe.t("rounds a number to a number of places"),
      example: "round(number, [places: 0]);"
    }, {
      name: "sqrt",
      description: oe.t("calculates square root of a number"),
      example: "sqrt(number);"
    }, {
      name: "sin",
      description: oe.t("sine function"),
      example: "sin(number);"
    }, {
      name: "tan",
      description: oe.t("tangent function"),
      example: "tan(number);"
    }, {
      name: "atan",
      description: oe.t("arctangent - inverse of tangent function"),
      example: "atan(number);"
    }, {
      name: "pi",
      description: oe.t("returns pi"),
      example: "pi();"
    }, {
      name: "pow",
      description: oe.t("first argument raised to the power of the second argument"),
      example: "pow(@base, @exponent);"
    }, {
      name: "mod",
      description: oe.t("first argument modulus second argument"),
      example: "mod(number, number);"
    }, {
      name: "min",
      description: oe.t("returns the lowest of one or more values"),
      example: "min(@x, @y);"
    }, {
      name: "max",
      description: oe.t("returns the lowest of one or more values"),
      example: "max(@x, @y);"
    }];
    na.colorProposals = [{
      name: "argb",
      example: "argb(@color);",
      description: oe.t("creates a #AARRGGBB")
    }, {
      name: "hsl",
      example: "hsl(@hue, @saturation, @lightness);",
      description: oe.t("creates a color")
    }, {
      name: "hsla",
      example: "hsla(@hue, @saturation, @lightness, @alpha);",
      description: oe.t("creates a color")
    }, {
      name: "hsv",
      example: "hsv(@hue, @saturation, @value);",
      description: oe.t("creates a color")
    }, {
      name: "hsva",
      example: "hsva(@hue, @saturation, @value, @alpha);",
      description: oe.t("creates a color")
    }, {
      name: "hue",
      example: "hue(@color);",
      description: oe.t("returns the `hue` channel of `@color` in the HSL space")
    }, {
      name: "saturation",
      example: "saturation(@color);",
      description: oe.t("returns the `saturation` channel of `@color` in the HSL space")
    }, {
      name: "lightness",
      example: "lightness(@color);",
      description: oe.t("returns the `lightness` channel of `@color` in the HSL space")
    }, {
      name: "hsvhue",
      example: "hsvhue(@color);",
      description: oe.t("returns the `hue` channel of `@color` in the HSV space")
    }, {
      name: "hsvsaturation",
      example: "hsvsaturation(@color);",
      description: oe.t("returns the `saturation` channel of `@color` in the HSV space")
    }, {
      name: "hsvvalue",
      example: "hsvvalue(@color);",
      description: oe.t("returns the `value` channel of `@color` in the HSV space")
    }, {
      name: "red",
      example: "red(@color);",
      description: oe.t("returns the `red` channel of `@color`")
    }, {
      name: "green",
      example: "green(@color);",
      description: oe.t("returns the `green` channel of `@color`")
    }, {
      name: "blue",
      example: "blue(@color);",
      description: oe.t("returns the `blue` channel of `@color`")
    }, {
      name: "alpha",
      example: "alpha(@color);",
      description: oe.t("returns the `alpha` channel of `@color`")
    }, {
      name: "luma",
      example: "luma(@color);",
      description: oe.t("returns the `luma` value (perceptual brightness) of `@color`")
    }, {
      name: "saturate",
      example: "saturate(@color, 10%);",
      description: oe.t("return `@color` 10% points more saturated")
    }, {
      name: "desaturate",
      example: "desaturate(@color, 10%);",
      description: oe.t("return `@color` 10% points less saturated")
    }, {
      name: "lighten",
      example: "lighten(@color, 10%);",
      description: oe.t("return `@color` 10% points lighter")
    }, {
      name: "darken",
      example: "darken(@color, 10%);",
      description: oe.t("return `@color` 10% points darker")
    }, {
      name: "fadein",
      example: "fadein(@color, 10%);",
      description: oe.t("return `@color` 10% points less transparent")
    }, {
      name: "fadeout",
      example: "fadeout(@color, 10%);",
      description: oe.t("return `@color` 10% points more transparent")
    }, {
      name: "fade",
      example: "fade(@color, 50%);",
      description: oe.t("return `@color` with 50% transparency")
    }, {
      name: "spin",
      example: "spin(@color, 10);",
      description: oe.t("return `@color` with a 10 degree larger in hue")
    }, {
      name: "mix",
      example: "mix(@color1, @color2, [@weight: 50%]);",
      description: oe.t("return a mix of `@color1` and `@color2`")
    }, {
      name: "greyscale",
      example: "greyscale(@color);",
      description: oe.t("returns a grey, 100% desaturated color")
    }, {
      name: "contrast",
      example: "contrast(@color1, [@darkcolor: black], [@lightcolor: white], [@threshold: 43%]);",
      description: oe.t("return `@darkcolor` if `@color1 is> 43% luma` otherwise return `@lightcolor`, see notes")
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
function uw(t, e) {
  let n = fF(t);
  return gF(n, e);
}
function fF(t) {
  function e(h) {
    return t.positionAt(h.offset).line;
  }
  function n(h) {
    return t.positionAt(h.offset + h.len).line;
  }
  function i() {
    switch (t.languageId) {
      case "scss":
        return new Qs();
      case "less":
        return new ta();
      default:
        return new Nt();
    }
  }
  function r(h, d) {
    let u = e(h),
      b = n(h);
    return u !== b ? {
      startLine: u,
      endLine: b,
      kind: d
    } : null;
  }
  let s = [],
    a = [],
    l = i();
  l.ignoreComment = !1, l.setSource(t.getText());
  let o = l.scan(),
    c = null;
  for (; o.type !== g.EOF;) {
    switch (o.type) {
      case g.CurlyL:
      case yl:
        {
          a.push({
            line: e(o),
            type: "brace",
            isStart: !0
          });
          break;
        }
      case g.CurlyR:
        {
          if (a.length !== 0) {
            let h = dw(a, "brace");
            if (!h) break;
            let d = n(o);
            h.type === "brace" && (c && n(c) !== d && d--, h.line !== d && s.push({
              startLine: h.line,
              endLine: d,
              kind: void 0
            }));
          }
          break;
        }
      case g.Comment:
        {
          let h = b => b === "#region" ? {
              line: e(o),
              type: "comment",
              isStart: !0
            } : {
              line: n(o),
              type: "comment",
              isStart: !1
            },
            u = (b => {
              let M = b.text.match(/^\s*\/\*\s*(#region|#endregion)\b\s*(.*?)\s*\*\//);
              if (M) return h(M[1]);
              if (t.languageId === "scss" || t.languageId === "less") {
                let y = b.text.match(/^\s*\/\/\s*(#region|#endregion)\b\s*(.*?)\s*/);
                if (y) return h(y[1]);
              }
              return null;
            })(o);
          if (u) {
            if (u.isStart) a.push(u);else {
              let b = dw(a, "comment");
              if (!b) break;
              b.type === "comment" && b.line !== u.line && s.push({
                startLine: b.line,
                endLine: u.line,
                kind: "region"
              });
            }
          } else {
            let b = r(o, "comment");
            b && s.push(b);
          }
          break;
        }
    }
    c = o, o = l.scan();
  }
  return s;
}
function dw(t, e) {
  if (t.length === 0) return null;
  for (let n = t.length - 1; n >= 0; n--) if (t[n].type === e && t[n].isStart) return t.splice(n, 1)[0];
  return null;
}
function gF(t, e) {
  let n = e && e.rangeLimit || Number.MAX_VALUE,
    i = t.sort((a, l) => {
      let o = a.startLine - l.startLine;
      return o === 0 && (o = a.endLine - l.endLine), o;
    }),
    r = [],
    s = -1;
  return i.forEach(a => {
    a.startLine < s && s < a.endLine || (r.push(a), s = a.endLine);
  }), r.length < n ? r : r.slice(0, n);
}
var pw = J(() => {
  "use strict";

  ni();
  Eu();
  Du();
});