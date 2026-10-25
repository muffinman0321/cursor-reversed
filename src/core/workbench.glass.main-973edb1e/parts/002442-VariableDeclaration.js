var s4l,
  x9g = L({
    "ContextUsageTray.react.js"() {
      "use strict";

      E(), Rt(), lF0(), s4l = ["gray", "purple", "green", "yellow", "cyan", "pink", "blue", "orange", "red"];
    }
  }),
  Sws,
  iDe,
  kws,
  o4l,
  A9g,
  R9g,
  P9g,
  WLi,
  wws,
  GLi,
  a4l = L({
    "autocompleteUtils.js"() {
      "use strict";

      E(), Sws = 3, iDe = 3, kws = 50, o4l = /[A-Za-z_][A-Za-z0-9_-]*/g, A9g = t => /^[a-z]+$/.test(t) === !0, R9g = t => /^[A-Z][a-z0-9]*$/.test(t), P9g = (t, e, n) => {
        if (t.length === 0 || R9g(n)) return !1;
        const i = n.toLowerCase();
        return i.startsWith(t.toLowerCase()) && i.slice(t.length) === e.toLowerCase();
      }, WLi = t => {
        if (t.length === 0) return "";
        let e = 1 / 0;
        for (const i of t) e = Math.min(e, i.length);
        if (e === 0) return "";
        let n = 0;
        for (; n < e;) {
          const i = t[0].charAt(n).toLowerCase();
          for (let r = 1; r < t.length; r++) if (t[r].charAt(n).toLowerCase() !== i) return t[0].slice(0, n);
          n++;
        }
        return t[0].slice(0, n);
      }, wws = (t, e) => {
        const n = new Map(),
          i = new Set();
        let r;
        for (o4l.lastIndex = 0; (r = o4l.exec(t)) !== null;) {
          const s = r[0],
            o = s.toLowerCase();
          if (A9g(s) === !0 || e && !e(s) || i.has(o)) continue;
          i.add(o);
          const a = o.slice(0, 3);
          if (a.length === 3) {
            const l = n.get(a) ?? [];
            l.length < kws && l.push(s), n.set(a, l);
          }
        }
        return n;
      }, GLi = (t, e) => {
        const n = [],
          i = t.toLowerCase(),
          r = o => o.replace(/^[._-]+/, ""),
          s = (o, a, l) => {
            if (!(!o || o.length === 0)) for (const c of o) {
              if (!c.toLowerCase().startsWith(a) || c.length - l < iDe) continue;
              const d = c.startsWith(t);
              n.push({
                token: c,
                exactCase: d,
                prefixLenUsed: l
              });
            }
          };
        if (t.length >= Sws) {
          const o = i.slice(0, 3),
            a = e.get(o);
          if (s(a, i, t.length), n.length === 0) {
            const l = r(i);
            if (l.length >= 3) {
              const c = l.slice(0, 3),
                u = e.get(c);
              s(u, l, l.length);
            }
          }
        }
        return n;
      };
    }
  }),
  hF0 = L({
    "ComposerAutocomplete.css"() {}
  }),
  M9g,
  D9g,
  pF0 = L({
    "ComposerAutocompleteHeuristics.js"() {
      "use strict";

      E(), Rr(), a4l(), M9g = (t, e) => {
        if (t.length < Sws) return;
        const n = e.editorService?.editors ?? [],
          i = [];
        for (const l of n) {
          const c = l?.resource;
          if (c === void 0 || e.cursorIgnoreService.shouldBlockUriFromReading(c)) continue;
          const u = Ta(c),
            d = e.workspaceContextService.asRelativePath(c) ?? c.path;
          i.push({
            name: u,
            uri: c,
            relativePath: d
          });
        }
        if (i.length === 0) return;
        const r = t.toLowerCase(),
          o = i.filter(l => l.name.toLowerCase().startsWith(r)).filter(l => l.name.length - t.length >= iDe);
        if (o.length === 0) return;
        if (o.length === 1) {
          const l = o[0],
            c = l.name.slice(t.length),
            u = {
              name: l.name,
              relativePath: l.relativePath,
              uri: l.uri.toJSON(),
              typedFragmentLength: t.length
            };
          return {
            suffix: c,
            meta: u
          };
        }
        if (!t.includes(".")) {
          const l = o.map(d => {
              const h = d.name,
                p = h.indexOf("."),
                f = p >= 0 ? h.slice(0, p) : h,
                g = t.length <= f.length ? f.slice(t.length) : "";
              return {
                e: d,
                name: h,
                baseName: f,
                baseSuffix: g
              };
            }),
            c = l.map(d => d.baseSuffix).filter(d => d.length > 0);
          if (c.length >= 2) {
            const d = new Set();
            for (const p of l) d.add(p.baseName.toLowerCase());
            const h = WLi(c);
            if (h.length >= iDe) {
              const p = t + h;
              return d.has(p.toLowerCase()) ? {
                suffix: l[0].baseSuffix.slice(0, h.length)
              } : void 0;
            }
          }
          if (new Set(l.map(d => d.baseName)).size === 1) {
            const d = [...o].sort((h, p) => {
              const f = h.name.length - t.length,
                g = p.name.length - t.length;
              return f !== g ? f - g : h.name.localeCompare(p.name);
            });
            for (const h of d) {
              const p = h.name.slice(t.length);
              if (p.trim().length >= iDe) {
                const f = {
                  name: h.name,
                  relativePath: h.relativePath,
                  uri: h.uri.toJSON(),
                  typedFragmentLength: t.length
                };
                return {
                  suffix: p,
                  meta: f
                };
              }
            }
          }
        }
        o.sort((l, c) => {
          const u = l.name.length - t.length,
            d = c.name.length - t.length;
          return u !== d ? u - d : l.name.localeCompare(c.name);
        });
        for (const l of o) {
          const c = l.name.slice(t.length),
            u = {
              name: l.name,
              relativePath: l.relativePath,
              uri: l.uri.toJSON(),
              typedFragmentLength: t.length
            };
          return {
            suffix: c,
            meta: u
          };
        }
      }, D9g = (t, e) => {
        if (t.length < Sws) return;
        const n = e.snapshotProvider?.getActiveViewportUniqueSuffix?.(t);
        if (n !== void 0 && n.suffix.trim().length >= iDe) return {
          suffix: n.suffix,
          canonical: n.canonical
        };
        const i = [];
        {
          const r = e.snapshotProvider?.getSymbolCompletionSuffix(t);
          r && r.suffix.trim().length >= iDe && i.push({
            suffix: r.suffix,
            canonical: r.canonical
          });
        }
        if (e.promptBuckets) {
          const r = GLi(t, e.promptBuckets);
          if (r.length > 0) {
            const s = r;
            if (s.length > 0) if (s.length === 1) {
              const o = s[0].token.slice(t.length);
              o.trim().length >= iDe && i.push({
                suffix: o,
                canonical: s[0].token
              });
            } else {
              const o = new Set();
              for (const c of s) o.add(c.token.toLowerCase());
              const a = s.map(c => c.token.slice(t.length)),
                l = WLi(a);
              if (l.length >= iDe) {
                const c = (t + l).toLowerCase(),
                  u = s.find(d => d.token.toLowerCase() === c);
                u && i.push({
                  suffix: u.token.slice(t.length),
                  canonical: u.token
                });
              }
            }
          }
        }
        {
          const r = M9g(t, e.vs);
          r && i.push(r.meta ? {
            suffix: r.suffix,
            meta: r.meta
          } : {
            suffix: r.suffix
          });
        }
        if (i.length > 0) {
          if (i.length === 1) return i[0];
          const r = new Set();
          for (const a of i) {
            const l = a.canonical || t + a.suffix;
            r.add(l.toLowerCase());
          }
          const s = i.map(a => a.suffix.toLowerCase()),
            o = WLi(s);
          if (o.length >= iDe) {
            const a = (t + o).toLowerCase();
            if (!r.has(a)) return;
            const l = i.find(c => (c.canonical || t + c.suffix).toLowerCase() === a);
            return l ? {
              suffix: l.suffix,
              canonical: l.canonical || t + l.suffix
            } : {
              suffix: i[0].suffix.slice(0, o.length)
            };
          }
          return;
        }
      };
    }
  }),
  N9g,
  mF0 = L({
    "ComposerViewportSnapshotManager.js"() {
      "use strict";

      E(), Rr(), a4l(), fo(), N9g = class {
        constructor(t) {
          this.shouldBlockUriFromReading = t, this.snapshots = [], this.outlineEnrichedUris = new Set(), this.outlineRetryCountByUri = new Map();
        }
        clearSnapshots() {
          this.snapshots = [], this.activeResource = void 0, this.outlineEnrichedUris.clear(), this.outlineRetryCountByUri.clear();
        }
        pruneBlockedSnapshots() {
          this.snapshots = this.snapshots.filter(t => !this.shouldBlockUriFromReading(t.uri));
        }
        getReadableSnapshots() {
          return this.snapshots.filter(t => !this.shouldBlockUriFromReading(t.uri));
        }
        getActiveReadableSnapshot() {
          const t = this.snapshots[0];
          if (!(!t || !this.activeResource || !Xc(t.uri, this.activeResource) || this.shouldBlockUriFromReading(t.uri))) return t;
        }
        buildOnFocus(t, e = 50, n = 3) {
          const i = t.editorService?.activeEditor?.resource;
          this.activeResource = i, this.pruneBlockedSnapshots();
          const r = [],
            s = new Set(),
            o = t.editorService?.editors ?? [],
            a = [];
          i && a.push(i);
          for (const h of o) {
            const p = h.resource;
            p && (!i || p.toString() !== i.toString()) && a.push(p);
          }
          const l = t.codeEditorService?.listCodeEditors?.() ?? [];
          for (const h of a) {
            if (r.length >= n) break;
            if (this.shouldBlockUriFromReading(h)) continue;
            const p = h.toString();
            if (s.has(p)) continue;
            const f = l.find(M => M.getModel()?.uri.toString() === p);
            if (!f) {
              const M = t.modelService?.getModel;
              if (M) {
                const N = M(h) ?? M(h.with({
                  scheme: "plan-body",
                  query: h.toString()
                }));
                if (N) {
                  const O = N.getValue(),
                    U = wws(O);
                  r.push({
                    uri: h,
                    fileName: Ta(h),
                    ranges: [],
                    ciBuckets: U
                  }), s.add(p);
                }
              }
              continue;
            }
            const g = f.getModel();
            if (!g) continue;
            const _ = f.getVisibleRanges?.() ?? [];
            if (_.length === 0) continue;
            let b = Number.POSITIVE_INFINITY,
              y = 0;
            for (const M of _) M.startLineNumber < b && (b = M.startLineNumber), M.endLineNumber > y && (y = M.endLineNumber);
            const S = Math.max(1, b - e),
              k = Math.min(g.getLineCount(), y + e),
              w = {
                startLineNumber: S,
                startColumn: 1,
                endLineNumber: k,
                endColumn: g.getLineMaxColumn(k)
              },
              T = Ta(h),
              I = [];
            g.tokenization.forceTokenization(w.endLineNumber);
            for (let M = w.startLineNumber; M <= w.endLineNumber; M++) {
              const N = g.tokenization.getLineTokens(M),
                O = N.getCount();
              let U = 0;
              const j = g.getValueInRange({
                startLineNumber: M,
                startColumn: 1,
                endLineNumber: M,
                endColumn: g.getLineMaxColumn(M)
              });
              for (let $ = 0; $ < O; $++) {
                const H = N.getStandardTokenType($),
                  W = N.getEndOffset($);
                (H & 1) === 0 && I.push(j.substring(U, W)), U = W;
              }
            }
            const A = I.join(" "),
              P = wws(A);
            r.push({
              uri: h,
              fileName: T,
              ranges: _,
              ciBuckets: P
            }), s.add(p);
          }
          const c = 5,
            u = [],
            d = new Set();
          for (const h of r) u.push(h), d.add(h.uri.toString());
          for (const h of this.snapshots) {
            if (this.shouldBlockUriFromReading(h.uri)) continue;
            const p = h.uri.toString();
            if (d.has(p) || (u.push(h), d.add(p)), u.length >= c) break;
          }
          this.snapshots = u;
        }
        getSymbolCompletionSuffix(t) {
          if (t.length < 3) return;
          const e = this.getReadableSnapshots(),
            n = this.getActiveReadableSnapshot(),
            i = l => {
              const c = l.match(/^[A-Za-z0-9_-]+/);
              return c ? c[0] : "";
            };
          if (n) {
            let c = GLi(t, n.ciBuckets).filter(u => u.exactCase === !0);
            if (c.length === 1) {
              const u = c[0],
                d = u.token.slice(t.length);
              if (d.trim().length >= 3) return {
                suffix: d,
                canonical: u.token
              };
            }
          }
          const r = new Map();
          for (let l = 0; l < e.length; l++) {
            const c = e[l],
              u = GLi(t, c.ciBuckets);
            for (const d of u) {
              const h = d.token.toLowerCase(),
                p = r.get(h);
              p ? (d.exactCase && !p.exactCase || d.exactCase === p.exactCase && l < p.mruIndex) && r.set(h, {
                token: d.token,
                exactCase: d.exactCase,
                mruIndex: l
              }) : r.set(h, {
                token: d.token,
                exactCase: d.exactCase,
                mruIndex: l
              });
            }
          }
          let s = Array.from(r.values());
          if (s.length === 0) return;
          if (s.length === 1) {
            const l = s[0],
              c = l.token.slice(t.length);
            return c.trim().length >= 3 ? {
              suffix: c,
              canonical: l.token
            } : void 0;
          }
          const o = s.map(l => l.token.slice(t.length)),
            a = WLi(o);
          if (a.length >= 3) {
            const c = (t + a).toLowerCase(),
              u = s.find(d => d.token.toLowerCase() === c);
            if (u) return {
              suffix: u.token.slice(t.length),
              canonical: u.token
            };
          }
        }
        getActiveViewportUniqueSuffix(t) {
          if (t.length < iDe) return;
          const e = this.getActiveReadableSnapshot();
          if (!e) return;
          const i = GLi(t, e.ciBuckets).filter(r => r.exactCase === !0);
          if (i.length === 1) {
            const r = i[0],
              s = r.token.slice(t.length);
            return s.trim().length >= iDe ? {
              suffix: s,
              canonical: r.token
            } : void 0;
          }
        }
        enrichActiveWithOutline(t) {
          const e = t.editorService?.activeEditor?.resource;
          if (!e || this.shouldBlockUriFromReading(e)) return;
          const n = e.toString();
          if (this.outlineEnrichedUris.has(n)) return;
          const s = (t.codeEditorService?.listCodeEditors?.() ?? []).find(l => l.getModel()?.uri.toString() === n)?.getModel?.();
          if (!s) return;
          const o = (this.outlineRetryCountByUri.get(n) ?? 0) + 1;
          this.outlineRetryCountByUri.set(n, o);
          const a = s;
          t.outlineService.getOrCreate(a, Qs.None).then(l => {
            if (this.shouldBlockUriFromReading(e)) return;
            const c = l.asListOfDocumentSymbols();
            if (!c || c.length === 0) {
              o < 3 && setTimeout(() => this.enrichActiveWithOutline(t), 2e3);
              return;
            }
            const u = c.map(h => h.name.split(" ")[0]).filter(h => h && h.length >= 6),
              d = [...new Set(u)];
            for (const h of this.getReadableSnapshots()) for (const p of d) {
              const g = p.toLowerCase().slice(0, 3);
              if (g.length === 3) {
                const _ = h.ciBuckets.get(g) ?? [];
                _.length < kws && _.push(p), h.ciBuckets.set(g, _);
              }
            }
            this.outlineEnrichedUris.add(n);
          }).catch(() => {});
        }
      };
    }
  }),
  L9g,
  O9g,
  F9g,
  l4l,
  B9g,
  c4l,
  U9g,
  j9g,
  fF0 = L({
    "ComposerAutocompleteHeuristicPlugin.js"() {
      "use strict";

      E(), _i(), ix(), D0(), Sn(), NB(), Ble(), Vo(), GIt(), UY(), a4l(), hF0(), pF0(), mF0(), Iys(), c6l(), L9g = new Set(["css", "scss", "sass", "less", "jsx", "tsx", "mjs", "cjs", "json", "mdx", "html", "htm", "yaml", "yml", "xml", "svg", "png", "jpg", "jpeg", "gif", "bmp", "ico", "csv", "pdf", "toml", "ini", "env", "txt", "map", "sql", "vue", "wasm", "proto", "java", "class", "conf", "lock", "cpp", "hpp", "cxx", "hxx", "kts", "svelte", "astro"]), O9g = (t, e) => {
        const n = t.match(/([A-Za-z0-9_-]+)\.([a-z]{3,5})$/);
        if (!n) return !1;
        const i = n[2];
        return i === e.toLowerCase() && L9g.has(i);
      }, F9g = 100, l4l = 2e5, B9g = "composer_autocomplete_lsp_killswitch", c4l = t => {
        const e = t.match(/[A-Za-z0-9_-]+$/);
        return e ? e[0] : "";
      }, U9g = (t, e) => {
        const n = Math.min(t.length, e.length),
          i = t.toLowerCase(),
          r = e.toLowerCase();
        for (let s = n; s > 0; s--) if (i.slice(-s) === r.slice(0, s)) return s;
        return 0;
      }, j9g = t => {
        const e = as(),
          [n] = c7(e.storageService, "composerAutocompleteHeuristicsEnabled");
        if (!vt(() => n() === !0)()) return null;
        const [r] = RS();
        let s = !1,
          o = !1,
          a = !1,
          l = "";
        const c = new N9g(W => !s || e.cursorIgnoreService.shouldBlockUriFromReading(W));
        let u, d;
        const h = () => {
            d && (d.dispose(), d = void 0);
            const W = e.codeEditorService.getActiveCodeEditor?.();
            W && (d = W.onDidScrollChange(() => {
              o === !0 && (u !== void 0 && (clearTimeout(u), u = void 0), u = window.setTimeout(() => {
                const z = {
                  codeEditorService: e.codeEditorService,
                  editorService: e.editorService,
                  workspaceContextService: e.workspaceContextService,
                  modelService: e.modelService
                };
                c.buildOnFocus(z, 50, 5);
              }, 150));
            }));
          },
          p = () => {
            const W = {
              codeEditorService: e.codeEditorService,
              editorService: e.editorService,
              workspaceContextService: e.workspaceContextService,
              modelService: e.modelService
            };
            c.buildOnFocus(W, 50, 5);
          };
        Zn(() => {
          a = !0;
        }), e.cursorIgnoreService.addOnCursorIgnoreLoadedCallback(() => {
          a || (s = !0, o && p());
        }), jn(() => {
          const W = e.cursorIgnoreService.onDidCursorIgnoreChange(() => {
            c.clearSnapshots(), Jks(r), l = "", s && o && p();
          });
          Zn(() => {
            W.dispose();
          });
        }), jn(() => {
          const W = e.editorService.onWillOpenEditor(() => {
            p();
          });
          Zn(() => {
            W.dispose();
          });
        }), jn(() => {
          const W = e.editorService.onDidActiveEditorChange(() => {
            e.experimentService?.checkFeatureGate?.(B9g, {
              disableExposureLog: !1
            }) === !0 || c.enrichActiveWithOutline({
              codeEditorService: e.codeEditorService,
              editorService: e.editorService,
              outlineService: e.outlineService
            }), h();
          });
          Zn(() => {
            W.dispose();
          });
        }), jn(() => {
          h();
        });
        let f,
          g = !1,
          _ = !1,
          b = new Map();
        const y = new Set(),
          S = W => {
            if (W.length < 6 || /^[A-Z][a-z]+$/.test(W)) return !1;
            const z = W.includes("_") || W.includes("-"),
              K = /[a-z][A-Z]/.test(W),
              G = /^[A-Z][A-Z0-9_-]*$/.test(W);
            return z || K || G;
          },
          k = W => {
            if (!S(W)) return;
            const z = W.toLowerCase();
            if (y.has(z)) return;
            y.add(z);
            const K = z.slice(0, 3);
            if (K.length === 3) {
              const G = b.get(K) ?? [];
              G.length < kws && G.push(W), b.set(K, G);
            }
          },
          w = W => {
            const z = W.length;
            let K = W;
            z > l4l && (K = W.slice(z - l4l));
            const G = wws(K, S);
            b = new Map(G), y.clear();
            for (const Y of b.values()) for (const Q of Y) y.add(Q.toLowerCase());
          };
        jn(() => {
          g = t.isMentionsMenuOpen();
        }), jn(() => {
          _ = t.isGenerating();
        });
        const T = () => a6l(r),
          I = () => {
            Jks(r), l = "";
          },
          A = () => l6l(r),
          P = () => {
            const W = fg();
            for (const z of W.getAllTextNodes()) M9e(z) && z.remove();
          },
          M = (W, z, K) => {
            const G = fg();
            let Y;
            for (const ie of G.getAllTextNodes()) if (M9e(ie)) {
              Y = ie;
              break;
            }
            if (W.trim().length === 0) {
              Y && Y.remove();
              return;
            }
            if (Y && Y.getTextContent() === W) return;
            P();
            const X = lsg(structuredClone(W));
            K && X.setCanonicalSuggestion(structuredClone(K)), z && X.setPendingFileMention({
              name: z.name,
              relativePath: z.relativePath,
              uri: z.uri,
              typedFragmentLength: z.typedFragmentLength
            });
            let ee = !1;
            const te = ku();
            if (Pc(te) && te.isCollapsed()) {
              const ie = te.anchor.getNode();
              Au(ie) && (ie.insertAfter(X), ee = !0);
            }
            if (ee) {
              l = A();
              try {
                const ie = z ? "file" : "symbol";
                e.analyticsService.trackEvent("composer.autocomplete.heuristic.appeared", {
                  type: ie,
                  suggestionLength: W.length,
                  fragmentLength: c4l(l).length
                });
              } catch {}
            }
          },
          N = () => {
            let W = !1;
            return r.update(() => {
              const K = fg().getAllTextNodes();
              let G;
              const Y = [];
              for (const re of K) M9e(re) ? G = re : Y.push(re);
              const Q = ku();
              if (!Pc(Q) || Q.isCollapsed() !== !0 || Y.length === 0) {
                G && (G.remove(), l = "");
                return;
              }
              const X = Q.anchor.getNode(),
                ee = Y[Y.length - 1];
              if (X !== ee || Q.anchor.offset !== ee.getTextContent().length) {
                G && (G.remove(), l = "");
                return;
              }
              if (!G) return;
              const te = A(),
                ie = l;
              if (te.length >= ie.length) {
                const re = te.slice(ie.length);
                if (re.length === 0) {
                  W = !0;
                  return;
                }
                if (re.length > 0) {
                  const se = G.getTextContent(),
                    oe = re.toLowerCase();
                  if (se.toLowerCase().startsWith(oe)) {
                    const ce = se.slice(re.length);
                    ce.length === 0 ? G.remove() : G.setTextContent(ce), l = te, W = !0;
                    return;
                  }
                }
              }
              G.remove(), l = "";
            }, {
              tag: L3n
            }), W;
          },
          O = () => {
            f !== void 0 && (clearTimeout(f), f = void 0), f = window.setTimeout(() => {
              let W = !1,
                z = !1,
                K = "",
                G = "";
              if (r.getEditorState().read(() => {
                const Q = ku();
                if (Pc(Q) && Q.isCollapsed()) {
                  const ee = fg().getAllTextNodes(),
                    te = ee.filter(se => !M9e(se)),
                    ie = te.length > 0 ? te[te.length - 1] : null,
                    re = Q.anchor.getNode();
                  if (ie && Au(re)) {
                    W = re === ie && Q.anchor.offset === ie.getTextContent().length, G = ie.getTextContent();
                    const se = G.match(/[A-Za-z0-9_-]+$/);
                    K = se ? se[0] : "";
                  }
                  z = ee.some(se => M9e(se));
                }
              }), !W || g || _ || z || K.length === 0 || !s || O9g(G, K)) return;
              const Y = D9g(K, {
                vs: e,
                snapshotProvider: c,
                promptBuckets: b
              });
              Y && r.update(() => {
                M(Y.suffix, Y.meta, Y.canonical);
              }, {
                tag: L3n
              });
            }, F9g);
          };
        jn(() => {
          const W = r.registerUpdateListener(({
            tags: z
          }) => {
            if (z.has(L3n)) return;
            N() || O(), r.getEditorState().read(() => {
              const G = ku();
              if (Pc(G) && G.isCollapsed()) {
                const Y = G.anchor.getNode();
                if (Au(Y)) {
                  const Q = Y.getTextContent(),
                    X = G.anchor.offset,
                    ee = Q.slice(0, X),
                    te = ee.slice(-1);
                  if (/\s|[.,;:!?()\[\]{}]/.test(te)) {
                    const re = ee.slice(0, -1).match(/[A-Za-z0-9_-]+$/),
                      se = re ? re[0] : "";
                    se.length > 0 && k(se);
                  }
                }
              }
            });
          });
          Zn(W);
        });
        const U = r.registerCommand(Q0i, () => {
            o = !0;
            const W = {
              codeEditorService: e.codeEditorService,
              editorService: e.editorService,
              workspaceContextService: e.workspaceContextService,
              modelService: e.modelService
            };
            return c.buildOnFocus(W, 50, 5), setTimeout(() => {
              w(A());
            }, 0), h(), !1;
          }, mb),
          j = r.registerCommand(Aot, W => {
            const z = T();
            return z ? (r.update(() => {
              const K = z.getTextContent(),
                G = z.getPendingFileMention?.(),
                Y = G ? "file" : "symbol",
                Q = c4l(l).length;
              try {
                e.analyticsService.trackEvent("composer.autocomplete.heuristic.accepted", {
                  type: Y,
                  suggestionLength: K.length,
                  fragmentLength: Q
                });
              } catch {}
              const X = fg();
              if (G !== void 0 && G.name !== void 0) {
                const oe = X.getAllTextNodes().filter(ce => !M9e(ce)),
                  le = oe[oe.length - 1];
                if (Au(le)) {
                  const ce = le.getTextContent(),
                    ae = U9g(ce, G.name);
                  ae > 0 && ce.length >= ae && le.setTextContent(ce.slice(0, ce.length - ae)), z.remove();
                  const de = G.uri ? st.revive(G.uri) : void 0,
                    ue = new aT(G.name, void 0, ro.file, 10, de ? {
                      uri: de
                    } : void 0, void 0, G.relativePath),
                    pe = de ? gR(e.modelService, e.languageService, de) : ["file-icon"],
                    me = G.relativePath ?? G.name,
                    fe = d9e(G.name, void 0, void 0, ro.file, void 0, void 0, ue, void 0, me);
                  fe.metadata ? fe.metadata.iconClasses = pe : fe.metadata = {
                    iconClasses: pe
                  }, le.insertAfter(fe);
                  const be = tS(" ");
                  fe.insertAfter(be), be.select(), P();
                  return;
                }
              }
              const ee = z.getCanonicalSuggestion();
              if (ee !== void 0) {
                let se = z.getPreviousSibling(),
                  oe = null;
                for (; se;) {
                  if (M9e(se)) {
                    se = se.getPreviousSibling();
                    continue;
                  }
                  if (Au(se)) {
                    oe = se;
                    break;
                  }
                  se = se.getPreviousSibling();
                }
                const le = z.getTextContent();
                let ce = "";
                if (oe) {
                  const de = oe.getTextContent().match(/[A-Za-z0-9_-]+$/);
                  ce = de ? de[0] : "";
                }
                if (P9g(ce, le, ee) && oe) {
                  const de = oe.getTextContent();
                  if (de.length >= ce.length) {
                    oe.setTextContent(de.slice(0, de.length - ce.length));
                    const ue = tS(ee);
                    z.replace(ue), P();
                    const pe = ue.getTextContent().length;
                    ue.select(pe, pe);
                    return;
                  }
                }
              }
              const te = z.getTextContent(),
                ie = tS(te);
              z.replace(ie), P();
              const re = ie.getTextContent().length;
              ie.select(re, re);
            }), W.preventDefault(), W.stopPropagation(), r.focus(), O(), !0) : !1;
          }, dqe),
          $ = r.registerCommand(fqe, W => T() ? (I(), W.preventDefault(), W.stopPropagation(), !0) : !1, mb),
          H = r.registerCommand(AQr, () => (o = !1, u !== void 0 && (clearTimeout(u), u = void 0), I(), b.clear(), y.clear(), !1), mb);
        return Zn(() => {
          j(), $(), U(), H(), f !== void 0 && clearTimeout(f), u !== void 0 && clearTimeout(u), d && (d.dispose(), d = void 0), I();
        }), jn(() => {
          (t.isMentionsMenuOpen() || t.isGenerating()) && I();
        }), null;
      };
    }
  }),
  gF0 = L({
    "ComposerActionNotification.css"() {}
  });
function hNn(t) {
  const e = DT(u9e) ? as().composerLogService : void 0,
    n = Hp();
  n.set(Tws, null), n.set(Ews, !1), n.set(Iws, !1), n.set(pNn, void 0);
  const i = ja(n, Tws),
    r = h => n.set(Tws, h),
    s = ja(n, Ews),
    o = h => n.set(Ews, h),
    a = ja(n, Iws),
    l = h => n.set(Iws, h),
    c = () => a() && !!t.onDismiss,
    u = () => {
      const h = n.get(pNn);
      h !== void 0 && (clearTimeout(h), n.set(pNn, void 0));
    };
  Zn(u), jn(() => {
    const h = t.icon;
    if (!(!h || typeof h != "string")) {
      if (o(!1), r(null), h.startsWith("data:")) r(h);else if (h.startsWith("https://") || h.startsWith("http://")) fetch(h).then(p => p.blob()).then(p => {
        const f = new FileReader();
        f.onload = () => {
          r(f.result);
        }, f.onerror = g => {
          e?.error("Error loading image", g), o(!0);
        }, f.readAsDataURL(p);
      }).catch(() => {
        o(!0);
      });else if (h.startsWith("vs/")) {
        const p = Gp.asBrowserUri(h).toString(!0);
        fetch(p).then(f => f.blob()).then(f => {
          const g = new FileReader();
          g.onload = () => {
            r(g.result);
          }, g.onerror = () => {
            o(!0);
          }, g.readAsDataURL(f);
        }).catch(() => {
          o(!0);
        });
      }
    }
  });
  const d = () => {
    const h = t.icon,
      p = "14px",
      f = t.iconColor ?? "var(--vscode-icon-foreground)",
      g = _ => (() => {
        var b = Cws();
        return b.style.setProperty("font-size", "14px"), b.style.setProperty("color", "var(--vscode-icon-foreground)"), Wn(() => Lr(b, ni.asClassName(_))), b;
      })();
    return h && typeof h == "object" && "id" in h ? (() => {
      var _ = Cws();
      return _.style.setProperty("font-size", "14px"), f != null ? _.style.setProperty("color", f) : _.style.removeProperty("color"), Wn(() => Lr(_, ni.asClassName(h))), _;
    })() : typeof h == "string" ? s() || !i() ? g(yt.extensions) : (() => {
      var _ = $9g();
      return _.style.setProperty("width", "16px"), _.style.setProperty("height", "16px"), _.style.setProperty("object-fit", "contain"), _.style.setProperty("border-radius", "4px"), Wn(() => So(_, "src", i())), _;
    })() : g(yt.info);
  };
  return (() => {
    var h = G9g(),
      p = h.firstChild;
    h.addEventListener("mouseleave", g => {
      l(!1), u(), g.currentTarget.style.borderColor = "color-mix(in srgb, var(--vscode-editor-foreground) 10%, transparent)";
    }), h.addEventListener("mouseenter", g => {
      t.onDismiss && (u(), n.set(pNn, setTimeout(() => {
        n.set(pNn, void 0), l(!0);
      }, 1e3))), g.currentTarget.style.borderColor = "color-mix(in srgb, var(--vscode-editor-foreground) 25%, transparent)";
    }), h.addEventListener("click", () => t.onClick());
    var f = t.ref;
    return typeof f == "function" ? td(f, h) : t.ref = h, h.style.setProperty("display", "inline-flex"), h.style.setProperty("align-items", "center"), h.style.setProperty("gap", "4px"), h.style.setProperty("font-family", "var(--vscode-font-family)"), h.style.setProperty("white-space", "nowrap"), h.style.setProperty("min-width", "0"), h.style.setProperty("overflow", "hidden"), h.style.setProperty("padding", "5px 8px 5px 8px"), h.style.setProperty("border-radius", "999px"), h.style.setProperty("border", "1px solid color-mix(in srgb, var(--vscode-editor-foreground) 10%, transparent)"), h.style.setProperty("background", "transparent"), h.style.setProperty("cursor", "pointer"), h.style.setProperty("transition", "border-color 0.15s"), je(h, Ie(Bt, {
      get when() {
        return t.icon;
      },
      get children() {
        var g = H9g();
        return g.style.setProperty("flex-shrink", "0"), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), g.style.setProperty("justify-content", "center"), g.style.setProperty("width", "14px"), g.style.setProperty("height", "14px"), je(g, d), g;
      }
    }), p), p.style.setProperty("font-size", "12px"), p.style.setProperty("color", "var(--vscode-descriptionForeground)"), p.style.setProperty("overflow", "hidden"), p.style.setProperty("text-overflow", "ellipsis"), p.style.setProperty("white-space", "nowrap"), je(p, () => t.description), je(h, Ie(Bt, {
      get when() {
        return c();
      },
      get fallback() {
        return Ie(Bt, {
          get when() {
            return t.keybinding;
          },
          children: g => (() => {
            var _ = Cws();
            return _.style.setProperty("font-size", "11px"), _.style.setProperty("color", "color-mix(in srgb, var(--vscode-editor-foreground) 45%, transparent)"), _.style.setProperty("flex-shrink", "0"), je(_, g), _;
          })()
        });
      },
      get children() {
        var g = W9g(),
          _ = g.firstChild;
        return g.addEventListener("mouseleave", b => {
          b.currentTarget.style.opacity = "0.6";
        }), g.addEventListener("mouseenter", b => {
          b.currentTarget.style.opacity = "1";
        }), g.addEventListener("click", b => {
          b.stopPropagation(), t.onDismiss?.();
        }), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), g.style.setProperty("justify-content", "center"), g.style.setProperty("flex-shrink", "0"), g.style.setProperty("margin-left", "2px"), g.style.setProperty("opacity", "0.6"), g.style.setProperty("cursor", "pointer"), _.style.setProperty("font-size", "12px"), _.style.setProperty("color", "var(--vscode-icon-foreground)"), Wn(() => Lr(_, ni.asClassName(yt.close))), g;
      }
    }), null), h;
  })();
}