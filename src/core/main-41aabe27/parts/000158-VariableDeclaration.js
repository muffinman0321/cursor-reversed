var $2,
  bve,
  Jnt = g({
    "webviewProtocolProvider.js"() {
      "use strict";

      p(), j(), $e(), Se(), $2 = class Z5e extends Y {
        constructor() {
          super();
          const t = this.handleWebviewRequest.bind(this);
          Ynt.registerFileProtocol($.vscodeWebview, t);
        }
        handleWebviewRequest(t, n) {
          try {
            const r = F.parse(t.url),
              s = Z5e.validWebviewFilePaths.get(r.path);
            if (typeof s == "string") {
              const i = `vs/workbench/contrib/webview/browser/pre/${s}`,
                a = Yt.asFileUri(i);
              return n({
                path: a.fsPath,
                headers: {
                  ...tp.getHeadersFromQuery(t.url),
                  "Cross-Origin-Resource-Policy": "cross-origin"
                }
              });
            } else return n({
              error: -10
            });
          } catch {}
          return n({
            error: -2
          });
        }
      }, $2.validWebviewFilePaths = new Map([["/index.html", "index.html"], ["/fake.html", "fake.html"], ["/service-worker.js", "service-worker.js"]]), bve = $2;
    }
  });
import { webContents as Xnt } from "electron";