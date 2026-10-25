class y1 extends p1 {
      constructor(t) {
        super(), this.creationTimestamp = a.protoInt64.zero, this.payload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y1, t, r);
      }
      static $() {
        return ["PodEvent|49 creation_timestamp 4|26 error #0 payload|1 debug_event 9 payload|43 hydration_started #1 payload|44 hydration_progress #2 payload|45 hydration_completed #1 payload|51 clone_started_v2 #3 payload|52 clone_completed_v2 #4 payload|33 checkout_started #1 payload|34 checkout_completed #1 payload|2 build_started 9 payload|3 build_status_message 9 payload|27 build_step_started #5 payload|28 build_status_line #6 payload|29 internal_build_message #7 payload|30 build_exit_code 5 payload|14 prepare_stdout 9 payload|15 prepare_stderr 9 payload|16 prepare_exit_code 3 payload|50 install_command #8 payload|17 install_stdout 9 payload|18 install_stderr 9 payload|19 install_exit_code 3 payload|46 verify_stdout 9 payload|47 verify_stderr 9 payload|48 verify_exit_code 3 payload|6 start_stdout 9 payload|7 start_stderr 9 payload|8 start_exit_code 3 payload|20 extension_install_stdout #9 payload|21 extension_install_stderr #9 payload|22 extension_install_exit_code #10 payload|35 snapshot_started #1 payload|36 snapshot_completed #1 payload|9 creation_completed #1 payload|10 post_start_stdout 9 payload|11 post_start_stderr 9 payload|12 post_start_exit_code 3 payload|23 extension_start_stdout #9 payload|24 extension_start_stderr #9 payload|25 extension_start_exit_code #10 payload|13 startup_completed #1 payload|37 image_pull_started #11 payload|38 image_pull_layer_update #12 payload|39 image_pull_status_update #13 payload|40 image_pull_completed #14 payload|41 blocked_repo_state #15 payload|42 acquired_repo_state #1 payload|53 private_worker_ready #1 payload|54 waiting_for_worker #16 payload|55 span_started #17 payload|56 span_ended #18 payload|57 lifecycle_process_restarted #19 payload|58 lifecycle_process_exited #20 payload", v1, a.Empty, b1, N1, M1, I1, T1, x1, O1, k1, P1, E1, R1, U1, A1, _1, q1, S1, B1, w1, J1];
      }
    }
    class w1 extends p1 {
      constructor(t) {
        super(), this.attempt = 0, this.previousExitCode = 0, this.reason = d1.UNSPECIFIED, this.commandName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w1, t, r);
      }
      static $() {
        return ["LifecycleProcessRestarted|1 attempt 13|2 previous_exit_code 5|3 reason #0|4 command_name 9", d1];
      }
    }
    class J1 extends p1 {
      constructor(t) {
        super(), this.exitCode = 0, this.commandName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J1, t, r);
      }
      static $() {
        return ["LifecycleProcessExited|1 exit_code 5|2 command_name 9"];
      }
    }
    class S1 extends p1 {
      constructor(t) {
        super(), this.spanId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S1, t, r);
      }
      static $() {
        return ["SpanStarted|1 span_id 9|2 name 9|3 parent_span_id 9?|5 href 9?"];
      }
    }
    class B1 extends p1 {
      constructor(t) {
        super(), this.spanId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B1, t, r);
      }
      static $() {
        return ["SpanEnded|1 span_id 9"];
      }
    }
    class q1 extends p1 {
      constructor(t) {
        super(), this.retryCount = 0, this.maxRetries = 0, this.waitReason = h1.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q1, t, r);
      }
      static $() {
        return ["WaitingForWorkerStatus|1 retry_count 5|2 max_retries 5|3 wait_reason #0", h1];
      }
    }
    class b1 extends p1 {
      constructor(t) {
        super(), this.transferred = a.protoInt64.zero, this.total = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b1, t, r);
      }
      static $() {
        return ["HydrationProgress|1 transferred 4|2 total 4"];
      }
    }
    class v1 extends p1 {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v1, t, r);
      }
      static $() {
        return ["PodErrorEvent|1 error_message 9"];
      }
    }
    class k1 extends p1 {
      constructor(t) {
        super(), this.featureId = "", this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k1, t, r);
      }
      static $() {
        return ["FeatureOutput|1 feature_id 9|2 output 9"];
      }
    }
    class P1 extends p1 {
      constructor(t) {
        super(), this.featureId = "", this.exitCode = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P1, t, r);
      }
      static $() {
        return ["FeatureExitCode|1 feature_id 9|2 exit_code 3"];
      }
    }
    class I1 extends p1 {
      constructor(t) {
        super(), this.streamId = 0, this.step = 0, this.totalSteps = 0, this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I1, t, r);
      }
      static $() {
        return ["BuildStepStarted|1 stream_id 13|2 step 13|3 total_steps 13|4 command 9"];
      }
    }
    class T1 extends p1 {
      constructor(t) {
        super(), this.streamId = 0, this.timestamp = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T1, t, r);
      }
      static $() {
        return ["BuildStatusLine|1 stream_id 13|2 timestamp 9|3 content 9"];
      }
    }
    class x1 extends p1 {
      constructor(t) {
        super(), this.streamId = 0, this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x1, t, r);
      }
      static $() {
        return ["InternalBuildMessage|1 stream_id 13|2 content 9"];
      }
    }
    class E1 extends p1 {
      constructor(t) {
        super(), this.imageName = "", this.pullId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E1, t, r);
      }
      static $() {
        return ["ImagePullStarted|1 image_name 9|2 pull_id 9"];
      }
    }
    class R1 extends p1 {
      constructor(t) {
        super(), this.imageName = "", this.pullId = "", this.layerId = "", this.status = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R1, t, r);
      }
      static $() {
        return ["ImagePullLayerUpdate|1 image_name 9|2 pull_id 9|3 layer_id 9|4 pulling_fs_layer 8 status|5 waiting 8 status|6 verifying_checksum 8 status|7 download_complete 8 status|8 pull_complete 8 status|9 downloading #0 status|10 extracting #0 status|11 other 9 status", C1];
      }
    }
    class C1 extends p1 {
      constructor(t) {
        super(), this.current = a.protoInt64.zero, this.total = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C1, t, r);
      }
      static $() {
        return ["ProgressDetail|1 current 4|2 total 4"];
      }
    }
    class U1 extends p1 {
      constructor(t) {
        super(), this.imageName = "", this.pullId = "", this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U1, t, r);
      }
      static $() {
        return ["ImagePullStatusUpdate|1 image_name 9|2 pull_id 9|3 status 9"];
      }
    }
    class A1 extends p1 {
      constructor(t) {
        super(), this.imageName = "", this.pullId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A1, t, r);
      }
      static $() {
        return ["ImagePullCompleted|1 image_name 9|2 pull_id 9"];
      }
    }
    class O1 extends p1 {
      constructor(t) {
        super(), this.name = "", this.command = "", this.isSystem = !1, this.failureTolerant = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O1, t, r);
      }
      static $() {
        return ["InstallCommand|1 name 9|2 command 9|3 user 9?|4 is_system 8|5 failure_tolerant 8"];
      }
    }
    class N1 extends p1 {
      constructor(t) {
        super(), this.purpose = g1.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N1, t, r);
      }
      static $() {
        return ["CloneStarted|1 purpose #0", g1];
      }
    }
    class M1 extends p1 {
      constructor(t) {
        super(), this.purpose = g1.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M1, t, r);
      }
      static $() {
        return ["CloneCompleted|1 purpose #0", g1];
      }
    }
    const $1 = "anyrun.v1.";
    class D1 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return $1;
      }
    }
    a.proto3, a.proto3, a.proto3, a.proto3, a.proto3;
    var F1 = (0, u.QT)(a.proto3, $1, "WorkspaceGitSetupMode", [[0, "UNSPECIFIED"], [1, "REUSE"], [2, "REUSE_THEN_CHECKOUT"], [3, "NO_REPO"]], 1),
      L1 = (0, u.QT)(a.proto3, $1, "WarmForkMode", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "FORKED"], [3, "COLD_FALLBACK"], [4, "LAZY_LOAD"], [5, "COLD_FALLBACK_LAZY_LOAD"]], 1),
      G1 = (0, u.QT)(a.proto3, $1, "EnvironmentBuildResolution", [[0, "UNSPECIFIED"], [1, "RESOLVED"], [2, "NO_FINISHED_BUILDS"], [3, "NO_HEALTHY_BUILDS"]], 1);
    a.proto3, a.proto3, a.proto3, a.proto3, a.proto3;
    class z1 extends D1 {
      constructor(t) {
        super(), this.snapshotId = "", this.workspaceGitSetupMode = F1.UNSPECIFIED, this.warmForkMode = L1.UNSPECIFIED, this.fastForwardDefaultBranch = !1, this.resolution = G1.UNSPECIFIED, this.defaultImageFallback = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z1, t, r);
      }
      static $() {
        return ["EnvironmentBuildBootInfo|1 build_id 9?|2 snapshot_id 9|3 workspace_git_setup_mode #0|4 warm_fork_mode #1|5 fast_forward_default_branch 8|6 resolution #2|7 default_image_fallback 8", F1, L1, G1];
      }
    }
    a.proto3;
    a.proto3;
    const K1 = "anyrun.v1.";
    u.HL;
    a.proto3, a.proto3, a.proto3, a.proto3;
    u.HL;
    const j1 = "anyrun.v1.";
    u.HL;
    a.proto3;
    const V1 = "anyrun.v1.";
    class H1 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return V1;
      }
    }
    a.proto3;
    var W1 = (0, u.QT)(a.proto3, V1, "PodCreatingPhase", [[0, "UNSPECIFIED"], [1, "CLONE"], [2, "BUILD"], [3, "POST_CREATE"], [4, "UPDATE_CONTENT"], [5, "POST_START"], [6, "QUEUED"]], 1),
      Q1 = (0, u.QT)(a.proto3, V1, "ImagePullFailureCategory", [[0, "UNSPECIFIED"], [1, "DENIED"], [2, "UNAUTHORIZED"], [3, "NOT_FOUND"], [4, "RATE_LIMITED"], [5, "UPSTREAM"]], 1);
    class Y1 extends H1 {
      constructor(t) {
        super(), this.status = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y1, t, r);
      }
      static $() {
        return ["PodStatus|1 creating #0 status|2 running #1 status|3 failed #2 status|4 terminated #3 status", X1, Z1, t0, r0];
      }
    }
    class X1 extends H1 {
      constructor(t) {
        super(), this.phase = W1.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X1, t, r);
      }
      static $() {
        return ["PodCreatingStatus|1 phase #0", W1];
      }
    }
    class Z1 extends H1 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z1, t, r);
      }
      static $() {
        return ["PodRunningStatus|1 missed_heartbeat_deadline 4?"];
      }
    }
    class t0 extends H1 {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t0, t, r);
      }
      static $() {
        return ["PodFailedStatus|1 reason 9|2 failure_details #0?", e0];
      }
    }
    class r0 extends H1 {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r0, t, r);
      }
      static $() {
        return ["PodTerminatedStatus|1 reason 9|2 exit_code 13?"];
      }
    }
    class e0 extends H1 {
      constructor(t) {
        super(), this.details = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e0, t, r);
      }
      static $() {
        return ["PodFailureDetails|1 install_command_failure #0 details|2 docker_build_failure #1 details|5 container_wait_failure #2 details|6 image_pull_failure #3 details", s0, i0, n0, o0];
      }
    }
    class n0 extends H1 {
      constructor(t) {
        super(), this.exitCode = a.protoInt64.zero, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n0, t, r);
      }
      static $() {
        return ["ContainerWaitFailure|1 exit_code 3|2 message 9"];
      }
    }
    class s0 extends H1 {
      constructor(t) {
        super(), this.isSystem = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s0, t, r);
      }
      static $() {
        return ["InstallCommandFailure|1 is_system 8"];
      }
    }
    class i0 extends H1 {
      constructor(t) {
        super(), this.exitCode = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i0, t, r);
      }
      static $() {
        return ["DockerBuildFailure|1 exit_code 3"];
      }
    }
    class o0 extends H1 {
      constructor(t) {
        super(), this.category = Q1.UNSPECIFIED, this.retryable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o0, t, r);
      }
      static $() {
        return ["ImagePullFailure|1 category #0|2 retryable 8|3 http_status 5?|4 repository 9?", Q1];
      }
    }
    const a0 = "anyrun.v1.";
    u.HL;
    var u0 = (0, u.QT)(a.proto3, a0, "SnapshotState", [[0, "UNSPECIFIED"], [1, "CREATING"], [2, "READY"], [3, "FAILED"], [4, "FINALIZING"]], 1);
    a.proto3, a.proto3;
    var c0 = (0, u.QT)(a.proto3, "aiserver.v1.", "CloudAgentSourceCategory", [[0, "UNSPECIFIED"], [1, "DESKTOP"], [2, "WEB"], [3, "MOBILE"], [4, "SLACK"], [5, "LINEAR"], [6, "SCM"], [7, "CLI"], [8, "SETUP"], [9, "SDK"], [10, "AUTOMATIONS"], [11, "API"], [12, "BUGBOT_AUTOFIX"], [13, "QABOT_FRONTEND"], [14, "LOCAL"], [15, "INTERNAL"], [16, "SAND"]], 1);
    const l0 = "aiserver.v1.";
    class m0 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return l0;
      }
    }
    var d0 = (0, u.QT)(a.proto3, l0, "AgentStoreKind", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"], [3, "AUTOMATION"], [4, "USER"], [5, "TEAM"], [6, "NAMED_AGENT"], [7, "GROK_BOT"]], 1),
      f0 = (0, u.QT)(a.proto3, l0, "AgentStoreSourceKind", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"], [3, "AUTOMATION"], [4, "USER"], [5, "TEAM"], [6, "NAMED_AGENT"], [7, "GROK_BOT"]], 1),
      p0 = (0, u.QT)(a.proto3, l0, "AgentStoreEntryKind", [[0, "UNSPECIFIED"], [1, "DIRECTORY"], [2, "FILE"]], 1),
      h0 = (0, u.QT)(a.proto3, l0, "AgentStoreDocumentVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM_VIEW"], [3, "PUBLIC"]], 1),
      g0 = (0, u.QT)(a.proto3, l0, "AgentStoreTombstoneMode", [[0, "UNSPECIFIED"], [1, "INCLUDE"], [2, "OMIT"], [3, "SINCE"]], 1),
      _0 = (0, u.QT)(a.proto3, l0, "AgentStoreDirectoryListingMode", [[0, "UNSPECIFIED"], [1, "DIRECTORY_PAGE"], [2, "COMPLETE_FLAT_STORE"], [3, "COMPLETE_FLAT_SUBTREE"]], 1),
      y0 = (0, u.QT)(a.proto3, l0, "AgentStoreMultipartOperationFailureCode", [[0, "UNSPECIFIED"], [1, "PRECONDITION_FAILED"], [2, "UPLOAD_NOT_FOUND"], [3, "INVALID_PARTS"], [4, "CHECKSUM_MISMATCH"], [5, "TRANSIENT"], [6, "INTERNAL"], [7, "RESTART_REQUIRED"]], 1),
      w0 = (0, u.QT)(a.proto3, l0, "AgentStoreDeleteFileStatus", [[0, "UNSPECIFIED"], [1, "DELETED"], [2, "ALREADY_DELETED"], [3, "CONFLICT"]], 1),
      J0 = (0, u.QT)(a.proto3, l0, "AgentStoreUndeleteFileStatus", [[0, "UNSPECIFIED"], [1, "RESTORED"], [2, "NOT_DELETED"], [3, "CONFLICT"], [4, "UNRECOVERABLE"], [5, "TOO_LARGE"]], 1),
      S0 = (0, u.QT)(a.proto3, l0, "AgentStoreShareVisibility", [[0, "UNSPECIFIED"], [2, "TEAM"], [3, "PUBLIC"]], 1),
      B0 = (0, u.QT)(a.proto3, l0, "ListSharedAgentStoresScope", [[0, "UNSPECIFIED"], [1, "MINE"], [2, "TEAM"]], 1);
    class q0 extends m0 {
      constructor(t) {
        super(), this.n = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q0, t, r);
      }
      static $() {
        return ["ListAgentStoresRequest|1 n 5|5 page_token 9?"];
      }
    }
    class b0 extends m0 {
      constructor(t) {
        super(), this.kind = f0.UNSPECIFIED, this.sourceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b0, t, r);
      }
      static $() {
        return ["AgentStoreSourceRef|1 kind #0|2 source_id 9", f0];
      }
    }
    class v0 extends m0 {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, this.serverGenerated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v0, t, r);
      }
      static $() {
        return ["AgentStoreMount|1 mount_name 9?|2 source #0 target|3 store_id 9 target|4 share_id 9 target|5 server_generated 8", b0];
      }
    }
    class k0 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.repoUrls = [], this.shares = [], this.kind = d0.UNSPECIFIED, this.sourceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k0, t, r);
      }
      static $() {
        return ["AgentStore|1 store_id 9|4 created_at_ms 1|5 updated_at_ms 1|8 repo_urls 9*|9 shares #0*|10 kind #1|11 last_file_write_at_ms 1?|12 source_id 9|13 source_display_name 9?|14 source #2", G9, d0, b0];
      }
    }
    class P0 extends m0 {
      constructor(t) {
        super(), this.stores = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P0, t, r);
      }
      static $() {
        return ["ListAgentStoresResponse|1 stores #0*|2 has_more 8|4 next_page_token 9?", k0];
      }
    }
    class I0 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relativePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I0, t, r);
      }
      static $() {
        return ["ListAgentStoreEntriesRequest|1 store_id 9|2 relative_path 9|3 share_id 9?"];
      }
    }
    class T0 extends m0 {
      constructor(t) {
        super(), this.name = "", this.relativePath = "", this.kind = p0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T0, t, r);
      }
      static $() {
        return ["AgentStoreEntry|1 name 9|2 relative_path 9|3 kind #0|4 size_bytes 3?|5 updated_at_ms 1?", p0];
      }
    }
    class x0 extends m0 {
      constructor(t) {
        super(), this.normalizedRelativePath = "", this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x0, t, r);
      }
      static $() {
        return ["ListAgentStoreEntriesResponse|1 normalized_relative_path 9|2 entries #0*", T0];
      }
    }
    class E0 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relativePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E0, t, r);
      }
      static $() {
        return ["ReadAgentStoreFileRequest|1 store_id 9|2 relative_path 9|3 share_id 9?"];
      }
    }
    class R0 extends m0 {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R0, t, r);
      }
      static $() {
        return ["ReadAgentStoreFileResponse|1 content 9|2 document_owner_view #0?", C0];
      }
    }
    class C0 extends m0 {
      constructor(t) {
        super(), this.visibility = h0.UNSPECIFIED, this.canShareToTeam = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C0, t, r);
      }
      static $() {
        return ["AgentStoreDocumentOwnerView|1 visibility #0|2 can_share_to_team 8", h0];
      }
    }
    class U0 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.documentId = "", this.visibility = h0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U0, t, r);
      }
      static $() {
        return ["SetAgentStoreDocumentVisibilityRequest|1 store_id 9|2 document_id 9|3 visibility #0", h0];
      }
    }
    class A0 extends m0 {
      constructor(t) {
        super(), this.visibility = h0.UNSPECIFIED, this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A0, t, r);
      }
      static $() {
        return ["SetAgentStoreDocumentVisibilityResponse|1 visibility #0|2 url 9", h0];
      }
    }
    class O0 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.documentId = "", this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O0, t, r);
      }
      static $() {
        return ["WriteAgentStoreDocumentRequest|1 store_id 9|2 document_id 9|3 source 9"];
      }
    }
    class N0 extends m0 {
      constructor(t) {
        super(), this.etag = "", this.title = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N0, t, r);
      }
      static $() {
        return ["WriteAgentStoreDocumentResponse|1 etag 9|3 title 9|4 url 9"];
      }
    }
    class M0 extends m0 {
      constructor(t) {
        super(), this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M0, t, r);
      }
      static $() {
        return ["MintAgentStoreTokenRequest|1 agent_id 9|2 share_id 9?|3 store_id 9?|4 source #0", b0];
      }
    }
    class $0 extends m0 {
      constructor(t) {
        super(), this.token = "", this.expiresAtMs = a.protoInt64.zero, this.agentIds = [], this.storeIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($0, t, r);
      }
      static $() {
        return ["MintAgentStoreTokenResponse|1 token 9|2 expires_at_ms 3|3 agent_ids 9*|4 store_ids 9*"];
      }
    }