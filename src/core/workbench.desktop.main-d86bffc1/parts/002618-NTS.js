function NTS({
  agents: e,
  highlightedAgentIds: t,
  onAgentClick: n,
  onNewAgent: i
}) {
  const r = new Set(t ?? []),
    s = r.size > 0,
    o = `Referenced by ${e.length} Agent${e.length !== 1 ? "s" : ""}`,
    a = !i,
    c = {
      className: "glass-78zum5 glass-dt5ytf glass-1p0p6hz"
    },
    l = {
      className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    u = {
      className: "glass-fc7y3v glass-o1l8bm glass-4b2ntj"
    },
    h = {
      className: "glass-2lah0s"
    },
    p = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    g = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!a << 0];
  return Stn("div", {
    className: ri("ui-plan", c.className, "plan-references-section"),
    style: c.style,
    "data-field": "plan-references-section",
    children: [Stn("div", {
      className: ri("ui-plan__references-header", l.className, "plan-references-section__header"),
      style: l.style,
      children: [Mat("span", {
        className: ri("ui-plan__references-title", u.className, "plan-references-section__title"),
        style: u.style,
        "data-field": "plan-references-title",
        children: o
      }), i && Mat(Sr, {
        size: "sm",
        variant: "secondary",
        onClick: i,
        className: ri("ui-plan__references-new-button", h.className, "plan-references-section__new-button"),
        style: h.style,
        "data-field": "plan-references-new-agent",
        leadingIcon: "plus",
        children: "New"
      })]
    }), Mat("div", {
      className: ri("ui-plan__references-list", p.className, "plan-references-section__list"),
      style: p.style,
      children: e.length === 0 ? Mat("button", {
        type: "button",
        className: ri("ui-plan__row-empty", g.className, "plan-list-row__empty"),
        style: g.style,
        onClick: i,
        disabled: !i,
        children: "Add an agent to get started"
      }) : e.map(f => {
        const v = r.has(f.id);
        return Mat(LTS, {
          agent: f,
          isHighlighted: v,
          isDimmed: s && !v,
          onAgentClick: n
        }, f.id);
      })
    })]
  });
}
I(), mi();
import { useCallback as RL, useEffect as Hdm, useReducer as OTS, useRef as Hda, useState as Wdm } from "./react-runtime/react/esm-index-production.js";
I();
var wqn = ["pending", "in_progress", "completed", "cancelled"],
  aGe = -1;
I();
function Gdm(e) {
  return {
    type: "TOGGLE_SELECTION",
    payload: e
  };
}
function Dat(e) {
  return {
    type: "CLEAR_SELECTION",
    payload: {
      phaseIndex: e
    }
  };
}
function FTS(e, t, n, i) {
  if (e === null) return new Set([t]);
  const r = i.findIndex(c => c.id === e);
  if (r === -1) return new Set([t]);
  const s = Math.min(r, n),
    o = Math.max(r, n),
    a = new Set();
  for (let c = s; c <= o; c++) {
    const l = i[c];
    l && a.add(l.id);
  }
  return a;
}
function BTS(e) {
  const t = wqn.indexOf(e),
    n = t === -1 ? 0 : (t + 1) % wqn.length;
  return wqn[n];
}
function jdm(e, t) {
  return e.map(n => {
    if (n.id !== t) return n;
    const i = BTS(n.status);
    return {
      ...n,
      status: i
    };
  });
}
function Vdm(e, t, n) {
  return e.map(i => t.has(i.id) ? {
    ...i,
    status: n
  } : i);
}
function CCr(e, t) {
  return e.filter(n => !t.has(n.id));
}
I();
function qdm() {
  return `todo-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}
function Wda(e) {
  return {
    id: e ?? qdm(),
    content: "",
    status: "pending",
    dependencies: []
  };
}
function UTS(e, t) {
  const n = t ?? qdm;
  if (e.key === "Enter" && !e.shiftKey) {
    if (e.cursorPosition === 0) {
      const o = Wda(n());
      return {
        type: "insertAbove",
        todoIndex: e.todoIndex,
        newTodo: o,
        focusTodoId: e.todoId,
        focusCursorPosition: 0
      };
    }
    const i = e.value.slice(0, e.cursorPosition),
      r = e.value.slice(e.cursorPosition),
      s = {
        id: n(),
        content: r,
        status: "pending",
        dependencies: []
      };
    return {
      type: "split",
      todoId: e.todoId,
      todoIndex: e.todoIndex,
      leftContent: i,
      rightContent: r,
      newTodo: s,
      focusTodoId: s.id,
      focusCursorPosition: 0
    };
  }
  if (e.key === "Backspace") {
    if (e.value === "" && e.todos.length > 1) {
      const i = e.todoIndex > 0 ? e.todoIndex - 1 : 0,
        r = e.todos[i];
      return r ? {
        type: "delete",
        todoId: e.todoId,
        todoIndex: e.todoIndex,
        focusTodoId: r.id,
        focusCursorPosition: r.content.length
      } : null;
    }
    if (e.cursorPosition === 0 && e.todoIndex > 0) {
      const i = e.todos[e.todoIndex - 1];
      if (!i) return null;
      const r = i.content + e.value;
      return {
        type: "merge",
        todoId: e.todoId,
        todoIndex: e.todoIndex,
        prevTodoId: i.id,
        mergedContent: r,
        focusTodoId: i.id,
        focusCursorPosition: i.content.length
      };
    }
  }
  if (e.key === "ArrowUp" && e.currentLine === 0 && e.todoIndex > 0) {
    const r = e.todos[e.todoIndex - 1];
    return r ? {
      type: "jump",
      direction: "up",
      fromTodoId: e.todoId,
      toTodoId: r.id,
      cursorPosition: Math.min(e.cursorPosition, r.content.length)
    } : null;
  }
  if (e.key === "ArrowDown" && e.currentLine === e.totalLines - 1 && e.todoIndex < e.todos.length - 1) {
    const r = e.todos[e.todoIndex + 1];
    return r ? {
      type: "jump",
      direction: "down",
      fromTodoId: e.todoId,
      toTodoId: r.id,
      cursorPosition: Math.min(e.cursorPosition, r.content.length)
    } : null;
  }
  return null;
}
function $TS(e, t) {
  switch (t.type) {
    case "split":
      {
        const i = [...e.map(r => r.id === t.todoId ? {
          ...r,
          content: t.leftContent
        } : r)];
        return i.splice(t.todoIndex + 1, 0, t.newTodo), i;
      }
    case "merge":
      return e.map(i => i.id === t.prevTodoId ? {
        ...i,
        content: t.mergedContent
      } : i).filter(i => i.id !== t.todoId);
    case "delete":
      return e.filter(n => n.id !== t.todoId);
    case "insertAbove":
      {
        const n = [...e];
        return n.splice(t.todoIndex, 0, t.newTodo), n;
      }
    case "jump":
      return [...e];
    default:
      {
        const n = t;
        return [...e];
      }
  }
}
I();
function zdm() {
  return {
    phaseSelections: new Map(),
    lastSelectedTodoId: null
  };
}
function Kdm(e, t) {
  return e.phaseSelections.get(t) ?? new Set();
}
function HTS(e, t) {
  switch (t.type) {
    case "TOGGLE_SELECTION":
      {
        const {
          todoId: n,
          todoIndex: i,
          phaseIndex: r,
          shiftKey: s,
          todos: o
        } = t.payload;
        if (s && e.lastSelectedTodoId !== null) {
          const h = FTS(e.lastSelectedTodoId, n, i, o),
            p = new Map(e.phaseSelections);
          return p.set(r, new Set(h)), {
            phaseSelections: p,
            lastSelectedTodoId: n
          };
        }
        const a = e.phaseSelections.get(r) ?? new Set(),
          c = a.has(n),
          l = new Set(a);
        l.has(n) ? l.delete(n) : l.add(n);
        const u = new Map(e.phaseSelections);
        return u.set(r, l), {
          phaseSelections: u,
          lastSelectedTodoId: c ? e.lastSelectedTodoId : n
        };
      }
    case "CLEAR_SELECTION":
      {
        const {
            phaseIndex: n
          } = t.payload,
          i = new Map(e.phaseSelections);
        return i.set(n, new Set()), {
          phaseSelections: i,
          lastSelectedTodoId: null
        };
      }
    case "CLEAR_ALL_SELECTIONS":
      return zdm();
    default:
      {
        const n = t;
        return e;
      }
  }
}
import { jsx as nC, jsxs as uce, Fragment as Ydm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Gda(e) {
  switch (e) {
    case "pending":
      return "Pending";
    case "in_progress":
      return "In progress";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    default:
      {
        const t = e;
        return "";
      }
  }
}
function Xdm(e) {
  switch (e) {
    case "pending":
      return "circle";
    case "in_progress":
      return "circle-dashed";
    case "completed":
      return "check-circle";
    case "cancelled":
      return "slash-circle";
    default:
      {
        const t = e;
        return "circle";
      }
  }
}
function Zdm(e) {
  return `plan-todo__status-indicator--${e}`;
}
function Qdm(e, t) {
  switch (e) {
    case "pending":
      return {
        0: {
          className: "glass-1qh17o"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!t << 0];
    case "in_progress":
      return {
        0: {
          className: "glass-1mh7f6w"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!t << 0];
    case "completed":
      return {
        0: {
          className: "glass-1mh7f6w"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!t << 0];
    case "cancelled":
      return {
        0: {
          className: "glass-1qh17o glass-byyjgo"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!t << 0];
    default:
      {
        const n = e;
        return {
          0: {},
          1: {
            className: "glass-1nqczng glass-1hc1fzr"
          }
        }[!!t << 0];
      }
  }
}
function Jdm({
  status: e
}) {
  const t = Qdm(e, !1);
  return nC(ki, {
    name: Xdm(e),
    size: "sm",
    className: ri("ui-plan__todo-menu-status-icon", t.className, Zdm(e)),
    style: t.style,
    "aria-hidden": "true"
  });
}
function ehm({
  todo: e,
  todoIndex: t,
  phaseIndex: n,
  isSelected: i,
  isFaded: r,
  isEditable: s,
  todos: o,
  assignment: a,
  onToggleSelection: c,
  onContentChange: l,
  onStatusCycle: u,
  onRemove: h,
  onTodosChange: p,
  onTodoAssignmentClick: g,
  onTodoAssignmentHoverChange: f
}) {
  const v = Hda(null),
    b = Hda(!1),
    y = Hda(void 0),
    w = RL(ee => {
      if (!s) return;
      if (ee.key === "Escape") {
        ee.preventDefault(), e.content.trim() === "" ? h(e.id) : ee.currentTarget.blur();
        return;
      }
      const ne = ee.currentTarget,
        oe = ne.value,
        ce = ne.selectionStart,
        ue = oe.split(`
`).length,
        de = oe.slice(0, ce).split(`
`).length - 1,
        pe = {
          key: ee.key,
          shiftKey: ee.shiftKey,
          todos: o,
          todoId: e.id,
          todoIndex: t,
          value: oe,
          cursorPosition: ce,
          totalLines: ue,
          currentLine: de
        },
        fe = UTS(pe);
      if (fe) {
        ee.preventDefault();
        const me = $TS(o, fe);
        p(me), requestAnimationFrame(() => {
          const Ce = fe.type === "jump" ? fe.toTodoId : "focusTodoId" in fe ? fe.focusTodoId : null,
            ye = fe.type === "jump" ? fe.cursorPosition : "focusCursorPosition" in fe ? fe.focusCursorPosition : 0;
          if (Ce) {
            const ke = document.querySelector(`[data-todo-id="${Ce}"] textarea`);
            ke instanceof HTMLTextAreaElement && (ke.focus(), ke.setSelectionRange(ye, ye));
          }
        });
      }
    }, [s, e.id, e.content, t, o, h, p]),
    E = RL(ee => {
      l(e.id, ee.target.value);
    }, [e.id, l]),
    x = RL(() => {
      s && e.content.trim() === "" && h(e.id);
    }, [s, e.id, e.content, h]),
    A = RL(ee => {
      ee.preventDefault();
    }, []),
    M = RL(ee => {
      if (ee.stopPropagation(), !!s) {
        if (ee.metaKey || ee.ctrlKey) {
          u(e.id);
          return;
        }
        c(e.id, t, n, ee.shiftKey);
      }
    }, [s, n, e.id, t, u, c]),
    D = a?.composerIds,
    L = D?.length ?? 0,
    O = a?.isGenerating === !0,
    F = RL(ee => {
      ee.stopPropagation(), !(!D || L === 0) && g?.(e.id, D);
    }, [L, D, e.id, g]),
    H = RL(() => {
      D && L > 0 && (b.current = !0, f?.(D));
    }, [L, D, f]),
    B = RL(() => {
      b.current = !1, f?.([]);
    }, [f]);
  Hdm(() => {
    const ee = y.current;
    y.current = L, ee !== void 0 && ee > 0 && L === 0 && (b.current = !1, f?.([]));
  }, [L, f]), Hdm(() => () => {
    b.current && f?.([]);
  }, [f]);
  const G = L > 0,
    j = !s,
    q = {
      0: {
        className: "glass-78zum5 glass-1dbef6d glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t7dq6l glass-isnujt glass-1cy8zhl glass-1ypdohk"
      },
      1: {
        className: "glass-78zum5 glass-1dbef6d glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t7dq6l glass-isnujt glass-1cy8zhl glass-1ypdohk glass-byyjgo"
      }
    }[!!r << 0],
    z = {
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-qcrz7y glass-1ypdohk glass-ek66a6 glass-fflwv"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-qcrz7y glass-ek66a6 glass-fflwv glass-t0e3qv"
      }
    }[!!j << 0],
    Y = Qdm(e.status, i),
    Z = {
      className: "glass-131lqwx glass-1aquc0h glass-ykr0s4 glass-1yruv16 glass-1u6ievf glass-1g0ag68"
    },
    X = {
      0: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-19aaqeu glass-7gh5u8 glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-jyslct glass-tt52l0 glass-2lwn1j glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1gom2ui glass-1adxu5o glass-10rt4f6 glass-1nqw3gc glass-v7adkg glass-1bfqc4q glass-gcxhl1 glass-llg6mm glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-euugli glass-sdcz8n glass-1qty7v1 glass-1plvlek glass-brixnn glass-1mzt3pk glass-13faqbe glass-10wlt62 glass-5f5z56 glass-fc7y3v glass-1yxxptd glass-1xte0cv"
      },
      1: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-1wd3ewq glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-jyslct glass-tt52l0 glass-2lwn1j glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1gom2ui glass-1adxu5o glass-10rt4f6 glass-1nqw3gc glass-v7adkg glass-1bfqc4q glass-gcxhl1 glass-llg6mm glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-euugli glass-sdcz8n glass-1qty7v1 glass-1plvlek glass-brixnn glass-1mzt3pk glass-13faqbe glass-10wlt62 glass-5f5z56 glass-fc7y3v glass-1yxxptd glass-1xte0cv"
      }
    }[!!i << 0],
    K = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-2lah0s"
    },
    Q = {
      className: "glass-78zum5 glass-6s0dn4 glass-137clkk glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1ypdohk glass-4b2ntj glass-xs50az glass-11wthnw glass-1ja60sm glass-1yppyca glass-1e1y6u3"
    },
    te = {
      className: "glass-e911o2 glass-2b8uid"
    };
  return uce("div", {
    className: ri("ui-plan__todo-row", q.className, "plan-list-row", "plan-todo__row", i && "plan-todo__row--selected", r && "plan-todo__row--faded"),
    style: q.style,
    "data-todo-id": e.id,
    children: [nC("button", {
      type: "button",
      className: ri("ui-plan__todo-status-indicator", z.className, Y.className, "plan-list-row__icon", "plan-todo__status-indicator", Zdm(e.status), i && "plan-todo__status-indicator--selected"),
      style: {
        ...z.style,
        ...Y.style
      },
      onClick: M,
      disabled: !s,
      tabIndex: -1,
      "aria-label": i ? "Deselect todo" : `Select todo. Status: ${Gda(e.status)}`,
      children: nC(ki, {
        name: i ? "check" : Xdm(e.status),
        size: "base",
        className: ri("ui-plan__todo-status-icon", Z.className, "plan-todo__status-icon"),
        style: Z.style,
        "aria-hidden": "true"
      }, i ? "selected" : e.status)
    }), nC("textarea", {
      ref: v,
      className: ri("ui-plan__row-text", X.className, "plan-list-row__text plan-list-row__text--editable plan-todo__content--expandable"),
      style: X.style,
      value: e.content,
      onChange: E,
      onBlur: x,
      onKeyDown: w,
      readOnly: !s,
      rows: 1,
      "aria-label": "Todo content",
      placeholder: "Todo description..."
    }), G && nC("div", {
      className: ri("ui-plan__todo-trailing", K.className, "plan-todo__trailing"),
      style: K.style,
      children: uce("button", {
        type: "button",
        className: ri("ui-plan__todo-assignment", Q.className, "plan-todo__assignment"),
        style: Q.style,
        onMouseDown: A,
        onClick: F,
        onMouseEnter: H,
        onMouseLeave: B,
        tabIndex: -1,
        "aria-label": `Assigned to ${L} agent${L !== 1 ? "s" : ""}`,
        children: [O ? nC(ki, {
          name: "spinner",
          modifier: "spin",
          size: "sm",
          "aria-hidden": "true"
        }) : nC(ki, {
          name: "chat-bubble",
          size: "sm",
          "aria-hidden": "true"
        }), L > 1 && nC("span", {
          className: ri("ui-plan__todo-assignment-count", te.className, "plan-todo__assignment-count"),
          style: te.style,
          children: L
        })]
      })
    })]
  });
}
function WTS({
  phaseIndex: e,
  phaseName: t,
  todos: n,
  isEditable: i,
  selectionState: r,
  dispatchSelection: s,
  onContentChange: o,
  onStatusCycle: a,
  onPhaseTodosChange: c,
  onBuildSelectedTodos: l,
  todoAssignments: u,
  onTodoAssignmentClick: h,
  onTodoAssignmentHoverChange: p
}) {
  const [g, f] = Wdm(!1),
    v = Kdm(r, e),
    b = v.size > 0,
    y = RL((z, Y, Z) => {
      s(Gdm({
        todoId: z,
        todoIndex: Y,
        phaseIndex: e,
        shiftKey: Z,
        todos: n
      }));
    }, [s, e, n]),
    w = RL(() => {
      s(Dat(e));
    }, [s, e]),
    E = RL(z => {
      const Y = Vdm(n, v, z);
      c(Y), s(Dat(e)), f(!1);
    }, [c, e, v, n, s]),
    x = RL(() => {
      const z = CCr(n, v);
      c(z), s(Dat(e)), f(!1);
    }, [c, e, v, n, s]),
    A = RL(z => {
      const Y = CCr(n, new Set([z]));
      c(Y);
    }, [c, n]),
    M = RL(async () => {
      if (!l || v.size === 0) return;
      const z = n.filter(Y => v.has(Y.id));
      await l(z, e), s(Dat(e));
    }, [l, e, v, n, s]),
    D = n.length === 0 || n[n.length - 1]?.content.trim() !== "",
    L = RL(() => {
      if (!D) return;
      const z = Wda();
      c([...n, z]), setTimeout(() => {
        const Y = document.querySelector(`[data-todo-id="${z.id}"] textarea`);
        Y instanceof HTMLTextAreaElement && Y.focus();
      }, 0);
    }, [D, c, n]),
    O = !i,
    F = {
      className: "glass-78zum5 glass-dt5ytf"
    },
    H = {
      className: "glass-78zum5 glass-6s0dn4 glass-isnujt glass-11twubx glass-fc7y3v glass-1yxxptd glass-1xte0cv glass-o1l8bm glass-4b2ntj glass-1a02dak glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    B = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-8x9d4c"
    },
    G = {
      className: "glass-2lah0s"
    },
    j = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    q = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!O << 0];
  return uce("div", {
    className: ri("ui-plan__todos-phase", F.className, "plan-todos-section__phase"),
    style: F.style,
    "data-phase-index": e,
    children: [uce("div", {
      className: ri("ui-plan__todos-phase-header", H.className, "plan-todos-section__phase-header"),
      style: H.style,
      children: [nC("span", {
        className: "plan-todos-section__phase-label",
        children: b ? `${v.size} To-do${v.size !== 1 ? "s" : ""} Selected` : t
      }), uce("div", {
        className: ri("ui-plan__todos-phase-actions", B.className, "plan-todos-section__phase-actions"),
        style: B.style,
        children: [b && uce(Ydm, {
          children: [nC(rp, {
            size: "sm",
            icon: "x",
            className: ri("ui-plan__todos-phase-action", G.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
            style: G.style,
            onClick: w,
            "aria-label": "Clear selection"
          }), uce(Pi, {
            open: g,
            onOpenChange: f,
            children: [nC(Pi.Trigger, {
              children: nC(rp, {
                size: "sm",
                icon: "gear",
                className: ri("ui-plan__todos-phase-action", G.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
                style: G.style,
                "aria-label": "Update status"
              })
            }), uce(Pi.Content, {
              "aria-label": "Bulk status",
              children: [nC(Pi.Section, {
                children: wqn.map(z => nC(Pi.Item, {
                  onSelect: () => E(z),
                  leading: nC(Jdm, {
                    status: z
                  }),
                  children: Gda(z)
                }, z))
              }), nC(Pi.Section, {
                children: nC(Pi.Item, {
                  onSelect: x,
                  leading: nC(ki, {
                    name: "trash",
                    size: "sm",
                    "aria-hidden": "true"
                  }),
                  children: "Delete"
                })
              })]
            })]
          }), l && nC(Sr, {
            size: "sm",
            variant: "secondary",
            onClick: M,
            className: ri("ui-plan__todos-phase-action", G.className, "plan-todos-section__phase-action plan-todos-section__phase-action--build"),
            style: G.style,
            children: "Build in New Agent"
          })]
        }), nC(Sr, {
          size: "sm",
          variant: "secondary",
          onClick: L,
          disabled: !D || !i,
          className: ri("ui-plan__todos-phase-action", G.className, "plan-todos-section__phase-action plan-todos-section__phase-action--add"),
          style: G.style,
          leadingIcon: "plus",
          children: "New"
        })]
      })]
    }), nC("div", {
      className: ri("ui-plan__todos-phase-list", j.className, "plan-todos-section__phase-list"),
      style: j.style,
      children: n.length === 0 ? nC("button", {
        type: "button",
        className: ri("ui-plan__row-empty", q.className, "plan-list-row__empty"),
        style: q.style,
        onClick: L,
        disabled: !i,
        children: "Add a to-do to get started"
      }) : n.map((z, Y) => nC(ehm, {
        todo: z,
        todoIndex: Y,
        phaseIndex: e,
        isSelected: v.has(z.id),
        isFaded: b && !v.has(z.id),
        isEditable: i,
        todos: n,
        assignment: u?.[z.id],
        onToggleSelection: (Z, X, K, Q) => y(Z, X, Q),
        onContentChange: o,
        onStatusCycle: a,
        onRemove: A,
        onTodosChange: Z => c(Z),
        onTodoAssignmentClick: h,
        onTodoAssignmentHoverChange: p
      }, z.id))
    })]
  });
}
function GTS({
  todos: e,
  onTodosChange: t,
  isEditable: n = !0,
  isProject: i = !1,
  phases: r,
  onPhaseTodosChange: s,
  onBuildSelectedTodos: o,
  todoAssignments: a,
  onTodoAssignmentClick: c,
  onTodoAssignmentHoverChange: l
}) {
  const [u, h] = OTS(HTS, void 0, zdm),
    [p, g] = Wdm(!1),
    f = RL((Q, te) => {
      const ee = e.map(ne => ne.id === Q ? {
        ...ne,
        content: te
      } : ne);
      t(ee);
    }, [e, t]),
    v = RL(Q => {
      const te = jdm(e, Q);
      t(te);
    }, [e, t]),
    b = RL(Q => (te, ee) => {
      if (!s || !r) return;
      const ne = r[Q];
      if (!ne) return;
      const oe = ne.todos.map(ce => ce.id === te ? {
        ...ce,
        content: ee
      } : ce);
      s(Q, oe);
    }, [s, r]),
    y = RL(Q => te => {
      if (!s || !r) return;
      const ee = r[Q];
      if (!ee) return;
      const ne = jdm(ee.todos, te);
      s(Q, ne);
    }, [s, r]),
    w = RL(Q => te => {
      s?.(Q, te);
    }, [s]),
    E = Kdm(u, aGe),
    x = E.size > 0,
    A = RL((Q, te, ee) => {
      h(Gdm({
        todoId: Q,
        todoIndex: te,
        phaseIndex: aGe,
        shiftKey: ee,
        todos: e
      }));
    }, [e]),
    M = RL(() => {
      h(Dat(aGe));
    }, []),
    D = RL(Q => {
      const te = Vdm(e, E, Q);
      t(te), h(Dat(aGe)), g(!1);
    }, [e, t, E]),
    L = RL(() => {
      const Q = CCr(e, E);
      t(Q), h(Dat(aGe)), g(!1);
    }, [e, t, E]),
    O = RL(Q => {
      const te = CCr(e, new Set([Q]));
      t(te);
    }, [e, t]),
    F = RL(async () => {
      if (!o || E.size === 0) return;
      const Q = e.filter(te => E.has(te.id));
      await o(Q, aGe), h(Dat(aGe));
    }, [e, o, E]),
    H = e.length === 0 || (e[e.length - 1]?.content.trim() ?? "") !== "",
    B = RL(() => {
      if (!H) return;
      const Q = Wda();
      t([...e, Q]), setTimeout(() => {
        const te = document.querySelector(`[data-todo-id="${Q.id}"] textarea`);
        te instanceof HTMLTextAreaElement && te.focus();
      }, 0);
    }, [H, e, t]),
    G = !n,
    j = {
      className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1p0p6hz glass-jbqb8w"
    },
    q = {
      className: "glass-78zum5 glass-dt5ytf"
    },
    z = {
      className: "glass-78zum5 glass-6s0dn4 glass-isnujt glass-11twubx glass-fc7y3v glass-1yxxptd glass-1xte0cv glass-o1l8bm glass-4b2ntj glass-1a02dak glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    Y = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-8x9d4c"
    },
    Z = {
      className: "glass-2lah0s"
    },
    X = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    K = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!G << 0];
  return i && r && r.length > 0 ? nC("div", {
    className: ri("ui-plan", j.className, "plan-todos-section"),
    style: j.style,
    children: r.map((Q, te) => nC(WTS, {
      dispatchSelection: h,
      isEditable: n,
      onBuildSelectedTodos: o,
      onContentChange: b(te),
      onPhaseTodosChange: w(te),
      onStatusCycle: y(te),
      onTodoAssignmentClick: c,
      onTodoAssignmentHoverChange: l,
      phaseIndex: te,
      phaseName: Q.name,
      selectionState: u,
      todoAssignments: a,
      todos: Q.todos
    }, Q.name || `phase-${te}`))
  }) : nC("div", {
    className: ri("ui-plan", j.className, "plan-todos-section"),
    style: j.style,
    children: uce("div", {
      className: ri("ui-plan__todos-phase", q.className, "plan-todos-section__phase"),
      style: q.style,
      "data-phase-index": aGe,
      children: [uce("div", {
        className: ri("ui-plan__todos-phase-header", z.className, "plan-todos-section__phase-header"),
        style: z.style,
        children: [nC("span", {
          className: "plan-todos-section__phase-label",
          children: x ? `${E.size} To-do${E.size !== 1 ? "s" : ""} Selected` : `${e.length} To-do${e.length !== 1 ? "s" : ""}`
        }), uce("div", {
          className: ri("ui-plan__todos-phase-actions", Y.className, "plan-todos-section__phase-actions"),
          style: Y.style,
          children: [x && uce(Ydm, {
            children: [nC(rp, {
              size: "sm",
              icon: "x",
              className: ri("ui-plan__todos-phase-action", Z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
              style: Z.style,
              onClick: M,
              "aria-label": "Clear selection"
            }), uce(Pi, {
              open: p,
              onOpenChange: g,
              children: [nC(Pi.Trigger, {
                children: nC(rp, {
                  size: "sm",
                  icon: "gear",
                  className: ri("ui-plan__todos-phase-action", Z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
                  style: Z.style,
                  "aria-label": "Update status"
                })
              }), uce(Pi.Content, {
                "aria-label": "Bulk status",
                children: [nC(Pi.Section, {
                  children: wqn.map(Q => nC(Pi.Item, {
                    onSelect: () => D(Q),
                    leading: nC(Jdm, {
                      status: Q
                    }),
                    children: Gda(Q)
                  }, Q))
                }), nC(Pi.Section, {
                  children: nC(Pi.Item, {
                    onSelect: L,
                    leading: nC(ki, {
                      name: "trash",
                      size: "sm",
                      "aria-hidden": "true"
                    }),
                    children: "Delete"
                  })
                })]
              })]
            }), o && nC(Sr, {
              size: "sm",
              variant: "secondary",
              onClick: F,
              className: ri("ui-plan__todos-phase-action", Z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--build"),
              style: Z.style,
              children: "Build in New Agent"
            })]
          }), nC(Sr, {
            size: "sm",
            variant: "secondary",
            onClick: B,
            disabled: !H || !n,
            className: ri("ui-plan__todos-phase-action", Z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--add"),
            style: Z.style,
            leadingIcon: "plus",
            children: "New"
          })]
        })]
      }), nC("div", {
        className: ri("ui-plan__todos-phase-list", X.className, "plan-todos-section__phase-list"),
        style: X.style,
        children: e.length === 0 ? nC("button", {
          type: "button",
          className: ri("ui-plan__row-empty", K.className, "plan-list-row__empty"),
          style: K.style,
          onClick: B,
          disabled: !n,
          children: "Add a to-do to get started"
        }) : e.map((Q, te) => nC(ehm, {
          todo: Q,
          todoIndex: te,
          phaseIndex: aGe,
          isSelected: E.has(Q.id),
          isFaded: x && !E.has(Q.id),
          isEditable: n,
          todos: e,
          assignment: a?.[Q.id],
          onToggleSelection: (ee, ne, oe, ce) => A(ee, ne, ce),
          onContentChange: f,
          onStatusCycle: v,
          onRemove: O,
          onTodosChange: t,
          onTodoAssignmentClick: c,
          onTodoAssignmentHoverChange: l
        }, Q.id))
      })]
    })
  });
}
Hf(), ti(), jg(), xo(), hi(), Q$e(), Tg(), mlr(), v0(), ho(), b_(), I(), mi(), ii(), wI(), hi(), Ui(), Qt(), VD(), Wi(), lo(), gH(), bNe(), nzt();
var jTS = new Set([ft.file, ft.vscodeRemote, ft.vscodeUserData]);
function thm(e) {
  const t = /^([A-Za-z][A-Za-z0-9+.-]*):/u.exec(e);
  if (!t) return;
  const n = t[1].toLowerCase();
  if (jTS.has(n)) try {
    return Ae.parse(e);
  } catch {
    return;
  }
}
function TCr(e) {
  if (!(!e.startsWith("~/") && !e.startsWith("~\\"))) return e.slice(2).replace(/\\/g, "/");
}
function VTS(e) {
  return e === ".cursor/plans" || e.startsWith(".cursor/plans/");
}
function jda(e) {
  if (!(!igt(e, !0) || !e9e(e.charCodeAt(2)))) return eMe(e);
}
async function nhm(e, t, n) {
  try {
    let i;
    const r = TCr(e);
    if (r !== void 0) {
      const h = await n.pathService.userHome();
      i = Zr(h, r);
      const p = await n.fileService.exists(i);
      if (p || !VTS(r)) return {
        uri: i,
        exists: p,
        href: e
      };
      const g = Zr(n.pathService.userHome({
        preferLocal: !0
      }), r);
      return (await n.fileService.exists(g)) ? {
        uri: g,
        exists: !0,
        href: e
      } : {
        uri: i,
        exists: !1,
        href: e
      };
    }
    const s = thm(e);
    if (s) {
      const h = await n.fileService.exists(s);
      return {
        uri: s,
        exists: h,
        href: e
      };
    }
    const o = e.startsWith("/") ? e : jda(e);
    if (o !== void 0) {
      i = Ae.file(o);
      const h = await n.fileService.exists(i);
      return {
        uri: i,
        exists: h,
        href: e
      };
    }
    const a = n.workspaceContextService.getWorkspace().folders;
    for (const h of a) {
      const p = h.toResource(e);
      if (await n.fileService.exists(p)) return {
        uri: p,
        exists: !0,
        href: e
      };
    }
    const c = Ae.joinPath(t, ".."),
      l = Ae.joinPath(c, e);
    return (await n.fileService.exists(l)) ? {
      uri: l,
      exists: !0,
      href: e
    } : a.length > 0 ? {
      uri: a[0].toResource(e),
      exists: !1,
      href: e
    } : {
      uri: l,
      exists: !1,
      href: e
    };
  } catch (i) {
    console.error("[citationLinkUtils] Failed to resolve citation path:", e, i);
    return;
  }
}
function qTS(e, t, n, i) {
  try {
    const r = TCr(e);
    if (r !== void 0) return i ? Zr(i, r) : void 0;
    const s = thm(e);
    if (s) return s;
    const o = e.startsWith("/") ? e : jda(e);
    if (o !== void 0) return Ae.file(o);
    const a = n.getWorkspace().folders;
    if (a.length > 0) return a[0].toResource(e);
    const c = Ae.joinPath(t, "..");
    return Ae.joinPath(c, e);
  } catch (r) {
    console.error("[citationLinkUtils] Failed to resolve citation path sync:", e, r);
    return;
  }
}