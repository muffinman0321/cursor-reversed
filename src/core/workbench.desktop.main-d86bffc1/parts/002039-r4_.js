function r4_(e) {
  return CFo(e) ? new Promise((t, n) => {
    const i = e.type.toLowerCase() === tar ? e : e.slice(0, e.size, tar),
      r = URL.createObjectURL(i),
      s = new Image();
    s.onload = () => {
      const o = document.createElement("canvas");
      try {
        let a = s.naturalWidth || s.width,
          c = s.naturalHeight || s.height;
        if (a <= 0 || c <= 0) {
          n(new Error("SVG has no rasterizable dimensions"));
          return;
        }
        const l = Math.max(a / J4n, c / J4n);
        l > 1 && (a = Math.max(1, Math.floor(a / l)), c = Math.max(1, Math.floor(c / l))), o.width = a, o.height = c;
        const u = o.getContext("2d");
        if (!u) {
          n(new Error("Failed to get canvas context"));
          return;
        }
        u.drawImage(s, 0, 0, a, c), o.toBlob(h => {
          if (!h) {
            n(new Error("Failed to rasterize SVG"));
            return;
          }
          t(new File([h], i4_(e.name), {
            type: _Yt,
            lastModified: e.lastModified
          }));
        }, _Yt);
      } catch (a) {
        n(a);
      } finally {
        URL.revokeObjectURL(r), o.remove(), s.remove();
      }
    }, s.onerror = () => {
      URL.revokeObjectURL(r), s.remove(), n(new Error("Failed to load SVG image"));
    }, s.src = r;
  }) : Promise.resolve(e);
}
async function TFo(e) {
  return CFo(e) ? r4_(e) : e;
}
function s4_(e) {
  return e.type === "application/pdf" || e.name?.toLowerCase().endsWith(".pdf");
}
function tqh(e) {
  if (e.byteLength < 16 || !(e[4] === 102 && e[5] === 116 && e[6] === 121 && e[7] === 112)) return !1;
  const n = Math.min(e.byteLength, 64),
    i = String.fromCharCode(...e.slice(0, n));
  return i.includes("heic") || i.includes("heix") || i.includes("hevc") || i.includes("hevx") || i.includes("heif");
}
function o4_(e) {
  return e.byteLength >= 8 && e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71 && e[4] === 13 && e[5] === 10 && e[6] === 26 && e[7] === 10;
}
function a4_(e) {
  return e.byteLength >= 3 && e[0] === 255 && e[1] === 216 && e[2] === 255;
}
function c4_(e) {
  if (e.byteLength < 12) return !1;
  const t = e[0] === 82 && e[1] === 73 && e[2] === 70 && e[3] === 70,
    n = e[8] === 87 && e[9] === 69 && e[10] === 66 && e[11] === 80;
  return t && n;
}
function l4_(e) {
  if (e.byteLength < 6) return !1;
  const t = String.fromCharCode(...e.slice(0, 6));
  return t === "GIF87a" || t === "GIF89a";
}
function nqh(e) {
  return e.buffer.buffer.slice(e.buffer.byteOffset, e.buffer.byteOffset + e.buffer.byteLength);
}
async function u4_(e) {
  return e.buffer.byteLength <= ear ? e : new Promise((t, n) => {
    const i = nqh(e.buffer),
      r = new Blob([i], e.mimeType ? {
        type: e.mimeType
      } : void 0),
      s = URL.createObjectURL(r),
      o = new Image();
    o.onload = async () => {
      URL.revokeObjectURL(s);
      const a = document.createElement("canvas");
      try {
        let c = o.width,
          l = o.height;
        const u = Math.max(c / J4n, l / J4n);
        u > 1 && (c = Math.max(1, Math.floor(c / u)), l = Math.max(1, Math.floor(l / u))), a.width = c, a.height = l;
        const h = a.getContext("2d");
        if (!h) {
          n(new Error("Failed to get canvas context"));
          return;
        }
        h.drawImage(o, 0, 0, c, l);
        const p = PBh(h);
        let g = await new Promise(b => a.toBlob(b, p, .9)),
          f = .8;
        for (; g && g.size > ear && c > 1 && l > 1;) c = Math.max(1, Math.floor(c * f)), l = Math.max(1, Math.floor(l * f)), a.width = c, a.height = l, h.drawImage(o, 0, 0, c, l), g = await new Promise(b => a.toBlob(b, p, .85));
        if (!g) {
          n(new Error("Failed to create image blob"));
          return;
        }
        const v = await g.arrayBuffer();
        t({
          buffer: Ai.wrap(new Uint8Array(v)),
          mimeType: p
        });
      } catch (c) {
        n(c);
      } finally {
        a.remove(), o.remove();
      }
    }, o.onerror = () => {
      URL.revokeObjectURL(s), n(new Error("Failed to load image for resizing"));
    }, o.src = s;
  });
}
async function iqh(e, t, n) {
  const i = Zor(n),
    r = e.mimeType ? IFo.has(e.mimeType.toLowerCase()) : !1,
    s = tqh(e.buffer.buffer);
  if (!i && !r && !s) return e;
  const o = s ? void 0 : rqh(nqh(e.buffer));
  if (o) return {
    buffer: e.buffer,
    mimeType: o
  };
  if (!t.hostService) throw new Error("Unable to convert HEIC/HEIF: missing host service.");
  return {
    buffer: await t.hostService.cursorConvertHeicToPng(e.buffer),
    mimeType: _Yt
  };
}
function Q4n(e, t, n) {
  e.forEach(async i => {
    if (E$e(i)) try {
      const r = await TFo(i),
        s = await r.arrayBuffer(),
        o = new Uint8Array(s),
        a = Ai.wrap(o);
      d4_(a, t, n, {
        fileName: r.name,
        mimeType: r.type
      });
    } catch (r) {
      console.error("[imageUtils] Error processing image file", r), t.notificationService?.error("Failed to add image. The image format is not supported.");
    }
  });
}
function d4_(e, t, n, i) {
  const r = i?.uuid ?? zn();
  (async () => {
    let s = await iqh({
      buffer: e,
      mimeType: i?.mimeType
    }, t, i?.fileName);
    s.buffer.byteLength > ear && (s = await u4_(s));
    const o = s.mimeType === "image/jpeg" ? ".jpg" : s.mimeType && uss(s.mimeType) || ".png";
    let a = i?.fileName ?? `${r}${o}`;
    i?.fileName && i.fileName.lastIndexOf(".") !== -1 ? a = i.fileName.substring(0, i.fileName.lastIndexOf(".")) + "-" + zn() + o : i?.fileName && (a = i.fileName + o);
    const l = t.workspaceContextService.getWorkspace().id,
      u = Zr(t.environmentService.workspaceStorageHome, l, "images", a);
    await t.fileService.writeFile(u, s.buffer);
    const h = new Image();
    h.src = $d.uriToBrowserUri(u).toString(), await new Promise((p, g) => {
      h.onload = () => {
        const f = h.naturalWidth,
          v = h.naturalHeight;
        n({
          uuid: r,
          path: u.fsPath,
          dimension: {
            width: f,
            height: v
          },
          loadedAt: Date.now()
        }), p();
      }, h.onerror = f => {
        console.error("[imageUtils] Error loading image", f), g(f);
      };
    }), h.remove();
  })().catch(s => {
    t.notificationService?.error("Failed to add image. The image format is not supported."), i?.onError?.(s);
  });
}
function rqh(e) {
  const t = new Uint8Array(e);
  if (a4_(t)) return "image/jpeg";
  if (o4_(t)) return _Yt;
  if (l4_(t)) return "image/gif";
  if (c4_(t)) return "image/webp";
  if (t.length >= 2 && t[0] === 66 && t[1] === 77) return "image/bmp";
  if (t.length >= 4 && (t[0] === 73 && t[1] === 73 && t[2] === 42 && t[3] === 0 || t[0] === 77 && t[1] === 77 && t[2] === 0 && t[3] === 42)) return "image/tiff";
}
function sqh(e) {
  return rqh(e) ?? _Yt;
}
async function Jor(e, t) {
  const n = Ae.file(e.path),
    r = (await t.readFile(n)).value.buffer,
    s = r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
    o = sqh(s),
    a = _o(n) || "image.png";
  return new File([s], a, {
    type: o
  });
}
function h4_(e, t) {
  const n = /^data:([^;,]+)?(?:;charset=[^;,]+)?(;base64)?,(.*)$/.exec(e);
  if (!n) throw new Error("Invalid data URL");
  const i = n[1] || "image/png",
    r = n[2] === ";base64",
    s = n[3] || "";
  let o;
  if (r) {
    const a = atob(s),
      c = new Uint8Array(a.length);
    for (let l = 0; l < a.length; l++) c[l] = a.charCodeAt(l);
    o = c.buffer;
  } else {
    const a = new TextEncoder().encode(decodeURIComponent(s));
    o = a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength);
  }
  return new File([o], t, {
    type: i
  });
}
function EFo(e, t, n = 5e3) {
  return e.length === 0 ? Promise.resolve([]) : new Promise(i => {
    const r = [];
    let s = !1,
      o = e.length;
    Q4n(e, t, a => {
      r.push(a), o--, o <= 0 && !s && (s = !0, i(r));
    }), setTimeout(() => {
      s || (s = !0, r.length < e.length && console.warn(`[saveImageFilesToDisk] Timeout: ${r.length}/${e.length} images saved`), i(r));
    }, n);
  });
}
var ear,
  oqh,
  J4n,
  tar,
  _Yt,
  IFo,
  vae = W({
    "ImageUtil.js"() {
      "use strict";

      I(), Fo(), E6(), hi(), qn(), Ui(), Qt(), eo(), LBh(), ear = 1024 * 1024, oqh = 10 * 1024 * 1024, J4n = 1024, tar = "image/svg+xml", _Yt = "image/png", IFo = new Set(["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"]);
    }
  });
function xFo(e) {
  switch (e.kind) {
    case "ineligible":
      return !1;
    case "eligible":
      return e.offered;
    default:
      return e;
  }
}
function aqh(e) {
  return {
    phase: e.phase,
    agentBranchExistsLocally: e.agentBranchExistsLocally,
    hasRepoLabel: e.copy?.repoLabel !== void 0,
    hasCustomTitle: e.copy?.title !== void 0,
    hasCustomDescription: e.copy?.description !== void 0,
    respectDontAskAgain: e.respectDontAskAgain,
    allowAncestorShortCircuit: e.allowAncestorShortCircuit,
    explicitTarget: e.explicitTarget,
    offeredMoveToCloud: xFo(e.moveToCloud)
  };
}
function cqh(e, t) {
  e.trackEvent("glass.branch_mismatch_tray.shown", aqh(t));
}
function $Tt(e, t, n, i) {
  e.trackEvent("glass.branch_mismatch_tray.action", {
    ...aqh(n),
    action: t,
    ...(i !== void 0 ? {
      conflictResolution: i
    } : {})
  });
}
async function p4_({
  branchAncestryCache: e,
  gitContextService: t,
  normalizedAgentBranch: n,
  repoPath: i
}) {
  const r = e.value?.agentBranchExistsLocally;
  return r !== void 0 ? r : i !== void 0 ? (await lqh({
    gitContextService: t,
    normalizedBranch: n,
    repoPath: i
  })) ?? !0 : !0;
}
function m4_(e) {
  const t = e instanceof Error ? e.message : String(e);
  return t.includes("Needed a single revision") || t.includes("not a valid object name") || t.includes("unknown revision or path not in the working tree") || t.includes("ambiguous argument");
}
async function lqh({
  gitContextService: e,
  normalizedBranch: t,
  repoPath: n
}) {
  if (n === void 0 || t === "") return !1;
  try {
    return await e.resolveGitRevision({
      cwd: n,
      revision: `refs/heads/${t}`,
      verify: !0
    }), !0;
  } catch (i) {
    return m4_(i) ? !1 : void 0;
  }
}
async function uqh(e) {
  const t = e.workspace.value;
  if (t !== void 0) return t;
  try {
    return await Nit(e, P1.Git, pqh);
  } catch {
    return;
  }
}
function dqh(e, t) {
  return FC(xmo({
    repoPath: t,
    trackedGitRepos: e.data.trackedGitRepos
  })?.branchName);
}
async function hqh({
  loadedAgent: e,
  branchMismatchReactive: t,
  workspace: n,
  copy: i,
  explicitTarget: r,
  moveToCloud: s
}) {
  const o = e.composerDataHandle.data.workspaceIdentifier,
    a = n.instantiationService.invokeFunction(w => w.get(H0)),
    c = r?.repoPath.trim() || (o && hp(o) ? a.getRepository(o.uri)?.provider.rootUri?.fsPath : void 0),
    l = FC(r?.branchName) ?? dqh(e.composerDataHandle, c);
  if (!l || !c) throw new Error("This agent is not associated with a branch yet.");
  const {
      analyticsService: u,
      checkoutProviderService: h,
      gitContextService: p
    } = n.instantiationService.invokeFunction(w => ({
      analyticsService: w.get(Yo),
      checkoutProviderService: w.get(U6n),
      gitContextService: w.get(Gk)
    })),
    g = FC(c ? p.getCachedCurrentBranch({
      cwd: c
    }) : p.getCachedCurrentBranch()) ?? "",
    f = AFo(i, r?.repoPath),
    v = w => {
      t.set({
        currentBranch: g,
        agentBranch: l,
        agentBranchExistsLocally: !0,
        phase: "checking-out",
        checkingOutOperation: w,
        copy: f,
        moveToCloud: s,
        dismiss: () => {},
        resolve: () => {}
      });
    };
  v("checkout");
  const b = (await lqh({
    gitContextService: p,
    normalizedBranch: l,
    repoPath: c
  })) ?? !1;
  let y = !1;
  try {
    await h.checkout({
      resolveConflict: () => new Promise(w => {
        const E = {
          agentBranchExistsLocally: b,
          allowAncestorShortCircuit: !1,
          copy: f,
          explicitTarget: r !== void 0,
          moveToCloud: s,
          phase: "conflict",
          respectDontAskAgain: !1
        };
        cqh(u, E);
        const x = () => {
          $Tt(u, "conflict_cancel", E, "abort"), t.set(null), w("abort");
        };
        t.set({
          currentBranch: g,
          agentBranch: l,
          agentBranchExistsLocally: b,
          phase: "conflict",
          copy: f,
          moveToCloud: s,
          dismiss: x,
          resolve: () => {},
          conflictResolve: A => {
            if (!(A === "cloud" && !xFo(s))) {
              if ($Tt(u, A === "abort" ? "conflict_cancel" : A === "cloud" ? "move_to_cloud" : "conflict_continue", E, A), A === "cloud") {
                y = !0, t.set(null), w("abort");
                return;
              }
              A === "abort" ? t.set(null) : v(A), w(A);
            }
          }
        });
      })
    }, l, b ? {
      localOnly: !0
    } : void 0);
  } catch (w) {
    if (y) return {
      status: "movedToCloud"
    };
    const E = w instanceof Error ? w.message : String(w),
      x = g4_(E),
      {
        notificationService: A,
        structuredLogService: M
      } = n.instantiationService.invokeFunction(L => ({
        notificationService: L.get(pi),
        structuredLogService: L.get(Yh)
      })),
      D = f4_(x, l);
    throw D !== void 0 && A.error(D), x.category !== "user_aborted" && M.error("git", `checkoutAssociatedBranch: ${x.category}`, void 0, {
      category: x.category,
      localOnly: b,
      branchExistsLocally: b,
      hasRepoPath: c !== void 0,
      source: "checkoutAssociatedBranchWithTrayConflictResolution"
    }), w;
  } finally {
    t.set(null);
  }
  return y ? {
    status: "movedToCloud"
  } : {
    status: "checkedOut"
  };
}
function g4_(e) {
  if (e === "Aborting checkout") return {
    category: "user_aborted"
  };
  const t = mO_(e);
  return t !== void 0 ? {
    category: "worktree_conflict",
    worktreePath: t
  } : dO_(e) ? {
    category: "remote_not_found"
  } : hO_(e) ? {
    category: "diverged_no_ff"
  } : pO_(e) ? {
    category: "dirty_working_tree"
  } : {
    category: "unknown"
  };
}
function f4_(e, t) {
  switch (e.category) {
    case "user_aborted":
      return;
    case "worktree_conflict":
      return `Branch "${t}" is already checked out in another worktree at ${e.worktreePath}.`;
    case "remote_not_found":
      return `Branch "${t}" does not exist on the origin remote.`;
    case "diverged_no_ff":
      return `Branch "${t}" has diverged from origin and cannot be fast-forwarded.`;
    case "dirty_working_tree":
    case "unknown":
      return `Failed to checkout branch "${t}".`;
  }
}
function v4_(e) {
  const t = e?.trim();
  if (!t) return;
  const n = du(t);
  return n.length > 0 ? n : t;
}
function AFo(e, t) {
  const n = v4_(t);
  return n ? {
    ...e,
    repoLabel: e?.repoLabel ?? n
  } : e;
}
function _4_(e) {
  switch (e.status) {
    case "checkedOut":
      return {
        success: !0,
        status: "checked-out"
      };
    case "movedToCloud":
      return {
        success: !0,
        status: "move-to-cloud"
      };
    default:
      return e;
  }
}
function b4_(e) {
  switch (e.kind) {
    case "ineligible":
      return e;
    case "eligible":
      return {
        kind: "eligible",
        offered: !1
      };
    default:
      return e;
  }
}
async function y4_(e, t, n, i, r, s) {
  const o = e.composerDataHandle.data.workspaceIdentifier,
    {
      scmService: a
    } = n.instantiationService.invokeFunction(y => ({
      scmService: y.get(H0)
    })),
    c = s?.repoPath.trim() || (o && hp(o) ? a.getRepository(o.uri)?.provider.rootUri?.fsPath : void 0),
    l = FC(s?.agentBranch) ?? dqh(e.composerDataHandle, c);
  if (!l) return {
    kind: "no-mismatch"
  };
  const {
      analyticsService: u,
      gitContextService: h,
      reactiveStorageService: p
    } = n.instantiationService.invokeFunction(y => ({
      analyticsService: y.get(Yo),
      gitContextService: y.get(Gk),
      reactiveStorageService: y.get(Co)
    })),
    g = FC(c ? await h.getCurrentBranch({
      cwd: c
    }).catch(() => {}) : await h.getCurrentBranch().catch(() => {}));
  if (!g || g === l) return {
    kind: "no-mismatch"
  };
  if (r.allowAncestorShortCircuit && !s) {
    const y = i.value;
    if (y == null) return {
      kind: "no-mismatch"
    };
    if (y.isAncestor === !0) return {
      kind: "no-mismatch"
    };
  }
  if (r.respectDontAskAgain && p.applicationUserPersistentStorage.dialogDontAskAgainPreferences?.[mqh]) return {
    kind: "no-mismatch"
  };
  const f = await p4_({
      branchAncestryCache: i,
      gitContextService: h,
      normalizedAgentBranch: l,
      repoPath: c
    }),
    v = r.moveToCloud,
    b = r.onDismiss === "cancel" ? {
      kind: "cancel"
    } : {
      kind: "continue"
    };
  return new Promise(y => {
    const w = AFo(r.copy, s?.repoPath),
      E = {
        agentBranchExistsLocally: f,
        allowAncestorShortCircuit: r.allowAncestorShortCircuit,
        copy: w,
        explicitTarget: s !== void 0,
        moveToCloud: v,
        phase: "decision",
        respectDontAskAgain: r.respectDontAskAgain
      },
      x = () => {
        const A = t.value;
        if (A) {
          if (A.conflictResolve?.("abort"), A.phase === "decision") {
            $Tt(u, "dismiss", E, void 0), t.set(null), y(b);
            return;
          }
          t.set(null), y(b);
        }
      };
    cqh(u, E), t.set({
      currentBranch: g,
      agentBranch: l,
      agentBranchExistsLocally: f,
      phase: "decision",
      copy: w,
      respectDontAskAgain: r.respectDontAskAgain,
      moveToCloud: v,
      dismiss: x,
      resolve: A => {
        A.kind === "move-to-cloud" && !xFo(v) || (A.kind === "checkout" ? ($Tt(u, "checkout", E, void 0), t.set({
          currentBranch: g,
          agentBranch: l,
          agentBranchExistsLocally: f,
          phase: "checking-out",
          checkingOutOperation: "checkout",
          copy: w,
          respectDontAskAgain: r.respectDontAskAgain,
          moveToCloud: v,
          dismiss: x,
          resolve: () => {}
        }), y(A)) : (A.kind === "continue" ? $Tt(u, "stay_current", E, void 0) : A.kind === "dont-ask-again" ? $Tt(u, "dont_ask_again", E, void 0) : A.kind === "move-to-cloud" && $Tt(u, "move_to_cloud", E, void 0), t.set(null), y(A)));
      }
    });
  });
}
async function S4_(e, t, n, i) {
  if (n === i) return {
    repoPath: t,
    currentBranch: i,
    isAncestor: !0,
    agentBranchExistsLocally: !0
  };
  if (await e.executeGitCommand(t, ["merge-base", "--is-ancestor", n, "HEAD"]).then(() => !0, () => !1)) return {
    repoPath: t,
    currentBranch: i,
    isAncestor: !0,
    agentBranchExistsLocally: !0
  };
  const s = await e.resolveGitRevision({
    cwd: t,
    revision: `refs/heads/${n}`,
    verify: !0
  }).then(() => !0, () => !1);
  return {
    repoPath: t,
    currentBranch: i,
    isAncestor: !1,
    agentBranchExistsLocally: s
  };
}
var nar,
  pqh,
  mqh,
  gqh,
  k4_ = W({
    "localAgentControllers.js"() {
      "use strict";

      I(), ej(), qm(), hi(), ga(), Qt(), tf(), Wi(), tr(), tc(), Tu(), di(), sae(), If(), rl(), Ty(), cE(), vae(), Ul(), Wir(), B0(), ea(), em(), Vw(), lL(), iT(), f$e(), h7h(), E6n(), dB(), we(), L1(), Na(), Yw(), nar = {
        kind: "ineligible"
      }, pqh = 3e4, mqh = "branch-mismatch", gqh = class {
        constructor(e) {
          this.branchMismatchRequest = new zd(null), this.branchAncestryCache = new zd(null), this._branchTrackingDisposable = new on(), this._recomputeGeneration = 0, this._disposed = !1, this._host = {
            agentId: "private-worker-branch-gate",
            isDisposed: !1,
            composerDataHandle: e.composerDataHandle,
            workspaceFactory: e.workspaceFactory
          };
        }
        dispose() {
          this._disposed || (this._disposed = !0, this.branchMismatchRequest.value?.dismiss(), this._branchTrackingDisposable.dispose());
        }
        initBranchAncestryTracking(e, t, n) {
          this._branchTrackingDisposable.clear();
          const i = async () => {
            const c = ++this._recomputeGeneration,
              l = FC(t.value),
              u = FC(await e.getCurrentBranch({
                cwd: n
              }).catch(() => {}));
            if (!l || !u) {
              this.branchAncestryCache.set(null);
              return;
            }
            l !== u && this.branchAncestryCache.set(null);
            const h = await S4_(e, n, l, u);
            c === this._recomputeGeneration && this.branchAncestryCache.set(h);
          };
          i();
          const r = e.onDidChangeCachedBranch(c => {
              c.cwd === n && i();
            }),
            s = e.onDidRunGitStatus(c => {
              c === n && i();
            }),
            o = t.onChange(() => i()),
            a = {
              dispose: () => {
                r.dispose(), s.dispose(), o.dispose();
              }
            };
          return this._branchTrackingDisposable.value = a, a;
        }
        async runBranchMismatchGate(e) {
          return this._runBranchMismatchGate(e);
        }
        async runBranchMismatchGateForRepo(e, t) {
          return this._runBranchMismatchGate(t, e);
        }
        async directCheckout(e) {
          const t = await uqh(this._host.workspaceFactory);
          if (!t) return {
            status: "failed"
          };
          try {
            return await hqh({
              loadedAgent: this._host,
              branchMismatchReactive: this.branchMismatchRequest,
              workspace: t,
              moveToCloud: e?.moveToCloud ?? nar
            });
          } catch {
            return {
              status: "handledFailure"
            };
          }
        }
        async confirmInitialSubmitBranches(e) {
          let t = e.moveToCloud ?? nar;
          for (const n of e.targets) {
            const i = await this.runBranchMismatchGateForRepo(n, {
              allowAncestorShortCircuit: !1,
              respectDontAskAgain: !1,
              onDismiss: "cancel",
              moveToCloud: t,
              copy: e.copy
            });
            if (i.status === "move-to-cloud") return "move-to-cloud";
            if (!i.success) return "cancelled";
            i.status === "checked-out" && (t = b4_(t));
          }
          return "confirmed";
        }
        async _runBranchMismatchGate(e, t) {
          const n = await uqh(this._host.workspaceFactory);
          if (!n || this._disposed) return {
            success: !1,
            status: "cancelled"
          };
          const i = {
              allowAncestorShortCircuit: e?.allowAncestorShortCircuit ?? !0,
              respectDontAskAgain: e?.respectDontAskAgain ?? !0,
              onDismiss: e?.onDismiss ?? "cancel",
              moveToCloud: e?.moveToCloud ?? nar,
              copy: e?.copy
            },
            r = await y4_(this._host, this.branchMismatchRequest, n, this.branchAncestryCache, i, t);
          return this._finishBranchMismatchGateAfterDecision(n, r, i, t);
        }
        async _finishBranchMismatchGateAfterDecision(e, t, n, i) {
          switch (t.kind) {
            case "no-mismatch":
              return {
                success: !0,
                status: "no-mismatch"
              };
            case "continue":
            case "dont-ask-again":
              return {
                success: !0,
                status: "continued"
              };
            case "cancel":
              return {
                success: !1,
                status: "cancelled"
              };
            case "move-to-cloud":
              return {
                success: !0,
                status: "move-to-cloud"
              };
            case "checkout":
              break;
          }
          try {
            const r = await hqh({
              loadedAgent: this._host,
              branchMismatchReactive: this.branchMismatchRequest,
              workspace: e,
              copy: AFo(n.copy, i?.repoPath),
              explicitTarget: i ? {
                repoPath: i.repoPath,
                branchName: i.agentBranch
              } : void 0,
              moveToCloud: n.moveToCloud
            });
            return _4_(r);
          } catch {
            return {
              success: !1,
              status: "checkout-failed"
            };
          }
        }
      };
    }
  }),
  fqh,
  vqh,
  _qh,
  w4_ = W({
    "loadedAgentMap.js"() {
      "use strict";

      I(), ii(), fqh = 1e4, vqh = 1e4, _qh = class {
        constructor(e, t, n, i = Date.now) {
          this.records = e, this.ensurePerAgent = t, this.maxLoadedAgents = n, this.now = i, this.unadoptedRegistrations = new Map(), this.lastReleasedAtMsByGeneration = new WeakMap();
        }
        register(e, t) {
          const n = this.ensurePerAgent(e),
            i = n.loadedAgent;
          if (n.loadedAgentIdleListener?.dispose(), n.loadedAgentIdleListener = t.onDidBecomeIdle(() => {
            this.lastReleasedAtMsByGeneration.set(t, this.now()), this.evictIdleLoadedAgentsIfNeeded();
          }), n.loadedAgent = t, this.unadoptedRegistrations.set(e, {
            loadedAgent: t,
            registeredAtMs: this.now()
          }), i !== void 0 && i !== t && !i.isDisposed) try {
            i.forceDisposeAsSupersededBy(t);
          } catch (r) {
            Vr(r);
          }
          this.evictIdleLoadedAgentsIfNeeded();
        }
        markAdopted(e) {
          this.unadoptedRegistrations.delete(e);
        }
        pruneUnadoptedRegistrations() {
          const e = this.now();
          for (const [t, n] of this.unadoptedRegistrations) (!(!n.loadedAgent.isDisposed && this.records.get(t)?.loadedAgent === n.loadedAgent) || e - n.registeredAtMs >= fqh) && this.unadoptedRegistrations.delete(t);
        }
        evictIdleLoadedAgentsIfNeeded() {
          this.pruneUnadoptedRegistrations();
          let e = 0;
          for (const t of this.records.values()) t.loadedAgent && !t.loadedAgent.isDisposed && e++;
          for (; e > this.maxLoadedAgents;) {
            const t = this.findIdleLoadedCloudAgentWithOldestLru();
            if (!t) return;
            t.forceDispose("lru_evicted"), e--;
          }
        }
        findIdleLoadedCloudAgentWithOldestLru() {
          const e = this.now();
          let t,
            n = 1 / 0;
          for (const i of this.records.values()) {
            const r = i.loadedAgent;
            if (!r || r.isDisposed || r.hasActiveReferences || this.unadoptedRegistrations.get(r.agentId)?.loadedAgent === r) continue;
            const s = this.lastReleasedAtMsByGeneration.get(r);
            if (s !== void 0 && e - s < vqh) continue;
            const o = r.header.lastUpdatedAt.value;
            o < n && (n = o, t = r);
          }
          return t;
        }
      };
    }
  });
function C4_(e) {
  const t = e.getDynamicConfigParam(bqh, "max_loaded_agents", {
    disableExposureLog: !0
  });
  return typeof t != "number" || !Number.isFinite(t) ? yqh : Math.min(kqh, Math.max(Sqh, Math.round(t)));
}
var bqh,
  yqh,
  Sqh,
  kqh,
  T4_ = W({
    "loadedAgentLruCap.js"() {
      "use strict";

      I(), bqh = "glass_loaded_agent_lru_cap", yqh = 5, Sqh = 2, kqh = 10;
    }
  }),
  wqh,
  E4_ = W({
    "loadableSubagentHeaderRegistry.js"() {
      "use strict";

      I(), wqh = class {
        constructor(e) {
          this._onDidChangeIdentity = e, this._heldById = new Map(), this._removalTokenById = new Map(), this._lastRevision = 0;
        }
        get size() {
          return this._heldById.size;
        }
        get(e) {
          return this._heldById.get(e)?.header;
        }
        has(e) {
          return this._heldById.has(e);
        }
        keys() {
          return this._heldById.keys();
        }
        *values() {
          for (const e of this._heldById.values()) yield e.header;
        }
        *[Symbol.iterator]() {
          for (const [e, t] of this._heldById) yield [e, t.header];
        }
        getRevision(e) {
          return this._heldById.get(e)?.revision ?? this._removalTokenById.get(e) ?? 0;
        }
        set(e, t) {
          return this._heldById.get(e)?.header === t ? this : (this._heldById.set(e, {
            header: t,
            revision: this._mint()
          }), this._onDidChangeIdentity(e), this);
        }
        delete(e) {
          return this._heldById.delete(e) ? (this._announceRemoval([e]), !0) : !1;
        }
        clear() {
          const e = [...this._heldById.keys()];
          this._heldById.clear(), this._announceRemoval(e);
        }
        _mint() {
          return ++this._lastRevision;
        }
        _announceRemoval(e) {
          for (const t of e) this._removalTokenById.set(t, this._mint());
          for (const t of e) this._onDidChangeIdentity(t);
          for (const t of e) this._removalTokenById.delete(t);
        }
      };
    }
  });
function Cqh(e) {
  if (!e) return !1;
  const t = e.split(/[/\\]/).pop() || e;
  if (RFo.includes(t)) return !0;
  for (const n of RFo) if (n.includes("*")) {
    const i = n.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    if (new RegExp(`^${i}$`).test(t)) return !0;
  }
  return !1;
}
var RFo,
  Tqh = W({
    "generatedFilesConstants.js"() {
      "use strict";

      I(), RFo = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml", "bun.lockb", "composer.lock", "poetry.lock", "Pipfile.lock", "Gemfile.lock", "go.sum", "Cargo.lock", "Podfile.lock", "go.mod.lock", "requirements.txt.lock", ".yarn-integrity", ".pnp.cjs", ".pnp.js", ".DS_Store", "Thumbs.db", "gradle-wrapper.jar", "gradlew", "gradlew.bat", "*.min.js", "*.min.css", "*.bundle.js", "*.bundle.css"];
    }
  });
function I4_(e, t) {
  return e.map(n => {
    const i = n.from === "/dev/null" || !n.from,
      r = n.to === "/dev/null" || !n.to,
      s = i ? "added" : r ? "deleted" : n.from !== n.to && n.from && n.to ? "renamed" : "modified",
      o = i ? n.to : n.from;
    let a = i ? "" : n.beforeFileContents ?? "",
      c = r ? "" : n.afterFileContents ?? "",
      l;
    if (!a && !c) {
      const h = UUi.buildFromChunks(n.chunks);
      h && (a = i ? "" : h.contents.original, c = r ? "" : h.contents.modified, l = h.diff);
    }
    const u = n.added != null && n.removed != null && (n.added > 0 || n.removed > 0 || i || r) ? {
      additions: n.added,
      deletions: n.removed
    } : n.chunks && n.chunks.length > 0 ? UUi.countStatsFromChunks(n.chunks) : _jh(l, void 0, a, c, h => t?.onExpensiveDiffSkipped?.(h, {
      path: o
    }));
    return {
      path: o,
      renamedFromPath: s === "renamed" ? n.from : void 0,
      originalContent: a,
      modifiedContent: c,
      precomputedDiff: l,
      additions: u.additions,
      deletions: u.deletions,
      fullPath: r ? n.from : n.to || n.from,
      baseRef: "",
      status: s,
      isGenerated: n.isGenerated ?? Cqh(o)
    };
  });
}
var x4_ = W({
  "cloudAgentDiffConversion.js"() {
    "use strict";

    I(), mi(), Tqh(), yjh();
  }
});
function Eqh(e) {
  return e === void 0 ? Rqh : e.getDynamicConfig(Aqh, {
    disableExposureLog: !0
  });
}
function Iqh(e) {
  return e !== void 0 && e.length > 0 ? e : iar;
}
function A4_(e) {
  return (e[e.length - 1] ?? 0) + 1e3;
}
function R4_(e) {
  if (e.focused) return e.backoffDelayMs;
  const t = e.baseIntervalMs * Mqh;
  return Math.max(e.backoffDelayMs, t);
}
function xqh(e) {
  if (e.consecutiveFailures <= 0) return e.baseIntervalMs;
  const t = Math.min(e.consecutiveFailures, Dqh),
    n = e.baseIntervalMs * Math.pow(e.multiplier, t);
  return Math.min(Math.floor(n), e.maxBackoffMs);
}
function M4_(e) {
  const t = xqh(e);
  return e.rateLimitFloorMs === void 0 ? t : Math.max(t, e.rateLimitFloorMs);
}
var Aqh,
  iar,
  Rqh,
  Mqh,
  Dqh,
  Pqh = W({
    "glassPrOperationsPollingConfig.js"() {
      "use strict";

      I(), Aqh = "glass_pr_operations_polling_config", iar = [3e3, 6e3, 9e3, 15e3, 2e4, 25e3, 3e4], Rqh = {
        prChecksPollIntervalMs: 3e4,
        prChecksPollMaxBackoffMs: 18e4,
        prChecksErrorBackoffMultiplier: 1.5,
        prChecksCacheTtlSeconds: 900,
        scmPrMetadataCacheTtlSeconds: 3600,
        scmPrDetailedStatusCacheTtlSeconds: 60,
        scmPrForBranchCacheTtlWhenPrsSeconds: 60,
        scmPrForBranchCacheTtlWhenEmptySeconds: 10,
        scmPrCodeownersCacheTtlSeconds: 300,
        scmPrCommitsCacheTtlSeconds: 300,
        scmPrTimelineEventsCacheTtlSeconds: 300,
        scmPrDiscussionsCacheTtlSeconds: 300,
        scmPrCheckLogExcerptOkTtlSeconds: 120,
        scmPrCheckLogExcerptNegativeTtlSeconds: 30,
        detailedPrStatusChecksScopedAuthBreakerTtlSeconds: 900,
        scmGitlabEmojiReactionCacheTtlSeconds: 1800,
        localAgentPrHeaderBatchPollIntervalMs: 3e4,
        localAgentPrStatePollIntervalMs: 10 * 6e4,
        localAgentPrBurstBumpOffsetsMs: [...iar],
        cloudAgentPrStatePollIntervalMs: 6e4,
        cloudAgentPrBurstBumpOffsetsMs: [...iar],
        cloudAgentPrStatePollMaxBackoffMs: 3e5,
        cloudAgentPrErrorBackoffMultiplier: 1.5
      }, Mqh = 6, Dqh = 10;
    }
  });
function D4_(e) {
  return !!(e.isMerged || e.isClosed);
}
function P4_(e) {
  return e.precomputedDiff !== void 0 ? !0 : e.originalContent.length > 0 || e.modifiedContent.length > 0;
}
function Lqh(e) {
  return e.diffs.length === 0 || e.fileContentsOmitted === !0 ? !1 : e.diffs.every(t => !P4_(t) && (t.additions > 0 || t.deletions > 0 || t.status === "added" || t.status === "deleted"));
}