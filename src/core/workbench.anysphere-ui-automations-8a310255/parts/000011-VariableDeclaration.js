var Xnr,
  UIe,
  GIe,
  GY,
  WIe,
  Ynr,
  efe,
  z4,
  Ixi = Te({
    "scroll-area.tsx"() {
      "use strict";

      zo(), Exi(), Li(), td(), Dnr(), Fnr(), Axi(), Gnr(), $xi(), Xnr = {
        base: {
          "--scrollbar-size": "ui-1ekbvf6",
          "--scrollbar-inset": "ui-1logqu4",
          "--scrollbar-thumb-top-offset": "ui-1fx8caa",
          "--scroll-area-scroll-padding": "ui-8ddqcf",
          kVAEAm: "ui-1n2onr6",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          k1xSpc: "ui-rvj5dj",
          k52YG4: "ui-ypqxfk",
          $$css: !0
        }
      }, UIe = {
        base: {
          kJuA4N: "ui-175mniq",
          kAzted: "ui-2lwn1j",
          kskxy: "ui-mz0i5r",
          kaIpWk: "ui-1pjcqnp",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-1odjw0f",
          kaPefq: "ui-1fu52t7",
          kC2sXz: "ui-1ufbpdf",
          k9lH4S: "ui-3oazx1",
          kphCe6: "ui-19l4kpp",
          kvh3hx: "ui-1t1jukp",
          kacamN: "ui-1e4zzel",
          k5wCbM: "ui-1rohswg",
          kAnDOJ: "ui-6ehuon",
          kOuLrU: "ui-fk6m8",
          $$css: !0
        },
        horizontal: {
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-10wlt62",
          kaPefq: "ui-k8sdt9",
          kC2sXz: "ui-1duton",
          k9lH4S: "ui-101ixbw",
          kphCe6: "ui-exgr1p",
          kvh3hx: "ui-7p5m3t",
          kacamN: "ui-y5w88m",
          $$css: !0
        },
        both: {
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-1odjw0f",
          kaPefq: "ui-k8sdt9",
          kC2sXz: "ui-1duton",
          k9lH4S: "ui-101ixbw",
          kphCe6: "ui-exgr1p",
          kZeWKH: "ui-ish69e",
          $$css: !0
        }
      }, GIe = {
        base: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-193iq5w",
          kAzted: "ui-1us19tq",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        horizontal: {
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-g7h5cd",
          kXwgrk: "ui-1q0g3np",
          $$css: !0
        },
        both: {
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-1x1rfll",
          kZKoxP: "ui-t7dq6l",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        }
      }, GY = {
        base: {
          kVAEAm: "ui-10l6tqk",
          kY2c9j: "ui-1n327nk",
          k87sOh: "ui-16271f3",
          kt4wiu: "ui-1cdd6y0",
          krVfgx: "ui-1c87l4o",
          kLqNvP: "ui-hi6v0a",
          kzqmXN: "ui-790ffn",
          kfzvcC: "ui-67bb7w",
          k1xSpc: "ui-1lliihq ui-y36ywk",
          $$css: !0
        },
        horizontal: {
          k87sOh: "ui-80663w",
          kt4wiu: "ui-1cdd6y0",
          krVfgx: "ui-1gncbth",
          kLqNvP: "ui-pl0nw1",
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-a38mao",
          $$css: !0
        },
        bothVertical: {
          krVfgx: "ui-1143y87",
          $$css: !0
        },
        bothHorizontal: {
          kt4wiu: "ui-13kbk1n",
          $$css: !0
        },
        visibilityNever: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        }
      }, WIe = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-tijo5x",
          krVfgx: "ui-dd4er5",
          kLqNvP: "ui-1o0tod",
          kAzted: "ui-4jlmx6",
          kzqmXN: "ui-790ffn",
          kaIpWk: "ui-1i4c3av",
          kWkggS: "ui-1m4ooaa ui-1kik0b9 ui-19p5jqy ui-gk890x",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-67bb7w",
          k3aq6I: "ui-oww4n8",
          k1ekBW: "ui-1e8aii2",
          kIyJzY: "ui-1vaoic9 ui-144st5w",
          kAMwcw: "ui-1aiz5cx",
          $$css: !0
        },
        horizontal: {
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-1woyocn",
          krVfgx: "ui-1ey2m1c",
          kLqNvP: "ui-1o0tod",
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-a38mao",
          kAzted: "ui-65nank",
          k7Eaqz: "ui-cbmsab",
          $$css: !0
        },
        hoverHidden: {
          kSiTet: "ui-g01cxk ui-4gyw5p ui-gorybd",
          $$css: !0
        }
      }, i(Vnr, "scrollAreaRootStyleForProps"), i(Znr, "scrollAreaViewportStyleForProps"), i(Knr, "scrollAreaContentStyleForProps"), i(q$t, "scrollAreaScrollbarStyleForProps"), i(U$t, "scrollAreaThumbStyleForProps"), Ynr = 1e4, efe = 5, z4 = Imi(i(function ({
        children: e,
        height: a,
        maxHeight: s,
        width: l,
        className: u,
        viewportClassName: p,
        viewportTabIndex: m,
        viewportId: b,
        viewportRole: g,
        viewportAriaLabel: _,
        rootStyle: k,
        viewportStyle: x,
        allowScrollChaining: C = !1,
        contentStyle: E,
        scrollbarStyle: A,
        overlay: $,
        style: I,
        scrollbarVisibility: R = Onr,
        isScrollbarRevealed: M = !1,
        direction: P = "vertical",
        topFadeSize: j,
        bottomFadeSize: L,
        topFadeStartOpacity: z = 0,
        bottomFadeStartOpacity: B = 0,
        startFadeSize: F,
        endFadeSize: q,
        autoScrollToBottom: H = !1,
        scrollTrigger: Z,
        autoScrollPauseTimeout: V = Ynr,
        onScrollStateChange: K,
        mapVerticalWheelToHorizontal: X = !1,
        scrollPadding: J = znr,
        scrollbarInset: te,
        onPointerEnter: ne,
        onPointerLeave: ie,
        ...W
      }, oe) {
        const le = x4(null),
          Q = x4(null),
          ce = x4(null),
          de = x4(null),
          pe = x4(null),
          ye = x4(null),
          ue = x4(null),
          ge = P !== "horizontal",
          we = P !== "vertical",
          Ce = X && !ge,
          Ae = j !== void 0 || L !== void 0,
          Se = F !== void 0 || q !== void 0,
          je = Ae || Se,
          He = x4(!1),
          Ue = x4(0),
          et = x4(0),
          ut = x4(null),
          nt = x4(null);
        hVn(() => {
          const St = Q.current,
            qt = ce.current;
          if (!St || !qt) return;
          const fn = [],
            Rn = {
              top: !1,
              bottom: !1,
              start: !1,
              end: !1
            },
            Hn = {
              block: Ae,
              inline: Se
            };
          if (ge) {
            const Gt = de.current,
              vn = pe.current;
            Gt && vn && fn.push(new B$t({
              viewport: St,
              content: qt,
              scrollbar: Gt,
              thumb: vn,
              direction: "vertical",
              mapVerticalWheelToHorizontal: Ce,
              onFadeEdgesChange: Ae ? (On, Bn) => {
                Rn.top = On, Rn.bottom = Bn, qIe(St, Rn, Hn);
              } : void 0
            }));
          }
          if (we) {
            const Gt = ye.current,
              vn = ue.current;
            Gt && vn && fn.push(new B$t({
              viewport: St,
              content: qt,
              scrollbar: Gt,
              thumb: vn,
              direction: "horizontal",
              mapVerticalWheelToHorizontal: Ce,
              onFadeEdgesChange: Se ? (On, Bn) => {
                Rn.start = On, Rn.end = Bn, qIe(St, Rn, Hn);
              } : void 0
            }));
          }
          if (fn.length !== 0) {
            for (const Gt of fn) Gt.attach();
            return () => {
              for (const Gt of fn) Gt.detach();
              qIe(St, {
                top: !1,
                bottom: !1,
                start: !1,
                end: !1
              }, Hn);
            };
          }
        }, [ge, we, Ce, Ae, Se]);
        const Ve = kz(() => {
            const St = Q.current;
            return St ? {
              scrollTop: St.scrollTop,
              scrollHeight: St.scrollHeight,
              clientHeight: St.clientHeight
            } : {
              scrollTop: 0,
              scrollHeight: 0,
              clientHeight: 0
            };
          }, []),
          Ie = kz((St = !1) => {
            const qt = Q.current;
            qt && qt.scrollTo({
              top: qt.scrollHeight,
              behavior: St ? "smooth" : "instant"
            });
          }, []),
          De = kz((St = !1) => {
            const qt = Q.current;
            qt && qt.scrollTo({
              top: 0,
              behavior: St ? "smooth" : "instant"
            });
          }, []),
          Ze = kz(() => {
            nt.current === null && (nt.current = requestAnimationFrame(() => {
              nt.current = null, !He.current && Ie(!1);
            }));
          }, [Ie]),
          Ge = kz(() => {
            H && (He.current || Ze());
          }, [H, Ze]);
        Rmi(oe, () => ({
          scrollToBottom: Ie,
          scrollToTop: De,
          requestAutoScroll: Ge,
          getScrollPosition: Ve,
          get rootElement() {
            return le.current;
          },
          get viewportElement() {
            return Q.current;
          }
        }), [Ie, De, Ge, Ve]);
        const at = H || K !== void 0,
          Me = Nmi(() => {
            const St = Q.current;
            if (!St) return;
            const {
                scrollTop: qt,
                scrollHeight: fn,
                clientHeight: Rn
              } = St,
              {
                isAtTop: Hn,
                isAtBottom: Gt
              } = F$t({
                scrollTop: qt,
                scrollHeight: fn,
                clientHeight: Rn,
                threshold: efe
              });
            K?.({
              isAtBottom: Gt,
              isAtTop: Hn
            }), Gt && He.current && (He.current = !1, ut.current && (clearTimeout(ut.current), ut.current = null));
            const vn = fn < et.current - efe,
              On = fn > et.current + efe,
              Bn = qt < Ue.current - efe;
            Bn && !vn && !Gt && H && !He.current && (He.current = !0, ut.current && clearTimeout(ut.current), ut.current = setTimeout(() => {
              He.current = !1, ut.current = null;
            }, V)), On && H && !He.current && !Gt && !Bn && Ze(), vn && H && !He.current && !Gt && Ze(), Ue.current = qt, et.current = fn;
          }),
          We = Lnr();
        vpe(() => {
          if (!at) return;
          const St = Q.current,
            qt = ce.current;
          if (!St) return;
          const fn = i(() => {
            We.request(() => Me());
          }, "handleScroll");
          St.addEventListener("scroll", fn, {
            passive: !0
          });
          const Rn = D$t(() => Me());
          return Rn !== null && (Rn.observe(St), qt && Rn.observe(qt)), () => {
            St.removeEventListener("scroll", fn), Rn?.disconnect(), We.dispose();
          };
        }, [at, We]), vpe(() => {
          Z !== void 0 && H && (He.current || Ze());
        }, [Z, H, Ze]), vpe(() => {
          if (!ge) return;
          const St = Q.current;
          if (!St) return;
          const qt = i(fn => {
            const Rn = fn.deltaY;
            if (Rn === 0) return;
            const Hn = St.scrollHeight - St.clientHeight;
            if (Hn <= 0) return;
            const Gt = St.scrollTop,
              vn = Gt <= 0 && Rn < 0,
              On = Gt >= Hn - .5 && Rn > 0;
            vn || On || fn.stopPropagation();
          }, "handleWheel");
          return St.addEventListener("wheel", qt, {
            passive: !0
          }), () => St.removeEventListener("wheel", qt);
        }, [ge]), vpe(() => {
          if (!we) return;
          const St = Q.current;
          if (!St) return;
          const qt = i(Rn => {
              const Hn = BIe({
                deltaX: Rn.deltaX,
                deltaY: Rn.deltaY,
                mapVerticalWheelToHorizontal: Ce
              });
              if (Hn === null) return;
              const Gt = St.scrollWidth - St.clientWidth;
              if (Gt <= 0) return;
              const vn = St.scrollLeft;
              if (!(Hn < 0 && vn <= 0) && !(Hn > 0 && vn >= Gt - .5)) {
                if (!Ce) {
                  Rn.stopPropagation();
                  return;
                }
                Rn.preventDefault(), St.scrollLeft = vn + Hn;
              }
            }, "handleWheel_0"),
            fn = Ce ? {
              passive: !1,
              capture: !0
            } : {
              passive: !0,
              capture: !0
            };
          return St.addEventListener("wheel", qt, fn), () => St.removeEventListener("wheel", qt, fn);
        }, [we, Ce]);
        const re = R === "hover",
          [Je, rt] = Mmi(!1);
        hVn(() => {
          re && rt(le.current?.matches(":hover") ?? !1);
        }, [re]);
        const lt = kz(St => {
            rt(!0), ne?.(St);
          }, [ne]),
          Fe = kz(St => {
            rt(!1), ie?.(St);
          }, [ie]),
          ze = re && !Je && !M;
        vpe(() => () => {
          ut.current && clearTimeout(ut.current), nt.current !== null && (cancelAnimationFrame(nt.current), nt.current = null);
        }, []);
        const Re = {
            "--scroll-area-scroll-padding": `${J}px`,
            ...(te !== void 0 ? {
              "--scrollbar-inset": `${te}px`
            } : void 0)
          },
          vt = Ne({
            rootClass: "ui-scroll-area",
            stylexStyles: [Vnr(), k],
            className: Wr(je && "ui-scroll-area--masked", u),
            style: {
              height: a,
              maxHeight: s,
              width: l,
              ...Re,
              ...I
            }
          }),
          Rt = Ne({
            rootClass: "ui-scroll-area__viewport",
            stylexStyles: [Znr({
              direction: P
            }), x],
            className: p,
            style: {
              ...qnr({
                block: Ae ? {
                  topPx: j ?? Qme,
                  bottomPx: L ?? Qme,
                  topStartOpacity: z,
                  bottomStartOpacity: B
                } : void 0,
                inline: Se ? {
                  startPx: F ?? Qme,
                  endPx: q ?? Qme
                } : void 0
              }),
              ...(C ? {
                overscrollBehavior: "auto"
              } : void 0)
            }
          }),
          ht = Ne({
            rootClass: "ui-scroll-area__content",
            stylexStyles: [Knr(P), E]
          }),
          wt = Ne({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [q$t({
              direction: P,
              orientation: "vertical",
              visibility: R
            }), A]
          }),
          dn = _n(U$t("vertical", ze)),
          Vt = Ne({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [q$t({
              direction: P,
              orientation: "horizontal",
              visibility: R
            }), A]
          }),
          bn = _n(U$t("horizontal", ze));
        return Pmi("div", {
          ref: le,
          className: vt.className,
          style: vt.style,
          "data-scroll-padding": J,
          "data-visibility": R,
          "data-direction": P,
          ...W,
          onPointerEnter: re ? lt : ne,
          onPointerLeave: re ? Fe : ie,
          children: [TX("div", {
            ref: Q,
            className: Rt.className,
            style: Rt.style,
            "data-native-scrollbar": "none",
            id: b,
            role: g,
            "aria-label": _,
            tabIndex: m,
            children: TX("div", {
              ref: ce,
              className: ht.className,
              style: ht.style,
              children: e
            })
          }), $, ge && TX("div", {
            ref: de,
            className: wt.className,
            style: wt.style,
            "data-orientation": "vertical",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: TX("div", {
              ref: pe,
              className: dn.className,
              style: dn.style,
              "data-orientation": "vertical"
            })
          }), we && TX("div", {
            ref: ye,
            className: Vt.className,
            style: Vt.style,
            "data-orientation": "horizontal",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: TX("div", {
              ref: ue,
              className: bn.className,
              style: bn.style,
              "data-orientation": "horizontal"
            })
          })]
        });
      }, "ScrollArea"));
    }
  }),
  BT = Te({
    "index.ts"() {
      "use strict";

      Ixi();
    }
  }),
  Jnr,
  tfe,
  G$t,
  CB,
  nfe,
  rfe,
  Qnr,
  W$t,
  ife,
  H$t,
  V$t,
  err,
  trr,
  Z$t,
  nrr,
  rrr,
  irr,
  arr,
  orr,
  srr,
  crr,
  K$t,
  lrr,
  urr,
  HIe,
  VIe,
  drr,
  X$t,
  afe,
  prr,
  Y$t,
  mrr = Te({
    "index.esm.js"() {
      Jnr = ["input:not([inert]):not([inert] *)", "select:not([inert]):not([inert] *)", "textarea:not([inert]):not([inert] *)", "a[href]:not([inert]):not([inert] *)", "button:not([inert]):not([inert] *)", "[tabindex]:not(slot):not([inert]):not([inert] *)", "audio[controls]:not([inert]):not([inert] *)", "video[controls]:not([inert]):not([inert] *)", '[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)', "details>summary:first-of-type:not([inert]):not([inert] *)", "details:not([inert]):not([inert] *)"], tfe = Jnr.join(","), G$t = typeof Element > "u", CB = G$t ? function () {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, nfe = !G$t && Element.prototype.getRootNode ? function (r) {
        var e;
        return r == null || (e = r.getRootNode) === null || e === void 0 ? void 0 : e.call(r);
      } : function (r) {
        return r?.ownerDocument;
      }, rfe = i(function (e, a) {
        var s;
        a === void 0 && (a = !0);
        var l = e == null || (s = e.getAttribute) === null || s === void 0 ? void 0 : s.call(e, "inert"),
          u = l === "" || l === "true",
          p = u || a && e && (typeof e.closest == "function" ? e.closest("[inert]") : rfe(e.parentNode));
        return p;
      }, "isInert"), Qnr = i(function (e) {
        var a,
          s = e == null || (a = e.getAttribute) === null || a === void 0 ? void 0 : a.call(e, "contenteditable");
        return s === "" || s === "true";
      }, "isContentEditable"), W$t = i(function (e, a, s) {
        if (rfe(e)) return [];
        var l = Array.prototype.slice.apply(e.querySelectorAll(tfe));
        return a && CB.call(e, tfe) && l.unshift(e), l = l.filter(s), l;
      }, "getCandidates"), ife = i(function (e, a, s) {
        for (var l = [], u = Array.from(e); u.length;) {
          var p = u.shift();
          if (!rfe(p, !1)) if (p.tagName === "SLOT") {
            var m = p.assignedElements(),
              b = m.length ? m : p.children,
              g = ife(b, !0, s);
            s.flatten ? l.push.apply(l, g) : l.push({
              scopeParent: p,
              candidates: g
            });
          } else {
            var _ = CB.call(p, tfe);
            _ && s.filter(p) && (a || !e.includes(p)) && l.push(p);
            var k = p.shadowRoot || typeof s.getShadowRoot == "function" && s.getShadowRoot(p),
              x = !rfe(k, !1) && (!s.shadowRootFilter || s.shadowRootFilter(p));
            if (k && x) {
              var C = ife(k === !0 ? p.children : k.children, !0, s);
              s.flatten ? l.push.apply(l, C) : l.push({
                scopeParent: p,
                candidates: C
              });
            } else u.unshift.apply(u, p.children);
          }
        }
        return l;
      }, "getCandidatesIteratively"), H$t = i(function (e) {
        return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
      }, "hasTabIndex"), V$t = i(function (e) {
        if (!e) throw new Error("No node provided");
        return e.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || Qnr(e)) && !H$t(e) ? 0 : e.tabIndex;
      }, "getTabIndex"), err = i(function (e, a) {
        var s = V$t(e);
        return s < 0 && a && !H$t(e) ? 0 : s;
      }, "getSortOrderTabIndex"), trr = i(function (e, a) {
        return e.tabIndex === a.tabIndex ? e.documentOrder - a.documentOrder : e.tabIndex - a.tabIndex;
      }, "sortOrderedTabbables"), Z$t = i(function (e) {
        return e.tagName === "INPUT";
      }, "isInput"), nrr = i(function (e) {
        return Z$t(e) && e.type === "hidden";
      }, "isHiddenInput"), rrr = i(function (e) {
        var a = e.tagName === "DETAILS" && Array.prototype.slice.apply(e.children).some(function (s) {
          return s.tagName === "SUMMARY";
        });
        return a;
      }, "isDetailsWithSummary"), irr = i(function (e, a) {
        for (var s = 0; s < e.length; s++) if (e[s].checked && e[s].form === a) return e[s];
      }, "getCheckedRadio"), arr = i(function (e) {
        if (!e.name) return !0;
        var a = e.form || nfe(e),
          s = i(function (m) {
            return a.querySelectorAll('input[type="radio"][name="' + m + '"]');
          }, "queryRadios"),
          l;
        if (typeof window < "u" && typeof window.CSS < "u" && typeof window.CSS.escape == "function") l = s(window.CSS.escape(e.name));else try {
          l = s(e.name);
        } catch (p) {
          return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", p.message), !1;
        }
        var u = irr(l, e.form);
        return !u || u === e;
      }, "isTabbableRadio"), orr = i(function (e) {
        return Z$t(e) && e.type === "radio";
      }, "isRadio"), srr = i(function (e) {
        return orr(e) && !arr(e);
      }, "isNonTabbableRadio"), crr = i(function (e) {
        var a,
          s = e && nfe(e),
          l = (a = s) === null || a === void 0 ? void 0 : a.host,
          u = !1;
        if (s && s !== e) {
          var p, m, b;
          for (u = !!((p = l) !== null && p !== void 0 && (m = p.ownerDocument) !== null && m !== void 0 && m.contains(l) || e != null && (b = e.ownerDocument) !== null && b !== void 0 && b.contains(e)); !u && l;) {
            var g, _, k;
            s = nfe(l), l = (g = s) === null || g === void 0 ? void 0 : g.host, u = !!((_ = l) !== null && _ !== void 0 && (k = _.ownerDocument) !== null && k !== void 0 && k.contains(l));
          }
        }
        return u;
      }, "isNodeAttached"), K$t = i(function (e) {
        var a = e.getBoundingClientRect(),
          s = a.width,
          l = a.height;
        return s === 0 && l === 0;
      }, "isZeroArea"), lrr = i(function (e, a) {
        var s = a.displayCheck,
          l = a.getShadowRoot;
        if (s === "full-native" && "checkVisibility" in e) {
          var u = e.checkVisibility({
            checkOpacity: !1,
            opacityProperty: !1,
            contentVisibilityAuto: !0,
            visibilityProperty: !0,
            checkVisibilityCSS: !0
          });
          return !u;
        }
        if (getComputedStyle(e).visibility === "hidden") return !0;
        var p = CB.call(e, "details>summary:first-of-type"),
          m = p ? e.parentElement : e;
        if (CB.call(m, "details:not([open]) *")) return !0;
        if (!s || s === "full" || s === "full-native" || s === "legacy-full") {
          if (typeof l == "function") {
            for (var b = e; e;) {
              var g = e.parentElement,
                _ = nfe(e);
              if (g && !g.shadowRoot && l(g) === !0) return K$t(e);
              e.assignedSlot ? e = e.assignedSlot : !g && _ !== e.ownerDocument ? e = _.host : e = g;
            }
            e = b;
          }
          if (crr(e)) return !e.getClientRects().length;
          if (s !== "legacy-full") return !0;
        } else if (s === "non-zero-area") return K$t(e);
        return !1;
      }, "isHidden"), urr = i(function (e) {
        if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)) for (var a = e.parentElement; a;) {
          if (a.tagName === "FIELDSET" && a.disabled) {
            for (var s = 0; s < a.children.length; s++) {
              var l = a.children.item(s);
              if (l.tagName === "LEGEND") return CB.call(a, "fieldset[disabled] *") ? !0 : !l.contains(e);
            }
            return !0;
          }
          a = a.parentElement;
        }
        return !1;
      }, "isDisabledFromFieldset"), HIe = i(function (e, a) {
        return !(a.disabled || nrr(a) || lrr(a, e) || rrr(a) || urr(a));
      }, "isNodeMatchingSelectorFocusable"), VIe = i(function (e, a) {
        return !(srr(a) || V$t(a) < 0 || !HIe(e, a));
      }, "isNodeMatchingSelectorTabbable"), drr = i(function (e) {
        var a = parseInt(e.getAttribute("tabindex"), 10);
        return !!(isNaN(a) || a >= 0);
      }, "isShadowRootTabbable"), X$t = i(function (e) {
        var a = [],
          s = [];
        return e.forEach(function (l, u) {
          var p = !!l.scopeParent,
            m = p ? l.scopeParent : l,
            b = err(m, p),
            g = p ? X$t(l.candidates) : m;
          b === 0 ? p ? a.push.apply(a, g) : a.push(m) : s.push({
            documentOrder: u,
            tabIndex: b,
            item: l,
            isScope: p,
            content: g
          });
        }), s.sort(trr).reduce(function (l, u) {
          return u.isScope ? l.push.apply(l, u.content) : l.push(u.content), l;
        }, []).concat(a);
      }, "sortByOrder"), afe = i(function (e, a) {
        a = a || {};
        var s;
        return a.getShadowRoot ? s = ife([e], a.includeContainer, {
          filter: VIe.bind(null, a),
          flatten: !1,
          getShadowRoot: a.getShadowRoot,
          shadowRootFilter: drr
        }) : s = W$t(e, a.includeContainer, VIe.bind(null, a)), X$t(s);
      }, "tabbable"), prr = i(function (e, a) {
        a = a || {};
        var s;
        return a.getShadowRoot ? s = ife([e], a.includeContainer, {
          filter: HIe.bind(null, a),
          flatten: !0,
          getShadowRoot: a.getShadowRoot
        }) : s = W$t(e, a.includeContainer, HIe.bind(null, a)), s;
      }, "focusable"), Y$t = i(function (e, a) {
        if (a = a || {}, !e) throw new Error("No node provided");
        return CB.call(e, tfe) === !1 ? !1 : VIe(a, e);
      }, "isTabbable");
    }
  });
function J$t() {
  const r = navigator.userAgentData;
  return r != null && r.platform ? r.platform : navigator.platform;
}
function Q$t() {
  const r = navigator.userAgentData;
  return r && Array.isArray(r.brands) ? r.brands.map(e => {
    let {
      brand: a,
      version: s
    } = e;
    return a + "/" + s;
  }).join(" ") : navigator.userAgent;
}
function frr() {
  return /apple/i.test(navigator.vendor);
}
function ZIe() {
  const r = /android/i;
  return r.test(J$t()) || r.test(Q$t());
}
function hrr() {
  return Q$t().includes("jsdom/");
}
function qT(r) {
  let e = r.activeElement;
  for (; ((a = e) == null || (a = a.shadowRoot) == null ? void 0 : a.activeElement) != null;) {
    var a;
    e = e.shadowRoot.activeElement;
  }
  return e;
}
function Oy(r, e) {
  if (!r || !e) return !1;
  const a = e.getRootNode == null ? void 0 : e.getRootNode();
  if (r.contains(e)) return !0;
  if (a && DT(a)) {
    let s = e;
    for (; s;) {
      if (r === s) return !0;
      s = s.parentNode || s.host;
    }
  }
  return !1;
}
function UT(r) {
  return "composedPath" in r ? r.composedPath()[0] : r.target;
}
function KIe(r, e) {
  if (e == null) return !1;
  if ("composedPath" in r) return r.composedPath().includes(e);
  const a = r;
  return a.target != null && e.contains(a.target);
}
function grr(r) {
  return r.matches("html,body");
}
function k0(r) {
  return r?.ownerDocument || document;
}
function eIt(r) {
  return bc(r) && r.matches(Crr);
}
function XIe(r) {
  return r ? r.getAttribute("role") === "combobox" && eIt(r) : !1;
}
function ofe(r) {
  return r ? r.hasAttribute(sIt) ? r : r.querySelector("[" + sIt + "]") || r : null;
}
function cP(r, e, a) {
  return a === void 0 && (a = !0), r.filter(l => {
    var u;
    return l.parentId === e && (!a || ((u = l.context) == null ? void 0 : u.open));
  }).flatMap(l => [l, ...cP(r, l.id, a)]);
}
function brr(r, e) {
  let a,
    s = -1;
  function l(u, p) {
    p > s && (a = u, s = p), cP(r, u).forEach(b => {
      l(b.id, p + 1);
    });
  }
  return i(l, "findDeepest"), l(e, 0), r.find(u => u.id === a);
}
function tIt(r, e) {
  var a;
  let s = [],
    l = (a = r.find(u => u.id === e)) == null ? void 0 : a.parentId;
  for (; l;) {
    const u = r.find(p => p.id === l);
    l = u?.parentId, u && (s = s.concat(u));
  }
  return s;
}
function y1(r) {
  r.preventDefault(), r.stopPropagation();
}
function yrr(r) {
  return "nativeEvent" in r;
}
function nIt(r) {
  return r.mozInputSource === 0 && r.isTrusted ? !0 : ZIe() && r.pointerType ? r.type === "click" && r.buttons === 1 : r.detail === 0 && !r.pointerType;
}
function rIt(r) {
  return hrr() ? !1 : !ZIe() && r.width === 0 && r.height === 0 || ZIe() && r.width === 1 && r.height === 1 && r.pressure === 0 && r.detail === 0 && r.pointerType === "mouse" || r.width < 1 && r.height < 1 && r.pressure === 0 && r.detail === 0 && r.pointerType === "touch";
}
function WY(r, e) {
  const a = ["mouse", "pen"];
  return e || a.push("", void 0), a.includes(r);
}
function Ib(r) {
  const e = bTe.useRef(r);
  return vd(() => {
    e.current = r;
  }), e;
}
function mh(r) {
  const e = bTe.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return Nrr(() => {
    e.current = r;
  }), bTe.useCallback(function () {
    for (var a = arguments.length, s = new Array(a), l = 0; l < a; l++) s[l] = arguments[l];
    return e.current == null ? void 0 : e.current(...s);
  }, []);
}
function sfe(r, e, a) {
  return Math.floor(r / e) !== a;
}
function HY(r, e) {
  return e < 0 || e >= r.current.length;
}
function YIe(r, e) {
  return x0(r, {
    disabledIndices: e
  });
}
function iIt(r, e) {
  return x0(r, {
    decrement: !0,
    startingIndex: r.current.length,
    disabledIndices: e
  });
}
function x0(r, e) {
  let {
      startingIndex: a = -1,
      decrement: s = !1,
      disabledIndices: l,
      amount: u = 1
    } = e === void 0 ? {} : e,
    p = a;
  do p += s ? -u : u; while (p >= 0 && p <= r.current.length - 1 && cfe(r, p, l));
  return p;
}
function wrr(r, e) {
  let {
      event: a,
      orientation: s,
      loop: l,
      rtl: u,
      cols: p,
      disabledIndices: m,
      minIndex: b,
      maxIndex: g,
      prevIndex: _,
      stopEvent: k = !1
    } = e,
    x = _;
  if (a.key === Srr) {
    if (k && y1(a), _ === -1) x = g;else if (x = x0(r, {
      startingIndex: x,
      amount: p,
      decrement: !0,
      disabledIndices: m
    }), l && (_ - p < b || x < 0)) {
      const C = _ % p,
        E = g % p,
        A = g - (E - C);
      E === C ? x = g : x = E > C ? A : A - p;
    }
    HY(r, x) && (x = _);
  }
  if (a.key === Err && (k && y1(a), _ === -1 ? x = b : (x = x0(r, {
    startingIndex: _,
    amount: p,
    disabledIndices: m
  }), l && _ + p > g && (x = x0(r, {
    startingIndex: _ % p - p,
    amount: p,
    disabledIndices: m
  }))), HY(r, x) && (x = _)), s === "both") {
    const C = LS(_ / p);
    a.key === (u ? QIe : eNe) && (k && y1(a), _ % p !== p - 1 ? (x = x0(r, {
      startingIndex: _,
      disabledIndices: m
    }), l && sfe(x, p, C) && (x = x0(r, {
      startingIndex: _ - _ % p - 1,
      disabledIndices: m
    }))) : l && (x = x0(r, {
      startingIndex: _ - _ % p - 1,
      disabledIndices: m
    })), sfe(x, p, C) && (x = _)), a.key === (u ? eNe : QIe) && (k && y1(a), _ % p !== 0 ? (x = x0(r, {
      startingIndex: _,
      decrement: !0,
      disabledIndices: m
    }), l && sfe(x, p, C) && (x = x0(r, {
      startingIndex: _ + (p - _ % p),
      decrement: !0,
      disabledIndices: m
    }))) : l && (x = x0(r, {
      startingIndex: _ + (p - _ % p),
      decrement: !0,
      disabledIndices: m
    })), sfe(x, p, C) && (x = _));
    const E = LS(g / p) === C;
    HY(r, x) && (l && E ? x = a.key === (u ? eNe : QIe) ? g : x0(r, {
      startingIndex: _ - _ % p - 1,
      disabledIndices: m
    }) : x = _);
  }
  return x;
}
function _rr(r, e, a) {
  const s = [];
  let l = 0;
  return r.forEach((u, p) => {
    let {
      width: m,
      height: b
    } = u;
    if (m > e) throw new Error("[Floating UI]: Invalid grid - item width at index " + p + " is greater than grid columns");
    let g = !1;
    for (a && (l = 0); !g;) {
      const _ = [];
      for (let k = 0; k < m; k++) for (let x = 0; x < b; x++) _.push(l + k + x * e);
      l % e + m <= e && _.every(k => s[k] == null) ? (_.forEach(k => {
        s[k] = p;
      }), g = !0) : l++;
    }
  }), [...s];
}
function vrr(r, e, a, s, l) {
  if (r === -1) return -1;
  const u = a.indexOf(r),
    p = e[r];
  switch (l) {
    case "tl":
      return u;
    case "tr":
      return p ? u + p.width - 1 : u;
    case "bl":
      return p ? u + (p.height - 1) * s : u;
    case "br":
      return a.lastIndexOf(r);
  }
}
function krr(r, e) {
  return e.flatMap((a, s) => r.includes(a) ? [s] : []);
}
function cfe(r, e, a) {
  if (typeof a == "function") return a(e);
  if (a) return a.includes(e);
  const s = r.current[e];
  return s == null || s.hasAttribute("disabled") || s.getAttribute("aria-disabled") === "true";
}
function aIt(r, e) {
  const a = afe(r, ZY()),
    s = a.length;
  if (s === 0) return;
  const l = qT(k0(r)),
    u = a.indexOf(l),
    p = u === -1 ? e === 1 ? 0 : s - 1 : u + e;
  return a[p];
}
function lfe(r) {
  return aIt(k0(r).body, 1) || r;
}
function JIe(r) {
  return aIt(k0(r).body, -1) || r;
}
function VY(r, e) {
  const a = e || r.currentTarget,
    s = r.relatedTarget;
  return !s || !Oy(a, s);
}
function xrr(r) {
  afe(r, ZY()).forEach(a => {
    a.dataset.tabindex = a.getAttribute("tabindex") || "", a.setAttribute("tabindex", "-1");
  });
}
function oIt(r) {
  r.querySelectorAll("[data-tabindex]").forEach(a => {
    const s = a.dataset.tabindex;
    delete a.dataset.tabindex, s ? a.setAttribute("tabindex", s) : a.removeAttribute("tabindex");
  });
}
var sIt,
  Crr,
  QIe,
  eNe,
  Srr,
  Err,
  Arr,
  Trr,
  vd,
  $rr,
  Irr,
  Nrr,
  ZY,
  Rrr = Te({
    "floating-ui.react.utils.mjs"() {
      ou(), FS(), mrr(), i(J$t, "getPlatform"), i(Q$t, "getUserAgent"), i(frr, "isSafari"), i(ZIe, "isAndroid"), i(hrr, "isJSDOM"), sIt = "data-floating-ui-focusable", Crr = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", QIe = "ArrowLeft", eNe = "ArrowRight", Srr = "ArrowUp", Err = "ArrowDown", i(qT, "activeElement"), i(Oy, "contains"), i(UT, "getTarget"), i(KIe, "isEventTargetWithin"), i(grr, "isRootElement"), i(k0, "getDocument"), i(eIt, "isTypeableElement"), i(XIe, "isTypeableCombobox"), i(ofe, "getFloatingFocusElement"), i(cP, "getNodeChildren"), i(brr, "getDeepestNode"), i(tIt, "getNodeAncestors"), i(y1, "stopEvent"), i(yrr, "isReactEvent"), i(nIt, "isVirtualClick"), i(rIt, "isVirtualPointerEvent"), i(WY, "isMouseLikePointerType"), Arr = typeof document < "u", Trr = i(function () {}, "noop"), vd = Arr ? jmi : Trr, $rr = {
        ...bTe
      }, i(Ib, "useLatestRef"), Irr = $rr.useInsertionEffect, Nrr = Irr || (r => r()), i(mh, "useEffectEvent"), i(sfe, "isDifferentGridRow"), i(HY, "isIndexOutOfListBounds"), i(YIe, "getMinListIndex"), i(iIt, "getMaxListIndex"), i(x0, "findNonDisabledListIndex"), i(wrr, "getGridNavigatedIndex"), i(_rr, "createGridCellMap"), i(vrr, "getGridCellIndexOfCorner"), i(krr, "getGridCellIndices"), i(cfe, "isListIndexDisabled"), ZY = i(() => ({
        getShadowRoot: !0,
        displayCheck: typeof ResizeObserver == "function" && ResizeObserver.toString().includes("[native code]") ? "full" : "none"
      }), "getTabbableOptions"), i(aIt, "getTabbableIn"), i(lfe, "getNextTabbable"), i(JIe, "getPreviousTabbable"), i(VY, "isOutsideEvent"), i(xrr, "disableFocusInside"), i(oIt, "enableFocusInside");
    }
  });