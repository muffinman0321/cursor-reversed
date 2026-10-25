var _ur,
  Mip,
  A6o,
  Dip,
  oHe,
  R6o,
  Pip,
  vV_,
  bur,
  Lip,
  yur,
  Nip,
  k8n,
  Oip,
  w8n,
  Fip,
  C8n,
  Bip,
  Uip,
  _V_,
  bV_,
  Sur,
  $ip,
  yV_,
  LXt,
  kur,
  Hip,
  Wip,
  M6o,
  NXt,
  Gip,
  SV_,
  D6o,
  jip,
  Vip,
  qip,
  wur,
  EEt,
  zip,
  Kip,
  Yip,
  Xip,
  Zip,
  Qip,
  kV_,
  wV_,
  CV_,
  Ipe,
  Jip,
  P6o,
  L6o,
  T8n,
  erp,
  trp,
  TV_,
  nrp,
  KEe,
  OXt,
  irp,
  EV_,
  IV_,
  xV_,
  AV_,
  N6o,
  RV_,
  MV_,
  DV_,
  rrp,
  PV_,
  LV_,
  NV_,
  O6o,
  Grt,
  srp,
  F6o,
  B6o,
  orp,
  U6o,
  arp,
  aHe,
  cHe,
  jrt,
  $6o,
  OV_,
  H6o,
  W6o,
  FV_,
  w2e,
  Az,
  crp,
  Vrt,
  G6o,
  j6o,
  lrp,
  urp,
  BV_,
  V6o,
  Cur,
  drp,
  hrp,
  prp,
  q6o,
  mrp,
  grp,
  frp,
  UV_,
  $V_,
  vrp,
  _rp,
  HV_,
  WV_,
  GV_,
  jV_,
  VV_,
  qV_,
  brp,
  yrp,
  cj,
  FXt,
  C2e,
  zV_,
  Srp,
  z6o,
  IEt,
  krp,
  wrp,
  K6o,
  KV_,
  Crp,
  Trp,
  Erp,
  Pye,
  Tur,
  BXt,
  Irp,
  Y6o,
  xrp,
  X6o,
  YV_,
  XV_,
  ZV_,
  QV_,
  Arp,
  JV_,
  eq_,
  tq_,
  nq_,
  Rrp,
  Mrp,
  iq_,
  xEt,
  rq_,
  Drp,
  Z6o,
  sq_,
  oq_,
  aq_,
  cq_,
  Q6o,
  J6o,
  My = W({
    "theme.js"() {
      "use strict";

      I(), ut(), oc(), Tm(), yC(), _ur = Nt("tab.activeBackground", Fh, k(4361, null)), Mip = Nt("tab.unfocusedActiveBackground", _ur, k(4362, null)), A6o = Nt("tab.inactiveBackground", {
        dark: "#2D2D2D",
        light: "#ECECEC",
        hcDark: null,
        hcLight: null
      }, k(4363, null)), Dip = Nt("tab.unfocusedInactiveBackground", A6o, k(4364, null)), oHe = Nt("tab.activeForeground", {
        dark: Ri.white,
        light: "#333333",
        hcDark: Ri.white,
        hcLight: "#292929"
      }, k(4365, null)), R6o = Nt("tab.inactiveForeground", {
        dark: pa(oHe, .5),
        light: pa(oHe, .7),
        hcDark: Ri.white,
        hcLight: "#292929"
      }, k(4366, null)), Pip = Nt("tab.unfocusedActiveForeground", {
        dark: pa(oHe, .5),
        light: pa(oHe, .7),
        hcDark: Ri.white,
        hcLight: "#292929"
      }, k(4367, null)), vV_ = Nt("tab.unfocusedInactiveForeground", {
        dark: pa(R6o, .5),
        light: pa(R6o, .5),
        hcDark: Ri.white,
        hcLight: "#292929"
      }, k(4368, null)), bur = Nt("tab.hoverBackground", null, k(4369, null)), Lip = Nt("tab.unfocusedHoverBackground", {
        dark: pa(bur, .5),
        light: pa(bur, .7),
        hcDark: null,
        hcLight: null
      }, k(4370, null)), yur = Nt("tab.hoverForeground", null, k(4371, null)), Nip = Nt("tab.unfocusedHoverForeground", {
        dark: pa(yur, .5),
        light: pa(yur, .5),
        hcDark: null,
        hcLight: null
      }, k(4372, null)), k8n = Nt("tab.border", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: hc,
        hcLight: hc
      }, k(4373, null)), Oip = Nt("tab.lastPinnedBorder", {
        dark: Wbn,
        light: Wbn,
        hcDark: hc,
        hcLight: hc
      }, k(4374, null)), w8n = Nt("tab.activeBorder", null, k(4375, null)), Fip = Nt("tab.unfocusedActiveBorder", {
        dark: pa(w8n, .5),
        light: pa(w8n, .7),
        hcDark: null,
        hcLight: null
      }, k(4376, null)), C8n = Nt("tab.activeBorderTop", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: "#B5200D"
      }, k(4377, null)), Bip = Nt("tab.unfocusedActiveBorderTop", {
        dark: pa(C8n, .5),
        light: pa(C8n, .7),
        hcDark: null,
        hcLight: "#B5200D"
      }, k(4378, null)), Uip = Nt("tab.selectedBorderTop", C8n, k(4379, null)), _V_ = Nt("tab.selectedBackground", _ur, k(4380, null)), bV_ = Nt("tab.selectedForeground", oHe, k(4381, null)), Sur = Nt("tab.hoverBorder", null, k(4382, null)), $ip = Nt("tab.unfocusedHoverBorder", {
        dark: pa(Sur, .5),
        light: pa(Sur, .7),
        hcDark: null,
        hcLight: hc
      }, k(4383, null)), yV_ = Nt("tab.dragAndDropBorder", {
        dark: oHe,
        light: oHe,
        hcDark: qb,
        hcLight: qb
      }, k(4384, null)), LXt = Nt("tab.activeModifiedBorder", {
        dark: "#3399CC",
        light: "#33AAEE",
        hcDark: null,
        hcLight: hc
      }, k(4385, null)), kur = Nt("tab.inactiveModifiedBorder", {
        dark: pa(LXt, .5),
        light: pa(LXt, .5),
        hcDark: Ri.white,
        hcLight: hc
      }, k(4386, null)), Hip = Nt("tab.unfocusedActiveModifiedBorder", {
        dark: pa(LXt, .5),
        light: pa(LXt, .7),
        hcDark: Ri.white,
        hcLight: hc
      }, k(4387, null)), Wip = Nt("tab.unfocusedInactiveModifiedBorder", {
        dark: pa(kur, .5),
        light: pa(kur, .5),
        hcDark: Ri.white,
        hcLight: hc
      }, k(4388, null)), M6o = Nt("tab.worktreeBorder", {
        dark: pa(x5, .4),
        light: pa(x5, .4),
        hcDark: x5,
        hcLight: x5
      }, k(4389, null)), NXt = Nt("editorPane.background", Fh, k(4390, null)), Gip = Nt("editorGroup.emptyBackground", null, k(4391, null)), SV_ = Nt("editorGroup.focusedEmptyBorder", {
        dark: null,
        light: null,
        hcDark: cN,
        hcLight: cN
      }, k(4392, null)), D6o = Nt("editorGroupHeader.tabsBackground", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: null,
        hcLight: null
      }, k(4393, null)), jip = Nt("editorGroupHeader.tabsBorder", null, k(4394, null)), Vip = Nt("editorGroupHeader.noTabsBackground", Fh, k(4395, null)), qip = Nt("editorGroupHeader.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4396, null)), wur = Nt("editorGroup.border", {
        dark: "#444444",
        light: "#E7E7E7",
        hcDark: hc,
        hcLight: hc
      }, k(4397, null)), EEt = Nt("editorGroup.dropBackground", {
        dark: Ri.fromHex("#53595D").transparent(.5),
        light: Ri.fromHex("#2677CB").transparent(.18),
        hcDark: null,
        hcLight: Ri.fromHex("#0F4A85").transparent(.5)
      }, k(4398, null)), zip = Nt("editorGroup.dropIntoPromptForeground", kYe, k(4399, null)), Kip = Nt("editorGroup.dropIntoPromptBackground", B3, k(4400, null)), Yip = Nt("editorGroup.dropIntoPromptBorder", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4401, null)), Xip = Nt("sideBySideEditor.horizontalBorder", wur, k(4402, null)), Zip = Nt("sideBySideEditor.verticalBorder", wur, k(4403, null)), Qip = Nt("outputView.background", null, k(4404, null)), Nt("outputViewStickyScroll.background", Qip, k(4405, null)), kV_ = Nt("banner.background", {
        dark: wY,
        light: g2(wY, .3),
        hcDark: wY,
        hcLight: wY
      }, k(4406, null)), wV_ = Nt("banner.foreground", CMe, k(4407, null)), CV_ = Nt("banner.iconForeground", AU, k(4408, null)), Ipe = Nt("statusBar.foreground", {
        dark: "#FFFFFF",
        light: "#FFFFFF",
        hcDark: "#FFFFFF",
        hcLight: l1
      }, k(4409, null)), Jip = Nt("statusBar.noFolderForeground", Ipe, k(4410, null)), P6o = Nt("statusBar.background", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: null,
        hcLight: null
      }, k(4411, null)), L6o = Nt("statusBar.noFolderBackground", {
        dark: "#68217A",
        light: "#68217A",
        hcDark: null,
        hcLight: null
      }, k(4412, null)), T8n = Nt("statusBar.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4413, null)), erp = Nt("statusBar.focusBorder", {
        dark: Ipe,
        light: Ipe,
        hcDark: null,
        hcLight: Ipe
      }, k(4414, null)), trp = Nt("statusBar.noFolderBorder", T8n, k(4415, null)), TV_ = Nt("statusBarItem.activeBackground", {
        dark: Ri.white.transparent(.18),
        light: Ri.white.transparent(.18),
        hcDark: Ri.white.transparent(.18),
        hcLight: Ri.black.transparent(.18)
      }, k(4416, null)), nrp = Nt("statusBarItem.focusBorder", {
        dark: Ipe,
        light: Ipe,
        hcDark: null,
        hcLight: qb
      }, k(4417, null)), KEe = Nt("statusBarItem.hoverBackground", {
        dark: Ri.white.transparent(.12),
        light: Ri.white.transparent(.12),
        hcDark: Ri.white.transparent(.12),
        hcLight: Ri.black.transparent(.12)
      }, k(4418, null)), OXt = Nt("statusBarItem.hoverForeground", Ipe, k(4419, null)), irp = Nt("statusBarItem.compactHoverBackground", {
        dark: Ri.white.transparent(.2),
        light: Ri.white.transparent(.2),
        hcDark: Ri.white.transparent(.2),
        hcLight: Ri.black.transparent(.2)
      }, k(4420, null)), EV_ = Nt("statusBarItem.prominentForeground", Ipe, k(4421, null)), IV_ = Nt("statusBarItem.prominentBackground", Ri.black.transparent(.5), k(4422, null)), xV_ = Nt("statusBarItem.prominentHoverForeground", OXt, k(4423, null)), AV_ = Nt("statusBarItem.prominentHoverBackground", KEe, k(4424, null)), N6o = Nt("statusBarItem.errorBackground", {
        dark: g2(Abn, .4),
        light: g2(Abn, .4),
        hcDark: null,
        hcLight: "#B5200D"
      }, k(4425, null)), RV_ = Nt("statusBarItem.errorForeground", Ri.white, k(4426, null)), MV_ = Nt("statusBarItem.errorHoverForeground", OXt, k(4427, null)), DV_ = Nt("statusBarItem.errorHoverBackground", KEe, k(4428, null)), rrp = Nt("statusBarItem.warningBackground", {
        dark: g2(x5, .4),
        light: g2(x5, .4),
        hcDark: null,
        hcLight: "#895503"
      }, k(4429, null)), PV_ = Nt("statusBarItem.warningForeground", Ri.white, k(4430, null)), LV_ = Nt("statusBarItem.warningHoverForeground", OXt, k(4431, null)), NV_ = Nt("statusBarItem.warningHoverBackground", KEe, k(4432, null)), O6o = Nt("activityBar.background", {
        dark: "#333333",
        light: "#2C2C2C",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, k(4433, null)), Grt = Nt("activityBar.foreground", {
        dark: Ri.white,
        light: Ri.white,
        hcDark: Ri.white,
        hcLight: l1
      }, k(4434, null)), srp = Nt("activityBar.inactiveForeground", {
        dark: pa(Grt, .4),
        light: pa(Grt, .4),
        hcDark: Ri.white,
        hcLight: l1
      }, k(4435, null)), F6o = Nt("activityBar.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4436, null)), B6o = Nt("activityBar.activeBorder", {
        dark: Grt,
        light: Grt,
        hcDark: hc,
        hcLight: hc
      }, k(4437, null)), orp = Nt("activityBar.activeFocusBorder", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: "#B5200D"
      }, k(4438, null)), U6o = Nt("activityBar.activeBackground", null, k(4439, null)), arp = Nt("activityBar.dropBorder", {
        dark: Grt,
        light: Grt,
        hcDark: null,
        hcLight: null
      }, k(4440, null)), aHe = Nt("activityBarBadge.background", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: "#000000",
        hcLight: "#0F4A85"
      }, k(4441, null)), cHe = Nt("activityBarBadge.foreground", Ri.white, k(4442, null)), jrt = Nt("activityBarTop.foreground", {
        dark: "#E7E7E7",
        light: "#424242",
        hcDark: Ri.white,
        hcLight: l1
      }, k(4443, null)), $6o = Nt("activityBarTop.activeBorder", {
        dark: jrt,
        light: jrt,
        hcDark: hc,
        hcLight: "#B5200D"
      }, k(4444, null)), OV_ = Nt("activityBarTop.activeBackground", null, k(4445, null)), H6o = Nt("activityBarTop.inactiveForeground", {
        dark: pa(jrt, .6),
        light: pa(jrt, .75),
        hcDark: Ri.white,
        hcLight: l1
      }, k(4446, null)), W6o = Nt("activityBarTop.dropBorder", jrt, k(4447, null)), FV_ = Nt("activityBarTop.background", null, k(4448, null)), w2e = Nt("panel.background", Fh, k(4449, null)), Az = Nt("panel.border", {
        dark: Ri.fromHex("#808080").transparent(.35),
        light: Ri.fromHex("#808080").transparent(.35),
        hcDark: hc,
        hcLight: hc
      }, k(4450, null)), crp = Nt("panelTitle.border", {
        dark: null,
        light: null,
        hcDark: Az,
        hcLight: Az
      }, k(4451, null)), Vrt = Nt("panelTitle.activeForeground", {
        dark: "#E7E7E7",
        light: "#424242",
        hcDark: Ri.white,
        hcLight: l1
      }, k(4452, null)), G6o = Nt("panelTitle.inactiveForeground", {
        dark: pa(Vrt, .6),
        light: pa(Vrt, .75),
        hcDark: Ri.white,
        hcLight: l1
      }, k(4453, null)), j6o = Nt("panelTitle.activeBorder", {
        dark: Vrt,
        light: Vrt,
        hcDark: hc,
        hcLight: "#B5200D"
      }, k(4454, null)), lrp = Nt("panelTitleBadge.background", aHe, k(4455, null)), urp = Nt("panelTitleBadge.foreground", cHe, k(4456, null)), BV_ = Nt("panelInput.border", {
        dark: WCe,
        light: Ri.fromHex("#ddd"),
        hcDark: WCe,
        hcLight: WCe
      }, k(4457, null)), V6o = Nt("panel.dropBorder", Vrt, k(4458, null)), Cur = Nt("panelSection.dropBackground", EEt, k(4459, null)), drp = Nt("panelSectionHeader.background", {
        dark: Ri.fromHex("#808080").transparent(.2),
        light: Ri.fromHex("#808080").transparent(.2),
        hcDark: null,
        hcLight: null
      }, k(4460, null)), hrp = Nt("panelSectionHeader.foreground", null, k(4461, null)), prp = Nt("panelSectionHeader.border", hc, k(4462, null)), q6o = Nt("panelSection.border", Az, k(4463, null)), mrp = Nt("panelStickyScroll.background", w2e, k(4464, null)), grp = Nt("panelStickyScroll.border", null, k(4465, null)), frp = Nt("panelStickyScroll.shadow", R9e, k(4466, null)), UV_ = Nt("profileBadge.background", {
        dark: "#4D4D4D",
        light: "#C4C4C4",
        hcDark: Ri.white,
        hcLight: Ri.black
      }, k(4467, null)), $V_ = Nt("profileBadge.foreground", {
        dark: Ri.white,
        light: "#333333",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(4468, null)), vrp = Nt("statusBarItem.remoteBackground", aHe, k(4469, null)), _rp = Nt("statusBarItem.remoteForeground", cHe, k(4470, null)), HV_ = Nt("statusBarItem.remoteHoverForeground", OXt, k(4471, null)), WV_ = Nt("statusBarItem.remoteHoverBackground", {
        dark: KEe,
        light: KEe,
        hcDark: KEe,
        hcLight: null
      }, k(4472, null)), GV_ = Nt("statusBarItem.offlineBackground", "#6c1717", k(4473, null)), jV_ = Nt("statusBarItem.offlineForeground", _rp, k(4474, null)), VV_ = Nt("statusBarItem.offlineHoverForeground", OXt, k(4475, null)), qV_ = Nt("statusBarItem.offlineHoverBackground", {
        dark: KEe,
        light: KEe,
        hcDark: KEe,
        hcLight: null
      }, k(4476, null)), brp = Nt("extensionBadge.remoteBackground", aHe, k(4477, null)), yrp = Nt("extensionBadge.remoteForeground", cHe, k(4478, null)), cj = Nt("sideBar.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, k(4479, null)), FXt = Nt("sideBar.foreground", null, k(4480, null)), C2e = Nt("sideBar.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4481, null)), zV_ = Nt("sideBarTitle.background", cj, k(4482, null)), Srp = Nt("sideBarTitle.foreground", FXt, k(4483, null)), z6o = Nt("sideBarTitle.border", {
        dark: null,
        light: null,
        hcDark: C2e,
        hcLight: C2e
      }, k(4484, null)), IEt = Nt("sideBar.dropBackground", EEt, k(4485, null)), krp = Nt("sideBarSectionHeader.background", {
        dark: Ri.fromHex("#808080").transparent(.2),
        light: Ri.fromHex("#808080").transparent(.2),
        hcDark: null,
        hcLight: null
      }, k(4486, null)), wrp = Nt("sideBarSectionHeader.foreground", FXt, k(4487, null)), K6o = Nt("sideBarSectionHeader.border", hc, k(4488, null)), KV_ = Nt("sideBarActivityBarTop.border", K6o, k(4489, null)), Crp = Nt("sideBarStickyScroll.background", cj, k(4490, null)), Trp = Nt("sideBarStickyScroll.border", null, k(4491, null)), Erp = Nt("sideBarStickyScroll.shadow", R9e, k(4492, null)), Pye = Nt("titleBar.activeForeground", {
        dark: "#CCCCCC",
        light: "#333333",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, k(4493, null)), Tur = Nt("titleBar.inactiveForeground", {
        dark: pa(Pye, .6),
        light: pa(Pye, .6),
        hcDark: null,
        hcLight: "#292929"
      }, k(4494, null)), BXt = Nt("titleBar.activeBackground", {
        dark: "#3C3C3C",
        light: "#DDDDDD",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, k(4495, null)), Irp = Nt("titleBar.inactiveBackground", {
        dark: pa(BXt, .6),
        light: pa(BXt, .6),
        hcDark: null,
        hcLight: null
      }, k(4496, null)), Y6o = Nt("titleBar.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4497, null)), xrp = Nt("menubar.selectionForeground", Pye, k(4498, null)), X6o = Nt("menubar.selectionBackground", {
        dark: J3t,
        light: J3t,
        hcDark: null,
        hcLight: null
      }, k(4499, null)), YV_ = Nt("menubar.selectionBorder", {
        dark: null,
        light: null,
        hcDark: qb,
        hcLight: qb
      }, k(4500, null)), XV_ = Nt("commandCenter.foreground", Pye, k(4501, null), !1), ZV_ = Nt("commandCenter.activeForeground", xrp, k(4502, null), !1), QV_ = Nt("commandCenter.inactiveForeground", Tur, k(4503, null), !1), Arp = Nt("commandCenter.background", {
        dark: Ri.white.transparent(.05),
        hcDark: null,
        light: Ri.black.transparent(.05),
        hcLight: null
      }, k(4504, null), !1), JV_ = Nt("commandCenter.activeBackground", {
        dark: Ri.white.transparent(.08),
        hcDark: X6o,
        light: Ri.black.transparent(.08),
        hcLight: X6o
      }, k(4505, null), !1), eq_ = Nt("commandCenter.border", {
        dark: pa(Pye, .2),
        hcDark: hc,
        light: pa(Pye, .2),
        hcLight: hc
      }, k(4506, null), !1), tq_ = Nt("commandCenter.activeBorder", {
        dark: pa(Pye, .3),
        hcDark: Pye,
        light: pa(Pye, .3),
        hcLight: Pye
      }, k(4507, null), !1), nq_ = Nt("commandCenter.inactiveBorder", pa(Tur, .25), k(4508, null), !1), Rrp = Nt("notificationCenter.border", {
        dark: D9e,
        light: D9e,
        hcDark: hc,
        hcLight: hc
      }, k(4509, null)), Mrp = Nt("notificationToast.border", {
        dark: D9e,
        light: D9e,
        hcDark: hc,
        hcLight: hc
      }, k(4510, null)), iq_ = Nt("notifications.foreground", kYe, k(4511, null)), xEt = Nt("notifications.background", B3, k(4512, null)), rq_ = Nt("notificationLink.foreground", ise, k(4513, null)), Drp = Nt("notificationCenterHeader.foreground", null, k(4514, null)), Z6o = Nt("notificationCenterHeader.background", {
        dark: gue(xEt, .3),
        light: g2(xEt, .05),
        hcDark: xEt,
        hcLight: xEt
      }, k(4515, null)), sq_ = Nt("notifications.border", Z6o, k(4516, null)), oq_ = Nt("notificationsErrorIcon.foreground", sse, k(4517, null)), aq_ = Nt("notificationsWarningIcon.foreground", x5, k(4518, null)), cq_ = Nt("notificationsInfoIcon.foreground", AU, k(4519, null)), Q6o = Nt("window.activeBorder", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4520, null)), J6o = Nt("window.inactiveBorder", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(4521, null));
    }
  }),
  T2e,
  AEt = W({
    "editorWithViewState.js"() {
      "use strict";

      I(), Ct(), Nc(), BA(), Vn(), nt(), us(), L_(), Gc(), $i(), we(), T2e = class extends jx {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, t, o, r), this.instantiationService = i, this.textResourceConfigurationService = s, this.editorService = a, this.editorGroupService = c, this.groupListener = this._register(new on()), this.viewState = this.getEditorMemento(c, s, n, 100);
        }
        setEditorVisible(e) {
          this.groupListener.value = this.group.onWillCloseEditor(t => this.onWillCloseEditor(t)), super.setEditorVisible(e);
        }
        onWillCloseEditor(e) {
          const t = e.editor;
          t === this.input && this.updateEditorViewState(t);
        }
        clearInput() {
          this.updateEditorViewState(this.input), super.clearInput();
        }
        saveState() {
          this.updateEditorViewState(this.input), super.saveState();
        }
        updateEditorViewState(e) {
          if (!e || !this.tracksEditorViewState(e)) return;
          const t = this.toEditorViewStateResource(e);
          t && (this.tracksDisposedEditorViewState() || (this.editorViewStateDisposables || (this.editorViewStateDisposables = new Map()), !this.editorViewStateDisposables.has(e) && !e.isDisposed() && this.editorViewStateDisposables.set(e, It.once(e.onWillDispose)(() => {
            this.clearEditorViewState(t, this.group), this.editorViewStateDisposables?.delete(e);
          }))), e.isDisposed() && !this.tracksDisposedEditorViewState() || !this.shouldRestoreEditorViewState(e) && !this.group.contains(e) ? this.clearEditorViewState(t, this.group) : e.isDisposed() || this.saveEditorViewState(t));
        }
        shouldRestoreEditorViewState(e, t) {
          return t?.newInGroup ? this.textResourceConfigurationService.getValue(Cd.getOriginalUri(e, {
            supportSideBySide: Qd.PRIMARY
          }), "workbench.editor.restoreViewState") !== !1 : !0;
        }
        getViewState() {
          const e = this.input;
          if (!e || !this.tracksEditorViewState(e)) return;
          const t = this.toEditorViewStateResource(e);
          if (t) return this.computeEditorViewState(t);
        }
        saveEditorViewState(e) {
          const t = this.computeEditorViewState(e);
          t && this.viewState.saveEditorState(this.group, e, t);
        }
        loadEditorViewState(e, t) {
          if (!e || !this.tracksEditorViewState(e) || !this.shouldRestoreEditorViewState(e, t)) return;
          const n = this.toEditorViewStateResource(e);
          if (n) return this.viewState.loadEditorState(this.group, n);
        }
        moveEditorViewState(e, t, n) {
          return this.viewState.moveEditorState(e, t, n);
        }
        clearEditorViewState(e, t) {
          this.viewState.clearEditorState(e, t);
        }
        dispose() {
          if (super.dispose(), this.editorViewStateDisposables) {
            for (const [, e] of this.editorViewStateDisposables) e.dispose();
            this.editorViewStateDisposables = void 0;
          }
        }
        tracksDisposedEditorViewState() {
          return !1;
        }
      }, T2e = re([C(3, wt), C(4, _n), C(5, Fv), C(6, Gr), C(7, hn), C(8, ys)], T2e);
    }
  });
function lq_(e) {
  const t = e;
  return typeof t?.primary == "object" && typeof t.secondary == "object";
}