function Ae(e) {
  return {
    name: e,
    description: "Uninstall a package",
    args: {
      name: "package",
      generators: En,
      filterStrategy: "fuzzy",
      isVariadic: !0
    },
    options: ia
  };
}