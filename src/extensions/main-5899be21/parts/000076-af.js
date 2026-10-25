class af extends sf {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new af().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new af().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new af().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(af, t, r);
      }
      static $() {
        return ["GenerateImageResult|1 success #0 result|2 error #1 result", uf, cf];
      }
    }
    class uf extends sf {
      constructor(t) {
        super(), this.filePath = "", this.imageData = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uf, t, r);
      }
      static $() {
        return ["GenerateImageSuccess|1 file_path 9|2 image_data 9"];
      }
    }
    class cf extends sf {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cf, t, r);
      }
      static $() {
        return ["GenerateImageError|1 error 9"];
      }
    }
    class lf extends sf {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lf, t, r);
      }
      static $() {
        return ["GenerateImageToolCall|1 args #0|2 result #1", of, af];
      }
    }
    class mf extends sf {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mf, t, r);
      }
      static $() {
        return ["GenerateImageRequestQuery|1 args #0|2 tool_call_id 9", of];
      }
    }
    class df extends sf {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new df().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new df().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new df().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(df, t, r);
      }
      static $() {
        return ["GenerateImageRequestResponse|1 approved #0 result|2 rejected #1 result", ff, pf];
      }
    }
    class ff extends sf {
      constructor(t) {
        super(), this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ff().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ff().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ff().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ff, t, r);
      }
      static $() {
        return ["GenerateImageRequestResponse.Approved|1 description 9"];
      }
    }
    class pf extends sf {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pf, t, r);
      }
      static $() {
        return ["GenerateImageRequestResponse.Rejected|1 reason 9"];
      }
    }
    const hf = "agent.v1.";
    class gf extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return hf;
      }
    }
    var _f = (0, u.QT)(a.proto3, hf, "RecordingMode", [[0, "UNSPECIFIED"], [1, "START_RECORDING"], [2, "SAVE_RECORDING"], [3, "DISCARD_RECORDING"]], 1),
      yf = (0, u.QT)(a.proto3, hf, "RequestedFilePathRejectedReason", [[0, "UNSPECIFIED"], [1, "SLASHES_NOT_ALLOWED"]], 1);
    class wf extends gf {
      constructor(t) {
        super(), this.mode = _f.UNSPECIFIED, this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wf, t, r);
      }
      static $() {
        return ["RecordScreenArgs|1 mode #0|2 tool_call_id 9|3 save_as_filename 9?", _f];
      }
    }
    class Jf extends gf {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jf, t, r);
      }
      static $() {
        return ["RecordScreenResult|1 start_success #0 result|2 save_success #1 result|3 discard_success #2 result|4 failure #3 result", Sf, Bf, qf, bf];
      }
    }
    class Sf extends gf {
      constructor(t) {
        super(), this.wasPriorRecordingCancelled = !1, this.wasSaveAsFilenameIgnored = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sf, t, r);
      }
      static $() {
        return ["RecordScreenStartSuccess|1 was_prior_recording_cancelled 8|2 was_save_as_filename_ignored 8"];
      }
    }
    class Bf extends gf {
      constructor(t) {
        super(), this.path = "", this.recordingDurationMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bf, t, r);
      }
      static $() {
        return ["RecordScreenSaveSuccess|1 path 9|2 recording_duration_ms 3|3 requested_file_path_rejected_reason #0?", yf];
      }
    }
    class qf extends gf {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qf, t, r);
      }
      static $() {
        return ["RecordScreenDiscardSuccess"];
      }
    }
    class bf extends gf {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bf, t, r);
      }
      static $() {
        return ["RecordScreenFailure|1 error 9"];
      }
    }
    class vf extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class kf extends vf {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kf, t, r);
      }
      static $() {
        return ["RecordScreenToolCall|1 args #0|2 result #1", wf, Jf];
      }
    }
    const Pf = "agent.v1.";
    class If extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Pf;
      }
    }
    var Tf = (0, u.QT)(a.proto3, Pf, "MouseButton", [[0, "UNSPECIFIED"], [1, "LEFT"], [2, "RIGHT"], [3, "MIDDLE"], [4, "BACK"], [5, "FORWARD"]], 1),
      xf = (0, u.QT)(a.proto3, Pf, "ScrollDirection", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "LEFT"], [4, "RIGHT"]], 1),
      Ef = (0, u.QT)(a.proto3, Pf, "KeyStroke", [[0, "UNSPECIFIED"], [1, "TAP"], [2, "DOWN"], [3, "UP"]], 1),
      Rf = (0, u.QT)(a.proto3, Pf, "ComputerUseDriver", [[0, "UNSPECIFIED"], [1, "XDOTOOL"], [2, "NATIVE_X11"]], 1);
    class Cf extends If {
      constructor(t) {
        super(), this.x = 0, this.y = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cf, t, r);
      }
      static $() {
        return ["Coordinate|1 x 5|2 y 5"];
      }
    }
    class Uf extends If {
      constructor(t) {
        super(), this.toolCallId = "", this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uf, t, r);
      }
      static $() {
        return ["ComputerUseArgs|1 tool_call_id 9|2 actions #0*|3 description 9?|4 bind_unmapped_characters 8?|5 desktop_lease_actor_id 9?|6 screenshot_settle_ms 5?|10 native_x11_driver #1?", Of, Af];
      }
    }
    class Af extends If {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Af().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Af().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Af().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Af, t, r);
      }
      static $() {
        return ["NativeX11Driver|1 typing_delay_ms 5?|2 allow_fallback 8?"];
      }
    }
    class Of extends If {
      constructor(t) {
        super(), this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Of().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Of().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Of().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Of, t, r);
      }
      static $() {
        return ["ComputerUseAction|1 mouse_move #0 action|2 click #1 action|3 mouse_down #2 action|4 mouse_up #3 action|5 drag #4 action|6 scroll #5 action|7 type #6 action|8 key #7 action|9 wait #8 action|10 screenshot #9 action|11 cursor_position #10 action", Nf, Mf, $f, Df, Ff, Lf, Gf, zf, Kf, jf, Vf];
      }
    }
    class Nf extends If {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nf, t, r);
      }
      static $() {
        return ["MouseMoveAction|1 coordinate #0", Cf];
      }
    }
    class Mf extends If {
      constructor(t) {
        super(), this.button = Tf.UNSPECIFIED, this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mf, t, r);
      }
      static $() {
        return ["ClickAction|1 coordinate #0?|2 button #1|3 count 5|4 modifier_keys 9?", Cf, Tf];
      }
    }
    class $f extends If {
      constructor(t) {
        super(), this.button = Tf.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $f().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $f().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $f().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($f, t, r);
      }
      static $() {
        return ["MouseDownAction|1 button #0", Tf];
      }
    }
    class Df extends If {
      constructor(t) {
        super(), this.button = Tf.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Df().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Df().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Df().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Df, t, r);
      }
      static $() {
        return ["MouseUpAction|1 button #0", Tf];
      }
    }
    class Ff extends If {
      constructor(t) {
        super(), this.path = [], this.button = Tf.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ff().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ff().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ff().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ff, t, r);
      }
      static $() {
        return ["DragAction|1 path #0*|2 button #1|3 modifier_keys 9?", Cf, Tf];
      }
    }
    class Lf extends If {
      constructor(t) {
        super(), this.direction = xf.UNSPECIFIED, this.amount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lf, t, r);
      }
      static $() {
        return ["ScrollAction|1 coordinate #0?|2 direction #1|3 amount 5|4 modifier_keys 9?", Cf, xf];
      }
    }
    class Gf extends If {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gf, t, r);
      }
      static $() {
        return ["TypeAction|1 text 9"];
      }
    }
    class zf extends If {
      constructor(t) {
        super(), this.key = "", this.stroke = Ef.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zf, t, r);
      }
      static $() {
        return ["KeyAction|1 key 9|2 hold_duration_ms 5?|3 stroke #0", Ef];
      }
    }
    class Kf extends If {
      constructor(t) {
        super(), this.durationMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kf, t, r);
      }
      static $() {
        return ["WaitAction|1 duration_ms 5"];
      }
    }
    class jf extends If {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jf, t, r);
      }
      static $() {
        return ["ScreenshotAction"];
      }
    }
    class Vf extends If {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vf, t, r);
      }
      static $() {
        return ["CursorPositionAction"];
      }
    }
    class Hf extends If {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hf, t, r);
      }
      static $() {
        return ["ComputerUseResult|1 success #0 result|2 error #1 result", Wf, Qf];
      }
    }
    class Wf extends If {
      constructor(t) {
        super(), this.actionCount = 0, this.durationMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wf, t, r);
      }
      static $() {
        return ["ComputerUseSuccess|1 action_count 5|2 duration_ms 5|3 screenshot 9?|4 log 9?|5 screenshot_path 9?|6 cursor_position #0?|7 settle_ms 5?|9 driver #1?", Cf, Rf];
      }
    }
    class Qf extends If {
      constructor(t) {
        super(), this.error = "", this.actionCount = 0, this.durationMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qf, t, r);
      }
      static $() {
        return ["ComputerUseError|1 error 9|2 action_count 5|3 duration_ms 5|4 log 9?|5 screenshot 9?|6 screenshot_path 9?|7 driver #0?", Rf];
      }
    }
    class Yf extends If {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yf, t, r);
      }
      static $() {
        return ["ComputerUseToolCall|1 args #0|2 result #1", Uf, Hf];
      }
    }
    class Xf extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Zf extends Xf {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.toolCallId = "", this.enableWriteShellStdinTool = !1, this.skipApproval = !1, this.adminCommandDenylist = [], this.suppressStdinLogging = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zf, t, r);
      }
      static $() {
        return ["BackgroundShellSpawnArgs|1 command 9|2 working_directory 9|3 tool_call_id 9|4 parsing_result #0|5 sandbox_policy #1?|6 enable_write_shell_stdin_tool 8|7 description 9?|8 classifier_result #2?|9 output_notification #3?|10 smart_mode_approval #4?|11 hook_approval_requirement #5?|12 skip_approval 8|13 conversation_id 9?|14 admin_command_denylist 9*|15 request_id 9?|16 suppress_stdin_logging 8|17 secret_scope_id 9?", Hn, Rn, Xn, rs, $n, ss];
      }
    }
    class tp extends Xf {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tp, t, r);
      }
      static $() {
        return ["BackgroundShellSpawnResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result|5 sandbox_unsupported #4 result", rp, ep, Ss, Bs, gs];
      }
    }
    class rp extends Xf {
      constructor(t) {
        super(), this.shellId = 0, this.command = "", this.workingDirectory = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rp, t, r);
      }
      static $() {
        return ["BackgroundShellSpawnSuccess|1 shell_id 13|2 command 9|3 working_directory 9|4 pid 13?"];
      }
    }
    class ep extends Xf {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ep().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ep().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ep().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ep, t, r);
      }
      static $() {
        return ["BackgroundShellSpawnError|1 command 9|2 working_directory 9|3 error 9"];
      }
    }
    class np extends Xf {
      constructor(t) {
        super(), this.shellId = 0, this.chars = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new np().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new np().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new np().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(np, t, r);
      }
      static $() {
        return ["WriteShellStdinArgs|1 shell_id 13|2 chars 9"];
      }
    }
    class sp extends Xf {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sp, t, r);
      }
      static $() {
        return ["WriteShellStdinResult|1 success #0 result|2 error #1 result", ip, op];
      }
    }
    class ip extends Xf {
      constructor(t) {
        super(), this.shellId = 0, this.terminalFileLengthBeforeInputWritten = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ip().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ip().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ip().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ip, t, r);
      }
      static $() {
        return ["WriteShellStdinSuccess|1 shell_id 13|2 terminal_file_length_before_input_written 13"];
      }
    }
    class op extends Xf {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new op().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new op().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new op().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(op, t, r);
      }
      static $() {
        return ["WriteShellStdinError|1 error 9"];
      }
    }
    class ap extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class up extends ap {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new up().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new up().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new up().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(up, t, r);
      }
      static $() {
        return ["WriteShellStdinToolCall|1 args #0|2 result #1", np, sp];
      }
    }
    class cp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class lp extends cp {
      constructor(t) {
        super(), this.unexpectedActionOutcomes = "", this.relevantInstructions = "", this.scenarioAnalysis = "", this.criticalSynthesis = "", this.nextSteps = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lp, t, r);
      }
      static $() {
        return ["ReflectArgs|1 unexpected_action_outcomes 9|2 relevant_instructions 9|3 scenario_analysis 9|4 critical_synthesis 9|5 next_steps 9|6 tool_call_id 9"];
      }
    }
    class mp extends cp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mp, t, r);
      }
      static $() {
        return ["ReflectResult|1 success #0 result|2 error #1 result", dp, fp];
      }
    }
    class dp extends cp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dp, t, r);
      }
      static $() {
        return ["ReflectSuccess"];
      }
    }
    class fp extends cp {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fp, t, r);
      }
      static $() {
        return ["ReflectError|1 error 9"];
      }
    }
    class pp extends cp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pp, t, r);
      }
      static $() {
        return ["ReflectToolCall|1 args #0|2 result #1", lp, mp];
      }
    }
    class hp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class gp extends hp {
      constructor(t) {
        super(), this.installCommand = "", this.startCommand = "", this.dockerfileContents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gp, t, r);
      }
      static $() {
        return ["SetupVmEnvironmentArgs|2 install_command 9|3 start_command 9|4 dockerfile_contents 9"];
      }
    }
    class _p extends hp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _p().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _p().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _p().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_p, t, r);
      }
      static $() {
        return ["SetupVmEnvironmentResult|1 success #0 result", yp];
      }
    }
    class yp extends hp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yp, t, r);
      }
      static $() {
        return ["SetupVmEnvironmentSuccess"];
      }
    }
    class wp extends hp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wp, t, r);
      }
      static $() {
        return ["SetupVmEnvironmentToolCall|1 args #0|2 result #1", gp, _p];
      }
    }
    class Jp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Sp extends Jp {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sp, t, r);
      }
      static $() {
        return ["StartGrindExecutionArgs|1 explanation 9?|2 tool_call_id 9"];
      }
    }
    class Bp extends Jp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bp, t, r);
      }
      static $() {
        return ["StartGrindExecutionResult|1 success #0 result|2 error #1 result", qp, bp];
      }
    }
    class qp extends Jp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qp, t, r);
      }
      static $() {
        return ["StartGrindExecutionSuccess"];
      }
    }
    class bp extends Jp {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bp, t, r);
      }
      static $() {
        return ["StartGrindExecutionError|1 error 9"];
      }
    }
    class vp extends Jp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vp, t, r);
      }
      static $() {
        return ["StartGrindExecutionToolCall|1 args #0|2 result #1", Sp, Bp];
      }
    }