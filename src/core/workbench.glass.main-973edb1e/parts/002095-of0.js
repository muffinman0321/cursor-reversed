function of0(t) {
  return zkl(t) ? new Promise((e, n) => {
    const i = t.type.toLowerCase() === dfs ? t : t.slice(0, t.size, dfs),
      r = URL.createObjectURL(i),
      s = new Image();
    s.onload = () => {
      const o = document.createElement("canvas");
      try {
        let a = s.naturalWidth || s.width,
          l = s.naturalHeight || s.height;
        if (a <= 0 || l <= 0) {
          n(new Error("SVG has no rasterizable dimensions"));
          return;
        }
        const c = Math.max(a / lPi, l / lPi);
        c > 1 && (a = Math.max(1, Math.floor(a / c)), l = Math.max(1, Math.floor(l / c))), o.width = a, o.height = l;
        const u = o.getContext("2d");
        if (!u) {
          n(new Error("Failed to get canvas context"));
          return;
        }
        u.drawImage(s, 0, 0, a, l), o.toBlob(d => {
          if (!d) {
            n(new Error("Failed to rasterize SVG"));
            return;
          }
          e(new File([d], sf0(t.name), {
            type: kPn,
            lastModified: t.lastModified
          }));
        }, kPn);
      } catch (a) {
        n(a);
      } finally {
        URL.revokeObjectURL(r), o.remove(), s.remove();
      }
    }, s.onerror = () => {
      URL.revokeObjectURL(r), s.remove(), n(new Error("Failed to load SVG image"));
    }, s.src = r;
  }) : Promise.resolve(t);
}
async function Vkl(t) {
  return zkl(t) ? of0(t) : t;
}
function af0(t) {
  return t.type === "application/pdf" || t.name?.toLowerCase().endsWith(".pdf");
}
function VUf(t) {
  if (t.byteLength < 16 || !(t[4] === 102 && t[5] === 116 && t[6] === 121 && t[7] === 112)) return !1;
  const n = Math.min(t.byteLength, 64),
    i = String.fromCharCode(...t.slice(0, n));
  return i.includes("heic") || i.includes("heix") || i.includes("hevc") || i.includes("hevx") || i.includes("heif");
}
function lf0(t) {
  return t.byteLength >= 8 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71 && t[4] === 13 && t[5] === 10 && t[6] === 26 && t[7] === 10;
}
function cf0(t) {
  return t.byteLength >= 3 && t[0] === 255 && t[1] === 216 && t[2] === 255;
}
function uf0(t) {
  if (t.byteLength < 12) return !1;
  const e = t[0] === 82 && t[1] === 73 && t[2] === 70 && t[3] === 70,
    n = t[8] === 87 && t[9] === 69 && t[10] === 66 && t[11] === 80;
  return e && n;
}
function df0(t) {
  if (t.byteLength < 6) return !1;
  const e = String.fromCharCode(...t.slice(0, 6));
  return e === "GIF87a" || e === "GIF89a";
}
function KUf(t) {
  return t.buffer.buffer.slice(t.buffer.byteOffset, t.buffer.byteOffset + t.buffer.byteLength);
}
async function hf0(t) {
  return t.buffer.byteLength <= ufs ? t : new Promise((e, n) => {
    const i = KUf(t.buffer),
      r = new Blob([i], t.mimeType ? {
        type: t.mimeType
      } : void 0),
      s = URL.createObjectURL(r),
      o = new Image();
    o.onload = async () => {
      URL.revokeObjectURL(s);
      const a = document.createElement("canvas");
      try {
        let l = o.width,
          c = o.height;
        const u = Math.max(l / lPi, c / lPi);
        u > 1 && (l = Math.max(1, Math.floor(l / u)), c = Math.max(1, Math.floor(c / u))), a.width = l, a.height = c;
        const d = a.getContext("2d");
        if (!d) {
          n(new Error("Failed to get canvas context"));
          return;
        }
        d.drawImage(o, 0, 0, l, c);
        const h = lDf(d);
        let p = await new Promise(_ => a.toBlob(_, h, .9)),
          f = .8;
        for (; p && p.size > ufs && l > 1 && c > 1;) l = Math.max(1, Math.floor(l * f)), c = Math.max(1, Math.floor(c * f)), a.width = l, a.height = c, d.drawImage(o, 0, 0, l, c), p = await new Promise(_ => a.toBlob(_, h, .85));
        if (!p) {
          n(new Error("Failed to create image blob"));
          return;
        }
        const g = await p.arrayBuffer();
        e({
          buffer: Ar.wrap(new Uint8Array(g)),
          mimeType: h
        });
      } catch (l) {
        n(l);
      } finally {
        a.remove(), o.remove();
      }
    }, o.onerror = () => {
      URL.revokeObjectURL(s), n(new Error("Failed to load image for resizing"));
    }, o.src = s;
  });
}
async function YUf(t, e, n) {
  const i = afs(n),
    r = t.mimeType ? Ykl.has(t.mimeType.toLowerCase()) : !1,
    s = VUf(t.buffer.buffer);
  if (!i && !r && !s) return t;
  const o = s ? void 0 : XUf(KUf(t.buffer));
  if (o) return {
    buffer: t.buffer,
    mimeType: o
  };
  if (!e.hostService) throw new Error("Unable to convert HEIC/HEIF: missing host service.");
  return {
    buffer: await e.hostService.cursorConvertHeicToPng(t.buffer),
    mimeType: kPn
  };
}
function sPi(t, e, n) {
  t.forEach(async i => {
    if (Rlt(i)) try {
      const r = await Vkl(i),
        s = await r.arrayBuffer(),
        o = new Uint8Array(s),
        a = Ar.wrap(o);
      pf0(a, e, n, {
        fileName: r.name,
        mimeType: r.type
      });
    } catch (r) {
      console.error("[imageUtils] Error processing image file", r), e.notificationService?.error("Failed to add image. The image format is not supported.");
    }
  });
}
function pf0(t, e, n, i) {
  const r = i?.uuid ?? xi();
  (async () => {
    let s = await YUf({
      buffer: t,
      mimeType: i?.mimeType
    }, e, i?.fileName);
    s.buffer.byteLength > ufs && (s = await hf0(s));
    const o = s.mimeType === "image/jpeg" ? ".jpg" : s.mimeType && MQd(s.mimeType) || ".png";
    let a = i?.fileName ?? `${r}${o}`;
    i?.fileName && i.fileName.lastIndexOf(".") !== -1 ? a = i.fileName.substring(0, i.fileName.lastIndexOf(".")) + "-" + xi() + o : i?.fileName && (a = i.fileName + o);
    const c = e.workspaceContextService.getWorkspace().id,
      u = js(e.environmentService.workspaceStorageHome, c, "images", a);
    await e.fileService.writeFile(u, s.buffer);
    const d = new Image();
    d.src = Gp.uriToBrowserUri(u).toString(), await new Promise((h, p) => {
      d.onload = () => {
        const f = d.naturalWidth,
          g = d.naturalHeight;
        n({
          uuid: r,
          path: u.fsPath,
          dimension: {
            width: f,
            height: g
          },
          loadedAt: Date.now()
        }), h();
      }, d.onerror = f => {
        console.error("[imageUtils] Error loading image", f), p(f);
      };
    }), d.remove();
  })().catch(s => {
    e.notificationService?.error("Failed to add image. The image format is not supported."), i?.onError?.(s);
  });
}
function XUf(t) {
  const e = new Uint8Array(t);
  if (cf0(e)) return "image/jpeg";
  if (lf0(e)) return kPn;
  if (df0(e)) return "image/gif";
  if (uf0(e)) return "image/webp";
  if (e.length >= 2 && e[0] === 66 && e[1] === 77) return "image/bmp";
  if (e.length >= 4 && (e[0] === 73 && e[1] === 73 && e[2] === 42 && e[3] === 0 || e[0] === 77 && e[1] === 77 && e[2] === 0 && e[3] === 42)) return "image/tiff";
}
function QUf(t) {
  return XUf(t) ?? kPn;
}
async function oPi(t, e) {
  const n = st.file(t.path),
    r = (await e.readFile(n)).value.buffer,
    s = r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
    o = QUf(s),
    a = Ta(n) || "image.png";
  return new File([s], a, {
    type: o
  });
}
function Kkl(t, e) {
  const n = /^data:([^;,]+)?(?:;charset=[^;,]+)?(;base64)?,(.*)$/.exec(t);
  if (!n) throw new Error("Invalid data URL");
  const i = n[1] || "image/png",
    r = n[2] === ";base64",
    s = n[3] || "";
  let o;
  if (r) {
    const a = atob(s),
      l = new Uint8Array(a.length);
    for (let c = 0; c < a.length; c++) l[c] = a.charCodeAt(c);
    o = l.buffer;
  } else {
    const a = new TextEncoder().encode(decodeURIComponent(s));
    o = a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength);
  }
  return new File([o], e, {
    type: i
  });
}
function aPi(t, e, n = 5e3) {
  return t.length === 0 ? Promise.resolve([]) : new Promise(i => {
    const r = [];
    let s = !1,
      o = t.length;
    sPi(t, e, a => {
      r.push(a), o--, o <= 0 && !s && (s = !0, i(r));
    }), setTimeout(() => {
      s || (s = !0, r.length < t.length && console.warn(`[saveImageFilesToDisk] Timeout: ${r.length}/${t.length} images saved`), i(r));
    }, n);
  });
}
var ufs,
  ZUf,
  lPi,
  dfs,
  kPn,
  Ykl,
  LJ = L({
    "ImageUtil.js"() {
      "use strict";

      E(), za(), tB(), Yi(), Ri(), Rr(), Sn(), ta(), cDf(), ufs = 1024 * 1024, ZUf = 10 * 1024 * 1024, lPi = 1024, dfs = "image/svg+xml", kPn = "image/png", Ykl = new Set(["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"]);
    }
  });
function JUf(t, e) {
  const n = t.workspaceIdentifier;
  if (!Kl(n)) return;
  const i = n.uri.scheme === Mt.vscodeRemote ? iR(n.uri, !0, !0) : n.uri.fsPath || n.uri.path,
    r = s => DTt(s, {
      trimTrailingSlashes: !0,
      lowercaseOnWindows: !0,
      emptyPathFallback: "/"
    });
  return r(e) === r(i) ? i : void 0;
}
function Xkl(t) {
  switch (t.kind) {
    case "ineligible":
      return !1;
    case "eligible":
      return t.offered;
    default:
      return t;
  }
}
function ejf(t) {
  return {
    phase: t.phase,
    agentBranchExistsLocally: t.agentBranchExistsLocally,
    hasRepoLabel: t.copy?.repoLabel !== void 0,
    hasCustomTitle: t.copy?.title !== void 0,
    hasCustomDescription: t.copy?.description !== void 0,
    respectDontAskAgain: t.respectDontAskAgain,
    allowAncestorShortCircuit: t.allowAncestorShortCircuit,
    explicitTarget: t.explicitTarget,
    offeredMoveToCloud: Xkl(t.moveToCloud)
  };
}
function tjf(t, e) {
  t.trackEvent("glass.branch_mismatch_tray.shown", ejf(e));
}
function FYt(t, e, n, i) {
  t.trackEvent("glass.branch_mismatch_tray.action", {
    ...ejf(n),
    action: e,
    ...(i !== void 0 ? {
      conflictResolution: i
    } : {})
  });
}
async function mf0({
  branchAncestryCache: t,
  gitContextService: e,
  normalizedAgentBranch: n,
  repoPath: i
}) {
  const r = t.value?.agentBranchExistsLocally;
  return r !== void 0 ? r : i !== void 0 ? (await njf({
    gitContextService: e,
    normalizedBranch: n,
    repoPath: i
  })) ?? !0 : !0;
}
async function ff0(t, e, n, i, r) {
  let s;
  try {
    const {
      IAgentHostService: l
    } = await Promise.resolve().then(() => (dPn(), USl));
    s = t.instantiationService.invokeFunction(c => c.get(l));
  } catch (l) {
    return e.warn("composer", "stopHostTurn: agent host service unavailable", {
      composerId: n,
      turnId: i,
      error: String(l)
    }), !1;
  }
  s.noteLocalStop(n, i);
  const o = MJ.USER_STOP;
  let a = !1;
  try {
    const l = await s.cancelQueuedTurn(new rIt({
      sessionId: n,
      turnId: i,
      reason: r,
      initiatedBy: o
    }).toBinary());
    a ||= Bhs.fromBinary(l).cancelled;
  } catch (l) {
    e.warn("composer", "stopHostTurn: cancelling the queued host turn failed", {
      composerId: n,
      turnId: i,
      error: String(l)
    });
  }
  try {
    const l = await s.interruptTurn(new uMe({
      sessionId: n,
      turnId: i,
      reason: r,
      initiatedBy: o
    }).toBinary());
    a ||= ZRi.fromBinary(l).interrupted;
  } catch (l) {
    e.warn("composer", "stopHostTurn: interrupting the host turn failed", {
      composerId: n,
      turnId: i,
      error: String(l)
    });
  }
  return a;
}
function gf0(t) {
  const e = t instanceof Error ? t.message : String(t);
  return e.includes("Needed a single revision") || e.includes("not a valid object name") || e.includes("unknown revision or path not in the working tree") || e.includes("ambiguous argument");
}
async function njf({
  gitContextService: t,
  normalizedBranch: e,
  repoPath: n
}) {
  if (n === void 0 || e === "") return !1;
  try {
    return await t.resolveGitRevision({
      cwd: n,
      revision: `refs/heads/${e}`,
      verify: !0
    }), !0;
  } catch (i) {
    return gf0(i) ? !1 : void 0;
  }
}
function vf0(t) {
  return typeof t == "object" && t !== null && "type" in t && t.type === lo.QUEUING;
}
async function cPi(t) {
  const e = t.workspace.value;
  if (e !== void 0) return e;
  try {
    return await AG(t, Oc.Git, cjf);
  } catch {
    return;
  }
}
function Qkl(t, e) {
  return n1(OQa({
    repoPath: e,
    trackedGitRepos: t.data.trackedGitRepos
  })?.branchName);
}
async function uPi({
  loadedAgent: t,
  branchMismatchReactive: e,
  workspace: n,
  copy: i,
  explicitTarget: r,
  moveToCloud: s
}) {
  const o = t.composerDataHandle.data.workspaceIdentifier,
    a = n.instantiationService.invokeFunction(y => y.get(OC)),
    l = r?.repoPath.trim() || (o && Kl(o) ? a.getRepository(o.uri)?.provider.rootUri?.fsPath : void 0),
    c = n1(r?.branchName) ?? Qkl(t.composerDataHandle, l);
  if (!c || !l) throw new Error("This agent is not associated with a branch yet.");
  const {
      analyticsService: u,
      checkoutProviderService: d,
      gitContextService: h
    } = n.instantiationService.invokeFunction(y => ({
      analyticsService: y.get(Zr),
      checkoutProviderService: y.get(qze),
      gitContextService: y.get(ob)
    })),
    p = n1(l ? h.getCachedCurrentBranch({
      cwd: l
    }) : h.getCachedCurrentBranch()) ?? "",
    f = hfs(i, r?.repoPath),
    g = y => {
      e.set({
        currentBranch: p,
        agentBranch: c,
        agentBranchExistsLocally: !0,
        phase: "checking-out",
        checkingOutOperation: y,
        copy: f,
        moveToCloud: s,
        dismiss: () => {},
        resolve: () => {}
      });
    };
  g("checkout");
  const _ = (await njf({
    gitContextService: h,
    normalizedBranch: c,
    repoPath: l
  })) ?? !1;
  let b = !1;
  try {
    await d.checkout({
      resolveConflict: () => new Promise(y => {
        const S = {
          agentBranchExistsLocally: _,
          allowAncestorShortCircuit: !1,
          copy: f,
          explicitTarget: r !== void 0,
          moveToCloud: s,
          phase: "conflict",
          respectDontAskAgain: !1
        };
        tjf(u, S);
        const k = () => {
          FYt(u, "conflict_cancel", S, "abort"), e.set(null), y("abort");
        };
        e.set({
          currentBranch: p,
          agentBranch: c,
          agentBranchExistsLocally: _,
          phase: "conflict",
          copy: f,
          moveToCloud: s,
          dismiss: k,
          resolve: () => {},
          conflictResolve: w => {
            if (!(w === "cloud" && !Xkl(s))) {
              if (FYt(u, w === "abort" ? "conflict_cancel" : w === "cloud" ? "move_to_cloud" : "conflict_continue", S, w), w === "cloud") {
                b = !0, e.set(null), y("abort");
                return;
              }
              w === "abort" ? e.set(null) : g(w), y(w);
            }
          }
        });
      })
    }, c, _ ? {
      localOnly: !0
    } : void 0);
  } catch (y) {
    if (b) return {
      status: "movedToCloud"
    };
    const S = y instanceof Error ? y.message : String(y),
      k = ijf(S),
      {
        notificationService: w,
        structuredLogService: T
      } = n.instantiationService.invokeFunction(A => ({
        notificationService: A.get($r),
        structuredLogService: A.get(qh)
      })),
      I = rjf(k, c);
    throw I !== void 0 && w.error(I), k.category !== "user_aborted" && T.error("git", `checkoutAssociatedBranch: ${k.category}`, void 0, {
      category: k.category,
      localOnly: _,
      branchExistsLocally: _,
      hasRepoPath: l !== void 0,
      source: "checkoutAssociatedBranchWithTrayConflictResolution"
    }), y;
  } finally {
    e.set(null);
  }
  return b ? {
    status: "movedToCloud"
  } : {
    status: "checkedOut"
  };
}
function ijf(t) {
  if (t === "Aborting checkout") return {
    category: "user_aborted"
  };
  const e = U5f(t);
  return e !== void 0 ? {
    category: "worktree_conflict",
    worktreePath: e
  } : u1l(t) ? {
    category: "remote_not_found"
  } : d1l(t) ? {
    category: "diverged_no_ff"
  } : h1l(t) ? {
    category: "dirty_working_tree"
  } : {
    category: "unknown"
  };
}
function rjf(t, e) {
  switch (t.category) {
    case "user_aborted":
      return;
    case "worktree_conflict":
      return `Branch "${e}" is already checked out in another worktree at ${t.worktreePath}.`;
    case "remote_not_found":
      return `Branch "${e}" does not exist on the origin remote.`;
    case "diverged_no_ff":
      return `Branch "${e}" has diverged from origin and cannot be fast-forwarded.`;
    case "dirty_working_tree":
    case "unknown":
      return `Failed to checkout branch "${e}".`;
  }
}
async function sjf(t, e = t.workspaceFactory.workspace.value) {
  if (!e) throw new Error(`Agent ${t.agentId} has no workbench`);
  const n = t.composerDataHandle.data.workspaceIdentifier;
  if (!n || !Kl(n)) throw new Error("This agent is not associated with a branch yet.");
  const r = e.instantiationService.invokeFunction(c => c.get(OC)).getRepository(n.uri)?.provider.rootUri?.fsPath,
    s = Qkl(t.composerDataHandle, r);
  if (!s) throw new Error("This agent is not associated with a branch yet.");
  const {
    checkoutProviderService: o,
    notificationService: a,
    quickInputService: l
  } = e.instantiationService.invokeFunction(c => ({
    checkoutProviderService: c.get(qze),
    notificationService: c.get($r),
    quickInputService: c.get(Pl)
  }));
  try {
    await o.checkout({
      resolveConflict: async () => {
        const c = [{
            label: "Stash Changes",
            description: "Save changes to a stash and restore them later",
            id: "stash"
          }, {
            label: "Commit Changes",
            description: "Create a checkpoint commit with your current changes",
            id: "commit"
          }, {
            label: "Discard Changes",
            description: "Permanently discard your current changes before switching branches",
            id: "discard"
          }, {
            label: "Cancel",
            description: "Cancel the checkout operation",
            id: xHe
          }],
          u = `Local changes detected before checking out ${s}.`,
          d = {
            description: u,
            placeHolder: u,
            ignoreFocusLost: !0
          };
        return (await l.pick(c, d))?.id ?? xHe;
      }
    }, s);
  } catch (c) {
    console.error("[LocalAgentControllers] Failed to checkout branch", c);
    const u = c instanceof Error ? c.message : String(c),
      d = ijf(u),
      h = rjf(d, s);
    throw h !== void 0 && a.error(h), c;
  }
}
async function _f0(t, e, n = t.workspaceFactory.workspace.value) {
  if (!n) throw new Error(`Agent ${t.agentId} has no workbench`);
  const {
    gitContextService: i,
    scmService: r
  } = n.instantiationService.invokeFunction(l => ({
    gitContextService: l.get(ob),
    scmService: l.get(OC)
  }));
  let s = e?.trim();
  if (!s) {
    const l = t.composerDataHandle.data.workspaceIdentifier;
    if (!l || !Kl(l)) throw new Error("Select a repository in the Changes panel before linking a branch.");
    s = r.getRepository(l.uri)?.provider.rootUri?.fsPath;
  }
  if (!s) throw new Error("Could not resolve a git repository for this workspace.");
  const o = n1(await i.getCurrentBranch({
    cwd: s
  }));
  if (!o) throw new Error("Could not determine the current branch.");
  const a = Hae(s, o, Date.now(), t.composerDataHandle.data.trackedGitRepos);
  t.composerDataHandle.setData("trackedGitRepos", a);
}
function Zkl(t, e, n) {
  try {
    t.instantiationService.invokeFunction(r => r.get(qh)).warn("composer", "postBranchSuccessSideEffect", {
      sideEffect: e,
      hasRepoPath: n.length > 0
    });
  } catch {}
}
function ojf(t, e, n, i) {
  try {
    t.composerDataHandle.setData("trackedGitRepos", Hae(n, i, Date.now(), t.composerDataHandle.data.trackedGitRepos));
  } catch {
    Zkl(e, "composerBranchSelection", n);
  }
  try {
    t.agentEnvironment.recordBranchSelection?.(n, i);
  } catch {
    Zkl(e, "environmentBranchSelection", n);
  }
}
async function bf0(t, e, n) {
  try {
    await t.agentEnvironment.refreshBranchOptions?.(n);
  } catch {
    Zkl(e, "refreshBranchOptions", n);
  }
}
function yf0(t) {
  const e = t?.trim();
  if (!e) return;
  const n = Yu(e);
  return n.length > 0 ? n : e;
}
function hfs(t, e) {
  const n = yf0(e);
  return n ? {
    ...t,
    repoLabel: t?.repoLabel ?? n
  } : t;
}
function ajf(t) {
  switch (t.status) {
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
      return t;
  }
}
function Sf0(t) {
  switch (t.kind) {
    case "ineligible":
      return t;
    case "eligible":
      return {
        kind: "eligible",
        offered: !1
      };
    default:
      return t;
  }
}
async function Jkl(t, e, n, i, r, s) {
  const o = t.composerDataHandle.data.workspaceIdentifier,
    {
      scmService: a
    } = n.instantiationService.invokeFunction(b => ({
      scmService: b.get(OC)
    })),
    l = s?.repoPath.trim() || (o && Kl(o) ? a.getRepository(o.uri)?.provider.rootUri?.fsPath : void 0),
    c = n1(s?.agentBranch) ?? Qkl(t.composerDataHandle, l);
  if (!c) return {
    kind: "no-mismatch"
  };
  const {
      analyticsService: u,
      gitContextService: d,
      reactiveStorageService: h
    } = n.instantiationService.invokeFunction(b => ({
      analyticsService: b.get(Zr),
      gitContextService: b.get(ob),
      reactiveStorageService: b.get(ia)
    })),
    p = n1(l ? await d.getCurrentBranch({
      cwd: l
    }).catch(() => {}) : await d.getCurrentBranch().catch(() => {}));
  if (!p || p === c) return {
    kind: "no-mismatch"
  };
  if (r.allowAncestorShortCircuit && !s) {
    const b = i.value;
    if (b == null) return {
      kind: "no-mismatch"
    };
    if (b.isAncestor === !0) return {
      kind: "no-mismatch"
    };
  }
  if (r.respectDontAskAgain && h.applicationUserPersistentStorage.dialogDontAskAgainPreferences?.[e0l]) return {
    kind: "no-mismatch"
  };
  const f = await mf0({
      branchAncestryCache: i,
      gitContextService: d,
      normalizedAgentBranch: c,
      repoPath: l
    }),
    g = r.moveToCloud,
    _ = r.onDismiss === "cancel" ? {
      kind: "cancel"
    } : {
      kind: "continue"
    };
  return new Promise(b => {
    const y = hfs(r.copy, s?.repoPath),
      S = {
        agentBranchExistsLocally: f,
        allowAncestorShortCircuit: r.allowAncestorShortCircuit,
        copy: y,
        explicitTarget: s !== void 0,
        moveToCloud: g,
        phase: "decision",
        respectDontAskAgain: r.respectDontAskAgain
      },
      k = () => {
        const w = e.value;
        if (w) {
          if (w.conflictResolve?.("abort"), w.phase === "decision") {
            FYt(u, "dismiss", S, void 0), e.set(null), b(_);
            return;
          }
          e.set(null), b(_);
        }
      };
    tjf(u, S), e.set({
      currentBranch: p,
      agentBranch: c,
      agentBranchExistsLocally: f,
      phase: "decision",
      copy: y,
      respectDontAskAgain: r.respectDontAskAgain,
      moveToCloud: g,
      dismiss: k,
      resolve: w => {
        w.kind === "move-to-cloud" && !Xkl(g) || (w.kind === "checkout" ? (FYt(u, "checkout", S, void 0), e.set({
          currentBranch: p,
          agentBranch: c,
          agentBranchExistsLocally: f,
          phase: "checking-out",
          checkingOutOperation: "checkout",
          copy: y,
          respectDontAskAgain: r.respectDontAskAgain,
          moveToCloud: g,
          dismiss: k,
          resolve: () => {}
        }), b(w)) : (w.kind === "continue" ? FYt(u, "stay_current", S, void 0) : w.kind === "dont-ask-again" ? FYt(u, "dont_ask_again", S, void 0) : w.kind === "move-to-cloud" && FYt(u, "move_to_cloud", S, void 0), e.set(null), b(w)));
      }
    });
  });
}
async function ljf(t, e, n, i) {
  if (n === i) return {
    repoPath: e,
    currentBranch: i,
    isAncestor: !0,
    agentBranchExistsLocally: !0
  };
  if (await t.executeGitCommand(e, ["merge-base", "--is-ancestor", n, "HEAD"]).then(() => !0, () => !1)) return {
    repoPath: e,
    currentBranch: i,
    isAncestor: !0,
    agentBranchExistsLocally: !0
  };
  const s = await t.resolveGitRevision({
    cwd: e,
    revision: `refs/heads/${n}`,
    verify: !0
  }).then(() => !0, () => !1);
  return {
    repoPath: e,
    currentBranch: i,
    isAncestor: !1,
    agentBranchExistsLocally: s
  };
}