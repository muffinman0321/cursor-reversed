var n1v,
  i1v,
  r1v,
  s1v,
  hQl,
  o1v,
  a1v,
  l1v,
  c1v,
  u1v,
  d1v,
  h1v,
  p1v = L({
    "PrHeaderLayout.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Xyv(), UCw(), rye(), LC(), e1v(), n1v = Ct("<div class=bc-inline-agent-tabs-slot>"), i1v = Ct("<div class=bc-instance-header-title-and-subtitle-group><div class=bc-instance-header-title-container><div class=bc-instance-header-title>"), r1v = Ct("<div class=bc-instance-header-row-main>"), s1v = Ct("<span class=bc-instance-header-separator>\xB7"), hQl = Ct("<span>"), o1v = Ct('<span class=bc-instance-header-branch-name><div class="relative overflow-hidden cursor-pointer gap-1 flex items-center"><span></span><span><span>'), a1v = Ct('<span class="text-[var(--vscode-descriptionForeground)] inline-flex items-center gap-1 min-w-0 flex-shrink bc-into-non-default-base-branch"><span class="text-[var(--vscode-descriptionForeground)] opacity-70 shrink-0">into</span><span class="relative overflow-hidden cursor-pointer flex items-center min-w-0 flex-1"><span></span><span><span>'), l1v = Ct("<span class=bc-instance-header-model-container><span class=text-[var(--cursor-text-tertiary)]>\xB7"), c1v = Ct("<div class=bc-instance-header-options>"), u1v = Ct('<div class="bc-instance-header-row-secondary pr-header-secondary-row">'), d1v = Ct("<div>"), h1v = Ct("<div class=bc-instance-header><div class=bc-instance-header-top><div class=bc-instance-header-content>");
    }
  }),
  m1v,
  f1v,
  $Cw = L({
    "backgroundComposerSlackIcon.js"() {
      "use strict";

      E(), ut(), ut(), x0(), ZIt(), m1v = Ct('<div class="flex items-center justify-center w-4 h-4"><svg width=13 height=12 viewBox="0 0 13 12"xmlns=http://www.w3.org/2000/svg fill=currentColor><g><path d="M3.39658 7.58287C3.39658 8.2767 2.8298 8.84348 2.13597 8.84348C1.44215 8.84348 0.875366 8.2767 0.875366 7.58287C0.875366 6.88905 1.44215 6.32227 2.13597 6.32227H3.39658V7.58287Z"fill=currentColor></path><path d="M4.03146 7.58287C4.03146 6.88905 4.59825 6.32227 5.29207 6.32227C5.9859 6.32227 6.55268 6.88905 6.55268 7.58287V10.7393C6.55268 11.4331 5.9859 11.9999 5.29207 11.9999C4.59825 11.9999 4.03146 11.4331 4.03146 10.7393V7.58287Z"fill=currentColor></path><path d="M5.29207 2.52122C4.59825 2.52122 4.03146 1.95443 4.03146 1.26061C4.03146 0.566785 4.59825 0 5.29207 0C5.9859 0 6.55268 0.566785 6.55268 1.26061V2.52122H5.29207Z"fill=currentColor></path><path d="M5.29238 3.15611C5.98621 3.15611 6.55299 3.7229 6.55299 4.41672C6.55299 5.11054 5.98621 5.67733 5.29238 5.67733H2.13597C1.44215 5.67733 0.875366 5.11054 0.875366 4.41672C0.875366 3.7229 1.44215 3.15611 2.13597 3.15611H5.29238Z"fill=currentColor></path><path d="M10.3542 4.41672C10.3542 3.7229 10.9209 3.15611 11.6148 3.15611C12.3086 3.15611 12.8754 3.7229 12.8754 4.41672C12.8754 5.11054 12.3086 5.67733 11.6148 5.67733H10.3542V4.41672Z"fill=currentColor></path><path d="M9.71885 4.41702C9.71885 5.11084 9.15206 5.67762 8.45824 5.67762C7.76442 5.67762 7.19763 5.11084 7.19763 4.41702V1.26061C7.19763 0.566785 7.76442 0 8.45824 0C9.15206 0 9.71885 0.566785 9.71885 1.26061V4.41702Z"fill=currentColor></path><path d="M8.45824 9.47879C9.15206 9.47879 9.71885 10.0456 9.71885 10.7394C9.71885 11.4332 9.15206 12 8.45824 12C7.76442 12 7.19763 11.4332 7.19763 10.7394V9.47879H8.45824Z"fill=currentColor></path><path d="M8.45824 8.84348C7.76442 8.84348 7.19763 8.2767 7.19763 7.58287C7.19763 6.88905 7.76442 6.32227 8.45824 6.32227H11.6146C12.3085 6.32227 12.8753 6.88905 12.8753 7.58287C12.8753 8.2767 12.3085 8.84348 11.6146 8.84348H8.45824Z"fill=currentColor>'), f1v = t => {
        const {
          showLargeHover: e,
          hideHover: n
        } = tct();
        return (() => {
          var i = m1v();
          return i.addEventListener("mouseleave", () => n()), i.addEventListener("mouseenter", r => e(r, "From Slack", $u.BELOW)), Wn(r => (r = t.fill ?? "var(--cursor-text-secondary)") != null ? i.style.setProperty("color", r) : i.style.removeProperty("color")), i;
        })();
      };
    }
  }),
  g1v,
  v1v,
  HCw = L({
    "backgroundComposerWebIcon.js"() {
      "use strict";

      E(), ut(), ut(), x0(), ZIt(), g1v = Ct('<div class="flex items-center justify-center w-4 h-4"><svg width=12 height=11 viewBox="0 0 12 11"xmlns=http://www.w3.org/2000/svg fill=currentColor class=scale-[1.2]><path d="M6.18066 9.1123C6.02767 9.1123 5.87956 9.05208 5.73633 8.93164C5.59635 8.80794 5.52637 8.68099 5.52637 8.55078C5.52637 8.40104 5.55729 8.26107 5.61914 8.13086C5.68424 7.9974 5.71517 7.84928 5.71191 7.68652C5.71191 7.62793 5.68587 7.57096 5.63379 7.51562C5.58171 7.46029 5.48405 7.38216 5.34082 7.28125C5.20085 7.18034 4.99902 7.0306 4.73535 6.83203C4.48796 6.64974 4.36426 6.43815 4.36426 6.19727C4.36426 6.10612 4.38379 6.02799 4.42285 5.96289C4.46517 5.89453 4.50586 5.82943 4.54492 5.76758C4.58398 5.70573 4.60352 5.64062 4.60352 5.57227C4.60352 5.51042 4.57259 5.4502 4.51074 5.3916C4.44889 5.33301 4.361 5.25326 4.24707 5.15234L3.53906 4.53711C3.20378 4.24414 2.94987 3.96419 2.77734 3.69727C2.60482 3.43034 2.53158 3.17155 2.55762 2.9209C2.58366 2.68001 2.69759 2.44401 2.89941 2.21289C3.10124 1.98177 3.36165 1.77181 3.68066 1.58301C3.99967 1.39421 4.35775 1.24447 4.75488 1.13379C5.15202 1.01986 5.55892 0.962891 5.97559 0.962891C6.5485 0.962891 7.05794 1.04915 7.50391 1.22168C7.94987 1.39421 8.25911 1.62207 8.43164 1.90527C8.35026 2.07129 8.23307 2.22754 8.08008 2.37402C7.93034 2.51725 7.76595 2.64909 7.58691 2.76953C7.40788 2.88672 7.2321 2.99089 7.05957 3.08203C6.88704 3.17318 6.7373 3.24967 6.61035 3.31152C6.67546 3.41895 6.72917 3.51823 6.77148 3.60938C6.8138 3.69727 6.83496 3.78516 6.83496 3.87305C6.83496 4.02279 6.79427 4.14648 6.71289 4.24414C6.63151 4.33854 6.5127 4.38574 6.35645 4.38574C6.22624 4.38574 6.09928 4.35319 5.97559 4.28809C5.85514 4.22298 5.74121 4.15788 5.63379 4.09277C5.52962 4.02767 5.43848 3.99512 5.36035 3.99512C5.29199 3.99512 5.2334 4.01302 5.18457 4.04883C5.13574 4.08464 5.11133 4.13672 5.11133 4.20508C5.11133 4.26367 5.14388 4.33854 5.20898 4.42969C5.27409 4.51758 5.35547 4.60384 5.45312 4.68848C5.55404 4.77311 5.65332 4.84473 5.75098 4.90332C5.85189 4.95866 5.93652 4.98633 6.00488 4.98633C6.09928 4.98633 6.2002 4.95866 6.30762 4.90332C6.41829 4.84473 6.52409 4.78776 6.625 4.73242C6.72917 4.67383 6.82194 4.64453 6.90332 4.64453C7.04004 4.64453 7.19954 4.69336 7.38184 4.79102C7.56413 4.88867 7.74154 5.01237 7.91406 5.16211C8.08659 5.31185 8.22819 5.46647 8.33887 5.62598C8.44954 5.78223 8.50488 5.92057 8.50488 6.04102C8.50488 6.20378 8.44629 6.41374 8.3291 6.6709C8.21191 6.92806 8.05892 7.19824 7.87012 7.48145C7.68132 7.76139 7.47949 8.02507 7.26465 8.27246C7.05306 8.51986 6.84961 8.72168 6.6543 8.87793C6.46224 9.03418 6.30436 9.1123 6.18066 9.1123ZM5.99512 10.5186C5.2985 10.5186 4.64583 10.3867 4.03711 10.123C3.42839 9.86263 2.8929 9.5013 2.43066 9.03906C1.96842 8.58008 1.60547 8.04622 1.3418 7.4375C1.08138 6.82552 0.951172 6.17122 0.951172 5.47461C0.951172 4.77799 1.08138 4.12533 1.3418 3.5166C1.60547 2.90462 1.96842 2.36751 2.43066 1.90527C2.8929 1.44303 3.42839 1.08171 4.03711 0.821289C4.64583 0.560872 5.2985 0.430664 5.99512 0.430664C6.69173 0.430664 7.3444 0.560872 7.95312 0.821289C8.5651 1.08171 9.10221 1.44303 9.56445 1.90527C10.0267 2.36751 10.388 2.90462 10.6484 3.5166C10.9121 4.12533 11.0439 4.77799 11.0439 5.47461C11.0439 6.17122 10.9121 6.82552 10.6484 7.4375C10.388 8.04622 10.0267 8.58008 9.56445 9.03906C9.10221 9.5013 8.5651 9.86263 7.95312 10.123C7.3444 10.3867 6.69173 10.5186 5.99512 10.5186ZM5.99512 9.7373C6.58431 9.7373 7.13607 9.625 7.65039 9.40039C8.16471 9.17904 8.61719 8.87467 9.00781 8.4873C9.39844 8.09668 9.70443 7.64421 9.92578 7.12988C10.1471 6.61556 10.2578 6.0638 10.2578 5.47461C10.2578 4.88542 10.1471 4.33366 9.92578 3.81934C9.70443 3.30501 9.39844 2.85254 9.00781 2.46191C8.61719 2.07129 8.16471 1.7653 7.65039 1.54395C7.13607 1.32259 6.58431 1.21191 5.99512 1.21191C5.40918 1.21191 4.85905 1.32259 4.34473 1.54395C3.8304 1.7653 3.3763 2.07129 2.98242 2.46191C2.5918 2.85254 2.28581 3.30501 2.06445 3.81934C1.84635 4.33366 1.7373 4.88542 1.7373 5.47461C1.7373 6.0638 1.84635 6.61556 2.06445 7.12988C2.28581 7.64421 2.5918 8.09668 2.98242 8.4873C3.3763 8.87467 3.8304 9.17904 4.34473 9.40039C4.85905 9.625 5.40918 9.7373 5.99512 9.7373Z">'), v1v = t => {
        const {
          showLargeHover: e,
          hideHover: n
        } = tct();
        return (() => {
          var i = g1v();
          return i.addEventListener("mouseleave", () => n()), i.addEventListener("mouseenter", r => e(r, "From Web", $u.BELOW)), Wn(r => (r = t.fill ?? "var(--cursor-text-secondary)") != null ? i.style.setProperty("color", r) : i.style.removeProperty("color")), i;
        })();
      };
    }
  }),
  WCw = L({
    "ApplyChangesButton.css"() {}
  });
function GCw(t) {
  const e = as(),
    [n, i] = Yt(!1);
  jn(() => {
    t.disabled || i(!0);
  });
  const r = () => {
      t.isLoading || t.onApplyChangesLocally?.();
    },
    s = () => {
      t.isLoading || t.onCheckoutLocally?.(!1);
    },
    o = c => {
      c.stopPropagation(), c.preventDefault();
      const u = [{
        id: "apply-all",
        label: "Apply",
        tooltip: "Apply changes locally",
        class: void 0,
        enabled: !t.isLoading,
        run: () => r()
      }, {
        id: "checkout-branch",
        label: "Checkout Branch",
        tooltip: "Checkout branch locally",
        class: void 0,
        enabled: !t.isLoading,
        run: () => t.onCheckoutLocally?.(!1)
      }];
      e.experimentService.checkFeatureGate("cloud_agent_checkout_convert_to_local", {
        disableExposureLog: !1
      }) && u.push({
        id: "checkout-branch-convert-local",
        label: "Checkout & Move to Local",
        tooltip: "Checkout branch and convert agent to local mode",
        class: void 0,
        enabled: !t.isLoading,
        run: () => t.onCheckoutLocally?.(!0)
      }), e.contextMenuService.showContextMenu({
        getAnchor: () => c.target,
        getActions: () => u
      });
    },
    a = () => t.isLoading || t.disabled && !n(),
    l = () => t.isLoading;
  return (() => {
    var c = _1v(),
      u = c.firstChild,
      d = u.firstChild,
      h = d.firstChild;
    return je(u, Ie(dl, {
      get variant() {
        return t.short ? "secondary" : "outline";
      },
      onMouseDown: p => {
        p.preventDefault(), s();
      },
      get class() {
        return `apply-changes-btn-main bc-action-button !rounded-none${t.short ? " !py-0" : ""}`;
      },
      get leftContent() {
        return Kr(() => !!l())() ? Ie(xTe, {
          get onPrimaryButton() {
            return t.variant === "primary";
          }
        }) : void 0;
      },
      get disabled() {
        return a();
      },
      get disabledHintText() {
        return a() ? t.disabledHintText : void 0;
      },
      children: "Checkout Branch"
    }), d), d.addEventListener("click", p => {
      a() || o(p);
    }), Wn(p => {
      var f = `apply-changes-btn-container ${t.class || ""}`,
        g = `apply-changes-btn-chevron ${a() ? "opacity-50 cursor-not-allowed" : ""} ${t.short ? "apply-changes-btn-chevron-secondary" : "apply-changes-btn-chevron-outline"}`,
        _ = a() ? t.disabledHintText : "Select action",
        b = ni.asClassName(yt.chevronDown);
      return f !== p.e && Lr(c, p.e = f), g !== p.t && Lr(d, p.t = g), _ !== p.a && So(d, "title", p.a = _), b !== p.o && Lr(h, p.o = b), p;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), c;
  })();
}
var _1v,
  qCw = L({
    "ApplyChangesButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), W1(), m9e(), WCw(), _1v = Ct("<div><div class=apply-changes-btn><div><span>");
    }
  }),
  zCw = L({
    "BackgroundComposerActionButtons.css"() {}
  }),
  VCw = L({
    "PullRequestButton.css"() {}
  });
function KCw(t) {
  const e = as(),
    n = vt(() => t.existingPrUrl ? () => t.onCreateOrViewPR() : () => t.onCreateOrViewPR()),
    i = vt(() => t.existingPrUrl ? "View PR" : "Create PR"),
    r = vt(() => t.isPrButtonLoading || t.isConvertingDraft || t.isMerging || !1),
    s = () => !!(t.hasLoadedPrStatus && t.isDraft && t.onOpenPrFromDraft),
    o = () => !!(t.hasLoadedPrStatus && !t.isDraft && t.canMerge && !t.isCheckingMergeability && t.onMergePR),
    a = () => {
      const u = [];
      return t.existingPrUrl ? (u.push({
        id: "view-pr",
        label: "View PR",
        tooltip: "Open pull request in browser",
        class: void 0,
        enabled: !r(),
        run: () => t.onCreateOrViewPR()
      }), s() && u.push({
        id: "open-pr-from-draft",
        label: "Mark ready for review",
        tooltip: "Convert draft PR to open PR",
        class: void 0,
        enabled: !t.isConvertingDraft && !r(),
        run: () => t.onOpenPrFromDraft?.()
      }), o() && (u.push({
        id: "separator-merge",
        label: "",
        tooltip: "",
        class: "separator",
        enabled: !1,
        run: () => {}
      }), u.push({
        id: "squash-merge",
        label: "Squash merge",
        tooltip: "Squash all commits into one",
        class: void 0,
        enabled: !t.isMerging,
        run: () => t.onMergePR?.("squash")
      }), u.push({
        id: "rebase-merge",
        label: "Rebase merge",
        tooltip: "Rebase and merge commits",
        class: void 0,
        enabled: !t.isMerging,
        run: () => t.onMergePR?.("rebase")
      }), u.push({
        id: "merge-commit",
        label: "Merge commit",
        tooltip: "Create a merge commit",
        class: void 0,
        enabled: !t.isMerging,
        run: () => t.onMergePR?.("merge")
      }))) : u.push({
        id: "create-pr",
        label: "Create PR",
        tooltip: "Create a new pull request",
        class: void 0,
        enabled: !t.disabled && !r(),
        run: () => t.onCreateOrViewPR()
      }), u;
    },
    l = vt(() => !!t.existingPrUrl && (s() || o())),
    c = u => {
      u.stopPropagation(), u.preventDefault();
      const d = a();
      e.contextMenuService.showContextMenu({
        getAnchor: () => u.target,
        getActions: () => d
      });
    };
  return (() => {
    var u = y1v(),
      d = u.firstChild;
    return je(d, Ie(Bt, {
      get when() {
        return l();
      },
      get fallback() {
        return Ie(dl, {
          variant: "outline",
          onMouseDown: h => {
            h.preventDefault(), !t.disabled && !r() && n()();
          },
          class: "bc-action-button !shadow-none",
          get leftContent() {
            return Kr(() => !!r())() ? Ie(xTe, {
              onPrimaryButton: !1
            }) : void 0;
          },
          get disabled() {
            return t.disabled || r();
          },
          get disabledHintText() {
            return t.disabledHintText;
          },
          get children() {
            return i();
          }
        });
      },
      get children() {
        return [Ie(dl, {
          variant: "outline",
          onMouseDown: h => {
            h.preventDefault(), !t.disabled && !r() && n()();
          },
          class: "pull-request-btn-main bc-action-button !rounded-none",
          get leftContent() {
            return Kr(() => !!r())() ? Ie(xTe, {
              onPrimaryButton: !1
            }) : void 0;
          },
          get disabled() {
            return t.disabled || r();
          },
          get disabledHintText() {
            return t.disabledHintText;
          },
          get children() {
            return i();
          }
        }), (() => {
          var h = b1v(),
            p = h.firstChild;
          return h.addEventListener("click", f => {
            !t.disabled && !r() && c(f);
          }), Wn(f => {
            var g = `pull-request-btn-chevron ${t.disabled || r() ? "opacity-50 cursor-not-allowed" : ""} pull-request-btn-chevron-outline`,
              _ = t.disabled ? t.disabledHintText : "More PR options",
              b = ni.asClassName(yt.chevronDown);
            return g !== f.e && Lr(h, f.e = g), _ !== f.t && So(h, "title", f.t = _), b !== f.a && Lr(p, f.a = b), f;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), h;
        })()];
      }
    })), u;
  })();
}
var b1v,
  y1v,
  YCw = L({
    "PullRequestButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), W1(), m9e(), VCw(), b1v = Ct("<div><span>"), y1v = Ct("<div class=pull-request-btn-container><div class=pull-request-btn>");
    }
  });
function XCw(t) {
  const [e, n] = Yt("squash"),
    i = vt(() => !!t.isDiffStatsLoading),
    r = vt(() => {
      if (t.isDiffStatsLoading) return "Loading...";
    }),
    s = vt(() => {
      if (t.isPrStatusLoading) return "Loading PR status...";
      if (!t.existingPrUrl && !t.isDiffStatsLoading && i()) return "No changes to create PR";
    }),
    o = vt(() => !!(t.isCheckingReviewChanges || !t.hasReviewChanges)),
    a = vt(() => {
      if (t.isCheckingReviewChanges) return "Checking for changes...";
      if (!t.hasReviewChanges) return "No changes to review";
    }),
    l = async d => {
      try {
        await t.onCheckoutLocally?.(d);
      } finally {}
    },
    c = async () => {
      try {
        await t.onApplyChangesLocally?.();
      } finally {}
    },
    u = vt(() => t.hasStartedVm && !t.isArchived && !t.isAgentRunning);
  return Ie(Bt, {
    get when() {
      return u();
    },
    get fallback() {
      return k1v();
    },
    get children() {
      var d = S1v();
      return je(d, Ie(KCw, {
        get existingPrUrl() {
          return t.existingPrUrl;
        },
        get isDraft() {
          return t.isDraft;
        },
        get canMerge() {
          return t.canMerge;
        },
        get hasLoadedPrStatus() {
          return t.hasLoadedPrStatus;
        },
        get isPrButtonLoading() {
          return t.isPrButtonLoading;
        },
        get isPrStatusLoading() {
          return t.isPrStatusLoading;
        },
        get isConvertingDraft() {
          return t.isConvertingDraft;
        },
        get isMerging() {
          return t.isMerging;
        },
        get isCheckingMergeability() {
          return t.isCheckingMergeability;
        },
        get disabled() {
          return t.isPrStatusLoading || !t.existingPrUrl && i();
        },
        get disabledHintText() {
          return s();
        },
        get onCreateOrViewPR() {
          return t.onCreateOrViewPR;
        },
        get onOpenPrFromDraft() {
          return t.onOpenPrFromDraft;
        },
        get onMergePR() {
          return t.onMergePR;
        },
        get mergeType() {
          return e();
        },
        onMergeTypeChange: n
      }), null), je(d, Ie(GCw, {
        onApplyChangesLocally: c,
        onCheckoutLocally: l,
        get isLoading() {
          return t.isApplyingChangesLocally;
        },
        get disabled() {
          return i();
        },
        get disabledHintText() {
          return r();
        }
      }), null), je(d, Ie(dl, {
        variant: "secondary",
        get onClick() {
          return t.handleReviewAll;
        },
        class: "!gap-1.5 bc-action-button",
        get disabled() {
          return o();
        },
        get disabledHintText() {
          return a();
        },
        children: "Review"
      }), null), d;
    }
  });
}
function QCw(t) {
  const e = as(),
    [n, i] = Yt(!1),
    [r, s] = Yt(null),
    [o, a] = Yt(!1),
    [l, c] = Yt(!1),
    [u, d] = Yt(null),
    [h, p] = Yt(!1),
    [f, g] = Yt(!1),
    [_, b] = Yt(void 0),
    y = gTd(() => {
      const ee = e.composerDataService.scanAllComposersForBackgroundAgentId(t.bcId);
      if (ee) return e.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: t.bcId,
        composerId: ee
      });
    }, "not_loaded"),
    S = () => e.backgroundComposerDataService.getBcDataInMainWindow(t.bcId),
    k = vt(() => S()?.isCreatingPR ?? !1),
    w = vt(() => S()?.isCheckingOutLocally ?? !1),
    T = vt(() => S()?.isApplyingChangesLocally ?? !1),
    I = vt(() => _()),
    [A, P] = Yt(!1),
    [M, N] = Yt(!0),
    O = vt(() => A() || k() || n()),
    U = vt(() => {
      const ee = e.backgroundComposerDataService.data.backgroundComposers.find(se => se.bcId === t.bcId),
        te = () => {
          if (ee?.diffStats) return (ee.diffStats.totalFiles ?? 0) > 0 || (ee.diffStats.totalAdded ?? 0) > 0 || (ee.diffStats.totalRemoved ?? 0) > 0;
          if (ee?.cachedFileCount !== void 0) return ee.cachedFileCount > 0;
        };
      if (ee?.diffChangesHash, e.backgroundComposerService.bcIdForThisWindow() === t.bcId) {
        const se = e.backgroundComposerDataService.getInWindowBcData(),
          oe = se?.detailedDiff ?? se?.renderedDetailedDiffs;
        if (oe) {
          const ce = (oe.diff?.diffs?.length ?? 0) > 0,
            ae = (oe.submoduleDiffs ?? []).some(de => (de.diff?.diffs?.length ?? 0) > 0);
          if (ce || ae) return !0;
        }
        const le = te();
        return le !== void 0 ? le : !!t.hasChanges;
      }
      const re = te();
      return re !== void 0 ? re : !!t.hasChanges;
    });
  jn(() => {
    if (!t.bcId) {
      N(!1);
      return;
    }
    N(U());
  });
  const j = async () => {
    const ee = e.composerDataService.scanLoadedComposersForBackgroundAgentId(t.bcId);
    if (!ee) {
      e.notificationService.error("No associated composer found for this background agent");
      return;
    }
    e.analyticsService.trackEvent("review_changes.opened", {
      entrypoint: "background_composer_actions",
      composer_id: ee
    }), await e.reviewChangesService.openOrUpdateReviewChangesEditor(ee, {
      fromBackgroundAgent: {
        bcId: t.bcId
      }
    });
  };
  jn(() => {
    t.bcId;
    const ee = y();
    ee !== "not_loaded" ? (P(!1), b(ee.prUrl)) : P(!0);
  });
  const $ = ee => ee.bcId !== t.bcId || ee.prUrl !== I(),
    H = async ee => {
      if (!ee) return;
      const te = t.bcId,
        ie = {
          bcId: te,
          prUrl: ee
        };
      if (!$(ie)) {
        a(!0);
        try {
          const re = await e.aiService.backgroundComposerClient(),
            se = new ges({
              prUrl: ee
            }),
            oe = await re.checkPullRequestMergeability(se);
          if ($(ie)) return;
          s(oe), e.backgroundComposerDataService.setData("backgroundComposers", le => le.bcId === te, "cachedPrMergeability", {
            canMerge: oe.canMerge,
            error: oe.error
          });
        } catch {
          $(ie) || s(null);
        } finally {
          $(ie) || a(!1);
        }
      }
    },
    W = async ee => {
      if (!ee) return;
      const te = t.bcId,
        ie = {
          bcId: te,
          prUrl: ee
        };
      if (!$(ie)) try {
        const re = await e.aiService.backgroundComposerClient(),
          se = new fes({
            prUrl: ee
          }),
          oe = await re.getPullRequestMergeStatus(se);
        if ($(ie)) return;
        d(oe), g(!0), e.backgroundComposerDataService.setData("backgroundComposers", le => le.bcId === te, "cachedPrStatus", {
          isDraft: oe.isDraft,
          isMerged: oe.isMerged,
          isClosed: oe.isClosed,
          state: oe.state,
          mergeableState: oe.mergeableState
        });
      } catch {
        if ($(ie)) return;
        d(null), g(!0);
      }
    };
  tu(() => {
    const ee = S(),
      te = ee?.cachedPrStatus,
      ie = ee?.cachedPrMergeability;
    ee?.peekContentPrUrl && b(ee.peekContentPrUrl), te && (d({
      isDraft: te.isDraft ?? !1,
      isMerged: te.isMerged ?? !1,
      isClosed: te.isClosed ?? !1,
      state: te.state ?? "",
      mergeableState: te.mergeableState ?? ""
    }), g(!0)), ie && s({
      canMerge: ie.canMerge ?? !1,
      error: ie.error ?? ""
    });
  }), jn(() => {
    const ee = I();
    ee ? (W(ee), H(ee)) : (s(null), d(null), a(!1));
  });
  const z = vt(() => r()?.canMerge ?? !1);
  return Ie(XCw, {
    get existingPrUrl() {
      return I();
    },
    handleReviewAll: j,
    get isAgentRunning() {
      return t.isAgentRunning;
    },
    get isDiffStatsLoading() {
      return t.isDiffStatsLoading;
    },
    get hasChanges() {
      return t.hasChanges;
    },
    get hasStartedVm() {
      return t.hasStartedVm;
    },
    get isArchived() {
      return t.isArchived;
    },
    get isPrButtonLoading() {
      return O();
    },
    get isPrStatusLoading() {
      return A();
    },
    get isCheckingMergeability() {
      return o();
    },
    get isMerging() {
      return l();
    },
    get canMerge() {
      return z();
    },
    get mergeError() {
      return r()?.error;
    },
    get mergeableState() {
      return r()?.mergeableState;
    },
    get isCheckingOutLocally() {
      return w();
    },
    get isApplyingChangesLocally() {
      return T();
    },
    get isDraft() {
      return u()?.isDraft;
    },
    get isConvertingDraft() {
      return h();
    },
    get hasLoadedPrStatus() {
      return f();
    },
    isCheckingReviewChanges: !1,
    get hasReviewChanges() {
      return M();
    },
    get chatWidth() {
      return t.chatWidth;
    },
    vsContext: e,
    onCheckoutLocally: async ee => {
      await e.commandService.executeCommand(cQl.ID, {
        bcId: t.bcId,
        convertToLocal: ee ?? !1
      });
    },
    onApplyChangesLocally: async () => {
      await e.commandService.executeCommand(DFi.ID, {
        bcId: t.bcId
      });
    },
    onCreateOrViewPR: async () => {
      const ee = t.bcId,
        te = e.cloudEnvironmentTemplateService,
        ie = I();
      if (ie) {
        try {
          const re = await Q8l({
            prUrl: ie,
            aiService: e.aiService,
            adminSettingsService: e.adminSettingsService,
            experimentService: e.experimentService,
            cloudEnvironmentTemplateService: te
          });
          await e.openerService.open(re);
        } catch (re) {
          console.error("[BackgroundComposerActionButtons] Failed to open preferred PR URL:", re);
          try {
            await e.openerService.open(ie);
          } catch (se) {
            console.error("[BackgroundComposerActionButtons] Failed to open PR URL:", se);
          }
        }
        return;
      }
      i(!0), e.backgroundComposerDataService.setData("backgroundComposers", re => re.bcId === ee, "isCreatingPR", !0);
      try {
        const se = await (await e.aiService.backgroundComposerClient()).openPRBackgroundComposer({
          bcId: ee
        });
        if (!se.success) e.notificationService.error(`Failed to create pull request: ${se.error ?? "Unknown error"}`);else if (se.prUrl) {
          e.backgroundComposerDataService.setData("backgroundComposers", oe => oe.bcId === ee, "peekContentPrUrl", se.prUrl), b(se.prUrl);
          try {
            await f6i({
              prUrl: se.prUrl,
              aiService: e.aiService,
              adminSettingsService: e.adminSettingsService,
              experimentService: e.experimentService,
              cloudEnvironmentTemplateService: te,
              openPullRequestUrl: async oe => {
                await e.openerService.open(oe);
              },
              onPreferredOpenError: oe => {
                console.error("[BackgroundComposerActionButtons] Failed to open preferred PR URL:", oe);
              }
            }), e.notificationService.info("Pull Request created");
          } catch (oe) {
            e.notificationService.error(`Pull request created, but failed to open it: ${oe?.message ?? String(oe)}`);
          }
          await new Promise(oe => setTimeout(oe, 500));
        } else e.notificationService.info("Pull Request created");
      } catch (re) {
        e.notificationService.error(`Failed to create pull request: ${re?.message ?? String(re)}`);
      } finally {
        i(!1), e.backgroundComposerDataService.setData("backgroundComposers", re => re.bcId === ee, "isCreatingPR", !1);
      }
    },
    onMergePR: async ee => {
      const te = I();
      if (!(!te || !z())) {
        c(!0);
        try {
          const ie = await e.aiService.backgroundComposerClient(),
            re = new bes({
              prUrl: te,
              mergeMethod: ee
            }),
            se = await ie.mergePullRequest(re);
          se.success ? (e.notificationService.info("Pull Request merged successfully"), await H(te)) : e.notificationService.error(`Failed to merge PR: ${se.error}`);
        } catch (ie) {
          e.notificationService.error(`Failed to merge PR: ${ie?.message ?? String(ie)}`);
        } finally {
          c(!1);
        }
      }
    },
    onOpenPrFromDraft: async () => {
      const ee = t.bcId;
      if (ee) {
        p(!0);
        try {
          const te = await e.aiService.backgroundComposerClient(),
            ie = new yes({
              bcId: ee
            }),
            re = await te.convertPullRequestFromDraft(ie);
          if (!re.success) {
            e.notificationService.error(`Failed to open PR: ${re.error}`);
            return;
          }
          const se = I();
          se && (await W(se), await H(se)), e.notificationService.info("Pull Request marked ready for review");
        } catch (te) {
          e.notificationService.error(`Failed to open PR: ${te?.message ?? String(te)}`);
        } finally {
          p(!1);
        }
      }
    }
  });
}
var S1v,
  k1v,
  ZCw = L({
    "BackgroundComposerActionButtons.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Hu(), Xk(), Vo(), Ime(), W1(), zRs(), qCw(), zCw(), YCw(), S1v = Ct('<div class="background-composer-header-action-buttons flex gap-2">'), k1v = Ct("<div class=bc-action-buttons-placeholder>");
    }
  });