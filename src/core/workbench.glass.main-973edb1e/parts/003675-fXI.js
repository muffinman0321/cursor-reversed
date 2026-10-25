function fXI() {
  const t = oXI(6),
    [e, n] = z$b(null),
    [i, r] = z$b(void 0);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = u => {
    n(u);
  }, t[0] = s) : s = t[0];
  const o = s;
  !e && i !== void 0 && r(void 0);
  let a, l;
  t[1] !== e ? (a = () => {
    const u = e?.ownerDocument.defaultView;
    if (!e || !u) return;
    const d = e,
      h = d.closest(uXI);
    if (!h) return;
    const p = () => {
      const S = d.querySelector(Y$b),
        k = d.querySelector(hXI);
      if (!S || !k || !X$b(k)) return;
      const w = mXI(d),
        T = h.querySelector(pXI),
        I = u.getComputedStyle(h),
        A = u.getComputedStyle(d),
        P = h.getBoundingClientRect(),
        M = FZi(A.rowGap),
        N = w ?? S,
        O = DKI({
          bandTopPx: P.top + FZi(I.paddingTop) + FZi(A.paddingTop) + M,
          columnContentBottomPx: P.bottom - FZi(I.paddingBottom) - FZi(A.paddingBottom),
          onboardingSlotTopPx: T !== null && X$b(T) ? T.getBoundingClientRect().top : void 0,
          chromeHeightPx: N.getBoundingClientRect().bottom - S.getBoundingClientRect().top - k.getBoundingClientRect().height
        });
      r(U => U === O ? U : O);
    };
    p();
    const f = new ei(),
      g = () => {
        f.value === void 0 && (f.value = H1(() => {
          f.clear(), p();
        }, void 0, u));
      };
    u.addEventListener("resize", g);
    const _ = u.ResizeObserver;
    if (_ === void 0) return () => {
      f.dispose(), u.removeEventListener("resize", g);
    };
    const b = new _(g);
    b.observe(h), b.observe(d);
    const y = d.querySelector(Y$b);
    return y && b.observe(y), () => {
      f.dispose(), u.removeEventListener("resize", g), b.disconnect();
    };
  }, l = [e], t[1] = e, t[2] = a, t[3] = l) : (a = t[2], l = t[3]), aXI(a, l);
  let c;
  return t[4] !== i ? (c = {
    setColumnElement: o,
    composerMaxHeightPx: i
  }, t[4] = i, t[5] = c) : c = t[5], c;
}
OUi(), BX(), E(), Sd(), UE(), mm(), bT();
var gXI = "glass-action-worktree-ssh";
function vXI({
  selectedTarget: t,
  currentWorkspaceTarget: e,
  gitRepoIds: n
}) {
  const i = t ? ru(t) ? t : void 0 : e;
  if (i && !(i.glassWorktreeMode !== void 0 || !Kl(i.id) || !YCs(i.id) || !n.has(i.id.id))) return i;
}
function _XI({
  selectedTarget: t,
  currentWorkspaceTarget: e,
  gitRepoIds: n,
  onSelectTarget: i
}) {
  const r = vXI({
    selectedTarget: t,
    currentWorkspaceTarget: e,
    gitRepoIds: n
  });
  if (r) return {
    id: gXI,
    name: "worktree-ssh",
    description: "Run this agent in a new SSH worktree",
    tooltip: "Run this agent in a new SSH worktree",
    type: "action",
    sectionTitle: "Open",
    leadingIcon: "fork",
    onAction: () => {
      i(eTs(r));
    }
  };
}
import { jsx as gue, jsxs as BZi, Fragment as bXI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yXI = {
    heroPreviewCardContent: {
      kLKAdn: "glass-exx8yu",
      kpe85a: "glass-1xpa7k",
      kGO01o: "glass-18d9i69",
      kE3dHu: "glass-1uhho1l",
      $$css: !0
    }
  },
  SXI = new aa("done"),
  kXI = `min(75vh, ${Dru}px)`,
  wXI = {
    width: "100%",
    maxWidth: "min(100%, var(--composer-max-width, 640px))",
    boxSizing: "border-box",
    paddingInline: 16
  };