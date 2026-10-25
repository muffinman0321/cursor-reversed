class vH extends Pz {
      constructor(t) {
        super(), this.searchTerm = "", this.modelId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vH, t, r);
      }
      static $() {
        return ["RunWebSearchRequest|1 search_term 9|2 explanation 9?|3 model_id 9|4 snapshot_as_of 9?|5 call_signature 9?"];
      }
    }
    class kH extends Pz {
      constructor(t) {
        super(), this.url = "", this.title = "", this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kH, t, r);
      }
      static $() {
        return ["WebSearchDocument|1 url 9|2 title 9|3 text 9"];
      }
    }
    class PH extends Pz {
      constructor(t) {
        super(), this.documents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PH, t, r);
      }
      static $() {
        return ["RunWebSearchResponse|1 answer 9?|2 documents #0*", kH];
      }
    }
    class IH extends Pz {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IH, t, r);
      }
      static $() {
        return ["RunWebFetchRequest|1 url 9|2 snapshot_as_of 9?|3 call_signature 9?"];
      }
    }
    class TH extends Pz {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TH, t, r);
      }
      static $() {
        return ["RunWebFetchSuccess|1 content 9"];
      }
    }
    class xH extends Pz {
      constructor(t) {
        super(), this.error = "", this.isTimeout = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xH, t, r);
      }
      static $() {
        return ["RunWebFetchError|1 error 9|2 is_timeout 8"];
      }
    }
    class EH extends Pz {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EH, t, r);
      }
      static $() {
        return ["RunWebFetchResponse|1 success #0 result|2 error #1 result", TH, xH];
      }
    }
    class RH extends Pz {
      constructor(t) {
        super(), this.data = "", this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RH, t, r);
      }
      static $() {
        return ["GenerateImageReferenceImage|1 data 9|2 mime_type 9"];
      }
    }
    class CH extends Pz {
      constructor(t) {
        super(), this.description = "", this.referenceImages = [], this.modelId = "", this.maxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CH, t, r);
      }
      static $() {
        return ["RunGenerateImageRequest|1 description 9|2 reference_images #0*|3 model_id 9|4 max_mode 8|5 aspect_ratio 9?", RH];
      }
    }
    class UH extends Pz {
      constructor(t) {
        super(), this.imageData = "", this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UH, t, r);
      }
      static $() {
        return ["RunGenerateImageSuccess|1 image_data 9|2 mime_type 9"];
      }
    }
    class AH extends Pz {
      constructor(t) {
        super(), this.error = "", this.modelRestricted = !1, this.contentSafetyBlocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AH, t, r);
      }
      static $() {
        return ["RunGenerateImageError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
      }
    }
    class OH extends Pz {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OH, t, r);
      }
      static $() {
        return ["RunGenerateImageResponse|1 success #0 result|2 error #1 result", UH, AH];
      }
    }
    class NH extends Pz {
      constructor(t) {
        super(), this.prompt = "", this.referenceImages = [], this.modelId = "", this.maxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NH, t, r);
      }
      static $() {
        return ["RunGenerateVideoRequest|1 prompt 9|2 image #0|3 reference_images #0*|4 model_id 9|5 max_mode 8|6 duration_seconds 13?|7 aspect_ratio 9?|8 resolution 9?|9 last_frame #0", RH];
      }
    }
    class MH extends Pz {
      constructor(t) {
        super(), this.videoData = "", this.mimeType = "", this.durationSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MH, t, r);
      }
      static $() {
        return ["RunGenerateVideoSuccess|1 video_data 9|2 mime_type 9|3 duration_seconds 13"];
      }
    }
    class $H extends Pz {
      constructor(t) {
        super(), this.error = "", this.modelRestricted = !1, this.contentSafetyBlocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $H().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $H().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $H().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($H, t, r);
      }
      static $() {
        return ["RunGenerateVideoError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
      }
    }
    class DH extends Pz {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DH, t, r);
      }
      static $() {
        return ["RunGenerateVideoResponse|1 success #0 result|2 error #1 result", MH, $H];
      }
    }
    class FH extends Pz {
      constructor(t) {
        super(), this.query = "", this.allowedXHandles = [], this.excludedXHandles = [], this.modelId = "", this.maxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FH, t, r);
      }
      static $() {
        return ["RunXSearchRequest|1 query 9|2 from_date 9?|3 to_date 9?|4 allowed_x_handles 9*|5 excluded_x_handles 9*|6 model_id 9|7 max_mode 8"];
      }
    }
    class LH extends Pz {
      constructor(t) {
        super(), this.url = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LH, t, r);
      }
      static $() {
        return ["RunXSearchCitation|1 url 9|2 title 9"];
      }
    }
    class GH extends Pz {
      constructor(t) {
        super(), this.answer = "", this.citations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GH, t, r);
      }
      static $() {
        return ["RunXSearchSuccess|1 answer 9|2 citations #0*", LH];
      }
    }
    class zH extends Pz {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zH, t, r);
      }
      static $() {
        return ["RunXSearchError|1 error 9|2 provider_status_code 5?"];
      }
    }
    class KH extends Pz {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KH, t, r);
      }
      static $() {
        return ["RunXSearchResponse|1 success #0 result|2 error #1 result", GH, zH];
      }
    }
    class jH extends Pz {
      constructor(t) {
        super(), this.workspacePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jH, t, r);
      }
      static $() {
        return ["ClassifyAgentAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?|4 workspace_paths 9*|5 caller_records_classifier_call 8?", Bk];
      }
    }
    class VH extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VH, t, r);
      }
      static $() {
        return ["ClassifyAgentAutoReviewResponse|1 result #0", bk];
      }
    }
    class HH extends Pz {
      constructor(t) {
        super(), this.imageData = "", this.mimeType = "", this.contextText = "", this.modelId = "", this.maxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HH, t, r);
      }
      static $() {
        return ["RunDescribeImageRequest|1 image_data 9|2 mime_type 9|3 context_text 9|4 model_id 9|5 max_mode 8"];
      }
    }
    class WH extends Pz {
      constructor(t) {
        super(), this.applicable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WH, t, r);
      }
      static $() {
        return ["RunDescribeImageResponse|1 applicable 8|2 description 9?"];
      }
    }
    class QH extends Pz {
      constructor(t) {
        super(), this.command = "", this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QH, t, r);
      }
      static $() {
        return ["DetectShellHangRequest|1 command 9|2 output 9"];
      }
    }
    class YH extends Pz {
      constructor(t) {
        super(), this.hanging = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YH, t, r);
      }
      static $() {
        return ["DetectShellHangResponse|1 hanging 8"];
      }
    }
    class XH extends Pz {
      constructor(t) {
        super(), this.error = Iu.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XH, t, r);
      }
      static $() {
        return ["ThrowErrorCheckRequest|1 error #0", Iu];
      }
    }
    class ZH extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZH, t, r);
      }
      static $() {
        return ["ThrowErrorCheckResponse"];
      }
    }
    class tW extends Pz {
      constructor(t) {
        super(), this.isNightly = !1, this.includeLongContextModels = !1, this.excludeMaxNamedModels = !1, this.additionalModelNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tW, t, r);
      }
      static $() {
        return ["AvailableModelsRequest|1 is_nightly 8|2 include_long_context_models 8|3 exclude_max_named_models 8|4 additional_model_names 9*|5 use_model_parameters 8?|6 include_hidden_models 8?|7 do_not_use_markdown 8?|8 variants_will_be_shown_in_exploded_list 8?|9 for_automations 8?|10 scope #0?|14 byok_enabled 8?|11 use_react_model_picker 8?|12 use_cloud_agent_effort_modes 8?|15 use_parameterized_automations_models 8?|13 admin_settings_group_public_id 9?|16 expected_scope #1|17 client_llm_gateway_credential #2?|18 refresh_llm_gateway_models 8?", xz, EG, Qb];
      }
    }
    class rW extends Pz {
      constructor(t) {
        super(), this.models = [], this.modelNames = [], this.subagentModelConfigs = {}, this.useModelParameters = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse|2 models #0*|1 model_names 9*|4 composer_model_config #1?|5 cmd_k_model_config #1?|6 background_composer_model_config #1?|7 plan_execution_model_config #1?|8 spec_model_config #1?|9 deep_search_model_config #1?|10 quick_agent_model_config #1?|16 subagent_model_configs 9,#1|11 use_model_parameters 8|12 disable_unused_models_after_n_hours 5?|13 upgrade_unchanged_models_after_n_hours 5?|15 display_configuration #2|19 experimental_model_id 9?|20 experimental_model_display_name 9?|21 nudge_new_chats_to_auto_optimize_for 9?", uW, dW, fW];
      }
    }
    var eW = (0, u.QT)(a.proto3, kz, "AvailableModelsResponse.DegradationStatus", [[0, "UNSPECIFIED"], [1, "DEGRADED"], [2, "DISABLED"]], 1),
      nW = (0, u.QT)(a.proto3, kz, "AvailableModelsResponse.ModelVendorId", [[0, "UNSPECIFIED"], [1, "ANTHROPIC"], [2, "OPENAI"], [3, "GOOGLE"], [4, "XAI"], [5, "MOONSHOT"], [6, "CURSOR"], [7, "NVIDIA"], [8, "ZAI"], [9, "META"], [10, "DEEPSEEK"], [11, "ALIBABA"], [12, "MISTRAL"]], 1);
    class sW extends Pz {
      constructor(t) {
        super(), this.primaryText = "", this.secondaryText = "", this.secondaryWarningText = !1, this.icon = "", this.tertiaryText = "", this.tertiaryTextUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.TooltipData|1 primary_text 9|2 secondary_text 9|3 secondary_warning_text 8|4 icon 9|5 tertiary_text 9|6 tertiary_text_url 9|7 markdown_content 9?"];
      }
    }
    class iW extends Pz {
      constructor(t) {
        super(), this.id = nW.UNSPECIFIED, this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelVendor|1 id #0|2 display_name 9", nW];
      }
    }
    class oW extends Pz {
      constructor(t) {
        super(), this.label = "", this.variant = aW.UNSPECIFIED, this.dismissOnSelection = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerBadge|1 label 9|2 variant #0|3 dismiss_on_selection 8", aW];
      }
    }
    var aW = (0, u.QT)(a.proto3, kz, "AvailableModelsResponse.ModelPickerBadge.Variant", [[0, "UNSPECIFIED"], [1, "ACCENT"], [2, "NEUTRAL"], [3, "SUCCESS"], [4, "WARN"], [5, "DANGER"]], 1);
    class uW extends Pz {
      constructor(t) {
        super(), this.name = "", this.defaultOn = !1, this.parameterDefinitions = [], this.variants = [], this.legacySlugs = [], this.idAliases = [], this.cloudAgentEffortModes = [], this.modelPickerBadges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.AvailableModel|1 name 9|2 default_on 8|3 is_long_context_only 8?|4 is_chat_only 8?|5 supports_agent 8?|6 degradation_status #0?|7 price 1?|8 tooltip_data #1?|20 tooltip_data_for_max_mode #1?|9 supports_thinking 8?|10 supports_images 8?|11 supports_auto_context 8?|12 auto_context_max_tokens 5?|13 auto_context_extended_max_tokens 5?|14 supports_max_mode 8?|19 supports_non_max_mode 8?|15 context_token_limit 5?|16 context_token_limit_for_max_mode 5?|17 client_display_name 9?|18 server_model_name 9?|21 is_recommended_for_background_composer 8?|22 supports_plan_mode 8?|25 supports_sandboxing 8?|23 is_user_added 8?|24 inputbox_short_model_name 9?|26 supports_cmd_k 8?|27 only_supports_cmd_k 8?|28 background_composer_sort_order 5?|29 parameter_definitions #2*|30 variants #3*|32 cloud_agent_effort_mode #4?|33 cloud_migrate_to_model 9?|34 upgrade_model_id 9?|35 is_hidden 8?|36 legacy_slugs 9*|37 id_aliases 9*|38 named_model_section_index 5?|39 tagline 9?|40 visible_in_routed_model_view 8?|41 vendor_name 9?|42 vendor #5?|43 default_disabled_in_admin_allowlist 8?|44 cloud_agent_effort_modes #4*|45 supports_smart_mode_classifier 8?|46 requires_data_retention 8?|47 reason_for_zdr_consent_block 9?|48 model_picker_badges #6*", eW, sW, SW, cW, Ez, iW, oW];
      }
    }
    class cW extends Pz {
      constructor(t) {
        super(), this.parameterValues = [], this.displayName = "", this.isMaxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelVariantConfig|1 parameter_values #0*|2 display_name 9|8 display_name_outside_picker 9?|3 is_max_mode 8|4 is_default_max_config 8?|5 is_default_non_max_config 8?|6 tooltip_data #1?|7 tagline 9?|9 variant_string_representation 9?|10 confirmation_dialogue #2?|11 legacy_slug 9?", MB, sW, lW];
      }
    }
    class lW extends Pz {
      constructor(t) {
        super(), this.title = "", this.body = "", this.key = "", this.blocksSubmission = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ConfirmationDialogue|1 title 9|2 body 9|3 key 9|4 blocks_submission 8|5 presentation #0?", mW];
      }
    }
    var mW = (0, u.QT)(a.proto3, kz, "AvailableModelsResponse.ConfirmationDialogue.Presentation", [[0, "UNSPECIFIED"], [1, "POST_PICKER_WARNING"]], 1);
    class dW extends Pz {
      constructor(t) {
        super(), this.defaultModel = "", this.fallbackModels = [], this.bestOfNDefaultModels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.FeatureModelConfig|1 default_model 9|2 fallback_models 9*|3 best_of_n_default_models 9*"];
      }
    }
    class fW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration|1 routed_model_view_config #0|2 named_models_view_config #1|3 hide_search_bar 8?|4 hide_add_models 8?|5 model_selection_restriction_message 9?", pW, _W];
      }
    }
    class pW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig|1 title 9?|2 routed_model_view_to_named_view_toggle #0?|3 routed_model_view_to_named_view_button #1?|4 hide_search_bar 8?|5 hide_routed_model_view 8?", hW, gW];
      }
    }
    class hW extends Pz {
      constructor(t) {
        super(), this.titleMarkdown = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle|1 title_markdown 9|2 subtitle 9?|3 set_to_last_named_model 8?"];
      }
    }
    class gW extends Pz {
      constructor(t) {
        super(), this.markdown = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton|1 markdown 9"];
      }
    }
    class _W extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _W().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _W().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _W().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_W, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig|2 named_view_to_routed_model_view_toggle #0?|3 named_view_to_routed_model_view_no_button #1?|4 named_view_to_routed_model_view_button #2?", yW, wW, JW];
      }
    }
    class yW extends Pz {
      constructor(t) {
        super(), this.markdown = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle|1 markdown 9"];
      }
    }
    class wW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton"];
      }
    }
    class JW extends Pz {
      constructor(t) {
        super(), this.markdown = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JW, t, r);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton|1 markdown 9"];
      }
    }
    class SW extends Pz {
      constructor(t) {
        super(), this.id = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition|1 id 9|2 name 9|3 markdown_tooltip 9?|4 parameter_type #0|5 is_cycleable_by_hotkey 8?", BW];
      }
    }
    class BW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition.ModelParameterType|1 boolean_parameter #0?|2 enum_parameter #1?", qW, vW];
      }
    }
    class qW extends Pz {
      constructor(t) {
        super(), this.values = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition.BooleanParameterDefinition|1 values #0*", bW];
      }
    }
    class bW extends Pz {
      constructor(t) {
        super(), this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 default_blocked_in_admin_allowlist 8?|5 hide_from_user_picker_when_admin_blocked 8?|6 blocked_by_admin_allowlist 8?"];
      }
    }
    class vW extends Pz {
      constructor(t) {
        super(), this.values = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition.EnumParameterDefinition|1 values #0*", kW];
      }
    }
    class kW extends Pz {
      constructor(t) {
        super(), this.value = "", this.modelPickerBadges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kW, t, r);
      }
      static $() {
        return ["ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 blocked_by_admin_allowlist 8?|5 markdown_tooltip 9?|6 model_picker_badges #0*", oW];
      }
    }