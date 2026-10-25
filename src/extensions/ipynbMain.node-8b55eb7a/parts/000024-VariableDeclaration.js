var H1 = {};
Gt(H1, {
  activate: () => $1,
  deactivate: () => q1
});
module.exports = Xt(H1);
var W3 = B3(require("vscode"));
var V3 = require("vscode");
var Q3 = {
    major: 4,
    minor: 5
  },
  O6 = "ipynb.cleanInvalidImageAttachment",
  a6 = {
    notebookType: "jupyter-notebook",
    language: "markdown"
  },
  P6 = 1;
var m6 = ["text/plain", "text/markdown", "text/latex", "application/vnd.code.notebook.stderr", "application/vnd.code.notebook.stdout"];
var q3 = new TextDecoder();
function Zt(p, t) {
  let S;
  return p.kind === P6 ? S = n1(p) : p.languageId === "raw" ? S = e1(p) : S = t1(p, t), S;
}
function n6(p) {
  return Array.isArray(p) ? p.map(n6) : p != null && typeof p == "object" && Object.keys(p).length > 0 ? Object.keys(p).sort().reduce((t, S) => (t[S] = n6(p[S]), t), {}) : p;
}
function $3(p) {
  if ("cell" in p) {
    let t = p.cell,
      S = {
        execution_count: null,
        ...(t.metadata ?? {})
      };
    return t.kind === P6 && delete S.execution_count, S;
  } else return {
    ...(p.metadata ?? {})
  };
}
function ht(p) {
  return p.metadata?.vscode?.languageId;
}
function U6(p, t) {
  p.metadata = p.metadata || {}, p.metadata.vscode = {
    languageId: t
  };
}
function p6(p) {
  p.metadata?.vscode && delete p.metadata.vscode;
}
function t1(p, t) {
  let S = JSON.parse(JSON.stringify($3({
    cell: p
  })));
  S.metadata = S.metadata || {}, p.languageId !== t ? U6(S, p.languageId) : p6(S);
  let L = {
    cell_type: "code",
    execution_count: S.execution_count ?? null,
    source: H3(p.value.replace(/\r\n/g, `
`)),
    outputs: (p.outputs || []).map(o1),
    metadata: S.metadata
  };
  return S?.id && (L.id = S.id), L;
}
function e1(p) {
  let t = $3({
      cell: p
    }),
    S = {
      cell_type: "raw",
      source: H3(p.value.replace(/\r\n/g, `
`)),
      metadata: t?.metadata || {}
    };
  return t?.attachments && (S.attachments = t.attachments), t?.id && (S.id = t.id), S;
}
function H3(p) {
  if (Array.isArray(p)) return p;
  let t = p.toString();
  if (t.length > 0) {
    let S = t.split(`
`);
    return S.map((L, g5) => g5 < S.length - 1 ? `${L}
` : L).filter(L => L.length > 0);
  }
  return [];
}
function o1(p) {
  let t = p.metadata,
    S;
  switch (t?.outputType) {
    case "error":
      {
        S = vt(p);
        break;
      }
    case "stream":
      {
        S = pt(p);
        break;
      }
    case "display_data":
      {
        S = {
          output_type: "display_data",
          data: p.items.reduce((g5, K) => (g5[K.mime] = v6(K.mime, K.data), g5), {}),
          metadata: t?.metadata || {}
        };
        break;
      }
    case "execute_result":
      {
        S = {
          output_type: "execute_result",
          data: p.items.reduce((g5, K) => (g5[K.mime] = v6(K.mime, K.data), g5), {}),
          metadata: t?.metadata || {},
          execution_count: typeof t?.executionCount == "number" ? t?.executionCount : null
        };
        break;
      }
    case "update_display_data":
      {
        S = {
          output_type: "update_display_data",
          data: p.items.reduce((g5, K) => (g5[K.mime] = v6(K.mime, K.data), g5), {}),
          metadata: t?.metadata || {}
        };
        break;
      }
    default:
      {
        let g5 = p.items.length === 1 && p.items.every(F5 => F5.mime === "application/vnd.code.notebook.error"),
          K = p.items.every(F5 => F5.mime === "application/vnd.code.notebook.stderr" || F5.mime === "application/vnd.code.notebook.stdout");
        if (g5) return vt(p);
        let k5 = t?.outputType || (K ? "stream" : "display_data"),
          u3;
        k5 === "stream" ? u3 = pt(p) : k5 === "display_data" ? u3 = {
          data: {},
          metadata: {},
          output_type: "display_data"
        } : u3 = {
          output_type: k5
        }, t?.metadata && (u3.metadata = t.metadata), p.items.length > 0 && (u3.data = p.items.reduce((F5, O3) => (F5[O3.mime] = v6(O3.mime, O3.data), F5), {})), S = u3;
        break;
      }
  }
  return S && t && t.transient && (S.transient = t.transient), S;
}
function vt(p) {
  let t = p.items[0];
  if (!t.data) return {
    output_type: "error",
    ename: "",
    evalue: "",
    traceback: []
  };
  let S = p.metadata?.originalError,
    L = JSON.parse(q3.decode(t.data));
  return {
    output_type: "error",
    ename: L.name,
    evalue: L.message,
    traceback: S?.traceback || H3(L.stack || L.message || "")
  };
}
function a1(p) {
  if (p.items.length > 0) return p.items[0].mime === "application/vnd.code.notebook.stderr" ? "stderr" : "stdout";
}
function pt(p) {
  let t = [];
  p.items.filter(L => L.mime === "application/vnd.code.notebook.stderr" || L.mime === "application/vnd.code.notebook.stdout").map(L => q3.decode(L.data)).forEach(L => {
    let g5 = L.split(`
`);
    t.length && g5.length && g5[0].length > 0 && (t[t.length - 1] = `${t[t.length - 1]}${g5.shift()}`);
    for (let K of g5) t.push(K);
  });
  for (let L = 0; L < t.length - 1; L++) t[L] = `${t[L]}
`;
  return t.length && t[t.length - 1].length === 0 && t.pop(), {
    output_type: "stream",
    name: a1(p) || "stdout",
    text: t
  };
}
function v6(p, t) {
  if (!t) return "";
  try {
    if (p === "application/vnd.code.notebook.error") {
      let S = q3.decode(t);
      return JSON.parse(S);
    } else if (p.startsWith("text/") || m6.includes(p)) {
      let S = q3.decode(t);
      return H3(S);
    } else {
      if (p.startsWith("image/") && p !== "image/svg+xml") return typeof Buffer < "u" && typeof Buffer.from == "function" ? Buffer.from(t).toString("base64") : btoa(t.reduce((S, L) => S + String.fromCharCode(L), ""));
      if (p.toLowerCase().includes("json")) {
        let S = q3.decode(t);
        return S.length > 0 ? JSON.parse(S) : S;
      } else return p === "image/svg+xml" ? H3(q3.decode(t)) : q3.decode(t);
    }
  } catch {
    return "";
  }
}
function n1(p) {
  let t = $3({
      cell: p
    }),
    S = {
      cell_type: "markdown",
      source: H3(p.value.replace(/\r\n/g, `
`)),
      metadata: t?.metadata || {}
    };
  return t?.attachments && (S.attachments = t.attachments), t?.id && (S.id = t.id), S;
}
function r1(p) {
  let t = {
    ...p,
    source: H3(p.source)
  };
  return t.cell_type !== "code" ? (delete t.outputs, delete t.execution_count) : t.outputs = t.outputs ? t.outputs.map(u1) : [], t;
}
var i1 = {
    output_type: "stream",
    name: "stdout",
    text: ""
  },
  s1 = {
    output_type: "error",
    ename: "",
    evalue: "",
    traceback: [""]
  },
  c1 = {
    output_type: "display_data",
    data: {},
    metadata: {}
  },
  d1 = {
    output_type: "execute_result",
    name: "",
    execution_count: 0,
    data: {},
    metadata: {}
  },
  l1 = {
    stream: new Set(Object.keys(i1)),
    error: new Set(Object.keys(s1)),
    display_data: new Set(Object.keys(c1)),
    execute_result: new Set(Object.keys(d1))
  };
function u1(p) {
  let t;
  switch (p.output_type) {
    case "stream":
    case "error":
    case "execute_result":
    case "display_data":
      t = l1[p.output_type];
      break;
    default:
      return p;
  }
  let S = {
    ...p
  };
  for (let L of Object.keys(p)) t.has(L) || delete S[L];
  return S;
}
function h6(p) {
  let t = R6(p),
    S = t.metadata?.language_info?.name ?? p.cells.find(g5 => g5.kind === 2)?.languageId;
  t.cells = p.cells.map(g5 => Zt(g5, S)).map(r1);
  let L = p.metadata && "indentAmount" in p.metadata && typeof p.metadata.indentAmount == "string" ? p.metadata.indentAmount : " ";
  return f1(t, L);
}
function f1(p, t) {
  let S = n6(p);
  return JSON.stringify(S, void 0, t) + `
`;
}
function R6(p) {
  let t = p.metadata || {},
    S = {};
  return S.cells = t.cells || [], S.nbformat = t.nbformat || Q3.major, S.nbformat_minor = t.nbformat_minor ?? Q3.minor, S.metadata = t.metadata || {}, S;
}
var gt = require("vscode");
function j6(p) {
  if (!p || typeof p != "object" || p instanceof RegExp) return p;
  let t = Array.isArray(p) ? [] : {};
  return Object.keys(p).forEach(S => {
    p[S] && typeof p[S] == "object" ? t[S] = j6(p[S]) : t[S] = p[S];
  }), t;
}
function r6(p, t) {
  if (p === t) return !0;
  if (p == null || t === null || t === void 0 || typeof p != typeof t || typeof p != "object" || Array.isArray(p) !== Array.isArray(t)) return !1;
  let S, L;
  if (Array.isArray(p)) {
    if (p.length !== t.length) return !1;
    for (S = 0; S < p.length; S++) if (!r6(p[S], t[S])) return !1;
  } else {
    let g5 = [];
    for (L in p) g5.push(L);
    g5.sort();
    let K = [];
    for (L in t) K.push(L);
    if (K.sort(), !r6(g5, K)) return !1;
    for (S = 0; S < g5.length; S++) if (!r6(p[g5[S]], t[g5[S]])) return !1;
  }
  return !0;
}
var g6 = class {
  constructor(t) {
    this.defaultDelay = t, this._timeout = null, this._cancelTimeout = null, this._onSuccess = null, this._task = null;
  }
  dispose() {
    this._doCancelTimeout();
  }
  trigger(t, S = this.defaultDelay) {
    return this._task = t, S >= 0 && this._doCancelTimeout(), this._cancelTimeout || (this._cancelTimeout = new Promise(L => {
      this._onSuccess = L;
    }).then(() => {
      this._cancelTimeout = null, this._onSuccess = null;
      let L = this._task && this._task?.();
      return this._task = null, L;
    })), (S >= 0 || this._timeout === null) && (this._timeout = setTimeout(() => {
      this._timeout = null, this._onSuccess?.(void 0);
    }, S >= 0 ? S : this.defaultDelay)), this._cancelTimeout;
  }
  _doCancelTimeout() {
    this._timeout !== null && (clearTimeout(this._timeout), this._timeout = null);
  }
};
function b6() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto)();
  let p = new Uint8Array(16),
    t = [];
  for (let g5 = 0; g5 < 256; g5++) t.push(g5.toString(16).padStart(2, "0"));
  crypto.getRandomValues(p), p[6] = p[6] & 15 | 64, p[8] = p[8] & 63 | 128;
  let S = 0,
    L = "";
  return L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L += "-", L += t[p[S++]], L += t[p[S++]], L += "-", L += t[p[S++]], L += t[p[S++]], L += "-", L += t[p[S++]], L += t[p[S++]], L += "-", L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L += t[p[S++]], L;
}
var C6 = class {
  get isRejected() {
    return this.outcome?.outcome === 1;
  }
  get isResolved() {
    return this.outcome?.outcome === 0;
  }
  get isSettled() {
    return !!this.outcome;
  }
  get value() {
    return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
  }
  constructor() {
    this.p = new Promise((t, S) => {
      this.completeCallback = t, this.errorCallback = S;
    });
  }
  complete(t) {
    return new Promise(S => {
      this.completeCallback(t), this.outcome = {
        outcome: 0,
        value: t
      }, S();
    });
  }
  error(t) {
    return new Promise(S => {
      this.errorCallback(t), this.outcome = {
        outcome: 1,
        value: t
      }, S();
    });
  }
  cancel() {
    return this.error(new gt.CancellationError());
  }
};
var Ct = () => {},
  i6 = new WeakMap();
function yt(p) {
  V3.workspace.onDidChangeNotebookDocument(_t, void 0, p.subscriptions), V3.workspace.onWillSaveNotebookDocument(v1, void 0, p.subscriptions);
}
var W6, bt;
function m1() {
  if (bt && clearTimeout(bt), !W6) return;
  let p = W6;
  W6 = void 0, _t(p);
}
function kt(p) {
  return p.notebookType === "jupyter-notebook";
}
function v1(p) {
  if (!kt(p.notebook)) return;
  m1();
  let t = i6.get(p.notebook);
  t && p.waitUntil(Promise.all(t));
}
function p1(p, t) {
  let S = i6.get(p);
  S && (S.delete(t), S.size || i6.delete(p));
}
function h1(p, t) {
  let S = i6.get(p) ?? new Set();
  i6.set(p, S);
  let L = new V3.WorkspaceEdit();
  t.forEach(({
    cell: k5,
    metadata: u3
  }) => {
    let F5 = {
      ...k5.metadata,
      ...u3
    };
    !u3.execution_count && F5.execution_count && (F5.execution_count = null), !u3.attachments && F5.attachments && delete F5.attachments, L.set(k5.notebook.uri, [V3.NotebookEdit.updateCellMetadata(k5.index, n6(F5))]);
  });
  let g5 = V3.workspace.applyEdit(L).then(Ct, Ct);
  S.add(g5);
  let K = () => p1(p, g5);
  g5.then(K, K);
}
var y6 = new WeakSet();
function _t(p) {
  if (!kt(p.notebook)) return;
  let t = p.notebook,
    S = R6(p.notebook),
    L = S.metadata?.language_info?.name,
    g5 = [];
  p.cellChanges.forEach(K => {
    if (!L || K.cell.kind !== V3.NotebookCellKind.Code) return;
    let k5 = K.metadata ? $3({
        metadata: K.metadata
      }) : $3({
        cell: K.cell
      }),
      u3 = ht(k5),
      F5 = JSON.parse(JSON.stringify(k5));
    F5.metadata = F5.metadata || {};
    let O3 = !1;
    K.executionSummary?.executionOrder && typeof K.executionSummary.success == "boolean" && k5.execution_count !== K.executionSummary?.executionOrder ? (F5.execution_count = K.executionSummary.executionOrder, O3 = !0) : !K.executionSummary && !K.metadata && K.outputs?.length === 0 && k5.execution_count ? (F5.execution_count = null, O3 = !0, y6.add(K.cell)) : (!K.executionSummary || !K.executionSummary?.executionOrder && !K.executionSummary?.success && !K.executionSummary?.timing) && !K.metadata && !K.outputs && k5.execution_count && y6.has(K.cell) ? (F5.execution_count = null, O3 = !0, y6.delete(K.cell)) : !K.executionSummary?.executionOrder && !K.executionSummary?.success && !K.executionSummary?.timing && !K.metadata && !K.outputs && k5.execution_count && !y6.has(K.cell) && (F5.execution_count = null, O3 = !0), K.document?.languageId && K.document?.languageId !== L && K.document?.languageId !== u3 ? (U6(F5, K.document.languageId), O3 = !0) : K.document?.languageId && K.document.languageId === L && u3 ? (p6(F5), O3 = !0) : K.document?.languageId && K.document.languageId === L && K.document.languageId === u3 && (p6(F5), O3 = !0), O3 && g5.push({
      cell: K.cell,
      metadata: F5
    });
  }), p.contentChanges.forEach(K => {
    K.addedCells.forEach(k5 => {
      let u3 = $3({
        cell: k5
      });
      if (u3.metadata && (!L6(S) || L6(S) && u3?.id)) return;
      let F5 = {
        ...JSON.parse(JSON.stringify(u3 || {}))
      };
      F5.metadata = F5.metadata || {}, L6(S) && !u3?.id && (F5.id = g1(p.notebook)), g5.push({
        cell: k5,
        metadata: F5
      });
    });
  }), g5.length && h1(t, g5);
}
function L6(p) {
  return (p.nbformat || 0) >= 5 || (p.nbformat || 0) === 4 && (p.nbformat_minor || 0) >= 5;
}
function g1(p) {
  for (;;) {
    let t = b6().replace(/-/g, "").substring(0, 8),
      S = !1;
    for (let L = 0; L < p.cellCount; L++) {
      let g5 = p.cellAt(L),
        K = $3({
          cell: g5
        })?.id;
      if (K && K === t) {
        S = !0;
        break;
      }
    }
    if (!S) return t;
  }
}
var K3 = B3(require("vscode"));
var G3 = require("path");
var C1 = new Set(["image/bmp", "image/gif", "image/ico", "image/jpeg", "image/png", "image/tiff", "image/webp"]),
  xt = new Map([[".bmp", "image/bmp"], [".gif", "image/gif"], [".ico", "image/ico"], [".jpe", "image/jpeg"], [".jpeg", "image/jpeg"], [".jpg", "image/jpeg"], [".png", "image/png"], [".tif", "image/tiff"], [".tiff", "image/tiff"], [".webp", "image/webp"]]);
function b1(p) {
  return xt.get((0, G3.extname)(p.fsPath).toLowerCase());
}
var s6 = class p {
  static {
    this.kind = K3.DocumentDropOrPasteEditKind.Empty.append("markdown", "link", "image", "attachment");
  }
  async provideDocumentPasteEdits(t, S, L, g5, K) {
    if (!K3.workspace.getConfiguration("ipynb", t).get("pasteImagesAsAttachments.enabled", !0)) return;
    let u3 = await this.createInsertImageAttachmentEdit(t, L, K);
    if (!u3) return;
    let F5 = new K3.DocumentPasteEdit(u3.insertText, K3.l10n.t("Insert Image as Attachment"), p.kind);
    return F5.yieldTo = [K3.DocumentDropOrPasteEditKind.Text], F5.additionalEdit = u3.additionalEdit, [F5];
  }
  async provideDocumentDropEdits(t, S, L, g5) {
    let K = await this.createInsertImageAttachmentEdit(t, L, g5);
    if (!K) return;
    let k5 = new K3.DocumentDropEdit(K.insertText);
    return k5.yieldTo = [K3.DocumentDropOrPasteEditKind.Text], k5.additionalEdit = K.additionalEdit, k5.title = K3.l10n.t("Insert Image as Attachment"), k5;
  }
  async createInsertImageAttachmentEdit(t, S, L) {
    let g5 = await y1(S, L);
    if (!g5.length || L.isCancellationRequested) return;
    let K = k1(t);
    if (!K) return;
    let k5 = A1(K, g5);
    if (!k5) return;
    let u3 = new K3.WorkspaceEdit(),
      F5 = K3.NotebookEdit.updateCellMetadata(K.index, k5.metadata),
      O3 = K.notebook.uri;
    u3.set(O3, [F5]);
    let P3 = new K3.SnippetString();
    return k5.filenames.forEach((J3, F3) => {
      P3.appendText("!["), P3.appendPlaceholder(`${J3}`), P3.appendText(`](${/\s/.test(J3) ? `<attachment:${J3}>` : `attachment:${J3}`})`), F3 !== k5.filenames.length - 1 && P3.appendText(" ");
    }), {
      insertText: P3,
      additionalEdit: u3
    };
  }
};
async function y1(p, t) {
  let S = At(await Promise.all(Array.from(p, async ([g5, K]) => {
    if (!C1.has(g5)) return;
    let k5 = K.asFile();
    if (!k5) return;
    let u3 = await k5.data();
    return {
      fileName: k5.name,
      mimeType: g5,
      data: u3
    };
  })));
  if (S.length) return S;
  let L = await p.get("text/uri-list")?.asString();
  if (t.isCancellationRequested) return [];
  if (L) {
    let g5 = [];
    for (let k5 of L.split(/\r?\n/g)) try {
      g5.push(K3.Uri.parse(k5));
    } catch {}
    let K = await Promise.all(g5.map(async k5 => {
      let u3 = b1(k5);
      if (!u3) return;
      let F5 = await K3.workspace.fs.readFile(k5);
      return {
        fileName: (0, G3.basename)(k5.fsPath),
        mimeType: u3,
        data: F5
      };
    }));
    return At(K);
  }
  return [];
}
function At(p) {
  return p.filter(t => !!t);
}
function k1(p) {
  for (let t of K3.workspace.notebookDocuments) if (t.uri.path === p.uri.path) {
    for (let S of t.getCells()) if (S.document === p) return S;
  }
}
function _1(p, t = !0, S = !1) {
  let K = S ? "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_" : "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    k5 = "",
    u3 = p.byteLength % 3,
    F5 = 0;
  for (; F5 < p.byteLength - u3; F5 += 3) {
    let O3 = p[F5 + 0],
      P3 = p[F5 + 1],
      J3 = p[F5 + 2];
    k5 += K[O3 >>> 2], k5 += K[(O3 << 4 | P3 >>> 4) & 63], k5 += K[(P3 << 2 | J3 >>> 6) & 63], k5 += K[J3 & 63];
  }
  if (u3 === 1) {
    let O3 = p[F5 + 0];
    k5 += K[O3 >>> 2], k5 += K[O3 << 4 & 63], t && (k5 += "==");
  } else if (u3 === 2) {
    let O3 = p[F5 + 0],
      P3 = p[F5 + 1];
    k5 += K[O3 >>> 2], k5 += K[(O3 << 4 | P3 >>> 4) & 63], k5 += K[P3 << 2 & 63], t && (k5 += "=");
  }
  return k5;
}
function A1(p, t) {
  let S = {
      ...p.metadata
    },
    L = [];
  if (t.length) {
    S.attachments || (S.attachments = {});
    for (let g5 of t) {
      let K = _1(g5.data),
        k5 = (0, G3.extname)(g5.fileName),
        u3 = (0, G3.basename)(g5.fileName, k5),
        F5 = u3 + k5;
      for (let O3 = 2; F5 in S.attachments; O3++) {
        let P3 = Object.entries(S.attachments[F5]);
        if (P3.length) {
          let [J3, F3] = P3[0];
          if (J3 === g5.mimeType && F3 === K) break;
          F5 = u3.concat(`-${O3}`) + k5;
        }
      }
      L.push(F5), S.attachments[F5] = {
        [g5.mimeType]: K
      };
    }
    return {
      metadata: S,
      filenames: L
    };
  }
}
function wt() {
  let p = new s6();
  return K3.Disposable.from(K3.languages.registerDocumentPasteEditProvider(a6, p, {
    providedPasteEditKinds: [s6.kind],
    pasteMimeTypes: ["image/png", "text/uri-list"]
  }), K3.languages.registerDocumentDropEditProvider(a6, p, {
    providedDropEditKinds: [s6.kind],
    dropMimeTypes: [...Object.values(xt), "text/uri-list"]
  }));
}
var U3 = B3(require("vscode"));
var k6 = class {
  constructor() {
    this._attachmentCache = new Map();
    this._delayer = new g6(750);
    this._disposables = [], this._imageDiagnosticCollection = U3.languages.createDiagnosticCollection("Notebook Image Attachment"), this._disposables.push(this._imageDiagnosticCollection), this._disposables.push(U3.commands.registerCommand(O6, async (t, S) => {
      let L = new U3.WorkspaceEdit();
      L.delete(t, S), await U3.workspace.applyEdit(L);
    })), this._disposables.push(U3.languages.registerCodeActionsProvider(a6, this, {
      providedCodeActionKinds: [U3.CodeActionKind.QuickFix]
    })), this._disposables.push(U3.workspace.onDidChangeNotebookDocument(t => {
      for (let S of t.contentChanges) for (let L of S.removedCells) L.document.isClosed && this._imageDiagnosticCollection.delete(L.document.uri);
      this._delayer.trigger(() => {
        t.cellChanges.forEach(S => {
          if (!S.document || S.cell.kind !== U3.NotebookCellKind.Markup) return;
          let L = this.cleanNotebookAttachments({
            notebook: t.notebook,
            cell: S.cell,
            document: S.document
          });
          if (L) {
            let g5 = new U3.WorkspaceEdit();
            g5.set(t.notebook.uri, [L]), U3.workspace.applyEdit(g5);
          }
        });
      });
    })), this._disposables.push(U3.workspace.onWillSaveNotebookDocument(t => {
      if (t.reason === U3.TextDocumentSaveReason.Manual) {
        if (this._delayer.dispose(), t.notebook.getCells().length === 0) return;
        let S = [];
        for (let g5 of t.notebook.getCells()) {
          if (g5.kind !== U3.NotebookCellKind.Markup) continue;
          let K = this.cleanNotebookAttachments({
            notebook: t.notebook,
            cell: g5,
            document: g5.document
          });
          K && S.push(K);
        }
        if (!S.length) return;
        let L = new U3.WorkspaceEdit();
        L.set(t.notebook.uri, S), t.waitUntil(Promise.resolve(L));
      }
    })), this._disposables.push(U3.workspace.onDidCloseNotebookDocument(t => {
      this._attachmentCache.delete(t.uri.toString());
      for (let S of t.getCells()) this._imageDiagnosticCollection.delete(S.document.uri);
    })), this._disposables.push(U3.workspace.onWillRenameFiles(t => {
      let S = /\.ipynb$/;
      for (let L of t.files) S.exec(L.oldUri.toString()) && this._attachmentCache.has(L.oldUri.toString()) && (this._attachmentCache.set(L.newUri.toString(), this._attachmentCache.get(L.oldUri.toString())), this._attachmentCache.delete(L.oldUri.toString()));
    })), this._disposables.push(U3.workspace.onDidOpenTextDocument(t => {
      this.analyzeMissingAttachments(t);
    })), this._disposables.push(U3.workspace.onDidCloseTextDocument(t => {
      this._imageDiagnosticCollection.delete(t.uri);
    })), U3.workspace.textDocuments.forEach(t => {
      this.analyzeMissingAttachments(t);
    });
  }
  provideCodeActions(t, S, L, g5) {
    let K = [];
    for (let k5 of L.diagnostics) switch (k5.code) {
      case "notebook.missing-attachment":
        {
          let u3 = new U3.CodeAction("Remove invalid image attachment reference", U3.CodeActionKind.QuickFix);
          u3.command = {
            command: O6,
            title: "Remove invalid image attachment reference",
            arguments: [t.uri, k5.range]
          }, K.push(u3);
        }
        break;
    }
    return K;
  }
  cleanNotebookAttachments(t) {
    if (t.notebook.isClosed) return;
    let S = t.document,
      L = t.cell,
      g5 = {},
      K = L.document.uri.fragment,
      k5 = t.notebook.uri.toString(),
      u3 = [],
      F5 = this.getAttachmentNames(S);
    if (F5.size === 0 && this.saveAllAttachmentsToCache(L.metadata, k5, K), this.checkMetadataHasAttachmentsField(L.metadata)) for (let [O3, P3] of Object.entries(L.metadata.attachments)) F5.has(O3) ? (F5.get(O3).valid = !0, g5[O3] = P3) : this.saveAttachmentToCache(k5, K, O3, L.metadata);
    for (let [O3, P3] of F5) {
      if (P3.valid) continue;
      let J3 = this._attachmentCache.get(k5)?.get(K)?.get(O3);
      J3 ? (g5[O3] = J3, this._attachmentCache.get(k5)?.get(K)?.delete(O3)) : u3.push({
        name: O3,
        ranges: P3.ranges
      });
    }
    if (this.updateDiagnostics(L.document.uri, u3), L.index > -1 && !r6(g5 || {}, L.metadata.attachments || {})) {
      let O3 = j6(L.metadata);
      return Object.keys(g5).length === 0 ? O3.attachments = void 0 : O3.attachments = g5, U3.NotebookEdit.updateCellMetadata(L.index, O3);
    }
  }
  analyzeMissingAttachments(t) {
    if (t.uri.scheme !== "vscode-notebook-cell") return;
    if (t.isClosed) {
      this._imageDiagnosticCollection.delete(t.uri);
      return;
    }
    let S, L;
    for (let k5 of U3.workspace.notebookDocuments) {
      let u3 = k5.getCells().find(F5 => F5.document === t);
      if (u3) {
        S = k5, L = u3;
        break;
      }
    }
    if (!S || !L) return;
    let g5 = [],
      K = this.getAttachmentNames(t);
    if (this.checkMetadataHasAttachmentsField(L.metadata)) for (let [k5, u3] of K) L.metadata.attachments[k5] || g5.push({
      name: k5,
      ranges: u3.ranges
    });
    this.updateDiagnostics(L.document.uri, g5);
  }
  updateDiagnostics(t, S) {
    let L = [];
    for (let g5 of S) g5.ranges.forEach(K => {
      let k5 = new U3.Diagnostic(K, `The image named: '${g5.name}' is not present in cell metadata.`, U3.DiagnosticSeverity.Warning);
      k5.code = "notebook.missing-attachment", L.push(k5);
    });
    this._imageDiagnosticCollection.set(t, L);
  }
  saveAttachmentToCache(t, S, L, g5) {
    let K = this._attachmentCache.get(t);
    if (K) {
      if (K.has(S)) K.get(S)?.set(L, this.getMetadataAttachment(g5, L));else {
        let k5 = new Map();
        k5.set(L, this.getMetadataAttachment(g5, L)), K.set(S, k5);
      }
    } else {
      let k5 = new Map();
      k5.set(L, this.getMetadataAttachment(g5, L));
      let u3 = new Map();
      u3.set(S, k5), this._attachmentCache.set(t, u3);
    }
  }
  getMetadataAttachment(t, S) {
    return t.attachments[S];
  }
  checkMetadataHasAttachmentsField(t) {
    return !!t.attachments && typeof t.attachments == "object";
  }
  saveAllAttachmentsToCache(t, S, L) {
    let g5 = this._attachmentCache.get(S) ?? new Map();
    this._attachmentCache.set(S, g5);
    let K = g5.get(L) ?? new Map();
    if (g5.set(L, K), t.attachments && typeof t.attachments == "object") for (let [k5, u3] of Object.entries(t.attachments)) K.set(k5, u3);
  }
  getAttachmentNames(t) {
    let S = t.getText(),
      L = new Map(),
      g5 = /!\[.*?\]\(<?attachment:(?<filename>.*?)>?\)/gm,
      K;
    for (; K = g5.exec(S);) if (K.groups?.filename) {
      let k5 = K.index,
        u3 = K[0].length,
        F5 = t.positionAt(k5),
        O3 = t.positionAt(k5 + u3),
        P3 = new U3.Range(F5, O3),
        J3 = L.get(K.groups.filename) ?? {
          valid: !1,
          ranges: []
        };
      L.set(K.groups.filename, J3), J3.ranges.push(P3);
    }
    return L;
  }
  dispose() {
    this._disposables.forEach(t => t.dispose()), this._delayer.dispose();
  }
};
function Nt(p, t) {
  yt(p);
  let S = {
    transientOutputs: !1,
    transientDocumentMetadata: {
      cells: !0,
      indentAmount: !0
    },
    transientCellMetadata: {
      breakpointMargin: !0,
      id: !1,
      metadata: !1,
      attachments: !1
    },
    cellContentMetadata: {
      attachments: !0
    }
  };
  p.subscriptions.push(W3.workspace.registerNotebookSerializer("jupyter-notebook", t, S));
  let L = {
    transientOutputs: !1,
    transientCellMetadata: {
      breakpointMargin: !0,
      id: !1,
      metadata: !1,
      attachments: !1
    },
    cellContentMetadata: {
      attachments: !0
    }
  };
  if (p.subscriptions.push(W3.workspace.registerNotebookSerializer("interactive", t, L)), W3.languages.registerCodeLensProvider({
    pattern: "**/*.ipynb"
  }, {
    provideCodeLenses: K => K.uri.scheme === "vscode-notebook-cell" || K.uri.scheme === "vscode-notebook-cell-metadata" || K.uri.scheme === "vscode-notebook-cell-output" ? [] : [new W3.CodeLens(new W3.Range(0, 0, 0, 0), {
      title: "Open in Notebook Editor",
      command: "ipynb.openIpynbInNotebookEditor",
      arguments: [K.uri]
    })]
  }), p.subscriptions.push(W3.commands.registerCommand("ipynb.newUntitledIpynb", async () => {
    let K = "python",
      k5 = new W3.NotebookCellData(W3.NotebookCellKind.Code, "", K),
      u3 = new W3.NotebookData([k5]);
    u3.metadata = {
      cells: [],
      metadata: {},
      nbformat: Q3.major,
      nbformat_minor: Q3.minor
    };
    let F5 = await W3.workspace.openNotebookDocument("jupyter-notebook", u3);
    await W3.window.showNotebookDocument(F5);
  })), p.subscriptions.push(W3.commands.registerCommand("ipynb.openIpynbInNotebookEditor", async K => {
    W3.window.activeTextEditor?.document.uri.toString() === K.toString() && (await W3.commands.executeCommand("workbench.action.closeActiveEditor"));
    let k5 = await W3.workspace.openNotebookDocument(K);
    await W3.window.showNotebookDocument(k5);
  })), p.subscriptions.push(wt()), W3.workspace.getConfiguration("ipynb").get("pasteImagesAsAttachments.enabled", !1)) {
    let K = new k6();
    p.subscriptions.push(K);
  }
  return {
    get dropCustomMetadata() {
      return !0;
    },
    exportNotebook: K => Promise.resolve(h6(K)),
    setNotebookMetadata: async (K, k5) => {
      let u3 = W3.workspace.notebookDocuments.find(O3 => O3.uri.toString() === K.toString());
      if (!u3) return !1;
      let F5 = new W3.WorkspaceEdit();
      return F5.set(K, [W3.NotebookEdit.updateNotebookMetadata({
        ...u3.metadata,
        metadata: {
          ...(u3.metadata.metadata ?? {}),
          ...k5
        }
      })]), W3.workspace.applyEdit(F5);
    }
  };
}
var e6 = B3(require("vscode"));
var Ot = B3(It()),
  t6 = B3(require("vscode"));
var L3 = require("vscode");
var E1 = new Map([["c#", "csharp"], ["f#", "fsharp"], ["q#", "qsharp"], ["c++11", "c++"], ["c++12", "c++"], ["c++14", "c++"]]);
function Et(p) {
  let t = p?.language_info?.name || p?.kernelspec?.language,
    S = L3.extensions.getExtension("ms-python.python") ? "python" : L3.extensions.getExtension("ms-dotnettools.dotnet-interactive-vscode") ? "csharp" : "python";
  return S1(t || S);
}
function S1(p) {
  return p = p.toLowerCase(), p.length === 2 && p.endsWith("#") ? `${p.substring(0, 1)}sharp` : E1.get(p) || p;
}
var M1 = ["application/vnd.*", "application/vdom.*", "application/geo+json", "application/x-nteract-model-debug+json", "text/html", "application/javascript", "image/gif", "text/latex", "text/markdown", "image/png", "image/svg+xml", "image/jpeg", "application/json", "text/plain"];
function O1(p) {
  if (p.mime.startsWith("application/vnd.")) try {
    return p.data.byteLength === 0 || Buffer.from(p.data).toString().length === 0;
  } catch {}
  return !1;
}
function P1(p, t) {
  return p.endsWith(".*") && (p = p.substr(0, p.indexOf(".*"))), t.startsWith(p);
}
function U1(p) {
  return p.map(t => {
    let S = M1.findIndex(L => P1(L, t.mime));
    return O1(t) && (S = -1), S = S === -1 ? 100 : S, {
      item: t,
      index: S
    };
  }).sort((t, S) => t.index - S.index).map(t => t.item);
}
function X3(p, t) {
  let S = /(^[\t\f\v\r ]+|[\t\f\v\r ]+$)/g;
  if (Array.isArray(p)) {
    let L = "";
    for (let g5 = 0; g5 < p.length; g5 += 1) {
      let K = p[g5];
      g5 < p.length - 1 && !K.endsWith(`
`) ? L = L.concat(`${K}
`) : L = L.concat(K);
    }
    return t ? L.replace(S, "") : L;
  }
  return t ? p.toString().replace(S, "") : p.toString();
}
function R1(p, t) {
  if (!t) return L3.NotebookCellOutputItem.text("", p);
  try {
    if ((p.startsWith("text/") || m6.includes(p)) && (Array.isArray(t) || typeof t == "string")) {
      let S = Array.isArray(t) ? X3(t) : t;
      return L3.NotebookCellOutputItem.text(S, p);
    } else if (p.startsWith("image/") && typeof t == "string" && p !== "image/svg+xml") {
      if (typeof Buffer < "u" && typeof Buffer.from == "function") return new L3.NotebookCellOutputItem(Buffer.from(t, "base64"), p);
      {
        let S = Uint8Array.from(atob(t), L => L.charCodeAt(0));
        return new L3.NotebookCellOutputItem(S, p);
      }
    } else return typeof t == "object" && t !== null && !Array.isArray(t) ? L3.NotebookCellOutputItem.text(JSON.stringify(t), p) : p === "application/json" ? L3.NotebookCellOutputItem.json(t, p) : (t = Array.isArray(t) ? X3(t) : t, L3.NotebookCellOutputItem.text(t, p));
  } catch (S) {
    return L3.NotebookCellOutputItem.error(S);
  }
}
function J6(p) {
  let t = {};
  return p.cell_type === "code" && (typeof p.execution_count == "number" ? t.execution_count = p.execution_count : t.execution_count = null), p.metadata && (t.metadata = JSON.parse(JSON.stringify(p.metadata))), "id" in p && typeof p.id == "string" && (t.id = p.id), p.attachments && (t.attachments = JSON.parse(JSON.stringify(p.attachments))), t;
}
function K6(p) {
  let t = {
    outputType: p.output_type
  };
  switch (p.transient && (t.transient = p.transient), p.output_type) {
    case "display_data":
    case "execute_result":
    case "update_display_data":
      {
        t.executionCount = p.execution_count, t.metadata = p.metadata ? JSON.parse(JSON.stringify(p.metadata)) : {};
        break;
      }
    default:
      break;
  }
  return t;
}
function _6(p) {
  let t = K6(p),
    S = [];
  if (p.data) for (let L in p.data) S.push(R1(L, p.data[L]));
  return new L3.NotebookCellOutput(U1(S), t);
}
function j1(p) {
  return p = p || {
    output_type: "error",
    ename: "",
    evalue: "",
    traceback: []
  }, new L3.NotebookCellOutput([L3.NotebookCellOutputItem.error({
    name: p?.ename || "",
    message: p?.evalue || "",
    stack: (p?.traceback || []).join(`
`)
  })], {
    ...K6(p),
    originalError: p
  });
}
function W1(p) {
  let t = X3(p.text),
    S = p.name === "stderr" ? L3.NotebookCellOutputItem.stderr(t) : L3.NotebookCellOutputItem.stdout(t);
  return new L3.NotebookCellOutput([S], K6(p));
}
var Z3 = new Map();
Z3.set("display_data", _6);
Z3.set("execute_result", _6);
Z3.set("update_display_data", _6);
Z3.set("error", j1);
Z3.set("stream", W1);
function L1(p) {
  let t = Z3.get(p.output_type),
    S;
  return t ? S = t(p) : S = _6(p), S;
}
function J1(p) {
  let t = new L3.NotebookCellData(L3.NotebookCellKind.Code, X3(p.source), "raw");
  return t.outputs = [], t.metadata = J6(p), t;
}
function K1(p) {
  let t = new L3.NotebookCellData(L3.NotebookCellKind.Markup, X3(p.source), "markdown");
  return t.outputs = [], t.metadata = J6(p), t;
}
function z1(p, t) {
  let L = (Array.isArray(p.outputs) ? p.outputs : []).map(L1),
    g5 = typeof p.execution_count == "number" && p.execution_count > 0,
    K = X3(p.source),
    k5 = g5 ? {
      executionOrder: p.execution_count
    } : {},
    u3 = p.metadata?.vscode,
    F5 = u3 && u3.languageId && typeof u3.languageId == "string" ? u3.languageId : t,
    O3 = new L3.NotebookCellData(L3.NotebookCellKind.Code, K, F5);
  return O3.outputs = L, O3.metadata = J6(p), O3.executionSummary = k5, O3;
}
function F1(p, t) {
  switch (t.cell_type) {
    case "raw":
      return J1(t);
    case "markdown":
      return K1(t);
    case "code":
      return z1(t, p);
  }
}
function St(p, t) {
  let S = {
    ...p,
    cells: []
  };
  if (!Array.isArray(p.cells)) throw new Error("Notebook content is missing cells");
  let L = p.cells.map(K => F1(t, K)).filter(K => !!K),
    g5 = new L3.NotebookData(L);
  return g5.metadata = S, g5;
}
var Pt = B3(Mt());