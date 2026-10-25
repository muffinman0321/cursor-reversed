async function s2g(t, e, n, i, r, s, o) {
  const a = r2g(i),
    c = [...CNi, ...a].find(h => h.id === t);
  if (!c) return;
  const d = s.activeEditor instanceof AS;
  i.store(SNi, c.id, -1, 0), await HR0(c.state, e, n, i, r, o), d && (await $R0(s));
}
async function $R0(t) {
  const e = t.getEditors(0);
  for (const {
    editor: n,
    groupId: i
  } of e) if (!(n instanceof AS)) {
    await t.openEditor(n, {
      preserveFocus: !1
    }, i);
    return;
  }
}
async function HR0(t, e, n, i, r, s) {
  const o = e.isVisible("workbench.parts.unifiedsidebar"),
    a = s ? !1 : t.agentsVisible;
  if (o !== a && e.setPartHidden(!a, "workbench.parts.unifiedsidebar"), e.isVisible("workbench.parts.auxiliarybar") !== t.chatVisible && (await n.executeCommand(bQt.ID)), e.isVisible("workbench.parts.editor", Ut) !== t.editorsVisible) {
    const h = !t.editorsVisible;
    await e.setUnifiedMaximizeState(h, {
      skipHideSidebar: !0
    });
  }
  e.isVisible("workbench.parts.panel") !== t.panelVisible && (await n.executeCommand(_Qt.ID)), e.isVisible("workbench.parts.sidebar") !== t.sidebarVisible && (await n.executeCommand(OX.ID)), await r.setUnifiedSidebarLocation(t.sidebarLocation), t.partWidths && WR0(t, e);
}
function WR0(t, e) {
  const n = t.partWidths;
  if (n) {
    if (n.agents && t.agentsVisible) {
      const i = e.getSize("workbench.parts.unifiedsidebar");
      e.setSize("workbench.parts.unifiedsidebar", {
        width: n.agents,
        height: i.height
      });
    }
    if (n.chat && t.chatVisible) {
      const i = e.getSize("workbench.parts.auxiliarybar");
      e.setSize("workbench.parts.auxiliarybar", {
        width: n.chat,
        height: i.height
      });
    }
    if (n.editors && t.editorsVisible) {
      const i = e.getSize("workbench.parts.editor");
      e.setSize("workbench.parts.editor", {
        width: n.editors,
        height: i.height
      });
    }
    if (n.panel && t.panelVisible) {
      const i = e.getSize("workbench.parts.panel");
      e.setSize("workbench.parts.panel", {
        width: n.panel,
        height: i.height
      });
    }
    if (n.sidebar && t.sidebarVisible) {
      const i = e.getSize("workbench.parts.sidebar");
      e.setSize("workbench.parts.sidebar", {
        width: n.sidebar,
        height: i.height
      });
    }
  }
}
var o2g,
  a2g,
  ENl,
  l2g,
  c2g,
  u2g,
  d2g,
  INl,
  CNi,
  h2g = L({
    "layoutSwitcherOverlay.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ut(), qn(), Ns(), Ri(), Rr(), Lt(), kt(), zB(), wr(), WRg(), zIt(), Vo(), yNl(), nks(), kNi(), oAt(), RR0(), qRg(), PR0(), o2g = Ct("<div class=layout-switcher-overlay__separator>"), a2g = Ct("<div class=layout-switcher-overlay><div class=layout-switcher-overlay__backdrop></div><div class=layout-switcher-overlay__container>"), ENl = Ct("<div><div class=layout-switcher-overlay__icon-wrapper></div><span class=layout-switcher-overlay__label>"), l2g = Ct('<div class="layout-preview-icon__container layout-preview-icon--large"><div class="layout-preview-icon__wrapper layout-preview-icon__wrapper--window"><div class="layout-preview-icon__inner layout-preview-icon__inner--window"><div class=layout-preview-icon__window-stack><div class="layout-preview-icon__window-frame layout-preview-icon__window-frame--back"></div><div class="layout-preview-icon__window-frame layout-preview-icon__window-frame--front"><div class=layout-preview-icon__window-titlebar></div><div class=layout-preview-icon__window-content><svg class=layout-preview-icon__cursor-logo viewBox="-30 -66 583 665"fill=none><path d=M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z fill="rgba(60, 60, 70, 0.6)">'), c2g = 112, u2g = 40, d2g = 17, INl = 2, CNi = [{
        id: "default-agent",
        name: D(3163, null),
        state: i2g("default-agent"),
        type: "default"
      }, {
        id: "default-editor",
        name: D(3164, null),
        state: i2g("default-editor"),
        type: "default"
      }];
    }
  });
function GR0(t) {
  return t.iconA !== void 0;
}