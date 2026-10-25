E(), _a(), Ng(), $Cd = Ge.enum(["off", "default-on", "default-off", "hidden", "end-of-life", "internal"]), Is1 = Ge.object({
        lifecycle: $Cd,
        pickerDisplayName: Ge.string().min(1).nullish(),
        upgradeModelId: Ge.string().min(1).nullish()
      })