var ni = Ba(dt);
async function ii(e, t) {
  return [...(await ja(e)), ...(await Ha(e, t))];
}
async function ja(e) {
  let t = process.platform === "darwin" ? ["-icl", "alias"] : ["-ic", "alias"];
  return be("zsh", t, /^(?<alias>[a-zA-Z0-9\._:-]+)=(?<quote>['"]?)(?<resolved>.+?)\k<quote>$/, e);
}
async function Ha(e, t) {
  let n = await ie('printf "%s\\n" ${(k)builtins}', e),
    i = s => s && !t?.has(s),
    o = n.split(`
`).filter(i),
    a = [];
  o.find(s => s === ".") && a.push({
    label: ".",
    detail: "Source a file in the current shell",
    kind: ve.TerminalCompletionItemKind.Method
  });
  for (let s of ni?.keys() ?? []) if (typeof s == "string") try {
    let r = Wa(s);
    a.push({
      label: {
        label: s,
        description: r?.description
      },
      detail: r?.args,
      documentation: new ve.MarkdownString(r?.documentation),
      kind: ve.TerminalCompletionItemKind.Method
    });
  } catch (r) {
    console.log(`Error getting info for ${r}`), a.push({
      label: s,
      kind: ve.TerminalCompletionItemKind.Method
    });
  }
  return a;
}
function Wa(e) {
  if (!dt) return;
  let t = ni?.get(e);
  return t?.shortDescription ? {
    description: t.shortDescription,
    args: t.args,
    documentation: t.description
  } : {
    description: t?.description,
    args: t?.args,
    documentation: t?.description
  };
}
function Ba(e) {
  if (!e) return;
  let t = new Map();
  for (let [n, i] of Object.entries(e)) t.set(n, i);
  return t;
}
var ai = new Map([["bash", [">", ">>", "<", "2>", "2>>", "&>", "&>>", "|", "|&", "&&", "||", "&", ";", "(", "{", "<<"]], ["zsh", [">", ">>", "<", "2>", "2>>", "&>", "&>>", "<>", "|", "|&", "&&", "||", "&", ";", "(", "{", "<<", "<<<", "<("]], ["pwsh", [">", ">>", "<", "2>", "2>>", "*>", "*>>", "|", "-and", "-or", "-not", "!", "&", "-eq", "-ne", "-gt", "-lt", "-ge", "-le", "-like", "-notlike", "-match", "-notmatch", "-contains", "-notcontains", "-in", "-notin"]]]),
  oi = ai.get("bash");
function si(e, t) {
  let n = e.commandLine.substring(0, e.cursorPosition).lastIndexOf(" ");
  if (n === -1) return 0;
  let i = e.commandLine.substring(0, n + 1).trim();
  return (t === void 0 ? oi : ai.get(t) ?? oi).some(a => i.endsWith(a)) ? 0 : 1;
}
var ri = D(require("vscode"));
function ke(e, t, n, i, o, a) {
  let r = t.endsWith(" ") ? "" : t.split(" ").at(-1) ?? "";
  return {
    label: n.label,
    detail: i ?? n.detail ?? "",
    documentation: o,
    replacementIndex: e - r.length,
    replacementLength: r.length,
    kind: a ?? n.kind ?? ri.TerminalCompletionItemKind.Method
  };
}
var Q = D(require("vscode"));
var M = e => class extends Error {
  constructor(t) {
    super(t), this.name = `Fig.${e}`;
  }
};
function li(e) {
  return Array.isArray(e) ? e : [e];
}
function ci(e, t) {
  for (let n of e) if (t.has(n)) return n;
}
var Va = M("TimeoutError");
async function di(e, t) {
  let n;
  return Promise.race([t, new Promise((i, o) => {
    n = setTimeout(() => {
      o(new Va("Function timed out"));
    }, e);
  })]).finally(() => {
    clearTimeout(n);
  });
}
var hi = e => new Promise(t => {
  setTimeout(t, e);
});
var $a = e => {
    let t = e.lastIndexOf("/") + 1;
    return [e.slice(0, t), e.slice(t)];
  },
  Xa = e => e.endsWith("/") ? e : `${e}/`,
  mi = (e, t) => {
    if (e === null) return "/";
    let [n] = $a(t);
    return n === "" ? Xa(e) : n.startsWith("~/") || n.startsWith("/") ? n : `${e}/${n}`;
  };
var Ka = [";", "&", "&;", "|", "|&", "&&", "||"],
  He = (e, t) => {
    let n = e.charAt(t);
    if (["&", ";", "|"].includes(n)) {
      let i = e.slice(t, t + 2);
      return Ka.includes(i) ? i : n;
    }
    return null;
  },
  Ya = e => {
    let {
      children: t,
      type: n,
      complete: i,
      text: o
    } = e;
    if (n === "concatenation") return t.reduce((d, m) => d + m.innerText, "");
    let s = {
        string: ['"', '"'],
        raw_string: ["'", "'"],
        ansi_c_string: ["$'", "'"]
      }[n] ?? ["", ""],
      r = s[0],
      l = i ? s[1] : "",
      c = "";
    for (let d = r.length; d < o.length - l.length; d += 1) {
      let m = o.charAt(d),
        g = m === "\\" && n === "word",
        f = m === "\\" && n === "string" && '$`"\\\n'.includes(o.charAt(d + 1));
      (g || f) && (d += 1), c += o.charAt(d);
    }
    return c;
  },
  E = (e, t) => {
    let n = {
        startIndex: 0,
        type: "word",
        endIndex: e.length,
        text: "",
        innerText: "",
        complete: !0,
        children: [],
        ...t
      },
      i = e.slice(n.startIndex, n.endIndex),
      o = Ya({
        ...n,
        text: i
      });
    return {
      ...n,
      text: i,
      innerText: o
    };
  },
  pt = (e, t, n) => E(e, {
    startIndex: t,
    text: n,
    endIndex: t + n.length
  }),
  pe = (e, t) => {
    let n = e.slice(t).search(/\S/);
    return n === -1 ? -1 : t + n;
  },
  Za = (e, t, n) => {
    let i = {
      startIndex: t,
      type: "simple_expansion"
    };
    if (e.length > t + 1 && "*@?-$0_".includes(e.charAt(t + 1))) return E(e, {
      ...i,
      type: "special_expansion",
      endIndex: t + 2
    });
    let o = ["	", " ", `
`, "$", "\\", ...n],
      a = t + 1;
    for (; a < e.length; a += 1) if (o.includes(e.charAt(a))) return a === t + 1 ? null : E(e, {
      ...i,
      endIndex: a
    });
    return E(e, {
      ...i,
      endIndex: a
    });
  };
function pi(e, t, n) {
  let i = e.charAt(t) === "`" ? t + 1 : t + 2,
    {
      statements: o,
      terminatorIndex: a
    } = ut(e, i, n),
    s = a !== -1;
  return E(e, {
    startIndex: t,
    type: "command_substitution",
    complete: s && o.length !== 0,
    endIndex: s ? a + 1 : e.length,
    children: o
  });
}
var Ja = De("string", '"', '"'),
  Qa = De("raw_string", "'", "'"),
  es = De("expansion", "${", "}"),
  ts = De("ansi_c_string", "$'", "'"),
  ns = De("arithmetic_expansion", "$((", "))");
function fi(e, t, n, i) {
  let o = [e.charAt(t), e.charAt(t + 1), e.charAt(t + 2)];
  switch (o[0]) {
    case "$":
      return o[1] === "(" ? o[2] === "(" ? ns(e, t) : pi(e, t, ")") : o[1] === "{" ? es(e, t) : !n && o[1] === "'" ? ts(e, t) : Za(e, t, i);
    case "`":
      return pi(e, t, "`");
    case "'":
      return n ? null : Qa(e, t);
    case '"':
      return n ? null : Ja(e, t);
    default:
      return null;
  }
}
function De(e, t, n) {
  let i = e === "expansion" || e === "string",
    o = e === "string";
  return (a, s) => {
    let r = [];
    for (let l = s + t.length; l < a.length; l += 1) {
      let c = i ? fi(a, l, o, [n]) : null;
      if (c !== null) r.push(c), l = c.endIndex - 1;else if (a.charAt(l) === "\\" && e !== "raw_string") l += 1;else if (a.slice(l, l + n.length) === n) return E(a, {
        startIndex: s,
        type: e,
        children: r,
        endIndex: l + n.length
      });
    }
    return E(a, {
      startIndex: s,
      type: e,
      children: r,
      complete: !1
    });
  };
}
function ut(e, t, n, i = !1) {
  let o = [],
    a = t;
  for (; a < e.length;) {
    let s = bi(e, a, i ? "" : n),
      r = pe(e, s.endIndex),
      l = r === -1;
    if (!i && !l && n === e.charAt(r)) return o.push(s), {
      statements: o,
      terminatorIndex: r
    };
    if (l) {
      o.push(s);
      break;
    }
    let c = !l && He(e, r);
    if (c) {
      a = r + c.length;
      let d = pe(e, a);
      if (o.push(s), d !== -1 && e.charAt(d) === n) return {
        statements: o,
        terminatorIndex: d
      };
    } else s = E(e, {
      ...s,
      complete: s.type === "assignment_list" ? s.complete : !1
    }), o.push(s), a = r;
  }
  return {
    statements: o,
    terminatorIndex: -1
  };
}
var gi = (e, t, n) => {
  let i = [],
    o = [],
    a = -1,
    s = d => {
      if (a !== -1) {
        let m = E(e, {
          startIndex: a,
          endIndex: d
        });
        o.push(m);
      }
      a = -1;
    },
    r = d => {
      s(d);
      let [m] = o;
      if (o.length > 1) {
        let g = o[o.length - 1];
        m = E(e, {
          startIndex: o[0].startIndex,
          type: "concatenation",
          endIndex: g.endIndex,
          complete: g.complete,
          children: o
        });
      }
      m && i.push(m), o = [];
    },
    l = ["&", "|", ";", `
`, "'", '"', "`"];
  n && l.push(n);
  let c = t;
  for (; c < e.length; c += 1) {
    let d = e.charAt(c);
    if (He(e, c) !== null || d === n) break;
    let g = fi(e, c, !1, l);
    g !== null ? (s(c), o.push(g), c = g.endIndex - 1) : [" ", "	"].includes(d) ? r(c) : (d === "\\" && (c += 1), a === -1 && (a = c));
  }
  return r(c), {
    children: i,
    endIndex: c
  };
};
function ui(e, t, n) {
  let i = Math.max(pe(e, t), t),
    {
      children: o,
      endIndex: a
    } = gi(e, i, n);
  return E(e, {
    startIndex: i,
    type: "command",
    complete: o.length > 0,
    endIndex: o.length > 0 ? a : e.length,
    children: o
  });
}
var is = (e, t) => {
    let n = e.indexOf("=", t),
      i = e.charAt(n - 1) === "+" ? "+=" : "=",
      o = i === "=" ? n : n - 1,
      a = e.slice(t, o).indexOf("["),
      s,
      r = E(e, {
        type: "variable_name",
        startIndex: t,
        endIndex: a !== -1 ? a : o
      });
    if (a !== -1) {
      let d = E(e, {
        type: "word",
        startIndex: a + 1,
        endIndex: o - 1
      });
      s = E(e, {
        type: "subscript",
        name: r,
        startIndex: t,
        endIndex: d.endIndex + 1,
        children: [d]
      });
    } else s = r;
    let {
      children: l,
      endIndex: c
    } = gi(e, n + 1, " ");
    return E(e, {
      name: s,
      startIndex: t,
      endIndex: c,
      type: "assignment",
      operator: i,
      children: l,
      complete: l[l.length - 1].complete
    });
  },
  os = (e, t) => {
    let n = [],
      i = t;
    for (; i < e.length;) {
      let o = pe(e, i);
      if (/^[\w[\]]+\+?=.*/.test(e.slice(o))) {
        let a = is(e, o);
        n.push(a), i = a.endIndex;
      } else return n;
    }
    return n;
  },
  as = (e, t, n) => {
    let i = os(e, t);
    if (i.length > 0) {
      let o = i[i.length - 1],
        a = He(e, pe(e, o.endIndex)),
        s;
      return !a && o.complete && o.endIndex !== e.length && (s = ui(e, o.endIndex, n)), E(e, {
        type: "assignment_list",
        startIndex: t,
        endIndex: s ? s.endIndex : o.endIndex,
        hasCommand: !!s,
        children: s ? [...i, s] : i
      });
    }
    return ui(e, t, n);
  },
  mt = (e, t, n, i) => E(e, {
    type: i,
    startIndex: t.startIndex,
    children: n.type === i ? [t, ...n.children] : [t, n],
    endIndex: n.endIndex,
    complete: t.complete && n.complete
  });
function bi(e, t, n) {
  let i = pe(e, t);
  i = i === -1 ? t : i;
  let o = null;
  if (["{", "("].includes(e.charAt(i))) {
    let l = e.charAt(i) === "{",
      c = l ? "}" : ")",
      {
        statements: d,
        terminatorIndex: m
      } = ut(e, i + 1, c, l),
      g = d.length > 0,
      f = m !== -1,
      u = m + 1;
    f || (u = g ? d[d.length - 1].endIndex : e.length), o = E(e, {
      startIndex: i,
      type: l ? "compound_statement" : "subshell",
      endIndex: u,
      complete: f && g,
      children: d
    });
  } else o = as(e, i, n);
  i = o.endIndex;
  let a = pe(e, i),
    s = a !== -1 && He(e, a);
  if (!s || s === ";" || s === "&" || s === "&;" || a !== -1 && n && e.charAt(a) === n) return o;
  let r = bi(e, a + s.length, n);
  if (s === "&&" || s === "||") return mt(e, o, r, "list");
  if (s === "|" || s === "|&") {
    if (r.type === "list") {
      let [l, ...c] = r.children,
        d = mt(e, o, l, "pipeline");
      return E(e, {
        type: "list",
        startIndex: d.startIndex,
        children: [d, ...c],
        endIndex: r.endIndex,
        complete: d.complete && r.complete
      });
    }
    return mt(e, o, r, "pipeline");
  }
  return o;
}
var ft = e => E(e, {
  startIndex: 0,
  type: "program",
  children: ut(e, 0, "").statements
});
var We = M("SubstituteAliasError"),
  yi = M("ConvertCommandError");
var wi = (e, t, n) => {
    if (e.startIndex <= t && t <= e.endIndex) {
      let i = e.children.map(o => wi(o, t, n)).find(Boolean);
      return i || (!n || e.type === n ? e : null);
    }
    return null;
  },
  ss = (e, t, n, i) => {
    let {
        tree: o,
        originalTree: a,
        tokens: s
      } = e,
      r = 0,
      l = s.findIndex(d => t < d.originalNode.startIndex),
      c = s[l];
    return l === 0 ? r = c.node.startIndex - c.originalNode.startIndex : l === -1 ? r = o.text.length - a.text.length : r = c.node.endIndex - c.originalNode.endIndex, {
      originalNode: i || pt(a.text, t, n),
      node: pt(n, t + r, n),
      text: n
    };
  },
  vi = e => {
    if (e.type !== "command") throw new yi("Cannot get tokens from non-command node");
    let t = {
        originalTree: e,
        tree: e,
        tokens: e.children.map(a => ({
          originalNode: a,
          node: a,
          text: a.innerText
        }))
      },
      {
        children: n,
        endIndex: i,
        text: o
      } = e;
    return +(n.length === 0 || n[n.length - 1].endIndex) < i && o.endsWith(" ") && t.tokens.push(ss(t, i, "")), t;
  },
  ki = (e, t) => ({
    ...e,
    startIndex: e.startIndex + t,
    endIndex: e.endIndex + t,
    children: e.children.map(n => ki(n, t))
  }),
  gt = (e, t, n) => {
    if (e.tokens.find(y => y === t) === void 0) throw new We("Token not in command");
    let {
        tree: i
      } = e,
      o = t.node.startIndex - i.startIndex,
      a = t.node.endIndex - i.endIndex,
      s = `${i.text.slice(0, o)}`,
      r = a ? `${i.text.slice(a)}` : "",
      l = `${s}${n}${r}`,
      c = ki(ft(l), i.startIndex);
    if (c.children.length !== 1) throw new We("Invalid alias");
    let d = vi(c.children[0]),
      [m, g] = [t.node.startIndex, t.node.startIndex + n.length],
      f = 0,
      u = !1,
      b = d.tokens.map((y, k) => {
        let w = m < y.node.endIndex && y.node.startIndex < g;
        f += w && u ? 1 : 0;
        let {
          originalNode: p
        } = e.tokens[k - f];
        return u = w, {
          ...y,
          originalNode: p
        };
      });
    if (d.tokens.length - e.tokens.length !== f) throw new We("Error substituting alias");
    return {
      originalTree: e.originalTree,
      tree: d.tree,
      tokens: b
    };
  },
  rs = (e, t, n) => {
    let i = e,
      o = new Set(),
      [a] = i.tokens;
    for (; i.tokens.length > 1 && a && n[a.text] && !o.has(a.text);) {
      let s = n[a.text].replace(/^'(.*)'$/g, "$1");
      try {
        i = gt(i, a, s);
      } catch {}
      o.add(a.text), [a] = i.tokens;
    }
    return i;
  },
  xi = (e, t, n) => {
    let i = n === void 0 ? e.length : n,
      o = ft(e),
      a = wi(o, i, "command");
    if (a === null) return null;
    let s = vi(a);
    return rs(s, i, t);
  },
  pc = ["program", "compound_statement", "subshell", "pipeline", "list", "command"];
var vc = M("MissingSpecError"),
  kc = M("WrongDiffVersionedSpecError"),
  xc = M("DisabledSpecError"),
  Tc = M("LoadLocalSpecError"),
  Sc = M("SpecCDNError"),
  Ti = M("ParsingHistoryError"),
  Si = M("ParseArgumentsError"),
  H = M("UpdateStateError");
function J(e) {
  return Array.isArray(e) ? e : [e];
}
var bt = e => {
  let t = {};
  if (!e) return t;
  for (let n = 0; n < e.length; n += 1) e[n].name.forEach(i => {
    t[i] = e[n];
  });
  return t;
};
function Ii(e, t) {
  return {
    ...t.option(e),
    name: J(e.name),
    args: e.args ? J(e.args).map(t.arg) : []
  };
}
function ue(e, t) {
  let {
    subcommands: n,
    options: i,
    args: o
  } = e;
  return {
    ...t.subcommand(e),
    name: J(e.name),
    subcommands: bt(n?.map(a => ue(a, t))),
    options: bt(i?.filter(a => !a.isPersistent)?.map(a => Ii(a, t))),
    persistentOptions: bt(i?.filter(a => a.isPersistent)?.map(a => Ii(a, t))),
    args: o ? J(o).map(t.arg) : []
  };
}
function yt(e, t) {
  return typeof e == "string" ? [{
    name: e,
    type: "global"
  }] : typeof e == "function" ? (...n) => e(...n).then(i => Array.isArray(i) ? i : "type" in i ? [i] : ue(i, t)) : ue(e, t);
}
function wt(e) {
  return e;
}
function vt(e) {
  let {
      template: t,
      ...n
    } = e,
    i = t ? [{
      template: t
    }] : J(e.generators ?? []);
  return {
    ...n,
    loadSpec: e.loadSpec ? yt(e.loadSpec, {
      option: wt,
      subcommand: kt,
      arg: vt
    }) : void 0,
    generators: i.map(o => {
      let {
        trigger: a,
        getQueryTerm: s
      } = o;
      if (o.template) {
        let r = J(o.template);
        (r.includes("folders") || r.includes("filepaths")) && (a = a ?? "/", s = s ?? "/");
      }
      return {
        ...o,
        trigger: a,
        getQueryTerm: s
      };
    })
  };
}
function kt(e) {
  return {
    ...e,
    loadSpec: e.loadSpec ? yt(e.loadSpec, {
      subcommand: kt,
      option: wt,
      arg: vt
    }) : void 0
  };
}
var xt = {
  subcommand: kt,
  option: wt,
  arg: vt
};
var Ai = require("child_process");
var Ce = e => {
  let t = [];
  for (let n of e ?? []) {
    let i = new Set();
    for (let o = 0; o < n.generators.length; o += 1) {
      let a = n.generators[o],
        s = li(a.template ?? []),
        r;
      s.includes("filepaths") && s.includes("folders") ? r = {
        template: ["filepaths", "folders"]
      } : s.includes("filepaths") ? r = {
        template: "filepaths"
      } : s.includes("folders") && (r = {
        template: "folders"
      }), r && typeof a != "string" && a.filterTemplateSuggestions && (r.filterTemplateSuggestions = a.filterTemplateSuggestions), i.add(r ?? a);
    }
    t.push({
      ...n,
      generators: [...i]
    });
  }
  return {
    args: t.length > 0 ? t : null,
    index: 0
  };
};
var ds = (e, t) => e.name.some(n => t.name.includes(n)),
  hs = (e, t) => t.reduce((n, i) => ds(e, i) ? n + 1 : n, 0),
  Ei = e => {
    let {
      args: t,
      index: n,
      variadicCount: i
    } = e;
    return t && t[n] && t[n].isVariadic ? {
      args: t,
      index: n,
      variadicCount: (i || 0) + 1
    } : t && t[n] && n < t.length - 1 ? {
      args: t,
      index: n + 1
    } : {
      args: null,
      index: 0
    };
  },
  $ = e => e.args && e.args[e.index] || null,
  Be = e => !!e && (e.isVariadic || !e.isOptional),
  Et = e => Be($(e.optionArgState)) || !$(e.subcommandArgState),
  Oi = e => Et(e) ? e.optionArgState : e.subcommandArgState,
  Pi = e => {
    let {
      subcommandArgState: t,
      optionArgState: n,
      isEndOfOptions: i,
      haveEnteredSubcommandArgs: o,
      completionObj: a
    } = e;
    if (o && a.parserDirectives?.optionsMustPrecedeArguments === !0 || i) return !1;
    let s = $(t),
      r = $(n);
    return Be($(n)) ? !!(r?.isVariadic && n.variadicCount && r.optionsCanBreakVariadicArg !== !1) : !(s && t.variadicCount && s?.optionsCanBreakVariadicArg === !1);
  },
  Di = (e, t) => {
    let n = e.options[t] || e.persistentOptions[t];
    if (!n) throw new H(`Option not found: ${t}`);
    return n;
  },
  ms = (e, t) => {
    let n = e.subcommands[t];
    if (!n) throw new H("Subcommand not found");
    return n;
  },
  ps = (e, t, n = !1) => {
    let {
      completionObj: i,
      haveEnteredSubcommandArgs: o
    } = e;
    if (!i.subcommands) throw new H("No subcommands");
    if (o) throw new H("Already entered subcommand args");
    let a = ms(e.completionObj, t),
      s = [...e.annotations, {
        text: t,
        type: "subcommand"
      }];
    return n ? {
      ...e,
      annotations: s
    } : (!a.parserDirectives && i.parserDirectives && (a.parserDirectives = i.parserDirectives), Object.assign(a.persistentOptions, i.persistentOptions), {
      ...e,
      annotations: s,
      completionObj: a,
      passedOptions: [],
      optionArgState: Ce(),
      subcommandArgState: Ce(a.args)
    });
  },
  Tt = (e, t, n = !1) => {
    let i = Di(e.completionObj, t),
      {
        isRepeatable: o
      } = i;
    if (o === !1 && (o = 1), o !== !0 && o !== void 0) {
      let s = hs(i, e.passedOptions);
      if (s >= o) throw new H(`Cannot pass option again, already passed ${s} times, and can only be passed ${o} times`);
    }
    let a = [...e.annotations, {
      text: t,
      type: "option"
    }];
    return n ? {
      ...e,
      annotations: a
    } : {
      ...e,
      annotations: a,
      passedOptions: [...e.passedOptions, i],
      optionArgState: Ce(i.args)
    };
  },
  It = (e, t, n = !1) => {
    if (!$(e.optionArgState)) throw new H("Cannot consume option arg.");
    let i = [...e.annotations, {
      text: t,
      type: "option_arg"
    }];
    return n ? {
      ...e,
      annotations: i
    } : {
      ...e,
      annotations: i,
      optionArgState: Ei(e.optionArgState)
    };
  },
  us = (e, t, n = !1) => {
    if (!$(e.subcommandArgState)) throw new H("Cannot consume subcommand arg.");
    let i = [...e.annotations, {
      text: t,
      type: "subcommand_arg"
    }];
    return n ? {
      ...e,
      annotations: i
    } : {
      ...e,
      annotations: i,
      subcommandArgState: Ei(e.subcommandArgState),
      haveEnteredSubcommandArgs: !0
    };
  },
  fs = (e, t, n = !1) => {
    if (n && ["-", "--"].includes(t)) throw new H("Final token, not consuming as option");
    if (t === "--") return {
      ...e,
      isEndOfOptions: !0,
      annotations: [...e.annotations, {
        text: t,
        type: "option"
      }],
      optionArgState: {
        args: null,
        index: 0
      }
    };
    let {
      parserDirectives: i
    } = e.completionObj;
    if (i?.flagsArePosixNoncompliant || t.startsWith("--") || !t.startsWith("-")) {
      let c = new Set(i?.optionArgSeparators || "="),
        d = ci(t, c);
      if (d) {
        let f = d[0],
          [u, ...b] = t.split(f),
          y = b.join(f),
          k = Tt(e, u);
        if ((k.optionArgState.args?.length ?? 0) > 1) throw new H("Cannot pass argument with separator: option takes multiple args");
        return {
          ...It(k, y, n),
          annotations: [...e.annotations, {
            type: "composite",
            text: t,
            subtokens: [{
              type: "option",
              text: `${u}${f}`,
              tokenName: u
            }, {
              type: "option_arg",
              text: y
            }]
          }]
        };
      }
      let m = Tt(e, t, n),
        g = Di(e.completionObj, t);
      return g.requiresEquals || g.requiresSeparator ? {
        ...m,
        optionArgState: {
          args: null,
          index: 0
        }
      } : m;
    }
    let a = e,
      s = "",
      r = [],
      {
        passedOptions: l
      } = e;
    for (let c = 1; c < t.length; c += 1) {
      let [d, m] = [`-${t[c]}`, t.slice(c + 1)];
      l = a.passedOptions;
      try {
        a = Tt(a, d);
      } catch (g) {
        if (c > 1) {
          s = t.slice(c);
          break;
        }
        throw g;
      }
      if (r.push({
        type: "option",
        text: c === 1 ? d : t[c],
        tokenName: d
      }), Be($(a.optionArgState))) {
        s = m;
        break;
      }
    }
    if (s) {
      if ((a.optionArgState.args?.length ?? 0) > 1) throw new H("Cannot chain option argument: option takes multiple args");
      a = It(a, s, n), l = a.passedOptions, r.push({
        type: "option_arg",
        text: s
      });
    }
    return {
      ...a,
      annotations: [...e.annotations, {
        type: "composite",
        text: t,
        subtokens: r
      }],
      passedOptions: n ? l : a.passedOptions
    };
  },
  Ci = e => !Be($(e.optionArgState)) && !e.haveEnteredSubcommandArgs;
function Ri(e, t, n = !1) {
  if (Ci(e)) try {
    return ps(e, t, n);
  } catch {}
  if (Pi(e)) try {
    return fs(e, t, n);
  } catch {}
  if (Et(e)) try {
    return It(e, t, n);
  } catch {}
  return us(e, t, n);
}
var Ot = (e, t, n) => ({
    completionObj: e,
    passedOptions: [],
    annotations: t && n ? [{
      text: t,
      type: "subcommand",
      spec: e,
      specLocation: n
    }] : [],
    commandIndex: 0,
    optionArgState: Ce(),
    subcommandArgState: Ce(e.args),
    haveEnteredSubcommandArgs: !1,
    isEndOfOptions: !1
  }),
  gs = async () => {
    throw new Ti("Cannot run shell command while parsing history");
  };
function bs(e = !1, t) {
  return e ? gs : t.executeCommand;
}
var At = e => {
    let {
        completionObj: t,
        passedOptions: n,
        commandIndex: i,
        annotations: o
      } = e,
      a = o[o.length - 1],
      s = Oi(e),
      r = a?.text ?? "",
      l = e.isEndOfOptions;
    if (a?.type === "composite") {
      s = e.optionArgState;
      let m = a.subtokens[a.subtokens.length - 1];
      m.type === "option_arg" && (r = m.text, l = !0);
    }
    let c = $(s),
      d = 4;
    return l || (Ci(e) && (d |= 1), Pi(e) && (d |= 2)), {
      completionObj: t,
      passedOptions: n,
      commandIndex: i,
      annotations: o,
      currentArg: c,
      searchTerm: r,
      suggestionFlags: d
    };
  },
  Yc = At(Ot({
    name: [""],
    subcommands: {},
    options: {},
    persistentOptions: {},
    parserDirectives: {},
    args: []
  })),
  ys = async (e, t, n, i, o, a = 0) => {
    let s = bs(o, i),
      r = e,
      l = r.tokens.slice(a),
      c = {
        type: "global",
        name: "fake"
      };
    if (!n || !c) throw new H("Failed loading spec");
    let d = Ot(ue(n, xt), l[0].text, c),
      m = new Set(),
      g;
    for (let f = 1; f < l.length && f !== l.length - 1; f += 1) {
      let u = l[f].text,
        b = $(Oi(d)),
        y = Et(d) ? "option_arg" : "subcommand_arg",
        k = d;
      d = Ri(d, u), console.debug("Parser state update", {
        state: d
      });
      let {
          annotations: w
        } = d,
        p = w[w.length - 1];
      if ((p.type === "composite" ? p.subtokens[p.subtokens.length - 1].type : p.type) === y && b?.parserDirectives?.alias && !m.has(u)) {
        let {
          alias: I
        } = b.parserDirectives;
        try {
          let x = typeof I == "string" ? I : await I(u, s);
          try {
            r = gt(e, l[f], x), m.add(u), l = r.tokens.slice(a), d = k, f -= 1;
            continue;
          } catch (T) {
            throw console.error("Error substituting alias:", T), T;
          }
        } catch (x) {
          if (m.size === 0) throw x;
          g = x;
        }
      }
      if (g) throw g;
      m.clear();
    }
    return d;
  },
  ws = {
    name: ["firstTokenSpec"],
    subcommands: {},
    options: {},
    persistentOptions: {},
    loadSpec: void 0,
    args: [{
      name: "command",
      generators: [{
        custom: async (e, t, n) => {
          let i = [];
          n?.currentProcess.includes("fish") ? i = (await St({
            command: 'complete -C ""',
            executable: n.currentProcess
          })).split(`
`).map(s => {
            let r = s.indexOf("	"),
              l = s.slice(0, r + 1),
              c = s.slice(r + 1);
            return {
              name: l,
              description: c,
              type: "subcommand"
            };
          }) : n?.currentProcess.includes("bash") ? i = (await St({
            command: "compgen -c",
            executable: n.currentProcess
          })).split(`
`).map(s => ({
            name: s,
            type: "subcommand"
          })) : n?.currentProcess.includes("zsh") && (i = (await St({
            command: "for key in ${(k)commands}; do echo $key; done && alias +r",
            executable: n.currentProcess
          })).split(`
`).map(s => ({
            name: s,
            type: "subcommand"
          })));
          let o = new Set();
          return i.filter(a => o.has(a.name) ? !1 : (o.add(a.name), !0));
        },
        cache: {
          strategy: "stale-while-revalidate",
          ttl: 10 * 1e3
        }
      }]
    }],
    parserDirectives: {}
  },
  St = async ({
    command: e,
    executable: t
  }) => new Promise((n, i) => {
    (0, Ai.exec)(`${t} -c "${e}"`, (o, a, s) => {
      o ? i(s) : n(a);
    });
  }),
  Ni = async (e, t, n, i, o = !1) => {
    let a = e?.tokens ?? [];
    if (!e || a.length === 0) throw new Si("Invalid token array");
    if (a.length === 1) {
      let c = ws,
        d = {
          name: "firstTokenSpec",
          type: "global"
        };
      return a[0].text.includes("/") && (a[0].text === "bin/console" ? d = {
        name: "php/bin-console",
        type: "global"
      } : d = {
        name: "dotslash",
        type: "global"
      }), At(Ot(c, a[0].text, d));
    }
    let s = await ys(e, t, n, i, o, 0),
      r = a[a.length - 1].text;
    try {
      s = Ri(s, r, !0);
    } catch {
      s = {
        ...s,
        annotations: [...s.annotations, {
          type: "none",
          text: r
        }]
      };
    }
    return At(s);
  };
var Ve = class {
    constructor() {
      this.lastFetch = 0;
      this.promise = void 0;
      this.value = void 0;
      this.isInitialized = !1;
    }
    get isFetching() {
      return !!this.promise;
    }
    async fetchSync(t) {
      return this.lastFetch = Date.now(), this.promise = t(), this.value = await this.promise, this.isInitialized || (this.isInitialized = !0), this.promise = void 0, this.value;
    }
    async fetchAsync(t) {
      return this.isFetching ? (await this.promise, this.value) : this.fetchSync(t);
    }
    async maxAgeCache(t, n) {
      return Date.now() > n + this.lastFetch ? this.fetchAsync(t) : this.value;
    }
    async swrCache(t, n = 0) {
      return !this.isFetching && Date.now() > this.lastFetch + n ? this.fetchAsync(t) : this.value;
    }
    async entry(t, n) {
      if (!this.isInitialized) return this.fetchAsync(t);
      switch (n.strategy || "stale-while-revalidate") {
        case "max-age":
          return this.maxAgeCache(t, n.ttl);
        case "stale-while-revalidate":
          return this.swrCache(t, n.ttl);
        default:
          return this.fetchAsync(t);
      }
    }
  },
  $e = class {
    constructor() {
      this.cache = new Map();
    }
    async entry(t, n, i) {
      return this.cache.has(t) || this.cache.set(t, new Ve()), this.cache.get(t).entry(n, i);
    }
    currentValue(t, n) {
      return this.cache.has(t) || this.cache.set(t, new Ve()), this.cache.get(t).value;
    }
    clear() {
      this.cache.clear();
    }
  };
var Xe = e => !!e.currentWorkingDirectory,
  vs = new $e();
async function Ke(e, t, n, i) {
  let {
    cache: a
  } = e;
  if (!a) return n();
  let {
      tokenArray: s,
      currentWorkingDirectory: r,
      searchTerm: l
    } = t,
    c = e.template ? mi(r, l) : r,
    d = [a.cacheByDirectory ? c : void 0, i || s.join(" ")].toString();
  return vs.entry(d, n, a);
}
async function Li(e, t, n = 5e3, i) {
  let {
    script: o,
    postProcess: a,
    splitOn: s
  } = e;
  if (!o) return [];
  if (!Xe(t)) return console.info("Don't have context for custom generator"), [];
  try {
    let {
        isDangerous: r,
        tokenArray: l,
        currentWorkingDirectory: c,
        environmentVariables: d
      } = t,
      m = o && typeof o == "function" ? o(l) : o;
    if (!m) return [];
    let g;
    Array.isArray(m) ? g = {
      command: m[0],
      args: m.slice(1),
      cwd: c,
      env: d
    } : g = {
      cwd: c,
      ...m
    };
    let f = Math.max(n, e.scriptTimeout ?? 0, g.timeout ?? 0),
      {
        stdout: u
      } = await Ke(e, t, () => i.executeCommandTimeout(g, f), e.cache?.cacheKey ?? JSON.stringify(g)),
      b = [];
    return s ? b = u.trim() === "" ? [] : u.trim().split(s) : a && (b = a(u, l), b = b?.filter(y => y && (typeof y == "string" || !!y.name))), b?.map(y => typeof y == "string" ? {
      type: "arg",
      name: y,
      insertValue: y,
      isDangerous: r
    } : {
      ...y,
      type: y?.type || "arg"
    });
  } catch (r) {
    return console.error("we had an error with the script generator", r), [];
  }
}
async function _i(e, t, n) {
  if (!e.custom) return [];
  if (!Xe(t)) return console.info("Don't have context for custom generator"), [];
  let {
    tokenArray: i,
    currentWorkingDirectory: o,
    currentProcess: a,
    isDangerous: s,
    searchTerm: r,
    environmentVariables: l
  } = t;
  try {
    return (await Ke(e, t, () => e.custom(i, n.executeCommand, {
      currentWorkingDirectory: o,
      currentProcess: a,
      sshPrefix: "",
      searchTerm: r,
      environmentVariables: l,
      isDangerous: s
    }), e.cache?.cacheKey))?.map(d => ({
      ...d,
      type: d?.type || "arg"
    }));
  } catch (c) {
    return console.error("we had an error with the custom function generator", c), [];
  }
}
var ks = ({
    figState: e
  }) => ({
    currentWorkingDirectory: e.cwd || "",
    currentProcess: e.processUserIsIn || "",
    environmentVariables: e.environmentVariables,
    sshPrefix: ""
  }),
  xs = e => {
    let {
        command: t,
        parserResult: n
      } = e,
      {
        currentArg: i,
        searchTerm: o,
        annotations: a,
        commandIndex: s
      } = n,
      r = t?.tokens ?? [];
    return {
      ...ks(e),
      annotations: a.slice(s),
      tokenArray: r.slice(s).map(l => l.text),
      isDangerous: !!i?.isDangerous,
      searchTerm: o
    };
  },
  Mi = (e, t) => {
    let n = (o, a) => {
      let {
          generator: s,
          context: r
        } = o,
        l;
      return s.template ? l = Promise.resolve(void 0) : s.script ? l = Li(s, r, void 0, a) : l = _i(s, r, a), {
        ...o,
        loading: !0,
        request: l
      };
    };
    return {
      triggerGenerators: (o, a) => {
        let {
            parserResult: {
              currentArg: s,
              searchTerm: r
            }
          } = e,
          {
            currentArg: l,
            searchTerm: c
          } = o,
          d = l?.generators ?? [],
          m = xs({
            ...e,
            parserResult: o
          });
        return d.map((g, f) => {
          let {
              trigger: u
            } = g,
            b = e.generatorStates[f],
            y = !1;
          if (!b || l !== s) y = !0;else if (u === void 0) y = !!l?.debounce;else {
            let O;
            if (typeof u == "string") O = (I, x) => I.lastIndexOf(u) !== x.lastIndexOf(u);else if (typeof u == "function") O = u;else switch (u.on) {
              case "threshold":
                {
                  O = (I, x) => I.length > u.length && !(x.length > u.length);
                  break;
                }
              case "match":
                {
                  let I = typeof u.string == "string" ? [u.string] : u.string;
                  O = (x, T) => I.findIndex(F => F === x) !== I.findIndex(F => F === T);
                  break;
                }
              case "change":
              default:
                {
                  O = (I, x) => I !== x;
                  break;
                }
            }
            try {
              y = O(c, r);
            } catch {
              y = !0;
            }
          }
          if (!y) return b;
          let k = b?.result || [],
            w = {
              generator: g,
              context: m,
              result: k,
              loading: !0
            },
            p = () => n(w, a);
          return l?.debounce ? (hi(typeof l.debounce == "number" && l.debounce > 0 ? l.debounce : 200), w) : p();
        });
      }
    };
  };
function Pt(e) {
  return e.replace(/\.[a-zA-Z0-9!#\$%&'\(\)\-@\^_`{}~\+,;=\[\]]+$/, "");
}