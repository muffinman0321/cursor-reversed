async function A_l(t, e, n) {
  const i = [],
    r = new Set();
  if (e) for (const s of e) s.name && !r.has(s.name) && (r.add(s.name), i.push({
    type: "rule",
    file_path: s.name
  }));
  try {
    const s = t.length > 0 ? await n.getRulesForFiles(t) : [];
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
var R_l = L({
  "hooksAttachmentHelper.js"() {
    "use strict";

    E();
  }
});
function P_l(t) {
  return t?.includes("ssh-remote+") === !0;
}
var C2n,
  shs,
  M_l,
  D_l,
  ORi = L({
    "remoteSsh.js"() {
      "use strict";

      E(), C2n = "anysphere.remote-ssh", shs = "Remote - SSH", M_l = "remoteSshShowOutput", D_l = `glass.${M_l}`;
    }
  });
function lDf(t) {
  const {
    data: e
  } = t.getImageData(0, 0, t.canvas.width, t.canvas.height);
  for (let n = 3; n < e.length; n += 4) if (e[n] !== 255) return "image/png";
  return "image/jpeg";
}
var cDf = L({
  "canvasEncoding.js"() {
    "use strict";

    E();
  }
});
function Lr0(t) {
  try {
    return bSf(t), !0;
  } catch {
    return !1;
  }
}
async function Or0(t, e, n, i = {}) {
  const r = st.file(t.path),
    s = i.maxDimension ?? uDf;
  let o;
  try {
    o = (await n(r)).value.buffer;
  } catch (l) {
    throw console.error("[generateImageProtos] Image file not found or could not be read:", t.path, l), e.forEach(c => c()), new Error(`Image selected in conversation was not found on disk: ${t.path}`);
  }
  const a = document.createElement("canvas");
  try {
    const l = new Image(),
      c = async (h, p = 1) => new Promise((f, g) => {
        l.src = Gp.uriToBrowserUri(r).toString(!0), l.onload = function () {
          try {
            const _ = Math.max(l.width / s, l.height / s),
              b = Math.max(1, _) / p,
              y = Math.max(1, Math.floor(l.width / b)),
              S = Math.max(1, Math.floor(l.height / b));
            if (p === 1 && _ <= 1 && h.length <= ohs && Lr0(h)) {
              f({
                bytes: h,
                width: l.width,
                height: l.height
              });
              return;
            }
            a.width = y, a.height = S;
            const k = a.getContext("2d");
            if (!k) {
              g(new Error("Failed to get canvas context"));
              return;
            }
            k.drawImage(l, 0, 0, y, S);
            const T = a.toDataURL(lDf(k), .9).split(",")[1],
              I = atob(T);
            let A = new Uint8Array(I.length);
            for (let P = 0; P < I.length; P++) A[P] = I.charCodeAt(P);
            f({
              bytes: A,
              width: y,
              height: S
            });
          } catch (_) {
            g(_);
          }
        }, l.onerror = g;
      });
    let u = await c(o);
    if (u.bytes.length > ohs) {
      let h = .9;
      for (; u.bytes.length > ohs && h > .1;) u = await c(o, h), h *= .8;
    }
    return l.remove(), new Hke({
      data: u.bytes,
      dimension: {
        width: u.width,
        height: u.height
      },
      uuid: t.uuid,
      taskSpecificDescription: t.taskSpecificDescription
    });
  } finally {
    a.remove();
  }
}
async function FRi(t, e, n, i) {
  const r = N_l.get(t);
  if (r) {
    const l = r.removeCallbacks;
    return l.add(e), (async function () {
      try {
        const u = await r.data;
        return t.taskSpecificDescription && (u.taskSpecificDescription = t.taskSpecificDescription), u;
      } finally {
        l.delete(e);
      }
    })();
  }
  const s = new Set([e]),
    o = {
      data: Or0(t, s, n, {
        maxDimension: i
      }),
      removeCallbacks: s
    };
  return N_l.set(t, o), (async function () {
    try {
      return await o.data;
    } finally {
      o.removeCallbacks.delete(e);
    }
  })();
}
var ohs,
  uDf,
  N_l,
  BRi = L({
    "generateImageProtos.js"() {
      "use strict";

      E(), qu(), Yi(), Sn(), fT(), cDf(), ohs = 1024 * 1024, uDf = 1024, N_l = new WeakMap();
    }
  }),
  URi,
  ahs = L({
    "power.js"() {
      "use strict";

      E(), kt(), URi = Qn("powerMainService");
    }
  }),
  T2n,
  dDf,
  jRi = L({
    "backgroundComposerEventService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), qt(), T2n = Qn("backgroundComposerEventService"), dDf = class extends at {
        constructor() {
          super(...arguments), this._onDidBcStatusChangeEmitter = this._register(new Ze()), this.onDidBcStatusChange = this._onDidBcStatusChangeEmitter.event, this._onDidRequestPauseEmitter = this._register(new Ze()), this.onDidRequestPause = this._onDidRequestPauseEmitter.event, this._onDidRequestOptimizedDiffDetailsEmitter = this._register(new Ze()), this.onDidRequestOptimizedDiffDetails = this._onDidRequestOptimizedDiffDetailsEmitter.event, this._onDidResolveOptimizedDiffDetailsEmitter = this._register(new Ze()), this.onDidResolveOptimizedDiffDetails = this._onDidResolveOptimizedDiffDetailsEmitter.event;
        }
        fireDidBcStatusChange(t) {
          this._onDidBcStatusChangeEmitter.fire(t);
        }
        fireDidRequestPause(t) {
          this._onDidRequestPauseEmitter.fire(t);
        }
        fireDidRequestOptimizedDiffDetails(t) {
          this._onDidRequestOptimizedDiffDetailsEmitter.fire(t);
        }
        fireDidResolveOptimizedDiffDetails(t) {
          this._onDidResolveOptimizedDiffDetailsEmitter.fire(t);
        }
      }, Cn(T2n, dDf, 2);
    }
  }),
  hDf,
  QEt,
  pDf,
  lhs,
  $Ri = L({
    "inAppAdTrigger.js"() {
      "use strict";

      E(), qt(), hDf = class {
        constructor() {
          this._onTriggerAd = new Ze(), this.onTriggerAd = this._onTriggerAd.event, this._onPreviewAd = new Ze(), this.onPreviewAd = this._onPreviewAd.event, this._onRequestUserInitiatedAd = new Ze(), this.onRequestUserInitiatedAd = this._onRequestUserInitiatedAd.event;
        }
        triggerAd() {
          this._onTriggerAd.fire();
        }
        previewAd(t) {
          this._onPreviewAd.fire(t);
        }
        requestUserInitiatedAd(t) {
          this._onRequestUserInitiatedAd.fire(t);
        }
      }, QEt = new hDf(), pDf = class {
        constructor() {
          this._onDidChangeVisibility = new Ze(), this._isVisible = !1, this.onDidChangeVisibility = this._onDidChangeVisibility.event;
        }
        get isVisible() {
          return this._isVisible;
        }
        setVisible(t) {
          this._isVisible !== t && (this._isVisible = t, this._onDidChangeVisibility.fire(t));
        }
      }, lhs = new pDf();
    }
  });
function Fr0(t) {
  const e = t?.cursorRules?.find(n => n.filename === mDf || n.filename === L_l);
  if (e !== void 0) return e.filename === L_l ? "review-bugbot" : "review";
}
var mDf,
  L_l,
  Br0 = L({
    "reviewSkillCta.js"() {
      "use strict";

      E(), mDf = "review/SKILL.md", L_l = "review-bugbot/SKILL.md";
    }
  });
function Ur0() {
  const t = !B_l;
  return B_l = !0, t;
}
function jr0(t) {
  return t === void 0 ? {} : {
    ...(t.firstSendInWindow ? {
      firstSendInWindow: "true"
    } : {}),
    ...(t.composerLoadedDuringSubmit ? {
      composerLoadedDuringSubmit: "true"
    } : {}),
    ...(t.sendPrewarmState !== "off" ? {
      sendPrewarm: t.sendPrewarmState
    } : {})
  };
}
var O_l,
  F_l,
  fDf,
  gDf,
  vDf,
  _Df,
  bDf,
  yDf,
  SDf,
  kDf,
  B_l,
  $r0 = L({
    "composerSendPrewarm.js"() {
      "use strict";

      E(), Xn(), Ve(), O_l = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), F_l = t => {
        throw TypeError(t);
      }, fDf = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && F_l("Object expected");
          var i, r;
          n && (i = e[O_l("asyncDispose")]), i === void 0 && (i = e[O_l("dispose")], n && (r = i)), typeof i != "function" && F_l("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, gDf = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, vDf = 150, _Df = 6e4, bDf = 15e3, yDf = 1e3, SDf = 64, kDf = class extends at {
        constructor(t) {
          super(), this._options = t, this._entries = new Map(), this._pendingTimer = this._register(new ei()), this._lifetime = new AbortController(), this._now = t.now ?? (() => Date.now()), this._register(On(() => this._lifetime.abort()));
        }
        request(t, e) {
          if (this._lifetime.signal.aborted) return;
          const n = this._now(),
            i = this._entries.get(t);
          if (i !== void 0 && (i.status === "pending" || i.status === "running" || i.lastRun !== void 0 && n - i.lastRun.settledAt < _Df || i.requestedAt !== void 0 && n - i.requestedAt < yDf)) return;
          if (!this._options.isEnabled()) {
            this._track(t, {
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
          this._track(t, r), this._pendingComposerId = t, this._pendingTimer.value = $l(() => {
            this._clearPendingTimer(), this._run(t, r, e);
          }, vDf);
        }
        getState(t) {
          const e = this._entries.get(t);
          if (e?.status === "pending" || e?.status === "running") return e.status;
          switch (e?.lastRun?.outcome) {
            case "completed":
              return "completed";
            case "deadline":
              return "timed_out";
            case void 0:
              return "none";
          }
        }
        cancelPending(t) {
          const e = this._entries.get(t);
          e?.status === "pending" && (this._pendingComposerId === t && this._clearPendingTimer(), e.status = "idle");
        }
        _clearPendingTimer() {
          this._pendingTimer.clear(), this._pendingComposerId = void 0;
        }
        async _run(t, e, n) {
          var i = [];
          try {
            if (this._entries.get(t) !== e || e.status !== "pending") return;
            e.status = "running";
            const o = this._now(),
              a = fDf(i, new Pt()),
              l = new AbortController();
            a.add($l(() => l.abort(), bDf));
            const c = AbortSignal.any([this._lifetime.signal, l.signal]),
              u = await new Promise(h => {
                const p = () => h("deadline");
                c.addEventListener("abort", p, {
                  once: !0
                }), a.add(On(() => c.removeEventListener("abort", p))), (async () => {
                  try {
                    await this._options.run(t, c);
                  } catch {}
                  h("completed");
                })();
              });
            if (this._lifetime.signal.aborted || this._entries.get(t) !== e) return;
            const d = this._now();
            e.status = "idle", e.lastRun = {
              settledAt: d,
              outcome: u
            }, this._options.onDidRun?.({
              trigger: n,
              outcome: u,
              durationMs: d - o
            });
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            gDf(i, r, s);
          }
        }
        _track(t, e) {
          this._entries.delete(t), this._entries.set(t, e);
          for (const [n, i] of this._entries) {
            if (this._entries.size <= SDf) break;
            i.status === "idle" && n !== t && this._entries.delete(n);
          }
        }
      }, B_l = !1;
    }
  });
function chs(t, e) {
  if (e !== void 0) return U_l.has(e);
  if (t instanceof IS || Ra(t)) return !0;
  if (t instanceof Ts) {
    const n = vL(t);
    return n?.error === ko.USER_ABORTED_REQUEST || n?.error === ko.DEBOUNCED;
  }
  return !1;
}
function HRi(t, e) {
  if (e !== void 0) return U_l.has(e) ? e : "unknown";
  if (t instanceof IS || Ra(t)) return "cancellation_token";
  if (t instanceof Ts) {
    const n = vL(t);
    if (n?.error === ko.USER_ABORTED_REQUEST) return "user_aborted_request";
    if (n?.error === ko.DEBOUNCED) return "debounced";
  }
  return "unknown";
}
function wDf(t) {
  return t instanceof KEt ? {
    cancel_source: "extension_host_exited"
  } : void 0;
}
var U_l,
  Hr0 = L({
    "turnCancellation.js"() {
      "use strict";

      E(), dV(), bi(), Gd(), qu(), RJ(), IRi(), U_l = new Set(["user_stopped_generation", "new_message_submitted", "migration", "remote_control_stopped"]);
    }
  }),
  j_l,
  r0,
  OE = L({
    "prettyDialog.js"() {
      "use strict";

      E(), kt(), j_l = "pretty-dialog-dismiss", r0 = gl("prettyDialogService");
    }
  });
async function Wr0(t, e, n) {
  return (await t.peekBubblesByIds(e, [n])).get(n);
}
async function CDf(t, e, n) {
  const i = t.getComposerBubble(e, n);
  if (i && i.isPlaceholder !== !0) return i;
  await Gr0(t, e, [n]);
  const r = t.getComposerBubble(e, n);
  return r?.isPlaceholder === !0 ? void 0 : r;
}
async function oYt(t, e, n) {
  return {
    coverage: [...n],
    bodies: await t.peekBubblesByIds(e, [...n])
  };
}
function Gr0(t, e, n) {
  return t.loadBubblesByIds(e, [...n]);
}