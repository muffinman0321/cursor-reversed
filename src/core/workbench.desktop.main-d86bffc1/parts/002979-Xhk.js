function Xhk({
  board: e,
  groupingBaseline: t,
  state: n,
  onStateChange: i
}) {
  const r = e.config.propertyDefinitions,
    s = n.filter === void 0 ? void 0 : r.find(p => p.id === n.filter?.propertyId),
    o = n.filter === void 0 ? [] : D1a(e, n.filter.propertyId),
    a = n.groupBy !== t || n.sort !== void 0 || n.filter !== void 0,
    c = p => {
      i({
        ...n,
        sort: {
          propertyId: p,
          direction: n.sort?.direction ?? "asc"
        }
      });
    },
    l = p => {
      n.sort !== void 0 && i({
        ...n,
        sort: {
          ...n.sort,
          direction: p
        }
      });
    },
    u = p => {
      i({
        ...n,
        filter: shk(e, p)
      });
    },
    h = p => {
      if (n.filter === void 0) return;
      const g = QXn(p, n.filter.value) ? n.filter.value : o.find(f => QXn(p, f.value))?.value;
      g !== void 0 && i({
        ...n,
        filter: {
          ...n.filter,
          operator: p,
          value: g
        }
      });
    };
  return kMt(Pi, {
    closeOnSelect: !1,
    children: [NB(Pi.Trigger, {
      children: NB(rp, {
        "aria-label": "Database View Options",
        icon: "sliders",
        indicatorDot: a,
        rounded: !0,
        size: "sm",
        variant: "secondary"
      })
    }), kMt(Pi.Content, {
      "aria-label": "Database View Options",
      children: [NB(tZn, {
        ariaLabel: "Grouping Options",
        label: "Grouping",
        children: NB(Yhk, {
          ariaLabel: "Grouping property",
          definitions: r,
          onSelect: p => i({
            ...n,
            groupBy: p
          }),
          selectedPropertyId: n.groupBy
        })
      }), kMt(tZn, {
        ariaLabel: "Ordering Options",
        label: "Ordering",
        children: [NB(Pi.Section, {
          title: "Property",
          children: kMt(Pi.RadioGroup, {
            "aria-label": "Ordering property",
            onValueChange: p => {
              if (p === wIr) {
                i({
                  ...n,
                  sort: void 0
                });
                return;
              }
              c(p);
            },
            value: n.sort?.propertyId ?? wIr,
            children: [NB(Pi.RadioItem, {
              value: wIr,
              children: "No Ordering"
            }), r.map(p => NB(Pi.RadioItem, {
              value: p.id,
              children: p.name
            }, p.id))]
          })
        }), NB(Pi.Section, {
          title: "Direction",
          children: NB(Pi.RadioGroup, {
            "aria-label": "Ordering direction",
            disabled: n.sort === void 0,
            onValueChange: p => {
              (p === "asc" || p === "desc") && l(p);
            },
            value: n.sort?.direction ?? wIr,
            children: zhk.map(p => NB(Pi.RadioItem, {
              value: p,
              children: p === "asc" ? "Ascending" : "Descending"
            }, p))
          })
        })]
      }), NB(tZn, {
        ariaLabel: "Filter Properties",
        label: "Filter",
        children: kMt(Pi.RadioGroup, {
          "aria-label": "Filter property",
          onValueChange: p => {
            if (p === B1a) {
              i({
                ...n,
                filter: void 0
              });
              return;
            }
            u(p);
          },
          value: n.filter?.propertyId ?? B1a,
          children: [NB(Pi.RadioItem, {
            value: B1a,
            children: "No Filter"
          }), r.map(p => NB(Pi.RadioItem, {
            value: p.id,
            children: p.name
          }, p.id))]
        })
      }), n.filter !== void 0 && s !== void 0 ? kMt(qhk, {
        children: [NB(tZn, {
          ariaLabel: "Filter Operators",
          label: "Filter Operator",
          children: NB(Pi.RadioGroup, {
            "aria-label": "Filter operator",
            onValueChange: h,
            value: n.filter.operator,
            children: bIr(s).map(p => NB(Pi.RadioItem, {
              value: p,
              children: Khk(p)
            }, p))
          })
        }), NB(tZn, {
          ariaLabel: "Filter Values",
          label: "Filter Value",
          children: NB(Pi.RadioGroup, {
            "aria-label": "Filter value",
            onValueChange: p => {
              if (n.filter === void 0) return;
              const g = o.find(f => f.key === p);
              g !== void 0 && i({
                ...n,
                filter: {
                  ...n.filter,
                  value: g.value
                }
              });
            },
            value: n.filter === void 0 ? void 0 : M1a(n.filter.value),
            children: o.map(p => NB(Pi.RadioItem, {
              disabled: n.filter !== void 0 && !QXn(n.filter.operator, p.value),
              value: p.key,
              children: p.label
            }, p.key))
          })
        })]
      }) : null]
    })]
  });
}
I(), Jt();
function Zhk(e) {
  if (e.hostHeight <= 0 || e.overlayHeight <= 0) return {
    kind: "unmeasured"
  };
  const t = e.hostTop + e.hostHeight,
    n = Math.min(t, e.portBottom) - e.inset,
    i = Math.max(e.hostTop, e.portTop);
  return n - i < e.overlayHeight ? {
    kind: "hidden"
  } : {
    kind: "pinned",
    top: n - e.overlayHeight - e.hostTop
  };
}
function iDm(e, t) {
  switch (t.kind) {
    case "unmeasured":
      e.style.removeProperty("top"), e.style.removeProperty("bottom"), e.style.removeProperty("visibility");
      return;
    case "hidden":
      e.style.visibility = "hidden";
      return;
    case "pinned":
      e.style.visibility = "", e.style.top = `${t.top}px`, e.style.bottom = "auto";
      return;
  }
}
function rDm(e, t, n) {
  const i = Number.parseFloat(e.getPropertyValue(t));
  return Number.isFinite(i) ? i : n;
}
function Qhk(e) {
  const t = cu(e) && e.getAttribute("data-project-surface") === "kanban" ? e : e.querySelector('[data-project-surface="kanban"]');
  if (t === null) return;
  const n = t.querySelector(':scope > .ui-scroll-area__scrollbar[data-orientation="horizontal"]');
  if (n !== null) return n.setAttribute("data-project-database-board-overlay", "true"), {
    host: t,
    overlay: n
  };
}
function Jhk(e) {
  const t = [],
    n = Ii(e);
  let i = e.parentElement;
  for (; i !== null;) {
    const r = n.getComputedStyle(i).overflowY;
    (r === "auto" || r === "scroll" || r === "overlay") && t.push(i), i = i.parentElement;
  }
  return t;
}
function epk(e) {
  const t = Qhk(e);
  if (t === void 0) return;
  const {
      host: n,
      overlay: i
    } = t,
    r = Ii(n),
    s = Jhk(n),
    o = () => {
      const u = n.getBoundingClientRect(),
        h = r.getComputedStyle(n),
        p = rDm(h, "--scrollbar-size", i.offsetHeight || 6),
        g = rDm(h, "--scrollbar-inset", 1),
        f = s.at(0),
        v = f === void 0 ? {
          top: 0,
          bottom: r.innerHeight
        } : f.getBoundingClientRect();
      iDm(i, Zhk({
        hostTop: u.top,
        hostHeight: u.height,
        portTop: v.top,
        portBottom: v.bottom,
        overlayHeight: p,
        inset: g
      }));
    },
    a = [...s, r];
  for (const u of a) u.addEventListener("scroll", o, {
    passive: !0
  });
  r.addEventListener("resize", o);
  const c = r.ResizeObserver,
    l = typeof c > "u" ? null : new c(o);
  l?.observe(n);
  for (const u of s) l?.observe(u);
  return o(), () => {
    for (const u of a) u.removeEventListener("scroll", o);
    r.removeEventListener("resize", o), l?.disconnect(), iDm(i, {
      kind: "unmeasured"
    });
  };
}
import { jsx as Jin, jsxs as CIr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tpk(e) {
  return e === "list" || e === "grid" ? e : "kanban";
}
function npk(e) {
  return e === "kanban" || e === "list" || e === "grid";
}
function ipk({
  board: e,
  ...t
}) {
  return Jin(rpk, {
    board: e,
    ...t
  }, e.config.id);
}
function rpk({
  board: e,
  hiddenKanbanGroupLabels: t,
  onLinkClick: n,
  onViewModeChange: i,
  onViewStateChange: r
}) {
  const [s] = Vhk(() => e.config.view.groupBy),
    o = tpk(e.config.defaultViewMode),
    a = kIr(() => P1a(e, BMm(e)), [e]),
    c = kIr(() => UMm(e, a), [e, a]),
    l = kIr(() => {
      if (t === void 0 || t.size === 0) return c;
      const b = c.config.view.groupOrder.filter(y => !t.has(nhk(c, y).label));
      return b.length === c.config.view.groupOrder.length ? c : {
        ...c,
        config: {
          ...c.config,
          view: {
            ...c.config.view,
            groupOrder: b
          }
        }
      };
    }, [t, c]),
    u = kIr(() => uhk(e), [e]),
    h = b => {
      npk(b) && i(b);
    },
    {
      handleMarqueePointerDown: p,
      marqueeOverlay: g
    } = Bof(c.config.id),
    f = jhk(null),
    v = b => {
      b.target instanceof Element && b.target.closest("[data-project-database-board-overlay]") || p(b);
    };
  return Ghk(() => {
    if (o !== "kanban") return;
    const b = f.current;
    if (b !== null) return epk(b);
  }, [l, o]), CIr("section", {
    "aria-label": e.config.title,
    "data-project-database-view": !0,
    className: "glass-78zum5 glass-9f619 glass-h8yej3 glass-euugli glass-dt5ytf glass-1plvlek glass-ryxfnj glass-19snzy6 glass-14q74kp glass-jbqb8w glass-1wd3ewq glass-1acoasx",
    children: [CIr("header", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1qughib glass-1oot3zn glass-14q74kp glass-1xlntvz glass-so031l glass-1q0q8m5 glass-17fyfba",
      children: [Jin($s, {
        "aria-level": 2,
        as: "div",
        color: "primary",
        role: "heading",
        size: "lg",
        weight: "medium",
        className: "glass-78zum5 glass-euugli glass-12lumcd glass-6s0dn4 glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak",
        children: e.config.title
      }), CIr("div", {
        className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-ehausa",
        children: [Jin(smf, {
          mode: o,
          modes: ZEl,
          onModeChange: h
        }), Jin(Xhk, {
          board: e,
          groupingBaseline: s,
          onStateChange: r,
          state: a
        })]
      })]
    }), CIr("div", {
      onPointerDown: v,
      ref: f,
      className: "glass-78zum5 glass-euugli glass-dt5ytf",
      children: [g, o === "kanban" ? Jin(D$f, {
        board: l,
        columnScrollMode: "expand",
        dependencyGraph: u,
        onLinkClick: n
      }) : Jin(pWf, {
        board: c,
        dependencyGraph: u,
        layout: o,
        onLinkClick: n,
        scrollMode: "expand"
      })]
    })]
  });
}
import { jsx as wMt, jsxs as ern } from "./react-runtime/react/esm-jsx-runtime-production.js";
var spk = 5,
  opk = 2,
  apk = {
    node: {
      k1xSpc: "glass-1lliihq",
      $$css: !0
    }
  };
function cpk(e) {
  return e.length === 0 ? null : e.reduce((t, n) => typeof n == "number" ? `${t}[${n}]` : t.length === 0 ? n : `${t}.${n}`, "");
}
function lpk(e) {
  const t = e.line === void 0 || e.column === void 0 ? null : `line ${e.line}, column ${e.column}`,
    n = cpk(e.path);
  return [t, n, e.message].filter(Boolean).join(": ");
}
function upk({
  diagnostics: e
}) {
  const t = e.slice(0, spk),
    n = e.length - t.length;
  return ern("div", {
    "data-project-database-invalid": !0,
    role: "alert",
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-19snzy6 glass-14q74kp glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-17ixhvu glass-139d7f glass-13p3lw4 glass-1oob0i6 glass-1m7fhj7 glass-1xnwcy6",
    children: [wMt($s, {
      as: "h2",
      size: "md",
      weight: "medium",
      className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak",
      children: "Project Database Could Not Be Rendered"
    }), t.map(i => wMt($s, {
      as: "div",
      color: "secondary",
      "data-testid": "project-database-diagnostic",
      size: "sm",
      className: "glass-j0a0fe",
      children: lpk(i)
    }, `${i.code}:${i.path.join(".")}:${i.message}`)), n > 0 ? ern($s, {
      as: "div",
      color: "secondary",
      "data-testid": "project-database-diagnostic-overflow",
      size: "sm",
      children: [n, " more", " ", n === 1 ? "diagnostic" : "diagnostics"]
    }) : null]
  });
}
function dpk({
  diagnostics: e
}) {
  const t = e.slice(0, opk),
    n = e.length - t.length,
    i = e.length === 1 ? "Warning" : `${e.length} warnings`,
    r = t.map(s => s.message);
  return n > 0 && r.push(`${n} more ${n === 1 ? "warning" : "warnings"}`), ern($s, {
    as: "div",
    color: "yellow-secondary",
    "data-project-database-warnings": !0,
    role: "status",
    size: "sm",
    className: "glass-1vnbkiq glass-f6zju3 glass-196pc8s glass-cnij5n glass-22095l glass-yumdvf glass-1t7ytsu glass-vthqh glass-1e1y6u3 glass-1xvwvse glass-j0a0fe",
    children: [i, ": ", r.join(" \xB7 ")]
  });
}
function sDm({
  board: e,
  editor: t,
  getPos: n,
  node: i,
  update: r
}) {
  t.commands.command(({
    tr: s
  }) => {
    const o = n();
    if (typeof o != "number") return !1;
    const a = s.doc.nodeAt(o);
    if (a === null || a.type !== i.type) return !1;
    const c = a.textContent,
      l = Whk(c, e, r);
    return l === c ? !1 : (s.replaceWith(o + 1, o + a.nodeSize - 1, a.type.schema.text(l)), !0);
  });
}
function hpk(e) {
  return e === "kanban" ? "board" : e;
}
function ppk(e) {
  const t = P1a(e, BMm(e));
  return UMm(e, t).config.view.groupOrder.length;
}
function mpk(e) {
  return {
    severity: "error",
    code: "source-unavailable",
    message: e,
    path: []
  };
}
function gpk({
  loader: e,
  source: t
}) {
  const n = I1a(() => e?.prepare(t), [e, t]),
    i = I1a(() => n === void 0 ? Nhk(t) : void 0, [n, t]),
    [r, s] = Kdk({
      request: void 0,
      result: void 0
    });
  if (zdk(() => {
    if (n === void 0) return;
    let c = !0;
    return (async () => {
      try {
        const l = await n();
        c && s({
          request: n,
          result: l
        });
      } catch {
        c && s({
          request: n,
          result: {
            kind: "invalid",
            diagnostics: [mpk("Project task directory could not be loaded")]
          }
        });
      }
    })(), () => {
      c = !1;
    };
  }, [n]), n === void 0) return {
    board: i?.kind === "valid" ? i.board : void 0,
    diagnostics: i?.diagnostics ?? [],
    loading: !1
  };
  const o = r.request === n,
    a = o || r.result?.kind === "loaded" ? r.result : void 0;
  return a?.kind === "loaded" ? {
    board: a.board,
    diagnostics: a.diagnostics,
    loading: !o
  } : {
    board: void 0,
    diagnostics: a?.diagnostics ?? [],
    loading: a === void 0
  };
}
var fpk = qdk(function ({
  node: t,
  editor: n,
  getPos: i,
  extension: r
}) {
  const s = t.textContent,
    {
      board: o,
      diagnostics: a,
      loading: c
    } = gpk({
      loader: r.options.loadProjectDatabase,
      source: s
    }),
    l = I1a(() => {
      if (!(o === void 0 || o.config.defaultViewMode === "list" || o.config.defaultViewMode === "grid")) return hmf(ppk(o));
    }, [o]),
    u = Qdk({
      rootClass: "ui-project-database-node",
      stylexStyles: apk.node,
      style: l === void 0 ? void 0 : {
        "--project-database-board-min-width": `${l}px`
      }
    }),
    h = r.options.onLinkClick,
    p = f => {
      o !== void 0 && sDm({
        board: o,
        editor: n,
        getPos: i,
        node: t,
        update: {
          kind: "mode",
          mode: hpk(f)
        }
      });
    },
    g = f => {
      o !== void 0 && sDm({
        board: o,
        editor: n,
        getPos: i,
        node: t,
        update: {
          kind: "state",
          state: f
        }
      });
    };
  return ern(f_t, {
    className: u.className,
    "data-project-database-node": "true",
    style: u.style,
    children: [ern("div", {
      contentEditable: !1,
      "data-rte-prose-boundary": "",
      className: "glass-1lliihq",
      suppressContentEditableWarning: !0,
      children: [c ? wMt($s, {
        as: "div",
        color: "secondary",
        role: "status",
        size: "sm",
        children: "Loading project tasks\u2026"
      }) : null, o !== void 0 ? ern(UEn, {
        renderLinkContent: r.options.renderLinkContent,
        children: [a.length > 0 ? wMt(dpk, {
          diagnostics: a
        }) : null, wMt(ipk, {
          board: o,
          onLinkClick: h,
          onViewModeChange: p,
          onViewStateChange: g
        })]
      }) : null, o === void 0 && !c ? wMt(upk, {
        diagnostics: a
      }) : null]
    }), wMt(Gbs, {
      className: "glass-1s85apg"
    })]
  });
});
function vpk(e) {
  return e.content?.map(t => t.type === "text" ? t.text ?? "" : "").join("") ?? "";
}
function _pk(e) {
  let t = 0;
  for (const r of e.matchAll(/`+/g)) t = Math.max(t, r[0].length);
  const n = "`".repeat(Math.max(3, t + 1)),
    i = e.endsWith(`
`) ? "" : `
`;
  return `${n}cursor-project
${e}${i}${n}

`;
}
function bpk(e) {
  const t = e.schema.nodes.codeBlock;
  if (t === void 0) return [];
  const n = [];
  return e.doc.descendants((i, r) => {
    i.type === t && i.attrs.language === "cursor-project" && n.push({
      node: i,
      position: r
    });
  }), n;
}
function oDm(e, t) {
  const n = e.schema.nodes.projectDatabase;
  if (n === void 0) return !1;
  const i = bpk(e);
  if (i.length === 0) return !1;
  t.setMeta("addToHistory", !1);
  for (let r = i.length - 1; r >= 0; r -= 1) {
    const s = i[r];
    t.replaceWith(s.position, s.position + s.node.nodeSize, n.create({}, s.node.content.size > 0 ? s.node.content : void 0));
  }
  return !0;
}
var ypk = k2.create({
  name: "projectDatabase",
  group: "block",
  content: "text*",
  inline: !1,
  code: !0,
  marks: "",
  atom: !1,
  defining: !0,
  addOptions() {
    return {};
  },
  renderMarkdown(e) {
    return _pk(vpk(e));
  },
  parseHTML() {
    return [{
      tag: 'pre[data-language="cursor-project"]',
      preserveWhitespace: "full"
    }, {
      tag: 'div[data-type="projectDatabase"]',
      preserveWhitespace: "full"
    }, {
      tag: "pre",
      preserveWhitespace: "full",
      priority: 100,
      getAttrs: e => e instanceof HTMLElement && (e.querySelector("code")?.classList.contains("language-cursor-project") || e.classList.contains("language-cursor-project") || e.getAttribute("data-language") === "cursor-project") ? null : !1
    }];
  },
  renderHTML({
    HTMLAttributes: e
  }) {
    return ["pre", t0(e, {
      "data-language": "cursor-project",
      "data-type": "projectDatabase"
    }), ["code", {
      class: "language-cursor-project"
    }, 0]];
  },
  addNodeView() {
    return Y6t(fpk, {
      ignoreMutation: () => !0
    });
  },
  onCreate() {
    const e = this.editor.state.tr;
    oDm(this.editor.state, e) && this.editor.view.dispatch(e);
  },
  addProseMirrorPlugins() {
    return [new Ydk({
      key: new Xdk("projectDatabaseTransform"),
      appendTransaction(e, t, n) {
        if (!e.some(r => r.docChanged)) return null;
        const i = n.tr;
        return oDm(n, i) ? i : null;
      }
    })];
  }
});
function Spk(e = {}) {
  return {
    name: "projectDatabase",
    extensions: [ypk.configure(e)]
  };
}
I(), hi(), Qt(), bNe();
function kpk(e, t) {
  const n = ik_(e, t);
  if (n !== void 0) return $d.uriToBrowserUri(n.uri).toString(!0);
  const i = URL.parse(e);
  if (i) {
    const s = Ae.parse(i.toString());
    return s.scheme === ft.file || s.scheme === ft.vscodeRemote ? $d.uriToBrowserUri(s).toString(!0) : e;
  }
  if (e.startsWith("//")) return `${ft.https}:${e}`;
  const r = URL.parse(e, t.toString(!0));
  return r ? $d.uriToBrowserUri(Ae.parse(r.toString())).toString(!0) : e;
}
I();
var wpk = "markdown_embedded_project_databases";
function Cpk(e) {
  return e.checkFeatureGate(wpk, {
    disableExposureLog: !1
  });
}
function Tpk(e, t) {
  return t(e), !0;
}
import { jsx as Ict, jsxs as Epk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ipk = (e, t) => daa(e, t, {
    showLinkFavicons: !0
  }),
  xpk = {},
  Apk = [],
  Rpk = new Set(["name", "icon", "color"]);
function Mpk(e, t) {
  return n => {
    const i = t.current?.citationServices;
    i && ihm(e, i)(n);
  };
}
function Dpk(e, t) {
  return n => {
    const i = t.current?.citationServices;
    return i ? ZTS(e, i)(n) : [];
  };
}
function Ppk(e) {
  return t => {
    e.current?.onLinkContextMenu?.(t);
  };
}
function Lpk(e) {
  return {
    resolve: t => e.current?.richLinkPresentationProvider.resolve(t),
    subscribe: (t, n) => e.current?.richLinkPresentationProvider.subscribe?.(t, n) ?? (() => {})
  };
}
function Npk(e) {
  return {
    prepare: t => e.current?.loadProjectDatabase?.prepare(t)
  };
}
function Opk(e) {
  return t => Tpk(t, e);
}
var Fpk = (e, t) => daa(e, t, {
    showAgentAge: !0,
    showLinkFavicons: !0
  }),
  Bpk = {};
function Upk(e, t) {
  return {
    actions: [{
      key: "askAgent",
      group: "chat",
      presentation: "icon-only",
      icon: "agent",
      label: "Ask Agent",
      shortcut: t.askAgentShortcut,
      onAction: ({
        editor: n,
        from: i,
        to: r
      }) => e.current?.onAskAgent?.(n.state.doc.textBetween(i, r, `
`))
    }, {
      key: "askSideChat",
      group: "chat",
      presentation: "icon-only",
      icon: "chat-bubble",
      label: "Ask Sidechat",
      shortcut: t.askSideChatShortcut,
      hidden: !t.showAskSideChat,
      onAction: ({
        editor: n,
        from: i,
        to: r
      }) => e.current?.onAskSideChat?.(n.state.doc.textBetween(i, r, `
`))
    }]
  };
}
function $pk({
  initialMarkdown: e,
  onMarkdownChange: t,
  externalContent: n,
  languageService: i,
  modelService: r,
  openerService: s,
  fileService: o,
  editorService: a,
  workspaceContextService: c,
  clipboardService: l,
  experimentService: u,
  pathService: h,
  resource: p,
  readOnly: g = !1,
  loadProjectDatabase: f,
  onEditorReady: v,
  onEditableTextSelectionFocusChange: b,
  enableFrontmatterUi: y = !1,
  frontmatter: w = xpk,
  frontmatterDuplicateKeys: E = Apk,
  onFrontmatterChange: x,
  onInitialRenderComplete: A,
  onLinkContextMenu: M,
  richLinkPresentationProvider: D = jwS,
  onAskAgent: L,
  onAskSideChat: O,
  askSideChatAvailable: F = !1,
  askAgentShortcut: H,
  askSideChatShortcut: B,
  fileIconVariant: G
}) {
  const [j, q] = bMm(e),
    [z, Y] = bMm(null),
    Z = ije(null),
    X = ije(null),
    K = ije(null),
    Q = ije(new Vdk()),
    te = ije(void 0),
    ee = ije(e),
    ne = ije(!1),
    oe = ije(e),
    ce = Rme(() => Cpk(u), [u]),
    le = Rme(() => bit(p.path) && p.path.endsWith("SKILL.md"), [p]),
    ue = Rme(() => le && u.checkFeatureGate("skill_icon_color", {
      disableExposureLog: !1
    }), [le, u]),
    de = Yin(Ue => {
      te.current?.(), te.current = void 0, Z.current = Ue, v?.(Ue);
      const mt = Ue?.editor;
      if (!mt || !b) {
        b?.(!1);
        return;
      }
      const at = () => {
        const Je = mt.state.selection;
        b(mt.isEditable && mt.view.hasFocus() && h5v(Je));
      };
      mt.on("focus", at), mt.on("blur", at), mt.on("selectionUpdate", at), te.current = () => {
        mt.off("focus", at), mt.off("blur", at), mt.off("selectionUpdate", at), b(!1);
      }, at();
    }, [b, v]),
    pe = Yin(Ue => {
      Y(Ue?.viewportElement ?? null);
    }, []),
    fe = Rme(() => xJh(i), [i]),
    me = Rme(() => ({
      workspaceContextService: c,
      fileService: o,
      openerService: s,
      editorService: a,
      modelService: r,
      languageService: i,
      pathService: h
    }), [c, o, s, a, r, i, h]),
    Ce = ije(void 0);
  Ce.current = {
    citationServices: me,
    onLinkContextMenu: M,
    onAskAgent: L,
    onAskSideChat: O,
    loadProjectDatabase: f,
    richLinkPresentationProvider: D
  }, k1a(() => () => {
    Ce.current = void 0;
  }, []);
  const ye = Rme(() => Mpk(p, Ce), [p]),
    ke = Rme(() => Dpk(p, Ce), [p]),
    Re = M !== void 0,
    Ne = Rme(() => Re ? Ppk(Ce) : void 0, [Re]),
    Ke = Rme(() => Lpk(Ce), []),
    qe = iQe(),
    je = G ?? qe,
    it = Rme(() => Z9v(Ue => kpk(Ue, p)), [p]),
    Ge = Rme(() => M ? (Ue, mt) => {
      Ue.preventDefault(), Ue.stopPropagation(), M({
        href: mt,
        anchor: {
          x: Ue.clientX,
          y: Ue.clientY
        }
      });
    } : void 0, [M]),
    Xe = Rme(() => [yxu({
      tokenizer: fe,
      asyncDebounceMs: 120
    }), LAu(), LBv(), ...(ce ? [Spk({
      loadProjectDatabase: Npk(Ce),
      onLinkClick: Opk(ye),
      renderLinkContent: Fpk
    })] : []), aMu(), fxu({
      onLinkClick: ye,
      onLinkContextMenu: Ne,
      iconProvider: ke,
      fileIconVariant: je,
      richLinkPresentationProvider: Ke
    }), Pxu({
      onLinkClick: ye,
      onLinkContextMenu: Ne
    })], [fe, ce, ye, ke, je, Ne, Ke]),
    Be = Yin(() => Q.current.recordFrontmatterChange(), []),
    dt = L !== void 0,
    et = F && O !== void 0,
    Qe = Rme(() => dt ? Upk(Ce, {
      askAgentShortcut: H,
      askSideChatShortcut: B,
      showAskSideChat: et
    }) : void 0, [H, B, dt, et]),
    lt = Yin(Ue => {
      ne.current = !0, q(Ue), ee.current = Ue, Q.current.recordBodyChange(), t(Ue);
    }, [t]);
  k1a(() => {
    n != null && n !== X.current && (X.current = n, q(n), ee.current = n, oe.current = n, Z.current && Z.current.setMarkdown(n));
  }, [n]), k1a(() => {
    if (ne.current) {
      ne.current = !1, oe.current = j;
      return;
    }
    j !== oe.current && Z.current && (oe.current = j, Z.current.setMarkdown(j));
  }, [j]);
  const xe = Yin(Ue => {
      Ue.target === Ue.currentTarget && Z.current?.focus();
    }, []),
    rt = Yin(Ue => {
      const mt = Ue.target;
      if (!y || !(Di ? Ue.metaKey : Ue.ctrlKey)) return;
      const Je = Ue.key.toLowerCase(),
        ht = Je === "z" && !Ue.shiftKey,
        Ot = Je === "z" && Ue.shiftKey || Je === "y";
      if (!ht && !Ot || mt.closest(".fm-key--editing") !== null || mt.closest(".fm-native-undo-input") !== null || mt.closest(".fm-tags__input") !== null) return;
      Z.current?.flushPendingMarkdownChange();
      const Wt = ht ? "undo" : "redo",
        Ht = Q.current.takeNext(Wt);
      if (!Ht) return;
      if (Ue.preventDefault(), Ue.stopPropagation(), Ht === "frontmatter") {
        (ht ? K.current?.undo() : K.current?.redo()) ? Q.current.recordRoutedAction(Wt, "frontmatter") : Q.current.restoreRoutedAction(Wt, Ht);
        return;
      }
      const Pt = Z.current,
        Kt = Pt?.editor;
      (ht ? Kt?.can().undo() : Kt?.can().redo()) ? (Q.current.recordRoutedAction(Wt, "body"), ht ? Kt.commands.undo() : Kt.commands.redo(), Pt?.flushPendingMarkdownChange()) : Q.current.restoreRoutedAction(Wt, Ht);
    }, [y]);
  return Ict(UEn, {
    onLinkContextMenu: Ge,
    renderLinkContent: Ipk,
    children: Ict("div", {
      className: "markdown-editor-react",
      onKeyDownCapture: rt,
      children: Ict("div", {
        className: "markdown-editor-react__content",
        children: Ict("div", {
          className: "markdown-editor-react__scroll-area-wrapper",
          onClick: xe,
          children: Epk(n0, {
            className: "markdown-editor-react__scroll-area",
            ref: pe,
            children: [y && x && Ict("div", {
              className: "markdown-editor-react__frontmatter-panel",
              children: Ict(wEu, {
                children: Ict(Gdk, {
                  clipboardService: l,
                  duplicateKeys: E,
                  frontmatter: w,
                  hiddenKeys: ue ? Rpk : void 0,
                  knownKeys: le ? jdk : void 0,
                  onChange: x,
                  onUndoableAction: Be,
                  showSkillHeader: ue,
                  undoHandleRef: K
                })
              })
            }), Ict(KRu, {
              chunkedInitialRender: !0,
              className: "markdown-editor-react__richtext",
              contentClassName: "markdown-editor-react__richtext-content",
              debounceMs: 100,
              editable: !g,
              extensions: it,
              formattingToolbar: Bpk,
              initialMarkdown: e,
              onInitialRenderComplete: A,
              onMarkdownChange: lt,
              placeholder: "Start writing...",
              plugins: Xe,
              ref: de,
              selectionScrollContainer: z,
              selectionTooltip: Qe,
              variant: "document"
            })]
          })
        })
      })
    })
  });
}
I(), jxo();
var Hpk = {
    fullContent: "",
    body: "",
    frontmatter: {},
    hasFrontmatter: !1,
    duplicateKeys: [],
    frontmatterEditRejectionRevision: 0
  },
  aDm = /(?:\r?\n)+$/;
function Wpk(e) {
  const t = aDm.exec(e);
  return t ? `
`.repeat(t[0].split(`
`).length - 1) : "";
}
var Gpk = class {
  constructor(e) {
    this.enableFrontmatter = e, this.rawPrefix = "", this.prevFrontmatter = {}, this.snap = Hpk, this.listeners = new Set(), this.frontmatterEditRejectionRevision = 0, this.subscribe = t => (this.listeners.add(t), () => {
      this.listeners.delete(t);
    }), this.getSnapshot = () => this.snap;
  }
  emit() {
    for (const e of this.listeners) e();
  }
  setSnapshot(e, t, n, i) {
    this.snap = {
      fullContent: this.rawPrefix ? this.rawPrefix + e : e,
      body: e,
      frontmatter: t,
      hasFrontmatter: n,
      duplicateKeys: i,
      frontmatterEditRejectionRevision: this.frontmatterEditRejectionRevision
    };
  }
  rejectFrontmatterEdit() {
    return this.frontmatterEditRejectionRevision++, this.setSnapshot(this.snap.body, this.snap.frontmatter, this.snap.hasFrontmatter, this.snap.duplicateKeys), this.emit(), this.snap.fullContent;
  }
  load(e) {
    if (this.enableFrontmatter) {
      const t = _zt(e);
      if (t.hasFrontmatter) return this.rawPrefix = e.slice(0, e.length - t.body.length), this.prevFrontmatter = t.frontmatter, this.setSnapshot(t.body, t.frontmatter, !0, t.duplicateKeys ?? []), this.emit(), this.snap;
    }
    return this.rawPrefix = "", this.prevFrontmatter = {}, this.setSnapshot(e, {}, !1, []), this.emit(), this.snap;
  }
  setBody(e) {
    return this.setSnapshot(e.replace(aDm, "") + Wpk(this.snap.body), this.snap.frontmatter, this.snap.hasFrontmatter, this.snap.duplicateKeys), this.emit(), this.snap.fullContent;
  }
  setFrontmatter(e) {
    if (!this.snap.hasFrontmatter) {
      this.rawPrefix = Ntr(e);
      const a = _zt(this.rawPrefix + this.snap.body);
      return this.prevFrontmatter = a.frontmatter, this.setSnapshot(a.body, a.frontmatter, a.hasFrontmatter, a.duplicateKeys ?? []), this.emit(), this.snap.fullContent;
    }
    const t = new Set(EAh(this.rawPrefix)),
      n = Object.keys(this.prevFrontmatter),
      i = Object.keys(e),
      r = n.length !== i.length || n.some((a, c) => a !== i[c]),
      s = Object.keys(e).filter(a => this.prevFrontmatter[a] !== e[a]);
    if (t.size > 0 && (r || s.some(a => t.has(a)))) return this.rejectFrontmatterEdit();
    this.rawPrefix = S0_(this.rawPrefix, this.prevFrontmatter, e);
    const o = _zt(this.rawPrefix + this.snap.body);
    return this.prevFrontmatter = e, this.setSnapshot(this.snap.body, e, this.snap.hasFrontmatter, o.duplicateKeys ?? []), this.emit(), this.snap.fullContent;
  }
};
hZt(), Wi(), Gl(), El(), lo(), ul(), di(), $i(), Lp(), Ks(), wi(), jc(), tr(), ea(), sE(), H2(), jr(), Tu(), I(), mi(), Il(), hi(), gH();
var jpk = /^[a-zA-Z]:[\\/]/u;
function Vpk(e, t) {
  if (t(e)) return "agent";
  const n = e.trim();
  if (jpk.test(n)) return "file";
  try {
    const i = new URL(n).protocol.toLowerCase();
    return i === `${ft.http}:` || i === `${ft.https}:` ? "http" : i === `${ft.file}:` || i === `${ft.vscodeRemote}:` || i === `${ft.vscodeUserData}:` ? "file" : "resource";
  } catch {
    return tHt(n) ? "file" : "resource";
  }
}
function xct({
  id: e,
  label: t,
  run: n,
  beforeAction: i
}) {
  return {
    id: e,
    label: t,
    run: async () => {
      i?.(), await n();
    }
  };
}
function qpk({
  href: e,
  kind: t,
  services: n,
  includeBrowserActionsForResources: i = !1,
  opensInGlassPrPanel: r = !1,
  beforeAction: s,
  websiteUrl: o
}) {
  const a = [];
  if (t === "agent") {
    const c = gTe(e),
      l = c ? a2h(c, o) : e;
    return c && a.push(xct({
      id: "openAgent",
      label: "Open Agent",
      run: () => n.openerService.open(j1t(c), {
        fromUserGesture: !0
      }),
      beforeAction: s
    })), a.push(xct({
      id: "copyLink",
      label: "Copy Link",
      run: () => n.clipboardService.writeText(l),
      beforeAction: s
    })), a;
  }
  return t === "http" && gzi(e) ? (a.push(xct({
    id: "openCanvas",
    label: "Open Canvas",
    run: () => n.openerService.open(e, {
      fromUserGesture: !0
    }),
    beforeAction: s
  }), xct({
    id: "openExternal",
    label: "Open in External Browser",
    run: () => {
      try {
        n.analyticsService.trackEvent("browser.openedExternal");
      } catch {}
      return n.openerService.open(e, {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    beforeAction: s
  }), xct({
    id: "copyLink",
    label: "Copy Link",
    run: () => n.clipboardService.writeText(e),
    beforeAction: s
  })), a) : ((t === "http" || t === "resource" && i) && (r || a.push(xct({
    id: Xkr,
    label: jaa,
    run: () => n.commandService.executeCommand("workbench.action.openBrowserEditor", {
      url: e,
      reuseExistingUrlTab: !0
    }),
    beforeAction: s
  })), a.push(xct({
    id: "openExternal",
    label: "Open in External Browser",
    run: () => {
      try {
        n.analyticsService.trackEvent("browser.openedExternal");
      } catch {}
      return n.openerService.open(e, {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    beforeAction: s
  }))), a.push(xct({
    id: "copyLink",
    label: "Copy Link",
    run: () => n.clipboardService.writeText(e),
    beforeAction: s
  })), a);
}
gH(), oXt(), Mrt(), I(), mi(), gn(), I(), mi(), PM();
var cDm = 64 * 1024,
  _xe = Pe.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/, "Expected a stable ID containing only letters, numbers, dots, underscores, or hyphens"),
  zpk = Pe.union([Pe.string().max(K5.textPropertyValueCharacters), Pe.number().finite(), Pe.boolean(), Pe.array(_xe).max(K5.multiSelectValuesPerProperty)]),
  Kpk = Pe.object({
    id: _xe,
    title: Pe.string().max(K5.projectTitleCharacters).refine(e => e.trim().length > 0, {
      message: "Task title must be a non-empty string"
    }),
    subtitle: Pe.string().max(K5.taskSubtitleCharacters).optional(),
    status: _xe,
    order: Pe.number().finite().optional()
  }).strict(),
  Ypk = Pe.record(_xe, zpk).refine(e => Object.keys(e).length <= K5.propertyValuesPerTask, {
    message: `Task properties must contain at most ${K5.propertyValuesPerTask} values`
  }),
  U1a = new Set(["id", "title", "subtitle", "status", "order"]),
  Xpk = new Map([...U1a].map(e => [e.toLowerCase(), e])),
  Zpk = Pe.object({
    default: Pe.enum(["board", "list", "grid"]),
    groupBy: _xe,
    groupOrder: Pe.array(_xe).max(K5.optionsPerProperty).optional(),
    statusStages: Pe.array(_xe).max(K5.optionsPerProperty).optional(),
    order: Pe.object({
      property: _xe,
      direction: Pe.enum(["asc", "desc"])
    }).strict().optional(),
    filter: Pe.object({
      property: _xe,
      operator: _xe,
      value: Pe.union([Pe.string().max(K5.textPropertyValueCharacters), Pe.number().finite(), Pe.boolean(), Pe.null()])
    }).strict().optional()
  }).strict(),
  Qpk = Pe.object({
    version: Pe.literal(2),
    source: Pe.object({
      directory: Pe.string().max(512)
    }).strict(),
    view: Zpk,
    statuses: Pe.record(Pe.string(), Pe.unknown()).optional()
  }).strict();
function oie(e, t = [], n = "error", i = "schema") {
  return {
    code: i,
    message: e,
    path: t,
    severity: n
  };
}
function Act(e, t, n = []) {
  return oie(`${e.path}: ${t}`, [e.path, ...n], "warning");
}
function $1a(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Jpk(e) {
  const t = e.split("/");
  return e.length > 0 && !e.startsWith("/") && !e.startsWith("\\") && !/^[A-Za-z]:/.test(e) && !e.includes("\\") && !e.includes("\0") && t.every(n => n.length > 0 && n !== "." && n !== "..");
}