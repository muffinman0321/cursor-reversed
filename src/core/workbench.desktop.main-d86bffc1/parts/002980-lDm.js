function lDm(e) {
  const t = /^version:[ \t]*2[ \t]*(?:#.*)?$/m.test(e);
  if (new TextEncoder().encode(e).byteLength > ASu) return t ? {
    kind: "invalid",
    diagnostics: [oie("Project database source exceeds the 256 KiB limit", [], "error", "source-too-large")]
  } : {
    kind: "unhandled"
  };
  const n = F1a(e);
  if (n.kind === "invalid") return t ? n : {
    kind: "unhandled"
  };
  if (!$1a(n.value) || n.value.version !== 2) return {
    kind: "unhandled"
  };
  const i = Qpk.safeParse(n.value);
  return i.success ? Jpk(i.data.source.directory) ? {
    kind: "valid",
    document: i.data
  } : {
    kind: "invalid",
    diagnostics: [oie("source.directory must be a workspace-relative path without empty, dot, or traversal segments", ["source", "directory"])]
  } : {
    kind: "invalid",
    diagnostics: i.error.issues.map(r => oie(r.message, r.path.map(s => typeof s == "symbol" ? String(s) : s)))
  };
}
function emk(e) {
  if (new TextEncoder().encode(e.source).byteLength > cDm) return {
    kind: "invalid",
    diagnostic: Act(e, "file exceeds the 64 KiB limit")
  };
  const t = e.source.replace(/^\uFEFF/, "").split(/\r?\n/),
    n = t.findIndex((h, p) => p > 0 && h.trim() === "---");
  if (t[0]?.trim() !== "---" || n < 0) {
    const h = t[0]?.trim() === "---" ? "frontmatter is missing its closing --- delimiter" : "file must start with --- frontmatter";
    return {
      kind: "invalid",
      diagnostic: Act(e, h)
    };
  }
  const i = t.slice(n + 1).join(`
`).trim();
  if (i.length > K5.taskBodyCharacters) return {
    kind: "invalid",
    diagnostic: Act(e, `body exceeds ${K5.taskBodyCharacters} characters`)
  };
  const r = F1a(t.slice(1, n).join(`
`));
  if (r.kind === "invalid") return {
    kind: "invalid",
    diagnostic: Act(e, r.diagnostics[0]?.message ?? "frontmatter could not be parsed")
  };
  if (!$1a(r.value)) return {
    kind: "invalid",
    diagnostic: Act(e, "frontmatter must be a mapping")
  };
  const s = Object.create(null),
    o = Object.create(null);
  for (const [h, p] of Object.entries(r.value)) {
    const g = Xpk.get(h.toLowerCase());
    if (g !== void 0 && !U1a.has(h)) return {
      kind: "invalid",
      diagnostic: Act(e, `frontmatter key "${h}" must be spelled "${g}"`)
    };
    (U1a.has(h) ? s : o)[h] = p;
  }
  const a = Kpk.safeParse(s),
    c = Ypk.safeParse(o),
    l = [...(a.success ? [] : a.error.issues), ...(c.success ? [] : c.error.issues)];
  if (!a.success || !c.success) {
    const h = l.slice(0, 3).map(p => `${p.path.join(".") || "frontmatter"}: ${p.message}`).join("; ");
    return {
      kind: "invalid",
      diagnostic: Act(e, h)
    };
  }
  const u = a.data;
  return {
    kind: "valid",
    task: {
      file: e,
      order: u.order,
      card: {
        id: u.id,
        title: u.title,
        ...(u.subtitle === void 0 ? {} : {
          subtitle: u.subtitle
        }),
        ...(i.length === 0 ? {} : {
          body: i
        }),
        properties: {
          status: u.status,
          ...c.data
        }
      }
    }
  };
}
function nZn(e) {
  const t = e.replace(/[._-]+/g, " ");
  return `${t.slice(0, 1).toUpperCase()}${t.slice(1)}`;
}
function uDm(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n += 1) t = Math.imul(t, 33) ^ e.charCodeAt(n);
  return (t >>> 0).toString(36);
}
function tmk(e, t) {
  const n = `${uDm(t)}${uDm(`directory:${t}`)}`;
  return `${`directory-${e.replace(/[^A-Za-z0-9._-]+/g, "-")}`.slice(0, 127 - n.length)}-${n}`;
}
function nmk(e) {
  switch (typeof e) {
    case "string":
      return "text";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    case "object":
      return "multiSelect";
    default:
      return e;
  }
}
function dDm(e) {
  return [...new Set(e)];
}
function imk(e) {
  return e === "done" ? "green" : e === "active" || e === "doing" ? "blue" : e === "blocked" ? "red" : "default";
}
var rmk = new Set(f4s);
function smk(e, t, n) {
  const i = {
    id: e,
    label: nZn(e),
    tone: imk(e)
  };
  if (t === void 0) return i;
  if (!$1a(t)) return n.push(oie(`Status "${e}" must be a mapping; inferred defaults were used`, ["statuses", e], "warning")), i;
  const r = Object.keys(t).filter(c => c !== "label" && c !== "tone" && c !== "icon");
  r.length > 0 && n.push(oie(`Status "${e}" has unsupported fields: ${r.join(", ")}`, ["statuses", e], "warning"));
  const s = typeof t.label == "string" && t.label.trim().length > 0 && t.label.length <= K5.optionLabelCharacters ? t.label : void 0;
  t.label !== void 0 && s === void 0 && n.push(oie(`Status "${e}" label must be a non-empty string of at most ${K5.optionLabelCharacters} characters; the inferred label was used`, ["statuses", e, "label"], "warning"));
  const o = typeof t.tone == "string" && rmk.has(t.tone) ? t.tone : void 0;
  t.tone !== void 0 && o === void 0 && n.push(oie(`Status "${e}" tone is invalid; the inferred tone was used`, ["statuses", e, "tone"], "warning"));
  const a = typeof t.icon == "string" && M6e(t.icon) ? t.icon : void 0;
  return t.icon !== void 0 && a === void 0 && n.push(oie(`Status "${e}" icon is invalid; no icon was used`, ["statuses", e, "icon"], "warning")), {
    id: e,
    label: s ?? i.label,
    tone: o ?? i.tone,
    ...(a === void 0 ? {} : {
      icon: a
    })
  };
}
function omk(e, t) {
  return dDm([...(e.view.statusStages ?? []), ...(e.view.groupBy === "status" ? e.view.groupOrder ?? [] : []), ...t.map(n => String(n.card.properties.status))]);
}
function amk(e, t, n) {
  for (const i of Object.keys(e.statuses ?? {})) _xe.safeParse(i).success ? t.has(i) || n.push(oie(`Status declaration "${i}" was ignored because no task or view stage uses that status`, ["statuses", i], "warning")) : n.push(oie(`Status declaration "${i}" was ignored because it is not a stable ID`, ["statuses", i], "warning"));
}
function cmk(e, t, n) {
  const i = omk(e, t);
  amk(e, new Set(i), n);
  const r = [{
    id: "status",
    name: "Status",
    type: "select",
    options: i.slice(0, K5.optionsPerProperty).map(a => smk(a, e.statuses?.[a], n))
  }];
  i.length > K5.optionsPerProperty && n.push(oie(`Only the first ${K5.optionsPerProperty} status values were declared`, ["statuses"], "warning"));
  const s = new Map();
  for (const a of t) for (const [c, l] of Object.entries(a.card.properties)) {
    if (c === "status") continue;
    const u = s.get(c) ?? new Set();
    u.add(nmk(l)), s.set(c, u);
  }
  const o = new Set(["status"]);
  for (const a of [...s.keys()].sort()) {
    if (r.length >= K5.properties) {
      n.push(oie("Additional task properties were omitted", [], "warning"));
      break;
    }
    const c = s.get(a);
    if (c?.size !== 1) {
      n.push(oie(`Property "${a}" has inconsistent value types and was omitted`, ["properties", a], "warning"));
      continue;
    }
    const l = c.values().next().value;
    if (l !== void 0) if (o.add(a), l === "multiSelect") {
      const u = dDm(t.flatMap(h => {
        const p = h.card.properties[a];
        return Array.isArray(p) ? [...p] : [];
      })).slice(0, K5.optionsPerProperty);
      r.push({
        id: a,
        name: nZn(a),
        type: l,
        options: u.map(h => ({
          id: h,
          label: nZn(h)
        }))
      });
    } else r.push({
      id: a,
      name: nZn(a),
      type: l
    });
  }
  return {
    definitions: r,
    retainedIds: o
  };
}
function lmk(e) {
  return typeof e == "object" ? [...e] : e;
}
function umk(e, t, n) {
  const i = lDm(e);
  if (i.kind !== "valid") return i.kind === "invalid" ? i : {
    kind: "invalid",
    diagnostics: [oie("Expected a cursor-project version 2 source", ["version"])]
  };
  const r = [],
    s = [],
    o = new Set();
  for (const g of t) {
    const f = emk(g);
    f.kind === "invalid" ? r.push(f.diagnostic) : o.has(f.task.card.id) ? r.push(Act(g, `duplicate task ID "${f.task.card.id}" was ignored`)) : (o.add(f.task.card.id), s.push(f.task));
  }
  s.sort((g, f) => (g.order ?? Number.POSITIVE_INFINITY) - (f.order ?? Number.POSITIVE_INFINITY) || g.file.path.localeCompare(f.file.path));
  const {
      definitions: a,
      retainedIds: c
    } = cmk(i.document, s, r),
    l = i.document.view,
    u = i.document.source.directory,
    h = {
      version: 1,
      id: tmk(u, n),
      title: nZn(u.split("/").at(-1) ?? "Tasks"),
      properties: a,
      view: {
        default: l.default,
        groupBy: l.groupBy,
        ...(l.groupOrder === void 0 ? {} : {
          groupOrder: l.groupOrder
        }),
        ...(l.order === void 0 ? {} : {
          order: l.order
        }),
        ...(l.filter === void 0 ? {} : {
          filter: l.filter
        })
      },
      dependency: {
        completionProperty: "status",
        completionValues: [],
        missing: "ignored"
      },
      tasks: s.map(g => ({
        id: g.card.id,
        title: g.card.title,
        ...(g.card.subtitle === void 0 ? {} : {
          subtitle: g.card.subtitle
        }),
        ...(g.card.body === void 0 ? {} : {
          body: g.card.body
        }),
        properties: Object.fromEntries(Object.entries(g.card.properties).filter(([f]) => c.has(f)).map(([f, v]) => [f, lmk(v)]))
      }))
    },
    p = Rhk(h);
  return {
    kind: "loaded",
    board: p.board,
    diagnostics: [...r, ...p.diagnostics]
  };
}
var dmk = 8;
function iZn(e, t = [], n = "error") {
  return {
    code: "source-unavailable",
    message: e,
    path: t,
    severity: n
  };
}
function trn(e, t = []) {
  return {
    kind: "invalid",
    diagnostics: [iZn(e, t)]
  };
}
function hmk({
  documentResource: e,
  workspaceContextService: t
}) {
  const n = t.getWorkspaceFolder(e);
  if (n !== null) return n.uri;
  const i = t.getWorkspace().folders;
  return i.length === 1 ? i[0]?.uri : void 0;
}
async function pmk({
  document: e,
  documentResource: t,
  services: n,
  source: i
}) {
  const r = hmk({
    documentResource: t,
    workspaceContextService: n.workspaceContextService
  });
  if (r === void 0) return trn("Directory-backed boards require an owning workspace folder or exactly one open workspace folder");
  const s = n.uriIdentityService.extUri.resolvePath(r, e.source.directory);
  if (!n.uriIdentityService.extUri.isEqualOrParent(s, r)) return trn("Task directory resolves outside the workspace folder", ["source", "directory"]);
  try {
    const [a, c] = await Promise.all([n.fileService.realpath(r), n.fileService.realpath(s)]);
    if (!n.uriIdentityService.extUri.isEqualOrParent(c, a)) return trn("Task directory resolves outside the workspace folder", ["source", "directory"]);
    const u = await n.fileService.resolve(c);
    if (!u.isDirectory) return trn("Task source is not a directory", ["source", "directory"]);
    const h = [],
      p = await n.cursorIgnoreService.filterCursorIgnoredFiles((u.children ?? []).filter(w => w.name.toLowerCase().endsWith(".md")).sort((w, E) => w.name.localeCompare(E.name)), w => w.resource, "project_database");
    if (p === void 0) return trn(".cursorignore rules have not loaded, so task files could not be checked");
    const g = p.slice(0, K5.tasks);
    p.length > K5.tasks && h.push(iZn(`Only the first ${K5.tasks} task files were loaded`, [], "warning"));
    const f = new pA(dmk);
    let v;
    try {
      v = await Promise.all(g.map(w => f.queue(async () => {
        if (!w.isFile || w.isSymbolicLink) {
          h.push(iZn(`${w.name}: task entry is not a regular file`, [w.name], "warning"));
          return;
        }
        try {
          const E = await n.fileService.realpath(w.resource);
          if (!n.uriIdentityService.extUri.isEqualOrParent(E, c)) {
            h.push(iZn(`${w.name}: task file resolves outside its directory`, [w.name], "warning"));
            return;
          }
          const x = await n.fileService.readFile(E, {
            limits: {
              size: cDm
            }
          });
          return {
            path: `${e.source.directory}/${w.name}`,
            source: x.value.toString()
          };
        } catch {
          h.push(iZn(`${w.name}: task file could not be read`, [w.name], "warning"));
          return;
        }
      })));
    } finally {
      f.dispose();
    }
    const b = umk(i, v.filter(w => w !== void 0), c.toString());
    return b.kind === "invalid" ? {
      kind: "invalid",
      diagnostics: [...h, ...b.diagnostics]
    } : {
      kind: "loaded",
      board: b.board,
      diagnostics: [...h, ...b.diagnostics]
    };
  } catch {
    return trn(`Task directory "${e.source.directory}" could not be read`, ["source", "directory"]);
  }
}
function mmk({
  documentResource: e,
  services: t
}) {
  return {
    prepare: n => {
      const i = lDm(n);
      if (i.kind !== "unhandled") return i.kind === "invalid" ? () => Promise.resolve(i) : () => pmk({
        document: i.document,
        documentResource: e,
        services: t,
        source: n
      });
    }
  };
}
import { jsx as rZn, Fragment as gmk, jsxs as fmk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vmk({
  input: e,
  fileService: t,
  modelService: n,
  languageService: i,
  openerService: r,
  workspaceContextService: s,
  editorService: o,
  clipboardService: a,
  experimentService: c,
  pathService: l,
  loadProjectDatabase: u,
  fileIconVariant: h,
  onReloadReady: p,
  onContentReady: g,
  onEditorReady: f,
  onEditableTextSelectionFocusChange: v,
  subscribeMonacoModelChanges: b = !1,
  enableFrontmatterUi: y = !1,
  onInitialRenderComplete: w,
  getLinkContextMenuState: E,
  richLinkPresentationProvider: x,
  onAskAgent: A,
  onAskSideChat: M,
  askSideChatAvailable: D,
  askAgentShortcut: L,
  askSideChatShortcut: O,
  rootWorkspaceServices: F
}) {
  const H = vMm(() => new Gpk(y), [y]),
    B = Duk(H.subscribe, H.getSnapshot),
    [G, j] = _Mm(null),
    [q, z] = _Mm(!1),
    Y = cIr({
      isWriting: !1,
      awaitingSaveAck: !1
    }),
    Z = cIr(null),
    X = cIr(B.fullContent),
    K = cIr(0);
  Kin(() => {
    X.current = B.fullContent;
  }, [B.fullContent]);
  const Q = KXn(async () => {
    const Ce = n.getModel(e.resource)?.getValue();
    return Ce !== void 0 ? Ce : (await t.readFile(e.resource)).value.toString();
  }, [t, n, e.resource]);
  Kin(() => {
    let me = !1;
    return (async () => {
      try {
        const Ce = await Q();
        me || (H.load(Ce), z(!0));
      } catch (Ce) {
        me || (console.error("[MarkdownEditor] Error reading markdown:", Ce), z(!0));
      }
    })(), () => {
      me = !0;
    };
  }, [H, Q]), Kin(() => {
    q && g && requestAnimationFrame(() => g());
  }, [q, g]);
  const te = e.isReadonly(),
    ee = KXn(me => {
      te || e.setContent(H.setBody(me));
    }, [H, e, te]),
    ne = KXn(me => {
      te || !B.hasFrontmatter || e.setContent(H.setFrontmatter(me));
    }, [H, B.hasFrontmatter, e, te]);
  Kin(() => {
    if (e.isDisposed()) return;
    const me = e.onWillSave(() => {
        Z.current?.flushPendingMarkdownChange(), e.isDirty() && (Y.current.isWriting = !0, Y.current.awaitingSaveAck = !0);
      }),
      Ce = e.onDidSave(() => {
        Y.current.isWriting = !1;
      });
    return () => {
      me.dispose(), Ce.dispose();
    };
  }, [e]);
  const oe = KXn(me => {
      Z.current = me, f?.(me);
    }, [f]),
    {
      menu: ce,
      openMenu: le,
      closeMenu: ue
    } = SYp(),
    de = vMm(() => E ? me => {
      const Ce = ++K.current;
      ue(), (async () => {
        try {
          const ye = await E(me);
          Ce === K.current && le(ye);
        } catch (ye) {
          Vr(ye);
        }
      })();
    } : void 0, [E, le, ue]),
    pe = KXn(async () => {
      if (!Y.current.isWriting) {
        if (Y.current.awaitingSaveAck) {
          Y.current.awaitingSaveAck = !1;
          return;
        }
        try {
          const me = await Q();
          if (me === X.current) return;
          const Ce = H.load(me);
          j(Ce.body), setTimeout(() => j(null), 100);
        } catch (me) {
          console.error("[MarkdownEditor] Error checking file for reload:", me);
        }
      }
    }, [H, Q]);
  if (Kin(() => {
    p(pe);
  }, [p, pe]), Kin(() => {
    if (!b) return;
    const me = n.getModel(e.resource);
    if (!me) return;
    const Ce = me.onDidChangeContent(() => {
      Y.current.isWriting || pe();
    });
    return () => {
      Ce.dispose();
    };
  }, [n, e.resource, pe, b]), !q) return rZn("div", {
    className: "markdown-editor-react__loading",
    children: rZn(xx, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    })
  });
  const fe = fmk(gmk, {
    children: [rZn($pk, {
      askAgentShortcut: L,
      askSideChatAvailable: D,
      askSideChatShortcut: O,
      clipboardService: a,
      editorService: o,
      enableFrontmatterUi: y && B.hasFrontmatter,
      experimentService: c,
      externalContent: G,
      fileIconVariant: h,
      fileService: t,
      frontmatter: B.frontmatter,
      frontmatterDuplicateKeys: B.duplicateKeys,
      initialMarkdown: B.body,
      languageService: i,
      loadProjectDatabase: u,
      modelService: n,
      onAskAgent: A,
      onAskSideChat: M,
      onEditableTextSelectionFocusChange: v,
      onEditorReady: oe,
      onFrontmatterChange: te ? void 0 : ne,
      onInitialRenderComplete: w,
      onLinkContextMenu: de,
      onMarkdownChange: ee,
      openerService: r,
      pathService: l,
      readOnly: te,
      resource: e.resource,
      richLinkPresentationProvider: x,
      workspaceContextService: s
    }), ce]
  });
  return F ? rZn(KUn, {
    services: F,
    children: rZn(O5o, {
      children: fe
    })
  }) : fe;
}
function TIr(e) {
  return e.querySelector(".ui-scroll-area__viewport");
}
function hDm(e) {
  return e.querySelector(".ProseMirror");
}
function _mk(e, t) {
  const n = hDm(t);
  if (!n || e.scrollTop === 0) return;
  const i = e.getBoundingClientRect().top,
    r = n.children;
  let s = 0,
    o = r.length;
  for (; s < o;) {
    const a = s + o >>> 1;
    r[a].getBoundingClientRect().bottom > i ? o = a : s = a + 1;
  }
  if (!(s >= r.length)) return {
    blockIndex: s,
    offsetPx: i - r[s].getBoundingClientRect().top
  };
}
function pDm(e, t, n) {
  const r = hDm(t)?.children[n.blockIndex];
  if (r) return r.getBoundingClientRect().top - e.getBoundingClientRect().top + n.offsetPx;
}
var bmk = 1,
  ymk = 4,
  Smk = 24,
  kmk = (e, t, n, i) => {
    const r = i?.subscribeMonacoModelChanges === !0,
      s = i?.enableFrontmatterUi === !0,
      o = [];
    let a = !1,
      c = null,
      l = !1,
      u = !1,
      h,
      p;
    const g = () => {
        p?.interaction.dispose(), p = void 0;
      },
      f = t.invokeFunction(de => de.get(Mi)),
      v = t.invokeFunction(de => de.get(yc)),
      b = t.invokeFunction(de => de.get(gc)),
      y = t.invokeFunction(de => de.get(zs)),
      w = t.invokeFunction(de => de.get(ei)),
      E = t.invokeFunction(de => de.get(xa)),
      x = t.invokeFunction(de => de.get(iP)),
      A = t.invokeFunction(de => de.get(hn)),
      M = t.invokeFunction(de => de.get(Fu)),
      D = t.invokeFunction(de => de.get(zr)),
      L = t.invokeFunction(de => de.get(ql)),
      O = t.invokeFunction(de => de.get(Wn)),
      F = t.invokeFunction(de => de.get(Yo)),
      H = t.invokeFunction(de => de.get(pi)),
      B = t.invokeFunction(de => de.get(Mc)),
      G = t.invokeFunction(de => de.get(D1)),
      j = t.invokeFunction(de => de.get(nr)).isGlass === !0,
      q = mmk({
        documentResource: n.resource,
        services: {
          cursorIgnoreService: x,
          fileService: f,
          uriIdentityService: E,
          workspaceContextService: w
        }
      }),
      Y = i?.linkContextMenu === !0 ? de => {
        const pe = Vpk(de.href, ye => gTe(ye) !== void 0),
          fe = (ye, ke = !1) => {
            const Re = j && t.invokeFunction(Ke => Ksk(Ke, {
                href: de.href
              })),
              Ne = qpk({
                href: de.href,
                kind: ye,
                services: {
                  analyticsService: F,
                  clipboardService: M,
                  commandService: O,
                  openerService: y
                },
                includeBrowserActionsForResources: ke,
                opensInGlassPrPanel: Re,
                websiteUrl: G.getWebsiteUrl()
              });
            return {
              point: de.anchor,
              ariaLabel: "Link actions",
              sections: [{
                id: "link",
                items: Ne.map(Ke => ({
                  id: Ke.id,
                  label: Ke.label,
                  onSelect: () => {
                    Ke.run();
                  }
                }))
              }]
            };
          };
        if (pe !== "file") return fe(pe);
        let me;
        const Ce = () => (me ??= nhm(de.href, n.resource, {
          fileService: f,
          pathService: L,
          workspaceContextService: w
        }).then(ye => ye?.uri), me);
        return {
          point: de.anchor,
          ariaLabel: "File actions",
          sections: mnm({
            pathOrUri: de.href,
            resolveUri: Ce,
            services: {
              analyticsService: F,
              clipboardService: M,
              commandService: O,
              dialogService: B,
              notificationService: H,
              openerService: y
            }
          })
        };
      } : void 0,
      Z = de => {
        o.length = 0, o.push(de);
      },
      X = de => {
        c = de, i?.onEditorReady?.(de);
      },
      K = () => {
        c?.flushPendingMarkdownChange();
      },
      Q = (de, pe) => {
        const fe = pe.anchor && pDm(de, e, pe.anchor);
        fe === void 0 ? de.scrollTop = pe.scrollTop : de.scrollTop += fe, de.scrollLeft = pe.scrollLeft;
      },
      te = de => {
        de && c && c.setCursorPosition(de.from, de.to);
      },
      ee = de => {
        const pe = TIr(e);
        pe && Q(pe, de), te(de.cursor);
      },
      ne = () => {
        const de = h;
        h = void 0, de?.resolve();
      },
      oe = (de, pe, fe) => {
        const me = h,
          Ce = me?.state.anchor,
          ye = TIr(e);
        if (u || !me || !Ce || !ye) {
          ne();
          return;
        }
        const ke = pDm(ye, e, Ce);
        if (ke === void 0) {
          if (l) {
            ye.scrollTop = me.state.scrollTop, ne();
            return;
          }
          if (fe !== void 0 && ye.scrollTop !== fe) {
            ne();
            return;
          }
          requestAnimationFrame(() => oe(0, 0, ye.scrollTop));
          return;
        }
        let Re = pe + 1;
        Math.abs(ke) > bmk && (ye.scrollTop += ke, Re = 0);
        const Ne = l ? de + 1 : 0;
        if (Re >= ymk || Ne >= Smk) {
          ne();
          return;
        }
        requestAnimationFrame(() => oe(Ne, Re, ye.scrollTop));
      },
      ce = () => {
        a = !0;
        const de = h;
        if (!de) return;
        const pe = TIr(e);
        if (pe && Q(pe, de.state), l) te(de.state.cursor);else if (de.state.cursor) {
          const fe = new We();
          fe.add(Yt(e, "pointerdown", g, !0)), fe.add(Yt(e, "keydown", g, !0)), p = {
            cursor: de.state.cursor,
            interaction: fe
          };
        }
        if (de.state.anchor === void 0) {
          ne();
          return;
        }
        requestAnimationFrame(() => oe(0, 0, void 0));
      },
      le = () => {
        l = !0;
        const de = p?.cursor;
        g(), te(de);
      },
      ue = dZt(vmk, {
        input: n,
        fileService: f,
        modelService: v,
        languageService: b,
        openerService: y,
        workspaceContextService: w,
        editorService: A,
        clipboardService: M,
        experimentService: D,
        pathService: L,
        loadProjectDatabase: q,
        fileIconVariant: i?.fileIconVariant,
        onReloadReady: Z,
        onContentReady: ce,
        onEditorReady: X,
        onEditableTextSelectionFocusChange: i?.onEditableTextSelectionFocusChange,
        onAskAgent: i?.onAskAgent,
        onAskSideChat: i?.onAskSideChat,
        askSideChatAvailable: i?.askSideChatAvailable,
        askAgentShortcut: i?.askAgentShortcut,
        askSideChatShortcut: i?.askSideChatShortcut,
        subscribeMonacoModelChanges: r,
        enableFrontmatterUi: s,
        onInitialRenderComplete: le,
        getLinkContextMenuState: Y,
        richLinkPresentationProvider: i?.richLinkPresentationProvider,
        rootWorkspaceServices: i?.rootWorkspaceServices
      }, e);
    return {
      ...ue,
      dispose: () => {
        u = !0, ne(), g(), ue.dispose();
      },
      focus: () => {
        c?.focus();
      },
      selectAll: () => {
        c?.editor?.chain().focus().selectAll().run();
      },
      flushPendingContent: K,
      reload: async () => {
        for (const de of o) await de();
      },
      getViewState: () => {
        const de = TIr(e);
        if (!de) return;
        const pe = {
            scrollTop: de.scrollTop,
            scrollLeft: de.scrollLeft,
            anchor: _mk(de, e)
          },
          fe = c?.getCursorPosition();
        return fe && (pe.cursor = fe), pe;
      },
      setViewState: de => a ? (ee(de), Promise.resolve()) : (ne(), new Promise(pe => {
        h = {
          state: de,
          resolve: pe
        };
      }))
    };
  };
dn(), I(), ni(), Hr(), dn(), $i(), HUn(), I(), we(), dn(), Wi(), nt(), Vn(), us(), L_(), AEt(), Nc(), Gc(), $i(), cEt(), Ycr(), I(), Wi(), Gl();
import { useCallback as H1a, useEffect as mDm, useState as wmk } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { useCallback as Cmk, useState as Tmk } from "./react-runtime/react/esm-index-production.js";
import { jsx as nrn, jsxs as Emk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Imk({
  content: e,
  className: t,
  initialTransform: n,
  onTransformChange: i,
  onViewSource: r
}) {
  const [s, o] = Tmk(),
    a = t ? `mermaid-file-preview ${t}` : "mermaid-file-preview",
    c = s?.content === e ? s.status : "pending",
    l = Cmk(u => {
      if (u.status === "loading") {
        o(h => h?.content === e && h.status === "ready" ? h : {
          content: e,
          status: "pending"
        });
        return;
      }
      if (u.status === "ready") {
        o({
          content: e,
          status: "ready"
        });
        return;
      }
      o({
        content: e,
        errorText: u.error,
        status: "error"
      });
    }, [e]);
  if (c === "error") {
    const u = s?.content === e && s.status === "error" ? s.errorText : void 0;
    return nrn("div", {
      className: a,
      children: nrn(t4, {
        body: u ?? "The Mermaid diagram could not render.",
        cta: r ? {
          label: "View Source",
          onClick: r
        } : void 0,
        title: "Unable to render"
      })
    });
  }
  return Emk("div", {
    className: a,
    children: [nrn("div", {
      className: "mermaid-file-preview__render-target",
      "data-state": c,
      children: nrn(xMs, {
        className: "mermaid-file-preview__viewport",
        initialTransform: n,
        isActive: c === "ready",
        onTransformChange: i,
        children: nrn(V2i, {
          content: e,
          isStreaming: !1,
          onRenderStateChange: l,
          showErrorDetails: !1
        })
      })
    }), c === "pending" ? nrn("div", {
      className: "mermaid-file-preview__loading",
      children: "Rendering Mermaid preview..."
    }) : null]
  });
}
cEt(), hZt();
import { jsx as xmk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Amk({
  input: e,
  fileService: t,
  initialViewState: n,
  modelService: i,
  onReloadReady: r,
  onViewStateChange: s,
  onViewSource: o
}) {
  const [a, c] = wmk(void 0),
    l = H1a(async () => {
      const p = i.getModel(e.resource);
      return p ? p.getValue() : (await t.readFile(e.resource)).value.toString();
    }, [t, e.resource, i]);
  mDm(() => {
    let p = !1;
    return (async () => {
      try {
        const g = await l();
        p || c(g);
      } catch {
        p || c("");
      }
    })(), () => {
      p = !0;
    };
  }, [l]);
  const u = H1a(async () => {
    try {
      c(await l());
    } catch {
      c("");
    }
  }, [l]);
  mDm(() => {
    r(u);
  }, [r, u]);
  const h = H1a(p => {
    s({
      transform: p
    });
  }, [s]);
  return a === void 0 ? null : xmk(Imk, {
    content: a,
    initialTransform: n?.transform,
    onTransformChange: h,
    onViewSource: o
  });
}
var Rmk = (e, t, n, i) => {
    const r = [];
    let s = i;
    const o = t.invokeFunction(g => g.get(Mi)),
      a = t.invokeFunction(g => g.get(yc)),
      c = t.invokeFunction(g => g.get(xrt));
    return {
      ...dZt(Amk, {
        input: n,
        fileService: o,
        initialViewState: i,
        modelService: a,
        onReloadReady: g => {
          r.length = 0, r.push(g);
        },
        onViewStateChange: g => {
          s = g;
        },
        onViewSource: () => {
          c.switchEditorMode(n.resource, Ez.RAW);
        }
      }, e),
      focus: () => {
        e.focus();
      },
      reload: async () => {
        for (const g of r) await g();
      },
      getViewState: () => s
    };
  },
  sje = class extends T2e {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(sje.ID, e, sje.VIEW_STATE_PREFERENCE_KEY, i, n, l, t, a, c), this.contextKeyService = r, this.fileService = s, this.markdownEditorModeService = o, this.fileWatcher = this._register(new on()), this.globalMarkdownEditorActiveContextKey = Rct.bindTo(this.contextKeyService);
    }
    get scopedContextKeyService() {
      return this._scopedContextKeyService;
    }
    computeEditorViewState(e) {
      return this.mermaidRendering?.getViewState?.();
    }
    tracksEditorViewState(e) {
      return e instanceof b2e;
    }
    tracksDisposedEditorViewState() {
      return !0;
    }
    toEditorViewStateResource(e) {
      return e.resource;
    }
    createEditor(e) {
      this._scopedContextKeyService = this._register(this.contextKeyService.createScoped(e)), this.mermaidEditorActiveContextKey = Rct.bindTo(this._scopedContextKeyService);
    }
    async setInput(e, t, n, i) {
      const r = this.loadEditorViewState(e, n);
      if (await super.setInput(e, t, n, i), this.markdownEditorModeService.getMode(e.resource) === Ez.RAW) {
        await this.editorService.replaceEditors([{
          editor: e,
          forceReplaceDirty: !0,
          replacement: {
            resource: e.resource,
            options: {
              ...t,
              override: yS.id
            }
          }
        }], this.group);
        return;
      }
      this.mermaidRendering?.dispose();
      const o = this.getContainer();
      o && (o.tabIndex = 0, o.setAttribute("role", "document"), o.style.outline = "none", this.mermaidRendering = Rmk(o, this.instantiationService, e, r), this.setupFileWatcher(e.resource), this.mermaidEditorActiveContextKey?.set(!0), this.globalMarkdownEditorActiveContextKey?.set(!0));
    }
    clearInput() {
      super.clearInput(), this.mermaidRendering?.dispose(), this.mermaidRendering = void 0, this.fileWatcher.clear(), this.mermaidEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1);
    }
    setupFileWatcher(e) {
      this.fileWatcher.value = this.fileService.onDidFilesChange(async t => {
        t.contains(e) && (await this.mermaidRendering?.reload?.());
      });
    }
    layout(e) {}
    focus() {
      super.focus(), this.getContainer()?.focus();
    }
    setEditorVisible(e) {
      super.setEditorVisible(e), this.mermaidEditorActiveContextKey?.set(e), this.globalMarkdownEditorActiveContextKey?.set(e);
    }
    dispose() {
      this.mermaidRendering?.dispose(), this.mermaidRendering = void 0, this.fileWatcher.clear(), this.mermaidEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1), super.dispose();
    }
  };
sje.ID = "mermaidEditor", sje.VIEW_STATE_PREFERENCE_KEY = "mermaidEditorViewState", sje = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Tn), C(5, Mi), C(6, xrt), C(7, hn), C(8, ys), C(9, Fv)], sje), Ycr(), ut(), Id(), cEt();
var Rct = new Mt("markdownEditorActive", !1),
  Mmk = "markdownEditor.toggleMode",
  W1a = "markdownEditor.editMarkdown";
function gDm(e) {
  const t = e.activeEditorPane;
  if (t instanceof oje) {
    const n = t.input;
    if (n instanceof G8) return n.resource;
  }
  if (t instanceof sje) {
    const n = t.input;
    if (n instanceof b2e) return n.resource;
  }
}
function Dmk() {
  Ye(class extends vt {
    constructor() {
      super({
        id: Mmk,
        title: De(7558, "Toggle Editor Mode"),
        category: De(7559, "Markdown Editor"),
        precondition: he.has(Rct.key),
        keybinding: {
          weight: 600,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyV
        },
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(hn),
        i = t.get(xrt),
        r = gDm(n);
      if (r) {
        const o = i.getMode(r) === Ez.RICH ? Ez.RAW : Ez.RICH;
        await i.switchEditorMode(r, o);
      }
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: W1a,
        title: De(7560, "Edit Markdown"),
        category: De(7561, "Markdown Editor"),
        precondition: he.has(Rct.key),
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(hn),
        i = t.get(xrt),
        r = gDm(n);
      r && (await i.switchEditorMode(r, Ez.RAW));
    }
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: W1a,
      title: k(7556, null)
    },
    group: "2_edit",
    order: 10,
    when: he.and(Rct, Ru.Extension.isEqualTo(".md"))
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: W1a,
      title: k(7557, null)
    },
    group: "2_edit",
    order: 11,
    when: he.and(Rct, he.or(Ru.Extension.isEqualTo(".mmd"), Ru.Extension.isEqualTo(".mermaid")))
  });
}
Wi(), cEt(), $i(), L_(), we();