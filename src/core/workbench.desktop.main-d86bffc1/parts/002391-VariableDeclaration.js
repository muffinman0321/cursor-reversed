var gFb = e => {
  let t;
  const n = c => `typeahead-item-${c}`,
    [i, r] = $t(0),
    s = (c, l, u = !0) => Array.isArray(c) ? c.map((h, p) => {
      const g = u ? e.options.findIndex(E => E === h) : (l ?? 0) + p,
        v = h.type === Xr.file ? "" : "mention-menu-item-with-codicon",
        b = h.type,
        w = b && typeof b == "object" && (b.case === "cursor_skill" || b.case === "subagent") || !1 ? "subtitle-truncate-end" : "";
      return {
        title: h.name,
        subTitle: h.secondaryText?.toString(),
        subTitleClass: w,
        icon: h.picture,
        showType: h.type === "heading" ? "chevronRight" : void 0,
        id: n((l ?? 0) + p),
        class: v,
        labelMatch: h.labelMatch,
        tooltip: h.tooltip,
        onClick: () => {
          g !== -1 && (e.setHighlightedIndex(g), e.selectOptionAndCleanUp(h));
        }
      };
    }) : [],
    o = He(() => rFb(e.options, s, {
      showNoOptionsMessage: !1
    })),
    a = He(() => {
      if (e.selectedIndex === null) return null;
      let c = 0;
      for (const l of e.options) if (l && l.type !== "staticheading" && l.type !== "divider") {
        if (c === e.selectedIndex) return l;
        c++;
      }
      return null;
    });
  return _e(UOb, {
    width: 240,
    get show() {
      return o().length > 0;
    },
    get anchorElementRef() {
      return e.anchorElementRef;
    },
    style: {
      border: "none",
      background: "transparent",
      "border-radius": "6px"
    },
    get children() {
      var c = oFb(),
        l = t;
      return typeof l == "function" ? ou(l, c) : t = c, Fe(c, _e(Dt, {
        get when() {
          return a();
        },
        children: u => _e(lFb, {
          get selectedOption() {
            return u();
          },
          get selectedIndex() {
            return e.selectedIndex ?? 0;
          },
          optionsListRef: t,
          getItemId: n,
          refreshPreviewTrigger: i
        })
      }), null), Fe(c, _e(INp, {
        maxHeight: 280,
        get sections() {
          return o();
        },
        onClose: () => {},
        shouldShowInput: !1,
        get selectedIndex() {
          return e.selectedIndex ?? void 0;
        },
        autoScrollOnExternalSelectionChange: !0,
        onSelectionChange: u => {
          e.setHighlightedIndex(u);
        },
        onScroll: () => {
          r(Date.now());
        },
        showContextUsageIndicator: !0,
        allowExternalFocus: !0
      }), null), c;
    }
  });
};
xy(), hi(), Ui(), Qt(), eo(), VD(), aZ(), I(), ti(), sd(), xae();
function jF(e, t, n) {
  if (!DMe()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const i = Rh(e, t, n);
  return Rn(() => i.dispose()), iZt(i);
}
sd(), qp(), I();
var fFb = "composer-code-block-anysphere";
function TYo(e) {
  return e.replace(/\r\n/g, `
`).replace(/\n+$/, "");
}
function vFb(e) {
  const {
    lastCopyData: t,
    pastedText: n,
    disableSelectionCopyPaste: i,
    allowedUriSchemes: r
  } = e;
  if (i === !0 || t === void 0 || n === void 0) return !1;
  const s = TYo(t.text),
    o = TYo(n);
  if (s !== o || !o.includes(`
`) || t.uri?.scheme === fFb) return !1;
  if (r !== void 0 && r.length > 0) {
    const a = t.uri?.scheme;
    if (a === void 0 || !r.includes(a)) return !1;
  }
  return !0;
}
iT(), I(), xy();
var vOp = class qPr extends fLe {
  static getType() {
    return "composer-ghost-text";
  }
  static clone(t) {
    const n = new qPr(t.getTextContent(), t.getKey());
    return n.__pendingMention = t.__pendingMention, n.__canonicalSuggestion = t.__canonicalSuggestion, n;
  }
  constructor(t, n) {
    super(t, n);
  }
  createDOM(t) {
    const n = super.createDOM(t);
    return n.classList.add("composer-ghost-text"), n.setAttribute("data-ghost", "true"), n;
  }
  static importJSON(t) {
    const n = new qPr(t.text ?? "");
    return t.format !== void 0 && n.setFormat(t.format), t.detail !== void 0 && n.setDetail(t.detail), t.mode !== void 0 && n.setMode(t.mode), t.style !== void 0 && n.setStyle(t.style), n;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      type: "composer-ghost-text",
      version: 1
    };
  }
  setPendingFileMention(t) {
    this.__pendingMention = {
      kind: "file",
      name: t.name,
      relativePath: t.relativePath,
      uri: t.uri,
      typedFragmentLength: t.typedFragmentLength
    };
  }
  getPendingFileMention() {
    return this.__pendingMention;
  }
  setCanonicalSuggestion(t) {
    this.__canonicalSuggestion = t;
  }
  getCanonicalSuggestion() {
    return this.__canonicalSuggestion;
  }
  getTextContent() {
    return qPr.forceEmptyText ? "" : super.getTextContent();
  }
};
vOp.forceEmptyText = !1;
var jQt = vOp,
  _Fb = e => new jQt(e),
  tOe = e => e instanceof jQt;
nZt(), fXt(), I(), ti(), xy(), ho(), vae(), I(), Fo(), Ui(), eo(), Wi(), UR(), vae();
var bFb = new Set(["md", "markdown", "txt", "csv", "json", "har", "xml", "yaml", "yml", "toml", "ini", "log"]),
  yFb = new Set(["text/plain", "text/markdown", "text/x-markdown", "text/csv", "application/json", "application/har+json", "text/xml", "application/xml", "application/x-yaml", "text/yaml"]),
  SFb = 15 * 1024 * 1024,
  xvC = 10 * 1024 * 1024;
function _Op(e) {
  return e.experimentService?.getDynamicConfigParam("gemini_video_attachment_config", "inlineMaxBytes", {
    disableExposureLog: !1
  }) ?? SFb;
}
function Vfr(e) {
  const t = e.split(".");
  return t.length > 1 ? t[t.length - 1].toLowerCase() : "";
}
function kFb(e) {
  const t = Vfr(e.name);
  return e.type === "application/pdf" || t === "pdf";
}
function wFb(e) {
  const t = Vfr(e.name);
  return yFb.has(e.type) || bFb.has(t);
}
function qfr(e) {
  return kFb(e) || wFb(e);
}
var CFb = new Set(["mp4", "mov", "webm", "mkv", "avi", "wmv", "m4v", "mpeg", "mpg"]);
function GHn(e) {
  if (e.type.startsWith("video/")) return !0;
  const t = Vfr(e.name);
  return CFb.has(t);
}
function TFb(e) {
  return e.type === "video/quicktime" || Vfr(e.name) === "mov";
}
function EFb(e, t) {
  const {
    name: n
  } = bOp(e);
  return `${n || "video"}${t}`;
}
function IFb(e) {
  return TFb(e) ? new File([e], EFb(e.name, ".mp4"), {
    type: "video/mp4",
    lastModified: e.lastModified
  }) : e;
}
function EYo(e) {
  return E$e(e) ? "image" : qfr(e) ? "document" : GHn(e) ? "video" : "unsupported";
}
function xFb(e) {
  return e < 100 * 1024 ? "lt_100kb" : e < 1024 * 1024 ? "lt_1mb" : e < 10 * 1024 * 1024 ? "lt_10mb" : "gte_10mb";
}
function AFb(e) {
  const t = EYo(e);
  return {
    typeBucket: t === "unsupported" ? "other" : t,
    sizeBucket: xFb(e.size)
  };
}
function IYo(e) {
  const n = e.trim().replace(/[^a-zA-Z0-9._-]/g, "_");
  return n.length === 0 || n === "." || n === ".." ? "attachment" : n;
}
function bOp(e) {
  const t = e.lastIndexOf(".");
  return t <= 0 ? {
    name: e,
    extension: ""
  } : {
    name: e.slice(0, t),
    extension: e.slice(t)
  };
}
async function RFb(e, t, n) {
  const i = IYo(e),
    {
      name: r,
      extension: s
    } = bOp(i);
  let o = i;
  for (let a = 1; await n.fileService.exists(Zr(t, o)); a++) o = `${r}_${a}${s}`;
  return o;
}
var zfr = new Map();
async function MFb(e, t) {
  const i = (zfr.get(e) ?? Promise.resolve()).catch(() => {}).then(t),
    r = i.then(() => {}, () => {});
  zfr.set(e, r);
  try {
    return await i;
  } finally {
    zfr.get(e) === r && zfr.delete(e);
  }
}
async function yOp(e, t, n) {
  const i = Ai.wrap(new Uint8Array(await e.arrayBuffer())),
    r = zn(),
    s = n.workspaceContextService.getWorkspace(),
    o = await mH(s, n.pathService),
    a = Zr(o, "attachments", IYo(t));
  try {
    await n.fileService.createFolder(a);
  } catch (u) {
    if (xYe(u) !== xb.FileExists) throw u;
  }
  const c = IYo(e.name),
    l = await MFb(a.toString(), async () => {
      const u = await RFb(c, a, n),
        h = Zr(a, u);
      return await n.fileService.writeFile(h, i), h;
    });
  return {
    uuid: r,
    path: l.fsPath,
    filename: c,
    mimeType: e.type || "application/octet-stream"
  };
}
async function SOp(e, t, n) {
  return qfr(e) ? {
    ...(await yOp(e, t, n)),
    loadedAt: Date.now()
  } : void 0;
}
async function xYo(e, t, n) {
  const i = AYo(e, n);
  if (i === "unsupported_type") {
    n.notificationService?.error("Unsupported video file format. Please choose a common video file such as .mp4 or .mov.");
    return;
  }
  if (i === "too_large") {
    const s = _Op(n),
      o = Math.round(s / 1024 / 1024);
    n.notificationService?.error(`Video attachments must be ${o} MB or smaller.`);
    return;
  }
  return {
    ...(await yOp(IFb(e), t, n)),
    loadedAt: Date.now()
  };
}
function AYo(e, t) {
  if (!GHn(e)) return "unsupported_type";
  if (e.size > _Op(t)) return "too_large";
}
function DFb(e) {
  const [t] = Fb(),
    n = xr();
  return sn(() => {
    const i = e.addImage,
      r = e.addVideo;
    if (!i && !r) return;
    const s = t.registerCommand(qet, o => {
      if (o.clipboardData && o.clipboardData.items) {
        const a = o.clipboardData.items,
          c = Array.from(a).filter(h => h.kind === "file").map(h => h.getAsFile()).filter(h => h !== null),
          l = i === void 0 ? [] : c.filter(h => E$e(h)),
          u = r === void 0 ? [] : c.filter(h => GHn(h));
        if (l.length > 0 || u.length > 0) {
          o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation(), t.getRootElement()?.focus({
            preventScroll: !0
          }), i !== void 0 && l.length > 0 && Q4n(l, n, i);
          for (const h of u) r?.(h);
          return !0;
        }
      }
      return !1;
    }, phe);
    Rn(() => {
      s();
    });
  }), null;
}
function PFb(e) {
  const [t] = Fb(),
    n = xr();
  return sn(() => {
    const i = e.addImage,
      r = e.addDocument,
      s = e.addVideo;
    if (!i && !r && !s) return;
    const o = t.registerCommand(oGt, c => {
        const l = Array.from(c.dataTransfer?.files || []);
        if (!l.length) return !1;
        const u = i === void 0 ? [] : l.filter(g => E$e(g)),
          h = s === void 0 ? [] : l.filter(g => GHn(g)),
          p = r === void 0 ? [] : l.filter(g => qfr(g));
        if (u.length === 0 && p.length === 0 && h.length === 0) return !1;
        c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation(), t.getRootElement()?.focus({
          preventScroll: !0
        }), i !== void 0 && u.length > 0 && Q4n(u, n, i);
        for (const g of p) r?.(g);
        for (const g of h) s?.(g);
        return !0;
      }, nE),
      a = t.registerCommand(_Wi, c => (c.dataTransfer && (c.dataTransfer.dropEffect = "copy"), !0), phe);
    Rn(() => {
      o(), a();
    });
  }), null;
}
VY();
var LFb = Et("<div><div class=aislash-editor-placeholder>"),
  NFb = Et("<div><div class=aislash-editor-grid>"),
  Kfr = () => ({
    onError(t) {
      throw t;
    },
    nodes: [Lrt, jQt]
  }),
  RYo = e => {
    const t = "var(--ai-input-editor-padding, 0 0.5rem)";
    function n() {
      return (() => {
        var f = LFb(),
          v = f.firstChild;
        return f.style.setProperty("grid-area", "1 / 2 / 1 / 2"), Fe(v, () => e.placeholder), Dn(b => Oa(v, {
          position: "relative",
          top: 0,
          left: "-100%",
          padding: t,
          "pointer-events": "none",
          "user-select": "none",
          "line-height": "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
          "font-size": "var(--conversation-text-font-size)",
          color: "var(--vscode-input-placeholderForeground)",
          opacity: .5,
          ...e.placeholderStyle
        }, b)), f;
      })();
    }
    const i = xr(),
      [r] = jF(i.storageService, "chatSubmitOnCmdEnter"),
      s = He(() => e.source === "chat" && r() === !0);
    function o() {}
    const a = He(() => {
        const v = i.editorService.editors.map(b => b.resource).map(b => b?.fsPath ?? "");
        return new Set(v);
      }),
      c = () => _e(GKo, {
        class: "aislash-editor-input",
        get style() {
          return {
            resize: "none",
            "grid-area": "1 / 1 / 1 / 1",
            overflow: "hidden",
            "line-height": "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
            "font-family": "inherit",
            "font-size": "var(--conversation-text-font-size)",
            color: "var(--vscode-input-foreground)",
            "background-color": "transparent",
            display: "block",
            outline: "none",
            "scrollbar-width": "none",
            "box-sizing": "border-box",
            border: "none",
            "word-wrap": "break-word",
            "word-break": "break-word",
            padding: t,
            ...e.style
          };
        },
        get readonlyButSelectable() {
          return e.readonlyButSelectable;
        },
        get turnOffCmdZ() {
          return e.externalHistoryBundle !== void 0;
        },
        spellCheck: !1,
        autoCapitalize: "off"
      }),
      [l, u] = $t(!1),
      [h, p] = $t(null),
      g = He(() => [{
        command: g8e,
        callback: f => {
          const v = new Cu(f),
            b = i.keybindingService.softDispatch(v, v.target, !0);
          if (b.kind === 2 && b.commandId === "editor.action.selectAll") {
            f.preventDefault(), f.stopPropagation();
            const y = h();
            return y && y.update(() => {
              const w = dl();
              if (kc(w)) {
                mNp(w);
                const E = w.anchor.getNode();
                if (_l(E) && E.isToken()) {
                  const x = Qp();
                  w.anchor.set(x.getKey(), 0, "element");
                }
              }
            }), !0;
          }
          return !1;
        },
        priority: nE
      }]);
    return (() => {
      var f = NFb(),
        v = f.firstChild;
      return ou(b => {
        e.setContainerRef?.(b);
      }, f), f.addEventListener("click", b => {
        e.inputBoxDelegate && b.target === b.currentTarget && e.inputBoxDelegate.focus();
      }), v.style.setProperty("display", "grid"), v.style.setProperty("position", "relative"), v.style.setProperty("grid-template-rows", "1"), v.style.setProperty("grid-template-columns", "1fr 1fr"), v.style.setProperty("width", "200%"), Fe(v, _e(WKo, {
        get initialConfig() {
          return e.editorConfig();
        },
        get children() {
          return [Wr(() => e.extraPlugins), _e($Fb, {}), _e(c2p, {
            get contentEditable() {
              return c();
            },
            get placeholder() {
              return _e(n, {});
            },
            errorBoundary: jKo
          }), _e(Dt, {
            get when() {
              return e.externalHistoryBundle !== void 0;
            },
            get fallback() {
              return _e(E2p, {});
            },
            get children() {
              return _e(FFb, Fk(() => e.externalHistoryBundle));
            }
          }), _e(Dt, {
            get when() {
              return e.atMentionsDisabled !== !0;
            },
            get children() {
              return _e(mFb, Fk(e, {
                get mentionIdToDelete() {
                  return e.mentionIdToDelete;
                },
                get setMentionIdToDelete() {
                  return e.setMentionIdToDelete;
                },
                get mentionToAdd() {
                  return e.mentionToAdd;
                },
                get setMentionToAdd() {
                  return e.setMentionToAdd;
                },
                get insertSelection() {
                  return e.insertSelection;
                },
                get selections() {
                  return e.selections;
                },
                get removeSelection() {
                  return e.removeSelection;
                },
                insertImage: b => {
                  if (e.insertImage !== void 0) return e.insertImage(b);
                  if (e.addImage === void 0) return;
                  const y = new Image();
                  y.src = $d.uriToBrowserUri(Ae.from(b.uri)).toString(), e.addImage({
                    uuid: b.uuid ?? zn(),
                    path: Ae.from(b.uri).fsPath,
                    dimension: {
                      width: y.naturalWidth,
                      height: y.naturalHeight
                    },
                    loadedAt: Date.now()
                  });
                },
                get removeImage() {
                  return e.removeImage;
                },
                get imageSelections() {
                  return e.imageSelections;
                },
                get insertLink() {
                  return e.insertLink;
                },
                get removeLink() {
                  return e.removeLink;
                },
                get insertFileSelection() {
                  return e.insertFileSelection;
                },
                get fileSelections() {
                  return e.fileSelections;
                },
                get removeFileSelection() {
                  return e.removeFileSelection;
                },
                supportsFiles: !0,
                get insertCommit() {
                  return e.insertCommit;
                },
                get commits() {
                  return e.commits;
                },
                get removeCommit() {
                  return e.removeCommit;
                },
                get insertDocs() {
                  return e.insertDocs;
                },
                get removeDocs() {
                  return e.removeDocs;
                },
                get removeCurrentFile() {
                  return e.removeCurrentFile ?? (() => {});
                },
                get addCurrentFile() {
                  return e.addCurrentFile ?? (() => {});
                },
                get recentFiles() {
                  return a();
                },
                get contextSessionUuid() {
                  return e.contextSessionUuid;
                },
                showErrorMessage: o,
                get source() {
                  return e.source;
                },
                onMentionsMenuOpen: () => {
                  e.onMentionsMenuOpen?.(), u(!0);
                },
                onMentionsMenuClose: () => {
                  e.onMentionsMenuClose?.(), u(!1);
                },
                get onReset() {
                  return e.onReset;
                },
                get onManualSummarize() {
                  return e.onManualSummarize;
                },
                get onBugbot() {
                  return e.onBugbot;
                },
                get onOpenBrowser() {
                  return e.onOpenBrowser;
                },
                get onPluginAdd() {
                  return e.onPluginAdd;
                },
                get onPluginRemove() {
                  return e.onPluginRemove;
                }
              }));
            }
          }), _e(WFb, {
            setIsFocused: b => {
              b ? e.onFocus?.() : e.onBlur?.(), e.setIsFocused?.(b);
            },
            get delegate() {
              return e.delegate;
            }
          }), _e(DFb, {
            get addImage() {
              return e.addImage ?? (() => {});
            },
            get addVideo() {
              return e.addVideo;
            }
          }), _e(PFb, {
            get addImage() {
              return e.addImage ?? (() => {});
            },
            get addDocument() {
              return e.addDocument;
            },
            get addVideo() {
              return e.addVideo;
            }
          }), _e(GFb, {
            handleSubmit: b => e.onSubmit(b),
            isMentionsMenuOpen: l,
            get submitOnCmdEnter() {
              return s();
            }
          }), _e(jFb, {}), _e(VFb, {
            get supportsLink() {
              return (e.shouldAutoParseLink === void 0 ? !0 : e.shouldAutoParseLink) && e.supportsLink;
            },
            get supportsFolder() {
              return e.supportsFilesAndFolders ?? !1;
            },
            get addFile() {
              return e.insertFileSelection;
            },
            get addFolder() {
              return e.insertFolderSelection;
            },
            get addCode() {
              return e.insertSelection;
            },
            get insertSelection() {
              return e.insertSelection;
            },
            get insertLink() {
              return e.insertLink;
            },
            get removeLink() {
              return e.removeLink;
            },
            get insertTerminalSelection() {
              return e.insertTerminalSelection;
            },
            get insertGitDiff() {
              return e.insertGitDiff;
            },
            get insertDiffToMain() {
              return e.insertDiffToMain;
            },
            isMentionsMenuOpen: l,
            get source() {
              return e.source;
            },
            get disableSelectionCopyPaste() {
              return e.disableSelectionCopyPaste;
            },
            get composerDataHandle() {
              return e.composerDataHandle;
            }
          }), _e(qFb, {
            setIsTyping: () => e.setIsTyping,
            get setText() {
              return e.setText;
            },
            get setRichText() {
              return e.setRichText;
            },
            get initText() {
              return e.initText;
            },
            onEscape: b => {
              e.onEscape?.(b);
            },
            get setContentHeight() {
              return e.setContentHeight;
            },
            get shouldFilterGhostText() {
              return e.shouldFilterGhostText;
            }
          }), _e(zFb, {
            get delegate() {
              return e.delegate;
            },
            get onSubmit() {
              return e.onSubmit;
            },
            get initText() {
              return e.initText;
            },
            get inputBoxDelegate() {
              return e.inputBoxDelegate;
            }
          }), _e(HFb, {
            removeSelection: () => e.removeSelection,
            get selections() {
              return e.selections;
            },
            onTryDeleteContext: () => e.onTryDeleteContext,
            get ignoreTextForLastSelectionRemoval() {
              return e.ignoreTextForLastSelectionRemoval;
            },
            get text() {
              return e.text;
            }
          }), _e(UFb, {
            get commandListeners() {
              return [...g(), ...(e.extraCommandListeners ?? [])];
            }
          }), Wr(() => Wr(() => !!e.useArrowsForHistory)() && _e(BFb, {
            get setText() {
              return e.setText;
            }
          })), _e(OFb, {
            setEditor: b => {
              p(b), e.setEditor?.(b);
            },
            get readonly() {
              return e.readonly ?? !1;
            }
          }), _e(KFb, {})];
        }
      })), Dn(b => Oa(f, {
        width: "100%",
        overflow: "hidden",
        ...e.containerStyle
      }, b)), f;
    })();
  };
function MYo(e) {
  const t = Ii(e),
    n = t.getSelection();
  if (!n) return !1;
  const i = n.getRangeAt(0),
    r = i.cloneRange();
  r.selectNodeContents(e), r.setEnd(i.endContainer, i.endOffset);
  const s = r.getBoundingClientRect().height,
    o = parseInt(t.getComputedStyle(e).lineHeight);
  let a = 0;
  if (n && n.rangeCount > 0) {
    const h = n.getRangeAt(0),
      p = h.cloneRange();
    p.selectNodeContents(e), p.setEnd(h.startContainer, h.startOffset), a = p.toString().length;
  }
  const l = e.innerText.substring(0, a + 1).includes(`
`),
    u = e.innerText.trim() === "";
  return s <= o && (!l || u);
}
function DYo(e) {
  const t = Ii(e),
    n = t.getSelection();
  if (!n) return !1;
  const i = n.getRangeAt(0),
    r = i.cloneRange();
  r.selectNodeContents(e), r.setStart(i.startContainer, i.startOffset);
  const s = r.getBoundingClientRect().height,
    o = parseInt(t.getComputedStyle(e).lineHeight);
  let a = 0;
  if (n && n.rangeCount > 0) {
    const h = n.getRangeAt(0),
      p = h.cloneRange();
    p.selectNodeContents(e), p.setStart(h.endContainer, h.endOffset), a = p.toString().length;
  }
  const l = e.innerText.substring(a).includes(`
`),
    u = e.innerText.trim() === "";
  return s <= o && (!l || u);
}
var OFb = e => {
    const [t] = Fb();
    return sn(() => {
      e.setEditor && (e.setEditor(t), t.setEditable(!(e.readonly ?? !1)));
    }), sn(() => {
      e.readonly && t.setEditable(!1);
    }), null;
  },
  FFb = e => {
    const [t] = Fb();
    return NNb(t, () => e.externalHistoryState, 100, e.runExternalUndo, e.runExternalRedo, e.addToExternalUndoStack), null;
  },
  BFb = e => {
    const [t] = Fb(),
      n = xr(),
      [i, r] = $t(-1),
      [s, o] = $t([]),
      [a, c] = $t("");
    sn(() => {
      a().trim() === "" ? o([a(), ...n.aiService.getPreviousPrompts()]) : o(n.aiService.getPreviousPrompts());
    });
    const l = t.registerCommand(f8e, () => {
        const h = t.getRootElement();
        return h !== null && MYo(h) && (i() === s().length - 1 || (i() === -1 && c(h.innerText), r(p => p + 1))), !1;
      }, nE),
      u = t.registerCommand(v8e, () => {
        const h = t.getRootElement();
        return h !== null && DYo(h) && i() !== -1 && r(i() - 1), !1;
      }, nE);
    return sn(() => {
      const h = s().length - 1 - i();
      s().length > 0 && h >= 0 && h < s().length && (e.setText && e.setText(s()[h]), t.update(() => {
        const p = Qp(),
          g = Lx(),
          f = q_(s()[h]);
        g.append(f);
        for (const v of p.getChildren()) v.remove();
        p.append(g), p.selectEnd();
      }));
    }), Rn(() => {
      l(), u();
    }), null;
  };
function UFb(e) {
  const [t] = Fb(),
    n = [];
  for (const {
    command: i,
    callback: r,
    priority: s
  } of e.commandListeners ?? []) n.push(t.registerCommand(i, r, s ?? phe));
  return Rn(() => {
    for (const i of n) i();
  }), null;
}
function $Fb() {
  const [e] = Fb(),
    t = UNb(e);
  return Rn(t), null;
}
function HFb(e) {
  const [t] = Fb(),
    [n, i] = $t("");
  sn(() => {
    e.text !== void 0 && i(e.text);
  });
  let r = !1;
  const s = t.registerTextContentListener(a => {
      i(a);
    }),
    o = t.registerCommand(sGt, a => {
      const c = yr(() => e.selections),
        l = $lr(t);
      return a.repeat ? (r = !0, !1) : (!a.repeat && r && (r = !1), l ? !1 : !e.onTryDeleteContext && c.length > 0 && (e.ignoreTextForLastSelectionRemoval && l || n() === "") ? (e.removeSelection()(c.length - 1), !0) : (n() === "" || e.ignoreTextForLastSelectionRemoval && l) && e.onTryDeleteContext ? e.onTryDeleteContext()?.() : !1);
    }, uLe);
  return Rn(() => {
    o(), s();
  }), null;
}
function WFb(e) {
  const [t] = Fb(),
    n = pEt(),
    i = t.registerCommand(tNn, l => (e.setIsFocused && e.setIsFocused(!0), !1), phe),
    r = t.registerCommand(yWi, l => (e.setIsFocused && e.setIsFocused(!1), !1), phe);
  let s = 0;
  const o = 100,
    a = l => {
      l.keyCode === 9 && (s = l.timeStamp);
    };
  sn(() => {
    n.window.addEventListener("keydown", a, !0);
  });
  const c = t.registerCommand(tNn, l => {
    const u = dl();
    return kc(u) && s + o > l.timeStamp && yoe(u.clone()), !1;
  }, nE);
  return sn(() => {
    e.delegate !== void 0 && e.delegate.setForceFocusNoScroll(() => {
      t.getRootElement().focus({
        preventScroll: !0
      });
    });
  }), Rn(() => {
    i(), r(), c(), n.window.removeEventListener("keydown", a, !0);
  }), null;
}