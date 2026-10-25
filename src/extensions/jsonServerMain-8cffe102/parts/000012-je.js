function je(e, t, n, r, i) {
  if (!e || !r.include(e)) return;
  if (e.type === "property") return je(e.valueNode, t, n, r, i);
  let o = e;
  switch (s(), o.type) {
    case "object":
      x(o);
      break;
    case "array":
      l(o);
      break;
    case "string":
      c(o);
      break;
    case "number":
      p(o);
      break;
  }
  r.add({
    node: o,
    schema: t
  });
  function s() {
    function f(u) {
      return o.type === u || u === "integer" && o.type === "number" && o.isInteger;
    }
    if (Array.isArray(t.type) ? t.type.some(f) || n.problems.push({
      location: {
        offset: o.offset,
        length: o.length
      },
      message: t.errorMessage || z.t("Incorrect type. Expected one of {0}.", t.type.join(", "))
    }) : t.type && (f(t.type) || n.problems.push({
      location: {
        offset: o.offset,
        length: o.length
      },
      message: t.errorMessage || z.t('Incorrect type. Expected "{0}".', t.type)
    })), Array.isArray(t.allOf)) for (let u of t.allOf) {
      let v = new Ee(),
        D = r.newSub();
      je(o, Le(u), v, D, i), n.merge(v), r.merge(D);
    }
    let _ = Le(t.not);
    if (_) {
      let u = new Ee(),
        v = r.newSub();
      je(o, _, u, v, i), u.hasProblems() || n.problems.push({
        location: {
          offset: o.offset,
          length: o.length
        },
        message: t.errorMessage || z.t("Matches a schema that is not allowed.")
      });
      for (let D of v.schemas) D.inverted = !D.inverted, r.add(D);
    }
    let y = (u, v) => {
      let D = [],
        h = a(u) ?? u,
        d;
      for (let R of h) {
        let E = Le(R),
          O = new Ee(),
          P = r.newSub();
        if (je(o, E, O, P, i), O.hasProblems() || D.push(E), !d) d = {
          schema: E,
          validationResult: O,
          matchingSchemas: P
        };else if (!v && !O.hasProblems() && !d.validationResult.hasProblems()) d.matchingSchemas.merge(P), d.validationResult.propertiesMatches += O.propertiesMatches, d.validationResult.propertiesValueMatches += O.propertiesValueMatches, d.validationResult.mergeProcessedProperties(O);else {
          let g = O.compare(d.validationResult);
          g > 0 ? d = {
            schema: E,
            validationResult: O,
            matchingSchemas: P
          } : g === 0 && (d.matchingSchemas.merge(P), d.validationResult.mergeEnumValues(O));
        }
      }
      return D.length > 1 && v && n.problems.push({
        location: {
          offset: o.offset,
          length: 1
        },
        message: z.t("Matches multiple schemas when only one must validate.")
      }), d && (d.validationResult.updateEnumMismatchProblemMessages(), n.merge(d.validationResult), r.merge(d.matchingSchemas)), D.length;
    };
    Array.isArray(t.anyOf) && y(t.anyOf, !1), Array.isArray(t.oneOf) && y(t.oneOf, !0);
    let w = u => {
        let v = new Ee(),
          D = r.newSub();
        je(o, Le(u), v, D, i), n.merge(v), r.merge(D);
      },
      S = (u, v, D) => {
        let h = Le(u),
          d = new Ee(),
          R = r.newSub();
        je(o, h, d, R, i), r.merge(R), n.mergeProcessedProperties(d), d.hasProblems() ? D && w(D) : v && w(v);
      },
      T = Le(t.if);
    if (T && S(T, Le(t.then), Le(t.else)), Array.isArray(t.enum)) {
      let u = Ot(o),
        v = !1;
      for (let D of t.enum) if (Dn(u, D)) {
        v = !0;
        break;
      }
      n.enumValues = t.enum, n.enumValueMatch = v, v || n.problems.push({
        location: {
          offset: o.offset,
          length: o.length
        },
        code: ee.EnumValueMismatch,
        message: t.errorMessage || z.t("Value is not accepted. Valid values: {0}.", t.enum.map(D => JSON.stringify(D)).join(", "))
      });
    }
    if (st(t.const)) {
      let u = Ot(o);
      Dn(u, t.const) ? n.enumValueMatch = !0 : (n.problems.push({
        location: {
          offset: o.offset,
          length: o.length
        },
        code: ee.EnumValueMismatch,
        message: t.errorMessage || z.t("Value must be {0}.", JSON.stringify(t.const))
      }), n.enumValueMatch = !1), n.enumValues = [t.const];
    }
    let m = t.deprecationMessage;
    if (m || t.deprecated) {
      m = m || z.t("Value is deprecated");
      let u = o.parent?.type === "property" ? o.parent : o;
      n.problems.push({
        location: {
          offset: u.offset,
          length: u.length
        },
        severity: Ae.Warning,
        message: m,
        code: ee.Deprecated
      });
    }
  }
  function a(f) {
    if (f.length < 2) return;
    let _ = w => {
        let S = new Map();
        for (let T = 0; T < f.length; T++) {
          let m = w(Le(f[T]), T);
          if (!m) return;
          m.forEach(([u, v]) => {
            if (v.const !== void 0) {
              S.has(u) || S.set(u, new Map());
              let D = S.get(u);
              D.has(v.const) || D.set(v.const, []), D.get(v.const).push(T);
            }
          });
        }
        return S;
      },
      y = (w, S) => {
        for (let [T, m] of w) {
          let u = new Set();
          if (m.forEach(v => v.forEach(D => u.add(D))), u.size === f.length) {
            let v = S(T),
              D = m.get(v);
            if (D?.length) return D.map(h => f[h]);
            break;
          }
        }
      };
    if (o.type === "object" && o.properties?.length) {
      let w = _(S => S.properties ? Object.entries(S.properties).map(([T, m]) => [T, Le(m)]) : void 0);
      if (w) return y(w, S => {
        let T = o.properties.find(m => m.keyNode.value === S);
        return T?.valueNode?.type === "string" ? T.valueNode.value : void 0;
      });
    } else if (o.type === "array" && o.items?.length) {
      let w = _(S => {
        let T = S.prefixItems || (Array.isArray(S.items) ? S.items : void 0);
        return T ? T.map((m, u) => [u, Le(m)]) : void 0;
      });
      if (w) return y(w, S => {
        let T = o.items[S];
        return T?.type === "string" ? T.value : void 0;
      });
    }
  }
  function p(f) {
    let _ = f.value;
    function y(D) {
      let h = /^(-?\d+)(?:\.(\d+))?(?:e([-+]\d+))?$/.exec(D.toString());
      return h && {
        value: Number(h[1] + (h[2] || "")),
        multiplier: (h[2]?.length || 0) - (parseInt(h[3]) || 0)
      };
    }
    if (Ie(t.multipleOf)) {
      let D = -1;
      if (Number.isInteger(t.multipleOf)) D = _ % t.multipleOf;else {
        let h = y(t.multipleOf),
          d = y(_);
        if (h && d) {
          let R = 10 ** Math.abs(d.multiplier - h.multiplier);
          d.multiplier < h.multiplier ? d.value *= R : h.value *= R, D = d.value % h.value;
        }
      }
      D !== 0 && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: z.t("Value is not divisible by {0}.", t.multipleOf)
      });
    }
    function w(D, h) {
      if (Ie(h)) return h;
      if (ft(h) && h) return D;
    }
    function S(D, h) {
      if (!ft(h) || !h) return D;
    }
    let T = w(t.minimum, t.exclusiveMinimum);
    Ie(T) && _ <= T && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Value is below the exclusive minimum of {0}.", T)
    });
    let m = w(t.maximum, t.exclusiveMaximum);
    Ie(m) && _ >= m && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Value is above the exclusive maximum of {0}.", m)
    });
    let u = S(t.minimum, t.exclusiveMinimum);
    Ie(u) && _ < u && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Value is below the minimum of {0}.", u)
    });
    let v = S(t.maximum, t.exclusiveMaximum);
    Ie(v) && _ > v && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Value is above the maximum of {0}.", v)
    });
  }
  function c(f) {
    if (Ie(t.minLength) && ou(f.value) < t.minLength && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("String is shorter than the minimum length of {0}.", t.minLength)
    }), Ie(t.maxLength) && ou(f.value) > t.maxLength && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("String is longer than the maximum length of {0}.", t.maxLength)
    }), No(t.pattern)) {
      let _ = Sn(t.pattern);
      _ && !_.test(f.value) && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: t.patternErrorMessage || t.errorMessage || z.t('String does not match the pattern of "{0}".', t.pattern)
      });
    }
    if (t.format) switch (t.format) {
      case "uri":
      case "uri-reference":
        {
          let y;
          if (!f.value) y = z.t("URI expected.");else {
            let w = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/.exec(f.value);
            w ? !w[2] && t.format === "uri" && (y = z.t("URI with a scheme is expected.")) : y = z.t("URI is expected.");
          }
          y && n.problems.push({
            location: {
              offset: f.offset,
              length: f.length
            },
            message: t.patternErrorMessage || t.errorMessage || z.t("String is not a URI: {0}", y)
          });
        }
        break;
      case "color-hex":
      case "date-time":
      case "date":
      case "time":
      case "email":
      case "hostname":
      case "ipv4":
      case "ipv6":
        let _ = mv[t.format];
        (!f.value || !_.pattern.exec(f.value)) && n.problems.push({
          location: {
            offset: f.offset,
            length: f.length
          },
          message: t.patternErrorMessage || t.errorMessage || _.errorMessage
        });
      default:
    }
  }
  function l(f) {
    let _, y;
    i.schemaDraft >= Ke.v2020_12 ? (_ = t.prefixItems, y = Array.isArray(t.items) ? void 0 : t.items) : (_ = Array.isArray(t.items) ? t.items : void 0, y = Array.isArray(t.items) ? t.additionalItems : t.items);
    let w = 0;
    if (_ !== void 0) {
      let u = Math.min(_.length, f.items.length);
      for (; w < u; w++) {
        let v = _[w],
          D = Le(v),
          h = new Ee(),
          d = f.items[w];
        d && (je(d, D, h, r, i), n.mergePropertyMatch(h)), n.processedProperties.add(String(w));
      }
    }
    if (y !== void 0 && w < f.items.length) if (typeof y == "boolean") for (y === !1 && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Array has too many items according to schema. Expected {0} or fewer.", w)
    }); w < f.items.length; w++) n.processedProperties.add(String(w)), n.propertiesValueMatches++;else for (; w < f.items.length; w++) {
      let u = new Ee();
      je(f.items[w], y, u, r, i), n.mergePropertyMatch(u), n.processedProperties.add(String(w));
    }
    let S = Le(t.contains);
    if (S) {
      let u = 0;
      for (let v = 0; v < f.items.length; v++) {
        let D = f.items[v],
          h = new Ee();
        je(D, S, h, ur.instance, i), h.hasProblems() || (u++, i.schemaDraft >= Ke.v2020_12 && n.processedProperties.add(String(v)));
      }
      u === 0 && !Ie(t.minContains) && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: t.errorMessage || z.t("Array does not contain required item.")
      }), Ie(t.minContains) && u < t.minContains && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: t.errorMessage || z.t("Array has too few items that match the contains contraint. Expected {0} or more.", t.minContains)
      }), Ie(t.maxContains) && u > t.maxContains && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: t.errorMessage || z.t("Array has too many items that match the contains contraint. Expected {0} or less.", t.maxContains)
      });
    }
    let T = t.unevaluatedItems;
    if (T !== void 0) for (let u = 0; u < f.items.length; u++) {
      if (!n.processedProperties.has(String(u))) if (T === !1) n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: z.t("Item does not match any validation rule from the array.")
      });else {
        let v = new Ee();
        je(f.items[u], t.unevaluatedItems, v, r, i), n.mergePropertyMatch(v);
      }
      n.processedProperties.add(String(u)), n.propertiesValueMatches++;
    }
    if (Ie(t.minItems) && f.items.length < t.minItems && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Array has too few items. Expected {0} or more.", t.minItems)
    }), Ie(t.maxItems) && f.items.length > t.maxItems && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Array has too many items. Expected {0} or fewer.", t.maxItems)
    }), t.uniqueItems === !0) {
      let v = function () {
        for (let D = 0; D < u.length - 1; D++) {
          let h = u[D];
          for (let d = D + 1; d < u.length; d++) if (Dn(h, u[d])) return !0;
        }
        return !1;
      };
      var m = v;
      let u = Ot(f);
      v() && n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: z.t("Array has duplicate items.")
      });
    }
  }
  function x(f) {
    let _ = Object.create(null),
      y = new Set();
    for (let v of f.properties) {
      let D = v.keyNode.value;
      _[D] = v.valueNode, y.add(D);
    }
    if (Array.isArray(t.required)) {
      for (let v of t.required) if (!_[v]) {
        let D = f.parent && f.parent.type === "property" && f.parent.keyNode,
          h = D ? {
            offset: D.offset,
            length: D.length
          } : {
            offset: f.offset,
            length: 1
          };
        n.problems.push({
          location: h,
          message: z.t('Missing property "{0}".', v)
        });
      }
    }
    let w = v => {
      y.delete(v), n.processedProperties.add(v);
    };
    if (t.properties) for (let v of Object.keys(t.properties)) {
      w(v);
      let D = t.properties[v],
        h = _[v];
      if (h) if (ft(D)) {
        if (D) n.propertiesMatches++, n.propertiesValueMatches++;else {
          let d = h.parent;
          n.problems.push({
            location: {
              offset: d.keyNode.offset,
              length: d.keyNode.length
            },
            message: t.errorMessage || z.t("Property {0} is not allowed.", v)
          });
        }
      } else {
        let d = new Ee();
        je(h, D, d, r, i), n.mergePropertyMatch(d);
      }
    }
    if (t.patternProperties) for (let v of Object.keys(t.patternProperties)) {
      let D = Sn(v);
      if (D) {
        let h = [];
        for (let d of y) if (D.test(d)) {
          h.push(d);
          let R = _[d];
          if (R) {
            let E = t.patternProperties[v];
            if (ft(E)) {
              if (E) n.propertiesMatches++, n.propertiesValueMatches++;else {
                let O = R.parent;
                n.problems.push({
                  location: {
                    offset: O.keyNode.offset,
                    length: O.keyNode.length
                  },
                  message: t.errorMessage || z.t("Property {0} is not allowed.", d)
                });
              }
            } else {
              let O = new Ee();
              je(R, E, O, r, i), n.mergePropertyMatch(O);
            }
          }
        }
        h.forEach(w);
      }
    }
    let S = t.additionalProperties;
    if (S !== void 0) for (let v of y) {
      w(v);
      let D = _[v];
      if (D) {
        if (S === !1) {
          let h = D.parent;
          n.problems.push({
            location: {
              offset: h.keyNode.offset,
              length: h.keyNode.length
            },
            message: t.errorMessage || z.t("Property {0} is not allowed.", v)
          });
        } else if (S !== !0) {
          let h = new Ee();
          je(D, S, h, r, i), n.mergePropertyMatch(h);
        }
      }
    }
    let T = t.unevaluatedProperties;
    if (T !== void 0) {
      let v = [];
      for (let D of y) if (!n.processedProperties.has(D)) {
        v.push(D);
        let h = _[D];
        if (h) {
          if (T === !1) {
            let d = h.parent;
            n.problems.push({
              location: {
                offset: d.keyNode.offset,
                length: d.keyNode.length
              },
              message: t.errorMessage || z.t("Property {0} is not allowed.", D)
            });
          } else if (T !== !0) {
            let d = new Ee();
            je(h, T, d, r, i), n.mergePropertyMatch(d);
          }
        }
      }
      v.forEach(w);
    }
    if (Ie(t.maxProperties) && f.properties.length > t.maxProperties && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Object has more properties than limit of {0}.", t.maxProperties)
    }), Ie(t.minProperties) && f.properties.length < t.minProperties && n.problems.push({
      location: {
        offset: f.offset,
        length: f.length
      },
      message: z.t("Object has fewer properties than the required number of {0}", t.minProperties)
    }), t.dependentRequired) for (let v in t.dependentRequired) {
      let D = _[v],
        h = t.dependentRequired[v];
      D && Array.isArray(h) && u(v, h);
    }
    if (t.dependentSchemas) for (let v in t.dependentSchemas) {
      let D = _[v],
        h = t.dependentSchemas[v];
      D && Tt(h) && u(v, h);
    }
    if (t.dependencies) for (let v in t.dependencies) _[v] && u(v, t.dependencies[v]);
    let m = Le(t.propertyNames);
    if (m) for (let v of f.properties) {
      let D = v.keyNode;
      D && je(D, m, n, r, i);
    }
    function u(v, D) {
      if (Array.isArray(D)) for (let h of D) _[h] ? n.propertiesValueMatches++ : n.problems.push({
        location: {
          offset: f.offset,
          length: f.length
        },
        message: z.t("Object is missing property {0} required by property {1}.", h, v)
      });else {
        let h = Le(D);
        if (h) {
          let d = new Ee();
          je(f, h, d, r, i), n.mergePropertyMatch(d);
        }
      }
    }
  }
}
function xh(e, t) {
  let n = [],
    r = -1,
    i = e.getText(),
    o = lt(i, !1),
    s = t && t.collectComments ? [] : void 0;
  function a() {
    for (;;) {
      let d = o.scan();
      switch (x(), d) {
        case 12:
        case 13:
          Array.isArray(s) && s.push(X.create(e.positionAt(o.getTokenOffset()), e.positionAt(o.getTokenOffset() + o.getTokenLength())));
          break;
        case 15:
        case 14:
          break;
        default:
          return d;
      }
    }
  }
  function p(d) {
    return o.getToken() === d ? (a(), !0) : !1;
  }
  function c(d, R, E, O, P = Ae.Error) {
    if (n.length === 0 || E !== r) {
      let g = X.create(e.positionAt(E), e.positionAt(O));
      n.push(tt.create(g, d, P, R, e.languageId)), r = E;
    }
  }
  function l(d, R, E = void 0, O = [], P = []) {
    let g = o.getTokenOffset(),
      C = o.getTokenOffset() + o.getTokenLength();
    if (g === C && g > 0) {
      for (g--; g > 0 && /\s/.test(i.charAt(g));) g--;
      C = g + 1;
    }
    if (c(d, R, g, C), E && f(E, !1), O.length + P.length > 0) {
      let j = o.getToken();
      for (; j !== 17;) {
        if (O.indexOf(j) !== -1) {
          a();
          break;
        } else if (P.indexOf(j) !== -1) break;
        j = a();
      }
    }
    return E;
  }
  function x() {
    switch (o.getTokenError()) {
      case 4:
        return l(z.t("Invalid unicode sequence in string."), ee.InvalidUnicode), !0;
      case 5:
        return l(z.t("Invalid escape character in string."), ee.InvalidEscapeCharacter), !0;
      case 3:
        return l(z.t("Unexpected end of number."), ee.UnexpectedEndOfNumber), !0;
      case 1:
        return l(z.t("Unexpected end of comment."), ee.UnexpectedEndOfComment), !0;
      case 2:
        return l(z.t("Unexpected end of string."), ee.UnexpectedEndOfString), !0;
      case 6:
        return l(z.t("Invalid characters in string. Control characters must be escaped."), ee.InvalidCharacter), !0;
    }
    return !1;
  }
  function f(d, R) {
    return d.length = o.getTokenOffset() + o.getTokenLength() - d.offset, R && a(), d;
  }
  function _(d) {
    if (o.getToken() !== 3) return;
    let R = new cu(d, o.getTokenOffset());
    a();
    let E = 0,
      O = !1;
    for (; o.getToken() !== 4 && o.getToken() !== 17;) {
      if (o.getToken() === 5) {
        O || l(z.t("Value expected"), ee.ValueExpected);
        let g = o.getTokenOffset();
        if (a(), o.getToken() === 4) {
          O && c(z.t("Trailing comma"), ee.TrailingComma, g, g + 1);
          continue;
        }
      } else O && l(z.t("Expected comma"), ee.CommaExpected);
      let P = v(R);
      P ? R.items.push(P) : l(z.t("Value expected"), ee.ValueExpected, void 0, [], [4, 5]), O = !0;
    }
    return o.getToken() !== 4 ? l(z.t("Expected comma or closing bracket"), ee.CommaOrCloseBacketExpected, R) : f(R, !0);
  }
  let y = new Hr(void 0, 0, 0);
  function w(d, R) {
    let E = new lu(d, o.getTokenOffset(), y),
      O = T(E);
    if (!O) if (o.getToken() === 16) {
      l(z.t("Property keys must be doublequoted"), ee.PropertyKeysMustBeDoublequoted);
      let g = new Hr(E, o.getTokenOffset(), o.getTokenLength());
      g.value = o.getTokenValue(), O = g, a();
    } else return;
    if (E.keyNode = O, O.value !== "//") {
      let g = R[O.value];
      g ? (c(z.t("Duplicate object key"), ee.DuplicateKey, E.keyNode.offset, E.keyNode.offset + E.keyNode.length, Ae.Warning), Tt(g) && c(z.t("Duplicate object key"), ee.DuplicateKey, g.keyNode.offset, g.keyNode.offset + g.keyNode.length, Ae.Warning), R[O.value] = !0) : R[O.value] = E;
    }
    if (o.getToken() === 6) E.colonOffset = o.getTokenOffset(), a();else if (l(z.t("Colon expected"), ee.ColonExpected), o.getToken() === 10 && e.positionAt(O.offset + O.length).line < e.positionAt(o.getTokenOffset()).line) return E.length = O.length, E;
    let P = v(E);
    return P ? (E.valueNode = P, E.length = P.offset + P.length - E.offset, E) : l(z.t("Value expected"), ee.ValueExpected, E, [], [2, 5]);
  }
  function S(d) {
    if (o.getToken() !== 1) return;
    let R = new fu(d, o.getTokenOffset()),
      E = Object.create(null);
    a();
    let O = !1;
    for (; o.getToken() !== 2 && o.getToken() !== 17;) {
      if (o.getToken() === 5) {
        O || l(z.t("Property expected"), ee.PropertyExpected);
        let g = o.getTokenOffset();
        if (a(), o.getToken() === 2) {
          O && c(z.t("Trailing comma"), ee.TrailingComma, g, g + 1);
          continue;
        }
      } else O && l(z.t("Expected comma"), ee.CommaExpected);
      let P = w(R, E);
      P ? R.properties.push(P) : l(z.t("Property expected"), ee.PropertyExpected, void 0, [], [2, 5]), O = !0;
    }
    return o.getToken() !== 2 ? l(z.t("Expected comma or closing brace"), ee.CommaOrCloseBraceExpected, R) : f(R, !0);
  }
  function T(d) {
    if (o.getToken() !== 10) return;
    let R = new Hr(d, o.getTokenOffset());
    return R.value = o.getTokenValue(), f(R, !0);
  }
  function m(d) {
    if (o.getToken() !== 11) return;
    let R = new uu(d, o.getTokenOffset());
    if (o.getTokenError() === 0) {
      let E = o.getTokenValue();
      try {
        let O = JSON.parse(E);
        if (!Ie(O)) return l(z.t("Invalid number format."), ee.Undefined, R);
        R.value = O;
      } catch {
        return l(z.t("Invalid number format."), ee.Undefined, R);
      }
      R.isInteger = E.indexOf(".") === -1;
    }
    return f(R, !0);
  }
  function u(d) {
    let R;
    switch (o.getToken()) {
      case 7:
        return f(new au(d, o.getTokenOffset()), !0);
      case 8:
        return f(new Eo(d, !0, o.getTokenOffset()), !0);
      case 9:
        return f(new Eo(d, !1, o.getTokenOffset()), !0);
      default:
        return;
    }
  }
  function v(d) {
    return _(d) || S(d) || T(d) || m(d) || u(d);
  }
  let D;
  return a() !== 17 && (D = v(D), D ? o.getToken() !== 17 && l(z.t("End of file expected."), ee.Undefined) : l(z.t("Expected a JSON object, array or literal."), ee.Undefined)), new qo(D, n, s);
}
var z,
  mv,
  Wt,
  au,
  Eo,
  cu,
  uu,
  Hr,
  lu,
  fu,
  wh,
  Dh,
  gv,
  yv,
  Ao,
  du,
  ur,
  Ee,
  qo,
  lr = re(() => {
    "use strict";

    cn();
    Vr();
    Wr();
    at();
    Ur();
    z = Xe(wt()), mv = {
      "color-hex": {
        errorMessage: z.t("Invalid color format. Use #RGB, #RGBA, #RRGGBB or #RRGGBBAA."),
        pattern: /^#([0-9A-Fa-f]{3,4}|([0-9A-Fa-f]{2}){3,4})$/
      },
      "date-time": {
        errorMessage: z.t("String is not a RFC3339 date-time."),
        pattern: /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)([01][0-9]|2[0-3]):([0-5][0-9]))$/i
      },
      date: {
        errorMessage: z.t("String is not a RFC3339 date."),
        pattern: /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/i
      },
      time: {
        errorMessage: z.t("String is not a RFC3339 time."),
        pattern: /^([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)([01][0-9]|2[0-3]):([0-5][0-9]))$/i
      },
      email: {
        errorMessage: z.t("String is not an e-mail address."),
        pattern: /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}))$/
      },
      hostname: {
        errorMessage: z.t("String is not a hostname."),
        pattern: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i
      },
      ipv4: {
        errorMessage: z.t("String is not an IPv4 address."),
        pattern: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/
      },
      ipv6: {
        errorMessage: z.t("String is not an IPv6 address."),
        pattern: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i
      }
    }, Wt = class {
      constructor(t, n, r = 0) {
        this.offset = n, this.length = r, this.parent = t;
      }
      get children() {
        return [];
      }
      toString() {
        return "type: " + this.type + " (" + this.offset + "/" + this.length + ")" + (this.parent ? " parent: {" + this.parent.toString() + "}" : "");
      }
    }, au = class extends Wt {
      constructor(t, n) {
        super(t, n), this.type = "null", this.value = null;
      }
    }, Eo = class extends Wt {
      constructor(t, n, r) {
        super(t, r), this.type = "boolean", this.value = n;
      }
    }, cu = class extends Wt {
      constructor(t, n) {
        super(t, n), this.type = "array", this.items = [];
      }
      get children() {
        return this.items;
      }
    }, uu = class extends Wt {
      constructor(t, n) {
        super(t, n), this.type = "number", this.isInteger = !0, this.value = Number.NaN;
      }
    }, Hr = class extends Wt {
      constructor(t, n, r) {
        super(t, n, r), this.type = "string", this.value = "";
      }
    }, lu = class extends Wt {
      constructor(t, n, r) {
        super(t, n), this.type = "property", this.colonOffset = -1, this.keyNode = r;
      }
      get children() {
        return this.valueNode ? [this.keyNode, this.valueNode] : [this.keyNode];
      }
    }, fu = class extends Wt {
      constructor(t, n) {
        super(t, n), this.type = "object", this.properties = [];
      }
      get children() {
        return this.properties;
      }
    };
    (function (e) {
      e[e.Key = 0] = "Key", e[e.Enum = 1] = "Enum";
    })(wh || (wh = {}));
    Dh = "http://json-schema.org/", gv = "https://json-schema.org/";
    yv = {
      "https://json-schema.org/draft-03/schema": Ke.v3,
      "https://json-schema.org/draft-04/schema": Ke.v4,
      "https://json-schema.org/draft-06/schema": Ke.v6,
      "https://json-schema.org/draft-07/schema": Ke.v7,
      "https://json-schema.org/draft/2019-09/schema": Ke.v2019_09,
      "https://json-schema.org/draft/2020-12/schema": Ke.v2020_12
    }, Ao = class {
      constructor(t) {
        this.schemaDraft = t;
      }
    }, du = class e {
      constructor(t = -1, n) {
        this.focusOffset = t, this.exclude = n, this.schemas = [];
      }
      add(t) {
        this.schemas.push(t);
      }
      merge(t) {
        Array.prototype.push.apply(this.schemas, t.schemas);
      }
      include(t) {
        return (this.focusOffset === -1 || hu(t, this.focusOffset)) && t !== this.exclude;
      }
      newSub() {
        return new e(-1, this.exclude);
      }
    }, ur = class {
      constructor() {}
      get schemas() {
        return [];
      }
      add(t) {}
      merge(t) {}
      include(t) {
        return !0;
      }
      newSub() {
        return this;
      }
    };
    ur.instance = new ur();
    Ee = class {
      constructor() {
        this.problems = [], this.propertiesMatches = 0, this.processedProperties = new Set(), this.propertiesValueMatches = 0, this.primaryValueMatches = 0, this.enumValueMatch = !1, this.enumValues = void 0;
      }
      hasProblems() {
        return !!this.problems.length;
      }
      merge(t) {
        this.problems = this.problems.concat(t.problems), this.propertiesMatches += t.propertiesMatches, this.propertiesValueMatches += t.propertiesValueMatches, this.mergeProcessedProperties(t);
      }
      mergeEnumValues(t) {
        !this.enumValueMatch && !t.enumValueMatch && this.enumValues && t.enumValues && (this.enumValues = this.enumValues.concat(t.enumValues));
      }
      updateEnumMismatchProblemMessages() {
        if (!this.enumValueMatch && this.enumValues) for (let t of this.problems) t.code === ee.EnumValueMismatch && (t.message = z.t("Value is not accepted. Valid values: {0}.", this.enumValues.map(n => JSON.stringify(n)).join(", ")));
      }
      mergePropertyMatch(t) {
        this.problems = this.problems.concat(t.problems), this.propertiesMatches++, (t.enumValueMatch || !t.hasProblems() && t.propertiesMatches) && this.propertiesValueMatches++, t.enumValueMatch && t.enumValues && t.enumValues.length === 1 && this.primaryValueMatches++;
      }
      mergeProcessedProperties(t) {
        t.processedProperties.forEach(n => this.processedProperties.add(n));
      }
      compare(t) {
        let n = this.hasProblems();
        return n !== t.hasProblems() ? n ? -1 : 1 : this.enumValueMatch !== t.enumValueMatch ? t.enumValueMatch ? -1 : 1 : this.primaryValueMatches !== t.primaryValueMatches ? this.primaryValueMatches - t.primaryValueMatches : this.propertiesValueMatches !== t.propertiesValueMatches ? this.propertiesValueMatches - t.propertiesValueMatches : this.propertiesMatches - t.propertiesMatches;
      }
    };
    qo = class {
      constructor(t, n = [], r = []) {
        this.root = t, this.syntaxErrors = n, this.comments = r;
      }
      getNodeFromOffset(t, n = !1) {
        if (this.root) return lh(this.root, t, n);
      }
      visit(t) {
        if (this.root) {
          let n = r => {
            let i = t(r),
              o = r.children;
            if (Array.isArray(o)) for (let s = 0; s < o.length && i; s++) i = n(o[s]);
            return i;
          };
          n(this.root);
        }
      }
      validate(t, n, r = Ae.Warning, i) {
        if (this.root && n) {
          let o = new Ee();
          return je(this.root, n, o, ur.instance, new Ao(i ?? Sh(n))), o.problems.map(s => {
            let a = X.create(t.positionAt(s.location.offset), t.positionAt(s.location.offset + s.location.length));
            return tt.create(a, s.message, s.severity ?? r, s.code);
          });
        }
      }
      getMatchingSchemas(t, n = -1, r) {
        if (this.root && t) {
          let i = new du(n, r),
            o = Sh(t),
            s = new Ao(o);
          return je(this.root, t, new Ee(), i, s), i.schemas;
        }
        return [];
      }
    };
  });
function Io(e, t, n) {
  if (e !== null && typeof e == "object") {
    let r = t + "	";
    if (Array.isArray(e)) {
      if (e.length === 0) return "[]";
      let i = `[
`;
      for (let o = 0; o < e.length; o++) i += r + Io(e[o], r, n), o < e.length - 1 && (i += ","), i += `
`;
      return i += t + "]", i;
    } else {
      let i = Object.keys(e);
      if (i.length === 0) return "{}";
      let o = `{
`;
      for (let s = 0; s < i.length; s++) {
        let a = i[s];
        o += r + JSON.stringify(a) + ": " + Io(e[a], r, n), s < i.length - 1 && (o += ","), o += `
`;
      }
      return o += t + "}", o;
    }
  }
  return n(e);
}
var Th = re(() => {
  "use strict";
});