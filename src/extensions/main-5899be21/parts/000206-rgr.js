function rgr(t, r = {}) {
      const e = new Hhr({
        type: "custom",
        check: "custom",
        fn: r => r instanceof t,
        abort: !0,
        ...jor(r)
      });
      return e._zod.bag.Class = t, e._zod.check = r => {
        r.value instanceof t || r.issues.push({
          code: "invalid_type",
          expected: t.name,
          input: r.value,
          inst: e,
          path: [...(e._zod.def.path ?? [])]
        });
      }, e;
    }
    const egr = (...t) => function (t, r) {
      const e = jor(r);
      let n = e.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
        s = e.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
      "sensitive" !== e.case && (n = n.map(t => "string" == typeof t ? t.toLowerCase() : t), s = s.map(t => "string" == typeof t ? t.toLowerCase() : t));
      const i = new Set(n),
        o = new Set(s),
        a = t.Codec ?? Rlr,
        u = t.Boolean ?? Acr,
        c = new a({
          type: "pipe",
          in: new (t.String ?? icr)({
            type: "string",
            error: e.error
          }),
          out: new u({
            type: "boolean",
            error: e.error
          }),
          transform: (t, r) => {
            let n = t;
            return "sensitive" !== e.case && (n = n.toLowerCase()), !!i.has(n) || !o.has(n) && (r.issues.push({
              code: "invalid_value",
              expected: "stringbool",
              values: [...i, ...o],
              input: r.value,
              inst: c,
              continue: !1
            }), {});
          },
          reverseTransform: (t, r) => !0 === t ? n[0] || "true" : s[0] || "false",
          error: e.error
        });
      return c;
    }({
      Codec: Ohr,
      Boolean: dpr,
      String: ofr
    }, ...t);
    function ngr(t) {
      const r = Ghr(() => Gpr([afr(t), ipr(), fpr(), bpr(), Opr(r), Zpr(afr(), r)]));
      return r;
    }
    function sgr(t, r) {
      return Ahr(phr(t), r);
    }
    const igr = "custom";
    var ogr;
    ogr || (ogr = {});
    new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
    vor({
      localeError: Glr()
    });