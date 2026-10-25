function rhk(e, t) {
  const n = new Map();
  if (t.type === "select") {
    const s = [...(t.id === e.config.view.groupBy ? e.config.view.groupOrder : []), ...t.options.map(o => o.id)];
    for (const o of s) {
      const a = _Ir(t, o);
      n.set(a.key, a);
    }
  } else if (t.type === "boolean") for (const r of [!0, !1]) {
    const s = _Ir(t, r);
    n.set(s.key, s);
  }
  for (const r of Xin(e)) {
    const s = e.cards[r];
    if (s === void 0) continue;
    const o = _Ir(t, s.properties[t.id]);
    n.set(o.key, o);
  }
  const i = [...n.values()];
  return t.type === "text" || t.type === "multiSelect" ? i.sort((r, s) => r.key === _Mt ? 1 : s.key === _Mt ? -1 : bMt(r.label, s.label)) : t.type === "number" && i.sort((r, s) => r.key === _Mt ? 1 : s.key === _Mt ? -1 : Number(r.label) - Number(s.label)), i;
}
function M1a(e) {
  return JSON.stringify(e);
}
function Zin(e, t, n) {
  const i = M1a(n);
  e.set(i, {
    key: i,
    label: t,
    value: n
  });
}
function D1a(e, t) {
  const n = rje(e, t);
  if (n === void 0) return [];
  const i = new Map();
  switch (n.type) {
    case "select":
    case "multiSelect":
      for (const r of n.options) Zin(i, r.label, {
        kind: "option",
        value: r.id
      });
      break;
    case "boolean":
      Zin(i, "Yes", {
        kind: "boolean",
        value: !0
      }), Zin(i, "No", {
        kind: "boolean",
        value: !1
      });
      break;
    case "number":
    case "text":
      for (const r of Xin(e)) {
        const s = e.cards[r]?.properties[t];
        n.type === "number" && typeof s == "number" ? Zin(i, String(s), {
          kind: "number",
          value: s
        }) : n.type === "text" && typeof s == "string" && Zin(i, s === "" ? "Empty" : s, {
          kind: "text",
          value: s
        });
      }
      break;
    default:
      return n;
  }
  return Zin(i, gIr, {
    kind: "missing"
  }), [...i.values()];
}
function bIr(e) {
  switch (e.type) {
    case "text":
      return ["is", "isNot", "contains", "doesNotContain"];
    case "number":
      return ["is", "isNot", "greaterThan", "lessThan"];
    case "multiSelect":
      return ["contains", "doesNotContain"];
    case "boolean":
    case "select":
      return ["is", "isNot"];
    default:
      return e;
  }
}
function QXn(e, t) {
  return t.kind !== "missing" || e === "is" || e === "isNot";
}
function shk(e, t) {
  const n = rje(e, t),
    i = D1a(e, t)[0]?.value,
    r = n === void 0 ? void 0 : bIr(n)[0];
  return i === void 0 || r === void 0 ? void 0 : {
    propertyId: t,
    operator: r,
    value: i
  };
}
function BMm(e) {
  const {
    sortBy: t,
    sortDirection: n
  } = e.config.view;
  return {
    groupBy: e.config.view.groupBy,
    sort: t === void 0 ? void 0 : {
      propertyId: t,
      direction: n ?? "asc"
    },
    filter: e.config.view.filter
  };
}
function P1a(e, t) {
  const n = rje(e, e.config.view.groupBy)?.id ?? e.config.propertyDefinitions[0]?.id ?? t.groupBy,
    i = rje(e, t.groupBy)?.id ?? n,
    r = t.sort !== void 0 && rje(e, t.sort.propertyId) !== void 0 ? t.sort : void 0,
    s = t.filter,
    o = s === void 0 ? void 0 : rje(e, s.propertyId),
    a = s !== void 0 && o !== void 0 && bIr(o).includes(s.operator) && D1a(e, s.propertyId).some(c => c.key === M1a(s.value)) && QXn(s.operator, s.value) ? s : void 0;
  return {
    groupBy: i,
    sort: r,
    filter: a
  };
}
function ohk(e, t, n) {
  const i = t.properties[e.id];
  if (n.value.kind === "missing") {
    const r = fIr(e, i);
    return n.operator === "is" ? r : !r;
  }
  switch (e.type) {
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
      return e;
  }
}
function ahk(e) {
  const t = new Set(e.config.propertyDefinitions.map(i => i.id));
  let n = "__cursor_project_database_group";
  for (; t.has(n);) n = `${n}_`;
  return n;
}
function UMm(e, t) {
  const n = P1a(e, t),
    i = rje(e, n.groupBy);
  if (i === void 0) return e;
  const r = n.filter === void 0 ? void 0 : rje(e, n.filter.propertyId),
    s = Xin(e),
    o = new Map(s.map((g, f) => [g, f])),
    a = s.filter(g => {
      const f = e.cards[g];
      return f !== void 0 && (n.filter === void 0 || r === void 0 || ohk(r, f, n.filter));
    }),
    c = n.sort,
    l = c === void 0 ? void 0 : rje(e, c.propertyId);
  c !== void 0 && l !== void 0 && a.sort((g, f) => {
    const v = e.cards[g]?.properties[l.id],
      b = e.cards[f]?.properties[l.id],
      y = fIr(l, v),
      w = fIr(l, b);
    if (y !== w) return y ? 1 : -1;
    const E = v === void 0 || b === void 0 ? 0 : ihk(l, v, b);
    return (c.direction === "desc" ? -E : E) || (o.get(g) ?? 0) - (o.get(f) ?? 0);
  });
  const u = rhk(e, i),
    h = ahk(e),
    p = {};
  for (const g of a) {
    const f = e.cards[g];
    f !== void 0 && (p[g] = {
      ...f,
      properties: {
        ...f.properties,
        [h]: _Ir(i, f.properties[i.id]).key
      }
    });
  }
  return {
    ...e,
    config: {
      ...e.config,
      propertyDefinitions: [...e.config.propertyDefinitions, {
        id: h,
        name: i.name,
        type: "select",
        options: u.map(g => ({
          id: g.key,
          label: g.label,
          tone: g.tone,
          ...(g.icon === void 0 ? {} : {
            icon: g.icon
          })
        }))
      }],
      view: {
        groupBy: h,
        groupSourcePropertyId: i.id,
        groupOrder: u.map(g => g.key),
        sortBy: n.sort?.propertyId,
        sortDirection: n.sort?.direction,
        filter: n.filter
      }
    },
    cards: p,
    cardOrder: a
  };
}
I(), PM(), mi(), I();
function $Mm(e) {
  return [...new Set(e)];
}
function chk(e) {
  return Xin(e).flatMap(t => (e.cards[t].blockedBy ?? []).map(n => ({
    fromTaskId: n,
    toTaskId: t
  })));
}
function HMm(e) {
  const t = Xin(e),
    n = new Map(t.map((h, p) => [h, p])),
    i = new Map(),
    r = new Map(),
    s = [],
    o = new Set(),
    a = [];
  let c = 0;
  const l = h => {
    const p = c;
    c += 1, i.set(h, p), r.set(h, p), s.push(h), o.add(h);
    for (const b of e.cards[h].blockedBy ?? []) e.cards[b] !== void 0 && (i.has(b) ? o.has(b) && r.set(h, Math.min(r.get(h) ?? p, i.get(b) ?? p)) : (l(b), r.set(h, Math.min(r.get(h) ?? p, r.get(b) ?? p))));
    if (r.get(h) !== p) return;
    const g = [];
    let f;
    do f = s.pop(), f !== void 0 && (o.delete(f), g.push(f)); while (f !== h);
    const v = (e.cards[h].blockedBy ?? []).includes(h);
    (g.length > 1 || v) && (g.sort((b, y) => (n.get(b) ?? Number.MAX_SAFE_INTEGER) - (n.get(y) ?? Number.MAX_SAFE_INTEGER)), a.push(g));
  };
  for (const h of t) i.has(h) || l(h);
  return a.sort((h, p) => (n.get(h[0]) ?? Number.MAX_SAFE_INTEGER) - (n.get(p[0]) ?? Number.MAX_SAFE_INTEGER)), {
    cycles: a.map(h => ({
      taskIds: h
    })),
    cyclicTaskIdSet: new Set(a.flat())
  };
}
function lhk(e) {
  return [...HMm(e).cycles];
}
function uhk(e) {
  const t = Xin(e),
    n = t.map(f => e.cards[f]).filter(f => thk(e, f)).map(f => f.id),
    i = new Set(n),
    r = e.config.dependency.missingDependencyBehavior !== "ignored",
    s = t.map(f => e.cards[f]).filter(f => !i.has(f.id) && ehk(e, f)).map(f => f.id),
    o = new Set();
  for (let f = -1; o.size !== f;) {
    f = o.size;
    for (const v of s) (e.cards[v].blockedBy ?? []).every(y => e.cards[y] === void 0 ? !r : i.has(y) || o.has(y)) && o.add(v);
  }
  const a = s.filter(f => o.has(f)),
    c = new Set([...a, ...n]),
    l = $Mm(t.flatMap(f => (e.cards[f].blockedBy ?? []).filter(v => e.cards[v] === void 0))),
    u = new Set(l),
    {
      cycles: h,
      cyclicTaskIdSet: p
    } = HMm(e),
    g = Object.fromEntries(t.map(f => {
      const v = e.cards[f],
        b = (v.blockedBy ?? []).filter(L => e.cards[L] === void 0 ? r : !c.has(L)),
        y = (v.blockedBy ?? []).filter(L => u.has(L)),
        w = i.has(v.id),
        E = !w && o.has(v.id),
        x = p.has(v.id),
        A = $Mm(b),
        M = !E && !w && (A.length > 0 || x),
        D = w ? "ignored" : E ? "complete" : M ? "blocked" : "ready";
      return [v.id, {
        taskId: v.id,
        status: D,
        isInCycle: x,
        blockedByTaskIds: A,
        missingDependencyIds: y
      }];
    }));
  return {
    edges: chk(e),
    cycles: h,
    missingDependencyIds: l,
    completedTaskIds: a,
    byTaskId: g
  };
}
I();
function L1a(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function WMm({
  message: e,
  path: t
}) {
  return {
    code: "recovered-list-value",
    message: e,
    path: t,
    severity: "warning"
  };
}
function GMm({
  isValidItem: e,
  message: t,
  path: n,
  value: i
}) {
  return !L1a(i) || !e(i) ? {
    changed: !1,
    value: i
  } : {
    changed: !0,
    value: [i],
    diagnostic: WMm({
      message: t,
      path: n
    })
  };
}
function jMm({
  isValidOption: e,
  property: t,
  propertyIndex: n
}) {
  if (!L1a(t) || t.type !== "select" && t.type !== "multiSelect") return {
    changed: !1,
    value: t
  };
  const i = GMm({
    value: t.options,
    isValidItem: e,
    path: ["properties", n, "options"],
    message: typeof t.id == "string" ? `Treated the singleton option object for property "${t.id}" as a one-entry options list` : "Treated the singleton option object as a one-entry options list"
  });
  return i.changed ? {
    changed: !0,
    value: {
      ...t,
      options: i.value
    },
    diagnostic: i.diagnostic
  } : {
    changed: !1,
    value: t
  };
}
function dhk(e, t) {
  if (!L1a(e)) return {
    input: e,
    diagnostics: []
  };
  const n = [];
  let i = !1,
    r = e;
  const s = e.properties;
  if (Array.isArray(s)) {
    let a = !1;
    const c = s.map((l, u) => {
      const h = jMm({
        property: l,
        propertyIndex: u,
        isValidOption: t.isOption
      });
      return h.changed && (a = !0, n.push(h.diagnostic)), h.value;
    });
    a && (i = !0, r = {
      ...r,
      properties: c
    });
  } else {
    const a = jMm({
      property: s,
      propertyIndex: 0,
      isValidOption: t.isOption
    });
    t.isProperty(a.value) && (i = !0, r = {
      ...r,
      properties: [a.value]
    }, n.push(WMm({
      message: "Treated the singleton property object as a one-entry properties list",
      path: ["properties"]
    })), a.changed && n.push(a.diagnostic));
  }
  const o = GMm({
    value: e.tasks,
    isValidItem: t.isTask,
    path: ["tasks"],
    message: "Treated the singleton task object as a one-entry tasks list"
  });
  return o.changed && (i = !0, r = {
    ...r,
    tasks: o.value
  }, n.push(o.diagnostic)), {
    input: i ? r : e,
    diagnostics: n
  };
}
var hhk = 256 * 1024,
  phk = 100,
  DL = Object.freeze({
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
  });
function Qin(e, t) {
  return Pe.string().max(t, `${e} must be at most ${t} characters`);
}
function yIr(e, t) {
  return Qin(e, t).refine(n => n.trim().length > 0, `${e} must be a non-empty string`);
}
function mhk(e) {
  return Pe.string().refine(t => t.trim().length > 0, `${e} must be a non-empty string`);
}
var WH = Pe.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/, "Expected a stable ID containing only letters, numbers, dots, underscores, or hyphens"),
  ghk = Pe.enum(f4s),
  fhk = Pe.string().transform((e, t) => M6e(e) ? e : (t.addIssue({
    code: "custom",
    message: "Expected a valid Cursor icon name"
  }), Pe.NEVER)),
  VMm = Pe.object({
    id: WH,
    label: yIr("Option label", DL.optionLabelCharacters),
    tone: ghk.optional(),
    icon: fhk.optional()
  }).strict(),
  vhk = Pe.object({
    id: WH,
    name: yIr("Property name", DL.propertyNameCharacters),
    type: Pe.enum(["text", "number", "boolean"])
  }).strict(),
  _hk = Pe.object({
    id: WH,
    name: yIr("Property name", DL.propertyNameCharacters),
    type: Pe.enum(["select", "multiSelect"]),
    options: Pe.array(VMm).max(DL.optionsPerProperty, `Property options must contain at most ${DL.optionsPerProperty} entries`)
  }).strict(),
  qMm = Pe.discriminatedUnion("type", [vhk, _hk]),
  bhk = Pe.union([Qin("Text property value", DL.textPropertyValueCharacters), Pe.number().finite(), Pe.boolean(), Pe.array(WH).max(DL.multiSelectValuesPerProperty, `Multi-select property values must contain at most ${DL.multiSelectValuesPerProperty} entries`)]),
  yhk = Pe.record(WH, bhk).refine(e => Object.keys(e).length <= DL.propertyValuesPerTask, {
    message: `Task properties must contain at most ${DL.propertyValuesPerTask} values`
  }),
  zMm = Pe.object({
    id: WH,
    title: mhk("Task title"),
    subtitle: Qin("Task subtitle", DL.taskSubtitleCharacters).optional(),
    body: Qin("Task body", DL.taskBodyCharacters).optional(),
    blockedBy: Pe.array(WH).max(DL.blockedByReferencesPerTask, `Task blockedBy must contain at most ${DL.blockedByReferencesPerTask} references`).optional(),
    properties: yhk
  }).strict(),
  Shk = {
    isOption: e => VMm.safeParse(e).success,
    isProperty: e => qMm.safeParse(e).success,
    isTask: e => zMm.safeParse(e).success
  },
  khk = Pe.object({
    property: WH,
    direction: WH
  }).strict(),
  KMm = Pe.object({
    property: WH,
    operator: WH,
    value: Pe.union([Qin("Filter value", DL.textPropertyValueCharacters), Pe.number().finite(), Pe.boolean(), Pe.null()])
  }).strict(),
  whk = Pe.array(KMm).length(1),
  Chk = Pe.object({
    version: Pe.literal(1),
    id: WH,
    title: yIr("Project title", DL.projectTitleCharacters),
    description: Qin("Project description", DL.projectDescriptionCharacters).optional(),
    properties: Pe.array(qMm).min(1).max(DL.properties, `Project database must contain at most ${DL.properties} property definitions`),
    view: Pe.object({
      default: Pe.enum(["board", "list", "grid"]),
      groupBy: WH,
      groupOrder: Pe.array(WH).max(DL.optionsPerProperty, `View groupOrder must contain at most ${DL.optionsPerProperty} references`).optional(),
      order: khk.optional(),
      filter: KMm.optional()
    }).strict(),
    dependency: Pe.object({
      completionProperty: WH,
      completionValues: Pe.array(WH).min(1).max(DL.optionsPerProperty, `Dependency completionValues must contain at most ${DL.optionsPerProperty} references`),
      ignoredValues: Pe.array(WH).max(DL.optionsPerProperty, `Dependency ignoredValues must contain at most ${DL.optionsPerProperty} references`).optional(),
      missing: Pe.enum(["blocks", "ignored"]).optional()
    }).strict(),
    tasks: Pe.array(zMm).max(DL.tasks, `Project database must contain at most ${DL.tasks} tasks`)
  }).strict(),
  Thk = Pe.object({
    version: Pe.unknown()
  }).passthrough();
function LB({
  code: e,
  message: t,
  path: n,
  severity: i = "error"
}) {
  return {
    severity: i,
    code: e,
    message: t,
    path: n
  };
}
function Ehk(e) {
  return e.map(t => typeof t == "symbol" ? String(t) : t);
}
function YMm(e) {
  const t = new Map(),
    n = [];
  return e.forEach((i, r) => {
    t.has(i) ? n.push(r) : t.set(i, r);
  }), n;
}
function N1a(e, t, n) {
  for (const i of YMm(t.map(r => r.id))) e.push(LB({
    code: "duplicate-id",
    message: `Duplicate ID "${t[i].id}"`,
    path: [...n, i, "id"]
  }));
}
function JXn(e, t, n, i = "error") {
  for (const r of YMm(t)) e.push(LB({
    code: "duplicate-id",
    message: `Duplicate reference "${t[r]}"`,
    path: [...n, r],
    severity: i
  }));
}
function O1a({
  diagnostics: e,
  values: t,
  optionIds: n,
  path: i,
  severity: r = "error"
}) {
  t.forEach((s, o) => {
    n.has(s) || e.push(LB({
      code: "unknown-reference",
      message: `Unknown option ID "${s}"`,
      path: [...i, o],
      severity: r
    }));
  });
}
function Ihk({
  definition: e,
  diagnostics: t,
  path: n,
  value: i
}) {
  const r = (s, o = n) => {
    t.push(LB({
      code: "invalid-property-value",
      message: `Property "${e.id}" expects ${s}`,
      path: o
    }));
  };
  switch (e.type) {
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
        if (!WH.safeParse(i).success) {
          r("a stable option ID");
          return;
        }
        new Set(e.options.map(o => o.id)).has(i) || t.push(LB({
          code: "invalid-property-value",
          message: `Unknown option ID "${i}" for property "${e.id}"`,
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
        JXn(t, i, n);
        const s = new Set(e.options.map(o => o.id));
        i.forEach((o, a) => {
          const c = [...n, a];
          if (!WH.safeParse(o).success) {
            r("a stable option ID", c);
            return;
          }
          s.has(o) || t.push(LB({
            code: "invalid-property-value",
            message: `Unknown option ID "${o}" for property "${e.id}"`,
            path: c,
            severity: "warning"
          }));
        });
        return;
      }
  }
}
function XMm(e) {
  return e === "asc" || e === "desc";
}
function xhk(e, t) {
  return bIr(e).includes(t);
}
function Ahk(e, t) {
  if (t === null) return {
    kind: "missing"
  };
  switch (e.type) {
    case "text":
      return typeof t == "string" ? {
        kind: "text",
        value: t
      } : void 0;
    case "number":
      return typeof t == "number" ? {
        kind: "number",
        value: t
      } : void 0;
    case "boolean":
      return typeof t == "boolean" ? {
        kind: "boolean",
        value: t
      } : void 0;
    case "select":
    case "multiSelect":
      return typeof t == "string" && e.options.some(n => n.id === t) ? {
        kind: "option",
        value: t
      } : void 0;
    default:
      return e;
  }
}
function ZMm(e, t) {
  const n = e.view.filter;
  if (n === void 0) return;
  const i = t.get(n.property);
  if (i === void 0 || !xhk(i, n.operator)) return;
  const r = Ahk(i, n.value);
  return r !== void 0 && QXn(n.operator, r) ? {
    propertyId: i.id,
    operator: n.operator,
    value: r
  } : void 0;
}
function QMm(e) {
  const t = [];
  N1a(t, e.properties, ["properties"]), e.properties.forEach((a, c) => {
    "options" in a && N1a(t, a.options, ["properties", c, "options"]);
  }), N1a(t, e.tasks, ["tasks"]);
  const n = new Map(e.properties.map(a => [a.id, a])),
    i = n.get(e.view.groupBy);
  if (i === void 0) t.push(LB({
    code: "invalid-view-setting",
    message: `Unknown grouping property "${e.view.groupBy}"; using the first declared property`,
    path: ["view", "groupBy"],
    severity: "warning"
  }));else if (i.type === "select") {
    const a = e.view.groupOrder ?? [],
      c = new Set(i.options.map(l => l.id));
    JXn(t, a, ["view", "groupOrder"], "warning"), O1a({
      diagnostics: t,
      values: a,
      optionIds: c,
      path: ["view", "groupOrder"],
      severity: "warning"
    });
  } else e.view.groupOrder !== void 0 && e.view.groupOrder.length > 0 && t.push(LB({
    code: "invalid-view-setting",
    message: "View groupOrder is ignored unless groupBy references a select property",
    path: ["view", "groupOrder"],
    severity: "warning"
  }));
  const r = e.view.order;
  r !== void 0 && (!n.has(r.property) || !XMm(r.direction)) && t.push(LB({
    code: "invalid-view-setting",
    message: "Invalid view ordering was ignored",
    path: ["view", "order"],
    severity: "warning"
  })), e.view.filter !== void 0 && ZMm(e, n) === void 0 && t.push(LB({
    code: "invalid-view-setting",
    message: "Invalid view filter was ignored",
    path: ["view", "filter"],
    severity: "warning"
  }));
  const s = n.get(e.dependency.completionProperty);
  if (s?.type !== "select") t.push(LB({
    code: "unknown-reference",
    message: `Completion property "${e.dependency.completionProperty}" must reference a select property`,
    path: ["dependency", "completionProperty"]
  }));else {
    const a = new Set(s.options.map(u => u.id));
    JXn(t, e.dependency.completionValues, ["dependency", "completionValues"]), O1a({
      diagnostics: t,
      values: e.dependency.completionValues,
      optionIds: a,
      path: ["dependency", "completionValues"]
    });
    const c = e.dependency.ignoredValues ?? [];
    JXn(t, c, ["dependency", "ignoredValues"]), O1a({
      diagnostics: t,
      values: c,
      optionIds: a,
      path: ["dependency", "ignoredValues"]
    });
    const l = new Set(e.dependency.completionValues);
    c.forEach((u, h) => {
      l.has(u) && t.push(LB({
        code: "invalid-property-value",
        message: `Completion option "${u}" cannot also be ignored`,
        path: ["dependency", "ignoredValues", h]
      }));
    });
  }
  const o = new Set(e.tasks.map(a => a.id));
  return e.tasks.forEach((a, c) => {
    for (const [u, h] of Object.entries(a.properties)) {
      const p = n.get(u),
        g = ["tasks", c, "properties", u];
      if (p === void 0) {
        t.push(LB({
          code: "invalid-property-value",
          message: `Unknown property ID "${u}"`,
          path: g
        }));
        continue;
      }
      Ihk({
        definition: p,
        diagnostics: t,
        path: g,
        value: h
      });
    }
    const l = a.blockedBy ?? [];
    JXn(t, l, ["tasks", c, "blockedBy"]), l.forEach((u, h) => {
      u === a.id ? t.push(LB({
        code: "self-dependency",
        message: `Task "${a.id}" cannot block itself`,
        path: ["tasks", c, "blockedBy", h]
      })) : o.has(u) || t.push(LB({
        code: "unknown-reference",
        message: `Task "${a.id}" references missing blocker "${u}"`,
        path: ["tasks", c, "blockedBy", h],
        severity: "warning"
      }));
    });
  }), t;
}
function JMm(e) {
  const t = e.properties.map(p => p.type === "select" || p.type === "multiSelect" ? {
      id: p.id,
      name: p.name,
      type: p.type,
      options: p.options.map(g => ({
        ...g
      }))
    } : {
      id: p.id,
      name: p.name,
      type: p.type
    }),
    n = new Map(t.map(p => [p.id, p])),
    i = n.get(e.view.groupBy) ?? t[0];
  if (i === void 0) throw new Error("Project database requires at least one property");
  const r = e.view.groupOrder ?? [],
    s = i.type === "select" ? r.filter(p => i.options.some(g => g.id === p)) : [],
    o = i.type === "select" ? [...new Set([...s, ...i.options.map(p => p.id)])] : [],
    a = e.view.order,
    c = a !== void 0 && n.has(a.property) && XMm(a.direction) ? {
      property: a.property,
      direction: a.direction
    } : void 0,
    l = ZMm(e, n),
    u = Object.create(null);
  for (const p of e.tasks) u[p.id] = {
    ...p,
    properties: {
      ...p.properties
    }
  };
  const h = e.view.default === "board" ? "kanban" : e.view.default;
  return {
    config: {
      id: e.id,
      title: e.title,
      ...(e.description === void 0 ? {} : {
        description: e.description
      }),
      propertyDefinitions: t,
      view: {
        groupBy: i.id,
        groupOrder: o,
        ...(c === void 0 ? {} : {
          sortBy: c.property,
          sortDirection: c.direction
        }),
        ...(l === void 0 ? {} : {
          filter: l
        })
      },
      defaultViewMode: h,
      dependency: {
        completionPropertyId: e.dependency.completionProperty,
        completionOptionIds: e.dependency.completionValues,
        ...(e.dependency.ignoredValues === void 0 ? {} : {
          ignoredOptionIds: e.dependency.ignoredValues
        }),
        missingDependencyBehavior: e.dependency.missing ?? "blocks"
      }
    },
    cards: u,
    cardOrder: e.tasks.map(p => p.id)
  };
}
function Rhk(e) {
  const t = QMm(e);
  return {
    board: JMm(e),
    diagnostics: t
  };
}
function yMt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Mhk(e) {
  return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function eZn(e, t = ["view", "filter"]) {
  return LB({
    code: "recovered-view-setting",
    message: e,
    path: t,
    severity: "warning"
  });
}
function Dhk(e) {
  if (!yMt(e) || !yMt(e.view)) return {
    input: e,
    diagnostics: []
  };
  const t = Object.hasOwn(e.view, "filter"),
    n = Object.hasOwn(e.view, "filters");
  if (!t && !n || t && n) return {
    input: e,
    diagnostics: []
  };
  const i = [],
    r = {
      ...e.view
    };
  if (n) {
    const a = whk.safeParse(e.view.filters);
    if (!a.success) return {
      input: e,
      diagnostics: []
    };
    r.filter = a.data[0], delete r.filters, i.push(eZn("View filters contained one valid entry; it was used as view.filter", ["view", "filters"]));
  }
  let s = r.filter,
    o = !1;
  (s === null || Array.isArray(s) && s.length === 0) && (o = !0, i.push(eZn("Empty view filter was ignored")));
  for (let a = 0; !o && a < 2; a += 1) {
    if (Array.isArray(s)) {
      if (s.length !== 1 || !yMt(s[0])) break;
      s = s[0], i.push(eZn("View filter was a single-element list; its only entry was used"));
      continue;
    }
    if (yMt(s)) {
      const c = Object.keys(s),
        l = c.length === 1 && (c[0] === "and" || c[0] === "or") ? c[0] : void 0;
      if (l === void 0) break;
      const u = s[l];
      if (!Array.isArray(u) || u.length !== 1 || !yMt(u[0])) break;
      s = u[0], i.push(eZn(`View filter was a single-element "${l}" group; its only entry was used`));
      continue;
    }
    break;
  }
  return !o && yMt(s) && Array.isArray(s.value) && s.value.length === 1 && Mhk(s.value[0]) && (s = {
    ...s,
    value: s.value[0]
  }, i.push(eZn("View filter value was a single-element list; its only entry was used"))), i.length === 0 ? {
    input: e,
    diagnostics: []
  } : (o ? delete r.filter : r.filter = s, {
    input: {
      ...e,
      view: r
    },
    diagnostics: i
  });
}
function Phk(e) {
  const t = dhk(e, Shk),
    n = Dhk(t.input);
  return {
    input: n.input,
    diagnostics: [...t.diagnostics, ...n.diagnostics]
  };
}
function Lhk(e) {
  if (!yMt(e)) return {
    kind: "invalid",
    diagnostics: [LB({
      code: "missing-version",
      message: "Project database must declare version 1",
      path: ["version"]
    })]
  };
  const t = Object.hasOwn(e, "version") ? e : {
      ...e,
      version: 1
    },
    n = Thk.safeParse(t);
  if (n.success && n.data.version !== 1) return {
    kind: "invalid",
    diagnostics: [LB({
      code: "unsupported-version",
      message: `This editor supports cursor-project version 1, but this block uses version ${String(n.data.version)}`,
      path: ["version"]
    })]
  };
  const i = Phk(t),
    r = Chk.safeParse(i.input);
  if (!r.success) return {
    kind: "invalid",
    diagnostics: [...r.error.issues.map(a => ({
      severity: "error",
      code: "schema",
      message: a.message,
      path: Ehk(a.path)
    })), ...i.diagnostics]
  };
  const s = [...QMm(r.data), ...i.diagnostics];
  if (s.some(a => a.severity === "error")) return {
    kind: "invalid",
    diagnostics: s
  };
  const o = JMm(r.data);
  for (const a of lhk(o)) s.push(LB({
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
function F1a(e) {
  let t;
  try {
    const n = new Zdk(),
      i = R1a(e, {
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
      t = i.toJS({
        maxAliasCount: phk
      });
    } catch {
      return {
        kind: "invalid",
        diagnostics: [LB({
          code: "yaml-syntax",
          message: "Project database YAML aliases exceed the supported expansion limit",
          path: []
        })]
      };
    }
  } catch {
    return {
      kind: "invalid",
      diagnostics: [LB({
        code: "yaml-syntax",
        message: "Project database YAML could not be parsed",
        path: []
      })]
    };
  }
  return {
    kind: "valid",
    value: t
  };
}
function Nhk(e) {
  if (new TextEncoder().encode(e).byteLength > hhk) return {
    kind: "invalid",
    diagnostics: [LB({
      code: "source-too-large",
      message: "Project database source exceeds the 256 KiB limit",
      path: []
    })]
  };
  const t = F1a(e);
  if (t.kind === "invalid") return t;
  try {
    return Lhk(t.value);
  } catch {
    return {
      kind: "invalid",
      diagnostics: [LB({
        code: "schema",
        message: "Project database could not be validated",
        path: []
      })]
    };
  }
}
I();
function Ohk(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.propertyId !== t.propertyId || e.operator !== t.operator || e.value.kind !== t.value.kind ? !1 : e.value.kind === "missing" || t.value.kind === "missing" ? e.value.kind === t.value.kind : e.value.value === t.value.value;
}
function eDm(e) {
  return e.kind === "missing" ? null : e.value;
}
function SMt(e, t, n, i) {
  const r = e.getIn(t, !0);
  return A1a(r) ? (r.value !== n && (r.value = n, i.push(t)), !1) : (e.setIn(t, n), !0);
}
function Fhk(e, t, n, i) {
  const r = ["view", "order"],
    s = e.getIn(r, !0);
  if (!x1a(s)) return e.setIn(r, {
    property: t,
    direction: n
  }), !0;
  const o = SMt(e, [...r, "property"], t, i),
    a = SMt(e, [...r, "direction"], n, i);
  return o || a;
}
function tDm(e) {
  return OMm(e) ? e.items.filter(A1a).map(t => String(t.value)) : [];
}
function Bhk(e, t) {
  const n = e.map(c => c.id),
    i = new Set(n),
    r = tDm(t);
  if (!(r.length > 0 && r.every(c => i.has(c)))) return n;
  const o = new Set(r),
    a = n.filter(c => !o.has(c));
  return [...r, ...a];
}
function Uhk(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function $hk(e, t, n) {
  const i = ["view", "filters"],
    r = e.hasIn(i);
  r && e.deleteIn(i);
  const s = ["view", "filter"],
    o = e.getIn(s, !0);
  if (!x1a(o)) return e.setIn(s, {
    property: t.propertyId,
    operator: t.operator,
    value: eDm(t.value)
  }), !0;
  const a = SMt(e, [...s, "property"], t.propertyId, n),
    c = SMt(e, [...s, "operator"], t.operator, n),
    l = SMt(e, [...s, "value"], eDm(t.value), n);
  return r || a || c || l;
}
function SIr(e, t, n) {
  const i = e.getIn(t, !0);
  if (!x1a(i) && !A1a(i) && !OMm(i)) return;
  const r = i.range;
  if (r != null) return [r[0], n ? r[2] : r[1]];
}
function nDm(e, t, n) {
  return e.slice(0, t[0]) + n + e.slice(t[1]);
}
function Hhk({
  document: e,
  originalDocument: t,
  patchPaths: n,
  source: i,
  structuralChange: r
}) {
  const s = e.toString({
      lineWidth: 0
    }),
    o = R1a(s);
  if (r) {
    const l = SIr(t, ["view"], !0),
      u = SIr(o, ["view"], !0);
    return l === void 0 || u === void 0 ? i : nDm(i, l, s.slice(u[0], u[1]));
  }
  const a = new Map(n.map(l => [l.join("\0"), l])),
    c = [...a.values()].map(l => {
      const u = SIr(t, l, !1),
        h = SIr(o, l, !1);
      return u === void 0 || h === void 0 ? void 0 : {
        originalRange: u,
        value: s.slice(h[0], h[1])
      };
    }).filter(l => l !== void 0).sort((l, u) => u.originalRange[0] - l.originalRange[0]);
  return c.length !== a.size ? i : c.reduce((l, u) => nDm(l, u.originalRange, u.value), i);
}
function Whk(e, t, n) {
  const i = R1a(e);
  if (i.errors.length > 0) return e;
  const r = i.clone(),
    s = [];
  let o = !1;
  if (n.kind === "mode") {
    if ((t.config.defaultViewMode === "kanban" ? "board" : t.config.defaultViewMode) === n.mode) return e;
    o = SMt(r, ["view", "default"], n.mode, s) || o;
  } else {
    const a = t.config.view,
      c = n.state;
    if (a.groupBy !== c.groupBy) {
      o = SMt(r, ["view", "groupBy"], c.groupBy, s) || o;
      const h = t.config.propertyDefinitions.find(p => p.id === c.groupBy);
      if (h?.type === "select") {
        const p = r.getIn(["view", "groupOrder"], !0),
          g = Bhk(h.options, p),
          f = tDm(p);
        Uhk(f, g) || (r.setIn(["view", "groupOrder"], g), o = !0);
      }
    }
    const l = a.sortBy === void 0 ? void 0 : {
      propertyId: a.sortBy,
      direction: a.sortDirection ?? "asc"
    };
    if ((l?.propertyId !== c.sort?.propertyId || l?.direction !== c.sort?.direction) && (c.sort === void 0 ? r.hasIn(["view", "order"]) && (r.deleteIn(["view", "order"]), o = !0) : o = Fhk(r, c.sort.propertyId, c.sort.direction, s) || o), !Ohk(a.filter, c.filter)) if (c.filter === void 0) for (const h of ["filter", "filters"]) {
      const p = ["view", h];
      r.hasIn(p) && (r.deleteIn(p), o = !0);
    } else o = $hk(r, c.filter, s) || o;
  }
  return !o && s.length === 0 ? e : Hhk({
    document: r,
    originalDocument: i,
    patchPaths: s,
    source: e,
    structuralChange: o
  });
}
I(), mi();
import { useLayoutEffect as Ghk, useMemo as kIr, useRef as jhk, useState as Vhk } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { jsx as NB, jsxs as kMt, Fragment as qhk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var zhk = ["asc", "desc"],
  wIr = "",
  B1a = "";
function Khk(e) {
  switch (e) {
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
      return e;
  }
}
function Yhk({
  definitions: e,
  selectedPropertyId: t,
  onSelect: n,
  ariaLabel: i
}) {
  return NB(Pi.RadioGroup, {
    "aria-label": i,
    onValueChange: n,
    value: t,
    children: e.map(r => NB(Pi.RadioItem, {
      value: r.id,
      children: r.name
    }, r.id))
  });
}
function tZn({
  label: e,
  ariaLabel: t,
  children: n
}) {
  return kMt(Pi.SubMenu, {
    children: [NB(Pi.SubMenuTrigger, {
      children: e
    }), NB(Pi.SubMenuContent, {
      "aria-label": t,
      children: n
    })]
  });
}