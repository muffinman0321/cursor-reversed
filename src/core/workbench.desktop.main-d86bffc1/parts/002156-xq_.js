function xq_() {
  const e = {
    type: "object",
    required: ["to"],
    properties: {
      to: {
        type: "string",
        enum: ["left", "right"]
      },
      by: {
        type: "string",
        enum: ["tab", "group"]
      },
      value: {
        type: "number"
      }
    }
  };
  rs.registerCommandAndKeybindingRule({
    id: Fye,
    weight: 200,
    when: mn.editorTextFocus,
    primary: 0,
    handler: (s, o) => t(!0, o, s),
    metadata: {
      description: k(3651, null),
      args: [{
        name: k(3652, null),
        description: k(3653, null),
        constraint: L4o,
        schema: e
      }]
    }
  }), rs.registerCommandAndKeybindingRule({
    id: A2e,
    weight: 200,
    when: mn.editorTextFocus,
    primary: 0,
    handler: (s, o) => t(!1, o, s),
    metadata: {
      description: k(3654, null),
      args: [{
        name: k(3655, null),
        description: k(3656, null),
        constraint: L4o,
        schema: e
      }]
    }
  });
  function t(s, o = Object.create(null), a) {
    o.to = o.to || "right", o.by = o.by || "tab", o.value = typeof o.value == "number" ? o.value : 1;
    const c = a.get(ys).activeGroup,
      l = c.selectedEditors;
    if (l.length > 0) switch (o.by) {
      case "tab":
        if (s) return n(o, c, l);
        break;
      case "group":
        return r(s, o, c, l, a);
    }
  }
  function n(s, o, a) {
    const c = s.to;
    c === "first" || c === "right" ? a = [...a].reverse() : c === "position" && (s.value ?? 1) < o.getIndexOfEditor(a[0]) && (a = [...a].reverse());
    for (const l of a) i(s, o, l);
  }
  function i(s, o, a) {
    let c = o.getIndexOfEditor(a);
    switch (s.to) {
      case "first":
        c = 0;
        break;
      case "last":
        c = o.count - 1;
        break;
      case "left":
        c = c - (s.value ?? 1);
        break;
      case "right":
        c = c + (s.value ?? 1);
        break;
      case "center":
        c = Math.round(o.count / 2) - 1;
        break;
      case "position":
        c = (s.value ?? 1) - 1;
        break;
    }
    c = c < 0 ? 0 : c >= o.count ? o.count - 1 : c, o.moveEditor(a, o, {
      index: c
    });
  }
  function r(s, o, a, c, l) {
    const u = l.get(ys),
      h = l.get(qt),
      p = u.getPart(a);
    let g;
    switch (o.to) {
      case "left":
        g = u.findGroup({
          direction: 2
        }, a), g || (g = u.addGroup(a, 2));
        break;
      case "right":
        g = u.findGroup({
          direction: 3
        }, a), g || (g = u.addGroup(a, 3));
        break;
      case "up":
        g = u.findGroup({
          direction: 0
        }, a), g || (g = u.addGroup(a, 0));
        break;
      case "down":
        g = u.findGroup({
          direction: 1
        }, a), g || (g = u.addGroup(a, 1));
        break;
      case "first":
        g = p.findGroup({
          location: 0
        }, a);
        break;
      case "last":
        g = p.findGroup({
          location: 1
        }, a);
        break;
      case "previous":
        g = p.findGroup({
          location: 3
        }, a);
        break;
      case "next":
        g = p.findGroup({
          location: 2
        }, a), g || (g = p.addGroup(a, cDe(h)));
        break;
      case "center":
        g = u.getGroups(2)[u.count / 2 - 1];
        break;
      case "position":
        g = u.getGroups(2)[(o.value ?? 1) - 1];
        break;
    }
    if (g) {
      const f = clr(a, c);
      s ? a.moveEditors(f, g) : a.id !== g.id && a.copyEditors(f, g), g.focus();
    }
  }
}
function Aq_() {
  function e(t, n) {
    if (!n || typeof n != "object") return;
    t.get(ys).applyLayout(n);
  }
  xi.registerCommand(R2e, (t, n) => {
    e(t, n);
  }), xi.registerCommand({
    id: "vscode.setEditorLayout",
    handler: (t, n) => e(t, n),
    metadata: {
      description: `Set the editor layout. Editor layout is represented as a tree of groups in which the first group is the root group of the layout.
					The orientation of the first group is 0 (horizontal) by default unless specified otherwise. The other orientations are 1 (vertical).
					The orientation of subsequent groups is the opposite of the orientation of the group that contains it.
					Here are some examples: A layout representing 1 row and 2 columns: { orientation: 0, groups: [{}, {}] }.
					A layout representing 3 rows and 1 column: { orientation: 1, groups: [{}, {}, {}] }.
					A layout representing 3 rows and 1 column in which the second row has 2 columns: { orientation: 1, groups: [{}, { groups: [{}, {}] }, {}] }
					`,
      args: [{
        name: "args",
        schema: {
          type: "object",
          required: ["groups"],
          properties: {
            orientation: {
              type: "number",
              default: 0,
              description: "The orientation of the root group in the layout. 0 for horizontal, 1 for vertical.",
              enum: [0, 1],
              enumDescriptions: [k(3657, null), k(3658, null)]
            },
            groups: {
              $ref: "#/definitions/editorGroupsSchema",
              default: [{}, {}]
            }
          }
        }
      }]
    }
  }), xi.registerCommand({
    id: "vscode.getEditorLayout",
    handler: t => t.get(ys).getLayout(),
    metadata: {
      description: "Get Editor Layout",
      args: [],
      returns: "An editor layout object, in the same format as vscode.setEditorLayout"
    }
  });
}
function Rq_() {
  function e(t, n, i) {
    return t ? [{
      ...t.editorOptions,
      ...(n ?? Object.create(null))
    }, t.sideBySide ? cb : i] : [n, i];
  }
  xi.registerCommand({
    id: "vscode.open",
    handler: (t, n) => {
      t.get(Wn).executeCommand(Bye, n);
    },
    metadata: {
      description: "Opens the provided resource in the editor.",
      args: [{
        name: "Uri"
      }]
    }
  }), xi.registerCommand(Bye, async function (t, n, i, r, s) {
    const o = t.get(hn),
      a = t.get(ys),
      c = t.get(zs),
      l = t.get(ql),
      u = t.get(qt),
      h = t.get(Qrt),
      p = typeof n == "string" ? n : Ae.from(n, !0),
      [g, f] = i ?? [];
    if (f || typeof g == "number" || FP(p, ft.untitled)) {
      const [v, b] = e(s, f, g),
        y = Ae.isUri(p) ? p : Ae.parse(p);
      let w;
      h.isUntitledWithAssociatedResource(y) ? w = {
        resource: y.with({
          scheme: l.defaultUriScheme
        }),
        forceUntitled: !0,
        options: v,
        label: r
      } : w = {
        resource: y,
        options: v,
        label: r
      }, await o.openEditor(w, eHe(a, u, b));
    } else {
      if (FP(p, ft.command)) return;
      await c.open(p, {
        openToSide: s?.sideBySide,
        editorOptions: s?.editorOptions
      });
    }
  }), xi.registerCommand({
    id: "vscode.diff",
    handler: (t, n, i, r) => {
      t.get(Wn).executeCommand(QEe, n, i, r);
    },
    metadata: {
      description: "Opens the provided resources in the diff editor to compare their contents.",
      args: [{
        name: "left",
        description: "Left-hand side resource of the diff editor"
      }, {
        name: "right",
        description: "Right-hand side resource of the diff editor"
      }, {
        name: "title",
        description: "Human readable title for the diff editor"
      }]
    }
  }), xi.registerCommand(QEe, async function (t, n, i, r, s, o) {
    const a = t.get(hn),
      c = t.get(ys),
      l = t.get(qt),
      [u, h] = s ?? [],
      [p, g] = e(o, h, u);
    let f, v;
    typeof r == "string" ? f = r : r && (f = r.label, v = r.description), await a.openEditor({
      original: {
        resource: Ae.from(n, !0)
      },
      modified: {
        resource: Ae.from(i, !0)
      },
      label: f,
      description: v,
      options: p
    }, eHe(c, l, g));
  }), xi.registerCommand(hsp, async (t, n, i, r) => {
    const s = t.get(hn),
      o = t.get(ys),
      a = t.get(qt),
      [c, l] = r ?? [];
    await s.openEditor({
      resource: Ae.from(n, !0),
      options: {
        pinned: !0,
        ...l,
        override: i
      }
    }, eHe(o, a, c));
  }), xi.registerCommand({
    id: "vscode.changes",
    handler: (t, n, i) => {
      t.get(Wn).executeCommand("_workbench.changes", n, i);
    },
    metadata: {
      description: "Opens a list of resources in the changes editor to compare their contents.",
      args: [{
        name: "title",
        description: "Human readable title for the diff editor"
      }, {
        name: "resources",
        description: "List of resources to open in the changes editor"
      }]
    }
  }), xi.registerCommand("_workbench.changes", async (t, n, i) => {
    const r = t.get(hn),
      s = [];
    for (const [o, a, c] of i) s.push({
      resource: Ae.revive(o),
      original: {
        resource: Ae.revive(a)
      },
      modified: {
        resource: Ae.revive(c)
      }
    });
    await r.openEditor({
      resources: s,
      label: n
    });
  }), xi.registerCommand("_workbench.openMultiDiffEditor", async (t, n) => {
    await t.get(hn).openEditor({
      multiDiffSource: n.multiDiffSourceUri ? Ae.revive(n.multiDiffSourceUri) : void 0,
      resources: n.resources?.map(r => ({
        original: {
          resource: Ae.revive(r.originalUri)
        },
        modified: {
          resource: Ae.revive(r.modifiedUri)
        }
      })),
      label: n.title
    });
  });
}
function Mq_() {
  const e = (n, i) => {
    const r = n.get(hn),
      s = n.get(ys),
      c = n.get(Tn).getContextKeyValue(tNe) === !0 ? s.activeGroup : r.activeEditorPane?.group;
    if (c) {
      const l = c.getEditorByIndex(i);
      l && r.openEditor(l, void 0, c);
    }
  };
  xi.registerCommand({
    id: A4o,
    handler: e
  });
  for (let n = 0; n < 9; n++) {
    const i = n,
      r = n + 1;
    rs.registerCommandAndKeybindingRule({
      id: A4o + r,
      weight: 200,
      when: void 0,
      primary: Me.Alt | t(r),
      mac: {
        primary: Me.WinCtrl | t(r)
      },
      handler: s => e(s, i)
    });
  }
  function t(n) {
    switch (n) {
      case 0:
        return ve.Digit0;
      case 1:
        return ve.Digit1;
      case 2:
        return ve.Digit2;
      case 3:
        return ve.Digit3;
      case 4:
        return ve.Digit4;
      case 5:
        return ve.Digit5;
      case 6:
        return ve.Digit6;
      case 7:
        return ve.Digit7;
      case 8:
        return ve.Digit8;
      case 9:
        return ve.Digit9;
    }
    throw new Error("invalid index");
  }
}
function Dq_() {
  for (let n = 1; n < 8; n++) rs.registerCommandAndKeybindingRule({
    id: e(n),
    weight: 200,
    when: void 0,
    primary: Me.CtrlCmd | t(n),
    handler: i => {
      const r = i.get(ys),
        s = i.get(qt),
        o = r.mainPart;
      if (n > o.count) return;
      const a = o.getGroups(2);
      if (a[n]) return a[n].focus();
      const c = cDe(s),
        l = o.findGroup({
          location: 1
        });
      if (!l) return;
      o.addGroup(l, c).focus();
    }
  });
  function e(n) {
    switch (n) {
      case 1:
        return "workbench.action.focusSecondEditorGroup";
      case 2:
        return "workbench.action.focusThirdEditorGroup";
      case 3:
        return "workbench.action.focusFourthEditorGroup";
      case 4:
        return "workbench.action.focusFifthEditorGroup";
      case 5:
        return "workbench.action.focusSixthEditorGroup";
      case 6:
        return "workbench.action.focusSeventhEditorGroup";
      case 7:
        return "workbench.action.focusEighthEditorGroup";
    }
    throw new Error("Invalid index");
  }
  function t(n) {
    switch (n) {
      case 1:
        return ve.Digit2;
      case 2:
        return ve.Digit3;
      case 3:
        return ve.Digit4;
      case 4:
        return ve.Digit5;
      case 5:
        return ve.Digit6;
      case 6:
        return ve.Digit7;
      case 7:
        return ve.Digit8;
    }
    throw new Error("Invalid index");
  }
}
async function Gur(e, t, n) {
  const i = e.get(ys),
    r = e.get(Wn);
  if (!n.groupedEditors.length) return;
  const {
      group: s,
      editors: o
    } = n.groupedEditors[0],
    a = n.preserveFocus;
  let c;
  for (const l of o) {
    if (l?.resource?.scheme === "cursor-browser") try {
      await r.executeCommand("browser.splitEditorWithNewBrowserTabToDirection", l, s, t, a);
      continue;
    } catch (u) {
      console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", u);
    }
    l && (l.hasCapability(32) || !l.hasCapability(8)) && (c || (c = i.addGroup(s, t)), s.copyEditor(l, c, {
      preserveFocus: a
    }));
  }
  c && c.focus();
}
function Pq_() {
  [{
    id: tst,
    direction: 0
  }, {
    id: mHe,
    direction: 1
  }, {
    id: nst,
    direction: 2
  }, {
    id: gHe,
    direction: 3
  }].forEach(({
    id: e,
    direction: t
  }) => {
    xi.registerCommand(e, async function (n, ...i) {
      const r = K2(i, n.get(hn), n.get(ys), n.get(fu));
      if (r.groupedEditors.length > 0) {
        const {
            group: s,
            editors: o
          } = r.groupedEditors[0],
          a = o[0];
        if (a && a.resource?.scheme === ft.composer) {
          await Lq_(n, a, s, t, r.preserveFocus);
          return;
        }
        if (a && a.resource?.scheme === "cursor-browser") try {
          await n.get(Wn).executeCommand("browser.splitEditorWithNewBrowserTabToDirection", a, s, t, r.preserveFocus);
          return;
        } catch (c) {
          console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", c);
        }
      }
      await Gur(n, t, r);
    });
  });
}
async function Lq_(e, t, n, i, r) {
  const s = e.get(ys),
    o = e.get(Wn),
    a = e.get(hn),
    c = e.get(wt);
  try {
    await o.executeCommand("composer.createNewComposerTab");
    const l = a.activeEditor;
    if (l && l.resource?.scheme === ft.composer && l !== t) {
      let u = s.findGroup({
        direction: i
      }, n);
      u || (u = s.addGroup(n, i));
      const h = s.activeGroup;
      h !== u && h.moveEditor(l, u), r || u.focus();
    } else console.warn("New composer editor not found or invalid after creation, falling back to default behavior"), await c.invokeFunction(u => Gur(u, i, {
      groupedEditors: [{
        group: n,
        editors: [t]
      }],
      preserveFocus: r
    }));
  } catch (l) {
    console.warn("Failed to split composer editor, falling back to default behavior:", l), await c.invokeFunction(u => Gur(u, i, {
      groupedEditors: [{
        group: n,
        editors: [t]
      }],
      preserveFocus: r
    }));
  }
}
function Nq_() {
  function e(t, n, ...i) {
    const r = t.get(ys),
      s = t.get(hn);
    let o;
    if (n || i.length ? o = !1 : o = r.partOptions.preventPinnedEditorClose === "keyboard" || r.partOptions.preventPinnedEditorClose === "keyboardAndMouse", o) {
      const l = GXt(r),
        u = l.activeEditor;
      if (u && l.isSticky(u)) {
        const h = l.getEditors(0, {
          excludeSticky: !0
        })[0];
        if (h) return l.openEditor(h);
        const p = s.getEditors(0, {
          excludeSticky: !0
        })[0];
        if (p) return Promise.resolve(r.getGroup(p.groupId)?.openEditor(p.editor));
      }
    }
    const a = K2(i, t.get(hn), t.get(ys), t.get(fu)),
      c = a.preserveFocus;
    return Promise.all(a.groupedEditors.map(async ({
      group: l,
      editors: u
    }) => {
      const h = u.filter(p => !o || !l.isSticky(p));
      await l.closeEditors(h, {
        preserveFocus: c
      });
    }));
  }
  rs.registerCommandAndKeybindingRule({
    id: Iae,
    weight: 200,
    when: void 0,
    primary: Me.CtrlCmd | ve.KeyW,
    win: {
      primary: Me.CtrlCmd | ve.F4,
      secondary: [Me.CtrlCmd | ve.KeyW]
    },
    handler: (t, ...n) => e(t, !1, ...n)
  }), xi.registerCommand(w4o, (t, ...n) => e(t, !0, ...n)), rs.registerCommandAndKeybindingRule({
    id: Jrt,
    weight: 200,
    when: void 0,
    primary: Js(Pd, ve.KeyW),
    mac: {
      primary: Js(Th, ve.KeyW)
    },
    handler: (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      return Promise.all(i.groupedEditors.map(async ({
        group: r
      }) => {
        await r.closeAllEditors({
          excludeSticky: !0
        });
      }));
    }
  }), rs.registerCommandAndKeybindingRule({
    id: qur,
    weight: 200,
    when: he.and(GYt, he.or(oj, H$e, he.and(ssp, W$e))),
    primary: Me.CtrlCmd | ve.KeyW,
    win: {
      primary: Me.CtrlCmd | ve.F4,
      secondary: [Me.CtrlCmd | ve.KeyW]
    },
    handler: async (t, ...n) => {
      const i = t.get(ys),
        r = t.get(Tn),
        s = t.get(Vc),
        o = t.get(Wn),
        a = K2(n, t.get(hn), i, t.get(fu));
      if (a.groupedEditors.length) {
        const c = a.groupedEditors[0].group,
          l = i.mainPart.count === 1 && i.mainPart.getGroup(c.id) === c,
          u = r.getContextKeyValue(tNe) === !0,
          h = s.isVisible("workbench.parts.auxiliarybar");
        if (l && u) {
          if (!h) {
            Di && (await o.executeCommand("workbench.action.closeWindowOrEditorOnMac"));
            return;
          }
          await t.get(Vc).setUnifiedMaximizeState(!0, {
            skipHideSidebar: !0
          });
          return;
        }
        l || i.removeGroup(c);
      }
    }
  }), rs.registerCommandAndKeybindingRule({
    id: KXt,
    weight: 200,
    when: void 0,
    primary: Js(Pd, ve.KeyU),
    mac: {
      primary: Js(Th, ve.KeyU)
    },
    handler: (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      return Promise.all(i.groupedEditors.map(async ({
        group: r
      }) => {
        await r.closeEditors({
          savedOnly: !0,
          excludeSticky: !0
        }, {
          preserveFocus: i.preserveFocus
        });
      }));
    }
  }), rs.registerCommandAndKeybindingRule({
    id: P8n,
    weight: 200,
    when: void 0,
    primary: void 0,
    mac: {
      primary: Me.CtrlCmd | Me.Alt | ve.KeyT
    },
    handler: (t, ...n) => {
      const i = t.get(hn),
        r = t.get(ys),
        s = t.get(fu),
        o = t.get(Fte),
        a = t.get(Vc),
        c = !n.length && a.hasFocus("workbench.parts.auxiliarybar") ? o.getFirstGroup() : void 0,
        l = c?.activeEditor ? c.isSelected(c.activeEditor) ? c.selectedEditors : [c.activeEditor] : [],
        u = c && l.length > 0 ? {
          groupedEditors: [{
            group: c,
            editors: l
          }],
          preserveFocus: !1
        } : K2(n, i, r, s);
      return Promise.all(u.groupedEditors.map(async ({
        group: h,
        editors: p
      }) => {
        const g = h.getEditors(1, {
          excludeSticky: !0
        }).filter(f => !p.includes(f));
        for (const f of p) f && h.pinEditor(f);
        await h.closeEditors(g, {
          preserveFocus: u.preserveFocus
        });
      }));
    }
  }), rs.registerCommandAndKeybindingRule({
    id: Vur,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: async (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      if (i.groupedEditors.length) {
        const {
          group: r,
          editors: s
        } = i.groupedEditors[0];
        r.activeEditor && r.pinEditor(r.activeEditor), await r.closeEditors({
          direction: 1,
          except: s[0],
          excludeSticky: !0
        }, {
          preserveFocus: i.preserveFocus
        });
      }
    }
  }), rs.registerCommandAndKeybindingRule({
    id: L8n,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: async (t, ...n) => {
      const i = t.get(hn),
        r = t.get(Vx),
        s = K2(n, i, t.get(ys), t.get(fu)),
        o = new Map();
      for (const {
        group: a,
        editors: c
      } of s.groupedEditors) for (const l of c) {
        const u = l.toUntyped();
        if (!u) return;
        u.options = {
          ...i.activeEditorPane?.options,
          override: x6e.PICK
        };
        const h = await r.resolveEditor(u, a);
        if (!Q9t(h)) return;
        let p = o.get(a);
        p || (p = [], o.set(a, p)), p.push({
          editor: l,
          replacement: h.editor,
          forceReplaceDirty: l.resource?.scheme === ft.untitled,
          options: h.options
        });
      }
      for (const [a, c] of o) await a.replaceEditors(c), await a.openEditor(c[0].replacement);
    }
  }), xi.registerCommand(jur, async (t, ...n) => {
    const i = t.get(ys),
      r = K2(n, t.get(hn), i, t.get(fu));
    if (r.groupedEditors.length) {
      const {
        group: s
      } = r.groupedEditors[0];
      await s.closeAllEditors(), s.count === 0 && i.getGroup(s.id) && i.removeGroup(s);
    }
  });
}
function Oq_() {
  const e = [{
    id: csp,
    direction: 2
  }, {
    id: lsp,
    direction: 3
  }, {
    id: usp,
    direction: 0
  }, {
    id: dsp,
    direction: 1
  }];
  for (const t of e) xi.registerCommand(t.id, async n => {
    const i = n.get(ys);
    (i.findGroup({
      direction: t.direction
    }, i.activeGroup, !1) ?? i.activeGroup).focus();
  });
}
function Fq_() {
  async function e(n, i) {
    const r = n.get(wt),
      s = n.get(Wn);
    if (!i.groupedEditors.length) return;
    const {
        group: o,
        editors: a
      } = i.groupedEditors[0],
      c = a[0];
    if (c) {
      if (c.resource?.scheme === ft.composer) try {
        await s.executeCommand("composer.splitEditorWithNewComposer", c, o);
        return;
      } catch (l) {
        console.warn("Failed to split composer editor with new composer, falling back to default behavior:", l);
      }
      if (c.resource?.scheme === "cursor-browser") try {
        await s.executeCommand("browser.splitEditorWithNewBrowserTab", c, o);
        return;
      } catch (l) {
        console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", l);
      }
      await o.replaceEditors([{
        editor: c,
        replacement: r.createInstance(wk, void 0, void 0, c, c),
        forceReplaceDirty: !0
      }]);
    }
  }
  Ye(class extends vt {
    constructor() {
      super({
        id: Zur,
        title: De(3659, "Split Editor in Group"),
        category: Kn.View,
        precondition: Srt,
        f1: !0,
        keybinding: {
          weight: 200,
          when: Srt,
          primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.Backslash)
          }
        }
      });
    }
    run(n, ...i) {
      return e(n, K2(i, n.get(hn), n.get(ys), n.get(fu)));
    }
  });
  async function t(n) {
    if (!n.groupedEditors.length) return;
    const {
        group: i,
        editors: r
      } = n.groupedEditors[0],
      s = r[0];
    if (!s || !(s instanceof wk)) return;
    let o;
    const a = i.activeEditorPane;
    if (a instanceof y9 && i.activeEditor === s) {
      for (const c of [a.getPrimaryEditorPane(), a.getSecondaryEditorPane()]) if (c?.hasFocus()) {
        o = {
          viewState: c.getViewState()
        };
        break;
      }
    }
    await i.replaceEditors([{
      editor: s,
      replacement: s.primary,
      options: o
    }]);
  }
  Ye(class extends vt {
    constructor() {
      super({
        id: Qur,
        title: De(3660, "Join Editor in Group"),
        category: Kn.View,
        precondition: une,
        f1: !0,
        keybinding: {
          weight: 200,
          when: une,
          primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.Backslash)
          }
        }
      });
    }
    run(n, ...i) {
      return t(K2(i, n.get(hn), n.get(ys), n.get(fu)));
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: osp,
        title: De(3661, "Toggle Split Editor in Group"),
        category: Kn.View,
        precondition: he.or(Srt, une),
        f1: !0
      });
    }
    async run(n, ...i) {
      const r = K2(i, n.get(hn), n.get(ys), n.get(fu));
      if (!r.groupedEditors.length) return;
      const {
        editors: s
      } = r.groupedEditors[0];
      s[0] instanceof wk ? await t(r) : s[0] && (await e(n, r));
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: E4o,
        title: De(3662, "Toggle Layout of Split Editor in Group"),
        category: Kn.View,
        precondition: une,
        f1: !0
      });
    }
    async run(n) {
      const i = n.get(qt),
        r = i.getValue(y9.SIDE_BY_SIDE_LAYOUT_SETTING);
      let s;
      return r !== "horizontal" ? s = "horizontal" : s = "vertical", i.updateValue(y9.SIDE_BY_SIDE_LAYOUT_SETTING, s);
    }
  });
}
function Bq_() {
  Ye(class extends vt {
    constructor() {
      super({
        id: I4o,
        title: De(3663, "Focus First Side in Active Editor"),
        category: Kn.View,
        precondition: he.or(une, sj),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Wn),
        i = t.activeEditorPane;
      i instanceof y9 ? i.getSecondaryEditorPane()?.focus() : i instanceof XEe && (await n.executeCommand(b4o));
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: x4o,
        title: De(3664, "Focus Second Side in Active Editor"),
        category: Kn.View,
        precondition: he.or(une, sj),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Wn),
        i = t.activeEditorPane;
      i instanceof y9 ? i.getPrimaryEditorPane()?.focus() : i instanceof XEe && (await n.executeCommand(_4o));
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: asp,
        title: De(3665, "Focus Other Side in Active Editor"),
        category: Kn.View,
        precondition: he.or(une, sj),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Wn),
        i = t.activeEditorPane;
      i instanceof y9 ? i.getPrimaryEditorPane()?.hasFocus() ? i.getSecondaryEditorPane()?.focus() : i.getPrimaryEditorPane()?.focus() : i instanceof XEe && (await n.executeCommand(y4o));
    }
  });
}
function Uq_() {
  rs.registerCommandAndKeybindingRule({
    id: zur,
    weight: 200,
    when: void 0,
    primary: Js(Pd, ve.Enter),
    mac: {
      primary: Js(Th, ve.Enter)
    },
    handler: async (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.pinEditor(o);
    }
  }), xi.registerCommand({
    id: C4o,
    handler: t => {
      const n = t.get(qt),
        r = n.getValue("workbench.editor.enablePreview") !== !0;
      n.updateValue("workbench.editor.enablePreview", r);
    }
  });
  function e(t, n, ...i) {
    const s = K2(i, t.get(hn), t.get(ys), t.get(fu)).groupedEditors[0]?.group;
    s?.lock(n ?? !s.isLocked);
  }
  Ye(class extends vt {
    constructor() {
      super({
        id: Kur,
        title: De(3666, "Toggle Editor Group Lock"),
        category: Kn.View,
        f1: !0
      });
    }
    async run(t, ...n) {
      e(t, void 0, ...n);
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: Yur,
        title: De(3667, "Lock Editor Group"),
        category: Kn.View,
        precondition: Iye.toNegated(),
        f1: !0
      });
    }
    async run(t, ...n) {
      e(t, !0, ...n);
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: FEt,
        title: De(3668, "Unlock Editor Group"),
        precondition: Iye,
        category: Kn.View,
        f1: !0
      });
    }
    async run(t, ...n) {
      e(t, !1, ...n);
    }
  }), rs.registerCommandAndKeybindingRule({
    id: Xur,
    weight: 200,
    when: FEe.toNegated(),
    primary: Js(Pd, Me.Shift | ve.Enter),
    mac: {
      primary: Js(Th, Me.Shift | ve.Enter)
    },
    handler: async (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.stickEditor(o);
    }
  }), rs.registerCommandAndKeybindingRule({
    id: tsp,
    weight: 200,
    when: mn.inDiffEditor,
    primary: Js(Pd, Me.Shift | ve.KeyO),
    mac: {
      primary: Js(Th, Me.Shift | ve.KeyO)
    },
    handler: async t => {
      const n = t.get(hn),
        i = t.get(ys),
        r = n.activeEditor,
        s = n.activeTextEditorControl;
      if (!XP(s) || !(r instanceof rI)) return;
      let o;
      return s.getOriginalEditor().hasTextFocus() ? o = r.original : o = r.modified, i.activeGroup.openEditor(o);
    }
  }), rs.registerCommandAndKeybindingRule({
    id: est,
    weight: 200,
    when: FEe,
    primary: Js(Pd, Me.Shift | ve.Enter),
    mac: {
      primary: Js(Th, Me.Shift | ve.Enter)
    },
    handler: async (t, ...n) => {
      const i = K2(n, t.get(hn), t.get(ys), t.get(fu));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.unstickEditor(o);
    }
  }), rs.registerCommandAndKeybindingRule({
    id: T4o,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (t, ...n) => {
      const i = t.get(ys),
        r = t.get(Vs),
        o = K2(n, t.get(hn), i, t.get(fu)).groupedEditors[0]?.group;
      return o && i.activateGroup(o), r.quickAccess.show(jTe.PREFIX);
    }
  });
}
function $q_() {
  xq_(), Aq_(), wq_(), Rq_(), Mq_(), Nq_(), Uq_(), Fq_(), Bq_(), Dq_(), Pq_(), Oq_();
}
var KXt,
  Jrt,
  jur,
  Vur,
  Iae,
  w4o,
  qur,
  P8n,
  ssp,
  Fye,
  A2e,
  R2e,
  zur,
  C4o,
  Kur,
  Yur,
  FEt,
  T4o,
  L8n,
  Xur,
  est,
  N8n,
  tst,
  mHe,
  nst,
  gHe,
  O8n,
  Zur,
  osp,
  Qur,
  E4o,
  I4o,
  x4o,
  asp,
  csp,
  lsp,
  usp,
  dsp,
  A4o,
  F8n,
  Jur,
  R4o,
  M4o,
  D4o,
  Bye,
  QEe,
  hsp,
  P4o,
  L4o,
  x4 = W({
    "editorCommands.js"() {
      "use strict";

      I(), Hr(), hi(), qn(), Ir(), Qt(), Dv(), wd(), ut(), Uu(), ni(), wi(), Sn(), dn(), xD(), nt(), ob(), Em(), lo(), tc(), aQi(), E8n(), s4o(), Id(), Nc(), Rz(), j8(), zEe(), Krt(), Gc(), qx(), $i(), Tu(), OEt(), DN(), nsp(), zXt(), HEe(), ep(), rNe(), KXt = "workbench.action.closeUnmodifiedEditors", Jrt = "workbench.action.closeEditorsInGroup", jur = "workbench.action.closeEditorsAndGroup", Vur = "workbench.action.closeEditorsToTheRight", Iae = "workbench.action.closeActiveEditor", w4o = "workbench.action.closeActivePinnedEditor", qur = "workbench.action.closeGroup", P8n = "workbench.action.closeOtherEditors", ssp = he.equals(tNe, !0), Fye = "moveActiveEditor", A2e = "copyActiveEditor", R2e = "layoutEditorGroups", zur = "workbench.action.keepEditor", C4o = "workbench.action.toggleKeepEditors", Kur = "workbench.action.toggleEditorGroupLock", Yur = "workbench.action.lockEditorGroup", FEt = "workbench.action.unlockEditorGroup", T4o = "workbench.action.showEditorsInGroup", L8n = "workbench.action.reopenWithEditor", Xur = "workbench.action.pinEditor", est = "workbench.action.unpinEditor", N8n = "workbench.action.splitEditor", tst = "workbench.action.splitEditorUp", mHe = "workbench.action.splitEditorDown", nst = "workbench.action.splitEditorLeft", gHe = "workbench.action.splitEditorRight", O8n = "workbench.action.toggleMaximizeEditorGroup", Zur = "workbench.action.splitEditorInGroup", osp = "workbench.action.toggleSplitEditorInGroup", Qur = "workbench.action.joinEditorInGroup", E4o = "workbench.action.toggleSplitEditorInGroupLayout", I4o = "workbench.action.focusFirstSideEditor", x4o = "workbench.action.focusSecondSideEditor", asp = "workbench.action.focusOtherSideEditor", csp = "workbench.action.focusLeftGroupWithoutWrap", lsp = "workbench.action.focusRightGroupWithoutWrap", usp = "workbench.action.focusAboveGroupWithoutWrap", dsp = "workbench.action.focusBelowGroupWithoutWrap", A4o = "workbench.action.openEditorAtIndex", F8n = "workbench.action.moveEditorToNewWindow", Jur = "workbench.action.copyEditorToNewWindow", R4o = "workbench.action.moveEditorGroupToNewWindow", M4o = "workbench.action.copyEditorGroupToNewWindow", D4o = "workbench.action.newEmptyEditorWindow", Bye = "_workbench.open", QEe = "_workbench.diff", hsp = "_workbench.openWith", P4o = [N8n, Iae, est, FEt, O8n], L4o = function (e) {
        return !(!up(e) || !ns(e.to) || !dm(e.by) && !ns(e.by) || !dm(e.value) && !R0(e.value));
      };
    }
  }),
  Bm,
  Mpe = W({
    "terminalStrings.js"() {
      "use strict";

      I(), ut(), Bm = {
        terminal: k(10622, null),
        new: k(10623, null),
        doNotShowAgain: k(10624, null),
        currentSessionCategory: k(10625, null),
        previousSessionCategory: k(10626, null),
        typeTask: k(10627, null),
        typeLocal: k(10628, null),
        actionCategory: De(10631, "Terminal"),
        focus: De(10632, "Focus Terminal"),
        focusAndHideAccessibleBuffer: De(10633, "Focus Terminal and Hide Accessible Buffer"),
        kill: {
          ...De(10634, "Kill Terminal"),
          short: k(10629, null)
        },
        moveToEditor: De(10635, "Move Terminal into Editor Area"),
        moveIntoNewWindow: De(10636, "Move Terminal into New Window"),
        moveToTerminalPanel: De(10637, "Move Terminal into Panel"),
        changeIcon: De(10638, "Change Icon..."),
        changeColor: De(10639, "Change Color..."),
        split: {
          ...De(10640, "Split Terminal"),
          short: k(10630, null)
        },
        unsplit: De(10641, "Unsplit Terminal"),
        rename: De(10642, "Rename..."),
        toggleSizeToContentWidth: De(10643, "Toggle Size to Content Width"),
        focusHover: De(10644, "Focus Hover"),
        newWithCwd: De(10645, "Create New Terminal Starting in a Custom Working Directory"),
        renameWithArgs: De(10646, "Rename the Currently Active Terminal"),
        scrollToPreviousCommand: De(10647, "Scroll to Previous Command"),
        scrollToNextCommand: De(10648, "Scroll to Next Command"),
        sendSequence: De(10649, "Send Custom Sequence to Terminal")
      };
    }
  }),
  G0,
  UF = W({
    "marshallingIds.js"() {
      "use strict";

      I(), G0 = (e => (e[e.Uri = 1] = "Uri", e[e.Regexp = 2] = "Regexp", e[e.ScmResource = 3] = "ScmResource", e[e.ScmResourceGroup = 4] = "ScmResourceGroup", e[e.ScmProvider = 5] = "ScmProvider", e[e.CommentController = 6] = "CommentController", e[e.CommentThread = 7] = "CommentThread", e[e.CommentThreadInstance = 8] = "CommentThreadInstance", e[e.CommentThreadReply = 9] = "CommentThreadReply", e[e.CommentNode = 10] = "CommentNode", e[e.CommentThreadNode = 11] = "CommentThreadNode", e[e.TimelineActionContext = 12] = "TimelineActionContext", e[e.NotebookCellActionContext = 13] = "NotebookCellActionContext", e[e.NotebookActionContext = 14] = "NotebookActionContext", e[e.TerminalContext = 15] = "TerminalContext", e[e.TestItemContext = 16] = "TestItemContext", e[e.Date = 17] = "Date", e[e.TestMessageMenuArgs = 18] = "TestMessageMenuArgs", e[e.ChatViewContext = 19] = "ChatViewContext", e[e.LanguageModelToolResult = 20] = "LanguageModelToolResult", e[e.LanguageModelTextPart = 21] = "LanguageModelTextPart", e[e.LanguageModelPromptTsxPart = 22] = "LanguageModelPromptTsxPart", e[e.LanguageModelDataPart = 23] = "LanguageModelDataPart", e[e.LanguageModelThinkingPart = 24] = "LanguageModelThinkingPart", e))(G0 || {});
    }
  });
function B8n(e, t, n, i, r, s) {
  const o = new sb(e, t),
    a = yse(i.getActions({
      shouldForwardArgs: !0
    }));
  s && a.push(...s);
  const c = n ? fV(n).map(u => new YXt(u)) : [],
    l = new edr();
  r.showContextMenu({
    actionRunner: l,
    getAnchor: () => o,
    getActions: () => a,
    getActionsContext: () => c,
    onHide: () => l.dispose()
  });
}
var YXt,
  edr,
  BEt = W({
    "terminalContextMenu.js"() {
      "use strict";

      I(), ow(), zo(), br(), UF(), mm(), YXt = class {
        constructor(e) {
          this.instanceId = e.instanceId;
        }
        toJSON() {
          return {
            $mid: G0.TerminalContext,
            instanceId: this.instanceId
          };
        }
      }, edr = class extends fA {
        async runAction(e, t) {
          if (Array.isArray(t) && t.every(n => n instanceof YXt)) {
            await e.run(t?.[0], t);
            return;
          }
          return super.runAction(e, t);
        }
      };
    }
  });
function Hq_() {
  for (const e in ndr) {
    const t = ndr[e],
      n = e.substring(13);
    A4[t.index] = Nt(e, t.defaults, k(10441, null, n));
  }
}