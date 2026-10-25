function Select({
  value: e,
  onChange: n,
  options: t = [],
  placeholder: a,
  disabled: r = !1,
  style: s
}) {
  const {
      tokens: i,
      kind: o,
      radius: l,
      typography: c
    } = useHostTheme(),
    u = void 0 !== e && "" !== e,
    p = {
      boxSizing: "border-box",
      appearance: "none",
      WebkitAppearance: "none",
      background: "transparent",
      colorScheme: "light" === o || "hc-light" === o ? "light" : "dark",
      border: `1px solid ${i.stroke.tertiary}`,
      borderRadius: `${l.md}px`,
      color: u ? i.text.primary : i.text.tertiary,
      fontSize: "13px",
      lineHeight: "18px",
      fontFamily: c.fontFamily,
      padding: `4px ${canvasSpacing[5]}px 4px 4px`,
      outline: "none",
      cursor: r ? "not-allowed" : "pointer",
      opacity: r ? .5 : 1,
      minWidth: 0
    },
    d = {
      background: i.bg.elevated,
      color: i.text.primary
    },
    m = {
      background: i.bg.elevated,
      color: i.text.tertiary
    },
    g = {
      position: "absolute",
      right: "4px",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: i.text.secondary,
      display: "flex",
      alignItems: "center"
    };
  return (0, import_jsx_runtime6.jsxs)("span", {
    style: mergeStyle({
      position: "relative",
      display: "inline-flex",
      alignItems: "center"
    }, s),
    children: [(0, import_jsx_runtime6.jsxs)("select", {
      value: e ?? "",
      onChange: n ? e => n(e.target.value) : void 0,
      disabled: r,
      style: p,
      children: [null != a && (0, import_jsx_runtime6.jsx)("option", {
        value: "",
        disabled: !0,
        style: m,
        children: a
      }), t.map(e => (0, import_jsx_runtime6.jsx)("option", {
        value: e.value,
        disabled: e.disabled,
        style: d,
        children: e.label
      }, e.value))]
    }), (0, import_jsx_runtime6.jsx)("span", {
      style: g,
      "aria-hidden": "true",
      children: (0, import_jsx_runtime6.jsx)("svg", {
        width: 10,
        height: 10,
        viewBox: "0 0 12 12",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        children: (0, import_jsx_runtime6.jsx)("path", {
          d: "M3 4.5 6 7.5 9 4.5",
          stroke: "currentColor",
          strokeWidth: 1.2,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    })]
  });
}
function IconButton({
  children: e,
  onClick: n,
  disabled: t = !1,
  title: a,
  variant: r = "default",
  size: s = "md",
  style: i
}) {
  const {
      tokens: o,
      radius: l,
      typography: c
    } = useHostTheme(),
    u = "sm" === s ? 16 : 20,
    p = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: `${u}px`,
      height: `${u}px`,
      padding: 0,
      border: "none",
      borderRadius: `${"circle" === r ? l.full : l.sm}px`,
      background: "circle" === r ? o.fill.quaternary : "transparent",
      color: o.text.secondary,
      cursor: t ? "not-allowed" : "pointer",
      opacity: t ? .5 : 1,
      flexShrink: 0,
      fontFamily: c.fontFamily,
      fontSize: "sm" === s ? "11px" : "12px",
      lineHeight: 1,
      transition: "background 120ms ease, color 120ms ease"
    };
  return (0, import_jsx_runtime6.jsx)("button", {
    type: "button",
    title: a,
    disabled: t,
    onClick: t ? void 0 : n,
    style: mergeStyle(p, i),
    children: e
  });
}
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1),
  SWATCH_SIZE_PX = 24;
function Swatch({
  color: e,
  style: n
}) {
  const {
      category: t,
      radius: a
    } = useHostTheme(),
    r = {
      boxSizing: "border-box",
      flexShrink: 0,
      display: "inline-block",
      width: `${SWATCH_SIZE_PX}px`,
      height: `${SWATCH_SIZE_PX}px`,
      borderRadius: `${a.sm}px`,
      background: t[e]
    };
  return (0, import_jsx_runtime7.jsx)("span", {
    style: mergeStyle(r, n),
    "aria-hidden": !0
  });
}
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1),
  import_react7 = __toESM(require_react(), 1);
function asTodoStatus(e) {
  switch (e) {
    case "in_progress":
    case "completed":
    case "cancelled":
    case "pending":
      return e;
    default:
      return "pending";
  }
}
var todoLineHeight = "18px",
  todoFontSize = "13px",
  todoStatusAriaLabel = {
    pending: "Pending",
    in_progress: "In progress",
    completed: "Completed",
    cancelled: "Cancelled"
  };
function TodoStatusGlyph({
  status: e,
  color: n
}) {
  const t = {
      display: "block",
      flexShrink: 0,
      color: n
    },
    a = todoStatusAriaLabel[e],
    r = {
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };
  switch (e) {
    case "pending":
      return (0, import_jsx_runtime8.jsxs)("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": a,
        style: t,
        children: [(0, import_jsx_runtime8.jsx)("path", {
          d: "M10.1 2.182a10 10 0 0 1 3.8 0",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M13.9 21.818a10 10 0 0 1-3.8 0",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M17.609 3.721a10 10 0 0 1 2.69 2.7",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M2.182 13.9a10 10 0 0 1 0-3.8",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M20.279 17.609a10 10 0 0 1-2.7 2.69",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M21.818 10.1a10 10 0 0 1 0 3.8",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M3.721 6.391a10 10 0 0 1 2.7-2.69",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M6.391 20.279a10 10 0 0 1-2.69-2.7",
          ...r
        })]
      });
    case "in_progress":
      return (0, import_jsx_runtime8.jsxs)("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": a,
        style: t,
        children: [(0, import_jsx_runtime8.jsx)("circle", {
          cx: 12,
          cy: 12,
          r: 10,
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M8 12h8",
          ...r
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "m12 16 4-4-4-4",
          ...r
        })]
      });
    case "completed":
      return (0, import_jsx_runtime8.jsxs)("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": a,
        style: t,
        children: [(0, import_jsx_runtime8.jsx)("circle", {
          cx: 7,
          cy: 7,
          r: 5.25,
          stroke: "currentColor",
          strokeWidth: 1.2
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "M4.5 7 6.5 9 9.5 5",
          stroke: "currentColor",
          strokeWidth: 1.2,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })]
      });
    case "cancelled":
      return (0, import_jsx_runtime8.jsxs)("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": a,
        style: t,
        children: [(0, import_jsx_runtime8.jsx)("circle", {
          cx: 7,
          cy: 7,
          r: 5.25,
          stroke: "currentColor",
          strokeWidth: 1.2
        }), (0, import_jsx_runtime8.jsx)("path", {
          d: "m5 5 4 4M9 5l-4 4",
          stroke: "currentColor",
          strokeWidth: 1.2,
          strokeLinecap: "round"
        })]
      });
  }
}
function indicatorColor(e, n) {
  switch (e) {
    case "in_progress":
      return n.text.secondary;
    case "completed":
    case "cancelled":
      return n.text.tertiary;
    case "pending":
      return n.text.quaternary;
  }
}
function CanvasTodoListItem({
  todo: e,
  isDimmed: n,
  onTodoClick: t
}) {
  const {
      tokens: a,
      typography: r
    } = useHostTheme(),
    s = asTodoStatus(e.status),
    i = indicatorColor(s, a),
    o = "completed" === s || "cancelled" === s,
    l = o ? a.text.quaternary : "in_progress" === s ? n ? a.text.secondary : a.text.primary : a.text.secondary,
    c = {
      all: "unset",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "flex-start",
      gap: `${canvasSpacing[2]}px`,
      flex: 1,
      width: "100%",
      minWidth: 0,
      cursor: "pointer",
      color: a.text.secondary,
      fontFamily: r.fontFamily,
      textAlign: "left"
    },
    u = {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      width: 14,
      minHeight: todoLineHeight
    },
    p = {
      flex: 1,
      minWidth: 0,
      userSelect: "text",
      cursor: "pointer",
      fontSize: todoFontSize,
      lineHeight: todoLineHeight,
      color: l,
      textDecoration: o ? "line-through" : void 0
    };
  return (0, import_jsx_runtime8.jsx)("li", {
    id: `todo-${e.id}`,
    style: {
      position: "relative",
      display: "flex",
      alignItems: "flex-start",
      padding: 0,
      margin: 0
    },
    children: (0, import_jsx_runtime8.jsxs)("button", {
      type: "button",
      onClick: () => t?.(e),
      style: c,
      children: [(0, import_jsx_runtime8.jsx)("span", {
        style: u,
        children: (0, import_jsx_runtime8.jsx)(TodoStatusGlyph, {
          status: s,
          color: i
        })
      }), (0, import_jsx_runtime8.jsx)("span", {
        style: p,
        children: e.content
      })]
    })
  });
}
function TodoList({
  todos: e = [],
  dimmedTodoIds: n,
  onTodoClick: t,
  style: a
}) {
  if (0 === e.length) return null;
  const r = {
    margin: 0,
    padding: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: `${canvasSpacing[2.5]}px`,
    width: "100%"
  };
  return (0, import_jsx_runtime8.jsx)("ul", {
    style: mergeStyle(r, a),
    children: e.map(e => (0, import_jsx_runtime8.jsx)(CanvasTodoListItem, {
      todo: e,
      isDimmed: n?.has(e.id),
      onTodoClick: t
    }, e.id))
  });
}
function TodoListCard({
  todos: e = [],
  dimmedTodoIds: n,
  defaultExpanded: t = !0,
  onTodoClick: a,
  style: r
}) {
  const {
      tokens: s,
      radius: i,
      typography: o
    } = useHostTheme(),
    [l, c] = (0, import_react7.useState)(t),
    u = (0, import_react7.useMemo)(() => e.filter(e => {
      const n = asTodoStatus(e.status);
      return "completed" === n || "cancelled" === n;
    }).length, [e]),
    p = (0, import_react7.useCallback)(() => {
      c(e => !e);
    }, []);
  if (0 === e.length) return null;
  const d = {
      background: s.fill.quaternary,
      border: `1px solid ${s.stroke.tertiary}`,
      boxSizing: "border-box",
      borderRadius: `${i.lg}px`,
      overflow: "hidden",
      width: "100%"
    },
    m = {
      all: "unset",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: `${canvasSpacing[2]}px`,
      overflow: "hidden",
      width: "100%",
      height: `${canvasSpacing[7]}px`,
      padding: `0 ${canvasSpacing[3]}px`,
      cursor: "pointer",
      transition: "opacity 0.1s ease-in-out",
      fontFamily: o.fontFamily,
      color: "inherit"
    },
    g = {
      display: "flex",
      alignItems: "center",
      gap: `${canvasSpacing[1.5]}px`,
      flexShrink: 1,
      maxWidth: "70%",
      minWidth: 0
    },
    h = {
      color: s.text.secondary,
      fontSize: todoFontSize,
      lineHeight: todoLineHeight,
      display: "flex",
      alignItems: "center",
      gap: `${canvasSpacing[1.5]}px`
    },
    b = {
      color: s.text.tertiary
    },
    f = {
      padding: `${canvasSpacing[2]}px ${canvasSpacing[4]}px`
    };
  return (0, import_jsx_runtime8.jsxs)("div", {
    style: mergeStyle(d, r),
    children: [(0, import_jsx_runtime8.jsx)("button", {
      type: "button",
      onClick: p,
      style: m,
      "aria-expanded": l,
      children: (0, import_jsx_runtime8.jsx)("div", {
        style: g,
        children: (0, import_jsx_runtime8.jsxs)("div", {
          style: h,
          children: [(0, import_jsx_runtime8.jsx)(CanvasChevron, {
            expanded: l
          }), u > 0 ? (0, import_jsx_runtime8.jsxs)("span", {
            children: [u, " of ", e.length, " Done"]
          }) : (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, {
            children: ["To-dos ", (0, import_jsx_runtime8.jsx)("span", {
              style: b,
              children: e.length
            })]
          })]
        })
      })
    }), l ? (0, import_jsx_runtime8.jsx)("div", {
      style: f,
      children: (0, import_jsx_runtime8.jsx)(TodoList, {
        todos: e,
        dimmedTodoIds: n,
        onTodoClick: a
      })
    }) : null]
  });
}
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
function safeValue(e) {
  return Number.isFinite(e) && e > 0 ? e : 0;
}
function UsageBar({
  segments: e,
  total: n,
  topLeftLabel: t,
  topRightLabel: a,
  style: r
}) {
  const {
      tokens: s,
      typography: i
    } = useHostTheme(),
    o = safeValue(n),
    l = e.reduce((e, n) => e + safeValue(n.value), 0),
    c = Math.max(0, o - l),
    u = null != t || null != a,
    p = {
      display: "flex",
      flexDirection: "column",
      gap: `${canvasSpacing[2]}px`,
      width: "100%",
      minWidth: 0
    },
    d = {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: `${canvasSpacing[3]}px`,
      minWidth: 0,
      fontSize: i.small.fontSize,
      lineHeight: i.small.lineHeight,
      fontWeight: i.small.fontWeight,
      fontFamily: i.fontFamily,
      color: s.text.secondary,
      fontVariantNumeric: "tabular-nums"
    },
    m = {
      height: 5,
      flexBasis: 0,
      flexShrink: 0,
      minWidth: canvasSpacing[1],
      borderRadius: 1
    };
  return (0, import_jsx_runtime9.jsxs)("div", {
    style: mergeStyle(p, r),
    children: [u ? (0, import_jsx_runtime9.jsxs)("div", {
      style: d,
      children: [(0, import_jsx_runtime9.jsx)("span", {
        style: {
          minWidth: 0
        },
        children: t
      }), (0, import_jsx_runtime9.jsx)("span", {
        style: {
          minWidth: 0,
          textAlign: "right"
        },
        children: a
      })]
    }) : null, (0, import_jsx_runtime9.jsx)("div", {
      role: "img",
      "aria-label": `Usage bar: ${l} of ${o} used`,
      style: {
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        borderRadius: 1,
        background: "transparent"
      },
      children: (0, import_jsx_runtime9.jsxs)("div", {
        style: {
          display: "flex",
          minWidth: 0,
          gap: 1
        },
        children: [e.map((e, n) => {
          const t = e.color ?? usageColorSequence[n % usageColorSequence.length];
          return (0, import_jsx_runtime9.jsx)("span", {
            "aria-hidden": "true",
            style: {
              ...m,
              flexGrow: safeValue(e.value),
              background: s.category[t]
            }
          }, e.id);
        }), (0, import_jsx_runtime9.jsx)("span", {
          "aria-hidden": "true",
          style: {
            ...m,
            flexGrow: c,
            background: s.fill.tertiary
          }
        })]
      })
    })]
  });
}
var Badge = Pill,
  Tag = Pill,
  Chip = Pill,
  CANVAS_DESIGN_CAPABLE_MESSAGE_TYPE = "cursor-canvas-design-capable",
  CANVAS_DESIGN_MODE_MESSAGE_TYPE = "cursor-canvas-design-mode",
  CANVAS_DESIGN_SELECT_MESSAGE_TYPE = "cursor-canvas-design-select",
  CANVAS_DESIGN_CLEAR_MESSAGE_TYPE = "cursor-canvas-design-clear",
  CANVAS_DESIGN_PICKED_MESSAGE_TYPE = "cursor-canvas-design-picked",
  CANVAS_DESIGN_TEXT_EXCERPT_MAX_CHARS = 200,
  CANVAS_DESIGN_PROP_VALUE_MAX_CHARS = 120,
  CANVAS_DESIGN_STACK_MAX_DEPTH = 12;
function isCanvasDesignClearMessage(e) {
  return isRecord(e) && e.type === CANVAS_DESIGN_CLEAR_MESSAGE_TYPE;
}
function isRecord(e) {
  return "object" == typeof e && null !== e;
}
var CANVAS_DESIGN_NAME_MAX_CHARS = 64,
  JSX_NAME_PATTERN = /^[A-Za-z_$][\w$-]*(?:\.[A-Za-z_$][\w$-]*)*$/;
function isCanvasDesignJsxName(e) {
  return "string" == typeof e && e.length <= CANVAS_DESIGN_NAME_MAX_CHARS && JSX_NAME_PATTERN.test(e);
}
function parseCanvasDesignModeMessage(e) {
  if (isRecord(e) && e.type === CANVAS_DESIGN_MODE_MESSAGE_TYPE) return "boolean" == typeof e.enabled ? {
    type: CANVAS_DESIGN_MODE_MESSAGE_TYPE,
    enabled: e.enabled
  } : void 0;
}
function parseCanvasDesignSelectMessage(e) {
  if (!isRecord(e) || e.type !== CANVAS_DESIGN_SELECT_MESSAGE_TYPE) return;
  const n = e.depth;
  return Number.isSafeInteger(n) && n >= 0 ? {
    type: CANVAS_DESIGN_SELECT_MESSAGE_TYPE,
    depth: n
  } : void 0;
}
var CANVAS_ERROR_PANEL_ATTRIBUTE = "data-cursor-canvas-error",
  CANVAS_ERROR_PANEL_MESSAGE_ATTRIBUTE = "data-cursor-canvas-error-message",
  CANVAS_ERROR_PANEL_TITLE = "This canvas failed to load",
  CANVAS_ERROR_PANEL_BODY = "Its code ran into an error. Ask the agent that made it to fix it.",
  CANVAS_ERROR_PANEL_DETAILS_LABEL = "Error details",
  CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS = 4e3;
function escapeHtml(e) {
  return e.replace(/[&<>"']/g, e => {
    switch (e) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}
function truncateCanvasErrorMessage(e) {
  return e.length > CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS ? `${e.slice(0, CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS)}…` : e;
}
var PANEL_CSS = `[${CANVAS_ERROR_PANEL_ATTRIBUTE}]{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:100%;min-height:min(70vh,520px);margin:0;padding:48px 24px;text-align:center;font-family:inherit;font-size:13px;line-height:18px;color:inherit}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] h2{margin:0;font-size:15px;line-height:22px;font-weight:600}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] p{margin:0;max-width:420px;opacity:.72}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] details{margin:8px 0 0;width:100%;max-width:640px;text-align:left}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] details[hidden]{display:none}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary{width:max-content;margin:0 auto;padding:2px 6px;border-radius:4px;cursor:pointer;opacity:.72;user-select:none}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary:hover{opacity:1}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary:focus-visible{outline:2px solid currentColor;outline-offset:2px}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] pre{margin:8px 0 0;padding:10px 12px;max-height:240px;overflow:auto;white-space:pre-wrap;word-break:break-word;border-radius:6px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:color-mix(in srgb,currentColor 5%,transparent);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:17px;user-select:text}`;
function canvasErrorPanelHtml(e) {
  const n = truncateCanvasErrorMessage(e.trim());
  return `<style>${PANEL_CSS}</style><div ${CANVAS_ERROR_PANEL_ATTRIBUTE}="" role="alert"><h2>${CANVAS_ERROR_PANEL_TITLE}</h2><p>${CANVAS_ERROR_PANEL_BODY}</p><details${n ? "" : " hidden"}><summary>${CANVAS_ERROR_PANEL_DETAILS_LABEL}</summary><pre ${CANVAS_ERROR_PANEL_MESSAGE_ATTRIBUTE}="">${escapeHtml(n)}</pre></details></div>`;
}
var CANVAS_FRAME_FIND_MESSAGE_TYPE = "cursor-canvas-frame-find",
  CANVAS_FRAME_FIND_RESULT_MESSAGE_TYPE = "cursor-canvas-frame-find-result",
  CANVAS_FRAME_FIND_REQUEST_MESSAGE_TYPE = "cursor-canvas-frame-find-request",
  CANVAS_FRAME_FIND_HIGHLIGHT_NAME = "cursor-canvas-find",
  CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME = "cursor-canvas-find-current",
  CANVAS_FRAME_FIND_CSS = `::highlight(${CANVAS_FRAME_FIND_HIGHLIGHT_NAME}){background-color:color-mix(in srgb,#ffc000 30%,transparent)}\n::highlight(${CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME}){background-color:#ffc000;color:#1f1f1f}`,
  FIND_SKIP_SELECTOR = 'script,style,noscript,template,textarea,input,select,[contenteditable]:not([contenteditable="false"])',
  CANVAS_FRAME_FIND_SHORTCUT_TEST = "(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.key==='f'||e.key==='F')";
function canvasFrameFindScript() {
  return `var findState={query:'',current:0,observer:null,pending:false};\nfunction findFold(data){var lower=data.toLowerCase();if(lower.length===data.length)return{text:lower,map:null};var text='',map=[];for(var i=0;i<data.length;i++){var ch=data.charAt(i).toLowerCase();for(var j=0;j<ch.length;j++)map.push(i);text+=ch}return{text:text,map:map}}\nfunction findIndex(){var nodes=[],starts=[],maps=[],text='';var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(node){var el=node.parentElement;if(!el||el.closest(${JSON.stringify(FIND_SKIP_SELECTOR)}))return NodeFilter.FILTER_REJECT;return !el.checkVisibility||el.checkVisibility({visibilityProperty:true})?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});for(var node=walker.nextNode();node;node=walker.nextNode()){var folded=findFold(node.data);nodes.push(node);starts.push(text.length);maps.push(folded.map);text+=folded.text}return{nodes:nodes,starts:starts,maps:maps,text:text}}\nfunction findPosition(index,offset){var low=0,high=index.starts.length-1;while(low<high){var mid=(low+high+1)>>1;if(index.starts[mid]<=offset)low=mid;else high=mid-1}var unit=offset-index.starts[low],map=index.maps[low];return{node:index.nodes[low],offset:map?map[unit]:unit}}\nfunction findRange(index,from,to){var start=findPosition(index,from),end=findPosition(index,to-1);return new StaticRange({startContainer:start.node,startOffset:start.offset,endContainer:end.node,endOffset:end.offset+1})}\nfunction findReveal(range){var live=document.createRange();live.setStart(range.startContainer,range.startOffset);live.setEnd(range.endContainer,range.endOffset);var el=range.startContainer.parentElement;if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest',inline:'nearest'});var box=live.getBoundingClientRect(),inset=parseFloat(getComputedStyle(document.documentElement).paddingTop)||0;if(box.top<inset||box.bottom>innerHeight)scrollBy(0,box.top-inset-(innerHeight-inset-box.height)/2)}\nfunction findPaint(ranges,current){var registry=self.CSS&&CSS.highlights;if(!registry)return;registry.delete(${JSON.stringify(CANVAS_FRAME_FIND_HIGHLIGHT_NAME)});registry.delete(${JSON.stringify(CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME)});if(!ranges.length)return;var all=new Highlight();for(var i=0;i<ranges.length;i++)all.add(ranges[i]);registry.set(${JSON.stringify(CANVAS_FRAME_FIND_HIGHLIGHT_NAME)},all);registry.set(${JSON.stringify(CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME)},new Highlight(ranges[current]))}\nfunction findRun(reveal){var query=findState.query,needle=query.toLowerCase(),ranges=[];if(needle){var index=findIndex(),at=index.text.indexOf(needle);while(at>=0){ranges.push(findRange(index,at,at+needle.length));at=index.text.indexOf(needle,at+needle.length)}}var total=ranges.length,current=total?((findState.current%total)+total)%total:0;findState.current=current;findPaint(ranges,current);if(reveal&&total)findReveal(ranges[current]);try{parent.postMessage({type:${JSON.stringify(CANVAS_FRAME_FIND_RESULT_MESSAGE_TYPE)},query:query,total:total,current:current},'*')}catch{}}\nfunction findWatch(active){if(active&&!findState.observer&&typeof MutationObserver!=='undefined'){findState.observer=new MutationObserver(function(){if(findState.pending)return;findState.pending=true;requestAnimationFrame(function(){findState.pending=false;if(findState.query)findRun(false)})});findState.observer.observe(document.body,{subtree:true,childList:true,characterData:true})}else if(!active&&findState.observer){findState.observer.disconnect();findState.observer=null}}\nfunction canvasFind(message){findState.query=typeof message.query==='string'?message.query:'';findState.current=typeof message.current==='number'&&isFinite(message.current)?Math.trunc(message.current):0;findWatch(findState.query.length>0);findRun(true)}\nfunction canvasFindRequest(){try{parent.postMessage({type:${JSON.stringify(CANVAS_FRAME_FIND_REQUEST_MESSAGE_TYPE)}},'*')}catch{}}`;
}
var CANVAS_VIEWPORT_HEIGHT_CSS_VAR = "--cursor-canvas-viewport-height",
  CANVAS_BODY_PADDING_VERTICAL_PX = 24,
  CANVAS_BODY_PADDING_HORIZONTAL_PX = 32,
  CANVAS_BODY_PADDING_NARROW_PX = 16,
  CANVAS_NARROW_VIEWPORT_MEDIA_QUERY = "(max-width: 479.98px)",
  CANVAS_FRAME_SANDBOX = "allow-scripts",
  CANVAS_FRAME_CLOSE_REQUEST_MESSAGE_TYPE = "cursor-canvas-frame-close-request",
  CANVAS_FRAME_SCROLL_TO_TOP_MESSAGE = {
    type: "cursor-canvas-frame-scroll-to-top"
  },
  CANVAS_FRAME_CONTENT_COLUMN_MESSAGE_TYPE = "cursor-canvas-frame-content-column",
  CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR = "--cursor-canvas-content-column",
  CANVAS_FRAME_GUTTER_CSS_VAR = "--cursor-canvas-gutter",
  CANVAS_FRAME_TOP_INSET_CSS_VAR = "--cursor-canvas-top-inset",
  CANVAS_FRAME_BOTTOM_INSET_CSS_VAR = "--cursor-canvas-bottom-inset",
  CANVAS_FRAME_SCROLLED_MESSAGE_TYPE = "cursor-canvas-frame-scrolled",
  EMBEDDER_BRIDGE_SCRIPT = `<script>\naddEventListener('keydown',function(e){if(${CANVAS_FRAME_FIND_SHORTCUT_TEST}){e.preventDefault();canvasFindRequest();return}if(e.key!=='Escape')return;try{parent.postMessage({type:'${CANVAS_FRAME_CLOSE_REQUEST_MESSAGE_TYPE}'},'*')}catch{}},true);\nvar scrolled=false;addEventListener('scroll',function(){var next=scrollY>0;if(next===scrolled)return;scrolled=next;try{parent.postMessage({type:'${CANVAS_FRAME_SCROLLED_MESSAGE_TYPE}',isScrolled:next},'*')}catch{}},{passive:true});\naddEventListener('message',function(e){if(e.source!==parent||!e.data)return;\nif(e.data.type==='${CANVAS_FRAME_SCROLL_TO_TOP_MESSAGE.type}'){scrollTo(0,0);return}\nif(e.data.type==='${CANVAS_FRAME_FIND_MESSAGE_TYPE}'){canvasFind(e.data);return}\nif(e.data.type!=='${CANVAS_FRAME_CONTENT_COLUMN_MESSAGE_TYPE}')return;\nvar column=e.data.columnWidthPx,gutter=e.data.gutterPx,inset=e.data.topInsetPx,bottom=e.data.bottomInsetPx,style=document.documentElement.style;\nif(typeof column==='number'&&column>0)style.setProperty('${CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR}',column+'px');else style.removeProperty('${CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR}');\nif(typeof gutter==='number'&&gutter>=0)style.setProperty('${CANVAS_FRAME_GUTTER_CSS_VAR}',gutter+'px');else style.removeProperty('${CANVAS_FRAME_GUTTER_CSS_VAR}');\nif(typeof inset==='number'&&inset>=0)style.setProperty('${CANVAS_FRAME_TOP_INSET_CSS_VAR}',inset+'px');else style.removeProperty('${CANVAS_FRAME_TOP_INSET_CSS_VAR}');\nif(typeof bottom==='number'&&bottom>=0)style.setProperty('${CANVAS_FRAME_BOTTOM_INSET_CSS_VAR}',bottom+'px');else style.removeProperty('${CANVAS_FRAME_BOTTOM_INSET_CSS_VAR}')});\n${canvasFrameFindScript()}\n<\/script>`,
  CSP_QUOTE = String.fromCodePoint(39),
  cspKeyword = e => `${CSP_QUOTE}${e}${CSP_QUOTE}`,
  CSP_NONE = cspKeyword("none"),
  CSP_UNSAFE_INLINE = cspKeyword("unsafe-inline"),
  CANVAS_FRAME_CONTENT_SECURITY_POLICY = [["default-src", CSP_NONE], ["script-src", CSP_UNSAFE_INLINE, "blob:"], ["sandbox", CANVAS_FRAME_SANDBOX], ["style-src", CSP_UNSAFE_INLINE], ["img-src", "data:", "blob:"], ["font-src", "data:"], ["connect-src", CSP_NONE], ["worker-src", CSP_NONE], ["child-src", CSP_NONE], ["frame-src", CSP_NONE], ["object-src", CSP_NONE], ["base-uri", CSP_NONE], ["form-action", CSP_NONE]].map(e => e.join(" ")).join("; "),
  CANVAS_FRAME_PERMISSIONS_POLICY = ["accelerometer", "camera", "geolocation", "gyroscope", "magnetometer", "microphone", "payment", "usb", "clipboard-read", "clipboard-write"].map(e => `${e}=()`).join(", "),
  SCRIPT_ESCAPES = {
    "<": String.raw`\u003c`,
    ">": String.raw`\u003e`,
    "&": String.raw`\u0026`,
    "\u2028": String.raw`\u2028`,
    "\u2029": String.raw`\u2029`
  },
  CANVAS_CURSOR_SANS_FONT_STACK = '-apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", system-ui, "Ubuntu", "Droid Sans", sans-serif',
  CANVAS_GROK_SANS_FONT_STACK = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
function canvasSansFontStackForBrand(e) {
  return "grok" === e ? CANVAS_GROK_SANS_FONT_STACK : CANVAS_CURSOR_SANS_FONT_STACK;
}
var CANVAS_FRAME_BASE_FONT_SIZE_PX = 13,
  CANVAS_FRAME_BASE_LINE_HEIGHT = 1.385,
  import_react10 = __toESM(require_react(), 1),
  import_client = __toESM(require_client(), 1),
  import_react9 = __toESM(require_react(), 1),
  CANVAS_SOURCE_ANCHORS_GLOBAL = "__cursorCanvasSourceAnchors",
  CANVAS_SOURCE_ATTRIBUTE = "data-cursor-source",
  CANVAS_JSX_DEV_GLOBAL = "jsxDEV",
  MAX_PROPS = 16,
  componentAnchors = new WeakMap();
function readAnchor(e) {
  if (!(void 0 === e || !Number.isSafeInteger(e.lineNumber) || !Number.isSafeInteger(e.columnNumber) || e.lineNumber <= 0 || e.columnNumber <= 0)) return {
    line: e.lineNumber,
    column: e.columnNumber
  };
}
function snapshotPrimitiveProps(e) {
  const n = {};
  let t = 0;
  for (const [a, r] of Object.entries(e)) if ("children" !== a && "key" !== a && "ref" !== a && a !== CANVAS_SOURCE_ATTRIBUTE) {
    if ("string" == typeof r) n[a] = r.slice(0, CANVAS_DESIGN_PROP_VALUE_MAX_CHARS);else {
      if (!("boolean" == typeof r || "number" == typeof r && Number.isFinite(r))) continue;
      n[a] = r;
    }
    if (t += 1, t >= MAX_PROPS) break;
  }
  return n;
}
function componentName(e) {
  if ("function" == typeof e) {
    const n = e;
    return isCanvasDesignJsxName(n.displayName) ? n.displayName : isCanvasDesignJsxName(n.name) ? n.name : "Component";
  }
  if ("object" == typeof e && null !== e) {
    const n = e;
    if (isCanvasDesignJsxName(n.displayName)) return n.displayName;
    if (void 0 !== n.type) return componentName(n.type);
    if (void 0 !== n.render) return componentName(n.render);
  }
  return "Component";
}
function withKey(e, n) {
  return void 0 === n ? {
    ...e
  } : {
    ...e,
    key: n
  };
}
function sourceAnchorJsxDEV(e, n, t, a, r) {
  const s = readAnchor(r),
    i = e;
  if (void 0 === s || e === import_react9.default.Fragment) return import_react9.default.createElement(i, withKey(n, t));
  if ("string" == typeof e) return import_react9.default.createElement(i, {
    ...withKey(n, t),
    [CANVAS_SOURCE_ATTRIBUTE]: `${s.line}:${s.column}`
  });
  const o = import_react9.default.createElement(i, withKey(n, t));
  return componentAnchors.set(o.props, {
    name: componentName(e),
    anchor: s,
    props: snapshotPrimitiveProps(n)
  }), o;
}
function installSourceAnchorRuntime() {
  globalThis[CANVAS_JSX_DEV_GLOBAL] = sourceAnchorJsxDEV;
}
function readCanvasSourceAnchorsGlobal() {
  const e = globalThis[CANVAS_SOURCE_ANCHORS_GLOBAL];
  if ("object" != typeof e || null === e) return;
  const n = e.sourceFile;
  return "string" == typeof n && n.length > 0 ? {
    sourceFile: n
  } : void 0;
}
function fiberOf(e) {
  let n = e;
  for (; null !== n;) {
    if (n.nodeType === Node.ELEMENT_NODE) for (const e of Object.keys(n)) if (e.startsWith("__reactFiber$")) return n[e];
    n = n.parentNode;
  }
}
function componentAnchorOf(e) {
  for (const n of [e.memoizedProps, e.pendingProps]) if ("object" == typeof n && null !== n) {
    const e = componentAnchors.get(n);
    if (void 0 !== e) return e;
  }
}
function parseAttributeAnchor(e) {
  if ("string" != typeof e) return;
  const n = e.split(":"),
    t = Number.parseInt(n[0] ?? "", 10),
    a = Number.parseInt(n[1] ?? "", 10);
  return !Number.isSafeInteger(t) || !Number.isSafeInteger(a) || t <= 0 || a <= 0 ? void 0 : {
    line: t,
    column: a
  };
}
function resolveCanvasSelection(e) {
  let n = fiberOf(e);
  if (void 0 === n) return;
  const t = [];
  let a = e instanceof Element ? e : e?.parentElement ?? void 0;
  for (; null != n && t.length < CANVAS_DESIGN_STACK_MAX_DEPTH;) {
    const e = n.memoizedProps;
    if ("string" == typeof n.type && n.stateNode instanceof Element) {
      a = n.stateNode;
      const r = parseAttributeAnchor(e?.[CANVAS_SOURCE_ATTRIBUTE]);
      void 0 !== r && t.push({
        entry: {
          kind: "element",
          name: n.type,
          anchor: r,
          props: snapshotPrimitiveProps(e ?? {})
        },
        dom: n.stateNode
      });
    } else if ("string" != typeof n.type && void 0 !== a) {
      const e = componentAnchorOf(n);
      void 0 !== e && t.push({
        entry: {
          kind: "component",
          name: e.name,
          anchor: e.anchor,
          props: e.props
        },
        dom: a
      });
    }
    n = n.return ?? void 0;
  }
  return 0 === t.length ? void 0 : {
    entries: t
  };
}
function excerptText(e) {
  const n = e.innerText;
  return ("string" == typeof n ? n : e.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, CANVAS_DESIGN_TEXT_EXCERPT_MAX_CHARS);
}
function selectionFrom(e, n) {
  const t = e.entries[n];
  if (void 0 === t) return;
  const a = t.dom.getBoundingClientRect();
  return {
    stack: e.entries.slice(n).map(e => e.entry),
    tag: t.dom.tagName.toLowerCase(),
    text: excerptText(t.dom),
    rect: {
      x: a.x,
      y: a.y,
      width: a.width,
      height: a.height
    }
  };
}
function themeIsLight() {
  const e = globalThis.__cursorCanvas?.state?.get("theme");
  return "light" === e?.kind || "hc-light" === e?.kind;
}
function createRing() {
  const e = document.createElement("div"),
    n = e.style;
  return n.position = "fixed", n.pointerEvents = "none", n.zIndex = "2147483646", n.borderRadius = "4px", n.boxSizing = "border-box", n.display = "none", n.transition = "top 60ms ease-out, left 60ms ease-out, width 60ms ease-out, height 60ms ease-out", e;
}
function placeRing(e, n, t) {
  if (void 0 === n || !n.isConnected) return void (e.style.display = "none");
  const a = n.getBoundingClientRect(),
    r = themeIsLight() ? "17,17,17" : "245,245,245";
  e.style.display = "block", e.style.left = a.left - 2 + "px", e.style.top = a.top - 2 + "px", e.style.width = `${a.width + 4}px`, e.style.height = `${a.height + 4}px`, "pick" === t ? (e.style.border = `1.5px solid rgba(${r},0.9)`, e.style.background = `rgba(${r},0.06)`) : (e.style.border = `1px dashed rgba(${r},0.55)`, e.style.background = `rgba(${r},0.03)`);
}
function postToParent(e) {
  if ("undefined" != typeof window && window.parent !== window) try {
    window.parent.postMessage(e, "*");
  } catch {}
}