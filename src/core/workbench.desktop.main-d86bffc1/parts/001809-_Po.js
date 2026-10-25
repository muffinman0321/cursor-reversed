async function _Po(e, t, n) {
  const i = [],
    r = new Set();
  if (t) for (const s of t) s.name && !r.has(s.name) && (r.add(s.name), i.push({
    type: "rule",
    file_path: s.name
  }));
  try {
    const s = e.length > 0 ? await n.getRulesForFiles(e) : [];
    for (const o of s) o.filename && !r.has(o.filename) && (r.add(o.filename), i.push({
      type: "rule",
      file_path: o.filename
    }));
  } catch (s) {
    console.error("[hooks] error fetching auto-attached rules", s);
  }
  try {
    const s = await n.getGlobalRules();
    for (const o of s) o.filename && !r.has(o.filename) && (r.add(o.filename), i.push({
      type: "rule",
      file_path: o.filename
    }));
  } catch (s) {
    console.error("[hooks] error fetching global rules", s);
  }
  return i;
}
var bPo = W({
  "hooksAttachmentHelper.js"() {
    "use strict";

    I();
  }
});
function yPo(e) {
  return e?.includes("ssh-remote+") === !0;
}
var MBh,
  DBh,
  SPo = W({
    "remoteSsh.js"() {
      "use strict";

      I(), MBh = "remoteSshShowOutput", DBh = `glass.${MBh}`;
    }
  });
function PBh(e) {
  const {
    data: t
  } = e.getImageData(0, 0, e.canvas.width, e.canvas.height);
  for (let n = 3; n < t.length; n += 4) if (t[n] !== 255) return "image/png";
  return "image/jpeg";
}
var LBh = W({
  "canvasEncoding.js"() {
    "use strict";

    I();
  }
});
function gP_(e) {
  try {
    return REh(e), !0;
  } catch {
    return !1;
  }
}
async function fP_(e, t, n, i = {}) {
  const r = Ae.file(e.path),
    s = i.maxDimension ?? NBh;
  let o;
  try {
    o = (await n(r)).value.buffer;
  } catch (c) {
    throw console.error("[generateImageProtos] Image file not found or could not be read:", e.path, c), t.forEach(l => l()), new Error(`Image selected in conversation was not found on disk: ${e.path}`);
  }
  const a = document.createElement("canvas");
  try {
    const c = new Image(),
      l = async (p, g = 1) => new Promise((f, v) => {
        c.src = $d.uriToBrowserUri(r).toString(!0), c.onload = function () {
          try {
            const b = Math.max(c.width / s, c.height / s),
              y = Math.max(1, b) / g,
              w = Math.max(1, Math.floor(c.width / y)),
              E = Math.max(1, Math.floor(c.height / y));
            if (g === 1 && b <= 1 && p.length <= drr && gP_(p)) {
              f({
                bytes: p,
                width: c.width,
                height: c.height
              });
              return;
            }
            a.width = w, a.height = E;
            const x = a.getContext("2d");
            if (!x) {
              v(new Error("Failed to get canvas context"));
              return;
            }
            x.drawImage(c, 0, 0, w, E);
            const M = a.toDataURL(PBh(x), .9).split(",")[1],
              D = atob(M);
            let L = new Uint8Array(D.length);
            for (let O = 0; O < D.length; O++) L[O] = D.charCodeAt(O);
            f({
              bytes: L,
              width: w,
              height: E
            });
          } catch (b) {
            v(b);
          }
        }, c.onerror = v;
      });
    let u = await l(o);
    if (u.bytes.length > drr) {
      let p = .9;
      for (; u.bytes.length > drr && p > .1;) u = await l(o, p), p *= .8;
    }
    return c.remove(), new Gue({
      data: u.bytes,
      dimension: {
        width: u.width,
        height: u.height
      },
      uuid: e.uuid,
      taskSpecificDescription: e.taskSpecificDescription
    });
  } finally {
    a.remove();
  }
}
async function z6n(e, t, n, i) {
  const r = kPo.get(e);
  if (r) {
    const c = r.removeCallbacks;
    return c.add(t), (async function () {
      try {
        const u = await r.data;
        return e.taskSpecificDescription && (u.taskSpecificDescription = e.taskSpecificDescription), u;
      } finally {
        c.delete(t);
      }
    })();
  }
  const s = new Set([t]),
    o = {
      data: fP_(e, s, n, {
        maxDimension: i
      }),
      removeCallbacks: s
    };
  return kPo.set(e, o), (async function () {
    try {
      return await o.data;
    } finally {
      o.removeCallbacks.delete(t);
    }
  })();
}
var drr,
  NBh,
  kPo,
  K6n = W({
    "generateImageProtos.js"() {
      "use strict";

      I(), Su(), hi(), Qt(), Cw(), LBh(), drr = 1024 * 1024, NBh = 1024, kPo = new WeakMap();
    }
  }),
  wPo,
  OBh = W({
    "power.js"() {
      "use strict";

      I(), nt(), wPo = vn("powerMainService");
    }
  }),
  kKt,
  FBh,
  Y6n = W({
    "backgroundComposerEventService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), Ct(), kKt = vn("backgroundComposerEventService"), FBh = class extends Ee {
        constructor() {
          super(...arguments), this._onDidBcStatusChangeEmitter = this._register(new be()), this.onDidBcStatusChange = this._onDidBcStatusChangeEmitter.event, this._onDidRequestPauseEmitter = this._register(new be()), this.onDidRequestPause = this._onDidRequestPauseEmitter.event, this._onDidRequestOptimizedDiffDetailsEmitter = this._register(new be()), this.onDidRequestOptimizedDiffDetails = this._onDidRequestOptimizedDiffDetailsEmitter.event, this._onDidResolveOptimizedDiffDetailsEmitter = this._register(new be()), this.onDidResolveOptimizedDiffDetails = this._onDidResolveOptimizedDiffDetailsEmitter.event;
        }
        fireDidBcStatusChange(e) {
          this._onDidBcStatusChangeEmitter.fire(e);
        }
        fireDidRequestPause(e) {
          this._onDidRequestPauseEmitter.fire(e);
        }
        fireDidRequestOptimizedDiffDetails(e) {
          this._onDidRequestOptimizedDiffDetailsEmitter.fire(e);
        }
        fireDidResolveOptimizedDiffDetails(e) {
          this._onDidResolveOptimizedDiffDetailsEmitter.fire(e);
        }
      }, un(kKt, FBh, 2);
    }
  }),
  BBh,
  wKt,
  UBh,
  hrr,
  prr = W({
    "inAppAdTrigger.js"() {
      "use strict";

      I(), Ct(), BBh = class {
        constructor() {
          this._onTriggerAd = new be(), this.onTriggerAd = this._onTriggerAd.event, this._onPreviewAd = new be(), this.onPreviewAd = this._onPreviewAd.event, this._onRequestUserInitiatedAd = new be(), this.onRequestUserInitiatedAd = this._onRequestUserInitiatedAd.event;
        }
        triggerAd() {
          this._onTriggerAd.fire();
        }
        previewAd(e) {
          this._onPreviewAd.fire(e);
        }
        requestUserInitiatedAd(e) {
          this._onRequestUserInitiatedAd.fire(e);
        }
      }, wKt = new BBh(), UBh = class {
        constructor() {
          this._onDidChangeVisibility = new be(), this._isVisible = !1, this.onDidChangeVisibility = this._onDidChangeVisibility.event;
        }
        get isVisible() {
          return this._isVisible;
        }
        setVisible(e) {
          this._isVisible !== e && (this._isVisible = e, this._onDidChangeVisibility.fire(e));
        }
      }, hrr = new UBh();
    }
  });
function vP_(e) {
  const t = e?.cursorRules?.find(n => n.filename === $Bh || n.filename === CPo);
  if (t !== void 0) return t.filename === CPo ? "review-bugbot" : "review";
}
var $Bh,
  CPo,
  _P_ = W({
    "reviewSkillCta.js"() {
      "use strict";

      I(), $Bh = "review/SKILL.md", CPo = "review-bugbot/SKILL.md";
    }
  });
function bP_() {
  const e = !IPo;
  return IPo = !0, e;
}
function yP_(e) {
  return e === void 0 ? {} : {
    ...(e.firstSendInWindow ? {
      firstSendInWindow: "true"
    } : {}),
    ...(e.composerLoadedDuringSubmit ? {
      composerLoadedDuringSubmit: "true"
    } : {}),
    ...(e.sendPrewarmState !== "off" ? {
      sendPrewarm: e.sendPrewarmState
    } : {})
  };
}
var TPo,
  EPo,
  HBh,
  WBh,
  GBh,
  jBh,
  VBh,
  qBh,
  zBh,
  KBh,
  IPo,
  SP_ = W({
    "composerSendPrewarm.js"() {
      "use strict";

      I(), gn(), we(), TPo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), EPo = e => {
        throw TypeError(e);
      }, HBh = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && EPo("Object expected");
          var i, r;
          n && (i = t[TPo("asyncDispose")]), i === void 0 && (i = t[TPo("dispose")], n && (r = i)), typeof i != "function" && EPo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, WBh = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, GBh = 150, jBh = 6e4, VBh = 15e3, qBh = 1e3, zBh = 64, KBh = class extends Ee {
        constructor(e) {
          super(), this._options = e, this._entries = new Map(), this._pendingTimer = this._register(new on()), this._lifetime = new AbortController(), this._now = e.now ?? (() => Date.now()), this._register(en(() => this._lifetime.abort()));
        }
        request(e, t) {
          if (this._lifetime.signal.aborted) return;
          const n = this._now(),
            i = this._entries.get(e);
          if (i !== void 0 && (i.status === "pending" || i.status === "running" || i.lastRun !== void 0 && n - i.lastRun.settledAt < jBh || i.requestedAt !== void 0 && n - i.requestedAt < qBh)) return;
          if (!this._options.isEnabled()) {
            this._track(e, {
              status: "idle",
              requestedAt: n,
              lastRun: i?.lastRun
            });
            return;
          }
          if (this._pendingComposerId !== void 0) {
            const s = this._entries.get(this._pendingComposerId);
            this.cancelPending(this._pendingComposerId), s !== void 0 && (s.requestedAt = void 0);
          }
          const r = {
            status: "pending",
            requestedAt: n,
            lastRun: i?.lastRun
          };
          this._track(e, r), this._pendingComposerId = e, this._pendingTimer.value = nl(() => {
            this._clearPendingTimer(), this._run(e, r, t);
          }, GBh);
        }
        getState(e) {
          const t = this._entries.get(e);
          if (t?.status === "pending" || t?.status === "running") return t.status;
          switch (t?.lastRun?.outcome) {
            case "completed":
              return "completed";
            case "deadline":
              return "timed_out";
            case void 0:
              return "none";
          }
        }
        cancelPending(e) {
          const t = this._entries.get(e);
          t?.status === "pending" && (this._pendingComposerId === e && this._clearPendingTimer(), t.status = "idle");
        }
        _clearPendingTimer() {
          this._pendingTimer.clear(), this._pendingComposerId = void 0;
        }
        async _run(e, t, n) {
          var i = [];
          try {
            if (this._entries.get(e) !== t || t.status !== "pending") return;
            t.status = "running";
            const o = this._now(),
              a = HBh(i, new We()),
              c = new AbortController();
            a.add(nl(() => c.abort(), VBh));
            const l = AbortSignal.any([this._lifetime.signal, c.signal]),
              u = await new Promise(p => {
                const g = () => p("deadline");
                l.addEventListener("abort", g, {
                  once: !0
                }), a.add(en(() => l.removeEventListener("abort", g))), (async () => {
                  try {
                    await this._options.run(e, l);
                  } catch {}
                  p("completed");
                })();
              });
            if (this._lifetime.signal.aborted || this._entries.get(e) !== t) return;
            const h = this._now();
            t.status = "idle", t.lastRun = {
              settledAt: h,
              outcome: u
            }, this._options.onDidRun?.({
              trigger: n,
              outcome: u,
              durationMs: h - o
            });
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            WBh(i, r, s);
          }
        }
        _track(e, t) {
          this._entries.delete(e), this._entries.set(e, t);
          for (const [n, i] of this._entries) {
            if (this._entries.size <= zBh) break;
            i.status === "idle" && n !== e && this._entries.delete(n);
          }
        }
      }, IPo = !1;
    }
  });
function mrr(e, t) {
  if (t !== void 0) return xPo.has(t);
  if (e instanceof vb || Ia(e)) return !0;
  if (e instanceof Wo) {
    const n = sP(e);
    return n?.error === uo.USER_ABORTED_REQUEST || n?.error === uo.DEBOUNCED;
  }
  return !1;
}
function X6n(e, t) {
  if (t !== void 0) return xPo.has(t) ? t : "unknown";
  if (e instanceof vb || Ia(e)) return "cancellation_token";
  if (e instanceof Wo) {
    const n = sP(e);
    if (n?.error === uo.USER_ABORTED_REQUEST) return "user_aborted_request";
    if (n?.error === uo.DEBOUNCED) return "debounced";
  }
  return "unknown";
}
function YBh(e) {
  return e instanceof Uit ? {
    cancel_source: "extension_host_exited"
  } : void 0;
}
var xPo,
  kP_ = W({
    "turnCancellation.js"() {
      "use strict";

      I(), iH(), ii(), fm(), Su(), fz(), F6n(), xPo = new Set(["user_stopped_generation", "new_message_submitted", "migration", "remote_control_stopped"]);
    }
  }),
  XBh,
  m0,
  WR = W({
    "prettyDialog.js"() {
      "use strict";

      I(), nt(), XBh = "pretty-dialog-dismiss", m0 = Zu("prettyDialogService");
    }
  });
async function wP_(e, t, n) {
  return (await e.peekBubblesByIds(t, [n])).get(n);
}
async function ZBh(e, t, n) {
  const i = e.getComposerBubble(t, n);
  if (i && i.isPlaceholder !== !0) return i;
  await CP_(e, t, [n]);
  const r = e.getComposerBubble(t, n);
  return r?.isPlaceholder === !0 ? void 0 : r;
}
async function CKt(e, t, n) {
  return {
    coverage: [...n],
    bodies: await e.peekBubblesByIds(t, [...n])
  };
}
function CP_(e, t, n) {
  return e.loadBubblesByIds(t, [...n]);
}