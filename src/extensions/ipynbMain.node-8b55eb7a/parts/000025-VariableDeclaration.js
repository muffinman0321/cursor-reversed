var x6 = class extends t6.Disposable {
  constructor(S) {
    super(() => {});
    this.context = S;
    this.disposed = !1;
  }
  dispose() {
    this.disposed = !0, super.dispose();
  }
  async deserializeNotebook(S, L) {
    let g5 = "";
    try {
      g5 = new TextDecoder().decode(S);
    } catch {}
    let K = g5 && /\S/.test(g5) ? JSON.parse(g5) : {};
    if (K.__webview_backup) {
      let O3 = K.__webview_backup,
        J3 = this.context.globalStorageUri.with({
          path: this.context.globalStorageUri.path.replace("vscode.ipynb", "ms-toolsai.jupyter")
        }),
        Y3 = `${Pt.fast1a32hex(O3)}.ipynb`,
        R3 = t6.Uri.joinPath(J3, Y3),
        o6 = await t6.workspace.fs.readFile(R3);
      K = o6 ? JSON.parse(o6.toString()) : {}, K.contents && typeof K.contents == "string" && (g5 = K.contents, K = JSON.parse(g5));
    }
    if (K.nbformat && K.nbformat < 4) throw new Error("Only Jupyter notebooks version 4+ are supported");
    let k5 = g5 ? (0, Ot.default)(g5.substring(0, 1e3)).indent : " ",
      u3 = Et(K.metadata);
    (K.cells || []).length === 0 && (K.cells = []), (!K.metadata || !K.metadata.kernelspec && !K.metadata.language_info) && (K.metadata = K.metadata || {}, K.metadata.language_info = K.metadata.language_info || {
      name: u3
    });
    let F5 = St(K, u3);
    return F5.metadata = F5.metadata || {}, F5.metadata.indentAmount = k5, F5;
  }
  async serializeNotebook(S, L) {
    if (this.disposed) return new Uint8Array(0);
    let g5 = h6(S);
    return new TextEncoder().encode(g5);
  }
};
var w6 = class extends x6 {
  constructor(S) {
    super(S);
    this.experimentalSave = e6.workspace.getConfiguration("ipynb").get("experimental.serialization", !1);
    this.tasks = new Map();
    S.subscriptions.push(e6.workspace.onDidChangeConfiguration(L => {
      L.affectsConfiguration("ipynb.experimental.serialization") && (this.experimentalSave = e6.workspace.getConfiguration("ipynb").get("experimental.serialization", !1));
    }));
  }
  dispose() {
    try {
      this.worker?.terminate();
    } catch {}
    super.dispose();
  }
  async serializeNotebook(S, L) {
    return this.disposed ? new Uint8Array(0) : this.experimentalSave ? this.serializeViaWorker(S) : super.serializeNotebook(S, L);
  }
  async startWorker() {
    if (this.disposed) throw new Error("Serializer disposed");
    if (this.worker) return this.worker;
    let {
        Worker: S
      } = await import("node:worker_threads"),
      L = B1(this.context);
    return this.worker = new S(e6.Uri.joinPath(this.context.extensionUri, L, "notebookSerializerWorker.js").fsPath, {}), this.worker.on("exit", g5 => {
      this.disposed || console.error("IPynb Notebook Serializer Worker exited unexpectedly", g5), this.worker = void 0;
    }), this.worker.on("message", g5 => {
      let K = this.tasks.get(g5.id);
      K && (K.complete(g5.data), this.tasks.delete(g5.id));
    }), this.worker.on("error", g5 => {
      this.disposed || console.error("IPynb Notebook Serializer Worker errored unexpectedly", g5);
    }), this.worker;
  }
  async serializeViaWorker(S) {
    let L = await this.startWorker(),
      g5 = b6(),
      K = new C6();
    return this.tasks.set(g5, K), L.postMessage({
      data: S,
      id: g5
    }), K.p;
  }
};
function B1(p) {
  return p.extension.packageJSON.main.indexOf("/dist/") !== -1 ? "dist" : "out";
}
function $1(p) {
  return Nt(p, new w6(p));
}
function q1() {
  return void 0;
}
0 && (module.exports = {
  activate,
  deactivate
});