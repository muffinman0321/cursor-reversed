function xyw({
  agent: t,
  isHighlighted: e,
  isDimmed: n,
  onAgentClick: i
}) {
  const r = i !== void 0,
    s = t.name || "New Chat",
    o = Iyw(() => {
      i?.(t.id);
    }, [t.id, i]),
    a = !r,
    l = e || t.isGenerating === !0,
    c = {
      0: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      4: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-1ypdohk glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      2: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      6: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      1: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      5: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-1ypdohk glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      3: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      7: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      }
    }[!a << 2 | !!a << 1 | !!n << 0],
    u = {
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1pwdyn5 glass-4b2ntj"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1pwdyn5 glass-19aaqeu"
      }
    }[!!l << 0],
    d = {
      className: "glass-fc7y3v"
    },
    h = {
      0: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-fc7y3v glass-1yxxptd glass-19aaqeu glass-7gh5u8 glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8"
      },
      1: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-fc7y3v glass-1yxxptd glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8 glass-1wd3ewq"
      }
    }[!!e << 0],
    p = {
      0: {
        className: "glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1"
      },
      1: {
        className: "glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-19aaqeu"
      }
    }[!!e << 0];
  return TOn("button", {
    type: "button",
    className: pi("ui-plan__reference-row", c.className, pi("plan-list-row", "plan-references-section__item", e && "plan-references-section__item--highlighted", n && "plan-references-section__item--dimmed")),
    style: c.style,
    onClick: o,
    disabled: !r,
    "aria-label": r ? `Open agent ${s}` : s,
    children: [TRt("span", {
      className: pi("ui-plan__reference-icon", u.className, pi("plan-list-row__icon", "plan-references-section__icon", t.isGenerating && "plan-references-section__icon--generating")),
      style: u.style,
      children: t.isGenerating ? TRt($t, {
        name: "spinner",
        modifier: "spin",
        size: "base",
        "aria-hidden": "true"
      }) : TRt("span", {
        className: pi("ui-plan__reference-chat-icon", d.className, pi(uBr("chat"), "plan-references-section__chat-icon")),
        style: d.style,
        "aria-hidden": "true"
      })
    }), TOn("span", {
      className: pi("ui-plan__row-text", h.className, "plan-list-row__text"),
      style: h.style,
      children: [s, t.isAuthor && TOn("span", {
        className: pi("ui-plan__row-meta", p.className, "plan-list-row__meta"),
        style: p.style,
        children: [" \xB7 ", "Author"]
      }), (t.assignedTodoCount ?? 0) > 0 && TOn("span", {
        className: pi("ui-plan__row-meta", p.className, "plan-list-row__meta"),
        style: p.style,
        children: [" \xB7 ", t.assignedTodoCount, " todo", t.assignedTodoCount !== 1 ? "s" : "", " assigned"]
      })]
    })]
  });
}
function Ayw({
  agents: t,
  highlightedAgentIds: e,
  onAgentClick: n,
  onNewAgent: i
}) {
  const r = new Set(e ?? []),
    s = r.size > 0,
    o = `Referenced by ${t.length} Agent${t.length !== 1 ? "s" : ""}`,
    a = !i,
    l = {
      className: "glass-78zum5 glass-dt5ytf glass-1p0p6hz"
    },
    c = {
      className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    u = {
      className: "glass-fc7y3v glass-o1l8bm glass-4b2ntj"
    },
    d = {
      className: "glass-2lah0s"
    },
    h = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    p = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!a << 0];
  return TOn("div", {
    className: pi("ui-plan", l.className, "plan-references-section"),
    style: l.style,
    "data-field": "plan-references-section",
    children: [TOn("div", {
      className: pi("ui-plan__references-header", c.className, "plan-references-section__header"),
      style: c.style,
      children: [TRt("span", {
        className: pi("ui-plan__references-title", u.className, "plan-references-section__title"),
        style: u.style,
        "data-field": "plan-references-title",
        children: o
      }), i && TRt(Fn, {
        size: "sm",
        variant: "secondary",
        onClick: i,
        className: pi("ui-plan__references-new-button", d.className, "plan-references-section__new-button"),
        style: d.style,
        "data-field": "plan-references-new-agent",
        leadingIcon: "plus",
        children: "New"
      })]
    }), TRt("div", {
      className: pi("ui-plan__references-list", h.className, "plan-references-section__list"),
      style: h.style,
      children: t.length === 0 ? TRt("button", {
        type: "button",
        className: pi("ui-plan__row-empty", p.className, "plan-list-row__empty"),
        style: p.style,
        onClick: i,
        disabled: !i,
        children: "Add an agent to get started"
      }) : t.map(f => {
        const g = r.has(f.id);
        return TRt(xyw, {
          agent: f,
          isHighlighted: g,
          isDimmed: s && !g,
          onAgentClick: n
        }, f.id);
      })
    })]
  });
}
var Ryw = L({
    "plan-references-section.react.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  EOn,
  jKe,
  Wfv = L({
    "plan-todos-types.js"() {
      "use strict";

      E(), EOn = ["pending", "in_progress", "completed", "cancelled"], jKe = -1;
    }
  });
function Gfv(t) {
  return {
    type: "TOGGLE_SELECTION",
    payload: t
  };
}
function ERt(t) {
  return {
    type: "CLEAR_SELECTION",
    payload: {
      phaseIndex: t
    }
  };
}
function Pyw(t, e, n, i) {
  if (t === null) return new Set([e]);
  const r = i.findIndex(l => l.id === t);
  if (r === -1) return new Set([e]);
  const s = Math.min(r, n),
    o = Math.max(r, n),
    a = new Set();
  for (let l = s; l <= o; l++) {
    const c = i[l];
    c && a.add(c.id);
  }
  return a;
}
function Myw(t) {
  const e = EOn.indexOf(t),
    n = e === -1 ? 0 : (e + 1) % EOn.length;
  return EOn[n];
}
function qfv(t, e) {
  return t.map(n => {
    if (n.id !== e) return n;
    const i = Myw(n.status);
    return {
      ...n,
      status: i
    };
  });
}
function zfv(t, e, n) {
  return t.map(i => e.has(i.id) ? {
    ...i,
    status: n
  } : i);
}
function HAs(t, e) {
  return t.filter(n => !e.has(n.id));
}
var Vfv = L({
  "plan-todos-commands.js"() {
    "use strict";

    E(), Wfv();
  }
});
function Kfv() {
  return `todo-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}
function nYl(t) {
  return {
    id: t ?? Kfv(),
    content: "",
    status: "pending",
    dependencies: []
  };
}
function Dyw(t, e) {
  const n = e ?? Kfv;
  if (t.key === "Enter" && !t.shiftKey) {
    if (t.cursorPosition === 0) {
      const o = nYl(n());
      return {
        type: "insertAbove",
        todoIndex: t.todoIndex,
        newTodo: o,
        focusTodoId: t.todoId,
        focusCursorPosition: 0
      };
    }
    const i = t.value.slice(0, t.cursorPosition),
      r = t.value.slice(t.cursorPosition),
      s = {
        id: n(),
        content: r,
        status: "pending",
        dependencies: []
      };
    return {
      type: "split",
      todoId: t.todoId,
      todoIndex: t.todoIndex,
      leftContent: i,
      rightContent: r,
      newTodo: s,
      focusTodoId: s.id,
      focusCursorPosition: 0
    };
  }
  if (t.key === "Backspace") {
    if (t.value === "" && t.todos.length > 1) {
      const i = t.todoIndex > 0 ? t.todoIndex - 1 : 0,
        r = t.todos[i];
      return r ? {
        type: "delete",
        todoId: t.todoId,
        todoIndex: t.todoIndex,
        focusTodoId: r.id,
        focusCursorPosition: r.content.length
      } : null;
    }
    if (t.cursorPosition === 0 && t.todoIndex > 0) {
      const i = t.todos[t.todoIndex - 1];
      if (!i) return null;
      const r = i.content + t.value;
      return {
        type: "merge",
        todoId: t.todoId,
        todoIndex: t.todoIndex,
        prevTodoId: i.id,
        mergedContent: r,
        focusTodoId: i.id,
        focusCursorPosition: i.content.length
      };
    }
  }
  if (t.key === "ArrowUp" && t.currentLine === 0 && t.todoIndex > 0) {
    const r = t.todos[t.todoIndex - 1];
    return r ? {
      type: "jump",
      direction: "up",
      fromTodoId: t.todoId,
      toTodoId: r.id,
      cursorPosition: Math.min(t.cursorPosition, r.content.length)
    } : null;
  }
  if (t.key === "ArrowDown" && t.currentLine === t.totalLines - 1 && t.todoIndex < t.todos.length - 1) {
    const r = t.todos[t.todoIndex + 1];
    return r ? {
      type: "jump",
      direction: "down",
      fromTodoId: t.todoId,
      toTodoId: r.id,
      cursorPosition: Math.min(t.cursorPosition, r.content.length)
    } : null;
  }
  return null;
}
function Nyw(t, e) {
  switch (e.type) {
    case "split":
      {
        const i = [...t.map(r => r.id === e.todoId ? {
          ...r,
          content: e.leftContent
        } : r)];
        return i.splice(e.todoIndex + 1, 0, e.newTodo), i;
      }
    case "merge":
      return t.map(i => i.id === e.prevTodoId ? {
        ...i,
        content: e.mergedContent
      } : i).filter(i => i.id !== e.todoId);
    case "delete":
      return t.filter(n => n.id !== e.todoId);
    case "insertAbove":
      {
        const n = [...t];
        return n.splice(e.todoIndex, 0, e.newTodo), n;
      }
    case "jump":
      return [...t];
    default:
      {
        const n = e;
        return [...t];
      }
  }
}
var Lyw = L({
  "plan-todos-keymap.js"() {
    "use strict";

    E();
  }
});
function Yfv() {
  return {
    phaseSelections: new Map(),
    lastSelectedTodoId: null
  };
}
function Xfv(t, e) {
  return t.phaseSelections.get(e) ?? new Set();
}
function Oyw(t, e) {
  switch (e.type) {
    case "TOGGLE_SELECTION":
      {
        const {
          todoId: n,
          todoIndex: i,
          phaseIndex: r,
          shiftKey: s,
          todos: o
        } = e.payload;
        if (s && t.lastSelectedTodoId !== null) {
          const d = Pyw(t.lastSelectedTodoId, n, i, o),
            h = new Map(t.phaseSelections);
          return h.set(r, new Set(d)), {
            phaseSelections: h,
            lastSelectedTodoId: n
          };
        }
        const a = t.phaseSelections.get(r) ?? new Set(),
          l = a.has(n),
          c = new Set(a);
        c.has(n) ? c.delete(n) : c.add(n);
        const u = new Map(t.phaseSelections);
        return u.set(r, c), {
          phaseSelections: u,
          lastSelectedTodoId: l ? t.lastSelectedTodoId : n
        };
      }
    case "CLEAR_SELECTION":
      {
        const {
            phaseIndex: n
          } = e.payload,
          i = new Map(t.phaseSelections);
        return i.set(n, new Set()), {
          phaseSelections: i,
          lastSelectedTodoId: null
        };
      }
    case "CLEAR_ALL_SELECTIONS":
      return Yfv();
    default:
      {
        const n = e;
        return t;
      }
  }
}
var Fyw = L({
  "plan-todos-reducer.js"() {
    "use strict";

    E(), Vfv();
  }
});
import { useCallback as v5, useEffect as Qfv, useReducer as Byw, useRef as iYl, useState as Zfv } from "./react-runtime/react/esm-index-production.js";
import { jsx as QT, jsxs as jye, Fragment as Jfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rYl(t) {
  switch (t) {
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
        const e = t;
        return "";
      }
  }
}
function egv(t) {
  switch (t) {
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
        const e = t;
        return "circle";
      }
  }
}
function tgv(t) {
  return `plan-todo__status-indicator--${t}`;
}
function ngv(t, e) {
  switch (t) {
    case "pending":
      return {
        0: {
          className: "glass-1qh17o"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!e << 0];
    case "in_progress":
      return {
        0: {
          className: "glass-1mh7f6w"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!e << 0];
    case "completed":
      return {
        0: {
          className: "glass-1mh7f6w"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!e << 0];
    case "cancelled":
      return {
        0: {
          className: "glass-1qh17o glass-byyjgo"
        },
        1: {
          className: "glass-1nqczng glass-1hc1fzr"
        }
      }[!!e << 0];
    default:
      {
        const n = t;
        return {
          0: {},
          1: {
            className: "glass-1nqczng glass-1hc1fzr"
          }
        }[!!e << 0];
      }
  }
}
function igv({
  status: t
}) {
  const e = ngv(t, !1);
  return QT($t, {
    name: egv(t),
    size: "sm",
    className: pi("ui-plan__todo-menu-status-icon", e.className, tgv(t)),
    style: e.style,
    "aria-hidden": "true"
  });
}
function rgv({
  todo: t,
  todoIndex: e,
  phaseIndex: n,
  isSelected: i,
  isFaded: r,
  isEditable: s,
  todos: o,
  assignment: a,
  onToggleSelection: l,
  onContentChange: c,
  onStatusCycle: u,
  onRemove: d,
  onTodosChange: h,
  onTodoAssignmentClick: p,
  onTodoAssignmentHoverChange: f
}) {
  const g = iYl(null),
    _ = iYl(!1),
    b = iYl(void 0),
    y = v5(X => {
      if (!s) return;
      if (X.key === "Escape") {
        X.preventDefault(), t.content.trim() === "" ? d(t.id) : X.currentTarget.blur();
        return;
      }
      const ee = X.currentTarget,
        te = ee.value,
        ie = ee.selectionStart,
        se = te.split(`
`).length,
        oe = te.slice(0, ie).split(`
`).length - 1,
        le = {
          key: X.key,
          shiftKey: X.shiftKey,
          todos: o,
          todoId: t.id,
          todoIndex: e,
          value: te,
          cursorPosition: ie,
          totalLines: se,
          currentLine: oe
        },
        ce = Dyw(le);
      if (ce) {
        X.preventDefault();
        const ae = Nyw(o, ce);
        h(ae), requestAnimationFrame(() => {
          const de = ce.type === "jump" ? ce.toTodoId : "focusTodoId" in ce ? ce.focusTodoId : null,
            ue = ce.type === "jump" ? ce.cursorPosition : "focusCursorPosition" in ce ? ce.focusCursorPosition : 0;
          if (de) {
            const pe = document.querySelector(`[data-todo-id="${de}"] textarea`);
            pe instanceof HTMLTextAreaElement && (pe.focus(), pe.setSelectionRange(ue, ue));
          }
        });
      }
    }, [s, t.id, t.content, e, o, d, h]),
    S = v5(X => {
      c(t.id, X.target.value);
    }, [t.id, c]),
    k = v5(() => {
      s && t.content.trim() === "" && d(t.id);
    }, [s, t.id, t.content, d]),
    w = v5(X => {
      X.preventDefault();
    }, []),
    T = v5(X => {
      if (X.stopPropagation(), !!s) {
        if (X.metaKey || X.ctrlKey) {
          u(t.id);
          return;
        }
        l(t.id, e, n, X.shiftKey);
      }
    }, [s, n, t.id, e, u, l]),
    I = a?.composerIds,
    A = I?.length ?? 0,
    P = a?.isGenerating === !0,
    M = v5(X => {
      X.stopPropagation(), !(!I || A === 0) && p?.(t.id, I);
    }, [A, I, t.id, p]),
    N = v5(() => {
      I && A > 0 && (_.current = !0, f?.(I));
    }, [A, I, f]),
    O = v5(() => {
      _.current = !1, f?.([]);
    }, [f]);
  Qfv(() => {
    const X = b.current;
    b.current = A, X !== void 0 && X > 0 && A === 0 && (_.current = !1, f?.([]));
  }, [A, f]), Qfv(() => () => {
    _.current && f?.([]);
  }, [f]);
  const U = A > 0,
    j = !s,
    $ = {
      0: {
        className: "glass-78zum5 glass-1dbef6d glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t7dq6l glass-isnujt glass-1cy8zhl glass-1ypdohk"
      },
      1: {
        className: "glass-78zum5 glass-1dbef6d glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t7dq6l glass-isnujt glass-1cy8zhl glass-1ypdohk glass-byyjgo"
      }
    }[!!r << 0],
    H = {
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-qcrz7y glass-1ypdohk glass-ek66a6 glass-fflwv"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-qcrz7y glass-ek66a6 glass-fflwv glass-t0e3qv"
      }
    }[!!j << 0],
    W = ngv(t.status, i),
    z = {
      className: "glass-131lqwx glass-1aquc0h glass-ykr0s4 glass-1yruv16 glass-1u6ievf glass-1g0ag68"
    },
    K = {
      0: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-19aaqeu glass-7gh5u8 glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-jyslct glass-tt52l0 glass-2lwn1j glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1gom2ui glass-1adxu5o glass-10rt4f6 glass-1nqw3gc glass-v7adkg glass-1bfqc4q glass-gcxhl1 glass-llg6mm glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-euugli glass-sdcz8n glass-1qty7v1 glass-1plvlek glass-brixnn glass-1mzt3pk glass-13faqbe glass-10wlt62 glass-5f5z56 glass-fc7y3v glass-1yxxptd glass-1xte0cv"
      },
      1: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-1wd3ewq glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-jyslct glass-tt52l0 glass-2lwn1j glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1gom2ui glass-1adxu5o glass-10rt4f6 glass-1nqw3gc glass-v7adkg glass-1bfqc4q glass-gcxhl1 glass-llg6mm glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-euugli glass-sdcz8n glass-1qty7v1 glass-1plvlek glass-brixnn glass-1mzt3pk glass-13faqbe glass-10wlt62 glass-5f5z56 glass-fc7y3v glass-1yxxptd glass-1xte0cv"
      }
    }[!!i << 0],
    G = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-2lah0s"
    },
    Y = {
      className: "glass-78zum5 glass-6s0dn4 glass-137clkk glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1ypdohk glass-4b2ntj glass-xs50az glass-11wthnw glass-1ja60sm glass-1yppyca glass-1e1y6u3"
    },
    Q = {
      className: "glass-e911o2 glass-2b8uid"
    };
  return jye("div", {
    className: pi("ui-plan__todo-row", $.className, "plan-list-row", "plan-todo__row", i && "plan-todo__row--selected", r && "plan-todo__row--faded"),
    style: $.style,
    "data-todo-id": t.id,
    children: [QT("button", {
      type: "button",
      className: pi("ui-plan__todo-status-indicator", H.className, W.className, "plan-list-row__icon", "plan-todo__status-indicator", tgv(t.status), i && "plan-todo__status-indicator--selected"),
      style: {
        ...H.style,
        ...W.style
      },
      onClick: T,
      disabled: !s,
      tabIndex: -1,
      "aria-label": i ? "Deselect todo" : `Select todo. Status: ${rYl(t.status)}`,
      children: QT($t, {
        name: i ? "check" : egv(t.status),
        size: "base",
        className: pi("ui-plan__todo-status-icon", z.className, "plan-todo__status-icon"),
        style: z.style,
        "aria-hidden": "true"
      }, i ? "selected" : t.status)
    }), QT("textarea", {
      ref: g,
      className: pi("ui-plan__row-text", K.className, "plan-list-row__text plan-list-row__text--editable plan-todo__content--expandable"),
      style: K.style,
      value: t.content,
      onChange: S,
      onBlur: k,
      onKeyDown: y,
      readOnly: !s,
      rows: 1,
      "aria-label": "Todo content",
      placeholder: "Todo description..."
    }), U && QT("div", {
      className: pi("ui-plan__todo-trailing", G.className, "plan-todo__trailing"),
      style: G.style,
      children: jye("button", {
        type: "button",
        className: pi("ui-plan__todo-assignment", Y.className, "plan-todo__assignment"),
        style: Y.style,
        onMouseDown: w,
        onClick: M,
        onMouseEnter: N,
        onMouseLeave: O,
        tabIndex: -1,
        "aria-label": `Assigned to ${A} agent${A !== 1 ? "s" : ""}`,
        children: [P ? QT($t, {
          name: "spinner",
          modifier: "spin",
          size: "sm",
          "aria-hidden": "true"
        }) : QT($t, {
          name: "chat-bubble",
          size: "sm",
          "aria-hidden": "true"
        }), A > 1 && QT("span", {
          className: pi("ui-plan__todo-assignment-count", Q.className, "plan-todo__assignment-count"),
          style: Q.style,
          children: A
        })]
      })
    })]
  });
}
function Uyw({
  phaseIndex: t,
  phaseName: e,
  todos: n,
  isEditable: i,
  selectionState: r,
  dispatchSelection: s,
  onContentChange: o,
  onStatusCycle: a,
  onPhaseTodosChange: l,
  onBuildSelectedTodos: c,
  todoAssignments: u,
  onTodoAssignmentClick: d,
  onTodoAssignmentHoverChange: h
}) {
  const [p, f] = Zfv(!1),
    g = Xfv(r, t),
    _ = g.size > 0,
    b = v5((H, W, z) => {
      s(Gfv({
        todoId: H,
        todoIndex: W,
        phaseIndex: t,
        shiftKey: z,
        todos: n
      }));
    }, [s, t, n]),
    y = v5(() => {
      s(ERt(t));
    }, [s, t]),
    S = v5(H => {
      const W = zfv(n, g, H);
      l(W), s(ERt(t)), f(!1);
    }, [l, t, g, n, s]),
    k = v5(() => {
      const H = HAs(n, g);
      l(H), s(ERt(t)), f(!1);
    }, [l, t, g, n, s]),
    w = v5(H => {
      const W = HAs(n, new Set([H]));
      l(W);
    }, [l, n]),
    T = v5(async () => {
      if (!c || g.size === 0) return;
      const H = n.filter(W => g.has(W.id));
      await c(H, t), s(ERt(t));
    }, [c, t, g, n, s]),
    I = n.length === 0 || n[n.length - 1]?.content.trim() !== "",
    A = v5(() => {
      if (!I) return;
      const H = nYl();
      l([...n, H]), setTimeout(() => {
        const W = document.querySelector(`[data-todo-id="${H.id}"] textarea`);
        W instanceof HTMLTextAreaElement && W.focus();
      }, 0);
    }, [I, l, n]),
    P = !i,
    M = {
      className: "glass-78zum5 glass-dt5ytf"
    },
    N = {
      className: "glass-78zum5 glass-6s0dn4 glass-isnujt glass-11twubx glass-fc7y3v glass-1yxxptd glass-1xte0cv glass-o1l8bm glass-4b2ntj glass-1a02dak glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    O = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-8x9d4c"
    },
    U = {
      className: "glass-2lah0s"
    },
    j = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    $ = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!P << 0];
  return jye("div", {
    className: pi("ui-plan__todos-phase", M.className, "plan-todos-section__phase"),
    style: M.style,
    "data-phase-index": t,
    children: [jye("div", {
      className: pi("ui-plan__todos-phase-header", N.className, "plan-todos-section__phase-header"),
      style: N.style,
      children: [QT("span", {
        className: "plan-todos-section__phase-label",
        children: _ ? `${g.size} To-do${g.size !== 1 ? "s" : ""} Selected` : e
      }), jye("div", {
        className: pi("ui-plan__todos-phase-actions", O.className, "plan-todos-section__phase-actions"),
        style: O.style,
        children: [_ && jye(Jfv, {
          children: [QT(co, {
            size: "sm",
            icon: "x",
            className: pi("ui-plan__todos-phase-action", U.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
            style: U.style,
            onClick: y,
            "aria-label": "Clear selection"
          }), jye(mn, {
            open: p,
            onOpenChange: f,
            children: [QT(mn.Trigger, {
              children: QT(co, {
                size: "sm",
                icon: "gear",
                className: pi("ui-plan__todos-phase-action", U.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
                style: U.style,
                "aria-label": "Update status"
              })
            }), jye(mn.Content, {
              "aria-label": "Bulk status",
              children: [QT(mn.Section, {
                children: EOn.map(H => QT(mn.Item, {
                  onSelect: () => S(H),
                  leading: QT(igv, {
                    status: H
                  }),
                  children: rYl(H)
                }, H))
              }), QT(mn.Section, {
                children: QT(mn.Item, {
                  onSelect: k,
                  leading: QT($t, {
                    name: "trash",
                    size: "sm",
                    "aria-hidden": "true"
                  }),
                  children: "Delete"
                })
              })]
            })]
          }), c && QT(Fn, {
            size: "sm",
            variant: "secondary",
            onClick: T,
            className: pi("ui-plan__todos-phase-action", U.className, "plan-todos-section__phase-action plan-todos-section__phase-action--build"),
            style: U.style,
            children: "Build in New Agent"
          })]
        }), QT(Fn, {
          size: "sm",
          variant: "secondary",
          onClick: A,
          disabled: !I || !i,
          className: pi("ui-plan__todos-phase-action", U.className, "plan-todos-section__phase-action plan-todos-section__phase-action--add"),
          style: U.style,
          leadingIcon: "plus",
          children: "New"
        })]
      })]
    }), QT("div", {
      className: pi("ui-plan__todos-phase-list", j.className, "plan-todos-section__phase-list"),
      style: j.style,
      children: n.length === 0 ? QT("button", {
        type: "button",
        className: pi("ui-plan__row-empty", $.className, "plan-list-row__empty"),
        style: $.style,
        onClick: A,
        disabled: !i,
        children: "Add a to-do to get started"
      }) : n.map((H, W) => QT(rgv, {
        todo: H,
        todoIndex: W,
        phaseIndex: t,
        isSelected: g.has(H.id),
        isFaded: _ && !g.has(H.id),
        isEditable: i,
        todos: n,
        assignment: u?.[H.id],
        onToggleSelection: (z, K, G, Y) => b(z, K, Y),
        onContentChange: o,
        onStatusCycle: a,
        onRemove: w,
        onTodosChange: z => l(z),
        onTodoAssignmentClick: d,
        onTodoAssignmentHoverChange: h
      }, H.id))
    })]
  });
}