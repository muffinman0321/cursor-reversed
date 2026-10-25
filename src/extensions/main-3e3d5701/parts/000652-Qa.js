function Qa(e, t) {
      if (Ya) return;
      Ya = !0;
      const r = function () {
        const e = function () {
          const e = process.env.PATH;
          if (!e) return;
          const t = "win32" === process.platform ? ["node.exe", "node.cmd"] : ["node"];
          for (const r of e.split(v.delimiter)) if (r) for (const e of t) {
            const t = v.join(r, e);
            try {
              if (Kt.existsSync(t)) return t;
            } catch {}
          }
          return;
        }();
        if (!e) return "absent";
        const t = function (e) {
          try {
            const t = (0, w.execFileSync)(e, ["--version"], {
                cwd: he.tmpdir(),
                encoding: "utf8",
                timeout: 2e3,
                stdio: ["ignore", "pipe", "ignore"]
              }).trim(),
              r = /^v?(\d+)\./.exec(t);
            return r ? Number.parseInt(r[1], 10) : void 0;
          } catch {
            return;
          }
        }(e);
        return void 0 === t ? "unusable" : t >= 18 ? "satisfies" : "unusable";
      }();
      if ("satisfies" === r) return;
      if (!e) return;
      const n = v.dirname(e),
        s = process.env.PATH ?? "";
      if ("absent" === r) {
        if (s.split(v.delimiter).includes(n)) return;
        return process.env.PATH = s ? `${s}${v.delimiter}${n}` : n, void Ga.info(t, "Appended bundled node to PATH for esbuild-wasm (no node found on PATH)");
      }
      const o = s.split(v.delimiter).filter(e => e && e !== n);
      process.env.PATH = [n, ...o].join(v.delimiter), Ga.info(t, "Prepended bundled node to PATH for esbuild-wasm (resolved node is too old or unusable from an arbitrary directory)", {
        requiredMajor: 18
      });
    }
    const Xa = "canvas-runtime.esm.js",
      Za = `/runtime/${Xa}`,
      ec = 1048576,
      tc = 5e6,
      rc = 2e7;
    function nc(e, t, r) {
      return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Canvas</title>\n  <style>*{margin:0;padding:0;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:rgba(121,121,121,0.4) transparent}${$a()}::-webkit-scrollbar{width:8px;height:8px;background:transparent}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(121,121,121,0.4);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:rgba(121,121,121,0.7)}::-webkit-scrollbar-corner{background:transparent}</style>\n</head>\n<body>\n  <div id="root"></div>\n  ${function (e, t) {
        const r = t ? `?token=${t}` : "";
        return `\n<script>\n(function() {\n  var canvasId = ${JSON.stringify(e)};\n  var tokenParam = ${JSON.stringify(r)};\n  var isPreview = false;\n  try {\n    isPreview = new URLSearchParams(window.location.search).has('preview');\n  } catch (_) {}\n  var isReloading = false;\n  var isDisposed = false;\n  var ws = null;\n\n  // Preview-mode iframes auto-mount in chat without a user gesture, so we\n  // close the canvas-action API surface by not exposing canvasId / tokenParam\n  // on window.__cursorCanvas. dispatchCanvasAction() in canvas-components\n  // early-returns when canvasId is missing, neutering the SDK end-to-end.\n  // The closure-local canvasId / tokenParam stay available to the runtime's\n  // own WebSocket connection (read-only: only forwards reload events).\n  window.__cursorCanvas = {\n    canvasId: isPreview ? undefined : canvasId,\n    tokenParam: isPreview ? '' : tokenParam,\n    state: new Map(),\n    data: new Map(),\n    reportError: function(message) {\n      if (isPreview) return;\n      fetch('/canvas/' + canvasId + '/report-error' + tokenParam, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ message: String(message) })\n      }).catch(function() {});\n    }\n  };\n\n  function connectHostState() {\n    if (isDisposed || ws) return;\n    var loc = window.location;\n    var proto = loc.protocol === 'https:' ? 'wss:' : 'ws:';\n    ws = new WebSocket(proto + '//' + loc.host + '/canvas/' + canvasId + '/ws' + tokenParam);\n    ws.onmessage = function(e) {\n      try {\n        var msg = JSON.parse(e.data);\n        if (msg.type === 'reload') { triggerReload(); return; }\n        if (msg.type === 'state') {\n          window.__cursorCanvas.state.set(msg.channel, msg.payload);\n          document.dispatchEvent(\n            new CustomEvent('cursor-canvas-state-change', { detail: { channel: msg.channel } })\n          );\n          return;\n        }\n        // Preview iframes are read-only; canvas-data round-trips through a\n        // missing canvasId, so drop rather than partially apply.\n        if (isPreview) return;\n        if (msg.type === 'canvas-data') {\n          if (msg.value === undefined) {\n            window.__cursorCanvas.data.delete(msg.key);\n          } else {\n            window.__cursorCanvas.data.set(msg.key, msg.value);\n          }\n          document.dispatchEvent(\n            new CustomEvent('cursor-canvas-data-change', { detail: { key: msg.key } })\n          );\n        }\n      } catch (_) {}\n    };\n    ws.onclose = function() {\n      ws = null;\n      if (!isDisposed) setTimeout(connectHostState, 1000);\n    };\n  }\n\n  function disconnectHostState() {\n    if (!ws) return;\n    ws.close();\n    ws = null;\n  }\n\n  function cleanup() {\n    if (isDisposed) return;\n    isDisposed = true;\n    disconnectHostState();\n    window.removeEventListener('beforeunload', cleanup);\n    window.removeEventListener('pagehide', cleanup);\n  }\n\n  function triggerReload() {\n    if (isDisposed || isReloading) return;\n    isReloading = true;\n    window.location.reload();\n  }\n\n  window.addEventListener('beforeunload', cleanup);\n  window.addEventListener('pagehide', cleanup);\n  connectHostState();\n})();\n<\/script>\n`;
      }(e, t)}\n  <script type="module">\n    import { mountCanvas } from "${r}?token=${t}";\n    mountCanvas("/canvas/${e}/app.js?token=${t}");\n  <\/script>\n</body>\n</html>`;
    }
    function sc(e) {
      return Ht.createHash("sha256").update(`canvas:${e}`).digest("hex").slice(0, 12);
    }
    function oc(e) {
      const t = v.dirname(e),
        r = v.basename(e, v.extname(e));
      return v.join(t, `${r}.status.json`);
    }
    function ic(e) {
      const t = v.dirname(e),
        r = v.basename(e, v.extname(e));
      return v.join(t, `${r}.data.json`);
    }
    class ac extends Error {
      constructor() {
        super("Request body too large");
      }
    }
    class cc extends Error {
      constructor() {
        super(`Canvas bundle exceeds the ${tc}-byte compressed size limit.`);
      }
    }
    class lc extends Error {
      constructor() {
        super("Canvas bundle exceeds the 20000000-byte decompressed size limit.");
      }
    }
    function uc(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch {
        throw new Error("Canvas bundle must contain a valid strict v1 JSON payload; legacy ESM is not supported.");
      }
      if (!function (e) {
        if ("object" != typeof e || null === e || Array.isArray(e)) return !1;
        const t = Object.keys(e).sort();
        return 3 === t.length && "runtimeEsm" === t[0] && "userModule" === t[1] && "version" === t[2] && "version" in e && 1 === e.version && "runtimeEsm" in e && "string" == typeof e.runtimeEsm && "userModule" in e && "string" == typeof e.userModule;
      }(t)) throw new Error('Canvas bundle must have exactly { "version": 1, "runtimeEsm": string, "userModule": string }; legacy ESM is not supported.');
      return t;
    }