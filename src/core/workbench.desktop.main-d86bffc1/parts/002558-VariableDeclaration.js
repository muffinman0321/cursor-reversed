var A8y = class {
    constructor(e) {
      this.shouldBlockUriFromReading = e, this.snapshots = [], this.outlineEnrichedUris = new Set(), this.outlineRetryCountByUri = new Map();
    }
    clearSnapshots() {
      this.snapshots = [], this.activeResource = void 0, this.outlineEnrichedUris.clear(), this.outlineRetryCountByUri.clear();
    }
    pruneBlockedSnapshots() {
      this.snapshots = this.snapshots.filter(e => !this.shouldBlockUriFromReading(e.uri));
    }
    getReadableSnapshots() {
      return this.snapshots.filter(e => !this.shouldBlockUriFromReading(e.uri));
    }
    getActiveReadableSnapshot() {
      const e = this.snapshots[0];
      if (!(!e || !this.activeResource || !xc(e.uri, this.activeResource) || this.shouldBlockUriFromReading(e.uri))) return e;
    }
    buildOnFocus(e, t = 50, n = 3) {
      const i = e.editorService?.activeEditor?.resource;
      this.activeResource = i, this.pruneBlockedSnapshots();
      const r = [],
        s = new Set(),
        o = e.editorService?.editors ?? [],
        a = [];
      i && a.push(i);
      for (const p of o) {
        const g = p.resource;
        g && (!i || g.toString() !== i.toString()) && a.push(g);
      }
      const c = e.codeEditorService?.listCodeEditors?.() ?? [];
      for (const p of a) {
        if (r.length >= n) break;
        if (this.shouldBlockUriFromReading(p)) continue;
        const g = p.toString();
        if (s.has(g)) continue;
        const f = c.find(F => F.getModel()?.uri.toString() === g);
        if (!f) {
          const F = e.modelService?.getModel;
          if (F) {
            const H = F(p) ?? F(p.with({
              scheme: "plan-body",
              query: p.toString()
            }));
            if (H) {
              const B = H.getValue(),
                G = zsa(B);
              r.push({
                uri: p,
                fileName: _o(p),
                ranges: [],
                ciBuckets: G
              }), s.add(g);
            }
          }
          continue;
        }
        const v = f.getModel();
        if (!v) continue;
        const b = f.getVisibleRanges?.() ?? [];
        if (b.length === 0) continue;
        let y = Number.POSITIVE_INFINITY,
          w = 0;
        for (const F of b) F.startLineNumber < y && (y = F.startLineNumber), F.endLineNumber > w && (w = F.endLineNumber);
        const E = Math.max(1, y - t),
          x = Math.min(v.getLineCount(), w + t),
          A = {
            startLineNumber: E,
            startColumn: 1,
            endLineNumber: x,
            endColumn: v.getLineMaxColumn(x)
          },
          M = _o(p),
          D = [];
        v.tokenization.forceTokenization(A.endLineNumber);
        for (let F = A.startLineNumber; F <= A.endLineNumber; F++) {
          const H = v.tokenization.getLineTokens(F),
            B = H.getCount();
          let G = 0;
          const j = v.getValueInRange({
            startLineNumber: F,
            startColumn: 1,
            endLineNumber: F,
            endColumn: v.getLineMaxColumn(F)
          });
          for (let q = 0; q < B; q++) {
            const z = H.getStandardTokenType(q),
              Y = H.getEndOffset(q);
            (z & 1) === 0 && D.push(j.substring(G, Y)), G = Y;
          }
        }
        const L = D.join(" "),
          O = zsa(L);
        r.push({
          uri: p,
          fileName: M,
          ranges: b,
          ciBuckets: O
        }), s.add(g);
      }
      const l = 5,
        u = [],
        h = new Set();
      for (const p of r) u.push(p), h.add(p.uri.toString());
      for (const p of this.snapshots) {
        if (this.shouldBlockUriFromReading(p.uri)) continue;
        const g = p.uri.toString();
        if (h.has(g) || (u.push(p), h.add(g)), u.length >= l) break;
      }
      this.snapshots = u;
    }
    getSymbolCompletionSuffix(e) {
      if (e.length < 3) return;
      const t = this.getReadableSnapshots(),
        n = this.getActiveReadableSnapshot(),
        i = c => {
          const l = c.match(/^[A-Za-z0-9_-]+/);
          return l ? l[0] : "";
        };
      if (n) {
        let l = ikr(e, n.ciBuckets).filter(u => u.exactCase === !0);
        if (l.length === 1) {
          const u = l[0],
            h = u.token.slice(e.length);
          if (h.trim().length >= 3) return {
            suffix: h,
            canonical: u.token
          };
        }
      }
      const r = new Map();
      for (let c = 0; c < t.length; c++) {
        const l = t[c],
          u = ikr(e, l.ciBuckets);
        for (const h of u) {
          const p = h.token.toLowerCase(),
            g = r.get(p);
          g ? (h.exactCase && !g.exactCase || h.exactCase === g.exactCase && c < g.mruIndex) && r.set(p, {
            token: h.token,
            exactCase: h.exactCase,
            mruIndex: c
          }) : r.set(p, {
            token: h.token,
            exactCase: h.exactCase,
            mruIndex: c
          });
        }
      }
      let s = Array.from(r.values());
      if (s.length === 0) return;
      if (s.length === 1) {
        const c = s[0],
          l = c.token.slice(e.length);
        return l.trim().length >= 3 ? {
          suffix: l,
          canonical: c.token
        } : void 0;
      }
      const o = s.map(c => c.token.slice(e.length)),
        a = nkr(o);
      if (a.length >= 3) {
        const l = (e + a).toLowerCase(),
          u = s.find(h => h.token.toLowerCase() === l);
        if (u) return {
          suffix: u.token.slice(e.length),
          canonical: u.token
        };
      }
    }
    getActiveViewportUniqueSuffix(e) {
      if (e.length < jIe) return;
      const t = this.getActiveReadableSnapshot();
      if (!t) return;
      const i = ikr(e, t.ciBuckets).filter(r => r.exactCase === !0);
      if (i.length === 1) {
        const r = i[0],
          s = r.token.slice(e.length);
        return s.trim().length >= jIe ? {
          suffix: s,
          canonical: r.token
        } : void 0;
      }
    }
    enrichActiveWithOutline(e) {
      const t = e.editorService?.activeEditor?.resource;
      if (!t || this.shouldBlockUriFromReading(t)) return;
      const n = t.toString();
      if (this.outlineEnrichedUris.has(n)) return;
      const s = (e.codeEditorService?.listCodeEditors?.() ?? []).find(c => c.getModel()?.uri.toString() === n)?.getModel?.();
      if (!s) return;
      const o = (this.outlineRetryCountByUri.get(n) ?? 0) + 1;
      this.outlineRetryCountByUri.set(n, o);
      const a = s;
      e.outlineService.getOrCreate(a, ur.None).then(c => {
        if (this.shouldBlockUriFromReading(t)) return;
        const l = c.asListOfDocumentSymbols();
        if (!l || l.length === 0) {
          o < 3 && setTimeout(() => this.enrichActiveWithOutline(e), 2e3);
          return;
        }
        const u = l.map(p => p.name.split(" ")[0]).filter(p => p && p.length >= 6),
          h = [...new Set(u)];
        for (const p of this.getReadableSnapshots()) for (const g of h) {
          const v = g.toLowerCase().slice(0, 3);
          if (v.length === 3) {
            const b = p.ciBuckets.get(v) ?? [];
            b.length < qsa && b.push(g), p.ciBuckets.set(v, b);
          }
        }
        this.outlineEnrichedUris.add(n);
      }).catch(() => {});
    }
  },
  R8y = new Set(["css", "scss", "sass", "less", "jsx", "tsx", "mjs", "cjs", "json", "mdx", "html", "htm", "yaml", "yml", "xml", "svg", "png", "jpg", "jpeg", "gif", "bmp", "ico", "csv", "pdf", "toml", "ini", "env", "txt", "map", "sql", "vue", "wasm", "proto", "java", "class", "conf", "lock", "cpp", "hpp", "cxx", "hxx", "kts", "svelte", "astro"]),
  M8y = (e, t) => {
    const n = e.match(/([A-Za-z0-9_-]+)\.([a-z]{3,5})$/);
    if (!n) return !1;
    const i = n[2];
    return i === t.toLowerCase() && R8y.has(i);
  },
  D8y = 100,
  oQp = 2e5,
  P8y = "composer_autocomplete_lsp_killswitch",
  aQp = e => {
    const t = e.match(/[A-Za-z0-9_-]+$/);
    return t ? t[0] : "";
  },
  L8y = (e, t) => {
    const n = Math.min(e.length, t.length),
      i = e.toLowerCase(),
      r = t.toLowerCase();
    for (let s = n; s > 0; s--) if (i.slice(-s) === r.slice(0, s)) return s;
    return 0;
  },
  N8y = e => {
    const t = xr(),
      [n] = jF(t.storageService, "composerAutocompleteHeuristicsEnabled");
    if (!He(() => n() === !0)()) return null;
    const [r] = Fb();
    let s = !1,
      o = !1,
      a = !1,
      c = "";
    const l = new A8y(Y => !s || t.cursorIgnoreService.shouldBlockUriFromReading(Y));
    let u, h;
    const p = () => {
        h && (h.dispose(), h = void 0);
        const Y = t.codeEditorService.getActiveCodeEditor?.();
        Y && (h = Y.onDidScrollChange(() => {
          o === !0 && (u !== void 0 && (clearTimeout(u), u = void 0), u = window.setTimeout(() => {
            const Z = {
              codeEditorService: t.codeEditorService,
              editorService: t.editorService,
              workspaceContextService: t.workspaceContextService,
              modelService: t.modelService
            };
            l.buildOnFocus(Z, 50, 5);
          }, 150));
        }));
      },
      g = () => {
        const Y = {
          codeEditorService: t.codeEditorService,
          editorService: t.editorService,
          workspaceContextService: t.workspaceContextService,
          modelService: t.modelService
        };
        l.buildOnFocus(Y, 50, 5);
      };
    Rn(() => {
      a = !0;
    }), t.cursorIgnoreService.addOnCursorIgnoreLoadedCallback(() => {
      a || (s = !0, o && g());
    }), sn(() => {
      const Y = t.cursorIgnoreService.onDidCursorIgnoreChange(() => {
        l.clearSnapshots(), hsa(r), c = "", s && o && g();
      });
      Rn(() => {
        Y.dispose();
      });
    }), sn(() => {
      const Y = t.editorService.onWillOpenEditor(() => {
        g();
      });
      Rn(() => {
        Y.dispose();
      });
    }), sn(() => {
      const Y = t.editorService.onDidActiveEditorChange(() => {
        t.experimentService?.checkFeatureGate?.(P8y, {
          disableExposureLog: !1
        }) === !0 || l.enrichActiveWithOutline({
          codeEditorService: t.codeEditorService,
          editorService: t.editorService,
          outlineService: t.outlineService
        }), p();
      });
      Rn(() => {
        Y.dispose();
      });
    }), sn(() => {
      p();
    });
    let f,
      v = !1,
      b = !1,
      y = new Map();
    const w = new Set(),
      E = Y => {
        if (Y.length < 6 || /^[A-Z][a-z]+$/.test(Y)) return !1;
        const Z = Y.includes("_") || Y.includes("-"),
          X = /[a-z][A-Z]/.test(Y),
          K = /^[A-Z][A-Z0-9_-]*$/.test(Y);
        return Z || X || K;
      },
      x = Y => {
        if (!E(Y)) return;
        const Z = Y.toLowerCase();
        if (w.has(Z)) return;
        w.add(Z);
        const X = Z.slice(0, 3);
        if (X.length === 3) {
          const K = y.get(X) ?? [];
          K.length < qsa && K.push(Y), y.set(X, K);
        }
      },
      A = Y => {
        const Z = Y.length;
        let X = Y;
        Z > oQp && (X = Y.slice(Z - oQp));
        const K = zsa(X, E);
        y = new Map(K), w.clear();
        for (const Q of y.values()) for (const te of Q) w.add(te.toLowerCase());
      };
    sn(() => {
      v = e.isMentionsMenuOpen();
    }), sn(() => {
      b = e.isGenerating();
    });
    const M = () => xXp(r),
      D = () => {
        hsa(r), c = "";
      },
      L = () => AXp(r),
      O = () => {
        const Y = Qp();
        for (const Z of Y.getAllTextNodes()) tOe(Z) && Z.remove();
      },
      F = (Y, Z, X) => {
        const K = Qp();
        let Q;
        for (const ce of K.getAllTextNodes()) if (tOe(ce)) {
          Q = ce;
          break;
        }
        if (Y.trim().length === 0) {
          Q && Q.remove();
          return;
        }
        if (Q && Q.getTextContent() === Y) return;
        O();
        const ee = _Fb(structuredClone(Y));
        X && ee.setCanonicalSuggestion(structuredClone(X)), Z && ee.setPendingFileMention({
          name: Z.name,
          relativePath: Z.relativePath,
          uri: Z.uri,
          typedFragmentLength: Z.typedFragmentLength
        });
        let ne = !1;
        const oe = dl();
        if (kc(oe) && oe.isCollapsed()) {
          const ce = oe.anchor.getNode();
          _l(ce) && (ce.insertAfter(ee), ne = !0);
        }
        if (ne) {
          c = L();
          try {
            const ce = Z ? "file" : "symbol";
            t.analyticsService.trackEvent("composer.autocomplete.heuristic.appeared", {
              type: ce,
              suggestionLength: Y.length,
              fragmentLength: aQp(c).length
            });
          } catch {}
        }
      },
      H = () => {
        let Y = !1;
        return r.update(() => {
          const X = Qp().getAllTextNodes();
          let K;
          const Q = [];
          for (const le of X) tOe(le) ? K = le : Q.push(le);
          const te = dl();
          if (!kc(te) || te.isCollapsed() !== !0 || Q.length === 0) {
            K && (K.remove(), c = "");
            return;
          }
          const ee = te.anchor.getNode(),
            ne = Q[Q.length - 1];
          if (ee !== ne || te.anchor.offset !== ne.getTextContent().length) {
            K && (K.remove(), c = "");
            return;
          }
          if (!K) return;
          const oe = L(),
            ce = c;
          if (oe.length >= ce.length) {
            const le = oe.slice(ce.length);
            if (le.length === 0) {
              Y = !0;
              return;
            }
            if (le.length > 0) {
              const ue = K.getTextContent(),
                de = le.toLowerCase();
              if (ue.toLowerCase().startsWith(de)) {
                const fe = ue.slice(le.length);
                fe.length === 0 ? K.remove() : K.setTextContent(fe), c = oe, Y = !0;
                return;
              }
            }
          }
          K.remove(), c = "";
        }, {
          tag: Wjn
        }), Y;
      },
      B = () => {
        f !== void 0 && (clearTimeout(f), f = void 0), f = window.setTimeout(() => {
          let Y = !1,
            Z = !1,
            X = "",
            K = "";
          if (r.getEditorState().read(() => {
            const te = dl();
            if (kc(te) && te.isCollapsed()) {
              const ne = Qp().getAllTextNodes(),
                oe = ne.filter(ue => !tOe(ue)),
                ce = oe.length > 0 ? oe[oe.length - 1] : null,
                le = te.anchor.getNode();
              if (ce && _l(le)) {
                Y = le === ce && te.anchor.offset === ce.getTextContent().length, K = ce.getTextContent();
                const ue = K.match(/[A-Za-z0-9_-]+$/);
                X = ue ? ue[0] : "";
              }
              Z = ne.some(ue => tOe(ue));
            }
          }), !Y || v || b || Z || X.length === 0 || !s || M8y(K, X)) return;
          const Q = x8y(X, {
            vs: t,
            snapshotProvider: l,
            promptBuckets: y
          });
          Q && r.update(() => {
            F(Q.suffix, Q.meta, Q.canonical);
          }, {
            tag: Wjn
          });
        }, D8y);
      };
    sn(() => {
      const Y = r.registerUpdateListener(({
        tags: Z
      }) => {
        if (Z.has(Wjn)) return;
        H() || B(), r.getEditorState().read(() => {
          const K = dl();
          if (kc(K) && K.isCollapsed()) {
            const Q = K.anchor.getNode();
            if (_l(Q)) {
              const te = Q.getTextContent(),
                ee = K.anchor.offset,
                ne = te.slice(0, ee),
                oe = ne.slice(-1);
              if (/\s|[.,;:!?()\[\]{}]/.test(oe)) {
                const le = ne.slice(0, -1).match(/[A-Za-z0-9_-]+$/),
                  ue = le ? le[0] : "";
                ue.length > 0 && x(ue);
              }
            }
          }
        });
      });
      Rn(Y);
    });
    const G = r.registerCommand(tNn, () => {
        o = !0;
        const Y = {
          codeEditorService: t.codeEditorService,
          editorService: t.editorService,
          workspaceContextService: t.workspaceContextService,
          modelService: t.modelService
        };
        return l.buildOnFocus(Y, 50, 5), setTimeout(() => {
          A(L());
        }, 0), p(), !1;
      }, Bf),
      j = r.registerCommand(b8e, Y => {
        const Z = M();
        return Z ? (r.update(() => {
          const X = Z.getTextContent(),
            K = Z.getPendingFileMention?.(),
            Q = K ? "file" : "symbol",
            te = aQp(c).length;
          try {
            t.analyticsService.trackEvent("composer.autocomplete.heuristic.accepted", {
              type: Q,
              suggestionLength: X.length,
              fragmentLength: te
            });
          } catch {}
          const ee = Qp();
          if (K !== void 0 && K.name !== void 0) {
            const de = ee.getAllTextNodes().filter(fe => !tOe(fe)),
              pe = de[de.length - 1];
            if (_l(pe)) {
              const fe = pe.getTextContent(),
                me = L8y(fe, K.name);
              me > 0 && fe.length >= me && pe.setTextContent(fe.slice(0, fe.length - me)), Z.remove();
              const Ce = K.uri ? Ae.revive(K.uri) : void 0,
                ye = new hw(K.name, void 0, Xr.file, 10, Ce ? {
                  uri: Ce
                } : void 0, void 0, K.relativePath),
                ke = Ce ? w1(t.modelService, t.languageService, Ce) : ["file-icon"],
                Re = K.relativePath ?? K.name,
                Ne = GEe(K.name, void 0, void 0, Xr.file, void 0, void 0, ye, void 0, Re);
              Ne.metadata ? Ne.metadata.iconClasses = ke : Ne.metadata = {
                iconClasses: ke
              }, pe.insertAfter(Ne);
              const Ke = q_(" ");
              Ne.insertAfter(Ke), Ke.select(), O();
              return;
            }
          }
          const ne = Z.getCanonicalSuggestion();
          if (ne !== void 0) {
            let ue = Z.getPreviousSibling(),
              de = null;
            for (; ue;) {
              if (tOe(ue)) {
                ue = ue.getPreviousSibling();
                continue;
              }
              if (_l(ue)) {
                de = ue;
                break;
              }
              ue = ue.getPreviousSibling();
            }
            const pe = Z.getTextContent();
            let fe = "";
            if (de) {
              const Ce = de.getTextContent().match(/[A-Za-z0-9_-]+$/);
              fe = Ce ? Ce[0] : "";
            }
            if (E8y(fe, pe, ne) && de) {
              const Ce = de.getTextContent();
              if (Ce.length >= fe.length) {
                de.setTextContent(Ce.slice(0, Ce.length - fe.length));
                const ye = q_(ne);
                Z.replace(ye), O();
                const ke = ye.getTextContent().length;
                ye.select(ke, ke);
                return;
              }
            }
          }
          const oe = Z.getTextContent(),
            ce = q_(oe);
          Z.replace(ce), O();
          const le = ce.getTextContent().length;
          ce.select(le, le);
        }), Y.preventDefault(), Y.stopPropagation(), r.focus(), B(), !0) : !1;
      }, uLe),
      q = r.registerCommand(Q1e, Y => M() ? (D(), Y.preventDefault(), Y.stopPropagation(), !0) : !1, Bf),
      z = r.registerCommand(yWi, () => (o = !1, u !== void 0 && (clearTimeout(u), u = void 0), D(), y.clear(), w.clear(), !1), Bf);
    return Rn(() => {
      j(), q(), G(), z(), f !== void 0 && clearTimeout(f), u !== void 0 && clearTimeout(u), h && (h.dispose(), h = void 0), D();
    }), sn(() => {
      (e.isMentionsMenuOpen() || e.isGenerating()) && D();
    }), null;
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), ho(), Si(), hi(), Ar(), b_();
var Ksa = Et("<span>"),
  O8y = Et('<img alt="Notification icon">'),
  F8y = Et("<div>"),
  B8y = Et("<span title=Dismiss><span>"),
  U8y = Et("<button class=composer-action-notification><span>"),
  Ysa = To(null),
  Xsa = To(!1),
  Zsa = To(!1),
  Zjn = To(void 0);
function Den(e) {
  const t = gk(WEe) ? xr().composerLogService : void 0,
    n = Ug();
  n.set(Ysa, null), n.set(Xsa, !1), n.set(Zsa, !1), n.set(Zjn, void 0);
  const i = $a(n, Ysa),
    r = p => n.set(Ysa, p),
    s = $a(n, Xsa),
    o = p => n.set(Xsa, p),
    a = $a(n, Zsa),
    c = p => n.set(Zsa, p),
    l = () => a() && !!e.onDismiss,
    u = () => {
      const p = n.get(Zjn);
      p !== void 0 && (clearTimeout(p), n.set(Zjn, void 0));
    };
  Rn(u), sn(() => {
    const p = e.icon;
    if (!(!p || typeof p != "string")) {
      if (o(!1), r(null), p.startsWith("data:")) r(p);else if (p.startsWith("https://") || p.startsWith("http://")) fetch(p).then(g => g.blob()).then(g => {
        const f = new FileReader();
        f.onload = () => {
          r(f.result);
        }, f.onerror = v => {
          t?.error("Error loading image", v), o(!0);
        }, f.readAsDataURL(g);
      }).catch(() => {
        o(!0);
      });else if (p.startsWith("vs/")) {
        const g = $d.asBrowserUri(p).toString(!0);
        fetch(g).then(f => f.blob()).then(f => {
          const v = new FileReader();
          v.onload = () => {
            r(v.result);
          }, v.onerror = () => {
            o(!0);
          }, v.readAsDataURL(f);
        }).catch(() => {
          o(!0);
        });
      }
    }
  });
  const h = () => {
    const p = e.icon,
      g = "14px",
      f = e.iconColor ?? "var(--vscode-icon-foreground)",
      v = b => (() => {
        var y = Ksa();
        return y.style.setProperty("font-size", "14px"), y.style.setProperty("color", "var(--vscode-icon-foreground)"), Dn(() => Ki(y, Ft.asClassName(b))), y;
      })();
    return p && typeof p == "object" && "id" in p ? (() => {
      var b = Ksa();
      return b.style.setProperty("font-size", "14px"), f != null ? b.style.setProperty("color", f) : b.style.removeProperty("color"), Dn(() => Ki(b, Ft.asClassName(p))), b;
    })() : typeof p == "string" ? s() || !i() ? v(Oe.extensions) : (() => {
      var b = O8y();
      return b.style.setProperty("width", "16px"), b.style.setProperty("height", "16px"), b.style.setProperty("object-fit", "contain"), b.style.setProperty("border-radius", "4px"), Dn(() => Bs(b, "src", i())), b;
    })() : v(Oe.info);
  };
  return (() => {
    var p = U8y(),
      g = p.firstChild;
    p.addEventListener("mouseleave", v => {
      c(!1), u(), v.currentTarget.style.borderColor = "color-mix(in srgb, var(--vscode-editor-foreground) 10%, transparent)";
    }), p.addEventListener("mouseenter", v => {
      e.onDismiss && (u(), n.set(Zjn, setTimeout(() => {
        n.set(Zjn, void 0), c(!0);
      }, 1e3))), v.currentTarget.style.borderColor = "color-mix(in srgb, var(--vscode-editor-foreground) 25%, transparent)";
    }), p.addEventListener("click", () => e.onClick());
    var f = e.ref;
    return typeof f == "function" ? ou(f, p) : e.ref = p, p.style.setProperty("display", "inline-flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("gap", "4px"), p.style.setProperty("font-family", "var(--vscode-font-family)"), p.style.setProperty("white-space", "nowrap"), p.style.setProperty("min-width", "0"), p.style.setProperty("overflow", "hidden"), p.style.setProperty("padding", "5px 8px 5px 8px"), p.style.setProperty("border-radius", "999px"), p.style.setProperty("border", "1px solid color-mix(in srgb, var(--vscode-editor-foreground) 10%, transparent)"), p.style.setProperty("background", "transparent"), p.style.setProperty("cursor", "pointer"), p.style.setProperty("transition", "border-color 0.15s"), Fe(p, _e(Dt, {
      get when() {
        return e.icon;
      },
      get children() {
        var v = F8y();
        return v.style.setProperty("flex-shrink", "0"), v.style.setProperty("display", "flex"), v.style.setProperty("align-items", "center"), v.style.setProperty("justify-content", "center"), v.style.setProperty("width", "14px"), v.style.setProperty("height", "14px"), Fe(v, h), v;
      }
    }), g), g.style.setProperty("font-size", "12px"), g.style.setProperty("color", "var(--vscode-descriptionForeground)"), g.style.setProperty("overflow", "hidden"), g.style.setProperty("text-overflow", "ellipsis"), g.style.setProperty("white-space", "nowrap"), Fe(g, () => e.description), Fe(p, _e(Dt, {
      get when() {
        return l();
      },
      get fallback() {
        return _e(Dt, {
          get when() {
            return e.keybinding;
          },
          children: v => (() => {
            var b = Ksa();
            return b.style.setProperty("font-size", "11px"), b.style.setProperty("color", "color-mix(in srgb, var(--vscode-editor-foreground) 45%, transparent)"), b.style.setProperty("flex-shrink", "0"), Fe(b, v), b;
          })()
        });
      },
      get children() {
        var v = B8y(),
          b = v.firstChild;
        return v.addEventListener("mouseleave", y => {
          y.currentTarget.style.opacity = "0.6";
        }), v.addEventListener("mouseenter", y => {
          y.currentTarget.style.opacity = "1";
        }), v.addEventListener("click", y => {
          y.stopPropagation(), e.onDismiss?.();
        }), v.style.setProperty("display", "flex"), v.style.setProperty("align-items", "center"), v.style.setProperty("justify-content", "center"), v.style.setProperty("flex-shrink", "0"), v.style.setProperty("margin-left", "2px"), v.style.setProperty("opacity", "0.6"), v.style.setProperty("cursor", "pointer"), b.style.setProperty("font-size", "12px"), b.style.setProperty("color", "var(--vscode-icon-foreground)"), Dn(() => Ki(b, Ft.asClassName(Oe.close))), v;
      }
    }), null), p;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), Jw(), Tg();
var $8y = Et("<div><div><div><span></span></div><div><div></div></div><div><button type=button aria-label=Dismiss><span>");
function cQp(e) {
  const t = xr(),
    [n, i] = $t(!1),
    r = () => {
      i(!0), setTimeout(() => {
        t.mcpInstallationService.clearMCPSuccessNotification(), i(!1);
      }, 200);
    };
  return (() => {
    var s = $8y(),
      o = s.firstChild,
      a = o.firstChild,
      c = a.firstChild,
      l = a.nextSibling,
      u = l.firstChild,
      h = l.nextSibling,
      p = h.firstChild,
      g = p.firstChild;
    return s.style.setProperty("position", "relative"), s.style.setProperty("margin-top", "8px"), s.style.setProperty("margin-bottom", "6px"), s.style.setProperty("width", "100%"), s.style.setProperty("box-sizing", "border-box"), s.style.setProperty("font-family", "var(--vscode-font-family)"), s.style.setProperty("transition", "opacity 0.2s ease-out"), o.style.setProperty("position", "relative"), o.style.setProperty("background-color", "var(--vscode-input-background)"), o.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), `${rLn}px` != null ? o.style.setProperty("border-radius", `${rLn}px`) : o.style.removeProperty("border-radius"), o.style.setProperty("padding", "0.5rem"), o.style.setProperty("min-height", "36px"), o.style.setProperty("display", "flex"), o.style.setProperty("align-items", "center"), o.style.setProperty("gap", "12px"), o.style.setProperty("box-sizing", "border-box"), a.style.setProperty("flex-shrink", "0"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("width", "20px"), a.style.setProperty("height", "20px"), a.style.setProperty("background-color", "var(--vscode-input-background)"), a.style.setProperty("line-height", "20px"), c.style.setProperty("font-size", "14px"), c.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), c.style.setProperty("line-height", "1"), l.style.setProperty("flex", "1"), l.style.setProperty("min-width", "0"), l.style.setProperty("display", "flex"), l.style.setProperty("flex-direction", "column"), l.style.setProperty("gap", "4px"), u.style.setProperty("font-size", "12px"), u.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), u.style.setProperty("line-height", "1.3"), u.style.setProperty("white-space", "nowrap"), u.style.setProperty("overflow", "hidden"), u.style.setProperty("text-overflow", "ellipsis"), Fe(u, () => e.message), h.style.setProperty("flex-shrink", "0"), h.style.setProperty("display", "flex"), h.style.setProperty("align-items", "center"), h.style.setProperty("gap", "8px"), Fe(h, _e(Od, {
      variant: "primary",
      disabled: !0,
      style: {
        "font-size": "12px",
        padding: "2px 8px",
        "white-space": "nowrap",
        color: "white",
        visibility: "hidden"
      },
      children: "Enable"
    }), p), p.addEventListener("blur", f => {
      f.currentTarget.style.backgroundColor = "transparent";
    }), p.addEventListener("focus", f => {
      f.currentTarget.style.backgroundColor = "var(--vscode-toolbar-hoverBackground)";
    }), p.addEventListener("mouseleave", f => {
      f.currentTarget.style.backgroundColor = "transparent";
    }), p.addEventListener("mouseenter", f => {
      f.currentTarget.style.backgroundColor = "var(--vscode-toolbar-hoverBackground)";
    }), p.addEventListener("click", r), p.style.setProperty("background", "transparent"), p.style.setProperty("border", "none"), p.style.setProperty("padding", "2px"), p.style.setProperty("cursor", "pointer"), p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("justify-content", "center"), p.style.setProperty("border-radius", "4px"), p.style.setProperty("transition", "background-color 0.2s"), g.style.setProperty("font-size", "14px"), g.style.setProperty("color", "var(--vscode-icon-foreground)"), Dn(f => {
      var v = n() ? 0 : 1,
        b = Ft.asClassName(Oe.check),
        y = Ft.asClassName(Oe.close);
      return v !== f.e && ((f.e = v) != null ? s.style.setProperty("opacity", v) : s.style.removeProperty("opacity")), b !== f.t && Ki(c, f.t = b), y !== f.a && Ki(g, f.a = y), f;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
I(), ti();
var lQp = pR({
    isStandalone: () => !1,
    hasScrollInset: () => !1,
    cloudAgentResubmitGateEnabled: () => !1,
    switchModeAcceptKeybinding: () => {},
    firstUnreadBubbleId: () => {}
  }),
  uat = pR(() => {}),
  uQp = pR(),
  dQp = pR(),
  H8y = pR(),
  W8y = pR();
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), qn(), v0(), ho(), Jw(), bL(), Sae(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Si(), Ar(), ti(), ho();
var G8y = Et("<div>"),
  j8y = Et("<div class=cursor-modal-backing><div><div class=cursor-modal-interior>"),
  VIe = e => {
    const t = pEt();
    return il(() => {
      const n = i => {
        i.key === "Escape" && e.closeModal();
      };
      t.window.addEventListener("keydown", n), Rn(() => {
        t.window.removeEventListener("keydown", n);
      });
    }), (() => {
      var n = j8y(),
        i = n.firstChild,
        r = i.firstChild;
      return n.addEventListener("click", s => {
        s.stopPropagation(), !e.disableClickOff && e.closeModal();
      }), i.addEventListener("click", s => {
        s.stopPropagation();
      }), Boe(i, Fk({
        get class() {
          return `cursor-overlay-div cursor-modal-container ${e.center ? "cursor-center" : ""}`;
        }
      }, () => e.extras, {
        get style() {
          return {
            ...e.extras?.style,
            ...(e.balanceSides ? {
              "padding-right": "24px"
            } : {})
          };
        }
      }), !1, !0), Fe(r, _e(Dt, {
        get when() {
          return !e.disableX;
        },
        get children() {
          var s = G8y();
          return s.addEventListener("click", () => {
            e.closeModal();
          }), Dn(o => {
            var a = ["cursor-modal-dismiss", Ft.asClassName(Oe.x)].join(" "),
              c = e.xOpacity;
            return a !== o.e && Ki(s, o.e = a), c !== o.t && ((o.t = c) != null ? s.style.setProperty("opacity", c) : s.style.removeProperty("opacity")), o;
          }, {
            e: void 0,
            t: void 0
          }), s;
        }
      }), null), Fe(r, () => e.children, null), Dn(s => {
        var o = `rgba(0, 0, 0, ${e.backOpacity ?? .2})`,
          a = e.interiorStyle;
        return o !== s.e && ((s.e = o) != null ? n.style.setProperty("background-color", o) : n.style.removeProperty("background-color")), s.t = Oa(r, a, s.t), s;
      }, {
        e: void 0,
        t: void 0
      }), n;
    })();
  };
q1t();
var V8y = Et('<div class="flex gap-1.5 items-start flex-wrap">'),
  q8y = Et('<div class="text-[12px] select-text [color:var(--vscode-foreground)] min-w-0">'),
  z8y = Et("<div class=composer-warning-popup-children>"),
  K8y = Et("<div><div>"),
  Qsa = Et("<div>"),
  Y8y = Et("<div class=composer-error-title>"),
  X8y = Et('<div class="flex gap-1 items-center flex-1">'),
  Jsa = Et("<span class=composer-warning-button-text>"),
  Z8y = Et('<div class="flex flex-col gap-4 composer-warning-modal-content"tabindex=-1>'),
  Q8y = Et("<div tabindex=-1>"),
  J8y = Et('<div class="absolute inset-0 z-10 pointer-events-none">'),
  e7y = VI(fIe);