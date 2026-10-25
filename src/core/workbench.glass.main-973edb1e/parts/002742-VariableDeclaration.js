var U2v,
  j2v = L({
    "markdownLinkContextMenu.js"() {
      "use strict";

      E(), Rt(), zo(), Yi(), R2(), bLn(), U2v = /^[a-zA-Z]:[\\/]/u;
    }
  });
function Fme(t, e = [], n = "error", i = "schema") {
  return {
    code: i,
    message: t,
    path: e,
    severity: n
  };
}
function QRt(t, e, n = []) {
  return Fme(`${t.path}: ${e}`, [t.path, ...n], "warning");
}
function hnc(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function pOw(t) {
  const e = t.split("/");
  return t.length > 0 && !t.startsWith("/") && !t.startsWith("\\") && !/^[A-Za-z]:/.test(t) && !t.includes("\\") && !t.includes("\0") && e.every(n => n.length > 0 && n !== "." && n !== "..");
}
function $2v(t) {
  const e = /^version:[ \t]*2[ \t]*(?:#.*)?$/m.test(t);
  if (new TextEncoder().encode(t).byteLength > RLa) return e ? {
    kind: "invalid",
    diagnostics: [Fme("Project database source exceeds the 256 KiB limit", [], "error", "source-too-large")]
  } : {
    kind: "unhandled"
  };
  const n = inc(t);
  if (n.kind === "invalid") return e ? n : {
    kind: "unhandled"
  };
  if (!hnc(n.value) || n.value.version !== 2) return {
    kind: "unhandled"
  };
  const i = Y2v.safeParse(n.value);
  return i.success ? pOw(i.data.source.directory) ? {
    kind: "valid",
    document: i.data
  } : {
    kind: "invalid",
    diagnostics: [Fme("source.directory must be a workspace-relative path without empty, dot, or traversal segments", ["source", "directory"])]
  } : {
    kind: "invalid",
    diagnostics: i.error.issues.map(r => Fme(r.message, r.path.map(s => typeof s == "symbol" ? String(s) : s)))
  };
}
function mOw(t) {
  if (new TextEncoder().encode(t.source).byteLength > pnc) return {
    kind: "invalid",
    diagnostic: QRt(t, "file exceeds the 64 KiB limit")
  };
  const e = t.source.replace(/^\uFEFF/, "").split(/\r?\n/),
    n = e.findIndex((d, h) => h > 0 && d.trim() === "---");
  if (e[0]?.trim() !== "---" || n < 0) {
    const d = e[0]?.trim() === "---" ? "frontmatter is missing its closing --- delimiter" : "file must start with --- frontmatter";
    return {
      kind: "invalid",
      diagnostic: QRt(t, d)
    };
  }
  const i = e.slice(n + 1).join(`
`).trim();
  if (i.length > J8.taskBodyCharacters) return {
    kind: "invalid",
    diagnostic: QRt(t, `body exceeds ${J8.taskBodyCharacters} characters`)
  };
  const r = inc(e.slice(1, n).join(`
`));
  if (r.kind === "invalid") return {
    kind: "invalid",
    diagnostic: QRt(t, r.diagnostics[0]?.message ?? "frontmatter could not be parsed")
  };
  if (!hnc(r.value)) return {
    kind: "invalid",
    diagnostic: QRt(t, "frontmatter must be a mapping")
  };
  const s = Object.create(null),
    o = Object.create(null);
  for (const [d, h] of Object.entries(r.value)) {
    const p = V2v.get(d.toLowerCase());
    if (p !== void 0 && !EMs.has(d)) return {
      kind: "invalid",
      diagnostic: QRt(t, `frontmatter key "${d}" must be spelled "${p}"`)
    };
    (EMs.has(d) ? s : o)[d] = h;
  }
  const a = q2v.safeParse(s),
    l = z2v.safeParse(o),
    c = [...(a.success ? [] : a.error.issues), ...(l.success ? [] : l.error.issues)];
  if (!a.success || !l.success) {
    const d = c.slice(0, 3).map(h => `${h.path.join(".") || "frontmatter"}: ${h.message}`).join("; ");
    return {
      kind: "invalid",
      diagnostic: QRt(t, d)
    };
  }
  const u = a.data;
  return {
    kind: "valid",
    task: {
      file: t,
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
          ...l.data
        }
      }
    }
  };
}
function t9i(t) {
  const e = t.replace(/[._-]+/g, " ");
  return `${e.slice(0, 1).toUpperCase()}${e.slice(1)}`;
}
function H2v(t) {
  let e = 5381;
  for (let n = 0; n < t.length; n += 1) e = Math.imul(e, 33) ^ t.charCodeAt(n);
  return (e >>> 0).toString(36);
}
function fOw(t, e) {
  const n = `${H2v(e)}${H2v(`directory:${e}`)}`;
  return `${`directory-${t.replace(/[^A-Za-z0-9._-]+/g, "-")}`.slice(0, 127 - n.length)}-${n}`;
}
function gOw(t) {
  switch (typeof t) {
    case "string":
      return "text";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    case "object":
      return "multiSelect";
    default:
      return t;
  }
}
function W2v(t) {
  return [...new Set(t)];
}
function vOw(t) {
  return t === "done" ? "green" : t === "active" || t === "doing" ? "blue" : t === "blocked" ? "red" : "default";
}
function _Ow(t, e, n) {
  const i = {
    id: t,
    label: t9i(t),
    tone: vOw(t)
  };
  if (e === void 0) return i;
  if (!hnc(e)) return n.push(Fme(`Status "${t}" must be a mapping; inferred defaults were used`, ["statuses", t], "warning")), i;
  const r = Object.keys(e).filter(l => l !== "label" && l !== "tone" && l !== "icon");
  r.length > 0 && n.push(Fme(`Status "${t}" has unsupported fields: ${r.join(", ")}`, ["statuses", t], "warning"));
  const s = typeof e.label == "string" && e.label.trim().length > 0 && e.label.length <= J8.optionLabelCharacters ? e.label : void 0;
  e.label !== void 0 && s === void 0 && n.push(Fme(`Status "${t}" label must be a non-empty string of at most ${J8.optionLabelCharacters} characters; the inferred label was used`, ["statuses", t, "label"], "warning"));
  const o = typeof e.tone == "string" && X2v.has(e.tone) ? e.tone : void 0;
  e.tone !== void 0 && o === void 0 && n.push(Fme(`Status "${t}" tone is invalid; the inferred tone was used`, ["statuses", t, "tone"], "warning"));
  const a = typeof e.icon == "string" && t_e(e.icon) ? e.icon : void 0;
  return e.icon !== void 0 && a === void 0 && n.push(Fme(`Status "${t}" icon is invalid; no icon was used`, ["statuses", t, "icon"], "warning")), {
    id: t,
    label: s ?? i.label,
    tone: o ?? i.tone,
    ...(a === void 0 ? {} : {
      icon: a
    })
  };
}
function bOw(t, e) {
  return W2v([...(t.view.statusStages ?? []), ...(t.view.groupBy === "status" ? t.view.groupOrder ?? [] : []), ...e.map(n => String(n.card.properties.status))]);
}
function yOw(t, e, n) {
  for (const i of Object.keys(t.statuses ?? {})) BDe.safeParse(i).success ? e.has(i) || n.push(Fme(`Status declaration "${i}" was ignored because no task or view stage uses that status`, ["statuses", i], "warning")) : n.push(Fme(`Status declaration "${i}" was ignored because it is not a stable ID`, ["statuses", i], "warning"));
}
function SOw(t, e, n) {
  const i = bOw(t, e);
  yOw(t, new Set(i), n);
  const r = [{
    id: "status",
    name: "Status",
    type: "select",
    options: i.slice(0, J8.optionsPerProperty).map(a => _Ow(a, t.statuses?.[a], n))
  }];
  i.length > J8.optionsPerProperty && n.push(Fme(`Only the first ${J8.optionsPerProperty} status values were declared`, ["statuses"], "warning"));
  const s = new Map();
  for (const a of e) for (const [l, c] of Object.entries(a.card.properties)) {
    if (l === "status") continue;
    const u = s.get(l) ?? new Set();
    u.add(gOw(c)), s.set(l, u);
  }
  const o = new Set(["status"]);
  for (const a of [...s.keys()].sort()) {
    if (r.length >= J8.properties) {
      n.push(Fme("Additional task properties were omitted", [], "warning"));
      break;
    }
    const l = s.get(a);
    if (l?.size !== 1) {
      n.push(Fme(`Property "${a}" has inconsistent value types and was omitted`, ["properties", a], "warning"));
      continue;
    }
    const c = l.values().next().value;
    if (c !== void 0) if (o.add(a), c === "multiSelect") {
      const u = W2v(e.flatMap(d => {
        const h = d.card.properties[a];
        return Array.isArray(h) ? [...h] : [];
      })).slice(0, J8.optionsPerProperty);
      r.push({
        id: a,
        name: t9i(a),
        type: c,
        options: u.map(d => ({
          id: d,
          label: t9i(d)
        }))
      });
    } else r.push({
      id: a,
      name: t9i(a),
      type: c
    });
  }
  return {
    definitions: r,
    retainedIds: o
  };
}
function kOw(t) {
  return typeof t == "object" ? [...t] : t;
}
function wOw(t, e, n) {
  const i = $2v(t);
  if (i.kind !== "valid") return i.kind === "invalid" ? i : {
    kind: "invalid",
    diagnostics: [Fme("Expected a cursor-project version 2 source", ["version"])]
  };
  const r = [],
    s = [],
    o = new Set();
  for (const p of e) {
    const f = mOw(p);
    f.kind === "invalid" ? r.push(f.diagnostic) : o.has(f.task.card.id) ? r.push(QRt(p, `duplicate task ID "${f.task.card.id}" was ignored`)) : (o.add(f.task.card.id), s.push(f.task));
  }
  s.sort((p, f) => (p.order ?? Number.POSITIVE_INFINITY) - (f.order ?? Number.POSITIVE_INFINITY) || p.file.path.localeCompare(f.file.path));
  const {
      definitions: a,
      retainedIds: l
    } = SOw(i.document, s, r),
    c = i.document.view,
    u = i.document.source.directory,
    d = {
      version: 1,
      id: fOw(u, n),
      title: t9i(u.split("/").at(-1) ?? "Tasks"),
      properties: a,
      view: {
        default: c.default,
        groupBy: c.groupBy,
        ...(c.groupOrder === void 0 ? {} : {
          groupOrder: c.groupOrder
        }),
        ...(c.order === void 0 ? {} : {
          order: c.order
        }),
        ...(c.filter === void 0 ? {} : {
          filter: c.filter
        })
      },
      dependency: {
        completionProperty: "status",
        completionValues: [],
        missing: "ignored"
      },
      tasks: s.map(p => ({
        id: p.card.id,
        title: p.card.title,
        ...(p.card.subtitle === void 0 ? {} : {
          subtitle: p.card.subtitle
        }),
        ...(p.card.body === void 0 ? {} : {
          body: p.card.body
        }),
        properties: Object.fromEntries(Object.entries(p.card.properties).filter(([f]) => l.has(f)).map(([f, g]) => [f, kOw(g)]))
      }))
    },
    h = sLw(d);
  return {
    kind: "loaded",
    board: h.board,
    diagnostics: [...r, ...h.diagnostics]
  };
}
var pnc,
  BDe,
  G2v,
  q2v,
  z2v,
  EMs,
  V2v,
  K2v,
  Y2v,
  X2v,
  COw = L({
    "projectDatabaseDirectoryDocument.js"() {
      "use strict";

      E(), Rt(), lnc(), Ng(), pnc = 64 * 1024, BDe = Ge.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/, "Expected a stable ID containing only letters, numbers, dots, underscores, or hyphens"), G2v = Ge.union([Ge.string().max(J8.textPropertyValueCharacters), Ge.number().finite(), Ge.boolean(), Ge.array(BDe).max(J8.multiSelectValuesPerProperty)]), q2v = Ge.object({
        id: BDe,
        title: Ge.string().max(J8.projectTitleCharacters).refine(t => t.trim().length > 0, {
          message: "Task title must be a non-empty string"
        }),
        subtitle: Ge.string().max(J8.taskSubtitleCharacters).optional(),
        status: BDe,
        order: Ge.number().finite().optional()
      }).strict(), z2v = Ge.record(BDe, G2v).refine(t => Object.keys(t).length <= J8.propertyValuesPerTask, {
        message: `Task properties must contain at most ${J8.propertyValuesPerTask} values`
      }), EMs = new Set(["id", "title", "subtitle", "status", "order"]), V2v = new Map([...EMs].map(t => [t.toLowerCase(), t])), K2v = Ge.object({
        default: Ge.enum(["board", "list", "grid"]),
        groupBy: BDe,
        groupOrder: Ge.array(BDe).max(J8.optionsPerProperty).optional(),
        statusStages: Ge.array(BDe).max(J8.optionsPerProperty).optional(),
        order: Ge.object({
          property: BDe,
          direction: Ge.enum(["asc", "desc"])
        }).strict().optional(),
        filter: Ge.object({
          property: BDe,
          operator: BDe,
          value: Ge.union([Ge.string().max(J8.textPropertyValueCharacters), Ge.number().finite(), Ge.boolean(), Ge.null()])
        }).strict().optional()
      }).strict(), Y2v = Ge.object({
        version: Ge.literal(2),
        source: Ge.object({
          directory: Ge.string().max(512)
        }).strict(),
        view: K2v,
        statuses: Ge.record(Ge.string(), Ge.unknown()).optional()
      }).strict(), X2v = new Set(gqr);
    }
  });
function n9i(t, e = [], n = "error") {
  return {
    code: "source-unavailable",
    message: t,
    path: e,
    severity: n
  };
}
function y6n(t, e = []) {
  return {
    kind: "invalid",
    diagnostics: [n9i(t, e)]
  };
}
function TOw({
  documentResource: t,
  workspaceContextService: e
}) {
  const n = e.getWorkspaceFolder(t);
  if (n !== null) return n.uri;
  const i = e.getWorkspace().folders;
  return i.length === 1 ? i[0]?.uri : void 0;
}
async function EOw({
  document: t,
  documentResource: e,
  services: n,
  source: i
}) {
  const r = TOw({
    documentResource: e,
    workspaceContextService: n.workspaceContextService
  });
  if (r === void 0) return y6n("Directory-backed boards require an owning workspace folder or exactly one open workspace folder");
  const s = n.uriIdentityService.extUri.resolvePath(r, t.source.directory);
  if (!n.uriIdentityService.extUri.isEqualOrParent(s, r)) return y6n("Task directory resolves outside the workspace folder", ["source", "directory"]);
  try {
    const [a, l] = await Promise.all([n.fileService.realpath(r), n.fileService.realpath(s)]);
    if (!n.uriIdentityService.extUri.isEqualOrParent(l, a)) return y6n("Task directory resolves outside the workspace folder", ["source", "directory"]);
    const u = await n.fileService.resolve(l);
    if (!u.isDirectory) return y6n("Task source is not a directory", ["source", "directory"]);
    const d = [],
      h = await n.cursorIgnoreService.filterCursorIgnoredFiles((u.children ?? []).filter(y => y.name.toLowerCase().endsWith(".md")).sort((y, S) => y.name.localeCompare(S.name)), y => y.resource, "project_database");
    if (h === void 0) return y6n(".cursorignore rules have not loaded, so task files could not be checked");
    const p = h.slice(0, J8.tasks);
    h.length > J8.tasks && d.push(n9i(`Only the first ${J8.tasks} task files were loaded`, [], "warning"));
    const f = new Rx(Q2v);
    let g;
    try {
      g = await Promise.all(p.map(y => f.queue(async () => {
        if (!y.isFile || y.isSymbolicLink) {
          d.push(n9i(`${y.name}: task entry is not a regular file`, [y.name], "warning"));
          return;
        }
        try {
          const S = await n.fileService.realpath(y.resource);
          if (!n.uriIdentityService.extUri.isEqualOrParent(S, l)) {
            d.push(n9i(`${y.name}: task file resolves outside its directory`, [y.name], "warning"));
            return;
          }
          const k = await n.fileService.readFile(S, {
            limits: {
              size: pnc
            }
          });
          return {
            path: `${t.source.directory}/${y.name}`,
            source: k.value.toString()
          };
        } catch {
          d.push(n9i(`${y.name}: task file could not be read`, [y.name], "warning"));
          return;
        }
      })));
    } finally {
      f.dispose();
    }
    const _ = wOw(i, g.filter(y => y !== void 0), l.toString());
    return _.kind === "invalid" ? {
      kind: "invalid",
      diagnostics: [...d, ..._.diagnostics]
    } : {
      kind: "loaded",
      board: _.board,
      diagnostics: [...d, ..._.diagnostics]
    };
  } catch {
    return y6n(`Task directory "${t.source.directory}" could not be read`, ["source", "directory"]);
  }
}
function IOw({
  documentResource: t,
  services: e
}) {
  return {
    prepare: n => {
      const i = $2v(n);
      if (i.kind !== "unhandled") return i.kind === "invalid" ? () => Promise.resolve(i) : () => EOw({
        document: i.document,
        documentResource: t,
        services: e,
        source: n
      });
    }
  };
}
var Q2v,
  xOw = L({
    "projectDatabaseDirectory.js"() {
      "use strict";

      E(), Rt(), Xn(), COw(), Q2v = 8;
    }
  });
import { useCallback as i9i, useEffect as S6n, useMemo as Z2v, useRef as IMs, useState as J2v, useSyncExternalStore as AOw } from "./react-runtime/react/esm-index-production.js";
import { jsx as r9i, Fragment as ROw, jsxs as POw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MOw({
  input: t,
  fileService: e,
  modelService: n,
  languageService: i,
  openerService: r,
  workspaceContextService: s,
  editorService: o,
  clipboardService: a,
  experimentService: l,
  pathService: c,
  loadProjectDatabase: u,
  fileIconVariant: d,
  onReloadReady: h,
  onContentReady: p,
  onEditorReady: f,
  onEditableTextSelectionFocusChange: g,
  subscribeMonacoModelChanges: _ = !1,
  enableFrontmatterUi: b = !1,
  onInitialRenderComplete: y,
  getLinkContextMenuState: S,
  richLinkPresentationProvider: k,
  onAskAgent: w,
  onAskSideChat: T,
  askSideChatAvailable: I,
  askAgentShortcut: A,
  askSideChatShortcut: P,
  rootWorkspaceServices: M
}) {
  const N = Z2v(() => new F2v(b), [b]),
    O = AOw(N.subscribe, N.getSnapshot),
    [U, j] = J2v(null),
    [$, H] = J2v(!1),
    W = IMs({
      isWriting: !1,
      awaitingSaveAck: !1
    }),
    z = IMs(null),
    K = IMs(O.fullContent),
    G = IMs(0);
  S6n(() => {
    K.current = O.fullContent;
  }, [O.fullContent]);
  const Y = i9i(async () => {
    const de = n.getModel(t.resource)?.getValue();
    return de !== void 0 ? de : (await e.readFile(t.resource)).value.toString();
  }, [e, n, t.resource]);
  S6n(() => {
    let ae = !1;
    return (async () => {
      try {
        const de = await Y();
        ae || (N.load(de), H(!0));
      } catch (de) {
        ae || (console.error("[MarkdownEditor] Error reading markdown:", de), H(!0));
      }
    })(), () => {
      ae = !0;
    };
  }, [N, Y]), S6n(() => {
    $ && p && requestAnimationFrame(() => p());
  }, [$, p]);
  const Q = t.isReadonly(),
    X = i9i(ae => {
      Q || t.setContent(N.setBody(ae));
    }, [N, t, Q]),
    ee = i9i(ae => {
      Q || !O.hasFrontmatter || t.setContent(N.setFrontmatter(ae));
    }, [N, O.hasFrontmatter, t, Q]);
  S6n(() => {
    if (t.isDisposed()) return;
    const ae = t.onWillSave(() => {
        z.current?.flushPendingMarkdownChange(), t.isDirty() && (W.current.isWriting = !0, W.current.awaitingSaveAck = !0);
      }),
      de = t.onDidSave(() => {
        W.current.isWriting = !1;
      });
    return () => {
      ae.dispose(), de.dispose();
    };
  }, [t]);
  const te = i9i(ae => {
      z.current = ae, f?.(ae);
    }, [f]),
    {
      menu: ie,
      openMenu: re,
      closeMenu: se
    } = Dks(),
    oe = Z2v(() => S ? ae => {
      const de = ++G.current;
      se(), (async () => {
        try {
          const ue = await S(ae);
          de === G.current && re(ue);
        } catch (ue) {
          Sr(ue);
        }
      })();
    } : void 0, [S, re, se]),
    le = i9i(async () => {
      if (!W.current.isWriting) {
        if (W.current.awaitingSaveAck) {
          W.current.awaitingSaveAck = !1;
          return;
        }
        try {
          const ae = await Y();
          if (ae === K.current) return;
          const de = N.load(ae);
          j(de.body), setTimeout(() => j(null), 100);
        } catch (ae) {
          console.error("[MarkdownEditor] Error checking file for reload:", ae);
        }
      }
    }, [N, Y]);
  if (S6n(() => {
    h(le);
  }, [h, le]), S6n(() => {
    if (!_) return;
    const ae = n.getModel(t.resource);
    if (!ae) return;
    const de = ae.onDidChangeContent(() => {
      W.current.isWriting || le();
    });
    return () => {
      de.dispose();
    };
  }, [n, t.resource, le, _]), !$) return r9i("div", {
    className: "markdown-editor-react__loading",
    children: r9i(Ig, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    })
  });
  const ce = POw(ROw, {
    children: [r9i(lOw, {
      askAgentShortcut: A,
      askSideChatAvailable: I,
      askSideChatShortcut: P,
      clipboardService: a,
      editorService: o,
      enableFrontmatterUi: b && O.hasFrontmatter,
      experimentService: l,
      externalContent: U,
      fileIconVariant: d,
      fileService: e,
      frontmatter: O.frontmatter,
      frontmatterDuplicateKeys: O.duplicateKeys,
      initialMarkdown: O.body,
      languageService: i,
      loadProjectDatabase: u,
      modelService: n,
      onAskAgent: w,
      onAskSideChat: T,
      onEditableTextSelectionFocusChange: g,
      onEditorReady: te,
      onFrontmatterChange: Q ? void 0 : ee,
      onInitialRenderComplete: y,
      onLinkContextMenu: oe,
      onMarkdownChange: X,
      openerService: r,
      pathService: c,
      readOnly: Q,
      resource: t.resource,
      richLinkPresentationProvider: k,
      workspaceContextService: s
    }), ie]
  });
  return M ? r9i($It, {
    services: M,
    children: r9i(mMn, {
      children: ce
    })
  }) : ce;
}
function xMs(t) {
  return t.querySelector(".ui-scroll-area__viewport");
}
function ePv(t) {
  return t.querySelector(".ProseMirror");
}
function DOw(t, e) {
  const n = ePv(e);
  if (!n || t.scrollTop === 0) return;
  const i = t.getBoundingClientRect().top,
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
function tPv(t, e, n) {
  const r = ePv(e)?.children[n.blockIndex];
  if (r) return r.getBoundingClientRect().top - t.getBoundingClientRect().top + n.offsetPx;
}
var nPv,
  iPv,
  rPv,
  mnc,
  sPv = L({
    "renderMarkdownEditor.react.js"() {
      "use strict";

      E(), Rt(), qn(), bi(), Ve(), cOw(), dOw(), P3n(), fs(), Ep(), Vp(), kc(), zp(), wr(), $o(), M_(), bs(), ds(), _d(), Gs(), Ss(), s_(), x2(), ao(), sh(), j2v(), eKg(), R2(), pAt(), lXt(), MP(), xtc(), oYl(), xOw(), nPv = 1, iPv = 4, rPv = 24, mnc = (t, e, n, i) => {
        const r = i?.subscribeMonacoModelChanges === !0,
          s = i?.enableFrontmatterUi === !0,
          o = [];
        let a = !1,
          l = null,
          c = !1,
          u = !1,
          d,
          h;
        const p = () => {
            h?.interaction.dispose(), h = void 0;
          },
          f = e.invokeFunction(oe => oe.get(Vr)),
          g = e.invokeFunction(oe => oe.get(ld)),
          _ = e.invokeFunction(oe => oe.get(Dh)),
          b = e.invokeFunction(oe => oe.get(oc)),
          y = e.invokeFunction(oe => oe.get(kr)),
          S = e.invokeFunction(oe => oe.get(rh)),
          k = e.invokeFunction(oe => oe.get(NE)),
          w = e.invokeFunction(oe => oe.get(mr)),
          T = e.invokeFunction(oe => oe.get(Wf)),
          I = e.invokeFunction(oe => oe.get(Pr)),
          A = e.invokeFunction(oe => oe.get(yd)),
          P = e.invokeFunction(oe => oe.get(sr)),
          M = e.invokeFunction(oe => oe.get(Zr)),
          N = e.invokeFunction(oe => oe.get($r)),
          O = e.invokeFunction(oe => oe.get(ud)),
          U = e.invokeFunction(oe => oe.get(Fv)),
          j = e.invokeFunction(oe => oe.get(cs)).isGlass === !0,
          $ = IOw({
            documentResource: n.resource,
            services: {
              cursorIgnoreService: k,
              fileService: f,
              uriIdentityService: S,
              workspaceContextService: y
            }
          }),
          W = i?.linkContextMenu === !0 ? oe => {
            const le = B2v(oe.href, ue => uX(ue) !== void 0),
              ce = (ue, pe = !1) => {
                const me = j && e.invokeFunction(be => M3w(be, {
                    href: oe.href
                  })),
                  fe = hOw({
                    href: oe.href,
                    kind: ue,
                    services: {
                      analyticsService: M,
                      clipboardService: T,
                      commandService: P,
                      openerService: b
                    },
                    includeBrowserActionsForResources: pe,
                    opensInGlassPrPanel: me,
                    websiteUrl: U.getWebsiteUrl()
                  });
                return {
                  point: oe.anchor,
                  ariaLabel: "Link actions",
                  sections: [{
                    id: "link",
                    items: fe.map(be => ({
                      id: be.id,
                      label: be.label,
                      onSelect: () => {
                        be.run();
                      }
                    }))
                  }]
                };
              };
            if (le !== "file") return ce(le);
            let ae;
            const de = () => (ae ??= lgv(oe.href, n.resource, {
              fileService: f,
              pathService: A,
              workspaceContextService: y
            }).then(ue => ue?.uri), ae);
            return {
              point: oe.anchor,
              ariaLabel: "File actions",
              sections: YVg({
                pathOrUri: oe.href,
                resolveUri: de,
                services: {
                  analyticsService: M,
                  clipboardService: T,
                  commandService: P,
                  dialogService: O,
                  notificationService: N,
                  openerService: b
                }
              })
            };
          } : void 0,
          z = oe => {
            o.length = 0, o.push(oe);
          },
          K = oe => {
            l = oe, i?.onEditorReady?.(oe);
          },
          G = () => {
            l?.flushPendingMarkdownChange();
          },
          Y = (oe, le) => {
            const ce = le.anchor && tPv(oe, t, le.anchor);
            ce === void 0 ? oe.scrollTop = le.scrollTop : oe.scrollTop += ce, oe.scrollLeft = le.scrollLeft;
          },
          Q = oe => {
            oe && l && l.setCursorPosition(oe.from, oe.to);
          },
          X = oe => {
            const le = xMs(t);
            le && Y(le, oe), Q(oe.cursor);
          },
          ee = () => {
            const oe = d;
            d = void 0, oe?.resolve();
          },
          te = (oe, le, ce) => {
            const ae = d,
              de = ae?.state.anchor,
              ue = xMs(t);
            if (u || !ae || !de || !ue) {
              ee();
              return;
            }
            const pe = tPv(ue, t, de);
            if (pe === void 0) {
              if (c) {
                ue.scrollTop = ae.state.scrollTop, ee();
                return;
              }
              if (ce !== void 0 && ue.scrollTop !== ce) {
                ee();
                return;
              }
              requestAnimationFrame(() => te(0, 0, ue.scrollTop));
              return;
            }
            let me = le + 1;
            Math.abs(pe) > nPv && (ue.scrollTop += pe, me = 0);
            const fe = c ? oe + 1 : 0;
            if (me >= iPv || fe >= rPv) {
              ee();
              return;
            }
            requestAnimationFrame(() => te(fe, me, ue.scrollTop));
          },
          ie = () => {
            a = !0;
            const oe = d;
            if (!oe) return;
            const le = xMs(t);
            if (le && Y(le, oe.state), c) Q(oe.state.cursor);else if (oe.state.cursor) {
              const ce = new Pt();
              ce.add(si(t, "pointerdown", p, !0)), ce.add(si(t, "keydown", p, !0)), h = {
                cursor: oe.state.cursor,
                interaction: ce
              };
            }
            if (oe.state.anchor === void 0) {
              ee();
              return;
            }
            requestAnimationFrame(() => te(0, 0, void 0));
          },
          re = () => {
            c = !0;
            const oe = h?.cursor;
            p(), Q(oe);
          },
          se = R3n(MOw, {
            input: n,
            fileService: f,
            modelService: g,
            languageService: _,
            openerService: b,
            workspaceContextService: y,
            editorService: w,
            clipboardService: T,
            experimentService: I,
            pathService: A,
            loadProjectDatabase: $,
            fileIconVariant: i?.fileIconVariant,
            onReloadReady: z,
            onContentReady: ie,
            onEditorReady: K,
            onEditableTextSelectionFocusChange: i?.onEditableTextSelectionFocusChange,
            onAskAgent: i?.onAskAgent,
            onAskSideChat: i?.onAskSideChat,
            askSideChatAvailable: i?.askSideChatAvailable,
            askAgentShortcut: i?.askAgentShortcut,
            askSideChatShortcut: i?.askSideChatShortcut,
            subscribeMonacoModelChanges: r,
            enableFrontmatterUi: s,
            onInitialRenderComplete: re,
            getLinkContextMenuState: W,
            richLinkPresentationProvider: i?.richLinkPresentationProvider,
            rootWorkspaceServices: i?.rootWorkspaceServices
          }, t);
        return {
          ...se,
          dispose: () => {
            u = !0, ee(), p(), se.dispose();
          },
          focus: () => {
            l?.focus();
          },
          selectAll: () => {
            l?.editor?.chain().focus().selectAll().run();
          },
          flushPendingContent: G,
          reload: async () => {
            for (const oe of o) await oe();
          },
          getViewState: () => {
            const oe = xMs(t);
            if (!oe) return;
            const le = {
                scrollTop: oe.scrollTop,
                scrollLeft: oe.scrollLeft,
                anchor: DOw(oe, t)
              },
              ce = l?.getCursorPosition();
            return ce && (le.cursor = ce), le;
          },
          setViewState: oe => a ? (X(oe), Promise.resolve()) : (ee(), new Promise(le => {
            d = {
              state: oe,
              resolve: le
            };
          }))
        };
      };
    }
  }),
  NOw = L({
    "MermaidFilePreview.css"() {}
  });
import { useCallback as LOw, useState as OOw } from "./react-runtime/react/esm-index-production.js";
import { jsx as k6n, jsxs as FOw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oPv({
  content: t,
  className: e,
  initialTransform: n,
  onTransformChange: i,
  onViewSource: r
}) {
  const [s, o] = OOw(),
    a = e ? `mermaid-file-preview ${e}` : "mermaid-file-preview",
    l = s?.content === t ? s.status : "pending",
    c = LOw(u => {
      if (u.status === "loading") {
        o(d => d?.content === t && d.status === "ready" ? d : {
          content: t,
          status: "pending"
        });
        return;
      }
      if (u.status === "ready") {
        o({
          content: t,
          status: "ready"
        });
        return;
      }
      o({
        content: t,
        errorText: u.error,
        status: "error"
      });
    }, [t]);
  if (l === "error") {
    const u = s?.content === t && s.status === "error" ? s.errorText : void 0;
    return k6n("div", {
      className: a,
      children: k6n(yp, {
        body: u ?? "The Mermaid diagram could not render.",
        cta: r ? {
          label: "View Source",
          onClick: r
        } : void 0,
        title: "Unable to render"
      })
    });
  }
  return FOw("div", {
    className: a,
    children: [k6n("div", {
      className: "mermaid-file-preview__render-target",
      "data-state": l,
      children: k6n(v9r, {
        className: "mermaid-file-preview__viewport",
        initialTransform: n,
        isActive: l === "ready",
        onTransformChange: i,
        children: k6n(vgi, {
          content: t,
          isStreaming: !1,
          onRenderStateChange: c,
          showErrorDetails: !1
        })
      })
    }), l === "pending" ? k6n("div", {
      className: "mermaid-file-preview__loading",
      children: "Rendering Mermaid preview..."
    }) : null]
  });
}
var aPv = L({
    "MermaidFilePreview.react.js"() {
      "use strict";

      E(), Rt(), NOw();
    }
  }),
  BOw = L({
    "canvas-share-menu.css"() {}
  });
import { useCallback as UBe, useEffect as lPv, useRef as AMs, useState as cPv } from "./react-runtime/react/esm-index-production.js";
import { jsx as Bme, jsxs as fnc, Fragment as UOw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jOw(t) {
  try {
    return new URL(t).searchParams.get("shareId") ?? void 0;
  } catch {
    return;
  }
}
function uPv(t, e) {
  return t && e !== void 0 ? dPv : s9i;
}
function $Ow(t, e, n, i) {
  const [r, s] = cPv({
      canvasPath: t,
      enabled: n,
      state: uPv(n, t)
    }),
    o = AMs(void 0),
    a = r.canvasPath === t && r.enabled === n ? r.state : uPv(n, t),
    l = UBe(f => {
      s({
        canvasPath: t,
        enabled: n,
        state: f
      });
    }, [t, n]),
    c = UBe(() => {
      o.current?.abort(), o.current = void 0;
    }, []),
    u = UBe(async () => {
      if (!n || t === void 0) {
        c();
        const g = s9i;
        return l(g), g;
      }
      c();
      const f = new AbortController();
      o.current = f;
      try {
        const g = await e.lookupShareForCanvas(t),
          _ = g === void 0 || g.visibility === "private" ? s9i : {
            kind: "published",
            shareId: g.shareId,
            shareUrl: g.shareUrl,
            updatedAt: g.updatedAt
          };
        return f.signal.aborted || l(_), _;
      } catch {
        const g = hPv;
        return f.signal.aborted || l(g), g;
      } finally {
        o.current === f && (o.current = void 0);
      }
    }, [t, e, c, n, l]);
  lPv(() => {
    if (!(!n || t === void 0)) return u(), () => c();
  }, [t, c, n, u]);
  const d = AMs(t);
  lPv(() => {
    if (!i) return;
    const f = d.current !== t;
    d.current = t, a.kind === "published" ? i(a.shareUrl) : (a.kind === "private" || f) && i(void 0);
  }, [t, i, a]);
  const h = UBe(f => {
      const g = jOw(f);
      return g === void 0 ? !1 : (c(), l({
        kind: "published",
        shareId: g,
        shareUrl: f,
        updatedAt: new Date().toISOString()
      }), !0);
    }, [c, l]),
    p = UBe(() => {
      c(), l(s9i);
    }, [c, l]);
  return {
    state: a,
    refresh: u,
    applyPublishedShare: h,
    applyDelete: p
  };
}
function HOw(t) {
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? "Last synced recently" : `Last synced ${IY(e, !0, !0)}`;
}