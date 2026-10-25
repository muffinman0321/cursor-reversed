Ume,
  xme,
  Fme,
  Wme,
  MQe = g({
    "shadow_workspace_pb.js"() {
      "use strict";

      p(), U(), Cw(), lr(), Rw(), nl(), Ume = c.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
        no: 1,
        name: "lints",
        kind: "message",
        T: xme,
        repeated: !0
      }]), xme = c.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "quick_fixes",
        kind: "message",
        T: Fme,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint"
      }), Fme = c.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_preferred",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "edits",
        kind: "message",
        T: Wme,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint_QuickFix"
      }), Wme = c.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }], {
        localName: "GetLintsForChangeResponse_Lint_QuickFix_Edit"
      });
    }
  }),
  Bme,
  Vw,
  Gme,
  Vme,
  $me,
  jme,
  Hme,
  qme,
  Kme,
  zme,
  $w,
  Yme,
  Jme,
  Xme,
  Qme,
  na,
  Zme,
  sO,
  af,
  epe,
  tpe,
  npe,
  rpe,
  spe,
  ipe,
  ape,
  ope,
  cpe,
  lpe,
  dpe,
  upe,
  mpe,
  ppe,
  jw,
  hpe,
  gpe,
  fpe,
  _pe,
  vpe,
  iO,
  Tpe,
  kpe,
  Spe,
  ype,
  wpe,
  Epe,
  bpe,
  Rpe,
  Cpe,
  Ipe,
  aO,
  oO,
  Ape,
  Mpe,
  Ppe,
  cO,
  Npe,
  Dpe,
  Ope,
  Lpe,
  Upe,
  xpe,
  Fpe,
  Wpe,
  Bpe,
  Gpe,
  Vpe,
  lO,
  $pe,
  dO