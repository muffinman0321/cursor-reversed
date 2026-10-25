var pbs,
  Itg,
  Txl,
  xtg,
  cct,
  Exl,
  Atg,
  SC0,
  mbs,
  Rtg,
  fbs,
  Ptg,
  nDi,
  Mtg,
  iDi,
  Dtg,
  rDi,
  Ntg,
  Ltg,
  kC0,
  wC0,
  gbs,
  Otg,
  CC0,
  KMn,
  vbs,
  Ftg,
  Btg,
  Ixl,
  _bs,
  Utg,
  TC0,
  xxl,
  jtg,
  $tg,
  Htg,
  bbs,
  xXt,
  Wtg,
  Gtg,
  qtg,
  ztg,
  Vtg,
  Ktg,
  EC0,
  IC0,
  xC0,
  uct,
  AC0,
  Ytg,
  Xtg,
  Axl,
  RC0,
  PC0,
  MC0,
  DC0,
  xVe,
  YMn,
  NC0,
  LC0,
  OC0,
  FC0,
  BC0,
  Rxl,
  UC0,
  jC0,
  $C0,
  Qtg,
  HC0,
  WC0,
  GC0,
  Pxl,
  lxt,
  Ztg,
  Mxl,
  Dxl,
  Jtg,
  Nxl,
  eng,
  dct,
  hct,
  cxt,
  Lxl,
  qC0,
  Oxl,
  Fxl,
  zC0,
  pct,
  k9e,
  tng,
  uxt,
  Bxl,
  Uxl,
  nng,
  ing,
  VC0,
  jxl,
  ybs,
  rng,
  sng,
  ong,
  ang,
  lng,
  cng,
  ung,
  KC0,
  YC0,
  dng,
  hng,
  XC0,
  QC0,
  ZC0,
  JC0,
  eT0,
  tT0,
  nT0,
  iT0,
  NMe,
  sDi,
  dxt,
  rT0,
  png,
  $xl,
  oDi,
  mng,
  fng,
  Hxl,
  sT0,
  gng,
  vng,
  _ng,
  LMe,
  Sbs,
  XMn,
  bng,
  Wxl,
  yng,
  Gxl,
  oT0,
  aT0,
  lT0,
  cT0,
  uT0,
  dT0,
  hT0,
  pT0,
  mT0,
  Sng,
  kng,
  fT0,
  AXt,
  gT0,
  wng,
  qxl,
  vT0,
  _T0,
  bT0,
  yT0,
  zxl,
  Vxl,
  L2 = L({
    "theme.js"() {
      "use strict";

      E(), Lt(), Ip(), pb(), SE(), pbs = bn("tab.activeBackground", Jk, D(4361, null)), Itg = bn("tab.unfocusedActiveBackground", pbs, D(4362, null)), Txl = bn("tab.inactiveBackground", {
        dark: "#2D2D2D",
        light: "#ECECEC",
        hcDark: null,
        hcLight: null
      }, D(4363, null)), xtg = bn("tab.unfocusedInactiveBackground", Txl, D(4364, null)), cct = bn("tab.activeForeground", {
        dark: hs.white,
        light: "#333333",
        hcDark: hs.white,
        hcLight: "#292929"
      }, D(4365, null)), Exl = bn("tab.inactiveForeground", {
        dark: lu(cct, .5),
        light: lu(cct, .7),
        hcDark: hs.white,
        hcLight: "#292929"
      }, D(4366, null)), Atg = bn("tab.unfocusedActiveForeground", {
        dark: lu(cct, .5),
        light: lu(cct, .7),
        hcDark: hs.white,
        hcLight: "#292929"
      }, D(4367, null)), SC0 = bn("tab.unfocusedInactiveForeground", {
        dark: lu(Exl, .5),
        light: lu(Exl, .5),
        hcDark: hs.white,
        hcLight: "#292929"
      }, D(4368, null)), mbs = bn("tab.hoverBackground", null, D(4369, null)), Rtg = bn("tab.unfocusedHoverBackground", {
        dark: lu(mbs, .5),
        light: lu(mbs, .7),
        hcDark: null,
        hcLight: null
      }, D(4370, null)), fbs = bn("tab.hoverForeground", null, D(4371, null)), Ptg = bn("tab.unfocusedHoverForeground", {
        dark: lu(fbs, .5),
        light: lu(fbs, .5),
        hcDark: null,
        hcLight: null
      }, D(4372, null)), nDi = bn("tab.border", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: Id,
        hcLight: Id
      }, D(4373, null)), Mtg = bn("tab.lastPinnedBorder", {
        dark: Gai,
        light: Gai,
        hcDark: Id,
        hcLight: Id
      }, D(4374, null)), iDi = bn("tab.activeBorder", null, D(4375, null)), Dtg = bn("tab.unfocusedActiveBorder", {
        dark: lu(iDi, .5),
        light: lu(iDi, .7),
        hcDark: null,
        hcLight: null
      }, D(4376, null)), rDi = bn("tab.activeBorderTop", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: "#B5200D"
      }, D(4377, null)), Ntg = bn("tab.unfocusedActiveBorderTop", {
        dark: lu(rDi, .5),
        light: lu(rDi, .7),
        hcDark: null,
        hcLight: "#B5200D"
      }, D(4378, null)), Ltg = bn("tab.selectedBorderTop", rDi, D(4379, null)), kC0 = bn("tab.selectedBackground", pbs, D(4380, null)), wC0 = bn("tab.selectedForeground", cct, D(4381, null)), gbs = bn("tab.hoverBorder", null, D(4382, null)), Otg = bn("tab.unfocusedHoverBorder", {
        dark: lu(gbs, .5),
        light: lu(gbs, .7),
        hcDark: null,
        hcLight: Id
      }, D(4383, null)), CC0 = bn("tab.dragAndDropBorder", {
        dark: cct,
        light: cct,
        hcDark: xk,
        hcLight: xk
      }, D(4384, null)), KMn = bn("tab.activeModifiedBorder", {
        dark: "#3399CC",
        light: "#33AAEE",
        hcDark: null,
        hcLight: Id
      }, D(4385, null)), vbs = bn("tab.inactiveModifiedBorder", {
        dark: lu(KMn, .5),
        light: lu(KMn, .5),
        hcDark: hs.white,
        hcLight: Id
      }, D(4386, null)), Ftg = bn("tab.unfocusedActiveModifiedBorder", {
        dark: lu(KMn, .5),
        light: lu(KMn, .7),
        hcDark: hs.white,
        hcLight: Id
      }, D(4387, null)), Btg = bn("tab.unfocusedInactiveModifiedBorder", {
        dark: lu(vbs, .5),
        light: lu(vbs, .5),
        hcDark: hs.white,
        hcLight: Id
      }, D(4388, null)), Ixl = bn("tab.worktreeBorder", {
        dark: lu(Kte, .4),
        light: lu(Kte, .4),
        hcDark: Kte,
        hcLight: Kte
      }, D(4389, null)), _bs = bn("editorPane.background", Jk, D(4390, null)), Utg = bn("editorGroup.emptyBackground", null, D(4391, null)), TC0 = bn("editorGroup.focusedEmptyBorder", {
        dark: null,
        light: null,
        hcDark: rhe,
        hcLight: rhe
      }, D(4392, null)), xxl = bn("editorGroupHeader.tabsBackground", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: null,
        hcLight: null
      }, D(4393, null)), jtg = bn("editorGroupHeader.tabsBorder", null, D(4394, null)), $tg = bn("editorGroupHeader.noTabsBackground", Jk, D(4395, null)), Htg = bn("editorGroupHeader.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4396, null)), bbs = bn("editorGroup.border", {
        dark: "#444444",
        light: "#E7E7E7",
        hcDark: Id,
        hcLight: Id
      }, D(4397, null)), xXt = bn("editorGroup.dropBackground", {
        dark: hs.fromHex("#53595D").transparent(.5),
        light: hs.fromHex("#2677CB").transparent(.18),
        hcDark: null,
        hcLight: hs.fromHex("#0F4A85").transparent(.5)
      }, D(4398, null)), Wtg = bn("editorGroup.dropIntoPromptForeground", Vyt, D(4399, null)), Gtg = bn("editorGroup.dropIntoPromptBackground", _Z, D(4400, null)), qtg = bn("editorGroup.dropIntoPromptBorder", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4401, null)), ztg = bn("sideBySideEditor.horizontalBorder", bbs, D(4402, null)), Vtg = bn("sideBySideEditor.verticalBorder", bbs, D(4403, null)), Ktg = bn("outputView.background", null, D(4404, null)), bn("outputViewStickyScroll.background", Ktg, D(4405, null)), EC0 = bn("banner.background", {
        dark: Dve,
        light: M8(Dve, .3),
        hcDark: Dve,
        hcLight: Dve
      }, D(4406, null)), IC0 = bn("banner.foreground", gnt, D(4407, null)), xC0 = bn("banner.iconForeground", c0e, D(4408, null)), uct = bn("statusBar.foreground", {
        dark: "#FFFFFF",
        light: "#FFFFFF",
        hcDark: "#FFFFFF",
        hcLight: bD
      }, D(4409, null)), AC0 = bn("statusBar.noFolderForeground", uct, D(4410, null)), Ytg = bn("statusBar.background", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: null,
        hcLight: null
      }, D(4411, null)), Xtg = bn("statusBar.noFolderBackground", {
        dark: "#68217A",
        light: "#68217A",
        hcDark: null,
        hcLight: null
      }, D(4412, null)), Axl = bn("statusBar.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4413, null)), RC0 = bn("statusBar.focusBorder", {
        dark: uct,
        light: uct,
        hcDark: null,
        hcLight: uct
      }, D(4414, null)), PC0 = bn("statusBar.noFolderBorder", Axl, D(4415, null)), MC0 = bn("statusBarItem.activeBackground", {
        dark: hs.white.transparent(.18),
        light: hs.white.transparent(.18),
        hcDark: hs.white.transparent(.18),
        hcLight: hs.black.transparent(.18)
      }, D(4416, null)), DC0 = bn("statusBarItem.focusBorder", {
        dark: uct,
        light: uct,
        hcDark: null,
        hcLight: xk
      }, D(4417, null)), xVe = bn("statusBarItem.hoverBackground", {
        dark: hs.white.transparent(.12),
        light: hs.white.transparent(.12),
        hcDark: hs.white.transparent(.12),
        hcLight: hs.black.transparent(.12)
      }, D(4418, null)), YMn = bn("statusBarItem.hoverForeground", uct, D(4419, null)), NC0 = bn("statusBarItem.compactHoverBackground", {
        dark: hs.white.transparent(.2),
        light: hs.white.transparent(.2),
        hcDark: hs.white.transparent(.2),
        hcLight: hs.black.transparent(.2)
      }, D(4420, null)), LC0 = bn("statusBarItem.prominentForeground", uct, D(4421, null)), OC0 = bn("statusBarItem.prominentBackground", hs.black.transparent(.5), D(4422, null)), FC0 = bn("statusBarItem.prominentHoverForeground", YMn, D(4423, null)), BC0 = bn("statusBarItem.prominentHoverBackground", xVe, D(4424, null)), Rxl = bn("statusBarItem.errorBackground", {
        dark: M8(FKo, .4),
        light: M8(FKo, .4),
        hcDark: null,
        hcLight: "#B5200D"
      }, D(4425, null)), UC0 = bn("statusBarItem.errorForeground", hs.white, D(4426, null)), jC0 = bn("statusBarItem.errorHoverForeground", YMn, D(4427, null)), $C0 = bn("statusBarItem.errorHoverBackground", xVe, D(4428, null)), Qtg = bn("statusBarItem.warningBackground", {
        dark: M8(Kte, .4),
        light: M8(Kte, .4),
        hcDark: null,
        hcLight: "#895503"
      }, D(4429, null)), HC0 = bn("statusBarItem.warningForeground", hs.white, D(4430, null)), WC0 = bn("statusBarItem.warningHoverForeground", YMn, D(4431, null)), GC0 = bn("statusBarItem.warningHoverBackground", xVe, D(4432, null)), Pxl = bn("activityBar.background", {
        dark: "#333333",
        light: "#2C2C2C",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, D(4433, null)), lxt = bn("activityBar.foreground", {
        dark: hs.white,
        light: hs.white,
        hcDark: hs.white,
        hcLight: bD
      }, D(4434, null)), Ztg = bn("activityBar.inactiveForeground", {
        dark: lu(lxt, .4),
        light: lu(lxt, .4),
        hcDark: hs.white,
        hcLight: bD
      }, D(4435, null)), Mxl = bn("activityBar.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4436, null)), Dxl = bn("activityBar.activeBorder", {
        dark: lxt,
        light: lxt,
        hcDark: Id,
        hcLight: Id
      }, D(4437, null)), Jtg = bn("activityBar.activeFocusBorder", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: "#B5200D"
      }, D(4438, null)), Nxl = bn("activityBar.activeBackground", null, D(4439, null)), eng = bn("activityBar.dropBorder", {
        dark: lxt,
        light: lxt,
        hcDark: null,
        hcLight: null
      }, D(4440, null)), dct = bn("activityBarBadge.background", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: "#000000",
        hcLight: "#0F4A85"
      }, D(4441, null)), hct = bn("activityBarBadge.foreground", hs.white, D(4442, null)), cxt = bn("activityBarTop.foreground", {
        dark: "#E7E7E7",
        light: "#424242",
        hcDark: hs.white,
        hcLight: bD
      }, D(4443, null)), Lxl = bn("activityBarTop.activeBorder", {
        dark: cxt,
        light: cxt,
        hcDark: Id,
        hcLight: "#B5200D"
      }, D(4444, null)), qC0 = bn("activityBarTop.activeBackground", null, D(4445, null)), Oxl = bn("activityBarTop.inactiveForeground", {
        dark: lu(cxt, .6),
        light: lu(cxt, .75),
        hcDark: hs.white,
        hcLight: bD
      }, D(4446, null)), Fxl = bn("activityBarTop.dropBorder", cxt, D(4447, null)), zC0 = bn("activityBarTop.background", null, D(4448, null)), pct = bn("panel.background", Jk, D(4449, null)), k9e = bn("panel.border", {
        dark: hs.fromHex("#808080").transparent(.35),
        light: hs.fromHex("#808080").transparent(.35),
        hcDark: Id,
        hcLight: Id
      }, D(4450, null)), tng = bn("panelTitle.border", {
        dark: null,
        light: null,
        hcDark: k9e,
        hcLight: k9e
      }, D(4451, null)), uxt = bn("panelTitle.activeForeground", {
        dark: "#E7E7E7",
        light: "#424242",
        hcDark: hs.white,
        hcLight: bD
      }, D(4452, null)), Bxl = bn("panelTitle.inactiveForeground", {
        dark: lu(uxt, .6),
        light: lu(uxt, .75),
        hcDark: hs.white,
        hcLight: bD
      }, D(4453, null)), Uxl = bn("panelTitle.activeBorder", {
        dark: uxt,
        light: uxt,
        hcDark: Id,
        hcLight: "#B5200D"
      }, D(4454, null)), nng = bn("panelTitleBadge.background", dct, D(4455, null)), ing = bn("panelTitleBadge.foreground", hct, D(4456, null)), VC0 = bn("panelInput.border", {
        dark: Qyt,
        light: hs.fromHex("#ddd"),
        hcDark: Qyt,
        hcLight: Qyt
      }, D(4457, null)), jxl = bn("panel.dropBorder", uxt, D(4458, null)), ybs = bn("panelSection.dropBackground", xXt, D(4459, null)), rng = bn("panelSectionHeader.background", {
        dark: hs.fromHex("#808080").transparent(.2),
        light: hs.fromHex("#808080").transparent(.2),
        hcDark: null,
        hcLight: null
      }, D(4460, null)), sng = bn("panelSectionHeader.foreground", null, D(4461, null)), ong = bn("panelSectionHeader.border", Id, D(4462, null)), ang = bn("panelSection.border", k9e, D(4463, null)), lng = bn("panelStickyScroll.background", pct, D(4464, null)), cng = bn("panelStickyScroll.border", null, D(4465, null)), ung = bn("panelStickyScroll.shadow", oHe, D(4466, null)), KC0 = bn("profileBadge.background", {
        dark: "#4D4D4D",
        light: "#C4C4C4",
        hcDark: hs.white,
        hcLight: hs.black
      }, D(4467, null)), YC0 = bn("profileBadge.foreground", {
        dark: hs.white,
        light: "#333333",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(4468, null)), dng = bn("statusBarItem.remoteBackground", dct, D(4469, null)), hng = bn("statusBarItem.remoteForeground", hct, D(4470, null)), XC0 = bn("statusBarItem.remoteHoverForeground", YMn, D(4471, null)), QC0 = bn("statusBarItem.remoteHoverBackground", {
        dark: xVe,
        light: xVe,
        hcDark: xVe,
        hcLight: null
      }, D(4472, null)), ZC0 = bn("statusBarItem.offlineBackground", "#6c1717", D(4473, null)), JC0 = bn("statusBarItem.offlineForeground", hng, D(4474, null)), eT0 = bn("statusBarItem.offlineHoverForeground", YMn, D(4475, null)), tT0 = bn("statusBarItem.offlineHoverBackground", {
        dark: xVe,
        light: xVe,
        hcDark: xVe,
        hcLight: null
      }, D(4476, null)), nT0 = bn("extensionBadge.remoteBackground", dct, D(4477, null)), iT0 = bn("extensionBadge.remoteForeground", hct, D(4478, null)), NMe = bn("sideBar.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, D(4479, null)), sDi = bn("sideBar.foreground", null, D(4480, null)), dxt = bn("sideBar.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4481, null)), rT0 = bn("sideBarTitle.background", NMe, D(4482, null)), png = bn("sideBarTitle.foreground", sDi, D(4483, null)), $xl = bn("sideBarTitle.border", {
        dark: null,
        light: null,
        hcDark: dxt,
        hcLight: dxt
      }, D(4484, null)), oDi = bn("sideBar.dropBackground", xXt, D(4485, null)), mng = bn("sideBarSectionHeader.background", {
        dark: hs.fromHex("#808080").transparent(.2),
        light: hs.fromHex("#808080").transparent(.2),
        hcDark: null,
        hcLight: null
      }, D(4486, null)), fng = bn("sideBarSectionHeader.foreground", sDi, D(4487, null)), Hxl = bn("sideBarSectionHeader.border", Id, D(4488, null)), sT0 = bn("sideBarActivityBarTop.border", Hxl, D(4489, null)), gng = bn("sideBarStickyScroll.background", NMe, D(4490, null)), vng = bn("sideBarStickyScroll.border", null, D(4491, null)), _ng = bn("sideBarStickyScroll.shadow", oHe, D(4492, null)), LMe = bn("titleBar.activeForeground", {
        dark: "#CCCCCC",
        light: "#333333",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, D(4493, null)), Sbs = bn("titleBar.inactiveForeground", {
        dark: lu(LMe, .6),
        light: lu(LMe, .6),
        hcDark: null,
        hcLight: "#292929"
      }, D(4494, null)), XMn = bn("titleBar.activeBackground", {
        dark: "#3C3C3C",
        light: "#DDDDDD",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, D(4495, null)), bng = bn("titleBar.inactiveBackground", {
        dark: lu(XMn, .6),
        light: lu(XMn, .6),
        hcDark: null,
        hcLight: null
      }, D(4496, null)), Wxl = bn("titleBar.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4497, null)), yng = bn("menubar.selectionForeground", LMe, D(4498, null)), Gxl = bn("menubar.selectionBackground", {
        dark: Nai,
        light: Nai,
        hcDark: null,
        hcLight: null
      }, D(4499, null)), oT0 = bn("menubar.selectionBorder", {
        dark: null,
        light: null,
        hcDark: xk,
        hcLight: xk
      }, D(4500, null)), aT0 = bn("commandCenter.foreground", LMe, D(4501, null), !1), lT0 = bn("commandCenter.activeForeground", yng, D(4502, null), !1), cT0 = bn("commandCenter.inactiveForeground", Sbs, D(4503, null), !1), uT0 = bn("commandCenter.background", {
        dark: hs.white.transparent(.05),
        hcDark: null,
        light: hs.black.transparent(.05),
        hcLight: null
      }, D(4504, null), !1), dT0 = bn("commandCenter.activeBackground", {
        dark: hs.white.transparent(.08),
        hcDark: Gxl,
        light: hs.black.transparent(.08),
        hcLight: Gxl
      }, D(4505, null), !1), hT0 = bn("commandCenter.border", {
        dark: lu(LMe, .2),
        hcDark: Id,
        light: lu(LMe, .2),
        hcLight: Id
      }, D(4506, null), !1), pT0 = bn("commandCenter.activeBorder", {
        dark: lu(LMe, .3),
        hcDark: LMe,
        light: lu(LMe, .3),
        hcLight: LMe
      }, D(4507, null), !1), mT0 = bn("commandCenter.inactiveBorder", lu(Sbs, .25), D(4508, null), !1), Sng = bn("notificationCenter.border", {
        dark: Yyt,
        light: Yyt,
        hcDark: Id,
        hcLight: Id
      }, D(4509, null)), kng = bn("notificationToast.border", {
        dark: Yyt,
        light: Yyt,
        hcDark: Id,
        hcLight: Id
      }, D(4510, null)), fT0 = bn("notifications.foreground", Vyt, D(4511, null)), AXt = bn("notifications.background", _Z, D(4512, null)), gT0 = bn("notificationLink.foreground", P7t, D(4513, null)), wng = bn("notificationCenterHeader.foreground", null, D(4514, null)), qxl = bn("notificationCenterHeader.background", {
        dark: QAe(AXt, .3),
        light: M8(AXt, .05),
        hcDark: AXt,
        hcLight: AXt
      }, D(4515, null)), vT0 = bn("notifications.border", qxl, D(4516, null)), _T0 = bn("notificationsErrorIcon.foreground", L7t, D(4517, null)), bT0 = bn("notificationsWarningIcon.foreground", Kte, D(4518, null)), yT0 = bn("notificationsInfoIcon.foreground", c0e, D(4519, null)), zxl = bn("window.activeBorder", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4520, null)), Vxl = bn("window.inactiveBorder", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(4521, null));
    }
  }),
  AVe,
  RXt = L({
    "editorWithViewState.js"() {
      "use strict";

      E(), qt(), cd(), BJ(), er(), kt(), jl(), mT(), Nd(), $o(), Ve(), AVe = class extends xX {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, e, o, r), this.instantiationService = i, this.textResourceConfigurationService = s, this.editorService = a, this.editorGroupService = l, this.groupListener = this._register(new ei()), this.viewState = this.getEditorMemento(l, s, n, 100);
        }
        setEditorVisible(t) {
          this.groupListener.value = this.group.onWillCloseEditor(e => this.onWillCloseEditor(e)), super.setEditorVisible(t);
        }
        onWillCloseEditor(t) {
          const e = t.editor;
          e === this.input && this.updateEditorViewState(e);
        }
        clearInput() {
          this.updateEditorViewState(this.input), super.clearInput();
        }
        saveState() {
          this.updateEditorViewState(this.input), super.saveState();
        }
        updateEditorViewState(t) {
          if (!t || !this.tracksEditorViewState(t)) return;
          const e = this.toEditorViewStateResource(t);
          e && (this.tracksDisposedEditorViewState() || (this.editorViewStateDisposables || (this.editorViewStateDisposables = new Map()), !this.editorViewStateDisposables.has(t) && !t.isDisposed() && this.editorViewStateDisposables.set(t, sn.once(t.onWillDispose)(() => {
            this.clearEditorViewState(e, this.group), this.editorViewStateDisposables?.delete(t);
          }))), t.isDisposed() && !this.tracksDisposedEditorViewState() || !this.shouldRestoreEditorViewState(t) && !this.group.contains(t) ? this.clearEditorViewState(e, this.group) : t.isDisposed() || this.saveEditorViewState(e));
        }
        shouldRestoreEditorViewState(t, e) {
          return e?.newInGroup ? this.textResourceConfigurationService.getValue($m.getOriginalUri(t, {
            supportSideBySide: Mm.PRIMARY
          }), "workbench.editor.restoreViewState") !== !1 : !0;
        }
        getViewState() {
          const t = this.input;
          if (!t || !this.tracksEditorViewState(t)) return;
          const e = this.toEditorViewStateResource(t);
          if (e) return this.computeEditorViewState(e);
        }
        saveEditorViewState(t) {
          const e = this.computeEditorViewState(t);
          e && this.viewState.saveEditorState(this.group, t, e);
        }
        loadEditorViewState(t, e) {
          if (!t || !this.tracksEditorViewState(t) || !this.shouldRestoreEditorViewState(t, e)) return;
          const n = this.toEditorViewStateResource(t);
          if (n) return this.viewState.loadEditorState(this.group, n);
        }
        moveEditorViewState(t, e, n) {
          return this.viewState.moveEditorState(t, e, n);
        }
        clearEditorViewState(t, e) {
          this.viewState.clearEditorState(t, e);
        }
        dispose() {
          if (super.dispose(), this.editorViewStateDisposables) {
            for (const [, t] of this.editorViewStateDisposables) t.dispose();
            this.editorViewStateDisposables = void 0;
          }
        }
        tracksDisposedEditorViewState() {
          return !1;
        }
      }, AVe = Ae([F(3, _n), F(4, yi), F(5, ew), F(6, Ul), F(7, mr), F(8, wa)], AVe);
    }
  });
function ST0(t) {
  const e = t;
  return typeof e?.primary == "object" && typeof e.secondary == "object";
}