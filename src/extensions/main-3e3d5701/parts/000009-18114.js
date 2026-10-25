18114(e, t, r) {
      "use strict";

      const n = {
          REQUEST_ID: Symbol.for("_AWS_LAMBDA_REQUEST_ID"),
          X_RAY_TRACE_ID: Symbol.for("_AWS_LAMBDA_X_RAY_TRACE_ID"),
          TENANT_ID: Symbol.for("_AWS_LAMBDA_TENANT_ID"),
          TRACEPARENT: Symbol.for("_AWS_LAMBDA_TRACEPARENT"),
          TRACESTATE: Symbol.for("_AWS_LAMBDA_TRACESTATE"),
          BAGGAGE: Symbol.for("_AWS_LAMBDA_BAGGAGE")
        },
        s = ["true", "1"].includes(process.env?.AWS_LAMBDA_NODEJS_NO_GLOBAL_AWSLAMBDA ?? "");
      s || (globalThis.awslambda = globalThis.awslambda || {});
      class o {
        static PROTECTED_KEYS = n;
        isProtectedKey(e) {
          return Object.values(n).includes(e);
        }
        getRequestId() {
          return this.get(n.REQUEST_ID) ?? "-";
        }
        getXRayTraceId() {
          return this.get(n.X_RAY_TRACE_ID);
        }
        getTenantId() {
          return this.get(n.TENANT_ID);
        }
        getTraceparent() {
          return this.get(n.TRACEPARENT);
        }
        getTracestate() {
          return this.get(n.TRACESTATE);
        }
        getBaggage() {
          return this.get(n.BAGGAGE);
        }
      }
      class i extends o {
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
      class a extends o {
        als;
        static async create() {
          const e = new a(),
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
      t.InvokeStore = void 0, function (e) {
        let t = null;
        e.getInstanceAsync = async function (e) {
          return t || (t = (async () => {
            const t = !0 === e || "AWS_LAMBDA_MAX_CONCURRENCY" in process.env ? await a.create() : new i();
            return !s && globalThis.awslambda?.InvokeStore ? globalThis.awslambda.InvokeStore : !s && globalThis.awslambda ? (globalThis.awslambda.InvokeStore = t, t) : t;
          })()), t;
        }, e._testing = "1" === process.env.AWS_LAMBDA_BENCHMARK_MODE ? {
          reset: () => {
            t = null, globalThis.awslambda?.InvokeStore && delete globalThis.awslambda.InvokeStore, globalThis.awslambda = {
              InvokeStore: void 0
            };
          }
        } : void 0;
      }(t.InvokeStore || (t.InvokeStore = {}));
    },
    97464(e, t, r) {
      const {
          Retry: n,
          RETRY_MODES: s
        } = r(66948),
        {
          HttpRequest: o,
          parseUrl: i
        } = r(73931),
        {
          InvokeStore: a
        } = r(18114),
        {
          normalizeProvider: c
        } = r(55909),
        {
          platform: l,
          release: u
        } = r(48161),
        {
          versions: d,
          env: p
        } = r(1708),
        {
          isValidHostLabel: m,
          isIpAddress: h,
          customEndpointFunctions: f
        } = r(29400),
        {
          EndpointError: g,
          resolveEndpoint: y
        } = r(29400);
      t.EndpointError = g, t.isIpAddress = h, t.resolveEndpoint = y;
      const {
          loadConfig: w,
          NODE_REGION_CONFIG_OPTIONS: v,
          NODE_REGION_CONFIG_FILE_OPTIONS: _
        } = r(86344),
        {
          REGION_ENV_NAME: b,
          REGION_INI_NAME: S,
          resolveRegionConfig: k
        } = r(86344);
      t.NODE_REGION_CONFIG_FILE_OPTIONS = _, t.NODE_REGION_CONFIG_OPTIONS = v, t.REGION_ENV_NAME = b, t.REGION_INI_NAME = S, t.resolveRegionConfig = k;
      const x = {
          warningEmitted: !1
        },
        E = {
          name: "longPollMiddleware",
          tags: ["RETRY"],
          step: "initialize",
          override: !0
        };
      function I(e, t, r) {
        e.__aws_sdk_context ? e.__aws_sdk_context.features || (e.__aws_sdk_context.features = {}) : e.__aws_sdk_context = {
          features: {}
        }, e.__aws_sdk_context.features[t] = r;
      }
      n.v2026 ||= "object" == typeof process && "true" === process.env?.AWS_NEW_RETRIES_2026;
      const T = e => t => async r => {
          if (!o.isInstance(r.request)) return t(r);
          const {
              request: n
            } = r,
            {
              handlerProtocol: s = ""
            } = e.requestHandler.metadata || {};
          if (s.indexOf("h2") >= 0 && !n.headers[":authority"]) delete n.headers.host, n.headers[":authority"] = n.hostname + (n.port ? ":" + n.port : "");else if (!n.headers.host) {
            let e = n.hostname;
            null != n.port && (e += `:${n.port}`), n.headers.host = e;
          }
          return t(r);
        },
        C = {
          name: "hostHeaderMiddleware",
          step: "build",
          priority: "low",
          tags: ["HOST"],
          override: !0
        },
        P = () => (e, t) => async r => {
          try {
            const n = await e(r),
              {
                clientName: s,
                commandName: o,
                logger: i,
                dynamoDbDocumentClientOptions: a = {}
              } = t,
              {
                overrideInputFilterSensitiveLog: c,
                overrideOutputFilterSensitiveLog: l
              } = a,
              u = c ?? t.inputFilterSensitiveLog,
              d = l ?? t.outputFilterSensitiveLog,
              {
                $metadata: p,
                ...m
              } = n.output;
            return i?.info?.({
              clientName: s,
              commandName: o,
              input: u(r.input),
              output: d(m),
              metadata: p
            }), n;
          } catch (e) {
            const {
                clientName: n,
                commandName: s,
                logger: o,
                dynamoDbDocumentClientOptions: i = {}
              } = t,
              {
                overrideInputFilterSensitiveLog: a
              } = i,
              c = a ?? t.inputFilterSensitiveLog;
            throw o?.error?.({
              clientName: n,
              commandName: s,
              input: c(r.input),
              error: e,
              metadata: e.$metadata
            }), e;
          }
        },
        A = {
          name: "loggerMiddleware",
          tags: ["LOGGER"],
          step: "initialize",
          override: !0
        },
        R = {
          step: "build",
          tags: ["RECURSION_DETECTION", "TRACE_CONTEXT_PROPAGATION"],
          name: "recursionDetectionMiddleware",
          override: !0,
          priority: "low"
        },
        M = "X-Amzn-Trace-Id",
        J = "traceparent",
        O = "tracestate",
        B = "baggage",
        D = () => e => async t => {
          const {
            request: r
          } = t;
          if (!o.isInstance(r)) return e(t);
          let n;
          {
            const e = Object.keys(r.headers ?? {}).find(e => e.toLowerCase() === M.toLowerCase()) ?? M;
            if (!r.headers.hasOwnProperty(e)) {
              const e = process.env.AWS_LAMBDA_FUNCTION_NAME,
                t = process.env._X_AMZN_TRACE_ID;
              n ??= await a.getInstanceAsync();
              const s = n?.getXRayTraceId(),
                o = s ?? t,
                i = e => "string" == typeof e && e.length > 0;
              i(e) && i(o) && (r.headers[M] = o);
            }
          }
          !function (e) {
            for (const t of Object.keys(e)) {
              const r = t.toLowerCase();
              t === r || r !== J && r !== O && r !== B || (e[r] = e[t], delete e[t]);
            }
          }(r.headers);
          if (!r.headers[J]) {
            const e = (n ??= await a.getInstanceAsync())?.getTraceparent?.();
            if (e) {
              r.headers[J] = e;
              const t = n?.getTracestate?.();
              t && (r.headers[O] = t);
              const s = n?.getBaggage?.();
              s && (r.headers[B] = s);
            }
          }
          return e(t);
        };
      const q = void 0;
      const N = {
        partitions: [{
          id: "aws",
          outputs: {
            dnsSuffix: "amazonaws.com",
            dualStackDnsSuffix: "api.aws",
            implicitGlobalRegion: "us-east-1",
            name: "aws",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$",
          regions: {
            "af-south-1": {
              description: "Africa (Cape Town)"
            },
            "ap-east-1": {
              description: "Asia Pacific (Hong Kong)"
            },
            "ap-east-2": {
              description: "Asia Pacific (Taipei)"
            },
            "ap-northeast-1": {
              description: "Asia Pacific (Tokyo)"
            },
            "ap-northeast-2": {
              description: "Asia Pacific (Seoul)"
            },
            "ap-northeast-3": {
              description: "Asia Pacific (Osaka)"
            },
            "ap-south-1": {
              description: "Asia Pacific (Mumbai)"
            },
            "ap-south-2": {
              description: "Asia Pacific (Hyderabad)"
            },
            "ap-southeast-1": {
              description: "Asia Pacific (Singapore)"
            },
            "ap-southeast-2": {
              description: "Asia Pacific (Sydney)"
            },
            "ap-southeast-3": {
              description: "Asia Pacific (Jakarta)"
            },
            "ap-southeast-4": {
              description: "Asia Pacific (Melbourne)"
            },
            "ap-southeast-5": {
              description: "Asia Pacific (Malaysia)"
            },
            "ap-southeast-6": {
              description: "Asia Pacific (New Zealand)"
            },
            "ap-southeast-7": {
              description: "Asia Pacific (Thailand)"
            },
            "aws-global": {
              description: "aws global region"
            },
            "ca-central-1": {
              description: "Canada (Central)"
            },
            "ca-west-1": {
              description: "Canada West (Calgary)"
            },
            "eu-central-1": {
              description: "Europe (Frankfurt)"
            },
            "eu-central-2": {
              description: "Europe (Zurich)"
            },
            "eu-north-1": {
              description: "Europe (Stockholm)"
            },
            "eu-south-1": {
              description: "Europe (Milan)"
            },
            "eu-south-2": {
              description: "Europe (Spain)"
            },
            "eu-west-1": {
              description: "Europe (Ireland)"
            },
            "eu-west-2": {
              description: "Europe (London)"
            },
            "eu-west-3": {
              description: "Europe (Paris)"
            },
            "il-central-1": {
              description: "Israel (Tel Aviv)"
            },
            "me-central-1": {
              description: "Middle East (UAE)"
            },
            "me-south-1": {
              description: "Middle East (Bahrain)"
            },
            "mx-central-1": {
              description: "Mexico (Central)"
            },
            "sa-east-1": {
              description: "South America (Sao Paulo)"
            },
            "us-east-1": {
              description: "US East (N. Virginia)"
            },
            "us-east-2": {
              description: "US East (Ohio)"
            },
            "us-west-1": {
              description: "US West (N. California)"
            },
            "us-west-2": {
              description: "US West (Oregon)"
            }
          }
        }, {
          id: "aws-cn",
          outputs: {
            dnsSuffix: "amazonaws.com.cn",
            dualStackDnsSuffix: "api.amazonwebservices.com.cn",
            implicitGlobalRegion: "cn-northwest-1",
            name: "aws-cn",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^cn\\-\\w+\\-\\d+$",
          regions: {
            "aws-cn-global": {
              description: "aws-cn global region"
            },
            "cn-north-1": {
              description: "China (Beijing)"
            },
            "cn-northwest-1": {
              description: "China (Ningxia)"
            }
          }
        }, {
          id: "aws-eusc",
          outputs: {
            dnsSuffix: "amazonaws.eu",
            dualStackDnsSuffix: "api.amazonwebservices.eu",
            implicitGlobalRegion: "eusc-de-east-1",
            name: "aws-eusc",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^eusc\\-(de)\\-\\w+\\-\\d+$",
          regions: {
            "eusc-de-east-1": {
              description: "AWS European Sovereign Cloud (Germany)"
            }
          }
        }, {
          id: "aws-iso",
          outputs: {
            dnsSuffix: "c2s.ic.gov",
            dualStackDnsSuffix: "api.aws.ic.gov",
            implicitGlobalRegion: "us-iso-east-1",
            name: "aws-iso",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^us\\-iso\\-\\w+\\-\\d+$",
          regions: {
            "aws-iso-global": {
              description: "aws-iso global region"
            },
            "us-iso-east-1": {
              description: "US ISO East"
            },
            "us-iso-west-1": {
              description: "US ISO WEST"
            }
          }
        }, {
          id: "aws-iso-b",
          outputs: {
            dnsSuffix: "sc2s.sgov.gov",
            dualStackDnsSuffix: "api.aws.scloud",
            implicitGlobalRegion: "us-isob-east-1",
            name: "aws-iso-b",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^us\\-isob\\-\\w+\\-\\d+$",
          regions: {
            "aws-iso-b-global": {
              description: "aws-iso-b global region"
            },
            "us-isob-east-1": {
              description: "US ISOB East (Ohio)"
            },
            "us-isob-west-1": {
              description: "US ISOB West"
            }
          }
        }, {
          id: "aws-iso-e",
          outputs: {
            dnsSuffix: "cloud.adc-e.uk",
            dualStackDnsSuffix: "api.cloud-aws.adc-e.uk",
            implicitGlobalRegion: "eu-isoe-west-1",
            name: "aws-iso-e",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^eu\\-isoe\\-\\w+\\-\\d+$",
          regions: {
            "aws-iso-e-global": {
              description: "aws-iso-e global region"
            },
            "eu-isoe-west-1": {
              description: "EU ISOE West"
            }
          }
        }, {
          id: "aws-iso-f",
          outputs: {
            dnsSuffix: "csp.hci.ic.gov",
            dualStackDnsSuffix: "api.aws.hci.ic.gov",
            implicitGlobalRegion: "us-isof-south-1",
            name: "aws-iso-f",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^us\\-isof\\-\\w+\\-\\d+$",
          regions: {
            "aws-iso-f-global": {
              description: "aws-iso-f global region"
            },
            "us-isof-east-1": {
              description: "US ISOF EAST"
            },
            "us-isof-south-1": {
              description: "US ISOF SOUTH"
            }
          }
        }, {
          id: "aws-us-gov",
          outputs: {
            dnsSuffix: "amazonaws.com",
            dualStackDnsSuffix: "api.aws",
            implicitGlobalRegion: "us-gov-west-1",
            name: "aws-us-gov",
            supportsDualStack: !0,
            supportsFIPS: !0
          },
          regionRegex: "^us\\-gov\\-\\w+\\-\\d+$",
          regions: {
            "aws-us-gov-global": {
              description: "aws-us-gov global region"
            },
            "us-gov-east-1": {
              description: "AWS GovCloud (US-East)"
            },
            "us-gov-west-1": {
              description: "AWS GovCloud (US-West)"
            }
          }
        }],
        version: "1.1"
      };
      let F = N,
        U = "";
      const L = e => {
          const {
            partitions: t
          } = F;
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
        },
        $ = (e, t = "") => {
          F = e, U = t;
        },
        j = () => U,
        G = /\d{12}\.ddb/;
      const z = "user-agent",
        W = "x-amz-user-agent",
        H = /[^!$%&'*+\-.^_`|~\w]/g,
        K = /[^!$%&'*+\-.^_`|~\w#]/g;
      const V = e => (t, r) => async n => {
          const {
            request: i
          } = n;
          if (!o.isInstance(i)) return t(n);
          const {
              headers: a
            } = i,
            c = r?.userAgent?.map(Y) || [],
            l = (await e.defaultUserAgentProvider()).map(Y);
          await async function (e, t, r) {
            const n = r.request;
            if ("rpc-v2-cbor" === n?.headers?.["smithy-protocol"] && I(e, "PROTOCOL_RPC_V2_CBOR", "M"), "function" == typeof t.retryStrategy) {
              const r = await t.retryStrategy();
              if ("string" == typeof r.mode) switch (r.mode) {
                case s.ADAPTIVE:
                  I(e, "RETRY_MODE_ADAPTIVE", "F");
                  break;
                case s.STANDARD:
                  I(e, "RETRY_MODE_STANDARD", "E");
              }
            }
            if ("function" == typeof t.accountIdEndpointMode) {
              const r = e.endpointV2;
              switch (String(r?.url?.hostname).match(G) && I(e, "ACCOUNT_ID_ENDPOINT", "O"), await t.accountIdEndpointMode?.()) {
                case "disabled":
                  I(e, "ACCOUNT_ID_MODE_DISABLED", "Q");
                  break;
                case "preferred":
                  I(e, "ACCOUNT_ID_MODE_PREFERRED", "P");
                  break;
                case "required":
                  I(e, "ACCOUNT_ID_MODE_REQUIRED", "R");
              }
            }
            const o = e.__smithy_context?.selectedHttpAuthScheme?.identity;
            if (o?.$source) {
              const t = o;
              t.accountId && I(e, "RESOLVED_ACCOUNT_ID", "T");
              for (const [r, n] of Object.entries(t.$source ?? {})) I(e, r, n);
            }
          }(r, e, n);
          const u = r;
          l.push(`m/${function (e) {
            let t = "";
            for (const r in e) {
              const n = e[r];
              if (!(t.length + n.length + 1 <= 1024)) break;
              t.length ? t += "," + n : t += n;
            }
            return t;
          }(Object.assign({}, r.__smithy_context?.features, u.__aws_sdk_context?.features))}`);
          const d = e?.customUserAgent?.map(Y) || [],
            p = await e.userAgentAppId();
          p && l.push(Y(["app", `${p}`]));
          const m = j(),
            h = (m ? [m] : []).concat([...l, ...c, ...d]).join(" "),
            f = [...l.filter(e => e.startsWith("aws-sdk-")), ...d].join(" ");
          return "browser" !== e.runtime ? (f && (a[W] = a[W] ? `${a[z]} ${f}` : f), a[z] = h) : a[W] = h, t({
            ...n,
            request: i
          });
        },
        Y = e => {
          const t = e[0].split("/").map(e => e.replace(H, "-")).join("/"),
            r = e[1]?.replace(K, "-"),
            n = t.indexOf("/"),
            s = t.substring(0, n);
          let o = t.substring(n + 1);
          return "api" === s && (o = o.toLowerCase()), [s, o, r].filter(e => e && e.length > 0).reduce((e, t, r) => {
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
        Q = {
          name: "getUserAgentMiddleware",
          step: "build",
          priority: "low",
          tags: ["SET_USER_AGENT", "USER_AGENT"],
          override: !0
        },
        X = {
          isCrtAvailable: !1
        },
        Z = ({
          serviceId: e,
          clientVersion: t
        }) => {
          const r = (() => {
            const e = ["deno", "bun", "llrt"];
            for (const t of e) if (d[t]) return [`md/${t}`, d[t]];
            return ["md/nodejs", d.node];
          })();
          return async n => {
            const s = [["aws-sdk-js", t], ["ua", "2.1"], [`os/${l()}`, u()], ["lang/js"], r],
              o = X.isCrtAvailable ? ["md/crt-avail"] : null;
            o && s.push(o), e && s.push([`api/${e}`, t]), p.AWS_EXECUTION_ENV && s.push([`exec-env/${p.AWS_EXECUTION_ENV}`]);
            const i = await n?.userAgentAppId?.();
            return i ? [...s, [`app/${i}`]] : [...s];
          };
        },
        ee = Z,
        te = "AWS_SDK_UA_APP_ID",
        re = "sdk_ua_app_id",
        ne = {
          environmentVariableSelector: e => e[te],
          configFileSelector: e => e[re] ?? e["sdk-ua-app-id"],
          default: q
        },
        se = {
          os: e => /iPhone|iPad|iPod/.test(e) ? "iOS" : /Macintosh|Mac OS X/.test(e) ? "macOS" : /Windows NT/.test(e) ? "Windows" : /Android/.test(e) ? "Android" : /Linux/.test(e) ? "Linux" : void 0,
          browser: e => /EdgiOS|EdgA|Edg\//.test(e) ? "Microsoft Edge" : /Firefox\//.test(e) ? "Firefox" : /Chrome\//.test(e) ? "Chrome" : /Safari\//.test(e) ? "Safari" : void 0
        },
        oe = (e, t = !1) => {
          if (t) {
            for (const t of e.split(".")) if (!oe(t)) return !1;
            return !0;
          }
          return !!m(e) && !(e.length < 3 || e.length > 63) && e === e.toLowerCase() && !h(e);
        },
        ie = e => {
          const t = e.split(":");
          if (t.length < 6) return null;
          const [r, n, s, o, i, ...a] = t;
          if ("arn" !== r || "" === n || "" === s || "" === a.join(":")) return null;
          return {
            partition: n,
            service: s,
            region: o,
            accountId: i,
            resourceId: a.map(e => e.split("/")).flat()
          };
        },
        ae = {
          isVirtualHostableS3Bucket: oe,
          parseArn: ie,
          partition: L
        };
      f.aws = ae;
      const ce = e => i(e.url);
      const le = {
        silence: !1
      };
      t.DEFAULT_UA_APP_ID = q, t.NODE_APP_ID_CONFIG_OPTIONS = ne, t.UA_APP_ID_ENV_NAME = te, t.UA_APP_ID_INI_NAME = re, t.awsEndpointFunctions = ae, t.createDefaultUserAgentProvider = Z, t.createUserAgentStringParsingProvider = ({
        serviceId: e,
        clientVersion: t
      }) => async n => {
        const s = r(36589),
          o = s.parse ?? s.default.parse ?? (() => ""),
          i = "undefined" != typeof window && window?.navigator?.userAgent ? o(window.navigator.userAgent) : void 0,
          a = [["aws-sdk-js", t], ["ua", "2.1"], [`os/${i?.os?.name || "other"}`, i?.os?.version], ["lang/js"], ["md/browser", `${i?.browser?.name ?? "unknown"}_${i?.browser?.version ?? "unknown"}`]];
        e && a.push([`api/${e}`, t]);
        const c = await n?.userAgentAppId?.();
        return c && a.push([`app/${c}`]), a;
      }, t.crtAvailability = X, t.defaultUserAgent = ee, t.emitWarningIfUnsupportedVersion = e => {
        if (e && !x.warningEmitted) {
          if ("true" === process.env.AWS_SDK_JS_NODE_VERSION_SUPPORT_WARNING_DISABLED) return void (x.warningEmitted = !0);
          const t = 22;
          parseInt(e.substring(1, e.indexOf("."))) < t && (x.warningEmitted = !0, process.emitWarning(`NodeVersionSupportWarning: The AWS SDK for JavaScript (v3)\nversions published after the first week of January 2027\nwill require node >=${t}. You are running node ${e}.\n\nTo continue receiving updates to AWS services, bug fixes,\nand security updates please upgrade to node >=${t}.\n\nMore information can be found at: https://a.co/c895JFp`));
        }
      }, t.fallback = se, t.getAwsRegionExtensionConfiguration = e => ({
        setRegion(t) {
          e.region = t;
        },
        region: () => e.region
      }), t.getHostHeaderPlugin = e => ({
        applyToStack: t => {
          t.add(T(e), C);
        }
      }), t.getLoggerPlugin = e => ({
        applyToStack: e => {
          e.add((e, t) => async r => {
            try {
              const n = await e(r),
                {
                  clientName: s,
                  commandName: o,
                  logger: i,
                  dynamoDbDocumentClientOptions: a = {}
                } = t,
                {
                  overrideInputFilterSensitiveLog: c,
                  overrideOutputFilterSensitiveLog: l
                } = a,
                u = c ?? t.inputFilterSensitiveLog,
                d = l ?? t.outputFilterSensitiveLog,
                {
                  $metadata: p,
                  ...m
                } = n.output;
              return i?.info?.({
                clientName: s,
                commandName: o,
                input: u(r.input),
                output: d(m),
                metadata: p
              }), n;
            } catch (e) {
              const {
                  clientName: n,
                  commandName: s,
                  logger: o,
                  dynamoDbDocumentClientOptions: i = {}
                } = t,
                {
                  overrideInputFilterSensitiveLog: a
                } = i,
                c = a ?? t.inputFilterSensitiveLog;
              throw o?.error?.({
                clientName: n,
                commandName: s,
                input: c(r.input),
                error: e,
                metadata: e.$metadata
              }), e;
            }
          }, A);
        }
      }), t.getLongPollPlugin = e => ({
        applyToStack: e => {
          e.add((e, t) => async r => (t.__retryLongPoll = !0, e(r)), E);
        }
      }), t.getRecursionDetectionPlugin = e => ({
        applyToStack: e => {
          e.add(D(), R);
        }
      }), t.getUserAgentMiddlewareOptions = Q, t.getUserAgentPlugin = e => ({
        applyToStack: t => {
          t.add(V(e), Q);
        }
      }), t.getUserAgentPrefix = j, t.hostHeaderMiddleware = T, t.hostHeaderMiddlewareOptions = C, t.isVirtualHostableS3Bucket = oe, t.loggerMiddleware = P, t.loggerMiddlewareOptions = A, t.parseArn = ie, t.partition = L, t.recursionDetectionMiddleware = D, t.recursionDetectionMiddlewareOptions = R, t.resolveAwsRegionExtensionConfiguration = e => ({
        region: e.region()
      }), t.resolveDefaultAwsRegionalEndpointsConfig = e => {
        if ("function" != typeof e.endpointProvider) throw new Error("@aws-sdk/util-endpoint - endpointProvider and endpoint missing in config for this client.");
        const {
          endpoint: t
        } = e;
        return void 0 === t && (e.endpoint = async () => ce(e.endpointProvider({
          Region: "function" == typeof e.region ? await e.region() : e.region,
          UseDualStack: "function" == typeof e.useDualstackEndpoint ? await e.useDualstackEndpoint() : e.useDualstackEndpoint,
          UseFIPS: "function" == typeof e.useFipsEndpoint ? await e.useFipsEndpoint() : e.useFipsEndpoint,
          Endpoint: void 0
        }, {
          logger: e.logger
        }))), e;
      }, t.resolveHostHeaderConfig = function (e) {
        return e;
      }, t.resolveUserAgentConfig = function (e) {
        const t = c(e.userAgentAppId ?? q),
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
      }, t.setCredentialFeature = function (e, t, r) {
        return e.$source || (e.$source = {}), e.$source[t] = r, e;
      }, t.setFeature = I, t.setPartitionInfo = $, t.setTokenFeature = function (e, t, r) {
        return e.$source || (e.$source = {}), e.$source[t] = r, e;
      }, t.state = x, t.stsRegionDefaultResolver = function (e = {}) {
        return w({
          ...v,
          default: async () => (le.silence || console.warn("@aws-sdk - WARN - default STS region of us-east-1 used. See @aws-sdk/credential-providers README and set a region explicitly."), "us-east-1")
        }, {
          ..._,
          ...e
        });
      }, t.stsRegionWarning = le, t.toEndpointV1 = ce, t.useDefaultPartitionInfo = () => {
        $(N, "");
      }, t.userAgentMiddleware = V;
    },
    99825(e, t, r) {
      "use strict";

      var n = r(97464),
        s = r(63725);
      const o = "AWS_ACCESS_KEY_ID",
        i = "AWS_SECRET_ACCESS_KEY";
      r.d(t, ["pi", 0, i, "sF", 0, e => async () => {
        e?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
        const t = process.env[o],
          r = process.env[i],
          a = process.env.AWS_SESSION_TOKEN,
          c = process.env.AWS_CREDENTIAL_EXPIRATION,
          l = process.env.AWS_CREDENTIAL_SCOPE,
          u = process.env.AWS_ACCOUNT_ID;
        if (t && r) {
          const e = {
            accessKeyId: t,
            secretAccessKey: r,
            ...(a && {
              sessionToken: a
            }),
            ...(c && {
              expiration: new Date(c)
            }),
            ...(l && {
              credentialScope: l
            }),
            ...(u && {
              accountId: u
            })
          };
          return (0, n.setCredentialFeature)(e, "CREDENTIALS_ENV_VARS", "g"), e;
        }
        throw new s.C("Unable to find environment variable credentials.", {
          logger: e?.logger
        });
      }, "yG", 0, o]);
    },
    3917(e, t, r) {
      "use strict";

      t.ContextAPI = void 0;
      const n = r(12739),
        s = r(27976),
        o = r(30071),
        i = "context",
        a = new n.NoopContextManager();
      class c {
        constructor() {}
        static getInstance() {
          return this._instance || (this._instance = new c()), this._instance;
        }
        setGlobalContextManager(e) {
          return (0, s.registerGlobal)(i, e, o.DiagAPI.instance());
        }
        active() {
          return this._getContextManager().active();
        }
        with(e, t, r, ...n) {
          return this._getContextManager().with(e, t, r, ...n);
        }
        bind(e, t) {
          return this._getContextManager().bind(e, t);
        }
        _getContextManager() {
          return (0, s.getGlobal)(i) || a;
        }
        disable() {
          this._getContextManager().disable(), (0, s.unregisterGlobal)(i, o.DiagAPI.instance());
        }
      }
      t.ContextAPI = c;
    },
    30071(e, t, r) {
      "use strict";

      t.DiagAPI = void 0;
      const n = r(14982),
        s = r(74975),
        o = r(89340),
        i = r(27976);
      class a {
        constructor() {
          function e(e) {
            return function (...t) {
              const r = (0, i.getGlobal)("diag");
              if (r) return r[e](...t);
            };
          }
          const t = this;
          t.setLogger = (e, r = {
            logLevel: o.DiagLogLevel.INFO
          }) => {
            var n, a, c;
            if (e === t) {
              const e = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
              return t.error(null !== (n = e.stack) && void 0 !== n ? n : e.message), !1;
            }
            "number" == typeof r && (r = {
              logLevel: r
            });
            const l = (0, i.getGlobal)("diag"),
              u = (0, s.createLogLevelDiagLogger)(null !== (a = r.logLevel) && void 0 !== a ? a : o.DiagLogLevel.INFO, e);
            if (l && !r.suppressOverrideMessage) {
              const e = null !== (c = new Error().stack) && void 0 !== c ? c : "<failed to generate stacktrace>";
              l.warn(`Current logger will be overwritten from ${e}`), u.warn(`Current logger will overwrite one already registered from ${e}`);
            }
            return (0, i.registerGlobal)("diag", u, t, !0);
          }, t.disable = () => {
            (0, i.unregisterGlobal)("diag", t);
          }, t.createComponentLogger = e => new n.DiagComponentLogger(e), t.verbose = e("verbose"), t.debug = e("debug"), t.info = e("info"), t.warn = e("warn"), t.error = e("error");
        }
        static instance() {
          return this._instance || (this._instance = new a()), this._instance;
        }
      }
      t.DiagAPI = a;
    },
    70299(e, t, r) {
      "use strict";

      t.MetricsAPI = void 0;
      const n = r(41847),
        s = r(27976),
        o = r(30071),
        i = "metrics";
      class a {
        constructor() {}
        static getInstance() {
          return this._instance || (this._instance = new a()), this._instance;
        }
        setGlobalMeterProvider(e) {
          return (0, s.registerGlobal)(i, e, o.DiagAPI.instance());
        }
        getMeterProvider() {
          return (0, s.getGlobal)(i) || n.NOOP_METER_PROVIDER;
        }
        getMeter(e, t, r) {
          return this.getMeterProvider().getMeter(e, t, r);
        }
        disable() {
          (0, s.unregisterGlobal)(i, o.DiagAPI.instance());
        }
      }
      t.MetricsAPI = a;
    }