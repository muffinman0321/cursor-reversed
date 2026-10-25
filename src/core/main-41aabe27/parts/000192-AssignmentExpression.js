Wrt = Object.keys(z2), Brt = {
        model_picker_experiments: {
          client: !0,
          fallbackValues: {
            promote_first_party_variant: "control",
            effort_first_variant: "control",
            effort_first_compact_model_ids: ["grok-4.5", "grok-4.6"]
          },
          parseValue: {
            promote_first_party_variant: Re(["control", "grok_primary", "pinned_selection", "grouped_auto_expand"]),
            effort_first_variant: Re(["control", "treatment"]),
            effort_first_compact_model_ids: Drt
          }
        }
      }