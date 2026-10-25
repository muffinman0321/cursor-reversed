function ot(e) {
      return new Promise(t => {
        const r = (0, w.spawn)("npx", e, {
          cwd: (0, he.homedir)(),
          env: nt(process.env),
          stdio: ["ignore", "pipe", "pipe"],
          detached: !0
        });
        let n = "";
        const s = e => {
          n = (n + e.toString()).slice(-Qe);
        };
        r.stdout.on("data", s), r.stderr.on("data", s);
        let o = !1;
        const i = e => {
            o || (o = !0, clearTimeout(a), t({
              ...e,
              output: n.replace(Ze, "")
            }));
          },
          a = setTimeout(() => {
            !function (e) {
              if (void 0 !== e.pid) try {
                return void process.kill(-e.pid, "SIGKILL");
              } catch {}
              e.kill("SIGKILL");
            }(r), i({
              exitCode: void 0,
              reason: "Timed out after 5 minutes"
            });
          }, Ye);
        r.on("error", t => {
          const r = "ENOENT" === t.code;
          i({
            exitCode: void 0,
            reason: r ? `npx was not found. Install Node.js (https://nodejs.org), then run: ${rt(e)}` : `Could not run npx: ${t.message}`
          });
        }), r.on("close", (e, t) => {
          i(null === e ? {
            exitCode: void 0,
            reason: `The skills CLI was stopped by ${t ?? "a signal"}`
          } : {
            exitCode: e
          });
        });
      });
    }
    function it(e) {
      const t = [];
      for (const r of e.split(et)) {
        const e = r.replace(/\s+/g, " ").trim();
        e.length > 0 && e !== t[t.length - 1] && t.push(e);
      }
      const r = t.join(" ");
      return r.length <= Xe ? r : r.slice(-Xe).replace(/^\S+\s+/, "");
    }
    async function at(e) {
      const t = function (e) {
        return ["-y", void 0 === e.version ? Ke : `skills@${e.version}`, "add", e.source, ...e.skills.flatMap(e => ["--skill", e]), "-g", "-a", "cursor", "-y"];
      }(e);
      if ("win32" === process.platform) return {
        ok: !1,
        exitCode: void 0,
        output: "",
        errorMessage: `Automatic install isn't supported on Windows yet. Run this in a terminal: ${rt(t)}`,
        unsupportedPlatform: !0
      };
      const r = function () {
          const e = (0, he.homedir)();
          return [(0, v.join)(e, ".agents", "skills"), (0, v.join)(e, ".cursor", "skills")];
        }(),
        n = await Promise.all(r.map(st)),
        s = await ot(t);
      if (0 !== s.exitCode) return {
        ok: !1,
        exitCode: s.exitCode,
        output: s.output,
        errorMessage: void 0 === s.exitCode ? s.reason : it(s.output) || `The skills CLI exited with code ${s.exitCode}`
      };
      const o = await Promise.all(r.map(st)),
        i = new Set();
      return o.forEach((e, t) => {
        for (const r of e) n[t].has(r) || i.add(r);
      }), {
        ok: !0,
        installedSkills: [...i].sort(),
        output: s.output
      };
    }
    function ct(e) {
      e.subscriptions.push(H.commands.registerCommand(Ge, async e => (function (e) {
        if (void 0 === e || "string" != typeof e.source || !ze.test(e.source) || !Array.isArray(e.skills) || e.skills.some(e => "string" != typeof e || !We.test(e)) || void 0 !== e.version && ("string" != typeof e.version || !He.test(e.version))) throw new Error("runSkillsCliAdd requires a source, skill filters, and version made of URL-safe characters");
      }(e), await at(e))));
    }
    var lt = __webpack_require__(83737);
    const ut = Symbol.for("anysphere.agent-store-sync.local-subagent-store-mounters.v1");
    function dt() {
      const e = Reflect.get(globalThis, ut);
      if (e instanceof Set) return e;
      const t = new Set();
      return Reflect.set(globalThis, ut, t), t;
    }
    var pt = __webpack_require__(56241);
    const mt = "agentStore.skillRoots.v1",
      ht = 6048e5;
    let ft = Promise.resolve();
    function gt(e) {
      return Array.isArray(e) && 2 === e.length && ("user" === e[0] || "team" === e[0]) && "string" == typeof e[1] && e[1].length > 0;
    }
    function yt(e, t, r = Date.now()) {
      if (void 0 === t.authId) return;
      const n = e.get(mt);
      return !function (e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return "string" == typeof t.authId && ("number" == typeof t.teamId || null === t.teamId) && "boolean" == typeof t.enabled && Array.isArray(t.mountKeys) && t.mountKeys.every(gt) && "number" == typeof t.writtenAt && Number.isFinite(t.writtenAt);
      }(n) || n.authId !== t.authId || n.teamId !== (t.teamId ?? null) || Math.abs(r - n.writtenAt) > ht ? void 0 : {
        enabled: n.enabled,
        mountKeys: n.mountKeys
      };
    }
    var wt = __webpack_require__(61933),
      vt = __webpack_require__(13342),
      _t = __webpack_require__(8592);
    const bt = "aiserver.v1.";
    class St extends _t.HL {
      static get runtime() {
        return (0, _t.kU)(this, "runtime", vt.proto3);
      }
      static $p() {
        return bt;
      }
    }
    var kt = (0, _t.QT)(vt.proto3, bt, "UnifyEligibilityReason", [[0, "UNSPECIFIED"], [1, "BLOCKLISTED"], [2, "ENTERPRISE"], [3, "REQUEST_BASED_PRICING"], [4, "OUTSTANDING_INVOICE"], [5, "STRIPE_CREDIT_BALANCE"], [7, "UNSAFE_SUBSCRIPTION_STATUS"], [8, "ALIPAY_PAYMENT_METHOD"]], 1),
      xt = (0, _t.QT)(vt.proto3, bt, "UnifyPendingMergeState", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "DELAYED"]], 1);
    class Et extends St {
      constructor(e) {
        super(), vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Et().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Et().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Et().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Et, e, t);
      }
      static $() {
        return ["IndividualUnifyEligibilitySubject"];
      }
    }
    class It extends St {
      constructor(e) {
        super(), this.subject = {
          case: void 0
        }, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new It().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new It().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new It().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(It, e, t);
      }
      static $() {
        return ["GetUnifyEligibilityRequest|1 individual #0 subject|2 cursor_team_id 5 subject", Et];
      }
    }
    class Tt extends St {
      constructor(e) {
        super(), this.eligible = !1, this.reason = kt.UNSPECIFIED, this.userFacingMessage = "", this.reasons = [], this.canOptInToNewPricing = !1, this.outstandingInvoiceUrl = "", vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Tt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Tt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Tt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Tt, e, t);
      }
      static $() {
        return ["GetUnifyEligibilityResponse|1 eligible 8|2 reason #0|3 user_facing_message 9|4 reasons #0*|5 can_opt_in_to_new_pricing 8|7 outstanding_invoice_url 9|8 pending_merge #1?", kt, Ct];
      }
    }
    class Ct extends St {
      constructor(e) {
        super(), this.state = xt.UNSPECIFIED, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ct().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ct().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ct().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Ct, e, t);
      }
      static $() {
        return ["UnifyPendingMerge|1 state #0", xt];
      }
    }
    class Pt extends _t.HL {
      static get runtime() {
        return (0, _t.kU)(this, "runtime", vt.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class At extends Pt {
      constructor(e) {
        super(), this.subjectKey = "", this.score = 0, this.sampleCount = 0, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new At().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new At().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new At().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(At, e, t);
      }
      static $() {
        return ["SubjectScore|1 subject_key 9|2 score 1|3 sample_count 1"];
      }
    }
    class Rt extends Pt {
      constructor(e) {
        super(), this.sourceWatermarkMs = vt.protoInt64.zero, this.generatedAtMs = vt.protoInt64.zero, this.expiresAtMs = vt.protoInt64.zero, this.scores = [], vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Rt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Rt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Rt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Rt, e, t);
      }
      static $() {
        return ["ProjectionScoreSet|1 source_watermark_ms 3|2 generated_at_ms 3|3 expires_at_ms 3|4 scores #0*", At];
      }
    }
    class Mt extends Pt {
      constructor(e) {
        super(), this.policyId = "", this.knownSnapshotVersion = vt.protoInt64.zero, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Mt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Mt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Mt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Mt, e, t);
      }
      static $() {
        return ["GetProjectionSnapshotRequest|1 policy_id 9|2 known_snapshot_version 4"];
      }
    }
    class Jt extends Pt {
      constructor(e) {
        super(), this.policyId = "", this.policyVersion = 0, this.snapshotVersion = vt.protoInt64.zero, this.notModified = !1, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Jt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Jt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Jt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Jt, e, t);
      }
      static $() {
        return ["GetProjectionSnapshotResponse|1 policy_id 9|2 policy_version 13|3 snapshot_version 4|4 team #0|5 not_modified 8", Rt];
      }
    }
    class Ot extends _t.HL {
      static get runtime() {
        return (0, _t.kU)(this, "runtime", vt.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class Bt extends Ot {
      constructor(e) {
        super(), this.teamId = 0, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Bt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Bt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Bt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Bt, e, t);
      }
      static $() {
        return ["ListRepoLearnedRulesRequest|1 team_id 5"];
      }
    }
    class Dt extends Ot {
      constructor(e) {
        super(), this.enabled = !1, this.items = [], this.truncated = !1, this.hiddenCount = 0, this.live = !1, this.canEdit = !1, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Dt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Dt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Dt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Dt, e, t);
      }
      static $() {
        return ["ListRepoLearnedRulesResponse|1 enabled 8|2 items #0*|3 truncated 8|4 hidden_count 5|5 live 8|6 can_edit 8", qt];
      }
    }
    class qt extends Ot {
      constructor(e) {
        super(), this.id = "", this.repoId = "", this.gitRemoteOrigin = "", this.title = "", this.appliesWhen = "", this.content = "", this.kind = "", this.scopedPaths = [], this.status = "", this.importance = 0, vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new qt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new qt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new qt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(qt, e, t);
      }
      static $() {
        return ["RepoLearnedRule|1 id 9|2 repo_id 9|3 git_remote_origin 9|4 title 9|5 applies_when 9|6 content 9|7 kind 9|8 item_class 9?|9 scoped_paths 9*|10 status 9|11 importance 5|12 would_promote_at #0|13 archived_at #0|14 archived_reason 9?|15 created_at #0|16 updated_at #0|17 source 9?", vt.Timestamp];
      }
    }
    class Nt extends Ot {
      constructor(e) {
        super(), this.teamId = 0, this.id = "", vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Nt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Nt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Nt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Nt, e, t);
      }
      static $() {
        return ["RemoveRepoLearnedRuleRequest|1 team_id 5|2 id 9"];
      }
    }
    class Ft extends Ot {
      constructor(e) {
        super(), vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ft().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ft().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ft().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Ft, e, t);
      }
      static $() {
        return ["RemoveRepoLearnedRuleResponse"];
      }
    }
    class Ut extends _t.HL {
      static get runtime() {
        return (0, _t.kU)(this, "runtime", vt.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class Lt extends Ut {
      constructor(e) {
        super(), this.teamId = 0, this.serviceAccountId = "", vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Lt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Lt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Lt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Lt, e, t);
      }
      static $() {
        return ["SuspendTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class $t extends Ut {
      constructor(e) {
        super(), vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new $t().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new $t().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new $t().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals($t, e, t);
      }
      static $() {
        return ["SuspendTeamServiceAccountResponse"];
      }
    }
    class jt extends Ut {
      constructor(e) {
        super(), this.teamId = 0, this.serviceAccountId = "", vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(jt, e, t);
      }
      static $() {
        return ["ResumeTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class Gt extends Ut {
      constructor(e) {
        super(), vt.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gt().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gt().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gt().fromJsonString(e, t);
      }
      static equals(e, t) {
        return vt.proto3.util.equals(Gt, e, t);
      }
      static $() {
        return ["ResumeTeamServiceAccountResponse"];
      }
    }