function VNw(t, e, n) {
  const i = e.properties[t.id];
  if (n.value.kind === "missing") {
    const r = fMs(t, i);
    return n.operator === "is" ? r : !r;
  }
  switch (t.type) {
    case "multiSelect":
      {
        const r = Array.isArray(i) && n.value.kind === "option" && i.includes(n.value.value);
        return n.operator === "contains" ? r : !r;
      }
    case "text":
      return typeof i != "string" || n.value.kind !== "text" ? n.operator === "isNot" || n.operator === "doesNotContain" : n.operator === "contains" ? i.toLocaleLowerCase().includes(n.value.value.toLocaleLowerCase()) : n.operator === "doesNotContain" ? !i.toLocaleLowerCase().includes(n.value.value.toLocaleLowerCase()) : n.operator === "is" ? i === n.value.value : i !== n.value.value;
    case "number":
      {
        if (typeof i != "number" || n.value.kind !== "number") return n.operator === "isNot";
        switch (n.operator) {
          case "is":
            return i === n.value.value;
          case "isNot":
            return i !== n.value.value;
          case "greaterThan":
            return i > n.value.value;
          case "lessThan":
            return i < n.value.value;
          default:
            return !1;
        }
      }
    case "boolean":
      return typeof i == "boolean" && n.value.kind === "boolean" ? n.operator === "is" ? i === n.value.value : i !== n.value.value : n.operator === "isNot";
    case "select":
      return typeof i == "string" && n.value.kind === "option" ? n.operator === "is" ? i === n.value.value : i !== n.value.value : n.operator === "isNot";
    default:
      return t;
  }
}
function KNw(t) {
  const e = new Set(t.config.propertyDefinitions.map(i => i.id));
  let n = "__cursor_project_database_group";
  for (; e.has(n);) n = `${n}_`;
  return n;
}
function URv(t, e) {
  const n = Jtc(t, e),
    i = odt(t, n.groupBy);
  if (i === void 0) return t;
  const r = n.filter === void 0 ? void 0 : odt(t, n.filter.propertyId),
    s = m6n(t),
    o = new Map(s.map((p, f) => [p, f])),
    a = s.filter(p => {
      const f = t.cards[p];
      return f !== void 0 && (n.filter === void 0 || r === void 0 || VNw(r, f, n.filter));
    }),
    l = n.sort,
    c = l === void 0 ? void 0 : odt(t, l.propertyId);
  l !== void 0 && c !== void 0 && a.sort((p, f) => {
    const g = t.cards[p]?.properties[c.id],
      _ = t.cards[f]?.properties[c.id],
      b = fMs(c, g),
      y = fMs(c, _);
    if (b !== y) return b ? 1 : -1;
    const S = g === void 0 || _ === void 0 ? 0 : GNw(c, g, _);
    return (l.direction === "desc" ? -S : S) || (o.get(p) ?? 0) - (o.get(f) ?? 0);
  });
  const u = qNw(t, i),
    d = KNw(t),
    h = {};
  for (const p of a) {
    const f = t.cards[p];
    f !== void 0 && (h[p] = {
      ...f,
      properties: {
        ...f.properties,
        [d]: vMs(i, f.properties[i.id]).key
      }
    });
  }
  return {
    ...t,
    config: {
      ...t.config,
      propertyDefinitions: [...t.config.propertyDefinitions, {
        id: d,
        name: i.name,
        type: "select",
        options: u.map(p => ({
          id: p.key,
          label: p.label,
          tone: p.tone,
          ...(p.icon === void 0 ? {} : {
            icon: p.icon
          })
        }))
      }],
      view: {
        groupBy: d,
        groupSourcePropertyId: i.id,
        groupOrder: u.map(p => p.key),
        sortBy: n.sort?.propertyId,
        sortDirection: n.sort?.direction,
        filter: n.filter
      }
    },
    cards: h,
    cardOrder: a
  };
}
var KRt,
  X4i,
  bMs = L({
    "projectDatabaseProjection.js"() {
      "use strict";

      E(), ORv(), Xtc(), KRt = '["missing"]', X4i = "No Value";
    }
  });
function jRv(t) {
  return [...new Set(t)];
}
function YNw(t) {
  return m6n(t).flatMap(e => (t.cards[e].blockedBy ?? []).map(n => ({
    fromTaskId: n,
    toTaskId: e
  })));
}
function $Rv(t) {
  const e = m6n(t),
    n = new Map(e.map((d, h) => [d, h])),
    i = new Map(),
    r = new Map(),
    s = [],
    o = new Set(),
    a = [];
  let l = 0;
  const c = d => {
    const h = l;
    l += 1, i.set(d, h), r.set(d, h), s.push(d), o.add(d);
    for (const _ of t.cards[d].blockedBy ?? []) t.cards[_] !== void 0 && (i.has(_) ? o.has(_) && r.set(d, Math.min(r.get(d) ?? h, i.get(_) ?? h)) : (c(_), r.set(d, Math.min(r.get(d) ?? h, r.get(_) ?? h))));
    if (r.get(d) !== h) return;
    const p = [];
    let f;
    do f = s.pop(), f !== void 0 && (o.delete(f), p.push(f)); while (f !== d);
    const g = (t.cards[d].blockedBy ?? []).includes(d);
    (p.length > 1 || g) && (p.sort((_, b) => (n.get(_) ?? Number.MAX_SAFE_INTEGER) - (n.get(b) ?? Number.MAX_SAFE_INTEGER)), a.push(p));
  };
  for (const d of e) i.has(d) || c(d);
  return a.sort((d, h) => (n.get(d[0]) ?? Number.MAX_SAFE_INTEGER) - (n.get(h[0]) ?? Number.MAX_SAFE_INTEGER)), {
    cycles: a.map(d => ({
      taskIds: d
    })),
    cyclicTaskIdSet: new Set(a.flat())
  };
}
function XNw(t) {
  return [...$Rv(t).cycles];
}
function QNw(t) {
  const e = m6n(t),
    n = e.map(f => t.cards[f]).filter(f => HNw(t, f)).map(f => f.id),
    i = new Set(n),
    r = t.config.dependency.missingDependencyBehavior !== "ignored",
    s = e.map(f => t.cards[f]).filter(f => !i.has(f.id) && $Nw(t, f)).map(f => f.id),
    o = new Set();
  for (let f = -1; o.size !== f;) {
    f = o.size;
    for (const g of s) (t.cards[g].blockedBy ?? []).every(b => t.cards[b] === void 0 ? !r : i.has(b) || o.has(b)) && o.add(g);
  }
  const a = s.filter(f => o.has(f)),
    l = new Set([...a, ...n]),
    c = jRv(e.flatMap(f => (t.cards[f].blockedBy ?? []).filter(g => t.cards[g] === void 0))),
    u = new Set(c),
    {
      cycles: d,
      cyclicTaskIdSet: h
    } = $Rv(t),
    p = Object.fromEntries(e.map(f => {
      const g = t.cards[f],
        _ = (g.blockedBy ?? []).filter(A => t.cards[A] === void 0 ? r : !l.has(A)),
        b = (g.blockedBy ?? []).filter(A => u.has(A)),
        y = i.has(g.id),
        S = !y && o.has(g.id),
        k = h.has(g.id),
        w = jRv(_),
        T = !S && !y && (w.length > 0 || k),
        I = y ? "ignored" : S ? "complete" : T ? "blocked" : "ready";
      return [g.id, {
        taskId: g.id,
        status: I,
        isInCycle: k,
        blockedByTaskIds: w,
        missingDependencyIds: b
      }];
    }));
  return {
    edges: YNw(t),
    cycles: d,
    missingDependencyIds: c,
    completedTaskIds: a,
    byTaskId: p
  };
}
var HRv = L({
  "projectDependencyGraph.js"() {
    "use strict";

    E(), ORv(), Xtc();
  }
});
function enc(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function WRv({
  message: t,
  path: e
}) {
  return {
    code: "recovered-list-value",
    message: t,
    path: e,
    severity: "warning"
  };
}
function GRv({
  isValidItem: t,
  message: e,
  path: n,
  value: i
}) {
  return !enc(i) || !t(i) ? {
    changed: !1,
    value: i
  } : {
    changed: !0,
    value: [i],
    diagnostic: WRv({
      message: e,
      path: n
    })
  };
}
function qRv({
  isValidOption: t,
  property: e,
  propertyIndex: n
}) {
  if (!enc(e) || e.type !== "select" && e.type !== "multiSelect") return {
    changed: !1,
    value: e
  };
  const i = GRv({
    value: e.options,
    isValidItem: t,
    path: ["properties", n, "options"],
    message: typeof e.id == "string" ? `Treated the singleton option object for property "${e.id}" as a one-entry options list` : "Treated the singleton option object as a one-entry options list"
  });
  return i.changed ? {
    changed: !0,
    value: {
      ...e,
      options: i.value
    },
    diagnostic: i.diagnostic
  } : {
    changed: !1,
    value: e
  };
}
function ZNw(t, e) {
  if (!enc(t)) return {
    input: t,
    diagnostics: []
  };
  const n = [];
  let i = !1,
    r = t;
  const s = t.properties;
  if (Array.isArray(s)) {
    let a = !1;
    const l = s.map((c, u) => {
      const d = qRv({
        property: c,
        propertyIndex: u,
        isValidOption: e.isOption
      });
      return d.changed && (a = !0, n.push(d.diagnostic)), d.value;
    });
    a && (i = !0, r = {
      ...r,
      properties: l
    });
  } else {
    const a = qRv({
      property: s,
      propertyIndex: 0,
      isValidOption: e.isOption
    });
    e.isProperty(a.value) && (i = !0, r = {
      ...r,
      properties: [a.value]
    }, n.push(WRv({
      message: "Treated the singleton property object as a one-entry properties list",
      path: ["properties"]
    })), a.changed && n.push(a.diagnostic));
  }
  const o = GRv({
    value: t.tasks,
    isValidItem: e.isTask,
    path: ["tasks"],
    message: "Treated the singleton task object as a one-entry tasks list"
  });
  return o.changed && (i = !0, r = {
    ...r,
    tasks: o.value
  }, n.push(o.diagnostic)), {
    input: i ? r : t,
    diagnostics: n
  };
}
var JNw = L({
  "projectDatabaseListRecovery.js"() {
    "use strict";

    E();
  }
});
function g6n(t, e) {
  return Ge.string().max(e, `${t} must be at most ${e} characters`);
}
function yMs(t, e) {
  return g6n(t, e).refine(n => n.trim().length > 0, `${t} must be a non-empty string`);
}
function eLw(t) {
  return Ge.string().refine(e => e.trim().length > 0, `${t} must be a non-empty string`);
}
function kU({
  code: t,
  message: e,
  path: n,
  severity: i = "error"
}) {
  return {
    severity: i,
    code: t,
    message: e,
    path: n
  };
}
function tLw(t) {
  return t.map(e => typeof e == "symbol" ? String(e) : e);
}
function zRv(t) {
  const e = new Map(),
    n = [];
  return t.forEach((i, r) => {
    e.has(i) ? n.push(r) : e.set(i, r);
  }), n;
}
function tnc(t, e, n) {
  for (const i of zRv(e.map(r => r.id))) t.push(kU({
    code: "duplicate-id",
    message: `Duplicate ID "${e[i].id}"`,
    path: [...n, i, "id"]
  }));
}
function Q4i(t, e, n, i = "error") {
  for (const r of zRv(e)) t.push(kU({
    code: "duplicate-id",
    message: `Duplicate reference "${e[r]}"`,
    path: [...n, r],
    severity: i
  }));
}
function nnc({
  diagnostics: t,
  values: e,
  optionIds: n,
  path: i,
  severity: r = "error"
}) {
  e.forEach((s, o) => {
    n.has(s) || t.push(kU({
      code: "unknown-reference",
      message: `Unknown option ID "${s}"`,
      path: [...i, o],
      severity: r
    }));
  });
}
function nLw({
  definition: t,
  diagnostics: e,
  path: n,
  value: i
}) {
  const r = (s, o = n) => {
    e.push(kU({
      code: "invalid-property-value",
      message: `Property "${t.id}" expects ${s}`,
      path: o
    }));
  };
  switch (t.type) {
    case "text":
      typeof i != "string" && r("a string");
      return;
    case "number":
      typeof i != "number" && r("a finite number");
      return;
    case "boolean":
      typeof i != "boolean" && r("a boolean");
      return;
    case "select":
      {
        if (typeof i != "string") {
          r("one option ID");
          return;
        }
        if (!iK.safeParse(i).success) {
          r("a stable option ID");
          return;
        }
        new Set(t.options.map(o => o.id)).has(i) || e.push(kU({
          code: "invalid-property-value",
          message: `Unknown option ID "${i}" for property "${t.id}"`,
          path: n,
          severity: "warning"
        }));
        return;
      }
    case "multiSelect":
      {
        if (!Array.isArray(i)) {
          r("an array of option IDs");
          return;
        }
        Q4i(e, i, n);
        const s = new Set(t.options.map(o => o.id));
        i.forEach((o, a) => {
          const l = [...n, a];
          if (!iK.safeParse(o).success) {
            r("a stable option ID", l);
            return;
          }
          s.has(o) || e.push(kU({
            code: "invalid-property-value",
            message: `Unknown option ID "${o}" for property "${t.id}"`,
            path: l,
            severity: "warning"
          }));
        });
        return;
      }
  }
}
function VRv(t) {
  return t === "asc" || t === "desc";
}
function iLw(t, e) {
  return _Ms(t).includes(e);
}
function rLw(t, e) {
  if (e === null) return {
    kind: "missing"
  };
  switch (t.type) {
    case "text":
      return typeof e == "string" ? {
        kind: "text",
        value: e
      } : void 0;
    case "number":
      return typeof e == "number" ? {
        kind: "number",
        value: e
      } : void 0;
    case "boolean":
      return typeof e == "boolean" ? {
        kind: "boolean",
        value: e
      } : void 0;
    case "select":
    case "multiSelect":
      return typeof e == "string" && t.options.some(n => n.id === e) ? {
        kind: "option",
        value: e
      } : void 0;
    default:
      return t;
  }
}
function KRv(t, e) {
  const n = t.view.filter;
  if (n === void 0) return;
  const i = e.get(n.property);
  if (i === void 0 || !iLw(i, n.operator)) return;
  const r = rLw(i, n.value);
  return r !== void 0 && Y4i(n.operator, r) ? {
    propertyId: i.id,
    operator: n.operator,
    value: r
  } : void 0;
}
function YRv(t) {
  const e = [];
  tnc(e, t.properties, ["properties"]), t.properties.forEach((a, l) => {
    "options" in a && tnc(e, a.options, ["properties", l, "options"]);
  }), tnc(e, t.tasks, ["tasks"]);
  const n = new Map(t.properties.map(a => [a.id, a])),
    i = n.get(t.view.groupBy);
  if (i === void 0) e.push(kU({
    code: "invalid-view-setting",
    message: `Unknown grouping property "${t.view.groupBy}"; using the first declared property`,
    path: ["view", "groupBy"],
    severity: "warning"
  }));else if (i.type === "select") {
    const a = t.view.groupOrder ?? [],
      l = new Set(i.options.map(c => c.id));
    Q4i(e, a, ["view", "groupOrder"], "warning"), nnc({
      diagnostics: e,
      values: a,
      optionIds: l,
      path: ["view", "groupOrder"],
      severity: "warning"
    });
  } else t.view.groupOrder !== void 0 && t.view.groupOrder.length > 0 && e.push(kU({
    code: "invalid-view-setting",
    message: "View groupOrder is ignored unless groupBy references a select property",
    path: ["view", "groupOrder"],
    severity: "warning"
  }));
  const r = t.view.order;
  r !== void 0 && (!n.has(r.property) || !VRv(r.direction)) && e.push(kU({
    code: "invalid-view-setting",
    message: "Invalid view ordering was ignored",
    path: ["view", "order"],
    severity: "warning"
  })), t.view.filter !== void 0 && KRv(t, n) === void 0 && e.push(kU({
    code: "invalid-view-setting",
    message: "Invalid view filter was ignored",
    path: ["view", "filter"],
    severity: "warning"
  }));
  const s = n.get(t.dependency.completionProperty);
  if (s?.type !== "select") e.push(kU({
    code: "unknown-reference",
    message: `Completion property "${t.dependency.completionProperty}" must reference a select property`,
    path: ["dependency", "completionProperty"]
  }));else {
    const a = new Set(s.options.map(u => u.id));
    Q4i(e, t.dependency.completionValues, ["dependency", "completionValues"]), nnc({
      diagnostics: e,
      values: t.dependency.completionValues,
      optionIds: a,
      path: ["dependency", "completionValues"]
    });
    const l = t.dependency.ignoredValues ?? [];
    Q4i(e, l, ["dependency", "ignoredValues"]), nnc({
      diagnostics: e,
      values: l,
      optionIds: a,
      path: ["dependency", "ignoredValues"]
    });
    const c = new Set(t.dependency.completionValues);
    l.forEach((u, d) => {
      c.has(u) && e.push(kU({
        code: "invalid-property-value",
        message: `Completion option "${u}" cannot also be ignored`,
        path: ["dependency", "ignoredValues", d]
      }));
    });
  }
  const o = new Set(t.tasks.map(a => a.id));
  return t.tasks.forEach((a, l) => {
    for (const [u, d] of Object.entries(a.properties)) {
      const h = n.get(u),
        p = ["tasks", l, "properties", u];
      if (h === void 0) {
        e.push(kU({
          code: "invalid-property-value",
          message: `Unknown property ID "${u}"`,
          path: p
        }));
        continue;
      }
      nLw({
        definition: h,
        diagnostics: e,
        path: p,
        value: d
      });
    }
    const c = a.blockedBy ?? [];
    Q4i(e, c, ["tasks", l, "blockedBy"]), c.forEach((u, d) => {
      u === a.id ? e.push(kU({
        code: "self-dependency",
        message: `Task "${a.id}" cannot block itself`,
        path: ["tasks", l, "blockedBy", d]
      })) : o.has(u) || e.push(kU({
        code: "unknown-reference",
        message: `Task "${a.id}" references missing blocker "${u}"`,
        path: ["tasks", l, "blockedBy", d],
        severity: "warning"
      }));
    });
  }), e;
}
function XRv(t) {
  const e = t.properties.map(h => h.type === "select" || h.type === "multiSelect" ? {
      id: h.id,
      name: h.name,
      type: h.type,
      options: h.options.map(p => ({
        ...p
      }))
    } : {
      id: h.id,
      name: h.name,
      type: h.type
    }),
    n = new Map(e.map(h => [h.id, h])),
    i = n.get(t.view.groupBy) ?? e[0];
  if (i === void 0) throw new Error("Project database requires at least one property");
  const r = t.view.groupOrder ?? [],
    s = i.type === "select" ? r.filter(h => i.options.some(p => p.id === h)) : [],
    o = i.type === "select" ? [...new Set([...s, ...i.options.map(h => h.id)])] : [],
    a = t.view.order,
    l = a !== void 0 && n.has(a.property) && VRv(a.direction) ? {
      property: a.property,
      direction: a.direction
    } : void 0,
    c = KRv(t, n),
    u = Object.create(null);
  for (const h of t.tasks) u[h.id] = {
    ...h,
    properties: {
      ...h.properties
    }
  };
  const d = t.view.default === "board" ? "kanban" : t.view.default;
  return {
    config: {
      id: t.id,
      title: t.title,
      ...(t.description === void 0 ? {} : {
        description: t.description
      }),
      propertyDefinitions: e,
      view: {
        groupBy: i.id,
        groupOrder: o,
        ...(l === void 0 ? {} : {
          sortBy: l.property,
          sortDirection: l.direction
        }),
        ...(c === void 0 ? {} : {
          filter: c
        })
      },
      defaultViewMode: d,
      dependency: {
        completionPropertyId: t.dependency.completionProperty,
        completionOptionIds: t.dependency.completionValues,
        ...(t.dependency.ignoredValues === void 0 ? {} : {
          ignoredOptionIds: t.dependency.ignoredValues
        }),
        missingDependencyBehavior: t.dependency.missing ?? "blocks"
      }
    },
    cards: u,
    cardOrder: t.tasks.map(h => h.id)
  };
}
function sLw(t) {
  const e = YRv(t);
  return {
    board: XRv(t),
    diagnostics: e
  };
}
function aen(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function oLw(t) {
  return t === null || typeof t == "string" || typeof t == "number" || typeof t == "boolean";
}
function Z4i(t, e = ["view", "filter"]) {
  return kU({
    code: "recovered-view-setting",
    message: t,
    path: e,
    severity: "warning"
  });
}
function aLw(t) {
  if (!aen(t) || !aen(t.view)) return {
    input: t,
    diagnostics: []
  };
  const e = Object.hasOwn(t.view, "filter"),
    n = Object.hasOwn(t.view, "filters");
  if (!e && !n || e && n) return {
    input: t,
    diagnostics: []
  };
  const i = [],
    r = {
      ...t.view
    };
  if (n) {
    const a = a2v.safeParse(t.view.filters);
    if (!a.success) return {
      input: t,
      diagnostics: []
    };
    r.filter = a.data[0], delete r.filters, i.push(Z4i("View filters contained one valid entry; it was used as view.filter", ["view", "filters"]));
  }
  let s = r.filter,
    o = !1;
  (s === null || Array.isArray(s) && s.length === 0) && (o = !0, i.push(Z4i("Empty view filter was ignored")));
  for (let a = 0; !o && a < 2; a += 1) {
    if (Array.isArray(s)) {
      if (s.length !== 1 || !aen(s[0])) break;
      s = s[0], i.push(Z4i("View filter was a single-element list; its only entry was used"));
      continue;
    }
    if (aen(s)) {
      const l = Object.keys(s),
        c = l.length === 1 && (l[0] === "and" || l[0] === "or") ? l[0] : void 0;
      if (c === void 0) break;
      const u = s[c];
      if (!Array.isArray(u) || u.length !== 1 || !aen(u[0])) break;
      s = u[0], i.push(Z4i(`View filter was a single-element "${c}" group; its only entry was used`));
      continue;
    }
    break;
  }
  return !o && aen(s) && Array.isArray(s.value) && s.value.length === 1 && oLw(s.value[0]) && (s = {
    ...s,
    value: s.value[0]
  }, i.push(Z4i("View filter value was a single-element list; its only entry was used"))), i.length === 0 ? {
    input: t,
    diagnostics: []
  } : (o ? delete r.filter : r.filter = s, {
    input: {
      ...t,
      view: r
    },
    diagnostics: i
  });
}
function lLw(t) {
  const e = ZNw(t, s2v),
    n = aLw(e.input);
  return {
    input: n.input,
    diagnostics: [...e.diagnostics, ...n.diagnostics]
  };
}
function cLw(t) {
  if (!aen(t)) return {
    kind: "invalid",
    diagnostics: [kU({
      code: "missing-version",
      message: "Project database must declare version 1",
      path: ["version"]
    })]
  };
  const e = Object.hasOwn(t, "version") ? t : {
      ...t,
      version: 1
    },
    n = c2v.safeParse(e);
  if (n.success && n.data.version !== 1) return {
    kind: "invalid",
    diagnostics: [kU({
      code: "unsupported-version",
      message: `This editor supports cursor-project version 1, but this block uses version ${String(n.data.version)}`,
      path: ["version"]
    })]
  };
  const i = lLw(e),
    r = l2v.safeParse(i.input);
  if (!r.success) return {
    kind: "invalid",
    diagnostics: [...r.error.issues.map(a => ({
      severity: "error",
      code: "schema",
      message: a.message,
      path: tLw(a.path)
    })), ...i.diagnostics]
  };
  const s = [...YRv(r.data), ...i.diagnostics];
  if (s.some(a => a.severity === "error")) return {
    kind: "invalid",
    diagnostics: s
  };
  const o = XRv(r.data);
  for (const a of XNw(o)) s.push(kU({
    code: "dependency-cycle",
    message: `Dependency cycle includes tasks: ${a.taskIds.join(", ")}`,
    path: ["tasks"],
    severity: "warning"
  }));
  return {
    kind: "valid",
    document: r.data,
    board: o,
    diagnostics: s
  };
}
function inc(t) {
  let e;
  try {
    const n = new NRv(),
      i = pMs(t, {
        lineCounter: n,
        schema: "core",
        uniqueKeys: !0
      }),
      r = i.errors[0];
    if (r !== void 0) {
      const s = r.linePos?.[0] ?? n.linePos(r.pos[0]);
      return {
        kind: "invalid",
        diagnostics: [{
          severity: "error",
          code: "yaml-syntax",
          message: r.message,
          path: [],
          line: s.line,
          column: s.col
        }]
      };
    }
    try {
      e = i.toJS({
        maxAliasCount: ZRv
      });
    } catch {
      return {
        kind: "invalid",
        diagnostics: [kU({
          code: "yaml-syntax",
          message: "Project database YAML aliases exceed the supported expansion limit",
          path: []
        })]
      };
    }
  } catch {
    return {
      kind: "invalid",
      diagnostics: [kU({
        code: "yaml-syntax",
        message: "Project database YAML could not be parsed",
        path: []
      })]
    };
  }
  return {
    kind: "valid",
    value: e
  };
}
function SMs(t) {
  if (new TextEncoder().encode(t).byteLength > QRv) return {
    kind: "invalid",
    diagnostics: [kU({
      code: "source-too-large",
      message: "Project database source exceeds the 256 KiB limit",
      path: []
    })]
  };
  const e = inc(t);
  if (e.kind === "invalid") return e;
  try {
    return cLw(e.value);
  } catch {
    return {
      kind: "invalid",
      diagnostics: [kU({
        code: "schema",
        message: "Project database could not be validated",
        path: []
      })]
    };
  }
}
var QRv,
  ZRv,
  JO,
  iK,
  JRv,
  e2v,
  rnc,
  t2v,
  n2v,
  snc,
  i2v,
  r2v,
  onc,
  s2v,
  o2v,
  anc,
  a2v,
  l2v,
  c2v,
  lnc = L({
    "ProjectDatabaseDocument.js"() {
      "use strict";

      E(), Ng(), Rt(), mMs(), bMs(), HRv(), JNw(), QRv = 256 * 1024, ZRv = 100, JO = Object.freeze({
        tasks: 256,
        properties: 32,
        optionsPerProperty: 64,
        blockedByReferencesPerTask: 32,
        propertyValuesPerTask: 32,
        multiSelectValuesPerProperty: 64,
        projectTitleCharacters: 512,
        projectDescriptionCharacters: 8 * 1024,
        propertyNameCharacters: 256,
        optionLabelCharacters: 256,
        taskSubtitleCharacters: 2 * 1024,
        taskBodyCharacters: 16 * 1024,
        textPropertyValueCharacters: 4 * 1024
      }), iK = Ge.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/, "Expected a stable ID containing only letters, numbers, dots, underscores, or hyphens"), JRv = Ge.enum(gqr), e2v = Ge.string().transform((t, e) => t_e(t) ? t : (e.addIssue({
        code: "custom",
        message: "Expected a valid Cursor icon name"
      }), Ge.NEVER)), rnc = Ge.object({
        id: iK,
        label: yMs("Option label", JO.optionLabelCharacters),
        tone: JRv.optional(),
        icon: e2v.optional()
      }).strict(), t2v = Ge.object({
        id: iK,
        name: yMs("Property name", JO.propertyNameCharacters),
        type: Ge.enum(["text", "number", "boolean"])
      }).strict(), n2v = Ge.object({
        id: iK,
        name: yMs("Property name", JO.propertyNameCharacters),
        type: Ge.enum(["select", "multiSelect"]),
        options: Ge.array(rnc).max(JO.optionsPerProperty, `Property options must contain at most ${JO.optionsPerProperty} entries`)
      }).strict(), snc = Ge.discriminatedUnion("type", [t2v, n2v]), i2v = Ge.union([g6n("Text property value", JO.textPropertyValueCharacters), Ge.number().finite(), Ge.boolean(), Ge.array(iK).max(JO.multiSelectValuesPerProperty, `Multi-select property values must contain at most ${JO.multiSelectValuesPerProperty} entries`)]), r2v = Ge.record(iK, i2v).refine(t => Object.keys(t).length <= JO.propertyValuesPerTask, {
        message: `Task properties must contain at most ${JO.propertyValuesPerTask} values`
      }), onc = Ge.object({
        id: iK,
        title: eLw("Task title"),
        subtitle: g6n("Task subtitle", JO.taskSubtitleCharacters).optional(),
        body: g6n("Task body", JO.taskBodyCharacters).optional(),
        blockedBy: Ge.array(iK).max(JO.blockedByReferencesPerTask, `Task blockedBy must contain at most ${JO.blockedByReferencesPerTask} references`).optional(),
        properties: r2v
      }).strict(), s2v = {
        isOption: t => rnc.safeParse(t).success,
        isProperty: t => snc.safeParse(t).success,
        isTask: t => onc.safeParse(t).success
      }, o2v = Ge.object({
        property: iK,
        direction: iK
      }).strict(), anc = Ge.object({
        property: iK,
        operator: iK,
        value: Ge.union([g6n("Filter value", JO.textPropertyValueCharacters), Ge.number().finite(), Ge.boolean(), Ge.null()])
      }).strict(), a2v = Ge.array(anc).length(1), l2v = Ge.object({
        version: Ge.literal(1),
        id: iK,
        title: yMs("Project title", JO.projectTitleCharacters),
        description: g6n("Project description", JO.projectDescriptionCharacters).optional(),
        properties: Ge.array(snc).min(1).max(JO.properties, `Project database must contain at most ${JO.properties} property definitions`),
        view: Ge.object({
          default: Ge.enum(["board", "list", "grid"]),
          groupBy: iK,
          groupOrder: Ge.array(iK).max(JO.optionsPerProperty, `View groupOrder must contain at most ${JO.optionsPerProperty} references`).optional(),
          order: o2v.optional(),
          filter: anc.optional()
        }).strict(),
        dependency: Ge.object({
          completionProperty: iK,
          completionValues: Ge.array(iK).min(1).max(JO.optionsPerProperty, `Dependency completionValues must contain at most ${JO.optionsPerProperty} references`),
          ignoredValues: Ge.array(iK).max(JO.optionsPerProperty, `Dependency ignoredValues must contain at most ${JO.optionsPerProperty} references`).optional(),
          missing: Ge.enum(["blocks", "ignored"]).optional()
        }).strict(),
        tasks: Ge.array(onc).max(JO.tasks, `Project database must contain at most ${JO.tasks} tasks`)
      }).strict(), c2v = Ge.object({
        version: Ge.unknown()
      }).passthrough();
    }
  });
function uLw(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.propertyId !== e.propertyId || t.operator !== e.operator || t.value.kind !== e.value.kind ? !1 : t.value.kind === "missing" || e.value.kind === "missing" ? t.value.kind === e.value.kind : t.value.value === e.value.value;
}
function u2v(t) {
  return t.kind === "missing" ? null : t.value;
}
function len(t, e, n, i) {
  const r = t.getIn(e, !0);
  return hMs(r) ? (r.value !== n && (r.value = n, i.push(e)), !1) : (t.setIn(e, n), !0);
}
function dLw(t, e, n, i) {
  const r = ["view", "order"],
    s = t.getIn(r, !0);
  if (!dMs(s)) return t.setIn(r, {
    property: e,
    direction: n
  }), !0;
  const o = len(t, [...r, "property"], e, i),
    a = len(t, [...r, "direction"], n, i);
  return o || a;
}
function d2v(t) {
  return Ytc(t) ? t.items.filter(hMs).map(e => String(e.value)) : [];
}
function hLw(t, e) {
  const n = t.map(l => l.id),
    i = new Set(n),
    r = d2v(e);
  if (!(r.length > 0 && r.every(l => i.has(l)))) return n;
  const o = new Set(r),
    a = n.filter(l => !o.has(l));
  return [...r, ...a];
}
function pLw(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function mLw(t, e, n) {
  const i = ["view", "filters"],
    r = t.hasIn(i);
  r && t.deleteIn(i);
  const s = ["view", "filter"],
    o = t.getIn(s, !0);
  if (!dMs(o)) return t.setIn(s, {
    property: e.propertyId,
    operator: e.operator,
    value: u2v(e.value)
  }), !0;
  const a = len(t, [...s, "property"], e.propertyId, n),
    l = len(t, [...s, "operator"], e.operator, n),
    c = len(t, [...s, "value"], u2v(e.value), n);
  return r || a || l || c;
}
function kMs(t, e, n) {
  const i = t.getIn(e, !0);
  if (!dMs(i) && !hMs(i) && !Ytc(i)) return;
  const r = i.range;
  if (r != null) return [r[0], n ? r[2] : r[1]];
}
function h2v(t, e, n) {
  return t.slice(0, e[0]) + n + t.slice(e[1]);
}
function fLw({
  document: t,
  originalDocument: e,
  patchPaths: n,
  source: i,
  structuralChange: r
}) {
  const s = t.toString({
      lineWidth: 0
    }),
    o = pMs(s);
  if (r) {
    const c = kMs(e, ["view"], !0),
      u = kMs(o, ["view"], !0);
    return c === void 0 || u === void 0 ? i : h2v(i, c, s.slice(u[0], u[1]));
  }
  const a = new Map(n.map(c => [c.join("\0"), c])),
    l = [...a.values()].map(c => {
      const u = kMs(e, c, !1),
        d = kMs(o, c, !1);
      return u === void 0 || d === void 0 ? void 0 : {
        originalRange: u,
        value: s.slice(d[0], d[1])
      };
    }).filter(c => c !== void 0).sort((c, u) => u.originalRange[0] - c.originalRange[0]);
  return l.length !== a.size ? i : l.reduce((c, u) => h2v(c, u.originalRange, u.value), i);
}
function p2v(t, e, n) {
  const i = pMs(t);
  if (i.errors.length > 0) return t;
  const r = i.clone(),
    s = [];
  let o = !1;
  if (n.kind === "mode") {
    if ((e.config.defaultViewMode === "kanban" ? "board" : e.config.defaultViewMode) === n.mode) return t;
    o = len(r, ["view", "default"], n.mode, s) || o;
  } else {
    const a = e.config.view,
      l = n.state;
    if (a.groupBy !== l.groupBy) {
      o = len(r, ["view", "groupBy"], l.groupBy, s) || o;
      const d = e.config.propertyDefinitions.find(h => h.id === l.groupBy);
      if (d?.type === "select") {
        const h = r.getIn(["view", "groupOrder"], !0),
          p = hLw(d.options, h),
          f = d2v(h);
        pLw(f, p) || (r.setIn(["view", "groupOrder"], p), o = !0);
      }
    }
    const c = a.sortBy === void 0 ? void 0 : {
      propertyId: a.sortBy,
      direction: a.sortDirection ?? "asc"
    };
    if ((c?.propertyId !== l.sort?.propertyId || c?.direction !== l.sort?.direction) && (l.sort === void 0 ? r.hasIn(["view", "order"]) && (r.deleteIn(["view", "order"]), o = !0) : o = dLw(r, l.sort.propertyId, l.sort.direction, s) || o), !uLw(a.filter, l.filter)) if (l.filter === void 0) for (const d of ["filter", "filters"]) {
      const h = ["view", d];
      r.hasIn(h) && (r.deleteIn(h), o = !0);
    } else o = mLw(r, l.filter, s) || o;
  }
  return !o && s.length === 0 ? t : fLw({
    document: r,
    originalDocument: i,
    patchPaths: s,
    source: t,
    structuralChange: o
  });
}
var m2v = L({
  "projectDatabaseViewSource.js"() {
    "use strict";

    E(), mMs();
  }
});
import { jsx as wU, jsxs as cen, Fragment as gLw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vLw(t) {
  switch (t) {
    case "is":
      return "Is";
    case "isNot":
      return "Is Not";
    case "contains":
      return "Contains";
    case "doesNotContain":
      return "Does Not Contain";
    case "greaterThan":
      return "Greater Than";
    case "lessThan":
      return "Less Than";
    default:
      return t;
  }
}
function _Lw({
  definitions: t,
  selectedPropertyId: e,
  onSelect: n,
  ariaLabel: i
}) {
  return wU(mn.RadioGroup, {
    "aria-label": i,
    onValueChange: n,
    value: e,
    children: t.map(r => wU(mn.RadioItem, {
      value: r.id,
      children: r.name
    }, r.id))
  });
}
function J4i({
  label: t,
  ariaLabel: e,
  children: n
}) {
  return cen(mn.SubMenu, {
    children: [wU(mn.SubMenuTrigger, {
      children: t
    }), wU(mn.SubMenuContent, {
      "aria-label": e,
      children: n
    })]
  });
}