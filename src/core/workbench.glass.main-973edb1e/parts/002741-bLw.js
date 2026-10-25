function bLw({
  board: t,
  groupingBaseline: e,
  state: n,
  onStateChange: i
}) {
  const r = t.config.propertyDefinitions,
    s = n.filter === void 0 ? void 0 : r.find(h => h.id === n.filter?.propertyId),
    o = n.filter === void 0 ? [] : Ztc(t, n.filter.propertyId),
    a = n.groupBy !== e || n.sort !== void 0 || n.filter !== void 0,
    l = h => {
      i({
        ...n,
        sort: {
          propertyId: h,
          direction: n.sort?.direction ?? "asc"
        }
      });
    },
    c = h => {
      n.sort !== void 0 && i({
        ...n,
        sort: {
          ...n.sort,
          direction: h
        }
      });
    },
    u = h => {
      i({
        ...n,
        filter: zNw(t, h)
      });
    },
    d = h => {
      if (n.filter === void 0) return;
      const p = Y4i(h, n.filter.value) ? n.filter.value : o.find(f => Y4i(h, f.value))?.value;
      p !== void 0 && i({
        ...n,
        filter: {
          ...n.filter,
          operator: h,
          value: p
        }
      });
    };
  return cen(mn, {
    closeOnSelect: !1,
    children: [wU(mn.Trigger, {
      children: wU(co, {
        "aria-label": "Database View Options",
        icon: "sliders",
        indicatorDot: a,
        rounded: !0,
        size: "sm",
        variant: "secondary"
      })
    }), cen(mn.Content, {
      "aria-label": "Database View Options",
      children: [wU(J4i, {
        ariaLabel: "Grouping Options",
        label: "Grouping",
        children: wU(_Lw, {
          ariaLabel: "Grouping property",
          definitions: r,
          onSelect: h => i({
            ...n,
            groupBy: h
          }),
          selectedPropertyId: n.groupBy
        })
      }), cen(J4i, {
        ariaLabel: "Ordering Options",
        label: "Ordering",
        children: [wU(mn.Section, {
          title: "Property",
          children: cen(mn.RadioGroup, {
            "aria-label": "Ordering property",
            onValueChange: h => {
              if (h === e9i) {
                i({
                  ...n,
                  sort: void 0
                });
                return;
              }
              l(h);
            },
            value: n.sort?.propertyId ?? e9i,
            children: [wU(mn.RadioItem, {
              value: e9i,
              children: "No Ordering"
            }), r.map(h => wU(mn.RadioItem, {
              value: h.id,
              children: h.name
            }, h.id))]
          })
        }), wU(mn.Section, {
          title: "Direction",
          children: wU(mn.RadioGroup, {
            "aria-label": "Ordering direction",
            disabled: n.sort === void 0,
            onValueChange: h => {
              (h === "asc" || h === "desc") && c(h);
            },
            value: n.sort?.direction ?? e9i,
            children: f2v.map(h => wU(mn.RadioItem, {
              value: h,
              children: h === "asc" ? "Ascending" : "Descending"
            }, h))
          })
        })]
      }), wU(J4i, {
        ariaLabel: "Filter Properties",
        label: "Filter",
        children: cen(mn.RadioGroup, {
          "aria-label": "Filter property",
          onValueChange: h => {
            if (h === wMs) {
              i({
                ...n,
                filter: void 0
              });
              return;
            }
            u(h);
          },
          value: n.filter?.propertyId ?? wMs,
          children: [wU(mn.RadioItem, {
            value: wMs,
            children: "No Filter"
          }), r.map(h => wU(mn.RadioItem, {
            value: h.id,
            children: h.name
          }, h.id))]
        })
      }), n.filter !== void 0 && s !== void 0 ? cen(gLw, {
        children: [wU(J4i, {
          ariaLabel: "Filter Operators",
          label: "Filter Operator",
          children: wU(mn.RadioGroup, {
            "aria-label": "Filter operator",
            onValueChange: d,
            value: n.filter.operator,
            children: _Ms(s).map(h => wU(mn.RadioItem, {
              value: h,
              children: vLw(h)
            }, h))
          })
        }), wU(J4i, {
          ariaLabel: "Filter Values",
          label: "Filter Value",
          children: wU(mn.RadioGroup, {
            "aria-label": "Filter value",
            onValueChange: h => {
              if (n.filter === void 0) return;
              const p = o.find(f => f.key === h);
              p !== void 0 && i({
                ...n,
                filter: {
                  ...n.filter,
                  value: p.value
                }
              });
            },
            value: n.filter === void 0 ? void 0 : Qtc(n.filter.value),
            children: o.map(h => wU(mn.RadioItem, {
              disabled: n.filter !== void 0 && !Y4i(n.filter.operator, h.value),
              value: h.key,
              children: h.label
            }, h.key))
          })
        })]
      }) : null]
    })]
  });
}
var f2v,
  e9i,
  wMs,
  yLw = L({
    "ProjectDatabaseControls.react.js"() {
      "use strict";

      E(), Rt(), bMs(), f2v = ["asc", "desc"], e9i = "", wMs = "";
    }
  });
function SLw(t) {
  if (t.hostHeight <= 0 || t.overlayHeight <= 0) return {
    kind: "unmeasured"
  };
  const e = t.hostTop + t.hostHeight,
    n = Math.min(e, t.portBottom) - t.inset,
    i = Math.max(t.hostTop, t.portTop);
  return n - i < t.overlayHeight ? {
    kind: "hidden"
  } : {
    kind: "pinned",
    top: n - t.overlayHeight - t.hostTop
  };
}
function g2v(t, e) {
  switch (e.kind) {
    case "unmeasured":
      t.style.removeProperty("top"), t.style.removeProperty("bottom"), t.style.removeProperty("visibility");
      return;
    case "hidden":
      t.style.visibility = "hidden";
      return;
    case "pinned":
      t.style.visibility = "", t.style.top = `${e.top}px`, t.style.bottom = "auto";
      return;
  }
}
function v2v(t, e, n) {
  const i = Number.parseFloat(t.getPropertyValue(e));
  return Number.isFinite(i) ? i : n;
}
function kLw(t) {
  const e = Vc(t) && t.getAttribute("data-project-surface") === "kanban" ? t : t.querySelector('[data-project-surface="kanban"]');
  if (e === null) return;
  const n = e.querySelector(':scope > .ui-scroll-area__scrollbar[data-orientation="horizontal"]');
  if (n !== null) return n.setAttribute("data-project-database-board-overlay", "true"), {
    host: e,
    overlay: n
  };
}
function wLw(t) {
  const e = [],
    n = Qr(t);
  let i = t.parentElement;
  for (; i !== null;) {
    const r = n.getComputedStyle(i).overflowY;
    (r === "auto" || r === "scroll" || r === "overlay") && e.push(i), i = i.parentElement;
  }
  return e;
}
function CLw(t) {
  const e = kLw(t);
  if (e === void 0) return;
  const {
      host: n,
      overlay: i
    } = e,
    r = Qr(n),
    s = wLw(n),
    o = () => {
      const u = n.getBoundingClientRect(),
        d = r.getComputedStyle(n),
        h = v2v(d, "--scrollbar-size", i.offsetHeight || 6),
        p = v2v(d, "--scrollbar-inset", 1),
        f = s.at(0),
        g = f === void 0 ? {
          top: 0,
          bottom: r.innerHeight
        } : f.getBoundingClientRect();
      g2v(i, SLw({
        hostTop: u.top,
        hostHeight: u.height,
        portTop: g.top,
        portBottom: g.bottom,
        overlayHeight: h,
        inset: p
      }));
    },
    a = [...s, r];
  for (const u of a) u.addEventListener("scroll", o, {
    passive: !0
  });
  r.addEventListener("resize", o);
  const l = r.ResizeObserver,
    c = typeof l > "u" ? null : new l(o);
  c?.observe(n);
  for (const u of s) c?.observe(u);
  return o(), () => {
    for (const u of a) u.removeEventListener("scroll", o);
    r.removeEventListener("resize", o), c?.disconnect(), g2v(i, {
      kind: "unmeasured"
    });
  };
}
var TLw = L({
  "pinHorizontalOverlay.js"() {
    "use strict";

    E(), qn();
  }
});
import { useLayoutEffect as ELw, useMemo as CMs, useRef as ILw, useState as xLw } from "./react-runtime/react/esm-index-production.js";
import { jsx as v6n, jsxs as TMs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ALw(t) {
  return t === "list" || t === "grid" ? t : "kanban";
}
function RLw(t) {
  return t === "kanban" || t === "list" || t === "grid";
}
function _2v({
  board: t,
  ...e
}) {
  return v6n(PLw, {
    board: t,
    ...e
  }, t.config.id);
}
function PLw({
  board: t,
  hiddenKanbanGroupLabels: e,
  onLinkClick: n,
  onViewModeChange: i,
  onViewStateChange: r
}) {
  const [s] = xLw(() => t.config.view.groupBy),
    o = ALw(t.config.defaultViewMode),
    a = CMs(() => Jtc(t, BRv(t)), [t]),
    l = CMs(() => URv(t, a), [t, a]),
    c = CMs(() => {
      if (e === void 0 || e.size === 0) return l;
      const _ = l.config.view.groupOrder.filter(b => !e.has(WNw(l, b).label));
      return _.length === l.config.view.groupOrder.length ? l : {
        ...l,
        config: {
          ...l.config,
          view: {
            ...l.config.view,
            groupOrder: _
          }
        }
      };
    }, [e, l]),
    u = CMs(() => QNw(t), [t]),
    d = _ => {
      RLw(_) && i(_);
    },
    {
      handleMarqueePointerDown: h,
      marqueeOverlay: p
    } = U0h(l.config.id),
    f = ILw(null),
    g = _ => {
      _.target instanceof Element && _.target.closest("[data-project-database-board-overlay]") || h(_);
    };
  return ELw(() => {
    if (o !== "kanban") return;
    const _ = f.current;
    if (_ !== null) return CLw(_);
  }, [c, o]), TMs("section", {
    "aria-label": t.config.title,
    "data-project-database-view": !0,
    className: "glass-78zum5 glass-9f619 glass-h8yej3 glass-euugli glass-dt5ytf glass-1plvlek glass-ryxfnj glass-19snzy6 glass-14q74kp glass-jbqb8w glass-1wd3ewq glass-1acoasx",
    children: [TMs("header", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1qughib glass-1oot3zn glass-14q74kp glass-1xlntvz glass-so031l glass-1q0q8m5 glass-17fyfba",
      children: [v6n(Jt, {
        "aria-level": 2,
        as: "div",
        color: "primary",
        role: "heading",
        size: "lg",
        weight: "medium",
        className: "glass-78zum5 glass-euugli glass-12lumcd glass-6s0dn4 glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak",
        children: t.config.title
      }), TMs("div", {
        className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-ehausa",
        children: [v6n(iha, {
          mode: o,
          modes: rha,
          onModeChange: d
        }), v6n(bLw, {
          board: t,
          groupingBaseline: s,
          onStateChange: r,
          state: a
        })]
      })]
    }), TMs("div", {
      onPointerDown: g,
      ref: f,
      className: "glass-78zum5 glass-euugli glass-dt5ytf",
      children: [p, o === "kanban" ? v6n(Twa, {
        board: c,
        columnScrollMode: "expand",
        dependencyGraph: u,
        onLinkClick: n
      }) : v6n(j7r, {
        board: l,
        dependencyGraph: u,
        layout: o,
        onLinkClick: n,
        scrollMode: "expand"
      })]
    })]
  });
}
var b2v = L({
  "ProjectDatabaseView.react.js"() {
    "use strict";

    E(), Rt(), bMs(), HRv(), Xtc(), yLw(), TLw(), mMs();
  }
});
import { memo as MLw, useEffect as DLw, useMemo as cnc, useState as NLw } from "./react-runtime/react/esm-index-production.js";
import { jsx as uen, jsxs as _6n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LLw(t) {
  return t.length === 0 ? null : t.reduce((e, n) => typeof n == "number" ? `${e}[${n}]` : e.length === 0 ? n : `${e}.${n}`, "");
}
function OLw(t) {
  const e = t.line === void 0 || t.column === void 0 ? null : `line ${t.line}, column ${t.column}`,
    n = LLw(t.path);
  return [e, n, t.message].filter(Boolean).join(": ");
}
function FLw({
  diagnostics: t
}) {
  const e = t.slice(0, k2v),
    n = t.length - e.length;
  return _6n("div", {
    "data-project-database-invalid": !0,
    role: "alert",
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-19snzy6 glass-14q74kp glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-17ixhvu glass-139d7f glass-13p3lw4 glass-1oob0i6 glass-1m7fhj7 glass-1xnwcy6",
    children: [uen(Jt, {
      as: "h2",
      size: "md",
      weight: "medium",
      className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak",
      children: "Project Database Could Not Be Rendered"
    }), e.map(i => uen(Jt, {
      as: "div",
      color: "secondary",
      "data-testid": "project-database-diagnostic",
      size: "sm",
      className: "glass-j0a0fe",
      children: OLw(i)
    }, `${i.code}:${i.path.join(".")}:${i.message}`)), n > 0 ? _6n(Jt, {
      as: "div",
      color: "secondary",
      "data-testid": "project-database-diagnostic-overflow",
      size: "sm",
      children: [n, " more", " ", n === 1 ? "diagnostic" : "diagnostics"]
    }) : null]
  });
}
function BLw({
  diagnostics: t
}) {
  const e = t.slice(0, w2v),
    n = t.length - e.length,
    i = t.length === 1 ? "Warning" : `${t.length} warnings`,
    r = e.map(s => s.message);
  return n > 0 && r.push(`${n} more ${n === 1 ? "warning" : "warnings"}`), _6n(Jt, {
    as: "div",
    color: "yellow-secondary",
    "data-project-database-warnings": !0,
    role: "status",
    size: "sm",
    className: "glass-1vnbkiq glass-f6zju3 glass-196pc8s glass-cnij5n glass-22095l glass-yumdvf glass-1t7ytsu glass-vthqh glass-1e1y6u3 glass-1xvwvse glass-j0a0fe",
    children: [i, ": ", r.join(" \xB7 ")]
  });
}
function y2v({
  board: t,
  editor: e,
  getPos: n,
  node: i,
  update: r
}) {
  e.commands.command(({
    tr: s
  }) => {
    const o = n();
    if (typeof o != "number") return !1;
    const a = s.doc.nodeAt(o);
    if (a === null || a.type !== i.type) return !1;
    const l = a.textContent,
      c = p2v(l, t, r);
    return c === l ? !1 : (s.replaceWith(o + 1, o + a.nodeSize - 1, a.type.schema.text(c)), !0);
  });
}
function ULw(t) {
  return t === "kanban" ? "board" : t;
}
function jLw(t) {
  const e = Jtc(t, BRv(t));
  return URv(t, e).config.view.groupOrder.length;
}
function $Lw(t) {
  return {
    severity: "error",
    code: "source-unavailable",
    message: t,
    path: []
  };
}
function HLw({
  loader: t,
  source: e
}) {
  const n = cnc(() => t?.prepare(e), [t, e]),
    i = cnc(() => n === void 0 ? SMs(e) : void 0, [n, e]),
    [r, s] = NLw({
      request: void 0,
      result: void 0
    });
  if (DLw(() => {
    if (n === void 0) return;
    let l = !0;
    return (async () => {
      try {
        const c = await n();
        l && s({
          request: n,
          result: c
        });
      } catch {
        l && s({
          request: n,
          result: {
            kind: "invalid",
            diagnostics: [$Lw("Project task directory could not be loaded")]
          }
        });
      }
    })(), () => {
      l = !1;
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
function WLw(t) {
  return t.content?.map(e => e.type === "text" ? e.text ?? "" : "").join("") ?? "";
}
function GLw(t) {
  let e = 0;
  for (const r of t.matchAll(/`+/g)) e = Math.max(e, r[0].length);
  const n = "`".repeat(Math.max(3, e + 1)),
    i = t.endsWith(`
`) ? "" : `
`;
  return `${n}cursor-project
${t}${i}${n}

`;
}
function qLw(t) {
  const e = t.schema.nodes.codeBlock;
  if (e === void 0) return [];
  const n = [];
  return t.doc.descendants((i, r) => {
    i.type === e && i.attrs.language === "cursor-project" && n.push({
      node: i,
      position: r
    });
  }), n;
}
function S2v(t, e) {
  const n = t.schema.nodes.projectDatabase;
  if (n === void 0) return !1;
  const i = qLw(t);
  if (i.length === 0) return !1;
  e.setMeta("addToHistory", !1);
  for (let r = i.length - 1; r >= 0; r -= 1) {
    const s = i[r];
    e.replaceWith(s.position, s.position + s.node.nodeSize, n.create({}, s.node.content.size > 0 ? s.node.content : void 0));
  }
  return !0;
}
var k2v,
  w2v,
  C2v,
  T2v,
  E2v,
  I2v = L({
    "ProjectDatabaseNode.react.js"() {
      "use strict";

      E(), Rt(), mMs(), bMs(), lnc(), m2v(), b2v(), k2v = 5, w2v = 2, C2v = {
        node: {
          k1xSpc: "glass-1lliihq",
          $$css: !0
        }
      }, T2v = MLw(function ({
        node: e,
        editor: n,
        getPos: i,
        extension: r
      }) {
        const s = e.textContent,
          {
            board: o,
            diagnostics: a,
            loading: l
          } = HLw({
            loader: r.options.loadProjectDatabase,
            source: s
          }),
          c = cnc(() => {
            if (!(o === void 0 || o.config.defaultViewMode === "list" || o.config.defaultViewMode === "grid")) return I2h(jLw(o));
          }, [o]),
          u = LRv({
            rootClass: "ui-project-database-node",
            stylexStyles: C2v.node,
            style: c === void 0 ? void 0 : {
              "--project-database-board-min-width": `${c}px`
            }
          }),
          d = r.options.onLinkClick,
          h = f => {
            o !== void 0 && y2v({
              board: o,
              editor: n,
              getPos: i,
              node: e,
              update: {
                kind: "mode",
                mode: ULw(f)
              }
            });
          },
          p = f => {
            o !== void 0 && y2v({
              board: o,
              editor: n,
              getPos: i,
              node: e,
              update: {
                kind: "state",
                state: f
              }
            });
          };
        return _6n(Tit, {
          className: u.className,
          "data-project-database-node": "true",
          style: u.style,
          children: [_6n("div", {
            contentEditable: !1,
            "data-rte-prose-boundary": "",
            className: "glass-1lliihq",
            suppressContentEditableWarning: !0,
            children: [l ? uen(Jt, {
              as: "div",
              color: "secondary",
              role: "status",
              size: "sm",
              children: "Loading project tasks\u2026"
            }) : null, o !== void 0 ? _6n(frt, {
              renderLinkContent: r.options.renderLinkContent,
              children: [a.length > 0 ? uen(BLw, {
                diagnostics: a
              }) : null, uen(_2v, {
                board: o,
                onLinkClick: d,
                onViewModeChange: h,
                onViewStateChange: p
              })]
            }) : null, o === void 0 && !l ? uen(FLw, {
              diagnostics: a
            }) : null]
          }), uen(Hdi, {
            className: "glass-1s85apg"
          })]
        });
      }), E2v = B6.create({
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
        renderMarkdown(t) {
          return GLw(WLw(t));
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
            getAttrs: t => t instanceof HTMLElement && (t.querySelector("code")?.classList.contains("language-cursor-project") || t.classList.contains("language-cursor-project") || t.getAttribute("data-language") === "cursor-project") ? null : !1
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["pre", UT(t, {
            "data-language": "cursor-project",
            "data-type": "projectDatabase"
          }), ["code", {
            class: "language-cursor-project"
          }, 0]];
        },
        addNodeView() {
          return LSt(T2v, {
            ignoreMutation: () => !0
          });
        },
        onCreate() {
          const t = this.editor.state.tr;
          S2v(this.editor.state, t) && this.editor.view.dispatch(t);
        },
        addProseMirrorPlugins() {
          return [new MRv({
            key: new DRv("projectDatabaseTransform"),
            appendTransaction(t, e, n) {
              if (!t.some(r => r.docChanged)) return null;
              const i = n.tr;
              return S2v(n, i) ? i : null;
            }
          })];
        }
      });
    }
  });
function zLw(t = {}) {
  return {
    name: "projectDatabase",
    extensions: [E2v.configure(t)]
  };
}
var VLw = L({
  "ProjectDatabasePlugin.js"() {
    "use strict";

    E(), I2v(), I2v();
  }
});
function KLw(t, e) {
  const n = Lqk(t, e);
  if (n !== void 0) return Gp.uriToBrowserUri(n.uri).toString(!0);
  const i = URL.parse(t);
  if (i) {
    const s = st.parse(i.toString());
    return s.scheme === Mt.file || s.scheme === Mt.vscodeRemote ? Gp.uriToBrowserUri(s).toString(!0) : t;
  }
  if (t.startsWith("//")) return `${Mt.https}:${t}`;
  const r = URL.parse(t, e.toString(!0));
  return r ? Gp.uriToBrowserUri(st.parse(r.toString())).toString(!0) : t;
}
var YLw = L({
  "markdownImageSrc.js"() {
    "use strict";

    E(), Yi(), Sn(), Bbe();
  }
});
function XLw(t) {
  return t.checkFeatureGate(x2v, {
    disableExposureLog: !1
  });
}
function QLw(t, e) {
  return e(t), !0;
}
var x2v,
  ZLw = L({
    "markdownEditorProjectDatabase.js"() {
      "use strict";

      E(), x2v = "markdown_embedded_project_databases";
    }
  }),
  JLw = L({
    "MarkdownEditorReact.css"() {}
  });
import { useCallback as b6n, useEffect as unc, useMemo as lEe, useRef as adt, useState as A2v } from "./react-runtime/react/esm-index-production.js";
import { jsx as YRt, jsxs as eOw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tOw(t, e) {
  return n => {
    const i = e.current?.citationServices;
    i && cgv(t, i)(n);
  };
}
function nOw(t, e) {
  return n => {
    const i = e.current?.citationServices;
    return i ? zyw(t, i)(n) : [];
  };
}
function iOw(t) {
  return e => {
    t.current?.onLinkContextMenu?.(e);
  };
}
function rOw(t) {
  return {
    resolve: e => t.current?.richLinkPresentationProvider.resolve(e),
    subscribe: (e, n) => t.current?.richLinkPresentationProvider.subscribe?.(e, n) ?? (() => {})
  };
}
function sOw(t) {
  return {
    prepare: e => t.current?.loadProjectDatabase?.prepare(e)
  };
}
function oOw(t) {
  return e => QLw(e, t);
}
function aOw(t, e) {
  return {
    actions: [{
      key: "askAgent",
      group: "chat",
      presentation: "icon-only",
      icon: "agent",
      label: "Ask Agent",
      shortcut: e.askAgentShortcut,
      onAction: ({
        editor: n,
        from: i,
        to: r
      }) => t.current?.onAskAgent?.(n.state.doc.textBetween(i, r, `
`))
    }, {
      key: "askSideChat",
      group: "chat",
      presentation: "icon-only",
      icon: "chat-bubble",
      label: "Ask Sidechat",
      shortcut: e.askSideChatShortcut,
      hidden: !e.showAskSideChat,
      onAction: ({
        editor: n,
        from: i,
        to: r
      }) => t.current?.onAskSideChat?.(n.state.doc.textBetween(i, r, `
`))
    }]
  };
}
function lOw({
  initialMarkdown: t,
  onMarkdownChange: e,
  externalContent: n,
  languageService: i,
  modelService: r,
  openerService: s,
  fileService: o,
  editorService: a,
  workspaceContextService: l,
  clipboardService: c,
  experimentService: u,
  pathService: d,
  resource: h,
  readOnly: p = !1,
  loadProjectDatabase: f,
  onEditorReady: g,
  onEditableTextSelectionFocusChange: _,
  enableFrontmatterUi: b = !1,
  frontmatter: y = P2v,
  frontmatterDuplicateKeys: S = M2v,
  onFrontmatterChange: k,
  onInitialRenderComplete: w,
  onLinkContextMenu: T,
  richLinkPresentationProvider: I = mKl,
  onAskAgent: A,
  onAskSideChat: P,
  askSideChatAvailable: M = !1,
  askAgentShortcut: N,
  askSideChatShortcut: O,
  fileIconVariant: U
}) {
  const [j, $] = A2v(t),
    [H, W] = A2v(null),
    z = adt(null),
    K = adt(null),
    G = adt(null),
    Y = adt(new PRv()),
    Q = adt(void 0),
    X = adt(t),
    ee = adt(!1),
    te = adt(t),
    ie = lEe(() => XLw(u), [u]),
    re = lEe(() => Qat(h.path) && h.path.endsWith("SKILL.md"), [h]),
    se = lEe(() => re && u.checkFeatureGate("skill_icon_color", {
      disableExposureLog: !1
    }), [re, u]),
    oe = b6n(Le => {
      Q.current?.(), Q.current = void 0, z.current = Le, g?.(Le);
      const qe = Le?.editor;
      if (!qe || !_) {
        _?.(!1);
        return;
      }
      const Ue = () => {
        const Pe = qe.state.selection;
        _(qe.isEditable && qe.view.hasFocus() && Xzp(Pe));
      };
      qe.on("focus", Ue), qe.on("blur", Ue), qe.on("selectionUpdate", Ue), Q.current = () => {
        qe.off("focus", Ue), qe.off("blur", Ue), qe.off("selectionUpdate", Ue), _(!1);
      }, Ue();
    }, [_, g]),
    le = b6n(Le => {
      W(Le?.viewportElement ?? null);
    }, []),
    ce = lEe(() => dTl(i), [i]),
    ae = lEe(() => ({
      workspaceContextService: l,
      fileService: o,
      openerService: s,
      editorService: a,
      modelService: r,
      languageService: i,
      pathService: d
    }), [l, o, s, a, r, i, d]),
    de = adt(void 0);
  de.current = {
    citationServices: ae,
    onLinkContextMenu: T,
    onAskAgent: A,
    onAskSideChat: P,
    loadProjectDatabase: f,
    richLinkPresentationProvider: I
  }, unc(() => () => {
    de.current = void 0;
  }, []);
  const ue = lEe(() => tOw(h, de), [h]),
    pe = lEe(() => nOw(h, de), [h]),
    me = T !== void 0,
    fe = lEe(() => me ? iOw(de) : void 0, [me]),
    be = lEe(() => rOw(de), []),
    ge = AWe(),
    _e = U ?? ge,
    Ee = lEe(() => TKp(Le => KLw(Le, h)), [h]),
    ye = lEe(() => T ? (Le, qe) => {
      Le.preventDefault(), Le.stopPropagation(), T({
        href: qe,
        anchor: {
          x: Le.clientX,
          y: Le.clientY
        }
      });
    } : void 0, [T]),
    Te = lEe(() => [jKr({
      tokenizer: ce,
      asyncDebounceMs: 120
    }), fYr(), Dzp(), ...(ie ? [zLw({
      loadProjectDatabase: sOw(de),
      onLinkClick: oOw(ue),
      renderLinkContent: N2v
    })] : []), SYr(), BKr({
      onLinkClick: ue,
      onLinkContextMenu: fe,
      iconProvider: pe,
      fileIconVariant: _e,
      richLinkPresentationProvider: be
    }), eYr({
      onLinkClick: ue,
      onLinkContextMenu: fe
    })], [ce, ie, ue, pe, _e, fe, be]),
    Ce = b6n(() => Y.current.recordFrontmatterChange(), []),
    De = A !== void 0,
    Re = M && P !== void 0,
    Me = lEe(() => De ? aOw(de, {
      askAgentShortcut: N,
      askSideChatShortcut: O,
      showAskSideChat: Re
    }) : void 0, [N, O, De, Re]),
    Fe = b6n(Le => {
      ee.current = !0, $(Le), X.current = Le, Y.current.recordBodyChange(), e(Le);
    }, [e]);
  unc(() => {
    n != null && n !== K.current && (K.current = n, $(n), X.current = n, te.current = n, z.current && z.current.setMarkdown(n));
  }, [n]), unc(() => {
    if (ee.current) {
      ee.current = !1, te.current = j;
      return;
    }
    j !== te.current && z.current && (te.current = j, z.current.setMarkdown(j));
  }, [j]);
  const we = b6n(Le => {
      Le.target === Le.currentTarget && z.current?.focus();
    }, []),
    $e = b6n(Le => {
      const qe = Le.target;
      if (!b || !(vr ? Le.metaKey : Le.ctrlKey)) return;
      const Pe = Le.key.toLowerCase(),
        Oe = Pe === "z" && !Le.shiftKey,
        Je = Pe === "z" && Le.shiftKey || Pe === "y";
      if (!Oe && !Je || qe.closest(".fm-key--editing") !== null || qe.closest(".fm-native-undo-input") !== null || qe.closest(".fm-tags__input") !== null) return;
      z.current?.flushPendingMarkdownChange();
      const rt = Oe ? "undo" : "redo",
        Ke = Y.current.takeNext(rt);
      if (!Ke) return;
      if (Le.preventDefault(), Le.stopPropagation(), Ke === "frontmatter") {
        (Oe ? G.current?.undo() : G.current?.redo()) ? Y.current.recordRoutedAction(rt, "frontmatter") : Y.current.restoreRoutedAction(rt, Ke);
        return;
      }
      const nt = z.current,
        ze = nt?.editor;
      (Oe ? ze?.can().undo() : ze?.can().redo()) ? (Y.current.recordRoutedAction(rt, "body"), Oe ? ze.commands.undo() : ze.commands.redo(), nt?.flushPendingMarkdownChange()) : Y.current.restoreRoutedAction(rt, Ke);
    }, [b]);
  return YRt(frt, {
    onLinkContextMenu: ye,
    renderLinkContent: R2v,
    children: YRt("div", {
      className: "markdown-editor-react",
      onKeyDownCapture: $e,
      children: YRt("div", {
        className: "markdown-editor-react__content",
        children: YRt("div", {
          className: "markdown-editor-react__scroll-area-wrapper",
          onClick: we,
          children: eOw(Uf, {
            className: "markdown-editor-react__scroll-area",
            ref: le,
            children: [b && k && YRt("div", {
              className: "markdown-editor-react__frontmatter-panel",
              children: YRt(tKr, {
                children: YRt(ONw, {
                  clipboardService: c,
                  duplicateKeys: S,
                  frontmatter: y,
                  hiddenKeys: se ? D2v : void 0,
                  knownKeys: re ? RRv : void 0,
                  onChange: k,
                  onUndoableAction: Ce,
                  showSkillHeader: se,
                  undoHandleRef: G
                })
              })
            }), YRt(_Yr, {
              chunkedInitialRender: !0,
              className: "markdown-editor-react__richtext",
              contentClassName: "markdown-editor-react__richtext-content",
              debounceMs: 100,
              editable: !p,
              extensions: Ee,
              formattingToolbar: L2v,
              initialMarkdown: t,
              onInitialRenderComplete: w,
              onMarkdownChange: Fe,
              placeholder: "Start writing...",
              plugins: Te,
              ref: oe,
              selectionScrollContainer: H,
              selectionTooltip: Me,
              variant: "document"
            })]
          })
        })
      })
    })
  });
}
var R2v,
  P2v,
  M2v,
  D2v,
  N2v,
  L2v,
  cOw = L({
    "MarkdownEditorReact.react.js"() {
      "use strict";

      E(), Rt(), Ri(), FNw(), xw(), hMn(), BNw(), UNw(), VLw(), YLw(), oYl(), kAs(), e6i(), ZLw(), JLw(), R2v = (t, e) => aLn(t, e, {
        showLinkFavicons: !0
      }), P2v = {}, M2v = [], D2v = new Set(["name", "icon", "color"]), N2v = (t, e) => aLn(t, e, {
        showAgentAge: !0,
        showLinkFavicons: !0
      }), L2v = {};
    }
  });
function uOw(t) {
  const e = dnc.exec(t);
  return e ? `
`.repeat(e[0].split(`
`).length - 1) : "";
}
var O2v,
  dnc,
  F2v,
  dOw = L({
    "markdownContentModel.js"() {
      "use strict";

      E(), gcs(), O2v = {
        fullContent: "",
        body: "",
        frontmatter: {},
        hasFrontmatter: !1,
        duplicateKeys: [],
        frontmatterEditRejectionRevision: 0
      }, dnc = /(?:\r?\n)+$/, F2v = class {
        constructor(t) {
          this.enableFrontmatter = t, this.rawPrefix = "", this.prevFrontmatter = {}, this.snap = O2v, this.listeners = new Set(), this.frontmatterEditRejectionRevision = 0, this.subscribe = e => (this.listeners.add(e), () => {
            this.listeners.delete(e);
          }), this.getSnapshot = () => this.snap;
        }
        emit() {
          for (const t of this.listeners) t();
        }
        setSnapshot(t, e, n, i) {
          this.snap = {
            fullContent: this.rawPrefix ? this.rawPrefix + t : t,
            body: t,
            frontmatter: e,
            hasFrontmatter: n,
            duplicateKeys: i,
            frontmatterEditRejectionRevision: this.frontmatterEditRejectionRevision
          };
        }
        rejectFrontmatterEdit() {
          return this.frontmatterEditRejectionRevision++, this.setSnapshot(this.snap.body, this.snap.frontmatter, this.snap.hasFrontmatter, this.snap.duplicateKeys), this.emit(), this.snap.fullContent;
        }
        load(t) {
          if (this.enableFrontmatter) {
            const e = wEt(t);
            if (e.hasFrontmatter) return this.rawPrefix = t.slice(0, t.length - e.body.length), this.prevFrontmatter = e.frontmatter, this.setSnapshot(e.body, e.frontmatter, !0, e.duplicateKeys ?? []), this.emit(), this.snap;
          }
          return this.rawPrefix = "", this.prevFrontmatter = {}, this.setSnapshot(t, {}, !1, []), this.emit(), this.snap;
        }
        setBody(t) {
          return this.setSnapshot(t.replace(dnc, "") + uOw(this.snap.body), this.snap.frontmatter, this.snap.hasFrontmatter, this.snap.duplicateKeys), this.emit(), this.snap.fullContent;
        }
        setFrontmatter(t) {
          if (!this.snap.hasFrontmatter) {
            this.rawPrefix = fcs(t);
            const a = wEt(this.rawPrefix + this.snap.body);
            return this.prevFrontmatter = a.frontmatter, this.setSnapshot(a.body, a.frontmatter, a.hasFrontmatter, a.duplicateKeys ?? []), this.emit(), this.snap.fullContent;
          }
          const e = new Set(vwf(this.rawPrefix)),
            n = Object.keys(this.prevFrontmatter),
            i = Object.keys(t),
            r = n.length !== i.length || n.some((a, l) => a !== i[l]),
            s = Object.keys(t).filter(a => this.prevFrontmatter[a] !== t[a]);
          if (e.size > 0 && (r || s.some(a => e.has(a)))) return this.rejectFrontmatterEdit();
          this.rawPrefix = QKk(this.rawPrefix, this.prevFrontmatter, t);
          const o = wEt(this.rawPrefix + this.snap.body);
          return this.prevFrontmatter = t, this.setSnapshot(this.snap.body, t, this.snap.hasFrontmatter, o.duplicateKeys ?? []), this.emit(), this.snap.fullContent;
        }
      };
    }
  });
function B2v(t, e) {
  if (e(t)) return "agent";
  const n = t.trim();
  if (U2v.test(n)) return "file";
  try {
    const i = new URL(n).protocol.toLowerCase();
    return i === `${Mt.http}:` || i === `${Mt.https}:` ? "http" : i === `${Mt.file}:` || i === `${Mt.vscodeRemote}:` || i === `${Mt.vscodeUserData}:` ? "file" : "resource";
  } catch {
    return eot(n) ? "file" : "resource";
  }
}
function XRt({
  id: t,
  label: e,
  run: n,
  beforeAction: i
}) {
  return {
    id: t,
    label: e,
    run: async () => {
      i?.(), await n();
    }
  };
}
function hOw({
  href: t,
  kind: e,
  services: n,
  includeBrowserActionsForResources: i = !1,
  opensInGlassPrPanel: r = !1,
  beforeAction: s,
  websiteUrl: o
}) {
  const a = [];
  if (e === "agent") {
    const l = uX(t),
      c = l ? qAf(l, o) : t;
    return l && a.push(XRt({
      id: "openAgent",
      label: "Open Agent",
      run: () => n.openerService.open(AKt(l), {
        fromUserGesture: !0
      }),
      beforeAction: s
    })), a.push(XRt({
      id: "copyLink",
      label: "Copy Link",
      run: () => n.clipboardService.writeText(c),
      beforeAction: s
    })), a;
  }
  return e === "http" && Mes(t) ? (a.push(XRt({
    id: "openCanvas",
    label: "Open Canvas",
    run: () => n.openerService.open(t, {
      fromUserGesture: !0
    }),
    beforeAction: s
  }), XRt({
    id: "openExternal",
    label: "Open in External Browser",
    run: () => {
      try {
        n.analyticsService.trackEvent("browser.openedExternal");
      } catch {}
      return n.openerService.open(t, {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    beforeAction: s
  }), XRt({
    id: "copyLink",
    label: "Copy Link",
    run: () => n.clipboardService.writeText(t),
    beforeAction: s
  })), a) : ((e === "http" || e === "resource" && i) && (r || a.push(XRt({
    id: _6i,
    label: uEs,
    run: () => n.commandService.executeCommand("workbench.action.openBrowserEditor", {
      url: t,
      reuseExistingUrlTab: !0
    }),
    beforeAction: s
  })), a.push(XRt({
    id: "openExternal",
    label: "Open in External Browser",
    run: () => {
      try {
        n.analyticsService.trackEvent("browser.openedExternal");
      } catch {}
      return n.openerService.open(t, {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    beforeAction: s
  }))), a.push(XRt({
    id: "copyLink",
    label: "Copy Link",
    run: () => n.clipboardService.writeText(t),
    beforeAction: s
  })), a);
}