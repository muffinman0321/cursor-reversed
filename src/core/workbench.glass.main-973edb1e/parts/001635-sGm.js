function sGm(t, e) {
  return {
    [Symbol.asyncIterator]() {
      const n = t[Symbol.asyncIterator]();
      return {
        async next() {
          const i = await n.next();
          return i.done || e(i.value), i;
        },
        async return(i) {
          return n.return ? n.return(i) : {
            done: !0,
            value: void 0
          };
        },
        async throw(i) {
          if (n.throw) return n.throw(i);
          throw i;
        }
      };
    }
  };
}
var aSk = L({
  "nal-trace-utils.ts"() {
    "use strict";

    E();
  }
});
function lSk(t) {
  return typeof Buffer < "u" ? Buffer.from(t).toString("base64") : btoa(t);
}
function vXa(t) {
  if (!(t === void 0 || t.trim() === "")) try {
    const e = new URL(t),
      n = I1d.get(e.hostname) ?? e.host;
    return n.length > 0 ? n : void 0;
  } catch {
    return;
  }
}
function oGm(t, e) {
  if (e === void 0 || e.length === 0) return;
  const n = `Authorization: Basic ${lSk(`x-access-token:${e}`)}`;
  return Object.fromEntries(t.map(i => [`http.https://${i}/.extraheader`, n]));
}
var cSk = L({
  "origin-git-auth.ts"() {
    "use strict";

    E(), _a();
  }
});
function aGm(t) {
  return t.split(/[/\\]/).filter(e => e);
}
function ACi(t, e) {
  const n = aGm(t);
  for (let i = 0; i < n.length - 2; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === e) return {
    workspaceId: n[i + 2],
    remainingPath: n.slice(i + 4)
  };
  return null;
}
function lGm(t) {
  const e = aGm(t);
  for (let n = 0; n < e.length - 1; n++) if (e[n] === ".cursor" && e[n + 1] === "projects") return !0;
  return !1;
}
function Kes(t) {
  const e = ACi(t, "terminals");
  return e !== null && e.remainingPath.length === 0;
}
function cGm(t) {
  return ACi(t, "agent-transcripts") !== null;
}
function uGm(t) {
  const e = ACi(t, "agent-transcripts");
  return e !== null && e.remainingPath.length === 0;
}
function dGm(t) {
  const e = ACi(t, "agent-tools");
  return e !== null && e.remainingPath.length === 1 && e.remainingPath[0].endsWith(".txt");
}
function JCt(t) {
  const e = ACi(t, "terminals");
  if (!e || e.remainingPath.length !== 1) return null;
  const n = e.remainingPath[0],
    i = /^(\d+)\.txt$/.exec(n);
  if (!i) return null;
  const r = Number.parseInt(i[1], 10);
  return Number.isNaN(r) ? null : {
    id: r
  };
}
var uSk = L({
  "path-matchers.ts"() {
    "use strict";

    E();
  }
});
function hGm(t) {
  const e = t.replace(/\/{2,}/g, "/");
  return e.length > 1 && e.endsWith("/") ? e.slice(0, -1) : e;
}
function dSk(t, e) {
  return t === e ? !1 : t.startsWith(e.endsWith("/") ? e : `${e}/`);
}
function hSk(t, e) {
  if (e.platform !== "darwin") return [];
  const n = hGm(t),
    i = n.toLowerCase(),
    r = hGm(e.homeDirectory),
    s = n === "/" ? 1 : n.split("/").length;
  return [...pGm.map(o => `${r}/${o}`), mGm].filter(o => dSk(o.toLowerCase(), i)).map(o => {
    const a = o.split("/").slice(s).join("/");
    return `${n === "/" ? "" : n}/${a}`;
  });
}
var pGm,
  mGm,
  pSk = L({
    "scan-roots.ts"() {
      "use strict";

      E(), pGm = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"], mGm = "/Volumes";
    }
  });
function mSk(t, e) {
  return _Xa[t] <= _Xa[e] ? t : e;
}
var _Xa,
  fSk = L({
    "profile-visibility.ts"() {
      "use strict";

      E(), _Xa = {
        PRIVATE: 10,
        TEAM: 20,
        PUBLIC: 30
      };
    }
  });
function gSk(t) {
  const e = bXa.get(t);
  if (e !== void 0) return e;
  const n = new Map();
  for (const i of t) i.id !== void 0 && !n.has(i.id) && n.set(i.id, i);
  return bXa.set(t, n), n;
}
function fGm(t, e) {
  let n = yXa.get(t);
  if (n === void 0) {
    const i = new Map();
    for (const r of t) if (r.parentId !== void 0) {
      const s = i.get(r.parentId);
      s === void 0 ? i.set(r.parentId, [r]) : s.push(r);
    }
    n = i, yXa.set(t, n);
  }
  return n.get(e) ?? [];
}
function vSk(t, e) {
  return e.parentId === void 0 ? void 0 : gSk(t).get(e.parentId);
}
function gGm(t) {
  const e = t.trimStart(),
    n = _Gm.exec(e);
  return n?.[1] === void 0 ? {
    parentId: void 0,
    rest: t
  } : {
    parentId: n[1],
    rest: e.slice(n[0].length)
  };
}
function vGm(t) {
  return t.replace(/\t/g, " ".repeat(SXa)).length;
}
function _Sk(t, e, n) {
  const {
    indent: i,
    line: r
  } = e;
  for (; t.length > 0 && (t[t.length - 1]?.indent ?? 0) >= i;) t.pop();
  const s = t[t.length - 1],
    o = i === 0,
    a = s !== void 0 && i >= s.indent + SXa;
  if (!o && !a) {
    const l = s === void 0 ? "top-level" : `a child of ${s.id ?? "the row above"}`;
    n.push({
      code: "misaligned-nesting",
      line: r,
      message: `This row's indentation lines up with no row above it, so it was read as ${l}. ${bGm}`
    });
  }
  return s;
}
function bSk(t, e) {
  const n = l => l.id ?? `"${l.title}"`,
    i = new Map();
  for (const l of t) l.id !== void 0 && i.set(l.id, (i.get(l.id) ?? 0) + 1);
  const r = t.map(l => l.parentId === void 0 || i.get(l.parentId) === 1 ? l : (i.has(l.parentId) || e.push({
      code: "unknown-parent",
      line: l.line,
      message: `${n(l)} names \`^${l.parentId}\` as its parent, but no task in the document has that id. Point it at an existing task, or drop the token.`
    }), {
      ...l,
      parentId: void 0
    })),
    s = new Map(r.map(l => [l.id, l.parentId])),
    o = new Set(),
    a = new Set();
  for (const l of i.keys()) {
    const c = [];
    let u = l;
    for (; u !== void 0 && !o.has(u);) o.add(u), c.push(u), u = s.get(u);
    const d = u === void 0 ? -1 : c.indexOf(u);
    for (const h of d === -1 ? [] : c.slice(d)) a.add(h);
  }
  return r.map(l => l.id === void 0 || !a.has(l.id) ? l : (e.push({
    code: "parent-cycle",
    line: l.line,
    message: `${n(l)} is its own ancestor. A task cannot contain itself; pick one task as the parent of the set.`
  }), {
    ...l,
    parentId: void 0
  }));
}
var bXa,
  yXa,
  _Gm,
  SXa,
  bGm,
  Yes = L({
    "project-document-nesting.ts"() {
      "use strict";

      E(), bXa = new WeakMap(), yXa = new WeakMap(), _Gm = /^\^\s?([A-Z][A-Z0-9]{0,5}-\d{1,6})(?=\s|$)/, SXa = 2, bGm = "Indent a child row by two spaces under its parent row (`- [ ] **BU-6** Parent` then `  - [ ] **BU-9** Child`), and keep top-level rows flush left.";
    }
  });
function RCi(t) {
  return t.replace(/^\uFEFF/, "").split(/\r?\n/);
}
function kXa(t) {
  return t.includes(`\r
`) ? `\r
` : `
`;
}
function yGm(t) {
  return t.trim() === Zes;
}
function Xes(t) {
  if (t[0] === void 0 || !yGm(t[0])) return;
  const e = t.findIndex((n, i) => i > 0 && yGm(n));
  return e === -1 ? void 0 : e;
}
function ySk(t, e, n) {
  let i = e;
  for (; i < n && TGm.test(t[i] ?? "");) i++;
  return i;
}
function wXa(t) {
  const e = wGm.exec(t);
  return e?.[1] === void 0 ? void 0 : {
    key: e[1],
    value: e[2] ?? ""
  };
}
function SSk(t, e) {
  const n = {};
  for (const i of t.slice(1, e)) {
    const r = wXa(i);
    r !== void 0 && r.value.trim() !== "" && (n[r.key] = kGm(r.value));
  }
  return n;
}
function PCi(t, e, n) {
  const i = t.findIndex((r, s) => s > 0 && s < e && wXa(r)?.key === n);
  return i === -1 ? void 0 : {
    start: i,
    end: ySk(t, i + 1, e)
  };
}
function Qes(t, e) {
  const n = [];
  for (let i = e.start + 1; i < e.end; i++) {
    const r = t[i] ?? "",
      s = CGm.exec(r);
    s !== null ? (n.push({
      fields: {},
      line: i + 1
    }), SGm(n, (s[1] ?? "").trim())) : SGm(n, r.trim());
  }
  return n;
}
function SGm(t, e) {
  const n = t[t.length - 1],
    i = wXa(e);
  n !== void 0 && i !== void 0 && (n.fields[i.key] = kGm(i.value));
}
function kGm(t) {
  const e = t.trim();
  return e.length >= 2 && e.startsWith('"') && e.endsWith('"') ? e.slice(1, -1).replace(/\\(["\\])/g, "$1") : e.length >= 2 && e.startsWith("'") && e.endsWith("'") ? e.slice(1, -1).replace(/''/g, "'") : e;
}
function kSk(t) {
  return /[:#"'[\]{}\\]|^[-\s]|\s$/.test(t) ? `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"` : t;
}
var Zes,
  wGm,
  CGm,
  TGm,
  CXa = L({
    "project-document-frontmatter.ts"() {
      "use strict";

      E(), Zes = "---", wGm = /^([A-Za-z][\w-]*):\s*(.*)$/, CGm = /^\s+-\s*(.*)$/, TGm = /^(\s|$)/;
    }
  });
function EGm(t) {
  return Jes.find(e => e.id === t)?.icon ?? "circle";
}
function wSk(t) {
  return ets.includes(t);
}
function IGm(t) {
  return t.replace(/[{}<>`\u0000-\u001f\u007f-\u009f\u2028\u2029]/gu, " ").replace(/\s+/gu, " ").trim().slice(0, 80).trim();
}
function FIn(t) {
  return IGm(t).normalize("NFKC").toLowerCase();
}
function Kot(t) {
  return t.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}
function xGm(t, e) {
  const n = Kot(t);
  return e.find(i => i.id === n);
}
function CSk(t) {
  return t.find(e => !e.complete) ?? t[0];
}
function AGm(t) {
  return FGm.test(t);
}
function TSk(t, e) {
  const n = [];
  for (const i of t) {
    const r = i.fields.label?.replace(/\s+/g, " ").trim() ?? "",
      s = Kot(r);
    if (s === "") {
      e.push({
        code: "invalid-tag-definition",
        line: i.line,
        message: "Each entry under `tags` needs `label: <name>`; `color` is optional."
      });
      continue;
    }
    if (n.some(c => c.id === s)) {
      e.push({
        code: "duplicate-tag",
        line: i.line,
        message: `"${r}" is declared twice in \`tags\`. Keep one entry per tag.`
      });
      continue;
    }
    const o = i.fields.color?.trim().toLowerCase() ?? "",
      a = wSk(o) ? o : void 0,
      l = IXa[n.length % IXa.length];
    o !== "" && a === void 0 && e.push({
      code: "unknown-tag-color",
      line: i.line,
      message: `Tag "${r}" names a color the palette lacks (\`${o}\`), so it shows as ${l}. Use one of ${LGm}, or drop \`color\`.`
    }), n.push({
      id: s,
      label: r,
      color: a ?? l
    });
  }
  return n;
}
function ESk(t, e) {
  const n = [];
  for (const i of t) {
    const r = IGm(i.fields.name ?? ""),
      s = i.fields.session?.trim() ?? "";
    if (r === "" || !qGm.test(s)) {
      e.push({
        code: "invalid-person-definition",
        line: i.line,
        message: VGm
      });
      continue;
    }
    const o = n.find(a => FIn(a.name) === FIn(r) || a.session === s);
    if (o !== void 0) {
      e.push({
        code: "duplicate-person",
        line: i.line,
        message: o.session === s ? `Session \`${s}\` is declared twice in \`people\`. Keep one entry per person.` : `"${r}" is declared twice in \`people\`. Give each person their own name.`
      });
      continue;
    }
    n.push({
      name: r,
      session: s
    });
  }
  return n;
}
function ISk(t, e) {
  const n = [];
  for (const s of t) {
    const o = s.fields.label?.replace(/\s+/g, " ").trim() ?? "",
      a = Kot(o);
    if (a === "") {
      e.push({
        code: "invalid-status-definition",
        line: s.line,
        message: RXa
      });
      continue;
    }
    if (n.some(u => u.id === a)) {
      e.push({
        code: "duplicate-status",
        line: s.line,
        message: `"${o}" is declared twice in \`statuses\`. Keep one entry per status.`
      });
      continue;
    }
    const l = s.fields.icon?.trim(),
      c = s.fields.color?.trim() ?? "";
    n.push({
      id: a,
      label: o,
      icon: l === void 0 || l === "" ? EGm(a) : l,
      ...(c === "" ? {} : {
        color: c
      }),
      complete: s.fields.complete?.trim().toLowerCase() === "true"
    });
  }
  const [i, ...r] = n;
  if (i === void 0) {
    e.push({
      code: "invalid-status-definition",
      line: t[0]?.line,
      message: `\`statuses\` declares no usable status, so the defaults apply. ${RXa}`
    });
    return;
  }
  return [i, ...r];
}
function xSk(t) {
  return t !== void 0 && /^[1-9]\d*$/.test(t.trim()) ? Number(t.trim()) : void 0;
}
function ASk(t, e) {
  const n = Xes(t);
  if (n === void 0) return {
    frontmatter: zGm,
    bodyStart: 0
  };
  const i = SSk(t, n),
    r = PCi(t, n, "statuses"),
    s = PCi(t, n, "tags"),
    o = PCi(t, n, "people");
  return {
    frontmatter: {
      format: xSk(i.format),
      description: i.description,
      taskPrefix: i.taskPrefix,
      statuses: r === void 0 ? void 0 : ISk(Qes(t, r), e),
      tags: s === void 0 ? [] : TSk(Qes(t, s), e),
      people: o === void 0 ? [] : ESk(Qes(t, o), e)
    },
    bodyStart: n + 1
  };
}
function RGm(t, e) {
  const n = [];
  let i = !1;
  for (let r = e; r < t.length; r++) {
    const s = t[r] ?? "";
    if (AXa.test(s)) {
      i = !i;
      continue;
    }
    const o = i ? null : xXa.exec(s);
    o?.[1] !== void 0 && o[2] !== void 0 && n.push({
      level: o[1].length,
      text: o[2],
      index: r
    });
  }
  return n;
}
function RSk(t) {
  const e = OGm.exec(t);
  return e?.[1] === void 0 ? {
    id: void 0,
    rest: t
  } : {
    id: e[1],
    rest: t.slice(e[0].length)
  };
}
function PSk(t) {
  if (!KGm.test(t)) return;
  const e = hve(t);
  if (!(e === void 0 || e.trailingSeparator)) return e.relativePath.split("/").pop() || void 0;
}
function MSk(t) {
  const e = [],
    n = [],
    i = [],
    r = [];
  return {
    rest: t.replace(BGm, (o, a, l) => {
      const c = a.trim(),
        u = uX(l),
        d = c.startsWith("@") || u !== void 0 && (u.kind === "local" || u.file === void 0),
        h = d ? void 0 : PSk(l),
        p = $Gm.exec(l)?.[1] ?? HGm.exec(c)?.[1];
      return d ? (e.push({
        name: c.replace(/^@/, "").trim(),
        href: l
      }), " ") : h !== void 0 ? (i.push({
        label: c,
        href: l,
        name: h
      }), " ") : p !== void 0 ? (n.push({
        number: p,
        href: l
      }), " ") : (r.push({
        label: c,
        href: l
      }), " ");
    }),
    agents: e,
    pullRequests: n,
    documents: i,
    links: r
  };
}
function DSk(t) {
  const e = [];
  return {
    rest: t.replace(UGm, (i, r, s) => (e.push({
      name: s.trim(),
      href: void 0
    }), r)),
    agents: e
  };
}
function NSk(t) {
  const e = [];
  return {
    rest: t.replace(WGm, (i, r, s) => (e.push(Kot(s)), r)),
    tagIds: e
  };
}
function LSk(t) {
  const e = [];
  return {
    rest: t.replace(GGm, (i, r, s) => (e.push(s.replace(/\s+/gu, " ").trim()), r)),
    ownerNames: e
  };
}
function OSk(t) {
  const {
      id: e,
      rest: n
    } = RSk(t.trim()),
    {
      parentId: i,
      rest: r
    } = gGm(n),
    s = MSk(r),
    o = LSk(s.rest),
    a = NSk(o.rest),
    l = DSk(a.rest),
    c = l.rest.replace(/\s+/g, " ").trim();
  return {
    id: e,
    parentId: i,
    title: c,
    agents: [...s.agents, ...l.agents],
    pullRequests: s.pullRequests,
    documents: s.documents,
    links: s.links,
    tagIds: a.tagIds,
    ownerNames: o.ownerNames,
    unsupportedContent: s.links.length > 0 || jGm.test(c),
    untitled: r.trim() === ""
  };
}
function FSk(t, e, n, i, r) {
  const [s, ...o] = t;
  if (s === void 0) return;
  o.length > 0 && r.push({
    code: "multiple-tags",
    line: i,
    message: `${n} carries ${t.length} tags (${t.map(c => `\`#${c}\``).join(", ")}). A task has at most one tag: keep the one that owns most of the work, or none.`
  });
  const a = e.find(c => c.id === s);
  if (a !== void 0) return a;
  const l = e.length === 0 ? "The frontmatter declares no `tags`; declare the list (a `label` each) first, or drop the token." : `Use one of ${e.map(c => `\`#${c.id}\``).join(", ")}, or declare it under \`tags\` (with a \`label\`) first.`;
  return r.push({
    code: "undeclared-tag",
    line: i,
    message: `${n} names \`#${s}\`, which is not a tag of this document. ${l}`
  }), {
    id: s,
    label: s,
    color: EXa
  };
}
function BSk(t, e, n, i, r) {
  const [s, ...o] = t;
  if (s === void 0) return;
  if (o.length > 0 && r.push({
    code: "multiple-owners",
    line: i,
    message: `${n} names ${t.length} owners. Keep one token: the person whose session is working on it.`
  }), s === "") {
    r.push({
      code: "empty-owner",
      line: i,
      message: `${n} has an owner token with no name. Write the owner's name inside \`@{}\`, or remove the token.`
    });
    return;
  }
  const a = FIn(s),
    l = e.find(c => FIn(c.name) === a);
  return {
    name: s,
    session: l?.session
  };
}
function USk({
  owners: t
}) {
  return `A task row holds only the id, an optional \`^PARENT-ID\` token, the title, at most one declared \`#tag\`,${t ? " at most one `@{Name}` owner token," : ""} \`[@Agent](agent-link)\` chips, \`[#N](pr-url)\` chips, and one \`[Label](store-file-path)\` document chip whose target is the file's absolute Agent Store path. Remove inline code and other links from the row.`;
}
function TXa(t) {
  return t.map(e => `"${e.label}"`).join(", ");
}
function jSk(t, e, n, i, r, s) {
  const o = [],
    a = CSk(i);
  let l,
    c = !1;
  const u = [];
  for (let d = e; d < n; d++) {
    const h = t[d] ?? "",
      p = d + 1;
    if (AXa.test(h)) {
      c = !c, s.push({
        code: "non-task-content",
        line: p,
        message: "Code blocks are not allowed inside Tasks."
      });
      continue;
    }
    if (c || h.trim() === "") continue;
    const f = xXa.exec(h);
    if (f?.[1]?.length === 3) {
      u.length = 0;
      const M = xGm(f[2] ?? "", i);
      M === void 0 && s.push({
        code: "unknown-status-heading",
        line: p,
        message: `"${f[2]?.trim()}" is not a status of this document, so its rows show under ${a.label}. Use one of ${TXa(i)}, or declare it under \`statuses\` in the frontmatter first.`
      }), l = M ?? a;
      continue;
    }
    const _ = nts.exec(h);
    if (!_) {
      s.push({
        code: "non-task-content",
        line: p,
        message: YGm
      });
      continue;
    }
    l === void 0 && s.push({
      code: "task-outside-status",
      line: p,
      message: `This task is not under a status heading. Place it under one of ${TXa(i)}.`
    });
    const b = vGm(_[1] ?? ""),
      y = _Sk(u, {
        indent: b,
        line: p
      }, s),
      {
        unsupportedContent: S,
        untitled: k,
        tagIds: w,
        ownerNames: T,
        parentId: I,
        ...A
      } = OSk(_[3] ?? ""),
      P = A.id ?? `"${A.title}"`;
    S && s.push({
      code: "unsupported-task-content",
      line: p,
      message: USk({
        owners: !0
      })
    }), k && s.push({
      code: "missing-title",
      line: p,
      message: `${A.id ?? "This task"} has no title. Name the outcome after the id.`
    }), y !== void 0 && I !== void 0 && I !== y.id && s.push({
      code: "parent-mismatch",
      line: p,
      message: `${A.id ?? "This row"} is indented under ${y.id ?? "the row above"} but names \`^${I}\` as its parent. Nest it under ${I}, or drop the \`^${I}\` token.`
    }), o.push({
      ...A,
      tag: FSk(w, r.tags, P, p, s),
      owner: BSk(T, r.people, P, p, s),
      status: l ?? a,
      checked: (_[2] ?? " ").toLowerCase() === "x",
      parentId: y === void 0 ? I : y.id,
      line: p
    }), u.push({
      indent: b,
      id: A.id
    });
  }
  return o;
}
function $Sk(t, e, n) {
  let i = -1;
  for (const r of t) {
    const s = xGm(r.text, e);
    if (s === void 0) continue;
    const o = e.indexOf(s);
    if (o < i) {
      n.push({
        code: "status-heading-order",
        line: r.index + 1,
        message: `Order the \`###\` headings under Tasks as \`statuses\` lists them: ${e.map(a => a.label).join(", ")}.`
      });
      return;
    }
    i = o;
  }
}
function HSk(t) {
  const e = t.filter(n => n.complete);
  return e.length === 0 ? "" : ` (${TXa(e)})`;
}
function WSk(t, e, n, i) {
  const r = new Map();
  for (const s of t) {
    const o = s.id ?? `"${s.title}"`;
    s.id === void 0 ? i.push({
      code: "missing-id",
      line: s.line,
      message: `Task "${s.title}" has no durable id. Prefix the row with \`**${n ?? "PREFIX"}-N**\` using the next unused number.`
    }) : r.has(s.id) ? i.push({
      code: "duplicate-id",
      line: s.line,
      message: `${s.id} is already used on line ${r.get(s.id)}. Ids are never reused.`
    }) : r.set(s.id, s.line), s.documents.length > 1 && i.push({
      code: "multiple-document-chips",
      line: s.line,
      message: `${o} links ${s.documents.length} documents. A row carries one document chip, the task's deliverable; keep that one and remove the other links from the row.`
    }), s.checked && !s.status.complete ? i.push({
      code: "checked-outside-complete",
      line: s.line,
      message: `${o} is checked but sits under ${s.status.label}. Move it to a complete status${HSk(e)}, or uncheck it.`
    }) : !s.checked && s.status.complete && i.push({
      code: "unchecked-in-complete",
      line: s.line,
      message: `${o} sits under ${s.status.label} but is unchecked. Check it (\`- [x]\`).`
    });
  }
}
function GSk(t) {
  return t.level === 2 && t.text.trim().toLowerCase() === tts.toLowerCase();
}
function PGm(t, e) {
  const n = t.find(GSk);
  if (n === void 0) return;
  const i = s => s.index > n.index,
    r = t.find(s => s.level === 2 && i(s))?.index ?? e;
  return {
    heading: n.index,
    end: r,
    statusHeadings: t.filter(s => s.level === 3 && i(s) && s.index < r)
  };
}
function MGm(t) {
  const e = Xes(t);
  return PGm(RGm(t, e === void 0 ? 0 : e + 1), t.length);
}
function Yot(t) {
  const e = RCi(t),
    n = [],
    {
      frontmatter: i,
      bodyStart: r
    } = ASk(e, n),
    s = e.slice(r).every(f => f.trim() === "");
  if (i.format !== void 0 && i.format > DGm) return {
    format: "legacy",
    frontmatter: i,
    blank: s,
    diagnostics: []
  };
  const o = RGm(e, r),
    a = PGm(o, e.length);
  if (a === void 0) return {
    format: "legacy",
    frontmatter: i,
    blank: s,
    diagnostics: [{
      code: "missing-tasks-section",
      line: void 0,
      message: `The document has no \`## ${tts}\` section.`
    }]
  };
  const l = i.statuses ?? Jes,
    c = e.findIndex((f, g) => g >= r && g < a.heading && f.trim() !== "");
  c !== -1 && n.push({
    code: "content-before-tasks",
    line: c + 1,
    message: `Remove content above \`## ${tts}\`; only the frontmatter comes before it.`
  });
  const u = jSk(e, a.heading + 1, a.end, l, i, n);
  $Sk(a.statusHeadings, l, n), WSk(u, l, i.taskPrefix?.trim().toUpperCase(), n);
  const d = bSk(u, n),
    h = o.filter(f => f.level === 2),
    p = h.filter(f => f.index !== a.heading).map(f => ({
      heading: f.text.trim(),
      markdown: e.slice(f.index + 1, h.find(g => g.index > f.index)?.index ?? e.length).join(`
`).trim(),
      line: f.index + 1
    }));
  return n.sort((f, g) => (f.line ?? 0) - (g.line ?? 0)), {
    format: "document",
    frontmatter: i,
    statuses: l,
    tasks: d,
    sections: p,
    diagnostics: n
  };
}
var BIn,
  DGm,
  NGm,
  qSk,
  Jes,
  ets,
  EXa,
  IXa,
  LGm,
  tts,
  OGm,
  FGm,
  nts,
  xXa,
  AXa,
  BGm,
  UGm,
  jGm,
  $Gm,
  HGm,
  WGm,
  GGm,
  qGm,
  zGm,
  VGm,
  RXa,
  KGm,
  YGm,
  PXa = L({
    "project-document.ts"() {
      "use strict";

      E(), _a(), NYa(), Yes(), CXa(), BIn = "glass_project_notes_document", DGm = 2, NGm = "notes.md", qSk = 256 * 1024, Jes = [{
        id: "for-review",
        label: "For Review",
        icon: "circle",
        complete: !1
      }, {
        id: "in-progress",
        label: "In Progress",
        icon: "spinner",
        complete: !1
      }, {
        id: "queued",
        label: "Queued",
        icon: "circle-dashed",
        complete: !1
      }, {
        id: "done",
        label: "Done",
        icon: "check-circle",
        complete: !0
      }, {
        id: "canceled",
        label: "Canceled",
        icon: "x-circle",
        complete: !0
      }], ets = ["gray", "red", "orange", "yellow", "green", "cyan", "blue", "purple", "magenta"], EXa = "gray", IXa = ets.filter(t => t !== EXa), LGm = ets.map(t => `\`${t}\``).join(", "), tts = "Tasks", OGm = /^\*\*([A-Z][A-Z0-9]{0,5}-\d{1,6})\*\*(?=\s|$)/, FGm = /^[A-Z][A-Z0-9]{0,5}-\d{1,6}$/, nts = /^([ \t]*)-\s+\[([ xX])\]\s*(.*)$/, xXa = /^(#{1,6})\s+(.*?)\s*#*\s*$/, AXa = /^\s{0,3}(`{3,}|~{3,})/, BGm = /\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, UGm = /(^|\s)@([A-Z][\w-]*(?:\s[A-Z][\w-]*)?)(?=\s|$|[.,;:])/g, jGm = /`[^`\n]+`/, $Gm = /\/pull\/(\d+)(?=[/?#]|$)/, HGm = /^#(\d+)$/, WGm = /(^|\s)#([A-Za-z][A-Za-z0-9_-]*)(?=\s|$)/g, GGm = /(^|\s)@\{([^{}\n]*)\}(?=\s|$)/g, qGm = /^bc-[A-Za-z0-9-]+$/, zGm = {
        format: void 0,
        description: void 0,
        taskPrefix: void 0,
        statuses: void 0,
        tags: [],
        people: []
      }, VGm = "Each entry under `people` needs `name: <the owner name rows write>` and `session: <that person's session id>`.", RXa = "Each entry under `statuses` needs `label: <name>`, and may add `icon: <cursor-icon>` and `complete: true`.", KGm = /^(?:\/|[A-Za-z]:[\\/])/, YGm = "Only `### <status>` headings and checkbox tasks (`- [ ]` or `- [x]`) belong under Tasks.";
    }
  });
function zSk(t) {
  return ["statuses:", ...t.flatMap(e => {
    const n = MXa.filter(r => r in e),
      i = Object.keys(e).filter(r => !MXa.includes(r));
    return [...n, ...i].map((r, s) => `${s === 0 ? "  - " : "    "}${r}: ${kSk(e[r] ?? "")}`);
  })];
}
function VSk(t) {
  const e = {
    label: t.label
  };
  return t.icon !== EGm(t.id) && (e.icon = t.icon), t.color !== void 0 && (e.color = t.color), t.complete && (e.complete = "true"), e;
}
function XGm(t) {
  const e = RCi(t),
    n = Xes(e),
    i = n === void 0 ? void 0 : PCi(e, n, "statuses"),
    r = i === void 0 ? [] : Qes(e, i).map(o => ({
      ...o.fields
    }));
  return r.some(o => Kot(o.label ?? "") !== "") ? r : Jes.map(VSk);
}
function QGm(t, e) {
  const n = RCi(t),
    i = zSk(e),
    r = Xes(n);
  return (r === void 0 ? [Zes, ...i, Zes, "", ...n] : KSk(n, r, i)).join(kXa(t));
}
function KSk(t, e, n) {
  const i = PCi(t, e, "statuses") ?? {
    start: e,
    end: e
  };
  return [...t.slice(0, i.start), ...n, ...t.slice(i.end)];
}
function YSk(t, e) {
  if (Yot(t).format !== "document") return t;
  const n = XGm(t),
    i = n.find(r => Kot(r.label ?? "") === e.statusId);
  return i === void 0 ? t : (i.icon = e.icon, e.color === void 0 ? delete i.color : i.color = e.color, QGm(t, n));
}
function UIn(t) {
  const e = nts.exec(t ?? "");
  return e === null ? void 0 : vGm(e[1] ?? "");
}
function ZGm(t) {
  return t?.trim() === "";
}
function JGm(t, e) {
  const n = UIn(t[e]) ?? 0;
  let i = e + 1;
  for (let r = e + 1; r < t.length; r++) if (!ZGm(t[r])) {
    if ((UIn(t[r]) ?? -1) <= n) break;
    i = r + 1;
  }
  return i;
}
function XSk(t, e) {
  for (let n = e; n >= 0; n--) {
    if (ZGm(t[n])) continue;
    const i = UIn(t[n]);
    if (i === void 0) return e;
    if (i === 0) return n;
  }
  return e;
}
function eqm(t, e) {
  const n = (nts.exec(t)?.[3] ?? "").trim(),
    i = e.taskId === void 0 ? "" : `**${e.taskId}**`,
    r = n.startsWith(i) ? i : "",
    s = n.slice(r.length).trim(),
    o = e.parentId !== void 0 && gGm(s).parentId === void 0,
    a = [r, o ? `^${e.parentId}` : "", s];
  return `- [${e.checked ? "x" : " "}] ${a.filter(l => l !== "").join(" ")}`;
}
function QSk(t, e, n, i) {
  const r = MGm(t);
  if (r === void 0) return;
  const s = r.statusHeadings.map(({
      index: u,
      text: d
    }) => ({
      index: u,
      rank: i.findIndex(h => h.id === Kot(d))
    })),
    o = i.indexOf(n),
    a = s.find(u => u.rank === o);
  if (a !== void 0) {
    let u = a.index + 1;
    for (; u < r.end && t[u]?.trim() === "";) u++;
    t.splice(UIn(t[u]) === void 0 ? a.index + 1 : u, 0, e);
    return;
  }
  const l = s.find(u => u.rank > o);
  if (l !== void 0) {
    t.splice(l.index, 0, `### ${n.label}`, e, "");
    return;
  }
  let c = r.end - 1;
  for (; c > r.heading && t[c]?.trim() === "";) c--;
  t.splice(c + 1, 0, "", `### ${n.label}`, e);
}
function ZSk(t, e) {
  const n = Yot(t);
  if (n.format !== "document") return t;
  const i = n.statuses.find(g => g.id === e.statusId),
    r = n.tasks.find(g => e.taskId === void 0 ? g.id === void 0 && g.line === e.line : g.id === e.taskId);
  if (i === void 0 || r === void 0 || r.status.id === i.id) return t;
  const s = RCi(t),
    o = r.line - 1,
    a = JGm(s, o),
    l = s.slice(o + 1, a),
    c = l.flatMap(g => UIn(g) ?? []),
    u = Math.min(...c);
  let d = Number.POSITIVE_INFINITY;
  const h = l.map((g, _) => {
      const b = UIn(g);
      if (b === void 0) return g;
      if (b > d) return `${" ".repeat(b - u)}${g.trimStart()}`;
      d = b;
      const y = n.tasks.find(S => S.line === o + _ + 2);
      return eqm(g, {
        checked: y?.checked ?? !1,
        taskId: y?.id,
        parentId: r.id
      });
    }),
    p = eqm(s[o] ?? "", {
      checked: i.complete,
      taskId: r.id,
      parentId: r.parentId
    }),
    f = [...s];
  return f.splice(JGm(s, XSk(s, o)), 0, ...h), f.splice(o, a - o), QSk(f, p, i, n.statuses), f.join(kXa(t));
}
var MXa,
  tqm = L({
    "project-document-edit.ts"() {
      "use strict";

      E(), PXa(), CXa(), Yes(), MXa = ["label", "icon", "color", "complete"];
    }
  });
function nqm(t, e) {
  const n = t.filter(r => e(r) !== void 0).sort((r, s) => (e(r) ?? 0) - (e(s) ?? 0));
  let i = 0;
  return t.map(r => e(r) === void 0 ? r : n[i++] ?? r);
}
function iqm(t) {
  let e = t.length;
  for (; e > 0 && t[e - 1]?.trim() === "";) e--;
  return t.slice(0, e);
}
function JSk(t, e) {
  const n = MGm(t);
  if (n === void 0 || n.statusHeadings.length === 0) return t;
  const i = t.slice(n.heading + 1, n.end),
    r = n.statusHeadings.map(c => c.index - n.heading - 1),
    s = i.slice(0, r[0]),
    o = n.statusHeadings.map((c, u) => ({
      id: Kot(c.text),
      lines: i.slice(r[u], r[u + 1])
    })),
    a = nqm(o, c => e.get(c.id)).map(c => iqm(c.lines)),
    l = i.slice(iqm(i).length);
  return [...t.slice(0, n.heading + 1), ...s, ...a.flatMap((c, u) => u === 0 ? c : ["", ...c]), ...l, ...t.slice(n.end)];
}
function ekk(t, e) {
  const n = Yot(t);
  if (n.format !== "document") return t;
  const i = n.statuses.map(c => c.id),
    r = i.indexOf(e.statusId),
    s = i.indexOf(e.toStatusId);
  if (r === -1 || s === -1 || r === s) return t;
  i.splice(s, 0, ...i.splice(r, 1));
  const o = new Map(i.map((c, u) => [c, u])),
    a = nqm(XGm(t), c => o.get(Kot(c.label?.replace(/\s+/g, " ") ?? ""))),
    l = RCi(QGm(t, a));
  return JSk(l, o).join(kXa(t));
}
var tkk = L({
  "project-document-status-order.ts"() {
    "use strict";

    E(), PXa(), tqm(), CXa();
  }
});
function DXa(t, e) {
  return t.length === e.length && t.every((n, i) => n === void 0 || n === e[i]);
}
function rqm(t, e, n) {
  return t.statusId === e.status.id && DXa(t.signals.pullRequests, n.pullRequests) && DXa(t.signals.agents, n.agents) && DXa(t.signals.children ?? [], n.children ?? []);
}
function nkk(t, e) {
  return {
    statusId: t.statusId,
    signals: {
      pullRequests: t.signals.pullRequests.map((n, i) => n ?? e.pullRequests[i]),
      agents: t.signals.agents.map((n, i) => n ?? e.agents[i]),
      children: t.signals.children
    }
  };
}
function sqm(t) {
  return t.pullRequests.length === 0 && t.agents.length === 0;
}
function ikk(t, e, n) {
  if (e.id === void 0 || !sqm(e)) return t;
  const i = fGm(n.tasks, e.id).map(r => r.status.id);
  return i.length === 0 ? t : {
    ...t,
    children: i
  };
}
function oqm(t, e) {
  if (t.id === void 0) return;
  const n = fGm(e.tasks, t.id).filter(i => i.status.id !== "canceled");
  return n.length === 0 ? void 0 : {
    done: n.filter(i => i.status.complete).length,
    total: n.length
  };
}
function aqm(t, e) {
  return t.id === "in-progress" ? -1 : t.id === "queued" ? e.statuses.length : e.statuses.findIndex(n => n.id === t.id);
}
function NXa(t, e) {
  return t.statuses.find(n => n.id === e);
}
function rkk(t, e, n = lqm, i = cqm) {
  const r = new Map();
  for (const f of t.tasks) f.parentId !== void 0 && r.set(f.parentId, [...(r.get(f.parentId) ?? []), f]);
  const s = new Map(),
    o = f => {
      const g = s.get(f);
      if (g !== void 0) return g;
      const _ = l(f);
      return s.set(f, _), _;
    },
    a = f => {
      const g = e(f),
        _ = f.id === void 0 ? void 0 : r.get(f.id);
      return _ === void 0 || !sqm(f) ? g : {
        ...g,
        children: _.map(b => o(b).status.id)
      };
    },
    l = f => {
      if (f.status.complete) return f;
      const g = a(f),
        _ = f.id === void 0 ? void 0 : n.get(f.id);
      if (_ !== void 0 && rqm(_, f, g)) return f;
      for (const b of i) {
        const y = b.propose(f, g, t);
        if (y === void 0 || y.id === f.status.id) continue;
        const S = LXa.get(f);
        if (S?.status === y && S.derivation?.ruleId === b.id) return S;
        const k = {
          ...f,
          status: y,
          derivation: {
            writtenStatus: f.status,
            ruleId: b.id
          }
        };
        return LXa.set(f, k), k;
      }
      return f;
    },
    c = new Set(t.tasks.map(f => f.id)),
    u = [],
    d = t.tasks.filter(f => f.parentId === void 0 || !c.has(f.parentId));
  for (let f = d.pop(); f !== void 0; f = d.pop()) {
    u.push(f);
    for (const g of (f.id === void 0 ? void 0 : r.get(f.id)) ?? []) d.push(g);
  }
  for (const f of u.reverse()) o(f);
  const h = t.tasks.map(o);
  return h.every((f, g) => f === t.tasks[g]) ? t : {
    ...t,
    tasks: h
  };
}
var lqm,
  cqm,
  LXa,
  skk = L({
    "project-document-derived-status.ts"() {
      "use strict";

      E(), Yes(), lqm = new Map(), cqm = [{
        id: "merged-prs-done",
        propose: (t, {
          pullRequests: e
        }, n) => {
          const i = e.includes("merged"),
            r = e.every(s => s === "merged" || s === "closed");
          return i && r ? n.statuses.find(s => s.complete) : void 0;
        }
      }, {
        id: "agent-running-in-progress",
        propose: (t, {
          agents: e
        }, n) => {
          const i = t.status.id === "queued" || t.status.id === "for-review",
            r = e.includes("running");
          return i && r ? NXa(n, "in-progress") : void 0;
        }
      }, {
        id: "agent-idle-open-pr-for-review",
        propose: (t, {
          agents: e,
          pullRequests: n
        }, i) => {
          const r = t.status.id === "in-progress",
            s = n.includes("open"),
            o = e.length > 0 && e.every(a => a === "idle");
          return r && s && o ? NXa(i, "for-review") : void 0;
        }
      }, {
        id: "children-rollup",
        propose: (t, {
          children: e = []
        }, n) => {
          const i = e.flatMap(s => NXa(n, s) ?? []),
            r = i.filter(s => !s.complete);
          if (i.length !== 0) return r.length === 0 ? n.statuses.find(s => s.complete) : r.reduce((s, o) => aqm(o, n) < aqm(s, n) ? o : s);
        }
      }], LXa = new WeakMap();
    }
  });
function okk(t, e, n) {
  const i = new Set(t.tasks.flatMap(a => a.pullRequests.map(({
      href: l
    }) => n(l)))),
    r = new Map();
  for (const a of t.tasks.filter(l => !l.status.complete)) {
    const l = a.agents.flatMap(({
      href: c
    }) => {
      const u = c === void 0 ? void 0 : uX(c)?.id;
      return u === void 0 ? [] : [u];
    });
    for (const c of new Set(l)) r.set(c, [...(r.get(c) ?? []), a]);
  }
  const s = new Map();
  for (const {
    agentId: a,
    url: l,
    number: c
  } of e) {
    const [u, ...d] = r.get(a) ?? [];
    u === void 0 || d.length > 0 || i.has(l) || (i.add(l), s.set(u, [...(s.get(u) ?? []), {
      number: c,
      href: l
    }]));
  }
  if (s.size === 0) return t;
  const o = t.tasks.map(a => {
    const l = s.get(a);
    return l === void 0 ? a : {
      ...a,
      pullRequests: [...a.pullRequests, ...l]
    };
  });
  return {
    ...t,
    tasks: o
  };
}
var akk = L({
  "project-document-worker-prs.ts"() {
    "use strict";

    E(), NYa();
  }
});
function lkk(t, e) {
  return `${t.label}: ${e.title}${e.id === void 0 ? "" : ` (${e.id})`}`;
}
var ckk = L({
  "project-task-status-message.ts"() {
    "use strict";

    E();
  }
});
function uqm(t) {
  gCe(t) ? t() : t.unsubscribe();
}
function ukk(t) {
  try {
    this._nextOverride(t);
  } catch (e) {
    this.destination.error(e);
  }
}
function dkk(t) {
  try {
    this._errorOverride(t);
  } catch (e) {
    this.destination.error(e);
  } finally {
    this.unsubscribe();
  }
}
function hkk() {
  try {
    this._completeOverride();
  } catch (t) {
    this.destination.error(t);
  } finally {
    this.unsubscribe();
  }
}
function pkk(t) {
  return new fqm(!t || gCe(t) ? {
    next: t ?? void 0
  } : t);
}
function OXa(t, e) {
  const {
    onStoppedNotification: n
  } = BXa;
  n && setTimeout(() => n(t, e));
}
function mkk(t) {
  return t && gCe(t.unsubscribe) && gCe(t.add);
}
function uPe({
  destination: t,
  ...e
}) {
  return new eTt(t, e);
}