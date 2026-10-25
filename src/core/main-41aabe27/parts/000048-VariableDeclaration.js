var OG,
  h$e,
  vA,
  uh,
  TA,
  LG,
  g$e,
  f$e,
  UG,
  xG = g({
    "argv.js"() {
      "use strict";

      p(), OG = J4(X4(), 1), oe(), Le(), h$e = {
        o: E(1860, null),
        e: E(1861, null),
        t: E(1862, null)
      }, vA = ["tunnel"], uh = {
        tunnel: {
          type: "subcommand",
          description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
          options: {
            "cli-data-dir": {
              type: "string",
              args: "dir",
              description: E(1863, null)
            },
            "disable-telemetry": {
              type: "boolean"
            },
            "telemetry-level": {
              type: "string"
            },
            user: {
              type: "subcommand",
              options: {
                login: {
                  type: "subcommand",
                  options: {
                    provider: {
                      type: "string"
                    },
                    "access-token": {
                      type: "string"
                    }
                  }
                }
              }
            }
          }
        },
        diff: {
          type: "boolean",
          cat: "o",
          alias: "d",
          args: ["file", "file"],
          description: E(1864, null)
        },
        merge: {
          type: "boolean",
          cat: "o",
          alias: "m",
          args: ["path1", "path2", "base", "result"],
          description: E(1865, null)
        },
        add: {
          type: "boolean",
          cat: "o",
          alias: "a",
          args: "folder",
          description: E(1866, null)
        },
        remove: {
          type: "boolean",
          cat: "o",
          args: "folder",
          description: E(1867, null)
        },
        goto: {
          type: "boolean",
          cat: "o",
          alias: "g",
          args: "file:line[:character]",
          description: E(1868, null)
        },
        "new-window": {
          type: "boolean",
          cat: "o",
          alias: "n",
          description: E(1869, null)
        },
        "reuse-window": {
          type: "boolean",
          cat: "o",
          alias: "r",
          description: E(1870, null)
        },
        "suppress-popups-on-startup": {
          type: "boolean",
          cat: "o",
          description: E(1871, null)
        },
        "web-worker-exthost": {
          type: "boolean",
          cat: "o",
          description: E(1872, null)
        },
        glass: {
          type: "boolean",
          cat: "o",
          description: E(1873, null)
        },
        classic: {
          type: "boolean",
          cat: "o",
          description: E(1874, null)
        },
        wait: {
          type: "boolean",
          cat: "o",
          alias: "w",
          description: E(1875, null)
        },
        waitMarkerFilePath: {
          type: "string"
        },
        locale: {
          type: "string",
          cat: "o",
          args: "locale",
          description: E(1876, null)
        },
        "user-data-dir": {
          type: "string",
          cat: "o",
          args: "dir",
          description: E(1877, null)
        },
        "local-mode-data-import-token": {
          type: "string"
        },
        profile: {
          type: "string",
          cat: "o",
          args: "profileName",
          description: E(1878, null)
        },
        help: {
          type: "boolean",
          cat: "o",
          alias: "h",
          description: E(1879, null)
        },
        "extensions-dir": {
          type: "string",
          deprecates: ["extensionHomePath"],
          cat: "e",
          args: "dir",
          description: E(1880, null)
        },
        "extensions-download-dir": {
          type: "string"
        },
        "builtin-extensions-dir": {
          type: "string"
        },
        "list-extensions": {
          type: "boolean",
          cat: "e",
          description: E(1881, null)
        },
        "show-versions": {
          type: "boolean",
          cat: "e",
          description: E(1882, null)
        },
        category: {
          type: "string",
          allowEmptyValue: !0,
          cat: "e",
          description: E(1883, null),
          args: "category"
        },
        "install-extension": {
          type: "string[]",
          cat: "e",
          args: "ext-id | path",
          description: E(1884, null)
        },
        "pre-release": {
          type: "boolean",
          cat: "e",
          description: E(1885, null)
        },
        "uninstall-extension": {
          type: "string[]",
          cat: "e",
          args: "ext-id",
          description: E(1886, null)
        },
        "update-extensions": {
          type: "boolean",
          cat: "e",
          description: E(1887, null)
        },
        "enable-proposed-api": {
          type: "string[]",
          allowEmptyValue: !0,
          cat: "e",
          args: "ext-id",
          description: E(1888, null)
        },
        "add-mcp": {
          type: "string[]",
          cat: "o",
          args: "json",
          description: E(1889, null)
        },
        version: {
          type: "boolean",
          cat: "t",
          alias: "v",
          description: E(1890, null)
        },
        verbose: {
          type: "boolean",
          cat: "t",
          global: !0,
          description: E(1891, null)
        },
        log: {
          type: "string[]",
          cat: "t",
          args: "level",
          global: !0,
          description: E(1892, null)
        },
        status: {
          type: "boolean",
          alias: "s",
          cat: "t",
          description: E(1893, null)
        },
        "prof-startup": {
          type: "boolean",
          cat: "t",
          description: E(1894, null)
        },
        "prof-append-timers": {
          type: "string"
        },
        "prof-duration-markers": {
          type: "string[]"
        },
        "prof-duration-markers-file": {
          type: "string"
        },
        "no-cached-data": {
          type: "boolean"
        },
        "prof-startup-prefix": {
          type: "string"
        },
        "prof-v8-extensions": {
          type: "boolean"
        },
        "disable-extensions": {
          type: "boolean",
          deprecates: ["disableExtensions"],
          cat: "t",
          description: E(1895, null)
        },
        "disable-extension": {
          type: "string[]",
          cat: "t",
          args: "ext-id",
          description: E(1896, null)
        },
        sync: {
          type: "string",
          cat: "t",
          description: E(1897, null),
          args: ["on | off"]
        },
        "inspect-extensions": {
          type: "string",
          allowEmptyValue: !0,
          deprecates: ["debugPluginHost"],
          args: "port",
          cat: "t",
          description: E(1898, null)
        },
        "inspect-brk-extensions": {
          type: "string",
          allowEmptyValue: !0,
          deprecates: ["debugBrkPluginHost"],
          args: "port",
          cat: "t",
          description: E(1899, null)
        },
        "disable-lcd-text": {
          type: "boolean",
          cat: "t",
          description: E(1900, null)
        },
        "disable-gpu": {
          type: "boolean",
          cat: "t",
          description: E(1901, null)
        },
        "disable-chromium-sandbox": {
          type: "boolean",
          cat: "t",
          description: E(1902, null)
        },
        sandbox: {
          type: "boolean"
        },
        "locate-shell-integration-path": {
          type: "string",
          cat: "t",
          args: ["shell"],
          description: E(1903, null)
        },
        telemetry: {
          type: "boolean",
          cat: "t",
          description: E(1904, null)
        },
        remote: {
          type: "string",
          allowEmptyValue: !0
        },
        "folder-uri": {
          type: "string[]",
          cat: "o",
          args: "uri"
        },
        "file-uri": {
          type: "string[]",
          cat: "o",
          args: "uri"
        },
        "locate-extension": {
          type: "string[]"
        },
        extensionDevelopmentPath: {
          type: "string[]"
        },
        extensionDevelopmentKind: {
          type: "string[]"
        },
        extensionTestsPath: {
          type: "string"
        },
        extensionEnvironment: {
          type: "string"
        },
        debugId: {
          type: "string"
        },
        debugRenderer: {
          type: "boolean"
        },
        "inspect-ptyhost": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk-ptyhost": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-search": {
          type: "string",
          deprecates: ["debugSearch"],
          allowEmptyValue: !0
        },
        "inspect-brk-search": {
          type: "string",
          deprecates: ["debugBrkSearch"],
          allowEmptyValue: !0
        },
        "inspect-sharedprocess": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk-sharedprocess": {
          type: "string",
          allowEmptyValue: !0
        },
        "export-default-configuration": {
          type: "string"
        },
        "install-source": {
          type: "string"
        },
        "enable-smoke-test-driver": {
          type: "boolean"
        },
        "telemetry-source": {
          type: "string"
        },
        "smoke-test-use-real-agent-http": {
          type: "boolean"
        },
        "smoke-test-nal-stream-timeout-ms": {
          type: "string"
        },
        "smoke-test-nal-endless-retries": {
          type: "boolean"
        },
        "smoke-test-nal-retry-delay-ms": {
          type: "string"
        },
        "debug-slow-window-unload-ms": {
          type: "string"
        },
        headless: {
          type: "boolean"
        },
        "test-backend-url": {
          type: "string"
        },
        "test-feature-flags": {
          type: "string"
        },
        "test-experiments": {
          type: "string"
        },
        "test-dynamic-configs": {
          type: "string"
        },
        "test-layers": {
          type: "string"
        },
        "test-composer-chat-script": {
          type: "string"
        },
        logExtensionHostCommunication: {
          type: "boolean"
        },
        "skip-release-notes": {
          type: "boolean"
        },
        "skip-welcome": {
          type: "boolean"
        },
        "skip-onboarding": {
          type: "boolean"
        },
        "override-cursor-auth-token": {
          type: "string"
        },
        "disable-telemetry": {
          type: "boolean"
        },
        "disable-updates": {
          type: "boolean"
        },
        "agent-harness-trust-dev-key": {
          type: "boolean"
        },
        "use-inmemory-secretstorage": {
          type: "boolean",
          deprecates: ["disable-keytar"]
        },
        "password-store": {
          type: "string"
        },
        "disable-workspace-trust": {
          type: "boolean"
        },
        "disable-crash-reporter": {
          type: "boolean"
        },
        "crash-reporter-directory": {
          type: "string"
        },
        "crash-reporter-id": {
          type: "string"
        },
        "skip-add-to-recently-opened": {
          type: "boolean"
        },
        "open-url": {
          type: "boolean"
        },
        "file-write": {
          type: "boolean"
        },
        "file-chmod": {
          type: "boolean"
        },
        "install-builtin-extension": {
          type: "string[]"
        },
        force: {
          type: "boolean"
        },
        "do-not-sync": {
          type: "boolean"
        },
        "do-not-include-pack-dependencies": {
          type: "boolean"
        },
        trace: {
          type: "boolean"
        },
        "trace-memory-infra": {
          type: "boolean"
        },
        "trace-category-filter": {
          type: "string"
        },
        "trace-options": {
          type: "string"
        },
        "preserve-env": {
          type: "boolean"
        },
        "force-user-env": {
          type: "boolean"
        },
        "force-disable-user-env": {
          type: "boolean"
        },
        "open-devtools": {
          type: "boolean"
        },
        "enable-react-devtools": {
          type: "boolean"
        },
        "disable-react-devtools": {
          type: "boolean"
        },
        "react-production-bundles": {
          type: "boolean"
        },
        "react-performance-tracks": {
          type: "boolean"
        },
        "shadow-window-for-workspace-id": {
          type: "string"
        },
        "is-vm-daemon-parallel-process": {
          type: "boolean"
        },
        "disable-gpu-sandbox": {
          type: "boolean"
        },
        logsPath: {
          type: "string"
        },
        "__enable-file-policy": {
          type: "boolean"
        },
        continueOn: {
          type: "string"
        },
        "enable-coi": {
          type: "boolean"
        },
        "unresponsive-sample-interval": {
          type: "string"
        },
        "unresponsive-sample-period": {
          type: "string"
        },
        "no-proxy-server": {
          type: "boolean"
        },
        "no-sandbox": {
          type: "boolean",
          alias: "sandbox"
        },
        "proxy-server": {
          type: "string"
        },
        "proxy-bypass-list": {
          type: "string"
        },
        "proxy-pac-url": {
          type: "string"
        },
        "js-flags": {
          type: "string"
        },
        inspect: {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk": {
          type: "string",
          allowEmptyValue: !0
        },
        nolazy: {
          type: "boolean"
        },
        "force-device-scale-factor": {
          type: "string"
        },
        "force-renderer-accessibility": {
          type: "boolean"
        },
        "ignore-certificate-errors": {
          type: "boolean"
        },
        "allow-insecure-localhost": {
          type: "boolean"
        },
        "log-net-log": {
          type: "string"
        },
        vmodule: {
          type: "string"
        },
        _urls: {
          type: "string[]"
        },
        "disable-dev-shm-usage": {
          type: "boolean"
        },
        "profile-temp": {
          type: "boolean"
        },
        "ozone-platform": {
          type: "string"
        },
        "enable-tracing": {
          type: "string"
        },
        "trace-startup-format": {
          type: "string"
        },
        "trace-startup-file": {
          type: "string"
        },
        "trace-startup-duration": {
          type: "string"
        },
        "xdg-portal-required-version": {
          type: "string"
        },
        hmr: {
          type: "boolean"
        },
        chat: {
          type: "boolean",
          cat: "o",
          description: E(1905, null)
        },
        _: {
          type: "string[]"
        }
      }, TA = {
        type: "subcommand",
        description: "Interact with chat threads in a running Cursor desktop app.",
        options: {
          json: {
            type: "boolean",
            description: "Machine-readable output"
          },
          force: {
            type: "boolean",
            description: "Submit immediately, interrupting a running turn (send)"
          },
          stdin: {
            type: "boolean",
            description: "Read message text from stdin (send)"
          },
          help: {
            type: "boolean",
            alias: "h",
            description: "Print usage"
          },
          _: {
            type: "string[]"
          }
        }
      }, LG = {
        agent: {
          type: "subcommand",
          description: "Start the Cursor agent in your terminal.",
          options: {}
        },
        desktop: TA
      }, g$e = {
        ...uh,
        ...LG
      }, f$e = {
        ...uh,
        desktop: TA
      }, UG = {
        onUnknownOption: () => {},
        onMultipleValues: () => {},
        onEmptyValue: () => {},
        onDeprecatedOption: () => {}
      };
    }
  });
import { createServer as _$e } from "net";
var FG,
  v$e = g({
    "extensionHostDebugIpc.js"() {
      "use strict";

      p(), p$e(), xG(), FG = class extends fA {
        constructor(e) {
          super(), this.windowsMainService = e;
        }
        call(e, t, n) {
          return t === "openExtensionDevelopmentHostWindow" ? this.openExtensionDevelopmentHostWindow(n[0], n[1]) : super.call(e, t, n);
        }
        async openExtensionDevelopmentHostWindow(e, t) {
          const n = _A(e, uh);
          n.debugRenderer = t;
          const r = n.extensionDevelopmentPath;
          if (!r) return {
            success: !1
          };
          const [s] = await this.windowsMainService.openExtensionDevelopmentHostWindow(r, {
            context: 5,
            cli: n,
            forceProfile: n.profile,
            forceTempProfile: n["profile-temp"]
          });
          if (!t) return {
            success: !0
          };
          const i = s.win;
          if (!i) return {
            success: !0
          };
          const a = i.webContents.debugger;
          let o = a.isAttached() ? 1 / 0 : 0;
          const l = _$e(d => {
            o++ === 0 && a.attach();
            let u = !1;
            const m = T => {
                u || d.write(JSON.stringify(T) + "\0");
              },
              f = (T, S, k, y) => m({
                method: S,
                params: k,
                sessionId: y
              });
            i.on("close", () => {
              a.removeListener("message", f), d.end(), u = !0;
            }), a.addListener("message", f);
            let v = Buffer.alloc(0);
            d.on("data", T => {
              v = Buffer.concat([v, T]);
              for (let S = v.indexOf(0); S !== -1; S = v.indexOf(0)) {
                let k;
                try {
                  const y = v.slice(0, S).toString("utf8");
                  v = v.slice(S + 1), k = JSON.parse(y);
                } catch (y) {
                  console.error("error reading cdp line", y);
                }
                a.sendCommand(k.method, k.params, k.sessionId).then(y => m({
                  id: k.id,
                  sessionId: k.sessionId,
                  result: y
                })).catch(y => m({
                  id: k.id,
                  sessionId: k.sessionId,
                  error: {
                    code: 0,
                    message: y.message
                  }
                }));
              }
            }), d.on("error", T => {
              console.error("error on cdp pipe:", T);
            }), d.on("close", () => {
              u = !0, --o === 0 && a.detach();
            });
          });
          return await new Promise(d => l.listen(0, d)), i.on("close", () => l.close()), {
            rendererDebugPort: l.address().port,
            success: !0
          };
        }
      };
    }
  });
function kS(e) {
  return !!e.hostName && !!e.errorMessage;
}
var WG,
  kA,
  SA = g({
    "diagnostics.js"() {
      "use strict";

      p(), ne(), WG = "diagnosticsService", kA = Q(WG);
    }
  });
async function T$e(e, t, n) {
  for (const s of e) {
    const i = s.openedWorkspace;
    if (sr(i)) {
      const a = await n(i);
      if (a) {
        if (a.folders.some(o => yt.isEqualOrParent(t, o.uri))) return s;
      } else if (yt.isEqualOrParent(t, i.configPath)) return s;
    }
  }
  const r = e.filter(s => ts(s.openedWorkspace) && yt.isEqualOrParent(t, s.openedWorkspace.uri));
  if (r.length) return r.sort((s, i) => -(s.openedWorkspace.uri.path.length - i.openedWorkspace.uri.path.length))[0];
}
function Bd(e, t) {
  for (const n of e) if (sr(n.openedWorkspace) && yt.isEqual(n.openedWorkspace.configPath, t) || ts(n.openedWorkspace) && yt.isEqual(n.openedWorkspace.uri, t)) return n;
}
function k$e(e, t) {
  const n = r => t.some(s => yt.isEqual(F.file(s), F.file(r)));
  for (const r of e) if (r.config?.extensionDevelopmentPath?.some(s => n(s))) return r;
}
var BG = g({
  "windowsFinder.js"() {
    "use strict";

    p(), Ft(), Se(), Cn();
  }
});
function S$e(e, t, n) {
  let r, s, i, a, o;
  if (t) {
    for (a = t.offset, o = a + t.length, i = a; i > 0 && !SS(e, i - 1);) i--;
    let I = o;
    for (; I < e.length && !SS(e, I);) I++;
    s = e.substring(i, I), r = y$e(s, n);
  } else s = e, r = 0, i = 0, a = 0, o = e.length;
  const l = w$e(n, e);
  let d = !1,
    u = 0,
    m;
  n.insertSpaces ? m = yA(" ", n.tabSize || 4) : m = "	";
  const f = i5(s, !1);
  let v = !1;
  function T() {
    return l + yA(m, r + u);
  }
  function S() {
    let I = f.scan();
    for (d = !1; I === 15 || I === 14;) d = d || I === 14, I = f.scan();
    return v = I === 16 || f.getTokenError() !== 0, I;
  }
  const k = [];
  function y(I, B, x) {
    !v && B < o && x > a && e.substring(B, x) !== I && k.push({
      offset: B,
      length: x - B,
      content: I
    });
  }
  let b = S();
  if (b !== 17) {
    const I = f.getTokenOffset() + i,
      B = yA(m, r);
    y(B, i, I);
  }
  for (; b !== 17;) {
    let I = f.getTokenOffset() + f.getTokenLength() + i,
      B = S(),
      x = "";
    for (; !d && (B === 12 || B === 13);) {
      const G = f.getTokenOffset() + i;
      y(" ", I, G), I = f.getTokenOffset() + f.getTokenLength() + i, x = B === 12 ? T() : "", B = S();
    }
    if (B === 2) b !== 1 && (u--, x = T());else if (B === 4) b !== 3 && (u--, x = T());else {
      switch (b) {
        case 3:
        case 1:
          u++, x = T();
          break;
        case 5:
        case 12:
          x = T();
          break;
        case 13:
          d ? x = T() : x = " ";
          break;
        case 6:
          x = " ";
          break;
        case 10:
          if (B === 6) {
            x = "";
            break;
          }
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          B === 12 || B === 13 ? x = " " : B !== 5 && B !== 17 && (v = !0);
          break;
        case 16:
          v = !0;
          break;
      }
      d && (B === 12 || B === 13) && (x = T());
    }
    const X = f.getTokenOffset() + i;
    y(x, I, X), b = B;
  }
  return k;
}
function yA(e, t) {
  let n = "";
  for (let r = 0; r < t; r++) n += e;
  return n;
}
function y$e(e, t) {
  let n = 0,
    r = 0;
  const s = t.tabSize || 4;
  for (; n < e.length;) {
    const i = e.charAt(n);
    if (i === " ") r++;else if (i === "	") r += s;else break;
    n++;
  }
  return Math.floor(r / s);
}
function w$e(e, t) {
  for (let n = 0; n < t.length; n++) {
    const r = t.charAt(n);
    if (r === "\r") return n + 1 < t.length && t.charAt(n + 1) === `
` ? `\r
` : "\r";
    if (r === `
`) return `
`;
  }
  return e && e.eol || `
`;
}
function SS(e, t) {
  return `\r
`.indexOf(e.charAt(t)) !== -1;
}
var E$e = g({
  "jsonFormatter.js"() {
    "use strict";

    p(), ei();
  }
});
function b$e(e, t, n, r, s) {
  const i = t.slice(),
    o = kFe(e, []);
  let l, d;
  for (; i.length > 0 && (d = i.pop(), l = a5(o, i), l === void 0 && n !== void 0);) typeof d == "string" ? n = {
    [d]: n
  } : n = [n];
  if (l) {
    if (l.type === "object" && typeof d == "string" && Array.isArray(l.children)) {
      const u = a5(l, [d]);
      if (u !== void 0) {
        if (n === void 0) {
          if (!u.parent) throw new Error("Malformed AST");
          const m = l.children.indexOf(u.parent);
          let f,
            v = u.parent.offset + u.parent.length;
          if (m > 0) {
            const T = l.children[m - 1];
            f = T.offset + T.length;
          } else f = l.offset + 1, l.children.length > 1 && (v = l.children[1].offset);
          return Gd(e, {
            offset: f,
            length: v - f,
            content: ""
          }, r);
        } else return Gd(e, {
          offset: u.offset,
          length: u.length,
          content: JSON.stringify(n)
        }, r);
      } else {
        if (n === void 0) return [];
        const m = `${JSON.stringify(d)}: ${JSON.stringify(n)}`,
          f = s ? s(l.children.map(T => T.children[0].value)) : l.children.length;
        let v;
        if (f > 0) {
          const T = l.children[f - 1];
          v = {
            offset: T.offset + T.length,
            length: 0,
            content: "," + m
          };
        } else l.children.length === 0 ? v = {
          offset: l.offset + 1,
          length: 0,
          content: m
        } : v = {
          offset: l.offset + 1,
          length: 0,
          content: m + ","
        };
        return Gd(e, v, r);
      }
    } else if (l.type === "array" && typeof d == "number" && Array.isArray(l.children)) {
      if (n !== void 0) {
        const u = `${JSON.stringify(n)}`;
        let m;
        if (l.children.length === 0 || d === 0) m = {
          offset: l.offset + 1,
          length: 0,
          content: l.children.length === 0 ? u : u + ","
        };else {
          const f = d === -1 || d > l.children.length ? l.children.length : d,
            v = l.children[f - 1];
          m = {
            offset: v.offset + v.length,
            length: 0,
            content: "," + u
          };
        }
        return Gd(e, m, r);
      } else {
        const u = d,
          m = l.children[u];
        let f;
        if (l.children.length === 1) f = {
          offset: l.offset + 1,
          length: l.length - 2,
          content: ""
        };else if (l.children.length - 1 === u) {
          const v = l.children[u - 1],
            T = v.offset + v.length,
            S = l.offset + l.length;
          f = {
            offset: T,
            length: S - 2 - T,
            content: ""
          };
        } else f = {
          offset: m.offset,
          length: l.children[u + 1].offset - m.offset,
          content: ""
        };
        return Gd(e, f, r);
      }
    } else throw new Error(`Can not add ${typeof d != "number" ? "index" : "property"} to parent of type ${l.type}`);
  } else return n === void 0 ? [] : Gd(e, {
    offset: o ? o.offset : 0,
    length: o ? o.length : 0,
    content: JSON.stringify(n)
  }, r);
}
function Gd(e, t, n) {
  let r = wA(e, t),
    s = t.offset,
    i = t.offset + t.content.length;
  if (t.length === 0 || t.content.length === 0) {
    for (; s > 0 && !SS(r, s - 1);) s--;
    for (; i < r.length && !SS(r, i);) i++;
  }
  const a = S$e(r, {
    offset: s,
    length: i - s
  }, n);
  for (let l = a.length - 1; l >= 0; l--) {
    const d = a[l];
    r = wA(r, d), s = Math.min(s, d.offset), i = Math.max(i, d.offset + d.length), i += d.content.length - d.length;
  }
  const o = e.length - (r.length - i) - s;
  return [{
    offset: s,
    length: o,
    content: r.substring(s, i)
  }];
}
function wA(e, t) {
  return e.substring(0, t.offset) + t.content + e.substring(t.offset + t.length);
}
function R$e(e, t) {
  const n = t.slice(0).sort((s, i) => {
    const a = s.offset - i.offset;
    return a === 0 ? s.length - i.length : a;
  });
  let r = e.length;
  for (let s = n.length - 1; s >= 0; s--) {
    const i = n[s];
    if (i.offset + i.length <= r) e = wA(e, i);else throw new Error("Overlapping edit");
    r = i.offset;
  }
  return e;
}
var GG = g({
  "jsonEdit.js"() {
    "use strict";

    p(), ei(), E$e();
  }
});
function Fc(e) {
  return e.scheme === $.vscodeRemote ? e.authority : void 0;
}
function C$e(e) {
  if (!e) return;
  const t = e.indexOf("+");
  return t < 0 ? e : e.substr(0, t);
}
var mh = g({
  "remoteHosts.js"() {
    "use strict";

    p(), $e();
  }
});
function yS(e) {
  return e.hasOwnProperty("workspace");
}
function wS(e) {
  return e.hasOwnProperty("folderUri");
}
function I$e(e) {
  return e.hasOwnProperty("fileUri");
}
function A$e(e) {
  return VG(e) || $G(e);
}
function VG(e) {
  const t = e;
  return typeof t?.path == "string" && (!t.name || typeof t.name == "string");
}
function $G(e) {
  const t = e;
  return typeof t?.uri == "string" && (!t.name || typeof t.name == "string");
}
function M$e(e, t, n, r, s) {
  if (e.scheme !== r.scheme) return {
    name: n,
    uri: e.toString(!0)
  };
  let i = t ? void 0 : s.relativePath(r, e);
  if (i !== void 0) i.length === 0 ? i = "." : ee && (i = jG(i));else if (e.scheme === $.file) i = e.fsPath, ee && (i = jG(i));else if (s.isEqualAuthority(e.authority, r.authority)) i = e.path;else return {
    name: n,
    uri: e.toString(!0)
  };
  return {
    name: n,
    path: i
  };
}
function jG(e) {
  return e = I0(e), l6e(e) || (e = Ql(e)), e;
}
function P$e(e, t, n) {
  const r = [],
    s = new Set(),
    i = n.dirname(t);
  for (const a of e) {
    let o;
    if (VG(a)) a.path && (o = n.resolvePath(i, a.path));else if ($G(a)) try {
      o = F.parse(a.uri), o.path[0] !== Ue.sep && (o = o.with({
        path: Ue.sep + o.path
      }));
    } catch (l) {
      console.warn(l);
    }
    if (o) {
      const l = n.getComparisonKey(o);
      if (!s.has(l)) {
        s.add(l);
        const d = a.name || n.basenameOrAuthority(o);
        r.push(new hW({
          uri: o,
          name: d,
          index: r.length
        }, a));
      }
    }
  }
  return r;
}
function N$e(e) {
  return e.workspace && typeof e.workspace == "object" && typeof e.workspace.id == "string" && typeof e.workspace.configPath == "string";
}
function D$e(e) {
  return typeof e.folderUri == "string";
}
function O$e(e) {
  return typeof e.fileUri == "string";
}
function L$e(e, t) {
  const n = {
    workspaces: [],
    files: []
  };
  if (e) {
    const r = function (i, a) {
        for (let o = 0; o < i.length; o++) try {
          a(i[o], o);
        } catch (l) {
          t.warn(`Error restoring recent entry ${JSON.stringify(i[o])}: ${l.toString()}. Skip entry.`);
        }
      },
      s = e;
    Array.isArray(s.entries) && r(s.entries, i => {
      const a = i.label,
        o = i.remoteAuthority;
      N$e(i) ? n.workspaces.push({
        label: a,
        remoteAuthority: o,
        workspace: {
          id: i.workspace.id,
          configPath: F.parse(i.workspace.configPath)
        }
      }) : D$e(i) ? n.workspaces.push({
        label: a,
        remoteAuthority: o,
        folderUri: F.parse(i.folderUri)
      }) : O$e(i) && n.files.push({
        label: a,
        remoteAuthority: o,
        fileUri: F.parse(i.fileUri)
      });
    });
  }
  return n;
}
function U$e(e) {
  const t = {
      entries: []
    },
    n = (r, s) => r && r !== s.fsPath && r !== s.path;
  for (const r of e.workspaces) wS(r) ? t.entries.push({
    folderUri: r.folderUri.toString(),
    label: n(r.label, r.folderUri) ? r.label : void 0,
    remoteAuthority: r.remoteAuthority
  }) : t.entries.push({
    workspace: {
      id: r.workspace.id,
      configPath: r.workspace.configPath.toString()
    },
    label: n(r.label, r.workspace.configPath) ? r.label : void 0,
    remoteAuthority: r.remoteAuthority
  });
  for (const r of e.files) t.entries.push({
    fileUri: r.fileUri.toString(),
    label: n(r.label, r.fileUri) ? r.label : void 0,
    remoteAuthority: r.remoteAuthority
  });
  return t;
}
var EA,
  ES = g({
    "workspaces.js"() {
      "use strict";

      p(), Er(), ei(), GG(), Ta(), $e(), be(), oe(), Ft(), Se(), ne(), mh(), Cn(), EA = Q("workspacesService");
    }
  });
import * as bA from "fs";
import x$e from "electron";