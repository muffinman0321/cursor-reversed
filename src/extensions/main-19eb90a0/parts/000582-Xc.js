class Xc extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xc, e, t);
        }
        static $() {
          return ["UpdateTeamGroupMcpSettingsRequest|1 team_id 5|2 group_id 3|3 allowed_mcp_configuration #0", Aw];
        }
      }
      class el extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new el().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new el().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new el().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(el, e, t);
        }
        static $() {
          return ["UpdateTeamGroupMcpSettingsResponse"];
        }
      }
      class tl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.builtinServer = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tl, e, t);
        }
        static $() {
          return ["ListBuiltinMcpServerToolsRequest|1 team_id 5|2 builtin_server 9"];
        }
      }
      class rl extends T {
        constructor(e) {
          super(), this.tools = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rl, e, t);
        }
        static $() {
          return ["ListBuiltinMcpServerToolsResponse|1 tools #0*", s.gd];
        }
      }
      class nl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nl, e, t);
        }
        static $() {
          return ["ExportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class sl extends T {
        constructor(e) {
          super(), this.fileJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sl, e, t);
        }
        static $() {
          return ["ExportTeamGroupMcpAllowlistResponse|1 file_json 9"];
        }
      }
      class ol extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], this.acknowledgeReplacesTeamPolicy = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ol, e, t);
        }
        static $() {
          return ["ImportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
        }
      }
      class il extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(il, e, t);
        }
        static $() {
          return ["ImportTeamGroupMcpAllowlistResponse|1 result #0", Na];
        }
      }
      class al extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(al, e, t);
        }
        static $() {
          return ["ResetTeamGroupAgentRunModeToAutoReviewRequest|1 team_id 5|2 group_id 3"];
        }
      }
      class cl extends T {
        constructor(e) {
          super(), this.issuedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cl, e, t);
        }
        static $() {
          return ["ResetTeamGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
        }
      }
      class ll extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ll, e, t);
        }
        static $() {
          return ["GetTeamGroupModelAllowlistRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class ul extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ul, e, t);
        }
        static $() {
          return ["GetTeamGroupModelAllowlistResponse|1 model_allowlist #0?", i_];
        }
      }
      class dl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupModelAllowlistRequest|1 team_id 5|2 group_id 3|3 model_allowlist #0?", i_];
        }
      }
      class pl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupModelAllowlistResponse"];
        }
      }
      class ml extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ml, e, t);
        }
        static $() {
          return ["GetTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class hl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hl, e, t);
        }
        static $() {
          return ["GetTeamGroupAutoReviewSettingsResponse|1 auto_review #0", Cw];
        }
      }
      class fl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_id 3|3 auto_review #0", Cw];
        }
      }
      class gl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupAutoReviewSettingsResponse"];
        }
      }
      class yl extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yl, e, t);
        }
        static $() {
          return ["GetTeamSandNetworkSettingsRequest|1 team_id 5"];
        }
      }
      class wl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wl, e, t);
        }
        static $() {
          return ["GetTeamSandNetworkSettingsResponse|1 sand_network_controls #0", xv];
        }
      }
      class vl extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vl, e, t);
        }
        static $() {
          return ["GetTeamGrokBotTrialRequest|1 team_id 5"];
        }
      }
      class _l extends T {
        constructor(e) {
          super(), this.active = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_l, e, t);
        }
        static $() {
          return ["GetTeamGrokBotTrialResponse|1 active 8|2 expires_at #0", n.Timestamp];
        }
      }
      class bl extends T {
        constructor(e) {
          super(), this.state = Sl.UNSPECIFIED, this.shareability = kl.UNSPECIFIED, this.ownerUserId = 0, this.kind = Il.UNSPECIFIED, this.nameQuery = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bl, e, t);
        }
        static $() {
          return ["TeamGrokBotAdminAgentFilter|1 state #0|2 shareability #1|3 owner_user_id 5|4 kind #2|5 name_query 9", Sl, kl, Il];
        }
      }
      var Sl = (0, d.QT)(n.proto3, C, "TeamGrokBotAdminAgentFilter.State", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "DELETED"]], 1),
        kl = (0, d.QT)(n.proto3, C, "TeamGrokBotAdminAgentFilter.Shareability", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM_SHARED"]], 1),
        Il = (0, d.QT)(n.proto3, C, "TeamGrokBotAdminAgentFilter.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "ROOM"]], 1);
      class xl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pageSize = 0, this.pageToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xl, e, t);
        }
        static $() {
          return ["ListTeamGrokBotAgentsAdminRequest|1 team_id 5|2 page_size 5|3 page_token 9|4 filter #0", bl];
        }
      }
      class El extends T {
        constructor(e) {
          super(), this.roomId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new El().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new El().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new El().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(El, e, t);
        }
        static $() {
          return ["TeamGrokBotAdminRoomRef|1 room_id 9|2 name 9"];
        }
      }
      class Cl extends T {
        constructor(e) {
          super(), this.agentId = "", this.name = "", this.description = "", this.ownerUserEmail = "", this.ownerUserId = 0, this.isTeamAgent = !1, this.kind = "", this.rooms = [], this.ownerDisplayName = "", this.avatarUrl = "", this.avatarShape = "", this.avatarColor = "", this.isPublished = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cl, e, t);
        }
        static $() {
          return ["TeamGrokBotAdminAgentRow|1 agent_id 9|2 name 9|3 description 9|4 owner_user_email 9|5 owner_user_id 5|6 is_team_agent 8|7 kind 9|8 created_at #0|9 deleted_at #0|10 rooms #1*|11 owner_display_name 9|12 avatar_url 9|13 avatar_shape 9|14 avatar_color 9|15 audience #2|16 is_published 8", n.Timestamp, El, Lv];
        }
      }
      class Tl extends T {
        constructor(e) {
          super(), this.rows = [], this.nextPageToken = "", this.teamDefaultBotsEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tl, e, t);
        }
        static $() {
          return ["ListTeamGrokBotAgentsAdminResponse|1 rows #0*|2 next_page_token 9|3 team_default_bots_enabled 8", Cl];
        }
      }
      class Pl extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pl, e, t);
        }
        static $() {
          return ["UpdateTeamSandNetworkSettingsRequest|1 team_id 5|2 sand_network_controls #0", xv];
        }
      }
      class Al extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Al, e, t);
        }
        static $() {
          return ["UpdateTeamSandNetworkSettingsResponse"];
        }
      }
      class Jl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jl, e, t);
        }
        static $() {
          return ["GetTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class Rl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rl, e, t);
        }
        static $() {
          return ["GetTeamGroupSandNetworkSettingsResponse|1 sand_network_controls #0|2 team_sand_network_controls #0", xv];
        }
      }
      class Bl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_id 3|3 sand_network_controls #0", xv];
        }
      }
      class Ml extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ml, e, t);
        }
        static $() {
          return ["UpdateTeamGroupSandNetworkSettingsResponse"];
        }
      }
      class ql extends T {
        constructor(e) {
          super(), this.cloudAgents = me.UNSPECIFIED, this.localExecutionCeiling = it.UNSPECIFIED, this.localEgressAllowed = me.UNSPECIFIED, this.enforceAutoReview = me.UNSPECIFIED, this.agentEmail = me.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ql, e, t);
        }
        static $() {
          return ["GrokBotGroupCapabilities|1 cloud_agents #0|2 local_execution_ceiling #1|3 local_egress_allowed #0|4 enforce_auto_review #0|5 auto_review_rules #2|6 agent_email #0", me, it, Mv];
        }
      }
      class Ol extends T {
        constructor(e) {
          super(), this.cloudAgentsAllowed = !1, this.localExecutionCeiling = it.UNSPECIFIED, this.localEgressAllowed = !1, this.enforceAutoReview = !1, this.agentEmailAllowed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ol, e, t);
        }
        static $() {
          return ["GrokBotTeamCapabilities|1 cloud_agents_allowed 8|2 local_execution_ceiling #0|3 local_egress_allowed 8|4 enforce_auto_review 8|5 auto_review_rules #1|6 agent_email_allowed 8", it, Mv];
        }
      }
      class Dl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dl, e, t);
        }
        static $() {
          return ["GetTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class Nl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nl, e, t);
        }
        static $() {
          return ["GetTeamGroupGrokBotCapabilitiesResponse|1 capabilities #0|2 team_capabilities #1", ql, Ol];
        }
      }
      class Ul extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.cloudAgents = me.UNSPECIFIED, this.localEgressAllowed = me.UNSPECIFIED, this.enforceAutoReview = me.UNSPECIFIED, this.agentEmail = me.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ul, e, t);
        }
        static $() {
          return ["UpdateTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_id 3|3 cloud_agents #0|4 local_execution_ceiling #1?|5 local_egress_allowed #0|6 enforce_auto_review #0|7 auto_review_rules #2|8 agent_email #0", me, it, Mv];
        }
      }
      class Fl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupGrokBotCapabilitiesResponse"];
        }
      }
      class $l extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($l, e, t);
        }
        static $() {
          return ["GetTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class Ll extends T {
        constructor(e) {
          super(), this.canEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ll, e, t);
        }
        static $() {
          return ["GetTeamGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?", rD];
        }
      }
      class jl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", rD];
        }
      }
      class Gl extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gl, e, t);
        }
        static $() {
          return ["UpdateTeamGroupSmartAutoSettingsResponse"];
        }
      }
      class zl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zl, e, t);
        }
        static $() {
          return ["CreateTeamGroupAnthropicCyberEnrollmentUrlRequest|1 team_id 5|2 group_id 3"];
        }
      }
      class Hl extends T {
        constructor(e) {
          super(), this.enrollmentUrl = "", this.userProfileId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hl, e, t);
        }
        static $() {
          return ["CreateTeamGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
        }
      }
      class Wl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wl, e, t);
        }
        static $() {
          return ["RequestTeamGroupAnthropicEfsRequest|1 team_id 5|2 group_id 3"];
        }
      }
      class Kl extends T {
        constructor(e) {
          super(), this.anthropicEfsStatus = ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kl, e, t);
        }
        static $() {
          return ["RequestTeamGroupAnthropicEfsResponse|1 anthropic_efs_status #0", ce];
        }
      }
      class Vl extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vl, e, t);
        }
        static $() {
          return ["GetTeamAnthropicEfsStatusRequest|1 team_id 5"];
        }
      }
      class Yl extends T {
        constructor(e) {
          super(), this.organizationAnthropicEfsStatus = ce.UNSPECIFIED, this.canRequestAnthropicEfs = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yl, e, t);
        }
        static $() {
          return ["GetTeamAnthropicEfsStatusResponse|1 organization_anthropic_efs_status #0|2 can_request_anthropic_efs 8", ce];
        }
      }
      class Zl extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zl, e, t);
        }
        static $() {
          return ["ListTeamGroupScimDirectoriesRequest|1 team_id 5"];
        }
      }
      class Ql extends T {
        constructor(e) {
          super(), this.directories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ql, e, t);
        }
        static $() {
          return ["ListTeamGroupScimDirectoriesResponse|1 directories #0*", AR];
        }
      }
      class Xl extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xl, e, t);
        }
        static $() {
          return ["ListTeamGroupScimGroupsFromUpstreamRequest|1 team_id 5|2 scim_directory_id 3"];
        }
      }
      class eu extends T {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eu, e, t);
        }
        static $() {
          return ["ListTeamGroupScimGroupsFromUpstreamResponse|1 groups #0*", UR];
        }
      }
      class tu extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tu, e, t);
        }
        static $() {
          return ["ListTeamGroupScimTargetMappingsRequest|1 team_id 5|2 group_public_id 9"];
        }
      }