p(), Hs(), eTe = h.enum(["off", "default-on", "default-off", "hidden", "end-of-life", "internal"]), Ort = h.object({
        lifecycle: eTe,
        pickerDisplayName: h.string().min(1).nullish(),
        upgradeModelId: h.string().min(1).nullish()
      })