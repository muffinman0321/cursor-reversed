E(), qyn(), V21(), BNh(), tgh(), y61(), g6h(), tSn(), qpi(), YD1(), o41(), C51(), DF1(), J61(), Z61(), kpa(), zMh(), S3h(), I6h = 300, x6h = "300px", A6h = 500, R6h = 320, P6h = 4, ofa = () => typeof performance > "u" ? Date.now() : performance.now(), afa = /\s/, h5r = /^\s+$/, M6h = new Set(["pre", "svg", "math", "annotation"]), D6h = new Set(["img", "hr"]), TSn = t => typeof t == "object" && t !== null && "type" in t && t.type === "element", p5r = t => t.some(e => TSn(e) && M6h.has(e.tagName)), N6h = t => {
        for (let e = t.length - 1; e >= 0; e--) {
          let n = t[e];
          if (TSn(n) && n.tagName === "li") return n;
        }
      }, L6h = (t, e, n, i) => {
        t.properties != null || (t.properties = {}), t.properties["data-sd-animate-marker"] = !0;
        let r = typeof t.properties.style == "string" ? `${t.properties.style};` : "";
        t.properties.style = `${r}--sd-marker-duration:${e}ms;--sd-marker-delay:${Math.round(n)}ms;--sd-marker-easing:${i}`;
      }, O6h = new Set(["ul", "ol", "li"]), lfa = t => {
        for (let e of t.children) if (TSn(e)) {
          if (e.tagName === "input") return e;
          if (O6h.has(e.tagName)) continue;
          let n = lfa(e);
          if (n) return n;
        }
      }, cfa = (t, e, n, i) => {
        t.properties != null || (t.properties = {}), t.properties["data-sd-animate"] = !0;
        let r = typeof t.properties.style == "string" ? `${t.properties.style};` : "";
        t.properties.style = `${r}--sd-animation:sd-${e.animation};--sd-duration:${n}ms;--sd-easing:${e.easing};--sd-delay:${Math.round(i)}ms`;
      }, F6h = (t, e, n, i) => {
        let r = lfa(t);
        r && cfa(r, e, n, i);
      }, B6h = (t, e, n, i, r, s) => {
        if (p5r(e)) return;
        let o = i.prevContentLength,
          a = r.count;
        r.count += 1;
        let l = o > 0 && a < o,
          c = l ? 0 : s.baseDelay + r.newIndex++ * s.step;
        cfa(t, n, l ? 0 : n.duration, c);
      }, U6h = t => {
        var e;
        for (let n = t.length - 1; n >= 0; n -= 1) {
          let i = t[n];
          if (TSn(i)) {
            if ((e = i.properties) != null && e["data-sd-animated"]) break;
            i.properties = {
              ...i.properties,
              "data-sd-animated": !0
            };
          }
        }
      }, ufa = t => {
        let e = [],
          n = "",
          i = !1;
        for (let r of t) {
          let s = afa.test(r);
          if (s !== i && n) {
            if (s) {
              n += r, i = !0;
              continue;
            }
            e.push(n), n = "";
          }
          n += r, i = s;
        }
        return n && e.push(n), e;
      }, dfa = t => {
        let e = [],
          n = "";
        for (let i of t) afa.test(i) ? e.length > 0 && !h5r.test(e.at(-1)) ? e[e.length - 1] += i : n += i : (n && (e.push(n), n = ""), e.push(i));
        return n && (e.length > 0 ? e[e.length - 1] += n : e.push(n)), e;
      }, j6h = (t, e, n, i, r, s) => {
        let o = `--sd-animation:sd-${e};--sd-duration:${r ? 0 : n}ms;--sd-easing:${i}`;
        return s && (o += `;--sd-delay:${Math.round(s)}ms`), {
          type: "element",
          tagName: "span",
          properties: {
            "data-sd-animate": !0,
            style: o
          },
          children: [{
            type: "text",
            value: t
          }]
        };
      }, hfa = (t, e) => !(t > 0 && e < t), m5r = t => TSn(t) && D6h.has(t.tagName), $6h = (t, e, n) => {
        let i = 0,
          r = 0;
        return Gpi(t, s => s.type === "text" || m5r(s), (s, o) => {
          if (p5r(o)) return Yit;
          if (m5r(s)) {
            hfa(n, r) && (i += 1), r += 1;
            return;
          }
          let a = s.value;
          if (!a.trim()) {
            r += a.length;
            return;
          }
          let l = e.sep === "char" ? dfa(a) : ufa(a);
          for (let c of l) {
            let u = r;
            r += c.length, !h5r.test(c) && hfa(n, u) && (i += 1);
          }
        }), i;
      }, H6h = (t, e, n, i, r, s) => {
        var o;
        let a = e.at(-1);
        if (!(a && "children" in a)) return;
        if (p5r(e)) return Yit;
        let l = a,
          c = l.children.indexOf(t);
        if (c === -1) return;
        let u = t.value;
        if (!u.trim()) {
          r.count += u.length;
          return;
        }
        let d = n.sep === "char" ? dfa(u) : ufa(u),
          h = i.prevContentLength,
          p = !1,
          f = N6h(e),
          g = !!(f && !((o = f.properties) != null && o["data-sd-animate-marker"])),
          _ = !1,
          b = d.map(y => {
            let S = r.count;
            if (r.count += y.length, h5r.test(y)) return {
              type: "text",
              value: y
            };
            let k = h > 0 && S < h,
              w = k ? 0 : s.baseDelay + r.newIndex++ * s.step;
            if (p = !0, f && g && !_) {
              let T = k ? 0 : n.duration;
              L6h(f, T, w, n.easing), F6h(f, n, T, w), _ = !0;
            }
            return j6h(y, n.animation, n.duration, n.easing, k, w);
          });
        return p && U6h(e), l.children.splice(c, 1, ...b), c + b.length;
      }, W6h = 0, C6h(), pfa = jjt(!1), G6h = () => WW(pfa), Mmi = (...t) => wma(uia(t)), q6h = (t, e) => {
        if (!t || !e) return e;
        let n = `${t}:`;
        return e.split(/\s+/).filter(Boolean).map(i => i.startsWith(n) ? i : `${t}:${i}`).join(" ");
      }, z6h = t => t ? (...e) => q6h(t, wma(uia(e))) : Mmi, Hjt = (t, e, n) => {
        let i = typeof e == "string" && n.startsWith("text/csv") ? "\uFEFF" : "",
          r = typeof e == "string" ? new Blob([i + e], {
            type: n
          }) : e,
          s = URL.createObjectURL(r),
          o = document.createElement("a");
        o.href = s, o.download = t, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(s);
      }, f5r = jjt(Mmi), sI = () => WW(f5r), V6h = 8, mfa = t => {
        if (!(t === void 0 || t === 0 || t === Number.POSITIVE_INFINITY)) {
          if (typeof t == "number") return Number.isFinite(t) && t > 0 ? `${t}px` : void 0;
          if (!(t === "0" || t === "none" || t === "Infinity")) return t;
        }
      }, ffa = (t, e, n) => {
        let i = _B(null),
          r = _B(!0),
          s = _B(!1);
        return kne(() => {
          let o = i.current;
          if (!(o && e)) return;
          let a = () => {
            let l = o.scrollHeight - o.scrollTop - o.clientHeight < V6h;
            r.current = l;
          };
          return o.addEventListener("scroll", a, {
            passive: !0
          }), () => o.removeEventListener("scroll", a);
        }, [e]), kne(() => {
          t && !s.current && (r.current = !0), t || (r.current = !0), s.current = t;
        }, [t]), kne(() => {
          let o = i.current;
          o && e && t && r.current && o.scrollTo({
            top: o.scrollHeight,
            behavior: "instant"
          });
        }, [t, e, n]), i;
      }, K6h = Mmi("block"), Y6h = Mmi("block", "before:content-[counter(line)]", "before:inline-block", "before:[counter-increment:line]", "before:w-6", "before:mr-4", "before:text-[13px]", "before:text-right", "before:text-muted-foreground/50", "before:font-mono", "before:select-none"), X6h = t => {
        let e = {};
        for (let n of t.split(";")) {
          let i = n.indexOf(":");
          if (i > 0) {
            let r = n.slice(0, i).trim(),
              s = n.slice(i + 1).trim();
            r && s && (e[r] = s);
          }
        }
        return e;
      }, gfa = _O(({
        children: t,
        result: e,
        language: n,
        className: i,
        maxHeight: r,
        startLine: s,
        lineNumbers: o = !0,
        ...a
      }) => {
        let l = sI(),
          {
            isAnimating: c
          } = WW(KY),
          u = mfa(r),
          d = ffa(c, !!u, e),
          h = z8(() => l(Y6h), [l]),
          p = z8(() => l(K6h), [l]),
          f = z8(() => {
            let g = {};
            return e.bg && (g["--sdm-bg"] = e.bg), e.fg && (g["--sdm-fg"] = e.fg), e.rootStyle && Object.assign(g, X6h(e.rootStyle)), g;
          }, [e.bg, e.fg, e.rootStyle]);
        return Va("div", {
          className: l(i, u ? "overflow-y-auto" : null, "overflow-x-auto rounded-md border border-border bg-background p-4 text-sm"),
          "data-language": n,
          "data-streamdown": "code-block-body",
          ref: d,
          style: u ? {
            maxHeight: u
          } : void 0,
          ...a,
          children: Va("pre", {
            className: l(i, "bg-[var(--sdm-bg,inherit)]", "dark:bg-[var(--shiki-dark-bg,var(--sdm-bg,inherit))]"),
            style: f,
            children: Va("code", {
              className: o ? l("[counter-increment:line_0] [counter-reset:line]") : void 0,
              style: o && s && s > 1 ? {
                counterReset: `line ${s - 1}`
              } : void 0,
              children: e.tokens.map((g, _) => Va("span", {
                className: o ? h : p,
                children: g.length === 0 || g.length === 1 && g[0].content === "" ? `
` : g.map((b, y) => {
                  let S = {},
                    k = !!b.bgColor;
                  if (b.color && (S["--sdm-c"] = b.color), b.bgColor && (S["--sdm-tbg"] = b.bgColor), b.htmlStyle) for (let [w, T] of Object.entries(b.htmlStyle)) w === "color" ? S["--sdm-c"] = T : w === "background-color" ? (S["--sdm-tbg"] = T, k = !0) : S[w] = T;
                  return Va("span", {
                    className: l("text-[var(--sdm-c,inherit)]", "dark:text-[var(--shiki-dark,var(--sdm-c,inherit))]", k && "bg-[var(--sdm-tbg)]", k && "dark:bg-[var(--shiki-dark-bg,var(--sdm-tbg))]"),
                    style: S,
                    ...b.htmlAttrs,
                    children: b.content
                  }, y);
                })
              }, _))
            })
          })
        });
      }), Q6h = ({
        className: t,
        language: e,
        style: n,
        isIncomplete: i,
        ...r
      }) => {
        let s = sI();
        return Va("div", {
          className: s("my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", t),
          "data-incomplete": i || void 0,
          "data-language": e,
          "data-streamdown": "code-block",
          style: {
            contentVisibility: "auto",
            containIntrinsicSize: "auto 200px",
            ...n
          },
          ...r
        });
      }, vfa = jjt({
        code: ""
      }), _fa = () => WW(vfa), Z6h = ({
        language: t
      }) => {
        let e = sI();
        return Va("div", {
          className: e("flex h-8 items-center text-muted-foreground text-xs"),
          "data-language": t,
          "data-streamdown": "code-block-header",
          children: Va("span", {
            className: e("ml-1 font-mono lowercase"),
            children: t
          })
        });
      }, J6h = t => {
        let e = t.length;
        for (; e > 0 && t[e - 1] === `
`;) e--;
        return t.slice(0, e);
      }, e5h = y6h(() => Promise.resolve().then(() => (y41(), v6h)).then(t => ({
        default: t.HighlightedCodeBlockBody
      }))), t5h = ({
        code: t,
        language: e,
        className: n,
        children: i,
        isIncomplete: r = !1,
        startLine: s,
        lineNumbers: o,
        ...a
      }) => {
        let l = sI(),
          {
            codeBlockMaxHeight: c
          } = WW(KY),
          u = z8(() => J6h(t), [t]),
          d = z8(() => ({
            bg: "transparent",
            fg: "inherit",
            tokens: u.split(`
`).map(h => [{
              content: h,
              color: "inherit",
              bgColor: "transparent",
              htmlStyle: {},
              offset: 0
            }])
          }), [u]);
        return Va(vfa.Provider, {
          value: {
            code: t
          },
          children: zI(Q6h, {
            dir: "ltr",
            isIncomplete: r,
            language: e,
            children: [Va(Z6h, {
              language: e
            }), i ? Va("div", {
              className: l("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
              children: Va("div", {
                className: l("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                "data-streamdown": "code-block-actions",
                children: i
              })
            }) : null, Va(ifa, {
              fallback: Va(gfa, {
                className: n,
                language: e,
                lineNumbers: o,
                maxHeight: c,
                result: d,
                startLine: s,
                ...a
              }),
              children: Va(e5h, {
                className: n,
                code: u,
                language: e,
                lineNumbers: o,
                maxHeight: c,
                raw: d,
                startLine: s,
                ...a
              })
            })]
          })
        });
      }, n5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M15.5607 3.99999L15.0303 4.53032L6.23744 13.3232C5.55403 14.0066 4.44599 14.0066 3.76257 13.3232L4.2929 12.7929L3.76257 13.3232L0.969676 10.5303L0.439346 9.99999L1.50001 8.93933L2.03034 9.46966L4.82323 12.2626C4.92086 12.3602 5.07915 12.3602 5.17678 12.2626L13.9697 3.46966L14.5 2.93933L15.5607 3.99999Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), i5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M2.75 0.5C1.7835 0.5 1 1.2835 1 2.25V9.75C1 10.7165 1.7835 11.5 2.75 11.5H3.75H4.5V10H3.75H2.75C2.61193 10 2.5 9.88807 2.5 9.75V2.25C2.5 2.11193 2.61193 2 2.75 2H8.25C8.38807 2 8.5 2.11193 8.5 2.25V3H10V2.25C10 1.2835 9.2165 0.5 8.25 0.5H2.75ZM7.75 4.5C6.7835 4.5 6 5.2835 6 6.25V13.75C6 14.7165 6.7835 15.5 7.75 15.5H13.25C14.2165 15.5 15 14.7165 15 13.75V6.25C15 5.2835 14.2165 4.5 13.25 4.5H7.75ZM7.5 6.25C7.5 6.11193 7.61193 6 7.75 6H13.25C13.3881 6 13.5 6.11193 13.5 6.25V13.75C13.5 13.8881 13.3881 14 13.25 14H7.75C7.61193 14 7.5 13.8881 7.5 13.75V6.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), r5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M8.75 1V1.75V8.68934L10.7197 6.71967L11.25 6.18934L12.3107 7.25L11.7803 7.78033L8.70711 10.8536C8.31658 11.2441 7.68342 11.2441 7.29289 10.8536L4.21967 7.78033L3.68934 7.25L4.75 6.18934L5.28033 6.71967L7.25 8.68934V1.75V1H8.75ZM13.5 9.25V13.5H2.5V9.25V8.5H1V9.25V14C1 14.5523 1.44771 15 2 15H14C14.5523 15 15 14.5523 15 14V9.25V8.5H13.5V9.25Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), s5h = t => zI("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: [Va("path", {
          d: "M8 0V4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M8 16V12",
          opacity: "0.5",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M3.29773 1.52783L5.64887 4.7639",
          opacity: "0.9",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M12.7023 1.52783L10.3511 4.7639",
          opacity: "0.1",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M12.7023 14.472L10.3511 11.236",
          opacity: "0.4",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M3.29773 14.472L5.64887 11.236",
          opacity: "0.6",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M15.6085 5.52783L11.8043 6.7639",
          opacity: "0.2",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M0.391602 10.472L4.19583 9.23598",
          opacity: "0.7",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M15.6085 10.4722L11.8043 9.2361",
          opacity: "0.3",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }), Va("path", {
          d: "M0.391602 5.52783L4.19583 6.7639",
          opacity: "0.8",
          stroke: "currentColor",
          strokeWidth: "1.5"
        })]
      }), o5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M1 5.25V6H2.5V5.25V2.5H5.25H6V1H5.25H2C1.44772 1 1 1.44772 1 2V5.25ZM5.25 14.9994H6V13.4994H5.25H2.5V10.7494V9.99939H1V10.7494V13.9994C1 14.5517 1.44772 14.9994 2 14.9994H5.25ZM15 10V10.75V14C15 14.5523 14.5523 15 14 15H10.75H10V13.5H10.75H13.5V10.75V10H15ZM10.75 1H10V2.5H10.75H13.5V5.25V6H15V5.25V2C15 1.44772 14.5523 1 14 1H10.75Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), a5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M13.5 8C13.5 4.96643 11.0257 2.5 7.96452 2.5C5.42843 2.5 3.29365 4.19393 2.63724 6.5H5.25H6V8H5.25H0.75C0.335787 8 0 7.66421 0 7.25V2.75V2H1.5V2.75V5.23347C2.57851 2.74164 5.06835 1 7.96452 1C11.8461 1 15 4.13001 15 8C15 11.87 11.8461 15 7.96452 15C5.62368 15 3.54872 13.8617 2.27046 12.1122L1.828 11.5066L3.03915 10.6217L3.48161 11.2273C4.48831 12.6051 6.12055 13.5 7.96452 13.5C11.0257 13.5 13.5 11.0336 13.5 8Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), l5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), c5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M13.5 10.25V13.25C13.5 13.3881 13.3881 13.5 13.25 13.5H2.75C2.61193 13.5 2.5 13.3881 2.5 13.25L2.5 2.75C2.5 2.61193 2.61193 2.5 2.75 2.5H5.75H6.5V1H5.75H2.75C1.7835 1 1 1.7835 1 2.75V13.25C1 14.2165 1.7835 15 2.75 15H13.25C14.2165 15 15 14.2165 15 13.25V10.25V9.5H13.5V10.25ZM9 1H9.75H14.2495C14.6637 1 14.9995 1.33579 14.9995 1.75V6.25V7H13.4995V6.25V3.56066L8.53033 8.52978L8 9.06011L6.93934 7.99945L7.46967 7.46912L12.4388 2.5H9.75H9V1Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), u5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H5.875V4.75V4.125H7.125V4.75V5.875H8.25H8.875V7.125H8.25H7.125V8.25V8.875H5.875V8.25V7.125H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), d5h = t => Va("svg", {
        "aria-hidden": "true",
        color: "currentColor",
        height: 16,
        strokeLinejoin: "round",
        viewBox: "0 0 16 16",
        width: 16,
        ...t,
        children: Va("path", {
          clipRule: "evenodd",
          d: "M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0ZM4.125 5.875H4.75H8.25H8.875V7.125H8.25H4.75H4.125V5.875Z",
          fill: "currentColor",
          fillRule: "evenodd"
        })
      }), ESn = {
        CheckIcon: n5h,
        CopyIcon: i5h,
        DownloadIcon: r5h,
        ExternalLinkIcon: c5h,
        Loader2Icon: s5h,
        Maximize2Icon: o5h,
        RotateCcwIcon: a5h,
        XIcon: l5h,
        ZoomInIcon: u5h,
        ZoomOutIcon: d5h
      }, bfa = jjt(ESn), h5h = (t, e) => {
        if (t === e) return !0;
        if (!(t && e)) return t === e;
        let n = Object.keys(t),
          i = Object.keys(e);
        return n.length !== i.length ? !1 : n.every(r => t[r] === e[r]);
      }, yfa = ({
        icons: t,
        children: e
      }) => {
        let n = _B(t),
          i = _B(t ? {
            ...ESn,
            ...t
          } : ESn);
        h5h(n.current, t) || (n.current = t, i.current = t ? {
          ...ESn,
          ...t
        } : ESn);
        let r = i.current;
        return Va(bfa.Provider, {
          value: r,
          children: e
        });
      }, r2e = () => WW(bfa), Sfa = {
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
      }, g5r = jjt(Sfa), v5e = () => WW(g5r), v5r = ({
        onCopy: t,
        onError: e,
        timeout: n = 2e3,
        children: i,
        className: r,
        code: s,
        ...o
      }) => {
        let a = sI(),
          [l, c] = e$(!1),
          u = _B(0),
          {
            code: d
          } = _fa(),
          {
            isAnimating: h
          } = WW(KY),
          p = v5e(),
          f = s ?? d,
          g = async () => {
            var y;
            if (typeof window > "u" || !((y = navigator?.clipboard) != null && y.writeText)) {
              e?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              l || (await navigator.clipboard.writeText(f), c(!0), t?.(), u.current = window.setTimeout(() => c(!1), n));
            } catch (S) {
              e?.(S);
            }
          };
        kne(() => () => {
          window.clearTimeout(u.current);
        }, []);
        let _ = r2e(),
          b = l ? _.CheckIcon : _.CopyIcon;
        return zI(xWe, {
          children: [Va("button", {
            "aria-label": p.copyCode,
            className: a("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
            "data-streamdown": "code-block-copy-button",
            disabled: h,
            onClick: g,
            title: p.copyCode,
            type: "button",
            ...o,
            children: i ?? Va(b, {
              "aria-hidden": "true",
              size: 14
            })
          }), l && Va("output", {
            "aria-live": "polite",
            className: "sr-only",
            children: p.copied
          })]
        });
      }, _5r = (t, e, n) => {
        if (typeof t == "boolean") return n;
        let i = t[e];
        if (typeof i != "object") return n;
        let r = i.download;
        return typeof r != "object" ? n : r.filename || n;
      }, kfa = {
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
      }, p5h = ({
        onDownload: t,
        onError: e,
        language: n,
        children: i,
        className: r,
        code: s,
        ...o
      }) => {
        let a = sI(),
          {
            code: l
          } = _fa(),
          {
            isAnimating: c,
            controls: u
          } = WW(KY),
          d = v5e(),
          h = r2e(),
          p = s ?? l,
          f = n && n in kfa ? kfa[n] : "txt",
          g = `${_5r(u, "code", "file")}.${f}`,
          _ = "text/plain",
          b = () => {
            try {
              Hjt(g, p, _), t?.();
            } catch (y) {
              e?.(y);
            }
          };
        return Va("button", {
          "aria-label": d.downloadFile,
          className: a("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
          "data-streamdown": "code-block-download-button",
          disabled: c,
          onClick: b,
          title: d.downloadFile,
          type: "button",
          ...o,
          children: i ?? Va(h.DownloadIcon, {
            size: 14
          })
        });
      }, wfa = () => {
        let {
            Loader2Icon: t
          } = r2e(),
          e = sI();
        return zI("div", {
          className: e("w-full divide-y divide-border overflow-hidden rounded-xl border border-border"),
          children: [Va("div", {
            className: e("h-[46px] w-full bg-muted/80")
          }), Va("div", {
            className: e("flex w-full items-center justify-center p-4"),
            children: Va(t, {
              className: e("size-4 animate-spin")
            })
          })]
        });
      }, m5h = /\.[^/.]+$/