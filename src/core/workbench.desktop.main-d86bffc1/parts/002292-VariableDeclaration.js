var xSp,
  ASp,
  RSp,
  MSp,
  DSp,
  PSp,
  wst,
  LSp,
  NSp,
  Qib = W({
    "CursorBlamePane.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), brt(), qop(), Ovo(), BU(), Rb(), Si(), kg(), we(), Ar(), Qt(), rr(), Ab(), bTt(), lT(), icr(), v8n(), ho(), Dib(), z7n(), X_p(), bL(), kB(), Rpr(), Wib(), xSp = Et('<div class="smart-review-panel__meta-section smart-review-panel__agent-contribution-section"><span class=smart-review-panel__changes-label>Contributions</span><div class="smart-review-panel__meta-section-content smart-review-panel__agent-content"><div class=smart-review-panel__agent-bar>'), ASp = Et("<div>"), RSp = Et("<div class=cursor-blame-large-commit-banner><span></span><span>Large commit (<!> files). Diffs load when expanded."), MSp = Et("<div class=review-pr-branch-name-container><span class=review-pr-commit-ref><span></span><span>"), DSp = Et("<button class=cursor-blame-open-github-button><span>Open in GitHub</span><span>"), PSp = 3, wst = new Map(), LSp = e => {
        const t = wst.get(e);
        if (t) return wst.delete(e), wst.set(e, t), t;
      }, NSp = (e, t) => {
        if (wst.set(e, t), wst.size > PSp) {
          const n = wst.keys().next();
          n.done || wst.delete(n.value);
        }
      };
    }
  }),
  OSp,
  Jib = W({
    "renderCursorBlamePane.js"() {
      "use strict";

      I(), Ve(), _0(), Qib(), OSp = (e, t, n) => IS(() => _e(Zib, {
        options: n
      }), e, t);
    }
  }),
  ZHo = {};
rc(ZHo, {
  CURSOR_BLAME_EDITOR_ID: () => Cst,
  CursorBlameEditor: () => Tst,
  CursorBlameEditorInput: () => cIe,
  CursorBlameEditorInputSerializer: () => r$n
});
var Cst,
  r$n,
  QHo,
  cIe,
  Tst,
  Mpr = W({
    "cursorBlameEditor.js"() {
      "use strict";

      I(), Si(), we(), hi(), Qt(), nt(), Vn(), us(), BA(), ea(), Bx(), Jib(), Cst = "workbench.editor.cursorblame", r$n = class {
        constructor(e) {
          this.instantiationService = e;
        }
        canSerialize(e) {
          return e instanceof cIe;
        }
        serialize(e) {
          if (e instanceof cIe) return JSON.stringify({
            options: e.options
          });
        }
        deserialize(e, t) {
          try {
            const {
              options: n
            } = JSON.parse(t);
            return e.createInstance(cIe, n);
          } catch {
            return;
          }
        }
      }, r$n = re([C(0, wt)], r$n), QHo = class Tri extends p0 {
        constructor(t) {
          super(), this.options = t;
        }
        get typeId() {
          return Tri.ID;
        }
        get editorId() {
          return Cst;
        }
        get resource() {
          const t = this.options.repoRoot ? new URLSearchParams({
            repoRoot: this.options.repoRoot
          }).toString() : void 0;
          return Ae.from({
            scheme: ft.cursorBlame,
            path: `commit/${this.options.commitId}`,
            query: t
          });
        }
        get capabilities() {
          return 2;
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof Tri ? this.options.commitId === t.options.commitId && this.options.repoRoot === t.options.repoRoot : !(t instanceof p0) && "resource" in t && t.resource ? t.resource.scheme === ft.cursorBlame && t.resource.path === `commit/${this.options.commitId}` && t.resource.query === this.resource.query : !1;
        }
        getName() {
          const t = this.options.displayId || this.options.commitId.substring(0, 7),
            n = this.options.subject,
            i = `${t}: ${n}`;
          return i.length <= 50 ? i : i.substring(0, 47) + "...";
        }
        getTitle(t) {
          const n = this.options.displayId || this.options.commitId.substring(0, 7),
            i = this.options.subject;
          if (t === 2) {
            const s = this.options.author ? ` by ${this.options.author}` : "";
            return `${n}: ${i}${s}`;
          }
          const r = `${n}: ${i}`;
          return r.length <= 50 ? r : r.substring(0, 47) + "...";
        }
        getIcon() {
          return Oe.gitCommit;
        }
        toJSON() {
          return {
            options: this.options
          };
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: Tri.ID,
              pinned: !0
            }
          };
        }
        copy() {
          return new Tri(this.options);
        }
      }, QHo.ID = "workbench.editor.cursorblame.input", cIe = QHo, Tst = class extends jx {
        constructor(e, t, n, i, r) {
          super(Tst.ID, e, t, n), this._instantiationService = i, this._analyticsService = r, this._solidDisposable = this._register(new on()), this._inputDisposable = this._register(new on());
        }
        createEditor(e) {}
        async setInput(e, t, n, i) {
          await super.setInput(e, {
            ...t,
            pinned: !0
          }, n, i);
          const r = this.getContainer();
          if (!r) return;
          const s = this._currentCommitId !== e.options.commitId,
            o = this._currentRepoRoot !== e.options.repoRoot;
          (!this._solidDisposable.value || s || o) && (this._solidDisposable.clear(), r.replaceChildren(), this._currentCommitId = e.options.commitId, this._currentRepoRoot = e.options.repoRoot, this._solidDisposable.value = OSp(r, this._instantiationService, e.options), this._analyticsService.trackEvent("cursor_blame.ai_details_opened")), this._inputDisposable.clear(), this._inputDisposable.value = e.onWillDispose(() => {
            this._solidDisposable.clear();
          });
        }
        layout(e) {}
        dispose() {
          this._solidDisposable.clear(), this._inputDisposable.clear(), super.dispose();
        }
      }, Tst.ID = Cst, Tst = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Yo)], Tst);
    }
  });
import { jsx as JHo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function erb(e) {
  return JHo(t2v, {
    ...HSp,
    ...e,
    source: b0(pne),
    unavailable: JHo(o2v, {})
  });
}
var FSp,
  BSp,
  USp,
  $Sp,
  HSp,
  trb = W({
    "realtime-voice-transcript.react.js"() {
      "use strict";

      I(), a_(), mi(), y$o(), U7n(), Ec(), Mmp(), Rae(), FSp = 1e3, BSp = "composer-messages-container virtualized-composer-messages-scroll-container", USp = L0o({
        citations: !0,
        contentReferences: !0
      }), $Sp = ({
        rows: e,
        label: t,
        scroller: n
      }) => JHo(zfp, {
        className: ri(BSp, n.className),
        gapPx: B7n,
        label: t,
        overscanPx: FSp,
        overscanRows: ipr,
        rows: e,
        style: n.style
      }), HSp = {
        assistantMarkdownPlugins: USp,
        estimateTurnPx: Rmp,
        renderPlane: $Sp
      };
    }
  }),
  WSp = {};
rc(WSp, {
  renderVoiceCallTranscript: () => orb
});
import { useMemo as nrb } from "./react-runtime/react/esm-index-production.js";
import { jsx as eWo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function irb(e) {
  const t = qi(wt);
  return nrb(() => {
    const n = t.invokeFunction(r => ({
        canvasService: r.get(yH),
        composerDataService: r.get(Qs),
        composerFileService: r.get(pz),
        notificationService: r.get(pi),
        pathService: r.get(ql),
        workspaceContextService: r.get(ei),
        linkServices: {
          commandService: r.get(Wn),
          environmentService: r.get(nr),
          openerService: r.get(zs)
        }
      })),
      i = C_p({
        linkServices: n.linkServices,
        openFile: async (r, s, o) => {
          const a = await n.composerDataService.getComposerHandleById(e);
          a !== void 0 && (await wyp({
            canvasService: n.canvasService,
            composerDataHandle: a,
            composerFileService: n.composerFileService,
            instantiationService: t,
            notificationService: n.notificationService,
            openerService: n.linkServices.openerService,
            options: o,
            path: r,
            pathService: n.pathService,
            range: s,
            workspaceContextService: n.workspaceContextService
          }));
        }
      });
    return (r, s) => i.open(r, s);
  }, [e, t]);
}
function rrb({
  call: {
    agentId: e,
    callId: t
  }
}) {
  const n = Jmp(),
    i = irb(e);
  return eWo(erb, {
    agentId: e,
    appearance: n,
    callId: t,
    onLinkClick: i
  });
}
function srb({
  call: e,
  rootWorkspaceServices: t
}) {
  return eWo(KUn, {
    services: t,
    children: eWo(rrb, {
      call: e
    })
  });
}
function orb(e, t) {
  return dZt(srb, t, e);
}
var arb = W({
  "composer-realtime-voice-transcript.react.js"() {
    "use strict";

    I(), wi(), nt(), tr(), lo(), di(), jr(), Tu(), Ec(), oXt(), f2e(), hZt(), rl(), ine(), G7n(), Typ(), trb(), egp(), Eyp();
  }
});
function crb() {
  return !(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(WZt.userAgent) || /Macintosh/i.test(WZt.userAgent) && WZt.maxTouchPoints && WZt.maxTouchPoints > 1 || !isSecureContext);
}
function Dpr(e, t) {
  return {
    ...e,
    ...t,
    tags: {
      ...e.tags,
      ...t.tags
    },
    onFormOpen: () => {
      t.onFormOpen?.(), e.onFormOpen?.();
    },
    onFormClose: () => {
      t.onFormClose?.(), e.onFormClose?.();
    },
    onSubmitSuccess: (n, i) => {
      t.onSubmitSuccess?.(n, i), e.onSubmitSuccess?.(n, i);
    },
    onSubmitError: n => {
      t.onSubmitError?.(n), e.onSubmitError?.(n);
    },
    onFormSubmitted: () => {
      t.onFormSubmitted?.(), e.onFormSubmitted?.();
    },
    themeDark: {
      ...e.themeDark,
      ...t.themeDark
    },
    themeLight: {
      ...e.themeLight,
      ...t.themeLight
    }
  };
}
function lrb(e) {
  const t = hP.createElement("style");
  return t.textContent = `
.widget__actor {
  position: fixed;
  z-index: var(--z-index);
  margin: var(--page-margin);
  inset: var(--actor-inset);

  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;

  font-family: inherit;
  font-size: var(--font-size);
  font-weight: 600;
  line-height: 1.14em;
  text-decoration: none;

  background: var(--actor-background, var(--background));
  border-radius: var(--actor-border-radius, 1.7em/50%);
  border: var(--actor-border, var(--border));
  box-shadow: var(--actor-box-shadow, var(--box-shadow));
  color: var(--actor-color, var(--foreground));
  fill: var(--actor-color, var(--foreground));
  cursor: pointer;
  opacity: 1;
  transition: transform 0.2s ease-in-out;
  transform: translate(0, 0) scale(1);
}
.widget__actor[aria-hidden="true"] {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transform: translate(0, 16px) scale(0.98);
}

.widget__actor:hover {
  background: var(--actor-hover-background, var(--background));
  filter: var(--interactive-filter);
}

.widget__actor svg {
  width: 1.14em;
  height: 1.14em;
}

@media (max-width: 600px) {
  .widget__actor span {
    display: none;
  }
}
`, e && t.setAttribute("nonce", e), t;
}
function Fpe(e, t) {
  return Object.entries(t).forEach(([n, i]) => {
    e.setAttributeNS(null, n, i);
  }), e;
}
function urb() {
  const e = a => qye.document.createElementNS(Skp, a),
    t = Fpe(e("svg"), {
      width: `${aIt}`,
      height: `${aIt}`,
      viewBox: `0 0 ${aIt} ${aIt}`,
      fill: "var(--actor-color, var(--foreground))"
    }),
    n = Fpe(e("g"), {
      clipPath: "url(#clip0_57_80)"
    }),
    i = Fpe(e("path"), {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M15.6622 15H12.3997C12.2129 14.9959 12.031 14.9396 11.8747 14.8375L8.04965 12.2H7.49956V19.1C7.4875 19.3348 7.3888 19.5568 7.22256 19.723C7.05632 19.8892 6.83435 19.9879 6.59956 20H2.04956C1.80193 19.9968 1.56535 19.8969 1.39023 19.7218C1.21511 19.5467 1.1153 19.3101 1.11206 19.0625V12.2H0.949652C0.824431 12.2017 0.700142 12.1783 0.584123 12.1311C0.468104 12.084 0.362708 12.014 0.274155 11.9255C0.185602 11.8369 0.115689 11.7315 0.0685419 11.6155C0.0213952 11.4995 -0.00202913 11.3752 -0.00034808 11.25V3.75C-0.00900498 3.62067 0.0092504 3.49095 0.0532651 3.36904C0.0972798 3.24712 0.166097 3.13566 0.255372 3.04168C0.344646 2.94771 0.452437 2.87327 0.571937 2.82307C0.691437 2.77286 0.82005 2.74798 0.949652 2.75H8.04965L11.8747 0.1625C12.031 0.0603649 12.2129 0.00407221 12.3997 0H15.6622C15.9098 0.00323746 16.1464 0.103049 16.3215 0.278167C16.4966 0.453286 16.5964 0.689866 16.5997 0.9375V3.25269C17.3969 3.42959 18.1345 3.83026 18.7211 4.41679C19.5322 5.22788 19.9878 6.32796 19.9878 7.47502C19.9878 8.62209 19.5322 9.72217 18.7211 10.5333C18.1345 11.1198 17.3969 11.5205 16.5997 11.6974V14.0125C16.6047 14.1393 16.5842 14.2659 16.5395 14.3847C16.4948 14.5035 16.4268 14.6121 16.3394 14.7042C16.252 14.7962 16.147 14.8698 16.0307 14.9206C15.9144 14.9714 15.7891 14.9984 15.6622 15ZM1.89695 10.325H1.88715V4.625H8.33715C8.52423 4.62301 8.70666 4.56654 8.86215 4.4625L12.6872 1.875H14.7247V13.125H12.6872L8.86215 10.4875C8.70666 10.3835 8.52423 10.327 8.33715 10.325H2.20217C2.15205 10.3167 2.10102 10.3125 2.04956 10.3125C1.9981 10.3125 1.94708 10.3167 1.89695 10.325ZM2.98706 12.2V18.1625H5.66206V12.2H2.98706ZM16.5997 9.93612V5.01393C16.6536 5.02355 16.7072 5.03495 16.7605 5.04814C17.1202 5.13709 17.4556 5.30487 17.7425 5.53934C18.0293 5.77381 18.2605 6.06912 18.4192 6.40389C18.578 6.73866 18.6603 7.10452 18.6603 7.47502C18.6603 7.84552 18.578 8.21139 18.4192 8.54616C18.2605 8.88093 18.0293 9.17624 17.7425 9.41071C17.4556 9.64518 17.1202 9.81296 16.7605 9.90191C16.7072 9.91509 16.6536 9.9265 16.5997 9.93612Z"
    });
  t.appendChild(n).appendChild(i);
  const r = e("defs"),
    s = Fpe(e("clipPath"), {
      id: "clip0_57_80"
    }),
    o = Fpe(e("rect"), {
      width: `${aIt}`,
      height: `${aIt}`,
      fill: "white"
    });
  return s.appendChild(o), r.appendChild(s), t.appendChild(r).appendChild(s).appendChild(o), t;
}
function drb({
  triggerLabel: e,
  triggerAriaLabel: t,
  shadow: n,
  styleNonce: i
}) {
  const r = hP.createElement("button");
  if (r.type = "button", r.className = "widget__actor", r.ariaHidden = "false", r.ariaLabel = t || e || dWo, r.appendChild(urb()), e) {
    const o = hP.createElement("span");
    o.appendChild(hP.createTextNode(e)), r.appendChild(o);
  }
  const s = lrb(i);
  return {
    el: r,
    appendToDom() {
      n.appendChild(s), n.appendChild(r);
    },
    removeFromDom() {
      r.remove(), s.remove();
    },
    show() {
      r.ariaHidden = "false";
    },
    hide() {
      r.ariaHidden = "true";
    }
  };
}
function GSp(e) {
  return `
  --foreground: ${e.foreground};
  --background: ${e.background};
  --accent-foreground: ${e.accentForeground};
  --accent-background: ${e.accentBackground};
  --success-color: ${e.successColor};
  --error-color: ${e.errorColor};
  --border: ${e.border};
  --box-shadow: ${e.boxShadow};
  --outline: ${e.outline};
  --interactive-filter: ${e.interactiveFilter};
  `;
}
function hrb({
  colorScheme: e,
  themeDark: t,
  themeLight: n,
  styleNonce: i
}) {
  const r = hP.createElement("style");
  return r.textContent = `
:host {
  --font-family: system-ui, 'Helvetica Neue', Arial, sans-serif;
  --font-size: 14px;
  --z-index: 100000;

  --page-margin: 16px;
  --inset: auto 0 0 auto;
  --actor-inset: var(--inset);

  font-family: var(--font-family);
  font-size: var(--font-size);

  ${e !== "system" ? "color-scheme: only light;" : ""}

  ${GSp(e === "dark" ? {
    ...mWo,
    ...t
  } : {
    ...kkp,
    ...n
  })}
}

${e === "system" ? `
@media (prefers-color-scheme: dark) {
  :host {
    ${GSp({
    ...mWo,
    ...t
  })}
  }
}` : ""}
}
`, i && r.setAttribute("nonce", i), r;
}
function prb() {
  return Gu()?.getIntegrationByName("Feedback");
}
function Est(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function jSp(e) {
  var t = e.parentNode;
  t && t.removeChild(e);
}
function y0(e, t, n) {
  var i,
    r,
    s,
    o = {};
  for (s in t) s == "key" ? i = t[s] : s == "ref" ? r = t[s] : o[s] = t[s];
  if (arguments.length > 2 && (o.children = arguments.length > 3 ? Bpr.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (s in e.defaultProps) o[s] === void 0 && (o[s] = e.defaultProps[s]);
  return Ppr(e, o, i, r, null);
}
function Ppr(e, t, n, i, r) {
  var s = {
    type: e,
    props: t,
    key: n,
    ref: i,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __d: void 0,
    __c: null,
    constructor: void 0,
    __v: r ?? ++wkp,
    __i: -1,
    __u: 0
  };
  return r == null && yL.vnode != null && yL.vnode(s), s;
}
function s$n(e) {
  return e.children;
}
function Lpr(e, t) {
  this.props = e, this.context = t;
}
function $Zt(e, t) {
  if (t == null) return e.__ ? $Zt(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? $Zt(e) : null;
}
function mrb(e, t, n) {
  var i,
    r = e.__v,
    s = r.__e,
    o = e.__P;
  if (o) return (i = Est({}, r)).__v = r.__v + 1, yL.vnode && yL.vnode(i), tWo(o, i, r, e.__n, o.ownerSVGElement !== void 0, 32 & r.__u ? [s] : null, t, s ?? $Zt(r), !!(32 & r.__u), n), i.__.__k[i.__i] = i, i.__d = void 0, i.__e != s && VSp(i), i;
}
function VSp(e) {
  var t, n;
  if ((e = e.__) != null && e.__c != null) {
    for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) {
      e.__e = e.__c.base = n.__e;
      break;
    }
    return VSp(e);
  }
}
function qSp(e) {
  (!e.__d && (e.__d = !0) && cIt.push(e) && !Npr.__r++ || Ckp !== yL.debounceRendering) && ((Ckp = yL.debounceRendering) || Tkp)(Npr);
}
function Npr() {
  var e,
    t,
    n,
    i = [],
    r = [];
  for (cIt.sort(fWo); e = cIt.shift();) e.__d && (n = cIt.length, t = mrb(e, i, r) || t, n === 0 || cIt.length > n ? (nWo(i, t, r), r.length = i.length = 0, t = void 0, cIt.sort(fWo)) : t && yL.__c && yL.__c(t, Upr));
  t && nWo(i, t, r), Npr.__r = 0;
}
function zSp(e, t, n, i, r, s, o, a, c, l, u) {
  var h,
    p,
    g,
    f,
    v,
    b = i && i.__k || Upr,
    y = t.length;
  for (n.__d = c, grb(n, t, b), c = n.__d, h = 0; h < y; h++) (g = n.__k[h]) != null && typeof g != "boolean" && typeof g != "function" && (p = g.__i === -1 ? GZt : b[g.__i] || GZt, g.__i = h, tWo(e, g, p, r, s, o, a, c, l, u), f = g.__e, g.ref && p.ref != g.ref && (p.ref && iWo(p.ref, null, g), u.push(g.ref, g.__c || f, g)), v == null && f != null && (v = f), 65536 & g.__u || p.__k === g.__k ? c = KSp(g, c, e) : typeof g.type == "function" && g.__d !== void 0 ? c = g.__d : f && (c = f.nextSibling), g.__d = void 0, g.__u &= -196609);
  n.__d = c, n.__e = v;
}
function grb(e, t, n) {
  var i,
    r,
    s,
    o,
    a,
    c = t.length,
    l = n.length,
    u = l,
    h = 0;
  for (e.__k = [], i = 0; i < c; i++) (r = e.__k[i] = (r = t[i]) == null || typeof r == "boolean" || typeof r == "function" ? null : typeof r == "string" || typeof r == "number" || typeof r == "bigint" || r.constructor == String ? Ppr(null, r, null, null, r) : $pr(r) ? Ppr(s$n, {
    children: r
  }, null, null, null) : r.constructor === void 0 && r.__b > 0 ? Ppr(r.type, r.props, r.key, r.ref ? r.ref : null, r.__v) : r) != null ? (r.__ = e, r.__b = e.__b + 1, a = frb(r, n, o = i + h, u), r.__i = a, s = null, a !== -1 && (u--, (s = n[a]) && (s.__u |= 131072)), s == null || s.__v === null ? (a == -1 && h--, typeof r.type != "function" && (r.__u |= 65536)) : a !== o && (a === o + 1 ? h++ : a > o ? u > c - o ? h += a - o : h-- : h = a < o && a == o - 1 ? a - o : 0, a !== i + h && (r.__u |= 65536))) : (s = n[i]) && s.key == null && s.__e && (s.__e == e.__d && (e.__d = $Zt(s)), rWo(s, s, !1), n[i] = null, u--);
  if (u) for (i = 0; i < l; i++) (s = n[i]) != null && (131072 & s.__u) == 0 && (s.__e == e.__d && (e.__d = $Zt(s)), rWo(s, s));
}
function KSp(e, t, n) {
  var i, r;
  if (typeof e.type == "function") {
    for (i = e.__k, r = 0; i && r < i.length; r++) i[r] && (i[r].__ = e, t = KSp(i[r], t, n));
    return t;
  }
  e.__e != t && (n.insertBefore(e.__e, t || null), t = e.__e);
  do t = t && t.nextSibling; while (t != null && t.nodeType === 8);
  return t;
}
function frb(e, t, n, i) {
  var r = e.key,
    s = e.type,
    o = n - 1,
    a = n + 1,
    c = t[n];
  if (c === null || c && r == c.key && s === c.type) return n;
  if (i > (c != null && (131072 & c.__u) == 0 ? 1 : 0)) for (; o >= 0 || a < t.length;) {
    if (o >= 0) {
      if ((c = t[o]) && (131072 & c.__u) == 0 && r == c.key && s === c.type) return o;
      o--;
    }
    if (a < t.length) {
      if ((c = t[a]) && (131072 & c.__u) == 0 && r == c.key && s === c.type) return a;
      a++;
    }
  }
  return -1;
}
function YSp(e, t, n) {
  t[0] === "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || Ekp.test(t) ? n : n + "px";
}
function Opr(e, t, n, i, r) {
  var s;
  e: if (t === "style") {
    if (typeof n == "string") e.style.cssText = n;else {
      if (typeof i == "string" && (e.style.cssText = i = ""), i) for (t in i) n && t in n || YSp(e.style, t, "");
      if (n) for (t in n) i && n[t] === i[t] || YSp(e.style, t, n[t]);
    }
  } else if (t[0] === "o" && t[1] === "n") s = t !== (t = t.replace(/(PointerCapture)$|Capture$/i, "$1")), t = t.toLowerCase() in e ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + s] = n, n ? i ? n.u = i.u : (n.u = Date.now(), e.addEventListener(t, s ? ZSp : XSp, s)) : e.removeEventListener(t, s ? ZSp : XSp, s);else {
    if (r) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");else if (t !== "width" && t !== "height" && t !== "href" && t !== "list" && t !== "form" && t !== "tabIndex" && t !== "download" && t !== "rowSpan" && t !== "colSpan" && t !== "role" && t in e) try {
      e[t] = n ?? "";
      break e;
    } catch {}
    typeof n == "function" || (n == null || n === !1 && t[4] !== "-" ? e.removeAttribute(t) : e.setAttribute(t, n));
  }
}
function XSp(e) {
  if (this.l) {
    var t = this.l[e.type + !1];
    if (e.t) {
      if (e.t <= t.u) return;
    } else e.t = Date.now();
    return t(yL.event ? yL.event(e) : e);
  }
}
function ZSp(e) {
  if (this.l) return this.l[e.type + !0](yL.event ? yL.event(e) : e);
}
function tWo(e, t, n, i, r, s, o, a, c, l) {
  var u,
    h,
    p,
    g,
    f,
    v,
    b,
    y,
    w,
    E,
    x,
    A,
    M,
    D,
    L,
    O = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (c = !!(32 & n.__u), s = [a = t.__e = n.__e]), (u = yL.__b) && u(t);
  e: if (typeof O == "function") try {
    if (y = t.props, w = (u = O.contextType) && i[u.__c], E = u ? w ? w.props.value : u.__ : i, n.__c ? b = (h = t.__c = n.__c).__ = h.__E : ("prototype" in O && O.prototype.render ? t.__c = h = new O(y, E) : (t.__c = h = new Lpr(y, E), h.constructor = O, h.render = _rb), w && w.sub(h), h.props = y, h.state || (h.state = {}), h.context = E, h.__n = i, p = h.__d = !0, h.__h = [], h._sb = []), h.__s == null && (h.__s = h.state), O.getDerivedStateFromProps != null && (h.__s == h.state && (h.__s = Est({}, h.__s)), Est(h.__s, O.getDerivedStateFromProps(y, h.__s))), g = h.props, f = h.state, h.__v = t, p) O.getDerivedStateFromProps == null && h.componentWillMount != null && h.componentWillMount(), h.componentDidMount != null && h.__h.push(h.componentDidMount);else {
      if (O.getDerivedStateFromProps == null && y !== g && h.componentWillReceiveProps != null && h.componentWillReceiveProps(y, E), !h.__e && (h.shouldComponentUpdate != null && h.shouldComponentUpdate(y, h.__s, E) === !1 || t.__v === n.__v)) {
        for (t.__v !== n.__v && (h.props = y, h.state = h.__s, h.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.forEach(function (F) {
          F && (F.__ = t);
        }), x = 0; x < h._sb.length; x++) h.__h.push(h._sb[x]);
        h._sb = [], h.__h.length && o.push(h);
        break e;
      }
      h.componentWillUpdate != null && h.componentWillUpdate(y, h.__s, E), h.componentDidUpdate != null && h.__h.push(function () {
        h.componentDidUpdate(g, f, v);
      });
    }
    if (h.context = E, h.props = y, h.__P = e, h.__e = !1, A = yL.__r, M = 0, "prototype" in O && O.prototype.render) {
      for (h.state = h.__s, h.__d = !1, A && A(t), u = h.render(h.props, h.state, h.context), D = 0; D < h._sb.length; D++) h.__h.push(h._sb[D]);
      h._sb = [];
    } else do h.__d = !1, A && A(t), u = h.render(h.props, h.state, h.context), h.state = h.__s; while (h.__d && ++M < 25);
    h.state = h.__s, h.getChildContext != null && (i = Est(Est({}, i), h.getChildContext())), p || h.getSnapshotBeforeUpdate == null || (v = h.getSnapshotBeforeUpdate(g, f)), zSp(e, $pr(L = u != null && u.type === s$n && u.key == null ? u.props.children : u) ? L : [L], t, n, i, r, s, o, a, c, l), h.base = t.__e, t.__u &= -161, h.__h.length && o.push(h), b && (h.__E = h.__ = null);
  } catch (F) {
    t.__v = null, c || s != null ? (t.__e = a, t.__u |= c ? 160 : 32, s[s.indexOf(a)] = null) : (t.__e = n.__e, t.__k = n.__k), yL.__e(F, t, n);
  } else s == null && t.__v === n.__v ? (t.__k = n.__k, t.__e = n.__e) : t.__e = vrb(n.__e, t, n, i, r, s, o, c, l);
  (u = yL.diffed) && u(t);
}
function nWo(e, t, n) {
  for (var i = 0; i < n.length; i++) iWo(n[i], n[++i], n[++i]);
  yL.__c && yL.__c(t, e), e.some(function (r) {
    try {
      e = r.__h, r.__h = [], e.some(function (s) {
        s.call(r);
      });
    } catch (s) {
      yL.__e(s, r.__v);
    }
  });
}
function vrb(e, t, n, i, r, s, o, a, c) {
  var l,
    u,
    h,
    p,
    g,
    f,
    v,
    b = n.props,
    y = t.props,
    w = t.type;
  if (w === "svg" && (r = !0), s != null) {
    for (l = 0; l < s.length; l++) if ((g = s[l]) && "setAttribute" in g == !!w && (w ? g.localName === w : g.nodeType === 3)) {
      e = g, s[l] = null;
      break;
    }
  }
  if (e == null) {
    if (w === null) return document.createTextNode(y);
    e = r ? document.createElementNS("http://www.w3.org/2000/svg", w) : document.createElement(w, y.is && y), s = null, a = !1;
  }
  if (w === null) b === y || a && e.data === y || (e.data = y);else {
    if (s = s && Bpr.call(e.childNodes), b = n.props || GZt, !a && s != null) for (b = {}, l = 0; l < e.attributes.length; l++) b[(g = e.attributes[l]).name] = g.value;
    for (l in b) g = b[l], l == "children" || (l == "dangerouslySetInnerHTML" ? h = g : l === "key" || l in y || Opr(e, l, null, g, r));
    for (l in y) g = y[l], l == "children" ? p = g : l == "dangerouslySetInnerHTML" ? u = g : l == "value" ? f = g : l == "checked" ? v = g : l === "key" || a && typeof g != "function" || b[l] === g || Opr(e, l, g, b[l], r);
    if (u) a || h && (u.__html === h.__html || u.__html === e.innerHTML) || (e.innerHTML = u.__html), t.__k = [];else if (h && (e.innerHTML = ""), zSp(e, $pr(p) ? p : [p], t, n, i, r && w !== "foreignObject", s, o, s ? s[0] : n.__k && $Zt(n, 0), a, c), s != null) for (l = s.length; l--;) s[l] != null && jSp(s[l]);
    a || (l = "value", f !== void 0 && (f !== e[l] || w === "progress" && !f || w === "option" && f !== b[l]) && Opr(e, l, f, b[l], !1), l = "checked", v !== void 0 && v !== e[l] && Opr(e, l, v, b[l], !1));
  }
  return e;
}
function iWo(e, t, n) {
  try {
    typeof e == "function" ? e(t) : e.current = t;
  } catch (i) {
    yL.__e(i, n);
  }
}
function rWo(e, t, n) {
  var i, r;
  if (yL.unmount && yL.unmount(e), (i = e.ref) && (i.current && i.current !== e.__e || iWo(i, null, t)), (i = e.__c) != null) {
    if (i.componentWillUnmount) try {
      i.componentWillUnmount();
    } catch (s) {
      yL.__e(s, t);
    }
    i.base = i.__P = null, e.__c = void 0;
  }
  if (i = e.__k) for (r = 0; r < i.length; r++) i[r] && rWo(i[r], t, n || typeof e.type != "function");
  n || e.__e == null || jSp(e.__e), e.__ = e.__e = e.__d = void 0;
}
function _rb(e, t, n) {
  return this.constructor(e, n);
}
function brb(e, t, n) {
  var i, r, s, o;
  yL.__ && yL.__(e, t), r = (i = !1) ? null : t.__k, s = [], o = [], tWo(t, e = t.__k = y0(s$n, null, [e]), r || GZt, GZt, t.ownerSVGElement !== void 0, r ? null : t.firstChild ? Bpr.call(t.childNodes) : null, s, r ? r.__e : t.firstChild, i, o), e.__d = void 0, nWo(s, e, o);
}
function sIt(e, t) {
  $F.__h && $F.__h(SL, e, lIt || t), lIt = 0;
  var n = SL.__H || (SL.__H = {
    __: [],
    __h: []
  });
  return e >= n.__.length && n.__.push({
    __V: c$n
  }), n.__[e];
}
function oIt(e) {
  return lIt = 1, QSp(ekp, e);
}
function QSp(e, t, n) {
  var i = sIt(RHe++, 2);
  if (i.t = e, !i.__c && (i.__ = [n ? n(t) : ekp(void 0, t), function (a) {
    var c = i.__N ? i.__N[0] : i.__[0],
      l = i.t(c, a);
    c !== l && (i.__N = [l, i.__[1]], i.__c.setState({}));
  }], i.__c = SL, !SL.u)) {
    var r = function (a, c, l) {
      if (!i.__c.__H) return !0;
      var u = i.__c.__H.__.filter(function (p) {
        return !!p.__c;
      });
      if (u.every(function (p) {
        return !p.__N;
      })) return !s || s.call(this, a, c, l);
      var h = !1;
      return u.forEach(function (p) {
        if (p.__N) {
          var g = p.__[0];
          p.__ = p.__N, p.__N = void 0, g !== p.__[0] && (h = !0);
        }
      }), !(!h && i.__c.props === a) && (!s || s.call(this, a, c, l));
    };
    SL.u = !0;
    var s = SL.shouldComponentUpdate,
      o = SL.componentWillUpdate;
    SL.componentWillUpdate = function (a, c, l) {
      if (this.__e) {
        var u = s;
        s = void 0, r(a, c, l), s = u;
      }
      o && o.call(this, a, c, l);
    }, SL.shouldComponentUpdate = r;
  }
  return i.__N || i.__;
}
function yrb(e, t) {
  var n = sIt(RHe++, 3);
  !$F.__s && oWo(n.__H, t) && (n.__ = e, n.i = t, SL.__H.__h.push(n));
}
function JSp(e, t) {
  var n = sIt(RHe++, 4);
  !$F.__s && oWo(n.__H, t) && (n.__ = e, n.i = t, SL.__h.push(n));
}
function Srb(e) {
  return lIt = 5, o$n(function () {
    return {
      current: e
    };
  }, []);
}
function krb(e, t, n) {
  lIt = 6, JSp(function () {
    return typeof e == "function" ? (e(t()), function () {
      return e(null);
    }) : e ? (e.current = t(), function () {
      return e.current = null;
    }) : void 0;
  }, n == null ? n : n.concat(e));
}
function o$n(e, t) {
  var n = sIt(RHe++, 7);
  return oWo(n.__H, t) ? (n.__V = e(), n.i = t, n.__h = e, n.__V) : n.__;
}
function HZt(e, t) {
  return lIt = 8, o$n(function () {
    return e;
  }, t);
}
function wrb(e) {
  var t = SL.context[e.__c],
    n = sIt(RHe++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(SL)), t.props.value) : e.__;
}
function Crb(e, t) {
  $F.useDebugValue && $F.useDebugValue(t ? t(e) : e);
}
function Trb(e) {
  var t = sIt(RHe++, 10),
    n = oIt();
  return t.__ = e, SL.componentDidCatch || (SL.componentDidCatch = function (i, r) {
    t.__ && t.__(i, r), n[1](i);
  }), [n[0], function () {
    n[1](void 0);
  }];
}
function Erb() {
  var e = sIt(RHe++, 11);
  if (!e.__) {
    for (var t = SL.__v; t !== null && !t.__m && t.__ !== null;) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function Irb() {
  for (var e; e = _Wo.shift();) if (e.__P && e.__H) try {
    e.__H.__h.forEach(Fpr), e.__H.__h.forEach(sWo), e.__H.__h = [];
  } catch (t) {
    e.__H.__h = [], $F.__e(t, e.__v);
  }
}
function xrb(e) {
  var t,
    n = function () {
      clearTimeout(i), TWo && cancelAnimationFrame(t), setTimeout(e);
    },
    i = setTimeout(n, 100);
  TWo && (t = requestAnimationFrame(n));
}
function Fpr(e) {
  var t = SL,
    n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), SL = t;
}
function sWo(e) {
  var t = SL;
  e.__c = e.__(), SL = t;
}
function oWo(e, t) {
  return !e || e.length !== t.length || t.some(function (n, i) {
    return n !== e[i];
  });
}
function ekp(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Arb() {
  const e = i => hP.createElementNS(Akp, i),
    t = Fpe(e("svg"), {
      width: "32",
      height: "30",
      viewBox: "0 0 72 66",
      fill: "inherit"
    }),
    n = Fpe(e("path"), {
      transform: "translate(11, 11)",
      d: "M29,2.26a4.67,4.67,0,0,0-8,0L14.42,13.53A32.21,32.21,0,0,1,32.17,40.19H27.55A27.68,27.68,0,0,0,12.09,17.47L6,28a15.92,15.92,0,0,1,9.23,12.17H4.62A.76.76,0,0,1,4,39.06l2.94-5a10.74,10.74,0,0,0-3.36-1.9l-2.91,5a4.54,4.54,0,0,0,1.69,6.24A4.66,4.66,0,0,0,4.62,44H19.15a19.4,19.4,0,0,0-8-17.31l2.31-4A23.87,23.87,0,0,1,23.76,44H36.07a35.88,35.88,0,0,0-16.41-31.8l4.67-8a.77.77,0,0,1,1.05-.27c.53.29,20.29,34.77,20.66,35.17a.76.76,0,0,1-.68,1.13H40.6q.09,1.91,0,3.81h4.78A4.59,4.59,0,0,0,50,39.43a4.49,4.49,0,0,0-.62-2.28Z"
    });
  return t.appendChild(n), t;
}
function Rrb({
  options: e
}) {
  const t = o$n(() => ({
    __html: Arb().outerHTML
  }), []);
  return y0("h2", {
    class: "dialog__header"
  }, y0("span", {
    class: "dialog__title"
  }, e.formTitle), e.showBranding ? y0("a", {
    class: "brand-link",
    target: "_blank",
    href: "https://sentry.io/welcome/",
    title: "Powered by Sentry",
    rel: "noopener noreferrer",
    dangerouslySetInnerHTML: t
  }) : null);
}
function Mrb(e, t) {
  const n = [];
  return t.isNameRequired && !e.name && n.push(t.nameLabel), t.isEmailRequired && !e.email && n.push(t.emailLabel), e.message || n.push(t.messageLabel), n;
}
function aWo(e, t) {
  const n = e.get(t);
  return typeof n == "string" ? n.trim() : "";
}