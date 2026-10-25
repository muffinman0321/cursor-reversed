function UTe(e, t = q) {
  const n = t ? !!e.meta : !!e.control,
    r = !!e.shift,
    s = !!e.alt,
    i = e.key.toLowerCase();
  let a;
  if (n && !r && !s) switch (i) {
    case "r":
      a = "reload-page";
      break;
    case "l":
      a = "focus-url-bar";
      break;
    case "t":
      a = "new-browser-tab";
      break;
    case "i":
      a = "focus-composer";
      break;
    case "=":
    case "+":
      a = "zoom-in";
      break;
    case "-":
      a = "zoom-out";
      break;
    case "0":
      a = "zoom-reset";
      break;
    case "z":
      a = "undo";
      break;
    case "a":
      a = "select-all";
      break;
    case "[":
      a = "navigate-back";
      break;
    case "]":
      a = "navigate-forward";
      break;
    case "d":
      a = "toggle-bookmark";
      break;
  } else if (n && r && !s) switch (i) {
    case "r":
      a = "reload-page";
      break;
    case "i":
      a = "open-devtools";
      break;
    case "z":
      a = "redo";
      break;
    case "a":
      a = "open-canvas-tab";
      break;
  } else if (s && !n && !r) switch (i) {
    case "arrowleft":
      a = "navigate-back";
      break;
    case "arrowright":
      a = "navigate-forward";
      break;
  } else if (!n && !r && !s) switch (i) {
    case "f5":
      a = "reload-page";
      break;
    case "f12":
      a = "open-devtools";
      break;
  }
  if (t && e.meta && e.alt && !r) switch (i) {
    case "i":
    case "c":
    case "j":
      a = "open-devtools";
      break;
  }
  return a;
}
var wst = g({
  "browserViewKeyboardShortcuts.js"() {
    "use strict";

    p(), oe();
  }
});
function xTe(e) {
  return e.startsWith(i9) && e.endsWith(WTe);
}
function FTe(e) {
  const t = `${i9}${e}`;
  return xTe(t) ? t : void 0;
}
var i9,
  WTe,
  BTe = g({
    "browserViewPartition.js"() {
      "use strict";

      p(), i9 = "persist:", WTe = "-browser";
    }
  });
function sE(e) {
  try {
    return new URL(e).protocol.replace(":", "").toLowerCase();
  } catch {
    return;
  }
}
function Est(e) {
  return VTe.has(e.toLowerCase());
}
function bst(e) {
  const t = e.toLowerCase();
  return t === $.http || t === $.https;
}
function Rst(e) {
  return $Te.some(t => e === t || e.startsWith(t + "-") || e.startsWith(t + "."));
}
function Cst(e) {
  const t = e.toLowerCase();
  return o9.has(t) || Rst(t);
}
function a9(e, t = "browser-tab") {
  const n = sE(e);
  return n === void 0 || Cst(n) ? "drop" : (t === "external-open" ? bst(n) : Est(n)) ? "navigate" : "confirm-external";
}
function GTe(e, t) {
  const n = a9(e);
  return n === "navigate" ? {
    action: "allow"
  } : n === "confirm-external" && t ? {
    action: "cancel-and-confirm-external"
  } : {
    action: "cancel"
  };
}
var VTe,
  $Te,
  o9,
  c9,
  jTe,
  Ist = g({
    "browserViewUrlSchemes.js"() {
      "use strict";

      p(), $e(), Ja(), VTe = new Set([$.http, $.https, $.data, "blob", "about"]), $Te = ["vscode", "cursor"], o9 = new Set([$.file, $.command, $.vsls, $.webviewPanel, $.internal, $.extension, $.commentsInput, $.codeSetting, $.walkThrough, $.walkThroughSnippet, $.untitled, $.terminal, $.tmp, "javascript", "chrome", "devtools"].map(e => e.toLowerCase())), c9 = typeof Qn.urlProtocol == "string" ? Qn.urlProtocol.toLowerCase() : void 0, c9 && o9.add(c9), jTe = 1;
    }
  }),
  HTe,
  Ast = g({
    "webviewNetworkTracker.js"() {
      "use strict";

      p(), HTe = class {
        constructor() {
          this.requests = new Map(), this.pendingBySession = new Map(), this.setupSessions = new Set();
        }
        setup(e, t) {
          return this.requests.set(t, []), this.setupSessions.has(e) ? !1 : (this.setupSessions.add(e), this.pendingBySession.set(e, new Map()), !0);
        }
        onBeforeRequest(e, t, n, r, s) {
          const i = this.pendingBySession.get(e);
          i && i.set(t, {
            url: n,
            method: r,
            timestamp: Date.now(),
            resourceType: s
          });
        }
        onRequestCompleted(e, t, n, r) {
          const s = this.pendingBySession.get(e);
          if (!s) return;
          const i = s.get(t);
          if (i) {
            if (n !== void 0) {
              const a = this.requests.get(n);
              a && a.push({
                ...i,
                statusCode: r
              });
            }
            s.delete(t);
          }
        }
        onRequestErrored(e, t, n) {
          const r = this.pendingBySession.get(e);
          if (!r) return;
          const s = r.get(t);
          if (s) {
            if (n !== void 0) {
              const i = this.requests.get(n);
              i && i.push({
                ...s,
                statusCode: void 0
              });
            }
            r.delete(t);
          }
        }
        getRequests(e) {
          return this.requests.get(e) ?? [];
        }
        clear(e) {
          this.requests.has(e) && this.requests.set(e, []);
        }
        remove(e) {
          this.requests.delete(e);
        }
      };
    }
  });
import { app as qTe, BrowserWindow as Mst, WebContentsView as Pst, shell as l9, dialog as Nst, session as Dst, webContents as d9 } from "electron";