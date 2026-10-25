{
        name: "background-blend-mode",
        browsers: ["E79", "FF30", "FFA30", "S8", "SM8", "C35", "CA35", "O22"],
        values: [{
          name: "normal",
          description: "Default attribute which specifies no blending"
        }, {
          name: "multiply",
          description: "The source color is multiplied by the destination color and replaces the destination."
        }, {
          name: "screen",
          description: "Multiplies the complements of the backdrop and source color values, then complements the result."
        }, {
          name: "overlay",
          description: "Multiplies or screens the colors, depending on the backdrop color value."
        }, {
          name: "darken",
          description: "Selects the darker of the backdrop and source colors."
        }, {
          name: "lighten",
          description: "Selects the lighter of the backdrop and source colors."
        }, {
          name: "color-dodge",
          description: "Brightens the backdrop color to reflect the source color."
        }, {
          name: "color-burn",
          description: "Darkens the backdrop color to reflect the source color."
        }, {
          name: "hard-light",
          description: "Multiplies or screens the colors, depending on the source color value."
        }, {
          name: "soft-light",
          description: "Darkens or lightens the colors, depending on the source color value."
        }, {
          name: "difference",
          description: "Subtracts the darker of the two constituent colors from the lighter color.."
        }, {
          name: "exclusion",
          description: "Produces an effect similar to that of the Difference mode but lower in contrast."
        }, {
          name: "hue",
          browsers: ["E79", "FF30", "FFA30", "S8", "SM8", "C35", "CA35", "O22"],
          description: "Creates a color with the hue of the source color and the saturation and luminosity of the backdrop color."
        }, {
          name: "saturation",
          browsers: ["E79", "FF30", "FFA30", "S8", "SM8", "C35", "CA35", "O22"],
          description: "Creates a color with the saturation of the source color and the hue and luminosity of the backdrop color."
        }, {
          name: "color",
          browsers: ["E79", "FF30", "FFA30", "S8", "SM8", "C35", "CA35", "O22"],
          description: "Creates a color with the hue and saturation of the source color and the luminosity of the backdrop color."
        }, {
          name: "luminosity",
          browsers: ["E79", "FF30", "FFA30", "S8", "SM8", "C35", "CA35", "O22"],
          description: "Creates a color with the luminosity of the source color and the hue and saturation of the backdrop color."
        }],
        syntax: "<blend-mode>#",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Defines the blending mode of each background layer.",
        restrictions: ["enum"]
      }, {
        name: "background-clip",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM5", "C1", "CA18", "IE9", "O10.5"],
        syntax: "<bg-clip>#",
        relevance: 70,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Determines the background painting area.",
        restrictions: ["box"]
      }, {
        name: "background-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<color>",
        relevance: 94,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the background color of an element.",
        restrictions: ["color"]
      }, {
        name: "background-image",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Counts as an image layer but draws nothing."
        }],
        syntax: "<bg-image>#",
        relevance: 88,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the background image(s) of an element.",
        restrictions: ["image", "enum"]
      }, {
        name: "background-origin",
        browsers: ["E12", "FF4", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10.5"],
        syntax: "<visual-box>#",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "For elements rendered as a single box, specifies the background positioning area. For elements rendered as multiple boxes (e.g., inline boxes on several lines, boxes on several pages) specifies which boxes 'box-decoration-break' operates on to determine the background positioning area(s).",
        restrictions: ["box"]
      }, {
        name: "background-position",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<bg-position>#",
        relevance: 87,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the initial position of the background image(s) (after any resizing) within their corresponding background positioning area.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "background-position-x",
        browsers: ["E12", "FF49", "FFA49", "S1", "SM1", "C1", "CA18", "IE6", "O15"],
        values: [{
          name: "center",
          description: "Equivalent to '50%' ('left 50%') for the horizontal position if the horizontal position is not otherwise specified, or '50%' ('top 50%') for the vertical position if it is."
        }, {
          name: "left",
          description: "Equivalent to '0%' for the horizontal position if one or two values are given, otherwise specifies the left edge as the origin for the next offset."
        }, {
          name: "right",
          description: "Equivalent to '100%' for the horizontal position if one or two values are given, otherwise specifies the right edge as the origin for the next offset."
        }],
        syntax: "[ center | [ [ left | right | x-start | x-end ]? <length-percentage>? ]! ]#",
        relevance: 57,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-09-20",
          baseline_high_date: "2019-03-20"
        },
        description: "If background images have been specified, this property specifies their initial position (after any resizing) within their corresponding background positioning area.",
        restrictions: ["length", "percentage"]
      }, {
        name: "background-position-y",
        browsers: ["E12", "FF49", "FFA49", "S1", "SM1", "C1", "CA18", "IE6", "O15"],
        values: [{
          name: "bottom",
          description: "Equivalent to '100%' for the vertical position if one or two values are given, otherwise specifies the bottom edge as the origin for the next offset."
        }, {
          name: "center",
          description: "Equivalent to '50%' ('left 50%') for the horizontal position if the horizontal position is not otherwise specified, or '50%' ('top 50%') for the vertical position if it is."
        }, {
          name: "top",
          description: "Equivalent to '0%' for the vertical position if one or two values are given, otherwise specifies the top edge as the origin for the next offset."
        }],
        syntax: "[ center | [ [ top | bottom | y-start | y-end ]? <length-percentage>? ]! ]#",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-09-20",
          baseline_high_date: "2019-03-20"
        },
        description: "If background images have been specified, this property specifies their initial position (after any resizing) within their corresponding background positioning area.",
        restrictions: ["length", "percentage"]
      }, {
        name: "background-repeat",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [],
        syntax: "<repeat-style>#",
        relevance: 86,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how background images are tiled after they have been sized and positioned.",
        restrictions: ["repeat"]
      }, {
        name: "background-size",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C3", "CA18", "IE9", "O10"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF3.6", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Resolved by using the image's intrinsic ratio and the size of the other dimension, or failing that, using the image's intrinsic size, or failing that, treating it as 100%."
        }, {
          name: "contain",
          browsers: ["E12", "FF3.6", "FFA4", "S5", "SM4.2", "C3", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the largest size such that both its width and its height can fit inside the background positioning area."
        }, {
          name: "cover",
          browsers: ["E12", "FF3.6", "FFA4", "S5", "SM4.2", "C3", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the smallest size such that both its width and its height can completely cover the background positioning area."
        }],
        syntax: "<bg-size>#",
        relevance: 86,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the size of the background images.",
        restrictions: ["length", "percentage"]
      }, {
        name: "behavior",
        browsers: ["IE6"],
        relevance: 50,
        description: "IE only. Used to extend behaviors of the browser.",
        restrictions: ["url"]
      }, {
        name: "block-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S5.1", "SM5", "C8", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Depends on the values of other properties."
        }],
        syntax: "<'width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Size of an element in the direction opposite that of the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width> || <line-style> || <color>",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting border width, style, and color.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-block-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'> || <'border-top-style'> || <color>",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-bottom'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-block-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'> || <'border-top-style'> || <color>",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-top'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-block-end-color",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-color'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-bottom-color'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["color"]
      }, {
        name: "border-block-start-color",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-color'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-top-color'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["color"]
      }, {
        name: "border-block-end-style",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-style'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-bottom-style'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["line-style"]
      }, {
        name: "border-block-start-style",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-style'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-top-style'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["line-style"]
      }, {
        name: "border-block-end-width",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-bottom-width'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-block-start-width",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'border-top-width'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'border-top-width'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-bottom",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width> || <line-style> || <color>",
        relevance: 87,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting border width, style and color.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "border-bottom-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<'border-top-color'>",
        relevance: 70,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the color of the bottom border.",
        restrictions: ["color"]
      }, {
        name: "border-bottom-left-radius",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C4", "CA18", "IE9", "O10.5"],
        syntax: "<length-percentage [0,\u221E]>{1,2}",
        relevance: 75,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the radii of the bottom left outer border edge.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border-bottom-right-radius",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM4.2", "C4", "CA18", "IE9", "O10.5"],
        syntax: "<length-percentage [0,\u221E]>{1,2}",
        relevance: 75,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the radii of the bottom right outer border edge.",
        restrictions: ["length", "percentage"]
      }, {
        name: "border-bottom-style",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O9.2"],
        syntax: "<line-style>",
        relevance: 59,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the style of the bottom border.",
        restrictions: ["line-style"]
      }, {
        name: "border-bottom-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<line-width>",
        relevance: 67,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the thickness of the bottom border.",
        restrictions: ["length", "line-width"]
      }, {
        name: "border-collapse",
        browsers: ["E12", "FF1", "FFA4", "S1.1", "SM1", "C1", "CA18", "IE5", "O4"],
        values: [{
          name: "collapse",
          browsers: ["E79", "FF1", "FFA4", "S1.1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Selects the collapsing borders model."
        }, {
          name: "separate",
          browsers: ["E79", "FF1", "FFA4", "S1.1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Selects the separated borders border model."
        }],
        syntax: "separate | collapse",
        relevance: 73,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Selects a table's border model.",
        restrictions: ["enum"]
      }, {
        name: "border-color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [],
        syntax: "<color>{1,4}",
        relevance: 88,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The color of the border around all four edges of an element.",
        restrictions: ["color"]
      }, {
        name: "border-image",
        browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C16", "CA18", "IE11", "O11"],
        values: [{
          name: "auto",
          description: "If 'auto' is specified then the border image width is the intrinsic width or height (whichever is applicable) of the corresponding image slice. If the image does not have the required intrinsic dimension then the corresponding border-width is used instead."
        }, {
          name: "fill",
          browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C16", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Causes the middle part of the border-image to be preserved."
        }, {
          name: "none",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C16", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Use the border styles."
        }, {
          name: "repeat",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C16", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The image is tiled (repeated) to fill the area."
        }, {
          name: "round",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C16", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the image is rescaled so that it does."
        }, {
          name: "space",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C16", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the extra space is distributed around the tiles."
        }, {
          name: "stretch",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C16", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The image is stretched to fill the area."
        }, {
          name: "url()"
        }],
        syntax: "<'border-image-source'> || <'border-image-slice'> [ / <'border-image-width'> | / <'border-image-width'>? / <'border-image-outset'> ]? || <'border-image-repeat'>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting 'border-image-source', 'border-image-slice', 'border-image-width', 'border-image-outset' and 'border-image-repeat'. Omitted values are set to their initial values.",
        restrictions: ["length", "percentage", "number", "url", "enum"]
      }, {
        name: "border-image-outset",
        browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C15", "CA18", "IE11", "O15"],
        syntax: "[ <length [0,\u221E]> | <number [0,\u221E]> ]{1,4}",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-outset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The values specify the amount by which the border image area extends beyond the border box on the top, right, bottom, and left sides respectively. If the fourth value is absent, it is the same as the second. If the third one is also absent, it is the same as the first. If the second one is also absent, it is the same as the first. Numbers represent multiples of the corresponding border-width.",
        restrictions: ["length", "number"]
      }, {
        name: "border-image-repeat",
        browsers: ["E12", "FF15", "FFA15", "S6", "SM9.3", "C15", "CA18", "IE11", "O15"],
        values: [{
          name: "repeat",
          browsers: ["E12", "FF15", "FFA15", "S6", "SM9.3", "C15", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-03-21",
            baseline_high_date: "2018-09-21"
          },
          description: "The image is tiled (repeated) to fill the area."
        }, {
          name: "round",
          browsers: ["E12", "FF15", "FFA15", "S9.1", "SM9.3", "C30", "CA30", "IE11", "O17"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-03-21",
            baseline_high_date: "2018-09-21"
          },
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the image is rescaled so that it does."
        }, {
          name: "space",
          browsers: ["E12", "FF50", "FFA50", "S9.1", "SM9.3", "C56", "CA56", "IE11", "O43"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-02-01",
            baseline_high_date: "2019-08-01"
          },
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the extra space is distributed around the tiles."
        }, {
          name: "stretch",
          browsers: ["E12", "FF15", "FFA15", "S6", "SM9.3", "C15", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-03-21",
            baseline_high_date: "2018-09-21"
          },
          description: "The image is stretched to fill the area."
        }],
        syntax: "[ stretch | repeat | round | space ]{1,2}",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-03-21",
          baseline_high_date: "2018-09-21"
        },
        description: "Specifies how the images for the sides and the middle part of the border image are scaled and tiled. If the second keyword is absent, it is assumed to be the same as the first.",
        restrictions: ["enum"]
      }, {
        name: "border-image-slice",
        browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C15", "CA18", "IE11", "O15"],
        values: [{
          name: "fill",
          description: "Causes the middle part of the border-image to be preserved."
        }],
        syntax: "[ <number [0,\u221E]> | <percentage [0,\u221E]> ]{1,4} && fill?",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-slice"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies inward offsets from the top, right, bottom, and left edges of the image, dividing it into nine regions: four corners, four edges and a middle.",
        restrictions: ["number", "percentage"]
      }, {
        name: "border-image-source",
        browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C15", "CA18", "IE11", "O15"],
        values: [{
          name: "none",
          browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C15", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Use the border styles."
        }],
        syntax: "none | <image>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-source"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies an image to use instead of the border styles given by the 'border-style' properties and as an additional background layer for the element. If the value is 'none' or if the image cannot be displayed, the border styles will be used.",
        restrictions: ["image"]
      }, {
        name: "border-image-width",
        browsers: ["E12", "FF13", "FFA14", "S6", "SM6", "C16", "CA18", "IE11", "O15"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF15", "FFA15", "S6", "SM6", "C16", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The border image width is the intrinsic width or height (whichever is applicable) of the corresponding image slice. If the image does not have the required intrinsic dimension then the corresponding border-width is used instead."
        }],
        syntax: "[ <length-percentage [0,\u221E]> | <number [0,\u221E]> | auto ]{1,4}",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The four values of 'border-image-width' specify offsets that are used to divide the border image area into nine parts. They represent inward distances from the top, right, bottom, and left sides of the area, respectively.",
        restrictions: ["length", "percentage", "number"]
      }