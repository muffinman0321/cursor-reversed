var fne,
  B2e,
  dP,
  z7n = W({
    "ReviewChangesResource.js"() {
      "use strict";

      I(), xo(), we(), Ya(), Qt(), rwt(), inb(), rZt(), anb(), hHo(), fne = class AZm extends GEt {
        constructor(t) {
          if (super(t.originalUri, t.modifiedUri, t.goToFileUri, t.contextKeys, t.status, t.originalContents, t.modifiedContents), this.type = "skeleton", this.args = t, t.linesAdded !== void 0 && t.linesRemoved !== void 0) this.linesAdded = t.linesAdded, this.linesRemoved = t.linesRemoved;else {
            const i = cnb(t.originalContents, t.modifiedContents);
            this.linesAdded = i.linesAdded, this.linesRemoved = i.linesRemoved;
          }
          this.skipInlineDiffSync = t.skipInlineDiffSync ?? !1, this.skipLineCounts = t.skipLineCounts ?? !1, this.renamedFromPath = t.renamedFromPath;
        }
        getKey() {
          return JSON.stringify([this.modifiedUri?.toString(), this.originalUri?.toString()]);
        }
        static revive(t, n, i) {
          const r = t.originalUri ? Ae.revive(t.originalUri) : void 0,
            s = t.modifiedUri ? Ae.revive(t.modifiedUri) : void 0,
            o = t.goToFileUri ? Ae.revive(t.goToFileUri) : void 0,
            a = {
              instantiationService: n,
              composerTextModelService: i,
              originalUri: r,
              modifiedUri: s,
              goToFileUri: o,
              contextKeys: t.contextKeys,
              status: t.status,
              originalContents: t.originalContents,
              modifiedContents: t.modifiedContents,
              linesAdded: t.linesAdded,
              linesRemoved: t.linesRemoved,
              skipLineCounts: t.skipLineCounts,
              renamedFromPath: t.renamedFromPath
            };
          return new AZm(a);
        }
      }, B2e = class Cri extends GEt {
        constructor(t) {
          super(t.originalUri, t.modifiedUri, t.goToFileUri, t.contextKeys, t.status, t.originalContents, t.modifiedContents), this.type = "resource", this._textModelDisposables = new We(), this.args = t, this.instantiationService = t.instantiationService, this.composerTextModelService = t.composerTextModelService, this.skipInlineDiffSync = t.skipInlineDiffSync ?? !1, this._skipLineCounts = t.skipLineCounts === !0 && t.linesAdded !== void 0 && t.linesRemoved !== void 0, this._linesAdded = Qo("ReviewChangesResource.linesAdded", 0), this.linesAdded = this._linesAdded, this._linesRemoved = Qo("ReviewChangesResource.linesRemoved", 0), this.linesRemoved = this._linesRemoved, t.linesAdded !== void 0 && t.linesRemoved !== void 0 && (this._linesAdded.set(t.linesAdded, void 0), this._linesRemoved.set(t.linesRemoved, void 0)), this._comments = Qo("ReviewChangesResource.comments", []), this.comments = this._comments, this.hydrate();
        }
        static hydrateSkeleton(t) {
          const n = t.args;
          return new Cri(n);
        }
        static generateScheme(t) {
          const n = this.computeStableHash(t);
          return `${xSi}-${n}-anysphere`;
        }
        static computeStableHash(t) {
          const n = this._hashCache.get(t);
          if (n !== void 0) return this._hashCache.delete(t), this._hashCache.set(t, n), n;
          let i = 2166136261;
          const r = (a, c) => {
            for (let l = a; l < c; l++) i ^= t.charCodeAt(l), i += (i << 1) + (i << 4) + (i << 7) + (i << 8) + (i << 24);
          };
          if (t.length <= Cri.STABLE_HASH_SAMPLE_LIMIT) r(0, t.length);else {
            const a = Cri.STABLE_HASH_SAMPLE_WINDOWS,
              c = Math.floor(Cri.STABLE_HASH_SAMPLE_LIMIT / a),
              l = (t.length - c) / (a - 1);
            for (let u = 0; u < a; u++) {
              const h = Math.round(u * l);
              r(h, Math.min(h + c, t.length));
            }
            for (let u = t.length; u > 0; u = Math.floor(u / 256)) i ^= u & 255, i += (i << 1) + (i << 4) + (i << 7) + (i << 8) + (i << 24);
          }
          const o = (i >>> 0).toString(16).padStart(8, "0");
          if (t.length <= this._hashCacheMaxKeyUnits) for (this._hashCache.set(t, o), this._hashCacheUnits += t.length; this._hashCache.size > this._hashCacheMaxEntries || this._hashCacheUnits > this._hashCacheMaxUnits;) {
            const a = this._hashCache.keys().next();
            if (a.done) break;
            this._hashCache.delete(a.value), this._hashCacheUnits -= a.value.length;
          }
          return o;
        }
        getSkeleton() {
          return new fne(this.args);
        }
        hydrate() {
          this.originalUri && this._registerURI(this.originalUri, "original"), this.modifiedUri && this._registerURI(this.modifiedUri, "modified"), Promise.all([this.originalModel, this.modifiedModel]).then(([t, n]) => {
            this._updateCounts();
          });
        }
        _registerURI(t, n) {
          const i = t.scheme,
            r = n === "original" ? this.originalContents : this.modifiedContents;
          if ((i.startsWith(xSi) || i === "untitled") && r !== void 0) {
            const a = this.instantiationService.createInstance(mpr, r),
              c = this.composerTextModelService.registerTextModelContentProvider(i, a);
            this._textModelDisposables.add(c);
          }
          const o = this.composerTextModelService.createModelReference(t, void 0).then(async a => this._textModelDisposables.isDisposed ? (a.dispose(), a) : (this._textModelDisposables.add(a), this._textModelDisposables.add(a.object.textEditorModel.onDidChangeContent(() => {
            this._updateCounts();
          })), a));
          n === "original" ? this.originalModel = o : this.modifiedModel = o;
        }
        async _updateCounts() {
          if (!this._skipLineCounts) {
            if (!this.originalModel && this.modifiedModel) {
              try {
                const n = (await this.modifiedModel).object.textEditorModel;
                Gh(i => {
                  this._linesAdded.set(n.getLineCount(), i), this._linesRemoved.set(0, i);
                });
              } catch {
                Gh(t => {
                  this._linesAdded.set(0, t), this._linesRemoved.set(0, t);
                });
              }
              return;
            }
            if (this.originalModel && !this.modifiedModel) {
              try {
                const n = (await this.originalModel).object.textEditorModel;
                Gh(i => {
                  this._linesAdded.set(0, i), this._linesRemoved.set(n.getLineCount(), i);
                });
              } catch {
                Gh(t => {
                  this._linesAdded.set(0, t), this._linesRemoved.set(0, t);
                });
              }
              return;
            }
            if (!(!this.originalModel || !this.modifiedModel)) try {
              const t = await this.originalModel,
                n = await this.modifiedModel,
                i = t.object.textEditorModel,
                r = n.object.textEditorModel;
              if (i.getValueLength() === 0) {
                Gh(h => {
                  this._linesAdded.set(r.getLineCount(), h), this._linesRemoved.set(0, h);
                });
                return;
              }
              const s = i.getLinesContent(),
                o = r.getLinesContent(),
                c = pte.getDefault().computeDiff(s, o, {
                  ignoreTrimWhitespace: !1,
                  maxComputationTimeMs: 1e3,
                  computeMoves: !1,
                  skipDiffRefinement: !0
                });
              let l = 0,
                u = 0;
              for (const h of c.changes) {
                const p = h.original.length,
                  g = h.modified.length;
                p === 0 && g > 0 ? l += g : p > 0 && g === 0 ? u += p : p > 0 && g > 0 && (u += p, l += g);
              }
              Gh(h => {
                this._linesAdded.set(l, h), this._linesRemoved.set(u, h);
              });
            } catch {
              Gh(n => {
                this._linesAdded.set(0, n), this._linesRemoved.set(0, n);
              });
            }
          }
        }
        setComments(t) {
          this._comments.set(t, void 0);
        }
        addComment(t) {
          const n = this._comments.get(),
            i = n.findIndex(r => r.id === t.id);
          if (i >= 0) {
            const r = [...n];
            r[i] = t, this._comments.set(r, void 0);
          } else this._comments.set([...n, t], void 0);
        }
        removeComment(t) {
          const n = this._comments.get();
          this._comments.set(n.filter(i => i.id !== t), void 0);
        }
        clearComments() {
          this._comments.set([], void 0);
        }
        createCommentRenderer(t, n, i, r) {
          if (dHo(t)) return Ee.None;
          const s = new K_p({
            comments: this.comments,
            editor: t,
            widget: n,
            githubPRService: i,
            onCommentPosted: r,
            instantiationService: this.instantiationService
          });
          return {
            dispose: () => s.dispose()
          };
        }
        dispose() {
          const t = this.originalUri?.toString(),
            n = this.modifiedUri?.toString();
          this._textModelDisposables.dispose();
        }
        toArgs() {
          return {
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: this.originalUri,
            modifiedUri: this.modifiedUri,
            goToFileUri: this.goToFileUri,
            contextKeys: this.contextKeys,
            status: this.status,
            originalContents: this.originalContents,
            modifiedContents: this.modifiedContents
          };
        }
      }, B2e.STABLE_HASH_SAMPLE_LIMIT = 2 * 1024 * 1024, B2e.STABLE_HASH_SAMPLE_WINDOWS = 32, B2e._hashCache = new Map(), B2e._hashCacheUnits = 0, B2e._hashCacheMaxEntries = 512, B2e._hashCacheMaxUnits = 16 * 1024 * 1024, B2e._hashCacheMaxKeyUnits = B2e._hashCacheMaxUnits / 2, dP = B2e;
    }
  }),
  K7n,
  X_p = W({
    "ReviewChangesResourceManager.js"() {
      "use strict";

      I(), Ct(), Ya(), z7n(), K7n = class {
        constructor(e, t) {
          this.instantiationService = e, this.composerTextModelService = t, this._onDidChangeResources = new be(), this._currentResources = [], this._resourcesMap = new Map(), this._resourcesObservable = Yp(this._onDidChangeResources.event, () => this._currentResources), this.resources = new f3t(this._resourcesObservable), this.contextKeys = {
            appLayoutMultiDiff: !0
          };
        }
        get resourcesObservable() {
          return this._resourcesObservable;
        }
        updateResources(e) {
          const t = new Map(e.map(o => [this._getResourceKey(o), o]));
          let n = !1;
          const i = [],
            r = [],
            s = this._currentResources.filter(o => {
              const a = this._getResourceKey(o);
              return t.has(a) ? !0 : (n = !0, this._resourcesMap.delete(a), i.push(o), !1);
            });
          for (const [o, a] of t) if (!this._resourcesMap.has(o)) {
            n = !0;
            const l = dP.hydrateSkeleton(a);
            this._resourcesMap.set(o, l), s.push(l), r.push(l);
          }
          if (n) {
            for (const o of i) o.dispose();
            this._currentResources = s, this._onDidChangeResources.fire();
          }
          return this._currentResources;
        }
        _getResourceKey(e) {
          return JSON.stringify([e.modifiedUri?.path, e.originalUri?.path]);
        }
        dispose() {
          this._onDidChangeResources.dispose();
          for (const e of this._currentResources) e.dispose();
          this._resourcesMap.clear();
        }
      };
    }
  }),
  mHo = W({
    "smartReviewPanel.css"() {}
  });
function lnb(e) {
  return (() => {
    var t = Z_p();
    return Dn(n => Oa(t, {
      width: "7px",
      height: "7px",
      "border-radius": "50%",
      background: "var(--vscode-tab-activeForeground)",
      ...e.style
    }, n)), t;
  })();
}
var Z_p,
  unb = W({
    "AgentContextTabDirtyIndicator.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Z_p = Et("<div>");
    }
  });
function dnb(e) {
  const n = xr().textFileService,
    i = Ug();
  i.set(fpr, !1);
  const r = $a(i, fpr),
    s = o => {
      i.set(fpr, o);
    };
  return sn(() => {
    const o = e();
    if (!o) {
      s(!1);
      return;
    }
    const a = () => {
      const l = n.isDirty(o);
      s(l);
    };
    a();
    const c = n.files.onDidChangeDirty(l => {
      l.resource.toString() === o.toString() && a();
    });
    Rn(() => {
      c.dispose();
    });
  }), {
    isDirty: r,
    uri: yr(() => e())
  };
}
var fpr,
  hnb = W({
    "useFileDirtiness.js"() {
      "use strict";

      I(), Hf(), ti(), ho(), b_(), fpr = To(!1);
    }
  });
function pnb(e) {
  const n = xr().markerService,
    i = Ug();
  i.set(BZt, []);
  const r = $a(i, BZt),
    s = $a(i, Q_p),
    o = $a(i, J_p),
    a = $a(i, ebp),
    c = $a(i, tbp);
  return sn(() => {
    const l = e();
    if (!l) {
      i.set(BZt, []);
      return;
    }
    const u = () => {
      const p = n.read({
        resource: l
      });
      i.set(BZt, p);
    };
    u();
    const h = n.onMarkerChanged(p => {
      p.some(g => g.toString() === l.toString()) && u();
    });
    Rn(() => {
      h.dispose();
    });
  }), {
    markers: r,
    errors: s,
    warnings: o,
    infos: a,
    hints: c,
    uri: e()
  };
}
function mnb(e) {
  const {
      errors: t,
      warnings: n,
      infos: i,
      hints: r,
      markers: s
    } = pnb(e),
    [o, a] = $t({
      errorCount: 0,
      warningCount: 0,
      infoCount: 0,
      hintCount: 0,
      totalCount: 0
    });
  return sn(() => {
    a({
      errorCount: t().length,
      warningCount: n().length,
      infoCount: i().length,
      hintCount: r().length,
      totalCount: s().length
    });
  }), o;
}
var BZt,
  Y7n,
  Q_p,
  J_p,
  ebp,
  tbp,
  gnb = W({
    "useFileMarkers.js"() {
      "use strict";

      I(), Hf(), ti(), W_(), ho(), b_(), BZt = To([]), Y7n = e => To(t => t(BZt).filter(n => n.severity === e)), Q_p = Y7n(ac.Error), J_p = Y7n(ac.Warning), ebp = Y7n(ac.Info), tbp = Y7n(ac.Hint);
    }
  });
function nbp(e) {
  const t = Ug(),
    n = $a(t, gHo),
    i = $a(t, fHo),
    r = o => t.set(gHo, o),
    s = o => t.set(fHo, o);
  return sn(() => {
    const o = e(),
      a = [],
      c = () => {
        let l = 0,
          u = 0;
        for (const h of o) l += h.linesAdded.get(), u += h.linesRemoved.get();
        bh(() => {
          r(l), s(u);
        });
      };
    c();
    for (const l of o) {
      const u = {
          beginUpdate() {},
          endUpdate() {
            c();
          },
          handlePossibleChange() {},
          handleChange() {}
        },
        h = {
          beginUpdate() {},
          endUpdate() {
            c();
          },
          handlePossibleChange() {},
          handleChange() {}
        };
      l.linesAdded.addObserver(u), l.linesRemoved.addObserver(h), a.push({
        dispose: () => {
          l.linesAdded.removeObserver(u), l.linesRemoved.removeObserver(h);
        }
      });
    }
    Rn(() => {
      a.forEach(l => l.dispose());
    });
  }), {
    linesAdded: n,
    linesRemoved: i
  };
}
var gHo,
  fHo,
  ibp = W({
    "useResourceLineCounts.js"() {
      "use strict";

      I(), Hf(), ti(), b_(), gHo = To(0), fHo = To(0);
    }
  });
async function rbp(e, t, n, i) {
  if (e) try {
    return (await e).object.textEditorModel.getLinesContent();
  } catch (r) {
    console.error("[ReviewChanges] Failed to read diff model contents", r);
  }
  if (typeof n == "string") return n.split(/\r?\n/);
  if (i) try {
    return (await t.readFile(i)).value.toString().split(/\r?\n/);
  } catch {}
  return [];
}
function sbp(e, t, n) {
  const i = Math.max(0, t - 1),
    r = Math.max(i, n - 1);
  return e.slice(i, r);
}
async function fnb(e, t) {
  const n = e.modifiedUri || e.goToFileUri || e.originalUri;
  if (!n) return;
  const [i, r] = await Promise.all([rbp(e.originalModel, t, e.originalContents, e.originalUri ?? n), rbp(e.modifiedModel, t, e.modifiedContents, n)]);
  if (i.length === 0 && r.length === 0) return;
  const o = pte.getDefault().computeDiff(i, r, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 1e3,
    computeMoves: !1
  });
  if (o.changes.length === 0) return;
  const a = [];
  let c = 1 / 0,
    l = 0;
  for (const v of o.changes) {
    const b = Math.max(1, v.original.startLineNumber),
      y = Math.max(1, v.modified.startLineNumber),
      w = v.original.length,
      E = v.modified.length;
    c = Math.min(c, y);
    const x = y + Math.max(0, E - 1);
    l = Math.max(l, x), a.push(`@@ -${b},${w} +${y},${E} @@`);
    const A = w > 0 ? sbp(i, b, v.original.endLineNumberExclusive) : [],
      M = E > 0 ? sbp(r, y, v.modified.endLineNumberExclusive) : [];
    for (const D of A) a.push(`-${D}`);
    for (const D of M) a.push(`+${D}`);
  }
  const u = c === 1 / 0 ? 1 : c,
    h = l === 0 ? u : l;
  let p = a;
  a.length > vHo && (p = a.slice(0, vHo), p.push("... diff truncated ..."));
  let g = p.join(`
`);
  g.length > _Ho && (g = g.slice(0, _Ho) + `
... diff truncated ...`);
  const f = g.split(/\r?\n/).length;
  return {
    diffText: g,
    lineCount: f,
    uri: n,
    startLine: u,
    endLine: h
  };
}
var vHo,
  _Ho,
  vnb = W({
    "diffMentionUtils.js"() {
      "use strict";

      I(), rwt(), vHo = 400, _Ho = 12e4;
    }
  });