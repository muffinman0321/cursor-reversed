var ud,
  sJa,
  Zy,
  CTi,
  _d = L({
    "dialogs.js"() {
      "use strict";

      E(), Rr(), rb(), Lt(), kt(), jx(), Ri(), sp(), ud = Qn("dialogService"), sJa = class {
        getConfirmationButtons(t) {
          return this.getButtons(t, 1);
        }
        getPromptButtons(t) {
          return this.getButtons(t, 2);
        }
        getInputButtons(t) {
          return this.getButtons(t, 3);
        }
        getButtons(t, e) {
          const n = [];
          switch (e) {
            case 1:
              {
                const i = t;
                i.primaryButton ? n.push(i.primaryButton) : n.push(D(1846, null)), i.cancelButton ? n.push(i.cancelButton) : n.push(D(1847, null));
                break;
              }
            case 2:
              {
                const i = t;
                Array.isArray(i.buttons) && i.buttons.length > 0 && n.push(...i.buttons.map(r => r.label)), i.cancelButton && (i.cancelButton === !0 ? n.push(D(1848, null)) : typeof i.cancelButton == "string" ? n.push(i.cancelButton) : i.cancelButton.label ? n.push(i.cancelButton.label) : n.push(D(1849, null))), n.length === 0 && n.push(D(1850, null));
                break;
              }
            case 3:
              {
                const i = t;
                i.primaryButton ? n.push(i.primaryButton) : n.push(D(1851, null)), i.cancelButton ? n.push(i.cancelButton) : n.push(D(1852, null));
                break;
              }
          }
          return n;
        }
        getDialogType(t) {
          if (typeof t == "string") return t;
          if (typeof t == "number") return t === Wa.Info ? "info" : t === Wa.Error ? "error" : t === Wa.Warning ? "warning" : "none";
        }
        getPromptResult(t, e, n) {
          const i = [...(t.buttons ?? [])];
          t.cancelButton && typeof t.cancelButton != "string" && typeof t.cancelButton != "boolean" && i.push(t.cancelButton);
          let r = i[e]?.run({
            checkboxChecked: n
          });
          return r instanceof Promise || (r = Promise.resolve(r)), {
            result: r,
            checkboxChecked: n
          };
        }
      }, Zy = Qn("fileDialogService"), CTi = 10;
    }
  }),
  Fy,
  Lk = L({
    "aiServerConfigService.js"() {
      "use strict";

      E(), ss(), kt(), Hm(), ta(), _d(), Fy = gl("aiServerConfigService"), Ht(class extends ln {
        constructor() {
          super({
            id: tJa.GetCachedServerConfig,
            title: {
              original: "Get Cached Server Config",
              value: "Get Cached Server Config"
            },
            f1: !1
          });
        }
        run(t) {
          return t.get(Fy).cachedServerConfig;
        }
      }), Ht(class extends ln {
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
        run(t) {
          const e = t.get(ud),
            n = xi();
          t.get(Fy).forceRefreshServerConfig({
            requestId: n,
            rethrow: !0
          }).then(() => {
            e.info("Server config refreshed", `Request ID: ${n}`);
          }).catch(i => {
            e.error("Failed to refresh server config", `Request ID: ${n}
Error: ${i.message}`);
          });
        }
      });
    }
  }),
  Xb,
  Nns,
  iS = L({
    "composerEventService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), qt(), Gs(), Xb = gl("composerEventService"), Nns = class extends at {
        constructor(t) {
          super(), this._notificationService = t, this._onContextRemovedEmitter = this._register(new Ze()), this.onContextRemoved = this._onContextRemovedEmitter.event, this._onShouldShowPreviewEmitter = this._register(new Ze()), this.onShouldShowPreview = this._onShouldShowPreviewEmitter.event, this._onShouldForceTextEmitter = this._register(new Ze()), this.onShouldForceText = this._onShouldForceTextEmitter.event, this._onDidAiEditFileEmitter = this._register(new Ze()), this.onDidAiEditFile = this._onDidAiEditFileEmitter.event, this._onDidAcceptDiffWithoutInlineEmitter = this._register(new Ze()), this.onDidAcceptDiffWithoutInline = this._onDidAcceptDiffWithoutInlineEmitter.event, this._onDidFinishAiEditToolCallEmitter = this._register(new Ze()), this.onDidFinishAiEditToolCall = this._onDidFinishAiEditToolCallEmitter.event, this._onDidSendRequestEmitter = this._register(new Ze()), this.onDidSendRequest = this._onDidSendRequestEmitter.event, this._onDidSendRequestForWorkspaceEmitter = this._register(new Ze()), this.onDidSendRequestForWorkspace = this._onDidSendRequestForWorkspaceEmitter.event, this._onMaybeRunOnComposerSettledEmitter = this._register(new Ze()), this.onMaybeRunOnComposerSettled = this._onMaybeRunOnComposerSettledEmitter.event, this._onDidContextChangeEmitter = this._register(new Ze()), this.onDidContextChange = this._onDidContextChangeEmitter.event, this._onDidPasteEmitter = this._register(new Ze()), this.onDidPaste = this._onDidPasteEmitter.event, this._onDidPasteImageEmitter = this._register(new Ze()), this.onDidPasteImage = this._onDidPasteImageEmitter.event, this._onShouldSwapComposersEmitter = this._register(new Ze()), this.onShouldSwapComposers = this._onShouldSwapComposersEmitter.event, this._onDidChangeUnifiedModeEmitter = this._register(new Ze()), this.onDidChangeUnifiedMode = this._onDidChangeUnifiedModeEmitter.event, this._onDidChangeAgentApprovalModeEmitter = this._register(new Ze()), this.onDidChangeAgentApprovalMode = this._onDidChangeAgentApprovalModeEmitter.event, this._onDidComposerViewsServiceFinishInitializingEmitter = this._register(new Ze()), this.onDidComposerViewsServiceFinishInitializing = this._onDidComposerViewsServiceFinishInitializingEmitter.event, this._onDidComposerServiceFinishInitializingEmitter = this._register(new Ze()), this.onDidComposerServiceFinishInitializing = this._onDidComposerServiceFinishInitializingEmitter.event, this._onWindowInWindowChangedTitleBarEmitter = this._register(new Ze()), this.onWindowInWindowChangedTitleBar = this._onWindowInWindowChangedTitleBarEmitter.event, this._onDidRegisterNewCodeBlockEmitter = this._register(new Ze()), this.onDidRegisterNewCodeBlock = this._onDidRegisterNewCodeBlockEmitter.event, this._onResetComposerEmitter = this._register(new Ze()), this.onResetComposer = this._onResetComposerEmitter.event, this._onDidFinishStreamChatEmitter = this._register(new Ze()), this.onDidFinishStreamChat = this._onDidFinishStreamChatEmitter.event, this._onDidFinishStreamChatForWorkspaceEmitter = this._register(new Ze()), this.onDidFinishStreamChatForWorkspace = this._onDidFinishStreamChatForWorkspaceEmitter.event, this._onDidDeleteFileToolCallEmitter = this._register(new Ze()), this.onDidDeleteFileToolCall = this._onDidDeleteFileToolCallEmitter.event, this._onDidPersistComposerEmitter = this._register(new Ze()), this.onDidPersistComposer = this._onDidPersistComposerEmitter.event, this._onDidPersistCompletedTurnEmitter = this._register(new Ze()), this.onDidPersistCompletedTurn = this._onDidPersistCompletedTurnEmitter.event, this._onDidDeleteComposerEmitter = this._register(new Ze()), this.onDidDeleteComposer = this._onDidDeleteComposerEmitter.event, this._onDidFilesChangeEmitter = this._register(new Ze()), this.onDidFilesChange = this._onDidFilesChangeEmitter.event, this._onNewFileDeletedEmitter = this._register(new Ze()), this.onNewFileDeleted = this._onNewFileDeletedEmitter.event, this._onDidDeleteCanvasFileEmitter = this._register(new Ze()), this.onDidDeleteCanvasFile = this._onDidDeleteCanvasFileEmitter.event, this._onToRemoveDiffsEmitter = this._register(new Ze()), this.onToRemoveDiffs = this._onToRemoveDiffsEmitter.event, this._onDidUpdateAgentLayoutPaneEmitter = this._register(new Ze()), this.onDidUpdateAgentLayoutPane = this._onDidUpdateAgentLayoutPaneEmitter.event, this._onDidRequestOpenBranchMenuEmitter = this._register(new Ze()), this.onDidRequestOpenBranchMenu = this._onDidRequestOpenBranchMenuEmitter.event, this._onDidRequestSwitchSubComposerTabEmitter = this._register(new Ze()), this.onDidRequestSwitchSubComposerTab = this._onDidRequestSwitchSubComposerTabEmitter.event, this._onDidLoadComposerEmitter = this._register(new Ze()), this.onDidLoadComposer = this._onDidLoadComposerEmitter.event, this._onDidComposerStopGeneratingEmitter = this._register(new Ze()), this.onDidComposerStopGenerating = this._onDidComposerStopGeneratingEmitter.event, this._onDidRequestAppendImagesEmitter = this._register(new Ze()), this.onDidRequestAppendImages = this._onDidRequestAppendImagesEmitter.event, this._isComposerViewsServiceInitialized = !1, this._isComposerServiceInitialized = !1;
        }
        fireContextRemoved(t) {
          this._onContextRemovedEmitter.fire(t);
        }
        fireShouldShowPreview(t) {
          this._onShouldShowPreviewEmitter.fire(t);
        }
        fireShouldForceText(t) {
          this._onShouldForceTextEmitter.fire(t);
        }
        fireDidAiEditFile(t) {
          this._onDidAiEditFileEmitter.fire(t);
        }
        fireDidAcceptDiffWithoutInline(t) {
          this._onDidAcceptDiffWithoutInlineEmitter.fire(t);
        }
        fireDidFinishAiEditToolCall(t) {
          this._onDidFinishAiEditToolCallEmitter.fire(t);
        }
        fireDidSendRequest(t) {
          this._onDidSendRequestEmitter.fire(t);
        }
        fireDidSendRequestForWorkspace(t) {
          this._onDidSendRequestForWorkspaceEmitter.fire(t);
        }
        fireMaybeRunOnComposerSettled(t) {
          this._onMaybeRunOnComposerSettledEmitter.fire(t);
        }
        fireDidContextChange(t) {
          this._onDidContextChangeEmitter.fire(t);
        }
        fireDidPaste(t) {
          this._onDidPasteEmitter.fire(t);
        }
        fireDidPasteImage(t) {
          this._onDidPasteImageEmitter.fire(t);
        }
        fireShouldSwapComposers(t) {
          this._onShouldSwapComposersEmitter.fire(t);
        }
        fireOnDidChangeUnifiedMode(t) {
          this._onDidChangeUnifiedModeEmitter.fire(t);
        }
        fireDidChangeAgentApprovalMode(t) {
          this._onDidChangeAgentApprovalModeEmitter.fire(t);
        }
        fireDidComposerViewsServiceFinishInitializing() {
          this._isComposerViewsServiceInitialized = !0, this._onDidComposerViewsServiceFinishInitializingEmitter.fire();
        }
        fireDidComposerServiceFinishInitializing() {
          this._isComposerServiceInitialized = !0, this._onDidComposerServiceFinishInitializingEmitter.fire();
        }
        fireDidRegisterNewCodeBlock(t) {
          this._onDidRegisterNewCodeBlockEmitter.fire(t);
        }
        fireResetComposer() {
          this._onResetComposerEmitter.fire();
        }
        fireWindowInWindowChangedTitleBar() {
          this._onWindowInWindowChangedTitleBarEmitter.fire();
        }
        fireDidFinishStreamChat(t) {
          this._onDidFinishStreamChatEmitter.fire(t);
        }
        fireDidFinishStreamChatForWorkspace(t) {
          this._onDidFinishStreamChatForWorkspaceEmitter.fire(t);
        }
        fireDidDeleteFileToolCall(t) {
          this._onDidDeleteFileToolCallEmitter.fire(t);
        }
        fireDidPersistComposer(t) {
          this._onDidPersistComposerEmitter.fire(t);
        }
        fireDidPersistCompletedTurn(t) {
          this._onDidPersistCompletedTurnEmitter.fire(t);
        }
        fireDidDeleteComposer(t) {
          this._onDidDeleteComposerEmitter.fire(t);
        }
        fireDidComposerStopGenerating(t) {
          this._onDidComposerStopGeneratingEmitter.fire(t);
        }
        fireDidRequestAppendImages(t) {
          this._onDidRequestAppendImagesEmitter.fire(t);
        }
        fireNewFileDeleted(t) {
          this._onNewFileDeletedEmitter.fire(t);
        }
        fireDidDeleteCanvasFile(t) {
          this._onDidDeleteCanvasFileEmitter.fire(t);
        }
        isComposerViewsServiceInitialized() {
          return this._isComposerViewsServiceInitialized;
        }
        isComposerServiceInitialized() {
          return this._isComposerServiceInitialized;
        }
        fireDidFilesChange(t) {
          this._onDidFilesChangeEmitter.fire(t);
        }
        fireToRemoveDiffs(t) {
          this._onToRemoveDiffsEmitter.fire(t);
        }
        fireDidUpdateAgentLayoutPane(t) {
          this._onDidUpdateAgentLayoutPaneEmitter.fire(t);
        }
        fireDidRequestOpenBranchMenu(t) {
          this._onDidRequestOpenBranchMenuEmitter.fire(t);
        }
        fireDidRequestSwitchSubComposerTab(t) {
          this._onDidRequestSwitchSubComposerTabEmitter.fire(t);
        }
        fireDidLoadComposer(t) {
          this._onDidLoadComposerEmitter.fire(t);
        }
      }, Nns = Ae([F(0, $r)], Nns), Cn(Xb, Nns, 0, 1);
    }
  }),
  tr,
  lL = L({
    "code.js"() {
      "use strict";

      E(), tr = (t => (t[t.Canceled = 1] = "Canceled", t[t.Unknown = 2] = "Unknown", t[t.InvalidArgument = 3] = "InvalidArgument", t[t.DeadlineExceeded = 4] = "DeadlineExceeded", t[t.NotFound = 5] = "NotFound", t[t.AlreadyExists = 6] = "AlreadyExists", t[t.PermissionDenied = 7] = "PermissionDenied", t[t.ResourceExhausted = 8] = "ResourceExhausted", t[t.FailedPrecondition = 9] = "FailedPrecondition", t[t.Aborted = 10] = "Aborted", t[t.OutOfRange = 11] = "OutOfRange", t[t.Unimplemented = 12] = "Unimplemented", t[t.Internal = 13] = "Internal", t[t.Unavailable = 14] = "Unavailable", t[t.DataLoss = 15] = "DataLoss", t[t.Unauthenticated = 16] = "Unauthenticated", t))(tr || {});
    }
  });
function aat(t) {
  const e = tr[t];
  return typeof e != "string" ? t.toString() : e[0].toLowerCase() + e.substring(1).replace(/[A-Z]/g, n => "_" + n.toLowerCase());
}
function bIk(t) {
  if (!Lns) {
    Lns = {};
    for (const e of Object.values(tr)) typeof e != "string" && (Lns[aat(e)] = e);
  }
  return Lns[t];
}
var Lns,
  Ons = L({
    "code-string.js"() {
      "use strict";

      E(), lL();
    }
  });
function yIk(t, e) {
  return t.length ? `[${aat(e)}] ${t}` : `[${aat(e)}]`;
}
var Ts,
  Z6 = L({
    "connect-error.js"() {
      "use strict";

      E(), lL(), Ons(), Ts = class AGn extends Error {
        constructor(e, n = tr.Unknown, i, r, s) {
          super(yIk(e, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = n, this.metadata = new Headers(i ?? {}), this.details = r ?? [], this.cause = s;
        }
        static from(e, n = tr.Unknown) {
          return e instanceof AGn ? e : e instanceof Error ? e.name == "AbortError" ? new AGn(e.message, tr.Canceled) : new AGn(e.message, n, void 0, void 0, e) : new AGn(String(e), n, void 0, void 0, e);
        }
        static [Symbol.hasInstance](e) {
          return e instanceof Error ? Object.getPrototypeOf(e) === AGn.prototype ? !0 : e.name === "ConnectError" && "code" in e && typeof e.code == "number" && "metadata" in e && "details" in e && Array.isArray(e.details) && "rawMessage" in e && typeof e.rawMessage == "string" && "cause" in e : !1;
        }
        findDetails(e) {
          const n = "typeName" in e ? {
              findMessage: r => r === e.typeName ? e : void 0
            } : e,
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
function WXm(...t) {
  const e = new Headers();
  for (const n of t) n.forEach((i, r) => {
    e.append(r, i);
  });
  return e;
}
var Fns = L({
  "http-headers.js"() {
    "use strict";

    E(), hr(), Z6(), lL();
  }
});
function SIk(t, e) {
  const n = {};
  for (const [i, r] of Object.entries(t.methods)) {
    const s = e({
      ...r,
      localName: i,
      service: t
    });
    s != null && (n[i] = s);
  }
  return n;
}
var oJa = L({
    "any-client.js"() {
      "use strict";

      E();
    }
  }),
  Azt,
  TTi = L({
    "compression.js"() {
      "use strict";

      E(), Z6(), lL(), Azt = 1;
    }
  });
function kIk(t, e) {
  if (e > t) throw new Ts(`message size ${e} is larger than configured writeMaxBytes ${t}`, tr.ResourceExhausted);
}
function Bns(t, e, n = !1) {
  if (e > t) {
    let i = `message size is larger than configured readMaxBytes ${t}`;
    throw n && (i = `message size ${e} is larger than configured readMaxBytes ${t}`), new Ts(i, tr.ResourceExhausted);
  }
}
var ETi = L({
  "limit-io.js"() {
    "use strict";

    E(), Z6(), lL();
  }
});
function wIk(t) {
  return new GXm(t);
}
async function CIk(t, e, n) {
  let {
    flags: i,
    data: r
  } = t;
  if ((i & Azt) === Azt) throw new Ts("invalid envelope, already compressed", tr.Internal);
  return e && r.byteLength >= n && (r = await e.compress(r), i = i | Azt), {
    data: r,
    flags: i
  };
}
async function TIk(t, e, n) {
  let {
    flags: i,
    data: r
  } = t;
  if ((i & Azt) === Azt) {
    if (!e) throw new Ts("received compressed envelope, but do not know how to decompress", tr.Internal);
    r = await e.decompress(r, n), i = i ^ Azt;
  }
  return {
    data: r,
    flags: i
  };
}
function EIk(t, e) {
  const n = new Uint8Array(e.length + 5);
  n.set(e, 5);
  const i = new DataView(n.buffer, n.byteOffset, n.byteLength);
  return i.setUint8(0, t), i.setUint32(1, e.length), n;
}
var GXm,
  qXm = L({
    "envelope.js"() {
      "use strict";

      E(), Z6(), lL(), TTi(), ETi(), GXm = class {
        constructor(t) {
          this.readMaxBytes = t, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
        }
        get byteLength() {
          return this.buf.reduce((t, e) => t + e.byteLength, 0);
        }
        decode(t) {
          this.buf.push(t);
          const e = [];
          for (;;) {
            let n = this.pop();
            if (!n) break;
            e.push(n);
          }
          return e;
        }
        pop() {
          if (!(!this.env && (this.env = this.head(), !this.env)) && this.cons(this.env.data)) {
            const t = this.env;
            return this.env = void 0, t;
          }
        }
        head() {
          if (!this.cons(this.header)) return;
          const t = this.headerView.getUint8(0),
            e = this.headerView.getUint32(1);
          return Bns(this.readMaxBytes, e, !0), {
            flags: t,
            data: new Uint8Array(e)
          };
        }
        cons(t) {
          const e = t.byteLength;
          if (this.byteLength < e) return !1;
          let n = 0;
          for (; n < e;) {
            const i = this.buf.shift();
            i.byteLength > e - n ? (t.set(i.subarray(0, e - n), n), this.buf.unshift(i.subarray(e - n)), n += e - n) : (t.set(i, n), n += i.byteLength);
          }
          return !0;
        }
      };
    }
  });
function IIk(t, ...e) {
  const [n, i, r] = xIk(e);
  let s = t,
    o;
  return r?.propagateDownStreamError === !0 && (s = o = zXm(s)), s = aJa(s, ...n, {
    propagateDownStreamError: !1
  }), i(s).catch(a => o ? o.abort(a).then(() => Promise.reject(a)) : Promise.reject(a));
}
function xIk(t) {
  let e;
  typeof t[t.length - 1] != "function" && (e = t.pop());
  const n = t.pop();
  return [t, n, e];
}
function AIk(t, e) {
  return async function (n) {
    return await FIk(n, t, e);
  };
}
async function* aJa(t, ...e) {
  const [n, i] = RIk(e);
  let r;
  const s = t[Symbol.asyncIterator]();
  let a = {
    [Symbol.asyncIterator]() {
      return s;
    }
  };
  i?.propagateDownStreamError === !0 && (a = r = zXm(a));
  for (const c of n) a = c(a);
  const l = a[Symbol.asyncIterator]();
  try {
    for (;;) {
      const c = await l.next();
      if (c.done === !0) break;
      if (!r) {
        yield c.value;
        continue;
      }
      try {
        yield c.value;
      } catch (u) {
        throw await r.abort(u), u;
      }
    }
  } finally {
    i?.propagateDownStreamError === !0 && s.return?.().catch(() => {});
  }
}
function RIk(t) {
  let e;
  return typeof t[t.length - 1] != "function" && (e = t.pop()), [t, e];
}
function PIk(t, e, n) {
  return e === void 0 || n === void 0 ? async function* (i) {
    for await (const r of i) yield {
      flags: 0,
      data: t.serialize(r)
    };
  } : async function* (i) {
    for await (const r of i) {
      let s,
        o = 0;
      r.end ? (o = o | e, s = n.serialize(r.value)) : s = t.serialize(r.value), yield {
        flags: o,
        data: s
      };
    }
  };
}
function MIk(t, e, n) {
  return n && e !== void 0 ? async function* (i) {
    for await (const {
      flags: r,
      data: s
    } of i) (r & e) === e ? yield {
      value: n.parse(s),
      end: !0
    } : yield {
      value: t.parse(s),
      end: !1
    };
  } : async function* (i) {
    for await (const {
      flags: r,
      data: s
    } of i) {
      if (e !== void 0 && (r & e) === e) {
        if (n === null) throw new Ts("unexpected end flag", tr.InvalidArgument);
        continue;
      }
      yield t.parse(s);
    }
  };
}
function DIk(t, e) {
  return async function* (n) {
    for await (const i of n) yield await CIk(i, t, e);
  };
}
function NIk(t, e) {
  return async function* (n) {
    for await (const i of n) yield await TIk(i, t, e);
  };
}
function LIk() {
  return async function* (t) {
    for await (const {
      flags: e,
      data: n
    } of t) yield EIk(e, n);
  };
}
function OIk(t) {
  return async function* (e) {
    const n = wIk(t);
    for await (const i of e) for (const r of n.decode(i)) yield r;
    if (n.byteLength > 0) throw new Ts("protocol error: incomplete envelope", tr.InvalidArgument);
  };
}
async function FIk(t, e, n) {
  const [i, r] = BIk(n);
  if (i) {
    r > e && Bns(e, r, !0);
    const c = new Uint8Array(r);
    let u = 0;
    for await (const d of t) {
      if (u + d.byteLength > r) throw new Ts(`protocol error: promised ${r} bytes, received ${u + d.byteLength}`, tr.InvalidArgument);
      c.set(d, u), u += d.byteLength;
    }
    if (u < r) throw new Ts(`protocol error: promised ${r} bytes, received ${u}`, tr.InvalidArgument);
    return c;
  }
  const s = [];
  let o = 0;
  for await (const c of t) o += c.byteLength, Bns(e, o), s.push(c);
  const a = new Uint8Array(o);
  let l = 0;
  for (let c = s.shift(); c; c = s.shift()) a.set(c, l), l += c.byteLength;
  return a;
}
function BIk(t) {
  if (t == null) return [!1, 0];
  const e = typeof t == "string" ? parseInt(t, 10) : t;
  return !Number.isSafeInteger(e) || e < 0 ? [!1, e] : [!0, e];
}
function zXm(t) {
  const e = t[Symbol.asyncIterator]();
  if (e.throw === void 0) throw new Error("AsyncIterable does not implement throw");
  const n = e;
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
  e.return !== void 0 && (s = {
    ...s,
    return(a) {
      return n.return(a);
    }
  });
  let o = !1;
  return {
    abort(a) {
      if (i) return i.state;
      const l = () => n.throw(a).then(c => c.done === !0 ? "completed" : "caught", () => "rethrown");
      return r ? (i = {
        reason: a,
        state: r.then(l, l)
      }, i.state) : (i = {
        reason: a,
        state: l()
      }, i.state);
    },
    [Symbol.asyncIterator]() {
      if (o) throw new Error("AsyncIterable cannot be re-used");
      return o = !0, s;
    }
  };
}
function Rzt() {
  const t = [],
    e = [];
  let n,
    i,
    r,
    s = new Promise((l, c) => {
      i = l, r = c;
    }),
    o = !1;
  function a() {
    for (const l of t.splice(0, t.length)) l({
      done: !0,
      value: void 0
    });
  }
  return {
    close() {
      o = !0, a();
    },
    async write(l) {
      if (o) throw n ?? new Error("cannot write, WritableIterable already closed");
      const c = t.shift();
      if (c === void 0) e.push(l);else if (c({
        done: !1,
        value: l
      }), t.length > 0) return;
      const u = e.length + 1;
      for (let d = 0; d < u; d++) await s;
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          i(), s = new Promise((d, h) => {
            i = d, r = h;
          });
          const l = e.shift();
          if (l !== void 0) return Promise.resolve({
            done: !1,
            value: l
          });
          if (o) return Promise.resolve({
            done: !0,
            value: void 0
          });
          let c;
          const u = new Promise(d => c = d);
          return t.push(c), u;
        },
        throw(l) {
          return n = l, o = !0, e.splice(0, e.length), s.catch(() => {}), r(n), a(), Promise.resolve({
            done: !0,
            value: void 0
          });
        },
        return() {
          return o = !0, e.splice(0, e.length), i(), s = Promise.reject(new Error("cannot write, consumer called return")), s.catch(() => {}), a(), Promise.resolve({
            done: !0,
            value: void 0
          });
        }
      };
    }
  };
}
async function* VXm(t) {
  yield* t;
}
var gTt = L({
    "async-iterable.js"() {
      "use strict";

      E(), lL(), Z6(), qXm(), ETi();
    }
  }),
  UIk = L({
    "callback-client.js"() {
      "use strict";

      E(), hr(), Z6(), lL(), oJa(), gTt();
    }
  });
function KXm(t, e) {
  return SIk(t, n => {
    switch (n.kind) {
      case Se.Unary:
        return jIk(e, t, n);
      case Se.ServerStreaming:
        return $Ik(e, t, n);
      case Se.ClientStreaming:
        return HIk(e, t, n);
      case Se.BiDiStreaming:
        return WIk(e, t, n);
      default:
        return null;
    }
  });
}
function lJa(t, e) {
  return KXm(t, e);
}
function jIk(t, e, n) {
  return async function (i, r) {
    const s = await t.unary(e, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues);
    return r?.onHeader?.(s.header), r?.onTrailer?.(s.trailer), s.message;
  };
}
function $Ik(t, e, n) {
  return function (i, r) {
    return YXm(t.stream(e, n, r?.signal, r?.timeoutMs, r?.headers, VXm([i]), r?.contextValues), r);
  };
}
function HIk(t, e, n) {
  return async function (i, r) {
    const s = await t.stream(e, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues);
    r?.onHeader?.(s.header);
    let o,
      a = 0;
    for await (const l of s.message) o = l, a++;
    if (!o) throw new Ts("protocol error: missing response message", tr.Unimplemented);
    if (a > 1) throw new Ts("protocol error: received extra messages for client streaming method", tr.Unimplemented);
    return r?.onTrailer?.(s.trailer), o;
  };
}
function WIk(t, e, n) {
  return function (i, r) {
    return YXm(t.stream(e, n, r?.signal, r?.timeoutMs, r?.headers, i, r?.contextValues), r);
  };
}
function YXm(t, e) {
  const n = (async function* () {
    const i = await t;
    e?.onHeader?.(i.header), yield* i.message, e?.onTrailer?.(i.trailer);
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => n.next()
    })
  };
}
var GIk = L({
  "promise-client.js"() {
    "use strict";

    E(), hr(), oJa(), Z6(), lL(), gTt();
  }
});
function qIk(...t) {
  const e = new AbortController(),
    n = t.filter(r => r !== void 0).concat(e.signal);
  for (const r of n) {
    if (r.aborted) {
      i.apply(r);
      break;
    }
    r.addEventListener("abort", i);
  }
  function i() {
    e.signal.aborted || e.abort(XXm(this));
    for (const r of n) r.removeEventListener("abort", i);
  }
  return e;
}
function zIk(t) {
  const e = new AbortController(),
    n = () => {
      e.abort(new Ts("the operation timed out", tr.DeadlineExceeded));
    };
  let i;
  return t !== void 0 && (t <= 0 ? n() : i = setTimeout(n, t)), {
    signal: e.signal,
    cleanup: () => clearTimeout(i)
  };
}
function XXm(t) {
  if (!t.aborted) return;
  if (t.reason !== void 0) return t.reason;
  const e = new Error("This operation was aborted");
  return e.name = "AbortError", e;
}
var Uns = L({
  "signals.js"() {
    "use strict";

    E(), Z6(), lL();
  }
});
function cJa() {
  return {
    get(t) {
      return t.id in this ? this[t.id] : t.defaultValue;
    },
    set(t, e) {
      return this[t.id] = e, this;
    },
    delete(t) {
      return delete this[t.id], this;
    }
  };
}
function VIk(t, e) {
  return {
    id: Symbol(e?.description),
    defaultValue: t
  };
}
var uJa = L({
    "context-values.js"() {
      "use strict";

      E();
    }
  }),
  hxn = L({
    "implementation.js"() {
      "use strict";

      E(), Z6(), lL(), Uns(), uJa();
    }
  }),
  KIk = L({
    "trailer.js"() {
      "use strict";

      E();
    }
  }),
  jns = L({
    "headers.js"() {
      "use strict";

      E();
    }
  }),
  QXm = L({
    "headers.js"() {
      "use strict";

      E(), jns();
    }
  }),
  YIk = L({
    "content-type.js"() {
      "use strict";

      E();
    }
  }),
  ZXm = L({
    "parse-timeout.js"() {
      "use strict";

      E(), lL(), Z6();
    }
  }),
  $ns,
  XIk = L({
    "status_pb.js"() {
      "use strict";

      E(), hr(), $ns = class Bir extends Rm {
        constructor(e) {
          super(), this.code = 0, this.message = "", this.details = [], x.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Bir().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Bir().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Bir().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Bir, e, n);
        }
      }, $ns.runtime = x, $ns.typeName = "google.rpc.Status", $ns.fields = x.util.newFieldList(() => [{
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
        T: u9o,
        repeated: !0
      }]);
    }
  }),
  JXm = L({
    "trailer-status.js"() {
      "use strict";

      E(), hr(), XIk(), Z6(), Fns(), lL(), jns();
    }
  }),
  ITi = L({
    "content-type-matcher.js"() {
      "use strict";

      E();
    }
  });
function eQm(t, e, n) {
  const i = typeof e == "string" ? e : e.typeName,
    r = typeof n == "string" ? n : n.name;
  return t.toString().replace(/\/?$/, `/${i}/${r}`);
}
var xTi = L({
  "create-method-url.js"() {
    "use strict";

    E();
  }
});
function tQm(t, e) {
  return e instanceof t ? e : new t(e);
}
function QIk(t, e) {
  function n(i) {
    return i.done === !0 ? i : {
      done: i.done,
      value: tQm(t, i.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const i = e[Symbol.asyncIterator](),
        r = {
          next: () => i.next().then(n)
        };
      return i.throw !== void 0 && (r.throw = s => i.throw(s).then(n)), i.return !== void 0 && (r.return = s => i.return(s).then(n)), r;
    }
  };
}
var nQm = L({
  "normalize.js"() {
    "use strict";

    E();
  }
});
function iQm(t, e) {
  return e?.concat().reverse().reduce((n, i) => i(n), t) ?? t;
}
var rQm = L({
    "interceptor.js"() {
      "use strict";

      E();
    }
  }),
  Hns = L({
    "invoke-implementation.js"() {
      "use strict";

      E(), hr(), Z6(), lL(), nQm(), rQm();
    }
  });
function ZIk(t) {
  const e = {
    ...t
  };
  return e.ignoreUnknownFields ??= !0, e;
}
function sQm(t, e, n, i) {
  const r = Wns(oQm(t.I, e), i),
    s = Wns(aQm(t.I, n), i),
    o = Wns(oQm(t.O, e), i),
    a = Wns(aQm(t.O, n), i);
  return {
    getI(l) {
      return l ? r : s;
    },
    getO(l) {
      return l ? o : a;
    }
  };
}
function Wns(t, e) {
  return {
    serialize(n) {
      const i = t.serialize(n);
      return kIk(e.writeMaxBytes, i.byteLength), i;
    },
    parse(n) {
      return Bns(e.readMaxBytes, n.byteLength, !0), t.parse(n);
    }
  };
}
function oQm(t, e) {
  return {
    parse(n) {
      try {
        return t.fromBinary(n, e);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Ts(`parse binary: ${r}`, tr.Internal);
      }
    },
    serialize(n) {
      try {
        return n.toBinary(e);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Ts(`serialize binary: ${r}`, tr.Internal);
      }
    }
  };
}
function aQm(t, e) {
  const n = e?.textEncoder ?? new TextEncoder(),
    i = e?.textDecoder ?? new TextDecoder(),
    r = ZIk(e);
  return {
    parse(s) {
      try {
        const o = i.decode(s);
        return t.fromJsonString(o, r);
      } catch (o) {
        throw Ts.from(o, tr.InvalidArgument);
      }
    },
    serialize(s) {
      try {
        const o = s.toJsonString(r);
        return n.encode(o);
      } catch (o) {
        throw Ts.from(o, tr.Internal);
      }
    }
  };
}
var ATi = L({
    "serialization.js"() {
      "use strict";

      E(), Z6(), lL(), ETi();
    }
  }),
  RTi = L({
    "universal.js"() {
      "use strict";

      E();
    }
  }),
  PTi = L({
    "universal-handler.js"() {
      "use strict";

      E(), hr(), RTi(), ITi(), ETi(), Z6(), lL();
    }
  }),
  JIk = L({
    "handler-factory.js"() {
      "use strict";

      E(), Z6(), lL(), hxn(), KIk(), QXm(), YIk(), ZXm(), JXm(), gTt(), TTi(), ITi(), xTi(), Hns(), ATi(), PTi(), RTi();
    }
  }),
  exk = L({
    "content-type.js"() {
      "use strict";

      E();
    }
  }),
  txk = L({
    "handler-factory.js"() {
      "use strict";

      E(), hxn(), Z6(), lL(), exk(), jns(), JXm(), ZXm(), gTt(), TTi(), ITi(), xTi(), Hns(), ATi(), PTi(), RTi();
    }
  });
function nxk(t) {
  if (t === "text/event-stream") return {
    stream: !0,
    binary: !0
  };
  const e = t?.match(lQm);
  if (!e) return;
  const n = !!e[1],
    i = !!e[3];
  return {
    stream: n,
    binary: i
  };
}
var lQm,
  cQm,
  uQm,
  dQm,
  hQm,
  dJa = L({
    "content-type.js"() {
      "use strict";

      E(), lQm = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i, cQm = "application/proto", uQm = "application/json", dQm = "application/connect+proto", hQm = "application/connect+json";
    }
  });
function pQm(t, e, n) {
  if (e && new Headers(e).forEach((o, a) => n.metadata.append(a, o)), typeof t != "object" || t == null || Array.isArray(t)) throw n;
  let i = n.code;
  "code" in t && typeof t.code == "string" && (i = bIk(t.code) ?? i);
  const r = t.message;
  if (r != null && typeof r != "string") throw n;
  const s = new Ts(r ?? "", i, e);
  if ("details" in t && Array.isArray(t.details)) for (const o of t.details) {
    if (o === null || typeof o != "object" || Array.isArray(o) || typeof o.type != "string" || typeof o.value != "string") throw n;
    try {
      s.details.push({
        type: o.type,
        value: jbt.dec(o.value),
        debug: o.debug
      });
    } catch {
      throw n;
    }
  }
  return s;
}
function ixk(t, e, n) {
  let i;
  try {
    i = JSON.parse(new TextDecoder().decode(t));
  } catch {
    throw n;
  }
  return pQm(i, e, n);
}
function rxk(t, e) {
  const n = {
    code: aat(t.code)
  };
  return t.rawMessage.length > 0 && (n.message = t.rawMessage), t.details.length > 0 && (n.details = t.details.map(i => {
    if ("getType" in i) {
      const r = {
        type: i.getType().typeName,
        value: i.toBinary()
      };
      try {
        r.debug = i.toJson(e);
      } catch {}
      return r;
    }
    return i;
  }).map(({
    value: i,
    ...r
  }) => ({
    ...r,
    value: jbt.enc(i).replace(/=+$/, "")
  }))), n;
}
var hJa = L({
  "error-json.js"() {
    "use strict";

    E(), hr(), lL(), Z6(), Ons();
  }
});
function sxk(t) {
  const e = new Ts("invalid end stream", tr.Unknown);
  let n;
  try {
    n = JSON.parse(typeof t == "string" ? t : new TextDecoder().decode(t));
  } catch {
    throw e;
  }
  if (typeof n != "object" || n == null || Array.isArray(n)) throw e;
  const i = new Headers();
  if ("metadata" in n) {
    if (typeof n.metadata != "object" || n.metadata == null || Array.isArray(n.metadata)) throw e;
    for (const [s, o] of Object.entries(n.metadata)) {
      if (!Array.isArray(o) || o.some(a => typeof a != "string")) throw e;
      for (const a of o) i.append(s, a);
    }
  }
  const r = "error" in n && n.error != null ? pQm(n.error, i, e) : void 0;
  return {
    metadata: i,
    error: r
  };
}