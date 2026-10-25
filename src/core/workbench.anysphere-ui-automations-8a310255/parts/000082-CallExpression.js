t4i(), z4i(), nur(), Zmr(), dhr(), Tfe(), ETt(), _5i(), R5i(), P5i(), V5i(), CCi(), DCi(), $fe(), F1r(), W1r = 300, H1r = "300px", V1r = 500, i(q1r, "Ut"), Z1r = 320, K1r = 4, Ojt = i(() => typeof performance > "u" ? Date.now() : performance.now(), "eo"), i(jjt, "pt"), zjt = /\s/, eMe = /^\s+$/, X1r = new Set(["pre", "svg", "math", "annotation"]), Y1r = new Set(["img", "hr"]), FJ = i(r => typeof r == "object" && r !== null && "type" in r && r.type === "element", "Te"), tMe = i(r => r.some(e => FJ(e) && X1r.has(e.tagName)), "gt"), J1r = i(r => {
        for (let e = r.length - 1; e >= 0; e--) {
          let a = r[e];
          if (FJ(a) && a.tagName === "li") return a;
        }
      }, "br"), Q1r = i((r, e, a, s) => {
        r.properties != null || (r.properties = {}), r.properties["data-sd-animate-marker"] = !0;
        let l = typeof r.properties.style == "string" ? `${r.properties.style};` : "";
        r.properties.style = `${l}--sd-marker-duration:${e}ms;--sd-marker-delay:${Math.round(a)}ms;--sd-marker-easing:${s}`;
      }, "hr"), e0r = new Set(["ul", "ol", "li"]), Bjt = i(r => {
        for (let e of r.children) if (FJ(e)) {
          if (e.tagName === "input") return e;
          if (e0r.has(e.tagName)) continue;
          let a = Bjt(e);
          if (a) return a;
        }
      }, "oo"), qjt = i((r, e, a, s) => {
        r.properties != null || (r.properties = {}), r.properties["data-sd-animate"] = !0;
        let l = typeof r.properties.style == "string" ? `${r.properties.style};` : "";
        r.properties.style = `${l}--sd-animation:sd-${e.animation};--sd-duration:${a}ms;--sd-easing:${e.easing};--sd-delay:${Math.round(s)}ms`;
      }, "no"), t0r = i((r, e, a, s) => {
        let l = Bjt(r);
        l && qjt(l, e, a, s);
      }, "wr"), n0r = i((r, e, a, s, l, u) => {
        if (tMe(e)) return;
        let p = s.prevContentLength,
          m = l.count;
        l.count += 1;
        let b = p > 0 && m < p,
          g = b ? 0 : u.baseDelay + l.newIndex++ * u.step;
        qjt(r, a, b ? 0 : a.duration, g);
      }, "Cr"), r0r = i(r => {
        var e;
        for (let a = r.length - 1; a >= 0; a -= 1) {
          let s = r[a];
          if (FJ(s)) {
            if ((e = s.properties) != null && e["data-sd-animated"]) break;
            s.properties = {
              ...s.properties,
              "data-sd-animated": !0
            };
          }
        }
      }, "xr"), Ujt = i(r => {
        let e = [],
          a = "",
          s = !1;
        for (let l of r) {
          let u = zjt.test(l);
          if (u !== s && a) {
            if (u) {
              a += l, s = !0;
              continue;
            }
            e.push(a), a = "";
          }
          a += l, s = u;
        }
        return a && e.push(a), e;
      }, "ro"), Gjt = i(r => {
        let e = [],
          a = "";
        for (let s of r) zjt.test(s) ? e.length > 0 && !eMe.test(e.at(-1)) ? e[e.length - 1] += s : a += s : (a && (e.push(a), a = ""), e.push(s));
        return a && (e.length > 0 ? e[e.length - 1] += a : e.push(a)), e;
      }, "so"), i0r = i((r, e, a, s, l, u) => {
        let p = `--sd-animation:sd-${e};--sd-duration:${l ? 0 : a}ms;--sd-easing:${s}`;
        return u && (p += `;--sd-delay:${Math.round(u)}ms`), {
          type: "element",
          tagName: "span",
          properties: {
            "data-sd-animate": !0,
            style: p
          },
          children: [{
            type: "text",
            value: r
          }]
        };
      }, "kr"), Wjt = i((r, e) => !(r > 0 && e < r), "Gt"), nMe = i(r => FJ(r) && Y1r.has(r.tagName), "ut"), a0r = i((r, e, a) => {
        let s = 0,
          l = 0;
        return tJ(r, u => u.type === "text" || nMe(u), (u, p) => {
          if (tMe(p)) return ZT;
          if (nMe(u)) {
            Wjt(a, l) && (s += 1), l += 1;
            return;
          }
          let m = u.value;
          if (!m.trim()) {
            l += m.length;
            return;
          }
          let b = e.sep === "char" ? Gjt(m) : Ujt(m);
          for (let g of b) {
            let _ = l;
            l += g.length, !eMe.test(g) && Wjt(a, _) && (s += 1);
          }
        }), s;
      }, "vr"), o0r = i((r, e, a, s, l, u) => {
        var p;
        let m = e.at(-1);
        if (!(m && "children" in m)) return;
        if (tMe(e)) return ZT;
        let b = m,
          g = b.children.indexOf(r);
        if (g === -1) return;
        let _ = r.value;
        if (!_.trim()) {
          l.count += _.length;
          return;
        }
        let k = a.sep === "char" ? Gjt(_) : Ujt(_),
          x = s.prevContentLength,
          C = !1,
          E = J1r(e),
          A = !!(E && !((p = E.properties) != null && p["data-sd-animate-marker"])),
          $ = !1,
          I = k.map(R => {
            let M = l.count;
            if (l.count += R.length, eMe.test(R)) return {
              type: "text",
              value: R
            };
            let P = x > 0 && M < x,
              j = P ? 0 : u.baseDelay + l.newIndex++ * u.step;
            if (C = !0, E && A && !$) {
              let L = P ? 0 : a.duration;
              Q1r(E, L, j, a.easing), t0r(E, a, L, j), $ = !0;
            }
            return i0r(R, a.animation, a.duration, a.easing, P, j);
          });
        return C && r0r(e), b.children.splice(g, 1, ...I), g + I.length;
      }, "Tr"), s0r = 0, i(Ljt, "je"), Ljt(), Hjt = Ez(!1), c0r = i(() => Gh(Hjt), "ht"), hhe = i((...r) => DPt(Ame(r)), "fe"), l0r = i((r, e) => {
        if (!r || !e) return e;
        let a = `${r}:`;
        return e.split(/\s+/).filter(Boolean).map(s => s.startsWith(a) ? s : `${r}:${s}`).join(" ");
      }, "Nr"), u0r = i(r => r ? (...e) => l0r(r, DPt(Ame(e))) : hhe, "lo"), HB = i((r, e, a) => {
        let s = typeof e == "string" && a.startsWith("text/csv") ? "\uFEFF" : "",
          l = typeof e == "string" ? new Blob([s + e], {
            type: a
          }) : e,
          u = URL.createObjectURL(l),
          p = document.createElement("a");
        p.href = u, p.download = r, document.body.appendChild(p), p.click(), document.body.removeChild(p), URL.revokeObjectURL(u);
      }, "J"), rMe = Ez(hhe), ol = i(() => Gh(rMe), "C"), d0r = 8, Vjt = i(r => {
        if (!(r === void 0 || r === 0 || r === Number.POSITIVE_INFINITY)) {
          if (typeof r == "number") return Number.isFinite(r) && r > 0 ? `${r}px` : void 0;
          if (!(r === "0" || r === "none" || r === "Infinity")) return r;
        }
      }, "ze"), Zjt = i((r, e, a) => {
        let s = qm(null),
          l = qm(!0),
          u = qm(!1);
        return f0(() => {
          let p = s.current;
          if (!(p && e)) return;
          let m = i(() => {
            let b = p.scrollHeight - p.scrollTop - p.clientHeight < d0r;
            l.current = b;
          }, "l");
          return p.addEventListener("scroll", m, {
            passive: !0
          }), () => p.removeEventListener("scroll", m);
        }, [e]), f0(() => {
          r && !u.current && (l.current = !0), r || (l.current = !0), u.current = r;
        }, [r]), f0(() => {
          let p = s.current;
          p && e && r && l.current && p.scrollTo({
            top: p.scrollHeight,
            behavior: "instant"
          });
        }, [r, e, a]), s;
      }, "$e"), p0r = hhe("block"), m0r = hhe("block", "before:content-[counter(line)]", "before:inline-block", "before:[counter-increment:line]", "before:w-6", "before:mr-4", "before:text-[13px]", "before:text-right", "before:text-muted-foreground/50", "before:font-mono", "before:select-none"), f0r = i(r => {
        let e = {};
        for (let a of r.split(";")) {
          let s = a.indexOf(":");
          if (s > 0) {
            let l = a.slice(0, s).trim(),
              u = a.slice(s + 1).trim();
            l && u && (e[l] = u);
          }
        }
        return e;
      }, "Br"), Kjt = Qd(({
        children: r,
        result: e,
        language: a,
        className: s,
        maxHeight: l,
        startLine: u,
        lineNumbers: p = !0,
        ...m
      }) => {
        let b = ol(),
          {
            isAnimating: g
          } = Gh(Nb),
          _ = Vjt(l),
          k = Zjt(g, !!_, e),
          x = Ef(() => b(m0r), [b]),
          C = Ef(() => b(p0r), [b]),
          E = Ef(() => {
            let A = {};
            return e.bg && (A["--sdm-bg"] = e.bg), e.fg && (A["--sdm-fg"] = e.fg), e.rootStyle && Object.assign(A, f0r(e.rootStyle)), A;
          }, [e.bg, e.fg, e.rootStyle]);
        return Tn("div", {
          className: b(s, _ ? "overflow-y-auto" : null, "overflow-x-auto rounded-md border border-border bg-background p-4 text-sm"),
          "data-language": a,
          "data-streamdown": "code-block-body",
          ref: k,
          style: _ ? {
            maxHeight: _
          } : void 0,
          ...m,
          children: Tn("pre", {
            className: b(s, "bg-[var(--sdm-bg,inherit)]", "dark:bg-[var(--shiki-dark-bg,var(--sdm-bg,inherit))]"),
            style: E,
            children: Tn("code", {
              className: p ? b("[counter-increment:line_0] [counter-reset:line]") : void 0,
              style: p && u && u > 1 ? {
                counterReset: `line ${u - 1}`
              } : void 0,
              children: e.tokens.map((A, $) => Tn("span", {
                className: p ? x : C,
                children: A.length === 0 || A.length === 1 && A[0].content === "" ? `
` : A.map((I, R) => {
                  let M = {},
                    P = !!I.bgColor;
                  if (I.color && (M["--sdm-c"] = I.color), I.bgColor && (M["--sdm-tbg"] = I.bgColor), I.htmlStyle) for (let [j, L] of Object.entries(I.htmlStyle)) j === "color" ? M["--sdm-c"] = L : j === "background-color" ? (M["--sdm-tbg"] = L, P = !0) : M[j] = L;
                  return Tn("span", {
                    className: b("text-[var(--sdm-c,inherit)]", "dark:text-[var(--shiki-dark,var(--sdm-c,inherit))]", P && "bg-[var(--sdm-tbg)]", P && "dark:bg-[var(--shiki-dark-bg,var(--sdm-tbg))]"),
                    style: M,
                    ...I.htmlAttrs,
                    children: I.content
                  }, R);
                })
              }, $))
            })
          })
        });
      }), h0r = i(({
        className: r,
        language: e,
        style: a,
        isIncomplete: s,
        ...l
      }) => {
        let u = ol();
        return Tn("div", {
          className: u("my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", r),
          "data-incomplete": s || void 0,
          "data-language": e,
          "data-streamdown": "code-block",
          style: {
            contentVisibility: "auto",
            containIntrinsicSize: "auto 200px",
            ...a
          },
          ...l
        });
      }, "xt"), Xjt = Ez({
        code: ""
      }), Yjt = i(() => Gh(Xjt), "qe"), g0r = i(({
        language: r
      }) => {
        let e = ol();
        return Tn("div", {
          className: e("flex h-8 items-center text-muted-foreground text-xs"),
          "data-language": r,
          "data-streamdown": "code-block-header",
          children: Tn("span", {
            className: e("ml-1 font-mono lowercase"),
            children: r
          })
        });
      }, "vt"), b0r = i(r => {
        let e = r.length;
        for (; e > 0 && r[e - 1] === `
`;) e--;
        return r.slice(0, e);
      }, "$r"), y0r = wVn(() => Promise.resolve().then(() => (WCi(), O1r)).then(r => ({
        default: r.HighlightedCodeBlockBody
      }))), w0r = i(({
        code: r,
        language: e,
        className: a,
        children: s,
        isIncomplete: l = !1,
        startLine: u,
        lineNumbers: p,
        ...m
      }) => {
        let b = ol(),
          {
            codeBlockMaxHeight: g
          } = Gh(Nb),
          _ = Ef(() => b0r(r), [r]),
          k = Ef(() => ({
            bg: "transparent",
            fg: "inherit",
            tokens: _.split(`
`).map(x => [{
              content: x,
              color: "inherit",
              bgColor: "transparent",
              htmlStyle: {},
              offset: 0
            }])
          }), [_]);
        return Tn(Xjt.Provider, {
          value: {
            code: r
          },
          children: bl(h0r, {
            dir: "ltr",
            isIncomplete: l,
            language: e,
            children: [Tn(g0r, {
              language: e
            }), s ? Tn("div", {
              className: b("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
              children: Tn("div", {
                className: b("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                "data-streamdown": "code-block-actions",
                children: s
              })
            }) : null, Tn($8t, {
              fallback: Tn(Kjt, {
                className: a,
                language: e,
                lineNumbers: p,
                maxHeight: g,
                result: k,
                startLine: u,
                ...m
              }),
              children: Tn(y0r, {
                className: a,
                code: _,
                language: e,
                lineNumbers: p,
                maxHeight: g,
                raw: k,
                startLine: u,
                ...m
              })
            })]
          })
        });
      }, "Tt"), _0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M15.5607 3.99999L15.0303 4.53032L6.23744 13.3232C5.55403 14.0066 4.44599 14.0066 3.76257 13.3232L4.2929 12.7929L3.76257 13.3232L0.969676 10.5303L0.439346 9.99999L1.50001 8.93933L2.03034 9.46966L4.82323 12.2626C4.92086 12.3602 5.07915 12.3602 5.17678 12.2626L13.9697 3.46966L14.5 2.93933L15.5607 3.99999Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "po"), v0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M2.75 0.5C1.7835 0.5 1 1.2835 1 2.25V9.75C1 10.7165 1.7835 11.5 2.75 11.5H3.75H4.5V10H3.75H2.75C2.61193 10 2.5 9.88807 2.5 9.75V2.25C2.5 2.11193 2.61193 2 2.75 2H8.25C8.38807 2 8.5 2.11193 8.5 2.25V3H10V2.25C10 1.2835 9.2165 0.5 8.25 0.5H2.75ZM7.75 4.5C6.7835 4.5 6 5.2835 6 6.25V13.75C6 14.7165 6.7835 15.5 7.75 15.5H13.25C14.2165 15.5 15 14.7165 15 13.75V6.25C15 5.2835 14.2165 4.5 13.25 4.5H7.75ZM7.5 6.25C7.5 6.11193 7.61193 6 7.75 6H13.25C13.3881 6 13.5 6.11193 13.5 6.25V13.75C13.5 13.8881 13.3881 14 13.25 14H7.75C7.61193 14 7.5 13.8881 7.5 13.75V6.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "fo"), k0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M8.75 1V1.75V8.68934L10.7197 6.71967L11.25 6.18934L12.3107 7.25L11.7803 7.78033L8.70711 10.8536C8.31658 11.2441 7.68342 11.2441 7.29289 10.8536L4.21967 7.78033L3.68934 7.25L4.75 6.18934L5.28033 6.71967L7.25 8.68934V1.75V1H8.75ZM13.5 9.25V13.5H2.5V9.25V8.5H1V9.25V14C1 14.5523 1.44771 15 2 15H14C14.5523 15 15 14.5523 15 14V9.25V8.5H13.5V9.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "go"), x0r = i(r => bl("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: [Tn("path", {
          d: "M8 0V4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M8 16V12",
          opacity: "0.5",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M3.29773 1.52783L5.64887 4.7639",
          opacity: "0.9",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M12.7023 1.52783L10.3511 4.7639",
          opacity: "0.1",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M12.7023 14.472L10.3511 11.236",
          opacity: "0.4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M3.29773 14.472L5.64887 11.236",
          opacity: "0.6",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M15.6085 5.52783L11.8043 6.7639",
          opacity: "0.2",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M0.391602 10.472L4.19583 9.23598",
          opacity: "0.7",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M15.6085 10.4722L11.8043 9.2361",
          opacity: "0.3",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Tn("path", {
          d: "M0.391602 5.52783L4.19583 6.7639",
          opacity: "0.8",
          stroke: "currentColor",
          strokeWidth: "1.5"
        })]
      }), "bo"), C0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M1 5.25V6H2.5V5.25V2.5H5.25H6V1H5.25H2C1.44772 1 1 1.44772 1 2V5.25ZM5.25 14.9994H6V13.4994H5.25H2.5V10.7494V9.99939H1V10.7494V13.9994C1 14.5517 1.44772 14.9994 2 14.9994H5.25ZM15 10V10.75V14C15 14.5523 14.5523 15 14 15H10.75H10V13.5H10.75H13.5V10.75V10H15ZM10.75 1H10V2.5H10.75H13.5V5.25V6H15V5.25V2C15 1.44772 14.5523 1 14 1H10.75Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "ho"), S0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M13.5 8C13.5 4.96643 11.0257 2.5 7.96452 2.5C5.42843 2.5 3.29365 4.19393 2.63724 6.5H5.25H6V8H5.25H0.75C0.335787 8 0 7.66421 0 7.25V2.75V2H1.5V2.75V5.23347C2.57851 2.74164 5.06835 1 7.96452 1C11.8461 1 15 4.13001 15 8C15 11.87 11.8461 15 7.96452 15C5.62368 15 3.54872 13.8617 2.27046 12.1122L1.828 11.5066L3.03915 10.6217L3.48161 11.2273C4.48831 12.6051 6.12055 13.5 7.96452 13.5C11.0257 13.5 13.5 11.0336 13.5 8Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "yo"), E0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "wo"), A0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M13.5 10.25V13.25C13.5 13.3881 13.3881 13.5 13.25 13.5H2.75C2.61193 13.5 2.5 13.3881 2.5 13.25L2.5 2.75C2.5 2.61193 2.61193 2.5 2.75 2.5H5.75H6.5V1H5.75H2.75C1.7835 1 1 1.7835 1 2.75V13.25C1 14.2165 1.7835 15 2.75 15H13.25C14.2165 15 15 14.2165 15 13.25V10.25V9.5H13.5V10.25ZM9 1H9.75H14.2495C14.6637 1 14.9995 1.33579 14.9995 1.75V6.25V7H13.4995V6.25V3.56066L8.53033 8.52978L8 9.06011L6.93934 7.99945L7.46967 7.46912L12.4388 2.5H9.75H9V1Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "Co"), T0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H5.875V4.75V4.125H7.125V4.75V5.875H8.25H8.875V7.125H8.25H7.125V8.25V8.875H5.875V8.25V7.125H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "xo"), $0r = i(r => Tn("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...r,
        children: Tn("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H8.25H8.875V7.125H8.25H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), "ko"), OJ = {
        CheckIcon: _0r,
        CopyIcon: v0r,
        DownloadIcon: k0r,
        ExternalLinkIcon: A0r,
        Loader2Icon: x0r,
        Maximize2Icon: C0r,
        RotateCcwIcon: S0r,
        XIcon: E0r,
        ZoomInIcon: T0r,
        ZoomOutIcon: $0r
      }, Jjt = Ez(OJ), I0r = i((r, e) => {
        if (r === e) return !0;
        if (!(r && e)) return r === e;
        let a = Object.keys(r),
          s = Object.keys(e);
        return a.length !== s.length ? !1 : a.every(l => r[l] === e[l]);
      }, "Jr"), Qjt = i(({
        icons: r,
        children: e
      }) => {
        let a = qm(r),
          s = qm(r ? {
            ...OJ,
            ...r
          } : OJ);
        I0r(a.current, r) || (a.current = r, s.current = r ? {
          ...OJ,
          ...r
        } : OJ);
        let l = s.current;
        return Tn(Jjt.Provider, {
          value: l,
          children: e
        });
      }, "Pt"), Z4 = i(() => Gh(Jjt), "H"), eLt = {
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
      }, iMe = Ez(eLt), $C = i(() => Gh(iMe), "B"), aMe = i(({
        onCopy: r,
        onError: e,
        timeout: a = 2e3,
        children: s,
        className: l,
        code: u,
        ...p
      }) => {
        let m = ol(),
          [b, g] = dh(!1),
          _ = qm(0),
          {
            code: k
          } = Yjt(),
          {
            isAnimating: x
          } = Gh(Nb),
          C = $C(),
          E = u ?? k,
          A = i(async () => {
            var R;
            if (typeof window > "u" || !((R = navigator?.clipboard) != null && R.writeText)) {
              e?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              b || (await navigator.clipboard.writeText(E), g(!0), r?.(), _.current = window.setTimeout(() => g(!1), a));
            } catch (M) {
              e?.(M);
            }
          }, "b");
        f0(() => () => {
          window.clearTimeout(_.current);
        }, []);
        let $ = Z4(),
          I = b ? $.CheckIcon : $.CopyIcon;
        return bl(mS, {
          children: [Tn("button", {
            "aria-label": C.copyCode,
            className: m("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", l),
            "data-streamdown": "code-block-copy-button",
            disabled: x,
            onClick: A,
            title: C.copyCode,
            type: "button",
            ...p,
            children: s ?? Tn(I, {
              "aria-hidden": "true",
              size: 14
            })
          }), b && Tn("output", {
            "aria-live": "polite",
            className: "sr-only",
            children: C.copied
          })]
        });
      }, "ge"), oMe = i((r, e, a) => {
        if (typeof r == "boolean") return a;
        let s = r[e];
        if (typeof s != "object") return a;
        let l = s.download;
        return typeof l != "object" ? a : l.filename || a;
      }, "ie"), tLt = {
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
      }, N0r = i(({
        onDownload: r,
        onError: e,
        language: a,
        children: s,
        className: l,
        code: u,
        ...p
      }) => {
        let m = ol(),
          {
            code: b
          } = Yjt(),
          {
            isAnimating: g,
            controls: _
          } = Gh(Nb),
          k = $C(),
          x = Z4(),
          C = u ?? b,
          E = a && a in tLt ? tLt[a] : "txt",
          A = `${oMe(_, "code", "file")}.${E}`,
          $ = "text/plain",
          I = i(() => {
            try {
              HB(A, C, $), r?.();
            } catch (R) {
              e?.(R);
            }
          }, "y");
        return Tn("button", {
          "aria-label": k.downloadFile,
          className: m("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", l),
          "data-streamdown": "code-block-download-button",
          disabled: g,
          onClick: I,
          title: k.downloadFile,
          type: "button",
          ...p,
          children: s ?? Tn(x.DownloadIcon, {
            size: 14
          })
        });
      }, "It"), nLt = i(() => {
        let {
            Loader2Icon: r
          } = Z4(),
          e = ol();
        return bl("div", {
          className: e("w-full divide-y divide-border overflow-hidden rounded-xl border border-border"),
          children: [Tn("div", {
            className: e("h-[46px] w-full bg-muted/80")
          }), Tn("div", {
            className: e("flex w-full items-center justify-center p-4"),
            children: Tn(r, {
              className: e("size-4 animate-spin")
            })
          })]
        });
      }, "Xe"), R0r = /\.[^/.]+$/