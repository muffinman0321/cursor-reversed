function UBT({
  eventKey: t,
  noticeEventKey: e,
  tray: n
}) {
  const i = n?.answersPublish === !0 ? n : void 0,
    r = n?.answersPublish === !1 ? n : void 0;
  return {
    gate: {
      announcement: i?.title,
      available: i !== void 0,
      content: i === void 0 ? null : Lin(kG_, {
        ...i
      }),
      eventKey: t,
      id: "new-repo-flow-gate",
      presentation: {
        closeBehavior: {
          type: "locked"
        },
        type: "blocking"
      }
    },
    notice: BBT({
      announcement: r?.title,
      available: r !== void 0,
      content: r === void 0 ? null : Lin(kG_, {
        ...r
      }),
      eventKey: e,
      onDismiss: r?.onDismiss
    })
  };
}
function kG_(t) {
  const e = FBT(35),
    {
      title: n,
      bodyMarkdown: i,
      buttons: r,
      onDismiss: s,
      primaryButtonState: o,
      checkingLabel: a,
      onTryAgain: l,
      showTeamHobbyWarning: c
    } = t,
    u = o === void 0 ? "idle" : o,
    d = a === void 0 ? "Checking..." : a,
    h = c === void 0 ? !1 : c,
    p = r.findIndex($BT),
    f = p >= 0 ? p : r.length > 0 ? 0 : -1;
  let g;
  e[0] !== f ? (g = (M, N) => N !== f && M.style === "leading", e[0] = f, e[1] = g) : g = e[1];
  const _ = r.findIndex(g),
    b = f >= 0 ? r[f] : void 0,
    y = _ >= 0 ? r[_] : void 0;
  let S, k, w;
  if (e[2] !== i || e[3] !== r || e[4] !== _ || e[5] !== f || e[6] !== h) {
    let M;
    e[10] !== _ || e[11] !== f ? (M = (j, $) => $ !== f && $ !== _, e[10] = _, e[11] = f, e[12] = M) : M = e[12];
    const N = r.filter(M);
    let O;
    e[13] !== i || e[14] !== h ? (O = h ? `${i.trimEnd()}\\
${wG_}` : i, e[13] = i, e[14] = h, e[15] = O) : O = e[15];
    const U = O;
    S = bCn, e[16] !== U ? (k = Lin(hT, {
      size: "sm",
      children: U
    }), e[16] = U, e[17] = k) : k = e[17], w = N.length > 0 ? N.map(jBT) : void 0, e[2] = i, e[3] = r, e[4] = _, e[5] = f, e[6] = h, e[7] = S, e[8] = k, e[9] = w;
  } else S = e[7], k = e[8], w = e[9];
  let T;
  e[18] !== s ? (T = s !== void 0 ? {
    onClick: s,
    "aria-label": "Dismiss"
  } : void 0, e[18] = s, e[19] = T) : T = e[19];
  let I;
  e[20] !== y ? (I = y !== void 0 ? Lin(Fn, {
    onClick: y.onClick,
    size: "sm",
    children: y.label
  }) : void 0, e[20] = y, e[21] = I) : I = e[21];
  let A;
  e[22] !== d || e[23] !== l || e[24] !== b || e[25] !== u ? (A = b !== void 0 ? Lin(Fn, {
    disabled: u === "checking",
    onClick: u === "retry" && l !== void 0 ? l : b.onClick,
    size: "sm",
    variant: "primary",
    children: u === "checking" ? d : u === "retry" ? "Try again" : b.label
  }) : void 0, e[22] = d, e[23] = l, e[24] = b, e[25] = u, e[26] = A) : A = e[26];
  let P;
  return e[27] !== S || e[28] !== k || e[29] !== w || e[30] !== T || e[31] !== I || e[32] !== A || e[33] !== n ? (P = Lin(S, {
    body: k,
    cancelAction: w,
    dismissAction: T,
    leadingAction: I,
    submitAction: A,
    title: n
  }), e[27] = S, e[28] = k, e[29] = w, e[30] = T, e[31] = I, e[32] = A, e[33] = n, e[34] = P) : P = e[34], P;
}
function jBT(t, e) {
  return Lin(Fn, {
    onClick: t.onClick,
    size: "sm",
    variant: t.style === "secondary" ? "secondary" : void 0,
    children: t.label
  }, `${e}-${t.label}`);
}
function $BT(t) {
  return t.style === "primary";
}
var wG_,
  HBT = L({
    "new-repo-flow-tray.react.js"() {
      "use strict";

      E(), Rt(), wG_ = "Vercel Hobby teams can't be used to publish from your Cursor team";
    }
  });
function WBT(t) {
  const e = t.toLowerCase(),
    n = CG_.get(e);
  return n !== void 0 ? n : t.charAt(0).toUpperCase() + t.slice(1);
}
function GBT(t) {
  return t.replace(/[_/.-]+/g, " ").trim().split(/\s+/).filter(Boolean).map(WBT).join(" ");
}
var CG_,
  qBT = L({
    "skill-pill-utils.js"() {
      "use strict";

      E(), CG_ = new Map([["api", "API"], ["apm", "APM"], ["ar", "AR"], ["aws", "AWS"], ["cdn", "CDN"], ["cd", "CD"], ["ci", "CI"], ["cli", "CLI"], ["cors", "CORS"], ["cpu", "CPU"], ["crm", "CRM"], ["csrf", "CSRF"], ["csp", "CSP"], ["csv", "CSV"], ["db", "DB"], ["dbt", "dbt"], ["dd", "DD"], ["ddos", "DDoS"], ["dom", "DOM"], ["dns", "DNS"], ["dx", "DX"], ["e2e", "E2E"], ["etag", "ETag"], ["fd", "FD"], ["fs", "FS"], ["gpu", "GPU"], ["grpc", "gRPC"], ["gtm", "GTM"], ["html", "HTML"], ["http", "HTTP"], ["https", "HTTPS"], ["iam", "IAM"], ["i18n", "i18n"], ["ide", "IDE"], ["ip", "IP"], ["ipc", "IPC"], ["json", "JSON"], ["jwt", "JWT"], ["kpi", "KPI"], ["ldap", "LDAP"], ["llm", "LLM"], ["lsp", "LSP"], ["mcp", "MCP"], ["ml", "ML"], ["mru", "MRU"], ["mtls", "mTLS"], ["ocr", "OCR"], ["oap", "OAP"], ["oauth", "OAuth"], ["oci", "OCI"], ["oom", "OOM"], ["os", "OS"], ["otp", "OTP"], ["pci", "PCI"], ["pdf", "PDF"], ["pii", "PII"], ["pr", "PR"], ["prd", "PRD"], ["qa", "QA"], ["rag", "RAG"], ["rfc", "RFC"], ["rest", "REST"], ["rl", "RL"], ["rsc", "RSC"], ["rpc", "RPC"], ["rss", "RSS"], ["s3", "S3"], ["saml", "SAML"], ["seo", "SEO"], ["sdk", "SDK"], ["sla", "SLA"], ["slo", "SLO"], ["sse", "SSE"], ["sql", "SQL"], ["ssh", "SSH"], ["ssl", "SSL"], ["sso", "SSO"], ["svg", "SVG"], ["tcp", "TCP"], ["tdd", "TDD"], ["tls", "TLS"], ["ttl", "TTL"], ["ui", "UI"], ["udp", "UDP"], ["uri", "URI"], ["url", "URL"], ["uuid", "UUID"], ["ux", "UX"], ["vm", "VM"], ["vpc", "VPC"], ["vpn", "VPN"], ["vr", "VR"], ["wasm", "WASM"], ["wcag", "WCAG"], ["wsl", "WSL"], ["xss", "XSS"], ["xml", "XML"], ["yaml", "YAML"]]);
    }
  });
import { c as zBT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as VBT } from "./react-runtime/react/esm-index-production.js";
import { jsx as npt, jsxs as KBT } from "./react-runtime/react/esm-jsx-runtime-production.js";
var TG_,
  YBT = L({
    "pinned-skill-pill.react.js"() {
      "use strict";

      E(), Rt(), lp(), Ri(), Lt(), bre(), qBT(), TG_ = VBT(function (e) {
        const n = zBT(29),
          {
            skill: i,
            onDispatch: r,
            onUnpin: s,
            onOpenFile: o
          } = e;
        let a;
        n[0] !== r || n[1] !== o || n[2] !== i.id ? (a = A => {
          if ((vr ? A.metaKey : A.ctrlKey) && o) {
            A.preventDefault(), o(i.id);
            return;
          }
          r(i.id);
        }, n[0] = r, n[1] = o, n[2] = i.id, n[3] = a) : a = n[3];
        const l = a;
        let c;
        n[4] !== s || n[5] !== i.id ? (c = () => {
          s(i.id);
        }, n[4] = s, n[5] = i.id, n[6] = c) : c = n[6];
        const u = c;
        let d;
        n[7] !== i.label ? (d = GBT(i.label), n[7] = i.label, n[8] = d) : d = n[8];
        const h = d,
          p = i.description !== void 0 && i.description.length > 0;
        let f;
        n[9] !== h ? (f = npt("span", {
          children: h
        }), n[9] = h, n[10] = f) : f = n[10];
        let g;
        if (n[11] !== l || n[12] !== i.id || n[13] !== i.label || n[14] !== f) {
          const A = npt(qF, {
            "aria-label": i.label,
            className: "agent-panel-pinned-skill-pill",
            "data-skill-id": i.id,
            onClick: l,
            children: f
          });
          g = npt(vl.Trigger, {
            children: A
          }), n[11] = l, n[12] = i.id, n[13] = i.label, n[14] = f, n[15] = g;
        } else g = n[15];
        const _ = g;
        let b;
        n[16] !== _ || n[17] !== p || n[18] !== i.description || n[19] !== i.label ? (b = p ? npt(vB, {
          "aria-label": D("glass.pinnedSkill.previewAria", "{0} skill details", i.label),
          content: npt(Dat, {
            description: i.description,
            title: i.label
          }),
          children: npt("span", {
            children: _
          })
        }) : _, n[16] = _, n[17] = p, n[18] = i.description, n[19] = i.label, n[20] = b) : b = n[20];
        const y = b;
        let S;
        n[21] === Symbol.for("react.memo_cache_sentinel") ? (S = D("glass.pinnedSkill.contextMenuAria", "Pinned skill actions"), n[21] = S) : S = n[21];
        let k;
        n[22] === Symbol.for("react.memo_cache_sentinel") ? (k = npt($t, {
          name: "pin-slash"
        }), n[22] = k) : k = n[22];
        let w;
        n[23] === Symbol.for("react.memo_cache_sentinel") ? (w = D("glass.pinnedSkill.unpin", "Unpin"), n[23] = w) : w = n[23];
        let T;
        n[24] !== u ? (T = npt(vl.Content, {
          "aria-label": S,
          minWidth: 160,
          children: npt(vl.Item, {
            leading: k,
            onSelect: u,
            children: w
          })
        }), n[24] = u, n[25] = T) : T = n[25];
        let I;
        return n[26] !== T || n[27] !== y ? (I = KBT(vl, {
          children: [y, T]
        }), n[26] = T, n[27] = y, n[28] = I) : I = n[28], I;
      });
    }
  });
import { c as XBT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as gDc, jsxs as EG_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QBT(t) {
  const e = XBT(10),
    {
      appearance: n,
      plugin: i
    } = t,
    r = i.publisher?.isVerified === !0,
    s = i.publisher?.displayName,
    o = n === "banner" ? "Verified plugin" : "Verified by Cursor";
  let a;
  e[0] !== r ? (a = r ? gDc($t, {
    "aria-hidden": !0,
    capTrim: !0,
    name: "verified",
    size: "xs",
    title: "Verified",
    variant: "filled"
  }) : null, e[0] = r, e[1] = a) : a = e[1];
  const l = a;
  if (n === "banner") {
    if (!r) return null;
    let p;
    return e[2] !== l || e[3] !== o ? (p = gDc(gi.BannerDescription, {
      children: EG_("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-o5v014",
        children: [l, o]
      })
    }), e[2] = l, e[3] = o, e[4] = p) : p = e[4], p;
  }
  if ((s == null || s === "") && !r) return null;
  const c = s != null && s !== "" ? s : null,
    u = s != null && s !== "" && r ? "\xB7" : null,
    d = r ? o : null;
  let h;
  return e[5] !== c || e[6] !== u || e[7] !== d || e[8] !== l ? (h = gDc(gi.BannerDescription, {
    children: EG_("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-o5v014",
      children: [c, u, l, d]
    })
  }), e[5] = c, e[6] = u, e[7] = d, e[8] = l, e[9] = h) : h = e[9], h;
}
var ZBT = L({
  "plugin-action-tray-header.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as JBT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as IG_, useEffect as e7T, useRef as t7T } from "./react-runtime/react/esm-index-production.js";
import { jsx as Q7e, Fragment as n7T, jsxs as K$s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i7T(t, e, n) {
  return n ? e === "remove" ? "Removing..." : "Installing..." : e === "remove" ? "Remove" : t === "banner" ? "Install" : "Add Plugin";
}
function r7T(t) {
  switch (t) {
    case "user":
      return "Add for Myself";
    case "team":
      return "Add to Team";
    case "project":
      return "Add to Project";
  }
}
function s7T(t) {
  switch (t.scope) {
    case "user":
      return t.userEmail;
    case "project":
      return t.workspaceName;
    case "team":
      return;
  }
}
function o7T(t) {
  return t === "user" || t === "project" || t === "team";
}
function xG_({
  announcement: t,
  available: e,
  content: n,
  eventKey: i
}) {
  return {
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "plugin-confirm",
    shortcuts: !0,
    presentation: {
      closeBehavior: {
        type: "locked"
      },
      type: "blocking"
    }
  };
}
function AG_(t) {
  const e = JBT(8),
    {
      selectedPlugin: n,
      action: i,
      appearance: r,
      scopeOptions: s,
      selectedScope: o,
      onScopeChange: a,
      workspaceName: l,
      userEmail: c,
      onDetailsClick: u,
      onConfirm: d,
      onCancel: h,
      isLoading: p,
      error: f
    } = t,
    g = r === void 0 ? "card" : r,
    _ = n ? gPg(n) : null,
    b = t7T(null),
    y = IG_(TYe),
    S = i === "add" && s.length > 1,
    k = IG_(mFn);
  let w, T;
  e[0] !== p || e[1] !== a || e[2] !== y || e[3] !== s || e[4] !== S || e[5] !== k ? (w = () => {
    if (!S || p || !k || y) return;
    const N = b.current;
    if (N == null) return;
    const O = N.ownerDocument,
      U = $ => {
        if (!Vc($)) return !1;
        if ($.tagName === "INPUT" || $.tagName === "TEXTAREA" || $.isContentEditable) return !0;
        const H = O.querySelector(".ai-input-full-input-box.full-input-box");
        return H != null && ($ === H || H.contains($));
      },
      j = $ => {
        if ($.metaKey || $.ctrlKey || $.altKey || Vc($.target) && $.target.closest("[data-ui-dialog-root]") != null || U($.target) || $.key !== "1" && $.key !== "2" && $.key !== "3") return;
        const H = Number.parseInt($.key, 10) - 1,
          W = s[H];
        if (W == null) return;
        $.preventDefault(), $.stopPropagation(), a(W), Array.from(N.querySelectorAll('[data-component="tray-option"]'))[H]?.focus();
      };
    return O.addEventListener("keydown", j, {
      capture: !0
    }), () => {
      O.removeEventListener("keydown", j, {
        capture: !0
      });
    };
  }, T = [p, a, y, s, S, k], e[0] = p, e[1] = a, e[2] = y, e[3] = s, e[4] = S, e[5] = k, e[6] = w, e[7] = T) : (w = e[6], T = e[7]), e7T(w, T);
  const I = i === "remove" && _?.description ? _.description : null,
    A = f != null && f !== "",
    P = _ != null && (S || I != null || A) ? K$s(n7T, {
      children: [S ? s.map((N, O) => Q7e(gi.Option, {
        description: s7T({
          scope: N,
          userEmail: c,
          workspaceName: l
        }),
        id: N,
        index: O,
        label: r7T(N),
        selected: o === N,
        variant: "radio",
        onSelect: U => {
          p || !o7T(U) || a(U);
        }
      }, N)) : null, I != null ? Q7e(Jt, {
        color: "secondary",
        size: "sm",
        children: I
      }) : null, A ? Q7e(Jt, {
        color: "red",
        size: "sm",
        children: f
      }) : null]
    }) : null;
  return _ != null ? K$s(gi.Root, {
    ref: b,
    size: "content",
    children: [K$s(gi.Banner, {
      children: [Q7e(gi.BannerLeading, {
        children: Z8(_, RG_)
      }), K$s(gi.BannerContent, {
        children: [Q7e(gi.BannerTitle, {
          truncate: !0,
          children: _.displayName
        }), Q7e(QBT, {
          appearance: g,
          plugin: _
        })]
      }), Q7e(gi.BannerCloseButton, {
        "aria-label": g === "banner" ? "Dismiss" : "Cancel",
        disabled: p,
        onClick: h
      })]
    }), P != null ? Q7e(gi.Body, {
      children: P
    }) : null, Q7e(gi.Footer, {
      primaryAction: Q7e(Fn, {
        disabled: p,
        onClick: d,
        variant: "primary",
        children: i7T(g, i, p)
      }),
      secondaryAction: Q7e(Fn, {
        disabled: p,
        onClick: u,
        children: g === "banner" ? "Details" : "View Details"
      })
    })]
  }) : null;
}
var RG_,
  PG_ = L({
    "plugin-action-tray.react.js"() {
      "use strict";

      E(), Rt(), qn(), jTe(), Ddt(), tQ(), ZBT(), RG_ = 20;
    }
  });
import { c as a7T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as SDt, jsxs as MG_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DG_(t) {
  return `Added ${t}`;
}
function NG_(t) {
  const e = a7T(19),
    {
      plugin: n,
      pluginDisplayName: i,
      onDetailsClick: r,
      onTryInChat: s,
      onDismiss: o
    } = t,
    a = r !== void 0 || s !== void 0 || o !== void 0;
  let l;
  e[0] !== n.logoUrl || e[1] !== n.publisher || e[2] !== i ? (l = Z8({
    displayName: i,
    logoUrl: n.logoUrl,
    publisher: n.publisher
  }, 20), e[0] = n.logoUrl, e[1] = n.publisher, e[2] = i, e[3] = l) : l = e[3];
  let c;
  e[4] !== l ? (c = SDt(gi.HeaderLeading, {
    children: SDt(gi.HeaderIcon, {
      children: l
    })
  }), e[4] = l, e[5] = c) : c = e[5];
  let u;
  e[6] !== i ? (u = DG_(i), e[6] = i, e[7] = u) : u = e[7];
  let d;
  e[8] !== u ? (d = SDt(gi.HeaderContent, {
    children: SDt(gi.HeaderTitle, {
      truncate: !0,
      children: u
    })
  }), e[8] = u, e[9] = d) : d = e[9];
  let h;
  e[10] !== a || e[11] !== r || e[12] !== o || e[13] !== s ? (h = a ? MG_(gi.HeaderTrailing, {
    children: [r ? SDt(Fn, {
      variant: "text",
      onClick: f => {
        f.stopPropagation(), r();
      },
      children: "Details"
    }) : null, s ? SDt(Fn, {
      tone: "monochrome",
      variant: "primary",
      onClick: f => {
        f.stopPropagation(), s();
      },
      children: "Try in Chat"
    }) : null, o ? SDt(gi.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: o
    }) : null]
  }) : null, e[10] = a, e[11] = r, e[12] = o, e[13] = s, e[14] = h) : h = e[14];
  let p;
  return e[15] !== c || e[16] !== d || e[17] !== h ? (p = SDt(gi.Root, {
    children: MG_(gi.Header, {
      children: [c, d, h]
    })
  }), e[15] = c, e[16] = d, e[17] = h, e[18] = p) : p = e[18], p;
}
function LG_({
  available: t,
  content: e,
  eventKey: n,
  onDismiss: i,
  pluginDisplayName: r
}) {
  return {
    actions: {
      cancel: {
        run: i
      }
    },
    announcement: r === void 0 ? void 0 : DG_(r),
    available: t,
    content: e,
    eventKey: n,
    id: "plugin-installed",
    shortcuts: !0,
    presentation: {
      type: "informative"
    }
  };
}
var OG_ = L({
  "plugin-installed-tray.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as vDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Y$s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l7T(t) {
  const e = vDc(10),
    {
      onScreen: n,
      isProjectChat: i,
      panelWorkspace: r,
      projectAgentId: s
    } = t,
    {
      notesDocument: o
    } = Z3s(),
    a = i && o,
    l = yb("glass_project_tasks_pill", n && a),
    c = Np(r, dh),
    u = JS();
  let d;
  e[0] !== u || e[1] !== c ? (d = () => {
    u.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), c?.activateApp("project", {
      activation: "user",
      placement: "first",
      projectSection: "notes"
    });
  }, e[0] = u, e[1] = c, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== h || e[4] !== n || e[5] !== s ? (p = s === void 0 ? Y$s(BG_, {
    count: void 0,
    onClick: h
  }) : Y$s(u7T, {
    onClick: h,
    onScreen: n,
    projectAgentId: s
  }), e[3] = h, e[4] = n, e[5] = s, e[6] = p) : p = e[6];
  const f = a && l;
  let g;
  return e[7] !== p || e[8] !== f ? (g = {
    id: "project-tasks",
    content: p,
    visible: f
  }, e[7] = p, e[8] = f, e[9] = g) : g = e[9], g;
}
function c7T(t) {
  const e = t.tasks.filter(({
    status: n
  }) => !n.complete && n.id !== "queued").length;
  return e === 0 ? void 0 : e;
}
function FG_(t) {
  const e = Yot(t);
  return e.format === "document" ? e : void 0;
}
function u7T(t) {
  const e = vDc(12),
    {
      onClick: n,
      onScreen: i,
      projectAgentId: r
    } = t;
  let s;
  e[0] !== r ? (s = {
    agentId: r,
    isDraftAgent: !1,
    isProjectStore: !0
  }, e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = {
    enabled: i
  }, e[2] = i, e[3] = o) : o = e[3];
  const l = GNs(s, o).file?.content,
    c = l?.kind === "ready" ? l.text : void 0;
  let u;
  e[4] !== c ? (u = (c === void 0 ? void 0 : FG_(c)) ?? UG_, e[4] = c, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    enrollPrPolling: !1
  }, e[6] = h) : h = e[6];
  const {
    document: p
  } = wlc(d, r, void 0, h);
  let f;
  e[7] !== p ? (f = c7T(p), e[7] = p, e[8] = f) : f = e[8];
  let g;
  return e[9] !== n || e[10] !== f ? (g = Y$s(BG_, {
    count: f,
    onClick: n
  }), e[9] = n, e[10] = f, e[11] = g) : g = e[11], g;
}
function BG_(t) {
  const e = vDc(15),
    {
      count: n,
      onClick: i
    } = t;
  let r, s, o, a, l, c;
  e[0] !== n || e[1] !== i ? (s = Qwt({
    count: n,
    label: D("glass.agentPanel.projectTasksPill.label", "Tasks")
  }), r = qF, o = s.ariaLabel, a = "project-tasks-pill", l = i, c = Gnn(s.count), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c) : (r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7]);
  let u;
  return e[8] !== r || e[9] !== s.label || e[10] !== o || e[11] !== a || e[12] !== l || e[13] !== c ? (u = Y$s(r, {
    "aria-label": o,
    "data-component": a,
    onClick: l,
    supplemental: c,
    children: s.label
  }), e[8] = r, e[9] = s.label, e[10] = o, e[11] = a, e[12] = l, e[13] = c, e[14] = u) : u = e[14], u;
}
var UG_,
  d7T = L({
    "project-tasks-pill.react.js"() {
      "use strict";

      E(), Rt(), zo(), Lt(), pu(), F0(), Yn(), a3(), MNs(), P5n(), J3s(), NMt(), bre(), UG_ = FG_(`## Tasks
`);
    }
  });
import { c as h7T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as p7T } from "./react-runtime/react/esm-index-production.js";
function m7T(t, e) {
  const n = h7T(3);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => e ? t : null, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const [r, s] = p7T(i);
  return e && t !== null && r !== t && s(t), e ? t : r;
}
var f7T = L({
  "use-last-visible-value.react.js"() {
    "use strict";

    E();
  }
});
import { c as g7T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as v7T } from "./react-runtime/react/esm-index-production.js";
function X$s(t) {
  (u2a(t) ?? t)?.focus();
}
function jG_(t, e) {
  if (!t || !(e instanceof HTMLElement) || !t.contains(e)) return {
    kind: "continue"
  };
  const n = $$r(e);
  if (n) return d2a(n) ? {
    kind: "continue"
  } : {
    kind: "select-option",
    target: n
  };
  const i = e.closest('button, [role="button"]');
  return i && t.contains(i) ? {
    kind: "activate-control",
    target: i
  } : {
    kind: "continue"
  };
}
function $G_(t, e) {
  const n = g7T(6),
    {
      visible: i,
      isTopActionableTray: r,
      isActiveSurface: s
    } = e;
  let o, a;
  n[0] !== s || n[1] !== r || n[2] !== t || n[3] !== i ? (o = () => {
    !i || !r || !s || X$s(t.current);
  }, a = [t, i, r, s], n[0] = s, n[1] = r, n[2] = t, n[3] = i, n[4] = o, n[5] = a) : (o = n[4], a = n[5]), v7T(o, a);
}
var HG_ = L({
  "questionnaire-tray-focus.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as _7T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as b7T, useRef as WG_, useState as y7T } from "./react-runtime/react/esm-index-production.js";
import { jsx as Oin, jsxs as _Dc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S7T(t) {
  const e = _7T(43),
    {
      request: n,
      composerId: i,
      agentId: r,
      onSubmit: s,
      notificationService: o,
      isTopActionableTray: a,
      isActiveSurface: l,
      visible: c
    } = t,
    u = WG_(null),
    [d, h] = y7T(!1),
    p = WG_(!1),
    f = n.questionId;
  let g;
  e[0] !== o || e[1] !== s || e[2] !== f ? (g = K => {
    if (p.current) return;
    p.current = !0, h(!0);
    const G = () => {
      p.current = !1, h(!1), o.error("Could not submit the permission decision. Please try again.");
    };
    s({
      [f]: [K]
    }, {}, {}).then(Y => {
      Y || G();
    }).catch(G);
  }, e[0] = o, e[1] = s, e[2] = f, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== _ ? (b = () => {
    _(vNo);
  }, e[4] = _, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== _ ? (S = () => {
    _(B1r);
  }, e[6] = _, e[7] = S) : S = e[7];
  const k = S;
  let w;
  e[8] !== a ? (w = () => {
    if (!a) return;
    const K = u.current,
      G = jG_(K, K?.ownerDocument.activeElement ?? null);
    G.kind === "activate-control" && G.target.click();
  }, e[8] = a, e[9] = w) : w = e[9], du("trayPrimaryActionRequested", w);
  let I;
  e[10] !== l || e[11] !== a || e[12] !== c ? (I = {
    visible: c,
    isTopActionableTray: a,
    isActiveSurface: l
  }, e[10] = l, e[11] = a, e[12] = c, e[13] = I) : I = e[13], $G_(u, I);
  let A, P;
  e[14] !== r || e[15] !== i || e[16] !== a || e[17] !== c ? (A = () => {
    const K = u.current,
      G = K?.ownerDocument.defaultView;
    if (!(!i || !r || !K || !G || !c || !a)) return b6i(i, "questionnaire", {
      agentId: r,
      focus: () => X$s(K),
      isFocused: () => y$s(K)
    }, G);
  }, P = [i, r, c, a], e[14] = r, e[15] = i, e[16] = a, e[17] = c, e[18] = A, e[19] = P) : (A = e[18], P = e[19]), b7T(A, P);
  let M;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (M = Oin(gi.BannerLeading, {
    children: Oin($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "question-circle",
      size: "lg"
    })
  }), e[20] = M) : M = e[20];
  let N;
  e[21] !== n.title ? (N = Oin(gi.BannerTitle, {
    children: n.title
  }), e[21] = n.title, e[22] = N) : N = e[22];
  let O;
  e[23] !== n.reason ? (O = n.reason.length > 0 ? Oin(gi.BannerDescription, {
    children: n.reason
  }) : null, e[23] = n.reason, e[24] = O) : O = e[24];
  let U;
  e[25] !== O || e[26] !== N ? (U = _Dc(gi.BannerContent, {
    children: [N, O]
  }), e[25] = O, e[26] = N, e[27] = U) : U = e[27];
  let j;
  e[28] !== y || e[29] !== d ? (j = Oin(Fn, {
    disabled: d,
    onClick: y,
    variant: "ghost",
    children: "Deny"
  }), e[28] = y, e[29] = d, e[30] = j) : j = e[30];
  let $;
  e[31] !== k || e[32] !== d ? ($ = Oin(Fn, {
    disabled: d,
    onClick: k,
    variant: "primary",
    children: "Allow"
  }), e[31] = k, e[32] = d, e[33] = $) : $ = e[33];
  let H;
  e[34] !== j || e[35] !== $ ? (H = _Dc(gi.BannerActions, {
    children: [j, $]
  }), e[34] = j, e[35] = $, e[36] = H) : H = e[36];
  let W;
  e[37] !== U || e[38] !== H ? (W = _Dc(gi.Banner, {
    children: [M, U, H]
  }), e[37] = U, e[38] = H, e[39] = W) : W = e[39];
  let z;
  return e[40] !== W || e[41] !== c ? (z = Oin(gi.Root, {
    "data-component": "glass-placement-consent-banner",
    ref: u,
    tabIndex: -1,
    visible: c,
    children: W
  }), e[40] = W, e[41] = c, e[42] = z) : z = e[42], z;
}
var k7T = L({
  "placement-consent-banner.react.js"() {
    "use strict";

    E(), _a(), Rt(), nce(), k1(), cWi(), HG_();
  }
});
import { c as EWi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Q$s, useRef as Fin, useState as E7n } from "./react-runtime/react/esm-index-production.js";
import { jsx as jU, jsxs as Z$s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w7T(t) {
  const e = EWi(11),
    {
      allowMultiple: n,
      option: i,
      optionIdx: r,
      questionId: s,
      selected: o,
      toggleOption: a
    } = t;
  let l;
  e[0] !== n || e[1] !== i.id || e[2] !== s || e[3] !== a ? (l = () => {
    a(s, i.id, n);
  }, e[0] = n, e[1] = i.id, e[2] = s, e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  let u;
  return e[5] !== c || e[6] !== i.id || e[7] !== i.label || e[8] !== r || e[9] !== o ? (u = jU(gi.Option, {
    id: i.id,
    index: r,
    label: i.label,
    labelStyle: "letter",
    onSelect: c,
    selected: o
  }), e[5] = c, e[6] = i.id, e[7] = i.label, e[8] = r, e[9] = o, e[10] = u) : u = e[10], u;
}
function C7T(t) {
  t.key !== "Escape" && t.stopPropagation();
}
function GG_(t, e) {
  const n = t === 1 ? "Question" : "Questions";
  return e ? `${n} from ${e}` : n;
}
function T7T(t) {
  return !t.metaKey && !t.ctrlKey && !t.altKey && t.key === "Tab" && t.shiftKey;
}
function E7T(t) {
  const e = EWi(62),
    {
      allowMultiple: n,
      freeformRichText: i,
      freeformValue: r,
      index: s,
      onSubmitFreeform: o,
      questionId: a,
      selected: l,
      trayAnchorRef: c,
      toggleOption: u,
      updateFreeformText: d
    } = t,
    h = Fin(null),
    p = Fin(!1),
    f = Fin(!1),
    g = Fin(null),
    _ = Qe(fC),
    b = NmC();
  let y, S;
  e[0] !== _ ? (y = () => {
    const Ce = _.registerPromptInputFocusSource({
      getRootElement: () => h.current?.editor?.view.dom ?? null
    });
    return g.current = Ce, () => {
      g.current = null, Ce.dispose();
    };
  }, S = [_], e[0] = _, e[1] = y, e[2] = S) : (y = e[1], S = e[2]), Q$s(y, S);
  let k;
  e[3] !== n || e[4] !== a || e[5] !== u ? (k = () => {
    u(a, kX, n);
  }, e[3] = n, e[4] = a, e[5] = u, e[6] = k) : k = e[6];
  const w = k;
  let T;
  e[7] !== a || e[8] !== d ? (T = (Ce, De) => {
    d(a, Ce, typeof De == "function" ? De() : De);
  }, e[7] = a, e[8] = d, e[9] = T) : T = e[9];
  const I = T,
    [A, P] = E7n(null);
  let M;
  e[10] !== i || e[11] !== r ? (M = Ce => {
    P(Ce), (r.length > 0 || (i?.length ?? 0) > 0) && Yhe(Ce, dbe(i, r));
  }, e[10] = i, e[11] = r, e[12] = M) : M = e[12];
  const N = M;
  let O;
  e[13] !== o || e[14] !== a ? (O = Ce => {
    o({
      questionId: a,
      text: Ce.text,
      richText: Ce.richText
    });
  }, e[13] = o, e[14] = a, e[15] = O) : O = e[15];
  const U = O;
  let j;
  e[16] !== U ? (j = Ce => {
    if (f.current) {
      f.current = !1;
      return;
    }
    U(Ce);
  }, e[16] = U, e[17] = j) : j = e[17];
  const $ = j;
  let H;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    p.current && (f.current = !0);
  }, e[18] = H) : H = e[18];
  const W = H;
  let z;
  e[19] !== b.mentionSuggestions ? (z = {
    ...b.mentionSuggestions,
    onSelect: W
  }, e[19] = b.mentionSuggestions, e[20] = z) : z = e[20];
  const K = z;
  let G;
  e[21] !== b.anchoredTrays || e[22] !== c ? (G = {
    ...b.anchoredTrays,
    anchorRef: c
  }, e[21] = b.anchoredTrays, e[22] = c, e[23] = G) : G = e[23];
  const Y = G;
  let Q;
  e[24] !== Y ? (Q = {
    kind: "anchored",
    config: Y
  }, e[24] = Y, e[25] = Q) : Q = e[25];
  let X;
  e[26] !== K || e[27] !== b.hashMenu || e[28] !== b.onMentionMenuTelemetry || e[29] !== b.onSlashMenuTelemetry || e[30] !== b.onSlashSessionStart || e[31] !== b.onToggleSlashMenuSkillPin || e[32] !== b.pinnedSkillIds || e[33] !== b.slashCommands || e[34] !== b.slashRankingContext || e[35] !== A || e[36] !== Q ? (X = {
    editor: A,
    suggestionChrome: Q,
    slashCommands: b.slashCommands,
    slashRankingContext: b.slashRankingContext,
    slashMenuVariant: "glass",
    onSlashMenuTelemetry: b.onSlashMenuTelemetry,
    onSlashSessionStart: b.onSlashSessionStart,
    onToggleSlashMenuSkillPin: b.onToggleSlashMenuSkillPin,
    pinnedSkillIds: b.pinnedSkillIds,
    mentionSuggestions: K,
    onMentionMenuTelemetry: b.onMentionMenuTelemetry,
    hashMenu: b.hashMenu
  }, e[26] = K, e[27] = b.hashMenu, e[28] = b.onMentionMenuTelemetry, e[29] = b.onSlashMenuTelemetry, e[30] = b.onSlashSessionStart, e[31] = b.onToggleSlashMenuSkillPin, e[32] = b.pinnedSkillIds, e[33] = b.slashCommands, e[34] = b.slashRankingContext, e[35] = A, e[36] = Q, e[37] = X) : X = e[37];
  const ee = xzl(X);
  let te;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (te = Ce => {
    Ce.key === "Enter" && (p.current = !0);
  }, e[38] = te) : te = e[38];
  const ie = te;
  let re;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (re = () => {
    p.current = !1, f.current = !1;
  }, e[39] = re) : re = e[39];
  const se = re;
  let oe;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (oe = Ce => {
    Ce.key === "Enter" && se();
  }, e[40] = oe) : oe = e[40];
  const le = oe,
    ce = I7T;
  let ae;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (ae = () => {
    g.current?.setFocused(!0);
  }, e[41] = ae) : ae = e[41];
  const de = ae;
  let ue;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (ue = () => {
    g.current?.setFocused(!1);
  }, e[42] = ue) : ue = e[42];
  const pe = ue;
  let me, fe;
  e[43] !== l ? (me = () => {
    if (!l) return;
    const Ce = H1(() => {
      h.current?.focus();
    });
    return () => Ce.dispose();
  }, fe = [l], e[43] = l, e[44] = me, e[45] = fe) : (me = e[44], fe = e[45]), Q$s(me, fe);
  const be = K.resolve,
    ge = ee.suggestionSlots;
  let _e;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (_e = D("glass.agentPanel.questionnaire.otherAnswer.ariaLabel", "Other answer"), e[46] = _e) : _e = e[46];
  let Ee;
  e[47] !== N || e[48] !== I ? (Ee = jU(uk.Editor, {
    ariaLabel: _e,
    autoFocus: !1,
    onBlur: pe,
    onChange: I,
    onEditorReady: N,
    onFocus: de,
    placeholder: "Other...",
    plainText: !0
  }), e[47] = N, e[48] = I, e[49] = Ee) : Ee = e[49];
  let ye;
  e[50] !== ee.suggestionSlots || e[51] !== $ || e[52] !== K.resolve || e[53] !== Ee ? (ye = jU("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1t137rt glass-1acoasx glass-pxtz03 glass-1x646r4 glass-o5v014 glass-156hlsh",
    onBlurCapture: se,
    onClick: ce,
    onKeyDown: C7T,
    onKeyDownCapture: ie,
    onKeyUpCapture: le,
    children: jU(uk, {
      mentionChipResolve: be,
      onSubmit: $,
      presentation: "embedded",
      ref: h,
      slashMenuPlacement: "top-start",
      suggestionSlots: ge,
      children: Ee
    })
  }), e[50] = ee.suggestionSlots, e[51] = $, e[52] = K.resolve, e[53] = Ee, e[54] = ye) : ye = e[54];
  let Te;
  return e[55] !== r || e[56] !== w || e[57] !== I || e[58] !== s || e[59] !== l || e[60] !== ye ? (Te = jU(gi.Option, {
    className: "questionnaire-freeform-option",
    id: kX,
    index: s,
    isTextInput: !0,
    label: "Other...",
    labelStyle: "letter",
    onSelect: w,
    onTextChange: I,
    selected: l,
    textInputContent: ye,
    textInputPlaceholder: "Other...",
    textValue: r
  }), e[55] = r, e[56] = w, e[57] = I, e[58] = s, e[59] = l, e[60] = ye, e[61] = Te) : Te = e[61], Te;
}
function I7T(t) {
  t.stopPropagation();
}
function x7T(t) {
  const e = EWi(20),
    {
      pendingQuestionnaire: n,
      composerId: i,
      agentId: r,
      sourceAgentName: s,
      onSaveDraft: o,
      onSubmit: a,
      onSkip: l,
      onMarkdownLinkClick: c,
      isTopActionableTray: u,
      isActiveSurface: d
    } = t,
    h = u === void 0 ? !1 : u,
    p = d === void 0 ? !0 : d;
  let f;
  e[0] !== n?.params.questions ? (f = n?.params.questions ?? [], e[0] = n?.params.questions, e[1] = f) : f = e[1];
  const _ = !!n && f.length > 0,
    b = m7T(n, _),
    y = Qe(el),
    S = b?.params;
  let k;
  e[2] !== S ? (k = OAs(S), e[2] = S, e[3] = k) : k = e[3];
  const w = k;
  let T;
  e[4] !== r || e[5] !== i || e[6] !== b || e[7] !== p || e[8] !== h || e[9] !== y || e[10] !== c || e[11] !== o || e[12] !== l || e[13] !== a || e[14] !== w || e[15] !== s || e[16] !== _ ? (T = b === null ? null : w !== void 0 ? jU(S7T, {
    agentId: r,
    composerId: i,
    isActiveSurface: p,
    isTopActionableTray: h,
    notificationService: y,
    onSubmit: a,
    request: w,
    visible: _
  }, b.toolCallId) : jU(R7T, {
    agentId: r,
    composerId: i,
    isActiveSurface: p,
    isTopActionableTray: h,
    notificationService: y,
    onMarkdownLinkClick: c,
    onSaveDraft: o,
    onSkip: l,
    onSubmit: a,
    pendingQuestionnaire: b,
    sourceAgentName: s,
    visible: _
  }, b.toolCallId), e[4] = r, e[5] = i, e[6] = b, e[7] = p, e[8] = h, e[9] = y, e[10] = c, e[11] = o, e[12] = l, e[13] = a, e[14] = w, e[15] = s, e[16] = _, e[17] = T) : T = e[17];
  let I;
  return e[18] !== T ? (I = jU(gi.MotionBoundary, {
    children: T
  }), e[18] = T, e[19] = I) : I = e[19], I;
}
function A7T(t) {
  const e = EWi(9),
    {
      disabled: n,
      keybindingLabel: i,
      label: r,
      onClick: s
    } = t;
  let o;
  e[0] !== r ? (o = jU("span", {
    children: r
  }), e[0] = r, e[1] = o) : o = e[1];
  let a;
  e[2] !== i ? (a = i ? jU(gi.FooterShortcut, {
    children: i
  }) : null, e[2] = i, e[3] = a) : a = e[3];
  let l;
  return e[4] !== n || e[5] !== s || e[6] !== o || e[7] !== a ? (l = Z$s(Fn, {
    disabled: n,
    onClick: s,
    tone: "plan",
    variant: "primary",
    children: [o, a]
  }), e[4] = n, e[5] = s, e[6] = o, e[7] = a, e[8] = l) : l = e[8], l;
}