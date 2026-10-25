var Y,
  Uo,
  Dv,
  Wh = re(() => {
    "use strict";

    Fh();
    Vh();
    Y = Xe(wt()), Uo = {
      schemaAssociations: [],
      schemas: {
        "https://json-schema.org/draft-04/schema": {
          definitions: {
            schemaArray: {
              type: "array",
              minItems: 1,
              items: {
                $ref: "#"
              }
            },
            positiveInteger: {
              type: "integer",
              minimum: 0
            },
            positiveIntegerDefault0: {
              allOf: [{
                $ref: "#/definitions/positiveInteger"
              }, {
                default: 0
              }]
            },
            simpleTypes: {
              type: "string",
              enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
            },
            stringArray: {
              type: "array",
              items: {
                type: "string"
              },
              minItems: 1,
              uniqueItems: !0
            }
          },
          type: "object",
          properties: {
            id: {
              type: "string",
              format: "uri"
            },
            $schema: {
              type: "string",
              format: "uri"
            },
            title: {
              type: "string"
            },
            description: {
              type: "string"
            },
            default: {},
            multipleOf: {
              type: "number",
              minimum: 0,
              exclusiveMinimum: !0
            },
            maximum: {
              type: "number"
            },
            exclusiveMaximum: {
              type: "boolean",
              default: !1
            },
            minimum: {
              type: "number"
            },
            exclusiveMinimum: {
              type: "boolean",
              default: !1
            },
            maxLength: {
              allOf: [{
                $ref: "#/definitions/positiveInteger"
              }]
            },
            minLength: {
              allOf: [{
                $ref: "#/definitions/positiveIntegerDefault0"
              }]
            },
            pattern: {
              type: "string",
              format: "regex"
            },
            additionalItems: {
              anyOf: [{
                type: "boolean"
              }, {
                $ref: "#"
              }],
              default: {}
            },
            items: {
              anyOf: [{
                $ref: "#"
              }, {
                $ref: "#/definitions/schemaArray"
              }],
              default: {}
            },
            maxItems: {
              allOf: [{
                $ref: "#/definitions/positiveInteger"
              }]
            },
            minItems: {
              allOf: [{
                $ref: "#/definitions/positiveIntegerDefault0"
              }]
            },
            uniqueItems: {
              type: "boolean",
              default: !1
            },
            maxProperties: {
              allOf: [{
                $ref: "#/definitions/positiveInteger"
              }]
            },
            minProperties: {
              allOf: [{
                $ref: "#/definitions/positiveIntegerDefault0"
              }]
            },
            required: {
              allOf: [{
                $ref: "#/definitions/stringArray"
              }]
            },
            additionalProperties: {
              anyOf: [{
                type: "boolean"
              }, {
                $ref: "#"
              }],
              default: {}
            },
            definitions: {
              type: "object",
              additionalProperties: {
                $ref: "#"
              },
              default: {}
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
              default: {}
            },
            dependencies: {
              type: "object",
              additionalProperties: {
                anyOf: [{
                  $ref: "#"
                }, {
                  $ref: "#/definitions/stringArray"
                }]
              }
            },
            enum: {
              type: "array",
              minItems: 1,
              uniqueItems: !0
            },
            type: {
              anyOf: [{
                $ref: "#/definitions/simpleTypes"
              }, {
                type: "array",
                items: {
                  $ref: "#/definitions/simpleTypes"
                },
                minItems: 1,
                uniqueItems: !0
              }]
            },
            format: {
              anyOf: [{
                type: "string",
                enum: ["date-time", "uri", "email", "hostname", "ipv4", "ipv6", "regex"]
              }, {
                type: "string"
              }]
            },
            allOf: {
              allOf: [{
                $ref: "#/definitions/schemaArray"
              }]
            },
            anyOf: {
              allOf: [{
                $ref: "#/definitions/schemaArray"
              }]
            },
            oneOf: {
              allOf: [{
                $ref: "#/definitions/schemaArray"
              }]
            },
            not: {
              allOf: [{
                $ref: "#"
              }]
            }
          },
          dependencies: {
            exclusiveMaximum: ["maximum"],
            exclusiveMinimum: ["minimum"]
          },
          default: {}
        },
        "https://json-schema.org/draft-07/schema": {
          definitions: {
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
              allOf: [{
                $ref: "#/definitions/nonNegativeInteger"
              }, {
                default: 0
              }]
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
          },
          type: ["object", "boolean"],
          properties: {
            $id: {
              type: "string",
              format: "uri-reference"
            },
            $schema: {
              type: "string",
              format: "uri"
            },
            $ref: {
              type: "string",
              format: "uri-reference"
            },
            $comment: {
              type: "string"
            },
            title: {
              type: "string"
            },
            description: {
              type: "string"
            },
            default: !0,
            readOnly: {
              type: "boolean",
              default: !1
            },
            examples: {
              type: "array",
              items: !0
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
              $ref: "#/definitions/nonNegativeInteger"
            },
            minLength: {
              $ref: "#/definitions/nonNegativeIntegerDefault0"
            },
            pattern: {
              type: "string",
              format: "regex"
            },
            additionalItems: {
              $ref: "#"
            },
            items: {
              anyOf: [{
                $ref: "#"
              }, {
                $ref: "#/definitions/schemaArray"
              }],
              default: !0
            },
            maxItems: {
              $ref: "#/definitions/nonNegativeInteger"
            },
            minItems: {
              $ref: "#/definitions/nonNegativeIntegerDefault0"
            },
            uniqueItems: {
              type: "boolean",
              default: !1
            },
            contains: {
              $ref: "#"
            },
            maxProperties: {
              $ref: "#/definitions/nonNegativeInteger"
            },
            minProperties: {
              $ref: "#/definitions/nonNegativeIntegerDefault0"
            },
            required: {
              $ref: "#/definitions/stringArray"
            },
            additionalProperties: {
              $ref: "#"
            },
            definitions: {
              type: "object",
              additionalProperties: {
                $ref: "#"
              },
              default: {}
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
            dependencies: {
              type: "object",
              additionalProperties: {
                anyOf: [{
                  $ref: "#"
                }, {
                  $ref: "#/definitions/stringArray"
                }]
              }
            },
            propertyNames: {
              $ref: "#"
            },
            const: !0,
            enum: {
              type: "array",
              items: !0,
              minItems: 1,
              uniqueItems: !0
            },
            type: {
              anyOf: [{
                $ref: "#/definitions/simpleTypes"
              }, {
                type: "array",
                items: {
                  $ref: "#/definitions/simpleTypes"
                },
                minItems: 1,
                uniqueItems: !0
              }]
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
              $ref: "#/definitions/schemaArray"
            },
            anyOf: {
              $ref: "#/definitions/schemaArray"
            },
            oneOf: {
              $ref: "#/definitions/schemaArray"
            },
            not: {
              $ref: "#"
            }
          },
          default: !0
        },
        "https://json-schema.org/draft/2020-12/schema": $h,
        "https://json-schema.org/draft/2019-09/schema": Lh
      }
    }, Dv = {
      id: Y.t("A unique identifier for the schema."),
      $schema: Y.t("The schema to verify this document against."),
      title: Y.t("A descriptive title of the schema."),
      description: Y.t("A long description of the schema. Used in hover menus and suggestions."),
      default: Y.t("A default value. Used by suggestions."),
      multipleOf: Y.t("A number that should cleanly divide the current value (i.e. have no remainder)."),
      maximum: Y.t("The maximum numerical value, inclusive by default."),
      exclusiveMaximum: Y.t("Makes the maximum property exclusive."),
      minimum: Y.t("The minimum numerical value, inclusive by default."),
      exclusiveMinimum: Y.t("Makes the minimum property exclusive."),
      maxLength: Y.t("The maximum length of a string."),
      minLength: Y.t("The minimum length of a string."),
      pattern: Y.t("A regular expression to match the string against. It is not implicitly anchored."),
      additionalItems: Y.t("For arrays, only when items is set as an array. If items are a schema, this schema validates items after the ones specified by the items schema. If false, additional items will cause validation to fail."),
      items: Y.t("For arrays. Can either be a schema to validate every element against or an array of schemas to validate each item against in order (the first schema will validate the first element, the second schema will validate the second element, and so on."),
      maxItems: Y.t("The maximum number of items that can be inside an array. Inclusive."),
      minItems: Y.t("The minimum number of items that can be inside an array. Inclusive."),
      uniqueItems: Y.t("If all of the items in the array must be unique. Defaults to false."),
      maxProperties: Y.t("The maximum number of properties an object can have. Inclusive."),
      minProperties: Y.t("The minimum number of properties an object can have. Inclusive."),
      required: Y.t("An array of strings that lists the names of all properties required on this object."),
      additionalProperties: Y.t("Either a schema or a boolean. If a schema, used to validate all properties not matched by 'properties', 'propertyNames', or 'patternProperties'. If false, any properties not defined by the adjacent keywords will cause this schema to fail."),
      definitions: Y.t("Not used for validation. Place subschemas here that you wish to reference inline with $ref."),
      properties: Y.t("A map of property names to schemas for each property."),
      patternProperties: Y.t("A map of regular expressions on property names to schemas for matching properties."),
      dependencies: Y.t("A map of property names to either an array of property names or a schema. An array of property names means the property named in the key depends on the properties in the array being present in the object in order to be valid. If the value is a schema, then the schema is only applied to the object if the property in the key exists on the object."),
      enum: Y.t("The set of literal values that are valid."),
      type: Y.t("Either a string of one of the basic schema types (number, integer, null, array, object, boolean, string) or an array of strings specifying a subset of those types."),
      format: Y.t("Describes the format expected for the value. By default, not used for validation"),
      allOf: Y.t("An array of schemas, all of which must match."),
      anyOf: Y.t("An array of schemas, where at least one must match."),
      oneOf: Y.t("An array of schemas, exactly one of which must match."),
      not: Y.t("A schema which must not match."),
      $id: Y.t("A unique identifier for the schema."),
      $ref: Y.t("Reference a definition hosted on any location."),
      $comment: Y.t("Comments from schema authors to readers or maintainers of the schema."),
      readOnly: Y.t("Indicates that the value of the instance is managed exclusively by the owning authority."),
      examples: Y.t("Sample JSON values associated with a particular schema, for the purpose of illustrating usage."),
      contains: Y.t('An array instance is valid against "contains" if at least one of its elements is valid against the given schema.'),
      propertyNames: Y.t("If the instance is an object, this keyword validates if every property name in the instance validates against the provided schema."),
      const: Y.t("An instance validates successfully against this keyword if its value is equal to the value of the keyword."),
      contentMediaType: Y.t("Describes the media type of a string property."),
      contentEncoding: Y.t("Describes the content encoding of a string property."),
      if: Y.t('The validation outcome of the "if" subschema controls which of the "then" or "else" keywords are evaluated.'),
      then: Y.t('The "then" subschema is used for validation when the "if" subschema succeeds.'),
      else: Y.t('The "else" subschema is used for validation when the "if" subschema fails.')
    };
    for (let e in Uo.schemas) {
      let t = Uo.schemas[e];
      for (let n in t.properties) {
        let r = t.properties[n];
        typeof r == "boolean" && (r = t.properties[n] = {});
        let i = Dv[n];
        i && (r.description = i);
      }
    }
  });
function Uh(e, t) {
  if (typeof e != "string") throw new TypeError("Expected a string");
  let n = String(e),
    r = "",
    i = t ? !!t.extended : !1,
    o = t ? !!t.globstar : !1,
    s = !1,
    a = t && typeof t.flags == "string" ? t.flags : "",
    p;
  for (let c = 0, l = n.length; c < l; c++) switch (p = n[c], p) {
    case "/":
    case "$":
    case "^":
    case "+":
    case ".":
    case "(":
    case ")":
    case "=":
    case "!":
    case "|":
      r += "\\" + p;
      break;
    case "?":
      if (i) {
        r += ".";
        break;
      }
    case "[":
    case "]":
      if (i) {
        r += p;
        break;
      }
    case "{":
      if (i) {
        s = !0, r += "(";
        break;
      }
    case "}":
      if (i) {
        s = !1, r += ")";
        break;
      }
    case ",":
      if (s) {
        r += "|";
        break;
      }
      r += "\\" + p;
      break;
    case "*":
      let x = n[c - 1],
        f = 1;
      for (; n[c + 1] === "*";) f++, c++;
      let _ = n[c + 1];
      o ? f > 1 && (x === "/" || x === void 0 || x === "{" || x === ",") && (_ === "/" || _ === void 0 || _ === "," || _ === "}") ? (_ === "/" ? c++ : x === "/" && r.endsWith("\\/") && (r = r.substr(0, r.length - 2)), r += "((?:[^/]*(?:/|$))*)") : r += "([^/]*)" : r += ".*";
      break;
    default:
      r += p;
  }
  return (!a || !~a.indexOf("g")) && (r = "^" + r + "$"), new RegExp(r, a);
}
var Hh = re(() => {
  "use strict";
});
function Rt(e, t, n) {
  let r = n ? [{
    location: {
      uri: n,
      range: X.create(0, 0, 0, 0)
    },
    message: e
  }] : void 0;
  return {
    message: e,
    code: t,
    relatedInformation: r
  };
}
function Bh(e) {
  try {
    return kt.parse(e).with({
      fragment: null,
      query: null
    }).toString(!0);
  } catch {
    return e;
  }
}
function Jr(e) {
  try {
    let t = kt.parse(e);
    if (t.scheme === "file") return t.fsPath;
  } catch {}
  return e;
}
var bt,
  Sv,
  Pv,
  yu,
  bu,
  Pn,
  Ho,
  Bo,
  xv,
  zh = re(() => {
    "use strict";

    cn();
    Ur();
    Wr();
    lr();
    at();
    bt = Xe(wt());
    Hh();
    Vr();
    $n();
    Sv = "!", Pv = "/", yu = class {
      constructor(t, n, r) {
        this.folderUri = n, this.uris = r, this.globWrappers = [];
        try {
          for (let i of t) {
            let o = i[0] !== Sv;
            o || (i = i.substring(1)), i.length > 0 && (i[0] === Pv && (i = i.substring(1)), this.globWrappers.push({
              regexp: Uh("**/" + i, {
                extended: !0,
                globstar: !0
              }),
              include: o
            }));
          }
          n && (n = Bh(n), n.endsWith("/") || (n = n + "/"), this.folderUri = n);
        } catch {
          this.globWrappers.length = 0, this.uris = [];
        }
      }
      matchesPattern(t) {
        if (this.folderUri && !t.startsWith(this.folderUri)) return !1;
        let n = !1;
        for (let {
          regexp: r,
          include: i
        } of this.globWrappers) r.test(t) && (n = i);
        return n;
      }
      getURIs() {
        return this.uris;
      }
    }, bu = class {
      constructor(t, n, r) {
        this.service = t, this.uri = n, this.dependencies = new Set(), this.anchors = void 0, r && (this.unresolvedSchema = this.service.promise.resolve(new Pn(r)));
      }
      getUnresolvedSchema() {
        return this.unresolvedSchema || (this.unresolvedSchema = this.service.loadSchema(this.uri)), this.unresolvedSchema;
      }
      getResolvedSchema() {
        return this.resolvedSchema || (this.resolvedSchema = this.getUnresolvedSchema().then(t => this.service.resolveSchemaContent(t, this))), this.resolvedSchema;
      }
      clearSchema() {
        let t = !!this.unresolvedSchema;
        return this.resolvedSchema = void 0, this.unresolvedSchema = void 0, this.dependencies.clear(), this.anchors = void 0, t;
      }
    }, Pn = class {
      constructor(t, n = []) {
        this.schema = t, this.errors = n;
      }
    };
    Ho = class {
      constructor(t, n = [], r = [], i) {
        this.schema = t, this.errors = n, this.warnings = r, this.schemaDraft = i;
      }
      getSection(t) {
        let n = this.getSectionRecursive(t, this.schema);
        if (n) return Le(n);
      }
      getSectionRecursive(t, n) {
        if (!n || typeof n == "boolean" || t.length === 0) return n;
        let r = t.shift();
        if (n.properties && typeof n.properties[r]) return this.getSectionRecursive(t, n.properties[r]);
        if (n.patternProperties) {
          for (let i of Object.keys(n.patternProperties)) if (Sn(i)?.test(r)) return this.getSectionRecursive(t, n.patternProperties[i]);
        } else {
          if (typeof n.additionalProperties == "object") return this.getSectionRecursive(t, n.additionalProperties);
          if (r.match("[0-9]+")) {
            if (Array.isArray(n.items)) {
              let i = parseInt(r, 10);
              if (!isNaN(i) && n.items[i]) return this.getSectionRecursive(t, n.items[i]);
            } else if (n.items) return this.getSectionRecursive(t, n.items);
          }
        }
      }
    }, Bo = class {
      constructor(t, n, r) {
        this.contextService = n, this.requestService = t, this.promiseConstructor = r || Promise, this.callOnDispose = [], this.contributionSchemas = {}, this.contributionAssociations = [], this.schemasById = {}, this.filePatternAssociations = [], this.registeredSchemasIds = {};
      }
      getRegisteredSchemaIds(t) {
        return Object.keys(this.registeredSchemasIds).filter(n => {
          let r = kt.parse(n).scheme;
          return r !== "schemaservice" && (!t || t(r));
        });
      }
      get promise() {
        return this.promiseConstructor;
      }
      dispose() {
        for (; this.callOnDispose.length > 0;) this.callOnDispose.pop()();
      }
      onResourceChange(t) {
        this.cachedSchemaForResource = void 0;
        let n = !1;
        t = Ut(t);
        let r = [t],
          i = Object.keys(this.schemasById).map(o => this.schemasById[o]);
        for (; r.length;) {
          let o = r.pop();
          for (let s = 0; s < i.length; s++) {
            let a = i[s];
            a && (a.uri === o || a.dependencies.has(o)) && (a.uri !== o && r.push(a.uri), a.clearSchema() && (n = !0), i[s] = void 0);
          }
        }
        return n;
      }
      setSchemaContributions(t) {
        if (t.schemas) {
          let n = t.schemas;
          for (let r in n) {
            let i = Ut(r);
            this.contributionSchemas[i] = this.addSchemaHandle(i, n[r]);
          }
        }
        if (Array.isArray(t.schemaAssociations)) {
          let n = t.schemaAssociations;
          for (let r of n) {
            let i = r.uris.map(Ut),
              o = this.addFilePatternAssociation(r.pattern, r.folderUri, i);
            this.contributionAssociations.push(o);
          }
        }
      }
      addSchemaHandle(t, n) {
        let r = new bu(this, t, n);
        return this.schemasById[t] = r, r;
      }
      getOrAddSchemaHandle(t, n) {
        return this.schemasById[t] || this.addSchemaHandle(t, n);
      }
      addFilePatternAssociation(t, n, r) {
        let i = new yu(t, n, r);
        return this.filePatternAssociations.push(i), i;
      }
      registerExternalSchema(t) {
        let n = Ut(t.uri);
        return this.registeredSchemasIds[n] = !0, this.cachedSchemaForResource = void 0, t.fileMatch && t.fileMatch.length && this.addFilePatternAssociation(t.fileMatch, t.folderUri, [n]), t.schema ? this.addSchemaHandle(n, t.schema) : this.getOrAddSchemaHandle(n);
      }
      clearExternalSchemas() {
        this.schemasById = {}, this.filePatternAssociations = [], this.registeredSchemasIds = {}, this.cachedSchemaForResource = void 0;
        for (let t in this.contributionSchemas) this.schemasById[t] = this.contributionSchemas[t], this.registeredSchemasIds[t] = !0;
        for (let t of this.contributionAssociations) this.filePatternAssociations.push(t);
      }
      getResolvedSchema(t) {
        let n = Ut(t),
          r = this.schemasById[n];
        return r ? r.getResolvedSchema() : this.promise.resolve(void 0);
      }
      loadSchema(t) {
        if (!this.requestService) {
          let n = bt.t("Unable to load schema from '{0}'. No schema request service available", Jr(t));
          return this.promise.resolve(new Pn({}, [Rt(n, ee.SchemaResolveError, t)]));
        }
        return this.requestService(t).then(n => {
          if (!n) {
            let s = bt.t("Unable to load schema from '{0}': No content.", Jr(t));
            return new Pn({}, [Rt(s, ee.SchemaResolveError, t)]);
          }
          let r = [];
          n.charCodeAt(0) === 65279 && (r.push(Rt(bt.t("Problem reading content from '{0}': UTF-8 with BOM detected, only UTF 8 is allowed.", Jr(t)), ee.SchemaResolveError, t)), n = n.trimStart());
          let i = {},
            o = [];
          return i = uh(n, o), o.length && r.push(Rt(bt.t("Unable to parse content from '{0}': Parse error at offset {1}.", Jr(t), o[0].offset), ee.SchemaResolveError, t)), new Pn(i, r);
        }, n => {
          let {
            message: r,
            code: i
          } = n;
          if (typeof r != "string") {
            let a = n.toString(),
              p = n.toString().split("Error: ");
            p.length > 1 && (a = p[1]), un(a, ".") && (a = a.substr(0, a.length - 1)), r = a;
          }
          let o = ee.SchemaResolveError;
          typeof i == "number" && i < 65536 && (o += i);
          let s = bt.t("Unable to load schema from '{0}': {1}.", Jr(t), r);
          return new Pn({}, [Rt(s, o, t)]);
        });
      }
      resolveSchemaContent(t, n) {
        let r = t.errors.slice(0),
          i = t.schema,
          o = i.$schema ? pu(i.$schema) : void 0;
        if (o === Ke.v3) return this.promise.resolve(new Ho({}, [Rt(bt.t("Draft-03 schemas are not supported."), ee.SchemaUnsupportedFeature)], [], o));
        let s = new Set(),
          a = this.contextService,
          p = (w, S) => {
            S = decodeURIComponent(S);
            let T = w;
            return S[0] === "/" && (S = S.substring(1)), S.split("/").some(m => (m = m.replace(/~1/g, "/").replace(/~0/g, "~"), T = T[m], !T)), T;
          },
          c = (w, S, T) => (S.anchors || (S.anchors = y(w)), S.anchors.get(T)),
          l = (w, S) => {
            for (let T in S) S.hasOwnProperty(T) && T !== "id" && T !== "$id" && (w[T] = S[T]);
          },
          x = (w, S, T, m) => {
            let u;
            if (m === void 0 || m.length === 0 ? u = S : m.charAt(0) === "/" ? u = p(S, m) : u = c(S, T, m), u) l(w, u);else {
              let v = bt.t("$ref '{0}' in '{1}' can not be resolved.", m || "", T.uri);
              r.push(Rt(v, ee.SchemaResolveError));
            }
          },
          f = (w, S, T, m) => {
            a && !/^[A-Za-z][A-Za-z0-9+\-.+]*:\/.*/.test(S) && (S = a.resolveRelativePath(S, m.uri)), S = Ut(S);
            let u = this.getOrAddSchemaHandle(S);
            return u.getUnresolvedSchema().then(v => {
              if (m.dependencies.add(S), v.errors.length) {
                let D = v.errors[0],
                  h = T ? S + "#" + T : S,
                  d = T ? bt.t("Problems loading reference '{0}': {1}", T, D.message) : D.message;
                r.push(Rt(d, D.code, S));
              }
              return x(w, v.schema, u, T), _(w, v.schema, u);
            });
          },
          _ = (w, S, T) => {
            let m = [];
            return this.traverseNodes(w, u => {
              let v = new Set();
              for (; u.$ref;) {
                let D = u.$ref,
                  h = D.split("#", 2);
                if (delete u.$ref, h[0].length > 0) {
                  m.push(f(u, h[0], h[1], T));
                  return;
                } else if (!v.has(D)) {
                  let d = h[1];
                  x(u, S, T, d), v.add(D);
                }
              }
              u.$recursiveRef && s.add("$recursiveRef"), u.$dynamicRef && s.add("$dynamicRef");
            }), this.promise.all(m);
          },
          y = w => {
            let S = new Map();
            return this.traverseNodes(w, T => {
              let m = T.$id || T.id,
                u = No(m) && m.charAt(0) === "#" ? m.substring(1) : T.$anchor;
              u && (S.has(u) ? r.push(Rt(bt.t("Duplicate anchor declaration: '{0}'", u), ee.SchemaResolveError)) : S.set(u, T)), T.$recursiveAnchor && s.add("$recursiveAnchor"), T.$dynamicAnchor && s.add("$dynamicAnchor");
            }), S;
          };
        return _(i, i, n).then(w => {
          let S = [];
          return s.size && S.push(Rt(bt.t("The schema uses meta-schema features ({0}) that are not yet supported by the validator.", Array.from(s.keys()).join(", ")), ee.SchemaUnsupportedFeature)), new Ho(i, r, S, o);
        });
      }
      traverseNodes(t, n) {
        if (!t || typeof t != "object") return Promise.resolve(null);
        let r = new Set(),
          i = (...l) => {
            for (let x of l) Tt(x) && p.push(x);
          },
          o = (...l) => {
            for (let x of l) if (Tt(x)) for (let f in x) {
              let y = x[f];
              Tt(y) && p.push(y);
            }
          },
          s = (...l) => {
            for (let x of l) if (Array.isArray(x)) for (let f of x) Tt(f) && p.push(f);
          },
          a = l => {
            if (Array.isArray(l)) for (let x of l) Tt(x) && p.push(x);else Tt(l) && p.push(l);
          },
          p = [t],
          c = p.pop();
        for (; c;) r.has(c) || (r.add(c), n(c), i(c.additionalItems, c.additionalProperties, c.not, c.contains, c.propertyNames, c.if, c.then, c.else, c.unevaluatedItems, c.unevaluatedProperties), o(c.definitions, c.$defs, c.properties, c.patternProperties, c.dependencies, c.dependentSchemas), s(c.anyOf, c.allOf, c.oneOf, c.prefixItems), a(c.items)), c = p.pop();
      }
      getSchemaFromProperty(t, n) {
        if (n.root?.type === "object") {
          for (let r of n.root.properties) if (r.keyNode.value === "$schema" && r.valueNode?.type === "string") {
            let i = r.valueNode.value;
            return this.contextService && !/^\w[\w\d+.-]*:/.test(i) && (i = this.contextService.resolveRelativePath(i, t)), i;
          }
        }
      }
      getAssociatedSchemas(t) {
        let n = Object.create(null),
          r = [],
          i = Bh(t);
        for (let o of this.filePatternAssociations) if (o.matchesPattern(i)) for (let s of o.getURIs()) n[s] || (r.push(s), n[s] = !0);
        return r;
      }
      getSchemaURIsForResource(t, n) {
        let r = n && this.getSchemaFromProperty(t, n);
        return r ? [r] : this.getAssociatedSchemas(t);
      }
      getSchemaForResource(t, n) {
        if (n) {
          let o = this.getSchemaFromProperty(t, n);
          if (o) {
            let s = Ut(o);
            return this.getOrAddSchemaHandle(s).getResolvedSchema();
          }
        }
        if (this.cachedSchemaForResource && this.cachedSchemaForResource.resource === t) return this.cachedSchemaForResource.resolvedSchema;
        let r = this.getAssociatedSchemas(t),
          i = r.length > 0 ? this.createCombinedSchema(t, r).getResolvedSchema() : this.promise.resolve(void 0);
        return this.cachedSchemaForResource = {
          resource: t,
          resolvedSchema: i
        }, i;
      }
      createCombinedSchema(t, n) {
        if (n.length === 1) return this.getOrAddSchemaHandle(n[0]);
        {
          let r = "schemaservice://combinedSchema/" + encodeURIComponent(t),
            i = {
              allOf: n.map(o => ({
                $ref: o
              }))
            };
          return this.addSchemaHandle(r, i);
        }
      }
      getMatchingSchemas(t, n, r) {
        if (r) {
          let i = r.id || "schemaservice://untitled/matchingSchemas/" + xv++;
          return this.addSchemaHandle(i, r).getResolvedSchema().then(s => n.getMatchingSchemas(s.schema).filter(a => !a.inverted));
        }
        return this.getSchemaForResource(t.uri, n).then(i => i ? n.getMatchingSchemas(i.schema).filter(o => !o.inverted) : []);
      }
    }, xv = 0;
  });
function Jh(e, t) {
  let n = [],
    r = [],
    i = [],
    o = -1,
    s = lt(e.getText(), !1),
    a = s.scan();
  function p(y) {
    n.push(y), r.push(i.length);
  }
  for (; a !== 17;) {
    switch (a) {
      case 1:
      case 3:
        {
          let y = e.positionAt(s.getTokenOffset()).line,
            w = {
              startLine: y,
              endLine: y,
              kind: a === 1 ? "object" : "array"
            };
          i.push(w);
          break;
        }
      case 2:
      case 4:
        {
          let y = a === 2 ? "object" : "array";
          if (i.length > 0 && i[i.length - 1].kind === y) {
            let w = i.pop(),
              S = e.positionAt(s.getTokenOffset()).line;
            w && S > w.startLine + 1 && o !== w.startLine && (w.endLine = S - 1, p(w), o = w.startLine);
          }
          break;
        }
      case 13:
        {
          let y = e.positionAt(s.getTokenOffset()).line,
            w = e.positionAt(s.getTokenOffset() + s.getTokenLength()).line;
          s.getTokenError() === 1 && y + 1 < e.lineCount ? s.setPosition(e.offsetAt(ce.create(y + 1, 0))) : y < w && (p({
            startLine: y,
            endLine: w,
            kind: Zt.Comment
          }), o = y);
          break;
        }
      case 12:
        {
          let w = e.getText().substr(s.getTokenOffset(), s.getTokenLength()).match(/^\/\/\s*#(region\b)|(endregion\b)/);
          if (w) {
            let S = e.positionAt(s.getTokenOffset()).line;
            if (w[1]) {
              let T = {
                startLine: S,
                endLine: S,
                kind: Zt.Region
              };
              i.push(T);
            } else {
              let T = i.length - 1;
              for (; T >= 0 && i[T].kind !== Zt.Region;) T--;
              if (T >= 0) {
                let m = i[T];
                i.length = T, S > m.startLine && o !== m.startLine && (m.endLine = S, p(m), o = m.startLine);
              }
            }
          }
          break;
        }
    }
    a = s.scan();
  }
  let c = t && t.rangeLimit;
  if (typeof c != "number" || n.length <= c) return n;
  t && t.onRangeLimitExceeded && t.onRangeLimitExceeded(e.uri);
  let l = [];
  for (let y of r) y < 30 && (l[y] = (l[y] || 0) + 1);
  let x = 0,
    f = 0;
  for (let y = 0; y < l.length; y++) {
    let w = l[y];
    if (w) {
      if (w + x > c) {
        f = y;
        break;
      }
      x += w;
    }
  }
  let _ = [];
  for (let y = 0; y < n.length; y++) {
    let w = r[y];
    typeof w == "number" && (w < f || w === f && x++ < c) && _.push(n[y]);
  }
  return _;
}
var Gh = re(() => {
  "use strict";

  cn();
  at();
});