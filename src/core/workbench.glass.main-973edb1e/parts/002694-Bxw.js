function Bxw({
  h: t,
  hooks: e,
  outputBuffer: n,
  dialog: i,
  options: r
}) {
  const s = Oxw({
      hooks: e
    }),
    o = Lxw({
      h: t
    }),
    a = Dxw({
      h: t
    }),
    l = {
      __html: Nxw(r.styleNonce).innerText
    },
    c = i.el.style,
    u = ({
      screenshot: d
    }) => {
      const [h, p] = e.useState("highlight"),
        [f, g] = e.useState([]),
        _ = e.useRef(null),
        b = e.useRef(null),
        y = e.useRef(null),
        S = e.useRef(null),
        [k, w] = e.useState(1),
        T = e.useMemo(() => {
          const O = QO.getElementById(r.id);
          if (!O) return "white";
          const U = getComputedStyle(O);
          return U.getPropertyValue("--button-primary-background") || U.getPropertyValue("--accent-background");
        }, [r.id]);
      e.useLayoutEffect(() => {
        const O = () => {
          const U = _.current;
          U && (LRt(d.canvas, {
            alpha: !1
          }, j => {
            const $ = Math.min(U.clientWidth / j.width, U.clientHeight / j.height);
            w($);
          }), (U.clientHeight === 0 || U.clientWidth === 0) && setTimeout(O, 0));
        };
        return O(), LDe.addEventListener("resize", O), () => {
          LDe.removeEventListener("resize", O);
        };
      }, [d]);
      const I = e.useCallback((O, U) => {
        LRt(O, {
          alpha: !0
        }, (j, $) => {
          $.scale(U, U), j.width = d.canvas.width, j.height = d.canvas.height;
        });
      }, [d]);
      e.useEffect(() => {
        I(b.current, d.dpi), $Zl(b.current, d.canvas);
      }, [d]), e.useEffect(() => {
        I(y.current, d.dpi), LRt(y.current, {
          alpha: !0
        }, (O, U) => {
          U.clearRect(0, 0, O.width, O.height);
        }), HZl(y.current, T, f);
      }, [f, T]), e.useEffect(() => {
        I(n, d.dpi), $Zl(n, d.canvas), LRt(QO.createElement("canvas"), {
          alpha: !0
        }, (O, U) => {
          U.scale(d.dpi, d.dpi), O.width = d.canvas.width, O.height = d.canvas.height, HZl(O, T, f), $Zl(n, O);
        });
      }, [f, d, T]);
      const A = O => {
          if (!h || !S.current) return;
          const U = S.current.getBoundingClientRect(),
            j = {
              type: h,
              x: O.offsetX / k,
              y: O.offsetY / k
            },
            $ = (z, K) => {
              const G = (K.clientX - U.x) / k,
                Y = (K.clientY - U.y) / k;
              return {
                type: z.type,
                x: Math.min(z.x, G),
                y: Math.min(z.y, Y),
                w: Math.abs(G - z.x),
                h: Math.abs(Y - z.y)
              };
            },
            H = z => {
              LRt(y.current, {
                alpha: !0
              }, (K, G) => {
                G.clearRect(0, 0, K.width, K.height);
              }), HZl(y.current, T, [...f, $(j, z)]);
            },
            W = z => {
              const K = $(j, z);
              K.w * k >= 1 && K.h * k >= 1 && g(G => [...G, K]), QO.removeEventListener("mousemove", H), QO.removeEventListener("mouseup", W);
            };
          QO.addEventListener("mousemove", H), QO.addEventListener("mouseup", W);
        },
        P = e.useCallback(O => U => {
          U.preventDefault(), U.stopPropagation(), g(j => {
            const $ = [...j];
            return $.splice(O, 1), $;
          });
        }, []),
        M = {
          width: `${d.canvas.width * k}px`,
          height: `${d.canvas.height * k}px`
        },
        N = O => {
          O.stopPropagation();
        };
      return t("div", {
        class: "editor"
      }, t("style", {
        nonce: r.styleNonce,
        dangerouslySetInnerHTML: l
      }), t("div", {
        class: "editor__image-container"
      }, t("div", {
        class: "editor__canvas-container",
        ref: _
      }, t("canvas", {
        ref: b,
        id: "background",
        style: M
      }), t("canvas", {
        ref: y,
        id: "foreground",
        style: M
      }), t("div", {
        ref: S,
        onMouseDown: A,
        style: M
      }, f.map((O, U) => t("div", {
        key: U,
        class: "editor__rect",
        style: {
          top: `${O.y * k}px`,
          left: `${O.x * k}px`,
          width: `${O.w * k}px`,
          height: `${O.h * k}px`
        }
      }, t("button", {
        "aria-label": r.removeHighlightText,
        onClick: P(U),
        onMouseDown: N,
        onMouseUp: N,
        type: "button"
      }, t(a, null))))))), t(o, {
        options: r,
        action: h,
        setAction: p
      }));
    };
  return function ({
    onError: h
  }) {
    const [p, f] = e.useState();
    return s({
      onBeforeScreenshot: e.useCallback(() => {
        c.display = "none";
      }, []),
      onScreenshot: e.useCallback((g, _) => {
        LRt(QO.createElement("canvas"), {
          alpha: !1
        }, (b, y) => {
          y.scale(_, _), b.width = g.videoWidth, b.height = g.videoHeight, y.drawImage(g, 0, 0, b.width, b.height), f({
            canvas: b,
            dpi: _
          });
        }), n.width = g.videoWidth, n.height = g.videoHeight;
      }, []),
      onAfterScreenshot: e.useCallback(() => {
        c.display = "block";
      }, []),
      onError: e.useCallback(g => {
        c.display = "block", h(g);
      }, [])
    }), p ? t(u, {
      screenshot: p
    }) : t("div", null);
  };
}
var LDe,
  QO,
  YOn,
  WZl,
  W0v,
  G0v,
  q0v,
  z0v,
  V0v,
  K0v,
  Y0v,
  X0v,
  Q0v,
  Z0v,
  J0v,
  ewv,
  twv,
  nwv,
  iwv,
  rwv,
  swv,
  owv,
  awv,
  lwv,
  GZl,
  r4i,
  jJt,
  cwv,
  qZl,
  uwv,
  zZl,
  VZl,
  q2s,
  _5,
  dwv,
  $Jt,
  hwv,
  pwv,
  KZl,
  XOn,
  z2s,
  mwv,
  V2s,
  edt,
  b5,
  YZl,
  fwv,
  HJt,
  XZl,
  s4i,
  g7,
  QZl,
  ZZl,
  JZl,
  eJl,
  tJl,
  nJl,
  iJl,
  gwv,
  vwv,
  o4i,
  rJl,
  _wv,
  bwv,
  ywv,
  Swv,
  kwv,
  wwv,
  Cwv,
  Twv,
  sJl = L({
    "index.js"() {
      E(), vh(), LDe = t_, QO = LDe.document, YOn = LDe.navigator, WZl = "Report a Bug", W0v = "Cancel", G0v = "Send Bug Report", q0v = "Confirm", z0v = "Report a Bug", V0v = "your.email@example.org", K0v = "Email", Y0v = "What's the bug? What did you expect?", X0v = "Description", Q0v = "Your Name", Z0v = "Name", J0v = "Thank you for your report!", ewv = "(required)", twv = "Add a screenshot", nwv = "Remove screenshot", iwv = "Highlight", rwv = "Hide", swv = "Remove", owv = "widget", awv = "api", lwv = 5e3, GZl = (t, e = {
        includeReplay: !0
      }) => {
        if (!t.message) throw new Error("Unable to submit feedback with empty message");
        const n = lh();
        if (!n) throw new Error("No client setup, cannot send feedback.");
        t.tags && Object.keys(t.tags).length && qb().setTags(t.tags);
        const i = Y_r({
          source: awv,
          url: fke(),
          ...t
        }, e);
        return new Promise((r, s) => {
          const o = setTimeout(() => s("Unable to determine if Feedback was correctly sent."), 3e4),
            a = n.on("afterSendEvent", (l, c) => {
              if (l.event_id === i) return clearTimeout(o), a(), c?.statusCode && c.statusCode >= 200 && c.statusCode < 300 ? r(i) : c?.statusCode === 403 ? s("Unable to send feedback. This could be because this domain is not in your list of allowed domains.") : s("Unable to send feedback. This could be because of network issues, or because you are using an ad-blocker.");
            });
        });
      }, r4i = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, jJt = 20, cwv = "http://www.w3.org/2000/svg", qZl = "rgba(88, 74, 192, 1)", uwv = {
        foreground: "#2b2233",
        background: "#ffffff",
        accentForeground: "white",
        accentBackground: qZl,
        successColor: "#268d75",
        errorColor: "#df3338",
        border: "1.5px solid rgba(41, 35, 47, 0.13)",
        boxShadow: "0px 4px 24px 0px rgba(43, 34, 51, 0.12)",
        outline: "1px auto var(--accent-background)",
        interactiveFilter: "brightness(95%)"
      }, zZl = {
        foreground: "#ebe6ef",
        background: "#29232f",
        accentForeground: "white",
        accentBackground: qZl,
        successColor: "#2da98c",
        errorColor: "#f55459",
        border: "1.5px solid rgba(235, 230, 239, 0.15)",
        boxShadow: "0px 4px 24px 0px rgba(43, 34, 51, 0.12)",
        outline: "1px auto var(--accent-background)",
        interactiveFilter: "brightness(150%)"
      }, VZl = ({
        lazyLoadIntegration: t,
        getModalIntegration: e,
        getScreenshotIntegration: n
      }) => ({
        id: r = "sentry-feedback",
        autoInject: s = !0,
        showBranding: o = !0,
        isEmailRequired: a = !1,
        isNameRequired: l = !1,
        showEmail: c = !0,
        showName: u = !0,
        enableScreenshot: d = !0,
        useSentryUser: h = {
          email: "email",
          name: "username"
        },
        tags: p,
        styleNonce: f,
        scriptNonce: g,
        colorScheme: _ = "system",
        themeLight: b = {},
        themeDark: y = {},
        addScreenshotButtonLabel: S = twv,
        cancelButtonLabel: k = W0v,
        confirmButtonLabel: w = q0v,
        emailLabel: T = K0v,
        emailPlaceholder: I = V0v,
        formTitle: A = z0v,
        isRequiredLabel: P = ewv,
        messageLabel: M = X0v,
        messagePlaceholder: N = Y0v,
        nameLabel: O = Z0v,
        namePlaceholder: U = Q0v,
        removeScreenshotButtonLabel: j = nwv,
        submitButtonLabel: $ = G0v,
        successMessageText: H = J0v,
        triggerLabel: W = WZl,
        triggerAriaLabel: z = "",
        highlightToolText: K = iwv,
        hideToolText: G = rwv,
        removeHighlightText: Y = swv,
        onFormOpen: Q,
        onFormClose: X,
        onSubmitSuccess: ee,
        onSubmitError: te,
        onFormSubmitted: ie
      } = {}) => {
        const re = {
          id: r,
          autoInject: s,
          showBranding: o,
          isEmailRequired: a,
          isNameRequired: l,
          showEmail: c,
          showName: u,
          enableScreenshot: d,
          useSentryUser: h,
          tags: p,
          styleNonce: f,
          scriptNonce: g,
          colorScheme: _,
          themeDark: y,
          themeLight: b,
          triggerLabel: W,
          triggerAriaLabel: z,
          cancelButtonLabel: k,
          submitButtonLabel: $,
          confirmButtonLabel: w,
          formTitle: A,
          emailLabel: T,
          emailPlaceholder: I,
          messageLabel: M,
          messagePlaceholder: N,
          nameLabel: O,
          namePlaceholder: U,
          successMessageText: H,
          isRequiredLabel: P,
          addScreenshotButtonLabel: S,
          removeScreenshotButtonLabel: j,
          highlightToolText: K,
          hideToolText: G,
          removeHighlightText: Y,
          onFormClose: X,
          onFormOpen: Q,
          onSubmitError: te,
          onSubmitSuccess: ee,
          onFormSubmitted: ie
        };
        let se = null,
          oe = [];
        const le = ue => {
            if (!se) {
              const pe = QO.createElement("div");
              pe.id = String(ue.id), QO.body.appendChild(pe), se = pe.attachShadow({
                mode: "open"
              }), se.appendChild(lxw(ue));
            }
            return se;
          },
          ce = async ue => {
            const pe = ue.enableScreenshot && rxw();
            let me, fe;
            try {
              me = (e ? e() : await t("feedbackModalIntegration", g))(), C4t(me);
            } catch {
              throw r4i && so.error("[Feedback] Error when trying to load feedback integrations. Try using `feedbackSyncIntegration` in your `Sentry.init`."), new Error("[Feedback] Missing feedback modal integration!");
            }
            try {
              const ge = pe ? n ? n() : await t("feedbackScreenshotIntegration", g) : void 0;
              ge && (fe = ge(), C4t(fe));
            } catch {
              r4i && so.error("[Feedback] Missing feedback screenshot integration. Proceeding without screenshots.");
            }
            const be = me.createDialog({
              options: {
                ...ue,
                onFormClose: () => {
                  be?.close(), ue.onFormClose?.();
                },
                onFormSubmitted: () => {
                  be?.close(), ue.onFormSubmitted?.();
                }
              },
              screenshotIntegration: fe,
              sendFeedback: GZl,
              shadow: le(ue)
            });
            return be;
          },
          ae = (ue, pe = {}) => {
            const me = U2s(re, pe),
              fe = typeof ue == "string" ? QO.querySelector(ue) : typeof ue.addEventListener == "function" ? ue : null;
            if (!fe) throw r4i && so.error("[Feedback] Unable to attach to target element"), new Error("Unable to attach to target element");
            let be = null;
            const ge = async () => {
              be || (be = await ce({
                ...me,
                onFormSubmitted: () => {
                  be?.removeFromDom(), me.onFormSubmitted?.();
                }
              })), be.appendToDom(), be.open();
            };
            fe.addEventListener("click", ge);
            const _e = () => {
              oe = oe.filter(Ee => Ee !== _e), be?.removeFromDom(), be = null, fe.removeEventListener("click", ge);
            };
            return oe.push(_e), _e;
          },
          de = (ue = {}) => {
            const pe = U2s(re, ue),
              me = le(pe),
              fe = axw({
                triggerLabel: pe.triggerLabel,
                triggerAriaLabel: pe.triggerAriaLabel,
                shadow: me,
                styleNonce: f
              });
            return ae(fe.el, {
              ...pe,
              onFormOpen() {
                fe.hide();
              },
              onFormClose() {
                fe.show();
              },
              onFormSubmitted() {
                fe.show();
              }
            }), fe;
          };
        return {
          name: "Feedback",
          setupOnce() {
            !zJn() || !re.autoInject || (QO.readyState === "loading" ? QO.addEventListener("DOMContentLoaded", () => de().appendToDom()) : de().appendToDom());
          },
          attachTo: ae,
          createWidget(ue = {}) {
            const pe = de(U2s(re, ue));
            return pe.appendToDom(), pe;
          },
          async createForm(ue = {}) {
            return ce(U2s(re, ue));
          },
          remove() {
            se && (se.parentElement?.remove(), se = null), oe.forEach(ue => ue()), oe = [];
          }
        };
      }, XOn = {}, z2s = [], mwv = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, V2s = Array.isArray, q2s = z2s.slice, _5 = {
        __e: function (t, e, n, i) {
          for (var r, s, o; e = e.__;) if ((r = e.__c) && !r.__) try {
            if ((s = r.constructor) && s.getDerivedStateFromError != null && (r.setState(s.getDerivedStateFromError(t)), o = r.__d), r.componentDidCatch != null && (r.componentDidCatch(t, i || {}), o = r.__d), o) return r.__E = r;
          } catch (a) {
            t = a;
          }
          throw t;
        }
      }, dwv = 0, $2s.prototype.setState = function (t, e) {
        var n;
        n = this.__s != null && this.__s !== this.state ? this.__s : this.__s = NRt({}, this.state), typeof t == "function" && (t = t(NRt({}, n), this.props)), t && NRt(n, t), t != null && this.__v && (e && this._sb.push(e), N0v(this));
      }, $2s.prototype.forceUpdate = function (t) {
        this.__v && (this.__e = !0, t && this.__h.push(t), N0v(this));
      }, $2s.prototype.render = n4i, $Jt = [], pwv = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, KZl = function (t, e) {
        return t.__v.__b - e.__v.__b;
      }, H2s.__r = 0, HJt = 0, XZl = [], s4i = [], g7 = _5, QZl = g7.__b, ZZl = g7.__r, JZl = g7.diffed, eJl = g7.__c, tJl = g7.unmount, nJl = g7.__, g7.__b = function (t) {
        b5 = null, QZl && QZl(t);
      }, g7.__ = function (t, e) {
        e.__k && e.__k.__m && (t.__m = e.__k.__m), nJl && nJl(t, e);
      }, g7.__r = function (t) {
        ZZl && ZZl(t), edt = 0;
        var e = (b5 = t.__c).__H;
        e && (YZl === b5 ? (e.__h = [], b5.__h = [], e.__.forEach(function (n) {
          n.__N && (n.__ = n.__N), n.__V = s4i, n.__N = n.i = void 0;
        })) : (e.__h.forEach(G2s), e.__h.forEach(FZl), e.__h = [], edt = 0)), YZl = b5;
      }, g7.diffed = function (t) {
        JZl && JZl(t);
        var e = t.__c;
        e && e.__H && (e.__H.__h.length && (XZl.push(e) !== 1 && fwv === g7.requestAnimationFrame || ((fwv = g7.requestAnimationFrame) || Cxw)(wxw)), e.__H.__.forEach(function (n) {
          n.i && (n.__H = n.i), n.__V !== s4i && (n.__ = n.__V), n.i = void 0, n.__V = s4i;
        })), YZl = b5 = null;
      }, g7.__c = function (t, e) {
        e.some(function (n) {
          try {
            n.__h.forEach(G2s), n.__h = n.__h.filter(function (i) {
              return !i.__ || FZl(i);
            });
          } catch (i) {
            e.some(function (r) {
              r.__h && (r.__h = []);
            }), e = [], g7.__e(i, n.__v);
          }
        }), eJl && eJl(t, e);
      }, g7.unmount = function (t) {
        tJl && tJl(t);
        var e,
          n = t.__c;
        n && n.__H && (n.__H.__.forEach(function (i) {
          try {
            G2s(i);
          } catch (r) {
            e = r;
          }
        }), n.__H = void 0, e && g7.__e(e, n.__v));
      }, iJl = typeof requestAnimationFrame == "function", gwv = Object.defineProperty({
        __proto__: null,
        useCallback: KOn,
        useContext: bxw,
        useDebugValue: yxw,
        useEffect: gxw,
        useErrorBoundary: Sxw,
        useId: kxw,
        useImperativeHandle: _xw,
        useLayoutEffect: $0v,
        useMemo: i4i,
        useReducer: j0v,
        useRef: vxw,
        useState: UJt
      }, Symbol.toStringTag, {
        value: "Module"
      }), vwv = "http://www.w3.org/2000/svg", o4i = 16, rJl = 17, _wv = "http://www.w3.org/2000/svg", bwv = `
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

`, ywv = `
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
`, Swv = `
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
`, kwv = `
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
`, wwv = `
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
`, Cwv = () => ({
        name: "FeedbackModal",
        setupOnce() {},
        createDialog: ({
          options: t,
          screenshotIntegration: e,
          sendFeedback: n,
          shadow: i
        }) => {
          const r = i,
            s = t.useSentryUser,
            o = Mxw(),
            a = QO.createElement("div"),
            l = Pxw(t.styleNonce);
          let c = "";
          const u = {
              get el() {
                return a;
              },
              appendToDom() {
                !r.contains(l) && !r.contains(a) && (r.appendChild(l), r.appendChild(a));
              },
              removeFromDom() {
                a.remove(), l.remove(), QO.body.style.overflow = c;
              },
              open() {
                h(!0), t.onFormOpen?.(), lh()?.emit("openFeedbackWidget"), c = QO.body.style.overflow, QO.body.style.overflow = "hidden";
              },
              close() {
                h(!1), QO.body.style.overflow = c;
              }
            },
            d = e?.createInput({
              h: bI,
              hooks: gwv,
              dialog: u,
              options: t
            }),
            h = p => {
              fxw(bI(Rxw, {
                options: t,
                screenshotInput: d,
                showName: t.showName || t.isNameRequired,
                showEmail: t.showEmail || t.isEmailRequired,
                defaultName: s && o?.[s.name] || "",
                defaultEmail: s && o?.[s.email] || "",
                onFormClose: () => {
                  h(!1), t.onFormClose?.();
                },
                onSubmit: n,
                onSubmitSuccess: (f, g) => {
                  h(!1), t.onSubmitSuccess?.(f, g);
                },
                onSubmitError: f => {
                  t.onSubmitError?.(f);
                },
                onFormSubmitted: () => {
                  t.onFormSubmitted?.();
                },
                open: p
              }), a);
            };
          return u;
        }
      }), Twv = () => ({
        name: "FeedbackScreenshot",
        setupOnce() {},
        createInput: ({
          h: t,
          hooks: e,
          dialog: n,
          options: i
        }) => {
          const r = QO.createElement("canvas");
          return {
            input: Bxw({
              h: t,
              hooks: e,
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
function Ewv() {
  return K2s > 0;
}
function Uxw() {
  K2s++, setTimeout(() => {
    K2s--;
  });
}
function QOn(t, e = {}) {
  function n(r) {
    return typeof r == "function";
  }
  if (!n(t)) return t;
  try {
    const r = t.__sentry_wrapped__;
    if (r) return typeof r == "function" ? r : t;
    if ($hn(t)) return t;
  } catch {
    return t;
  }
  const i = function (...r) {
    try {
      const s = r.map(o => QOn(o, e));
      return t.apply(this, s);
    } catch (s) {
      throw Uxw(), f8(o => {
        o.addEventProcessor(a => (e.mechanism && (I_t(a, void 0, void 0), nZ(a, e.mechanism)), a.extra = {
          ...a.extra,
          arguments: r
        }, a)), mv(s);
      }), s;
    }
  };
  try {
    for (const r in t) Object.prototype.hasOwnProperty.call(t, r) && (i[r] = t[r]);
  } catch {}
  Kvr(i, t), tZ(t, "__sentry_wrapped__", i);
  try {
    Object.getOwnPropertyDescriptor(i, "name").configurable && Object.defineProperty(i, "name", {
      get() {
        return t.name;
      }
    });
  } catch {}
  return i;
}
function oJl() {
  const t = fke(),
    {
      referrer: e
    } = uS.document || {},
    {
      userAgent: n
    } = uS.navigator || {},
    i = {
      ...(e && {
        Referer: e
      }),
      ...(n && {
        "User-Agent": n
      })
    };
  return {
    url: t,
    headers: i
  };
}
var uS,
  K2s,
  qX = L({
    "helpers.js"() {
      E(), vh(), uS = t_, K2s = 0;
    }
  });
async function Iwv(t, e) {
  const n = xwv[t],
    i = aJl.Sentry = aJl.Sentry || {};
  if (!n) throw new Error(`Cannot lazy load integration: ${t}`);
  const r = i[t];
  if (typeof r == "function" && !("_isShim" in r)) return r;
  const s = jxw(n),
    o = uS.document.createElement("script");
  o.src = s, o.crossOrigin = "anonymous", o.referrerPolicy = "strict-origin", e && o.setAttribute("nonce", e);
  const a = new Promise((d, h) => {
      o.addEventListener("load", () => d()), o.addEventListener("error", h);
    }),
    l = uS.document.currentScript,
    c = uS.document.body || uS.document.head || l?.parentElement;
  if (c) c.appendChild(o);else throw new Error(`Could not find parent element to insert lazy-loaded ${t} script`);
  try {
    await a;
  } catch {
    throw new Error(`Error when loading integration: ${t}`);
  }
  const u = i[t];
  if (typeof u != "function") throw new Error(`Could not load integration: ${t}`);
  return u;
}
function jxw(t) {
  const n = lh()?.getOptions()?.cdnBaseUrl || "https://browser.sentry-cdn.com";
  return new URL(`/${TOe}/${t}.min.js`, n).toString();
}
var xwv,
  aJl,
  Awv = L({
    "lazyLoadIntegration.js"() {
      E(), vh(), qX(), xwv = {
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
      }, aJl = uS;
    }
  }),
  Rwv,
  $xw = L({
    "feedbackAsync.js"() {
      E(), sJl(), Awv(), Rwv = VZl({
        lazyLoadIntegration: Iwv
      });
    }
  }),
  lJl,
  Hxw = L({
    "feedbackSync.js"() {
      E(), sJl(), lJl = VZl({
        getModalIntegration: () => Cwv,
        getScreenshotIntegration: () => Twv
      });
    }
  });
function Y2s(t, e) {
  const n = uJl(t, e),
    i = {
      type: zxw(e),
      value: Vxw(e)
    };
  return n.length && (i.stacktrace = {
    frames: n
  }), i.type === void 0 && i.value === "" && (i.value = "Unrecoverable error caught"), i;
}
function Wxw(t, e, n, i) {
  const s = lh()?.getOptions().normalizeDepth,
    o = Xxw(e),
    a = {
      __serialized__: vJn(e, s)
    };
  if (o) return {
    exception: {
      values: [Y2s(t, o)]
    },
    extra: a
  };
  const l = {
    exception: {
      values: [{
        type: C_t(e) ? e.constructor.name : i ? "UnhandledRejection" : "Error",
        value: Kxw(e, {
          isUnhandledRejection: i
        })
      }]
    },
    extra: a
  };
  if (n) {
    const c = uJl(t, n);
    c.length && (l.exception.values[0].stacktrace = {
      frames: c
    });
  }
  return l;
}
function cJl(t, e) {
  return {
    exception: {
      values: [Y2s(t, e)]
    }
  };
}
function uJl(t, e) {
  const n = e.stacktrace || e.stack || "",
    i = Gxw(e),
    r = qxw(e);
  try {
    return t(n, i, r);
  } catch {}
  return [];
}
function Gxw(t) {
  return t && Nwv.test(t.message) ? 1 : 0;
}
function qxw(t) {
  return typeof t.framesToPop == "number" ? t.framesToPop : 0;
}
function Pwv(t) {
  return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u" ? t instanceof WebAssembly.Exception : !1;
}
function zxw(t) {
  const e = t?.name;
  return !e && Pwv(t) ? t.message && Array.isArray(t.message) && t.message.length == 2 ? t.message[0] : "WebAssembly.Exception" : e;
}
function Vxw(t) {
  const e = t?.message;
  return Pwv(t) ? Array.isArray(t.message) && t.message.length == 2 ? t.message[1] : "wasm exception" : e ? e.error && typeof e.error.message == "string" ? e.error.message : e : "No error message";
}
function Mwv(t, e, n, i) {
  const r = n?.syntheticException || void 0,
    s = X2s(t, e, r, i);
  return nZ(s), s.level = "error", n?.event_id && (s.event_id = n.event_id), jet(s);
}
function Dwv(t, e, n = "info", i, r) {
  const s = i?.syntheticException || void 0,
    o = dJl(t, e, s, r);
  return o.level = n, i?.event_id && (o.event_id = i.event_id), jet(o);
}
function X2s(t, e, n, i, r) {
  let s;
  if (jhn(e) && e.error) return cJl(t, e.error);
  if (tJn(e) || uAo(e)) {
    const o = e;
    if ("stack" in e) s = cJl(t, e);else {
      const a = o.name || (tJn(o) ? "DOMError" : "DOMException"),
        l = o.message ? `${a}: ${o.message}` : a;
      s = dJl(t, l, n, i), I_t(s, l);
    }
    return "code" in o && (s.tags = {
      ...s.tags,
      "DOMException.code": `${o.code}`
    }), s;
  }
  return IOe(e) ? cJl(t, e) : Ase(e) || C_t(e) ? (s = Wxw(t, e, n, r), nZ(s, {
    synthetic: !0
  }), s) : (s = dJl(t, e, n, i), I_t(s, `${e}`, void 0), nZ(s, {
    synthetic: !0
  }), s);
}
function dJl(t, e, n, i) {
  const r = {};
  if (i && n) {
    const s = uJl(t, n);
    s.length && (r.exception = {
      values: [{
        value: e,
        stacktrace: {
          frames: s
        }
      }]
    }), nZ(r, {
      synthetic: !0
    });
  }
  if (u4t(e)) {
    const {
      __sentry_template_string__: s,
      __sentry_template_values__: o
    } = e;
    return r.logentry = {
      message: s,
      params: o
    }, r;
  }
  return r.message = e, r;
}
function Kxw(t, {
  isUnhandledRejection: e
}) {
  const n = Yvr(t),
    i = e ? "promise rejection" : "exception";
  return jhn(t) ? `Event \`ErrorEvent\` captured as ${i} with message \`${t.message}\`` : C_t(t) ? `Event \`${Yxw(t)}\` (type=${t.type}) captured as ${i}` : `Object captured as ${i} with keys: ${n}`;
}
function Yxw(t) {
  try {
    const e = Object.getPrototypeOf(t);
    return e ? e.constructor.name : void 0;
  } catch {}
}
function Xxw(t) {
  for (const e in t) if (Object.prototype.hasOwnProperty.call(t, e)) {
    const n = t[e];
    if (n instanceof Error) return n;
  }
}
var Nwv,
  a4i = L({
    "eventbuilder.js"() {
      E(), vh(), Nwv = /Minified React error #\d+;/i;
    }
  });
function Qxw(t) {
  return {
    release: typeof __SENTRY_RELEASE__ == "string" ? __SENTRY_RELEASE__ : uS.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...t
  };
}