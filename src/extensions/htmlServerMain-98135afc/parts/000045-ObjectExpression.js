{
        name: "font-variant-east-asian",
        browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
        values: [{
          name: "full-width",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of full-width variants."
        }, {
          name: "jis04",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of JIS04 forms."
        }, {
          name: "jis78",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of JIS78 forms."
        }, {
          name: "jis83",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of JIS83 forms."
        }, {
          name: "jis90",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of JIS90 forms."
        }, {
          name: "normal",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "None of the features are enabled."
        }, {
          name: "proportional-width",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of proportionally-spaced variants."
        }, {
          name: "ruby",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of ruby variant glyphs."
        }, {
          name: "simplified",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of simplified forms."
        }, {
          name: "traditional",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables rendering of traditional forms."
        }],
        syntax: "normal | [ <east-asian-variant-values> || <east-asian-width-values> || ruby ]",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-east-asian"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Allows control of glyph substitute and positioning in East Asian text.",
        restrictions: ["enum"]
      }, {
        name: "font-variant-ligatures",
        browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C34", "CA34", "O21"],
        values: [{
          name: "additional-ligatures",
          description: "Enables display of additional ligatures."
        }, {
          name: "common-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of common ligatures."
        }, {
          name: "contextual",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of contextual alternates."
        }, {
          name: "discretionary-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of discretionary ligatures."
        }, {
          name: "historical-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of historical ligatures."
        }, {
          name: "no-additional-ligatures",
          description: "Disables display of additional ligatures."
        }, {
          name: "no-common-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Disables display of common ligatures."
        }, {
          name: "no-contextual",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Disables display of contextual alternates."
        }, {
          name: "no-discretionary-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Disables display of discretionary ligatures."
        }, {
          name: "no-historical-ligatures",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Disables display of historical ligatures."
        }, {
          name: "none",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Disables all ligatures."
        }, {
          name: "normal",
          browsers: ["E79", "FF34", "FFA34", "S7", "SM7", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Implies that the defaults set by the font are used."
        }],
        syntax: "normal | none | [ <common-lig-values> || <discretionary-lig-values> || <historical-lig-values> || <contextual-alt-values> ]",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies control over which ligatures are enabled or disabled. A value of 'normal' implies that the defaults set by the font are used.",
        restrictions: ["enum"]
      }, {
        name: "font-variant-numeric",
        browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
        values: [{
          name: "diagonal-fractions",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of lining diagonal fractions."
        }, {
          name: "lining-nums",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of lining numerals."
        }, {
          name: "normal",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "None of the features are enabled."
        }, {
          name: "oldstyle-nums",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of old-style numerals."
        }, {
          name: "ordinal",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of letter forms used with ordinal numbers."
        }, {
          name: "proportional-nums",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of proportional numerals."
        }, {
          name: "slashed-zero",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of slashed zeros."
        }, {
          name: "stacked-fractions",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of lining stacked fractions."
        }, {
          name: "tabular-nums",
          browsers: ["E79", "FF34", "FFA34", "S9.1", "SM9.3", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Enables display of tabular numerals."
        }],
        syntax: "normal | [ <numeric-figure-values> || <numeric-spacing-values> || <numeric-fraction-values> || ordinal || slashed-zero ]",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies control over numerical forms.",
        restrictions: ["enum"]
      }, {
        name: "font-variant-position",
        browsers: ["E117", "FF34", "FFA34", "S9.1", "SM9.3", "C117", "CA117", "O103"],
        values: [{
          name: "normal",
          browsers: ["E117", "FF34", "FFA34", "S9.1", "SM9.3", "C117", "CA117", "O103"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-15"
          },
          description: "None of the features are enabled."
        }, {
          name: "sub",
          browsers: ["FF34", "FFA34", "O103"],
          baseline: {
            status: "false"
          },
          description: "Enables display of subscript variants (OpenType feature: subs)."
        }, {
          name: "super",
          browsers: ["FF34", "FFA34", "O103"],
          baseline: {
            status: "false"
          },
          description: "Enables display of superscript variants (OpenType feature: sups)."
        }],
        syntax: "normal | sub | super",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-15"
        },
        description: "Specifies the vertical position",
        restrictions: ["enum"]
      }, {
        name: "font-weight",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE3", "O3.5"],
        values: [{
          name: "100",
          description: "Thin"
        }, {
          name: "200",
          description: "Extra Light (Ultra Light)"
        }, {
          name: "300",
          description: "Light"
        }, {
          name: "400",
          description: "Normal"
        }, {
          name: "500",
          description: "Medium"
        }, {
          name: "600",
          description: "Semi Bold (Demi Bold)"
        }, {
          name: "700",
          description: "Bold"
        }, {
          name: "800",
          description: "Extra Bold (Ultra Bold)"
        }, {
          name: "900",
          description: "Black (Heavy)"
        }, {
          name: "bold",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 700"
        }, {
          name: "bolder",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Specifies the weight of the face bolder than the inherited value."
        }, {
          name: "lighter",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Specifies the weight of the face lighter than the inherited value."
        }, {
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 400"
        }],
        atRule: "@font-face",
        syntax: "<font-weight-absolute>{1,2}",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies weight of glyphs in the font, their degree of blackness or stroke thickness.",
        restrictions: ["enum"]
      }, {
        name: "glyph-orientation-horizontal",
        relevance: 50,
        description: "Controls glyph orientation when the inline-progression-direction is horizontal.",
        restrictions: ["angle", "number"]
      }, {
        name: "glyph-orientation-vertical",
        browsers: ["S4", "SM3.2"],
        values: [{
          name: "auto",
          description: "Sets the orientation based on the fullwidth or non-fullwidth characters and the most common orientation."
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "Controls glyph orientation when the inline-progression-direction is vertical.",
        restrictions: ["angle", "number", "enum"]
      }, {
        name: "grid-area",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line> [ / <grid-line> ]{0,3}",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Determine a grid item's size and location within the grid by contributing a line, a span, or nothing (automatic) to its grid placement. Shorthand for 'grid-row-start', 'grid-column-start', 'grid-row-end', and 'grid-column-end'.",
        restrictions: ["identifier", "integer"]
      }, {
        name: "grid",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        syntax: "<'grid-template'> | <'grid-template-rows'> / [ auto-flow && dense? ] <'grid-auto-columns'>? | [ auto-flow && dense? ] <'grid-auto-rows'>? / <'grid-template-columns'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "The grid CSS property is a shorthand property that sets all of the explicit grid properties ('grid-template-rows', 'grid-template-columns', and 'grid-template-areas'), and all the implicit grid properties ('grid-auto-rows', 'grid-auto-columns', and 'grid-auto-flow'), in a single declaration.",
        restrictions: ["identifier", "length", "percentage", "string", "enum"]
      }, {
        name: "grid-auto-columns",
        browsers: ["E16", "FF70", "FFA79", "S10.1", "SM10.3", "C57", "CA57", "IE10", "O44"],
        values: [{
          name: "min-content",
          browsers: ["E16", "FF52", "FFA52", "S11", "SM11", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "Represents the largest min-content contribution of the grid items occupying the grid track."
        }, {
          name: "max-content",
          browsers: ["E16", "FF52", "FFA52", "S11", "SM11", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "Represents the largest max-content contribution of the grid items occupying the grid track."
        }, {
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "As a maximum, identical to 'max-content'. As a minimum, represents the largest minimum size (as specified by min-width/min-height) of the grid items occupying the grid track."
        }, {
          name: "minmax()",
          description: "Defines a size range greater than or equal to min and less than or equal to max."
        }],
        syntax: "<track-size>+",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "Specifies the size of implicitly created columns.",
        restrictions: ["length", "percentage"]
      }, {
        name: "grid-auto-flow",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "row",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The auto-placement algorithm places items by filling each row in turn, adding new rows as necessary."
        }, {
          name: "column",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The auto-placement algorithm places items by filling each column in turn, adding new columns as necessary."
        }, {
          name: "dense",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: 'If specified, the auto-placement algorithm uses a "dense" packing algorithm, which attempts to fill in holes earlier in the grid if smaller items come up later.'
        }],
        syntax: "[ row | column ] || dense",
        relevance: 57,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Controls how the auto-placement algorithm works, specifying exactly how auto-placed items get flowed into the grid.",
        restrictions: ["enum"]
      }, {
        name: "grid-auto-rows",
        browsers: ["E16", "FF70", "FFA79", "S10.1", "SM10.3", "C57", "CA57", "IE10", "O44"],
        values: [{
          name: "min-content",
          browsers: ["E16", "FF52", "FFA52", "S11", "SM11", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "Represents the largest min-content contribution of the grid items occupying the grid track."
        }, {
          name: "max-content",
          browsers: ["E16", "FF52", "FFA52", "S11", "SM11", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "Represents the largest max-content contribution of the grid items occupying the grid track."
        }, {
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "As a maximum, identical to 'max-content'. As a minimum, represents the largest minimum size (as specified by min-width/min-height) of the grid items occupying the grid track."
        }, {
          name: "minmax()",
          description: "Defines a size range greater than or equal to min and less than or equal to max."
        }],
        syntax: "<track-size>+",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "Specifies the size of implicitly created rows.",
        restrictions: ["length", "percentage"]
      }, {
        name: "grid-column",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line> [ / <grid-line> ]?",
        relevance: 62,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Shorthand for 'grid-column-start' and 'grid-column-end'.",
        restrictions: ["identifier", "integer", "enum"]
      }, {
        name: "grid-column-end",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Determine a grid item's size and location within the grid by contributing a line, a span, or nothing (automatic) to its grid placement.",
        restrictions: ["identifier", "integer", "enum"]
      }, {
        name: "grid-column-gap",
        browsers: ["FF52", "C57", "S10.1", "O44"],
        status: "obsolete",
        syntax: "<length-percentage>",
        relevance: 0,
        description: "Specifies the gutters between grid columns. Replaced by 'column-gap' property.",
        restrictions: ["length"]
      }, {
        name: "grid-column-start",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line>",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Determine a grid item's size and location within the grid by contributing a line, a span, or nothing (automatic) to its grid placement.",
        restrictions: ["identifier", "integer", "enum"]
      }, {
        name: "grid-gap",
        browsers: ["FF52", "C57", "S10.1", "O44"],
        status: "obsolete",
        syntax: "<'grid-row-gap'> <'grid-column-gap'>?",
        relevance: 0,
        description: "Shorthand that specifies the gutters between grid columns and grid rows in one declaration. Replaced by 'gap' property.",
        restrictions: ["length"]
      }, {
        name: "grid-row",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line> [ / <grid-line> ]?",
        relevance: 57,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Shorthand for 'grid-row-start' and 'grid-row-end'.",
        restrictions: ["identifier", "integer", "enum"]
      }, {
        name: "grid-row-end",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Determine a grid item's size and location within the grid by contributing a line, a span, or nothing (automatic) to its grid placement.",
        restrictions: ["identifier", "integer", "enum"]
      }, {
        name: "grid-row-gap",
        browsers: ["FF52", "C57", "S10.1", "O44"],
        status: "obsolete",
        syntax: "<length-percentage>",
        relevance: 0,
        description: "Specifies the gutters between grid rows. Replaced by 'row-gap' property.",
        restrictions: ["length"]
      }, {
        name: "grid-row-start",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The property contributes nothing to the grid item's placement, indicating auto-placement, an automatic span, or a default span of one."
        }, {
          name: "span",
          description: "Contributes a grid span to the grid item's placement such that the corresponding edge of the grid item's grid area is N lines from its opposite edge."
        }],
        syntax: "<grid-line>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Determine a grid item's size and location within the grid by contributing a line, a span, or nothing (automatic) to its grid placement.",
        restrictions: ["identifier", "integer", "enum"]
      }