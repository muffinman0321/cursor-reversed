function CE_(t) {
  if (t.length === 0) return "";
  if (t.length === 1) return m4(t[0]);
  let e = t[0].split(yS);
  for (let n = 1; n < t.length; n++) {
    const i = t[n].split(yS);
    let r = 0;
    for (; r < e.length && r < i.length && e[r] === i[r];) r++;
    e = e.slice(0, r);
  }
  return e.join(yS);
}
var aJC = L({
  "getUnrepeatedFileNames.js"() {
    "use strict";

    E(), Gl();
  }
});
function lJC() {
  const [t, e] = Yt(JSON.parse(localStorage.getItem("filePathSignals") || '["", ""]').map(u => Yt(u))),
    [n, i] = Yt([]),
    [r, s] = lBe("rootFolder", "");
  jn(() => {
    const u = t().map(([d]) => d());
    localStorage.setItem("filePathSignals", JSON.stringify(u));
  });
  const o = (u, d) => {
      const [, h] = t()[u];
      h(d);
    },
    a = () => {
      e(u => [...u, Yt("")]);
    },
    l = u => {
      e(d => d.length <= 2 ? d : d.filter((h, p) => p !== u));
    },
    c = () => {
      const u = t().map(([h]) => h()),
        d = oJC(u, h => st.parse(h), {
          renderFolder: h => h,
          rootFolder: r() || void 0
        });
      i(d);
    };
  return Ie(gk, {
    title: "getUnrepeatedFileNames Test",
    get children() {
      var u = TE_(),
        d = u.firstChild,
        h = d.nextSibling,
        p = h.firstChild,
        f = p.nextSibling,
        g = h.nextSibling;
      return u.style.setProperty("display", "flex"), u.style.setProperty("flex-direction", "column"), u.style.setProperty("gap", "10px"), u.style.setProperty("width", "100%"), je(u, Ie(Nu, {
        get each() {
          return t();
        },
        children: ([_], b) => (() => {
          var y = EE_(),
            S = y.firstChild;
          return y.style.setProperty("display", "flex"), y.style.setProperty("gap", "10px"), S.addEventListener("input", k => o(b(), k.currentTarget.value)), S.style.setProperty("flex", "1"), S.style.setProperty("padding", "5px"), S.style.setProperty("border-radius", "3px"), S.style.setProperty("border", "1px solid var(--vscode-input-border)"), S.style.setProperty("background", "var(--vscode-input-background)"), S.style.setProperty("color", "var(--vscode-input-foreground)"), je(y, Ie(Bt, {
            get when() {
              return t().length > 2;
            },
            get children() {
              return Ie(Xp, {
                title: "Remove",
                onClick: () => l(b()),
                type: "danger"
              });
            }
          }), null), Wn(() => So(S, "placeholder", `File path ${b() + 1}`)), Wn(() => S.value = _()), y;
        })()
      }), d), d.style.setProperty("display", "flex"), d.style.setProperty("gap", "10px"), je(d, Ie(Xp, {
        title: "Add Path",
        onClick: a,
        type: "secondary"
      }), null), je(d, Ie(Xp, {
        title: "Get Unrepeated File Names",
        onClick: c,
        type: "primary"
      }), null), h.style.setProperty("margin-top", "10px"), h.style.setProperty("padding", "10px"), h.style.setProperty("border", "1px solid var(--vscode-input-border)"), h.style.setProperty("border-radius", "3px"), h.style.setProperty("background", "var(--vscode-input-background)"), f.style.setProperty("white-space", "pre-wrap"), f.style.setProperty("word-break", "break-all"), f.style.setProperty("user-select", "text"), je(f, () => JSON.stringify(n(), null, 2)), g.addEventListener("input", _ => s(_.currentTarget.value)), g.style.setProperty("flex", "1"), g.style.setProperty("padding", "5px"), g.style.setProperty("border-radius", "3px"), g.style.setProperty("border", "1px solid var(--vscode-input-border)"), g.style.setProperty("background", "var(--vscode-input-background)"), g.style.setProperty("color", "var(--vscode-input-foreground)"), Wn(() => g.value = r()), u;
    }
  });
}
var TE_,
  EE_,
  cJC = L({
    "GetUnrepeatedFileNamesTestSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Sn(), lNn(), u5(), aJC(), vk(), TE_ = Ct('<div><div></div><div><h4>Result:</h4><pre></pre></div><input type=text placeholder="Root Folder (optional)">'), EE_ = Ct("<div><input type=text>");
    }
  });
import IE_ from "./react-runtime/react/esm-index-production.js";
import { jsxs as cCc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uJC({
  count: t
}) {
  const [e, n] = IE_.useState(0),
    i = IE_.useCallback(() => {
      n(r => r + 1);
    }, []);
  return cCc("div", {
    children: [cCc("div", {
      children: ["SolidJS count rendered from react: ", t]
    }), cCc("button", {
      onClick: i,
      type: "button",
      children: ["React count rendered from react: ", e]
    })]
  });
}
var xE_,
  dJC = L({
    "count.react.js"() {
      "use strict";

      E(), xE_ = uJC;
    }
  });
function hJC() {
  const [t, e] = Yt(0);
  return Ie(gk, {
    title: "Hello World",
    get children() {
      var n = AE_(),
        i = n.firstChild,
        r = i.firstChild,
        s = r.nextSibling,
        o = s.nextSibling;
      return n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("gap", "20px"), n.style.setProperty("padding", "20px"), o.addEventListener("click", () => e(t() + 1)), je(i, Ie(FV, {
        reactComponent: xE_,
        get reactProps() {
          return {
            count: t()
          };
        }
      }), null), n;
    }
  });
}
var AE_,
  pJC = L({
    "HelloWorldSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), vk(), _i(), Pw(), dJC(), AE_ = Ct("<div><div><h2>Simple React Hello World</h2><p>Below counter is implemented in React and renders a signal from SolidJS</p><button>Increment SolidJS count");
    }
  });
function mJC() {
  const t = as();
  return Ie(gk, {
    title: "Hidden States",
    get children() {
      var e = RE_(),
        n = e.firstChild,
        i = n.firstChild;
      return e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "column"), e.style.setProperty("gap", "20px"), i.style.setProperty("margin-bottom", "10px"), je(n, Ie(Xp, {
        get codicon() {
          return yt.play;
        },
        title: "Trigger popup",
        onClick: () => {
          t.cppService.setShowingCppUpsell(!0);
        }
      }), null), e;
    }
  });
}
var RE_,
  fJC = L({
    "HiddenStatesSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), vs(), Vo(), u5(), vk(), RE_ = Ct("<div><div><h3>Out of Autocompletes");
    }
  });
function gJC() {
  const {
    showHover: t,
    hideHover: e
  } = OF();
  return Ie(gk, {
    title: "Hover",
    get children() {
      return [(() => {
        var n = PE_();
        return n.addEventListener("mouseleave", () => {
          e();
        }), n.addEventListener("mouseenter", i => {
          t({
            content: "This is a hover message!",
            target: i.currentTarget,
            position: {
              hoverPosition: $u.BELOW
            },
            appearance: {
              showPointer: !0
            }
          });
        }), n.style.setProperty("padding", "8px 16px"), n.style.setProperty("background", "var(--vscode-button-background)"), n.style.setProperty("color", "var(--vscode-button-foreground)"), n.style.setProperty("cursor", "pointer"), n.style.setProperty("border-radius", "4px"), n;
      })(), (() => {
        var n = ME_();
        return n.addEventListener("mouseleave", () => {
          e();
        }), n.addEventListener("mouseenter", i => {
          t({
            content: "This is a hover message!",
            target: i.currentTarget,
            position: {
              hoverPosition: $u.BELOW
            },
            persistence: {
              sticky: !0
            },
            appearance: {
              showPointer: !0
            }
          });
        }), n.style.setProperty("padding", "8px 16px"), n.style.setProperty("background", "var(--vscode-button-background)"), n.style.setProperty("color", "var(--vscode-button-foreground)"), n.style.setProperty("cursor", "pointer"), n.style.setProperty("border-radius", "4px"), n;
      })()];
    }
  });
}
var PE_,
  ME_,
  vJC = L({
    "HoverSection.js"() {
      "use strict";

      E(), ut(), ut(), x0(), FF(), vk(), PE_ = Ct("<div>Hover Me"), ME_ = Ct("<div>Hover NotGoingAway");
    }
  });
function _JC(t, e) {
  const n = document.createElement("div");
  n.style.display = "flex", n.style.height = e ? "100%" : "fit-content", n.style.width = "100%", n.style.boxSizing = "border-box";
  let i,
    r = !1;
  const s = () => {
    i && i.dispose(), i = t(n), r = !1;
  };
  return {
    getDom: () => ((r || !i) && s(), n),
    disposable: {
      dispose: () => {
        if (r = !0, i) try {
          i.dispose();
        } catch {}
        n.remove();
      }
    },
    domHeight: e
  };
}
var bJC = L({
  "renderQuickInputCustomDom.js"() {
    "use strict";

    E();
  }
});
function yJC() {
  let t,
    e,
    n = null,
    i,
    r = null,
    s = null,
    o = null,
    a = null;
  jn(() => {
    if (!t) return;
    if (n = t.getContext("webgl"), !n) {
      console.error("Unable to initialize WebGL");
      return;
    }
    if (s = l(n, n.VERTEX_SHADER, `
			attribute vec4 a_position;
			void main() {
				gl_Position = a_position;
			}
		`), o = l(n, n.FRAGMENT_SHADER, `
			precision mediump float;
			uniform vec2 u_resolution;
			uniform float u_time;

			vec3 palette(float t) {
				vec3 a = vec3(0.5, 0.5, 0.5);
				vec3 b = vec3(0.5, 0.5, 0.5);
				vec3 c = vec3(1.0, 1.0, 1.0);
				vec3 d = vec3(0.263, 0.416, 0.557);
				return a + b * cos(6.28318 * (c * t + d));
			}

			void main() {
				vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution) / min(u_resolution.x, u_resolution.y);
				vec2 uv0 = uv;
				vec3 finalColor = vec3(0.0);

				for (float i = 0.0; i < 4.0; i++) {
					uv = fract(uv * 1.5) - 0.5;

					float d = length(uv) * exp(-length(uv0));

					vec3 col = palette(length(uv0) + i*.4 + u_time*.4);

					d = sin(d*8. + u_time)/8.;
					d = abs(d);

					d = pow(0.01 / d, 1.2);

					finalColor += col * d;
				}

				gl_FragColor = vec4(finalColor, 1.0);
			}
		`), r = n.createProgram(), !r || !s || !o) return;
    if (n.attachShader(r, s), n.attachShader(r, o), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS)) {
      console.error("Unable to initialize the shader program: " + n.getProgramInfoLog(r));
      return;
    }
    const c = n.getAttribLocation(r, "a_position"),
      u = n.getUniformLocation(r, "u_resolution"),
      d = n.getUniformLocation(r, "u_time");
    a = n.createBuffer(), n.bindBuffer(n.ARRAY_BUFFER, a);
    const h = [-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1];
    n.bufferData(n.ARRAY_BUFFER, new Float32Array(h), n.STATIC_DRAW), n.viewport(0, 0, t.width, t.height), i = performance.now();
    function p() {
      const f = (performance.now() - i) / 1e3;
      n.clearColor(0, 0, 0, 0), n.clear(n.COLOR_BUFFER_BIT), n.useProgram(r), n.enableVertexAttribArray(c), n.bindBuffer(n.ARRAY_BUFFER, a), n.vertexAttribPointer(c, 2, n.FLOAT, !1, 0, 0), n.uniform2f(u, t.width, t.height), n.uniform1f(d, f), n.drawArrays(n.TRIANGLES, 0, 6), e = requestAnimationFrame(p);
    }
    p();
  }), Zn(() => {
    if (e && cancelAnimationFrame(e), n) {
      s && n.deleteShader(s), o && n.deleteShader(o), r && n.deleteProgram(r), a && n.deleteBuffer(a);
      const c = n.getExtension("WEBGL_lose_context");
      c && c.loseContext();
    }
  });
  function l(c, u, d) {
    const h = c.createShader(u);
    return h ? (c.shaderSource(h, d), c.compileShader(h), c.getShaderParameter(h, c.COMPILE_STATUS) ? h : (console.error("An error occurred compiling the shaders: " + c.getShaderInfoLog(h)), c.deleteShader(h), null)) : null;
  }
  return (() => {
    var c = DE_(),
      u = c.firstChild;
    c.style.setProperty("height", "200px"), c.style.setProperty("width", "100%"), c.style.setProperty("display", "flex"), c.style.setProperty("justify-content", "center"), c.style.setProperty("align-items", "center"), c.style.setProperty("background", "#000");
    var d = t;
    return typeof d == "function" ? td(d, u) : t = u, u.style.setProperty("width", "100%"), u.style.setProperty("height", "100%"), c;
  })();
}
var DE_,
  uCc,
  dCc,
  hCc,
  pCc,
  SJC = L({
    "cursorDevToolsJSXActions.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ss(), kt(), Gu(), _i(), bJC(), nx(), DE_ = Ct("<div><canvas width=400 height=200>"), uCc = class mpy extends ln {
        constructor() {
          super({
            id: mpy.ID,
            title: {
              value: "Open SolidJS Custom Render Quick Pick",
              original: "Open SolidJS Custom Render Quick Pick"
            },
            f1: !0
          });
        }
        async run(e) {
          const n = e.get(Pl),
            i = e.get(_n),
            r = n.createQuickPick(),
            s = [{
              label: "Item 1",
              description: "Item 1 description",
              customRenderedDom: _JC(o => mC(() => Ie(yJC, {}), o, i))
            }, {
              label: "Item 2",
              description: "Item 2 description"
            }, {
              label: "Item 3",
              description: "Item 3 description"
            }];
          r.items = s, r.placeholder = "Select an item", r.show(), r.onDidHide(() => {
            s.forEach(o => {
              o.customRenderedDom?.disposable && o.customRenderedDom.disposable.dispose();
            });
          });
        }
      }, uCc.ID = "cursor.openSolidCustomRenderQuickPick", dCc = uCc, hCc = class fpy extends ln {
        constructor() {
          super({
            id: fpy.ID,
            title: {
              value: "Open Quick Pick with Section Headers",
              original: "Open Quick Pick with Section Headers"
            },
            f1: !0
          });
        }
        async run(e) {
          const i = e.get(Pl).createQuickPick({
              useSeparators: !0
            }),
            a = [{
              type: "section",
              id: "frameworks",
              label: "Frameworks"
            }, {
              label: "React",
              description: "JavaScript UI library",
              detail: "Developed by Facebook"
            }, {
              label: "Angular",
              description: "TypeScript-based framework",
              detail: "Developed by Google"
            }, {
              label: "Vue",
              description: "Progressive JavaScript framework",
              detail: "Created by Evan You"
            }, {
              type: "section",
              id: "languages",
              label: "Languages"
            }, {
              label: "TypeScript",
              description: "Typed superset of JavaScript",
              detail: "Developed by Microsoft"
            }, {
              label: "Python",
              description: "General-purpose language",
              detail: "Created by Guido van Rossum"
            }, {
              label: "Rust",
              description: "Performance & safety focused",
              detail: "Created by Mozilla Research"
            }, {
              type: "section",
              id: "tools",
              label: "Tools"
            }, {
              label: "VS Code",
              description: "Code editor",
              detail: "Developed by Microsoft"
            }, {
              label: "Docker",
              description: "Container platform",
              detail: "Developed by Docker, Inc."
            }, {
              label: "Git",
              description: "Version control system",
              detail: "Created by Linus Torvalds"
            }];
          i.items = a, i.placeholder = "Select an item", i.title = "Quick Pick with Section Headers", i.matchOnLabel = !0, i.matchOnDescription = !0, i.matchOnDetail = !0, i.show();
        }
      }, hCc.ID = "cursor.openSectionHeadersQuickPick", pCc = hCc, Ht(dCc), Ht(pCc);
    }
  });
function kJC() {
  const t = as();
  return (() => {
    var e = NE_(),
      n = e.firstChild;
    return je(e, Ie(dl, {
      onClick: () => {
        t.commandService.executeCommand(pCc.ID);
      },
      children: "Open Section Headers Quick Pick"
    }), null), je(e, Ie(dl, {
      onClick: () => {
        t.commandService.executeCommand(dCc.ID);
      },
      children: "Open Solid Custom Render Quick Pick"
    }), null), e;
  })();
}
var NE_,
  wJC = L({
    "IanBackgroundComposerSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Vo(), SJC(), W1(), NE_ = Ct('<div class="p-4 flex flex-col gap-4 items-center w-full box-border"><h1>Ian Background Composer Section');
    }
  });
function CJC() {
  return Ie(gk, {
    style: {
      "align-items": "flex-start",
      "justify-content": "flex-start",
      padding: "16px",
      overflow: "auto",
      width: "100%",
      height: "100%",
      "box-sizing": "border-box"
    },
    get children() {
      return LE_();
    }
  });
}
var LE_,
  TJC = L({
    "IanDevSection.js"() {
      "use strict";

      E(), ut(), ut(), vk(), LE_ = Ct("<div><h1>Ian Dev");
    }
  });
function EJC() {
  const t = as(),
    e = Hp(),
    [n, i] = Yt(e.get(i$i));
  Zn(e.sub(i$i, () => i(e.get(i$i))));
  const r = u => e.set(i$i, u),
    s = Object.entries(yt),
    {
      showHover: o,
      hideHover: a
    } = OF(),
    l = () => {
      const u = n().toLowerCase();
      return s.filter(([d]) => d.toLowerCase().includes(u));
    },
    c = u => {
      t.clipboardService.writeText(u);
    };
  return Ie(gk, {
    title: "Icon Gallery",
    style: {
      padding: "8px"
    },
    get children() {
      var u = FE_(),
        d = u.firstChild,
        h = d.nextSibling;
      return u.style.setProperty("display", "flex"), u.style.setProperty("flex-direction", "column"), u.style.setProperty("gap", "8px"), u.style.setProperty("width", "100%"), u.style.setProperty("height", "100%"), u.style.setProperty("overflow", "hidden"), d.addEventListener("input", p => r(p.currentTarget.value)), d.style.setProperty("padding", "4px 6px"), d.style.setProperty("font-size", "13px"), d.style.setProperty("background-color", "var(--vscode-input-background)"), d.style.setProperty("color", "var(--vscode-input-foreground)"), d.style.setProperty("border", "1px solid var(--vscode-input-border)"), d.style.setProperty("border-radius", "2px"), h.style.setProperty("flex", "1"), h.style.setProperty("overflow", "hidden"), je(h, Ie(gI, {
        scrollingDirection: "vertical",
        style: {
          height: "100%",
          width: "100%"
        },
        get children() {
          var p = OE_();
          return p.style.setProperty("display", "grid"), p.style.setProperty("grid-template-columns", "repeat(auto-fill, minmax(40px, 1fr))"), p.style.setProperty("gap", "4px"), p.style.setProperty("padding", "4px"), je(p, Ie(Nu, {
            get each() {
              return l();
            },
            children: ([f, g]) => (() => {
              var _ = BE_(),
                b = _.firstChild,
                y = b.nextSibling;
              return _.addEventListener("click", () => c(f)), xM(_, "mouseleave", a), _.addEventListener("mouseenter", S => o({
                content: f,
                target: S.currentTarget
              })), _.style.setProperty("display", "flex"), _.style.setProperty("flex-direction", "column"), _.style.setProperty("align-items", "center"), _.style.setProperty("justify-content", "center"), _.style.setProperty("text-align", "center"), _.style.setProperty("padding", "4px"), _.style.setProperty("border-radius", "2px"), _.style.setProperty("height", "40px"), _.style.setProperty("font-size", "12px"), _.style.setProperty("cursor", "pointer"), b.style.setProperty("font-size", "16px"), y.style.setProperty("font-size", "7px"), y.style.setProperty("margin-top", "2px"), y.style.setProperty("overflow", "hidden"), y.style.setProperty("text-overflow", "ellipsis"), y.style.setProperty("max-width", "100%"), je(y, f), Wn(() => Lr(b, ni.asClassName(g))), _;
            })()
          })), p;
        }
      })), u;
    }
  });
}
var OE_,
  FE_,
  BE_,
  i$i,
  IJC = L({
    "IconGallerySection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), Vo(), FF(), XD(), vk(), OE_ = Ct("<div>"), FE_ = Ct('<div><input type=text placeholder="Search Codicons"><div>'), BE_ = Ct("<div><i></i><span>"), i$i = ys("");
    }
  });
function x7e(t) {
  const {
    showHover: e,
    hideHover: n
  } = OF(0);
  let i;
  const r = () => {
    i && e({
      content: t.text,
      target: i,
      appearance: {
        compact: !0
      },
      persistence: {
        hideOnHover: !0
      }
    });
  };
  return Ie(Bt, {
    get when() {
      return t.hidden !== !0;
    },
    get children() {
      var s = UE_(),
        o = i;
      return typeof o == "function" ? td(o, s) : i = s, xM(s, "mouseleave", n), s.addEventListener("mouseenter", r), je(s, () => t.children), Wn(a => Ka(s, t.parentStyle, a)), s;
    }
  });
}
var UE_,
  jE_ = L({
    "info.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), FF(), UE_ = Ct("<div>");
    }
  });
function xJC() {
  return Ie(gk, {
    title: "Info Ring",
    get children() {
      var t = WE_(),
        e = t.firstChild,
        n = e.firstChild,
        i = n.nextSibling,
        r = e.nextSibling,
        s = r.firstChild,
        o = s.nextSibling,
        a = r.nextSibling,
        l = a.firstChild,
        c = l.nextSibling;
      return je(i, Ie(x7e, {
        text: "Default info ring",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), Wn(() => Lr(u, ni.asClassName(yt.info))), u;
        }
      }), null), je(i, Ie(x7e, {
        text: "Custom styled info ring",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), u.style.setProperty("color", "var(--vscode-textLink-foreground)"), Wn(() => Lr(u, ni.asClassName(yt.info))), u;
        }
      }), null), je(i, Ie(x7e, {
        text: "Large info ring",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), u.style.setProperty("font-size", "16px"), Wn(() => Lr(u, ni.asClassName(yt.info))), u;
        }
      }), null), je(o, Ie(x7e, {
        text: "Custom icon info ring",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), Wn(() => Lr(u, ni.asClassName(yt.question))), u;
        }
      }), null), je(o, Ie(x7e, {
        text: "Text with info ring",
        get children() {
          var u = $E_(),
            d = u.firstChild,
            h = d.nextSibling;
          return Wn(() => Lr(h, ni.asClassName(yt.info))), u;
        }
      }), null), je(o, Ie(x7e, {
        text: "Button with info",
        get children() {
          var u = HE_(),
            d = u.firstChild,
            h = d.nextSibling;
          return Wn(() => Lr(h, ni.asClassName(yt.info))), u;
        }
      }), null), je(c, Ie(x7e, {
        text: "Left positioned tooltip",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), Wn(() => Lr(u, ni.asClassName(yt.info))), u;
        }
      }), null), je(c, Ie(x7e, {
        text: "Custom positioned tooltip with longer explanation that wraps to multiple lines to demonstrate the behavior",
        get children() {
          var u = Fnn();
          return u.style.setProperty("cursor", "pointer"), Wn(() => Lr(u, ni.asClassName(yt.info))), u;
        }
      }), null), t;
    }
  });
}
var Fnn,
  $E_,
  HE_,
  WE_,
  AJC = L({
    "InfoRingSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), vs(), na(), jE_(), vk(), Fnn = Ct("<span>"), $E_ = Ct('<div class="flex gap-1 items-center cursor-pointer"><span>Hover me</span><span>'), HE_ = Ct('<button class="px-2 py-1 rounded bg-button-background hover:bg-button-hoverBackground flex gap-1 items-center"><span>Help</span><span>'), WE_ = Ct('<div class="flex flex-col gap-8"><div class="flex flex-col gap-2"><h3 class="text-sm font-medium">Basic Info Rings</h3><div class="flex gap-4 items-center"></div></div><div class="flex flex-col gap-2"><h3 class="text-sm font-medium">Custom Content Info Rings</h3><div class="flex gap-4 items-center"></div></div><div class="flex flex-col gap-2"><h3 class="text-sm font-medium">Positioned Info Rings</h3><div class="flex gap-4 items-center">');
    }
  }),
  RJC = L({
    "inlineDiffServiceDebug.css"() {}
  });
function PJC(t) {
  if (t.composerMetadata?.composerId) return t.composerMetadata.toolCallId ? {
    label: "Agent Edit",
    color: "var(--vscode-terminal-ansiBlue)",
    description: `Composer agent edit (tool call: ${t.composerMetadata.toolCallId.substring(0, 8)}...)`
  } : {
    label: "Composer",
    color: "var(--vscode-terminal-ansiCyan)",
    description: `Composer edit (composer: ${t.composerMetadata.composerId.substring(0, 8)}...)`
  };
  if (t.attachedToPromptBar) return {
    label: "Cmd+K",
    color: "var(--vscode-terminal-ansiMagenta)",
    description: "Cmd+K inline edit attached to prompt bar"
  };
  if (t.source) switch (t.source) {
    case "speculative-full-file":
      return {
        label: "Speculative",
        color: "var(--vscode-terminal-ansiYellow)",
        description: "Speculative full-file edit"
      };
    case "cmd-k":
    case "cmdk":
      return {
        label: "Cmd+K",
        color: "var(--vscode-terminal-ansiMagenta)",
        description: "Cmd+K inline edit"
      };
    case "tab":
    case "cursor-tab":
      return {
        label: "Tab",
        color: "var(--vscode-terminal-ansiGreen)",
        description: "Cursor Tab completion"
      };
    default:
      return {
        label: t.source,
        color: "var(--vscode-terminal-ansiCyan)",
        description: `Source: ${t.source}`
      };
  }
  return t.toolCallId ? {
    label: "Tool Call",
    color: "var(--vscode-terminal-ansiBlue)",
    description: `Tool call edit (${t.toolCallId.substring(0, 8)}...)`
  } : t.hideDeletionViewZones && !t.hideDecorations ? {
    label: "Cmd+K",
    color: "var(--vscode-terminal-ansiMagenta)",
    description: "Likely Cmd+K edit (hideDeletionViewZones=true)"
  } : t.hideDecorations ? {
    label: "Hidden",
    color: "var(--vscode-descriptionForeground)",
    description: "Diff with hidden decorations"
  } : {
    label: "Unknown",
    color: "var(--vscode-descriptionForeground)",
    description: "Unknown diff source"
  };
}
function GE_(t) {
  return t.split("/").pop() ?? t;
}
function MJC(t) {
  return `L${t.startLineNumber}-${t.endLineNumberExclusive - 1}`;
}
function DJC(t) {
  return t ? new Date(t).toLocaleString() : "N/A";
}
function Sre(t) {
  return (() => {
    var e = zE_(),
      n = e.firstChild,
      i = n.firstChild,
      r = n.nextSibling;
    return je(n, () => t.label, i), je(r, () => typeof t.value == "boolean" ? t.value ? "Yes" : "No" : t.value), Wn(() => Lr(r, `detail-value ${t.mono ? "mono" : ""}`)), e;
  })();
}
function NJC(t) {
  const e = () => t.change.removedLinesOriginalRange.startLineNumber === t.change.removedLinesOriginalRange.endLineNumberExclusive ? "Insert" : t.change.addedRange.startLineNumber === t.change.addedRange.endLineNumberExclusive ? "Delete" : "Modify",
    n = () => t.newTextLines.slice(t.change.addedRange.startLineNumber - 1, t.change.addedRange.endLineNumberExclusive - 1);
  return (() => {
    var i = YE_(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = r.nextSibling,
      l = a.firstChild,
      c = l.firstChild,
      u = c.nextSibling,
      d = u.nextSibling,
      h = l.nextSibling,
      p = h.firstChild,
      f = p.nextSibling,
      g = f.nextSibling;
    return je(r, () => t.index + 1, o), je(o, e), je(l, () => t.change.removedLinesOriginalRange.startLineNumber, u), je(l, () => t.change.removedLinesOriginalRange.endLineNumberExclusive - 1, null), je(h, () => t.change.addedRange.startLineNumber, f), je(h, () => t.change.addedRange.endLineNumberExclusive - 1, null), je(i, Ie(Bt, {
      get when() {
        return t.change.removedTextLines.length > 0;
      },
      get children() {
        var _ = VE_(),
          b = _.firstChild,
          y = b.firstChild,
          S = y.nextSibling,
          k = S.nextSibling;
        return je(b, () => t.change.removedTextLines.length, S), je(_, Ie(Nu, {
          get each() {
            return t.change.removedTextLines;
          },
          children: w => (() => {
            var T = XE_(),
              I = T.firstChild,
              A = I.nextSibling;
            return je(A, w || "\xA0"), T;
          })()
        }), null), _;
      }
    }), null), je(i, Ie(Bt, {
      get when() {
        return n().length > 0;
      },
      get children() {
        var _ = KE_(),
          b = _.firstChild,
          y = b.firstChild,
          S = y.nextSibling,
          k = S.nextSibling;
        return je(b, () => n().length, S), je(_, Ie(Nu, {
          get each() {
            return n();
          },
          children: w => (() => {
            var T = QE_(),
              I = T.firstChild,
              A = I.nextSibling;
            return je(A, w || "\xA0"), T;
          })()
        }), null), _;
      }
    }), null), Wn(() => Lr(o, `change-type change-type-${e().toLowerCase()}`)), i;
  })();
}
function qE_(t) {
  return (() => {
    var e = ZE_(),
      n = e.firstChild,
      i = n.firstChild,
      r = i.firstChild,
      s = r.nextSibling,
      o = s.nextSibling,
      a = n.nextSibling;
    return je(n, () => t.title, i), je(i, () => t.lines.length, s), je(a, Ie(Bt, {
      get when() {
        return t.lines.length > 0;
      },
      get fallback() {
        return JE_();
      },
      get children() {
        return Ie(Nu, {
          get each() {
            return t.lines;
          },
          children: (l, c) => (() => {
            var u = eI_(),
              d = u.firstChild,
              h = d.nextSibling;
            return je(d, () => c() + 1), je(h, l || "\xA0"), Wn(() => Lr(u, `code-line ${t.variant === "new" ? "code-line-new" : ""} ${t.variant === "context" ? "code-line-context" : ""}`)), u;
          })()
        });
      }
    })), e;
  })();
}