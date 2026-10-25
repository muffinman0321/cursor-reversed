{
        name: "border-inline-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'> || <'border-top-style'> || <color>",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-right'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-inline-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'> || <'border-top-style'> || <color>",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-left'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-inline-end-color",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-color'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-right-color'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["color"]
      }, {
        name: "border-inline-start-color",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-color'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-left-color'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["color"]
      }, {
        name: "border-inline-end-style",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-style'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-right-style'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["line-style"]
      }, {
        name: "border-inline-start-style",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-style'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-left-style'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["line-style"]
      }, {
        name: "border-inline-end-width",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-right-width'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-inline-start-width",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-left-width'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-left",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width> || <line-style> || <color>",
        relevance: 80,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting border width, style and color",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-left-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<color>",
        relevance: 67,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the color of the left border.",
        restrictions: ["color"]
      }, {
        name: "border-left-style",
        browsers: ["E12", "FF1", "FFA14", "S1", "SM1", "C1", "CA18", "IE5.5", "O9.2"],
        syntax: "<line-style>",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the style of the left border.",
        restrictions: ["line-style"]
      }, {
        name: "border-left-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width>",
        relevance: 64,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the thickness of the left border.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-radius",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C4", "CA18", "IE9", "O10.5"],
        syntax: "<length-percentage [0,\u221E]>{1,4} [ / <length-percentage [0,\u221E]>{1,4} ]?",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the radii of the outer border edge.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border-right",
        browsers: ["E12", "FF1", "FFA14", "S1", "SM1", "C1", "CA18", "IE5.5", "O9.2"],
        syntax: "<line-width> || <line-style> || <color>",
        relevance: 79,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting border width, style and color",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-right-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<color>",
        relevance: 65,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the color of the right border.",
        restrictions: ["color"]
      }, {
        name: "border-right-style",
        browsers: ["E12", "FF1", "FFA14", "S1", "SM1", "C1", "CA18", "IE5.5", "O9.2"],
        syntax: "<line-style>",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the style of the right border.",
        restrictions: ["line-style"]
      }, {
        name: "border-right-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width>",
        relevance: 63,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the thickness of the right border.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-spacing",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O4"],
        syntax: "<length>{1,2}",
        relevance: 65,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-spacing"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The lengths specify the distance that separates adjoining cell borders. If one length is specified, it gives both the horizontal and vertical spacing. If two are specified, the first gives the horizontal spacing and the second the vertical spacing. Lengths may not be negative.",
        restrictions: ["length"]
      }, {
        name: "border-style",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [],
        syntax: "<line-style>{1,4}",
        relevance: 80,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The style of the border around edges of an element.",
        restrictions: ["line-style"]
      }, {
        name: "border-top",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width> || <line-style> || <color>",
        relevance: 86,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting border width, style and color",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-top-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<color>",
        relevance: 70,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the color of the top border.",
        restrictions: ["color"]
      }, {
        name: "border-top-left-radius",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C4", "CA18", "IE9", "O10.5"],
        syntax: "<length-percentage [0,\u221E]>{1,2}",
        relevance: 76,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the radii of the top left outer border edge.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border-top-right-radius",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C4", "CA18", "IE9", "O10.5"],
        syntax: "<length-percentage [0,\u221E]>{1,2}",
        relevance: 76,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the radii of the top right outer border edge.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border-top-style",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O9.2"],
        syntax: "<line-style>",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the style of the top border.",
        restrictions: ["line-style"]
      }, {
        name: "border-top-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width>",
        relevance: 66,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the thickness of the top border.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM3", "C1", "CA18", "IE4", "O3.5"],
        values: [],
        syntax: "<line-width>{1,4}",
        relevance: 82,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand that sets the four 'border-*-width' properties. If it has four values, they set top, right, bottom and left in that order. If left is missing, it is the same as right; if bottom is missing, it is the same as top; if right is missing, it is the same as top.",
        restrictions: ["length", "line-width"]
      }, {
        name: "bottom",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5", "O6"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well"
        }],
        syntax: "auto | <length-percentage> | <anchor()> | <anchor-size()>",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how far an absolutely positioned box's bottom margin edge is offset above the bottom edge of the box's 'containing block'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "box-decoration-break",
        browsers: ["E130", "FF32", "FFA32", "C130", "CA130", "O115"],
        values: [{
          name: "clone",
          browsers: ["E130", "FF32", "FFA32", "S7", "SM7", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          },
          description: "Each box is independently wrapped with the border and padding."
        }, {
          name: "slice",
          browsers: ["E130", "FF32", "FFA32", "S7", "SM7", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          },
          description: "The effect is as though the element were rendered with no breaks present, and then sliced by the breaks afterward."
        }],
        syntax: "slice | clone",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies whether individual boxes are treated as broken pieces of one continuous box, or whether each box is individually wrapped with the border and padding.",
        restrictions: ["enum"]
      }, {
        name: "box-shadow",
        browsers: ["E12", "FF4", "FFA4", "S5.1", "SM5", "C10", "CA18", "IE9", "O10.5"],
        values: [{
          name: "inset",
          browsers: ["E12", "FF3.5", "FFA4", "S5", "SM4.2", "C1", "CA18", "IE9", "O10.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Changes the drop shadow from an outer shadow (one that shadows the box onto the canvas, as if it were lifted above the canvas) to an inner shadow (one that shadows the canvas onto the box, as if the box were cut out of the canvas and shifted behind it)."
        }, {
          name: "none",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No shadow."
        }],
        syntax: "none | <shadow>#",
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Attaches one or more drop-shadows to the box. The property is a comma-separated list of shadows, each specified by 2-4 length values, an optional color, and an optional 'inset' keyword. Omitted lengths are 0; omitted colors are a user agent chosen color.",
        restrictions: ["length", "color", "enum"]
      }, {
        name: "box-sizing",
        browsers: ["E12", "FF29", "FFA29", "S5.1", "SM6", "C10", "CA18", "IE8", "O7"],
        values: [{
          name: "border-box",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The specified width and height (and respective min/max properties) on this element determine the border box of the element."
        }, {
          name: "content-box",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Behavior of width and height as specified by CSS2.1. The specified width and height (and respective min/max properties) apply to the width and height respectively of the content box of the element."
        }],
        syntax: "content-box | border-box",
        relevance: 92,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the behavior of the 'width' and 'height' properties.",
        restrictions: ["enum"]
      }, {
        name: "break-after",
        browsers: ["E12", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "always",
          browsers: ["FF65", "FFA65"],
          baseline: {
            status: "false"
          },
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Neither force nor forbid a page/column break before/after the principal box."
        }, {
          name: "avoid",
          browsers: ["E79", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a break before/after the principal box."
        }, {
          name: "avoid-column",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a column break before/after the principal box."
        }, {
          name: "avoid-page",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a page break before/after the principal box."
        }, {
          name: "column",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Always force a column break before/after the principal box."
        }, {
          name: "left",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Always force a page break before/after the principal box."
        }, {
          name: "right",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        syntax: "auto | avoid | always | all | avoid-page | page | left | right | recto | verso | avoid-column | column | avoid-region | region",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2019-01-29",
          baseline_high_date: "2021-07-29"
        },
        description: "Describes the page/column/region break behavior after the generated box.",
        restrictions: ["enum"]
      }, {
        name: "break-before",
        browsers: ["E12", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "always",
          browsers: ["FF65", "FFA65"],
          baseline: {
            status: "false"
          },
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Neither force nor forbid a page/column break before/after the principal box."
        }, {
          name: "avoid",
          browsers: ["E79", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a break before/after the principal box."
        }, {
          name: "avoid-column",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a column break before/after the principal box."
        }, {
          name: "avoid-page",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Avoid a page break before/after the principal box."
        }, {
          name: "column",
          browsers: ["E79", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "false"
          },
          description: "Always force a column break before/after the principal box."
        }, {
          name: "left",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Always force a page break before/after the principal box."
        }, {
          name: "right",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        syntax: "auto | avoid | always | all | avoid-page | page | left | right | recto | verso | avoid-column | column | avoid-region | region",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2019-01-29",
          baseline_high_date: "2021-07-29"
        },
        description: "Describes the page/column/region break behavior before the generated box.",
        restrictions: ["enum"]
      }, {
        name: "break-inside",
        browsers: ["E12", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Impose no additional breaking constraints within the box."
        }, {
          name: "avoid",
          browsers: ["E79", "FF65", "FFA65", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Avoid breaks within the box."
        }, {
          name: "avoid-column",
          browsers: ["E79", "FF92", "FFA92", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-09-07",
            baseline_high_date: "2024-03-07"
          },
          description: "Avoid a column break within the box."
        }, {
          name: "avoid-page",
          browsers: ["E79", "FF92", "FFA92", "S10", "SM10", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-09-07",
            baseline_high_date: "2024-03-07"
          },
          description: "Avoid a page break within the box."
        }],
        syntax: "auto | avoid | avoid-page | avoid-column | avoid-region",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2019-01-29",
          baseline_high_date: "2021-07-29"
        },
        description: "Describes the page/column/region break behavior inside the principal box.",
        restrictions: ["enum"]
      }, {
        name: "caption-side",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O4"],
        values: [{
          name: "bottom",
          browsers: ["E79", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Positions the caption box below the table box."
        }, {
          name: "top",
          browsers: ["E79", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Positions the caption box above the table box."
        }],
        syntax: "top | bottom",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the position of the caption box with respect to the table box.",
        restrictions: ["enum"]
      }, {
        name: "caret-color",
        browsers: ["E79", "FF53", "FFA53", "S11.1", "SM11.3", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF53", "FFA53", "S11.1", "SM11.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The user agent selects an appropriate color for the caret. This is generally currentcolor, but the user agent may choose a different color to ensure good visibility and contrast with the surrounding content, taking into account the value of currentcolor, the background, shadows, and other factors."
        }],
        syntax: "auto | <color>",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Controls the color of the text insertion indicator.",
        restrictions: ["color", "enum"]
      }