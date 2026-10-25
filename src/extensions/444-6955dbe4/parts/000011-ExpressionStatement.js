n.d(e, {
      CX: () => ne,
      WT: () => b,
      e4: () => Gt,
      TT: () => De,
      Fh: () => be,
      FY: () => Xt,
      $p: () => Yt,
      Xi: () => we,
      sH: () => Qt,
      wV: () => Zt,
      dw: () => te,
      $h: () => Te
    });
    var a = n(77598),
      r = n(51455),
      s = n(98995),
      i = n(76760);
    function o(t) {
      const e = function (t) {
        return t.includes("PillTone") || function (t, e, n) {
          return t.includes(n) && t.includes(e);
        }(t, "tone", "PillProps") ? 'Pill.tone is ignored (pills always render neutral) and has no "danger" member. Use Stat, Callout, Chart, or Table rowTone for semantic color.' : t.includes("CardVariant") ? 'Card.variant is only "default" | "borderless". There is no accent variant — use Callout for emphasis.' : t.includes("TableProps") && (t.includes("does not exist") || t.includes("is not assignable") || t.includes("rowHeaderColumn")) ? "Table has no rowHeaderColumn. Props are headers, rows, columnAlign, rowTone, framed, striped, stickyHeader, emptyMessage, and style." : t.includes("CanvasHostTheme") && (t.includes("'colors'") || t.includes('"colors"')) ? "useHostTheme() has no colors group. Use theme.bg.editor, theme.fill.primary, theme.text.primary, theme.stroke.secondary, or theme.accent.primary." : function (t) {
          return !(!t.includes("ChartSeries") && !t.includes("ChartDataPoint")) && (t.includes("data: string") || t.includes("value: string") || t.includes("string[]") || /Type ['"]string['"] is not assignable to type ['"]number['"]/.test(t));
        }(t) ? "Chart series data and ChartDataPoint.value must be numbers, not strings." : void 0;
      }(t);
      return void 0 === e ? t : `${t} ${e}`;
    }
    const c = "node_modules",
      l = ".node_modules.staging-",
      u = ".node_modules.old-";
    const d = "tsconfig.json",
      h = {
        target: "ES2021",
        module: "ESNext",
        moduleResolution: "bundler",
        jsx: "react-jsx",
        strict: !0,
        noEmit: !0,
        skipLibCheck: !0,
        lib: ["ESNext", "DOM"]
      },
      p = JSON.stringify({
        compilerOptions: h,
        include: ["*.canvas.tsx"]
      }, null, 2);
    JSON.stringify({
      compilerOptions: {
        ...h,
        types: []
      },
      include: ["*.canvas.tsx"]
    }, null, 2);
    async function f(t) {
      const e = await v(t.sdkSourceDir);
      if (void 0 === e) return;
      await async function (t) {
        await (0, r.mkdir)(t, {
          recursive: !0
        });
        if ((await (0, r.lstat)(t)).isSymbolicLink()) throw new Error(`Refusing to bootstrap canvas SDK into symlinked directory: ${t}`);
      }(t.canvasesDir);
      const n = (0, i.join)(t.canvasesDir, c),
        a = (0, i.join)(t.canvasesDir, d),
        s = t.tsconfigContent ?? p,
        o = (await v(n)) === e,
        h = await async function (t, e) {
          try {
            return (await (0, r.readFile)(t, "utf-8")) === e;
          } catch {
            return !1;
          }
        }(a, s);
      return o || (await async function (t, e, n) {
        const a = (0, i.join)(e, c),
          s = `${process.pid}.${++g}`,
          o = (0, i.join)(e, `${l}${s}`),
          d = (0, i.join)(e, `${u}${s}`);
        await (0, r.cp)(t, o, {
          recursive: !0
        });
        try {
          let t = !1;
          try {
            await (0, r.rename)(a, d), t = !0;
          } catch (t) {
            if ("ENOENT" !== t.code) throw t;
          }
          try {
            await (0, r.rename)(o, a);
          } catch (e) {
            t && (await (0, r.rename)(d, a).catch(y));
            for (let t = 0; t < 20; t++) {
              if ((await v(a)) === n) return;
              await new Promise(t => setTimeout(t, 5));
            }
            throw e;
          }
          t && (await (0, r.rm)(d, {
            recursive: !0,
            force: !0
          }).catch(y));
        } finally {
          await (0, r.rm)(o, {
            recursive: !0,
            force: !0
          }).catch(y);
        }
      }(t.sdkSourceDir, t.canvasesDir, e)), h || (await async function (t, e) {
        const n = `${t}.tmp.${process.pid}.${++m}`;
        await (0, r.writeFile)(n, e, "utf-8"), await (0, r.rename)(n, t);
      }(a, s)), {
        canvasesDir: t.canvasesDir,
        tsconfigPath: a
      };
    }
    async function v(t) {
      try {
        return (await (0, r.readFile)((0, i.join)(t, "canvas-sdk-version"), "utf-8")).trim();
      } catch {
        return;
      }
    }
    let m = 0;
    let g = 0;
    function y() {}
    function w(t) {
      return t.replace(/\\/g, "/");
    }
    function b(t) {
      return new S(t);
    }
    class S {
      constructor(t) {
        this.canvasesDir = (0, i.normalize)(t.canvasesDir), this.canvasesDirPrefix = this.canvasesDir.endsWith(i.sep) ? this.canvasesDir : `${this.canvasesDir}${i.sep}`;
        const e = void 0 === t.extraMatchRoot ? [] : "string" == typeof t.extraMatchRoot ? [t.extraMatchRoot] : t.extraMatchRoot;
        this.extraMatchRootPrefixes = e.map(t => {
          const e = (0, i.normalize)(t);
          return e.endsWith(i.sep) ? e : `${e}${i.sep}`;
        }), this.getExtraMatchRoots = t.getExtraMatchRoots, this.tsResolveAnchor = t.tsResolveAnchor;
        const n = function (t) {
          const e = (0, i.join)(t, "cursor"),
            n = (0, i.join)(t, "@types", "react");
          return {
            cursorPackageJson: (0, i.join)(e, "package.json"),
            cursorCanvasIndex: (0, i.join)(e, "canvas", "index.d.ts"),
            reactRoot: n,
            reactIndex: (0, i.join)(n, "index.d.ts"),
            reactJsxRuntime: (0, i.join)(n, "jsx-runtime.d.ts")
          };
        }((0, i.join)(this.canvasesDir, c));
        this.resolutionTable = new Map([["cursor/canvas", n.cursorCanvasIndex], ["react", n.reactIndex], ["react/jsx-runtime", n.reactJsxRuntime], ["react/jsx-dev-runtime", n.reactJsxRuntime]]), this.bootstrapReady = f({
          canvasesDir: this.canvasesDir,
          sdkSourceDir: t.sdkSourceDir
        });
      }
      async getDiagnostics(t) {
        return (await this.getDiagnosticsSnapshot(t))?.diagnostics;
      }
      async getDiagnosticsSnapshot(t) {
        const e = (0, i.normalize)(t);
        if (!e.endsWith(".canvas.tsx") || !this.matchesRoot(e)) return;
        let n;
        try {
          n = await this.bootstrapReady;
        } catch {
          return;
        }
        if (void 0 === n) return;
        const s = this.loadTypeScript();
        if (!s) return;
        const o = await this.getOrInitCompilerSetup(s);
        if (!o) return;
        let c;
        try {
          c = await (0, r.readFile)(e);
        } catch {
          return;
        }
        if (!this.matchesRoot(e)) return;
        const l = c.toString("utf8"),
          u = this.buildProgram(s, o, e, l),
          d = u.getSourceFile(e) ?? u.getSourceFile(w(e));
        if (!d) return;
        return {
          diagnostics: [...u.getSyntacticDiagnostics(d), ...u.getSemanticDiagnostics(d)].map(t => this.mapDiagnostic(s, t, d)),
          sourceSha256: (0, a.createHash)("sha256").update(c).digest("hex")
        };
      }
      matchesRoot(t) {
        if (t.startsWith(this.canvasesDirPrefix)) return !0;
        if (this.extraMatchRootPrefixes.some(e => t.startsWith(e))) return !0;
        let e;
        try {
          e = this.getExtraMatchRoots?.();
        } catch {
          return !1;
        }
        if (void 0 === e) return !1;
        return ("string" == typeof e ? [e] : e).some(e => {
          const n = (0, i.normalize)(e),
            a = n.endsWith(i.sep) ? n : `${n}${i.sep}`;
          return t.startsWith(a);
        });
      }
      loadTypeScript() {
        return this.tsModule || (this.tsModule = function (t) {
          try {
            return (0, s.createRequire)((0, i.join)(t, "package.json"))("typescript");
          } catch {}
          try {
            if ("function" == typeof require) return require("typescript");
          } catch {}
        }(this.tsResolveAnchor)), this.tsModule;
      }
      getOrInitCompilerSetup(t) {
        if (this.compilerSetup) return this.compilerSetup;
        const e = (async () => {
          const e = (0, i.join)(this.canvasesDir, d);
          let n;
          try {
            n = await (0, r.readFile)(e, "utf-8");
          } catch {
            return;
          }
          const a = t.readConfigFile(e, () => n);
          if (a.error) return;
          const s = t.parseJsonConfigFileContent(a.config, t.sys, this.canvasesDir);
          return {
            options: s.options,
            sdkSourceFileCache: new Map(),
            moduleResolutionCache: t.createModuleResolutionCache(this.canvasesDir, t => t, s.options)
          };
        })();
        return this.compilerSetup = e, e.then(t => {
          void 0 === t && this.compilerSetup === e && (this.compilerSetup = void 0);
        }, () => {
          this.compilerSetup === e && (this.compilerSetup = void 0);
        }), e;
      }
      buildProgram(t, e, n, a) {
        const r = t.createCompilerHost(e.options),
          s = r.getSourceFile.bind(r),
          i = e.sdkSourceFileCache,
          o = e.moduleResolutionCache,
          c = this.resolutionTable,
          l = w(n);
        return r.getSourceFile = (e, r, o, c) => {
          if (e === n || w(e) === l) return t.createSourceFile(e, a, r, !0, t.ScriptKind.TSX);
          if (i.has(e)) return i.get(e);
          const u = s(e, r, o, c);
          return i.set(e, u), u;
        }, r.resolveModuleNameLiterals = (e, n, a, s) => e.map(e => {
          const i = c.get(e.text);
          return void 0 !== i ? {
            resolvedModule: {
              resolvedFileName: i,
              extension: t.Extension.Dts,
              isExternalLibraryImport: !0
            }
          } : t.resolveModuleName(e.text, n, s, r, o, a);
        }), t.createProgram({
          rootNames: [n],
          options: e.options,
          host: r
        });
      }
      mapDiagnostic(t, e, n) {
        const a = t.flattenDiagnosticMessageText(e.messageText, "\n"),
          r = void 0 !== e.code ? `TS${e.code}` : void 0;
        let s = {
            line: 0,
            character: 0
          },
          i = {
            line: 0,
            character: 0
          };
        if (void 0 !== e.start) {
          const t = n.getLineAndCharacterOfPosition(e.start);
          s = {
            line: t.line,
            character: t.character
          };
          const a = e.start + (e.length ?? 0),
            r = n.getLineAndCharacterOfPosition(a);
          i = {
            line: r.line,
            character: r.character
          };
        }
        let c = 1;
        switch (e.category) {
          case t.DiagnosticCategory.Error:
            c = 1;
            break;
          case t.DiagnosticCategory.Warning:
            c = 2;
            break;
          case t.DiagnosticCategory.Message:
          case t.DiagnosticCategory.Suggestion:
            c = 3;
        }
        return {
          range: {
            start: s,
            end: i
          },
          severity: c,
          code: r,
          message: o(a)
        };
      }
    }
    var _ = n(31421),
      C = n(73024),
      k = n(37067),
      x = n(48161),
      P = n(38522);
    const D = "cursor-canvas-frame-find",
      T = "cursor-canvas-frame-find-result",
      E = "cursor-canvas-frame-find-request",
      j = "cursor-canvas-find",
      F = "cursor-canvas-find-current";
    const O = "cursor-canvas-frame-close-request",
      R = "cursor-canvas-frame-content-column";
    const W = "--cursor-canvas-content-column",
      $ = "--cursor-canvas-gutter",
      M = "--cursor-canvas-top-inset",
      N = "--cursor-canvas-bottom-inset",
      I = "cursor-canvas-frame-scrolled";
    JSON.stringify('script,style,noscript,template,textarea,input,select,[contenteditable]:not([contenteditable="false"])'), JSON.stringify(j), JSON.stringify(F), JSON.stringify(j), JSON.stringify(F), JSON.stringify(T), JSON.stringify(E);
    const J = String.fromCodePoint(39),
      H = t => `${J}${t}${J}`,
      A = H("none"),
      L = H("unsafe-inline");
    [["default-src", A], ["script-src", L, "blob:"], ["sandbox", "allow-scripts"], ["style-src", L], ["img-src", "data:", "blob:"], ["font-src", "data:"], ["connect-src", A], ["worker-src", A], ["child-src", A], ["frame-src", A], ["object-src", A], ["base-uri", A], ["form-action", A]].map(t => t.join(" ")).join("; "), ["accelerometer", "camera", "geolocation", "gyroscope", "magnetometer", "microphone", "payment", "usb", "clipboard-read", "clipboard-write"].map(t => `${t}=()`).join(", "), String.raw`\u003c`, String.raw`\u003e`, String.raw`\u0026`, String.raw`\u2028`, String.raw`\u2029`;
    const z = '-apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", system-ui, "Ubuntu", "Droid Sans", sans-serif';
    var B = n(37949),
      q = n(33002),
      U = n(47670);
    function G(t) {
      return "number" == typeof t && Number.isInteger(t) && t > 0 ? t : void 0;
    }
    function V(t) {
      if ("object" != typeof t || null === t) return;
      const e = t;
      switch (e.type) {
        case "openAgent":
          return "string" == typeof e.agentId && e.agentId.length > 0 ? {
            type: "openAgent",
            agentId: e.agentId
          } : void 0;
        case "newComposerChat":
          {
            if (void 0 === e.userPrompt) return {
              type: "newComposerChat"
            };
            if ("string" != typeof e.userPrompt) return;
            const t = e.userPrompt.trim();
            return t.length > 0 ? {
              type: "newComposerChat",
              userPrompt: t
            } : {
              type: "newComposerChat"
            };
          }
        case "openFile":
          {
            if ("string" != typeof e.path) return;
            const t = e.path.trim();
            if (0 === t.length) return;
            const n = function (t) {
              if (void 0 === t) return;
              if ("object" != typeof t || null === t) return;
              const e = t,
                n = G(e.startLineNumber);
              if (void 0 === n) return;
              const a = G(e.startColumn),
                r = G(e.endLineNumber),
                s = G(e.endColumn);
              return void 0 !== e.startColumn && void 0 === a || void 0 !== e.endLineNumber && void 0 === r || void 0 !== e.endColumn && void 0 === s ? void 0 : {
                startLineNumber: n,
                ...(void 0 !== a ? {
                  startColumn: a
                } : {}),
                ...(void 0 !== r ? {
                  endLineNumber: r
                } : {}),
                ...(void 0 !== s ? {
                  endColumn: s
                } : {})
              };
            }(e.selection);
            if (void 0 !== e.selection && void 0 === n) return;
            return {
              type: "openFile",
              path: t,
              ...(void 0 !== n ? {
                selection: n
              } : {})
            };
          }
        default:
          return;
      }
    }
    var K = n(76576);
    const X = "canvases",
      Y = ".canvas.bundle.gz";
    function Z(t) {
      return {
        version: 1,
        runtimeEsm: t.runtimeEsm,
        userModule: t.userModule
      };
    }
    function Q(t) {
      const e = t.trimStart();
      if (!e.startsWith("{")) return {
        kind: "legacy-esm",
        source: t
      };
      try {
        const t = JSON.parse(e);
        if (function (t) {
          if (!t || "object" != typeof t) return !1;
          const e = t;
          return 1 === e.version && "string" == typeof e.runtimeEsm && "string" == typeof e.userModule;
        }(t)) return {
          kind: "bundle-v1",
          bundle: t
        };
      } catch {}
      return {
        kind: "legacy-esm",
        source: t
      };
    }
    function tt(t) {
      return t.toLowerCase().endsWith(Y);
    }
    function et(t, e, n = 5e6) {
      return function (t, e) {
        const n = Buffer.byteLength(JSON.stringify(e), "utf-8");
        return t.length + n + 64;
      }(t, e) <= n;
    }
    (0, n(57975).promisify)(P.gzip);
    const nt = {
      level: 9
    };
    function at(t) {
      return Buffer.from(JSON.stringify(t), "utf-8");
    }
    function rt(t) {
      return e = at(t), (0, P.gzipSync)(e, nt);
      var e;
    }
    const st = "--cursor-canvas-viewport-height";
    function it() {
      const t = "calc(100vh - 48px)",
        e = function ({
          viewportHeight: t,
          legacyPreviewViewportHeight: e
        }) {
          return `#root{${st}:${t}}${void 0 === e ? "" : `#root:is([style*="min-height:0"],[style*="min-height: 0"]){${st}:${e}}`}#root>:only-child:is([style^="height:100%;"],[style^="height: 100%;"],[style*=";height:100%;"],[style*="; height: 100%;"]){min-height:var(${st})!important}`;
        }({
          viewportHeight: t,
          legacyPreviewViewportHeight: "100vh"
        });
      return `html,body{min-height:100vh}body{padding:24px 32px}#root{min-height:${t};width:100%;margin:0 auto;overflow-x:auto;position:relative;contain:paint}${e}${function ({
        inlinePadding: t,
        extraRules: e = ""
      } = {}) {
        const n = "calc(100vh - 32px)";
        return `@media (max-width: 479.98px){body{padding:${void 0 === t ? "16px" : `16px ${t}`}}#root{min-height:${n};${st}:${n}}#root{overflow-x:hidden;overflow-x:clip}${e}}`;
      }()}:root{--cursor-canvas-focus-ring-width:1px;--cursor-canvas-focus-ring-offset:2px;--cursor-canvas-focus-ring-radius:4px}*:focus,*:focus-visible{outline:none}*:focus-visible{outline:var(--cursor-canvas-focus-ring-width) solid var(--cursor-canvas-focus-ring-color,currentColor);outline-offset:var(--cursor-canvas-focus-ring-offset)}:where(a[href],[role="link"]):focus-visible{border-radius:var(--cursor-canvas-focus-ring-radius)}`;
    }
    function ot(t) {
      return t.replace(/^\s*import\b[\s\S]*?;\s*$/gm, "");
    }
    const ct = (0, B.h)("canvas-server:http-server");
    let lt;
    async function ut() {
      return lt ??= await Promise.resolve().then(n.t.bind(n, 41503, 19)), lt;
    }
    const dt = /spawn\s+\S+\s+(ENOENT|EACCES|EPERM|ENOEXEC|ENOTDIR)\b/;
    let ht,
      pt = 0,
      ft = !1;
    function vt(t, e) {
      if (ft) return;
      ft = !0;
      const n = function () {
        const t = function () {
          const t = process.env.PATH;
          if (!t) return;
          const e = "win32" === process.platform ? ["node.exe", "node.cmd"] : ["node"];
          for (const n of t.split(i.delimiter)) if (n) for (const t of e) {
            const e = i.join(n, t);
            try {
              if (C.existsSync(e)) return e;
            } catch {}
          }
          return;
        }();
        if (!t) return "absent";
        const e = function (t) {
          try {
            const e = (0, _.execFileSync)(t, ["--version"], {
                cwd: x.tmpdir(),
                encoding: "utf8",
                timeout: 2e3,
                stdio: ["ignore", "pipe", "ignore"]
              }).trim(),
              n = /^v?(\d+)\./.exec(e);
            return n ? Number.parseInt(n[1], 10) : void 0;
          } catch {
            return;
          }
        }(t);
        return void 0 === e ? "unusable" : e >= 18 ? "satisfies" : "unusable";
      }();
      if ("satisfies" === n) return;
      if (!t) return;
      const a = i.dirname(t),
        r = process.env.PATH ?? "";
      if ("absent" === n) {
        if (r.split(i.delimiter).includes(a)) return;
        return process.env.PATH = r ? `${r}${i.delimiter}${a}` : a, void ct.info(e, "Appended bundled node to PATH for esbuild-wasm (no node found on PATH)");
      }
      const s = r.split(i.delimiter).filter(t => t && t !== a);
      process.env.PATH = [a, ...s].join(i.delimiter), ct.info(e, "Prepended bundled node to PATH for esbuild-wasm (resolved node is too old or unusable from an arbitrary directory)", {
        requiredMajor: 18
      });
    }
    const mt = "canvas-runtime.esm.js",
      gt = `/runtime/${mt}`,
      yt = 1048576,
      wt = 5e6,
      bt = 2e7;
    function St(t, e, n) {
      return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Canvas</title>\n  <style>*{margin:0;padding:0;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:rgba(121,121,121,0.4) transparent}${it()}::-webkit-scrollbar{width:8px;height:8px;background:transparent}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(121,121,121,0.4);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:rgba(121,121,121,0.7)}::-webkit-scrollbar-corner{background:transparent}</style>\n</head>\n<body>\n  <div id="root"></div>\n  ${function (t, e) {
        const n = e ? `?token=${e}` : "";
        return `\n<script>\n(function() {\n  var canvasId = ${JSON.stringify(t)};\n  var tokenParam = ${JSON.stringify(n)};\n  var isPreview = false;\n  try {\n    isPreview = new URLSearchParams(window.location.search).has('preview');\n  } catch (_) {}\n  var isReloading = false;\n  var isDisposed = false;\n  var ws = null;\n\n  // Preview-mode iframes auto-mount in chat without a user gesture, so we\n  // close the canvas-action API surface by not exposing canvasId / tokenParam\n  // on window.__cursorCanvas. dispatchCanvasAction() in canvas-components\n  // early-returns when canvasId is missing, neutering the SDK end-to-end.\n  // The closure-local canvasId / tokenParam stay available to the runtime's\n  // own WebSocket connection (read-only: only forwards reload events).\n  window.__cursorCanvas = {\n    canvasId: isPreview ? undefined : canvasId,\n    tokenParam: isPreview ? '' : tokenParam,\n    state: new Map(),\n    data: new Map(),\n    reportError: function(message) {\n      if (isPreview) return;\n      fetch('/canvas/' + canvasId + '/report-error' + tokenParam, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ message: String(message) })\n      }).catch(function() {});\n    }\n  };\n\n  function connectHostState() {\n    if (isDisposed || ws) return;\n    var loc = window.location;\n    var proto = loc.protocol === 'https:' ? 'wss:' : 'ws:';\n    ws = new WebSocket(proto + '//' + loc.host + '/canvas/' + canvasId + '/ws' + tokenParam);\n    ws.onmessage = function(e) {\n      try {\n        var msg = JSON.parse(e.data);\n        if (msg.type === 'reload') { triggerReload(); return; }\n        if (msg.type === 'state') {\n          window.__cursorCanvas.state.set(msg.channel, msg.payload);\n          document.dispatchEvent(\n            new CustomEvent('cursor-canvas-state-change', { detail: { channel: msg.channel } })\n          );\n          return;\n        }\n        // Preview iframes are read-only; canvas-data round-trips through a\n        // missing canvasId, so drop rather than partially apply.\n        if (isPreview) return;\n        if (msg.type === 'canvas-data') {\n          if (msg.value === undefined) {\n            window.__cursorCanvas.data.delete(msg.key);\n          } else {\n            window.__cursorCanvas.data.set(msg.key, msg.value);\n          }\n          document.dispatchEvent(\n            new CustomEvent('cursor-canvas-data-change', { detail: { key: msg.key } })\n          );\n        }\n      } catch (_) {}\n    };\n    ws.onclose = function() {\n      ws = null;\n      if (!isDisposed) setTimeout(connectHostState, 1000);\n    };\n  }\n\n  function disconnectHostState() {\n    if (!ws) return;\n    ws.close();\n    ws = null;\n  }\n\n  function cleanup() {\n    if (isDisposed) return;\n    isDisposed = true;\n    disconnectHostState();\n    window.removeEventListener('beforeunload', cleanup);\n    window.removeEventListener('pagehide', cleanup);\n  }\n\n  function triggerReload() {\n    if (isDisposed || isReloading) return;\n    isReloading = true;\n    window.location.reload();\n  }\n\n  window.addEventListener('beforeunload', cleanup);\n  window.addEventListener('pagehide', cleanup);\n  connectHostState();\n})();\n<\/script>\n`;
      }(t, e)}\n  <script type="module">\n    import { mountCanvas } from "${n}?token=${e}";\n    mountCanvas("/canvas/${t}/app.js?token=${e}");\n  <\/script>\n</body>\n</html>`;
    }
    function _t(t) {
      return a.createHash("sha256").update(`canvas:${t}`).digest("hex").slice(0, 12);
    }
    function Ct(t) {
      const e = i.dirname(t),
        n = i.basename(t, i.extname(t));
      return i.join(e, `${n}.status.json`);
    }
    function kt(t) {
      const e = i.dirname(t),
        n = i.basename(t, i.extname(t));
      return i.join(e, `${n}.data.json`);
    }
    class xt extends Error {
      constructor() {
        super("Request body too large");
      }
    }
    class Pt extends Error {
      constructor() {
        super("Canvas bundle exceeds the 5000000-byte compressed size limit.");
      }
    }
    class Dt extends Error {
      constructor() {
        super("Canvas bundle exceeds the 20000000-byte decompressed size limit.");
      }
    }
    function Tt(t) {
      let e;
      try {
        e = JSON.parse(t);
      } catch {
        throw new Error("Canvas bundle must contain a valid strict v1 JSON payload; legacy ESM is not supported.");
      }
      if (!function (t) {
        if ("object" != typeof t || null === t || Array.isArray(t)) return !1;
        const e = Object.keys(t).sort();
        return 3 === e.length && "runtimeEsm" === e[0] && "userModule" === e[1] && "version" === e[2] && "version" in t && 1 === t.version && "runtimeEsm" in t && "string" == typeof t.runtimeEsm && "userModule" in t && "string" == typeof t.userModule;
      }(e)) throw new Error('Canvas bundle must have exactly { "version": 1, "runtimeEsm": string, "userModule": string }; legacy ESM is not supported.');
      return e;
    }