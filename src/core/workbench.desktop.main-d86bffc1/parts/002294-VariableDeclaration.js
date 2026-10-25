var qye,
  hP,
  WZt,
  dWo,
  tkp,
  nkp,
  ikp,
  rkp,
  skp,
  okp,
  akp,
  ckp,
  lkp,
  ukp,
  dkp,
  hkp,
  pkp,
  mkp,
  gkp,
  fkp,
  vkp,
  _kp,
  bkp,
  ykp,
  hWo,
  a$n,
  aIt,
  Skp,
  pWo,
  kkp,
  mWo,
  gWo,
  Bpr,
  yL,
  wkp,
  cIt,
  Ckp,
  Tkp,
  fWo,
  GZt,
  Upr,
  Ekp,
  $pr,
  RHe,
  SL,
  vWo,
  Ikp,
  lIt,
  _Wo,
  c$n,
  $F,
  bWo,
  yWo,
  SWo,
  kWo,
  wWo,
  CWo,
  TWo,
  xkp,
  Akp,
  l$n,
  EWo,
  Rkp,
  Mkp,
  Dkp,
  Pkp,
  Lkp,
  Nkp,
  Okp,
  Fkp,
  IWo = W({
    "index.js"() {
      I(), Xu(), qye = Og, hP = qye.document, WZt = qye.navigator, dWo = "Report a Bug", tkp = "Cancel", nkp = "Send Bug Report", ikp = "Confirm", rkp = "Report a Bug", skp = "your.email@example.org", okp = "Email", akp = "What's the bug? What did you expect?", ckp = "Description", lkp = "Your Name", ukp = "Name", dkp = "Thank you for your report!", hkp = "(required)", pkp = "Add a screenshot", mkp = "Remove screenshot", gkp = "Highlight", fkp = "Hide", vkp = "Remove", _kp = "widget", bkp = "api", ykp = 5e3, hWo = (e, t = {
        includeReplay: !0
      }) => {
        if (!e.message) throw new Error("Unable to submit feedback with empty message");
        const n = Gu();
        if (!n) throw new Error("No client setup, cannot send feedback.");
        e.tags && Object.keys(e.tags).length && tv().setTags(e.tags);
        const i = ubi({
          source: bkp,
          url: jle(),
          ...e
        }, t);
        return new Promise((r, s) => {
          const o = setTimeout(() => s("Unable to determine if Feedback was correctly sent."), 3e4),
            a = n.on("afterSendEvent", (c, l) => {
              if (c.event_id === i) return clearTimeout(o), a(), l?.statusCode && l.statusCode >= 200 && l.statusCode < 300 ? r(i) : l?.statusCode === 403 ? s("Unable to send feedback. This could be because this domain is not in your list of allowed domains.") : s("Unable to send feedback. This could be because of network issues, or because you are using an ad-blocker.");
            });
        });
      }, a$n = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, aIt = 20, Skp = "http://www.w3.org/2000/svg", pWo = "rgba(88, 74, 192, 1)", kkp = {
        foreground: "#2b2233",
        background: "#ffffff",
        accentForeground: "white",
        accentBackground: pWo,
        successColor: "#268d75",
        errorColor: "#df3338",
        border: "1.5px solid rgba(41, 35, 47, 0.13)",
        boxShadow: "0px 4px 24px 0px rgba(43, 34, 51, 0.12)",
        outline: "1px auto var(--accent-background)",
        interactiveFilter: "brightness(95%)"
      }, mWo = {
        foreground: "#ebe6ef",
        background: "#29232f",
        accentForeground: "white",
        accentBackground: pWo,
        successColor: "#2da98c",
        errorColor: "#f55459",
        border: "1.5px solid rgba(235, 230, 239, 0.15)",
        boxShadow: "0px 4px 24px 0px rgba(43, 34, 51, 0.12)",
        outline: "1px auto var(--accent-background)",
        interactiveFilter: "brightness(150%)"
      }, gWo = ({
        lazyLoadIntegration: e,
        getModalIntegration: t,
        getScreenshotIntegration: n
      }) => ({
        id: r = "sentry-feedback",
        autoInject: s = !0,
        showBranding: o = !0,
        isEmailRequired: a = !1,
        isNameRequired: c = !1,
        showEmail: l = !0,
        showName: u = !0,
        enableScreenshot: h = !0,
        useSentryUser: p = {
          email: "email",
          name: "username"
        },
        tags: g,
        styleNonce: f,
        scriptNonce: v,
        colorScheme: b = "system",
        themeLight: y = {},
        themeDark: w = {},
        addScreenshotButtonLabel: E = pkp,
        cancelButtonLabel: x = tkp,
        confirmButtonLabel: A = ikp,
        emailLabel: M = okp,
        emailPlaceholder: D = skp,
        formTitle: L = rkp,
        isRequiredLabel: O = hkp,
        messageLabel: F = ckp,
        messagePlaceholder: H = akp,
        nameLabel: B = ukp,
        namePlaceholder: G = lkp,
        removeScreenshotButtonLabel: j = mkp,
        submitButtonLabel: q = nkp,
        successMessageText: z = dkp,
        triggerLabel: Y = dWo,
        triggerAriaLabel: Z = "",
        highlightToolText: X = gkp,
        hideToolText: K = fkp,
        removeHighlightText: Q = vkp,
        onFormOpen: te,
        onFormClose: ee,
        onSubmitSuccess: ne,
        onSubmitError: oe,
        onFormSubmitted: ce
      } = {}) => {
        const le = {
          id: r,
          autoInject: s,
          showBranding: o,
          isEmailRequired: a,
          isNameRequired: c,
          showEmail: l,
          showName: u,
          enableScreenshot: h,
          useSentryUser: p,
          tags: g,
          styleNonce: f,
          scriptNonce: v,
          colorScheme: b,
          themeDark: w,
          themeLight: y,
          triggerLabel: Y,
          triggerAriaLabel: Z,
          cancelButtonLabel: x,
          submitButtonLabel: q,
          confirmButtonLabel: A,
          formTitle: L,
          emailLabel: M,
          emailPlaceholder: D,
          messageLabel: F,
          messagePlaceholder: H,
          nameLabel: B,
          namePlaceholder: G,
          successMessageText: z,
          isRequiredLabel: O,
          addScreenshotButtonLabel: E,
          removeScreenshotButtonLabel: j,
          highlightToolText: X,
          hideToolText: K,
          removeHighlightText: Q,
          onFormClose: ee,
          onFormOpen: te,
          onSubmitError: oe,
          onSubmitSuccess: ne,
          onFormSubmitted: ce
        };
        let ue = null,
          de = [];
        const pe = ye => {
            if (!ue) {
              const ke = hP.createElement("div");
              ke.id = String(ye.id), hP.body.appendChild(ke), ue = ke.attachShadow({
                mode: "open"
              }), ue.appendChild(hrb(ye));
            }
            return ue;
          },
          fe = async ye => {
            const ke = ye.enableScreenshot && crb();
            let Re, Ne;
            try {
              Re = (t ? t() : await e("feedbackModalIntegration", v))(), xmt(Re);
            } catch {
              throw a$n && Jr.error("[Feedback] Error when trying to load feedback integrations. Try using `feedbackSyncIntegration` in your `Sentry.init`."), new Error("[Feedback] Missing feedback modal integration!");
            }
            try {
              const qe = ke ? n ? n() : await e("feedbackScreenshotIntegration", v) : void 0;
              qe && (Ne = qe(), xmt(Ne));
            } catch {
              a$n && Jr.error("[Feedback] Missing feedback screenshot integration. Proceeding without screenshots.");
            }
            const Ke = Re.createDialog({
              options: {
                ...ye,
                onFormClose: () => {
                  Ke?.close(), ye.onFormClose?.();
                },
                onFormSubmitted: () => {
                  Ke?.close(), ye.onFormSubmitted?.();
                }
              },
              screenshotIntegration: Ne,
              sendFeedback: hWo,
              shadow: pe(ye)
            });
            return Ke;
          },
          me = (ye, ke = {}) => {
            const Re = Dpr(le, ke),
              Ne = typeof ye == "string" ? hP.querySelector(ye) : typeof ye.addEventListener == "function" ? ye : null;
            if (!Ne) throw a$n && Jr.error("[Feedback] Unable to attach to target element"), new Error("Unable to attach to target element");
            let Ke = null;
            const qe = async () => {
              Ke || (Ke = await fe({
                ...Re,
                onFormSubmitted: () => {
                  Ke?.removeFromDom(), Re.onFormSubmitted?.();
                }
              })), Ke.appendToDom(), Ke.open();
            };
            Ne.addEventListener("click", qe);
            const je = () => {
              de = de.filter(it => it !== je), Ke?.removeFromDom(), Ke = null, Ne.removeEventListener("click", qe);
            };
            return de.push(je), je;
          },
          Ce = (ye = {}) => {
            const ke = Dpr(le, ye),
              Re = pe(ke),
              Ne = drb({
                triggerLabel: ke.triggerLabel,
                triggerAriaLabel: ke.triggerAriaLabel,
                shadow: Re,
                styleNonce: f
              });
            return me(Ne.el, {
              ...ke,
              onFormOpen() {
                Ne.hide();
              },
              onFormClose() {
                Ne.show();
              },
              onFormSubmitted() {
                Ne.show();
              }
            }), Ne;
          };
        return {
          name: "Feedback",
          setupOnce() {
            !fvn() || !le.autoInject || (hP.readyState === "loading" ? hP.addEventListener("DOMContentLoaded", () => Ce().appendToDom()) : Ce().appendToDom());
          },
          attachTo: me,
          createWidget(ye = {}) {
            const ke = Ce(Dpr(le, ye));
            return ke.appendToDom(), ke;
          },
          async createForm(ye = {}) {
            return fe(Dpr(le, ye));
          },
          remove() {
            ue && (ue.parentElement?.remove(), ue = null), de.forEach(ye => ye()), de = [];
          }
        };
      }, GZt = {}, Upr = [], Ekp = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, $pr = Array.isArray, Bpr = Upr.slice, yL = {
        __e: function (e, t, n, i) {
          for (var r, s, o; t = t.__;) if ((r = t.__c) && !r.__) try {
            if ((s = r.constructor) && s.getDerivedStateFromError != null && (r.setState(s.getDerivedStateFromError(e)), o = r.__d), r.componentDidCatch != null && (r.componentDidCatch(e, i || {}), o = r.__d), o) return r.__E = r;
          } catch (a) {
            e = a;
          }
          throw e;
        }
      }, wkp = 0, Lpr.prototype.setState = function (e, t) {
        var n;
        n = this.__s != null && this.__s !== this.state ? this.__s : this.__s = Est({}, this.state), typeof e == "function" && (e = e(Est({}, n), this.props)), e && Est(n, e), e != null && this.__v && (t && this._sb.push(t), qSp(this));
      }, Lpr.prototype.forceUpdate = function (e) {
        this.__v && (this.__e = !0, e && this.__h.push(e), qSp(this));
      }, Lpr.prototype.render = s$n, cIt = [], Tkp = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, fWo = function (e, t) {
        return e.__v.__b - t.__v.__b;
      }, Npr.__r = 0, lIt = 0, _Wo = [], c$n = [], $F = yL, bWo = $F.__b, yWo = $F.__r, SWo = $F.diffed, kWo = $F.__c, wWo = $F.unmount, CWo = $F.__, $F.__b = function (e) {
        SL = null, bWo && bWo(e);
      }, $F.__ = function (e, t) {
        t.__k && t.__k.__m && (e.__m = t.__k.__m), CWo && CWo(e, t);
      }, $F.__r = function (e) {
        yWo && yWo(e), RHe = 0;
        var t = (SL = e.__c).__H;
        t && (vWo === SL ? (t.__h = [], SL.__h = [], t.__.forEach(function (n) {
          n.__N && (n.__ = n.__N), n.__V = c$n, n.__N = n.i = void 0;
        })) : (t.__h.forEach(Fpr), t.__h.forEach(sWo), t.__h = [], RHe = 0)), vWo = SL;
      }, $F.diffed = function (e) {
        SWo && SWo(e);
        var t = e.__c;
        t && t.__H && (t.__H.__h.length && (_Wo.push(t) !== 1 && Ikp === $F.requestAnimationFrame || ((Ikp = $F.requestAnimationFrame) || xrb)(Irb)), t.__H.__.forEach(function (n) {
          n.i && (n.__H = n.i), n.__V !== c$n && (n.__ = n.__V), n.i = void 0, n.__V = c$n;
        })), vWo = SL = null;
      }, $F.__c = function (e, t) {
        t.some(function (n) {
          try {
            n.__h.forEach(Fpr), n.__h = n.__h.filter(function (i) {
              return !i.__ || sWo(i);
            });
          } catch (i) {
            t.some(function (r) {
              r.__h && (r.__h = []);
            }), t = [], $F.__e(i, n.__v);
          }
        }), kWo && kWo(e, t);
      }, $F.unmount = function (e) {
        wWo && wWo(e);
        var t,
          n = e.__c;
        n && n.__H && (n.__H.__.forEach(function (i) {
          try {
            Fpr(i);
          } catch (r) {
            t = r;
          }
        }), n.__H = void 0, t && $F.__e(t, n.__v));
      }, TWo = typeof requestAnimationFrame == "function", xkp = Object.defineProperty({
        __proto__: null,
        useCallback: HZt,
        useContext: wrb,
        useDebugValue: Crb,
        useEffect: yrb,
        useErrorBoundary: Trb,
        useId: Erb,
        useImperativeHandle: krb,
        useLayoutEffect: JSp,
        useMemo: o$n,
        useReducer: QSp,
        useRef: Srb,
        useState: oIt
      }, Symbol.toStringTag, {
        value: "Module"
      }), Akp = "http://www.w3.org/2000/svg", l$n = 16, EWo = 17, Rkp = "http://www.w3.org/2000/svg", Mkp = `
.dialog {
  position: fixed;
  z-index: var(--z-index);
  margin: 0;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  height: 100vh;
  width: 100vw;

  color: var(--dialog-color, var(--foreground));
  fill: var(--dialog-color, var(--foreground));
  line-height: 1.75em;

  background-color: rgba(0, 0, 0, 0.05);
  border: none;
  inset: 0;
  opacity: 1;
  transition: opacity 0.2s ease-in-out;
}

.dialog__position {
  position: fixed;
  z-index: var(--z-index);
  inset: var(--dialog-inset);
  padding: var(--page-margin);
  display: flex;
  max-height: calc(100vh - (2 * var(--page-margin)));
}
@media (max-width: 600px) {
  .dialog__position {
    inset: var(--page-margin);
    padding: 0;
  }
}

.dialog__position:has(.editor) {
  inset: var(--page-margin);
  padding: 0;
}

.dialog:not([open]) {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
}
.dialog:not([open]) .dialog__content {
  transform: translate(0, -16px) scale(0.98);
}

.dialog__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: var(--dialog-padding, 24px);
  max-width: 100%;
  width: 100%;
  max-height: 100%;
  overflow: auto;

  background: var(--dialog-background, var(--background));
  border-radius: var(--dialog-border-radius, 20px);
  border: var(--dialog-border, var(--border));
  box-shadow: var(--dialog-box-shadow, var(--box-shadow));
  transform: translate(0, 0) scale(1);
  transition: transform 0.2s ease-in-out;
}

`, Dkp = `
.dialog__header {
  display: flex;
  gap: 4px;
  justify-content: space-between;
  font-weight: var(--dialog-header-weight, 600);
  margin: 0;
}
.dialog__title {
  align-self: center;
  width: var(--form-width, 272px);
}

@media (max-width: 600px) {
  .dialog__title {
    width: auto;
  }
}

.dialog__position:has(.editor) .dialog__title {
  width: auto;
}


.brand-link {
  display: inline-flex;
}
.brand-link:focus-visible {
  outline: var(--outline);
}
`, Pkp = `
.form {
  display: flex;
  overflow: auto;
  flex-direction: row;
  gap: 16px;
  flex: 1 0;
}

.form fieldset {
  border: none;
  margin: 0;
  padding: 0;
}

.form__right {
  flex: 0 0 auto;
  display: flex;
  overflow: auto;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  width: var(--form-width, 100%);
}

.dialog__position:has(.editor) .form__right {
  width: var(--form-width, 272px);
}

.form__top {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form__error-container {
  color: var(--error-color);
  fill: var(--error-color);
}

.form__label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0px;
}

.form__label__text {
  display: flex;
  gap: 4px;
  align-items: center;
}

.form__label__text--required {
  font-size: 0.85em;
}

.form__input {
  font-family: inherit;
  line-height: inherit;
  background: transparent;
  box-sizing: border-box;
  border: var(--input-border, var(--border));
  border-radius: var(--input-border-radius, 6px);
  color: var(--input-color, inherit);
  fill: var(--input-color, inherit);
  font-size: var(--input-font-size, inherit);
  font-weight: var(--input-font-weight, 500);
  padding: 6px 12px;
}

.form__input::placeholder {
  opacity: 0.65;
  color: var(--input-placeholder-color, inherit);
  filter: var(--interactive-filter);
}

.form__input:focus-visible {
  outline: var(--input-focus-outline, var(--outline));
}

.form__input--textarea {
  font-family: inherit;
  resize: vertical;
}

.error {
  color: var(--error-color);
  fill: var(--error-color);
}
`, Lkp = `
.btn-group {
  display: grid;
  gap: 8px;
}

.btn {
  line-height: inherit;
  border: var(--button-border, var(--border));
  border-radius: var(--button-border-radius, 6px);
  cursor: pointer;
  font-family: inherit;
  font-size: var(--button-font-size, inherit);
  font-weight: var(--button-font-weight, 600);
  padding: var(--button-padding, 6px 16px);
}
.btn[disabled] {
  opacity: 0.6;
  pointer-events: none;
}

.btn--primary {
  color: var(--button-primary-color, var(--accent-foreground));
  fill: var(--button-primary-color, var(--accent-foreground));
  background: var(--button-primary-background, var(--accent-background));
  border: var(--button-primary-border, var(--border));
  border-radius: var(--button-primary-border-radius, 6px);
  font-weight: var(--button-primary-font-weight, 500);
}
.btn--primary:hover {
  color: var(--button-primary-hover-color, var(--accent-foreground));
  fill: var(--button-primary-hover-color, var(--accent-foreground));
  background: var(--button-primary-hover-background, var(--accent-background));
  filter: var(--interactive-filter);
}
.btn--primary:focus-visible {
  background: var(--button-primary-hover-background, var(--accent-background));
  filter: var(--interactive-filter);
  outline: var(--button-primary-focus-outline, var(--outline));
}

.btn--default {
  color: var(--button-color, var(--foreground));
  fill: var(--button-color, var(--foreground));
  background: var(--button-background, var(--background));
  border: var(--button-border, var(--border));
  border-radius: var(--button-border-radius, 6px);
  font-weight: var(--button-font-weight, 500);
}
.btn--default:hover {
  color: var(--button-color, var(--foreground));
  fill: var(--button-color, var(--foreground));
  background: var(--button-hover-background, var(--background));
  filter: var(--interactive-filter);
}
.btn--default:focus-visible {
  background: var(--button-hover-background, var(--background));
  filter: var(--interactive-filter);
  outline: var(--button-focus-outline, var(--outline));
}
`, Nkp = `
.success__position {
  position: fixed;
  inset: var(--dialog-inset);
  padding: var(--page-margin);
  z-index: var(--z-index);
}
.success__content {
  background: var(--success-background, var(--background));
  border: var(--success-border, var(--border));
  border-radius: var(--success-border-radius, 1.7em/50%);
  box-shadow: var(--success-box-shadow, var(--box-shadow));
  font-weight: var(--success-font-weight, 600);
  color: var(--success-color);
  fill: var(--success-color);
  padding: 12px 24px;
  line-height: 1.75em;

  display: grid;
  align-items: center;
  grid-auto-flow: column;
  gap: 6px;
  cursor: default;
}

.success__icon {
  display: flex;
}
`, Okp = () => ({
        name: "FeedbackModal",
        setupOnce() {},
        createDialog: ({
          options: e,
          screenshotIntegration: t,
          sendFeedback: n,
          shadow: i
        }) => {
          const r = i,
            s = e.useSentryUser,
            o = Orb(),
            a = hP.createElement("div"),
            c = Nrb(e.styleNonce);
          let l = "";
          const u = {
              get el() {
                return a;
              },
              appendToDom() {
                !r.contains(c) && !r.contains(a) && (r.appendChild(c), r.appendChild(a));
              },
              removeFromDom() {
                a.remove(), c.remove(), hP.body.style.overflow = l;
              },
              open() {
                p(!0), e.onFormOpen?.(), Gu()?.emit("openFeedbackWidget"), l = hP.body.style.overflow, hP.body.style.overflow = "hidden";
              },
              close() {
                p(!1), hP.body.style.overflow = l;
              }
            },
            h = t?.createInput({
              h: y0,
              hooks: xkp,
              dialog: u,
              options: e
            }),
            p = g => {
              brb(y0(Lrb, {
                options: e,
                screenshotInput: h,
                showName: e.showName || e.isNameRequired,
                showEmail: e.showEmail || e.isEmailRequired,
                defaultName: s && o?.[s.name] || "",
                defaultEmail: s && o?.[s.email] || "",
                onFormClose: () => {
                  p(!1), e.onFormClose?.();
                },
                onSubmit: n,
                onSubmitSuccess: (f, v) => {
                  p(!1), e.onSubmitSuccess?.(f, v);
                },
                onSubmitError: f => {
                  e.onSubmitError?.(f);
                },
                onFormSubmitted: () => {
                  e.onFormSubmitted?.();
                },
                open: g
              }), a);
            };
          return u;
        }
      }), Fkp = () => ({
        name: "FeedbackScreenshot",
        setupOnce() {},
        createInput: ({
          h: e,
          hooks: t,
          dialog: n,
          options: i
        }) => {
          const r = hP.createElement("canvas");
          return {
            input: Wrb({
              h: e,
              hooks: t,
              outputBuffer: r,
              dialog: n,
              options: i
            }),
            value: async () => {
              const s = await new Promise(o => {
                r.toBlob(o, "image/png");
              });
              if (s) return {
                data: new Uint8Array(await s.arrayBuffer()),
                filename: "screenshot.png",
                contentType: "application/png"
              };
            }
          };
        }
      });
    }
  });
function Bkp() {
  return Hpr > 0;
}
function Grb() {
  Hpr++, setTimeout(() => {
    Hpr--;
  });
}
function jZt(e, t = {}) {
  function n(r) {
    return typeof r == "function";
  }
  if (!n(e)) return e;
  try {
    const r = e.__sentry_wrapped__;
    if (r) return typeof r == "function" ? r : e;
    if (ROt(e)) return e;
  } catch {
    return e;
  }
  const i = function (...r) {
    try {
      const s = r.map(o => jZt(o, t));
      return e.apply(this, s);
    } catch (s) {
      throw Grb(), f5(o => {
        o.addEventProcessor(a => (t.mechanism && (vKe(a, void 0, void 0), IW(a, t.mechanism)), a.extra = {
          ...a.extra,
          arguments: r
        }, a)), Jm(s);
      }), s;
    }
  };
  try {
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (i[r] = e[r]);
  } catch {}
  l_i(i, e), EW(e, "__sentry_wrapped__", i);
  try {
    Object.getOwnPropertyDescriptor(i, "name").configurable && Object.defineProperty(i, "name", {
      get() {
        return e.name;
      }
    });
  } catch {}
  return i;
}
function xWo() {
  const e = jle(),
    {
      referrer: t
    } = Q_.document || {},
    {
      userAgent: n
    } = Q_.navigator || {},
    i = {
      ...(t && {
        Referer: t
      }),
      ...(n && {
        "User-Agent": n
      })
    };
  return {
    url: e,
    headers: i
  };
}
var Q_,
  Hpr,
  IH = W({
    "helpers.js"() {
      I(), Xu(), Q_ = Og, Hpr = 0;
    }
  });
async function Ukp(e, t) {
  const n = $kp[e],
    i = AWo.Sentry = AWo.Sentry || {};
  if (!n) throw new Error(`Cannot lazy load integration: ${e}`);
  const r = i[e];
  if (typeof r == "function" && !("_isShim" in r)) return r;
  const s = jrb(n),
    o = Q_.document.createElement("script");
  o.src = s, o.crossOrigin = "anonymous", o.referrerPolicy = "strict-origin", t && o.setAttribute("nonce", t);
  const a = new Promise((h, p) => {
      o.addEventListener("load", () => h()), o.addEventListener("error", p);
    }),
    c = Q_.document.currentScript,
    l = Q_.document.body || Q_.document.head || c?.parentElement;
  if (l) l.appendChild(o);else throw new Error(`Could not find parent element to insert lazy-loaded ${e} script`);
  try {
    await a;
  } catch {
    throw new Error(`Error when loading integration: ${e}`);
  }
  const u = i[e];
  if (typeof u != "function") throw new Error(`Could not load integration: ${e}`);
  return u;
}
function jrb(e) {
  const n = Gu()?.getOptions()?.cdnBaseUrl || "https://browser.sentry-cdn.com";
  return new URL(`/${kCe}/${e}.min.js`, n).toString();
}
var $kp,
  AWo,
  Hkp = W({
    "lazyLoadIntegration.js"() {
      I(), Xu(), IH(), $kp = {
        replayIntegration: "replay",
        replayCanvasIntegration: "replay-canvas",
        feedbackIntegration: "feedback",
        feedbackModalIntegration: "feedback-modal",
        feedbackScreenshotIntegration: "feedback-screenshot",
        captureConsoleIntegration: "captureconsole",
        contextLinesIntegration: "contextlines",
        linkedErrorsIntegration: "linkederrors",
        dedupeIntegration: "dedupe",
        extraErrorDataIntegration: "extraerrordata",
        graphqlClientIntegration: "graphqlclient",
        httpClientIntegration: "httpclient",
        reportingObserverIntegration: "reportingobserver",
        rewriteFramesIntegration: "rewriteframes",
        browserProfilingIntegration: "browserprofiling",
        moduleMetadataIntegration: "modulemetadata",
        instrumentAnthropicAiClient: "instrumentanthropicaiclient",
        instrumentOpenAiClient: "instrumentopenaiclient",
        instrumentGoogleGenAIClient: "instrumentgooglegenaiclient"
      }, AWo = Q_;
    }
  }),
  Wkp,
  Vrb = W({
    "feedbackAsync.js"() {
      I(), IWo(), Hkp(), Wkp = gWo({
        lazyLoadIntegration: Ukp
      });
    }
  }),
  RWo,
  qrb = W({
    "feedbackSync.js"() {
      I(), IWo(), RWo = gWo({
        getModalIntegration: () => Okp,
        getScreenshotIntegration: () => Fkp
      });
    }
  });
function Wpr(e, t) {
  const n = DWo(e, t),
    i = {
      type: Xrb(t),
      value: Zrb(t)
    };
  return n.length && (i.stacktrace = {
    frames: n
  }), i.type === void 0 && i.value === "" && (i.value = "Unrecoverable error caught"), i;
}
function zrb(e, t, n, i) {
  const s = Gu()?.getOptions().normalizeDepth,
    o = esb(t),
    a = {
      __serialized__: Hfn(t, s)
    };
  if (o) return {
    exception: {
      values: [Wpr(e, o)]
    },
    extra: a
  };
  const c = {
    exception: {
      values: [{
        type: mKe(t) ? t.constructor.name : i ? "UnhandledRejection" : "Error",
        value: Qrb(t, {
          isUnhandledRejection: i
        })
      }]
    },
    extra: a
  };
  if (n) {
    const l = DWo(e, n);
    l.length && (c.exception.values[0].stacktrace = {
      frames: l
    });
  }
  return c;
}
function MWo(e, t) {
  return {
    exception: {
      values: [Wpr(e, t)]
    }
  };
}
function DWo(e, t) {
  const n = t.stacktrace || t.stack || "",
    i = Krb(t),
    r = Yrb(t);
  try {
    return e(n, i, r);
  } catch {}
  return [];
}
function Krb(e) {
  return e && qkp.test(e.message) ? 1 : 0;
}
function Yrb(e) {
  return typeof e.framesToPop == "number" ? e.framesToPop : 0;
}
function Gkp(e) {
  return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u" ? e instanceof WebAssembly.Exception : !1;
}
function Xrb(e) {
  const t = e?.name;
  return !t && Gkp(e) ? e.message && Array.isArray(e.message) && e.message.length == 2 ? e.message[0] : "WebAssembly.Exception" : t;
}
function Zrb(e) {
  const t = e?.message;
  return Gkp(e) ? Array.isArray(e.message) && e.message.length == 2 ? e.message[1] : "wasm exception" : t ? t.error && typeof t.error.message == "string" ? t.error.message : t : "No error message";
}
function jkp(e, t, n, i) {
  const r = n?.syntheticException || void 0,
    s = Gpr(e, t, r, i);
  return IW(s), s.level = "error", n?.event_id && (s.event_id = n.event_id), U5e(s);
}
function Vkp(e, t, n = "info", i, r) {
  const s = i?.syntheticException || void 0,
    o = PWo(e, t, s, r);
  return o.level = n, i?.event_id && (o.event_id = i.event_id), U5e(o);
}
function Gpr(e, t, n, i, r) {
  let s;
  if (AOt(t) && t.error) return MWo(e, t.error);
  if (Tfn(t) || yZr(t)) {
    const o = t;
    if ("stack" in t) s = MWo(e, t);else {
      const a = o.name || (Tfn(o) ? "DOMError" : "DOMException"),
        c = o.message ? `${a}: ${o.message}` : a;
      s = PWo(e, c, n, i), vKe(s, c);
    }
    return "code" in o && (s.tags = {
      ...s.tags,
      "DOMException.code": `${o.code}`
    }), s;
  }
  return CCe(t) ? MWo(e, t) : aY(t) || mKe(t) ? (s = zrb(e, t, n, r), IW(s, {
    synthetic: !0
  }), s) : (s = PWo(e, t, n, i), vKe(s, `${t}`, void 0), IW(s, {
    synthetic: !0
  }), s);
}
function PWo(e, t, n, i) {
  const r = {};
  if (i && n) {
    const s = DWo(e, n);
    s.length && (r.exception = {
      values: [{
        value: t,
        stacktrace: {
          frames: s
        }
      }]
    }), IW(r, {
      synthetic: !0
    });
  }
  if (mmt(t)) {
    const {
      __sentry_template_string__: s,
      __sentry_template_values__: o
    } = t;
    return r.logentry = {
      message: s,
      params: o
    }, r;
  }
  return r.message = t, r;
}
function Qrb(e, {
  isUnhandledRejection: t
}) {
  const n = u_i(e),
    i = t ? "promise rejection" : "exception";
  return AOt(e) ? `Event \`ErrorEvent\` captured as ${i} with message \`${e.message}\`` : mKe(e) ? `Event \`${Jrb(e)}\` (type=${e.type}) captured as ${i}` : `Object captured as ${i} with keys: ${n}`;
}
function Jrb(e) {
  try {
    const t = Object.getPrototypeOf(e);
    return t ? t.constructor.name : void 0;
  } catch {}
}
function esb(e) {
  for (const t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
    const n = e[t];
    if (n instanceof Error) return n;
  }
}
var qkp,
  u$n = W({
    "eventbuilder.js"() {
      I(), Xu(), qkp = /Minified React error #\d+;/i;
    }
  });
function tsb(e) {
  return {
    release: typeof __SENTRY_RELEASE__ == "string" ? __SENTRY_RELEASE__ : Q_.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...e
  };
}
var LWo,
  zkp = W({
    "client.js"() {
      I(), Xu(), u$n(), IH(), LWo = class extends Jfn {
        constructor(e) {
          const t = tsb(e),
            n = Q_.SENTRY_SDK_SOURCE || pes();
          oJr(t, "browser", ["browser"], n), t._metadata?.sdk && (t._metadata.sdk.settings = {
            infer_ip: t.sendDefaultPii ? "auto" : "never",
            ...t._metadata.sdk.settings
          }), super(t);
          const {
              sendDefaultPii: i,
              sendClientReports: r,
              enableLogs: s,
              _experiments: o,
              enableMetrics: a
            } = this._options,
            c = a ?? o?.enableMetrics ?? !0;
          Q_.document && (r || s || c) && Q_.document.addEventListener("visibilitychange", () => {
            Q_.document.visibilityState === "hidden" && (r && this._flushOutcomes(), s && Xfn(this), c && Qfn(this));
          }), i && this.on("beforeSendSession", sJr);
        }
        eventFromException(e, t) {
          return jkp(this._options.stackParser, e, t, this._options.attachStacktrace);
        }
        eventFromMessage(e, t = "info", n) {
          return Vkp(this._options.stackParser, e, t, n, this._options.attachStacktrace);
        }
        _prepareEvent(e, t, n, i) {
          return e.platform = e.platform || "javascript", super._prepareEvent(e, t, n, i);
        }
      };
    }
  });
function NWo(e, t = Ivn("fetch")) {
  let n = 0,
    i = 0;
  async function r(s) {
    const o = s.body.length;
    n += o, i++;
    const a = {
      body: s.body,
      method: "POST",
      referrerPolicy: "strict-origin",
      headers: e.headers,
      keepalive: n <= 6e4 && i < 15,
      ...e.fetchOptions
    };
    try {
      const c = await t(e.url, a);
      return {
        statusCode: c.status,
        headers: {
          "x-sentry-rate-limits": c.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": c.headers.get("Retry-After")
        }
      };
    } catch (c) {
      throw z9c("fetch"), c;
    } finally {
      n -= o, i--;
    }
  }
  return GOt(e, r, evn(e.bufferSize || Kkp));
}
var Kkp,
  OWo = W({
    "fetch.js"() {
      I(), Xu(), MW(), Kkp = 40;
    }
  });
function VZt(e, t, n, i) {
  const r = {
    filename: e,
    function: t === "<anonymous>" ? kU : t,
    in_app: !0
  };
  return n !== void 0 && (r.lineno = n), i !== void 0 && (r.colno = i), r;
}
var Ykp,
  Xkp,
  Zkp,
  Qkp,
  Jkp,
  ewp,
  twp,
  nwp,
  iwp,
  rwp,
  FWo,
  swp,
  owp,
  awp,
  BWo,
  cwp,
  lwp,
  uwp,
  dwp,
  hwp,
  pwp,
  mwp,
  gwp,
  fwp,
  UWo,
  $Wo,
  HWo,
  vwp = W({
    "stack-parsers.js"() {
      I(), Xu(), Ykp = 10, Xkp = 20, Zkp = 30, Qkp = 40, Jkp = 50, ewp = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, twp = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, nwp = /\((\S*)(?::(\d+))(?::(\d+))\)/, iwp = /at (.+?) ?\(data:(.+?),/, rwp = e => {
        const t = e.match(iwp);
        if (t) return {
          filename: `<data:${t[2]}>`,
          function: t[1]
        };
        const n = ewp.exec(e);
        if (n) {
          const [, r, s, o] = n;
          return VZt(r, kU, +s, +o);
        }
        const i = twp.exec(e);
        if (i) {
          if (i[2] && i[2].indexOf("eval") === 0) {
            const a = nwp.exec(i[2]);
            a && (i[2] = a[1], i[3] = a[2], i[4] = a[3]);
          }
          const [s, o] = HWo(i[1] || kU, i[2]);
          return VZt(o, s, i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0);
        }
      }, FWo = [Zkp, rwp], swp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, owp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, awp = e => {
        const t = swp.exec(e);
        if (t) {
          if (t[3] && t[3].indexOf(" > eval") > -1) {
            const s = owp.exec(t[3]);
            s && (t[1] = t[1] || "eval", t[3] = s[1], t[4] = s[2], t[5] = "");
          }
          let i = t[3],
            r = t[1] || kU;
          return [r, i] = HWo(r, i), VZt(i, r, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
        }
      }, BWo = [Jkp, awp], cwp = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:[-a-z]+):.*?):(\d+)(?::(\d+))?\)?\s*$/i, lwp = e => {
        const t = cwp.exec(e);
        return t ? VZt(t[2], t[1] || kU, +t[3], t[4] ? +t[4] : void 0) : void 0;
      }, uwp = [Qkp, lwp], dwp = / line (\d+).*script (?:in )?(\S+)(?:: in function (\S+))?$/i, hwp = e => {
        const t = dwp.exec(e);
        return t ? VZt(t[2], t[3] || kU, +t[1]) : void 0;
      }, pwp = [Ykp, hwp], mwp = / line (\d+), column (\d+)\s*(?:in (?:<anonymous function: ([^>]+)>|([^)]+))\(.*\))? in (.*):\s*$/i, gwp = e => {
        const t = mwp.exec(e);
        return t ? VZt(t[5], t[3] || t[4] || kU, +t[1], +t[2]) : void 0;
      }, fwp = [Xkp, gwp], UWo = [FWo, BWo], $Wo = Jvi(...UWo), HWo = (e, t) => {
        const n = e.indexOf("safari-extension") !== -1,
          i = e.indexOf("safari-web-extension") !== -1;
        return n || i ? [e.indexOf("@") !== -1 ? e.split("@")[0] : kU, n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t];
      };
    }
  });
function nsb(e, {
  metadata: t,
  tunnel: n,
  dsn: i
}) {
  const r = {
      event_id: e.event_id,
      sent_at: new Date().toISOString(),
      ...(t?.sdk && {
        sdk: {
          name: t.sdk.name,
          version: t.sdk.version
        }
      }),
      ...(!!n && !!i && {
        dsn: Kle(i)
      })
    },
    s = isb(e);
  return ZJ(r, [s]);
}
function isb(e) {
  return [{
    type: "user_report"
  }, e];
}
var rsb = W({
    "userfeedback.js"() {
      I(), Xu();
    }
  }),
  Eg,
  uQ = W({
    "debug-build.js"() {
      I(), Eg = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__;
    }
  });
function ssb(e) {
  return function (n) {
    Gu() === e && v5({
      category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
      event_id: n.event_id,
      level: n.level,
      message: F5e(n)
    }, {
      event: n
    });
  };
}