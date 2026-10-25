var JAl,
  isg,
  rsg,
  ssg,
  osg = L({
    "MentionsPlugin.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), D1(), ix(), ZZf(), L_s(), UA(), D0(), _W(), qn(), iT(), RW(), x0(), za(), vs(), Ve(), Gl(), rb(), na(), Sn(), ta(), Js(), NB(), cqt(), dO(), kc(), Fae(), Hm(), wr(), PTe(), ow0(), kIl(), BT(), zbe(), zIt(), iC0(), f9e(), Bg(), CXt(), LC(), ZIt(), sC0(), oC0(), uKt(), uC0(), Pw(), Vo(), $Xt(), bI0(), SI0(), GIt(), kI0(), TI0(), beg(), esg(), RI0(), UY(), MI0(), _a(), LI0(), JAl = Ct("<i>"), isg = Ct('<div class="flex flex-col relative">'), rsg = t => {
        const e = as(),
          [n, i] = Yt(null),
          [r, s] = Yt(void 0);
        jn(() => {
          if (t.selectedOption.selectionPrecursor) {
            const a = e.cursorIgnoreService.shouldIgnoreUriSync(t.selectedOption.selectionPrecursor.uri);
            s(a?.type === "cursorIgnore" ? a : void 0);
          } else s(void 0);
        });
        const o = () => {
          const a = t.getItemId,
            l = t.selectedIndex,
            c = t.optionsListRef;
          if (!c) return;
          const u = e.window.requestIdleCallback(() => {
            const d = e.window.document.getElementById(a(l));
            if (d && c) {
              const h = d.getBoundingClientRect(),
                p = c.getBoundingClientRect(),
                f = p.width + 3,
                g = l === 0 ? -2 : 0,
                _ = h.top - p.top + g,
                b = Math.max(0, Math.min(_, p.height - 10));
              i({
                x: f,
                y: b
              });
            }
          });
          Zn(() => {
            u && e.window.cancelIdleCallback(u);
          });
        };
        return jn(() => {
          o();
        }), jn(q_(() => t.refreshPreviewTrigger(), () => {
          o();
        }, {
          defer: !0
        })), Ie(Bt, {
          get when() {
            return n();
          },
          children: a => Ie(nC0, {
            type: "mention-option",
            get position() {
              return {
                isRelative: !0,
                x: a().x,
                y: a().y
              };
            },
            anchor: "top-left",
            animationType: "none",
            get nonBlockingRoot() {
              return `#${t.getItemId(t.selectedIndex)}`;
            },
            marginToNonBlockingRoot: 5,
            nonBlockingDirection: "horizontal",
            close: () => {},
            get mention() {
              return t.selectedOption;
            },
            minLines: bQp,
            maxLines: yQp,
            minHeight: SQp,
            maxHeight: kQp,
            get ignoreReason() {
              return r();
            },
            style: {
              width: "100%",
              "box-sizing": "border-box"
            }
          })
        });
      }, ssg = t => {
        let e;
        const n = l => `typeahead-item-${l}`,
          [i, r] = Yt(0),
          s = (l, c, u = !0) => Array.isArray(l) ? l.map((d, h) => {
            const p = u ? t.options.findIndex(S => S === d) : (c ?? 0) + h,
              g = d.type === ro.file ? "" : "mention-menu-item-with-codicon",
              _ = d.type,
              y = _ && typeof _ == "object" && (_.case === "cursor_skill" || _.case === "subagent") || !1 ? "subtitle-truncate-end" : "";
            return {
              title: d.name,
              subTitle: d.secondaryText?.toString(),
              subTitleClass: y,
              icon: d.picture,
              showType: d.type === "heading" ? "chevronRight" : void 0,
              id: n((c ?? 0) + h),
              class: g,
              labelMatch: d.labelMatch,
              tooltip: d.tooltip,
              onClick: () => {
                p !== -1 && (t.setHighlightedIndex(p), t.selectOptionAndCleanUp(d));
              }
            };
          }) : [],
          o = vt(() => DI0(t.options, s, {
            showNoOptionsMessage: !1
          })),
          a = vt(() => {
            if (t.selectedIndex === null) return null;
            let l = 0;
            for (const c of t.options) if (c && c.type !== "staticheading" && c.type !== "divider") {
              if (l === t.selectedIndex) return c;
              l++;
            }
            return null;
          });
        return Ie(_I0, {
          width: 240,
          get show() {
            return o().length > 0;
          },
          get anchorElementRef() {
            return t.anchorElementRef;
          },
          style: {
            border: "none",
            background: "transparent",
            "border-radius": "6px"
          },
          get children() {
            var l = isg(),
              c = e;
            return typeof c == "function" ? td(c, l) : e = l, je(l, Ie(Bt, {
              get when() {
                return a();
              },
              children: u => Ie(rsg, {
                get selectedOption() {
                  return u();
                },
                get selectedIndex() {
                  return t.selectedIndex ?? 0;
                },
                optionsListRef: e,
                getItemId: n,
                refreshPreviewTrigger: i
              })
            }), null), je(l, Ie(DQf, {
              maxHeight: 280,
              get sections() {
                return o();
              },
              onClose: () => {},
              shouldShowInput: !1,
              get selectedIndex() {
                return t.selectedIndex ?? void 0;
              },
              autoScrollOnExternalSelectionChange: !0,
              onSelectionChange: u => {
                t.setHighlightedIndex(u);
              },
              onScroll: () => {
                r(Date.now());
              },
              showContextUsageIndicator: !0,
              allowExternalFocus: !0
            }), null), l;
          }
        });
      };
    }
  });
function UVe(t) {
  if (!y$e()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [e, n] = Yt(t.get());
  return jn(() => {
    const i = {
      beginUpdate() {},
      endUpdate() {
        const r = t.get();
        e() !== r && n(r);
      },
      handlePossibleChange() {},
      handleChange() {}
    };
    t.addObserver(i), Zn(() => t.removeObserver(i));
  }), [e];
}
function HXt(t) {
  if (!y$e()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [e, n] = Yt(t.get());
  let i = !1;
  return jn(() => {
    const r = e();
    if (!i) {
      i = !0;
      return;
    }
    t.get() !== r && t.set(r, void 0);
  }), jn(() => {
    const r = {
      beginUpdate() {},
      endUpdate() {
        const s = t.get();
        e() !== s && n(s);
      },
      handlePossibleChange() {},
      handleChange() {}
    };
    t.addObserver(r), Zn(() => t.removeObserver(r));
  }), [e, n];
}
var uye = L({
  "solidObservable.js"() {
    "use strict";

    E(), _i();
  }
});
function c7(t, e, n) {
  if (!y$e()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const i = tp(t, e, n);
  return Zn(() => i.dispose()), HXt(i);
}
var Ble = L({
  "solidApplicationSetting.js"() {
    "use strict";

    E(), _i(), wu(), uye();
  }
});
function vDn(t) {
  return t.replace(/\r\n/g, `
`).replace(/\n+$/, "");
}
function eRl(t) {
  const {
    lastCopyData: e,
    pastedText: n,
    disableSelectionCopyPaste: i,
    allowedUriSchemes: r
  } = t;
  if (i === !0 || e === void 0 || n === void 0) return !1;
  const s = vDn(e.text),
    o = vDn(n);
  if (s !== o || !o.includes(`
`) || e.uri?.scheme === asg) return !1;
  if (r !== void 0 && r.length > 0) {
    const a = e.uri?.scheme;
    if (a === void 0 || !r.includes(a)) return !1;
  }
  return !0;
}
var asg,
  BDi = L({
    "selectionPastePolicy.js"() {
      "use strict";

      E(), asg = "composer-code-block-anysphere";
    }
  }),
  tRl,
  WXt,
  lsg,
  M9e,
  Iys = L({
    "GhostTextNode.js"() {
      "use strict";

      E(), D0(), tRl = class Rso extends _qe {
        static getType() {
          return "composer-ghost-text";
        }
        static clone(e) {
          const n = new Rso(e.getTextContent(), e.getKey());
          return n.__pendingMention = e.__pendingMention, n.__canonicalSuggestion = e.__canonicalSuggestion, n;
        }
        constructor(e, n) {
          super(e, n);
        }
        createDOM(e) {
          const n = super.createDOM(e);
          return n.classList.add("composer-ghost-text"), n.setAttribute("data-ghost", "true"), n;
        }
        static importJSON(e) {
          const n = new Rso(e.text ?? "");
          return e.format !== void 0 && n.setFormat(e.format), e.detail !== void 0 && n.setDetail(e.detail), e.mode !== void 0 && n.setMode(e.mode), e.style !== void 0 && n.setStyle(e.style), n;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            type: "composer-ghost-text",
            version: 1
          };
        }
        setPendingFileMention(e) {
          this.__pendingMention = {
            kind: "file",
            name: e.name,
            relativePath: e.relativePath,
            uri: e.uri,
            typedFragmentLength: e.typedFragmentLength
          };
        }
        getPendingFileMention() {
          return this.__pendingMention;
        }
        setCanonicalSuggestion(e) {
          this.__canonicalSuggestion = e;
        }
        getCanonicalSuggestion() {
          return this.__canonicalSuggestion;
        }
        getTextContent() {
          return Rso.forceEmptyText ? "" : super.getTextContent();
        }
      }, tRl.forceEmptyText = !1, WXt = tRl, lsg = t => new WXt(t), M9e = t => t instanceof WXt;
    }
  }),
  WI0 = L({
    "aiInput2.css"() {}
  });
function csg(t) {
  return t.experimentService?.getDynamicConfigParam("gemini_video_attachment_config", "inlineMaxBytes", {
    disableExposureLog: !1
  }) ?? gsg;
}
function xys(t) {
  const e = t.split(".");
  return e.length > 1 ? e[e.length - 1].toLowerCase() : "";
}
function GI0(t) {
  const e = xys(t.name);
  return t.type === "application/pdf" || e === "pdf";
}
function qI0(t) {
  const e = xys(t.name);
  return fsg.has(t.type) || msg.has(e);
}
function Ays(t) {
  return GI0(t) || qI0(t);
}
function _Dn(t) {
  if (t.type.startsWith("video/")) return !0;
  const e = xys(t.name);
  return vsg.has(e);
}
function zI0(t) {
  return t.type === "video/quicktime" || xys(t.name) === "mov";
}
function VI0(t, e) {
  const {
    name: n
  } = dsg(t);
  return `${n || "video"}${e}`;
}
function KI0(t) {
  return zI0(t) ? new File([t], VI0(t.name, ".mp4"), {
    type: "video/mp4",
    lastModified: t.lastModified
  }) : t;
}
function nRl(t) {
  return Rlt(t) ? "image" : Ays(t) ? "document" : _Dn(t) ? "video" : "unsupported";
}
function YI0(t) {
  return t < 100 * 1024 ? "lt_100kb" : t < 1024 * 1024 ? "lt_1mb" : t < 10 * 1024 * 1024 ? "lt_10mb" : "gte_10mb";
}
function usg(t) {
  const e = nRl(t);
  return {
    typeBucket: e === "unsupported" ? "other" : e,
    sizeBucket: YI0(t.size)
  };
}
function iRl(t) {
  const n = t.trim().replace(/[^a-zA-Z0-9._-]/g, "_");
  return n.length === 0 || n === "." || n === ".." ? "attachment" : n;
}
function dsg(t) {
  const e = t.lastIndexOf(".");
  return e <= 0 ? {
    name: t,
    extension: ""
  } : {
    name: t.slice(0, e),
    extension: t.slice(e)
  };
}
async function XI0(t, e, n) {
  const i = iRl(t),
    {
      name: r,
      extension: s
    } = dsg(i);
  let o = i;
  for (let a = 1; await n.fileService.exists(js(e, o)); a++) o = `${r}_${a}${s}`;
  return o;
}
async function QI0(t, e) {
  const i = (UDi.get(t) ?? Promise.resolve()).catch(() => {}).then(e),
    r = i.then(() => {}, () => {});
  UDi.set(t, r);
  try {
    return await i;
  } finally {
    UDi.get(t) === r && UDi.delete(t);
  }
}
async function hsg(t, e, n) {
  const i = Ar.wrap(new Uint8Array(await t.arrayBuffer())),
    r = xi(),
    s = n.workspaceContextService.getWorkspace(),
    o = await SX(s, n.pathService),
    a = js(o, "attachments", iRl(e));
  try {
    await n.fileService.createFolder(a);
  } catch (u) {
    if (yAe(u) !== sk.FileExists) throw u;
  }
  const l = iRl(t.name),
    c = await QI0(a.toString(), async () => {
      const u = await XI0(l, a, n),
        d = js(a, u);
      return await n.fileService.writeFile(d, i), d;
    });
  return {
    uuid: r,
    path: c.fsPath,
    filename: l,
    mimeType: t.type || "application/octet-stream"
  };
}
async function psg(t, e, n) {
  return Ays(t) ? {
    ...(await hsg(t, e, n)),
    loadedAt: Date.now()
  } : void 0;
}
async function rRl(t, e, n) {
  const i = sRl(t, n);
  if (i === "unsupported_type") {
    n.notificationService?.error("Unsupported video file format. Please choose a common video file such as .mp4 or .mov.");
    return;
  }
  if (i === "too_large") {
    const s = csg(n),
      o = Math.round(s / 1024 / 1024);
    n.notificationService?.error(`Video attachments must be ${o} MB or smaller.`);
    return;
  }
  return {
    ...(await hsg(KI0(t), e, n)),
    loadedAt: Date.now()
  };
}
function sRl(t, e) {
  if (!_Dn(t)) return "unsupported_type";
  if (t.size > csg(e)) return "too_large";
}
var msg,
  fsg,
  gsg,
  oRl,
  vsg,
  UDi,
  Axt = L({
    "promptAttachmentUtil.js"() {
      "use strict";

      E(), za(), Rr(), ta(), fs(), A2(), LJ(), msg = new Set(["md", "markdown", "txt", "csv", "json", "har", "xml", "yaml", "yml", "toml", "ini", "log"]), fsg = new Set(["text/plain", "text/markdown", "text/x-markdown", "text/csv", "application/json", "application/har+json", "text/xml", "application/xml", "application/x-yaml", "text/yaml"]), gsg = 15 * 1024 * 1024, oRl = 10 * 1024 * 1024, vsg = new Set(["mp4", "mov", "webm", "mkv", "avi", "wmv", "m4v", "mpeg", "mpg"]), UDi = new Map();
    }
  });
function ZI0(t) {
  const [e] = RS(),
    n = as();
  return jn(() => {
    const i = t.addImage,
      r = t.addVideo;
    if (!i && !r) return;
    const s = e.registerCommand(TCt, o => {
      if (o.clipboardData && o.clipboardData.items) {
        const a = o.clipboardData.items,
          l = Array.from(a).filter(d => d.kind === "file").map(d => d.getAsFile()).filter(d => d !== null),
          c = i === void 0 ? [] : l.filter(d => Rlt(d)),
          u = r === void 0 ? [] : l.filter(d => _Dn(d));
        if (c.length > 0 || u.length > 0) {
          o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation(), e.getRootElement()?.focus({
            preventScroll: !0
          }), i !== void 0 && c.length > 0 && sPi(c, n, i);
          for (const d of u) r?.(d);
          return !0;
        }
      }
      return !1;
    }, rCe);
    Zn(() => {
      s();
    });
  }), null;
}
function JI0(t) {
  const [e] = RS(),
    n = as();
  return jn(() => {
    const i = t.addImage,
      r = t.addDocument,
      s = t.addVideo;
    if (!i && !r && !s) return;
    const o = e.registerCommand(XEn, l => {
        const c = Array.from(l.dataTransfer?.files || []);
        if (!c.length) return !1;
        const u = i === void 0 ? [] : c.filter(p => Rlt(p)),
          d = s === void 0 ? [] : c.filter(p => _Dn(p)),
          h = r === void 0 ? [] : c.filter(p => Ays(p));
        if (u.length === 0 && h.length === 0 && d.length === 0) return !1;
        l.preventDefault(), l.stopPropagation(), l.stopImmediatePropagation(), e.getRootElement()?.focus({
          preventScroll: !0
        }), i !== void 0 && u.length > 0 && sPi(u, n, i);
        for (const p of h) r?.(p);
        for (const p of d) s?.(p);
        return !0;
      }, vR),
      a = e.registerCommand(IQr, l => (l.dataTransfer && (l.dataTransfer.dropEffect = "copy"), !0), rCe);
    Zn(() => {
      o(), a();
    });
  }), null;
}
var ex0 = L({
  "ImagePlugins.js"() {
    "use strict";

    E(), _i(), ix(), D0(), Vo(), LJ(), Axt();
  }
});
function aRl(t) {
  const e = Qr(t),
    n = e.getSelection();
  if (!n) return !1;
  const i = n.getRangeAt(0),
    r = i.cloneRange();
  r.selectNodeContents(t), r.setEnd(i.endContainer, i.endOffset);
  const s = r.getBoundingClientRect().height,
    o = parseInt(e.getComputedStyle(t).lineHeight);
  let a = 0;
  if (n && n.rangeCount > 0) {
    const d = n.getRangeAt(0),
      h = d.cloneRange();
    h.selectNodeContents(t), h.setEnd(d.startContainer, d.startOffset), a = h.toString().length;
  }
  const c = t.innerText.substring(0, a + 1).includes(`
`),
    u = t.innerText.trim() === "";
  return s <= o && (!c || u);
}
function lRl(t) {
  const e = Qr(t),
    n = e.getSelection();
  if (!n) return !1;
  const i = n.getRangeAt(0),
    r = i.cloneRange();
  r.selectNodeContents(t), r.setStart(i.startContainer, i.startOffset);
  const s = r.getBoundingClientRect().height,
    o = parseInt(e.getComputedStyle(t).lineHeight);
  let a = 0;
  if (n && n.rangeCount > 0) {
    const d = n.getRangeAt(0),
      h = d.cloneRange();
    h.selectNodeContents(t), h.setStart(d.endContainer, d.endOffset), a = h.toString().length;
  }
  const c = t.innerText.substring(a).includes(`
`),
    u = t.innerText.trim() === "";
  return s <= o && (!c || u);
}
function tx0(t) {
  const [e] = RS(),
    n = [];
  for (const {
    command: i,
    callback: r,
    priority: s
  } of t.commandListeners ?? []) n.push(e.registerCommand(i, r, s ?? rCe));
  return Zn(() => {
    for (const i of n) i();
  }), null;
}
function nx0() {
  const [t] = RS(),
    e = iw0(t);
  return Zn(e), null;
}
function ix0(t) {
  const [e] = RS(),
    [n, i] = Yt("");
  jn(() => {
    t.text !== void 0 && i(t.text);
  });
  let r = !1;
  const s = e.registerTextContentListener(a => {
      i(a);
    }),
    o = e.registerCommand(YEn, a => {
      const l = ws(() => t.selections),
        c = Yvs(e);
      return a.repeat ? (r = !0, !1) : (!a.repeat && r && (r = !1), c ? !1 : !t.onTryDeleteContext && l.length > 0 && (t.ignoreTextForLastSelectionRemoval && c || n() === "") ? (t.removeSelection()(l.length - 1), !0) : (n() === "" || t.ignoreTextForLastSelectionRemoval && c) && t.onTryDeleteContext ? t.onTryDeleteContext()?.() : !1);
    }, dqe);
  return Zn(() => {
    o(), s();
  }), null;
}
function rx0(t) {
  const [e] = RS(),
    n = fMn(),
    i = e.registerCommand(Q0i, c => (t.setIsFocused && t.setIsFocused(!0), !1), rCe),
    r = e.registerCommand(AQr, c => (t.setIsFocused && t.setIsFocused(!1), !1), rCe);
  let s = 0;
  const o = 100,
    a = c => {
      c.keyCode === 9 && (s = c.timeStamp);
    };
  jn(() => {
    n.window.addEventListener("keydown", a, !0);
  });
  const l = e.registerCommand(Q0i, c => {
    const u = ku();
    return Pc(u) && s + o > c.timeStamp && rbe(u.clone()), !1;
  }, vR);
  return jn(() => {
    t.delegate !== void 0 && t.delegate.setForceFocusNoScroll(() => {
      e.getRootElement().focus({
        preventScroll: !0
      });
    });
  }), Zn(() => {
    i(), r(), l(), n.window.removeEventListener("keydown", a, !0);
  }), null;
}