var Mc,
  nfo,
  Uf,
  VFn,
  jc = W({
    "dialogs.js"() {
      "use strict";

      I(), Ui(), Zp(), ut(), nt(), aT(), qn(), bu(), Mc = vn("dialogService"), nfo = class {
        getConfirmationButtons(e) {
          return this.getButtons(e, 1);
        }
        getPromptButtons(e) {
          return this.getButtons(e, 2);
        }
        getInputButtons(e) {
          return this.getButtons(e, 3);
        }
        getButtons(e, t) {
          const n = [];
          switch (t) {
            case 1:
              {
                const i = e;
                i.primaryButton ? n.push(i.primaryButton) : n.push(k(1846, null)), i.cancelButton ? n.push(i.cancelButton) : n.push(k(1847, null));
                break;
              }
            case 2:
              {
                const i = e;
                Array.isArray(i.buttons) && i.buttons.length > 0 && n.push(...i.buttons.map(r => r.label)), i.cancelButton && (i.cancelButton === !0 ? n.push(k(1848, null)) : typeof i.cancelButton == "string" ? n.push(i.cancelButton) : i.cancelButton.label ? n.push(i.cancelButton.label) : n.push(k(1849, null))), n.length === 0 && n.push(k(1850, null));
                break;
              }
            case 3:
              {
                const i = e;
                i.primaryButton ? n.push(i.primaryButton) : n.push(k(1851, null)), i.cancelButton ? n.push(i.cancelButton) : n.push(k(1852, null));
                break;
              }
          }
          return n;
        }
        getDialogType(e) {
          if (typeof e == "string") return e;
          if (typeof e == "number") return e === Ws.Info ? "info" : e === Ws.Error ? "error" : e === Ws.Warning ? "warning" : "none";
        }
        getPromptResult(e, t, n) {
          const i = [...(e.buttons ?? [])];
          e.cancelButton && typeof e.cancelButton != "string" && typeof e.cancelButton != "boolean" && i.push(e.cancelButton);
          let r = i[t]?.run({
            checkboxChecked: n
          });
          return r instanceof Promise || (r = Promise.resolve(r)), {
            result: r,
            checkboxChecked: n
          };
        }
      }, Uf = vn("fileDialogService"), VFn = 10;
    }
  }),
  KS,
  O0 = W({
    "aiServerConfigService.js"() {
      "use strict";

      I(), ni(), nt(), qp(), eo(), jc(), KS = Zu("aiServerConfigService"), Ye(class extends vt {
        constructor() {
          super({
            id: Qgo.GetCachedServerConfig,
            title: {
              original: "Get Cached Server Config",
              value: "Get Cached Server Config"
            },
            f1: !1
          });
        }
        run(e) {
          return e.get(KS).cachedServerConfig;
        }
      }), Ye(class extends vt {
        constructor() {
          super({
            id: "aiServerConfigService.forceRefresh",
            title: {
              original: "Force Refresh Server Config",
              value: "Force Refresh Server Config"
            },
            f1: !0,
            category: "Developer"
          });
        }
        run(e) {
          const t = e.get(Mc),
            n = zn();
          e.get(KS).forceRefreshServerConfig({
            requestId: n,
            rethrow: !0
          }).then(() => {
            t.info("Server config refreshed", `Request ID: ${n}`);
          }).catch(i => {
            t.error("Failed to refresh server config", `Request ID: ${n}
Error: ${i.message}`);
          });
        }
      });
    }
  }),
  Qy,
  YKi,
  EC = W({
    "composerEventService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), Ct(), tr(), Qy = Zu("composerEventService"), YKi = class extends Ee {
        constructor(e) {
          super(), this._notificationService = e, this._onContextRemovedEmitter = this._register(new be()), this.onContextRemoved = this._onContextRemovedEmitter.event, this._onShouldShowPreviewEmitter = this._register(new be()), this.onShouldShowPreview = this._onShouldShowPreviewEmitter.event, this._onShouldForceTextEmitter = this._register(new be()), this.onShouldForceText = this._onShouldForceTextEmitter.event, this._onDidAiEditFileEmitter = this._register(new be()), this.onDidAiEditFile = this._onDidAiEditFileEmitter.event, this._onDidAcceptDiffWithoutInlineEmitter = this._register(new be()), this.onDidAcceptDiffWithoutInline = this._onDidAcceptDiffWithoutInlineEmitter.event, this._onDidFinishAiEditToolCallEmitter = this._register(new be()), this.onDidFinishAiEditToolCall = this._onDidFinishAiEditToolCallEmitter.event, this._onDidSendRequestEmitter = this._register(new be()), this.onDidSendRequest = this._onDidSendRequestEmitter.event, this._onDidSendRequestForWorkspaceEmitter = this._register(new be()), this.onDidSendRequestForWorkspace = this._onDidSendRequestForWorkspaceEmitter.event, this._onMaybeRunOnComposerSettledEmitter = this._register(new be()), this.onMaybeRunOnComposerSettled = this._onMaybeRunOnComposerSettledEmitter.event, this._onDidContextChangeEmitter = this._register(new be()), this.onDidContextChange = this._onDidContextChangeEmitter.event, this._onDidPasteEmitter = this._register(new be()), this.onDidPaste = this._onDidPasteEmitter.event, this._onDidPasteImageEmitter = this._register(new be()), this.onDidPasteImage = this._onDidPasteImageEmitter.event, this._onShouldSwapComposersEmitter = this._register(new be()), this.onShouldSwapComposers = this._onShouldSwapComposersEmitter.event, this._onDidChangeUnifiedModeEmitter = this._register(new be()), this.onDidChangeUnifiedMode = this._onDidChangeUnifiedModeEmitter.event, this._onDidChangeAgentApprovalModeEmitter = this._register(new be()), this.onDidChangeAgentApprovalMode = this._onDidChangeAgentApprovalModeEmitter.event, this._onDidComposerViewsServiceFinishInitializingEmitter = this._register(new be()), this.onDidComposerViewsServiceFinishInitializing = this._onDidComposerViewsServiceFinishInitializingEmitter.event, this._onDidComposerServiceFinishInitializingEmitter = this._register(new be()), this.onDidComposerServiceFinishInitializing = this._onDidComposerServiceFinishInitializingEmitter.event, this._onWindowInWindowChangedTitleBarEmitter = this._register(new be()), this.onWindowInWindowChangedTitleBar = this._onWindowInWindowChangedTitleBarEmitter.event, this._onDidRegisterNewCodeBlockEmitter = this._register(new be()), this.onDidRegisterNewCodeBlock = this._onDidRegisterNewCodeBlockEmitter.event, this._onResetComposerEmitter = this._register(new be()), this.onResetComposer = this._onResetComposerEmitter.event, this._onDidFinishStreamChatEmitter = this._register(new be()), this.onDidFinishStreamChat = this._onDidFinishStreamChatEmitter.event, this._onDidFinishStreamChatForWorkspaceEmitter = this._register(new be()), this.onDidFinishStreamChatForWorkspace = this._onDidFinishStreamChatForWorkspaceEmitter.event, this._onDidDeleteFileToolCallEmitter = this._register(new be()), this.onDidDeleteFileToolCall = this._onDidDeleteFileToolCallEmitter.event, this._onDidPersistComposerEmitter = this._register(new be()), this.onDidPersistComposer = this._onDidPersistComposerEmitter.event, this._onDidPersistCompletedTurnEmitter = this._register(new be()), this.onDidPersistCompletedTurn = this._onDidPersistCompletedTurnEmitter.event, this._onDidDeleteComposerEmitter = this._register(new be()), this.onDidDeleteComposer = this._onDidDeleteComposerEmitter.event, this._onDidFilesChangeEmitter = this._register(new be()), this.onDidFilesChange = this._onDidFilesChangeEmitter.event, this._onNewFileDeletedEmitter = this._register(new be()), this.onNewFileDeleted = this._onNewFileDeletedEmitter.event, this._onDidDeleteCanvasFileEmitter = this._register(new be()), this.onDidDeleteCanvasFile = this._onDidDeleteCanvasFileEmitter.event, this._onToRemoveDiffsEmitter = this._register(new be()), this.onToRemoveDiffs = this._onToRemoveDiffsEmitter.event, this._onDidUpdateAgentLayoutPaneEmitter = this._register(new be()), this.onDidUpdateAgentLayoutPane = this._onDidUpdateAgentLayoutPaneEmitter.event, this._onDidRequestOpenBranchMenuEmitter = this._register(new be()), this.onDidRequestOpenBranchMenu = this._onDidRequestOpenBranchMenuEmitter.event, this._onDidRequestSwitchSubComposerTabEmitter = this._register(new be()), this.onDidRequestSwitchSubComposerTab = this._onDidRequestSwitchSubComposerTabEmitter.event, this._onDidLoadComposerEmitter = this._register(new be()), this.onDidLoadComposer = this._onDidLoadComposerEmitter.event, this._onDidComposerStopGeneratingEmitter = this._register(new be()), this.onDidComposerStopGenerating = this._onDidComposerStopGeneratingEmitter.event, this._onDidRequestAppendImagesEmitter = this._register(new be()), this.onDidRequestAppendImages = this._onDidRequestAppendImagesEmitter.event, this._isComposerViewsServiceInitialized = !1, this._isComposerServiceInitialized = !1;
        }
        fireContextRemoved(e) {
          this._onContextRemovedEmitter.fire(e);
        }
        fireShouldShowPreview(e) {
          this._onShouldShowPreviewEmitter.fire(e);
        }
        fireShouldForceText(e) {
          this._onShouldForceTextEmitter.fire(e);
        }
        fireDidAiEditFile(e) {
          this._onDidAiEditFileEmitter.fire(e);
        }
        fireDidAcceptDiffWithoutInline(e) {
          this._onDidAcceptDiffWithoutInlineEmitter.fire(e);
        }
        fireDidFinishAiEditToolCall(e) {
          this._onDidFinishAiEditToolCallEmitter.fire(e);
        }
        fireDidSendRequest(e) {
          this._onDidSendRequestEmitter.fire(e);
        }
        fireDidSendRequestForWorkspace(e) {
          this._onDidSendRequestForWorkspaceEmitter.fire(e);
        }
        fireMaybeRunOnComposerSettled(e) {
          this._onMaybeRunOnComposerSettledEmitter.fire(e);
        }
        fireDidContextChange(e) {
          this._onDidContextChangeEmitter.fire(e);
        }
        fireDidPaste(e) {
          this._onDidPasteEmitter.fire(e);
        }
        fireDidPasteImage(e) {
          this._onDidPasteImageEmitter.fire(e);
        }
        fireShouldSwapComposers(e) {
          this._onShouldSwapComposersEmitter.fire(e);
        }
        fireOnDidChangeUnifiedMode(e) {
          this._onDidChangeUnifiedModeEmitter.fire(e);
        }
        fireDidChangeAgentApprovalMode(e) {
          this._onDidChangeAgentApprovalModeEmitter.fire(e);
        }
        fireDidComposerViewsServiceFinishInitializing() {
          this._isComposerViewsServiceInitialized = !0, this._onDidComposerViewsServiceFinishInitializingEmitter.fire();
        }
        fireDidComposerServiceFinishInitializing() {
          this._isComposerServiceInitialized = !0, this._onDidComposerServiceFinishInitializingEmitter.fire();
        }
        fireDidRegisterNewCodeBlock(e) {
          this._onDidRegisterNewCodeBlockEmitter.fire(e);
        }
        fireResetComposer() {
          this._onResetComposerEmitter.fire();
        }
        fireWindowInWindowChangedTitleBar() {
          this._onWindowInWindowChangedTitleBarEmitter.fire();
        }
        fireDidFinishStreamChat(e) {
          this._onDidFinishStreamChatEmitter.fire(e);
        }
        fireDidFinishStreamChatForWorkspace(e) {
          this._onDidFinishStreamChatForWorkspaceEmitter.fire(e);
        }
        fireDidDeleteFileToolCall(e) {
          this._onDidDeleteFileToolCallEmitter.fire(e);
        }
        fireDidPersistComposer(e) {
          this._onDidPersistComposerEmitter.fire(e);
        }
        fireDidPersistCompletedTurn(e) {
          this._onDidPersistCompletedTurnEmitter.fire(e);
        }
        fireDidDeleteComposer(e) {
          this._onDidDeleteComposerEmitter.fire(e);
        }
        fireDidComposerStopGenerating(e) {
          this._onDidComposerStopGeneratingEmitter.fire(e);
        }
        fireDidRequestAppendImages(e) {
          this._onDidRequestAppendImagesEmitter.fire(e);
        }
        fireNewFileDeleted(e) {
          this._onNewFileDeletedEmitter.fire(e);
        }
        fireDidDeleteCanvasFile(e) {
          this._onDidDeleteCanvasFileEmitter.fire(e);
        }
        isComposerViewsServiceInitialized() {
          return this._isComposerViewsServiceInitialized;
        }
        isComposerServiceInitialized() {
          return this._isComposerServiceInitialized;
        }
        fireDidFilesChange(e) {
          this._onDidFilesChangeEmitter.fire(e);
        }
        fireToRemoveDiffs(e) {
          this._onToRemoveDiffsEmitter.fire(e);
        }
        fireDidUpdateAgentLayoutPane(e) {
          this._onDidUpdateAgentLayoutPaneEmitter.fire(e);
        }
        fireDidRequestOpenBranchMenu(e) {
          this._onDidRequestOpenBranchMenuEmitter.fire(e);
        }
        fireDidRequestSwitchSubComposerTab(e) {
          this._onDidRequestSwitchSubComposerTabEmitter.fire(e);
        }
        fireDidLoadComposer(e) {
          this._onDidLoadComposerEmitter.fire(e);
        }
      }, YKi = re([C(0, pi)], YKi), un(Qy, YKi, 0, 1);
    }
  }),
  aeh = {};
rc(aeh, {
  IStructuredLogService: () => Yh,
  MAX_LOGGED_ERROR_DETAILS: () => ifo,
  MAX_LOGGED_ERROR_DETAIL_LENGTH: () => uVt,
  STRUCTURED_LOG_KEYS: () => xul
});
var Yh,
  ifo,
  uVt,
  em = W({
    "structuredLog.js"() {
      "use strict";

      I(), nt(), Sc(), Yh = vn("structuredLogService"), ifo = 5, uVt = 4096;
    }
  }),
  ps,
  UM = W({
    "code.js"() {
      "use strict";

      I(), ps = (e => (e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated", e))(ps || {});
    }
  });
function nnt(e) {
  const t = ps[e];
  return typeof t != "string" ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, n => "_" + n.toLowerCase());
}
function mXv(e) {
  if (!XKi) {
    XKi = {};
    for (const t of Object.values(ps)) typeof t != "string" && (XKi[nnt(t)] = t);
  }
  return XKi[e];
}
var XKi,
  rfo = W({
    "code-string.js"() {
      "use strict";

      I(), UM();
    }
  });
function gXv(e, t) {
  return e.length ? `[${nnt(t)}] ${e}` : `[${nnt(t)}]`;
}
var Wo,
  uL = W({
    "connect-error.js"() {
      "use strict";

      I(), UM(), rfo(), Wo = class Kan extends Error {
        constructor(t, n = ps.Unknown, i, r, s) {
          super(gXv(t, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = t, this.code = n, this.metadata = new Headers(i ?? {}), this.details = r ?? [], this.cause = s;
        }
        static from(t, n = ps.Unknown) {
          return t instanceof Kan ? t : t instanceof Error ? t.name == "AbortError" ? new Kan(t.message, ps.Canceled) : new Kan(t.message, n, void 0, void 0, t) : new Kan(String(t), n, void 0, void 0, t);
        }
        static [Symbol.hasInstance](t) {
          return t instanceof Error ? Object.getPrototypeOf(t) === Kan.prototype ? !0 : t.name === "ConnectError" && "code" in t && typeof t.code == "number" && "metadata" in t && "details" in t && Array.isArray(t.details) && "rawMessage" in t && typeof t.rawMessage == "string" && "cause" in t : !1;
        }
        findDetails(t) {
          const n = "typeName" in t ? {
              findMessage: r => r === t.typeName ? t : void 0
            } : t,
            i = [];
          for (const r of this.details) {
            if ("getType" in r) {
              n.findMessage(r.getType().typeName) && i.push(r);
              continue;
            }
            const s = n.findMessage(r.type);
            if (s) try {
              i.push(s.fromBinary(r.value));
            } catch {}
          }
          return i;
        }
      };
    }
  });
function ceh(...e) {
  const t = new Headers();
  for (const n of e) n.forEach((i, r) => {
    t.append(r, i);
  });
  return t;
}
var ZKi = W({
  "http-headers.js"() {
    "use strict";

    I(), yi(), uL(), UM();
  }
});
function fXv(e, t) {
  const n = {};
  for (const [i, r] of Object.entries(e.methods)) {
    const s = t({
      ...r,
      localName: i,
      service: e
    });
    s != null && (n[i] = s);
  }
  return n;
}
var sfo = W({
    "any-client.js"() {
      "use strict";

      I();
    }
  }),
  VCt,
  qFn = W({
    "compression.js"() {
      "use strict";

      I(), uL(), UM(), VCt = 1;
    }
  });
function vXv(e, t) {
  if (t > e) throw new Wo(`message size ${t} is larger than configured writeMaxBytes ${e}`, ps.ResourceExhausted);
}
function QKi(e, t, n = !1) {
  if (t > e) {
    let i = `message size is larger than configured readMaxBytes ${e}`;
    throw n && (i = `message size ${t} is larger than configured readMaxBytes ${e}`), new Wo(i, ps.ResourceExhausted);
  }
}
var zFn = W({
  "limit-io.js"() {
    "use strict";

    I(), uL(), UM();
  }
});
function _Xv(e) {
  return new leh(e);
}
async function bXv(e, t, n) {
  let {
    flags: i,
    data: r
  } = e;
  if ((i & VCt) === VCt) throw new Wo("invalid envelope, already compressed", ps.Internal);
  return t && r.byteLength >= n && (r = await t.compress(r), i = i | VCt), {
    data: r,
    flags: i
  };
}
async function yXv(e, t, n) {
  let {
    flags: i,
    data: r
  } = e;
  if ((i & VCt) === VCt) {
    if (!t) throw new Wo("received compressed envelope, but do not know how to decompress", ps.Internal);
    r = await t.decompress(r, n), i = i ^ VCt;
  }
  return {
    data: r,
    flags: i
  };
}
function SXv(e, t) {
  const n = new Uint8Array(t.length + 5);
  n.set(t, 5);
  const i = new DataView(n.buffer, n.byteOffset, n.byteLength);
  return i.setUint8(0, e), i.setUint32(1, t.length), n;
}
var leh,
  ueh = W({
    "envelope.js"() {
      "use strict";

      I(), uL(), UM(), qFn(), zFn(), leh = class {
        constructor(e) {
          this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
        }
        get byteLength() {
          return this.buf.reduce((e, t) => e + t.byteLength, 0);
        }
        decode(e) {
          this.buf.push(e);
          const t = [];
          for (;;) {
            let n = this.pop();
            if (!n) break;
            t.push(n);
          }
          return t;
        }
        pop() {
          if (!(!this.env && (this.env = this.head(), !this.env)) && this.cons(this.env.data)) {
            const e = this.env;
            return this.env = void 0, e;
          }
        }
        head() {
          if (!this.cons(this.header)) return;
          const e = this.headerView.getUint8(0),
            t = this.headerView.getUint32(1);
          return QKi(this.readMaxBytes, t, !0), {
            flags: e,
            data: new Uint8Array(t)
          };
        }
        cons(e) {
          const t = e.byteLength;
          if (this.byteLength < t) return !1;
          let n = 0;
          for (; n < t;) {
            const i = this.buf.shift();
            i.byteLength > t - n ? (e.set(i.subarray(0, t - n), n), this.buf.unshift(i.subarray(t - n)), n += t - n) : (e.set(i, n), n += i.byteLength);
          }
          return !0;
        }
      };
    }
  });
function kXv(e, ...t) {
  const [n, i, r] = wXv(t);
  let s = e,
    o;
  return r?.propagateDownStreamError === !0 && (s = o = deh(s)), s = ofo(s, ...n, {
    propagateDownStreamError: !1
  }), i(s).catch(a => o ? o.abort(a).then(() => Promise.reject(a)) : Promise.reject(a));
}
function wXv(e) {
  let t;
  typeof e[e.length - 1] != "function" && (t = e.pop());
  const n = e.pop();
  return [e, n, t];
}
function CXv(e, t) {
  return async function (n) {
    return await DXv(n, e, t);
  };
}
async function* ofo(e, ...t) {
  const [n, i] = TXv(t);
  let r;
  const s = e[Symbol.asyncIterator]();
  let a = {
    [Symbol.asyncIterator]() {
      return s;
    }
  };
  i?.propagateDownStreamError === !0 && (a = r = deh(a));
  for (const l of n) a = l(a);
  const c = a[Symbol.asyncIterator]();
  try {
    for (;;) {
      const l = await c.next();
      if (l.done === !0) break;
      if (!r) {
        yield l.value;
        continue;
      }
      try {
        yield l.value;
      } catch (u) {
        throw await r.abort(u), u;
      }
    }
  } finally {
    i?.propagateDownStreamError === !0 && s.return?.().catch(() => {});
  }
}
function TXv(e) {
  let t;
  return typeof e[e.length - 1] != "function" && (t = e.pop()), [e, t];
}
function EXv(e, t, n) {
  return t === void 0 || n === void 0 ? async function* (i) {
    for await (const r of i) yield {
      flags: 0,
      data: e.serialize(r)
    };
  } : async function* (i) {
    for await (const r of i) {
      let s,
        o = 0;
      r.end ? (o = o | t, s = n.serialize(r.value)) : s = e.serialize(r.value), yield {
        flags: o,
        data: s
      };
    }
  };
}
function IXv(e, t, n) {
  return n && t !== void 0 ? async function* (i) {
    for await (const {
      flags: r,
      data: s
    } of i) (r & t) === t ? yield {
      value: n.parse(s),
      end: !0
    } : yield {
      value: e.parse(s),
      end: !1
    };
  } : async function* (i) {
    for await (const {
      flags: r,
      data: s
    } of i) {
      if (t !== void 0 && (r & t) === t) {
        if (n === null) throw new Wo("unexpected end flag", ps.InvalidArgument);
        continue;
      }
      yield e.parse(s);
    }
  };
}
function xXv(e, t) {
  return async function* (n) {
    for await (const i of n) yield await bXv(i, e, t);
  };
}
function AXv(e, t) {
  return async function* (n) {
    for await (const i of n) yield await yXv(i, e, t);
  };
}
function RXv() {
  return async function* (e) {
    for await (const {
      flags: t,
      data: n
    } of e) yield SXv(t, n);
  };
}
function MXv(e) {
  return async function* (t) {
    const n = _Xv(e);
    for await (const i of t) for (const r of n.decode(i)) yield r;
    if (n.byteLength > 0) throw new Wo("protocol error: incomplete envelope", ps.InvalidArgument);
  };
}
async function DXv(e, t, n) {
  const [i, r] = PXv(n);
  if (i) {
    r > t && QKi(t, r, !0);
    const l = new Uint8Array(r);
    let u = 0;
    for await (const h of e) {
      if (u + h.byteLength > r) throw new Wo(`protocol error: promised ${r} bytes, received ${u + h.byteLength}`, ps.InvalidArgument);
      l.set(h, u), u += h.byteLength;
    }
    if (u < r) throw new Wo(`protocol error: promised ${r} bytes, received ${u}`, ps.InvalidArgument);
    return l;
  }
  const s = [];
  let o = 0;
  for await (const l of e) o += l.byteLength, QKi(t, o), s.push(l);
  const a = new Uint8Array(o);
  let c = 0;
  for (let l = s.shift(); l; l = s.shift()) a.set(l, c), c += l.byteLength;
  return a;
}
function PXv(e) {
  if (e == null) return [!1, 0];
  const t = typeof e == "string" ? parseInt(e, 10) : e;
  return !Number.isSafeInteger(t) || t < 0 ? [!1, t] : [!0, t];
}
function deh(e) {
  const t = e[Symbol.asyncIterator]();
  if (t.throw === void 0) throw new Error("AsyncIterable does not implement throw");
  const n = t;
  let i,
    r,
    s = {
      next() {
        return r = n.next().finally(() => {
          r = void 0;
        }), r;
      },
      throw(a) {
        return n.throw(a);
      }
    };
  t.return !== void 0 && (s = {
    ...s,
    return(a) {
      return n.return(a);
    }
  });
  let o = !1;
  return {
    abort(a) {
      if (i) return i.state;
      const c = () => n.throw(a).then(l => l.done === !0 ? "completed" : "caught", () => "rethrown");
      return r ? (i = {
        reason: a,
        state: r.then(c, c)
      }, i.state) : (i = {
        reason: a,
        state: c()
      }, i.state);
    },
    [Symbol.asyncIterator]() {
      if (o) throw new Error("AsyncIterable cannot be re-used");
      return o = !0, s;
    }
  };
}
function KFn() {
  const e = [],
    t = [];
  let n,
    i,
    r,
    s = new Promise((c, l) => {
      i = c, r = l;
    }),
    o = !1;
  function a() {
    for (const c of e.splice(0, e.length)) c({
      done: !0,
      value: void 0
    });
  }
  return {
    close() {
      o = !0, a();
    },
    async write(c) {
      if (o) throw n ?? new Error("cannot write, WritableIterable already closed");
      const l = e.shift();
      if (l === void 0) t.push(c);else if (l({
        done: !1,
        value: c
      }), e.length > 0) return;
      const u = t.length + 1;
      for (let h = 0; h < u; h++) await s;
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          i(), s = new Promise((h, p) => {
            i = h, r = p;
          });
          const c = t.shift();
          if (c !== void 0) return Promise.resolve({
            done: !1,
            value: c
          });
          if (o) return Promise.resolve({
            done: !0,
            value: void 0
          });
          let l;
          const u = new Promise(h => l = h);
          return e.push(l), u;
        },
        throw(c) {
          return n = c, o = !0, t.splice(0, t.length), s.catch(() => {}), r(n), a(), Promise.resolve({
            done: !0,
            value: void 0
          });
        },
        return() {
          return o = !0, t.splice(0, t.length), i(), s = Promise.reject(new Error("cannot write, consumer called return")), s.catch(() => {}), a(), Promise.resolve({
            done: !0,
            value: void 0
          });
        }
      };
    }
  };
}
async function* heh(e) {
  yield* e;
}
var int = W({
    "async-iterable.js"() {
      "use strict";

      I(), UM(), uL(), ueh(), zFn();
    }
  }),
  LXv = W({
    "callback-client.js"() {
      "use strict";

      I(), yi(), uL(), UM(), sfo(), int();
    }
  });
function peh(e, t) {
  return fXv(e, n => {
    switch (n.kind) {
      case se.Unary:
        return OXv(t, e, n);
      case se.ServerStreaming:
        return FXv(t, e, n);
      case se.ClientStreaming:
        return BXv(t, e, n);
      case se.BiDiStreaming:
        return UXv(t, e, n);
      default:
        return null;
    }
  });
}
function NXv(e, t) {
  return peh(e, t);
}
function OXv(e, t, n) {
  return async function (i, r) {
    const s = await e.unary(t, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues);
    return r?.onHeader?.(s.header), r?.onTrailer?.(s.trailer), s.message;
  };
}
function FXv(e, t, n) {
  return function (i, r) {
    return meh(e.stream(t, n, r?.signal, r?.timeoutMs, r?.headers, heh([i]), r?.contextValues), r);
  };
}
function BXv(e, t, n) {
  return async function (i, r) {
    const s = await e.stream(t, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues);
    r?.onHeader?.(s.header);
    let o,
      a = 0;
    for await (const c of s.message) o = c, a++;
    if (!o) throw new Wo("protocol error: missing response message", ps.Unimplemented);
    if (a > 1) throw new Wo("protocol error: received extra messages for client streaming method", ps.Unimplemented);
    return r?.onTrailer?.(s.trailer), o;
  };
}
function UXv(e, t, n) {
  return function (i, r) {
    return meh(e.stream(t, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues), r);
  };
}
function meh(e, t) {
  const n = (async function* () {
    const i = await e;
    t?.onHeader?.(i.header), yield* i.message, t?.onTrailer?.(i.trailer);
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => n.next()
    })
  };
}
var $Xv = W({
  "promise-client.js"() {
    "use strict";

    I(), yi(), sfo(), uL(), UM(), int();
  }
});
function HXv(...e) {
  const t = new AbortController(),
    n = e.filter(r => r !== void 0).concat(t.signal);
  for (const r of n) {
    if (r.aborted) {
      i.apply(r);
      break;
    }
    r.addEventListener("abort", i);
  }
  function i() {
    t.signal.aborted || t.abort(geh(this));
    for (const r of n) r.removeEventListener("abort", i);
  }
  return t;
}
function WXv(e) {
  const t = new AbortController(),
    n = () => {
      t.abort(new Wo("the operation timed out", ps.DeadlineExceeded));
    };
  let i;
  return e !== void 0 && (e <= 0 ? n() : i = setTimeout(n, e)), {
    signal: t.signal,
    cleanup: () => clearTimeout(i)
  };
}
function geh(e) {
  if (!e.aborted) return;
  if (e.reason !== void 0) return e.reason;
  const t = new Error("This operation was aborted");
  return t.name = "AbortError", t;
}
var JKi = W({
  "signals.js"() {
    "use strict";

    I(), uL(), UM();
  }
});
function afo() {
  return {
    get(e) {
      return e.id in this ? this[e.id] : e.defaultValue;
    },
    set(e, t) {
      return this[e.id] = t, this;
    },
    delete(e) {
      return delete this[e.id], this;
    }
  };
}
function GXv(e, t) {
  return {
    id: Symbol(t?.description),
    defaultValue: e
  };
}
var cfo = W({
    "context-values.js"() {
      "use strict";

      I();
    }
  }),
  dVt = W({
    "implementation.js"() {
      "use strict";

      I(), uL(), UM(), JKi(), cfo();
    }
  }),
  jXv = W({
    "trailer.js"() {
      "use strict";

      I();
    }
  }),
  eYi = W({
    "headers.js"() {
      "use strict";

      I();
    }
  }),
  feh = W({
    "headers.js"() {
      "use strict";

      I(), eYi();
    }
  }),
  VXv = W({
    "content-type.js"() {
      "use strict";

      I();
    }
  }),
  veh = W({
    "parse-timeout.js"() {
      "use strict";

      I(), UM(), uL();
    }
  }),
  tYi,
  qXv = W({
    "status_pb.js"() {
      "use strict";

      I(), yi(), tYi = class vri extends Cg {
        constructor(t) {
          super(), this.code = 0, this.message = "", this.details = [], S.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new vri().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new vri().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new vri().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(vri, t, n);
        }
      }, tYi.runtime = S, tYi.typeName = "google.rpc.Status", tYi.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "details",
        kind: "message",
        T: dms,
        repeated: !0
      }]);
    }
  }),
  _eh = W({
    "trailer-status.js"() {
      "use strict";

      I(), yi(), qXv(), uL(), ZKi(), UM(), eYi();
    }
  }),
  YFn = W({
    "content-type-matcher.js"() {
      "use strict";

      I();
    }
  });
function beh(e, t, n) {
  const i = typeof t == "string" ? t : t.typeName,
    r = typeof n == "string" ? n : n.name;
  return e.toString().replace(/\/?$/, `/${i}/${r}`);
}
var XFn = W({
  "create-method-url.js"() {
    "use strict";

    I();
  }
});
function yeh(e, t) {
  return t instanceof e ? t : new e(t);
}
function zXv(e, t) {
  function n(i) {
    return i.done === !0 ? i : {
      done: i.done,
      value: yeh(e, i.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const i = t[Symbol.asyncIterator](),
        r = {
          next: () => i.next().then(n)
        };
      return i.throw !== void 0 && (r.throw = s => i.throw(s).then(n)), i.return !== void 0 && (r.return = s => i.return(s).then(n)), r;
    }
  };
}
var Seh = W({
  "normalize.js"() {
    "use strict";

    I();
  }
});
function keh(e, t) {
  return t?.concat().reverse().reduce((n, i) => i(n), e) ?? e;
}
var weh = W({
    "interceptor.js"() {
      "use strict";

      I();
    }
  }),
  nYi = W({
    "invoke-implementation.js"() {
      "use strict";

      I(), yi(), uL(), UM(), Seh(), weh();
    }
  });
function KXv(e) {
  const t = {
    ...e
  };
  return t.ignoreUnknownFields ??= !0, t;
}
function Ceh(e, t, n, i) {
  const r = iYi(Teh(e.I, t), i),
    s = iYi(Eeh(e.I, n), i),
    o = iYi(Teh(e.O, t), i),
    a = iYi(Eeh(e.O, n), i);
  return {
    getI(c) {
      return c ? r : s;
    },
    getO(c) {
      return c ? o : a;
    }
  };
}
function iYi(e, t) {
  return {
    serialize(n) {
      const i = e.serialize(n);
      return vXv(t.writeMaxBytes, i.byteLength), i;
    },
    parse(n) {
      return QKi(t.readMaxBytes, n.byteLength, !0), e.parse(n);
    }
  };
}
function Teh(e, t) {
  return {
    parse(n) {
      try {
        return e.fromBinary(n, t);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Wo(`parse binary: ${r}`, ps.Internal);
      }
    },
    serialize(n) {
      try {
        return n.toBinary(t);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Wo(`serialize binary: ${r}`, ps.Internal);
      }
    }
  };
}
function Eeh(e, t) {
  const n = t?.textEncoder ?? new TextEncoder(),
    i = t?.textDecoder ?? new TextDecoder(),
    r = KXv(t);
  return {
    parse(s) {
      try {
        const o = i.decode(s);
        return e.fromJsonString(o, r);
      } catch (o) {
        throw Wo.from(o, ps.InvalidArgument);
      }
    },
    serialize(s) {
      try {
        const o = s.toJsonString(r);
        return n.encode(o);
      } catch (o) {
        throw Wo.from(o, ps.Internal);
      }
    }
  };
}
var ZFn = W({
    "serialization.js"() {
      "use strict";

      I(), uL(), UM(), zFn();
    }
  }),
  QFn = W({
    "universal.js"() {
      "use strict";

      I();
    }
  }),
  JFn = W({
    "universal-handler.js"() {
      "use strict";

      I(), yi(), QFn(), YFn(), zFn(), uL(), UM();
    }
  }),
  YXv = W({
    "handler-factory.js"() {
      "use strict";

      I(), uL(), UM(), dVt(), jXv(), feh(), VXv(), veh(), _eh(), int(), qFn(), YFn(), XFn(), nYi(), ZFn(), JFn(), QFn();
    }
  }),
  XXv = W({
    "content-type.js"() {
      "use strict";

      I();
    }
  }),
  ZXv = W({
    "handler-factory.js"() {
      "use strict";

      I(), dVt(), uL(), UM(), XXv(), eYi(), _eh(), veh(), int(), qFn(), YFn(), XFn(), nYi(), ZFn(), JFn(), QFn();
    }
  });
function QXv(e) {
  if (e === "text/event-stream") return {
    stream: !0,
    binary: !0
  };
  const t = e?.match(Ieh);
  if (!t) return;
  const n = !!t[1],
    i = !!t[3];
  return {
    stream: n,
    binary: i
  };
}
var Ieh,
  xeh,
  Aeh,
  Reh,
  Meh,
  lfo = W({
    "content-type.js"() {
      "use strict";

      I(), Ieh = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i, xeh = "application/proto", Aeh = "application/json", Reh = "application/connect+proto", Meh = "application/connect+json";
    }
  });
function Deh(e, t, n) {
  if (t && new Headers(t).forEach((o, a) => n.metadata.append(a, o)), typeof e != "object" || e == null || Array.isArray(e)) throw n;
  let i = n.code;
  "code" in e && typeof e.code == "string" && (i = mXv(e.code) ?? i);
  const r = e.message;
  if (r != null && typeof r != "string") throw n;
  const s = new Wo(r ?? "", i, t);
  if ("details" in e && Array.isArray(e.details)) for (const o of e.details) {
    if (o === null || typeof o != "object" || Array.isArray(o) || typeof o.type != "string" || typeof o.value != "string") throw n;
    try {
      s.details.push({
        type: o.type,
        value: qXe.dec(o.value),
        debug: o.debug
      });
    } catch {
      throw n;
    }
  }
  return s;
}
function JXv(e, t, n) {
  let i;
  try {
    i = JSON.parse(new TextDecoder().decode(e));
  } catch {
    throw n;
  }
  return Deh(i, t, n);
}
function eZv(e, t) {
  const n = {
    code: nnt(e.code)
  };
  return e.rawMessage.length > 0 && (n.message = e.rawMessage), e.details.length > 0 && (n.details = e.details.map(i => {
    if ("getType" in i) {
      const r = {
        type: i.getType().typeName,
        value: i.toBinary()
      };
      try {
        r.debug = i.toJson(t);
      } catch {}
      return r;
    }
    return i;
  }).map(({
    value: i,
    ...r
  }) => ({
    ...r,
    value: qXe.enc(i).replace(/=+$/, "")
  }))), n;
}
var ufo = W({
  "error-json.js"() {
    "use strict";

    I(), yi(), UM(), uL(), rfo();
  }
});