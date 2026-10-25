50949(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      resolveHostHeaderConfig: () => s
    });
    var n = r(50333);
    function s(e) {
      return e;
    }
    const i = e => t => async r => {
        if (!n.K.isInstance(r.request)) return t(r);
        const {
            request: s
          } = r,
          {
            handlerProtocol: i = ""
          } = e.requestHandler.metadata || {};
        if (i.indexOf("h2") >= 0 && !s.headers[":authority"]) delete s.headers.host, s.headers[":authority"] = s.hostname + (s.port ? ":" + s.port : "");else if (!s.headers.host) {
          let e = s.hostname;
          null != s.port && (e += `:${s.port}`), s.headers.host = e;
        }
        return t(r);
      },
      o = {
        name: "hostHeaderMiddleware",
        step: "build",
        priority: "low",
        tags: ["HOST"],
        override: !0
      };
    r.d(t, ["getHostHeaderPlugin", 0, e => ({
      applyToStack: t => {
        t.add(i(e), o);
      }
    }), "hostHeaderMiddleware", 0, i, "hostHeaderMiddlewareOptions", 0, o]);
  },
  547(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      getLoggerPlugin: () => i,
      loggerMiddleware: () => n,
      loggerMiddlewareOptions: () => s
    });
    const n = () => (e, t) => async r => {
        try {
          const n = await e(r),
            {
              clientName: s,
              commandName: i,
              logger: o,
              dynamoDbDocumentClientOptions: a = {}
            } = t,
            {
              overrideInputFilterSensitiveLog: c,
              overrideOutputFilterSensitiveLog: l
            } = a,
            u = c ?? t.inputFilterSensitiveLog,
            d = l ?? t.outputFilterSensitiveLog,
            {
              $metadata: h,
              ...f
            } = n.output;
          return o?.info?.({
            clientName: s,
            commandName: i,
            input: u(r.input),
            output: d(f),
            metadata: h
          }), n;
        } catch (e) {
          const {
              clientName: n,
              commandName: s,
              logger: i,
              dynamoDbDocumentClientOptions: o = {}
            } = t,
            {
              overrideInputFilterSensitiveLog: a
            } = o,
            c = a ?? t.inputFilterSensitiveLog;
          throw i?.error?.({
            clientName: n,
            commandName: s,
            input: c(r.input),
            error: e,
            metadata: e.$metadata
          }), e;
        }
      },
      s = {
        name: "loggerMiddleware",
        tags: ["LOGGER"],
        step: "initialize",
        override: !0
      },
      i = e => ({
        applyToStack: e => {
          e.add(n(), s);
        }
      });
  },
  48188(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      getRecursionDetectionPlugin: () => f,
      recursionDetectionMiddleware: () => h
    });
    const n = {
      step: "build",
      tags: ["RECURSION_DETECTION"],
      name: "recursionDetectionMiddleware",
      override: !0,
      priority: "low"
    };
    var s;
    const i = {
        REQUEST_ID: Symbol.for("_AWS_LAMBDA_REQUEST_ID"),
        X_RAY_TRACE_ID: Symbol.for("_AWS_LAMBDA_X_RAY_TRACE_ID"),
        TENANT_ID: Symbol.for("_AWS_LAMBDA_TENANT_ID")
      },
      o = ["true", "1"].includes(process.env?.AWS_LAMBDA_NODEJS_NO_GLOBAL_AWSLAMBDA ?? "");
    o || (globalThis.awslambda = globalThis.awslambda || {});
    class a {
      static PROTECTED_KEYS = i;
      isProtectedKey(e) {
        return Object.values(i).includes(e);
      }
      getRequestId() {
        return this.get(i.REQUEST_ID) ?? "-";
      }
      getXRayTraceId() {
        return this.get(i.X_RAY_TRACE_ID);
      }
      getTenantId() {
        return this.get(i.TENANT_ID);
      }
    }
    class c extends a {
      currentContext;
      getContext() {
        return this.currentContext;
      }
      hasContext() {
        return void 0 !== this.currentContext;
      }
      get(e) {
        return this.currentContext?.[e];
      }
      set(e, t) {
        if (this.isProtectedKey(e)) throw new Error(`Cannot modify protected Lambda context field: ${String(e)}`);
        this.currentContext = this.currentContext || {}, this.currentContext[e] = t;
      }
      run(e, t) {
        return this.currentContext = e, t();
      }
    }
    class l extends a {
      als;
      static async create() {
        const e = new l(),
          t = await Promise.resolve().then(r.t.bind(r, 16698, 23));
        return e.als = new t.AsyncLocalStorage(), e;
      }
      getContext() {
        return this.als.getStore();
      }
      hasContext() {
        return void 0 !== this.als.getStore();
      }
      get(e) {
        return this.als.getStore()?.[e];
      }
      set(e, t) {
        if (this.isProtectedKey(e)) throw new Error(`Cannot modify protected Lambda context field: ${String(e)}`);
        const r = this.als.getStore();
        if (!r) throw new Error("No context available");
        r[e] = t;
      }
      run(e, t) {
        return this.als.run(e, t);
      }
    }
    !function (e) {
      let t = null;
      e.getInstanceAsync = async function (e) {
        return t || (t = (async () => {
          const t = !0 === e || "AWS_LAMBDA_MAX_CONCURRENCY" in process.env ? await l.create() : new c();
          return !o && globalThis.awslambda?.InvokeStore ? globalThis.awslambda.InvokeStore : !o && globalThis.awslambda ? (globalThis.awslambda.InvokeStore = t, t) : t;
        })()), t;
      }, e._testing = "1" === process.env.AWS_LAMBDA_BENCHMARK_MODE ? {
        reset: () => {
          t = null, globalThis.awslambda?.InvokeStore && delete globalThis.awslambda.InvokeStore, globalThis.awslambda = {
            InvokeStore: void 0
          };
        }
      } : void 0;
    }((s = void 0) || (s = {}));
    var u = r(50333);
    const d = "X-Amzn-Trace-Id",
      h = () => e => async t => {
        const {
          request: r
        } = t;
        if (!u.K.isInstance(r)) return e(t);
        const n = Object.keys(r.headers ?? {}).find(e => e.toLowerCase() === d.toLowerCase()) ?? d;
        if (r.headers.hasOwnProperty(n)) return e(t);
        const i = process.env.AWS_LAMBDA_FUNCTION_NAME,
          o = process.env._X_AMZN_TRACE_ID,
          a = await s.getInstanceAsync(),
          c = a?.getXRayTraceId(),
          l = c ?? o,
          h = e => "string" == typeof e && e.length > 0;
        return h(i) && h(l) && (r.headers[d] = l), e({
          ...t,
          request: r
        });
      },
      f = e => ({
        applyToStack: e => {
          e.add(h(), n);
        }
      });
  },
  59058(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      DEFAULT_UA_APP_ID: () => {},
      getUserAgentMiddlewareOptions: () => m,
      getUserAgentPlugin: () => y,
      resolveUserAgentConfig: () => s,
      userAgentMiddleware: () => p
    });
    var n = r(55909);
    function s(e) {
      const t = (0, n.normalizeProvider)(e.userAgentAppId ?? undefined),
        {
          customUserAgent: r
        } = e;
      return Object.assign(e, {
        customUserAgent: "string" == typeof r ? [[r]] : r,
        userAgentAppId: async () => {
          const r = await t();
          if (!function (e) {
            return void 0 === e || "string" == typeof e && e.length <= 50;
          }(r)) {
            const t = "NoOpLogger" !== e.logger?.constructor?.name && e.logger ? e.logger : console;
            "string" != typeof r ? t?.warn("userAgentAppId must be a string or undefined.") : r.length > 50 && t?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.");
          }
          return r;
        }
      });
    }
    var i = r(85644),
      o = r(50333),
      a = r(97464),
      c = r(64972);
    const l = /\d{12}\.ddb/;
    const u = "user-agent",
      d = "x-amz-user-agent",
      h = /[^!$%&'*+\-.^_`|~\w]/g,
      f = /[^!$%&'*+\-.^_`|~\w#]/g;
    const p = e => (t, r) => async n => {
        const {
          request: s
        } = n;
        if (!o.K.isInstance(s)) return t(n);
        const {
            headers: h
          } = s,
          f = r?.userAgent?.map(g) || [],
          p = (await e.defaultUserAgentProvider()).map(g);
        await async function (e, t, r) {
          const n = r.request;
          if ("rpc-v2-cbor" === n?.headers?.["smithy-protocol"] && (0, a.setFeature)(e, "PROTOCOL_RPC_V2_CBOR", "M"), "function" == typeof t.retryStrategy) {
            const r = await t.retryStrategy();
            if ("string" == typeof r.mode) switch (r.mode) {
              case c.c.ADAPTIVE:
                (0, a.setFeature)(e, "RETRY_MODE_ADAPTIVE", "F");
                break;
              case c.c.STANDARD:
                (0, a.setFeature)(e, "RETRY_MODE_STANDARD", "E");
            }
          }
          if ("function" == typeof t.accountIdEndpointMode) {
            const r = e.endpointV2;
            switch (String(r?.url?.hostname).match(l) && (0, a.setFeature)(e, "ACCOUNT_ID_ENDPOINT", "O"), await t.accountIdEndpointMode?.()) {
              case "disabled":
                (0, a.setFeature)(e, "ACCOUNT_ID_MODE_DISABLED", "Q");
                break;
              case "preferred":
                (0, a.setFeature)(e, "ACCOUNT_ID_MODE_PREFERRED", "P");
                break;
              case "required":
                (0, a.setFeature)(e, "ACCOUNT_ID_MODE_REQUIRED", "R");
            }
          }
          const s = e.__smithy_context?.selectedHttpAuthScheme?.identity;
          if (s?.$source) {
            const t = s;
            t.accountId && (0, a.setFeature)(e, "RESOLVED_ACCOUNT_ID", "T");
            for (const [r, n] of Object.entries(t.$source ?? {})) (0, a.setFeature)(e, r, n);
          }
        }(r, e, n);
        const m = r;
        p.push(`m/${function (e) {
          let t = "";
          for (const r in e) {
            const n = e[r];
            if (!(t.length + n.length + 1 <= 1024)) break;
            t.length ? t += "," + n : t += n;
          }
          return t;
        }(Object.assign({}, r.__smithy_context?.features, m.__aws_sdk_context?.features))}`);
        const y = e?.customUserAgent?.map(g) || [],
          w = await e.userAgentAppId();
        w && p.push(g(["app", `${w}`]));
        const S = (0, i.vL)(),
          b = (S ? [S] : []).concat([...p, ...f, ...y]).join(" "),
          v = [...p.filter(e => e.startsWith("aws-sdk-")), ...y].join(" ");
        return "browser" !== e.runtime ? (v && (h[d] = h[d] ? `${h[u]} ${v}` : v), h[u] = b) : h[d] = b, t({
          ...n,
          request: s
        });
      },
      g = e => {
        const t = e[0].split("/").map(e => e.replace(h, "-")).join("/"),
          r = e[1]?.replace(f, "-"),
          n = t.indexOf("/"),
          s = t.substring(0, n);
        let i = t.substring(n + 1);
        return "api" === s && (i = i.toLowerCase()), [s, i, r].filter(e => e && e.length > 0).reduce((e, t, r) => {
          switch (r) {
            case 0:
              return t;
            case 1:
              return `${e}/${t}`;
            default:
              return `${e}#${t}`;
          }
        }, "");
      },
      m = {
        name: "getUserAgentMiddleware",
        step: "build",
        priority: "low",
        tags: ["SET_USER_AGENT", "USER_AGENT"],
        override: !0
      },
      y = e => ({
        applyToStack: t => {
          t.add(p(e), m);
        }
      });
  },
  72212(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      NODE_REGION_CONFIG_FILE_OPTIONS: () => i.zH,
      NODE_REGION_CONFIG_OPTIONS: () => i.GG,
      REGION_ENV_NAME: () => i.Fc,
      REGION_INI_NAME: () => "region",
      getAwsRegionExtensionConfiguration: () => n,
      resolveAwsRegionExtensionConfiguration: () => s,
      resolveRegionConfig: () => o.T,
      stsRegionDefaultResolver: () => c,
      warning: () => l
    });
    const n = e => ({
        setRegion(t) {
          e.region = t;
        },
        region: () => e.region
      }),
      s = e => ({
        region: e.region()
      });
    var i = r(24060),
      o = r(77654),
      a = r(56508);
    function c(e = {}) {
      return (0, a.Z)({
        ...i.GG,
        default: async () => (l.silence || console.warn("@aws-sdk - WARN - default STS region of us-east-1 used. See @aws-sdk/credential-providers README and set a region explicitly."), "us-east-1")
      }, {
        ...i.zH,
        ...e
      });
    }
    const l = {
      silence: !1
    };
  },
  85644(e, t, r) {
    "use strict";

    r.d(t, {
      awsEndpointFunctions: () => u,
      vL: () => l
    });
    var n = r(6685),
      s = r(62340),
      i = r(3871);
    const o = (e, t = !1) => {
      if (t) {
        for (const t of e.split(".")) if (!o(t)) return !1;
        return !0;
      }
      return !!(0, s.X)(e) && !(e.length < 3 || e.length > 63) && e === e.toLowerCase() && !(0, i.o)(e);
    };
    let a = JSON.parse('{"partitions":[{"id":"aws","outputs":{"dnsSuffix":"amazonaws.com","dualStackDnsSuffix":"api.aws","implicitGlobalRegion":"us-east-1","name":"aws","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^(us|eu|ap|sa|ca|me|af|il|mx)\\\\-\\\\w+\\\\-\\\\d+$","regions":{"af-south-1":{"description":"Africa (Cape Town)"},"ap-east-1":{"description":"Asia Pacific (Hong Kong)"},"ap-east-2":{"description":"Asia Pacific (Taipei)"},"ap-northeast-1":{"description":"Asia Pacific (Tokyo)"},"ap-northeast-2":{"description":"Asia Pacific (Seoul)"},"ap-northeast-3":{"description":"Asia Pacific (Osaka)"},"ap-south-1":{"description":"Asia Pacific (Mumbai)"},"ap-south-2":{"description":"Asia Pacific (Hyderabad)"},"ap-southeast-1":{"description":"Asia Pacific (Singapore)"},"ap-southeast-2":{"description":"Asia Pacific (Sydney)"},"ap-southeast-3":{"description":"Asia Pacific (Jakarta)"},"ap-southeast-4":{"description":"Asia Pacific (Melbourne)"},"ap-southeast-5":{"description":"Asia Pacific (Malaysia)"},"ap-southeast-6":{"description":"Asia Pacific (New Zealand)"},"ap-southeast-7":{"description":"Asia Pacific (Thailand)"},"aws-global":{"description":"aws global region"},"ca-central-1":{"description":"Canada (Central)"},"ca-west-1":{"description":"Canada West (Calgary)"},"eu-central-1":{"description":"Europe (Frankfurt)"},"eu-central-2":{"description":"Europe (Zurich)"},"eu-north-1":{"description":"Europe (Stockholm)"},"eu-south-1":{"description":"Europe (Milan)"},"eu-south-2":{"description":"Europe (Spain)"},"eu-west-1":{"description":"Europe (Ireland)"},"eu-west-2":{"description":"Europe (London)"},"eu-west-3":{"description":"Europe (Paris)"},"il-central-1":{"description":"Israel (Tel Aviv)"},"me-central-1":{"description":"Middle East (UAE)"},"me-south-1":{"description":"Middle East (Bahrain)"},"mx-central-1":{"description":"Mexico (Central)"},"sa-east-1":{"description":"South America (Sao Paulo)"},"us-east-1":{"description":"US East (N. Virginia)"},"us-east-2":{"description":"US East (Ohio)"},"us-west-1":{"description":"US West (N. California)"},"us-west-2":{"description":"US West (Oregon)"}}},{"id":"aws-cn","outputs":{"dnsSuffix":"amazonaws.com.cn","dualStackDnsSuffix":"api.amazonwebservices.com.cn","implicitGlobalRegion":"cn-northwest-1","name":"aws-cn","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^cn\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-cn-global":{"description":"aws-cn global region"},"cn-north-1":{"description":"China (Beijing)"},"cn-northwest-1":{"description":"China (Ningxia)"}}},{"id":"aws-eusc","outputs":{"dnsSuffix":"amazonaws.eu","dualStackDnsSuffix":"api.amazonwebservices.eu","implicitGlobalRegion":"eusc-de-east-1","name":"aws-eusc","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^eusc\\\\-(de)\\\\-\\\\w+\\\\-\\\\d+$","regions":{"eusc-de-east-1":{"description":"AWS European Sovereign Cloud (Germany)"}}},{"id":"aws-iso","outputs":{"dnsSuffix":"c2s.ic.gov","dualStackDnsSuffix":"api.aws.ic.gov","implicitGlobalRegion":"us-iso-east-1","name":"aws-iso","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^us\\\\-iso\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-iso-global":{"description":"aws-iso global region"},"us-iso-east-1":{"description":"US ISO East"},"us-iso-west-1":{"description":"US ISO WEST"}}},{"id":"aws-iso-b","outputs":{"dnsSuffix":"sc2s.sgov.gov","dualStackDnsSuffix":"api.aws.scloud","implicitGlobalRegion":"us-isob-east-1","name":"aws-iso-b","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^us\\\\-isob\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-iso-b-global":{"description":"aws-iso-b global region"},"us-isob-east-1":{"description":"US ISOB East (Ohio)"},"us-isob-west-1":{"description":"US ISOB West"}}},{"id":"aws-iso-e","outputs":{"dnsSuffix":"cloud.adc-e.uk","dualStackDnsSuffix":"api.cloud-aws.adc-e.uk","implicitGlobalRegion":"eu-isoe-west-1","name":"aws-iso-e","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^eu\\\\-isoe\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-iso-e-global":{"description":"aws-iso-e global region"},"eu-isoe-west-1":{"description":"EU ISOE West"}}},{"id":"aws-iso-f","outputs":{"dnsSuffix":"csp.hci.ic.gov","dualStackDnsSuffix":"api.aws.hci.ic.gov","implicitGlobalRegion":"us-isof-south-1","name":"aws-iso-f","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^us\\\\-isof\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-iso-f-global":{"description":"aws-iso-f global region"},"us-isof-east-1":{"description":"US ISOF EAST"},"us-isof-south-1":{"description":"US ISOF SOUTH"}}},{"id":"aws-us-gov","outputs":{"dnsSuffix":"amazonaws.com","dualStackDnsSuffix":"api.aws","implicitGlobalRegion":"us-gov-west-1","name":"aws-us-gov","supportsDualStack":true,"supportsFIPS":true},"regionRegex":"^us\\\\-gov\\\\-\\\\w+\\\\-\\\\d+$","regions":{"aws-us-gov-global":{"description":"aws-us-gov global region"},"us-gov-east-1":{"description":"AWS GovCloud (US-East)"},"us-gov-west-1":{"description":"AWS GovCloud (US-West)"}}}],"version":"1.1"}'),
      c = "";
    const l = () => c,
      u = {
        isVirtualHostableS3Bucket: o,
        parseArn: e => {
          const t = e.split(":");
          if (t.length < 6) return null;
          const [r, n, s, i, o, ...a] = t;
          if ("arn" !== r || "" === n || "" === s || "" === a.join(":")) return null;
          return {
            partition: n,
            service: s,
            region: i,
            accountId: o,
            resourceId: a.map(e => e.split("/")).flat()
          };
        },
        partition: e => {
          const {
            partitions: t
          } = a;
          for (const r of t) {
            const {
              regions: t,
              outputs: n
            } = r;
            for (const [r, s] of Object.entries(t)) if (r === e) return {
              ...n,
              ...s
            };
          }
          for (const r of t) {
            const {
              regionRegex: t,
              outputs: n
            } = r;
            if (new RegExp(t).test(e)) return {
              ...n
            };
          }
          const r = t.find(e => "aws" === e.id);
          if (!r) throw new Error("Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.");
          return {
            ...r.outputs
          };
        }
      };
    n.m.aws = u;
  },
  67114(e, t, r) {
    "use strict";

    r.d(t, {
      NODE_APP_ID_CONFIG_OPTIONS: () => w,
      createDefaultUserAgentProvider: () => y
    });
    var n = r(48161),
      s = r(1708);
    var i = r(32022),
      o = r(70542),
      a = r(51455),
      c = r(76760);
    const l = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+[0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*)?$/,
      u = (e = "") => {
        const t = e.match(l);
        if (!t) return;
        const [r, n, s, i] = [t[1], t[2], t[3], t[4]];
        return i ? `${r}.${n}.${s}-${i}` : `${r}.${n}.${s}`;
      },
      d = ["^", "~", ">=", "<=", ">", "<"],
      h = ["latest", "beta", "dev", "rc", "insiders", "next"];
    let f;
    const p = (0, c.join)("node_modules", "typescript", "package.json"),
      g = async () => {
        if (null === f) return;
        if ("string" == typeof f) return ["md/tsc", f];
        let e = !1;
        try {
          e = (0, i.Q)(process.env, "AWS_SDK_JS_TYPESCRIPT_DETECTION_DISABLED", o.c.ENV) || !1;
        } catch {}
        if (e) return void (f = null);
        const t = (e => {
          const t = process.cwd();
          if (!e) return [t];
          const r = (0, c.normalize)(e),
            n = r.split(c.sep),
            s = n.indexOf("node_modules"),
            i = -1 !== s ? n.slice(0, s).join(c.sep) : r;
          return t === i ? [t] : [i, t];
        })("undefined" != typeof __dirname ? __dirname : void 0);
        let r, n;
        for (const e of t) try {
          const t = (0, c.join)(e, "package.json"),
            n = await (0, a.readFile)(t, "utf-8"),
            {
              dependencies: s,
              devDependencies: i
            } = JSON.parse(n),
            o = i?.typescript ?? s?.typescript;
          if ("string" != typeof o) continue;
          r = o;
          break;
        } catch {}
        if (!r) return void (f = null);
        for (const e of t) try {
          const t = (0, c.join)(e, p),
            r = await (0, a.readFile)(t, "utf-8"),
            {
              version: s
            } = JSON.parse(r),
            i = u(s);
          if ("string" != typeof i) continue;
          n = i;
          break;
        } catch {}
        if (n) return f = n, ["md/tsc", f];
        const s = ((e = "") => {
          if (h.includes(e)) return e;
          const t = d.find(t => e.startsWith(t)) ?? "",
            r = u(e.slice(t.length));
          return r ? `${t}${r}` : void 0;
        })(r);
        if ("string" == typeof s) return f = `dev_${s}`, ["md/tsc", f];
        f = null;
      },
      m = !1,
      y = ({
        serviceId: e,
        clientVersion: t
      }) => {
        const r = (() => {
          const e = ["deno", "bun", "llrt"];
          for (const t of e) if (s.versions[t]) return [`md/${t}`, s.versions[t]];
          return ["md/nodejs", s.versions.node];
        })();
        return async i => {
          const o = [["aws-sdk-js", t], ["ua", "2.1"], [`os/${(0, n.platform)()}`, (0, n.release)()], ["lang/js"], r],
            a = await g();
          a && o.push(a);
          const c = m ? ["md/crt-avail"] : null;
          c && o.push(c), e && o.push([`api/${e}`, t]), s.env.AWS_EXECUTION_ENV && o.push([`exec-env/${s.env.AWS_EXECUTION_ENV}`]);
          const l = await i?.userAgentAppId?.();
          return l ? [...o, [`app/${l}`]] : [...o];
        };
      },
      w = {
        environmentVariableSelector: e => e.AWS_SDK_UA_APP_ID,
        configFileSelector: e => e.sdk_ua_app_id ?? e["sdk-ua-app-id"],
        default: void 0
      };
  }