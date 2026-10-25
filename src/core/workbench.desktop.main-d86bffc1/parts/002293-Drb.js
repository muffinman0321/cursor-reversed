function Drb({
  options: e,
  defaultEmail: t,
  defaultName: n,
  onFormClose: i,
  onSubmit: r,
  onSubmitSuccess: s,
  onSubmitError: o,
  showEmail: a,
  showName: c,
  screenshotInput: l
}) {
  const {
      tags: u,
      addScreenshotButtonLabel: h,
      removeScreenshotButtonLabel: p,
      cancelButtonLabel: g,
      emailLabel: f,
      emailPlaceholder: v,
      isEmailRequired: b,
      isNameRequired: y,
      messageLabel: w,
      messagePlaceholder: E,
      nameLabel: x,
      namePlaceholder: A,
      submitButtonLabel: M,
      isRequiredLabel: D
    } = e,
    [L, O] = oIt(!1),
    [F, H] = oIt(null),
    [B, G] = oIt(!1),
    j = l?.input,
    [q, z] = oIt(null),
    Y = HZt(K => {
      z(K), G(!1);
    }, []),
    Z = HZt(K => {
      const Q = Mrb(K, {
        emailLabel: f,
        isEmailRequired: b,
        isNameRequired: y,
        messageLabel: w,
        nameLabel: x
      });
      return Q.length > 0 ? H(`Please enter in the following required fields: ${Q.join(", ")}`) : H(null), Q.length === 0;
    }, [f, b, y, w, x]),
    X = HZt(async K => {
      O(!0);
      try {
        if (K.preventDefault(), !(K.target instanceof HTMLFormElement)) return;
        const Q = new FormData(K.target),
          te = await (l && B ? l.value() : void 0),
          ee = {
            name: aWo(Q, "name"),
            email: aWo(Q, "email"),
            message: aWo(Q, "message"),
            attachments: te ? [te] : void 0
          };
        if (!Z(ee)) return;
        try {
          const ne = await r({
            name: ee.name,
            email: ee.email,
            message: ee.message,
            source: _kp,
            tags: u
          }, {
            attachments: ee.attachments
          });
          s(ee, ne);
        } catch (ne) {
          a$n && Jr.error(ne), H(ne), o(ne);
        }
      } finally {
        O(!1);
      }
    }, [l && B, s, o]);
  return y0("form", {
    class: "form",
    onSubmit: X
  }, j && B ? y0(j, {
    onError: Y
  }) : null, y0("fieldset", {
    class: "form__right",
    "data-sentry-feedback": !0,
    disabled: L
  }, y0("div", {
    class: "form__top"
  }, F ? y0("div", {
    class: "form__error-container"
  }, F) : null, c ? y0("label", {
    for: "name",
    class: "form__label"
  }, y0(cWo, {
    label: x,
    isRequiredLabel: D,
    isRequired: y
  }), y0("input", {
    class: "form__input",
    defaultValue: n,
    id: "name",
    name: "name",
    placeholder: A,
    required: y,
    type: "text"
  })) : y0("input", {
    "aria-hidden": !0,
    value: n,
    name: "name",
    type: "hidden"
  }), a ? y0("label", {
    for: "email",
    class: "form__label"
  }, y0(cWo, {
    label: f,
    isRequiredLabel: D,
    isRequired: b
  }), y0("input", {
    class: "form__input",
    defaultValue: t,
    id: "email",
    name: "email",
    placeholder: v,
    required: b,
    type: "email"
  })) : y0("input", {
    "aria-hidden": !0,
    value: t,
    name: "email",
    type: "hidden"
  }), y0("label", {
    for: "message",
    class: "form__label"
  }, y0(cWo, {
    label: w,
    isRequiredLabel: D,
    isRequired: !0
  }), y0("textarea", {
    autoFocus: !0,
    class: "form__input form__input--textarea",
    id: "message",
    name: "message",
    placeholder: E,
    required: !0,
    rows: 5
  })), j ? y0("label", {
    for: "screenshot",
    class: "form__label"
  }, y0("button", {
    class: "btn btn--default",
    disabled: L,
    type: "button",
    onClick: () => {
      z(null), G(K => !K);
    }
  }, B ? p : h), q ? y0("div", {
    class: "form__error-container"
  }, q.message) : null) : null), y0("div", {
    class: "btn-group"
  }, y0("button", {
    class: "btn btn--primary",
    disabled: L,
    type: "submit"
  }, M), y0("button", {
    class: "btn btn--default",
    disabled: L,
    type: "button",
    onClick: i
  }, g))));
}
function cWo({
  label: e,
  isRequired: t,
  isRequiredLabel: n
}) {
  return y0("span", {
    class: "form__label__text"
  }, e, t && y0("span", {
    class: "form__label__text--required"
  }, n));
}
function Prb() {
  const e = c => qye.document.createElementNS(Rkp, c),
    t = Fpe(e("svg"), {
      width: `${l$n}`,
      height: `${EWo}`,
      viewBox: `0 0 ${l$n} ${EWo}`,
      fill: "inherit"
    }),
    n = Fpe(e("g"), {
      clipPath: "url(#clip0_57_156)"
    }),
    i = Fpe(e("path"), {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M3.55544 15.1518C4.87103 16.0308 6.41775 16.5 8 16.5C10.1217 16.5 12.1566 15.6571 13.6569 14.1569C15.1571 12.6566 16 10.6217 16 8.5C16 6.91775 15.5308 5.37103 14.6518 4.05544C13.7727 2.73985 12.5233 1.71447 11.0615 1.10897C9.59966 0.503466 7.99113 0.34504 6.43928 0.653721C4.88743 0.962403 3.46197 1.72433 2.34315 2.84315C1.22433 3.96197 0.462403 5.38743 0.153721 6.93928C-0.15496 8.49113 0.00346625 10.0997 0.608967 11.5615C1.21447 13.0233 2.23985 14.2727 3.55544 15.1518ZM4.40546 3.1204C5.46945 2.40946 6.72036 2.03 8 2.03C9.71595 2.03 11.3616 2.71166 12.575 3.92502C13.7883 5.13838 14.47 6.78405 14.47 8.5C14.47 9.77965 14.0905 11.0306 13.3796 12.0945C12.6687 13.1585 11.6582 13.9878 10.476 14.4775C9.29373 14.9672 7.99283 15.0953 6.73777 14.8457C5.48271 14.596 4.32987 13.9798 3.42502 13.075C2.52018 12.1701 1.90397 11.0173 1.65432 9.76224C1.40468 8.50718 1.5328 7.20628 2.0225 6.02404C2.5122 4.8418 3.34148 3.83133 4.40546 3.1204Z"
    }),
    r = Fpe(e("path"), {
      d: "M6.68775 12.4297C6.78586 12.4745 6.89218 12.4984 7 12.5C7.11275 12.4955 7.22315 12.4664 7.32337 12.4145C7.4236 12.3627 7.51121 12.2894 7.58 12.2L12 5.63999C12.0848 5.47724 12.1071 5.28902 12.0625 5.11098C12.0178 4.93294 11.9095 4.77744 11.7579 4.67392C11.6064 4.57041 11.4221 4.52608 11.24 4.54931C11.0579 4.57254 10.8907 4.66173 10.77 4.79999L6.88 10.57L5.13 8.56999C5.06508 8.49566 4.98613 8.43488 4.89768 8.39111C4.80922 8.34735 4.713 8.32148 4.61453 8.31498C4.51605 8.30847 4.41727 8.32147 4.32382 8.35322C4.23038 8.38497 4.14413 8.43484 4.07 8.49999C3.92511 8.63217 3.83692 8.81523 3.82387 9.01092C3.81083 9.2066 3.87393 9.39976 4 9.54999L6.43 12.24C6.50187 12.3204 6.58964 12.385 6.68775 12.4297Z"
    });
  t.appendChild(n).append(r, i);
  const s = e("defs"),
    o = Fpe(e("clipPath"), {
      id: "clip0_57_156"
    }),
    a = Fpe(e("rect"), {
      width: `${l$n}`,
      height: `${l$n}`,
      fill: "white",
      transform: "translate(0 0.5)"
    });
  return o.appendChild(a), s.appendChild(o), t.appendChild(s).appendChild(o).appendChild(a), t;
}
function Lrb({
  open: e,
  onFormSubmitted: t,
  ...n
}) {
  const i = n.options,
    r = o$n(() => ({
      __html: Prb().outerHTML
    }), []),
    [s, o] = oIt(null),
    a = HZt(() => {
      s && (clearTimeout(s), o(null)), t();
    }, [s]),
    c = HZt((l, u) => {
      n.onSubmitSuccess(l, u), o(setTimeout(() => {
        t(), o(null);
      }, ykp));
    }, [t]);
  return y0(s$n, null, s ? y0("div", {
    class: "success__position",
    onClick: a
  }, y0("div", {
    class: "success__content"
  }, i.successMessageText, y0("span", {
    class: "success__icon",
    dangerouslySetInnerHTML: r
  }))) : y0("dialog", {
    class: "dialog",
    onClick: i.onFormClose,
    open: e
  }, y0("div", {
    class: "dialog__position"
  }, y0("div", {
    class: "dialog__content",
    onClick: l => {
      l.stopPropagation();
    }
  }, y0(Rrb, {
    options: i
  }), y0(Drb, {
    ...n,
    onSubmitSuccess: c
  })))));
}
function Nrb(e) {
  const t = hP.createElement("style");
  return t.textContent = `
:host {
  --dialog-inset: var(--inset);
}

${Mkp}
${Dkp}
${Pkp}
${Lkp}
${Nkp}
`, e && t.setAttribute("nonce", e), t;
}
function Orb() {
  const e = tv().getUser(),
    t = fx().getUser(),
    n = Dre().getUser();
  return e && Object.keys(e).length ? e : t && Object.keys(t).length ? t : n;
}
function Frb({
  h: e
}) {
  return function () {
    return e("svg", {
      "data-test-id": "icon-close",
      viewBox: "0 0 16 16",
      fill: "#2B2233",
      height: "25px",
      width: "25px"
    }, e("circle", {
      r: "7",
      cx: "8",
      cy: "8",
      fill: "white"
    }), e("path", {
      strokeWidth: "1.5",
      d: "M8,16a8,8,0,1,1,8-8A8,8,0,0,1,8,16ZM8,1.53A6.47,6.47,0,1,0,14.47,8,6.47,6.47,0,0,0,8,1.53Z"
    }), e("path", {
      strokeWidth: "1.5",
      d: "M5.34,11.41a.71.71,0,0,1-.53-.22.74.74,0,0,1,0-1.06l5.32-5.32a.75.75,0,0,1,1.06,1.06L5.87,11.19A.74.74,0,0,1,5.34,11.41Z"
    }), e("path", {
      strokeWidth: "1.5",
      d: "M10.66,11.41a.74.74,0,0,1-.53-.22L4.81,5.87A.75.75,0,0,1,5.87,4.81l5.32,5.32a.74.74,0,0,1,0,1.06A.71.71,0,0,1,10.66,11.41Z"
    }));
  };
}
function Brb(e) {
  const t = hP.createElement("style"),
    n = "#1A141F",
    i = "#302735";
  return t.textContent = `
.editor {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
}

.editor__image-container {
  justify-items: center;
  padding: 15px;
  position: relative;
  height: 100%;
  border-radius: var(--menu-border-radius, 6px);

  background-color: ${n};
  background-image: repeating-linear-gradient(
      -145deg,
      transparent,
      transparent 8px,
      ${n} 8px,
      ${n} 11px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 15px,
      ${i} 15px,
      ${i} 16px
    );
}

.editor__canvas-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.editor__canvas-container > * {
  object-fit: contain;
  position: absolute;
}

.editor__tool-container {
  padding-top: 8px;
  display: flex;
  justify-content: center;
}

.editor__tool-bar {
  display: flex;
  gap: 8px;
}

.editor__tool {
  display: flex;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  border: var(--button-border, var(--border));
  border-radius: var(--button-border-radius, 6px);
  background: var(--button-background, var(--background));
  color: var(--button-color, var(--foreground));
}

.editor__tool--active {
  background: var(--button-primary-background, var(--accent-background));
  color: var(--button-primary-color, var(--accent-foreground));
}

.editor__rect {
  position: absolute;
  z-index: 2;
}

.editor__rect button {
  opacity: 0;
  position: absolute;
  top: -12px;
  right: -12px;
  cursor: pointer;
  padding: 0;
  z-index: 3;
  border: none;
  background: none;
}

.editor__rect:hover button {
  opacity: 1;
}
`, e && t.setAttribute("nonce", e), t;
}
function Urb({
  h: e
}) {
  return function ({
    action: n,
    setAction: i,
    options: r
  }) {
    return e("div", {
      class: "editor__tool-container"
    }, e("div", {
      class: "editor__tool-bar"
    }, e("button", {
      type: "button",
      class: `editor__tool ${n === "highlight" ? "editor__tool--active" : ""}`,
      onClick: () => {
        i(n === "highlight" ? "" : "highlight");
      }
    }, r.highlightToolText), e("button", {
      type: "button",
      class: `editor__tool ${n === "hide" ? "editor__tool--active" : ""}`,
      onClick: () => {
        i(n === "hide" ? "" : "hide");
      }
    }, r.hideToolText)));
  };
}
function $rb({
  hooks: e
}) {
  function t() {
    const [n, i] = e.useState(qye.devicePixelRatio ?? 1);
    return e.useEffect(() => {
      const r = () => {
          i(qye.devicePixelRatio);
        },
        s = matchMedia(`(resolution: ${qye.devicePixelRatio}dppx)`);
      return s.addEventListener("change", r), () => {
        s.removeEventListener("change", r);
      };
    }, []), n;
  }
  return function ({
    onBeforeScreenshot: i,
    onScreenshot: r,
    onAfterScreenshot: s,
    onError: o
  }) {
    const a = t();
    e.useEffect(() => {
      (async () => {
        i();
        const l = await WZt.mediaDevices.getDisplayMedia({
            video: {
              width: qye.innerWidth * a,
              height: qye.innerHeight * a
            },
            audio: !1,
            monitorTypeSurfaces: "exclude",
            preferCurrentTab: !0,
            selfBrowserSurface: "include",
            surfaceSwitching: "exclude"
          }),
          u = hP.createElement("video");
        await new Promise((h, p) => {
          u.srcObject = l, u.onloadedmetadata = () => {
            r(u, a), l.getTracks().forEach(g => g.stop()), h();
          }, u.play().catch(p);
        }), s();
      })().catch(o);
    }, []);
  };
}
function Hrb(e, t, n) {
  switch (e.type) {
    case "highlight":
      {
        t.shadowColor = "rgba(0, 0, 0, 0.7)", t.shadowBlur = 50, t.fillStyle = n, t.fillRect(e.x - 1, e.y - 1, e.w + 2, e.h + 2), t.clearRect(e.x, e.y, e.w, e.h);
        break;
      }
    case "hide":
      t.fillStyle = "rgb(0, 0, 0)", t.fillRect(e.x, e.y, e.w, e.h);
      break;
  }
}
function Ist(e, t, n) {
  if (!e) return;
  const i = e.getContext("2d", t);
  i && n(e, i);
}
function lWo(e, t) {
  Ist(e, {
    alpha: !0
  }, (n, i) => {
    i.drawImage(t, 0, 0, t.width, t.height, 0, 0, n.width, n.height);
  });
}
function uWo(e, t, n) {
  Ist(e, {
    alpha: !0
  }, (i, r) => {
    n.length && (r.fillStyle = "rgba(0, 0, 0, 0.25)", r.fillRect(0, 0, i.width, i.height)), n.forEach(s => {
      Hrb(s, r, t);
    });
  });
}
function Wrb({
  h: e,
  hooks: t,
  outputBuffer: n,
  dialog: i,
  options: r
}) {
  const s = $rb({
      hooks: t
    }),
    o = Urb({
      h: e
    }),
    a = Frb({
      h: e
    }),
    c = {
      __html: Brb(r.styleNonce).innerText
    },
    l = i.el.style,
    u = ({
      screenshot: h
    }) => {
      const [p, g] = t.useState("highlight"),
        [f, v] = t.useState([]),
        b = t.useRef(null),
        y = t.useRef(null),
        w = t.useRef(null),
        E = t.useRef(null),
        [x, A] = t.useState(1),
        M = t.useMemo(() => {
          const B = hP.getElementById(r.id);
          if (!B) return "white";
          const G = getComputedStyle(B);
          return G.getPropertyValue("--button-primary-background") || G.getPropertyValue("--accent-background");
        }, [r.id]);
      t.useLayoutEffect(() => {
        const B = () => {
          const G = b.current;
          G && (Ist(h.canvas, {
            alpha: !1
          }, j => {
            const q = Math.min(G.clientWidth / j.width, G.clientHeight / j.height);
            A(q);
          }), (G.clientHeight === 0 || G.clientWidth === 0) && setTimeout(B, 0));
        };
        return B(), qye.addEventListener("resize", B), () => {
          qye.removeEventListener("resize", B);
        };
      }, [h]);
      const D = t.useCallback((B, G) => {
        Ist(B, {
          alpha: !0
        }, (j, q) => {
          q.scale(G, G), j.width = h.canvas.width, j.height = h.canvas.height;
        });
      }, [h]);
      t.useEffect(() => {
        D(y.current, h.dpi), lWo(y.current, h.canvas);
      }, [h]), t.useEffect(() => {
        D(w.current, h.dpi), Ist(w.current, {
          alpha: !0
        }, (B, G) => {
          G.clearRect(0, 0, B.width, B.height);
        }), uWo(w.current, M, f);
      }, [f, M]), t.useEffect(() => {
        D(n, h.dpi), lWo(n, h.canvas), Ist(hP.createElement("canvas"), {
          alpha: !0
        }, (B, G) => {
          G.scale(h.dpi, h.dpi), B.width = h.canvas.width, B.height = h.canvas.height, uWo(B, M, f), lWo(n, B);
        });
      }, [f, h, M]);
      const L = B => {
          if (!p || !E.current) return;
          const G = E.current.getBoundingClientRect(),
            j = {
              type: p,
              x: B.offsetX / x,
              y: B.offsetY / x
            },
            q = (Z, X) => {
              const K = (X.clientX - G.x) / x,
                Q = (X.clientY - G.y) / x;
              return {
                type: Z.type,
                x: Math.min(Z.x, K),
                y: Math.min(Z.y, Q),
                w: Math.abs(K - Z.x),
                h: Math.abs(Q - Z.y)
              };
            },
            z = Z => {
              Ist(w.current, {
                alpha: !0
              }, (X, K) => {
                K.clearRect(0, 0, X.width, X.height);
              }), uWo(w.current, M, [...f, q(j, Z)]);
            },
            Y = Z => {
              const X = q(j, Z);
              X.w * x >= 1 && X.h * x >= 1 && v(K => [...K, X]), hP.removeEventListener("mousemove", z), hP.removeEventListener("mouseup", Y);
            };
          hP.addEventListener("mousemove", z), hP.addEventListener("mouseup", Y);
        },
        O = t.useCallback(B => G => {
          G.preventDefault(), G.stopPropagation(), v(j => {
            const q = [...j];
            return q.splice(B, 1), q;
          });
        }, []),
        F = {
          width: `${h.canvas.width * x}px`,
          height: `${h.canvas.height * x}px`
        },
        H = B => {
          B.stopPropagation();
        };
      return e("div", {
        class: "editor"
      }, e("style", {
        nonce: r.styleNonce,
        dangerouslySetInnerHTML: c
      }), e("div", {
        class: "editor__image-container"
      }, e("div", {
        class: "editor__canvas-container",
        ref: b
      }, e("canvas", {
        ref: y,
        id: "background",
        style: F
      }), e("canvas", {
        ref: w,
        id: "foreground",
        style: F
      }), e("div", {
        ref: E,
        onMouseDown: L,
        style: F
      }, f.map((B, G) => e("div", {
        key: G,
        class: "editor__rect",
        style: {
          top: `${B.y * x}px`,
          left: `${B.x * x}px`,
          width: `${B.w * x}px`,
          height: `${B.h * x}px`
        }
      }, e("button", {
        "aria-label": r.removeHighlightText,
        onClick: O(G),
        onMouseDown: H,
        onMouseUp: H,
        type: "button"
      }, e(a, null))))))), e(o, {
        options: r,
        action: p,
        setAction: g
      }));
    };
  return function ({
    onError: p
  }) {
    const [g, f] = t.useState();
    return s({
      onBeforeScreenshot: t.useCallback(() => {
        l.display = "none";
      }, []),
      onScreenshot: t.useCallback((v, b) => {
        Ist(hP.createElement("canvas"), {
          alpha: !1
        }, (y, w) => {
          w.scale(b, b), y.width = v.videoWidth, y.height = v.videoHeight, w.drawImage(v, 0, 0, y.width, y.height), f({
            canvas: y,
            dpi: b
          });
        }), n.width = v.videoWidth, n.height = v.videoHeight;
      }, []),
      onAfterScreenshot: t.useCallback(() => {
        l.display = "block";
      }, []),
      onError: t.useCallback(v => {
        l.display = "block", p(v);
      }, [])
    }), g ? e(u, {
      screenshot: g
    }) : e("div", null);
  };
}