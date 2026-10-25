{
        name: "list-style-position",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "inside",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The marker box is outside the principal block box, as described in the section on the ::marker pseudo-element below."
        }, {
          name: "outside",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The ::marker pseudo-element is an inline element placed immediately before all ::before pseudo-elements in the principal block box, after which the element's content flows."
        }],
        syntax: "inside | outside",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the position of the '::marker' pseudo-element's box in the list item.",
        restrictions: ["enum"]
      }, {
        name: "list-style-type",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "armenian",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Traditional uppercase Armenian numbering."
        }, {
          name: "circle",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "A hollow circle."
        }, {
          name: "decimal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Western decimal numbers."
        }, {
          name: "decimal-leading-zero",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O8"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Decimal numbers padded by initial zeros."
        }, {
          name: "disc",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "A filled circle."
        }, {
          name: "georgian",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Traditional Georgian numbering."
        }, {
          name: "lower-alpha",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lowercase ASCII letters."
        }, {
          name: "lower-greek",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lowercase classical Greek."
        }, {
          name: "lower-latin",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lowercase ASCII letters."
        }, {
          name: "lower-roman",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lowercase ASCII Roman numerals."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No marker"
        }, {
          name: "square",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "A filled square."
        }, {
          name: "symbols()",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
          description: "Allows a counter style to be defined inline."
        }, {
          name: "upper-alpha",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Uppercase ASCII letters."
        }, {
          name: "upper-latin",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Uppercase ASCII letters."
        }, {
          name: "upper-roman",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Uppercase ASCII Roman numerals."
        }],
        syntax: "<counter-style> | <string> | none",
        relevance: 73,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Used to construct the default contents of a list item's marker",
        restrictions: ["enum", "string"]
      }, {
        name: "margin",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        syntax: "<'margin-top'>{1,4}",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the margin area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. Negative values for margin properties are allowed, but there may be implementation-specific limits.",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-block-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        syntax: "<'margin-top'>",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'margin-bottom'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-block-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        syntax: "<'margin-top'>",
        relevance: 58,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'margin-top'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-bottom",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        syntax: "<length-percentage> | auto | <anchor-size()>",
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the margin area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. Negative values for margin properties are allowed, but there may be implementation-specific limits..",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-inline-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        syntax: "<'margin-top'>",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'margin-right'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-inline-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        syntax: "<'margin-top'>",
        relevance: 62,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'margin-left'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-left",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        syntax: "<length-percentage> | auto | <anchor-size()>",
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the margin area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. Negative values for margin properties are allowed, but there may be implementation-specific limits..",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-right",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        syntax: "<length-percentage> | auto | <anchor-size()>",
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the margin area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. Negative values for margin properties are allowed, but there may be implementation-specific limits..",
        restrictions: ["length", "percentage"]
      }, {
        name: "margin-top",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        syntax: "<length-percentage> | auto | <anchor-size()>",
        relevance: 94,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the margin area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. Negative values for margin properties are allowed, but there may be implementation-specific limits..",
        restrictions: ["length", "percentage"]
      }, {
        name: "marker",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "none",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that no marker symbol will be drawn at the given vertex or vertices."
        }, {
          name: "url()",
          description: "Indicates that the <marker> element referenced will be used."
        }],
        syntax: "none | <url>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the marker symbol that shall be used for all points on the sets the value for all vertices on the given 'path' element or basic shape.",
        restrictions: ["url"]
      }, {
        name: "marker-end",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "none",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that no marker symbol will be drawn at the given vertex or vertices."
        }, {
          name: "url()",
          description: "Indicates that the <marker> element referenced will be used."
        }],
        syntax: "none | <url>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the marker that will be drawn at the last vertices of the given markable element.",
        restrictions: ["url"]
      }, {
        name: "marker-mid",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "none",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that no marker symbol will be drawn at the given vertex or vertices."
        }, {
          name: "url()",
          description: "Indicates that the <marker> element referenced will be used."
        }],
        syntax: "none | <url>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-mid"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the marker that will be drawn at all vertices except the first and last.",
        restrictions: ["url"]
      }, {
        name: "marker-start",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "none",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that no marker symbol will be drawn at the given vertex or vertices."
        }, {
          name: "url()",
          description: "Indicates that the <marker> element referenced will be used."
        }],
        syntax: "none | <url>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the marker that will be drawn at the first vertices of the given markable element.",
        restrictions: ["url"]
      }, {
        name: "mask-image",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O15"],
        values: [{
          name: "none",
          description: "Counts as a transparent black image layer."
        }, {
          name: "url()",
          description: "Reference to a <mask element or to a CSS image."
        }],
        syntax: "<mask-reference>#",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Sets the mask layer image of an element.",
        restrictions: ["url", "image", "enum"]
      }, {
        name: "mask-mode",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        values: [{
          name: "alpha",
          browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-12-07"
          },
          description: "Alpha values of the mask layer image should be used as the mask values."
        }, {
          name: "auto",
          description: "Use alpha values if 'mask-image' is an image, luminance if a <mask> element or a CSS image."
        }, {
          name: "luminance",
          browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-12-07"
          },
          description: "Luminance values of the mask layer image should be used as the mask values."
        }],
        syntax: "<masking-mode>#",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-mode"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Indicates whether the mask layer image is treated as luminance mask or alpha mask.",
        restrictions: ["url", "image", "enum"]
      }, {
        name: "mask-origin",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        syntax: "<coord-box>#",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Specifies the mask positioning area.",
        restrictions: ["geometry-box", "enum"]
      }, {
        name: "mask-position",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        syntax: "<position>#",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-position"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Specifies how mask layer images are positioned.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "mask-repeat",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        syntax: "<repeat-style>#",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-repeat"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Specifies how mask layer images are tiled after they have been sized and positioned.",
        restrictions: ["repeat"]
      }, {
        name: "mask-size",
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        values: [{
          name: "auto",
          description: "Resolved by using the image's intrinsic ratio and the size of the other dimension, or failing that, using the image's intrinsic size, or failing that, treating it as 100%."
        }, {
          name: "contain",
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the largest size such that both its width and its height can fit inside the background positioning area."
        }, {
          name: "cover",
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the smallest size such that both its width and its height can completely cover the background positioning area."
        }],
        syntax: "<bg-size>#",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-size"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "Specifies the size of the mask layer images.",
        restrictions: ["length", "percentage", "enum"]
      }, {
        name: "mask-type",
        browsers: ["E79", "FF35", "FFA35", "S7", "SM7", "C24", "CA25", "O15"],
        values: [{
          name: "alpha",
          browsers: ["E79", "FF35", "FFA35", "S7", "SM7", "C24", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the alpha values of the mask should be used."
        }, {
          name: "luminance",
          browsers: ["E79", "FF35", "FFA35", "S7", "SM7", "C24", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the luminance values of the mask should be used."
        }],
        syntax: "luminance | alpha",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Defines whether the content of the <mask> element is treated as as luminance mask or alpha mask.",
        restrictions: ["enum"]
      }, {
        name: "max-block-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "No limit on the width of the box."
        }],
        syntax: "<'max-width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-block-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Maximum size of an element in the direction opposite that of the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "max-height",
        browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C1", "CA18", "IE7", "O7"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C18", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No limit on the height of the box."
        }, {
          name: "fit-content",
          browsers: ["E79", "FF94", "FFA94", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-11-02",
            baseline_high_date: "2024-05-02"
          },
          description: "Use the fit-content inline size or fit-content block size, as appropriate to the writing mode."
        }, {
          name: "max-content",
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the max-content inline size or max-content block size, as appropriate to the writing mode."
        }, {
          name: "min-content",
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the min-content inline size or min-content block size, as appropriate to the writing mode."
        }],
        syntax: "none | <length-percentage [0,\u221E]> | min-content | max-content | fit-content | fit-content(<length-percentage [0,\u221E]>) | <calc-size()> | <anchor-size()>",
        relevance: 86,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Allows authors to constrain content height to a certain range.",
        restrictions: ["length", "percentage"]
      }, {
        name: "max-inline-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "No limit on the height of the box."
        }],
        syntax: "<'max-width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Maximum size of an element in the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "max-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE7", "O4"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No limit on the width of the box."
        }, {
          name: "fit-content",
          browsers: ["E79", "FF94", "FFA94", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-11-02",
            baseline_high_date: "2024-05-02"
          },
          description: "Use the fit-content inline size or fit-content block size, as appropriate to the writing mode."
        }, {
          name: "max-content",
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the max-content inline size or max-content block size, as appropriate to the writing mode."
        }, {
          name: "min-content",
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the min-content inline size or min-content block size, as appropriate to the writing mode."
        }],
        syntax: "none | <length-percentage [0,\u221E]> | min-content | max-content | fit-content | fit-content(<length-percentage [0,\u221E]>) | <calc-size()> | <anchor-size()>",
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Allows authors to constrain content width to a certain range.",
        restrictions: ["length", "percentage"]
      }, {
        name: "min-block-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        syntax: "<'min-width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-block-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Minimal size of an element in the direction opposite that of the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }