I(), zCn(), zmf(), pDl(), Ldl(), ykf(), VLl(), V4t(), sTn(), Yvf(), o0f(), Cwf(), PCf(), Jkf(), Qkf(), j0s(), SAl(), XRl(), nNl = 300, iNl = "300px", rNl = 500, sNl = 320, oNl = 4, xTs = () => typeof performance > "u" ? Date.now() : performance.now(), ATs = /\s/, RPi = /^\s+$/, aNl = new Set(["pre", "svg", "math", "annotation"]), cNl = new Set(["img", "hr"]), gUt = e => typeof e == "object" && e !== null && "type" in e && e.type === "element", MPi = e => e.some(t => gUt(t) && aNl.has(t.tagName)), lNl = e => {
        for (let t = e.length - 1; t >= 0; t--) {
          let n = e[t];
          if (gUt(n) && n.tagName === "li") return n;
        }
      }, uNl = (e, t, n, i) => {
        e.properties != null || (e.properties = {}), e.properties["data-sd-animate-marker"] = !0;
        let r = typeof e.properties.style == "string" ? `${e.properties.style};` : "";
        e.properties.style = `${r}--sd-marker-duration:${t}ms;--sd-marker-delay:${Math.round(n)}ms;--sd-marker-easing:${i}`;
      }, dNl = new Set(["ul", "ol", "li"]), RTs = e => {
        for (let t of e.children) if (gUt(t)) {
          if (t.tagName === "input") return t;
          if (dNl.has(t.tagName)) continue;
          let n = RTs(t);
          if (n) return n;
        }
      }, MTs = (e, t, n, i) => {
        e.properties != null || (e.properties = {}), e.properties["data-sd-animate"] = !0;
        let r = typeof e.properties.style == "string" ? `${e.properties.style};` : "";
        e.properties.style = `${r}--sd-animation:sd-${t.animation};--sd-duration:${n}ms;--sd-easing:${t.easing};--sd-delay:${Math.round(i)}ms`;
      }, hNl = (e, t, n, i) => {
        let r = RTs(e);
        r && MTs(r, t, n, i);
      }, pNl = (e, t, n, i, r, s) => {
        if (MPi(t)) return;
        let o = i.prevContentLength,
          a = r.count;
        r.count += 1;
        let c = o > 0 && a < o,
          l = c ? 0 : s.baseDelay + r.newIndex++ * s.step;
        MTs(e, n, c ? 0 : n.duration, l);
      }, mNl = e => {
        var t;
        for (let n = e.length - 1; n >= 0; n -= 1) {
          let i = e[n];
          if (gUt(i)) {
            if ((t = i.properties) != null && t["data-sd-animated"]) break;
            i.properties = {
              ...i.properties,
              "data-sd-animated": !0
            };
          }
        }
      }, DTs = e => {
        let t = [],
          n = "",
          i = !1;
        for (let r of e) {
          let s = ATs.test(r);
          if (s !== i && n) {
            if (s) {
              n += r, i = !0;
              continue;
            }
            t.push(n), n = "";
          }
          n += r, i = s;
        }
        return n && t.push(n), t;
      }, PTs = e => {
        let t = [],
          n = "";
        for (let i of e) ATs.test(i) ? t.length > 0 && !RPi.test(t.at(-1)) ? t[t.length - 1] += i : n += i : (n && (t.push(n), n = ""), t.push(i));
        return n && (t.length > 0 ? t[t.length - 1] += n : t.push(n)), t;
      }, gNl = (e, t, n, i, r, s) => {
        let o = `--sd-animation:sd-${t};--sd-duration:${r ? 0 : n}ms;--sd-easing:${i}`;
        return s && (o += `;--sd-delay:${Math.round(s)}ms`), {
          type: "element",
          tagName: "span",
          properties: {
            "data-sd-animate": !0,
            style: o
          },
          children: [{
            type: "text",
            value: e
          }]
        };
      }, LTs = (e, t) => !(e > 0 && t < e), DPi = e => gUt(e) && cNl.has(e.tagName), fNl = (e, t, n) => {
        let i = 0,
          r = 0;
        return rTn(e, s => s.type === "text" || DPi(s), (s, o) => {
          if (MPi(o)) return m4e;
          if (DPi(s)) {
            LTs(n, r) && (i += 1), r += 1;
            return;
          }
          let a = s.value;
          if (!a.trim()) {
            r += a.length;
            return;
          }
          let c = t.sep === "char" ? PTs(a) : DTs(a);
          for (let l of c) {
            let u = r;
            r += l.length, !RPi.test(l) && LTs(n, u) && (i += 1);
          }
        }), i;
      }, vNl = (e, t, n, i, r, s) => {
        var o;
        let a = t.at(-1);
        if (!(a && "children" in a)) return;
        if (MPi(t)) return m4e;
        let c = a,
          l = c.children.indexOf(e);
        if (l === -1) return;
        let u = e.value;
        if (!u.trim()) {
          r.count += u.length;
          return;
        }
        let h = n.sep === "char" ? PTs(u) : DTs(u),
          p = i.prevContentLength,
          g = !1,
          f = lNl(t),
          v = !!(f && !((o = f.properties) != null && o["data-sd-animate-marker"])),
          b = !1,
          y = h.map(w => {
            let E = r.count;
            if (r.count += w.length, RPi.test(w)) return {
              type: "text",
              value: w
            };
            let x = p > 0 && E < p,
              A = x ? 0 : s.baseDelay + r.newIndex++ * s.step;
            if (g = !0, f && v && !b) {
              let M = x ? 0 : n.duration;
              uNl(f, M, A, n.easing), hNl(f, n, M, A), b = !0;
            }
            return gNl(w, n.animation, n.duration, n.easing, x, A);
          });
        return g && mNl(t), c.children.splice(l, 1, ...y), l + y.length;
      }, _Nl = 0, JLl(), NTs = ybt(!1), bNl = () => j6(NTs), qTn = (...e) => V1s(tfs(e)), yNl = (e, t) => {
        if (!e || !t) return t;
        let n = `${e}:`;
        return t.split(/\s+/).filter(Boolean).map(i => i.startsWith(n) ? i : `${e}:${i}`).join(" ");
      }, SNl = e => e ? (...t) => yNl(e, V1s(tfs(t))) : qTn, kbt = (e, t, n) => {
        let i = typeof t == "string" && n.startsWith("text/csv") ? "\uFEFF" : "",
          r = typeof t == "string" ? new Blob([i + t], {
            type: n
          }) : t,
          s = URL.createObjectURL(r),
          o = document.createElement("a");
        o.href = s, o.download = e, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(s);
      }, PPi = ybt(qTn), i0 = () => j6(PPi), kNl = 8, OTs = e => {
        if (!(e === void 0 || e === 0 || e === Number.POSITIVE_INFINITY)) {
          if (typeof e == "number") return Number.isFinite(e) && e > 0 ? `${e}px` : void 0;
          if (!(e === "0" || e === "none" || e === "Infinity")) return e;
        }
      }, FTs = (e, t, n) => {
        let i = uF(null),
          r = uF(!0),
          s = uF(!1);
        return cq(() => {
          let o = i.current;
          if (!(o && t)) return;
          let a = () => {
            let c = o.scrollHeight - o.scrollTop - o.clientHeight < kNl;
            r.current = c;
          };
          return o.addEventListener("scroll", a, {
            passive: !0
          }), () => o.removeEventListener("scroll", a);
        }, [t]), cq(() => {
          e && !s.current && (r.current = !0), e || (r.current = !0), s.current = e;
        }, [e]), cq(() => {
          let o = i.current;
          o && t && e && r.current && o.scrollTo({
            top: o.scrollHeight,
            behavior: "instant"
          });
        }, [e, t, n]), i;
      }, wNl = qTn("block"), CNl = qTn("block", "before:content-[counter(line)]", "before:inline-block", "before:[counter-increment:line]", "before:w-6", "before:mr-4", "before:text-[13px]", "before:text-right", "before:text-muted-foreground/50", "before:font-mono", "before:select-none"), TNl = e => {
        let t = {};
        for (let n of e.split(";")) {
          let i = n.indexOf(":");
          if (i > 0) {
            let r = n.slice(0, i).trim(),
              s = n.slice(i + 1).trim();
            r && s && (t[r] = s);
          }
        }
        return t;
      }, BTs = LD(({
        children: e,
        result: t,
        language: n,
        className: i,
        maxHeight: r,
        startLine: s,
        lineNumbers: o = !0,
        ...a
      }) => {
        let c = i0(),
          {
            isAnimating: l
          } = j6(O$),
          u = OTs(r),
          h = FTs(l, !!u, t),
          p = Z3(() => c(CNl), [c]),
          g = Z3(() => c(wNl), [c]),
          f = Z3(() => {
            let v = {};
            return t.bg && (v["--sdm-bg"] = t.bg), t.fg && (v["--sdm-fg"] = t.fg), t.rootStyle && Object.assign(v, TNl(t.rootStyle)), v;
          }, [t.bg, t.fg, t.rootStyle]);
        return Lo("div", {
          className: c(i, u ? "overflow-y-auto" : null, "overflow-x-auto rounded-md border border-border bg-background p-4 text-sm"),
          "data-language": n,
          "data-streamdown": "code-block-body",
          ref: h,
          style: u ? {
            maxHeight: u
          } : void 0,
          ...a,
          children: Lo("pre", {
            className: c(i, "bg-[var(--sdm-bg,inherit)]", "dark:bg-[var(--shiki-dark-bg,var(--sdm-bg,inherit))]"),
            style: f,
            children: Lo("code", {
              className: o ? c("[counter-increment:line_0] [counter-reset:line]") : void 0,
              style: o && s && s > 1 ? {
                counterReset: `line ${s - 1}`
              } : void 0,
              children: t.tokens.map((v, b) => Lo("span", {
                className: o ? p : g,
                children: v.length === 0 || v.length === 1 && v[0].content === "" ? `
` : v.map((y, w) => {
                  let E = {},
                    x = !!y.bgColor;
                  if (y.color && (E["--sdm-c"] = y.color), y.bgColor && (E["--sdm-tbg"] = y.bgColor), y.htmlStyle) for (let [A, M] of Object.entries(y.htmlStyle)) A === "color" ? E["--sdm-c"] = M : A === "background-color" ? (E["--sdm-tbg"] = M, x = !0) : E[A] = M;
                  return Lo("span", {
                    className: c("text-[var(--sdm-c,inherit)]", "dark:text-[var(--shiki-dark,var(--sdm-c,inherit))]", x && "bg-[var(--sdm-tbg)]", x && "dark:bg-[var(--shiki-dark-bg,var(--sdm-tbg))]"),
                    style: E,
                    ...y.htmlAttrs,
                    children: y.content
                  }, w);
                })
              }, b))
            })
          })
        });
      }), ENl = ({
        className: e,
        language: t,
        style: n,
        isIncomplete: i,
        ...r
      }) => {
        let s = i0();
        return Lo("div", {
          className: s("my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", e),
          "data-incomplete": i || void 0,
          "data-language": t,
          "data-streamdown": "code-block",
          style: {
            contentVisibility: "auto",
            containIntrinsicSize: "auto 200px",
            ...n
          },
          ...r
        });
      }, UTs = ybt({
        code: ""
      }), $Ts = () => j6(UTs), INl = ({
        language: e
      }) => {
        let t = i0();
        return Lo("div", {
          className: t("flex h-8 items-center text-muted-foreground text-xs"),
          "data-language": e,
          "data-streamdown": "code-block-header",
          children: Lo("span", {
            className: t("ml-1 font-mono lowercase"),
            children: e
          })
        });
      }, xNl = e => {
        let t = e.length;
        for (; t > 0 && e[t - 1] === `
`;) t--;
        return e.slice(0, t);
      }, ANl = YLl(() => Promise.resolve().then(() => (y0f(), qLl)).then(e => ({
        default: e.HighlightedCodeBlockBody
      }))), RNl = ({
        code: e,
        language: t,
        className: n,
        children: i,
        isIncomplete: r = !1,
        startLine: s,
        lineNumbers: o,
        ...a
      }) => {
        let c = i0(),
          {
            codeBlockMaxHeight: l
          } = j6(O$),
          u = Z3(() => xNl(e), [e]),
          h = Z3(() => ({
            bg: "transparent",
            fg: "inherit",
            tokens: u.split(`
`).map(p => [{
              content: p,
              color: "inherit",
              bgColor: "transparent",
              htmlStyle: {},
              offset: 0
            }])
          }), [u]);
        return Lo(UTs.Provider, {
          value: {
            code: e
          },
          children: N0(ENl, {
            dir: "ltr",
            isIncomplete: r,
            language: t,
            children: [Lo(INl, {
              language: t
            }), i ? Lo("div", {
              className: c("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
              children: Lo("div", {
                className: c("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                "data-streamdown": "code-block-actions",
                children: i
              })
            }) : null, Lo(TTs, {
              fallback: Lo(BTs, {
                className: n,
                language: t,
                lineNumbers: o,
                maxHeight: l,
                result: h,
                startLine: s,
                ...a
              }),
              children: Lo(ANl, {
                className: n,
                code: u,
                language: t,
                lineNumbers: o,
                maxHeight: l,
                raw: h,
                startLine: s,
                ...a
              })
            })]
          })
        });
      }, MNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M15.5607 3.99999L15.0303 4.53032L6.23744 13.3232C5.55403 14.0066 4.44599 14.0066 3.76257 13.3232L4.2929 12.7929L3.76257 13.3232L0.969676 10.5303L0.439346 9.99999L1.50001 8.93933L2.03034 9.46966L4.82323 12.2626C4.92086 12.3602 5.07915 12.3602 5.17678 12.2626L13.9697 3.46966L14.5 2.93933L15.5607 3.99999Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), DNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M2.75 0.5C1.7835 0.5 1 1.2835 1 2.25V9.75C1 10.7165 1.7835 11.5 2.75 11.5H3.75H4.5V10H3.75H2.75C2.61193 10 2.5 9.88807 2.5 9.75V2.25C2.5 2.11193 2.61193 2 2.75 2H8.25C8.38807 2 8.5 2.11193 8.5 2.25V3H10V2.25C10 1.2835 9.2165 0.5 8.25 0.5H2.75ZM7.75 4.5C6.7835 4.5 6 5.2835 6 6.25V13.75C6 14.7165 6.7835 15.5 7.75 15.5H13.25C14.2165 15.5 15 14.7165 15 13.75V6.25C15 5.2835 14.2165 4.5 13.25 4.5H7.75ZM7.5 6.25C7.5 6.11193 7.61193 6 7.75 6H13.25C13.3881 6 13.5 6.11193 13.5 6.25V13.75C13.5 13.8881 13.3881 14 13.25 14H7.75C7.61193 14 7.5 13.8881 7.5 13.75V6.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), PNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M8.75 1V1.75V8.68934L10.7197 6.71967L11.25 6.18934L12.3107 7.25L11.7803 7.78033L8.70711 10.8536C8.31658 11.2441 7.68342 11.2441 7.29289 10.8536L4.21967 7.78033L3.68934 7.25L4.75 6.18934L5.28033 6.71967L7.25 8.68934V1.75V1H8.75ZM13.5 9.25V13.5H2.5V9.25V8.5H1V9.25V14C1 14.5523 1.44771 15 2 15H14C14.5523 15 15 14.5523 15 14V9.25V8.5H13.5V9.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), LNl = e => N0("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: [Lo("path", {
          d: "M8 0V4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M8 16V12",
          opacity: "0.5",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M3.29773 1.52783L5.64887 4.7639",
          opacity: "0.9",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M12.7023 1.52783L10.3511 4.7639",
          opacity: "0.1",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M12.7023 14.472L10.3511 11.236",
          opacity: "0.4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M3.29773 14.472L5.64887 11.236",
          opacity: "0.6",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M15.6085 5.52783L11.8043 6.7639",
          opacity: "0.2",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M0.391602 10.472L4.19583 9.23598",
          opacity: "0.7",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M15.6085 10.4722L11.8043 9.2361",
          opacity: "0.3",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Lo("path", {
          d: "M0.391602 5.52783L4.19583 6.7639",
          opacity: "0.8",
          stroke: "currentColor",
          strokeWidth: "1.5"
        })]
      }), NNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M1 5.25V6H2.5V5.25V2.5H5.25H6V1H5.25H2C1.44772 1 1 1.44772 1 2V5.25ZM5.25 14.9994H6V13.4994H5.25H2.5V10.7494V9.99939H1V10.7494V13.9994C1 14.5517 1.44772 14.9994 2 14.9994H5.25ZM15 10V10.75V14C15 14.5523 14.5523 15 14 15H10.75H10V13.5H10.75H13.5V10.75V10H15ZM10.75 1H10V2.5H10.75H13.5V5.25V6H15V5.25V2C15 1.44772 14.5523 1 14 1H10.75Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), ONl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M13.5 8C13.5 4.96643 11.0257 2.5 7.96452 2.5C5.42843 2.5 3.29365 4.19393 2.63724 6.5H5.25H6V8H5.25H0.75C0.335787 8 0 7.66421 0 7.25V2.75V2H1.5V2.75V5.23347C2.57851 2.74164 5.06835 1 7.96452 1C11.8461 1 15 4.13001 15 8C15 11.87 11.8461 15 7.96452 15C5.62368 15 3.54872 13.8617 2.27046 12.1122L1.828 11.5066L3.03915 10.6217L3.48161 11.2273C4.48831 12.6051 6.12055 13.5 7.96452 13.5C11.0257 13.5 13.5 11.0336 13.5 8Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), FNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), BNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M13.5 10.25V13.25C13.5 13.3881 13.3881 13.5 13.25 13.5H2.75C2.61193 13.5 2.5 13.3881 2.5 13.25L2.5 2.75C2.5 2.61193 2.61193 2.5 2.75 2.5H5.75H6.5V1H5.75H2.75C1.7835 1 1 1.7835 1 2.75V13.25C1 14.2165 1.7835 15 2.75 15H13.25C14.2165 15 15 14.2165 15 13.25V10.25V9.5H13.5V10.25ZM9 1H9.75H14.2495C14.6637 1 14.9995 1.33579 14.9995 1.75V6.25V7H13.4995V6.25V3.56066L8.53033 8.52978L8 9.06011L6.93934 7.99945L7.46967 7.46912L12.4388 2.5H9.75H9V1Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), UNl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H5.875V4.75V4.125H7.125V4.75V5.875H8.25H8.875V7.125H8.25H7.125V8.25V8.875H5.875V8.25V7.125H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), $Nl = e => Lo("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...e,
        children: Lo("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H8.25H8.875V7.125H8.25H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), fUt = {
        CheckIcon: MNl,
        CopyIcon: DNl,
        DownloadIcon: PNl,
        ExternalLinkIcon: BNl,
        Loader2Icon: LNl,
        Maximize2Icon: NNl,
        RotateCcwIcon: ONl,
        XIcon: FNl,
        ZoomInIcon: UNl,
        ZoomOutIcon: $Nl
      }, HTs = ybt(fUt), HNl = (e, t) => {
        if (e === t) return !0;
        if (!(e && t)) return e === t;
        let n = Object.keys(e),
          i = Object.keys(t);
        return n.length !== i.length ? !1 : n.every(r => e[r] === t[r]);
      }, WTs = ({
        icons: e,
        children: t
      }) => {
        let n = uF(e),
          i = uF(e ? {
            ...fUt,
            ...e
          } : fUt);
        HNl(n.current, e) || (n.current = e, i.current = e ? {
          ...fUt,
          ...e
        } : fUt);
        let r = i.current;
        return Lo(HTs.Provider, {
          value: r,
          children: t
        });
      }, b_e = () => j6(HTs), GTs = {
        copyCode: "Copy Code",
        downloadFile: "Download file",
        downloadDiagram: "Download diagram",
        downloadDiagramAsSvg: "Download diagram as SVG",
        downloadDiagramAsPng: "Download diagram as PNG",
        downloadDiagramAsMmd: "Download diagram as MMD",
        viewFullscreen: "View fullscreen",
        exitFullscreen: "Exit fullscreen",
        mermaidFormatSvg: "SVG",
        mermaidFormatPng: "PNG",
        mermaidFormatMmd: "MMD",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        resetView: "Reset zoom and pan",
        copyTable: "Copy table",
        copyTableAsMarkdown: "Copy table as Markdown",
        copyTableAsCsv: "Copy table as CSV",
        copyTableAsTsv: "Copy table as TSV",
        downloadTable: "Download table",
        downloadTableAsCsv: "Download table as CSV",
        downloadTableAsMarkdown: "Download table as Markdown",
        tableFormatMarkdown: "Markdown",
        tableFormatCsv: "CSV",
        tableFormatTsv: "TSV",
        imageNotAvailable: "Image not available",
        downloadImage: "Download image",
        openExternalLink: "Open external link?",
        externalLinkWarning: "You're about to visit an external website.",
        close: "Close",
        copyLink: "Copy link",
        copied: "Copied",
        openLink: "Open link"
      }, LPi = ybt(GTs), X0e = () => j6(LPi), NPi = ({
        onCopy: e,
        onError: t,
        timeout: n = 2e3,
        children: i,
        className: r,
        code: s,
        ...o
      }) => {
        let a = i0(),
          [c, l] = V5(!1),
          u = uF(0),
          {
            code: h
          } = $Ts(),
          {
            isAnimating: p
          } = j6(O$),
          g = X0e(),
          f = s ?? h,
          v = async () => {
            var w;
            if (typeof window > "u" || !((w = navigator?.clipboard) != null && w.writeText)) {
              t?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              c || (await navigator.clipboard.writeText(f), l(!0), e?.(), u.current = window.setTimeout(() => l(!1), n));
            } catch (E) {
              t?.(E);
            }
          };
        cq(() => () => {
          window.clearTimeout(u.current);
        }, []);
        let b = b_e(),
          y = c ? b.CheckIcon : b.CopyIcon;
        return N0(WDe, {
          children: [Lo("button", {
            "aria-label": g.copyCode,
            className: a("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
            "data-streamdown": "code-block-copy-button",
            disabled: p,
            onClick: v,
            title: g.copyCode,
            type: "button",
            ...o,
            children: i ?? Lo(y, {
              "aria-hidden": "true",
              size: 14
            })
          }), c && Lo("output", {
            "aria-live": "polite",
            className: "sr-only",
            children: g.copied
          })]
        });
      }, OPi = (e, t, n) => {
        if (typeof e == "boolean") return n;
        let i = e[t];
        if (typeof i != "object") return n;
        let r = i.download;
        return typeof r != "object" ? n : r.filename || n;
      }, jTs = {
        "1c": "1c",
        "1c-query": "1cq",
        abap: "abap",
        "actionscript-3": "as",
        ada: "ada",
        adoc: "adoc",
        "angular-html": "html",
        "angular-ts": "ts",
        apache: "conf",
        apex: "cls",
        apl: "apl",
        applescript: "applescript",
        ara: "ara",
        asciidoc: "adoc",
        asm: "asm",
        astro: "astro",
        awk: "awk",
        ballerina: "bal",
        bash: "sh",
        bat: "bat",
        batch: "bat",
        be: "be",
        beancount: "beancount",
        berry: "berry",
        bibtex: "bib",
        bicep: "bicep",
        blade: "blade.php",
        bsl: "bsl",
        c: "c",
        "c#": "cs",
        "c++": "cpp",
        cadence: "cdc",
        cairo: "cairo",
        cdc: "cdc",
        clarity: "clar",
        clj: "clj",
        clojure: "clj",
        "closure-templates": "soy",
        cmake: "cmake",
        cmd: "cmd",
        cobol: "cob",
        codeowners: "CODEOWNERS",
        codeql: "ql",
        coffee: "coffee",
        coffeescript: "coffee",
        "common-lisp": "lisp",
        console: "sh",
        coq: "v",
        cpp: "cpp",
        cql: "cql",
        crystal: "cr",
        cs: "cs",
        csharp: "cs",
        css: "css",
        csv: "csv",
        cue: "cue",
        cypher: "cql",
        d: "d",
        dart: "dart",
        dax: "dax",
        desktop: "desktop",
        diff: "diff",
        docker: "dockerfile",
        dockerfile: "dockerfile",
        dotenv: "env",
        "dream-maker": "dm",
        edge: "edge",
        elisp: "el",
        elixir: "ex",
        elm: "elm",
        "emacs-lisp": "el",
        erb: "erb",
        erl: "erl",
        erlang: "erl",
        f: "f",
        "f#": "fs",
        f03: "f03",
        f08: "f08",
        f18: "f18",
        f77: "f77",
        f90: "f90",
        f95: "f95",
        fennel: "fnl",
        fish: "fish",
        fluent: "ftl",
        for: "for",
        "fortran-fixed-form": "f",
        "fortran-free-form": "f90",
        fs: "fs",
        fsharp: "fs",
        fsl: "fsl",
        ftl: "ftl",
        gdresource: "tres",
        gdscript: "gd",
        gdshader: "gdshader",
        genie: "gs",
        gherkin: "feature",
        "git-commit": "gitcommit",
        "git-rebase": "gitrebase",
        gjs: "js",
        gleam: "gleam",
        "glimmer-js": "js",
        "glimmer-ts": "ts",
        glsl: "glsl",
        gnuplot: "plt",
        go: "go",
        gql: "gql",
        graphql: "graphql",
        groovy: "groovy",
        gts: "gts",
        hack: "hack",
        haml: "haml",
        handlebars: "hbs",
        haskell: "hs",
        haxe: "hx",
        hbs: "hbs",
        hcl: "hcl",
        hjson: "hjson",
        hlsl: "hlsl",
        hs: "hs",
        html: "html",
        "html-derivative": "html",
        http: "http",
        hxml: "hxml",
        hy: "hy",
        imba: "imba",
        ini: "ini",
        jade: "jade",
        java: "java",
        javascript: "js",
        jinja: "jinja",
        jison: "jison",
        jl: "jl",
        js: "js",
        json: "json",
        json5: "json5",
        jsonc: "jsonc",
        jsonl: "jsonl",
        jsonnet: "jsonnet",
        jssm: "jssm",
        jsx: "jsx",
        julia: "jl",
        kotlin: "kt",
        kql: "kql",
        kt: "kt",
        kts: "kts",
        kusto: "kql",
        latex: "tex",
        lean: "lean",
        lean4: "lean",
        less: "less",
        liquid: "liquid",
        lisp: "lisp",
        lit: "lit",
        llvm: "ll",
        log: "log",
        logo: "logo",
        lua: "lua",
        luau: "luau",
        make: "mak",
        makefile: "mak",
        markdown: "md",
        marko: "marko",
        matlab: "m",
        md: "md",
        mdc: "mdc",
        mdx: "mdx",
        mediawiki: "wiki",
        mermaid: "mmd",
        mips: "s",
        mipsasm: "s",
        mmd: "mmd",
        mojo: "mojo",
        move: "move",
        nar: "nar",
        narrat: "narrat",
        nextflow: "nf",
        nf: "nf",
        nginx: "conf",
        nim: "nim",
        nix: "nix",
        nu: "nu",
        nushell: "nu",
        objc: "m",
        "objective-c": "m",
        "objective-cpp": "mm",
        ocaml: "ml",
        pascal: "pas",
        perl: "pl",
        perl6: "p6",
        php: "php",
        plsql: "pls",
        po: "po",
        polar: "polar",
        postcss: "pcss",
        pot: "pot",
        potx: "potx",
        powerquery: "pq",
        powershell: "ps1",
        prisma: "prisma",
        prolog: "pl",
        properties: "properties",
        proto: "proto",
        protobuf: "proto",
        ps: "ps",
        ps1: "ps1",
        pug: "pug",
        puppet: "pp",
        purescript: "purs",
        py: "py",
        python: "py",
        ql: "ql",
        qml: "qml",
        qmldir: "qmldir",
        qss: "qss",
        r: "r",
        racket: "rkt",
        raku: "raku",
        razor: "cshtml",
        rb: "rb",
        reg: "reg",
        regex: "regex",
        regexp: "regexp",
        rel: "rel",
        riscv: "s",
        rs: "rs",
        rst: "rst",
        ruby: "rb",
        rust: "rs",
        sas: "sas",
        sass: "sass",
        scala: "scala",
        scheme: "scm",
        scss: "scss",
        sdbl: "sdbl",
        sh: "sh",
        shader: "shader",
        shaderlab: "shader",
        shell: "sh",
        shellscript: "sh",
        shellsession: "sh",
        smalltalk: "st",
        solidity: "sol",
        soy: "soy",
        sparql: "rq",
        spl: "spl",
        splunk: "spl",
        sql: "sql",
        "ssh-config": "config",
        stata: "do",
        styl: "styl",
        stylus: "styl",
        svelte: "svelte",
        swift: "swift",
        "system-verilog": "sv",
        systemd: "service",
        talon: "talon",
        talonscript: "talon",
        tasl: "tasl",
        tcl: "tcl",
        templ: "templ",
        terraform: "tf",
        tex: "tex",
        tf: "tf",
        tfvars: "tfvars",
        toml: "toml",
        ts: "ts",
        "ts-tags": "ts",
        tsp: "tsp",
        tsv: "tsv",
        tsx: "tsx",
        turtle: "ttl",
        twig: "twig",
        typ: "typ",
        typescript: "ts",
        typespec: "tsp",
        typst: "typ",
        v: "v",
        vala: "vala",
        vb: "vb",
        verilog: "v",
        vhdl: "vhdl",
        vim: "vim",
        viml: "vim",
        vimscript: "vim",
        vue: "vue",
        "vue-html": "html",
        "vue-vine": "vine",
        vy: "vy",
        vyper: "vy",
        wasm: "wasm",
        wenyan: "wy",
        wgsl: "wgsl",
        wiki: "wiki",
        wikitext: "wiki",
        wit: "wit",
        wl: "wl",
        wolfram: "wl",
        xml: "xml",
        xsl: "xsl",
        yaml: "yaml",
        yml: "yml",
        zenscript: "zs",
        zig: "zig",
        zsh: "zsh",
        文言: "wy"
      }, WNl = ({
        onDownload: e,
        onError: t,
        language: n,
        children: i,
        className: r,
        code: s,
        ...o
      }) => {
        let a = i0(),
          {
            code: c
          } = $Ts(),
          {
            isAnimating: l,
            controls: u
          } = j6(O$),
          h = X0e(),
          p = b_e(),
          g = s ?? c,
          f = n && n in jTs ? jTs[n] : "txt",
          v = `${OPi(u, "code", "file")}.${f}`,
          b = "text/plain",
          y = () => {
            try {
              kbt(v, g, b), e?.();
            } catch (w) {
              t?.(w);
            }
          };
        return Lo("button", {
          "aria-label": h.downloadFile,
          className: a("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
          "data-streamdown": "code-block-download-button",
          disabled: l,
          onClick: y,
          title: h.downloadFile,
          type: "button",
          ...o,
          children: i ?? Lo(p.DownloadIcon, {
            size: 14
          })
        });
      }, VTs = () => {
        let {
            Loader2Icon: e
          } = b_e(),
          t = i0();
        return N0("div", {
          className: t("w-full divide-y divide-border overflow-hidden rounded-xl border border-border"),
          children: [Lo("div", {
            className: t("h-[46px] w-full bg-muted/80")
          }), Lo("div", {
            className: t("flex w-full items-center justify-center p-4"),
            children: Lo(e, {
              className: t("size-4 animate-spin")
            })
          })]
        });
      }, GNl = /\.[^/.]+$/