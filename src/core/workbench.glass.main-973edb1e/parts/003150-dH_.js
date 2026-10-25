function dH_(t) {
  const e = cH_(3),
    {
      src: n
    } = t;
  if (n === void 0 || n.length === 0) return null;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    width: 14,
    height: 14,
    objectFit: "contain",
    borderRadius: 3,
    flexShrink: 0,
    verticalAlign: "text-bottom",
    marginRight: 4
  }, e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = uH_("img", {
    alt: "",
    src: n,
    style: i
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function I$s(t) {
  const e = cH_(10),
    {
      suggestion: n,
      onClick: i,
      keyboardHint: r,
      className: s,
      loading: o
    } = t,
    a = `Adding ${n.pluginDisplayName}...`;
  let l;
  e[0] !== n.pluginLogoUrl ? (l = uH_(dH_, {
    src: n.pluginLogoUrl
  }), e[0] = n.pluginLogoUrl, e[1] = l) : l = e[1];
  const c = `Add ${n.pluginDisplayName}`;
  let u;
  return e[2] !== s || e[3] !== r || e[4] !== o || e[5] !== i || e[6] !== a || e[7] !== l || e[8] !== c ? (u = A6T(qF, {
    className: s,
    keyboardHint: r,
    loading: o,
    loadingLabel: a,
    onClick: i,
    children: [l, c]
  }), e[2] = s, e[3] = r, e[4] = o, e[5] = i, e[6] = a, e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
var PMc = L({
  "plugin-keyword-nudge-pill.react.js"() {
    "use strict";

    E(), bre();
  }
});
import { c as R6T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as S7n, Fragment as P6T, jsxs as M6T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function D6T(t) {
  const e = R6T(16),
    {
      model: n
    } = t;
  let i;
  e[0] !== n.logoUrl ? (i = S7n(dH_, {
    src: n.logoUrl
  }), e[0] = n.logoUrl, e[1] = i) : i = e[1];
  let r;
  e[2] !== n.label || e[3] !== i ? (r = M6T(P6T, {
    children: [i, n.label]
  }), e[2] = n.label, e[3] = i, e[4] = r) : r = e[4];
  const s = r;
  if (n.disabledReason !== void 0) {
    let a;
    e[5] !== n.disabledReason ? (a = S7n(to, {
      title: n.disabledReason
    }), e[5] = n.disabledReason, e[6] = a) : a = e[6];
    let l;
    e[7] !== s ? (l = S7n("span", {
      className: "glass-3nfvp2",
      children: S7n(qF, {
        disabled: !0,
        children: s
      })
    }), e[7] = s, e[8] = l) : l = e[8];
    let c;
    return e[9] !== a || e[10] !== l ? (c = S7n(Cs, {
      content: a,
      placement: "top",
      children: l
    }), e[9] = a, e[10] = l, e[11] = c) : c = e[11], c;
  }
  let o;
  return e[12] !== s || e[13] !== n.isSubmitting || e[14] !== n.onClick ? (o = S7n(qF, {
    loading: n.isSubmitting,
    onClick: n.onClick,
    children: s
  }), e[12] = s, e[13] = n.isSubmitting, e[14] = n.onClick, e[15] = o) : o = e[15], o;
}
var N6T = L({
  "connect-vercel-publish-pill.react.js"() {
    "use strict";

    E(), Rt(), bre(), PMc();
  }
});
function L6T() {
  return La ? "windows" : vr ? "macos" : "linux";
}
function hH_(t) {
  const e = t.websiteUrl.trim().replace(/\/+$/, "") || mH_;
  return new URL(`/codebase/${encodeURIComponent(t.org.trim())}/${encodeURIComponent(t.name.trim())}`, `${e}/`).toString();
}
function O6T(t) {
  return t === "internal" ? "Internal" : "Private";
}
function F6T(t) {
  return ["# Install the Origin CLI", "curl -fsSL https://downloads.cursor.com/origin/install.sh | sh", "", "# Sign in (also sets up git credentials)", "origin auth login", "", "# Clone the repository", `origin repo clone ${t.org}/${t.name}`];
}
function B6T(t) {
  const e = F6T(t);
  return (t.cliPlatform === "windows" ? ["```bash", "# Run in WSL (Origin CLI is not available in PowerShell)", ...e, "```"] : ["```bash", ...e, "```"]).join(`
`);
}
function U6T(t) {
  return t === "macos" ? "~/.zshrc" : "~/.bashrc";
}
function j6T(t) {
  const e = U6T(t.cliPlatform);
  return ["```bash", `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${e}`, `source ${e}`, "```"].join(`
`);
}
function $6T(t) {
  const e = hH_(t),
    n = t.org.trim(),
    i = t.name.trim(),
    r = O6T(t.visibility),
    s = t.alreadyOnThisMachine ? `- This workspace already has the repository. The clone steps are if they want it on another machine.
` : "",
    o = t.cliPlatform === "windows" ? `- How to get the repository on their machine. Their desktop OS is Windows; Origin CLI is macOS, Linux, and WSL only. Include this code block so they can paste it into a WSL terminal:
` : `- How to get the repository on their machine. Include this code block so they can copy and paste:
`,
    a = t.cliPlatform === "windows" ? "- If `origin` is not found after install, persist ~/.local/bin on PATH in WSL (bash). Include this code block:\n" : "- If `origin` is not found after install, persist ~/.local/bin on PATH. Include this code block:\n";
  return `Include these in your reply to the user:

- Browse URL: ${e}
- Visibility: ${r}. They can change it in settings on that page.
` + s + o + `
${B6T({
    org: n,
    name: i,
    cliPlatform: t.cliPlatform
  })}

` + a + `
${j6T({
    cliPlatform: t.cliPlatform
  })}

- Origin CLI docs: ${fH_}`;
}
function H6T(t) {
  return {
    text: $6T(t),
    simulatedMsgReason: Ou.USER_QUICK_ACTION,
    simulatedMessageMetadata: {
      title: pH_,
      url: hH_(t)
    }
  };
}
async function W6T(t) {
  const e = t.identity.org.trim(),
    n = t.identity.name.trim();
  if (e === "" || n === "") {
    t.logService?.error("[create-repo] Skipping Origin repo followup: missing org or name");
    return;
  }
  const i = H6T({
      websiteUrl: t.websiteUrl,
      org: e,
      name: n,
      visibility: t.visibility,
      alreadyOnThisMachine: t.alreadyOnThisMachine,
      cliPlatform: t.cliPlatform
    }),
    r = QX(t.agentReference.composerDataHandle, t.modelConfigService);
  await t.agentReference.submitMessage(i.text, {
    modelConfig: r,
    simulatedMsgReason: i.simulatedMsgReason,
    simulatedMessageMetadata: i.simulatedMessageMetadata
  });
}
var pH_,
  mH_,
  fH_,
  G6T = L({
    "create-repo-followup.js"() {
      "use strict";

      E(), Su(), Ri(), wce(), pH_ = "Create Origin repo", mH_ = "https://cursor.com", fH_ = "https://cursor.com/docs/origin/cli";
    }
  });
function MMc(t) {
  let i = t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(r => r.length > 0 && !gH_.has(r)).slice(0, vH_).join("-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return i.length > x$s && (i = i.slice(0, x$s).replace(/-+$/g, "")), i.length === 0 || !dXa.test(i) || !/^[A-Za-z0-9]/.test(i) ? A$s : i;
}
function q6T(t, e) {
  if (e <= 1) return t;
  const n = `-${e}`,
    i = Math.max(1, x$s - n.length),
    r = t.slice(0, i).replace(/-+$/g, "");
  return `${r.length > 0 ? r : A$s}${n}`;
}
var gH_,
  x$s,
  vH_,
  A$s,
  _H_ = L({
    "mint-project-name.js"() {
      "use strict";

      E(), zo(), gH_ = new Set(["a", "an", "the", "me", "please", "new", "build", "create", "make", "add", "write", "implement", "generate", "start", "set", "up", "my", "our", "for", "to", "from", "with", "and", "or", "of", "in", "on", "project", "repo", "repository", "app", "application"]), x$s = 60, vH_ = 4, A$s = "new-project";
    }
  });
function bH_(t, e) {
  const n = t.trim();
  return n.length === 0 ? {
    ok: !1,
    reason: "empty"
  } : n.length > uXa ? {
    ok: !1,
    reason: "too-long"
  } : dXa.test(n) ? cXa(n) ? {
    ok: !1,
    reason: "reserved-draft-shape"
  } : e?.currentName !== void 0 && n === e.currentName.trim() ? {
    ok: !1,
    reason: "same-as-current"
  } : {
    ok: !0
  } : {
    ok: !1,
    reason: "invalid-chars"
  };
}
function z6T(t) {
  if (!t.ok) switch (t.reason) {
    case "empty":
      return "Enter a repository name.";
    case "too-long":
      return `Repository names must be ${uXa} characters or fewer.`;
    case "invalid-chars":
      return "Use only letters, digits, hyphens, or underscores.";
    case "reserved-draft-shape":
      return "That name is reserved for draft repositories.";
    case "same-as-current":
      return "Pick a name different from the draft name.";
    default:
      return t.reason;
  }
}
function V6T(t) {
  const e = MMc(t.agentName),
    n = new Date().getFullYear(),
    i = [...(t.serverSuggestions ?? []), e, `${e}-app`, `${e}-${n}`],
    r = [];
  for (const s of i) {
    const o = s.trim();
    if (!r.includes(o) && bH_(o, {
      currentName: t.currentName
    }).ok && (r.push(o), r.length >= yH_)) break;
  }
  return r;
}
var yH_,
  K6T = L({
    "create-repo-name.js"() {
      "use strict";

      E(), zo(), _H_(), yH_ = 3;
    }
  });
import { useCallback as pWi, useEffect as Y6T, useRef as X6T, useState as Qht } from "./react-runtime/react/esm-index-production.js";
import { jsx as m1e, jsxs as k7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Q6T(t, e) {
  if (t === Zht) return "custom";
  switch (e.indexOf(t)) {
    case 0:
      return "suggestion_1";
    case 1:
      return "suggestion_2";
    default:
      return "suggestion_3";
  }
}
function Z6T(t) {
  const [e] = Qht(t);
  return e;
}
function J6T({
  draft: t,
  agentName: e,
  serverSuggestions: n,
  agentReference: i,
  agentWorkspace: r,
  onSubmittingChange: s,
  traySession: o
}) {
  const a = G7i(),
    l = Qe(Ein),
    c = Qe(el),
    u = Np(r, ob),
    d = Np(r, iq),
    h = Qe(ts),
    p = Qe(Fv),
    f = jh(Om),
    g = jh(Lc),
    [_] = Qht(() => h.getTeamId() !== void 0),
    b = t.kind === "cloud-draft" ? t.name : void 0,
    y = t.kind === "cloud-draft" ? t.org : t.namespace,
    S = Z6T(() => V6T({
      agentName: e,
      currentName: b,
      serverSuggestions: n
    })),
    [k] = Qht(() => (n?.length ?? 0) > 0),
    w = t.kind === "cloud-draft" ? t.agentId : void 0,
    {
      begin: T,
      update: I
    } = o;
  Y6T(() => {
    w !== void 0 && (T(w), l.trackCreateRepoTrayOpened({
      agentId: w,
      suggestionsState: k ? "server_ready" : "fallback_timeout",
      accountKind: _ ? "team" : "personal"
    }));
  }, [T, w, l, k, _]);
  const [A, P] = Qht(0),
    [M, N] = Qht(void 0),
    [O, U] = Qht(""),
    [j, $] = Qht("private"),
    [H, W] = Qht(!1),
    z = X6T(!1),
    [K, G] = Qht(void 0),
    Y = M ?? S[0],
    Q = Y === Zht ? O.trim() : Y ?? "",
    X = bH_(Q, {
      currentName: b
    }),
    ee = Y === Zht && O.trim() !== "" ? z6T(X) : void 0,
    te = pWi(de => {
      I({
        lastInteraction: "name"
      }), N(de), G(void 0);
    }, [I]),
    ie = pWi(de => {
      I({
        lastInteraction: "name"
      }), N(Zht), U(de), G(void 0);
    }, [I]),
    re = pWi(() => {
      if (z.current || H || !X.ok) return;
      let de;
      if (t.kind === "cloud-draft") de = () => l.publishCloudDraft({
        agentId: t.agentId,
        org: t.org,
        currentName: t.name,
        newName: Q,
        visibility: j
      });else {
        const pe = u;
        if (pe === void 0) {
          c.error("Git is unavailable for this workspace. Try again once the workspace has loaded.");
          return;
        }
        de = () => l.createRepoForLocalAgent({
          agentId: t.agentId,
          repoPath: t.repoPath,
          namespace: t.namespace,
          name: Q,
          visibility: j,
          gitContextService: pe
        });
      }
      I({
        lastInteraction: "submit"
      });
      const ue = t.kind === "cloud-draft" ? l.trackCreateRepoSubmitted({
        agentId: t.agentId,
        nameChoice: Q6T(Y, S),
        visibility: j
      }) : void 0;
      z.current = !0, W(!0), s(!0), (async () => {
        try {
          const pe = await de();
          if (ue !== void 0 && l.trackCreateRepoOutcome(ue, void 0), t.kind === "local-draft" && d !== void 0) try {
            await d.settleExternalGitState();
          } catch {}
          i !== void 0 && f !== void 0 && W6T({
            agentReference: i,
            modelConfigService: f,
            websiteUrl: p.getWebsiteUrl(),
            identity: pe,
            visibility: j,
            alreadyOnThisMachine: t.kind === "local-draft",
            cliPlatform: L6T(),
            logService: g
          }).catch(me => {
            g?.error("[create-repo] Failed to submit Origin repo followup", me);
          }), c.info(`Repository created: ${pe.org}/${pe.name}`), a?.();
        } catch (pe) {
          ue !== void 0 && l.trackCreateRepoOutcome(ue, pe), pe instanceof iWi ? (G(pe.message), P(0)) : c.error(pe instanceof Error ? pe.message : "Couldn't create the repository. Please try again.");
        } finally {
          z.current = !1, W(!1), s(!1);
        }
      })();
    }, [i, Y, l, p, d, t, u, H, g, f, X.ok, c, a, s, Q, S, I, j]),
    se = A === 0,
    oe = pWi(() => {
      if (se && _) {
        X.ok && (I({
          furthestStep: "visibility"
        }), P(1));
        return;
      }
      re();
    }, [se, _, X.ok, re, I]),
    le = H || !X.ok,
    ce = pWi(de => {
      de > 0 && (!_ || !X.ok) || (de > 0 && I({
        furthestStep: "visibility"
      }), P(de));
    }, [_, X.ok, I]),
    ae = se && _ ? "Next" : H ? "Creating..." : "Create repository";
  return k7n(gi.Root, {
    className: "glass-create-repo-tray",
    currentStepIndex: A,
    enableKeyboardNavigation: !0,
    maxHeight: 260,
    onCancel: a,
    onStepChange: ce,
    onSubmit: oe,
    tabIndex: -1,
    totalSteps: _ ? 2 : 1,
    children: [k7n(gi.Header, {
      children: [m1e(gi.HeaderContent, {
        children: m1e(gi.HeaderTitle, {
          tone: "muted",
          children: "Create repository"
        })
      }), _ && m1e(gi.HeaderTrailing, {
        children: m1e(gi.HeaderStepper, {})
      })]
    }), m1e(gi.Body, {
      children: k7n(gi.Steps, {
        children: [k7n(gi.Step, {
          id: SH_,
          scrollBlock: "start",
          stepIndex: 0,
          title: k7n("div", {
            className: "glass-78zum5 glass-dt5ytf glass-195vfkc",
            children: [m1e("span", {
              children: "What should we name your repository?"
            }), m1e("span", {
              className: "glass-4b2ntj glass-1wm8ruf glass-1fcty0u",
              children: "It'll be saved to Cursor Origin, so you can come back to it anytime."
            })]
          }),
          children: [S.map((de, ue) => {
            const pe = Y === de && K !== void 0;
            return m1e(gi.Option, {
              description: pe ? K : void 0,
              id: de,
              index: ue,
              label: de,
              labelSuffix: ue === 0 && !pe ? "Recommended" : void 0,
              labelStyle: "number",
              onSelect: () => te(de),
              selected: Y === de
            }, de);
          }), m1e(gi.Option, {
            description: Y === Zht ? K ?? ee : void 0,
            id: Zht,
            index: S.length,
            isTextInput: !0,
            label: "Other",
            labelStyle: "number",
            onSelect: () => te(Zht),
            onTextChange: ie,
            selected: Y === Zht,
            textInputPlaceholder: "repository-name",
            textValue: O
          })]
        }), _ && k7n(gi.Step, {
          id: kH_,
          scrollBlock: "start",
          stepIndex: 1,
          title: "Who can see the code?",
          children: [m1e(gi.Option, {
            description: `Only you and ${y} codebase admins`,
            id: "private",
            index: 0,
            label: "Private",
            labelStyle: "number",
            onSelect: () => {
              I({
                lastInteraction: "visibility"
              }), $("private");
            },
            selected: j === "private"
          }), m1e(gi.Option, {
            description: `Anyone with access to the ${y} codebase`,
            id: "internal",
            index: 1,
            label: "Internal",
            labelStyle: "number",
            onSelect: () => {
              I({
                lastInteraction: "visibility"
              }), $("internal");
            },
            selected: j === "internal"
          })]
        })]
      })
    }), m1e(gi.Footer, {
      primaryAction: m1e(Fn, {
        tone: "monochrome",
        disabled: le,
        onClick: oe,
        variant: "primary",
        children: ae
      }),
      secondaryAction: m1e(Fn, {
        disabled: H,
        onClick: a,
        children: "Cancel"
      })
    })]
  });
}
var Zht,
  SH_,
  kH_,
  e5T = L({
    "create-repo-tray.react.js"() {
      "use strict";

      E(), Rt(), s_(), j1(), Rs(), qf(), Yn(), v7n(), JX(), Cu(), xc(), G6T(), K6T(), Ace(), Zht = "option:custom-name", SH_ = "repo-name", kH_ = "repo-visibility";
    }
  });
function t5T(t, e) {
  if (t.length !== 1) return;
  const n = bpe(t[0]) ?? Bj_(t[0], e);
  if (!(n === void 0 || !cXa(n.name))) return {
    org: n.owner,
    name: n.name
  };
}
var n5T = L({
  "create-repo-draft.js"() {
    "use strict";

    E(), zo(), nWi();
  }
});
import { c as i5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function r5T(t, e) {
  const n = i5T(24),
    {
      repoUrls: i,
      selectedRepoPath: r,
      gitContextService: s,
      isProjectSubagentConversation: o,
      headerOnScreen: a
    } = e,
    l = Qe(ts),
    {
      authId: c
    } = fN();
  let u;
  n[0] !== l || n[1] !== c ? (u = c !== "" && l.isAuthenticated(), n[0] = l, n[1] = c, n[2] = u) : u = n[2];
  const d = u,
    h = Qe(Fv);
  let p;
  n[3] !== h ? (p = vXa(h.getOriginBackendUrl()), n[3] = h, n[4] = p) : p = n[4];
  const f = p,
    g = t?.header.id,
    _ = t?.header.source;
  let b;
  n[5] !== f || n[6] !== i || n[7] !== _ ? (b = _ === "cloud" ? t5T(i, f) : void 0, n[5] = f, n[6] = i, n[7] = _, n[8] = b) : b = n[8];
  const y = b,
    S = _ === "local" ? r : void 0,
    k = zl(t?.composerDataHandle, s5T),
    w = _l("cloud_agent_origin_repos"),
    T = d && w && !o,
    I = Gj_(s, S, T && k && S !== void 0 && i.length === 0),
    A = S !== void 0 && k && I?.hasNoRemotes === !0,
    M = yb("agent_create_repo_tray_cloud_publish", a && T && y !== void 0) ? y : void 0,
    O = yb("agent_create_repo_tray", a && T && (y !== void 0 || A)),
    U = T && O,
    j = U && A;
  let $;
  n[9] !== j ? ($ = {
    enabled: j
  }, n[9] = j, n[10] = $) : $ = n[10];
  const H = k_c($);
  let W;
  n[11] !== H.data ? (W = S_c(H.data)?.namespace, n[11] = H.data, n[12] = W) : W = n[12];
  const z = W,
    K = Qe(Ein);
  let G;
  n[13] !== g || n[14] !== K ? (G = () => g !== void 0 && K.wasRepoCreatedForAgent(g), n[13] = g, n[14] = K, n[15] = G) : G = n[15];
  const Y = G,
    Q = Lp(K.onDidCreateRepoForAgent, Y);
  let X;
  e: {
    if (!U || g === void 0 || Q) {
      X = void 0;
      break e;
    }
    if (M !== void 0) {
      let ee;
      n[16] !== g || n[17] !== M.name || n[18] !== M.org ? (ee = {
        kind: "cloud-draft",
        agentId: g,
        org: M.org,
        name: M.name
      }, n[16] = g, n[17] = M.name, n[18] = M.org, n[19] = ee) : ee = n[19], X = ee;
      break e;
    }
    if (A && z !== void 0) {
      let ee;
      n[20] !== g || n[21] !== z || n[22] !== S ? (ee = {
        kind: "local-draft",
        agentId: g,
        repoPath: S,
        namespace: z
      }, n[20] = g, n[21] = z, n[22] = S, n[23] = ee) : ee = n[23], X = ee;
      break e;
    }
    X = void 0;
  }
  return X;
}
function s5T(t) {
  return t?.data.startedAsNewProject === !0;
}
var o5T = L({
  "use-create-repo-draft.react.js"() {
    "use strict";

    E(), zo(), s_(), Rs(), pu(), HM(), zYe(), Yn(), w_(), zf(), v7n(), n5T(), qj_();
  }
});
import { c as a5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as l5T } from "./react-runtime/react/esm-index-production.js";
function c5T() {
  const t = a5T(6),
    e = Qe(Ein),
    n = l5T(void 0);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = u => {
    n.current = {
      agentId: u,
      session: {
        furthestStep: "name",
        lastInteraction: "none",
        submitAttempts: 0,
        openedAtMs: Date.now()
      }
    };
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = u => {
    const d = n.current;
    d !== void 0 && (n.current = {
      agentId: d.agentId,
      session: {
        ...d.session,
        ...u,
        submitAttempts: d.session.submitAttempts + (u.lastInteraction === "submit" ? 1 : 0)
      }
    });
  }, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== e ? (a = u => {
    const d = n.current;
    d?.agentId === u && (n.current = void 0, e.trackCreateRepoTrayClosed(u, d.session));
  }, t[2] = e, t[3] = a) : a = t[3];
  const l = a;
  let c;
  return t[4] !== l ? (c = {
    begin: r,
    dismiss: l,
    update: o
  }, t[4] = l, t[5] = c) : c = t[5], c;
}
var u5T = L({
  "use-create-repo-tray-session.react.js"() {
    "use strict";

    E(), Yn(), v7n();
  }
});
import { c as DMc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as d5T, useEffectEvent as h5T, useState as NMc } from "./react-runtime/react/esm-index-production.js";
import { jsx as LMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function p5T({
  draft: t,
  submitting: e
}) {
  return t !== void 0 || e;
}
function m5T(t) {
  const e = DMc(2),
    {
      agentId: n,
      draft: i,
      isAgentGenerating: r,
      parkedOnBackgroundWork: s,
      trayOpen: o
    } = t;
  let a;
  e[0] !== n ? (a = {
    agentId: n,
    openedDuringTurn: !1
  }, e[0] = n, e[1] = a) : a = e[1];
  const [l, c] = NMc(a),
    u = l.agentId !== n,
    d = !u && i !== void 0 && r && (l.openedDuringTurn || o);
  return (u || d !== l.openedDuringTurn) && c({
    agentId: n,
    openedDuringTurn: d
  }), i !== void 0 && (o || !r || s || d);
}
function f5T(t) {
  const e = DMc(23),
    {
      expanded: n,
      onDismiss: i,
      onToggle: r,
      onWaitingChange: s,
      suggestionsPending: o,
      waiting: a
    } = t,
    l = Q8();
  let c;
  e[0] !== n || e[1] !== r || e[2] !== s ? (c = () => {
    s(!1), n || r();
  }, e[0] = n, e[1] = r, e[2] = s, e[3] = c) : c = e[3];
  const u = h5T(c);
  let d;
  e[4] !== u || e[5] !== o || e[6] !== l || e[7] !== a ? (d = () => {
    if (a) return l.schedule(() => u(), o ? wH_ : 0), () => l.cancel();
  }, e[4] = u, e[5] = o, e[6] = l, e[7] = a, e[8] = d) : d = e[8];
  let h;
  e[9] !== o || e[10] !== l || e[11] !== a ? (h = [o, l, a], e[9] = o, e[10] = l, e[11] = a, e[12] = h) : h = e[12], d5T(d, h);
  let p;
  e[13] !== n || e[14] !== i || e[15] !== r || e[16] !== s || e[17] !== o ? (p = n ? () => {
    i(), r();
  } : o ? () => s(!0) : r, e[13] = n, e[14] = i, e[15] = r, e[16] = s, e[17] = o, e[18] = p) : p = e[18];
  let f;
  return e[19] !== n || e[20] !== p || e[21] !== a ? (f = LMc(qF, {
    "aria-expanded": n,
    loading: a,
    onClick: p,
    selected: n,
    children: "Create Repo"
  }), e[19] = n, e[20] = p, e[21] = a, e[22] = f) : f = e[22], f;
}
function g5T({
  agentName: t,
  agentReference: e,
  agentWorkspace: n,
  draft: i,
  eventKey: r,
  onSubmittingChange: s,
  onWaitingChange: o,
  serverSuggestions: a,
  traySession: l,
  waitingForSuggestions: c
}) {
  const u = () => {
    i !== void 0 && l.dismiss(i.agentId);
  };
  return {
    actions: {
      cancel: {
        run: u
      }
    },
    available: i !== void 0,
    content: i === void 0 ? null : LMc(J6T, {
      agentName: t,
      agentReference: e,
      agentWorkspace: n,
      draft: i,
      onSubmittingChange: s,
      serverSuggestions: a,
      traySession: l
    }),
    eventKey: r,
    id: "create-repo",
    presentation: {
      anchor: ({
        expanded: d,
        toggle: h
      }) => LMc(f5T, {
        expanded: d,
        onDismiss: u,
        onToggle: h,
        onWaitingChange: o,
        suggestionsPending: i?.kind === "cloud-draft" && (a?.length ?? 0) === 0,
        waiting: c
      }),
      autoOpen: !1,
      keepMountedWhileDisplaced: !0,
      type: "anchored"
    }
  };
}
function v5T(t) {
  const e = DMc(26),
    {
      agentReference: n,
      agentWorkspace: i,
      draftInputs: r,
      scopeKey: s
    } = t,
    o = r5T(n, r),
    a = n?.header.id,
    l = Gm(n?.header.name) ?? "",
    c = zl(n, b5T),
    u = zl(n, _5T),
    [d, h] = NMc(void 0),
    [p, f] = NMc(void 0),
    g = a !== void 0 && p === a,
    _ = c5T();
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = [], e[0] = b) : b = e[0];
  let y;
  e[1] !== s ? (y = {
    prefix: "create-repo",
    scopeKey: s,
    stableIds: b
  }, e[1] = s, e[2] = y) : y = e[2];
  const S = tE(y);
  let k, w;
  e[3] !== a ? (k = M => h(M ? a : void 0), w = M => f(M ? a : void 0), e[3] = a, e[4] = k, e[5] = w) : (k = e[4], w = e[5]);
  let T;
  e[6] !== l || e[7] !== n || e[8] !== i || e[9] !== o || e[10] !== S || e[11] !== c || e[12] !== k || e[13] !== w || e[14] !== _ || e[15] !== g ? (T = g5T({
    agentName: l,
    agentReference: n,
    agentWorkspace: i,
    draft: o,
    eventKey: S,
    onSubmittingChange: k,
    onWaitingChange: w,
    serverSuggestions: c,
    traySession: _,
    waitingForSuggestions: g
  }), e[6] = l, e[7] = n, e[8] = i, e[9] = o, e[10] = S, e[11] = c, e[12] = k, e[13] = w, e[14] = _, e[15] = g, e[16] = T) : T = e[16];
  const I = a !== void 0 && d === a;
  let A;
  e[17] !== o || e[18] !== I ? (A = p5T({
    draft: o,
    submitting: I
  }), e[17] = o, e[18] = I, e[19] = A) : A = e[19];
  let P;
  return e[20] !== u || e[21] !== o || e[22] !== T || e[23] !== A || e[24] !== g ? (P = {
    descriptor: T,
    draft: o,
    hidesGitPills: A,
    parkedOnBackgroundWork: u,
    waitingForSuggestions: g
  }, e[20] = u, e[21] = o, e[22] = T, e[23] = A, e[24] = g, e[25] = P) : P = e[25], P;
}
function _5T(t) {
  return t?.backgroundComposerData?.workflowStatus === Oh.WAITING_FOR_BACKGROUND_WORK;
}
function b5T(t) {
  return t?.backgroundComposerData?.suggestedRepoNames;
}
var wH_,
  y5T = L({
    "use-create-repo-followup-surface.react.js"() {
      "use strict";

      E(), Rt(), Hu(), kd(), zf(), tQ(), bre(), e5T(), o5T(), u5T(), wH_ = 1e4;
    }
  });
import { createContext as S5T, useContext as k5T } from "./react-runtime/react/esm-index-production.js";
function w5T(t) {
  return k5T(OMc) === t;
}
var OMc,
  CH_,
  TH_ = L({
    "followup-top-actionable-tray.react.js"() {
      "use strict";

      E(), OMc = S5T(null), CH_ = OMc.Provider;
    }
  });
import { c as C5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as MXe, jsxs as mWi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T5T(t) {
  const e = C5T(35),
    {
      open: n,
      onOpenChange: i,
      logLines: r,
      logCount: s,
      logFilePath: o,
      onClearLogs: a
    } = t;
  let l;
  e[0] !== s || e[1] !== n ? (l = G => {
    G !== null && n && s > 0 && G.scrollIntoView({
      behavior: "smooth"
    });
  }, e[0] = s, e[1] = n, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "glass-78zum5 glass-1pha0wt glass-ehausa glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli"
  }, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "glass-y5h43f glass-4b2ntj glass-1ks1olk glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-hayvgc"
  }, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "glass-f6zju3 glass-1xpa7k glass-cnij5n glass-1uhho1l glass-hayvgc glass-y5h43f glass-1evy7pa glass-1hx0egp glass-114jws4 glass-1odjw0f"
  }, e[5] = f) : f = e[5];
  const g = f;
  let _;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "glass-4b2ntj glass-1t8xvyj glass-1xpa7k glass-usxwy5 glass-1uhho1l glass-2b8uid"
  }, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "glass-78zum5 glass-ehausa glass-5pb957 glass-1xpa7k glass-1mmyrcj glass-1uhho1l"
  }, e[7] = y) : y = e[7];
  const S = y;
  let k;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    className: "glass-4b2ntj glass-2lah0s glass-197sbye"
  }, e[8] = k) : k = e[8];
  const w = k;
  let T;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    className: "glass-1wd3ewq glass-13faqbe"
  }, e[9] = T) : T = e[9];
  const I = T;
  let A;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "glass-1nhvcw1 glass-178xt8z glass-13fuv20 glass-1aeic0j"
  }, e[10] = A) : A = e[10];
  const P = A;
  let M;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (M = MXe(xr.Title, {
    children: "Debug Logs"
  }), e[11] = M) : M = e[11];
  let N;
  e[12] !== o ? (N = o && MXe("span", {
    className: p.className,
    style: p.style,
    children: o.split("/").pop()
  }), e[12] = o, e[13] = N) : N = e[13];
  let O;
  e[14] !== N ? (O = mWi("div", {
    className: d.className,
    style: d.style,
    children: [M, N]
  }), e[14] = N, e[15] = O) : O = e[15];
  let U;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (U = MXe(xr.Close, {}), e[16] = U) : U = e[16];
  let j;
  e[17] !== O ? (j = mWi(xr.Header, {
    children: [O, U]
  }), e[17] = O, e[18] = j) : j = e[18];
  let $;
  e[19] !== r ? ($ = r.length === 0 ? MXe("div", {
    className: b.className,
    style: b.style,
    children: "Waiting for log entries..."
  }) : r.map(G => mWi("div", {
    className: S.className,
    style: S.style,
    children: [MXe("span", {
      className: w.className,
      style: w.style,
      children: G.timestampLabel
    }), MXe("span", {
      className: I.className,
      style: I.style,
      children: G.message
    })]
  }, `${G.timestampLabel}-${G.message}`)), e[19] = r, e[20] = $) : $ = e[20];
  let H;
  e[21] !== c ? (H = MXe("div", {
    ref: c
  }), e[21] = c, e[22] = H) : H = e[22];
  let W;
  e[23] !== $ || e[24] !== H ? (W = MXe(xr.Content, {
    children: mWi("div", {
      className: g.className,
      style: g.style,
      children: [$, H]
    })
  }), e[23] = $, e[24] = H, e[25] = W) : W = e[25];
  let z;
  e[26] !== s || e[27] !== a ? (z = s > 0 && MXe(xr.Footer, {
    className: P.className,
    style: P.style,
    children: MXe(Fn, {
      onClick: a,
      size: "sm",
      variant: "ghost",
      children: "Clear Logs"
    })
  }), e[26] = s, e[27] = a, e[28] = z) : z = e[28];
  let K;
  return e[29] !== i || e[30] !== n || e[31] !== j || e[32] !== W || e[33] !== z ? (K = mWi(xr, {
    onOpenChange: i,
    open: n,
    size: "lg",
    children: [j, W, z]
  }), e[29] = i, e[30] = n, e[31] = j, e[32] = W, e[33] = z, e[34] = K) : K = e[34], K;
}
var E5T = L({
  "debug-logs-dialog.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as I5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as x5T } from "./react-runtime/react/esm-index-production.js";
import { jsx as f1e, jsxs as R$s, Fragment as A5T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R5T(t) {
  const e = I5T(26),
    {
      reproStepsContent: n,
      visible: i,
      showActions: r,
      debugLogLines: s,
      debugLogCount: o,
      debugLogFilePath: a,
      onProceed: l,
      onMarkFixed: c,
      onClearLogs: u,
      proceedKbs: d,
      markFixedKbs: h
    } = t,
    p = i === void 0 ? !0 : i,
    f = r === void 0 ? !0 : r,
    [g, _] = x5T(!1);
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "glass-1e4uaio glass-a5n6uc"
  }, e[0] = b) : b = e[0];
  const y = b;
  let S;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    _(!0);
  }, e[1] = S) : S = e[1];
  const k = S;
  let w;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (w = f1e(gi.HeaderContent, {
    children: f1e(gi.HeaderTitle, {
      tone: "muted",
      children: "Reproduction Steps"
    })
  }), e[2] = w) : w = e[2];
  let T;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (T = R$s(gi.Header, {
    children: [w, f1e(gi.HeaderTrailing, {
      children: f1e(yEe, {})
    })]
  }), e[3] = T) : T = e[3];
  let I;
  e[4] !== n ? (I = f1e(gi.Body, {
    children: f1e(gi.Content, {
      children: f1e(hT, {
        size: "sm",
        children: n
      })
    })
  }), e[4] = n, e[5] = I) : I = e[5];
  let A;
  e[6] !== o || e[7] !== h || e[8] !== c || e[9] !== l || e[10] !== d || e[11] !== f ? (A = f && f1e(gi.Footer, {
    showBorder: !0,
    secondaryAction: f1e(Fn, {
      kbs: h,
      onClick: c,
      children: "Mark Fixed"
    }),
    tertiaryAction: f1e(Cs, {
      content: f1e(to, {
        title: "Open debug logs"
      }),
      children: R$s(Fn, {
        "aria-label": `Logs, ${o} entries`,
        onClick: k,
        size: "sm",
        variant: "text",
        children: ["Logs", " ", f1e("span", {
          className: y.className,
          style: y.style,
          children: o
        })]
      })
    }),
    primaryAction: f1e(Fn, {
      tone: "danger",
      kbs: d,
      onClick: l,
      variant: "primary",
      children: "Proceed"
    })
  }), e[6] = o, e[7] = h, e[8] = c, e[9] = l, e[10] = d, e[11] = f, e[12] = A) : A = e[12];
  let P;
  e[13] !== I || e[14] !== A || e[15] !== p ? (P = R$s(gi.Root, {
    className: "ui-debug-reproduction-tray",
    "data-component": "debug-reproduction-tray",
    maxHeight: 180,
    visible: p,
    children: [T, I, A]
  }), e[13] = I, e[14] = A, e[15] = p, e[16] = P) : P = e[16];
  let M;
  e[17] !== o || e[18] !== a || e[19] !== s || e[20] !== g || e[21] !== u ? (M = f1e(T5T, {
    logCount: o,
    logFilePath: a,
    logLines: s,
    onClearLogs: u,
    onOpenChange: _,
    open: g
  }), e[17] = o, e[18] = a, e[19] = s, e[20] = g, e[21] = u, e[22] = M) : M = e[22];
  let N;
  return e[23] !== M || e[24] !== P ? (N = R$s(A5T, {
    children: [P, M]
  }), e[23] = M, e[24] = P, e[25] = N) : N = e[25], N;
}
var P5T = L({
  "debug-reproduction-tray-view.react.js"() {
    "use strict";

    E(), Rt(), E5T(), Ace();
  }
});
import { c as EH_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as FMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IH_(t) {
  return !t.reproSteps.isOpen && !t.isStreaming;
}
function M5T({
  autoOpen: t,
  available: e,
  content: n,
  eventKey: i,
  pending: r,
  shortcuts: s
}) {
  return {
    available: e,
    content: n,
    eventKey: i,
    id: "debug-repro",
    shortcuts: s,
    presentation: {
      anchor: ({
        expanded: o,
        toggle: a
      }) => FMc($A_, {
        expanded: o,
        onToggle: a,
        pending: r
      }),
      autoOpen: t,
      type: "anchored"
    }
  };
}
function D5T(t) {
  const e = EH_(14),
    {
      available: n,
      model: i,
      remountKey: r,
      scopeKey: s
    } = t,
    {
      debugLogsState: o,
      debugReproTrayState: a
    } = i,
    l = n && IH_(a),
    c = l ? ["ready"] : [];
  let u;
  e[0] !== n || e[1] !== a ? (u = n && a.sourceBubbleId !== void 0 ? [a.sourceBubbleId] : [], e[0] = n, e[1] = a, e[2] = u) : u = e[2];
  let d;
  e[3] !== s || e[4] !== c || e[5] !== u ? (d = {
    edgeIds: c,
    prefix: "debug-repro",
    scopeKey: s,
    stableIds: u
  }, e[3] = s, e[4] = c, e[5] = u, e[6] = d) : d = e[6];
  const h = tE(d);
  let p;
  return e[7] !== n || e[8] !== o || e[9] !== a || e[10] !== i.debugMarkFixedMessage || e[11] !== i.debugProceedMessage || e[12] !== r ? (p = n ? f => {
    const {
      active: g
    } = f;
    return FMc(N5T, {
      active: g,
      debugLogCount: o.totalCount,
      debugLogFilePath: o.logFilePath,
      debugLogLines: o.logLines,
      defaultMarkFixedMessage: i.debugMarkFixedMessage,
      defaultProceedMessage: i.debugProceedMessage,
      onClearDebugLogs: o.clearLogs,
      state: a
    }, `debug-repro-${r}-${a.sourceBubbleId ?? "none"}`);
  } : null, e[7] = n, e[8] = o, e[9] = a, e[10] = i.debugMarkFixedMessage, e[11] = i.debugProceedMessage, e[12] = r, e[13] = p) : p = e[13], M5T({
    autoOpen: l,
    available: n,
    content: p,
    eventKey: h,
    pending: l,
    shortcuts: l
  });
}