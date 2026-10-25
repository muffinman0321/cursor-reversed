async function pnm(e, t) {
  if (e.scheme === ft.http || e.scheme === ft.https) return !0;
  const {
    confirmed: n
  } = await t.confirm({
    type: Ws.Warning,
    message: "Open this HTML file in a browser?",
    detail: DZy(e),
    primaryButton: "Open"
  });
  return n;
}
function mnm(e) {
  const {
      pathOrUri: t,
      downloadFile: n,
      addToChat: i,
      resolved: r,
      resolveUri: s,
      services: o
    } = e,
    a = r?.isDirectory ? "folder" : xZy(t),
    c = async (f, v = s) => {
      const b = await hnm(v);
      if (b.status !== "resolved") {
        MZy(t, b, o.notificationService);
        return;
      }
      await f(b.uri);
    },
    l = e.openFile ?? (() => c(async f => {
      await o.openerService.open(f, {
        fromUserGesture: !0
      });
    })),
    u = [],
    h = [];
  switch (a) {
    case "folder":
      u.push(QIe("openFolder", "Open Folder", l));
      break;
    case "html":
      u.push(QIe("openFile", "Open File", l), QIe(Xkr, jaa, () => c(async f => {
        if (await pnm(f, o.dialogService)) {
          if (e.openInCursorBrowser !== void 0) {
            e.openInCursorBrowser(f.toString());
            return;
          }
          await o.commandService.executeCommand("workbench.action.openBrowserEditor", {
            url: f.toString(),
            reuseExistingUrlTab: !0
          });
        }
      })), QIe("openExternal", "Open in External Browser", () => c(async f => {
        if (await pnm(f, o.dialogService)) {
          try {
            o.analyticsService.trackEvent("browser.openedExternal");
          } catch {}
          await o.openerService.open(f, {
            openExternal: !0,
            fromUserGesture: !0
          });
        }
      })));
      break;
    case "image":
      u.push(QIe("openImage", "Open Image", l)), h.push(QIe("copyImage", "Copy Image", () => c(f => AZy(f, o))));
      break;
    case "other":
      u.push(QIe("openFile", "Open File", l));
      break;
    default:
      {
        const f = a;
        throw new Error(`Unhandled file link kind: ${f}`);
      }
  }
  a !== "folder" && r !== void 0 && mYp(r.uri) && u.push(QIe("revealInOs", JFy(), async () => {
    await o.commandService.executeCommand(QFy, r.uri);
  }));
  const p = RZy(t, s, o);
  p && h.push(p);
  const g = [];
  return n && g.push(QIe("downloadFile", "Download", () => c(n, e.resolveDownloadUri))), CAt({
    addToChat: i ? QIe("addToChat", Cen(), () => c(i)) : void 0,
    open: u,
    copy: h,
    save: g
  });
}
I(), zo(), Fo(), Ui();
function gnm(e) {
  e.event.preventDefault(), e.event.stopPropagation();
  const t = [];
  for (const n of e.sections) {
    t.length > 0 && t.push(new Jc());
    for (const i of n.items) t.push(uh({
      id: i.id,
      label: i.label,
      run: i.onSelect
    }));
  }
  e.contextMenuService.showContextMenu({
    domForShadowRoot: e.portalElement,
    getActions: () => t,
    getAnchor: () => ({
      x: e.event.clientX,
      y: e.event.clientY
    }),
    layer: 9999
  });
}
function fnm(e, t) {
  const {
    agentId: n,
    absolutePath: i
  } = e;
  return vnm(i.split(/[/\\]/).pop() ?? "", async () => {
    const r = await t.artifactCacheService.fetchArtifactBytes(n, i);
    if (r === void 0) throw new Error("Artifact bytes were unavailable");
    return r.content;
  }, t);
}
function PZy(e, t) {
  return vnm(URL.parse(e)?.pathname.split("/").pop() ?? "", async () => {
    const n = await fetch(e);
    if (!n.ok) throw new Error(`Download failed with status ${n.status}`);
    return new Uint8Array(await n.arrayBuffer());
  }, t);
}
async function vnm(e, t, n) {
  const i = LZy(e).replace(/[^a-z0-9-_.]+/gi, "_").replace(/^\.+/, "") || "download";
  try {
    const r = await t(),
      s = await n.fileDialogService.defaultFilePath(),
      o = await n.fileDialogService.showSaveDialog({
        defaultUri: Zr(s, i)
      });
    if (!o) return;
    await n.fileService.writeFile(o, Ai.wrap(r));
  } catch {
    n.notificationService.error(`Failed to download ${i}`);
  }
}
function LZy(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
spr(), Tg(), I(), Il(), hi(), Ui(), Qt(), eo(), ut(), wi(), Wi(), tr(), di(), gH(), N_(), WTt(), H2(), T9n(), rg(), YG(), oHo(), c_p();
var NZy = new Set([ft.command, ft.data, "javascript", "vbscript"]);
function OZy(e, t) {
  const n = e.trim();
  if (n === "" || n.startsWith("#")) return;
  const i = fMo(n);
  if (i !== void 0) return {
    kind: "agent",
    agentId: i.id,
    linkText: t.linkText
  };
  if (n.startsWith(`${ft.cursorAgent}:`)) {
    const a = V1t(Ae.parse(n));
    if (!(a.kind === "agent-link" && a.target.kind === "project" && a.target.taskId !== void 0)) return;
    const l = a.target.agentId ?? t.hostAgentId;
    return l === void 0 ? void 0 : {
      kind: "projectTask",
      taskId: a.target.taskId,
      projectAgentId: l,
      linkText: t.linkText
    };
  }
  const r = fTe(n);
  if (r !== void 0) return {
    kind: "pullRequest",
    prUrl: r
  };
  const s = gzi(n);
  if (s !== void 0) return {
    kind: "cloudCanvas",
    address: `${s.storeId}/${s.canvasId}`,
    href: n,
    linkText: t.linkText
  };
  const o = URL.parse(n)?.protocol.slice(0, -1).toLowerCase();
  if (!(o !== void 0 && NZy.has(o))) return {
    kind: "link",
    href: n,
    linkText: t.linkText
  };
}
async function mat(e, t) {
  switch (e.kind) {
    case "pullRequest":
      t.invokeFunction(n => {
        const i = n.get(x$e).getLifecycle(e.prUrl);
        y_p(n, {
          kind: "pull-request",
          prUrl: e.prUrl,
          status: "status" in i ? i.status : void 0
        });
      });
      return;
    case "agent":
      t.invokeFunction(n => {
        y_p(n, {
          kind: "subagent",
          agentId: e.agentId,
          name: BZy(n, e.agentId) ?? (e.linkText || "Agent")
        });
      });
      return;
    case "projectTask":
      {
        const n = await t.invokeFunction(i => i.get(Wn).executeCommand(n2h, {
          agentId: e.projectAgentId,
          taskId: e.taskId
        })).catch(() => {});
        t.invokeFunction(i => ktb(OZt(i), n?.projectAgentId ?? e.projectAgentId, n?.task ?? FZy(e)));
        return;
      }
    case "cloudCanvas":
      {
        const n = await t.invokeFunction(i => i.get(A1t).findCloudCanvas(e.address));
        if (n === void 0) return mat({
          kind: "link",
          href: e.href,
          linkText: e.linkText
        }, t);
        t.invokeFunction(i => Ken(i, htb(n)));
        return;
      }
    case "file":
      await UZy(e.uri, e.range, t);
      return;
    case "terminal":
      {
        const n = await t.invokeFunction(i => i.get(Af)).getTerminalFilePathFromResource(e.resource).catch(() => {});
        t.invokeFunction(i => Ken(i, ptb({
          resource: e.resource,
          title: e.title,
          terminalFilePath: n
        })));
        return;
      }
    case "image":
      {
        const {
          image: n
        } = e;
        let i;
        if ("bytes" in n) i = _nm(n.bytes, n.mediaType, n.name);else {
          const r = t.invokeFunction(o => o.get(Mi)),
            s = await Yra(n, {
              fileService: r
            });
          i = _nm(s.bytes, s.mediaType, _3y(n, s.mediaType));
        }
        t.invokeFunction(r => Itb(OZt(r), [i]));
        return;
      }
    case "mention":
      t.invokeFunction(n => Ken(n, e.mention));
      return;
    case "link":
      {
        const n = n_p({
          url: e.href,
          label: e.linkText
        });
        t.invokeFunction(i => n === void 0 ? xtb(OZt(i), e.href) : Ken(i, n));
        return;
      }
    default:
      {
        const n = e;
        throw new Error(`Unhandled Add to Chat target: ${JSON.stringify(n)}`);
      }
  }
}
function FZy(e) {
  const t = e.linkText?.trim(),
    n = {
      icon: "circle"
    };
  return !t || t === e.taskId ? {
    id: void 0,
    title: e.taskId,
    status: n
  } : {
    id: e.taskId,
    title: t,
    status: n
  };
}
function _nm(e, t, n) {
  const i = e.buffer instanceof ArrayBuffer ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e);
  return new File([i], n, {
    type: t
  });
}
function BZy(e, t) {
  return e.get($f).getAgentHeader(t)?.name.value.trim() || void 0;
}
function Ken(e, t) {
  FZt(OZt(e), [t], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
var bnm = 5 * 1024 * 1024;
async function UZy(e, t, n) {
  const {
    fileService: i,
    notificationService: r,
    blocked: s
  } = n.invokeFunction(h => ({
    fileService: h.get(Mi),
    notificationService: h.get(pi),
    blocked: h.get(iP).shouldBlockUriFromReading(e)
  }));
  if (s) {
    r.info(k(5267, null, _o(e)));
    return;
  }
  const o = await i.stat(e);
  if (o.isDirectory) {
    n.invokeFunction(h => {
      const p = dtb(e, h.get(ei));
      p !== void 0 && Ken(h, p);
    });
    return;
  }
  if (t === void 0) {
    n.invokeFunction(h => mtb(h, e));
    return;
  }
  const a = o.size > bnm ? void 0 : await i.readFile(e, {
      limits: {
        size: bnm
      }
    }).then(h => h.value.toString().split(/\r?\n/)).catch(() => {}),
    c = ynm(t.startLine, a),
    l = Math.max(c, ynm(t.endLine ?? t.startLine, a)),
    u = a?.slice(c - 1, l).join(`
`);
  n.invokeFunction(h => Ken(h, wtb({
    uri: e,
    uuid: zn(),
    range: {
      selectionStartLineNumber: c,
      selectionStartColumn: 1,
      positionLineNumber: l,
      positionColumn: (a?.[l - 1]?.length ?? 0) + 1
    },
    text: u ?? "",
    rawText: u
  })));
}
function ynm(e, t) {
  const n = t === void 0 ? e : Math.max(t.length, 1);
  return Math.min(Math.max(e, 1), n);
}
function $Zy(e, t) {
  return (e instanceof t.Element ? e : e instanceof t.Node ? e.parentElement : null)?.closest("a")?.textContent?.trim() || void 0;
}
Tu(), I(), xo();
var HZy = 'img, video, svg, canvas, a[href], button, input, textarea, select, [role="button"]';
function WZy(e) {
  for (const t of e.childNodes) if (t.nodeType === 3 && (t.textContent ?? "").trim().length > 0) return !0;
  return !1;
}
function GZy(e, t) {
  if (!(e instanceof Element) || !e.closest(`[${Y8c}]`) || e.closest(HZy) || WZy(e)) return !1;
  const n = t.getSelection();
  return n === null || n.isCollapsed;
}
Yw();
var Snm = {
  copy: "editor.action.clipboardCopyAction",
  selectAll: "editor.action.selectAll"
};
function qaa(e, t) {
  return e.lookupKeybinding(t)?.getLabel() ?? void 0;
}
function knm(e) {
  const t = e.targetWindow.getSelection();
  if (!t || t.rangeCount === 0 || !e.container) return "";
  const n = t.toString().trim();
  if (!n) return "";
  const i = t.getRangeAt(0);
  return e.container.contains(i.commonAncestorContainer) ? n : "";
}
async function wnm(e) {
  const {
    pathOrUri: t,
    commandService: n,
    instantiationService: i
  } = e;
  if (!e.isGlass) {
    const o = await i.invokeFunction(a => gYp(t, a));
    return o ? {
      uri: o,
      instantiationService: i
    } : void 0;
  }
  const r = e.agentReference?.workspaceFactory ? await Nit(e.agentReference.workspaceFactory, P1.Files, A6n) : void 0,
    s = await n3y(t, n, r?.instantiationService);
  return s && r ? {
    uri: s,
    instantiationService: r.instantiationService
  } : void 0;
}
var jZy = 200;
async function VZy(e) {
  try {
    const t = await e;
    if (t === void 0) return;
    const n = await t.instantiationService.invokeFunction(i => i.get(Mi)).stat(t.uri);
    return {
      uri: t.uri,
      isDirectory: n.isDirectory
    };
  } catch {
    return;
  }
}
var qZy = ["pointerdown", "contextmenu", "keydown"];
function zZy(e) {
  const t = new AbortController();
  for (const n of qZy) e.targetWindow.addEventListener(n, () => t.abort(), {
    capture: !0,
    signal: t.signal
  });
  KZy(e).then(n => {
    t.signal.aborted || e.openMenu({
      point: e.point,
      ariaLabel: "File actions",
      sections: n
    });
  }).catch(Vr).finally(() => t.abort());
}
async function KZy(e) {
  const {
      pathOrUri: t,
      instantiationService: n,
      openFile: i,
      openInCursorBrowser: r,
      resolveClickedFile: s
    } = e,
    {
      path: o,
      range: a
    } = Vvp(t);
  let c;
  const l = () => (c ??= wnm(e), c),
    u = s?.(o),
    p = await op((async () => {
      try {
        if (u !== void 0 && (await u).kind !== "deferred") return;
      } catch {
        return;
      }
      return VZy(l());
    })(), jZy);
  let g;
  const f = () => (g ??= (async () => {
    const y = await u;
    switch (y?.kind) {
      case "file":
        return y.verifiedFile || (await n.invokeFunction(E => E.get(Mi)).exists(y.uri)) ? {
          uri: y.uri,
          instantiationService: n
        } : void 0;
      case "unplaced":
        return;
      case "deferred":
      case void 0:
        return l();
    }
  })(), g);
  let v;
  e.isGlass ? v = async y => {
    const w = (await l())?.instantiationService ?? n;
    await mat({
      kind: "file",
      uri: y,
      range: a
    }, w).catch(Vr);
  } : a === void 0 && (v = async y => {
    await e.commandService.executeCommand(qkt, y, {
      useExactResource: !0
    }).catch(Vr);
  });
  const b = n.invokeFunction(y => ({
    analyticsService: y.get(Yo),
    clipboardService: y.get(Fu),
    commandService: y.get(Wn),
    dialogService: y.get(Mc),
    fileDialogService: y.get(Uf),
    notificationService: y.get(pi),
    openerService: y.get(zs),
    pathService: y.get(ql)
  }));
  return mnm({
    pathOrUri: t,
    openFile: i,
    openInCursorBrowser: r,
    addToChat: v,
    downloadFile: async y => {
      const w = (await f())?.instantiationService ?? n;
      await Vaa(y, {
        ...b,
        fileService: w.invokeFunction(E => E.get(Mi))
      });
    },
    resolved: p,
    resolveDownloadUri: async () => (await f())?.uri,
    resolveUri: async () => (await l())?.uri,
    services: b
  });
}
function YZy(e) {
  const t = fTe(e);
  if (t !== void 0) return Naa(e) ? e : t;
}
var XZy = {
    message: "Copied pull request URL to clipboard",
    id: "glass.copy-pr-url"
  },
  ZZy = {
    message: "Copied to clipboard",
    id: "glass.copy-generic"
  };
function QZy(e, t) {
  t.analyticsService.trackEvent("browser.openedExternal"), t.openerService.open(e, {
    openExternal: !0,
    fromUserGesture: !0
  });
}
function JZy(e, t) {
  if (t.openInCursorBrowser !== void 0) {
    t.openInCursorBrowser(e);
    return;
  }
  t.commandService.executeCommand("workbench.action.openBrowserEditor", {
    url: e,
    reuseExistingUrlTab: !0
  });
}
function Zkr(e, t) {
  t.clipboardService.writeText(e).then(() => {
    t.isGlass && t.notificationService.notify({
      severity: _i.Info,
      ...ZZy
    });
  }).catch(Vr);
}
function eQy(e, t) {
  const n = t.isGlass ? YZy(e) : void 0;
  if (n === void 0) {
    Zkr(e, t);
    return;
  }
  t.instantiationService.invokeFunction(i => hZy({
    prUrl: n,
    aiService: i.get(ju),
    adminSettingsService: i.get(kw),
    experimentService: i.get(zr),
    cloudEnvironmentTemplateService: i.get(TEe),
    clipboardService: t.clipboardService,
    onResolveError: Vr
  })).then(i => {
    i !== void 0 && t.notificationService.notify({
      severity: _i.Info,
      ...XZy
    });
  }).catch(Vr);
}
function tQy(e) {
  const t = Ae.parse(e);
  return t.scheme === ft.file || t.scheme === ft.vscodeFileResource ? $d.uriToFileUri(t).with({
    query: null,
    fragment: null
  }) : void 0;
}
function nQy({
  artifactPath: e,
  src: t,
  localPath: n
}) {
  if (e !== void 0) return {
    kind: "artifact",
    path: e
  };
  if (n !== void 0) return {
    kind: "workspace",
    path: n
  };
  const i = tQy(t);
  return i === void 0 ? void 0 : {
    kind: "local",
    uri: i
  };
}
function Qkr(e, t) {
  const {
      instantiationService: n
    } = t,
    i = n.invokeFunction(l => ({
      artifactCacheService: l.get(H0t),
      clipboardService: l.get(Fu),
      commandService: l.get(Wn),
      fileDialogService: l.get(Uf),
      fileService: l.get(Mi),
      notificationService: l.get(pi),
      pathService: l.get(ql),
      storageService: l.get(_n),
      isGlass: l.get(nr).isGlass === !0
    })),
    r = (l, u, h) => ({
      id: l,
      label: u,
      onSelect: () => {
        Promise.resolve().then(h).catch(Vr);
      }
    }),
    s = l => i.isGlass ? r("addToChat", Cen(), l) : void 0,
    o = async l => {
      const u = await wnm({
        pathOrUri: l,
        isGlass: i.isGlass,
        agentReference: t.agentReference,
        commandService: i.commandService,
        instantiationService: n
      });
      return u === void 0 && i.notificationService.info(`File not found: ${l}`), u;
    },
    a = async (l, u) => {
      if (l.kind === "local") {
        await mat({
          kind: "file",
          uri: l.uri,
          range: u
        }, n);
        return;
      }
      const h = await o(l.path);
      h !== void 0 && (await mat({
        kind: "file",
        uri: h.uri,
        range: u
      }, h.instantiationService));
    },
    c = (l, u) => r("download", "Download", async () => {
      if (l?.kind === "artifact" && t.artifactAgentId !== void 0) return fnm({
        agentId: t.artifactAgentId,
        absolutePath: l.path
      }, i);
      if (l?.kind === "workspace") {
        const h = await o(l.path);
        h !== void 0 && (await Vaa(h.uri, h.instantiationService.invokeFunction(p => ({
          fileDialogService: p.get(Uf),
          fileService: p.get(Mi),
          notificationService: p.get(pi),
          pathService: p.get(ql)
        }))));
        return;
      }
      return l?.kind === "local" ? Vaa(l.uri, i) : PZy(u, i);
    });
  switch (e.kind) {
    case "image":
      {
        const l = {
          src: e.src,
          alt: e.alt,
          path: e.path
        };
        return Zra(Xra({
          services: i,
          source: l
        }), s(() => mat({
          kind: "image",
          image: l
        }, n)));
      }
    case "video":
      {
        const l = nQy(e);
        return CAt({
          addToChat: l === void 0 ? void 0 : s(() => a(l, void 0)),
          save: [c(l, e.src)]
        });
      }
    case "textArtifact":
      {
        const l = {
            kind: "artifact",
            path: e.artifactPath
          },
          {
            artifactAgentId: u
          } = t;
        return CAt({
          addToChat: s(() => a(l, e.range)),
          copy: u === void 0 ? [] : [r("copyText", "Copy Text", async () => {
            const h = await i.artifactCacheService.fetchArtifactBytes(u, e.artifactPath);
            if (h === void 0) {
              i.notificationService.error("Failed to copy text");
              return;
            }
            const {
              lines: p
            } = Qko(new TextDecoder().decode(h.content), e.range?.startLine, e.range?.endLine);
            Zkr(p.join(`
`), i);
          })]
        });
      }
    default:
      {
        const l = e;
        throw new Error(`Unhandled media target: ${JSON.stringify(l)}`);
      }
  }
}
function iQy(e) {
  const t = [{
      id: "copyTable",
      label: "Copy Table",
      onSelect: () => {
        ePf({
          targetWindow: e.targetWindow,
          content: e.table,
          writeText: i => e.clipboardService.writeText(i)
        }), e.analyticsService.trackEvent("composer.copy_table"), e.notificationService.notify({
          message: "Table copied to clipboard",
          severity: _i.Info
        });
      }
    }],
    n = e.copyMessageText;
  return n && t.push({
    id: "copyMessage",
    label: "Copy Message",
    onSelect: () => {
      e.clipboardService.writeText(n), e.analyticsService.trackEvent("composer.copy_message"), e.notificationService.notify({
        message: "Message copied to clipboard",
        severity: _i.Info
      });
    }
  }), [{
    id: "copy",
    items: t
  }];
}
var Cnm = "[data-agent-transcript-human-attachment]";
function Tnm(e, t) {
  const n = e instanceof t.Element ? e : e instanceof t.Node ? e.parentElement : null;
  if (n === null) return;
  const i = n.closest(`[${H7n}], ${Cnm}`),
    r = n.closest("[data-artifact-path]")?.dataset.artifactPath || void 0,
    s = n.closest("video") ?? i?.querySelector("video"),
    o = s?.currentSrc || s?.src;
  if (s && o) return {
    kind: "video",
    src: o,
    artifactPath: r,
    localPath: i?.dataset.localPath || void 0
  };
  const a = n.closest("img") ?? (i?.matches(Cnm) ? i.querySelector("img") : null),
    c = a?.currentSrc || a?.src;
  if (a && c) return {
    kind: "image",
    src: c,
    alt: a.alt || void 0,
    path: r
  };
  if (i === null || i.getAttribute(H7n) !== "text" || r === void 0 || knm({
    targetWindow: t,
    container: i
  }) !== "") return;
  const l = Number.parseInt(i.dataset.artifactStart ?? "", 10),
    u = Number.parseInt(i.dataset.artifactEnd ?? "", 10);
  return {
    kind: "textArtifact",
    artifactPath: r,
    range: Number.isFinite(l) ? {
      startLine: l,
      endLine: Number.isFinite(u) ? u : void 0
    } : void 0
  };
}
function rQy(e) {
  const {
      event: t,
      targetWindow: n,
      mediaMenuContext: i
    } = e,
    r = i === void 0 ? void 0 : Tnm(t.target, n);
  if (!r && GZy(t.target, n)) return null;
  t.preventDefault(), t.stopPropagation();
  const s = {
    x: t.clientX,
    y: t.clientY
  };
  if (r !== void 0 && i !== void 0) return {
    point: s,
    ariaLabel: "Media actions",
    sections: Qkr(r, i)
  };
  const o = knm({
      targetWindow: n,
      container: e.scrollableContainer
    }),
    a = e.hideCopy ?? !1,
    c = !o && !a && e.getCopyMessageText?.().trim() || void 0;
  return {
    point: s,
    ariaLabel: "Transcript actions",
    sections: sQy({
      selectedText: o,
      copyMessageText: c,
      hideCopy: a,
      includeSearchWithGoogle: e.includeSearchWithGoogle !== !1,
      addToChat: Enm({
        selectedText: o,
        chatSelectionAddToChatService: e.chatSelectionAddToChatService,
        keybindingService: e.keybindingService,
        targetWindow: n
      }),
      clipboardService: e.clipboardService,
      analyticsService: e.analyticsService,
      notificationService: e.notificationService,
      openerService: e.openerService,
      keybindingService: e.keybindingService,
      targetWindow: n,
      scrollableContainer: e.scrollableContainer
    })
  };
}
function Enm(e) {
  const t = e.selectedText ? e.chatSelectionAddToChatService?.collectSelection(e.targetWindow) : void 0;
  if (t !== void 0) return {
    id: "addToChat",
    label: Cen(),
    trailing: qaa(e.keybindingService, h6n),
    onSelect: () => t.insert()
  };
}
function sQy(e) {
  const {
      hideCopy: t,
      selectedText: n,
      copyMessageText: i
    } = e,
    r = [];
  return !t && (n || i) && r.push({
    id: "copy",
    label: i ? "Copy Message" : "Copy",
    trailing: qaa(e.keybindingService, Snm.copy),
    onSelect: () => {
      if (i) {
        e.clipboardService.writeText(i), e.analyticsService.trackEvent("composer.copy_message"), e.notificationService.notify({
          message: "Message copied to clipboard",
          severity: _i.Info
        });
        return;
      }
      e.clipboardService.writeText(n);
    }
  }), r.push({
    id: "selectAll",
    label: "Select All",
    trailing: qaa(e.keybindingService, Snm.selectAll),
    onSelect: () => {
      const s = e.targetWindow.getSelection();
      if (s && e.scrollableContainer) {
        const o = e.targetWindow.document.createRange();
        o.selectNodeContents(e.scrollableContainer), s.removeAllRanges(), s.addRange(o);
      }
    }
  }), CAt({
    addToChat: e.addToChat,
    copy: r,
    search: n && e.includeSearchWithGoogle ? [{
      id: "searchWithGoogle",
      label: "Search with Google",
      onSelect: () => {
        e.openerService.open(Ae.parse(`https://www.google.com/search?q=${encodeURIComponent(n)}`), {
          openExternal: !0
        });
      }
    }] : []
  });
}
import { jsx as rce, Fragment as oQy, jsxs as aQy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var cQy = L0o({
  citations: !0,
  contentReferences: !0,
  remoteAgentFileLinks: !0
});
function lQy(e) {
  switch (e.kind) {
    case "human":
    case "subscriptionEvents":
      return "human";
    case "assistantMarkdown":
      return "assistant";
    case "activity":
      return e.entry.step.type === "thinking" ? "thinking" : "tool";
    case "toolPlaceholder":
      return "tool";
    case "activityGroup":
      {
        let t;
        for (const n of e.items) {
          const i = n.kind === "activity" ? n.step.type === "thinking" ? "thinking" : "tool" : n.kind === "toolPlaceholder" ? "tool" : void 0;
          if (i === void 0 || t !== void 0 && t !== i) return;
          t = i;
        }
        return t;
      }
    default:
      return;
  }
}
function uQy(e, t) {
  if (e !== void 0) return e.status === "generating" ? "loading" : t ? "error" : "completed";
}
function dQy(e, t) {
  const n = e.entry.step;
  if (n.type !== "tool-call" || n.approvalReason === void 0) return {
    cardRow: e,
    reason: void 0,
    hideReasonWhenAllowlistMode: !0,
    reasonTrailing: void 0
  };
  const i = RXy(e.entry) === "externalFileProtection" ? t : void 0;
  return {
    cardRow: {
      ...e,
      entry: {
        ...e.entry,
        step: {
          ...n,
          approvalReason: void 0
        }
      }
    },
    reason: n.approvalReason,
    hideReasonWhenAllowlistMode: Fiu(n.toolCallVm.case),
    reasonTrailing: i === void 0 ? void 0 : aQy(oQy, {
      children: [" You can change this behavior in ", rce("button", {
        type: "button",
        className: "composer-approval-guard-setting-link",
        "data-composer-approval-guard-setting-link": !0,
        onClick: i,
        children: "Settings"
      }), "."]
    })
  };
}
function hQy({
  row: e,
  conversationContext: t,
  toolApprovalContext: n,
  workGroupControl: i,
  notificationControl: r,
  activityGroupControl: s,
  activityStepGap: o,
  onBeforeDisclosureChange: a,
  measurementOwner: c,
  enter: l = !1,
  onEntered: u,
  pendingApprovalQueuedBehind: h,
  openExternalFileProtection: p,
  turnFeedbackDeps: g,
  turnFeedbackResolution: f,
  trackTurnFeedbackImpression: v = !1,
  responseComparison: b,
  resolveLocalImage: y,
  watchLocalImage: w,
  uiContextMenuServices: E,
  linkContextMenus: x
}) {
  const A = Aaa(null),
    M = e.kind === "assistantMarkdown" ? e.entry.markdown : void 0,
    D = Aaa(M);
  xaa(() => {
    D.current = M;
  });
  const L = WYy((ce, le) => {
      E && (ce.preventDefault(), ce.stopPropagation(), E.openMenu({
        point: {
          x: ce.clientX,
          y: ce.clientY
        },
        ariaLabel: "Table actions",
        sections: iQy({
          table: le,
          targetWindow: E.targetWindow,
          copyMessageText: D.current,
          clipboardService: E.clipboardService,
          analyticsService: E.analyticsService,
          notificationService: E.notificationService
        })
      }));
    }, [E]),
    O = GYy(() => E ? {
      ...t,
      ...x,
      onTableContextMenu: L
    } : t, [t, L, x, E]),
    F = Aaa(c),
    H = c.kind;
  xaa(() => {
    F.current = c;
  }), xaa(() => {
    const ce = A.current;
    if (ce !== null) switch (H) {
      case "outer-observer":
        return;
      case "measurement-ref":
        {
          const le = F.current;
          return le.kind !== "measurement-ref" ? void 0 : (le.measurementRef(ce), () => le.measurementRef(null));
        }
      default:
        {
          const le = H;
          throw new Error(`Unhandled measurement owner: ${le}`);
        }
    }
  }, [H, e.rowId]);
  let B = b !== void 0 && e.kind === "assistantMarkdown" ? rce(AXy, {
    ...b,
    row: e
  }) : rce(_St, {
    activityGroupControl: s,
    activityStepGap: o,
    notificationControl: r,
    row: e,
    workGroupControl: i
  });
  if (h !== void 0 && e.kind === "activity") {
    const {
      cardRow: ce,
      reason: le,
      hideReasonWhenAllowlistMode: ue,
      reasonTrailing: de
    } = dQy(e, p);
    B = rce(Hnv, {
      contentKey: e.entry.id,
      queuedBehind: h,
      reason: le,
      hideReasonWhenAllowlistMode: ue,
      reasonTrailing: de,
      children: rce(_St, {
        activityGroupControl: s,
        activityStepGap: o,
        notificationControl: r,
        row: ce,
        workGroupControl: i
      })
    });
  }
  const G = n ? rce($Yf, {
      value: n,
      children: B
    }) : B,
    q = (e.kind === "turnActions" || e.kind === "assistantMarkdown" && e.messageActions !== void 0) && g !== void 0 ? rce(IXy, {
      deps: g,
      resolution: f,
      trackImpression: v,
      children: G
    }) : G,
    z = rce(CXy, {
      children: q
    }),
    Y = y !== void 0 && e.kind === "assistantMarkdown" ? rce(yVn.Provider, {
      value: y,
      children: rce(itm.Provider, {
        value: w ?? null,
        children: z
      })
    }) : z,
    Z = lQy(e),
    X = Z === void 0 ? void 0 : Z === "human" ? "human" : "ai",
    K = X !== void 0 ? e.sourceIds[0] : void 0,
    Q = e.kind === "activity" && e.entry.step.type === "tool-call" ? e.entry.step : void 0,
    te = e.kind === "toolPlaceholder" ? e.entry : void 0,
    ee = Q?.error === !0 || te?.hasError === !0,
    ne = uQy(Q, ee) ?? (te !== void 0 ? te.isStreaming === !0 ? "loading" : ee ? "error" : "completed" : void 0),
    oe = Q?.callId ?? te?.toolCallId;
  return rce("div", {
    "data-message-id": K,
    "data-message-kind": Z,
    "data-message-role": X,
    "data-react-transcript-row-key": e.rowId,
    "data-react-transcript-row-kind": e.kind,
    "data-tool-call-id": oe,
    "data-tool-has-error": ee ? "true" : void 0,
    "data-tool-status": ne,
    ref: A,
    style: h$o,
    children: rce(mau, {
      enter: l,
      onEntered: u,
      children: rce(LNs, {
        ...O,
        assistantMarkdownPlugins: cQy,
        onBeforeTranscriptDisclosureChange: a,
        children: rce(Utm.Provider, {
          value: t.videoAnnotations,
          children: Y
        })
      })
    })
  });
}
I();
import { createContext as pQy, useContext as mQy } from "./react-runtime/react/esm-index-production.js";
import { jsx as gQy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Inm = pQy(void 0);
function fQy({
  children: e,
  value: t
}) {
  return gQy(Inm.Provider, {
    value: t,
    children: e
  });
}
function vQy() {
  return mQy(Inm);
}
I(), spr();
import { useCallback as zaa, useMemo as _Qy } from "./react-runtime/react/esm-index-production.js";
G7n(), I(), Il(), A_(), ii(), hi(), Qt(), eo(), gH(), Urt(), q1t();
function bQy(e, t, n) {
  return xnm({
    kind: "url",
    href: e,
    open: n?.open
  }, t, n?.linkText);
}
function yQy(e, t, n) {
  const i = xnm(t, {
    ...n,
    hostAgentId: n.agentReference?.header.id
  });
  return i.length === 0 ? !1 : (e.preventDefault(), e.stopPropagation(), n.openMenu({
    point: {
      x: e.clientX,
      y: e.clientY
    },
    ariaLabel: "Link actions",
    sections: i
  }), !0);
}
function xnm(e, t, n) {
  const i = ({
      id: a,
      label: c,
      run: l
    }) => ({
      id: a,
      label: c,
      onSelect: () => {
        t.targetWindow.getSelection()?.removeAllRanges(), t.onHide?.(), l();
      }
    }),
    r = (a, c) => {
      const l = fMo(a);
      if (l !== void 0) return s(l, c);
      const u = [i({
          id: "copyLink",
          label: "Copy Link",
          run: () => eQy(a, t)
        })],
        h = i({
          id: "openInSystemBrowser",
          label: "Open in External Browser",
          run: () => QZy(a, t)
        }),
        p = () => c !== void 0 ? c() : void BZ(t.openerService, a),
        g = SQy(a);
      return g !== void 0 ? {
        open: [i({
          id: "openProjectLink",
          label: g,
          run: p
        })],
        copy: u
      } : fTe(a) !== void 0 ? {
        open: [i({
          id: "openPullRequest",
          label: "Open Pull Request",
          run: p
        }), h],
        copy: u
      } : gzi(a) !== void 0 ? {
        open: [i({
          id: "openCanvas",
          label: "Open Canvas",
          run: p
        }), h],
        copy: u
      } : i9e(a, ft.http, ft.https) ? {
        open: [i({
          id: Xkr,
          label: jaa,
          run: () => JZy(a, t)
        }), h],
        copy: u
      } : {
        open: [h],
        copy: u
      };
    },
    s = (a, c) => ({
      open: [i({
        id: "openAgent",
        label: "Open Agent",
        run: () => {
          if (c !== void 0) {
            c();
            return;
          }
          t.openerService.open(j1t(a), {
            fromUserGesture: !0
          });
        }
      })],
      copy: [i({
        id: "copyLink",
        label: "Copy Link",
        run: () => Zkr(a2h(a, t.websiteUrl), t)
      })]
    }),
    o = (a, c) => CAt({
      addToChat: a === void 0 || !t.isGlass ? void 0 : i({
        id: "addToChat",
        label: Cen(),
        run: () => {
          mat(a, t.instantiationService).catch(Vr);
        }
      }),
      ...c
    });
  switch (e.kind) {
    case "url":
      return o(OZy(e.href, {
        hostAgentId: t.hostAgentId,
        linkText: n
      }), r(e.href, e.open));
    case "agent":
      return o({
        kind: "agent",
        agentId: e.agentId,
        linkText: e.name
      }, s(Anm(e.agentId), e.open));
    case "terminal":
      {
        const a = t.instantiationService.invokeFunction(c => c.get(Brt)).getTerminalInstance(e.sessionId);
        return a === void 0 ? [] : o({
          kind: "terminal",
          resource: a.resource,
          title: a.title
        }, {
          open: e.open === void 0 ? [] : [i({
            id: "openTerminal",
            label: "Open Terminal",
            run: e.open
          })]
        });
      }
    case "mention":
      {
        const {
            attrs: a,
            open: c
          } = e,
          l = kQy(a);
        if (l !== void 0) return o({
          kind: "agent",
          agentId: l,
          linkText: a.label
        }, s(Anm(l), c));
        const u = CQy(a),
          h = wQy(a);
        let p = {};
        if (h !== void 0) p = r(h, c);else if (a.payload?.case === "canvasSelection" && c !== void 0) p = {
          open: [i({
            id: "openCanvas",
            label: "Open Canvas",
            run: c
          })]
        };else if (a.payload?.case === "cursorRule" && c !== void 0) p = {
          open: [i({
            id: "openRule",
            label: "Open Rule",
            run: c
          })]
        };else if (a.payload?.case === "folderSelection") {
          const {
            relativePath: g
          } = a.payload;
          p = {
            copy: [i({
              id: "copyPath",
              label: "Copy Path",
              run: () => Zkr(g, t)
            })]
          };
        }
        return o(u === void 0 ? void 0 : {
          kind: "mention",
          mention: u
        }, p);
      }
    default:
      {
        const a = e;
        throw new Error(`Unhandled link target: ${JSON.stringify(a)}`);
      }
  }
}
function SQy(e) {
  if (!e.trim().startsWith(`${ft.cursorAgent}:`)) return;
  const t = V1t(Ae.parse(e.trim()));
  if (!(t.kind !== "agent-link" || t.target.kind !== "project")) {
    if (t.target.taskId !== void 0) return "Open Task";
    switch (t.target.section) {
      case "notes":
        return "Open Notes";
      case "context":
        return "Open Context";
      default:
        {
          const n = t.target.section;
          throw new Error(`Unhandled Project link section: ${n}`);
        }
    }
  }
}
function Anm(e) {
  return Im(e) ? {
    kind: "cloud",
    id: e
  } : {
    kind: "local",
    id: e
  };
}
function kQy(e) {
  return e.mentionTypeRaw === "subagent" ? e.uuid : void 0;
}
function wQy(e) {
  switch (e.payload?.case) {
    case "browserSelection":
      return e.payload.url;
    case "docSelection":
      return e.payload.url;
    default:
      return e.mentionTypeRaw === "reference" && e.rawText !== void 0 && i9e(e.rawText, ft.http, ft.https) ? e.rawText : void 0;
  }
}
function CQy(e) {
  if (e.label === void 0) return;
  const t = zn();
  return {
    id: t,
    uuid: t,
    label: e.label,
    rawText: e.rawText,
    plainText: e.plainText,
    secondaryText: e.secondaryText,
    mentionType: e.mentionType ?? null,
    mentionTypeRaw: e.mentionTypeRaw,
    chipIcon: e.chipIcon,
    payload: e.payload
  };
}