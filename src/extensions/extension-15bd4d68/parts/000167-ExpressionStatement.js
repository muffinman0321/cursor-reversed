(c => {
  c.Empty = {
    previewScripts: [],
    previewStyles: [],
    previewResourceRoots: [],
    markdownItPlugins: new Map()
  };
  function e(l, d) {
    return {
      previewScripts: [...l.previewScripts, ...d.previewScripts],
      previewStyles: [...l.previewStyles, ...d.previewStyles],
      previewResourceRoots: [...l.previewResourceRoots, ...d.previewResourceRoots],
      markdownItPlugins: new Map([...l.markdownItPlugins.entries(), ...d.markdownItPlugins.entries()])
    };
  }
  c.merge = e;
  function n(l, d) {
    return l.toString() === d.toString();
  }
  function r(l, d) {
    return ci(l.previewScripts, d.previewScripts, n) && ci(l.previewStyles, d.previewStyles, n) && ci(l.previewResourceRoots, d.previewResourceRoots, n) && ci(Array.from(l.markdownItPlugins.keys()), Array.from(d.markdownItPlugins.keys()));
  }
  c.equal = r;
  function i(l) {
    let d = l.packageJSON?.contributes;
    if (!d) return c.Empty;
    let _ = Array.from(s(d, l)),
      u = Array.from(a(d, l)),
      p = _.length || u.length ? [l.extensionUri] : [],
      g = o(d, l);
    return {
      previewScripts: u,
      previewStyles: _,
      previewResourceRoots: p,
      markdownItPlugins: g
    };
  }
  c.fromExtension = i;
  function o(l, d) {
    let _ = new Map();
    return l["markdown.markdownItPlugins"] && _.set(d.id, d.activate().then(() => d.exports && d.exports.extendMarkdownIt ? u => d.exports.extendMarkdownIt(u) : u => u)), _;
  }
  function a(l, d) {
    return sM(d, l["markdown.previewScripts"]);
  }
  function s(l, d) {
    return sM(d, l["markdown.previewStyles"]);
  }
})(go ||= {});
var Rf = class extends Ft {
  constructor(n) {
    super();
    this._extensionContext = n;
    this._onContributionsChanged = this._register(new Ei.EventEmitter());
    this.onContributionsChanged = this._onContributionsChanged.event;
    this._register(Ei.extensions.onDidChange(() => {
      let r = this._getCurrentContributions(),
        i = this._contributions || go.Empty;
      go.equal(i, r) || (this._contributions = r, this._onContributionsChanged.fire(this));
    }));
  }
  get extensionUri() {
    return this._extensionContext.extensionUri;
  }
  get contributions() {
    return this._contributions ??= this._getCurrentContributions(), this._contributions;
  }
  _getCurrentContributions() {
    return Ei.extensions.all.map(go.fromExtension).reduce(go.merge, go.Empty);
  }
};
function cM(t) {
  return new Rf(t);
}
var yf = class {
    constructor(e) {
      this.value = e;
    }
    equals(e) {
      return this.value === e.value;
    }
  },
  lM = new class {
    fromHeading(t) {
      let e = encodeURI(t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[\]\[\!\/\'\"\#\$\%\&\(\)\*\+\,\.\/\:\;\<\=\>\?\@\\\^\{\|\}\~\`。，、；：？！…—·ˉ¨‘’“”々～‖∶＂＇｀｜〃〔〕〈〉《》「」『』．〖〗【】（）［］｛｝]/g, "").replace(/^\-+/, "").replace(/\-+$/, ""));
      return new yf(e);
    }
  }();
async function Uz(t) {
  let e = cM(t);
  t.subscriptions.push(e);
  let n = new ml();
  t.subscriptions.push(n);
  let r = new ql(e, lM, n),
    i = await Bz(t, r);
  t.subscriptions.push(i), dC(t, i, r, n, e);
}
function Bz(t, e) {
  let r = t.extension.packageJSON.main.includes("/out/") ? (0, dM.createRequire)(__filename).resolve("vscode-markdown-languageserver/dist/node/workerMain") : t.asAbsolutePath("./dist/serverWorkerMain"),
    i = {
      execArgv: ["--nolazy", "--inspect=" + (7e3 + Math.round(Math.random() * 999))]
    },
    o = {
      run: {
        module: r,
        transport: La.TransportKind.ipc
      },
      debug: {
        module: r,
        transport: La.TransportKind.ipc,
        options: i
      }
    };
  return process.env.VSCODE_L10N_BUNDLE_LOCATION = uM.l10n.uri?.toString() ?? "", db((a, s, c) => new La.LanguageClient(a, s, o, c), e);
}
0 && (module.exports = {
  activate
});