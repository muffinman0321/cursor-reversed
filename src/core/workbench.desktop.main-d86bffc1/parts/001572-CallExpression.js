I(), Sc(), PM(), Mnh = Pe.enum(["off", "default-on", "default-off", "hidden", "end-of-life", "internal"]), FQv = Pe.object({
        lifecycle: Mnh,
        pickerDisplayName: Pe.string().min(1).nullish(),
        upgradeModelId: Pe.string().min(1).nullish()
      })