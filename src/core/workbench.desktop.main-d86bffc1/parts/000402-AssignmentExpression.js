jNl = ({
        node: e,
        className: t,
        src: n,
        alt: i,
        onLoad: r,
        onError: s,
        showControls: o = !0,
        showDownloadControl: a = !0,
        ...c
      }) => {
        let {
            DownloadIcon: l
          } = b_e(),
          u = i0(),
          h = uF(null),
          [p, g] = V5(!1),
          [f, v] = V5(!1),
          b = X0e(),
          y = c.width != null || c.height != null,
          w = (p || y) && !f && o && a,
          E = f && !y;
        cq(() => {
          let D = h.current;
          if (D != null && D.complete) {
            let L = D.naturalWidth > 0;
            g(L), v(!L);
          }
        }, []);
        let x = Vee(D => {
            g(!0), v(!1), r?.(D);
          }, [r]),
          A = Vee(D => {
            g(!1), v(!0), s?.(D);
          }, [s]),
          M = async () => {
            if (n) try {
              let D = await (await fetch(n)).blob(),
                L = new URL(n, window.location.origin).pathname.split("/").pop() || "",
                O = L.split(".").pop(),
                F = L.includes(".") && O !== void 0 && O.length <= 4,
                H = "";
              if (F) H = L;else {
                let B = D.type,
                  G = "png";
                B.includes("jpeg") || B.includes("jpg") ? G = "jpg" : B.includes("png") ? G = "png" : B.includes("svg") ? G = "svg" : B.includes("gif") ? G = "gif" : B.includes("webp") && (G = "webp"), H = `${(i || L || "image").replace(GNl, "")}.${G}`;
              }
              kbt(H, D, D.type);
            } catch {
              window.open(n, "_blank");
            }
          };
        return n ? N0("div", {
          className: u("group relative my-4 inline-block"),
          "data-streamdown": "image-wrapper",
          children: [Lo("img", {
            alt: i,
            className: u("max-w-full rounded-lg", E && "hidden", t),
            "data-streamdown": "image",
            onError: A,
            onLoad: x,
            ref: h,
            src: n,
            ...c
          }), E && Lo("span", {
            className: u("text-muted-foreground text-xs italic"),
            "data-streamdown": "image-fallback",
            children: b.imageNotAvailable
          }), o && Lo("div", {
            className: u("pointer-events-none absolute inset-0 hidden rounded-lg bg-black/10 group-hover:block"),
            "data-streamdown": "image-overlay"
          }), w && Lo("button", {
            className: u("absolute right-2 bottom-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-background", "opacity-0 group-hover:opacity-100"),
            onClick: M,
            title: b.downloadImage,
            type: "button",
            children: Lo(l, {
              size: 14
            })
          })]
        }) : null;
      }, vUt = 0, FPi = () => {
        vUt += 1, vUt === 1 && (document.body.style.overflow = "hidden");
      }, BPi = () => {
        vUt = Math.max(0, vUt - 1), vUt === 0 && (document.body.style.overflow = "");
      }, VNl = ({
        url: e,
        isOpen: t,
        onClose: n,
        onConfirm: i
      }) => {
        let {
            CheckIcon: r,
            CopyIcon: s,
            ExternalLinkIcon: o,
            XIcon: a
          } = b_e(),
          c = i0(),
          [l, u] = V5(!1),
          h = X0e(),
          p = Vee(async () => {
            try {
              await navigator.clipboard.writeText(e), u(!0), setTimeout(() => u(!1), 2e3);
            } catch {}
          }, [e]),
          g = Vee(() => {
            i(), n();
          }, [i, n]);
        if (cq(() => {
          if (t) {
            FPi();
            let v = b => {
              b.key === "Escape" && n();
            };
            return document.addEventListener("keydown", v), () => {
              document.removeEventListener("keydown", v), BPi();
            };
          }
        }, [t, n]), !t || typeof document > "u") return null;
        let f = Lo("div", {
          className: c("fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm"),
          "data-streamdown": "link-safety-modal",
          onClick: n,
          onKeyDown: v => {
            v.key === "Escape" && n();
          },
          role: "button",
          tabIndex: 0,
          children: N0("div", {
            className: c("relative mx-4 flex w-full max-w-md flex-col gap-4 rounded-xl border bg-background p-6 shadow-lg"),
            onClick: v => v.stopPropagation(),
            onKeyDown: v => v.stopPropagation(),
            role: "presentation",
            children: [Lo("button", {
              className: c("absolute top-4 right-4 rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
              onClick: n,
              title: h.close,
              type: "button",
              children: Lo(a, {
                size: 16
              })
            }), N0("div", {
              className: c("flex flex-col gap-2"),
              children: [N0("div", {
                className: c("flex items-center gap-2 font-semibold text-lg"),
                children: [Lo(o, {
                  size: 20
                }), Lo("span", {
                  children: h.openExternalLink
                })]
              }), Lo("p", {
                className: c("text-muted-foreground text-sm"),
                children: h.externalLinkWarning
              })]
            }), Lo("div", {
              className: c("break-all rounded-md bg-muted p-3 font-mono text-sm", e.length > 100 && "max-h-32 overflow-y-auto"),
              children: e
            }), N0("div", {
              className: c("flex gap-2"),
              children: [Lo("button", {
                className: c("flex flex-1 items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 font-medium text-sm transition-all hover:bg-muted"),
                onClick: p,
                type: "button",
                children: l ? N0(WDe, {
                  children: [Lo(r, {
                    size: 14
                  }), Lo("span", {
                    children: h.copied
                  })]
                }) : N0(WDe, {
                  children: [Lo(s, {
                    size: 14
                  }), Lo("span", {
                    children: h.copyLink
                  })]
                })
              }), N0("button", {
                className: c("flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm transition-all hover:bg-primary/90"),
                onClick: g,
                type: "button",
                children: [Lo(o, {
                  size: 14
                }), Lo("span", {
                  children: h.openLink
                })]
              })]
            })]
          })
        });
        return ETs(f, document.body);
      }, UPi = ybt(null), $Pi = () => j6(UPi), qNl = () => {
        var e;
        let t = $Pi();
        return (e = t?.code) != null ? e : null;
      }, HPi = () => {
        var e;
        let t = $Pi();
        return (e = t?.mermaid) != null ? e : null;
      }, zNl = e => {
        var t;
        let n = $Pi();
        return n != null && n.renderers && e && (t = n.renderers.find(i => Array.isArray(i.language) ? i.language.includes(e) : i.language === e)) != null ? t : null;
      }, KNl = e => {
        if (typeof DOMParser > "u" || typeof XMLSerializer > "u") return e;
        let t = kxi(new DOMParser(), e, "text/html").querySelector("svg");
        return t ? new XMLSerializer().serializeToString(t) : e;
      }, YNl = (e, t) => {
        var n;
        let i = (n = void 0) != null ? n : 5;
        return new Promise((r, s) => {
          let o = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(e))),
            a = new Image();
          a.crossOrigin = "anonymous", a.onload = () => {
            let c = document.createElement("canvas"),
              l = a.width * i,
              u = a.height * i;
            c.width = l, c.height = u;
            let h = c.getContext("2d");
            if (!h) {
              s(new Error("Failed to create 2D canvas context for PNG export"));
              return;
            }
            h.drawImage(a, 0, 0, l, u), c.toBlob(p => {
              if (!p) {
                s(new Error("Failed to create PNG blob"));
                return;
              }
              r(p);
            }, "image/png");
          }, a.onerror = () => s(new Error("Failed to load SVG image")), a.src = o;
        });
      }, qTs = ({
        chart: e,
        children: t,
        className: n,
        onDownload: i,
        config: r,
        onError: s
      }) => {
        let o = i0(),
          [a, c] = V5(!1),
          l = uF(null),
          {
            isAnimating: u,
            controls: h
          } = j6(O$),
          p = b_e(),
          g = HPi(),
          f = X0e(),
          v = OPi(h, "mermaid", "diagram"),
          b = async y => {
            try {
              if (y === "mmd") {
                let D = `${v}.mmd`;
                kbt(D, e, "text/plain"), c(!1), i?.(y);
                return;
              }
              if (!g) {
                s?.(new Error("Mermaid plugin not available"));
                return;
              }
              let w = g.getMermaid(r),
                E = e.split("").reduce((D, L) => (D << 5) - D + L.charCodeAt(0) | 0, 0),
                x = `mermaid-${Math.abs(E)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                {
                  svg: A
                } = await w.render(x, e);
              if (!A) {
                s?.(new Error("SVG not found. Please wait for the diagram to render."));
                return;
              }
              let M = KNl(A);
              if (y === "svg") {
                let D = `${v}.svg`;
                kbt(D, M, "image/svg+xml"), c(!1), i?.(y);
                return;
              }
              if (y === "png") {
                let D = await YNl(M);
                kbt(`${v}.png`, D, "image/png"), i?.(y), c(!1);
                return;
              }
            } catch (w) {
              s?.(w);
            }
          };
        return cq(() => {
          let y = w => {
            let E = w.composedPath();
            l.current && !E.includes(l.current) && c(!1);
          };
          return document.addEventListener("mousedown", y), () => {
            document.removeEventListener("mousedown", y);
          };
        }, []), N0("div", {
          className: o("relative"),
          ref: l,
          children: [Lo("button", {
            "aria-label": f.downloadDiagram,
            className: o("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", n),
            disabled: u,
            onClick: () => c(!a),
            title: f.downloadDiagram,
            type: "button",
            children: t ?? Lo(p.DownloadIcon, {
              "aria-hidden": "true",
              size: 14
            })
          }), a ? N0("div", {
            className: o("absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Lo("button", {
              "aria-label": f.downloadDiagramAsSvg,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("svg"),
              title: f.downloadDiagramAsSvg,
              type: "button",
              children: f.mermaidFormatSvg
            }), Lo("button", {
              "aria-label": f.downloadDiagramAsPng,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("png"),
              title: f.downloadDiagramAsPng,
              type: "button",
              children: f.mermaidFormatPng
            }), Lo("button", {
              "aria-label": f.downloadDiagramAsMmd,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("mmd"),
              title: f.downloadDiagramAsMmd,
              type: "button",
              children: f.mermaidFormatMmd
            })]
          }) : null]
        });
      }, XNl = ({
        chart: e,
        config: t,
        onFullscreen: n,
        onExit: i,
        className: r,
        ...s
      }) => {
        let {
            Maximize2Icon: o,
            XIcon: a
          } = b_e(),
          c = i0(),
          [l, u] = V5(!1),
          {
            isAnimating: h,
            controls: p
          } = j6(O$),
          g = X0e(),
          f = (() => {
            if (typeof p == "boolean") return p;
            let w = p.mermaid;
            return w === !1 ? !1 : w === !0 || w === void 0 ? !0 : w.panZoom !== !1;
          })(),
          v = (() => {
            if (typeof p == "boolean") return p;
            let w = p.mermaid;
            return w === !1 ? !1 : w === !0 || w === void 0 ? !0 : w.download !== !1;
          })(),
          b = (() => {
            if (typeof p == "boolean") return p;
            let w = p.mermaid;
            return w === !1 ? !1 : w === !0 || w === void 0 ? !0 : w.copy !== !1;
          })(),
          y = () => {
            u(!l);
          };
        return cq(() => {
          if (l) {
            FPi();
            let w = E => {
              E.key === "Escape" && u(!1);
            };
            return document.addEventListener("keydown", w), () => {
              document.removeEventListener("keydown", w), BPi();
            };
          }
        }, [l]), cq(() => {
          l ? n?.() : i && i();
        }, [l, n, i]), N0(WDe, {
          children: [Lo("button", {
            className: c("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
            disabled: h,
            onClick: y,
            title: g.viewFullscreen,
            type: "button",
            ...s,
            "aria-label": g.viewFullscreen,
            children: Lo(o, {
              "aria-hidden": "true",
              size: 14
            })
          }), l ? ETs(N0("div", {
            "aria-label": g.viewFullscreen,
            "aria-modal": "true",
            className: c("fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"),
            "data-streamdown": "mermaid-fullscreen",
            onClick: y,
            onKeyDown: w => {
              w.key === "Escape" && y();
            },
            role: "dialog",
            children: [N0("div", {
              className: c("absolute top-4 right-4 z-10 flex items-center gap-1"),
              onClick: w => w.stopPropagation(),
              onKeyDown: w => w.stopPropagation(),
              role: "presentation",
              children: [v ? Lo(qTs, {
                chart: e,
                config: t
              }) : null, b ? Lo(NPi, {
                code: e
              }) : null, Lo("button", {
                "aria-label": g.exitFullscreen,
                className: c("rounded-md p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                onClick: y,
                title: g.exitFullscreen,
                type: "button",
                children: Lo(a, {
                  "aria-hidden": "true",
                  size: 20
                })
              })]
            }), Lo("div", {
              className: c("flex size-full items-center justify-center p-4"),
              onClick: w => w.stopPropagation(),
              onKeyDown: w => w.stopPropagation(),
              role: "presentation",
              children: Lo(UEs, {
                chart: e,
                className: c("size-full [&_svg]:h-auto [&_svg]:w-auto"),
                config: t,
                fullscreen: !0,
                showControls: f
              })
            })]
          }), document.body) : null]
        });
      }, zTs = e => {
        let t = [],
          n = [],
          i = e.querySelectorAll("thead th");
        for (let s of i) t.push(ITs(s).trim());
        let r = e.querySelectorAll("tbody tr");
        for (let s of r) {
          let o = [],
            a = s.querySelectorAll("td");
          for (let c of a) o.push(ITs(c).trim());
          n.push(o);
        }
        return {
          headers: t,
          rows: n
        };
      }, KTs = e => {
        var t;
        if (typeof e != "object") return ",";
        let n = e.table;
        return typeof n != "object" ? "," : (t = n.csvSeparator) != null ? t : ",";
      }, YTs = (e, t = ",") => {
        let n;
        t === "auto" ? Intl.NumberFormat().format(1.1).includes(",") ? n = ";" : n = "," : n = t;
        let {
            headers: i,
            rows: r
          } = e,
          s = l => {
            let u = !1;
            for (let h of l) if (h === n || h === '"' || h === `
` || h === "\r") {
              u = !0;
              break;
            }
            return u ? `"${l.replace(/"/g, '""')}"` : l;
          },
          o = i.length > 0 ? r.length + 1 : r.length,
          a = new Array(o),
          c = 0;
        i.length > 0 && (a[c] = i.map(s).join(n), c += 1);
        for (let l of r) a[c] = l.map(s).join(n), c += 1;
        return a.join(`
`);
      }, ZNl = e => {
        let {
            headers: t,
            rows: n
          } = e,
          i = a => {
            let c = !1;
            for (let u of a) if (u === "	" || u === `
` || u === "\r") {
              c = !0;
              break;
            }
            if (!c) return a;
            let l = [];
            for (let u of a) u === "	" ? l.push("\\t") : u === `
` ? l.push("\\n") : u === "\r" ? l.push("\\r") : l.push(u);
            return l.join("");
          },
          r = t.length > 0 ? n.length + 1 : n.length,
          s = new Array(r),
          o = 0;
        t.length > 0 && (s[o] = t.map(i).join("	"), o += 1);
        for (let a of n) s[o] = a.map(i).join("	"), o += 1;
        return s.join(`
`);
      }, WPi = e => {
        let t = !1;
        for (let i of e) if (i === "\\" || i === "|" || i === `
`) {
          t = !0;
          break;
        }
        if (!t) return e;
        let n = [];
        for (let i of e) i === "\\" ? n.push("\\\\") : i === "|" ? n.push("\\|") : i === `
` ? n.push("<br>") : n.push(i);
        return n.join("");
      }, XTs = e => {
        let {
          headers: t,
          rows: n
        } = e;
        if (t.length === 0) return "";
        let i = new Array(n.length + 2),
          r = 0,
          s = t.map(a => WPi(a));
        i[r] = `| ${s.join(" | ")} |`, r += 1;
        let o = new Array(t.length);
        for (let a = 0; a < t.length; a += 1) o[a] = "---";
        i[r] = `| ${o.join(" | ")} |`, r += 1;
        for (let a of n) if (a.length < t.length) {
          let c = new Array(t.length);
          for (let l = 0; l < t.length; l += 1) c[l] = l < a.length ? WPi(a[l]) : "";
          i[r] = `| ${c.join(" | ")} |`, r += 1;
        } else {
          let c = a.map(l => WPi(l));
          i[r] = `| ${c.join(" | ")} |`, r += 1;
        }
        return i.join(`
`);
      }, ZTs = ({
        children: e,
        className: t,
        onCopy: n,
        onError: i,
        timeout: r = 2e3
      }) => {
        let s = i0(),
          [o, a] = V5(!1),
          [c, l] = V5(!1),
          u = uF(null),
          h = uF(0),
          {
            isAnimating: p,
            controls: g
          } = j6(O$),
          f = X0e(),
          v = KTs(g),
          b = async E => {
            var x, A;
            if (typeof window > "u" || !((x = navigator?.clipboard) != null && x.write)) {
              i?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              let M = (A = u.current) == null ? void 0 : A.closest('[data-streamdown="table-wrapper"]'),
                D = M?.querySelector("table");
              if (!D) {
                i?.(new Error("Table not found"));
                return;
              }
              let L = zTs(D),
                O = "";
              E === "csv" ? O = YTs(L, v) : E === "tsv" ? O = ZNl(L) : O = XTs(L);
              let F = new ClipboardItem({
                "text/plain": new Blob([O], {
                  type: "text/plain"
                }),
                "text/html": new Blob([D.outerHTML], {
                  type: "text/html"
                })
              });
              await navigator.clipboard.write([F]), l(!0), a(!1), n?.(E), h.current = window.setTimeout(() => l(!1), r);
            } catch (M) {
              i?.(M);
            }
          };
        cq(() => {
          let E = x => {
            let A = x.composedPath();
            u.current && !A.includes(u.current) && a(!1);
          };
          return document.addEventListener("mousedown", E), () => {
            document.removeEventListener("mousedown", E), window.clearTimeout(h.current);
          };
        }, []);
        let y = b_e(),
          w = c ? y.CheckIcon : y.CopyIcon;
        return N0("div", {
          className: s("relative"),
          ref: u,
          children: [Lo("button", {
            className: s("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", t),
            disabled: p,
            onClick: () => a(!o),
            title: f.copyTable,
            type: "button",
            children: e ?? Lo(w, {
              height: 14,
              width: 14
            })
          }), o ? N0("div", {
            className: s("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Lo("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("md"),
              title: f.copyTableAsMarkdown,
              type: "button",
              children: f.tableFormatMarkdown
            }), Lo("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("csv"),
              title: f.copyTableAsCsv,
              type: "button",
              children: f.tableFormatCsv
            }), Lo("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => b("tsv"),
              title: f.copyTableAsTsv,
              type: "button",
              children: f.tableFormatTsv
            })]
          }) : null]
        });
      }, QTs = ({
        children: e,
        className: t,
        onDownload: n,
        onError: i
      }) => {
        let r = i0(),
          [s, o] = V5(!1),
          a = uF(null),
          {
            isAnimating: c,
            controls: l
          } = j6(O$),
          u = X0e(),
          h = b_e(),
          p = KTs(l),
          g = f => {
            var v;
            try {
              let b = (v = a.current) == null ? void 0 : v.closest('[data-streamdown="table-wrapper"]'),
                y = b?.querySelector("table");
              if (!y) {
                i?.(new Error("Table not found"));
                return;
              }
              let w = zTs(y),
                E = f === "csv" ? YTs(w, p) : XTs(w),
                x = f === "csv" ? "csv" : "md",
                A = `${OPi(l, "table", "table")}.${x}`;
              kbt(A, E, f === "csv" ? "text/csv" : "text/markdown"), o(!1), n?.(f);
            } catch (b) {
              i?.(b);
            }
          };
        return cq(() => {
          let f = v => {
            let b = v.composedPath();
            a.current && !b.includes(a.current) && o(!1);
          };
          return document.addEventListener("mousedown", f), () => {
            document.removeEventListener("mousedown", f);
          };
        }, []), N0("div", {
          className: r("relative"),
          ref: a,
          children: [Lo("button", {
            className: r("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", t),
            disabled: c,
            onClick: () => o(!s),
            title: u.downloadTable,
            type: "button",
            children: e ?? Lo(h.DownloadIcon, {
              size: 14
            })
          }), s ? N0("div", {
            className: r("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Lo("button", {
              className: r("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => g("csv"),
              title: u.downloadTableAsCsv,
              type: "button",
              children: u.tableFormatCsv
            }), Lo("button", {
              className: r("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => g("markdown"),
              title: u.downloadTableAsMarkdown,
              type: "button",
              children: u.tableFormatMarkdown
            })]
          }) : null]
        });
      }, QNl = ({
        children: e,
        className: t,
        showCopy: n = !0,
        showDownload: i = !0
      }) => {
        let {
            Maximize2Icon: r,
            XIcon: s
          } = b_e(),
          o = i0(),
          [a, c] = V5(!1),
          {
            isAnimating: l
          } = j6(O$),
          u = X0e(),
          h = () => {
            c(!0);
          },
          p = () => {
            c(!1);
          };
        return cq(() => {
          if (a) {
            FPi();
            let g = f => {
              f.key === "Escape" && c(!1);
            };
            return document.addEventListener("keydown", g), () => {
              document.removeEventListener("keydown", g), BPi();
            };
          }
        }, [a]), N0(WDe, {
          children: [Lo("button", {
            className: o("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", t),
            disabled: l,
            onClick: h,
            title: u.viewFullscreen,
            type: "button",
            children: Lo(r, {
              size: 14
            })
          }), a ? ETs(Lo("div", {
            "aria-label": u.viewFullscreen,
            "aria-modal": "true",
            className: o("fixed inset-0 z-50 flex flex-col bg-background"),
            "data-streamdown": "table-fullscreen",
            onClick: p,
            onKeyDown: g => {
              g.key === "Escape" && p();
            },
            role: "dialog",
            children: N0("div", {
              className: o("flex h-full flex-col"),
              "data-streamdown": "table-wrapper",
              onClick: g => g.stopPropagation(),
              onKeyDown: g => g.stopPropagation(),
              role: "presentation",
              children: [N0("div", {
                className: o("flex items-center justify-end gap-1 p-4"),
                children: [n ? Lo(ZTs, {}) : null, i ? Lo(QTs, {}) : null, Lo("button", {
                  className: o("rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                  onClick: p,
                  title: u.exitFullscreen,
                  type: "button",
                  children: Lo(s, {
                    size: 20
                  })
                })]
              }), Lo("div", {
                className: o("flex-1 overflow-auto p-4 pt-0 [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10"),
                children: Lo("table", {
                  className: o("w-full border-collapse border border-border"),
                  "data-streamdown": "table",
                  children: e
                })
              })]
            })
          }), document.body) : null]
        });
      }, JNl = ({
        children: e,
        className: t,
        maxHeight: n,
        showControls: i,
        showCopy: r = !0,
        showDownload: s = !0,
        showFullscreen: o = !0,
        ...a
      }) => {
        let c = i0(),
          {
            isAnimating: l
          } = j6(O$),
          u = OTs(n),
          h = FTs(l, !!u, e),
          p = i && r,
          g = i && s,
          f = i && o,
          v = p || g || f;
        return N0("div", {
          className: c("my-4 flex flex-col gap-2 rounded-lg border border-border bg-sidebar p-2"),
          "data-streamdown": "table-wrapper",
          children: [v ? N0("div", {
            className: c("flex items-center justify-end gap-1"),
            children: [p ? Lo(ZTs, {}) : null, g ? Lo(QTs, {}) : null, f ? Lo(QNl, {
              showCopy: p,
              showDownload: g,
              children: e
            }) : null]
          }) : null, Lo("div", {
            className: c("border-collapse overflow-x-auto overflow-y-auto rounded-md border border-border bg-background"),
            ref: h,
            style: u ? {
              maxHeight: u
            } : void 0,
            children: Lo("table", {
              className: c("w-full divide-y divide-border", t),
              "data-streamdown": "table",
              ...a,
              children: e
            })
          })]
        });
      }, e2l = /startLine=(\d+)/, t2l = /\bnoLineNumbers\b/, n2l = YLl(() => Promise.resolve().then(() => (S0f(), KLl)).then(e => ({
        default: e.Mermaid
      }))), i2l = /language-([^\s]+)/, r2l = "node", zTn = (e, t) => typeof e == "boolean" ? e : e[t] !== !1, GPi = (e, t) => {
        if (typeof e == "boolean") return e;
        let n = e.table;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[t] !== !1;
      }, JTs = (e, t) => {
        if (typeof e == "boolean") return e;
        let n = e.code;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[t] !== !1;
      }, KTn = (e, t) => {
        if (typeof e == "boolean") return e;
        let n = e.mermaid;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[t] !== !1;
      }, s2l = (e, t) => {
        if (typeof e == "boolean") return e;
        let n = e.image;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[t] !== !1;
      }, jPi = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("ol", {
          className: r("list-inside list-decimal whitespace-normal [li_&]:pl-6", t),
          "data-streamdown": "ordered-list",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), jPi.displayName = "MarkdownOl", eEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("li", {
          className: r("py-1 [&>p]:inline", t),
          "data-streamdown": "list-item",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), eEs.displayName = "MarkdownLi", tEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("ul", {
          className: r("list-inside list-disc whitespace-normal [li_&]:pl-6", t),
          "data-streamdown": "unordered-list",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), tEs.displayName = "MarkdownUl", nEs = LD(({
        className: e,
        node: t,
        ...n
      }) => {
        let i = i0();
        return Lo("hr", {
          className: i("my-6 border-border", e),
          "data-streamdown": "horizontal-rule",
          ...n
        });
      }, (e, t) => E2(e, t)), nEs.displayName = "MarkdownHr", iEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("span", {
          className: r("font-semibold", t),
          "data-streamdown": "strong",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), iEs.displayName = "MarkdownStrong", o2l = ({
        children: e,
        className: t,
        href: n,
        node: i,
        ...r
      }) => {
        let s = i0(),
          {
            linkSafety: o
          } = j6(O$),
          [a, c] = V5(!1),
          l = n === "streamdown:incomplete-link",
          u = Vee(async f => {
            if (!(!(o != null && o.enabled && n) || l)) {
              if (f.preventDefault(), o.onLinkCheck && (await o.onLinkCheck(n))) {
                window.open(n, "_blank", "noreferrer");
                return;
              }
              c(!0);
            }
          }, [o, n, l]),
          h = Vee(() => {
            n && window.open(n, "_blank", "noreferrer");
          }, [n]),
          p = Vee(() => {
            c(!1);
          }, []),
          g = {
            url: n ?? "",
            isOpen: a,
            onClose: p,
            onConfirm: h
          };
        return o != null && o.enabled && n ? N0(WDe, {
          children: [Lo("button", {
            className: s("wrap-anywhere appearance-none text-left font-medium text-primary underline", t),
            "data-incomplete": l,
            "data-streamdown": "link",
            onClick: u,
            type: "button",
            children: e
          }), o.renderModal ? o.renderModal(g) : Lo(VNl, {
            ...g
          })]
        }) : Lo("a", {
          className: s("wrap-anywhere font-medium text-primary underline", t),
          "data-incomplete": l,
          "data-streamdown": "link",
          href: n,
          rel: "noreferrer",
          target: "_blank",
          ...r,
          children: e
        });
      }, rEs = LD(o2l, (e, t) => E2(e, t)), rEs.displayName = "MarkdownA", sEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h1", {
          className: r("mt-6 mb-2 font-semibold text-3xl", t),
          "data-streamdown": "heading-1",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), sEs.displayName = "MarkdownH1", oEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h2", {
          className: r("mt-6 mb-2 font-semibold text-2xl", t),
          "data-streamdown": "heading-2",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), oEs.displayName = "MarkdownH2", aEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h3", {
          className: r("mt-6 mb-2 font-semibold text-xl", t),
          "data-streamdown": "heading-3",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), aEs.displayName = "MarkdownH3", cEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h4", {
          className: r("mt-6 mb-2 font-semibold text-lg", t),
          "data-streamdown": "heading-4",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), cEs.displayName = "MarkdownH4", lEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h5", {
          className: r("mt-6 mb-2 font-semibold text-base", t),
          "data-streamdown": "heading-5",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), lEs.displayName = "MarkdownH5", uEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("h6", {
          className: r("mt-6 mb-2 font-semibold text-sm", t),
          "data-streamdown": "heading-6",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), uEs.displayName = "MarkdownH6"