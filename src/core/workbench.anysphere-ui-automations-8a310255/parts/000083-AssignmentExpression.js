M0r = i(({
        node: r,
        className: e,
        src: a,
        alt: s,
        onLoad: l,
        onError: u,
        showControls: p = !0,
        showDownloadControl: m = !0,
        ...b
      }) => {
        let {
            DownloadIcon: g
          } = Z4(),
          _ = ol(),
          k = qm(null),
          [x, C] = dh(!1),
          [E, A] = dh(!1),
          $ = $C(),
          I = b.width != null || b.height != null,
          R = (x || I) && !E && p && m,
          M = E && !I;
        f0(() => {
          let z = k.current;
          if (z != null && z.complete) {
            let B = z.naturalWidth > 0;
            C(B), A(!B);
          }
        }, []);
        let P = cw(z => {
            C(!0), A(!1), l?.(z);
          }, [l]),
          j = cw(z => {
            C(!1), A(!0), u?.(z);
          }, [u]),
          L = i(async () => {
            if (a) try {
              let z = await (await fetch(a)).blob(),
                B = new URL(a, window.location.origin).pathname.split("/").pop() || "",
                F = B.split(".").pop(),
                q = B.includes(".") && F !== void 0 && F.length <= 4,
                H = "";
              if (q) H = B;else {
                let Z = z.type,
                  V = "png";
                Z.includes("jpeg") || Z.includes("jpg") ? V = "jpg" : Z.includes("png") ? V = "png" : Z.includes("svg") ? V = "svg" : Z.includes("gif") ? V = "gif" : Z.includes("webp") && (V = "webp"), H = `${(s || B || "image").replace(R0r, "")}.${V}`;
              }
              HB(H, z, z.type);
            } catch {
              window.open(a, "_blank");
            }
          }, "T");
        return a ? bl("div", {
          className: _("group relative my-4 inline-block"),
          "data-streamdown": "image-wrapper",
          children: [Tn("img", {
            alt: s,
            className: _("max-w-full rounded-lg", M && "hidden", e),
            "data-streamdown": "image",
            onError: j,
            onLoad: P,
            ref: k,
            src: a,
            ...b
          }), M && Tn("span", {
            className: _("text-muted-foreground text-xs italic"),
            "data-streamdown": "image-fallback",
            children: $.imageNotAvailable
          }), p && Tn("div", {
            className: _("pointer-events-none absolute inset-0 hidden rounded-lg bg-black/10 group-hover:block"),
            "data-streamdown": "image-overlay"
          }), R && Tn("button", {
            className: _("absolute right-2 bottom-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-background", "opacity-0 group-hover:opacity-100"),
            onClick: L,
            title: $.downloadImage,
            type: "button",
            children: Tn(g, {
              size: 14
            })
          })]
        }) : null;
      }, "So"), zJ = 0, sMe = i(() => {
        zJ += 1, zJ === 1 && (document.body.style.overflow = "hidden");
      }, "be"), cMe = i(() => {
        zJ = Math.max(0, zJ - 1), zJ === 0 && (document.body.style.overflow = "");
      }, "he"), P0r = i(({
        url: r,
        isOpen: e,
        onClose: a,
        onConfirm: s
      }) => {
        let {
            CheckIcon: l,
            CopyIcon: u,
            ExternalLinkIcon: p,
            XIcon: m
          } = Z4(),
          b = ol(),
          [g, _] = dh(!1),
          k = $C(),
          x = cw(async () => {
            try {
              await navigator.clipboard.writeText(r), _(!0), setTimeout(() => _(!1), 2e3);
            } catch {}
          }, [r]),
          C = cw(() => {
            s(), a();
          }, [s, a]);
        if (f0(() => {
          if (e) {
            sMe();
            let A = i($ => {
              $.key === "Escape" && a();
            }, "b");
            return document.addEventListener("keydown", A), () => {
              document.removeEventListener("keydown", A), cMe();
            };
          }
        }, [e, a]), !e || typeof document > "u") return null;
        let E = Tn("div", {
          className: b("fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm"),
          "data-streamdown": "link-safety-modal",
          onClick: a,
          onKeyDown: i(A => {
            A.key === "Escape" && a();
          }, "onKeyDown"),
          role: "button",
          tabIndex: 0,
          children: bl("div", {
            className: b("relative mx-4 flex w-full max-w-md flex-col gap-4 rounded-xl border bg-background p-6 shadow-lg"),
            onClick: i(A => A.stopPropagation(), "onClick"),
            onKeyDown: i(A => A.stopPropagation(), "onKeyDown"),
            role: "presentation",
            children: [Tn("button", {
              className: b("absolute top-4 right-4 rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
              onClick: a,
              title: k.close,
              type: "button",
              children: Tn(m, {
                size: 16
              })
            }), bl("div", {
              className: b("flex flex-col gap-2"),
              children: [bl("div", {
                className: b("flex items-center gap-2 font-semibold text-lg"),
                children: [Tn(p, {
                  size: 20
                }), Tn("span", {
                  children: k.openExternalLink
                })]
              }), Tn("p", {
                className: b("text-muted-foreground text-sm"),
                children: k.externalLinkWarning
              })]
            }), Tn("div", {
              className: b("break-all rounded-md bg-muted p-3 font-mono text-sm", r.length > 100 && "max-h-32 overflow-y-auto"),
              children: r
            }), bl("div", {
              className: b("flex gap-2"),
              children: [Tn("button", {
                className: b("flex flex-1 items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 font-medium text-sm transition-all hover:bg-muted"),
                onClick: x,
                type: "button",
                children: g ? bl(mS, {
                  children: [Tn(l, {
                    size: 14
                  }), Tn("span", {
                    children: k.copied
                  })]
                }) : bl(mS, {
                  children: [Tn(u, {
                    size: 14
                  }), Tn("span", {
                    children: k.copyLink
                  })]
                })
              }), bl("button", {
                className: b("flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm transition-all hover:bg-primary/90"),
                onClick: C,
                type: "button",
                children: [Tn(p, {
                  size: 14
                }), Tn("span", {
                  children: k.openLink
                })]
              })]
            })]
          })
        });
        return I8t(E, document.body);
      }, "Lo"), lMe = Ez(null), uMe = i(() => Gh(lMe), "St"), j0r = i(() => {
        var r;
        let e = uMe();
        return (r = e?.code) != null ? r : null;
      }, "El"), dMe = i(() => {
        var r;
        let e = uMe();
        return (r = e?.mermaid) != null ? r : null;
      }, "ye"), L0r = i(r => {
        var e;
        let a = uMe();
        return a != null && a.renderers && r && (e = a.renderers.find(s => Array.isArray(s.language) ? s.language.includes(r) : s.language === r)) != null ? e : null;
      }, "Do"), D0r = i(r => {
        if (typeof DOMParser > "u" || typeof XMLSerializer > "u") return r;
        let e = IJn(new DOMParser(), r, "text/html").querySelector("svg");
        return e ? new XMLSerializer().serializeToString(e) : r;
      }, "Ao"), F0r = i((r, e) => {
        var a;
        let s = (a = void 0) != null ? a : 5;
        return new Promise((l, u) => {
          let p = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r))),
            m = new Image();
          m.crossOrigin = "anonymous", m.onload = () => {
            let b = document.createElement("canvas"),
              g = m.width * s,
              _ = m.height * s;
            b.width = g, b.height = _;
            let k = b.getContext("2d");
            if (!k) {
              u(new Error("Failed to create 2D canvas context for PNG export"));
              return;
            }
            k.drawImage(m, 0, 0, g, _), b.toBlob(x => {
              if (!x) {
                u(new Error("Failed to create PNG blob"));
                return;
              }
              l(x);
            }, "image/png");
          }, m.onerror = () => u(new Error("Failed to load SVG image")), m.src = p;
        });
      }, "Ho"), rLt = i(({
        chart: r,
        children: e,
        className: a,
        onDownload: s,
        config: l,
        onError: u
      }) => {
        let p = ol(),
          [m, b] = dh(!1),
          g = qm(null),
          {
            isAnimating: _,
            controls: k
          } = Gh(Nb),
          x = Z4(),
          C = dMe(),
          E = $C(),
          A = oMe(k, "mermaid", "diagram"),
          $ = i(async I => {
            try {
              if (I === "mmd") {
                let z = `${A}.mmd`;
                HB(z, r, "text/plain"), b(!1), s?.(I);
                return;
              }
              if (!C) {
                u?.(new Error("Mermaid plugin not available"));
                return;
              }
              let R = C.getMermaid(l),
                M = r.split("").reduce((z, B) => (z << 5) - z + B.charCodeAt(0) | 0, 0),
                P = `mermaid-${Math.abs(M)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                {
                  svg: j
                } = await R.render(P, r);
              if (!j) {
                u?.(new Error("SVG not found. Please wait for the diagram to render."));
                return;
              }
              let L = D0r(j);
              if (I === "svg") {
                let z = `${A}.svg`;
                HB(z, L, "image/svg+xml"), b(!1), s?.(I);
                return;
              }
              if (I === "png") {
                let z = await F0r(L);
                HB(`${A}.png`, z, "image/png"), s?.(I), b(!1);
                return;
              }
            } catch (R) {
              u?.(R);
            }
          }, "w");
        return f0(() => {
          let I = i(R => {
            let M = R.composedPath();
            g.current && !M.includes(g.current) && b(!1);
          }, "y");
          return document.addEventListener("mousedown", I), () => {
            document.removeEventListener("mousedown", I);
          };
        }, []), bl("div", {
          className: p("relative"),
          ref: g,
          children: [Tn("button", {
            "aria-label": E.downloadDiagram,
            className: p("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", a),
            disabled: _,
            onClick: i(() => b(!m), "onClick"),
            title: E.downloadDiagram,
            type: "button",
            children: e ?? Tn(x.DownloadIcon, {
              "aria-hidden": "true",
              size: 14
            })
          }), m ? bl("div", {
            className: p("absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Tn("button", {
              "aria-label": E.downloadDiagramAsSvg,
              className: p("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("svg"), "onClick"),
              title: E.downloadDiagramAsSvg,
              type: "button",
              children: E.mermaidFormatSvg
            }), Tn("button", {
              "aria-label": E.downloadDiagramAsPng,
              className: p("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("png"), "onClick"),
              title: E.downloadDiagramAsPng,
              type: "button",
              children: E.mermaidFormatPng
            }), Tn("button", {
              "aria-label": E.downloadDiagramAsMmd,
              className: p("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("mmd"), "onClick"),
              title: E.downloadDiagramAsMmd,
              type: "button",
              children: E.mermaidFormatMmd
            })]
          }) : null]
        });
      }, "Je"), O0r = i(({
        chart: r,
        config: e,
        onFullscreen: a,
        onExit: s,
        className: l,
        ...u
      }) => {
        let {
            Maximize2Icon: p,
            XIcon: m
          } = Z4(),
          b = ol(),
          [g, _] = dh(!1),
          {
            isAnimating: k,
            controls: x
          } = Gh(Nb),
          C = $C(),
          E = (() => {
            if (typeof x == "boolean") return x;
            let R = x.mermaid;
            return R === !1 ? !1 : R === !0 || R === void 0 ? !0 : R.panZoom !== !1;
          })(),
          A = (() => {
            if (typeof x == "boolean") return x;
            let R = x.mermaid;
            return R === !1 ? !1 : R === !0 || R === void 0 ? !0 : R.download !== !1;
          })(),
          $ = (() => {
            if (typeof x == "boolean") return x;
            let R = x.mermaid;
            return R === !1 ? !1 : R === !0 || R === void 0 ? !0 : R.copy !== !1;
          })(),
          I = i(() => {
            _(!g);
          }, "y");
        return f0(() => {
          if (g) {
            sMe();
            let R = i(M => {
              M.key === "Escape" && _(!1);
            }, "h");
            return document.addEventListener("keydown", R), () => {
              document.removeEventListener("keydown", R), cMe();
            };
          }
        }, [g]), f0(() => {
          g ? a?.() : s && s();
        }, [g, a, s]), bl(mS, {
          children: [Tn("button", {
            className: b("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", l),
            disabled: k,
            onClick: I,
            title: C.viewFullscreen,
            type: "button",
            ...u,
            "aria-label": C.viewFullscreen,
            children: Tn(p, {
              "aria-hidden": "true",
              size: 14
            })
          }), g ? I8t(bl("div", {
            "aria-label": C.viewFullscreen,
            "aria-modal": "true",
            className: b("fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"),
            "data-streamdown": "mermaid-fullscreen",
            onClick: I,
            onKeyDown: i(R => {
              R.key === "Escape" && I();
            }, "onKeyDown"),
            role: "dialog",
            children: [bl("div", {
              className: b("absolute top-4 right-4 z-10 flex items-center gap-1"),
              onClick: i(R => R.stopPropagation(), "onClick"),
              onKeyDown: i(R => R.stopPropagation(), "onKeyDown"),
              role: "presentation",
              children: [A ? Tn(rLt, {
                chart: r,
                config: e
              }) : null, $ ? Tn(aMe, {
                code: r
              }) : null, Tn("button", {
                "aria-label": C.exitFullscreen,
                className: b("rounded-md p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                onClick: I,
                title: C.exitFullscreen,
                type: "button",
                children: Tn(m, {
                  "aria-hidden": "true",
                  size: 20
                })
              })]
            }), Tn("div", {
              className: b("flex size-full items-center justify-center p-4"),
              onClick: i(R => R.stopPropagation(), "onClick"),
              onKeyDown: i(R => R.stopPropagation(), "onKeyDown"),
              role: "presentation",
              children: Tn(YLt, {
                chart: r,
                className: b("size-full [&_svg]:h-auto [&_svg]:w-auto"),
                config: e,
                fullscreen: !0,
                showControls: E
              })
            })]
          }), document.body) : null]
        });
      }, "Fo"), i(QRe, "Et"), iLt = i(r => {
        let e = [],
          a = [],
          s = r.querySelectorAll("thead th");
        for (let u of s) e.push(QRe(u).trim());
        let l = r.querySelectorAll("tbody tr");
        for (let u of l) {
          let p = [],
            m = u.querySelectorAll("td");
          for (let b of m) p.push(QRe(b).trim());
          a.push(p);
        }
        return {
          headers: e,
          rows: a
        };
      }, "we"), aLt = i(r => {
        var e;
        if (typeof r != "object") return ",";
        let a = r.table;
        return typeof a != "object" ? "," : (e = a.csvSeparator) != null ? e : ",";
      }, "Re"), oLt = i((r, e = ",") => {
        let a;
        e === "auto" ? Intl.NumberFormat().format(1.1).includes(",") ? a = ";" : a = "," : a = e;
        let {
            headers: s,
            rows: l
          } = r,
          u = i(g => {
            let _ = !1;
            for (let k of g) if (k === a || k === '"' || k === `
` || k === "\r") {
              _ = !0;
              break;
            }
            return _ ? `"${g.replace(/"/g, '""')}"` : g;
          }, "s"),
          p = s.length > 0 ? l.length + 1 : l.length,
          m = new Array(p),
          b = 0;
        s.length > 0 && (m[b] = s.map(u).join(a), b += 1);
        for (let g of l) m[b] = g.map(u).join(a), b += 1;
        return m.join(`
`);
      }, "ce"), z0r = i(r => {
        let {
            headers: e,
            rows: a
          } = r,
          s = i(m => {
            let b = !1;
            for (let _ of m) if (_ === "	" || _ === `
` || _ === "\r") {
              b = !0;
              break;
            }
            if (!b) return m;
            let g = [];
            for (let _ of m) _ === "	" ? g.push("\\t") : _ === `
` ? g.push("\\n") : _ === "\r" ? g.push("\\r") : g.push(_);
            return g.join("");
          }, "n"),
          l = e.length > 0 ? a.length + 1 : a.length,
          u = new Array(l),
          p = 0;
        e.length > 0 && (u[p] = e.map(s).join("	"), p += 1);
        for (let m of a) u[p] = m.map(s).join("	"), p += 1;
        return u.join(`
`);
      }, "Lt"), pMe = i(r => {
        let e = !1;
        for (let s of r) if (s === "\\" || s === "|" || s === `
`) {
          e = !0;
          break;
        }
        if (!e) return r;
        let a = [];
        for (let s of r) s === "\\" ? a.push("\\\\") : s === "|" ? a.push("\\|") : s === `
` ? a.push("<br>") : a.push(s);
        return a.join("");
      }, "Ue"), sLt = i(r => {
        let {
          headers: e,
          rows: a
        } = r;
        if (e.length === 0) return "";
        let s = new Array(a.length + 2),
          l = 0,
          u = e.map(m => pMe(m));
        s[l] = `| ${u.join(" | ")} |`, l += 1;
        let p = new Array(e.length);
        for (let m = 0; m < e.length; m += 1) p[m] = "---";
        s[l] = `| ${p.join(" | ")} |`, l += 1;
        for (let m of a) if (m.length < e.length) {
          let b = new Array(e.length);
          for (let g = 0; g < e.length; g += 1) b[g] = g < m.length ? pMe(m[g]) : "";
          s[l] = `| ${b.join(" | ")} |`, l += 1;
        } else {
          let b = m.map(g => pMe(g));
          s[l] = `| ${b.join(" | ")} |`, l += 1;
        }
        return s.join(`
`);
      }, "Ce"), cLt = i(({
        children: r,
        className: e,
        onCopy: a,
        onError: s,
        timeout: l = 2e3
      }) => {
        let u = ol(),
          [p, m] = dh(!1),
          [b, g] = dh(!1),
          _ = qm(null),
          k = qm(0),
          {
            isAnimating: x,
            controls: C
          } = Gh(Nb),
          E = $C(),
          A = aLt(C),
          $ = i(async M => {
            var P, j;
            if (typeof window > "u" || !((P = navigator?.clipboard) != null && P.write)) {
              s?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              let L = (j = _.current) == null ? void 0 : j.closest('[data-streamdown="table-wrapper"]'),
                z = L?.querySelector("table");
              if (!z) {
                s?.(new Error("Table not found"));
                return;
              }
              let B = iLt(z),
                F = "";
              M === "csv" ? F = oLt(B, A) : M === "tsv" ? F = z0r(B) : F = sLt(B);
              let q = new ClipboardItem({
                "text/plain": new Blob([F], {
                  type: "text/plain"
                }),
                "text/html": new Blob([z.outerHTML], {
                  type: "text/html"
                })
              });
              await navigator.clipboard.write([q]), g(!0), m(!1), a?.(M), k.current = window.setTimeout(() => g(!1), l);
            } catch (L) {
              s?.(L);
            }
          }, "w");
        f0(() => {
          let M = i(P => {
            let j = P.composedPath();
            _.current && !j.includes(_.current) && m(!1);
          }, "g");
          return document.addEventListener("mousedown", M), () => {
            document.removeEventListener("mousedown", M), window.clearTimeout(k.current);
          };
        }, []);
        let I = Z4(),
          R = b ? I.CheckIcon : I.CopyIcon;
        return bl("div", {
          className: u("relative"),
          ref: _,
          children: [Tn("button", {
            className: u("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: x,
            onClick: i(() => m(!p), "onClick"),
            title: E.copyTable,
            type: "button",
            children: r ?? Tn(R, {
              height: 14,
              width: 14
            })
          }), p ? bl("div", {
            className: u("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Tn("button", {
              className: u("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("md"), "onClick"),
              title: E.copyTableAsMarkdown,
              type: "button",
              children: E.tableFormatMarkdown
            }), Tn("button", {
              className: u("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("csv"), "onClick"),
              title: E.copyTableAsCsv,
              type: "button",
              children: E.tableFormatCsv
            }), Tn("button", {
              className: u("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => $("tsv"), "onClick"),
              title: E.copyTableAsTsv,
              type: "button",
              children: E.tableFormatTsv
            })]
          }) : null]
        });
      }, "Le"), lLt = i(({
        children: r,
        className: e,
        onDownload: a,
        onError: s
      }) => {
        let l = ol(),
          [u, p] = dh(!1),
          m = qm(null),
          {
            isAnimating: b,
            controls: g
          } = Gh(Nb),
          _ = $C(),
          k = Z4(),
          x = aLt(g),
          C = i(E => {
            var A;
            try {
              let $ = (A = m.current) == null ? void 0 : A.closest('[data-streamdown="table-wrapper"]'),
                I = $?.querySelector("table");
              if (!I) {
                s?.(new Error("Table not found"));
                return;
              }
              let R = iLt(I),
                M = E === "csv" ? oLt(R, x) : sLt(R),
                P = E === "csv" ? "csv" : "md",
                j = `${oMe(g, "table", "table")}.${P}`;
              HB(j, M, E === "csv" ? "text/csv" : "text/markdown"), p(!1), a?.(E);
            } catch ($) {
              s?.($);
            }
          }, "u");
        return f0(() => {
          let E = i(A => {
            let $ = A.composedPath();
            m.current && !$.includes(m.current) && p(!1);
          }, "f");
          return document.addEventListener("mousedown", E), () => {
            document.removeEventListener("mousedown", E);
          };
        }, []), bl("div", {
          className: l("relative"),
          ref: m,
          children: [Tn("button", {
            className: l("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: b,
            onClick: i(() => p(!u), "onClick"),
            title: _.downloadTable,
            type: "button",
            children: r ?? Tn(k.DownloadIcon, {
              size: 14
            })
          }), u ? bl("div", {
            className: l("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Tn("button", {
              className: l("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => C("csv"), "onClick"),
              title: _.downloadTableAsCsv,
              type: "button",
              children: _.tableFormatCsv
            }), Tn("button", {
              className: l("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: i(() => C("markdown"), "onClick"),
              title: _.downloadTableAsMarkdown,
              type: "button",
              children: _.tableFormatMarkdown
            })]
          }) : null]
        });
      }, "De"), B0r = i(({
        children: r,
        className: e,
        showCopy: a = !0,
        showDownload: s = !0
      }) => {
        let {
            Maximize2Icon: l,
            XIcon: u
          } = Z4(),
          p = ol(),
          [m, b] = dh(!1),
          {
            isAnimating: g
          } = Gh(Nb),
          _ = $C(),
          k = i(() => {
            b(!0);
          }, "p"),
          x = i(() => {
            b(!1);
          }, "m");
        return f0(() => {
          if (m) {
            sMe();
            let C = i(E => {
              E.key === "Escape" && b(!1);
            }, "u");
            return document.addEventListener("keydown", C), () => {
              document.removeEventListener("keydown", C), cMe();
            };
          }
        }, [m]), bl(mS, {
          children: [Tn("button", {
            className: p("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: g,
            onClick: k,
            title: _.viewFullscreen,
            type: "button",
            children: Tn(l, {
              size: 14
            })
          }), m ? I8t(Tn("div", {
            "aria-label": _.viewFullscreen,
            "aria-modal": "true",
            className: p("fixed inset-0 z-50 flex flex-col bg-background"),
            "data-streamdown": "table-fullscreen",
            onClick: x,
            onKeyDown: i(C => {
              C.key === "Escape" && x();
            }, "onKeyDown"),
            role: "dialog",
            children: bl("div", {
              className: p("flex h-full flex-col"),
              "data-streamdown": "table-wrapper",
              onClick: i(C => C.stopPropagation(), "onClick"),
              onKeyDown: i(C => C.stopPropagation(), "onKeyDown"),
              role: "presentation",
              children: [bl("div", {
                className: p("flex items-center justify-end gap-1 p-4"),
                children: [a ? Tn(cLt, {}) : null, s ? Tn(lLt, {}) : null, Tn("button", {
                  className: p("rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                  onClick: x,
                  title: _.exitFullscreen,
                  type: "button",
                  children: Tn(u, {
                    size: 20
                  })
                })]
              }), Tn("div", {
                className: p("flex-1 overflow-auto p-4 pt-0 [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10"),
                children: Tn("table", {
                  className: p("w-full border-collapse border border-border"),
                  "data-streamdown": "table",
                  children: r
                })
              })]
            })
          }), document.body) : null]
        });
      }, "Wo"), q0r = i(({
        children: r,
        className: e,
        maxHeight: a,
        showControls: s,
        showCopy: l = !0,
        showDownload: u = !0,
        showFullscreen: p = !0,
        ...m
      }) => {
        let b = ol(),
          {
            isAnimating: g
          } = Gh(Nb),
          _ = Vjt(a),
          k = Zjt(g, !!_, r),
          x = s && l,
          C = s && u,
          E = s && p,
          A = x || C || E;
        return bl("div", {
          className: b("my-4 flex flex-col gap-2 rounded-lg border border-border bg-sidebar p-2"),
          "data-streamdown": "table-wrapper",
          children: [A ? bl("div", {
            className: b("flex items-center justify-end gap-1"),
            children: [x ? Tn(cLt, {}) : null, C ? Tn(lLt, {}) : null, E ? Tn(B0r, {
              showCopy: x,
              showDownload: C,
              children: r
            }) : null]
          }) : null, Tn("div", {
            className: b("border-collapse overflow-x-auto overflow-y-auto rounded-md border border-border bg-background"),
            ref: k,
            style: _ ? {
              maxHeight: _
            } : void 0,
            children: Tn("table", {
              className: b("w-full divide-y divide-border", e),
              "data-streamdown": "table",
              ...m,
              children: r
            })
          })]
        });
      }, "Xo"), U0r = /startLine=(\d+)/, G0r = /\bnoLineNumbers\b/, W0r = wVn(() => Promise.resolve().then(() => (HCi(), B1r)).then(r => ({
        default: r.Mermaid
      }))), H0r = /language-([^\s]+)/, V0r = "node", i(Hp, "D"), i(U1r, "qs"), ghe = i((r, e) => typeof r == "boolean" ? r : r[e] !== !1, "Qe"), mMe = i((r, e) => {
        if (typeof r == "boolean") return r;
        let a = r.table;
        return a === !1 ? !1 : a === !0 || a === void 0 ? !0 : a[e] !== !1;
      }, "Ht"), uLt = i((r, e) => {
        if (typeof r == "boolean") return r;
        let a = r.code;
        return a === !1 ? !1 : a === !0 || a === void 0 ? !0 : a[e] !== !1;
      }, "Jo"), bhe = i((r, e) => {
        if (typeof r == "boolean") return r;
        let a = r.mermaid;
        return a === !1 ? !1 : a === !0 || a === void 0 ? !0 : a[e] !== !1;
      }, "Ge"), Z0r = i((r, e) => {
        if (typeof r == "boolean") return r;
        let a = r.image;
        return a === !1 ? !1 : a === !0 || a === void 0 ? !0 : a[e] !== !1;
      }, "Ws"), fMe = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("ol", {
          className: l("list-inside list-decimal whitespace-normal [li_&]:pl-6", e),
          "data-streamdown": "ordered-list",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), fMe.displayName = "MarkdownOl", dLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("li", {
          className: l("py-1 [&>p]:inline", e),
          "data-streamdown": "list-item",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), dLt.displayName = "MarkdownLi", pLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("ul", {
          className: l("list-inside list-disc whitespace-normal [li_&]:pl-6", e),
          "data-streamdown": "unordered-list",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), pLt.displayName = "MarkdownUl", mLt = Qd(({
        className: r,
        node: e,
        ...a
      }) => {
        let s = ol();
        return Tn("hr", {
          className: s("my-6 border-border", r),
          "data-streamdown": "horizontal-rule",
          ...a
        });
      }, (r, e) => Hp(r, e)), mLt.displayName = "MarkdownHr", fLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("span", {
          className: l("font-semibold", e),
          "data-streamdown": "strong",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), fLt.displayName = "MarkdownStrong", K0r = i(({
        children: r,
        className: e,
        href: a,
        node: s,
        ...l
      }) => {
        let u = ol(),
          {
            linkSafety: p
          } = Gh(Nb),
          [m, b] = dh(!1),
          g = a === "streamdown:incomplete-link",
          _ = cw(async E => {
            if (!(!(p != null && p.enabled && a) || g)) {
              if (E.preventDefault(), p.onLinkCheck && (await p.onLinkCheck(a))) {
                window.open(a, "_blank", "noreferrer");
                return;
              }
              b(!0);
            }
          }, [p, a, g]),
          k = cw(() => {
            a && window.open(a, "_blank", "noreferrer");
          }, [a]),
          x = cw(() => {
            b(!1);
          }, []),
          C = {
            url: a ?? "",
            isOpen: m,
            onClose: x,
            onConfirm: k
          };
        return p != null && p.enabled && a ? bl(mS, {
          children: [Tn("button", {
            className: u("wrap-anywhere appearance-none text-left font-medium text-primary underline", e),
            "data-incomplete": g,
            "data-streamdown": "link",
            onClick: _,
            type: "button",
            children: r
          }), p.renderModal ? p.renderModal(C) : Tn(P0r, {
            ...C
          })]
        }) : Tn("a", {
          className: u("wrap-anywhere font-medium text-primary underline", e),
          "data-incomplete": g,
          "data-streamdown": "link",
          href: a,
          rel: "noreferrer",
          target: "_blank",
          ...l,
          children: r
        });
      }, "Zs"), hLt = Qd(K0r, (r, e) => Hp(r, e)), hLt.displayName = "MarkdownA", gLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h1", {
          className: l("mt-6 mb-2 font-semibold text-3xl", e),
          "data-streamdown": "heading-1",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), gLt.displayName = "MarkdownH1", bLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h2", {
          className: l("mt-6 mb-2 font-semibold text-2xl", e),
          "data-streamdown": "heading-2",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), bLt.displayName = "MarkdownH2", yLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h3", {
          className: l("mt-6 mb-2 font-semibold text-xl", e),
          "data-streamdown": "heading-3",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), yLt.displayName = "MarkdownH3", wLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h4", {
          className: l("mt-6 mb-2 font-semibold text-lg", e),
          "data-streamdown": "heading-4",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), wLt.displayName = "MarkdownH4", _Lt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h5", {
          className: l("mt-6 mb-2 font-semibold text-base", e),
          "data-streamdown": "heading-5",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), _Lt.displayName = "MarkdownH5"