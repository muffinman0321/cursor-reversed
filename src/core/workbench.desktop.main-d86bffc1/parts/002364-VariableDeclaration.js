var LPb = Et("<div><span>Slow request<span></span><span>(<!>)</span><span>Skip the wait.</span></span><span>"),
  Afr = Et("<span>here"),
  NPb = Et("<div><div><span>"),
  OPb = Et("<div>"),
  FPb = Et('<div><span class="make-shine text-[12px]">'),
  xNp = Et("<span>"),
  BPb = Et("<span>fast requests"),
  OKo = To(!1),
  ANp = e => {
    const t = xr(),
      n = t.cursorAuthenticationService.membershipType(),
      i = He(() => !(e.hideDotsLoading ?? !1)),
      r = Ug();
    r.set(OKo, !1);
    const s = $a(r, OKo),
      o = g => {
        r.set(OKo, g);
      },
      a = He(() => e.queueGeneration?.queuePositionResponse),
      c = He(() => a() !== void 0 && (a()?.position !== -1 || a()?.secondsLeftToWait !== void 0 || a()?.newQueuePosition !== void 0)),
      l = He(() => a() !== void 0);
    sn(() => {
      const g = l();
      RNp(t).then(({
        usageBasedPremiumRequestsEnabled: f,
        isUsagePricingEnabled: v
      }) => {
        o(f), t.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
          isUsagePricingEnabled: v
        });
      }).catch(f => {
        console.error(f);
      });
    });
    const u = () => {
        e.setIsUpsellFastRequestsShowing(!1), e.setIsUpsellingUsageBasedPricing?.(!1), e.setIsUpsellingHardLimit?.(!1);
      },
      h = () => {
        e.setIsUpsellingUsageBasedPricing?.(!0);
      },
      p = async () => {
        e.setIsUpsellingHardLimit?.(!0);
      };
    return (() => {
      var g = OPb();
      return g.style.setProperty("color", "var(--vscode-input-foreground)"), g.style.setProperty("margin-left", "4px"), Fe(g, _e(Dt, {
        get when() {
          return c();
        },
        get fallback() {
          return _e(Dt, {
            get when() {
              return i() && e.isLoading;
            },
            fallback: [],
            get children() {
              var f = FPb(),
                v = f.firstChild;
              return f.style.setProperty("color", "var(--cursor-text-secondary)"), f.style.setProperty("display", "inline-flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("gap", "6px"), Fe(f, _e(PPb, {}), v), Fe(v, _e(Dt, {
                get when() {
                  return e.statusMessages?.at(0);
                },
                children: b => (() => {
                  var y = xNp();
                  return y.style.setProperty("font-size", "10px"), Fe(y, b), y;
                })()
              })), f;
            }
          });
        },
        get children() {
          return _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return a()?.secondsLeftToWait !== void 0 || a()?.newQueuePosition !== void 0;
                },
                get children() {
                  var f = LPb(),
                    v = f.firstChild,
                    b = v.firstChild,
                    y = b.nextSibling,
                    w = y.nextSibling,
                    E = w.firstChild,
                    x = E.nextSibling,
                    A = x.nextSibling,
                    M = w.nextSibling;
                  return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "column"), f.style.setProperty("opacity", "0.5"), y.style.setProperty("width", "15px"), y.style.setProperty("display", "inline-block"), Fe(y, _e(WIt, {
                    show: !0
                  })), w.style.setProperty("display", "inline-block"), Fe(w, () => a()?.secondsLeftToWait ?? a()?.newQueuePosition, x), M.addEventListener("click", () => {
                    t.uiOverlayService.showUsageBasedPricingModal(a()?.usageEventDetails ?? "justshow");
                  }), M.style.setProperty("display", "inline"), M.style.setProperty("cursor", "pointer"), Dn(D => (D = `${String(a()?.secondsLeftToWait ?? a()?.newQueuePosition).length * 10 + 10}px`) != null ? w.style.setProperty("width", D) : w.style.removeProperty("width")), f;
                }
              }), _e(Gd, {
                when: !0,
                get children() {
                  var f = NPb(),
                    v = f.firstChild,
                    b = v.firstChild;
                  return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "row"), f.style.setProperty("align-items", "center"), f.style.setProperty("gap", "0.25rem"), f.style.setProperty("opacity", "0.5"), Fe(b, _e(Dt, {
                    get when() {
                      return Wr(() => !!a()?.modelForSlowPoolNudgeData)() && !$Pb(t, a()?.modelForSlowPoolNudgeData?.model);
                    },
                    get children() {
                      return [Wr(() => UPb(t, a()?.modelForSlowPoolNudgeData, u, e.queueGeneration?.rerunQuery)), " "];
                    }
                  }), null), Fe(b, _e(Dt, {
                    get when() {
                      return n === Ji.PRO || n === Ji.PRO_PLUS || n === Ji.ULTRA;
                    },
                    get fallback() {
                      return _e(Dt, {
                        get when() {
                          return n === Ji.ENTERPRISE;
                        },
                        get fallback() {
                          return ["upgrade", " ", (() => {
                            var y = Afr();
                            return MA(y, "click", t.cursorAuthenticationService.settings), y.style.setProperty("display", "inline"), y.style.setProperty("cursor", "pointer"), y;
                          })(), " "];
                        },
                        get children() {
                          return _e(Dt, {
                            get when() {
                              return s();
                            },
                            get fallback() {
                              return ["add fast requests", " ", (() => {
                                var y = Afr();
                                return MA(y, "click", t.cursorAuthenticationService.settings), y.style.setProperty("display", "inline"), y.style.setProperty("cursor", "pointer"), y;
                              })(), "."];
                            },
                            get children() {
                              return ["get fast access", " ", (() => {
                                var y = Afr();
                                return y.addEventListener("click", h), y.style.setProperty("display", "inline"), y.style.setProperty("cursor", "pointer"), y;
                              })()];
                            }
                          });
                        }
                      });
                    },
                    get children() {
                      return _e(Dt, {
                        get when() {
                          return s();
                        },
                        get fallback() {
                          return ["add", " ", (() => {
                            var y = BPb();
                            return y.addEventListener("click", () => {
                              e.setIsUpsellFastRequestsShowing(!0);
                            }), y.style.setProperty("display", "inline"), y.style.setProperty("cursor", "pointer"), y;
                          })(), "."];
                        },
                        get children() {
                          return ["get fast access", " ", (() => {
                            var y = Afr();
                            return y.addEventListener("click", () => {
                              t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.isUsagePricingEnabled ? (Rfr(t), p()) : h();
                            }), y.style.setProperty("display", "inline"), y.style.setProperty("cursor", "pointer"), y;
                          })()];
                        }
                      });
                    }
                  }), null), Fe(v, _e(WIt, {
                    show: !0
                  }), null), f;
                }
              })];
            }
          });
        }
      })), g;
    })();
  };
function UPb(e, t, n, i) {
  const r = t.message,
    s = t.model,
    o = r.split("<model-name>"),
    a = [];
  return o.forEach((c, l) => {
    a.push(c), l < o.length - 1 && a.push((() => {
      var u = xNp();
      return u.addEventListener("click", () => HPb(e, s, n, i)), u.style.setProperty("cursor", "pointer"), u.style.setProperty("display", "inline"), Fe(u, s === "default" ? "Auto" : s), u;
    })());
  }), a.filter(c => c !== "");
}
function $Pb(e, t) {
  return e.modelConfigService.getModelConfig("composer").modelName === t;
}
function HPb(e, t, n, i) {
  e.modelConfigService.setModelConfig("composer", {
    modelName: t,
    maxMode: !1
  }), i?.(), n();
}
var WPb = async e => {
    const {
      isUsagePricingEnabled: t
    } = await RNp(e);
    e.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
      isUsagePricingEnabled: t
    });
  },
  RNp = async e => {
    try {
      const t = await e.cursorAuthenticationService.dashboardClient(),
        n = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
        i = await t.getUsageBasedPremiumRequests({
          teamId: n?.at(0)
        });
      return await Rfr(e), {
        usageBasedPremiumRequestsEnabled: !0,
        isUsagePricingEnabled: i.usageBasedPremiumRequests
      };
    } catch {
      return {
        usageBasedPremiumRequestsEnabled: !1,
        isUsagePricingEnabled: !1
      };
    }
  },
  Rfr = async e => {
    const t = await e.cursorAuthenticationService.dashboardClient(),
      n = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
      i = await t.getHardLimit({
        teamId: n?.at(0)
      });
    return e.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
      usageHardLimit: i.hardLimit
    }), i.hardLimit;
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), I(), $u(), yi(), I(), yi();
var MNp = S.makeEnum("aiserver.v1.UnifyEligibilityReason", [{
    no: 0,
    name: "UNIFY_ELIGIBILITY_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_ELIGIBILITY_REASON_BLOCKLISTED",
    localName: "BLOCKLISTED"
  }, {
    no: 2,
    name: "UNIFY_ELIGIBILITY_REASON_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 3,
    name: "UNIFY_ELIGIBILITY_REASON_REQUEST_BASED_PRICING",
    localName: "REQUEST_BASED_PRICING"
  }, {
    no: 4,
    name: "UNIFY_ELIGIBILITY_REASON_OUTSTANDING_INVOICE",
    localName: "OUTSTANDING_INVOICE"
  }, {
    no: 5,
    name: "UNIFY_ELIGIBILITY_REASON_STRIPE_CREDIT_BALANCE",
    localName: "STRIPE_CREDIT_BALANCE"
  }, {
    no: 7,
    name: "UNIFY_ELIGIBILITY_REASON_UNSAFE_SUBSCRIPTION_STATUS",
    localName: "UNSAFE_SUBSCRIPTION_STATUS"
  }, {
    no: 8,
    name: "UNIFY_ELIGIBILITY_REASON_ALIPAY_PAYMENT_METHOD",
    localName: "ALIPAY_PAYMENT_METHOD"
  }]),
  GPb = S.makeEnum("aiserver.v1.UnifyPendingMergeState", [{
    no: 0,
    name: "UNIFY_PENDING_MERGE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_PENDING_MERGE_STATE_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "UNIFY_PENDING_MERGE_STATE_DELAYED",
    localName: "DELAYED"
  }]),
  jPb = S.makeMessageType("aiserver.v1.IndividualUnifyEligibilitySubject", []),
  DNp = S.makeMessageType("aiserver.v1.GetUnifyEligibilityRequest", () => [{
    no: 1,
    name: "individual",
    kind: "message",
    T: jPb,
    oneof: "subject"
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    oneof: "subject"
  }]),
  PNp = S.makeMessageType("aiserver.v1.GetUnifyEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(MNp)
  }, {
    no: 3,
    name: "user_facing_message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reasons",
    kind: "enum",
    T: S.getEnumType(MNp),
    repeated: !0
  }, {
    no: 5,
    name: "can_opt_in_to_new_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "outstanding_invoice_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "pending_merge",
    kind: "message",
    T: VPb,
    opt: !0
  }]),
  VPb = S.makeMessageType("aiserver.v1.UnifyPendingMerge", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: S.getEnumType(GPb)
  }]);
I(), yi();
var qPb = S.makeMessageType("aiserver.v1.SubjectScore", () => [{
    no: 1,
    name: "subject_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "sample_count",
    kind: "scalar",
    T: 1
  }]),
  zPb = S.makeMessageType("aiserver.v1.ProjectionScoreSet", () => [{
    no: 1,
    name: "source_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "scores",
    kind: "message",
    T: qPb,
    repeated: !0
  }]),
  LNp = S.makeMessageType("aiserver.v1.GetProjectionSnapshotRequest", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "known_snapshot_version",
    kind: "scalar",
    T: 4
  }]),
  KPb = S.makeMessageType("aiserver.v1.GetProjectionSnapshotResponse", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "policy_version",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "snapshot_version",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "team",
    kind: "message",
    T: zPb
  }, {
    no: 5,
    name: "not_modified",
    kind: "scalar",
    T: 8
  }]);
I(), yi();
var YPb = S.makeMessageType("aiserver.v1.ListRepoLearnedRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  XPb = S.makeMessageType("aiserver.v1.ListRepoLearnedRulesResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: ZPb,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "hidden_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "live",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "can_edit",
    kind: "scalar",
    T: 8
  }]),
  ZPb = S.makeMessageType("aiserver.v1.RepoLearnedRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_remote_origin",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "applies_when",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "item_class",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "importance",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "would_promote_at",
    kind: "message",
    T: Mr
  }, {
    no: 13,
    name: "archived_at",
    kind: "message",
    T: Mr
  }, {
    no: 14,
    name: "archived_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "created_at",
    kind: "message",
    T: Mr
  }, {
    no: 16,
    name: "updated_at",
    kind: "message",
    T: Mr
  }, {
    no: 17,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  QPb = S.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  JPb = S.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleResponse", []);
I(), yi();