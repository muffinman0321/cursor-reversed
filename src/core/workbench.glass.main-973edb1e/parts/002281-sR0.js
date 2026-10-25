function sR0(t, e) {
  if (!e) switch (t) {
    case "stable":
      return "stable";
    case "prerelease":
      return "early access";
    case "dev":
      return "nightly";
    case "dogfood":
      return "dogfood";
    case "candidate":
      return "candidate";
    default:
      return t;
  }
}
var Bct,
  Uct,
  zag,
  KVe = L({
    "updateReleaseTrack.js"() {
      "use strict";

      E(), cz(), Bct = "update.releaseTrack", Uct = "update.releaseTrackOverride", zag = ["stable", "prerelease", "dev", "dogfood", "candidate"];
    }
  });
function YVe(t) {
  return t.isGlass ? "glass" : H9e(t.storageService) ? "unifiedAgent" : "editor";
}
function H9e(t) {
  return t.getBoolean(iQt, -1, !1) ? !0 : Lh(t, "unifiedAppLayout") === Mj.Agent;
}
function oR0(t) {
  return !0;
}
function K1s(t) {
  const e = L2l.get(t);
  if (e !== void 0) return e;
  const n = t.checkFeatureGate("default_on_chat_editors", {
    disableExposureLog: !1
  });
  return L2l.set(t, n), n;
}
function Vag() {
  return Qag;
}
function D2l(t) {
  return t.startsWith(Uke);
}
function Kag(t) {
  return t.getViewContainersByLocation(2);
}
function NP(t, e) {
  return H9e(t) ? Lh(t, "chatEditorGroupEnabled", K1s(e)) && !Vag() : !1;
}
function aR0(t) {
  const e = Kag(t);
  if (e.some(s => !!s.extensionId && !D2l(s.id) && t.getViewContainerModel(s).activeViewDescriptors.length > 0)) return "extension";
  if (e.some(s => !D2l(s.id) && t.getViewContainerModel(s).activeViewDescriptors.some(o => o.id === OA))) return "terminal";
  if (e.some(s => !D2l(s.id) && t.getViewContainerModel(s).activeViewDescriptors.length > 0)) return "other";
}
function Yag(t) {
  return aR0(t) !== void 0;
}
function lR0(t, e) {
  const n = new Pt(),
    i = n.add(new ua()),
    r = () => {
      const o = Kag(t),
        a = new Set(o.map(l => l.id));
      for (const l of i.keys()) a.has(l) || i.deleteAndDispose(l);
      for (const l of o) {
        if (i.has(l.id)) continue;
        const c = new Pt(),
          u = t.getViewContainerModel(l);
        c.add(u.onDidChangeAllViewDescriptors(() => e())), c.add(u.onDidChangeActiveViewDescriptors(() => e())), i.set(l.id, c);
      }
    },
    s = () => {
      r(), e();
    };
  return n.add(t.onDidChangeContainerLocation(s)), n.add(t.onDidChangeViewContainers(s)), r(), n;
}
function N2l(t) {
  return Lh(t, "autoHideEditorWhenEmpty");
}
function cR0(t, e) {
  const n = tp(t, "unifiedAppLayout");
  Zn(() => n.dispose());
  const [i] = HXt(n),
    r = tp(t, "chatEditorGroupEnabled", K1s(e));
  Zn(() => r.dispose());
  const [s] = HXt(r),
    [o, a] = Yt(Vag()),
    l = Yxt(c => {
      a(c);
    });
  return Zn(() => l.dispose()), vt(() => i() === Mj.Agent && s() && !o());
}
function uR0(t) {
  const {
    layoutService: e,
    storageService: n
  } = t;
  return N2l(n) && !e.isVisible("workbench.parts.editor", Ut) && !e.isVisible("workbench.parts.panel", Ut);
}
function Xag(t) {
  const {
      layoutService: e,
      storageService: n,
      experimentService: i
    } = t,
    r = e.isVisible("workbench.parts.editor", Ut),
    s = e.isVisible("workbench.parts.panel"),
    o = e.isVisible("workbench.parts.auxiliarybar");
  return r || s || o ? null : NP(n, i) ? "auxiliaryBar" : "editor";
}