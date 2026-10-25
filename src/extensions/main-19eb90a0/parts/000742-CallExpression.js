_f({
      lifecycle: Lf(["off", "default-on", "default-off", "hidden", "end-of-life", "internal"]),
      pickerDisplayName: $m().min(1).nullish(),
      upgradeModelId: $m().min(1).nullish()
    })