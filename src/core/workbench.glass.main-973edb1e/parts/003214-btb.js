function btb(t) {
  const e = ItE(11),
    {
      component: n,
      message: i,
      onRetry: r,
      retrying: s
    } = t,
    o = s === void 0 ? !1 : s;
  let a;
  e[0] !== i ? (a = fGi(yp.Header, {
    children: fGi(yp.Description, {
      children: i
    })
  }), e[0] = i, e[1] = a) : a = e[1];
  let l;
  e[2] !== r || e[3] !== o ? (l = fGi(yp.Content, {
    children: fGi(Fn, {
      disabled: o,
      onClick: r,
      variant: "primary",
      children: "Try Again"
    })
  }), e[2] = r, e[3] = o, e[4] = l) : l = e[4];
  let c;
  e[5] !== a || e[6] !== l ? (c = xtE(yp.Root, {
    children: [a, l]
  }), e[5] = a, e[6] = l, e[7] = c) : c = e[7];
  let u;
  return e[8] !== n || e[9] !== c ? (u = fGi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    "data-component": n,
    children: c
  }), e[8] = n, e[9] = c, e[10] = u) : u = e[10], u;
}
var ytb = L({
  "main-bot-failed.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as AtE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as RtE } from "./react-runtime/react/esm-index-production.js";
import { jsx as gGi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PtE(t) {
  const e = AtE(26),
    {
      service: n,
      visible: i
    } = t,
    r = AQ_(),
    s = RtE(bLc);
  if (r.ensureError !== void 0) {
    let c;
    return e[0] !== r.ensureError.message || e[1] !== r.retry || e[2] !== r.retrying ? (c = gGi(btb, {
      component: "main-bot-ensure-failed",
      message: r.ensureError.message,
      onRetry: r.retry,
      retrying: r.retrying
    }), e[0] = r.ensureError.message, e[1] = r.retry, e[2] = r.retrying, e[3] = c) : c = e[3], c;
  }
  if (r.harness === "project" && r.agentId !== void 0) {
    const c = r.confirmedAgentId,
      u = r.epoch,
      d = r.ready;
    let h;
    e[4] !== r.agentId || e[5] !== n ? (h = n.openTranscript({
      harness: "project",
      agentId: r.agentId
    }), e[4] = r.agentId, e[5] = n, e[6] = h) : h = e[6];
    let p;
    return e[7] !== r.confirmedAgentId || e[8] !== r.epoch || e[9] !== r.ready || e[10] !== r.transcriptRef || e[11] !== n || e[12] !== h || e[13] !== i ? (p = gGi("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-h8yej3",
      "data-component": "main-bot-chat",
      children: gGi(CtE, {
        confirmedAgentId: c,
        conversations: n,
        draftRef: s,
        ready: d,
        transcript: h,
        transcriptRef: r.transcriptRef,
        visible: i
      }, u)
    }), e[7] = r.confirmedAgentId, e[8] = r.epoch, e[9] = r.ready, e[10] = r.transcriptRef, e[11] = n, e[12] = h, e[13] = i, e[14] = p) : p = e[14], p;
  }
  let o;
  e[15] !== r.agentId || e[16] !== n ? (o = r.agentId === void 0 ? void 0 : n.openTranscript({
    harness: "bot",
    agentId: r.agentId
  }), e[15] = r.agentId, e[16] = n, e[17] = o) : o = e[17];
  const a = o;
  let l;
  return e[18] !== r.confirmedAgentId || e[19] !== r.epoch || e[20] !== r.ready || e[21] !== r.transcriptRef || e[22] !== n || e[23] !== a || e[24] !== i ? (l = gGi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-h8yej3",
    "data-component": "main-bot-chat",
    children: gGi(xeE, {
      confirmedAgentId: r.confirmedAgentId,
      conversations: n,
      draftRef: s,
      ready: r.ready,
      session: a,
      transcriptRef: r.transcriptRef,
      visible: i
    }, r.epoch)
  }), e[18] = r.confirmedAgentId, e[19] = r.epoch, e[20] = r.ready, e[21] = r.transcriptRef, e[22] = n, e[23] = a, e[24] = i, e[25] = l) : l = e[25], l;
}
var MtE = L({
  "main-bot-chat.react.js"() {
    "use strict";

    E(), nrn(), ytb(), Peb(), _tb(), yLc();
  }
});
function aOc(t, e) {
  return t?.harness === e?.harness && t?.agentId === e?.agentId;
}
var Stb = L({
  "main-bot-conversation-id.js"() {
    "use strict";

    E();
  }
});
function DtE(t) {
  const e = t.get(vGi, qo.APPLICATION);
  if (e === void 0) {
    const n = t.get(lOc, qo.APPLICATION);
    return n === void 0 || n.length === 0 ? void 0 : {
      harness: "bot",
      agentId: n
    };
  }
  return ktb(e);
}
function NtE(t, e) {
  const n = t.get(vGi, qo.APPLICATION);
  n !== void 0 && aOc(ktb(n), e) || (t.store(vGi, JSON.stringify({
    harness: e.harness,
    agentId: e.agentId
  }), qo.APPLICATION, qg.MACHINE), t.remove(lOc, qo.APPLICATION));
}
function ktb(t) {
  try {
    return LtE(JSON.parse(t));
  } catch {
    return;
  }
}
function LtE(t) {
  if (typeof t != "object" || t === null) return;
  const {
    harness: e,
    agentId: n
  } = t;
  return (e === "bot" || e === "project") && typeof n == "string" && n.length > 0 ? {
    harness: e,
    agentId: n
  } : void 0;
}
var vGi,
  lOc,
  wtb = L({
    "main-bot-agent-storage.js"() {
      "use strict";

      E(), fu(), Stb(), vGi = "glass.mainBot.conversation", lOc = "glass.mainBot.agentId";
    }
  });
function OtE(t) {
  const {
    scheme: e
  } = st.parse(t);
  return e === Mt.http || e === Mt.https;
}
function Ctb(t) {
  const e = P6i({
      linkServices: t,
      openFile: () => Promise.resolve()
    }),
    n = (i, r) => {
      if (OtE(i) && uX(i) === void 0) {
        wie(t.openerService, i, {
          openExternal: !0
        });
        return;
      }
      e.open(i, r);
    };
  return {
    onLinkClick: n,
    renderMarkdownLinkContent: Ttb,
    userMessageActions: {
      onMentionChipAction: (i, r) => {
        i.kind === "openBrowserTab" && n(i.url, {
          button: 0,
          altKey: !1,
          ctrlKey: r?.ctrlKey ?? !1,
          metaKey: r?.metaKey ?? !1
        });
      }
    }
  };
}
var Ttb,
  Etb = L({
    "main-bot-links.js"() {
      "use strict";

      E(), Yi(), Sn(), Cut(), FEt(), e6i(), R2(), XZ_(), Ttb = (t, e) => aLn(t, e, {
        renderAgentChipIcon: YZ_,
        showLinkFavicons: !0
      });
    }
  }),
  tGs,
  FtE = L({
    "main-bot-project-artifacts.js"() {
      "use strict";

      E(), qn(), Ve(), kt(), PVl(), m6i(), OQt(), wat(), Ug(), tGs = class extends at {
        constructor(t, e) {
          super(), this.artifactCacheService = t, this.instantiationService = e, this.openViewer = this._register(new ei()), this.componentsByProject = new Map();
        }
        markdownComponentsFor(t, e) {
          const n = this.componentsByProject.get(t);
          if (n?.copyToClipboard === e) return n.components;
          const i = this.createMarkdownComponents(t, e);
          return this.componentsByProject.set(t, {
            copyToClipboard: e,
            components: i
          }), i;
        }
        createMarkdownComponents(t, e) {
          const n = this.artifactCacheService;
          return G8l({
            resolveUrlReactive: new W4(i => n.resolveArtifactUrl(t, i)),
            fetchBytesReactive: new W4((i, r) => n.fetchArtifactBytes(t, i, r)),
            getBytesReactive: new W4(i => n.getArtifactBytes(t, i)),
            enableLocalImageRouting: !0,
            copyToClipboard: e,
            onView: (i, r) => {
              this.openViewer.value = RVl({
                bcId: t,
                images: i.map(s => ({
                  src: s.resolvedUrl,
                  alt: s.alt,
                  path: s.artifactPath
                })),
                initialIndex: r,
                instantiationService: this.instantiationService,
                portalElement: al().document.body
              });
            },
            onPlay: (i, r, s) => {
              LQt({
                videoUrl: i,
                chapters: r,
                title: s.split(/[/\\]/).pop() || s,
                portalElement: al().document.body
              });
            }
          });
        }
      }, tGs = Ae([F(0, Zqe), F(1, _n)], tGs);
    }
  });
function BtE(t) {
  let e = cOc.get(t);
  if (e === void 0) {
    const n = t.createInstance(mGi);
    e = t.createInstance(_Gi, feb(t), n), cOc.set(t, e);
  }
  return e;
}
var _Gi,
  cOc,
  UtE = L({
    "main-bot-conversations.js"() {
      "use strict";

      E(), Ve(), kt(), Dp(), _I(), Bb(), fu(), wtb(), JWi(), etb(), Etb(), FtE(), NLc(), _Gi = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this.botService = t, this.projectService = e, this.storageService = o, this._register(t), this._register(e), this.harnesses = {
            bot: t,
            project: e
          }, this.botHarness = t, this.projectHarness = e, this.links = Ctb({
            commandService: n,
            environmentService: i,
            openerService: r
          }), this.projectArtifacts = this._register(s.createInstance(tGs));
        }
        ensure() {
          if (this.ensurePromise === void 0) {
            const t = mWs(this.ensureOnce());
            this.ensurePromise = t, t.then(({
              harness: e,
              agentId: n
            }) => {
              this.ensurePromise === t && !this._store.isDisposed && NtE(this.storageService, {
                harness: e,
                agentId: n
              });
            }, () => {});
          }
          return this.ensurePromise;
        }
        async ensureOnce() {
          const t = await this.projectService.ensure();
          if (t !== void 0) return {
            harness: "project",
            agentId: t,
            avatarShape: "",
            avatarColor: ""
          };
          const e = await this.botService.ensure();
          return {
            harness: "bot",
            agentId: e.agentId,
            avatarShape: e.avatarShape,
            avatarColor: e.avatarColor
          };
        }
        forgetEnsure() {
          this.ensurePromise = void 0;
        }
        openTranscript(t) {
          return this.harnesses[t.harness].openTranscript(t.agentId);
        }
        releaseTranscript(t) {
          this.harnesses[t.harness].releaseTranscript(t.agentId);
        }
        forgetUser() {
          this.botService.forgetUser(), this.projectService.forgetUser(), this.ensurePromise = void 0;
        }
      }, _Gi = Ae([F(2, iu), F(3, jC), F(4, eb), F(5, _n), F(6, Vu)], _Gi), cOc = new WeakMap();
    }
  }),
  nGs,
  Itb,
  xtb = L({
    "colors.ts"() {
      "use strict";

      E(), nGs = [{
        id: "black",
        label: "Black",
        value: "#000"
      }, {
        id: "brown",
        label: "Brown",
        value: "#936439"
      }, {
        id: "red",
        label: "Red",
        value: "#FF263C"
      }, {
        id: "orange",
        label: "Orange",
        value: "#FF6700"
      }, {
        id: "yellow",
        label: "Yellow",
        value: "#FF9800"
      }, {
        id: "green",
        label: "Green",
        value: "#00C972"
      }, {
        id: "cyan",
        label: "Cyan",
        value: "#00BCA6"
      }, {
        id: "blue",
        label: "Blue",
        value: "#1084FE"
      }, {
        id: "violet",
        label: "Violet",
        value: "#9159FE"
      }, {
        id: "magenta",
        label: "Magenta",
        value: "#FF309B"
      }, {
        id: "gray",
        label: "Gray",
        value: "#777777"
      }], Itb = nGs.filter(t => t.id !== "black");
    }
  }),
  Atb,
  Rtb,
  jtE,
  $tE,
  HtE = L({
    "mark-deal.ts"() {
      "use strict";

      E(), xtb(), Atb = ["blob", "pebble", "bean", "egg", "squircle", "tablet", "capsule", "cylinder", "hex", "gem", "crystal", "wedge", "shield", "dome", "arch", "cloud", "teardrop", "leaf", "square", "sparkle", "clover", "flower", "heart", "house", "star"], Rtb = [...Atb], jtE = nGs.map(({
        id: t
      }) => t), $tE = Itb.map(({
        id: t
      }) => t);
    }
  });
function Ptb(t, e) {
  return Mtb[t][e];
}
var Mtb,
  WtE = L({
    "recipe-ink.ts"() {
      "use strict";

      E(), Mtb = {
        black: {
          light: "#000000",
          dark: "#FFFFFF"
        },
        brown: {
          light: "#A27952",
          dark: "#855C36"
        },
        red: {
          light: "#FF3E51",
          dark: "#E02135"
        },
        orange: {
          light: "#FF781C",
          dark: "#FF6700"
        },
        yellow: {
          light: "#FFAF38",
          dark: "#FF9800"
        },
        green: {
          light: "#00C972",
          dark: "#009957"
        },
        cyan: {
          light: "#1CC3B0",
          dark: "#00A592"
        },
        blue: {
          light: "#2A92FE",
          dark: "#0E74E0"
        },
        violet: {
          light: "#A97EFE",
          dark: "#804EE0"
        },
        magenta: {
          light: "#FF5EB1",
          dark: "#E02A88"
        },
        gray: {
          light: "#959595",
          dark: "#777777"
        }
      };
    }
  }),
  Dtb = L({
    "index.ts"() {
      E(), HtE(), xtb(), WtE();
    }
  }),
  bGi,
  yGi,
  Ntb,
  uOc,
  mx,
  SGi,
  cfe,
  kGi,
  Ltb,
  iGs = L({
    "motion.ts"() {
      "use strict";

      E(), bGi = t => ({
        x: t,
        v: 0,
        t
      }), yGi = (t, e, n, i) => {
        t.v += (-2 * n * e * t.v - e * e * (t.x - t.t)) * i, t.x += t.v * i, (!Number.isFinite(t.x) || !Number.isFinite(t.v)) && (t.x = t.t, t.v = 0);
      }, Ntb = 1 / 120, uOc = t => Math.max(1, Math.ceil(t / Ntb)), mx = (t, e, n) => Math.min(n, Math.max(e, t)), SGi = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, cfe = t => 1 - Math.pow(1 - t, 3), kGi = t => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2), Ltb = t => t * t * (3 - 2 * t);
    }
  });
function Otb(t, e, n) {
  const i = 1 - t;
  return 3 * i * i * t * e + 3 * i * t * t * n + t * t * t;
}
function GtE(t, e, n) {
  const i = 1 - t;
  return 3 * i * i * e + 6 * i * t * (n - e) + 3 * t * t * (1 - n);
}
function dOc(t, e) {
  const [n, i, r, s] = e;
  let o = t;
  for (let a = 0; a < 8; a++) {
    const l = Otb(o, n, r) - t,
      c = GtE(o, n, r);
    if (Math.abs(l) < 1e-6 || Math.abs(c) < 1e-6) break;
    o = Math.min(1, Math.max(0, o - l / c));
  }
  return Otb(o, i, s);
}
function rGs(t) {
  const e = Math.min(1, Math.max(0, t));
  return e * e * (3 - 2 * e);
}
function hOc(t, e) {
  const i = Math.min(.28, (t ? jtb : Utb) / Math.max(e, .05)),
    r = (1 - i) * .42;
  return {
    u1: r,
    u2: r + i
  };
}
function qtE(t) {
  const e = Math.min(1, Math.max(0, t));
  if (e < .7) {
    const n = e / .7;
    return (1 - (1 - n) * (1 - n)) * aGs;
  }
  return aGs + (1 - aGs) * rGs((e - .7) / .3);
}
function ztE(t, {
  u1: e,
  u2: n
}) {
  return t < e ? rGs(t / e) : t <= n ? 1 : 1 - rGs((t - n) / Math.max(1e-6, 1 - n));
}
var prn,
  Ftb,
  Btb,
  sGs,
  oGs,
  Utb,
  jtb,
  aGs,
  pOc = L({
    "ease.ts"() {
      "use strict";

      E(), prn = [.42, 0, .58, 1], Ftb = [.4, .06, .18, 1], Btb = .28, sGs = .35, oGs = .26, Utb = 4.25 / 60, jtb = 2 / 60, aGs = 1.06;
    }
  });
function mOc(t, e) {
  return [t[0] * e[0] - t[1] * e[1] - t[2] * e[2] - t[3] * e[3], t[0] * e[1] + t[1] * e[0] + t[2] * e[3] - t[3] * e[2], t[0] * e[2] - t[1] * e[3] + t[2] * e[0] + t[3] * e[1], t[0] * e[3] + t[1] * e[2] - t[2] * e[1] + t[3] * e[0]];
}
function lGs(t, e) {
  const n = Math.sin(e / 2);
  return [Math.cos(e / 2), t[0] * n, t[1] * n, t[2] * n];
}
function VtE(t) {
  const e = Math.hypot(t[0], t[1], t[2], t[3]) || 1;
  return [t[0] / e, t[1] / e, t[2] / e, t[3] / e];
}
function KtE(t, e) {
  const n = 1 + (t[0] * e[0] + t[1] * e[1] + t[2] * e[2]);
  return VtE([n, t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]);
}
function s8n(t) {
  const [e, n, i, r] = t;
  return [1 - 2 * (i * i + r * r), 2 * (n * i - e * r), 2 * (n * r + e * i), 2 * (n * i + e * r), 1 - 2 * (n * n + r * r), 2 * (i * r - e * n), 2 * (n * r - e * i), 2 * (i * r + e * n), 1 - 2 * (n * n + i * i)];
}
function YtE(t, e, n) {
  return mOc(lGs([0, 0, 1], n), mOc(lGs([0, 1, 0], e), lGs([1, 0, 0], t)));
}
function $tb(t) {
  const e = t[0],
    n = t[3],
    i = t[5],
    r = t[4],
    s = t[6],
    o = t[7],
    a = t[8],
    l = Math.max(-1, Math.min(1, -s)),
    c = Math.asin(l);
  return Math.abs(l) > .999999 ? [Math.atan2(-i, r), c, 0] : [Math.atan2(o, a), c, Math.atan2(n, e)];
}
function XtE(t) {
  return $tb(s8n(t));
}
function BXe(t, e) {
  return [t[0] * e[0] + t[1] * e[1] + t[2] * e[2], t[3] * e[0] + t[4] * e[1] + t[5] * e[2], t[6] * e[0] + t[7] * e[1] + t[8] * e[2]];
}
var LDt,
  o8n = L({
    "math.ts"() {
      "use strict";

      E(), LDt = Math.PI / 180;
    }
  });
function cGs(t) {
  const e = Math.hypot(t[0], t[1], t[2]) || 1;
  return [t[0] / e, t[1] / e, t[2] / e];
}
var fOc,
  uGs,
  Htb,
  a8n,
  Wtb,
  Gtb,
  gOc,
  vOc = L({
    "capsules.ts"() {
      "use strict";

      E(), o8n(), fOc = .1305, uGs = [{
        A: [.01722, .45638, .88962],
        B: [.186, .20949, .95996],
        N: [.82924, .4906, -.26773]
      }, {
        A: [.48863, .67924, .54762],
        B: [.65674, .43195, .61815],
        N: [.60389, .18972, -.77416]
      }], Htb = (() => {
        let t = [0, 0, 0];
        for (const {
          A: e,
          B: n
        } of uGs) {
          const i = cGs([e[0] + n[0], e[1] + n[1], e[2] + n[2]]);
          t = [t[0] + i[0], t[1] + i[1], t[2] + i[2]];
        }
        return cGs(t);
      })(), a8n = (() => {
        const t = KtE(Htb, [0, 0, 1]),
          e = s8n(t);
        let n = 0,
          i = 0;
        for (const {
          A: o,
          B: a
        } of uGs) {
          const l = BXe(e, [a[0] - o[0], a[1] - o[1], a[2] - o[2]]);
          n += l[0], i += l[1];
        }
        const r = Math.atan2(i, n),
          s = ((Math.PI / 2 - r + Math.PI / 2) % Math.PI + Math.PI) % Math.PI - Math.PI / 2;
        return mOc(lGs([0, 0, 1], s), t);
      })(), Wtb = (() => {
        const t = s8n(a8n);
        return uGs.map(({
          A: e,
          B: n,
          N: i
        }) => ({
          A: BXe(t, e),
          B: BXe(t, n),
          N: BXe(t, i)
        }));
      })(), Gtb = [a8n[0], -a8n[1], -a8n[2], -a8n[3]], gOc = (() => {
        const t = ({
            A: i,
            B: r
          }) => {
            const s = cGs([i[0] + r[0], i[1] + r[1], i[2] + r[2]]),
              o = r[0] * s[0] + r[1] * s[1] + r[2] * s[2];
            let a = cGs([r[0] - o * s[0], r[1] - o * s[1], r[2] - o * s[2]]);
            a[1] < 0 && (a = [-a[0], -a[1], -a[2]]);
            let l = [s[1] * a[2] - s[2] * a[1], s[2] * a[0] - s[0] * a[2], s[0] * a[1] - s[1] * a[0]];
            return l[0] * s[0] < 0 && (l = [-l[0], -l[1], -l[2]]), {
              M: s,
              T: a,
              C: l
            };
          },
          [e, n] = Wtb;
        if (e == null || n == null) throw new Error("Motion Lab defines exactly two eye capsules");
        return [t(e), t(n)];
      })();
    }
  }),
  qtb,
  ztb,
  Vtb = L({
    "types.ts"() {
      "use strict";

      E(), qtb = ["sphere", "cloud", "square", "sparkle", "clover", "heartChubby", "starFlower", "teardrop", "tablet", "wedge", "house", "star6", "pebble", "bean", "egg", "squircle", "capsule", "cylinder", "hex", "gem", "crystal", "shield", "dome", "arch", "leaf"], ztb = ["neutral", "happy", "surprised", "sad", "sleepy", "squinted", "calm", "inspecting", "confused"];
    }
  });
function dGs(t, e) {
  return [t[e * 6], t[e * 6 + 1]];
}
function hGs(t, e, n) {
  const i = n ? 4 : 2;
  return [t[e * 6] + t[e * 6 + i], t[e * 6 + 1] + t[e * 6 + i + 1]];
}
function Ktb(t) {
  const e = Ytb + 1 >> 1,
    n = [],
    i = (r, s, o, a, l) => {
      for (let c = l; c < e; c++) {
        const u = c / (e - 1),
          d = 1 - u,
          h = d * d * d,
          p = 3 * d * d * u,
          f = 3 * d * u * u,
          g = u * u * u;
        n.push([h * r[0] + p * s[0] + f * o[0] + g * a[0], h * r[1] + p * s[1] + f * o[1] + g * a[1]]);
      }
    };
  return i(dGs(t, 0), hGs(t, 0, !0), hGs(t, 1, !1), dGs(t, 1), 0), i(dGs(t, 1), hGs(t, 1, !0), hGs(t, 2, !1), dGs(t, 2), 1), n;
}
function QtE({
  p0: t,
  p1: e,
  p2: n,
  isArc: i
}) {
  const [r, s] = t,
    [o, a] = e,
    [l, c] = n,
    u = new Array(Xtb).fill(0),
    d = (b, y) => {
      u[b * 6] = y[0], u[b * 6 + 1] = y[1];
    },
    h = (b, y) => {
      u[b * 6 + 2] = y[0] - u[b * 6], u[b * 6 + 3] = y[1] - u[b * 6 + 1];
    },
    p = (b, y) => {
      u[b * 6 + 4] = y[0] - u[b * 6], u[b * 6 + 5] = y[1] - u[b * 6 + 1];
    };
  if (i) {
    const b = 2 * (r * (a - c) + o * (c - s) + l * (s - a));
    if (Math.abs(b) > 1e-9) {
      const S = r * r + s * s,
        k = o * o + a * a,
        w = l * l + c * c,
        T = (S * (a - c) + k * (c - s) + w * (s - a)) / b,
        I = (S * (l - o) + k * (r - l) + w * (o - r)) / b,
        A = Math.hypot(r - T, s - I),
        P = Math.atan2(s - I, r - T),
        M = Math.atan2(c - I, l - T),
        N = Math.atan2(a - I, o - T),
        O = Math.PI * 2,
        U = (M - P + O) % O,
        $ = (N - P + O) % O <= U ? U : U - O,
        H = Y => [T + A * Math.cos(Y), I + A * Math.sin(Y)],
        W = Y => [-Math.sin(Y), Math.cos(Y)],
        z = $ / 2,
        K = 4 / 3 * Math.tan(z / 4) * A,
        G = [P, P + z, P + $];
      for (let Y = 0; Y < 3; Y++) {
        const Q = H(G[Y]),
          X = W(G[Y]);
        d(Y, Q), Y > 0 && h(Y, [Q[0] - K * X[0], Q[1] - K * X[1]]), Y < 2 && p(Y, [Q[0] + K * X[0], Q[1] + K * X[1]]);
      }
      return u;
    }
    const y = [(r + l) / 2, (s + c) / 2];
    return d(0, [r, s]), d(1, y), d(2, [l, c]), p(0, [r + (y[0] - r) / 3, s + (y[1] - s) / 3]), h(1, [y[0] - (y[0] - r) / 3, y[1] - (y[1] - s) / 3]), p(1, [y[0] + (l - y[0]) / 3, y[1] + (c - y[1]) / 3]), h(2, [l - (l - y[0]) / 3, c - (c - y[1]) / 3]), u;
  }
  const f = [(r + o) / 2, (s + a) / 2],
    g = [(o + l) / 2, (a + c) / 2],
    _ = [(f[0] + g[0]) / 2, (f[1] + g[1]) / 2];
  return d(0, [r, s]), d(1, _), d(2, [l, c]), p(0, [r + 2 / 3 * (f[0] - r), s + 2 / 3 * (f[1] - s)]), h(1, [_[0] + 2 / 3 * (f[0] - _[0]), _[1] + 2 / 3 * (f[1] - _[1])]), p(1, [_[0] + 2 / 3 * (g[0] - _[0]), _[1] + 2 / 3 * (g[1] - _[1])]), h(2, [l + 2 / 3 * (g[0] - l), c + 2 / 3 * (g[1] - c)]), u;
}
function wGi(t, e, n, i, r) {
  const s = QtE(i);
  return {
    off: t,
    tilt: e,
    wid: n,
    lidY: 1,
    oval: r,
    ovalMix: 0,
    pts: Ktb(s),
    path: s,
    fillRing: null
  };
}
function _Oc(t, e, n, i, r) {
  const s = Math.max(0, (e - t) / 2),
    o = n * Math.PI / 180,
    a = Math.sin(o) * s,
    l = Math.cos(o) * s;
  return wGi(i, r, t / 2, {
    p0: [-a, -l],
    p1: [0, 0],
    p2: [a, l],
    isArc: !1
  }, [0, 0]);
}
function l8n(t, e, n, i) {
  return _Oc(t, e, n, [i, 0], 0);
}
function ZtE(t, e, n) {
  const i = {
    p0: [-t, 0],
    p1: [0, 0],
    p2: [t, 0],
    isArc: !1
  };
  return wGi([n, 0], 0, e, i, [t, e]);
}
function ODt(t) {
  return [t, t];
}
function JtE(t) {
  return ztb.some(e => e === t);
}
function enE(t) {
  const e = t.trim().toLowerCase(),
    n = Qtb.get(e) ?? e;
  return JtE(n) ? n : "neutral";
}
function CGi(t) {
  return Ztb.has(t);
}
function tnE(t) {
  return !CGi(t) && !FDt[t].some(lpt);
}
function D3e(t, e) {
  return [e(t[0], 0), e(t[1], 1)];
}
function UXe(t) {
  return {
    ...t,
    ovalMix: 0
  };
}
function lpt(t) {
  return t.oval[0] > 1e-4 && t.oval[1] > 1e-4;
}
function pGs(t) {
  if (lpt(t) || t.pts.length < 3) return !1;
  const e = t.pts[0],
    n = t.pts[t.pts.length - 1],
    i = n[0] - e[0],
    r = n[1] - e[1],
    s = i * i + r * r;
  if (s < 1e-8) return !1;
  let o = 0;
  for (const a of t.pts) {
    const l = ((a[0] - e[0]) * i + (a[1] - e[1]) * r) / s,
      c = e[0] + l * i,
      u = e[1] + l * r,
      d = Math.hypot(a[0] - c, a[1] - u);
    d > o && (o = d);
  }
  return o > Math.max(.012, t.wid * .2);
}
var c8n,
  Ytb,
  Xtb,
  Qtb,
  Ztb,
  FDt,
  mGs = L({
    "eyes.ts"() {
      "use strict";

      E(), vOc(), Vtb(), c8n = .26, Ytb = 21, Xtb = 18, Qtb = new Map([["thinking", "sad"], ["strange", "inspecting"], ["angry", "neutral"], ["inspect", "inspecting"], ["squint", "squinted"], ["idle", "neutral"], ["smile", "happy"], ["sleep", "sleepy"]]), Ztb = new Set(["sad", "happy", "confused", "squinted", "sleepy"]), FDt = {
        neutral: ODt(l8n(c8n, .57, 0, 0)),
        happy: ODt(wGi([.03, .03], 0, fOc, {
          p0: [.16, -.04],
          p1: [0, .12],
          p2: [-.16, -.04],
          isArc: !0
        }, [0, 0])),
        surprised: ODt(l8n(.42, .86, 0, .03)),
        inspecting: [l8n(.54, .54, 0, .04), l8n(.36, .36, 0, .04)],
        sad: ODt(l8n(c8n, .5, -28, -.05)),
        sleepy: ODt(wGi([.01, 0], 0, c8n / 2, {
          p0: [-.11, .025],
          p1: [0, -.05],
          p2: [.11, .025],
          isArc: !1
        }, [0, 0])),
        squinted: ODt(l8n(c8n, .5, 90, .01)),
        calm: ODt(ZtE(.296, .247, .05)),
        confused: ODt(wGi([-.1, 0], 0, fOc, {
          p0: [.01, .16],
          p1: [-.17, 0],
          p2: [.01, -.16],
          isArc: !1
        }, [0, 0]))
      };
    }
  });
function u8n(t, e, n) {
  return t + (e - t) * n;
}
function fGs(t, e, n) {
  return [u8n(t[0], e[0], n), u8n(t[1], e[1], n)];
}
function Jtb(t, e, n) {
  if (t.length === 0) return [0, 0];
  if (t.length === 1 || n <= 1) return t[0];
  const i = e / (n - 1) * (t.length - 1),
    r = Math.min(Math.floor(i), t.length - 2);
  return fGs(t[r], t[r + 1], i - r);
}
function nnE(t, e, n) {
  const i = {
    off: fGs(t.off, e.off, n),
    tilt: u8n(t.tilt, e.tilt, n),
    wid: u8n(t.wid, e.wid, n),
    lidY: u8n(t.lidY, e.lidY, n),
    oval: fGs(t.oval, e.oval, n),
    ovalMix: 0,
    fillRing: null
  };
  if (t.path && e.path && t.path.length === e.path.length) {
    const o = e.path,
      a = t.path.map((l, c) => u8n(l, o[c], n));
    return {
      ...i,
      path: a,
      pts: Ktb(a)
    };
  }
  const r = Math.max(t.pts.length, e.pts.length, 2),
    s = [];
  for (let o = 0; o < r; o++) s.push(fGs(Jtb(t.pts, o, r), Jtb(e.pts, o, r), n));
  return {
    ...i,
    path: null,
    pts: s
  };
}
function gGs(t) {
  if (lpt(t)) {
    const [r, s] = t.oval;
    return {
      cx: t.off[0],
      cy: t.off[1],
      ang: r >= s ? Math.PI / 2 : 0,
      halfLen: Math.max(r, s),
      halfW: Math.min(r, s)
    };
  }
  const e = t.wid;
  if (t.pts.length < 2) return {
    cx: t.off[0],
    cy: t.off[1],
    ang: t.tilt,
    halfLen: e,
    halfW: e
  };
  const n = t.pts[0],
    i = t.pts[t.pts.length - 1];
  return {
    cx: t.off[0] + (n[0] + i[0]) / 2,
    cy: t.off[1] + (n[1] + i[1]) / 2,
    ang: Math.atan2(i[0] - n[0], i[1] - n[1]) + t.tilt,
    halfLen: Math.hypot(i[0] - n[0], i[1] - n[1]) / 2 + e,
    halfW: e
  };
}
function enb(t, e) {
  let n = e.ang - t.ang;
  for (; n > Math.PI / 2;) n -= Math.PI;
  for (; n < -Math.PI / 2;) n += Math.PI;
  return n;
}
function inE(t, e, n) {
  const r = Math.max(0, t - e),
    s = Math.max(0, Math.min(1, n)),
    o = [];
  for (let a = 0; a < 48; a++) {
    const l = a / 48 * Math.PI * 2,
      c = Math.cos(l),
      u = Math.sin(l),
      d = e * c,
      h = t * u,
      p = e / Math.max(Math.abs(c), 1e-6);
    let f;
    if (p * Math.abs(u) <= r + 1e-6 && Number.isFinite(p)) f = p;else {
      const y = (u >= 0 ? 1 : -1) * r * u,
        S = Math.max(0, y * y - r * r + e * e);
      f = y + Math.sqrt(S);
    }
    const g = f * c,
      _ = f * u;
    o.push([g + (d - g) * s, _ + (h - _) * s]);
  }
  return o;
}
function bOc(t, e, n, i) {
  return _Oc(Math.max(t, 1e-4), Math.max(e, t), 0, i, n);
}
function rnE(t, e, n) {
  if (n <= 1e-4) return UXe(t);
  if (n >= .995) return UXe(e);
  const i = gGs(t),
    r = gGs(e),
    s = enb(i, r),
    o = lpt(e),
    a = o ? 1 - (1 - n) ** 3 : n * n * n,
    l = i.ang + s * n,
    c = Math.max(i.halfLen + (r.halfLen - i.halfLen) * n, 1e-4),
    u = Math.max(i.halfW + (r.halfW - i.halfW) * n, 1e-4),
    d = lpt(t) ? 1 : 0,
    h = d + ((o ? 1 : 0) - d) * a,
    p = bOc(2 * u, 2 * c, l, [i.cx + (r.cx - i.cx) * n, i.cy + (r.cy - i.cy) * n]),
    f = h > 1e-4;
  return {
    ...p,
    oval: f ? [u, c] : p.oval,
    ovalMix: f ? h : 0,
    fillRing: inE(c, u, h)
  };
}
function snE(t, e, n) {
  if (n >= 1 - 1e-4) return UXe(e);
  const i = gGs(t),
    r = gGs(e),
    s = i.ang + enb(i, r) * n,
    o = Math.max(1e-4, i.halfW + (r.halfW - i.halfW) * n),
    a = Math.max(0, i.halfLen - i.halfW) * (1 - n) + Math.max(0, r.halfLen - r.halfW) * n,
    l = [i.cx + (r.cx - i.cx) * n, i.cy + (r.cy - i.cy) * n];
  return _Oc(2 * o, 2 * (a + o), s * 180 / Math.PI, l, 0);
}
function onE(t) {
  const e = lpt(t);
  if (!(t.wid > 0) && !e) return null;
  const n = t.lidY,
    i = t.tilt * (180 / Math.PI);
  if (e) return {
    width: 2 * t.oval[0],
    height: 2 * t.oval[1] * n,
    tilt: i,
    cx: t.off[0],
    cy: t.off[1]
  };
  if (t.pts.length < 2) return null;
  const r = t.pts[0],
    s = t.pts[t.pts.length - 1],
    o = s[0] - r[0],
    a = s[1] - r[1],
    l = Math.hypot(o, a),
    c = 2 * t.wid;
  return {
    width: c,
    height: (l + c) * n,
    tilt: Math.atan2(o, a) * (180 / Math.PI) + i,
    cx: t.off[0] + (r[0] + s[0]) / 2,
    cy: t.off[1] + (r[1] + s[1]) / 2 * n
  };
}
function anE(t) {
  const e = onE(t);
  if (e == null) return {
    w: c8n,
    h: .57,
    cx: t.off[0],
    cy: t.off[1]
  };
  const n = e.tilt * Math.PI / 180,
    i = Math.abs(Math.cos(n)),
    r = Math.abs(Math.sin(n));
  return {
    w: e.width * i + e.height * r,
    h: e.width * r + e.height * i,
    cx: e.cx,
    cy: e.cy
  };
}
function lnE(t, e, n, i) {
  return e >= t ? bOc(t, e, 0, [n, i]) : bOc(e, t, Math.PI / 2, [n, i]);
}
function tnb(t, e) {
  if (e <= 0) return t;
  const n = Math.min(1, e),
    i = anE(t),
    r = Math.max(i.w, 1e-4),
    s = Math.max(i.h, r),
    o = r * snb;
  return lnE(r, s + (o - s) * n, i.cx, i.cy);
}
function cnE(t) {
  return {
    ...t,
    wid: 0,
    oval: [0, 0]
  };
}
function unE(t) {
  let e, n;
  if (lpt(t)) e = -t.oval[1], n = t.oval[1];else {
    let i = 1e9,
      r = -1e9;
    for (const s of t.pts) s[1] < i && (i = s[1]), s[1] > r && (r = s[1]);
    e = i - t.wid, n = r + t.wid;
  }
  return e + (1 - rnb) * (n - e);
}
function dnE(t) {
  if (t.pts.length < 2) return t;
  const e = t.pts[0],
    n = t.pts[t.pts.length - 1],
    i = n[0] - e[0],
    r = n[1] - e[1];
  if (Math.abs(r) < Math.abs(i)) return t;
  const s = Math.atan2(i, r);
  if (Math.abs(s) < 1e-5) return t;
  const o = Math.cos(s),
    a = Math.sin(s);
  return {
    ...t,
    tilt: t.tilt + s,
    pts: t.pts.map(l => [l[0] * o - l[1] * a, l[0] * a + l[1] * o])
  };
}
function nnb(t, e) {
  if (e === 0) return t;
  const n = dnE(t),
    i = Math.max(inb, 1 - e),
    r = unE(n) * (1 - i),
    s = Math.cos(-n.tilt),
    o = Math.sin(-n.tilt);
  return {
    ...n,
    off: [n.off[0] - o * r, n.off[1] + s * r],
    lidY: n.lidY * i
  };
}
function hnE(t, e, n, i) {
  if (e < .001) return t;
  const r = n.isFollowingTurn ? Math.min(1, Math.max(-1, i / onb)) : n.bias,
    [s, o] = FDt.inspecting,
    a = Math.max(1e-4, s.wid),
    l = Math.max(1e-4, o.wid),
    c = (1 + r) / 2,
    u = (d, h) => {
      const p = 1 + (h - 1) * e;
      return {
        ...UXe(d),
        wid: d.wid * p,
        pts: d.pts.map(f => [f[0] * p, f[1] * p])
      };
    };
  return [u(t[0], Math.pow(l / a, c)), u(t[1], Math.pow(a / l, c))];
}
var inb,
  rnb,
  snb,
  onb,
  anb = L({
    "eyes-morph.ts"() {
      "use strict";

      E(), mGs(), inb = .03, rnb = .6, snb = .42, onb = 20;
    }
  });
function lnb(t) {
  return t === "inspecting" ? 1 : 0;
}
function pnE(t, e, n) {
  return !(t.some(pGs) || e.some(pGs)) && (t.some(lpt) || e.some(lpt)) ? "oval" : n ? "spine" : "stadium";
}
function cnb(t) {
  return dOc(Math.min(Math.max(t.t / t.dur, 0), 1), Ftb);
}
function mnE() {
  let t = "neutral",
    e = D3e(FDt.neutral, UXe),
    n = 0,
    i = null;
  const r = () => {
      if (i == null) return e;
      if (i.kind === "blink") return i.from;
      if (i.kind === "morph") {
        const _ = Math.max(0, Math.min(1, cnb(i))),
          {
            from: b,
            to: y,
            path: S
          } = i;
        return S === "oval" ? D3e(b, (k, w) => rnE(k, y[w], _)) : S === "spine" ? D3e(b, (k, w) => nnE(k, y[w], _)) : D3e(b, (k, w) => snE(k, y[w], _));
      }
      const h = Math.min(i.t / i.dur, 1),
        {
          u1: p,
          u2: f
        } = hOc(!1, i.dur);
      if (h < p) return D3e(i.from, _ => nnb(_, rGs(h / p)));
      if (h <= f) return D3e(i.to, cnE);
      const g = qtE((h - f) / Math.max(1e-6, 1 - f));
      return D3e(i.to, _ => nnb(_, 1 - g));
    },
    s = () => {
      if (i == null) return n;
      if (i.kind === "blink") return i.fromInspect;
      const h = i.fromInspect,
        p = lnb(i.toName);
      if (i.kind === "morph") return h + (p - h) * cnb(i);
      const f = Math.min(i.t / i.dur, 1),
        {
          u1: g,
          u2: _
        } = hOc(!1, i.dur);
      return f <= g ? h : f < _ ? 0 : p;
    },
    o = h => {
      const p = D3e(r(), UXe),
        f = FDt[h],
        g = p.some(pGs) || f.some(pGs) || t === "sleepy" || h === "sleepy";
      i = {
        kind: "morph",
        path: pnE(p, f, g),
        fromInspect: s(),
        toName: h,
        from: p,
        to: f,
        t: 0,
        dur: Btb,
        isHeld: !1
      }, t = h;
    },
    a = h => {
      i = {
        kind: "lidMorph",
        fromInspect: s(),
        toName: h,
        from: D3e(r(), UXe),
        to: FDt[h],
        t: 0,
        dur: sGs,
        isHeld: !1
      }, t = h;
    },
    l = () => {
      i != null && !i.isHeld || (i = {
        kind: "blink",
        fromInspect: n,
        toName: t,
        from: D3e(e, UXe),
        to: FDt[t],
        t: 0,
        dur: oGs,
        isHeld: !1
      });
    },
    c = h => {
      h.name === t && (i == null || i.toName === h.name) || (h.isThroughBlink && !CGi(h.name) && !CGi(t) ? a(h.name) : o(h.name));
    },
    u = (h, p) => {
      p >= h.dur ? (e = D3e(h.to, UXe), n = lnb(h.toName), i = null) : i = p < 0 ? null : {
        ...h,
        t: p
      };
    },
    d = h => {
      i != null && (i = {
        ...i,
        isHeld: h
      });
    };
  return {
    get name() {
      return t;
    },
    get isMorphing() {
      return i != null && i.kind !== "blink" && !i.isHeld;
    },
    eyes: r,
    inspectWeight: s,
    blinkAmount() {
      if (i?.kind !== "blink" || i.isHeld) return null;
      const h = Math.min(i.t / i.dur, 1);
      return Math.min(1, Math.max(0, ztE(h, hOc(!0, i.dur))));
    },
    morph: o,
    lidMorph: a,
    blink: l,
    play: c,
    step(h) {
      i != null && !i.isHeld && u(i, i.t + h);
    },
    release() {
      d(!1);
    },
    seek(h, p) {
      t = "neutral", e = D3e(FDt.neutral, UXe), n = 0, i = null;
      let f = 0;
      const g = _ => {
        i != null && u(i, _ - f);
      };
      for (const _ of h) {
        if (_.t > p + 1e-9) break;
        g(_.t), c(_), f = _.t;
      }
      g(p), d(!0);
    }
  };
}
var fnE = L({
  "eyes-animator.ts"() {
    "use strict";

    E(), pOc(), mGs(), anb();
  }
});
function unb({
  poke: t,
  turns: e
}) {
  switch (t) {
    case "spin":
      return dnb + hnb * (e - 1);
    case "bounce":
      return pnb;
    case "nod":
      return fnb;
  }
}
function gnE(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 1,
    s = 1;
  for (const o of t) {
    const a = Math.min(1, o.t / unb(o));
    switch (o.poke) {
      case "spin":
        n += 180 * o.turns * (1 - Math.cos(Math.PI * a));
        break;
      case "nod":
        e += gnb * vGs(a, 0, 1);
        break;
      case "bounce":
        {
          const l = vGs(a, 0, .18) + vGs(a, .82, 1),
            c = vGs(a, .18, .82);
          i += mnb * Math.sin(Math.PI * mx((a - .14) / .72, 0, 1)), r *= 1 + .08 * l - .04 * c, s *= 1 - .1 * l + .06 * c;
          break;
        }
    }
  }
  return {
    pitch: e,
    yaw: n,
    lift: i,
    squash: [r, s]
  };
}
function vGs(t, e, n) {
  return t <= e || t >= n ? 0 : Math.sin(Math.PI * (t - e) / (n - e)) ** 2;
}
var dnb,
  hnb,
  pnb,
  mnb,
  fnb,
  gnb,
  vnE = L({
    "flourish.ts"() {
      "use strict";

      E(), iGs(), dnb = .9, hnb = .4, pnb = .62, mnb = .3, fnb = .5, gnb = 16;
    }
  });
function _nE(t) {
  return 1 - (1 - bnb) ** (t / ynb);
}
function vnb(t, e, n) {
  const i = t !== "sphere",
    r = knb[t] ?? 1;
  return {
    rx: -(i ? 19 : 14) * r * n,
    ry: (i ? 26 : 18) * r * e,
    px: (i ? .07 : .03) * e,
    py: (i ? .055 : .024) * n
  };
}
function _nb(t, e, n = wnb) {
  const i = Math.max(t.width, 1) * n,
    r = s => Math.max(-1, Math.min(1, s));
  return [r((e.x - (t.left + t.width / 2)) / i), r(-(e.y - (t.top + t.height / 2)) / i)];
}
var bnb,
  ynb,
  Snb,
  knb,
  wnb,
  yOc = L({
    "gaze.ts"() {
      "use strict";

      E(), bnb = .14, ynb = 1 / 60, Snb = .55, knb = {
        heartChubby: .6,
        wedge: .55
      }, wnb = 2;
    }
  });