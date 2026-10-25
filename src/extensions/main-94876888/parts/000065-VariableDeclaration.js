const Ku = Ao("ZodType", (e, t) => (_a.init(e, t), Object.assign(e["~standard"], {
        jsonSchema: {
          input: Xc(e, "input"),
          output: Xc(e, "output")
        }
      }), e.toJSONSchema = ((e, t = {}) => r => {
        const n = Wc({
          ...r,
          processors: t
        });
        return Hc(e, n), Yc(n, e), Zc(n, e);
      })(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", {
        value: t
      }), e.parse = (t, r) => Ru(e, t, r, {
        callee: e.parse
      }), e.safeParse = (t, r) => Nu(e, t, r), e.parseAsync = async (t, r) => $u(e, t, r, {
        callee: e.parseAsync
      }), e.safeParseAsync = async (t, r) => Mu(e, t, r), e.spa = e.safeParseAsync, e.encode = (t, r) => Ju(e, t, r), e.decode = (t, r) => ju(e, t, r), e.encodeAsync = async (t, r) => Du(e, t, r), e.decodeAsync = async (t, r) => Fu(e, t, r), e.safeEncode = (t, r) => qu(e, t, r), e.safeDecode = (t, r) => Uu(e, t, r), e.safeEncodeAsync = async (t, r) => Bu(e, t, r), e.safeDecodeAsync = async (t, r) => zu(e, t, r), Vu(e, "ZodType", {
        check(...e) {
          const t = this.def;
          return this.clone(yi(t, {
            checks: [...(t.checks ?? []), ...e.map(e => "function" == typeof e ? {
              _zod: {
                check: e,
                def: {
                  check: "custom"
                },
                onattach: []
              }
            } : e)]
          }), {
            parent: !0
          });
        },
        with(...e) {
          return this.check(...e);
        },
        clone(e, t) {
          return Ti(this, e, t);
        },
        brand() {
          return this;
        },
        register(e, t) {
          return e.add(this, t), this;
        },
        refine(e, t) {
          return this.check(function (e, t = {}) {
            return function (e, t, r) {
              return new e({
                type: "custom",
                check: "custom",
                fn: t,
                ...Ii(r)
              });
            }(ad, e, t);
          }(e, t));
        },
        superRefine(e, t) {
          return this.check(function (e, t) {
            return Kc(e, t);
          }(e, t));
        },
        overwrite(e) {
          return this.check(Vc(e));
        },
        optional() {
          return Yl(this);
        },
        exactOptional() {
          return function (e) {
            return new Zl({
              type: "optional",
              innerType: e
            });
          }(this);
        },
        nullable() {
          return Xl(this);
        },
        nullish() {
          return Yl(Xl(this));
        },
        nonoptional(e) {
          return function (e, t) {
            return new td({
              type: "nonoptional",
              innerType: e,
              ...Ii(t)
            });
          }(this, e);
        },
        array() {
          return Cl(this);
        },
        or(e) {
          return Ml([this, e]);
        },
        and(e) {
          return Fl(this, e);
        },
        transform(e) {
          return sd(this, Wl(e));
        },
        default(e) {
          return function (e, t) {
            return new Ql({
              type: "default",
              innerType: e,
              get defaultValue() {
                return "function" == typeof t ? t() : ki(t);
              }
            });
          }(this, e);
        },
        prefault(e) {
          return function (e, t) {
            return new ed({
              type: "prefault",
              innerType: e,
              get defaultValue() {
                return "function" == typeof t ? t() : ki(t);
              }
            });
          }(this, e);
        },
        catch(e) {
          return function (e, t) {
            return new rd({
              type: "catch",
              innerType: e,
              catchValue: "function" == typeof t ? t : () => t
            });
          }(this, e);
        },
        pipe(e) {
          return sd(this, e);
        },
        readonly() {
          return function (e) {
            return new id({
              type: "readonly",
              innerType: e
            });
          }(this);
        },
        describe(e) {
          const t = this.clone();
          return Nc.add(t, {
            description: e
          }), t;
        },
        meta(...e) {
          if (0 === e.length) return Nc.get(this);
          const t = this.clone();
          return Nc.add(t, e[0]), t;
        },
        isOptional() {
          return this.safeParse(void 0).success;
        },
        isNullable() {
          return this.safeParse(null).success;
        },
        apply(e) {
          return e(this);
        }
      }), Object.defineProperty(e, "description", {
        get: () => Nc.get(e)?.description,
        configurable: !0
      }), e)),
      Wu = Ao("_ZodString", (e, t) => {
        va.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => eu(e, t, r);
        const r = e._zod.bag;
        e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, Vu(e, "_ZodString", {
          regex(...e) {
            return this.check(function (e, t) {
              return new Ki({
                check: "string_format",
                format: "regex",
                ...Ii(t),
                pattern: e
              });
            }(...e));
          },
          includes(...e) {
            return this.check(function (e, t) {
              return new Yi({
                check: "string_format",
                format: "includes",
                ...Ii(t),
                includes: e
              });
            }(...e));
          },
          startsWith(...e) {
            return this.check(function (e, t) {
              return new Zi({
                check: "string_format",
                format: "starts_with",
                ...Ii(t),
                prefix: e
              });
            }(...e));
          },
          endsWith(...e) {
            return this.check(function (e, t) {
              return new Gi({
                check: "string_format",
                format: "ends_with",
                ...Ii(t),
                suffix: e
              });
            }(...e));
          },
          min(...e) {
            return this.check(zc(...e));
          },
          max(...e) {
            return this.check(Bc(...e));
          },
          length(...e) {
            return this.check(Lc(...e));
          },
          nonempty(...e) {
            return this.check(zc(1, ...e));
          },
          lowercase(e) {
            return this.check(function (e) {
              return new Wi({
                check: "string_format",
                format: "lowercase",
                ...Ii(e)
              });
            }(e));
          },
          uppercase(e) {
            return this.check(function (e) {
              return new Hi({
                check: "string_format",
                format: "uppercase",
                ...Ii(e)
              });
            }(e));
          },
          trim() {
            return this.check(Vc(e => e.trim()));
          },
          normalize(...e) {
            return this.check(function (e) {
              return Vc(t => t.normalize(e));
            }(...e));
          },
          toLowerCase() {
            return this.check(Vc(e => e.toLowerCase()));
          },
          toUpperCase() {
            return this.check(Vc(e => e.toUpperCase()));
          },
          slugify() {
            return this.check(Vc(e => function (e) {
              return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
            }(e)));
          }
        });
      }),
      Hu = Ao("ZodString", (e, t) => {
        va.init(e, t), Wu.init(e, t), e.email = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "email",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(Gu, t)), e.url = t => e.check(Jc(el, t)), e.jwt = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "jwt",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(ml, t)), e.emoji = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "emoji",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(tl, t)), e.guid = t => e.check(Mc(Xu, t)), e.uuid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(Qu, t)), e.uuidv4 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v4",
            ...Ii(t)
          });
        }(Qu, t)), e.uuidv6 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v6",
            ...Ii(t)
          });
        }(Qu, t)), e.uuidv7 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v7",
            ...Ii(t)
          });
        }(Qu, t)), e.nanoid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "nanoid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(rl, t)), e.guid = t => e.check(Mc(Xu, t)), e.cuid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "cuid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(nl, t)), e.cuid2 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "cuid2",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(sl, t)), e.ulid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "ulid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(ol, t)), e.base64 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "base64",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(pl, t)), e.base64url = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "base64url",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(fl, t)), e.xid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "xid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(il, t)), e.ksuid = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "ksuid",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(al, t)), e.ipv4 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "ipv4",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(cl, t)), e.ipv6 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "ipv6",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(ul, t)), e.cidrv4 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "cidrv4",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(ll, t)), e.cidrv6 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "cidrv6",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(dl, t)), e.e164 = t => e.check(function (e, t) {
          return new e({
            type: "string",
            format: "e164",
            check: "string_format",
            abort: !1,
            ...Ii(t)
          });
        }(hl, t)), e.datetime = t => e.check(ku(t)), e.date = t => e.check(xu(t)), e.time = t => e.check(Iu(t)), e.duration = t => e.check(Ou(t));
      });
    function Yu(e) {
      return function (e, t) {
        return new e({
          type: "string",
          ...Ii(t)
        });
      }(Hu, e);
    }
    const Zu = Ao("ZodStringFormat", (e, t) => {
        wa.init(e, t), Wu.init(e, t);
      }),
      Gu = Ao("ZodEmail", (e, t) => {
        ka.init(e, t), Zu.init(e, t);
      });
    const Xu = Ao("ZodGUID", (e, t) => {
      ba.init(e, t), Zu.init(e, t);
    });
    const Qu = Ao("ZodUUID", (e, t) => {
      Sa.init(e, t), Zu.init(e, t);
    });
    const el = Ao("ZodURL", (e, t) => {
      Ea.init(e, t), Zu.init(e, t);
    });
    const tl = Ao("ZodEmoji", (e, t) => {
      xa.init(e, t), Zu.init(e, t);
    });
    const rl = Ao("ZodNanoID", (e, t) => {
      Ta.init(e, t), Zu.init(e, t);
    });
    const nl = Ao("ZodCUID", (e, t) => {
      Ia.init(e, t), Zu.init(e, t);
    });
    const sl = Ao("ZodCUID2", (e, t) => {
      Pa.init(e, t), Zu.init(e, t);
    });
    const ol = Ao("ZodULID", (e, t) => {
      Oa.init(e, t), Zu.init(e, t);
    });
    const il = Ao("ZodXID", (e, t) => {
      Ca.init(e, t), Zu.init(e, t);
    });
    const al = Ao("ZodKSUID", (e, t) => {
      Aa.init(e, t), Zu.init(e, t);
    });
    const cl = Ao("ZodIPv4", (e, t) => {
      Ja.init(e, t), Zu.init(e, t);
    });
    const ul = Ao("ZodIPv6", (e, t) => {
      ja.init(e, t), Zu.init(e, t);
    });
    const ll = Ao("ZodCIDRv4", (e, t) => {
      Da.init(e, t), Zu.init(e, t);
    });
    const dl = Ao("ZodCIDRv6", (e, t) => {
      Fa.init(e, t), Zu.init(e, t);
    });
    const pl = Ao("ZodBase64", (e, t) => {
      Ua.init(e, t), Zu.init(e, t);
    });
    const fl = Ao("ZodBase64URL", (e, t) => {
      Ba.init(e, t), Zu.init(e, t);
    });
    const hl = Ao("ZodE164", (e, t) => {
      za.init(e, t), Zu.init(e, t);
    });
    const ml = Ao("ZodJWT", (e, t) => {
      La.init(e, t), Zu.init(e, t);
    });
    const gl = Ao("ZodNumber", (e, t) => {
      Va.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => tu(e, t, r), Vu(e, "ZodNumber", {
        gt(e, t) {
          return this.check(Fc(e, t));
        },
        gte(e, t) {
          return this.check(qc(e, t));
        },
        min(e, t) {
          return this.check(qc(e, t));
        },
        lt(e, t) {
          return this.check(jc(e, t));
        },
        lte(e, t) {
          return this.check(Dc(e, t));
        },
        max(e, t) {
          return this.check(Dc(e, t));
        },
        int(e) {
          return this.check(vl(e));
        },
        safe(e) {
          return this.check(vl(e));
        },
        positive(e) {
          return this.check(Fc(0, e));
        },
        nonnegative(e) {
          return this.check(qc(0, e));
        },
        negative(e) {
          return this.check(jc(0, e));
        },
        nonpositive(e) {
          return this.check(Dc(0, e));
        },
        multipleOf(e, t) {
          return this.check(Uc(e, t));
        },
        step(e, t) {
          return this.check(Uc(e, t));
        },
        finite() {
          return this;
        }
      });
      const r = e._zod.bag;
      e.minValue = Math.max(r.minimum ?? Number.NEGATIVE_INFINITY, r.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(r.maximum ?? Number.POSITIVE_INFINITY, r.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? .5), e.isFinite = !0, e.format = r.format ?? null;
    });
    function yl(e) {
      return function (e, t) {
        return new e({
          type: "number",
          checks: [],
          ...Ii(t)
        });
      }(gl, e);
    }
    const _l = Ao("ZodNumberFormat", (e, t) => {
      Ka.init(e, t), gl.init(e, t);
    });
    function vl(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "safeint",
          ...Ii(t)
        });
      }(_l, e);
    }
    const wl = Ao("ZodBoolean", (e, t) => {
      Wa.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => ru(0, 0, t);
    });
    function bl(e) {
      return function (e, t) {
        return new e({
          type: "boolean",
          ...Ii(t)
        });
      }(wl, e);
    }
    const Sl = Ao("ZodNull", (e, t) => {
      Ha.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => nu(0, e, t);
    });
    function kl(e) {
      return function (e, t) {
        return new e({
          type: "null",
          ...Ii(t)
        });
      }(Sl, e);
    }
    const El = Ao("ZodAny", (e, t) => {
      Ya.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => {};
    });
    const xl = Ao("ZodUnknown", (e, t) => {
      Za.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => {};
    });
    function Tl() {
      return function (e) {
        return new e({
          type: "unknown"
        });
      }(xl);
    }
    const Il = Ao("ZodNever", (e, t) => {
      Ga.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => su(0, 0, t);
    });
    function Pl(e) {
      return function (e, t) {
        return new e({
          type: "never",
          ...Ii(t)
        });
      }(Il, e);
    }
    const Ol = Ao("ZodArray", (e, t) => {
      Qa.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => uu(e, t, r, n), e.element = t.element, Vu(e, "ZodArray", {
        min(e, t) {
          return this.check(zc(e, t));
        },
        nonempty(e) {
          return this.check(zc(1, e));
        },
        max(e, t) {
          return this.check(Bc(e, t));
        },
        length(e, t) {
          return this.check(Lc(e, t));
        },
        unwrap() {
          return this.element;
        }
      });
    });
    function Cl(e, t) {
      return function (e, t, r) {
        return new e({
          type: "array",
          element: t,
          ...Ii(r)
        });
      }(Ol, e, t);
    }
    const Al = Ao("ZodObject", (e, t) => {
      sc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => lu(e, t, r, n), mi(e, "shape", () => t.shape), Vu(e, "ZodObject", {
        keyof() {
          return zl(Object.keys(this._zod.def.shape));
        },
        catchall(e) {
          return this.clone({
            ...this._zod.def,
            catchall: e
          });
        },
        passthrough() {
          return this.clone({
            ...this._zod.def,
            catchall: Tl()
          });
        },
        loose() {
          return this.clone({
            ...this._zod.def,
            catchall: Tl()
          });
        },
        strict() {
          return this.clone({
            ...this._zod.def,
            catchall: Pl()
          });
        },
        strip() {
          return this.clone({
            ...this._zod.def,
            catchall: void 0
          });
        },
        extend(e) {
          return function (e, t) {
            if (!Si(t)) throw new Error("Invalid input to extend: expected a plain object");
            const r = e._zod.def.checks;
            if (r && r.length > 0) {
              const r = e._zod.def.shape;
              for (const e in t) if (void 0 !== Object.getOwnPropertyDescriptor(r, e)) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
            }
            const n = yi(e._zod.def, {
              get shape() {
                const r = {
                  ...e._zod.def.shape,
                  ...t
                };
                return gi(this, "shape", r), r;
              }
            });
            return Ti(e, n);
          }(this, e);
        },
        safeExtend(e) {
          return function (e, t) {
            if (!Si(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
            const r = yi(e._zod.def, {
              get shape() {
                const r = {
                  ...e._zod.def.shape,
                  ...t
                };
                return gi(this, "shape", r), r;
              }
            });
            return Ti(e, r);
          }(this, e);
        },
        merge(e) {
          return function (e, t) {
            if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
            const r = yi(e._zod.def, {
              get shape() {
                const r = {
                  ...e._zod.def.shape,
                  ...t._zod.def.shape
                };
                return gi(this, "shape", r), r;
              },
              get catchall() {
                return t._zod.def.catchall;
              },
              checks: t._zod.def.checks ?? []
            });
            return Ti(e, r);
          }(this, e);
        },
        pick(e) {
          return function (e, t) {
            const r = e._zod.def,
              n = r.checks;
            if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
            return Ti(e, yi(e._zod.def, {
              get shape() {
                const e = {};
                for (const n in t) {
                  if (!(n in r.shape)) throw new Error(`Unrecognized key: "${n}"`);
                  t[n] && (e[n] = r.shape[n]);
                }
                return gi(this, "shape", e), e;
              },
              checks: []
            }));
          }(this, e);
        },
        omit(e) {
          return function (e, t) {
            const r = e._zod.def,
              n = r.checks;
            if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
            const s = yi(e._zod.def, {
              get shape() {
                const n = {
                  ...e._zod.def.shape
                };
                for (const e in t) {
                  if (!(e in r.shape)) throw new Error(`Unrecognized key: "${e}"`);
                  t[e] && delete n[e];
                }
                return gi(this, "shape", n), n;
              },
              checks: []
            });
            return Ti(e, s);
          }(this, e);
        },
        partial(...e) {
          return function (e, t, r) {
            const n = t._zod.def.checks;
            if (n && n.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
            const s = yi(t._zod.def, {
              get shape() {
                const n = t._zod.def.shape,
                  s = {
                    ...n
                  };
                if (r) for (const t in r) {
                  if (!(t in n)) throw new Error(`Unrecognized key: "${t}"`);
                  r[t] && (s[t] = e ? new e({
                    type: "optional",
                    innerType: n[t]
                  }) : n[t]);
                } else for (const t in n) s[t] = e ? new e({
                  type: "optional",
                  innerType: n[t]
                }) : n[t];
                return gi(this, "shape", s), s;
              },
              checks: []
            });
            return Ti(t, s);
          }(Hl, this, e[0]);
        },
        required(...e) {
          return function (e, t, r) {
            const n = yi(t._zod.def, {
              get shape() {
                const n = t._zod.def.shape,
                  s = {
                    ...n
                  };
                if (r) for (const t in r) {
                  if (!(t in s)) throw new Error(`Unrecognized key: "${t}"`);
                  r[t] && (s[t] = new e({
                    type: "nonoptional",
                    innerType: n[t]
                  }));
                } else for (const t in n) s[t] = new e({
                  type: "nonoptional",
                  innerType: n[t]
                });
                return gi(this, "shape", s), s;
              }
            });
            return Ti(t, n);
          }(td, this, e[0]);
        }
      });
    });
    function Rl(e, t) {
      const r = {
        type: "object",
        shape: e ?? {},
        ...Ii(t)
      };
      return new Al(r);
    }
    function $l(e, t) {
      return new Al({
        type: "object",
        shape: e,
        catchall: Tl(),
        ...Ii(t)
      });
    }
    const Nl = Ao("ZodUnion", (e, t) => {
      ic.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => du(e, t, r, n), e.options = t.options;
    });
    function Ml(e, t) {
      return new Nl({
        type: "union",
        options: e,
        ...Ii(t)
      });
    }
    const Jl = Ao("ZodDiscriminatedUnion", (e, t) => {
      Nl.init(e, t), ac.init(e, t);
    });
    function jl(e, t, r) {
      return new Jl({
        type: "union",
        options: t,
        discriminator: e,
        ...Ii(r)
      });
    }
    const Dl = Ao("ZodIntersection", (e, t) => {
      cc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => pu(e, t, r, n);
    });
    function Fl(e, t) {
      return new Dl({
        type: "intersection",
        left: e,
        right: t
      });
    }
    const ql = Ao("ZodRecord", (e, t) => {
      dc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => fu(e, t, r, n), e.keyType = t.keyType, e.valueType = t.valueType;
    });
    function Ul(e, t, r) {
      return t && t._zod ? new ql({
        type: "record",
        keyType: e,
        valueType: t,
        ...Ii(r)
      }) : new ql({
        type: "record",
        keyType: Yu(),
        valueType: e,
        ...Ii(t)
      });
    }
    const Bl = Ao("ZodEnum", (e, t) => {
      pc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => ou(e, 0, r), e.enum = t.entries, e.options = Object.values(t.entries);
      const r = new Set(Object.keys(t.entries));
      e.extract = (e, n) => {
        const s = {};
        for (const n of e) {
          if (!r.has(n)) throw new Error(`Key ${n} not found in enum`);
          s[n] = t.entries[n];
        }
        return new Bl({
          ...t,
          checks: [],
          ...Ii(n),
          entries: s
        });
      }, e.exclude = (e, n) => {
        const s = {
          ...t.entries
        };
        for (const t of e) {
          if (!r.has(t)) throw new Error(`Key ${t} not found in enum`);
          delete s[t];
        }
        return new Bl({
          ...t,
          checks: [],
          ...Ii(n),
          entries: s
        });
      };
    });
    function zl(e, t) {
      const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
      return new Bl({
        type: "enum",
        entries: r,
        ...Ii(t)
      });
    }
    const Ll = Ao("ZodLiteral", (e, t) => {
      fc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => iu(e, t, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
        get() {
          if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
          return t.values[0];
        }
      });
    });
    function Vl(e, t) {
      return new Ll({
        type: "literal",
        values: Array.isArray(e) ? e : [e],
        ...Ii(t)
      });
    }
    const Kl = Ao("ZodTransform", (e, t) => {
      hc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => cu(0, e), e._zod.parse = (r, n) => {
        if ("backward" === n.direction) throw new $o(e.constructor.name);
        r.addIssue = n => {
          if ("string" == typeof n) r.issues.push(Mi(n, r.value, t));else {
            const t = n;
            t.fatal && (t.continue = !1), t.code ?? (t.code = "custom"), t.input ?? (t.input = r.value), t.inst ?? (t.inst = e), r.issues.push(Mi(t));
          }
        };
        const s = t.transform(r.value, r);
        return s instanceof Promise ? s.then(e => (r.value = e, r.fallback = !0, r)) : (r.value = s, r.fallback = !0, r);
      };
    });
    function Wl(e) {
      return new Kl({
        type: "transform",
        transform: e
      });
    }
    const Hl = Ao("ZodOptional", (e, t) => {
      gc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => bu(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    function Yl(e) {
      return new Hl({
        type: "optional",
        innerType: e
      });
    }
    const Zl = Ao("ZodExactOptional", (e, t) => {
      yc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => bu(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    const Gl = Ao("ZodNullable", (e, t) => {
      _c.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => hu(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
    });
    function Xl(e) {
      return new Gl({
        type: "nullable",
        innerType: e
      });
    }
    const Ql = Ao("ZodDefault", (e, t) => {
      vc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => gu(e, t, r, n), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
    });
    const ed = Ao("ZodPrefault", (e, t) => {
      bc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => yu(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
    });
    const td = Ao("ZodNonOptional", (e, t) => {
      Sc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => mu(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    const rd = Ao("ZodCatch", (e, t) => {
      Ec.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => _u(e, t, r, n), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
    });
    const nd = Ao("ZodPipe", (e, t) => {
      xc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => vu(e, t, 0, n), e.in = t.in, e.out = t.out;
    });
    function sd(e, t) {
      return new nd({
        type: "pipe",
        in: e,
        out: t
      });
    }
    const od = Ao("ZodPreprocess", (e, t) => {
        nd.init(e, t), Ic.init(e, t);
      }),
      id = Ao("ZodReadonly", (e, t) => {
        Pc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (t, r, n) => wu(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
      });
    const ad = Ao("ZodCustom", (e, t) => {
      Cc.init(e, t), Ku.init(e, t), e._zod.processJSONSchema = (e, t, r) => au(0, e);
    });
    function cd(e, t) {
      return new od({
        type: "pipe",
        in: Wl(e),
        out: t
      });
    }
    const ud = "2025-11-25",
      ld = "io.modelcontextprotocol/related-task",
      dd = "2.0",
      pd = function (e, t, r) {
        const n = Ii(r);
        return n.abort ?? (n.abort = !0), new e({
          type: "custom",
          check: "custom",
          fn: t,
          ...n
        });
      }(ad, (e => null !== e && ("object" == typeof e || "function" == typeof e)) ?? (() => !0), fd);
    var fd;
    const hd = Ml([Yu(), yl().int()]),
      md = Yu(),
      gd = ($l({
        ttl: Ml([yl(), kl()]).optional(),
        pollInterval: yl().optional()
      }), Rl({
        ttl: yl().optional()
      })),
      yd = Rl({
        taskId: Yu()
      }),
      _d = $l({
        progressToken: hd.optional(),
        [ld]: yd.optional()
      }),
      vd = Rl({
        _meta: _d.optional()
      }),
      wd = vd.extend({
        task: gd.optional()
      }),
      bd = Rl({
        method: Yu(),
        params: vd.loose().optional()
      }),
      Sd = Rl({
        _meta: _d.optional()
      }),
      kd = Rl({
        method: Yu(),
        params: Sd.loose().optional()
      }),
      Ed = $l({
        _meta: _d.optional()
      }),
      xd = Ml([Yu(), yl().int()]),
      Td = Rl({
        jsonrpc: Vl(dd),
        id: xd,
        ...bd.shape
      }).strict(),
      Id = Rl({
        jsonrpc: Vl(dd),
        ...kd.shape
      }).strict(),
      Pd = Rl({
        jsonrpc: Vl(dd),
        id: xd,
        result: Ed
      }).strict();
    var Od;
    !function (e) {
      e[e.ConnectionClosed = -32e3] = "ConnectionClosed", e[e.RequestTimeout = -32001] = "RequestTimeout", e[e.ParseError = -32700] = "ParseError", e[e.InvalidRequest = -32600] = "InvalidRequest", e[e.MethodNotFound = -32601] = "MethodNotFound", e[e.InvalidParams = -32602] = "InvalidParams", e[e.InternalError = -32603] = "InternalError", e[e.UrlElicitationRequired = -32042] = "UrlElicitationRequired";
    }(Od || (Od = {}));