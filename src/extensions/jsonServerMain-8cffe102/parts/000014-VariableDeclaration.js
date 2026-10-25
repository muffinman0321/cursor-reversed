var qh,
  Wo,
  Ih = re(() => {
    "use strict";

    lr();
    Wr();
    Eh();
    qh = Xe(wt());
    at();
    Wo = class {
      constructor(t) {
        this.schemaService = t;
      }
      findDocumentSymbols(t, n, r = {
        resultLimit: Number.MAX_VALUE
      }) {
        let i = n.root;
        if (!i) return [];
        let o = r.resultLimit || Number.MAX_VALUE,
          s = t.uri;
        if ((s === "vscode://defaultsettings/keybindings.json" || un(s.toLowerCase(), "/user/keybindings.json")) && i.type === "array") {
          let f = [];
          for (let _ of i.items) if (_.type === "object") {
            for (let y of _.properties) if (y.keyNode.value === "key" && y.valueNode) {
              let w = At.create(t.uri, ln(t, _));
              if (f.push({
                name: Ah(y.valueNode),
                kind: nt.Function,
                location: w
              }), o--, o <= 0) return r && r.onResultLimitExceeded && r.onResultLimitExceeded(s), f;
            }
          }
          return f;
        }
        let a = [{
            node: i,
            containerName: ""
          }],
          p = 0,
          c = !1,
          l = [],
          x = (f, _) => {
            f.type === "array" ? f.items.forEach(y => {
              y && a.push({
                node: y,
                containerName: _
              });
            }) : f.type === "object" && f.properties.forEach(y => {
              let w = y.valueNode;
              if (w) if (o > 0) {
                o--;
                let S = At.create(t.uri, ln(t, y)),
                  T = _ ? _ + "." + y.keyNode.value : y.keyNode.value;
                l.push({
                  name: this.getKeyLabel(y),
                  kind: this.getSymbolKind(w.type),
                  location: S,
                  containerName: _
                }), a.push({
                  node: w,
                  containerName: T
                });
              } else c = !0;
            });
          };
        for (; p < a.length;) {
          let f = a[p++];
          x(f.node, f.containerName);
        }
        return c && r && r.onResultLimitExceeded && r.onResultLimitExceeded(s), l;
      }
      findDocumentSymbols2(t, n, r = {
        resultLimit: Number.MAX_VALUE
      }) {
        let i = n.root;
        if (!i) return [];
        let o = r.resultLimit || Number.MAX_VALUE,
          s = t.uri;
        if ((s === "vscode://defaultsettings/keybindings.json" || un(s.toLowerCase(), "/user/keybindings.json")) && i.type === "array") {
          let f = [];
          for (let _ of i.items) if (_.type === "object") {
            for (let y of _.properties) if (y.keyNode.value === "key" && y.valueNode) {
              let w = ln(t, _),
                S = ln(t, y.keyNode);
              if (f.push({
                name: Ah(y.valueNode),
                kind: nt.Function,
                range: w,
                selectionRange: S
              }), o--, o <= 0) return r && r.onResultLimitExceeded && r.onResultLimitExceeded(s), f;
            }
          }
          return f;
        }
        let a = [],
          p = [{
            node: i,
            result: a
          }],
          c = 0,
          l = !1,
          x = (f, _) => {
            f.type === "array" ? f.items.forEach((y, w) => {
              if (y) if (o > 0) {
                o--;
                let S = ln(t, y),
                  T = S,
                  u = {
                    name: String(w),
                    kind: this.getSymbolKind(y.type),
                    range: S,
                    selectionRange: T,
                    children: []
                  };
                _.push(u), p.push({
                  result: u.children,
                  node: y
                });
              } else l = !0;
            }) : f.type === "object" && f.properties.forEach(y => {
              let w = y.valueNode;
              if (w) if (o > 0) {
                o--;
                let S = ln(t, y),
                  T = ln(t, y.keyNode),
                  m = [],
                  u = {
                    name: this.getKeyLabel(y),
                    kind: this.getSymbolKind(w.type),
                    range: S,
                    selectionRange: T,
                    children: m,
                    detail: this.getDetail(w)
                  };
                _.push(u), p.push({
                  result: m,
                  node: w
                });
              } else l = !0;
            });
          };
        for (; c < p.length;) {
          let f = p[c++];
          x(f.node, f.result);
        }
        return l && r && r.onResultLimitExceeded && r.onResultLimitExceeded(s), a;
      }
      getSymbolKind(t) {
        switch (t) {
          case "object":
            return nt.Module;
          case "string":
            return nt.String;
          case "number":
            return nt.Number;
          case "array":
            return nt.Array;
          case "boolean":
            return nt.Boolean;
          default:
            return nt.Variable;
        }
      }
      getKeyLabel(t) {
        let n = t.keyNode.value;
        return n && (n = n.replace(/[\n]/g, "\u21B5")), n && n.trim() ? n : `"${n}"`;
      }
      getDetail(t) {
        if (t) {
          if (t.type === "boolean" || t.type === "number" || t.type === "null" || t.type === "string") return String(t.value);
          if (t.type === "array") return t.children.length ? void 0 : "[]";
          if (t.type === "object") return t.children.length ? void 0 : "{}";
        }
      }
      findDocumentColors(t, n, r) {
        return this.schemaService.getSchemaForResource(t.uri, n).then(i => {
          let o = [];
          if (i) {
            let s = r && typeof r.resultLimit == "number" ? r.resultLimit : Number.MAX_VALUE,
              a = n.getMatchingSchemas(i.schema),
              p = {};
            for (let c of a) if (!c.inverted && c.schema && (c.schema.format === "color" || c.schema.format === "color-hex") && c.node && c.node.type === "string") {
              let l = String(c.node.offset);
              if (!p[l]) {
                let x = jh(Ot(c.node));
                if (x) {
                  let f = ln(t, c.node);
                  o.push({
                    color: x,
                    range: f
                  });
                }
                if (p[l] = !0, s--, s <= 0) return r && r.onResultLimitExceeded && r.onResultLimitExceeded(t.uri), o;
              }
            }
          }
          return o;
        });
      }
      getColorPresentations(t, n, r, i) {
        let o = [],
          s = Math.round(r.red * 255),
          a = Math.round(r.green * 255),
          p = Math.round(r.blue * 255);
        function c(x) {
          let f = x.toString(16);
          return f.length !== 2 ? "0" + f : f;
        }
        let l;
        return r.alpha === 1 ? l = `#${c(s)}${c(a)}${c(p)}` : l = `#${c(s)}${c(a)}${c(p)}${c(Math.round(r.alpha * 255))}`, o.push({
          label: l,
          textEdit: ke.replace(i, JSON.stringify(l))
        }), o;
      }
    };
  });
var Lh,
  Fh = re(() => {
    "use strict";

    Lh = {
      $id: "https://json-schema.org/draft/2019-09/schema",
      $schema: "https://json-schema.org/draft/2019-09/schema",
      title: "(Flattened static) Core and Validation specifications meta-schema",
      type: ["object", "boolean"],
      properties: {
        definitions: {
          $comment: "While no longer an official keyword as it is replaced by $defs, this keyword is retained in the meta-schema to prevent incompatible extensions as it remains in common use.",
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        dependencies: {
          $comment: '"dependencies" is no longer a keyword, but schema authors should avoid redefining it to facilitate a smooth transition to "dependentSchemas" and "dependentRequired"',
          type: "object",
          additionalProperties: {
            anyOf: [{
              $ref: "#"
            }, {
              $ref: "#/$defs/stringArray"
            }]
          }
        },
        $id: {
          type: "string",
          format: "uri-reference",
          $comment: "Non-empty fragments not allowed.",
          pattern: "^[^#]*#?$"
        },
        $schema: {
          type: "string",
          format: "uri"
        },
        $anchor: {
          type: "string",
          pattern: "^[A-Za-z][-A-Za-z0-9.:_]*$"
        },
        $ref: {
          type: "string",
          format: "uri-reference"
        },
        $recursiveAnchor: {
          type: "boolean",
          default: !1
        },
        $vocabulary: {
          type: "object",
          propertyNames: {
            type: "string",
            format: "uri"
          },
          additionalProperties: {
            type: "boolean"
          }
        },
        $comment: {
          type: "string"
        },
        $defs: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        additionalItems: {
          $ref: "#"
        },
        unevaluatedItems: {
          $ref: "#"
        },
        items: {
          anyOf: [{
            $ref: "#"
          }, {
            $ref: "#/$defs/schemaArray"
          }]
        },
        contains: {
          $ref: "#"
        },
        additionalProperties: {
          $ref: "#"
        },
        unevaluatedProperties: {
          $ref: "#"
        },
        properties: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        patternProperties: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          propertyNames: {
            format: "regex"
          },
          default: {}
        },
        dependentSchemas: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          }
        },
        propertyNames: {
          $ref: "#"
        },
        if: {
          $ref: "#"
        },
        then: {
          $ref: "#"
        },
        else: {
          $ref: "#"
        },
        allOf: {
          $ref: "#/$defs/schemaArray"
        },
        anyOf: {
          $ref: "#/$defs/schemaArray"
        },
        oneOf: {
          $ref: "#/$defs/schemaArray"
        },
        not: {
          $ref: "#"
        },
        multipleOf: {
          type: "number",
          exclusiveMinimum: 0
        },
        maximum: {
          type: "number"
        },
        exclusiveMaximum: {
          type: "number"
        },
        minimum: {
          type: "number"
        },
        exclusiveMinimum: {
          type: "number"
        },
        maxLength: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minLength: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        pattern: {
          type: "string",
          format: "regex"
        },
        maxItems: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minItems: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        uniqueItems: {
          type: "boolean",
          default: !1
        },
        maxContains: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minContains: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 1
        },
        maxProperties: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minProperties: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        required: {
          $ref: "#/$defs/stringArray"
        },
        dependentRequired: {
          type: "object",
          additionalProperties: {
            $ref: "#/$defs/stringArray"
          }
        },
        const: !0,
        enum: {
          type: "array",
          items: !0
        },
        type: {
          anyOf: [{
            $ref: "#/$defs/simpleTypes"
          }, {
            type: "array",
            items: {
              $ref: "#/$defs/simpleTypes"
            },
            minItems: 1,
            uniqueItems: !0
          }]
        },
        title: {
          type: "string"
        },
        description: {
          type: "string"
        },
        default: !0,
        deprecated: {
          type: "boolean",
          default: !1
        },
        readOnly: {
          type: "boolean",
          default: !1
        },
        writeOnly: {
          type: "boolean",
          default: !1
        },
        examples: {
          type: "array",
          items: !0
        },
        format: {
          type: "string"
        },
        contentMediaType: {
          type: "string"
        },
        contentEncoding: {
          type: "string"
        },
        contentSchema: {
          $ref: "#"
        }
      },
      $defs: {
        schemaArray: {
          type: "array",
          minItems: 1,
          items: {
            $ref: "#"
          }
        },
        nonNegativeInteger: {
          type: "integer",
          minimum: 0
        },
        nonNegativeIntegerDefault0: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 0
        },
        simpleTypes: {
          enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
        },
        stringArray: {
          type: "array",
          items: {
            type: "string"
          },
          uniqueItems: !0,
          default: []
        }
      }
    };
  });
var $h,
  Vh = re(() => {
    "use strict";

    $h = {
      $id: "https://json-schema.org/draft/2020-12/schema",
      $schema: "https://json-schema.org/draft/2020-12/schema",
      title: "(Flattened static) Core and Validation specifications meta-schema",
      type: ["object", "boolean"],
      properties: {
        definitions: {
          $comment: "While no longer an official keyword as it is replaced by $defs, this keyword is retained in the meta-schema to prevent incompatible extensions as it remains in common use.",
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        dependencies: {
          $comment: '"dependencies" is no longer a keyword, but schema authors should avoid redefining it to facilitate a smooth transition to "dependentSchemas" and "dependentRequired"',
          type: "object",
          additionalProperties: {
            anyOf: [{
              $ref: "#"
            }, {
              $ref: "#/$defs/stringArray"
            }]
          }
        },
        $id: {
          type: "string",
          format: "uri-reference",
          $comment: "Non-empty fragments not allowed.",
          pattern: "^[^#]*#?$"
        },
        $schema: {
          type: "string",
          format: "uri"
        },
        $anchor: {
          type: "string",
          pattern: "^[A-Za-z_][-A-Za-z0-9._]*$"
        },
        $ref: {
          type: "string",
          format: "uri-reference"
        },
        $dynamicRef: {
          type: "string",
          format: "uri-reference"
        },
        $vocabulary: {
          type: "object",
          propertyNames: {
            type: "string",
            format: "uri"
          },
          additionalProperties: {
            type: "boolean"
          }
        },
        $comment: {
          type: "string"
        },
        $defs: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        prefixItems: {
          $ref: "#/$defs/schemaArray"
        },
        items: {
          $ref: "#"
        },
        contains: {
          $ref: "#"
        },
        additionalProperties: {
          $ref: "#"
        },
        properties: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          default: {}
        },
        patternProperties: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          },
          propertyNames: {
            format: "regex"
          },
          default: {}
        },
        dependentSchemas: {
          type: "object",
          additionalProperties: {
            $ref: "#"
          }
        },
        propertyNames: {
          $ref: "#"
        },
        if: {
          $ref: "#"
        },
        then: {
          $ref: "#"
        },
        else: {
          $ref: "#"
        },
        allOf: {
          $ref: "#/$defs/schemaArray"
        },
        anyOf: {
          $ref: "#/$defs/schemaArray"
        },
        oneOf: {
          $ref: "#/$defs/schemaArray"
        },
        not: {
          $ref: "#"
        },
        unevaluatedItems: {
          $ref: "#"
        },
        unevaluatedProperties: {
          $ref: "#"
        },
        multipleOf: {
          type: "number",
          exclusiveMinimum: 0
        },
        maximum: {
          type: "number"
        },
        exclusiveMaximum: {
          type: "number"
        },
        minimum: {
          type: "number"
        },
        exclusiveMinimum: {
          type: "number"
        },
        maxLength: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minLength: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        pattern: {
          type: "string",
          format: "regex"
        },
        maxItems: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minItems: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        uniqueItems: {
          type: "boolean",
          default: !1
        },
        maxContains: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minContains: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 1
        },
        maxProperties: {
          $ref: "#/$defs/nonNegativeInteger"
        },
        minProperties: {
          $ref: "#/$defs/nonNegativeIntegerDefault0"
        },
        required: {
          $ref: "#/$defs/stringArray"
        },
        dependentRequired: {
          type: "object",
          additionalProperties: {
            $ref: "#/$defs/stringArray"
          }
        },
        const: !0,
        enum: {
          type: "array",
          items: !0
        },
        type: {
          anyOf: [{
            $ref: "#/$defs/simpleTypes"
          }, {
            type: "array",
            items: {
              $ref: "#/$defs/simpleTypes"
            },
            minItems: 1,
            uniqueItems: !0
          }]
        },
        title: {
          type: "string"
        },
        description: {
          type: "string"
        },
        default: !0,
        deprecated: {
          type: "boolean",
          default: !1
        },
        readOnly: {
          type: "boolean",
          default: !1
        },
        writeOnly: {
          type: "boolean",
          default: !1
        },
        examples: {
          type: "array",
          items: !0
        },
        format: {
          type: "string"
        },
        contentMediaType: {
          type: "string"
        },
        contentEncoding: {
          type: "string"
        },
        contentSchema: {
          $ref: "#"
        }
      },
      $defs: {
        schemaArray: {
          type: "array",
          minItems: 1,
          items: {
            $ref: "#"
          }
        },
        nonNegativeInteger: {
          type: "integer",
          minimum: 0
        },
        nonNegativeIntegerDefault0: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 0
        },
        simpleTypes: {
          enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
        },
        stringArray: {
          type: "array",
          items: {
            type: "string"
          },
          uniqueItems: !0,
          default: []
        }
      }
    };
  });