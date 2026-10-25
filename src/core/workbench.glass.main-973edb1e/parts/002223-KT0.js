function KT0() {
  const t = {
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
  Ga.registerCommandAndKeybindingRule({
    id: jMe,
    weight: 200,
    when: ui.editorTextFocus,
    primary: 0,
    handler: (s, o) => e(!0, o, s),
    metadata: {
      description: D(3651, null),
      args: [{
        name: D(3652, null),
        description: D(3653, null),
        constraint: CAl,
        schema: t
      }]
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: LVe,
    weight: 200,
    when: ui.editorTextFocus,
    primary: 0,
    handler: (s, o) => e(!1, o, s),
    metadata: {
      description: D(3654, null),
      args: [{
        name: D(3655, null),
        description: D(3656, null),
        constraint: CAl,
        schema: t
      }]
    }
  });
  function e(s, o = Object.create(null), a) {
    o.to = o.to || "right", o.by = o.by || "tab", o.value = typeof o.value == "number" ? o.value : 1;
    const l = a.get(wa).activeGroup,
      c = l.selectedEditors;
    if (c.length > 0) switch (o.by) {
      case "tab":
        if (s) return n(o, l, c);
        break;
      case "group":
        return r(s, o, l, c, a);
    }
  }
  function n(s, o, a) {
    const l = s.to;
    l === "first" || l === "right" ? a = [...a].reverse() : l === "position" && (s.value ?? 1) < o.getIndexOfEditor(a[0]) && (a = [...a].reverse());
    for (const c of a) i(s, o, c);
  }
  function i(s, o, a) {
    let l = o.getIndexOfEditor(a);
    switch (s.to) {
      case "first":
        l = 0;
        break;
      case "last":
        l = o.count - 1;
        break;
      case "left":
        l = l - (s.value ?? 1);
        break;
      case "right":
        l = l + (s.value ?? 1);
        break;
      case "center":
        l = Math.round(o.count / 2) - 1;
        break;
      case "position":
        l = (s.value ?? 1) - 1;
        break;
    }
    l = l < 0 ? 0 : l >= o.count ? o.count - 1 : l, o.moveEditor(a, o, {
      index: l
    });
  }
  function r(s, o, a, l, c) {
    const u = c.get(wa),
      d = c.get(fi),
      h = u.getPart(a);
    let p;
    switch (o.to) {
      case "left":
        p = u.findGroup({
          direction: 2
        }, a), p || (p = u.addGroup(a, 2));
        break;
      case "right":
        p = u.findGroup({
          direction: 3
        }, a), p || (p = u.addGroup(a, 3));
        break;
      case "up":
        p = u.findGroup({
          direction: 0
        }, a), p || (p = u.addGroup(a, 0));
        break;
      case "down":
        p = u.findGroup({
          direction: 1
        }, a), p || (p = u.addGroup(a, 1));
        break;
      case "first":
        p = h.findGroup({
          location: 0
        }, a);
        break;
      case "last":
        p = h.findGroup({
          location: 1
        }, a);
        break;
      case "previous":
        p = h.findGroup({
          location: 3
        }, a);
        break;
      case "next":
        p = h.findGroup({
          location: 2
        }, a), p || (p = h.addGroup(a, BHe(d)));
        break;
      case "center":
        p = u.getGroups(2)[u.count / 2 - 1];
        break;
      case "position":
        p = u.getGroups(2)[(o.value ?? 1) - 1];
        break;
    }
    if (p) {
      const f = vvs(a, l);
      s ? a.moveEditors(f, p) : a.id !== p.id && a.copyEditors(f, p), p.focus();
    }
  }
}
function YT0() {
  function t(e, n) {
    if (!n || typeof n != "object") return;
    e.get(wa).applyLayout(n);
  }
  us.registerCommand(OVe, (e, n) => {
    t(e, n);
  }), us.registerCommand({
    id: "vscode.setEditorLayout",
    handler: (e, n) => t(e, n),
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
              enumDescriptions: [D(3657, null), D(3658, null)]
            },
            groups: {
              $ref: "#/definitions/editorGroupsSchema",
              default: [{}, {}]
            }
          }
        }
      }]
    }
  }), us.registerCommand({
    id: "vscode.getEditorLayout",
    handler: e => e.get(wa).getLayout(),
    metadata: {
      description: "Get Editor Layout",
      args: [],
      returns: "An editor layout object, in the same format as vscode.setEditorLayout"
    }
  });
}
function XT0() {
  function t(e, n, i) {
    return e ? [{
      ...e.editorOptions,
      ...(n ?? Object.create(null))
    }, e.sideBySide ? _2 : i] : [n, i];
  }
  us.registerCommand({
    id: "vscode.open",
    handler: (e, n) => {
      e.get(sr).executeCommand(yct, n);
    },
    metadata: {
      description: "Opens the provided resource in the editor.",
      args: [{
        name: "Uri"
      }]
    }
  }), us.registerCommand(yct, async function (e, n, i, r, s) {
    const o = e.get(mr),
      a = e.get(wa),
      l = e.get(oc),
      c = e.get(yd),
      u = e.get(fi),
      d = e.get(E9e),
      h = typeof n == "string" ? n : st.from(n, !0),
      [p, f] = i ?? [];
    if (f || typeof p == "number" || Ake(h, Mt.untitled)) {
      const [g, _] = t(s, f, p),
        b = st.isUri(h) ? h : st.parse(h);
      let y;
      d.isUntitledWithAssociatedResource(b) ? y = {
        resource: b.with({
          scheme: c.defaultUriScheme
        }),
        forceUntitled: !0,
        options: g,
        label: r
      } : y = {
        resource: b,
        options: g,
        label: r
      }, await o.openEditor(y, TXt(a, u, _));
    } else {
      if (Ake(h, Mt.command)) return;
      await l.open(h, {
        openToSide: s?.sideBySide,
        editorOptions: s?.editorOptions
      });
    }
  }), us.registerCommand({
    id: "vscode.diff",
    handler: (e, n, i, r) => {
      e.get(sr).executeCommand(Sct, n, i, r);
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
  }), us.registerCommand(Sct, async function (e, n, i, r, s, o) {
    const a = e.get(mr),
      l = e.get(wa),
      c = e.get(fi),
      [u, d] = s ?? [],
      [h, p] = t(o, d, u);
    let f, g;
    typeof r == "string" ? f = r : r && (f = r.label, g = r.description), await a.openEditor({
      original: {
        resource: st.from(n, !0)
      },
      modified: {
        resource: st.from(i, !0)
      },
      label: f,
      description: g,
      options: h
    }, TXt(l, c, p));
  }), us.registerCommand(oig, async (e, n, i, r) => {
    const s = e.get(mr),
      o = e.get(wa),
      a = e.get(fi),
      [l, c] = r ?? [];
    await s.openEditor({
      resource: st.from(n, !0),
      options: {
        pinned: !0,
        ...c,
        override: i
      }
    }, TXt(o, a, l));
  }), us.registerCommand({
    id: "vscode.changes",
    handler: (e, n, i) => {
      e.get(sr).executeCommand("_workbench.changes", n, i);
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
  }), us.registerCommand("_workbench.changes", async (e, n, i) => {
    const r = e.get(mr),
      s = [];
    for (const [o, a, l] of i) s.push({
      resource: st.revive(o),
      original: {
        resource: st.revive(a)
      },
      modified: {
        resource: st.revive(l)
      }
    });
    await r.openEditor({
      resources: s,
      label: n
    });
  }), us.registerCommand("_workbench.openMultiDiffEditor", async (e, n) => {
    await e.get(mr).openEditor({
      multiDiffSource: n.multiDiffSourceUri ? st.revive(n.multiDiffSourceUri) : void 0,
      resources: n.resources?.map(r => ({
        original: {
          resource: st.revive(r.originalUri)
        },
        modified: {
          resource: st.revive(r.modifiedUri)
        }
      })),
      label: n.title
    });
  });
}
function QT0() {
  const t = (n, i) => {
    const r = n.get(mr),
      s = n.get(wa),
      l = n.get(Dr).getContextKeyValue(Vqe) === !0 ? s.activeGroup : r.activeEditorPane?.group;
    if (l) {
      const c = l.getEditorByIndex(i);
      c && r.openEditor(c, void 0, l);
    }
  };
  us.registerCommand({
    id: bAl,
    handler: t
  });
  for (let n = 0; n < 9; n++) {
    const i = n,
      r = n + 1;
    Ga.registerCommandAndKeybindingRule({
      id: bAl + r,
      weight: 200,
      when: void 0,
      primary: dt.Alt | e(r),
      mac: {
        primary: dt.WinCtrl | e(r)
      },
      handler: s => t(s, i)
    });
  }
  function e(n) {
    switch (n) {
      case 0:
        return Xe.Digit0;
      case 1:
        return Xe.Digit1;
      case 2:
        return Xe.Digit2;
      case 3:
        return Xe.Digit3;
      case 4:
        return Xe.Digit4;
      case 5:
        return Xe.Digit5;
      case 6:
        return Xe.Digit6;
      case 7:
        return Xe.Digit7;
      case 8:
        return Xe.Digit8;
      case 9:
        return Xe.Digit9;
    }
    throw new Error("invalid index");
  }
}
function ZT0() {
  for (let n = 1; n < 8; n++) Ga.registerCommandAndKeybindingRule({
    id: t(n),
    weight: 200,
    when: void 0,
    primary: dt.CtrlCmd | e(n),
    handler: i => {
      const r = i.get(wa),
        s = i.get(fi),
        o = r.mainPart;
      if (n > o.count) return;
      const a = o.getGroups(2);
      if (a[n]) return a[n].focus();
      const l = BHe(s),
        c = o.findGroup({
          location: 1
        });
      if (!c) return;
      o.addGroup(c, l).focus();
    }
  });
  function t(n) {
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
  function e(n) {
    switch (n) {
      case 1:
        return Xe.Digit2;
      case 2:
        return Xe.Digit3;
      case 3:
        return Xe.Digit4;
      case 4:
        return Xe.Digit5;
      case 5:
        return Xe.Digit6;
      case 6:
        return Xe.Digit7;
      case 7:
        return Xe.Digit8;
    }
    throw new Error("Invalid index");
  }
}
async function Dbs(t, e, n) {
  const i = t.get(wa),
    r = t.get(sr);
  if (!n.groupedEditors.length) return;
  const {
      group: s,
      editors: o
    } = n.groupedEditors[0],
    a = n.preserveFocus;
  let l;
  for (const c of o) {
    if (c?.resource?.scheme === "cursor-browser") try {
      await r.executeCommand("browser.splitEditorWithNewBrowserTabToDirection", c, s, e, a);
      continue;
    } catch (u) {
      console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", u);
    }
    c && (c.hasCapability(32) || !c.hasCapability(8)) && (l || (l = i.addGroup(s, e)), s.copyEditor(c, l, {
      preserveFocus: a
    }));
  }
  l && l.focus();
}
function JT0() {
  [{
    id: wxt,
    direction: 0
  }, {
    id: _ct,
    direction: 1
  }, {
    id: Cxt,
    direction: 2
  }, {
    id: bct,
    direction: 3
  }].forEach(({
    id: t,
    direction: e
  }) => {
    us.registerCommand(t, async function (n, ...i) {
      const r = l7(i, n.get(mr), n.get(wa), n.get(pp));
      if (r.groupedEditors.length > 0) {
        const {
            group: s,
            editors: o
          } = r.groupedEditors[0],
          a = o[0];
        if (a && a.resource?.scheme === Mt.composer) {
          await eE0(n, a, s, e, r.preserveFocus);
          return;
        }
        if (a && a.resource?.scheme === "cursor-browser") try {
          await n.get(sr).executeCommand("browser.splitEditorWithNewBrowserTabToDirection", a, s, e, r.preserveFocus);
          return;
        } catch (l) {
          console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", l);
        }
      }
      await Dbs(n, e, r);
    });
  });
}
async function eE0(t, e, n, i, r) {
  const s = t.get(wa),
    o = t.get(sr),
    a = t.get(mr),
    l = t.get(_n);
  try {
    await o.executeCommand("composer.createNewComposerTab");
    const c = a.activeEditor;
    if (c && c.resource?.scheme === Mt.composer && c !== e) {
      let u = s.findGroup({
        direction: i
      }, n);
      u || (u = s.addGroup(n, i));
      const d = s.activeGroup;
      d !== u && d.moveEditor(c, u), r || u.focus();
    } else console.warn("New composer editor not found or invalid after creation, falling back to default behavior"), await l.invokeFunction(u => Dbs(u, i, {
      groupedEditors: [{
        group: n,
        editors: [e]
      }],
      preserveFocus: r
    }));
  } catch (c) {
    console.warn("Failed to split composer editor, falling back to default behavior:", c), await l.invokeFunction(u => Dbs(u, i, {
      groupedEditors: [{
        group: n,
        editors: [e]
      }],
      preserveFocus: r
    }));
  }
}
function tE0() {
  function t(e, n, ...i) {
    const r = e.get(wa),
      s = e.get(mr);
    let o;
    if (n || i.length ? o = !1 : o = r.partOptions.preventPinnedEditorClose === "keyboard" || r.partOptions.preventPinnedEditorClose === "keyboardAndMouse", o) {
      const c = tDn(r),
        u = c.activeEditor;
      if (u && c.isSticky(u)) {
        const d = c.getEditors(0, {
          excludeSticky: !0
        })[0];
        if (d) return c.openEditor(d);
        const h = s.getEditors(0, {
          excludeSticky: !0
        })[0];
        if (h) return Promise.resolve(r.getGroup(h.groupId)?.openEditor(h.editor));
      }
    }
    const a = l7(i, e.get(mr), e.get(wa), e.get(pp)),
      l = a.preserveFocus;
    return Promise.all(a.groupedEditors.map(async ({
      group: c,
      editors: u
    }) => {
      const d = u.filter(h => !o || !c.isSticky(h));
      await c.closeEditors(d, {
        preserveFocus: l
      });
    }));
  }
  Ga.registerCommandAndKeybindingRule({
    id: lye,
    weight: 200,
    when: void 0,
    primary: dt.CtrlCmd | Xe.KeyW,
    win: {
      primary: dt.CtrlCmd | Xe.F4,
      secondary: [dt.CtrlCmd | Xe.KeyW]
    },
    handler: (e, ...n) => t(e, !1, ...n)
  }), us.registerCommand(pAl, (e, ...n) => t(e, !0, ...n)), Ga.registerCommandAndKeybindingRule({
    id: Sxt,
    weight: 200,
    when: void 0,
    primary: Xl(wf, Xe.KeyW),
    mac: {
      primary: Xl(ag, Xe.KeyW)
    },
    handler: (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
      return Promise.all(i.groupedEditors.map(async ({
        group: r
      }) => {
        await r.closeAllEditors({
          excludeSticky: !0
        });
      }));
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: Obs,
    weight: 200,
    when: ft.and(YPn, ft.or(Mie, zlt, ft.and(Jng, Vlt))),
    primary: dt.CtrlCmd | Xe.KeyW,
    win: {
      primary: dt.CtrlCmd | Xe.F4,
      secondary: [dt.CtrlCmd | Xe.KeyW]
    },
    handler: async (e, ...n) => {
      const i = e.get(wa),
        r = e.get(Dr),
        s = e.get(Td),
        o = e.get(sr),
        a = l7(n, e.get(mr), i, e.get(pp));
      if (a.groupedEditors.length) {
        const l = a.groupedEditors[0].group,
          c = i.mainPart.count === 1 && i.mainPart.getGroup(l.id) === l,
          u = r.getContextKeyValue(Vqe) === !0,
          d = s.isVisible("workbench.parts.auxiliarybar");
        if (c && u) {
          if (!d) {
            vr && (await o.executeCommand("workbench.action.closeWindowOrEditorOnMac"));
            return;
          }
          await e.get(Td).setUnifiedMaximizeState(!0, {
            skipHideSidebar: !0
          });
          return;
        }
        c || i.removeGroup(l);
      }
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: sDn,
    weight: 200,
    when: void 0,
    primary: Xl(wf, Xe.KeyU),
    mac: {
      primary: Xl(ag, Xe.KeyU)
    },
    handler: (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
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
  }), Ga.registerCommandAndKeybindingRule({
    id: gDi,
    weight: 200,
    when: void 0,
    primary: void 0,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyT
    },
    handler: (e, ...n) => {
      const i = e.get(mr),
        r = e.get(wa),
        s = e.get(pp),
        o = e.get(Ppe),
        a = e.get(Td),
        l = !n.length && a.hasFocus("workbench.parts.auxiliarybar") ? o.getFirstGroup() : void 0,
        c = l?.activeEditor ? l.isSelected(l.activeEditor) ? l.selectedEditors : [l.activeEditor] : [],
        u = l && c.length > 0 ? {
          groupedEditors: [{
            group: l,
            editors: c
          }],
          preserveFocus: !1
        } : l7(n, i, r, s);
      return Promise.all(u.groupedEditors.map(async ({
        group: d,
        editors: h
      }) => {
        const p = d.getEditors(1, {
          excludeSticky: !0
        }).filter(f => !h.includes(f));
        for (const f of h) f && d.pinEditor(f);
        await d.closeEditors(p, {
          preserveFocus: u.preserveFocus
        });
      }));
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: Lbs,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: async (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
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
  }), Ga.registerCommandAndKeybindingRule({
    id: vDi,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: async (e, ...n) => {
      const i = e.get(mr),
        r = e.get(NF),
        s = l7(n, i, e.get(wa), e.get(pp)),
        o = new Map();
      for (const {
        group: a,
        editors: l
      } of s.groupedEditors) for (const c of l) {
        const u = c.toUntyped();
        if (!u) return;
        u.options = {
          ...i.activeEditorPane?.options,
          override: sit.PICK
        };
        const d = await r.resolveEditor(u, a);
        if (!uyn(d)) return;
        let h = o.get(a);
        h || (h = [], o.set(a, h)), h.push({
          editor: c,
          replacement: d.editor,
          forceReplaceDirty: c.resource?.scheme === Mt.untitled,
          options: d.options
        });
      }
      for (const [a, l] of o) await a.replaceEditors(l), await a.openEditor(l[0].replacement);
    }
  }), us.registerCommand(Nbs, async (e, ...n) => {
    const i = e.get(wa),
      r = l7(n, e.get(mr), i, e.get(pp));
    if (r.groupedEditors.length) {
      const {
        group: s
      } = r.groupedEditors[0];
      await s.closeAllEditors(), s.count === 0 && i.getGroup(s.id) && i.removeGroup(s);
    }
  });
}
function nE0() {
  const t = [{
    id: nig,
    direction: 2
  }, {
    id: iig,
    direction: 3
  }, {
    id: rig,
    direction: 0
  }, {
    id: sig,
    direction: 1
  }];
  for (const e of t) us.registerCommand(e.id, async n => {
    const i = n.get(wa);
    (i.findGroup({
      direction: e.direction
    }, i.activeGroup, !1) ?? i.activeGroup).focus();
  });
}
function iE0() {
  async function t(n, i) {
    const r = n.get(_n),
      s = n.get(sr);
    if (!i.groupedEditors.length) return;
    const {
        group: o,
        editors: a
      } = i.groupedEditors[0],
      l = a[0];
    if (l) {
      if (l.resource?.scheme === Mt.composer) try {
        await s.executeCommand("composer.splitEditorWithNewComposer", l, o);
        return;
      } catch (c) {
        console.warn("Failed to split composer editor with new composer, falling back to default behavior:", c);
      }
      if (l.resource?.scheme === "cursor-browser") try {
        await s.executeCommand("browser.splitEditorWithNewBrowserTab", l, o);
        return;
      } catch (c) {
        console.warn("Failed to split browser editor with new browser tab, falling back to default behavior:", c);
      }
      await o.replaceEditors([{
        editor: l,
        replacement: r.createInstance(pC, void 0, void 0, l, l),
        forceReplaceDirty: !0
      }]);
    }
  }
  Ht(class extends ln {
    constructor() {
      super({
        id: $bs,
        title: xt(3659, "Split Editor in Group"),
        category: Zi.View,
        precondition: NIt,
        f1: !0,
        keybinding: {
          weight: 200,
          when: NIt,
          primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.Backslash)
          }
        }
      });
    }
    run(n, ...i) {
      return t(n, l7(i, n.get(mr), n.get(wa), n.get(pp)));
    }
  });
  async function e(n) {
    if (!n.groupedEditors.length) return;
    const {
        group: i,
        editors: r
      } = n.groupedEditors[0],
      s = r[0];
    if (!s || !(s instanceof pC)) return;
    let o;
    const a = i.activeEditorPane;
    if (a instanceof L$ && i.activeEditor === s) {
      for (const l of [a.getPrimaryEditorPane(), a.getSecondaryEditorPane()]) if (l?.hasFocus()) {
        o = {
          viewState: l.getViewState()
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
  Ht(class extends ln {
    constructor() {
      super({
        id: Hbs,
        title: xt(3660, "Join Editor in Group"),
        category: Zi.View,
        precondition: ame,
        f1: !0,
        keybinding: {
          weight: 200,
          when: ame,
          primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.Backslash)
          }
        }
      });
    }
    run(n, ...i) {
      return e(l7(i, n.get(mr), n.get(wa), n.get(pp)));
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: eig,
        title: xt(3661, "Toggle Split Editor in Group"),
        category: Zi.View,
        precondition: ft.or(NIt, ame),
        f1: !0
      });
    }
    async run(n, ...i) {
      const r = l7(i, n.get(mr), n.get(wa), n.get(pp));
      if (!r.groupedEditors.length) return;
      const {
        editors: s
      } = r.groupedEditors[0];
      s[0] instanceof pC ? await e(r) : s[0] && (await t(n, r));
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: gAl,
        title: xt(3662, "Toggle Layout of Split Editor in Group"),
        category: Zi.View,
        precondition: ame,
        f1: !0
      });
    }
    async run(n) {
      const i = n.get(fi),
        r = i.getValue(L$.SIDE_BY_SIDE_LAYOUT_SETTING);
      let s;
      return r !== "horizontal" ? s = "horizontal" : s = "vertical", i.updateValue(L$.SIDE_BY_SIDE_LAYOUT_SETTING, s);
    }
  });
}
function rE0() {
  Ht(class extends ln {
    constructor() {
      super({
        id: vAl,
        title: xt(3663, "Focus First Side in Active Editor"),
        category: Zi.View,
        precondition: ft.or(ame, FJ),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(sr),
        i = e.activeEditorPane;
      i instanceof L$ ? i.getSecondaryEditorPane()?.focus() : i instanceof C9e && (await n.executeCommand(cAl));
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: _Al,
        title: xt(3664, "Focus Second Side in Active Editor"),
        category: Zi.View,
        precondition: ft.or(ame, FJ),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(sr),
        i = e.activeEditorPane;
      i instanceof L$ ? i.getPrimaryEditorPane()?.focus() : i instanceof C9e && (await n.executeCommand(lAl));
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: tig,
        title: xt(3665, "Focus Other Side in Active Editor"),
        category: Zi.View,
        precondition: ft.or(ame, FJ),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(sr),
        i = e.activeEditorPane;
      i instanceof L$ ? i.getPrimaryEditorPane()?.hasFocus() ? i.getSecondaryEditorPane()?.focus() : i.getPrimaryEditorPane()?.focus() : i instanceof C9e && (await n.executeCommand(uAl));
    }
  });
}
function sE0() {
  Ga.registerCommandAndKeybindingRule({
    id: Fbs,
    weight: 200,
    when: void 0,
    primary: Xl(wf, Xe.Enter),
    mac: {
      primary: Xl(ag, Xe.Enter)
    },
    handler: async (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.pinEditor(o);
    }
  }), us.registerCommand({
    id: mAl,
    handler: e => {
      const n = e.get(fi),
        r = n.getValue("workbench.editor.enablePreview") !== !0;
      n.updateValue("workbench.editor.enablePreview", r);
    }
  });
  function t(e, n, ...i) {
    const s = l7(i, e.get(mr), e.get(wa), e.get(pp)).groupedEditors[0]?.group;
    s?.lock(n ?? !s.isLocked);
  }
  Ht(class extends ln {
    constructor() {
      super({
        id: Bbs,
        title: xt(3666, "Toggle Editor Group Lock"),
        category: Zi.View,
        f1: !0
      });
    }
    async run(e, ...n) {
      t(e, void 0, ...n);
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: Ubs,
        title: xt(3667, "Lock Editor Group"),
        category: Zi.View,
        precondition: kMe.toNegated(),
        f1: !0
      });
    }
    async run(e, ...n) {
      t(e, !0, ...n);
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: FXt,
        title: xt(3668, "Unlock Editor Group"),
        precondition: kMe,
        category: Zi.View,
        f1: !0
      });
    }
    async run(e, ...n) {
      t(e, !1, ...n);
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: jbs,
    weight: 200,
    when: r9e.toNegated(),
    primary: Xl(wf, dt.Shift | Xe.Enter),
    mac: {
      primary: Xl(ag, dt.Shift | Xe.Enter)
    },
    handler: async (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.stickEditor(o);
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: Yng,
    weight: 200,
    when: ui.inDiffEditor,
    primary: Xl(wf, dt.Shift | Xe.KeyO),
    mac: {
      primary: Xl(ag, dt.Shift | Xe.KeyO)
    },
    handler: async e => {
      const n = e.get(mr),
        i = e.get(wa),
        r = n.activeEditor,
        s = n.activeTextEditorControl;
      if (!Gj(s) || !(r instanceof DP)) return;
      let o;
      return s.getOriginalEditor().hasTextFocus() ? o = r.original : o = r.modified, i.activeGroup.openEditor(o);
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: kxt,
    weight: 200,
    when: r9e,
    primary: Xl(wf, dt.Shift | Xe.Enter),
    mac: {
      primary: Xl(ag, dt.Shift | Xe.Enter)
    },
    handler: async (e, ...n) => {
      const i = l7(n, e.get(mr), e.get(wa), e.get(pp));
      for (const {
        group: r,
        editors: s
      } of i.groupedEditors) for (const o of s) r.unstickEditor(o);
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: fAl,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (e, ...n) => {
      const i = e.get(wa),
        r = e.get(Pl),
        o = l7(n, e.get(mr), i, e.get(pp)).groupedEditors[0]?.group;
      return o && i.activateGroup(o), r.quickAccess.show(l4e.PREFIX);
    }
  });
}
function oE0() {
  KT0(), YT0(), WT0(), XT0(), QT0(), tE0(), sE0(), iE0(), rE0(), ZT0(), JT0(), nE0();
}
var sDn,
  Sxt,
  Nbs,
  Lbs,
  lye,
  pAl,
  Obs,
  gDi,
  Jng,
  jMe,
  LVe,
  OVe,
  Fbs,
  mAl,
  Bbs,
  Ubs,
  FXt,
  fAl,
  vDi,
  jbs,
  kxt,
  _Di,
  wxt,
  _ct,
  Cxt,
  bct,
  bDi,
  $bs,
  eig,
  Hbs,
  gAl,
  vAl,
  _Al,
  tig,
  nig,
  iig,
  rig,
  sig,
  bAl,
  yDi,
  Wbs,
  yAl,
  SAl,
  kAl,
  yct,
  Sct,
  oig,
  wAl,
  CAl,
  $J = L({
    "editorCommands.js"() {
      "use strict";

      E(), Oa(), Yi(), Ri(), Eo(), Sn(), A0(), hf(), Lt(), Wm(), ss(), ds(), ur(), Vi(), dB(), kt(), NT(), g2(), kc(), Gu(), gss(), aDi(), eAl(), ug(), cd(), Fle(), OV(), oxt(), vxt(), Nd(), LF(), $o(), sh(), I9e(), j4(), Xng(), fDi(), c9e(), Iv(), Yqe(), sDn = "workbench.action.closeUnmodifiedEditors", Sxt = "workbench.action.closeEditorsInGroup", Nbs = "workbench.action.closeEditorsAndGroup", Lbs = "workbench.action.closeEditorsToTheRight", lye = "workbench.action.closeActiveEditor", pAl = "workbench.action.closeActivePinnedEditor", Obs = "workbench.action.closeGroup", gDi = "workbench.action.closeOtherEditors", Jng = ft.equals(Vqe, !0), jMe = "moveActiveEditor", LVe = "copyActiveEditor", OVe = "layoutEditorGroups", Fbs = "workbench.action.keepEditor", mAl = "workbench.action.toggleKeepEditors", Bbs = "workbench.action.toggleEditorGroupLock", Ubs = "workbench.action.lockEditorGroup", FXt = "workbench.action.unlockEditorGroup", fAl = "workbench.action.showEditorsInGroup", vDi = "workbench.action.reopenWithEditor", jbs = "workbench.action.pinEditor", kxt = "workbench.action.unpinEditor", _Di = "workbench.action.splitEditor", wxt = "workbench.action.splitEditorUp", _ct = "workbench.action.splitEditorDown", Cxt = "workbench.action.splitEditorLeft", bct = "workbench.action.splitEditorRight", bDi = "workbench.action.toggleMaximizeEditorGroup", $bs = "workbench.action.splitEditorInGroup", eig = "workbench.action.toggleSplitEditorInGroup", Hbs = "workbench.action.joinEditorInGroup", gAl = "workbench.action.toggleSplitEditorInGroupLayout", vAl = "workbench.action.focusFirstSideEditor", _Al = "workbench.action.focusSecondSideEditor", tig = "workbench.action.focusOtherSideEditor", nig = "workbench.action.focusLeftGroupWithoutWrap", iig = "workbench.action.focusRightGroupWithoutWrap", rig = "workbench.action.focusAboveGroupWithoutWrap", sig = "workbench.action.focusBelowGroupWithoutWrap", bAl = "workbench.action.openEditorAtIndex", yDi = "workbench.action.moveEditorToNewWindow", Wbs = "workbench.action.copyEditorToNewWindow", yAl = "workbench.action.moveEditorGroupToNewWindow", SAl = "workbench.action.copyEditorGroupToNewWindow", kAl = "workbench.action.newEmptyEditorWindow", yct = "_workbench.open", Sct = "_workbench.diff", oig = "_workbench.openWith", wAl = [_Di, lye, kxt, FXt, bDi], CAl = function (t) {
        return !(!Sg(t) || !Zo(t.to) || !Dv(t.by) && !Zo(t.by) || !Dv(t.value) && !ZR(t.value));
      };
    }
  }),
  jg,
  cye = L({
    "terminalStrings.js"() {
      "use strict";

      E(), Lt(), jg = {
        terminal: D(10622, null),
        new: D(10623, null),
        doNotShowAgain: D(10624, null),
        currentSessionCategory: D(10625, null),
        previousSessionCategory: D(10626, null),
        typeTask: D(10627, null),
        typeLocal: D(10628, null),
        actionCategory: xt(10631, "Terminal"),
        focus: xt(10632, "Focus Terminal"),
        focusAndHideAccessibleBuffer: xt(10633, "Focus Terminal and Hide Accessible Buffer"),
        kill: {
          ...xt(10634, "Kill Terminal"),
          short: D(10629, null)
        },
        moveToEditor: xt(10635, "Move Terminal into Editor Area"),
        moveIntoNewWindow: xt(10636, "Move Terminal into New Window"),
        moveToTerminalPanel: xt(10637, "Move Terminal into Panel"),
        changeIcon: xt(10638, "Change Icon..."),
        changeColor: xt(10639, "Change Color..."),
        split: {
          ...xt(10640, "Split Terminal"),
          short: D(10630, null)
        },
        unsplit: xt(10641, "Unsplit Terminal"),
        rename: xt(10642, "Rename..."),
        toggleSizeToContentWidth: xt(10643, "Toggle Size to Content Width"),
        focusHover: xt(10644, "Focus Hover"),
        newWithCwd: xt(10645, "Create New Terminal Starting in a Custom Working Directory"),
        renameWithArgs: xt(10646, "Rename the Currently Active Terminal"),
        scrollToPreviousCommand: xt(10647, "Scroll to Previous Command"),
        scrollToNextCommand: xt(10648, "Scroll to Next Command"),
        sendSequence: xt(10649, "Send Custom Sequence to Terminal")
      };
    }
  }),
  $Me,
  SDi = L({
    "marshallingIds.js"() {
      "use strict";

      E(), $Me = (t => (t[t.Uri = 1] = "Uri", t[t.Regexp = 2] = "Regexp", t[t.ScmResource = 3] = "ScmResource", t[t.ScmResourceGroup = 4] = "ScmResourceGroup", t[t.ScmProvider = 5] = "ScmProvider", t[t.CommentController = 6] = "CommentController", t[t.CommentThread = 7] = "CommentThread", t[t.CommentThreadInstance = 8] = "CommentThreadInstance", t[t.CommentThreadReply = 9] = "CommentThreadReply", t[t.CommentNode = 10] = "CommentNode", t[t.CommentThreadNode = 11] = "CommentThreadNode", t[t.TimelineActionContext = 12] = "TimelineActionContext", t[t.NotebookCellActionContext = 13] = "NotebookCellActionContext", t[t.NotebookActionContext = 14] = "NotebookActionContext", t[t.TerminalContext = 15] = "TerminalContext", t[t.TestItemContext = 16] = "TestItemContext", t[t.Date = 17] = "Date", t[t.TestMessageMenuArgs = 18] = "TestMessageMenuArgs", t[t.ChatViewContext = 19] = "ChatViewContext", t[t.LanguageModelToolResult = 20] = "LanguageModelToolResult", t[t.LanguageModelTextPart = 21] = "LanguageModelTextPart", t[t.LanguageModelPromptTsxPart = 22] = "LanguageModelPromptTsxPart", t[t.LanguageModelDataPart = 23] = "LanguageModelDataPart", t[t.LanguageModelThinkingPart = 24] = "LanguageModelThinkingPart", t))($Me || {});
    }
  });
function TAl(t, e, n, i, r, s) {
  const o = new rT(t, e),
    a = Pbn(i.getActions({
      shouldForwardArgs: !0
    }));
  s && a.push(...s);
  const l = n ? Tte(n).map(u => new oDn(u)) : [],
    c = new Gbs();
  r.showContextMenu({
    actionRunner: c,
    getAnchor: () => o,
    getActions: () => a,
    getActionsContext: () => l,
    onHide: () => c.dispose()
  });
}
var oDn,
  Gbs,
  aDn = L({
    "terminalContextMenu.js"() {
      "use strict";

      E(), l2(), gu(), ho(), SDi(), RC(), oDn = class {
        constructor(t) {
          this.instanceId = t.instanceId;
        }
        toJSON() {
          return {
            $mid: $Me.TerminalContext,
            instanceId: this.instanceId
          };
        }
      }, Gbs = class extends EY {
        async runAction(t, e) {
          if (Array.isArray(e) && e.every(n => n instanceof oDn)) {
            await t.run(e?.[0], e);
            return;
          }
          return super.runAction(t, e);
        }
      };
    }
  });
function aE0() {
  for (const t in zbs) {
    const e = zbs[t],
      n = t.substring(13);
    HJ[e.index] = bn(t, e.defaults, D(10441, null, n));
  }
}