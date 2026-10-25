"use strict";

    init_esm2();
    init_utils_pb();
    init_ls_exec_pb();
    init_cursor_rules_pb();
    init_agent_skills_pb();
    init_compact();
    __protoPackage85 = "agent.v1.";
    __protoMessage384 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage85;
      }
    };
    SelectedPluginCapabilityType = enumType2(proto3, __protoPackage85, "SelectedPluginCapabilityType", [[0, "UNSPECIFIED"], [1, "COMMAND"], [2, "SKILL"], [3, "SUBAGENT"]], 1);
    SelectedImage = class _SelectedImage extends __protoMessage384 {
      constructor(data) {
        super();
        this.dataOrBlobId = {
          case: void 0
        };
        this.uuid = "";
        this.path = "";
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedImage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedImage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedImage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedImage, a, b2);
      }
      static $() {
        return ["SelectedImage|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 path 9|4 dimension #2|7 mime_type 9", SelectedImage_BlobIdWithData, PromptUploadRef, SelectedImage_Dimension];
      }
    };
    SelectedImage_BlobIdWithData = class _SelectedImage_BlobIdWithData extends __protoMessage384 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedImage_BlobIdWithData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedImage_BlobIdWithData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedImage_BlobIdWithData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedImage_BlobIdWithData, a, b2);
      }
      static $() {
        return ["SelectedImage.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    };
    SelectedImage_Dimension = class _SelectedImage_Dimension extends __protoMessage384 {
      constructor(data) {
        super();
        this.width = 0;
        this.height = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedImage_Dimension().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedImage_Dimension().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedImage_Dimension().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedImage_Dimension, a, b2);
      }
      static $() {
        return ["SelectedImage.Dimension|1 width 5|2 height 5"];
      }
    };
    PromptUploadRef = class _PromptUploadRef extends __protoMessage384 {
      constructor(data) {
        super();
        this.uploadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptUploadRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptUploadRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptUploadRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptUploadRef, a, b2);
      }
      static $() {
        return ["PromptUploadRef|1 upload_id 9"];
      }
    };
    SelectedDocument = class _SelectedDocument extends __protoMessage384 {
      constructor(data) {
        super();
        this.dataOrBlobId = {
          case: void 0
        };
        this.uuid = "";
        this.filename = "";
        this.mimeType = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedDocument().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedDocument().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedDocument().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedDocument, a, b2);
      }
      static $() {
        return ["SelectedDocument|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 filename 9|4 mime_type 9|7 path 9", SelectedDocument_BlobIdWithData, PromptUploadRef];
      }
    };
    SelectedDocument_BlobIdWithData = class _SelectedDocument_BlobIdWithData extends __protoMessage384 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedDocument_BlobIdWithData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedDocument_BlobIdWithData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedDocument_BlobIdWithData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedDocument_BlobIdWithData, a, b2);
      }
      static $() {
        return ["SelectedDocument.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    };
    SelectedVideo = class _SelectedVideo extends __protoMessage384 {
      constructor(data) {
        super();
        this.dataOrBlobId = {
          case: void 0
        };
        this.uuid = "";
        this.path = "";
        this.mimeType = "";
        this.filename = "";
        this.materializeToFilesystem = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedVideo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedVideo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedVideo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedVideo, a, b2);
      }
      static $() {
        return ["SelectedVideo|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|11 signed_url #1 data_or_blob_id|2 uuid 9|3 path 9|4 fps 2?|7 mime_type 9|10 filename 9|12 materialize_to_filesystem 8", SelectedVideo_BlobIdWithData, SelectedVideo_SignedUrl];
      }
    };
    SelectedVideo_BlobIdWithData = class _SelectedVideo_BlobIdWithData extends __protoMessage384 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedVideo_BlobIdWithData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedVideo_BlobIdWithData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedVideo_BlobIdWithData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedVideo_BlobIdWithData, a, b2);
      }
      static $() {
        return ["SelectedVideo.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    };
    SelectedVideo_SignedUrl = class _SelectedVideo_SignedUrl extends __protoMessage384 {
      constructor(data) {
        super();
        this.url = "";
        this.key = "";
        this.expiresAtUnixMs = protoInt64.zero;
        this.refreshAfterUnixMs = protoInt64.zero;
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedVideo_SignedUrl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedVideo_SignedUrl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedVideo_SignedUrl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedVideo_SignedUrl, a, b2);
      }
      static $() {
        return ["SelectedVideo.SignedUrl|1 url 9|2 key 9|3 expires_at_unix_ms 3|4 refresh_after_unix_ms 3|5 conversation_id 9"];
      }
    };
    ExtraContextEntry = class _ExtraContextEntry extends __protoMessage384 {
      constructor(data) {
        super();
        this.dataOrBlobId = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExtraContextEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExtraContextEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExtraContextEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExtraContextEntry, a, b2);
      }
      static $() {
        return ["ExtraContextEntry|1 data 9 data_or_blob_id|2 blob_id 12 data_or_blob_id"];
      }
    };
    SelectedFile = class _SelectedFile extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedFile, a, b2);
      }
      static $() {
        return ["SelectedFile|1 content 9|2 path 9|3 relative_path 9?"];
      }
    };
    SelectedCodeSelection = class _SelectedCodeSelection extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedCodeSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedCodeSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedCodeSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedCodeSelection, a, b2);
      }
      static $() {
        return ["SelectedCodeSelection|1 content 9|2 path 9|3 relative_path 9?|4 range #0", Range2];
      }
    };
    SelectedTerminal = class _SelectedTerminal extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedTerminal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedTerminal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedTerminal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedTerminal, a, b2);
      }
      static $() {
        return ["SelectedTerminal|1 content 9|2 title 9?|3 path 9?"];
      }
    };
    SelectedTerminalSelection = class _SelectedTerminalSelection extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedTerminalSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedTerminalSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedTerminalSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedTerminalSelection, a, b2);
      }
      static $() {
        return ["SelectedTerminalSelection|1 content 9|2 title 9?|3 path 9?|4 range #0", Range2];
      }
    };
    SelectedFolder = class _SelectedFolder extends __protoMessage384 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedFolder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedFolder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedFolder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedFolder, a, b2);
      }
      static $() {
        return ["SelectedFolder|1 path 9|2 relative_path 9?|3 directory_tree #0", LsDirectoryTreeNode];
      }
    };
    SelectedExternalLink = class _SelectedExternalLink extends __protoMessage384 {
      constructor(data) {
        super();
        this.url = "";
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedExternalLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedExternalLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedExternalLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedExternalLink, a, b2);
      }
      static $() {
        return ["SelectedExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?|6 blob_id 12?"];
      }
    };
    SelectedCursorRule = class _SelectedCursorRule extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedCursorRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedCursorRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedCursorRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedCursorRule, a, b2);
      }
      static $() {
        return ["SelectedCursorRule|1 rule #0", CursorRule];
      }
    };
    SelectedGitDiff = class _SelectedGitDiff extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        this.fullContentLengthCharCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedGitDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedGitDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedGitDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedGitDiff, a, b2);
      }
      static $() {
        return ["SelectedGitDiff|1 content 9|2 full_content_length_char_count 5"];
      }
    };
    SelectedGitDiffFromBranchToMain = class _SelectedGitDiffFromBranchToMain extends __protoMessage384 {
      constructor(data) {
        super();
        this.content = "";
        this.fullContentLengthCharCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedGitDiffFromBranchToMain().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedGitDiffFromBranchToMain().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedGitDiffFromBranchToMain().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedGitDiffFromBranchToMain, a, b2);
      }
      static $() {
        return ["SelectedGitDiffFromBranchToMain|1 content 9|2 full_content_length_char_count 5"];
      }
    };
    SelectedGitCommit = class _SelectedGitCommit extends __protoMessage384 {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.diff = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedGitCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedGitCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedGitCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedGitCommit, a, b2);
      }
      static $() {
        return ["SelectedGitCommit|1 sha 9|2 message 9|3 description 9?|4 diff 9"];
      }
    };
    SelectedPullRequest = class _SelectedPullRequest extends __protoMessage384 {
      constructor(data) {
        super();
        this.number = 0;
        this.url = "";
        this.folderPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedPullRequest, a, b2);
      }
      static $() {
        return ["SelectedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9|5 summary_json 9?|6 description 9?|7 blob_id 12?"];
      }
    };
    SelectedGitPRDiffSelection = class _SelectedGitPRDiffSelection extends __protoMessage384 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.filePath = "";
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedGitPRDiffSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedGitPRDiffSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedGitPRDiffSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedGitPRDiffSelection, a, b2);
      }
      static $() {
        return ["SelectedGitPRDiffSelection|1 pr_url 9|2 file_path 9|3 start_line 5|4 end_line 5|5 diff_content 9?|6 blob_id 12?"];
      }
    };
    SelectedPluginCapabilityRef = class _SelectedPluginCapabilityRef extends __protoMessage384 {
      constructor(data) {
        super();
        this.pluginId = "";
        this.capabilityType = SelectedPluginCapabilityType.UNSPECIFIED;
        this.sourcePath = "";
        this.snapshotToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedPluginCapabilityRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedPluginCapabilityRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedPluginCapabilityRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedPluginCapabilityRef, a, b2);
      }
      static $() {
        return ["SelectedPluginCapabilityRef|1 plugin_id 9|2 capability_type #0|3 source_path 9|4 snapshot_token 9|5 resolved_commit_sha 9?", SelectedPluginCapabilityType];
      }
    };
    SelectedCursorCommand = class _SelectedCursorCommand extends __protoMessage384 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedCursorCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedCursorCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedCursorCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedCursorCommand, a, b2);
      }
      static $() {
        return ["SelectedCursorCommand|1 name 9|2 content 9|3 plugin_capability #0?|4 full_path 9?|5 display_name 9?", SelectedPluginCapabilityRef];
      }
    };
    SelectedDocumentation = class _SelectedDocumentation extends __protoMessage384 {
      constructor(data) {
        super();
        this.docId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedDocumentation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedDocumentation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedDocumentation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedDocumentation, a, b2);
      }
      static $() {
        return ["SelectedDocumentation|1 doc_id 9|2 name 9"];
      }
    };
    SelectedPastChat = class _SelectedPastChat extends __protoMessage384 {
      constructor(data) {
        super();
        this.agentId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedPastChat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedPastChat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedPastChat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedPastChat, a, b2);
      }
      static $() {
        return ["SelectedPastChat|1 agent_id 9|2 name 9"];
      }
    };
    RecentAgent = class _RecentAgent extends __protoMessage384 {
      constructor(data) {
        super();
        this.name = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecentAgent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecentAgent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecentAgent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentAgent, a, b2);
      }
      static $() {
        return ["RecentAgent|1 name 9|2 path 9|3 overview 9?"];
      }
    };
    RecentAgentsContext = class _RecentAgentsContext extends __protoMessage384 {
      constructor(data) {
        super();
        this.recentAgents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecentAgentsContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecentAgentsContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecentAgentsContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentAgentsContext, a, b2);
      }
      static $() {
        return ["RecentAgentsContext|1 recent_agents #0*", RecentAgent];
      }
    };
    CallFrame = class _CallFrame extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallFrame().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallFrame().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallFrame().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallFrame, a, b2);
      }
      static $() {
        return ["CallFrame|1 function_name 9?|2 url 9?|3 line_number 5?|4 column_number 5?"];
      }
    };
    StackTrace = class _StackTrace extends __protoMessage384 {
      constructor(data) {
        super();
        this.callFrames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StackTrace().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StackTrace().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StackTrace().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StackTrace, a, b2);
      }
      static $() {
        return ["StackTrace|1 call_frames #0*|2 raw_stack_trace 9?", CallFrame];
      }
    };
    SelectedConsoleLog = class _SelectedConsoleLog extends __protoMessage384 {
      constructor(data) {
        super();
        this.message = "";
        this.timestamp = 0;
        this.level = "";
        this.clientName = "";
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedConsoleLog().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedConsoleLog().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedConsoleLog().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedConsoleLog, a, b2);
      }
      static $() {
        return ["SelectedConsoleLog|1 message 9|2 timestamp 1|3 level 9|4 client_name 9|5 session_id 9|6 stack_trace #0?|7 object_data_json 9?", StackTrace];
      }
    };
    SelectedUIElement = class _SelectedUIElement extends __protoMessage384 {
      constructor(data) {
        super();
        this.element = "";
        this.xpath = "";
        this.textContent = "";
        this.extra = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedUIElement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedUIElement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedUIElement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedUIElement, a, b2);
      }
      static $() {
        return ["SelectedUIElement|1 element 9|2 xpath 9|3 text_content 9|4 extra 9|5 component 9?|6 component_props_json 9?"];
      }
    };
    SelectedSubagent = class _SelectedSubagent extends __protoMessage384 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedSubagent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedSubagent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedSubagent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedSubagent, a, b2);
      }
      static $() {
        return ["SelectedSubagent|1 name 9"];
      }
    };
    SelectedBrowser = class _SelectedBrowser extends __protoMessage384 {
      constructor(data) {
        super();
        this.browserId = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedBrowser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedBrowser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedBrowser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedBrowser, a, b2);
      }
      static $() {
        return ["SelectedBrowser|1 browser_id 9|2 url 9|3 page_title 9?"];
      }
    };
    SelectedAgenticGitActionCommitParams = class _SelectedAgenticGitActionCommitParams extends __protoMessage384 {
      constructor(data) {
        super();
        this.filesToCommit = [];
        this.filesToExcludeFromCommit = [];
        this.shouldStageAllChanges = false;
        this.filesToCommitWithStatus = [];
        this.filesToExcludeFromCommitWithStatus = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionCommitParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionCommitParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionCommitParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionCommitParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionCommitParams|1 files_to_commit 9*|2 files_to_exclude_from_commit 9*|3 should_stage_all_changes 8|4 create_pr_draft 8?|5 files_to_commit_with_status #0*|6 files_to_exclude_from_commit_with_status #0*", SelectedAgenticGitFileWithStatus];
      }
    };
    SelectedAgenticGitActionCreateBranchParams = class _SelectedAgenticGitActionCreateBranchParams extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionCreateBranchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionCreateBranchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionCreateBranchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionCreateBranchParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionCreateBranchParams"];
      }
    };
    SelectedAgenticGitFileWithStatus = class _SelectedAgenticGitFileWithStatus extends __protoMessage384 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitFileWithStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitFileWithStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitFileWithStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitFileWithStatus, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitFileWithStatus|1 path 9|2 status 9?"];
      }
    };
    SelectedAgenticGitActionPushParams = class _SelectedAgenticGitActionPushParams extends __protoMessage384 {
      constructor(data) {
        super();
        this.filesToPush = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionPushParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionPushParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionPushParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionPushParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionPushParams|1 files_to_push 9*|2 create_pr_draft 8?"];
      }
    };
    SelectedAgenticGitActionFixMergeConflictsParams = class _SelectedAgenticGitActionFixMergeConflictsParams extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionFixMergeConflictsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionFixMergeConflictsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionFixMergeConflictsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionFixMergeConflictsParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionFixMergeConflictsParams|1 base_branch 9?|2 pr_url 9?"];
      }
    };
    SelectedAgenticGitActionBabysitPrInCloudParams = class _SelectedAgenticGitActionBabysitPrInCloudParams extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionBabysitPrInCloudParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionBabysitPrInCloudParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionBabysitPrInCloudParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionBabysitPrInCloudParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionBabysitPrInCloudParams|1 base_branch 9?"];
      }
    };