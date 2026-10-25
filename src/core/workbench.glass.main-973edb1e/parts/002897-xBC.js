function xBC({
  open: t,
  onClose: e
}) {
  const n = Qe(iu),
    i = Qe(el),
    {
      breakdown: r,
      loading: s,
      complete: o,
      overviewReady: a,
      error: l,
      resolvedIds: c,
      refresh: u
    } = CBC(t),
    [d, h] = Qp_(void 0),
    [p, f] = Qp_(void 0),
    g = Xp_(T => {
      T || e();
    }, [e]),
    _ = Xp_(async T => {
      h(T.id);
      try {
        await n.executeCommand(T.commandId), await u({
          bypassCache: !0
        });
      } catch (I) {
        i.notify({
          severity: ii.Error,
          message: I instanceof Error ? I.message : `Storage action failed: ${String(I)}`
        });
      } finally {
        h(void 0);
      }
    }, [n, i, u]),
    b = new Map(r.categories.map(T => [T.id, T])),
    y = Zvd(o ? r.categories : C9t.flatMap(T => {
      const I = c.has(T),
        A = b.get(T);
      return I ? A && (A.bytes > 0 || A.keyCount > 0) ? [A] : [] : [{
        id: T,
        bytes: 0,
        keyCount: 0
      }];
    })),
    S = o ? tJy(r) : [],
    k = QZy(r),
    w = JZy(r.categories.filter(T => T.bytes > 0));
  return Bce(xr, {
    "aria-label": "Application storage",
    onOpenChange: g,
    open: t,
    size: "xxl",
    width: 720,
    children: [kT(xr.Header, {
      description: "Usage of the application SQLite database (state.vscdb) by data type.",
      title: "Storage",
      children: kT(xr.Close, {})
    }), kT(xr.Content, {
      children: kT(Uf, {
        direction: "vertical",
        maxHeight: 560,
        children: Bce("div", {
          "data-component": "glass-storage-dialog",
          className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-euugli glass-h8yej3 glass-g31tg3 glass-1xlntvz",
          children: [l ? kT(Jt, {
            color: "secondary",
            size: "sm",
            children: l
          }) : null, Bce("section", {
            className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
            children: [Bce("div", {
              className: "glass-78zum5 glass-1pha0wt glass-1qughib glass-1oot3zn glass-euugli",
              children: [kT(Jt, {
                size: "md",
                weight: "medium",
                children: "Application database"
              }), a ? Bce(Jt, {
                color: "secondary",
                size: "sm",
                children: [Nke(k), " on disk"]
              }) : kT("span", {
                "aria-label": "Calculating total size",
                className: "glass-mpsg8l glass-1wm8ruf glass-4b2ntj glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk",
                children: "Calculating"
              })]
            }), kT(ABC, {
              complete: o,
              groups: w,
              hoveredKey: p,
              onHoverKey: f,
              ready: a,
              totalBytes: Math.max(k, 1)
            }), kT("div", {
              className: "glass-78zum5 glass-1a02dak glass-1oot3zn",
              children: a ? kT(bne, {
                children: w.map(T => {
                  const I = p !== void 0 && p !== T.key;
                  return kT(Cs, {
                    content: () => em_(T),
                    openDelay: 150,
                    placement: "top",
                    children: Bce("span", {
                      onMouseEnter: () => f(T.key),
                      onMouseLeave: () => f(void 0),
                      ...{
                        0: {
                          className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-euugli glass-t0e3qv glass-1hc1fzr"
                        },
                        1: {
                          className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-euugli glass-t0e3qv glass-ti2d7y"
                        }
                      }[!!I << 0],
                      children: [kT("span", {
                        ...Ma(T7.legendDot, Zp_(T))
                      }), kT(Jt, {
                        color: "secondary",
                        size: "sm",
                        children: Jp_(T)
                      })]
                    })
                  }, T.key);
                })
              }) : [0, 1, 2, 3].map(T => Bce("span", {
                className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-euugli glass-t0e3qv glass-1hc1fzr",
                children: [kT("span", {
                  className: "glass-1xc55vz glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-dk7pt glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk"
                }), kT("span", {
                  className: "glass-dk7pt glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk glass-2pejg6"
                })]
              }, T))
            })]
          }), S.length > 0 ? kT(Cg, {
            title: "Recommendations",
            children: kT("div", {
              "data-component": "glass-storage-recommendations",
              className: "glass-78zum5 glass-dt5ytf glass-euugli",
              children: S.map(T => Bce("div", {
                className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-euugli glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-178xt8z glass-1g31smg glass-13fuv20 glass-1aeic0j",
                children: [kT("div", {
                  className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-gd8bvy glass-1fgtraw glass-1043rbw glass-flfp0o glass-1c4vz4f glass-2lah0s glass-dl72j9",
                  children: kT($t, {
                    name: tm_[T.id],
                    size: "base"
                  })
                }), Bce("div", {
                  className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9",
                  children: [kT(Jt, {
                    size: "sm",
                    weight: "medium",
                    children: T.title
                  }), kT(Jt, {
                    color: "secondary",
                    size: "sm",
                    children: T.description
                  })]
                }), kT(Fn, {
                  disabled: d !== void 0,
                  onClick: () => void _(T),
                  size: "sm",
                  variant: "secondary",
                  children: d === T.id ? "Working\u2026" : T.buttonLabel
                })]
              }, T.id))
            })
          }) : null, kT(Cg, {
            title: "Data types",
            children: kT("div", {
              "data-component": "glass-storage-categories",
              className: "glass-78zum5 glass-dt5ytf glass-euugli",
              children: a ? y.map(T => {
                const I = o || c.has(T.id);
                return Bce("div", {
                  className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-euugli glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-178xt8z glass-1g31smg glass-13fuv20 glass-1aeic0j",
                  children: [kT("span", {
                    ...Ma(T7.legendDot, I ? kyc[T.id] : T7.skeletonLine)
                  }), Bce("div", {
                    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9",
                    children: [kT(Jt, {
                      size: "sm",
                      weight: "medium",
                      children: w9t[T.id].label
                    }), Bce(Jt, {
                      color: "secondary",
                      size: "sm",
                      children: [w9t[T.id].description, I && T.keyCount > 0 ? ` \xB7 ${T.keyCount.toLocaleString()} keys` : ""]
                    })]
                  }), I ? kT("span", {
                    className: "glass-mpsg8l glass-1wm8ruf glass-19aaqeu glass-1c4vz4f glass-2lah0s glass-dl72j9",
                    children: Nke(T.bytes)
                  }) : kT("span", {
                    "aria-label": `Calculating ${w9t[T.id].label}`,
                    className: "glass-mpsg8l glass-1wm8ruf glass-4b2ntj glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk",
                    children: "Calculating"
                  })]
                }, T.id);
              }) : C9t.map(T => Bce("div", {
                className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-euugli glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-178xt8z glass-1g31smg glass-13fuv20 glass-1aeic0j",
                children: [kT("span", {
                  className: "glass-1xc55vz glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-dk7pt glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk"
                }), Bce("div", {
                  className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9",
                  children: [kT("span", {
                    className: "glass-dk7pt glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk glass-2pejg6"
                  }), kT("span", {
                    className: "glass-dk7pt glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk glass-1f1nzxn"
                  })]
                }), kT("span", {
                  className: "glass-1e1y6u3 glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk glass-1useyqa glass-dk7pt"
                })]
              }, T))
            })
          })]
        })
      })
    }), kT(xr.Footer, {
      children: Bce("div", {
        className: "glass-78zum5 glass-h8yej3 glass-13a6bvl glass-6s0dn4 glass-1oot3zn",
        children: [kT(Fn, {
          disabled: s,
          onClick: () => void u({
            bypassCache: !0
          }),
          size: "md",
          variant: "secondary",
          children: s ? "Refreshing\u2026" : "Refresh"
        }), kT(Fn, {
          onClick: e,
          size: "md",
          variant: "primary",
          children: "Close"
        })]
      })
    })]
  });
}
function ABC(t) {
  const e = IBC(8),
    {
      complete: n,
      groups: i,
      hoveredKey: r,
      onHoverKey: s,
      ready: o,
      totalBytes: a
    } = t,
    l = i.reduce(RBC, 0),
    c = Math.max(0, a - l);
  let u;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== c || e[5] !== o || e[6] !== a ? (u = kT("div", {
    "data-component": "glass-storage-bar",
    className: "glass-78zum5 glass-6ikm8r glass-10wlt62 glass-h8yej3 glass-17rw0jw glass-137clkk glass-1043rbw glass-flfp0o",
    children: o ? Bce(bne, {
      children: [i.map(d => {
        const h = Math.max(d.bytes > 0 ? a * .004 : 0, d.bytes),
          p = r !== void 0 && r !== d.key;
        return kT(Cs, {
          content: () => em_(d),
          openDelay: 150,
          placement: "top",
          children: kT("div", {
            onMouseEnter: () => s(d.key),
            onMouseLeave: () => s(void 0),
            ...Ma(T7.barSegment, Zp_(d), T7.barSegmentGrow(h), p ? T7.barSegmentDim : null)
          })
        }, d.key);
      }), !n && c > 0 ? kT("div", {
        ...Ma(T7.barRemainder, T7.barSegmentGrow(c))
      }) : null]
    }) : kT("div", {
      className: "glass-h8yej3 glass-5yr21d glass-qcqck4 glass-176vbx1 glass-1aquc0h glass-1sbju2s glass-4hg4is glass-a4qsjk"
    })
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = c, e[5] = o, e[6] = a, e[7] = u) : u = e[7], u;
}
function RBC(t, e) {
  return t + e.bytes;
}
var T7,
  kyc,
  tm_,
  PBC = L({
    "glass-storage-dialog.react.js"() {
      "use strict";

      E(), Rt(), nf(), Smn(), Yn(), Dp(), xc(), EBC(), T7 = {
        barSegment: {
          kZKoxP: "glass-5yr21d",
          k7Eaqz: "glass-euugli",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-1r8uery",
          kaIpWk: "glass-1bl94mz",
          kSiTet: "glass-1hc1fzr",
          kkrTdU: "glass-t0e3qv",
          $$css: !0
        },
        barSegmentGrow: t => [{
          kzQI83: t != null ? "glass-w36f2b" : t,
          $$css: !0
        }, {
          "--x-flexGrow": t ?? void 0
        }],
        barRemainder: {
          kZKoxP: "glass-5yr21d",
          k7Eaqz: "glass-euugli",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1r8uery",
          kaIpWk: "glass-1bl94mz",
          kWkggS: "glass-qcqck4",
          kKVMdj: "glass-176vbx1 glass-1aquc0h",
          k44tkh: "glass-1sbju2s",
          kyAemX: "glass-4hg4is",
          ko0y90: "glass-a4qsjk",
          $$css: !0
        },
        barSegmentDim: {
          kSiTet: "glass-ti2d7y",
          $$css: !0
        },
        legendDot: {
          kzqmXN: "glass-1xc55vz",
          kZKoxP: "glass-dk7pt",
          kaIpWk: "glass-1i4c3av",
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          $$css: !0
        },
        skeletonLine: {
          kZKoxP: "glass-dk7pt",
          kaIpWk: "glass-1e1y6u3",
          kWkggS: "glass-qcqck4",
          kKVMdj: "glass-176vbx1 glass-1aquc0h",
          k44tkh: "glass-1sbju2s",
          kyAemX: "glass-4hg4is",
          ko0y90: "glass-a4qsjk",
          $$css: !0
        },
        chats: {
          kWkggS: "glass-eqke4s",
          $$css: !0
        },
        messages: {
          kWkggS: "glass-1baxt97",
          $$css: !0
        },
        agentBlobs: {
          kWkggS: "glass-1h2qwge",
          $$css: !0
        },
        agentCheckpoints: {
          kWkggS: "glass-1h27yg5",
          $$css: !0
        },
        agentArtifacts: {
          kWkggS: "glass-54x3lz",
          $$css: !0
        },
        checkpoints: {
          kWkggS: "glass-db05xe",
          $$css: !0
        },
        diffs: {
          kWkggS: "glass-1cvdsvx",
          $$css: !0
        },
        cloudAgents: {
          kWkggS: "glass-1qfxjfa",
          $$css: !0
        },
        composerIndex: {
          kWkggS: "glass-1gxx7xa",
          $$css: !0
        },
        settings: {
          kWkggS: "glass-1qfxjfa",
          $$css: !0
        },
        otherKv: {
          kWkggS: "glass-1cvdsvx",
          $$css: !0
        },
        wal: {
          kWkggS: "glass-1h428k6",
          $$css: !0
        },
        sqliteOverhead: {
          kWkggS: "glass-db05xe",
          $$css: !0
        },
        sqliteFree: {
          kWkggS: "glass-1h2qwge",
          $$css: !0
        },
        barOther: {
          kWkggS: "glass-bhuhuz",
          $$css: !0
        }
      }, kyc = {
        chats: T7.chats,
        messages: T7.messages,
        agentBlobs: T7.agentBlobs,
        agentCheckpoints: T7.agentCheckpoints,
        agentArtifacts: T7.agentArtifacts,
        checkpoints: T7.checkpoints,
        diffs: T7.diffs,
        cloudAgents: T7.cloudAgents,
        composerIndex: T7.composerIndex,
        settings: T7.settings,
        otherKv: T7.otherKv,
        wal: T7.wal,
        sqliteOverhead: T7.sqliteOverhead,
        sqliteFree: T7.sqliteFree
      }, tm_ = {
        deleteOldChats: "trash",
        gcAgentKvBlobs: "sparkle",
        reclaimFreeSpace: "database"
      };
    }
  });
function MBC(t, e) {
  return t[e] ?? `UNKNOWN_${e}`;
}
function DBC(t) {
  return t.diagnostics === void 0 ? "NO_STORAGE" : MBC(uu, t.diagnostics.privacyMode);
}
function NBC(t) {
  return {
    text: `Privacy mode ${DBC(t)} turns the preview off for this account; nothing was read or written. Change the account's privacy mode and run again.`
  };
}
function LBC(t) {
  const e = t.diagnostics,
    n = e?.evidenceChatCount ?? 0,
    i = e?.hasRootProjects === !0 ? " This account has a Project, so the chats inside it were not counted." : "";
  switch (e?.noEvidenceReason) {
    case sCi.NO_REPO_GROUP:
      return {
        text: `${n} eligible cloud chats in the evidence window, but no repository (and environment) has two of them.${i}`,
        hint: wyc
      };
    case sCi.ALL_GROUPS_DENIED:
      return {
        text: `Every candidate repository (${e?.deniedGroupCount ?? 0}) denied this account access, so no group reached the model.`
      };
    default:
      return {
        text: `Only ${n} eligible cloud ${n === 1 ? "chat" : "chats"} in the evidence window; two on one repository are needed. Project roots and their chats, local mirrors, subagents and system-initiated chats do not count.${i}`,
        hint: wyc
      };
  }
}
function OBC(t) {
  switch (t.outcome) {
    case Wot.INELIGIBLE_GATE:
      return nm_;
    case Wot.INELIGIBLE_PRIVACY:
      return NBC(t);
    case Wot.NO_EVIDENCE:
      return LBC(t);
    default:
      return;
  }
}
var wyc,
  nm_,
  FBC = L({
    "preview-staged-projects-reason.js"() {
      "use strict";

      E(), Hu(), aI(), wyc = "Local backend: start two or more top-level cloud agents on one repository as this account, then run again.", nm_ = {
        text: "This server still checks a seeding gate; update it."
      };
    }
  }),
  im_ = {};
fa(im_, {
  PreviewStagedProjectsDialog: () => VBC
});
import { c as z4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as BBC, useState as V4s } from "./react-runtime/react/esm-index-production.js";
import { jsx as W2, jsxs as u3e, Fragment as K4s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function X4n(t, e) {
  return t[e] ?? `UNKNOWN_${e}`;
}
function UBC(t, e) {
  return JSON.stringify({
    gather: e,
    payload: t.localPayload ?? null
  }, null, 2);
}
function jBC(t) {
  const {
      response: e,
      localGather: n
    } = t,
    {
      diagnostics: i
    } = e;
  return {
    kind: "ready",
    json: JSON.stringify(e.toJson(), null, 2),
    outcome: X4n(Wot, e.outcome),
    candidateCount: e.candidates.length,
    diagnostics: i === void 0 ? void 0 : {
      promptAttribution: i.promptAttribution,
      model: i.model,
      latencyMs: i.latencyMs,
      cloudChatCount: i.evidenceChatCount,
      local: n === void 0 ? void 0 : {
        received: i.localChatCountReceived,
        admitted: i.localChatCountAdmitted,
        selected: i.localSelectedChatCount,
        rejection: i.localPayloadRejection === YJr.UNSPECIFIED ? void 0 : X4n(YJr, i.localPayloadRejection)
      },
      malformed: e.outcome === Wot.MALFORMED ? {
        shape: X4n(DVa, i.malformedShape),
        replySha8: i.replySha8
      } : void 0,
      noEvidenceReason: e.outcome === Wot.NO_EVIDENCE ? X4n(sCi, i.noEvidenceReason) : void 0,
      privacyMode: e.outcome === Wot.INELIGIBLE_PRIVACY ? X4n(uu, i.privacyMode) : void 0
    },
    localJson: n === void 0 ? void 0 : UBC(t, n),
    reason: OBC(e)
  };
}
function $BC(t) {
  const e = [t.outcome, `${t.candidateCount} candidates`];
  if (t.diagnostics === void 0) e.push("no diagnostics");else if (t.diagnostics.privacyMode !== void 0) e.push(`privacy_mode ${t.diagnostics.privacyMode}`);else {
    e.push(`prompt_attribution ${t.diagnostics.promptAttribution || "(none)"}`, `latency_ms ${t.diagnostics.latencyMs}`, `model ${t.diagnostics.model || "(none)"}`, `cloud ${t.diagnostics.cloudChatCount}`);
    const {
      local: n
    } = t.diagnostics;
    n !== void 0 && e.push(n.rejection === void 0 ? `local ${n.selected}/${n.admitted}/${n.received}` : `local ${n.rejection} (${n.received} sent)`), t.diagnostics.malformed !== void 0 && e.push(`shape ${t.diagnostics.malformed.shape}`, `reply_sha8 ${t.diagnostics.malformed.replySha8 || "(none)"}`), t.diagnostics.noEvidenceReason !== void 0 && e.push(`reason ${t.diagnostics.noEvidenceReason}`);
  }
  return e.join(" \xB7 ");
}
function Cyc(t) {
  return t instanceof Error ? t.message : String(t);
}
function HBC(t) {
  return {
    kind: "seeded",
    summary: `${X4n(Hot, t.outcome)} \xB7 ${t.stagedProjects.length} rows listed`,
    staged: t.stagedProjects.map(e => e.environmentName === void 0 ? `${e.name} \xB7 ${e.repoUrl}` : `${e.name} \xB7 ${e.repoUrl} \xB7 ${e.environmentName}`)
  };
}
function WBC(t) {
  return {
    kind: "deleted",
    summary: `DELETED \xB7 ${t.deletedStagedProjects} rows \xB7 ${t.deletedSeeds} seed rows`
  };
}
function GBC(t) {
  const e = z4s(19),
    {
      state: n
    } = t;
  switch (n.kind) {
    case "idle":
    case "seeding":
    case "deleting":
      return null;
    case "confirming-delete":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = W2(Jt, {
          as: "p",
          color: "secondary",
          "data-component": "preview-staged-projects-delete-disclosure",
          size: "xs",
          children: _m_
        }), e[0] = i) : i = e[0], i;
      }
    case "deleted":
      {
        let i;
        return e[1] !== n.summary ? (i = W2(Jt, {
          as: "p",
          color: "secondary",
          "data-component": "preview-staged-projects-delete-result",
          rootStyle: Q4n.summary,
          size: "sm",
          children: n.summary
        }), e[1] = n.summary, e[2] = i) : i = e[2], i;
      }
    case "seeded":
      {
        let i;
        e[3] !== n.summary ? (i = W2(Jt, {
          as: "p",
          color: "secondary",
          "data-component": "preview-staged-projects-seed-result",
          rootStyle: Q4n.summary,
          size: "sm",
          children: n.summary
        }), e[3] = n.summary, e[4] = i) : i = e[4];
        let r;
        e[5] !== n.staged.length ? (r = u3e(Jt, {
          as: "p",
          color: "secondary",
          size: "sm",
          children: [hm_, " (", n.staged.length, ")"]
        }), e[5] = n.staged.length, e[6] = r) : r = e[6];
        let s;
        e[7] !== n.staged ? (s = n.staged.length === 0 ? "(none)" : n.staged.join(`
`), e[7] = n.staged, e[8] = s) : s = e[8];
        let o;
        e[9] !== s ? (o = W2(Uf, {
          direction: "vertical",
          maxHeight: 160,
          children: W2("pre", {
            "data-component": "preview-staged-projects-staged-list",
            className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-f1vpex glass-1e1y6u3 glass-1wd3ewq glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-126k92a glass-j0a0fe",
            children: s
          })
        }), e[9] = s, e[10] = o) : o = e[10];
        let a;
        return e[11] !== i || e[12] !== r || e[13] !== o ? (a = u3e(K4s, {
          children: [i, r, o]
        }), e[11] = i, e[12] = r, e[13] = o, e[14] = a) : a = e[14], a;
      }
    case "failed":
      {
        let i;
        return e[15] !== n.message ? (i = W2("div", {
          role: "alert",
          className: "glass-1jh5svw glass-1wm8ruf glass-j0a0fe",
          children: n.message
        }), e[15] = n.message, e[16] = i) : i = e[16], i;
      }
    default:
      {
        let i;
        return e[17] !== n ? (i = QL(n, "Unexpected WriteState"), e[17] = n, e[18] = i) : i = e[18], i;
      }
  }
}
function qBC(t) {
  const e = z4s(14),
    {
      state: n,
      busy: i,
      onArm: r,
      onCancel: s,
      onConfirm: o
    } = t;
  switch (n.kind) {
    case "confirming-delete":
      {
        let a;
        e[0] !== s ? (a = W2(Fn, {
          "data-component": "preview-staged-projects-delete-cancel",
          onClick: s,
          size: "md",
          variant: "secondary",
          children: vm_
        }), e[0] = s, e[1] = a) : a = e[1];
        let l;
        e[2] !== i || e[3] !== o ? (l = W2(Fn, {
          "data-component": "preview-staged-projects-delete-confirm",
          disabled: i,
          onClick: o,
          size: "md",
          tone: "danger",
          variant: "primary",
          children: gm_
        }), e[2] = i, e[3] = o, e[4] = l) : l = e[4];
        let c;
        return e[5] !== a || e[6] !== l ? (c = u3e(K4s, {
          children: [a, l]
        }), e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
      }
    case "deleting":
      {
        let a;
        return e[8] === Symbol.for("react.memo_cache_sentinel") ? (a = W2(Fn, {
          "data-component": "preview-staged-projects-delete",
          disabled: !0,
          size: "md",
          tone: "danger",
          variant: "secondary",
          children: fm_
        }), e[8] = a) : a = e[8], a;
      }
    case "idle":
    case "seeding":
    case "seeded":
    case "deleted":
    case "failed":
      {
        let a;
        return e[9] !== i || e[10] !== r ? (a = W2(Fn, {
          "data-component": "preview-staged-projects-delete",
          disabled: i,
          onClick: r,
          size: "md",
          tone: "danger",
          variant: "secondary",
          children: mm_
        }), e[9] = i, e[10] = r, e[11] = a) : a = e[11], a;
      }
    default:
      {
        let a;
        return e[12] !== n ? (a = QL(n, "Unexpected WriteState"), e[12] = n, e[13] = a) : a = e[13], a;
      }
  }
}
function zBC(t) {
  const e = z4s(20),
    {
      state: n
    } = t;
  switch (n.kind) {
    case "loading":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = u3e("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-t9g0qb glass-20eq2h",
          children: [W2(Ig, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "sm",
            variant: "ring"
          }), W2(Jt, {
            as: "span",
            color: "secondary",
            size: "sm",
            children: sm_
          })]
        }), e[0] = i) : i = e[0], i;
      }
    case "ready":
      {
        let i;
        e[1] !== n ? (i = $BC(n), e[1] = n, e[2] = i) : i = e[2];
        let r;
        e[3] !== i ? (r = W2(Jt, {
          as: "p",
          color: "secondary",
          "data-component": "preview-staged-projects-summary",
          rootStyle: Q4n.summary,
          size: "sm",
          children: i
        }), e[3] = i, e[4] = r) : r = e[4];
        let s;
        e[5] !== n.reason ? (s = n.reason !== void 0 ? u3e("div", {
          "data-component": "preview-staged-projects-reason",
          className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-j0a0fe",
          children: [W2(Jt, {
            as: "p",
            size: "sm",
            children: n.reason.text
          }), n.reason.hint !== void 0 ? W2(Jt, {
            as: "p",
            color: "secondary",
            size: "sm",
            children: n.reason.hint
          }) : null]
        }) : null, e[5] = n.reason, e[6] = s) : s = e[6];
        let o;
        e[7] !== n.json ? (o = W2(Uf, {
          direction: "vertical",
          maxHeight: 360,
          children: W2("pre", {
            "data-component": "preview-staged-projects-json",
            className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-f1vpex glass-1e1y6u3 glass-1wd3ewq glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-126k92a glass-j0a0fe",
            children: n.json
          })
        }), e[7] = n.json, e[8] = o) : o = e[8];
        let a;
        e[9] !== n.localJson ? (a = n.localJson === void 0 ? null : u3e(K4s, {
          children: [W2(Jt, {
            as: "p",
            color: "secondary",
            size: "sm",
            children: cm_
          }), W2(Uf, {
            direction: "vertical",
            maxHeight: 200,
            children: W2("pre", {
              "data-component": "preview-staged-projects-local-json",
              className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-f1vpex glass-1e1y6u3 glass-1wd3ewq glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-126k92a glass-j0a0fe",
              children: n.localJson
            })
          })]
        }), e[9] = n.localJson, e[10] = a) : a = e[10];
        let l;
        return e[11] !== r || e[12] !== s || e[13] !== o || e[14] !== a ? (l = u3e(K4s, {
          children: [r, s, o, a]
        }), e[11] = r, e[12] = s, e[13] = o, e[14] = a, e[15] = l) : l = e[15], l;
      }
    case "failed":
      {
        let i;
        return e[16] !== n.message ? (i = W2("div", {
          role: "alert",
          className: "glass-1jh5svw glass-1wm8ruf glass-j0a0fe",
          children: n.message
        }), e[16] = n.message, e[17] = i) : i = e[17], i;
      }
    default:
      {
        let i;
        return e[18] !== n ? (i = QL(n, "Unexpected PreviewState"), e[18] = n, e[19] = i) : i = e[19], i;
      }
  }
}
function VBC(t) {
  const e = z4s(68),
    {
      onClose: n,
      preview: i,
      seedStagedProjects: r,
      deleteStagedProjects: s,
      copyText: o,
      toast: a
    } = t,
    [l, c] = V4s(0),
    [u, d] = V4s(!0),
    h = `${l}:${u}`,
    [p, f] = V4s(void 0),
    g = p !== void 0 && p.loadKey === h && p.preview === i ? p.state : bm_,
    [_, b] = V4s(Eyc),
    y = BBC();
  let S, k;
  e[0] !== u || e[1] !== h || e[2] !== i ? (S = ye => {
    (async () => {
      let Ce;
      try {
        Ce = jBC(await i({
          includeLocalChats: u
        }));
      } catch (De) {
        Ce = {
          kind: "failed",
          message: Cyc(De)
        };
      }
      ye.isDisposed || f({
        loadKey: h,
        preview: i,
        state: Ce
      });
    })();
  }, k = [i, u, h], e[0] = u, e[1] = h, e[2] = i, e[3] = S, e[4] = k) : (S = e[3], k = e[4]), cx(S, k);
  let w;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    c(KBC);
  }, e[5] = w) : w = e[5];
  const T = w;
  let I;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (I = ye => {
    d(ye);
  }, e[6] = I) : I = e[6];
  const A = I;
  let P;
  e[7] !== n ? (P = ye => {
    ye || n();
  }, e[7] = n, e[8] = P) : P = e[8];
  const M = P,
    N = g.kind === "ready" ? g.json : void 0;
  let O;
  e[9] !== o || e[10] !== N || e[11] !== a ? (O = () => {
    N !== void 0 && o(N).then(() => {
      a(om_);
    }, Sr);
  }, e[9] = o, e[10] = N, e[11] = a, e[12] = O) : O = e[12];
  const U = O,
    j = g.kind === "loading" || _.kind === "seeding" || _.kind === "deleting";
  let $;
  e[13] !== u || e[14] !== r ? ($ = () => {
    b({
      kind: "seeding"
    }), r({
      includeLocalChats: u
    }).then(ye => {
      b(HBC(ye));
    }, ye => {
      b({
        kind: "failed",
        message: Cyc(ye)
      });
    });
  }, e[13] = u, e[14] = r, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (W = () => {
    b({
      kind: "confirming-delete"
    });
  }, e[16] = W) : W = e[16];
  const z = W;
  let K;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (K = () => {
    b(Eyc);
  }, e[17] = K) : K = e[17];
  const G = K;
  let Y;
  e[18] !== s ? (Y = () => {
    b({
      kind: "deleting"
    }), s().then(ye => {
      b(WBC(ye));
    }, ye => {
      b({
        kind: "failed",
        message: Cyc(ye)
      });
    });
  }, e[18] = s, e[19] = Y) : Y = e[19];
  const Q = Y;
  let X;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (X = W2(xr.Header, {
    description: rm_,
    title: Tyc,
    children: W2(xr.Close, {})
  }), e[20] = X) : X = e[20];
  let ee;
  e[21] !== y ? (ee = W2(Jt, {
    as: "span",
    id: y,
    size: "sm",
    children: am_
  }), e[21] = y, e[22] = ee) : ee = e[22];
  let te;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (te = W2(Jt, {
    as: "span",
    color: "secondary",
    size: "xs",
    children: lm_
  }), e[23] = te) : te = e[23];
  let ie;
  e[24] !== ee ? (ie = u3e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
    children: [ee, te]
  }), e[24] = ee, e[25] = ie) : ie = e[25];
  let re;
  e[26] !== j || e[27] !== u || e[28] !== y ? (re = W2(Tv, {
    "aria-labelledby": y,
    checked: u,
    disabled: j,
    onCheckedChange: A,
    size: "md"
  }), e[26] = j, e[27] = u, e[28] = y, e[29] = re) : re = e[29];
  let se;
  e[30] !== ie || e[31] !== re ? (se = u3e("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn",
    children: [ie, re]
  }), e[30] = ie, e[31] = re, e[32] = se) : se = e[32];
  let oe;
  e[33] !== g ? (oe = W2(zBC, {
    state: g
  }), e[33] = g, e[34] = oe) : oe = e[34];
  let le;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (le = W2(Jt, {
    as: "p",
    color: "secondary",
    size: "xs",
    children: pm_
  }), e[35] = le) : le = e[35];
  let ce;
  e[36] !== _ ? (ce = W2(GBC, {
    state: _
  }), e[36] = _, e[37] = ce) : ce = e[37];
  let ae;
  e[38] !== se || e[39] !== oe || e[40] !== ce ? (ae = u3e(xr.Content, {
    rootStyle: Q4n.body,
    children: [se, oe, le, ce]
  }), e[38] = se, e[39] = oe, e[40] = ce, e[41] = ae) : ae = e[41];
  let de;
  e[42] !== U || e[43] !== g.kind ? (de = g.kind === "ready" ? W2(Fn, {
    onClick: U,
    size: "md",
    variant: "secondary",
    children: "Copy"
  }) : null, e[42] = U, e[43] = g.kind, e[44] = de) : de = e[44];
  let ue;
  e[45] !== j || e[46] !== Q || e[47] !== _ ? (ue = W2(qBC, {
    busy: j,
    onArm: z,
    onCancel: G,
    onConfirm: Q,
    state: _
  }), e[45] = j, e[46] = Q, e[47] = _, e[48] = ue) : ue = e[48];
  const pe = _.kind === "seeding" ? dm_ : um_;
  let me;
  e[49] !== j || e[50] !== H || e[51] !== pe ? (me = W2(Fn, {
    "data-component": "preview-staged-projects-seed",
    disabled: j,
    onClick: H,
    size: "md",
    variant: "secondary",
    children: pe
  }), e[49] = j, e[50] = H, e[51] = pe, e[52] = me) : me = e[52];
  const fe = g.kind === "failed" ? "Retry" : "Run again";
  let be;
  e[53] !== j || e[54] !== fe ? (be = W2(Fn, {
    disabled: j,
    onClick: T,
    size: "md",
    variant: "secondary",
    children: fe
  }), e[53] = j, e[54] = fe, e[55] = be) : be = e[55];
  let ge;
  e[56] !== n ? (ge = W2(Fn, {
    onClick: n,
    size: "md",
    variant: "primary",
    children: "Close"
  }), e[56] = n, e[57] = ge) : ge = e[57];
  let _e;
  e[58] !== de || e[59] !== ue || e[60] !== me || e[61] !== be || e[62] !== ge ? (_e = u3e(xr.Footer, {
    rootStyle: Q4n.footer,
    children: [de, ue, me, be, ge]
  }), e[58] = de, e[59] = ue, e[60] = me, e[61] = be, e[62] = ge, e[63] = _e) : _e = e[63];
  let Ee;
  return e[64] !== M || e[65] !== ae || e[66] !== _e ? (Ee = u3e(xr, {
    "aria-label": Tyc,
    onOpenChange: M,
    open: !0,
    size: "xl",
    children: [X, ae, _e]
  }), e[64] = M, e[65] = ae, e[66] = _e, e[67] = Ee) : Ee = e[67], Ee;
}
function KBC(t) {
  return t + 1;
}
var Tyc,
  rm_,
  sm_,
  om_,
  am_,
  lm_,
  cm_,
  um_,
  dm_,
  hm_,
  pm_,
  mm_,
  fm_,
  gm_,
  vm_,
  _m_,
  bm_,
  Eyc,
  Q4n,
  YBC = L({
    "preview-staged-projects-dialog.react.js"() {
      "use strict";

      E(), Rt(), Hu(), aI(), gE(), bi(), WA(), FBC(), Tyc = "Preview Staged Projects", rm_ = "Runs the seed pipeline as a dry run for this account. Nothing is written unless you seed.", sm_ = "Running the seed pipeline\u2026", om_ = "Copied", am_ = "Include local chats", lm_ = "Sends redacted headers of your recent local chats (title, branch, repo, ages) with the request. Nothing is stored server-side.", cm_ = "Local evidence sent by this client", um_ = "Seed StagedProjects", dm_ = "Seeding\u2026", hm_ = "Staged Projects now listed for this account", pm_ = "Seeding runs the pipeline again with the evidence gathered at that moment and persists its result, so the rows may differ from the preview. It ignores this account's existing Projects and replaces its current staged rows; promoted and dismissed rows stay.", mm_ = "Delete Staged Projects", fm_ = "Deleting\u2026", gm_ = "Confirm delete", vm_ = "Cancel", _m_ = "Deletes every staged row for this account, promoted and dismissed rows included, and its seed rows, so the next reload seeds this account as it would a new user. Projects already created stay.", bm_ = {
        kind: "loading"
      }, Eyc = {
        kind: "idle"
      }, Q4n = {
        body: {
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-h8yej3",
          kXwgrk: "glass-dt5ytf",
          kGNEyG: "glass-1qjc9v5",
          kOIVth: "glass-1oot3zn",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        summary: {
          kMv6JI: "glass-mpsg8l",
          kHjlTd: "glass-j0a0fe",
          $$css: !0
        },
        footer: {
          kjj79g: "glass-13a6bvl",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-ehausa",
          $$css: !0
        }
      };
    }
  });
import { c as Z4n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as kN, jsxs as enn, Fragment as XBC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QBC(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KB` : t < 1024 * 1024 * 1024 ? `${(t / (1024 * 1024)).toFixed(1)} MB` : `${(t / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}
function ZBC(t) {
  return ym_[t] ?? t;
}