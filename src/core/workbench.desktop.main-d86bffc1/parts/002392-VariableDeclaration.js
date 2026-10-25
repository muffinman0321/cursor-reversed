var GFb = e => {
    const [t] = Fb(),
      n = t.registerCommand(pLe, i => i.repeat ? !0 : e.isMentionsMenuOpen() || e.submitOnCmdEnter || i.shiftKey && !i.altKey || e.handleSubmit(i) === "do-not-stop-propagation" ? !1 : (i.preventDefault(), !0), uLe);
    return Rn(() => {
      n();
    }), null;
  },
  jFb = () => {
    const [e] = Fb(),
      t = e.registerCommand(pLe, n => !n.shiftKey || n.altKey ? !1 : (n.preventDefault(), e.update(() => {
        const i = dl();
        if (!kc(i)) return;
        const r = i.anchor,
          s = r.getNode();
        if (i.isCollapsed() && _l(s) && s.isToken() && r.offset === s.getTextContentSize()) {
          const o = s.getParent();
          if (Yc(o) && !o.isInline()) {
            const a = Lx(),
              c = q_("");
            a.append(c), o.insertAfter(a), c.select(0, 0);
            return;
          }
        }
        i.insertParagraph();
      }), !0), phe);
    return Rn(() => {
      t();
    }), null;
  },
  VFb = e => {
    const [t] = Fb(),
      n = xr();
    let i = !1;
    const r = Rh(n.storageService, "copyPasteMentions");
    function s(v) {
      const b = v.selectionStartLineNumber,
        y = v.positionLineNumber;
      return b === y ? `${b}` : `${b}-${y}`;
    }
    function o(v) {
      const b = Ae.from(v.uri),
        y = _o(b);
      return `${y && y.trim().length > 0 ? y : "code block"} (${s(v.range)})`;
    }
    function a(v, b) {
      return `${b ?? "Terminal"} (${s(v.range)})`;
    }
    function c(v, b, y, w) {
      const E = zn();
      return v.uuid = E, t.update(() => {
        const x = dl();
        if (kc(x)) {
          const A = {
              type: C1.Code,
              selectionWithoutUuid: {
                ...v,
                uuid: void 0
              }
            },
            M = GEe(b, void 0, void 0, y, A, E, void 0, void 0, w),
            D = q_(" ");
          x.insertNodes([M, D]), D.select();
        }
      }), E;
    }
    const l = v => {
        e.source === "chat" && n.tooltipService.registerEvent("chat.paste");
        let b = v.clipboardData?.getData("Text");
        const y = B => B.trim().includes(" ") ? !1 : URL.parse(B)?.hostname.includes(".") === !0,
          w = B => {
            const j = /https:\/\/[^\s<>"{}|\\^`]+/gi.exec(B);
            if (j) {
              const q = j[0];
              if (y(q)) return q;
            }
          },
          E = () => {
            if (b && b.length < 1e4) {
              const B = w(b);
              B && n.mcpWellKnownDetectionService.checkUrlAndSuggestInstallation(B, e.composerDataHandle?.data.composerId);
            }
          },
          x = Array.from(v.clipboardData?.types ?? []),
          A = v.clipboardData?.getData("text/html") ?? "",
          M = x.includes("application/x-lexical-editor"),
          D = A.includes("data-lexical-mention"),
          L = n.uiOverlayService.lastCopyData,
          O = vFb({
            lastCopyData: L,
            pastedText: b,
            disableSelectionCopyPaste: e.disableSelectionCopyPaste
          }),
          F = b && b.includes(`
`);
        if (!i && F && !M && !D && !O) {
          v.preventDefault();
          const B = b.split(/\r?\n/);
          return t.update(() => {
            const G = dl();
            if (kc(G)) {
              G.insertText(B[0]);
              for (let j = 1; j < B.length; j++) G.insertParagraph(), B[j] && G.insertText(B[j]);
            }
          }), E(), !0;
        }
        if (!i && (M || D)) {
          if (M) {
            const B = v.clipboardData?.getData("application/x-lexical-editor");
            if (B) {
              v.preventDefault();
              try {
                const G = JSON.parse(B);
                return Array.isArray(G.nodes) && t.update(() => {
                  const j = dl();
                  if (!j) return;
                  const q = s2p(G.nodes);
                  kc(j) && q.length > 0 && qKo(t, q, j);
                }), !0;
              } catch {}
            }
          }
          return !1;
        }
        if (!i && O && L) {
          v.preventDefault();
          const B = e.insertTerminalSelection,
            G = e.insertSelection,
            j = () => {
              t.update(() => {
                const q = dl();
                kc(q) && b && q.insertText(b);
              });
            };
          return NJg(L).then(async q => {
            if (q) {
              const z = q.text.trim(),
                Y = q.uri ? Ae.revive(q.uri) : void 0;
              if (z.startsWith("```bash") && B !== void 0 && Y?.scheme === ft.vscodeTerminal && Y) {
                const X = await n.terminalService.getTerminalFilePathFromResource(Y);
                let K;
                if (q.range) {
                  const Q = q.range.selectionStartLineNumber + bHe,
                    te = q.range.positionLineNumber + bHe;
                  Q === te ? K = `${X}:${Q}` : K = `${X}:${Q}-${te}`;
                } else K = X;
                c(q, a(q, n.terminalService.activeInstance?.title), Xr.terminal_selection, K), B(q);
              } else c(q, o(q), Xr.file), G(q);
            } else j();
          }).catch(() => {
            j();
          }), !0;
        }
        if (i && b) return v.preventDefault(), t.update(() => {
          const B = dl();
          kc(B) && B.insertText(b);
        }), E(), !0;
        if (b !== void 0 && b.includes("@")) {
          for (let B = 0; B < b.length; B++) {
            const G = b.charAt(B);
            if (G === "@") {
              const j = b.slice(B),
                q = dl();
              if (q === null) return !1;
              const Y = r.get().slice().reverse().find(Z => j.startsWith(Z.displayName));
              if (Y) {
                const Z = Y.displayName.replace(/^@/, "");
                if (Y.selection.type === C1.Code) {
                  const X = GEe(Z, void 0, void 0, Xr.code, Y.selection);
                  q.insertNodes([X]), e.addCode({
                    ...Y.selection.selectionWithoutUuid,
                    uuid: X.storedKey
                  }), B += Y.displayName.length - 1;
                } else if (Y.selection.type === C1.File) {
                  const X = GEe(Z, void 0, void 0, Xr.file, Y.selection),
                    K = Y.selection.selectionWithoutUuid;
                  if (K.uri) {
                    const Q = Ae.from(K.uri),
                      te = w1(n.modelService, n.languageService, Q);
                    X.metadata && (X.metadata.iconClasses = te);
                  }
                  q.insertNodes([X]), e.addFile({
                    ...Y.selection.selectionWithoutUuid,
                    uuid: X.storedKey
                  }), B += Y.displayName.length - 1;
                } else if (Y.selection.type === C1.Folder) {
                  if (e.supportsFolder) {
                    const X = GEe(Z, void 0, void 0, Xr.folder, Y.selection),
                      K = Y.selection.selectionWithoutUuid;
                    if (K.relativePath) {
                      const Q = K.relativePath,
                        te = n.workspaceContextService.getWorkspaceFolder(Ae.file(Q))?.uri ?? Ae.file(Q),
                        ee = w1(n.modelService, n.languageService, te);
                      X.metadata && (X.metadata.iconClasses = ee);
                    }
                    q.insertNodes([X]), e.addFolder({
                      ...Y.selection.selectionWithoutUuid,
                      uuid: X.storedKey
                    }), B += Y.displayName.length - 1;
                  } else B += Y.displayName.length;
                } else if (Y.selection.type === C1.GitDiff) {
                  const X = GEe(Z, void 0, void 0, Xr.git_diff, Y.selection);
                  switch (q.insertNodes([X]), Y.selection.diff) {
                    case Ite.TO_HEAD:
                      e.insertGitDiff();
                      break;
                    case Ite.TO_MAIN_FROM_BRANCH:
                      e.insertDiffToMain();
                      break;
                  }
                  B += Y.displayName.length - 1;
                } else eN(Y.selection);
              } else q.insertText("@");
            } else {
              const j = dl();
              if (j === null) return !1;
              j.insertText(G);
            }
          }
          return v.preventDefault(), v.stopPropagation(), !0;
        }
        const H = Array.from(v.clipboardData?.items || []).find(B => B.kind === "file");
        if (H) {
          v.preventDefault();
          const B = H.getAsFile();
          if (B) {
            const G = B.name;
            return t.update(() => {
              const j = dl();
              j !== null && j.insertText(G);
            }), !0;
          }
        } else if (e.supportsLink && !e.isMentionsMenuOpen() && b !== void 0 && b.length < 2e3 && y(b)) return v.preventDefault(), t.update(() => {
          if (!b) return;
          const B = GEe(b, void 0, void 0, Xr.link),
            G = q_(" "),
            j = dl();
          j !== null && (j.insertNodes([B, G]), G.select(), e.insertLink({
            url: b,
            uuid: B.storedKey
          }));
        }), n.mcpWellKnownDetectionService.checkUrlAndSuggestInstallation(b, e.composerDataHandle?.data.composerId), !0;
        return E(), !1;
      },
      u = t.registerCommand(qet, v => l(v), uLe),
      h = t.registerCommand(zZs, v => (v.metaKey || v.ctrlKey) && v.shiftKey ? (v.preventDefault(), t.getRootElement() && (i = !0, n.window.document.execCommand("paste"), setTimeout(() => {
        i = !1;
      }, 100)), !0) : !1, uLe),
      p = v => (b, y) => {
        if (!(b instanceof ClipboardEvent)) return v;
        const w = b.clipboardData;
        if (!w) return !1;
        let E = "",
          x = null,
          A = null,
          M = !1,
          D = !1;
        const L = new Map();
        if (t.getEditorState().read(() => {
          const O = H => {
              if (Prt(H)) {
                const B = H.metadata?.selection;
                if (mUu(B)) {
                  const G = "@" + H.getTextContent().replace(/^@/, "");
                  L.set(G, B);
                }
              } else Yc(H) && H.getChildren().forEach(O);
            },
            F = dl();
          F && (M = !0, D = kc(F), F.getNodes().forEach(H => {
            O(H);
          }), x = VKo(t), A = t2p(t), E = F.getTextContent());
        }), !M) return !1;
        if (b.preventDefault(), x !== null && w.setData("text/html", x), A !== null && w.setData("application/x-lexical-editor", A), w.setData("text/plain", E), L.size > 0) {
          const O = Date.now();
          r.set([...r.get().filter(F => !L.has(F.displayName) && F.lastUsedAtUnixMs > O - _Uu), ...Array.from(L, ([F, H]) => ({
            displayName: F,
            selection: H,
            lastUsedAtUnixMs: O
          }))], void 0);
        }
        return v && D && t.update(() => {
          const O = dl();
          kc(O) && O.removeText();
        }), !0;
      },
      g = t.registerCommand(gwt, p(!1), uLe),
      f = t.registerCommand(fwt, p(!0), uLe);
    return Rn(() => {
      u(), h(), g(), f(), r.dispose();
    }), null;
  },
  qFb = e => {
    const [t] = Fb(),
      [n, i] = $t(!1);
    let r;
    const s = () => {
        if (e.setRichText === void 0) return;
        let c;
        if (e.shouldFilterGhostText) {
          const l = t.getEditorState().toJSON(),
            u = h => {
              if (h === null || typeof h != "object") return h;
              if (Array.isArray(h)) return h.map(u).filter(f => f !== null);
              if (h.type === "composer-ghost-text") return null;
              const g = {};
              for (const [f, v] of Object.entries(h)) {
                const b = u(v);
                b !== null && (g[f] = b);
              }
              return g;
            };
          c = JSON.stringify(u(l));
        } else c = JSON.stringify(t.getEditorState());
        c !== r && (r = c, e.setRichText(c));
      },
      o = t.registerTextContentListener(c => {
        const l = yr(() => e.setIsTyping());
        if (l && l(c !== ""), e.setText !== void 0) {
          let h = c;
          e.shouldFilterGhostText && (h = t.getEditorState().read(() => {
            const p = Qp(),
              g = b => {
                if (_l(b)) return b.getType() === "composer-ghost-text" ? "" : b.getTextContent();
                if (oB(b)) return `
`;
                if (Yc(b)) {
                  let y = "";
                  const w = b.getChildren();
                  for (const E of w) y += g(E);
                  return y;
                }
                return "";
              },
              f = p.getChildren(),
              v = [];
            for (const b of f) v.push(g(b));
            return v.join(`
`);
          })), e.setText?.(h), n() || i(!0);
        }
        s();
        const u = t.getRootElement();
        e.setContentHeight && u && e.setContentHeight(u.getBoundingClientRect().height);
      }),
      a = t.registerUpdateListener(({
        dirtyElements: c,
        dirtyLeaves: l
      }) => {
        (c.size > 0 || l.size > 0) && s();
      });
    return sn(() => {
      const c = e.setContentHeight;
      n() && setTimeout(() => {
        const l = t.getRootElement();
        c && l && c(l.getBoundingClientRect().height);
      });
    }), Rn(() => {
      o(), a();
    }), sn(() => {
      const c = t.registerCommand(Q1e, l => e.onEscape ? (e.onEscape(l), !0) : !1, phe);
      Rn(() => {
        c();
      });
    }), null;
  },
  zFb = e => {
    const [t] = Fb(),
      n = e.delegate?.getRichText() || e.initText || "",
      [i, r] = $t(n),
      [s, o] = $t(null);
    let a;
    const c = t.registerTextContentListener(g => {
        const f = t.getEditorState(),
          v = JSON.stringify(f);
        r(v), e.delegate?.setText(g, v);
      }),
      l = g => {
        if (g !== "") {
          if (g.startsWith("{")) try {
            t.setEditorState(t.parseEditorState(g));
            return;
          } catch (f) {
            console.error(f);
          }
          u(g);
        }
      },
      u = g => {
        t.update(() => {
          const f = Qp();
          if (!f.getChildren().every(E => E instanceof S8e ? E.getTextContent() === "" : !1)) return;
          if (g.startsWith("{")) try {
            t.setEditorState(t.parseEditorState(g));
            return;
          } catch (E) {
            console.error(E);
          }
          const y = Lx(),
            w = q_(g);
          y.append(w);
          for (const E of f.getChildren()) E.remove();
          f.append(y), f.selectEnd();
        });
      };
    n.trim() !== "" && l(n);
    let h;
    if (sn(() => {
      h?.(), e.delegate && (h = e.delegate.onSubmit(() => {
        const g = new KeyboardEvent("submit");
        e.onSubmit(g);
      }), Rn(h));
    }), e.delegate) {
      const g = e.delegate.onTextChange((v, b) => {
        (b ?? v) !== i() && u(b ?? v);
      });
      Rn(g);
      const f = e.delegate.onClear(v => {
        if (v?.dontStealFocus === !0) {
          const b = t.parseEditorState('{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}');
          t.setEditorState(b);
          return;
        }
        t.update(() => {
          const b = Qp(),
            y = Lx();
          for (const w of b.getChildren()) w.remove();
          b.append(y), b.selectEnd();
        });
      });
      Rn(f);
    }
    const p = () => {
      e.delegate?.notifyFocus();
    };
    return il(() => {
      const g = t.getRootElement();
      o(g), g.addEventListener("focusin", p);
    }), sn(() => {
      const g = e.inputBoxDelegate,
        f = s();
      f && g !== a && (a?.detachTextAreaElement(f), a = g, g?.registerTextAreaElement(f, t));
    }), Rn(() => {
      const g = s();
      g && g.removeEventListener("focusin", p), a?.detachTextAreaElement(g ?? void 0), a = void 0, c();
    }), null;
  },
  KFb = () => {
    const [e] = Fb(),
      t = xr(),
      n = e.registerRootListener((r, s) => {
        s !== null && s.removeEventListener("contextmenu", i), r !== null && r.addEventListener("contextmenu", i);
      }),
      i = r => {
        r.preventDefault(), r.stopPropagation();
        const s = t.contextMenuService,
          o = [new dr("undo", "Undo", void 0, !0, () => {
            e.dispatchCommand(Ket, void 0);
          }), new dr("redo", "Redo", void 0, !0, () => {
            e.dispatchCommand(Yet, void 0);
          }), new Jc(), new dr("cut", "Cut", void 0, !0, () => {
            t.window.document.execCommand("cut");
          }), new dr("copy", "Copy", void 0, !0, () => {
            t.window.document.execCommand("copy");
          }), new dr("paste", "Paste", void 0, !0, async () => {
            const a = await t.clipboardService.readText(),
              c = new ClipboardEvent("paste", {
                clipboardData: new DataTransfer(),
                bubbles: !0,
                cancelable: !0
              });
            c.clipboardData && a && c.clipboardData.setData("text/plain", a), e.dispatchCommand(qet, c);
          }), new Jc(), new dr("selectAll", "Select All", void 0, !0, () => {
            e.update(() => {
              const a = dl();
              if (kc(a)) {
                mNp(a);
                const c = a.anchor.getNode();
                if (_l(c) && c.isToken()) {
                  const l = Qp();
                  a.anchor.set(l.getKey(), 0, "element");
                }
              }
            });
          })];
        s.showContextMenu({
          getAnchor: () => ({
            x: r.clientX,
            y: r.clientY
          }),
          getActions: () => o,
          getKeyBinding: a => {
            const l = {
              undo: "undo",
              redo: "redo",
              cut: "editor.action.clipboardCutAction",
              copy: "editor.action.clipboardCopyAction",
              paste: "editor.action.clipboardPasteAction",
              selectAll: "editor.action.selectAll"
            }[a.id];
            return l ? t.keybindingService.lookupKeybinding(l) : void 0;
          }
        });
      };
    return Rn(() => {
      n();
    }), null;
  };
I(), Hf(), ti(), xy(), SF(), ho(), b_();
function YFb(e) {
  return vTe(e) ?? e;
}
var PYo = To(-1),
  LYo = To([]),
  NYo = To(""),
  XFb = e => {
    const [t] = Fb(),
      n = xr(),
      i = Ug();
    i.set(PYo, -1), i.set(LYo, []), i.set(NYo, "");
    const r = $a(i, PYo),
      s = p => i.set(PYo, p),
      o = $a(i, LYo),
      a = p => i.set(LYo, p),
      c = $a(i, NYo),
      l = p => i.set(NYo, p);
    sn(() => {
      c().trim() === "" ? a([c(), ...n.aiService.getPreviousPrompts()]) : a(n.aiService.getPreviousPrompts());
    });
    const u = t.registerCommand(f8e, p => {
        if (!p.altKey) return !1;
        const g = t.getRootElement();
        return g !== null && MYo(g) && (r() === o().length - 1 || (r() === -1 && l(g.innerText), s(f => f + 1))), !1;
      }, nE),
      h = t.registerCommand(v8e, p => {
        if (!p.altKey) return !1;
        const g = t.getRootElement();
        return g !== null && DYo(g) && r() !== -1 && s(r() - 1), !1;
      }, nE);
    return sn(() => {
      const p = o().length - 1 - r();
      o().length > 0 && p >= 0 && p < o().length && (e.setText && e.setText(o()[p]), t.update(() => {
        const g = Qp(),
          f = Lx(),
          v = q_(o()[p]);
        f.append(v);
        for (const b of g.getChildren()) b.remove();
        g.append(f), g.selectEnd();
      }));
    }), Rn(() => {
      u(), h();
    }), null;
  },
  kOp = e => {
    const [t] = Fb(),
      n = (i, r, s) => {
        const o = e.setForce;
        let a = !1;
        t.update(() => {
          const c = Qp();
          if (!c.getChildren().every(g => g instanceof S8e ? g.getTextContent() === "" : !1) && !r) return;
          if (r && o?.(!1), s && i.startsWith("{")) {
            if (i === JSON.stringify(t.getEditorState())) {
              a = r === !0;
              return;
            }
            try {
              t.setEditorState(t.parseEditorState(i)), a = !0;
              return;
            } catch (g) {
              console.error(g);
            }
          }
          const h = Lx(),
            p = q_(YFb(i));
          h.append(p);
          for (const g of c.getChildren()) g.remove();
          c.append(h), c.selectEnd(), a = !0;
        }, {
          discrete: !0
        }), a && (t.dispatchCommand(bWi, void 0), e.onDidSetContent?.());
      };
    return sn(() => {
      const i = e.richText !== void 0 && e.richText.startsWith("{");
      e.force && n((i ? e.richText : e.text) ?? "", e.force, i);
    }), [];
  };
VY(), u8n(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), I();
var aot = (e, t) => e.key.toLowerCase() === t.toLowerCase() && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey;
ho(), I(), Hf(), ti(), yC(), b_();
function wOp(e) {
  const {
    type: t
  } = e.getColorTheme();
  return t === ef.DARK || t === ef.HIGH_CONTRAST_DARK;
}
function COp(e, t = .3) {
  return wOp(e) ? `rgba(255,255,255,${t})` : `rgba(0,0,0,${t})`;
}
function TOp(e, t = .14) {
  return wOp(e) ? `rgba(255,255,255,${t})` : `rgba(0,0,0,${t})`;
}
var OYo = To("");
function FYo(e) {
  const t = Ug();
  t.set(OYo, TOp(e));
  const n = $a(t, OYo),
    i = s => t.set(OYo, s),
    r = e.onDidColorThemeChange(() => {
      i(TOp(e));
    });
  return Rn(() => {
    r.dispose();
  }), n;
}
var BYo = To("");
function EOp(e) {
  const t = Ug();
  t.set(BYo, COp(e));
  const n = $a(t, BYo),
    i = s => t.set(BYo, s),
    r = e.onDidColorThemeChange(() => {
      i(COp(e));
    });
  return Rn(() => {
    r.dispose();
  }), n;
}
var UYo = To("");
function ZFb(e, t, n) {
  const i = () => {
      const c = t.getColorTheme().getColor(e);
      return (n ? n(c) : c)?.toString() ?? "";
    },
    r = Ug();
  r.set(UYo, i());
  const s = $a(r, UYo),
    o = c => r.set(UYo, c),
    a = t.onDidColorThemeChange(() => {
      o(i());
    });
  return Rn(() => {
    a.dispose();
  }), s;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho();
var $Yo = Et("<div>"),
  QFb = Et("<div class=fade-in>"),
  JFb = Et('<div><div class="input-box-selection-header compact"><div></div><div></div><div><div><div>');
function e3b(e) {
  const t = xr(),
    n = FYo(t.themeService),
    i = EOp(t.themeService);
  return (() => {
    var r = JFb(),
      s = r.firstChild,
      o = s.firstChild,
      a = o.nextSibling,
      c = a.nextSibling,
      l = c.firstChild,
      u = l.firstChild;
    return r.style.setProperty("border-radius", "4px"), r.style.setProperty("background-color", "var(--vscode-editor-background)"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("transition", "border 0.1s"), s.addEventListener("click", h => {
      h.stopPropagation(), e.setIsOpen(!e.isOpen);
    }), s.style.setProperty("display", "flex"), s.style.setProperty("flex-direction", "row"), s.style.setProperty("align-items", "center"), s.style.setProperty("cursor", "pointer"), Fe(s, _e(Dt, {
      get when() {
        return typeof e.icon == "string";
      },
      get fallback() {
        return e.icon;
      },
      get children() {
        var h = $Yo();
        return h.style.setProperty("margin", "0 4px"), h.style.setProperty("font-size", "13px"), Dn(() => Ki(h, e.icon)), h;
      }
    }), o), o.addEventListener("click", h => {
      !e.isOpen || !e.onTitleClick || (h.stopPropagation(), e.onTitleClick?.());
    }), o.style.setProperty("cursor", "pointer"), o.style.setProperty("white-space", "nowrap"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("text-wrap", "nowrap"), o.style.setProperty("font-size", "0.7em"), o.style.setProperty("padding", "2px 4px"), Fe(o, () => e.title), Fe(s, _e(Dt, {
      get when() {
        return e.subTitle;
      },
      get children() {
        var h = $Yo();
        return h.addEventListener("click", p => {
          !e.isOpen || !e.onTitleClick || (p.stopPropagation(), e.onTitleClick());
        }), h.style.setProperty("opacity", "0.5"), h.style.setProperty("margin-left", "5px"), h.style.setProperty("min-width", "0"), h.style.setProperty("cursor", "pointer"), h.style.setProperty("font-size", "0.8em"), h.style.setProperty("text-overflow", "ellipsis"), h.style.setProperty("overflow", "hidden"), h.style.setProperty("text-wrap", "nowrap"), Fe(h, () => e.subTitle), Dn(() => Bs(h, "title", typeof e.subTitle == "string" ? e.subTitle : void 0)), h;
      }
    }), a), a.style.setProperty("flex-grow", "1"), Fe(c, _e(Dt, {
      get when() {
        return e.customToolbar;
      },
      get children() {
        return e.customToolbar;
      }
    }), l), l.style.setProperty("display", "flex"), l.style.setProperty("align-items", "center"), l.style.setProperty("gap", "4px"), l.style.setProperty("padding", "0 3px"), l.style.setProperty("z-index", "1"), Fe(l, _e(Dt, {
      get when() {
        return e.showCloseButton !== !1;
      },
      get children() {
        var h = $Yo();
        return h.addEventListener("click", p => {
          p.stopPropagation(), e.onRemove?.();
        }), h.style.setProperty("cursor", "pointer"), h.style.setProperty("font-size", "1em"), Dn(() => Ki(h, Ft.asClassName(Oe.x) + " clickable")), h;
      }
    }), u), u.addEventListener("click", h => {
      h.stopPropagation(), e.setIsOpen(!e.isOpen);
    }), u.style.setProperty("cursor", "pointer"), u.style.setProperty("font-size", "1em"), Fe(r, _e(Dt, {
      get when() {
        return e.isOpen;
      },
      get children() {
        var h = QFb();
        return h.style.setProperty("position", "relative"), h.style.setProperty("border-top", "1px solid transparent"), Fe(h, () => e.children), Dn(p => (p = e.isOpen ? n() : "transparent") != null ? h.style.setProperty("border-top-color", p) : h.style.removeProperty("border-top-color")), h;
      }
    }), null), Dn(h => {
      var p = "1px solid " + n(),
        g = !e.isOpen && !e.showBorders ? "transparent" : e.isFocused ? i() : n(),
        f = e.icon ? "0px" : "6px",
        v = typeof e.title == "string" ? e.title : void 0,
        b = "input-box-selection-header-tools" + (e.alwaysShowToolbar !== !1 ? "" : " autohide"),
        y = e.customToolbar ? "1px solid " + n() : "none",
        w = e.customToolbar ? "3px" : "0px",
        E = `rotate(${e.isOpen ? "90deg" : "0deg"})`,
        x = Ft.asClassName(Oe.chevronRight) + " clickable";
      return p !== h.e && ((h.e = p) != null ? r.style.setProperty("border", p) : r.style.removeProperty("border")), g !== h.t && ((h.t = g) != null ? r.style.setProperty("border-color", g) : r.style.removeProperty("border-color")), f !== h.a && ((h.a = f) != null ? s.style.setProperty("padding-left", f) : s.style.removeProperty("padding-left")), v !== h.o && Bs(o, "title", h.o = v), b !== h.i && Ki(c, h.i = b), y !== h.n && ((h.n = y) != null ? l.style.setProperty("border-left", y) : l.style.removeProperty("border-left")), w !== h.s && ((h.s = w) != null ? l.style.setProperty("margin-left", w) : l.style.removeProperty("margin-left")), E !== h.h && ((h.h = E) != null ? u.style.setProperty("transform", E) : u.style.removeProperty("transform")), x !== h.r && Ki(u, h.r = x), h;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0
    }), r;
  })();
}
var t3b = Et("<div><div><div>"),
  n3b = Et("<div><div>");
function VQt(e) {
  const t = xr(),
    n = EOp(t.themeService),
    [i, r] = $t(0),
    [s, o] = $t(e.each.map((h, p) => e.collapseByDefault || "collapseByDefault" in h && h.collapseByDefault === !0 ? !1 : p === e.each.length - 1));
  sn(() => {
    o(e.each.map((h, p) => e.collapseByDefault || "collapseByDefault" in h && h.collapseByDefault === !0 ? !1 : p === e.each.length - 1));
  });
  const a = He(() => e.isFocused ? e.showContainerUnconditionally ? e.isRunning : e.isRunning || e.each.length === 1 : !1);
  sn(() => {
    if (!e.containerRef || !e.each.length || !e.show || !e.isFocused) return;
    const h = p => {
      const g = a();
      if (e.each.length > 1 && p.key === "Enter" && (p.metaKey || p.ctrlKey)) {
        p.preventDefault(), p.stopImmediatePropagation(), c();
        return;
      }
      if (aot(p, "Enter")) {
        if (p.stopImmediatePropagation(), p.preventDefault(), e.each.length === 1 || g) {
          const f = [...s()];
          f[i()] = !f[i()], o(f);
        } else e.startRunning?.();
        return;
      }
      if (g) {
        if (aot(p, "Escape")) {
          p.stopImmediatePropagation(), p.preventDefault(), e.stopRunning?.(), e.each.length === 1 && e.stopFocused?.();
          return;
        }
        if (aot(p, "ArrowDown")) {
          p.stopImmediatePropagation(), p.preventDefault(), i() === e.each.length - 1 ? (e.stopRunning?.(), r(0)) : r(i() + 1);
          return;
        }
        if (aot(p, "ArrowUp")) {
          p.stopImmediatePropagation(), p.preventDefault(), i() === 0 ? (e.stopRunning?.(), r(0)) : r(i() - 1);
          return;
        }
        if (aot(p, "Backspace")) {
          p.stopImmediatePropagation(), p.preventDefault(), e.each.length === 1 ? (e.stopRunning?.(), e.stopFocused?.(), r(0)) : r(i() - 1), e.boxPropsFunc(e.each[i()], i, !0).onRemove?.();
          return;
        }
        e.onKeyboardDown?.(p, e.each[i()]);
      }
    };
    e.containerRef.addEventListener("keydown", h), Rn(() => {
      e.containerRef && e.containerRef.removeEventListener("keydown", h);
    });
  }), sn(() => {
    if (e.each.length > s().length) {
      const h = !e.collapseByDefault && e.each.length - s().length === 1;
      o([...(e.collapseOthersOnAdd ? s().map(() => !1) : s()), ...Array.from({
        length: e.each.length - s().length
      }, () => h)]);
    }
  });
  const c = () => {
      s().filter(h => !!h).length > 0 ? o(e.each.map(() => !1)) : o(e.each.map(() => !0));
    },
    l = He(() => e.each.map((h, p) => e.boxPropsFunc(h, () => p))),
    u = He(() => typeof e.title == "string" ? e.title : void 0);
  return _e(Dt, {
    get when() {
      return e.show === void 0 ? !0 : e.show;
    },
    get children() {
      var h = n3b(),
        p = h.firstChild;
      return Fe(h, _e(Dt, {
        get when() {
          return (e.each.length > 1 || e.showContainerUnconditionally || e.showContainerOnSingleItem && e.each.length === 1) && e.title;
        },
        get children() {
          var g = t3b(),
            f = g.firstChild,
            v = f.firstChild;
          return g.style.setProperty("margin-bottom", "2px"), g.style.setProperty("font-size", "0.7rem"), g.style.setProperty("font-weight", "500"), g.style.setProperty("color", "rgb(147, 146, 147)"), g.style.setProperty("flex", "1"), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), g.style.setProperty("justify-content", "space-between"), Fe(g, () => e.title, f), f.style.setProperty("display", "flex"), f.style.setProperty("gap", "4px"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("margin-right", "2px"), v.addEventListener("click", b => {
            b.stopPropagation(), c();
          }), v.style.setProperty("cursor", "pointer"), v.style.setProperty("font-size", "1em"), Dn(() => Ki(v, (s().filter(b => !!b).length > 0 ? Ft.asClassName(Oe.collapseAll) : Ft.asClassName(Oe.expandAll)) + " clickable")), g;
        }
      }), p), p.style.setProperty("position", "relative"), p.style.setProperty("display", "flex"), p.style.setProperty("flex-direction", "column"), p.style.setProperty("gap", "4px"), Fe(p, _e(Nm, {
        get each() {
          return e.each;
        },
        children: (g, f) => _e(e3b, Fk(() => l()[f()], {
          item: g,
          get isOpen() {
            return s()[f()];
          },
          setIsOpen: v => {
            const b = [...s()];
            b[f()] = v, o(b);
          },
          onRemove: () => {
            l()[f()].onRemove?.();
            const v = [...s()];
            v.splice(f(), 1), o(v);
          },
          onTitleClick: () => {
            const v = l()[f()];
            if (v.onTitleClick) {
              v.onTitleClick();
              return;
            }
            const b = [...s()];
            b[f()] = !b[f()], o(b);
          },
          get showBorders() {
            return e.renderItemBorders;
          },
          get isFocused() {
            return Wr(() => !!a())() && i() === f();
          },
          get type() {
            return e.type;
          },
          get showCloseButton() {
            return e.showCloseButton;
          },
          get children() {
            return e.children(g, f);
          }
        }))
      })), Dn(g => {
        var f = u(),
          v = u(),
          b = e.each.length > 1 || e.showContainerUnconditionally || e.showContainerOnSingleItem && e.each.length === 1 ? e.class : "",
          y = {
            margin: "0px 0.5rem",
            "border-radius": "4px",
            border: "1px solid transparent",
            "border-color": e.isFocused && !a() ? n() : "transparent",
            ...(e.each.length > 1 || e.showContainerOnSingleItem && e.each.length === 1 ? {
              "background-color": "var(--vscode-editor-background)",
              padding: "4px",
              "padding-left": e.morePaddingLeft ? "6px" : "4px"
            } : {}),
            ...e.style
          };
        return f !== g.e && Bs(h, "id", g.e = f), v !== g.t && Bs(h, "title", g.t = v), b !== g.a && Ki(h, g.a = b), g.o = Oa(h, y, g.o), g;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), h;
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Su(), Si(), Ar(), v0(), ho(), Jw(), I(), Ve(), Ve(), ti(), Su(), Si(), qn(), qp(), fm(), I(), Hnt();
function i3b({
  autoSwitchToModel: e,
  experimentService: t,
  isEnterprise: n
}) {
  return !e || n || t.checkFeatureGate("limit_hit_ui_kill_switch", {
    disableExposureLog: !0
  }) || t.getExperimentParam(R7e, "group", {
    disableExposureLog: !1
  }), !1;
}
I(), fm(), Su();
var r3b = "Your Cursor account has been closed",
  s3b = `Your Cursor account was closed following an account review. We are unable to provide additional details about this decision.

Any active Cursor subscriptions have been canceled, and no further charges will occur. Payments already made are not eligible for a refund.`;
function IOp(e) {
  return e instanceof Wo && e.findDetails(Mb).some(t => t.error === uo.ACCOUNT_CLOSED);
}
$N(), G$e(), ho(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var o3b = Et('<div class="flex flex-col gap-1 mt-2"role=radiogroup aria-label="Plan choice options">'),
  a3b = Et("<div>"),
  c3b = Et("<input type=radio name=plan-choice class=sr-only>"),
  l3b = Et('<label><span class="text-[14px] flex-1 font-semibold select-none"></span><div class="flex flex-col gap-0.5 text-right">'),
  u3b = Et('<span class="text-[12px] font-medium select-none">'),
  d3b = Et('<span class="text-[12px] select-none opacity-50">');
function h3b(e) {
  return (() => {
    var t = o3b();
    return Fe(t, _e(Nm, {
      get each() {
        return e.planChoices;
      },
      children: n => {
        const i = () => e.selectedTier === n.value;
        return (() => {
          var r = a3b();
          return Fe(r, _e(p3b, {
            plan: n,
            selected: i,
            get onSelect() {
              return e.setSelectedTier;
            }
          })), r;
        })();
      }
    })), t;
  })();
}