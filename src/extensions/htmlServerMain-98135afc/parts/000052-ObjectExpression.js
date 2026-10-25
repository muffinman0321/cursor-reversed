{
        name: "overflow-wrap",
        browsers: ["E18", "FF49", "FFA49", "S7", "SM7", "C23", "CA25", "IE5.5", "O12.1"],
        values: [{
          name: "break-word",
          browsers: ["E12", "FF3.5", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O10.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "An otherwise unbreakable sequence of characters may be broken at an arbitrary point if there are no otherwise-acceptable break points in the line."
        }, {
          name: "normal",
          browsers: ["E12", "FF3.5", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lines may break only at allowed break points."
        }, {
          name: "anywhere",
          browsers: ["E80", "FF65", "FFA65", "S15.4", "SM15.4", "C80", "CA80", "O67"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "There is a soft wrap opportunity around every typographic character unit, including around any punctuation character or preserved white spaces, or in the middle of words, disregarding any prohibition against line breaks, even those introduced by characters with the GL, WJ, or ZWJ line breaking classes or mandated by the word-break property."
        }],
        syntax: "normal | break-word | anywhere",
        relevance: 69,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2018-10-02",
          baseline_high_date: "2021-04-02"
        },
        description: "Specifies whether the UA may break within a word to prevent overflow when an otherwise-unbreakable string is too long to fit within the line box.",
        restrictions: ["enum"]
      }, {
        name: "overflow-x",
        browsers: ["E12", "FF3.5", "FFA4", "S3", "SM1", "C1", "CA18", "IE5", "O9.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The behavior of the 'auto' value is UA-dependent, but should cause a scrolling mechanism to be provided for overflowing boxes."
        }, {
          name: "hidden",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and no scrolling mechanism should be provided to view the content outside the clipping region."
        }, {
          name: "scroll",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and if the user agent uses a scrolling mechanism that is visible on the screen (such as a scroll bar or a panner), that mechanism should be displayed for a box whether or not any of its content is clipped."
        }, {
          name: "visible",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is not clipped, i.e., it may be rendered outside the content box."
        }],
        syntax: "visible | hidden | clip | scroll | auto",
        relevance: 82,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the handling of overflow in the horizontal direction.",
        restrictions: ["enum"]
      }, {
        name: "overflow-y",
        browsers: ["E12", "FF3.5", "FFA4", "S3", "SM1", "C1", "CA18", "IE5", "O9.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The behavior of the 'auto' value is UA-dependent, but should cause a scrolling mechanism to be provided for overflowing boxes."
        }, {
          name: "hidden",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and no scrolling mechanism should be provided to view the content outside the clipping region."
        }, {
          name: "scroll",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and if the user agent uses a scrolling mechanism that is visible on the screen (such as a scroll bar or a panner), that mechanism should be displayed for a box whether or not any of its content is clipped."
        }, {
          name: "visible",
          browsers: ["E12", "FF3.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is not clipped, i.e., it may be rendered outside the content box."
        }],
        syntax: "visible | hidden | clip | scroll | auto",
        relevance: 83,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-y"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the handling of overflow in the vertical direction.",
        restrictions: ["enum"]
      }, {
        name: "pad",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<integer [0,\u221E]> && <symbol>",
        relevance: 50,
        description: '@counter-style descriptor. Specifies a "fixed-width" counter style, where representations shorter than the pad value are padded with a particular <symbol>',
        restrictions: ["integer", "image", "string", "identifier"]
      }, {
        name: "padding",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [],
        syntax: "<'padding-top'>{1,4}",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the padding area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. The value may not be negative.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-bottom",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<length-percentage [0,\u221E]>",
        relevance: 89,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the padding area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. The value may not be negative.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-block-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'padding-top'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'padding-bottom'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-block-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'padding-top'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'padding-top'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-inline-end",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'padding-top'>",
        relevance: 59,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'padding-right'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-inline-start",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C69", "CA69", "O56"],
        syntax: "<'padding-top'>",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Logical 'padding-left'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-left",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<length-percentage [0,\u221E]>",
        relevance: 89,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the padding area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. The value may not be negative.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-right",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<length-percentage [0,\u221E]>",
        relevance: 89,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the padding area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. The value may not be negative.",
        restrictions: ["length", "percentage"]
      }, {
        name: "padding-top",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        syntax: "<length-percentage [0,\u221E]>",
        relevance: 89,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property to set values for the thickness of the padding area. If left is omitted, it is the same as right. If bottom is omitted it is the same as top, if right is omitted it is the same as top. The value may not be negative.",
        restrictions: ["length", "percentage"]
      }, {
        name: "page-break-after",
        browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "always",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Always force a page break after the generated box."
        }, {
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Neither force nor forbid a page break after generated box."
        }, {
          name: "avoid",
          browsers: ["E12", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Avoid a page break after the generated box."
        }, {
          name: "left",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Force one or two page breaks after the generated box so that the next page is formatted as a left page."
        }, {
          name: "right",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Force one or two page breaks after the generated box so that the next page is formatted as a right page."
        }],
        status: "obsolete",
        syntax: "auto | always | avoid | left | right | recto | verso",
        relevance: 1,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-after"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines rules for page breaks after an element.",
        restrictions: ["enum"]
      }, {
        name: "page-break-before",
        browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "always",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Always force a page break before the generated box."
        }, {
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Neither force nor forbid a page break before the generated box."
        }, {
          name: "avoid",
          browsers: ["E12", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Avoid a page break before the generated box."
        }, {
          name: "left",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Force one or two page breaks before the generated box so that the next page is formatted as a left page."
        }, {
          name: "right",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Force one or two page breaks before the generated box so that the next page is formatted as a right page."
        }],
        status: "obsolete",
        syntax: "auto | always | avoid | left | right | recto | verso",
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-before"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines rules for page breaks before an element.",
        restrictions: ["enum"]
      }, {
        name: "page-break-inside",
        browsers: ["E12", "FF19", "FFA19", "S1.3", "SM1", "C1", "CA18", "IE8", "O7"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF19", "FFA19", "S1.3", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Neither force nor forbid a page break inside the generated box."
        }, {
          name: "avoid",
          browsers: ["E12", "FF19", "FFA19", "S1.3", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "false"
          },
          description: "Avoid a page break inside the generated box."
        }],
        status: "obsolete",
        syntax: "auto | avoid",
        relevance: 2,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-inside"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines rules for page breaks inside an element.",
        restrictions: ["enum"]
      }, {
        name: "paint-order",
        browsers: ["E123", "FF60", "FFA60", "S11", "SM11", "C123", "CA123", "O109"],
        values: [{
          name: "fill",
          browsers: ["E79", "FF60", "FFA60", "S8", "SM8", "C35", "CA35", "O22"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "markers",
          browsers: ["E79", "FF60", "FFA60", "S8", "SM8", "C35", "CA35", "O22"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "normal",
          browsers: ["E79", "FF60", "FFA60", "S8", "SM8", "C35", "CA35", "O22"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The element is painted with the standard order of painting operations: the 'fill' is painted first, then its 'stroke' and finally its markers."
        }, {
          name: "stroke",
          browsers: ["E79", "FF60", "FFA60", "S8", "SM8", "C35", "CA35", "O22"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        syntax: "normal | [ fill || stroke || markers ]",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-03-22"
        },
        description: "Controls the order that the three paint operations that shapes and text are rendered with: their fill, their stroke and any markers they might have.",
        restrictions: ["enum"]
      }, {
        name: "perspective",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C36", "CA36", "IE10", "O23"],
        values: [{
          name: "none",
          browsers: ["E12", "FF10", "FFA10", "S4", "SM3.2", "C12", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No perspective transform is applied."
        }],
        syntax: "none | <length>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Applies the same transform as the perspective(<number>) transform function, except that it applies only to the positioned or transformed children of the element, not to the transform on the element itself.",
        restrictions: ["length", "enum"]
      }, {
        name: "perspective-origin",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C36", "CA36", "IE10", "O23"],
        syntax: "<position>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective-origin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Establishes the origin for the perspective property. It effectively sets the X and Y position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "pointer-events",
        browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "IE11", "O9"],
        values: [{
          name: "all",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The given element can be the target element for pointer events whenever the pointer is over either the interior or the perimeter of the element."
        }, {
          name: "fill",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The given element can be the target element for pointer events whenever the pointer is over the interior of the element."
        }, {
          name: "none",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The given element does not receive pointer events."
        }, {
          name: "painted",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: 'The given element can be the target element for pointer events when the pointer is over a "painted" area. '
        }, {
          name: "stroke",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The given element can be the target element for pointer events whenever the pointer is over the perimeter of the element."
        }, {
          name: "visible",
          browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The given element can be the target element for pointer events when the 'visibility' property is set to visible and the pointer is over either the interior or the perimeter of the element."
        }, {
          name: "visibleFill",
          browsers: ["E12", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-11-15",
            baseline_high_date: "2019-05-15"
          },
          description: "The given element can be the target element for pointer events when the 'visibility' property is set to visible and when the pointer is over the interior of the element."
        }, {
          name: "visiblePainted",
          browsers: ["E12", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-11-15",
            baseline_high_date: "2019-05-15"
          },
          description: "The given element can be the target element for pointer events when the 'visibility' property is set to visible and when the pointer is over a 'painted' area."
        }, {
          name: "visibleStroke",
          browsers: ["E12", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-11-15",
            baseline_high_date: "2019-05-15"
          },
          description: "The given element can be the target element for pointer events when the 'visibility' property is set to visible and when the pointer is over the perimeter of the element."
        }],
        syntax: "auto | none | visiblePainted | visibleFill | visibleStroke | visible | painted | fill | stroke | all | inherit",
        relevance: 84,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies under what circumstances a given element can be the target element for a pointer event.",
        restrictions: ["enum"]
      }, {
        name: "position",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
        values: [{
          name: "absolute",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The box's position (and possibly size) is specified with the 'top', 'right', 'bottom', and 'left' properties. These properties specify offsets with respect to the box's 'containing block'."
        }, {
          name: "fixed",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE7", "O4"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The box's position is calculated according to the 'absolute' model, but in addition, the box is fixed with respect to some reference. As with the 'absolute' model, the box's margins do not collapse with any other margins."
        }, {
          name: "-ms-page",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
          description: "The box's position is calculated according to the 'absolute' model."
        }, {
          name: "relative",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The box's position is calculated according to the normal flow (this is called the position in normal flow). Then the box is offset relative to its normal position."
        }, {
          name: "static",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The box is a normal box, laid out according to the normal flow. The 'top', 'right', 'bottom', and 'left' properties do not apply."
        }, {
          name: "sticky",
          browsers: ["E16", "FF32", "FFA32", "S13", "SM13", "C56", "CA56", "O43"],
          baseline: {
            status: "high",
            baseline_low_date: "2019-09-19",
            baseline_high_date: "2022-03-19"
          },
          description: "The box's position is calculated according to the normal flow. Then the box is offset relative to its flow root and containing block and in all cases, including table elements, does not affect the position of any following boxes."
        }, {
          name: "-webkit-sticky",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
          description: "The box's position is calculated according to the normal flow. Then the box is offset relative to its flow root and containing block and in all cases, including table elements, does not affect the position of any following boxes."
        }],
        syntax: "static | relative | absolute | sticky | fixed",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The position CSS property sets how an element is positioned in a document. The top, right, bottom, and left properties determine the final location of positioned elements.",
        restrictions: ["enum"]
      }, {
        name: "prefix",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<symbol>",
        relevance: 50,
        description: "@counter-style descriptor. Specifies a <symbol> that is prepended to the marker representation.",
        restrictions: ["image", "string", "identifier"]
      }, {
        name: "quotes",
        browsers: ["E12", "FF1.5", "FFA4", "S9", "SM9", "C11", "CA18", "IE8", "O4"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1.5", "FFA4", "S9", "SM9", "C11", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-09-30",
            baseline_high_date: "2018-03-30"
          },
          description: "The 'open-quote' and 'close-quote' values of the 'content' property produce no quotations marks, as if they were 'no-open-quote' and 'no-close-quote' respectively."
        }],
        syntax: "none | auto | [ <string> <string> ]+",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies quotation marks for any number of embedded quotations.",
        restrictions: ["string"]
      }, {
        name: "range",
        browsers: ["FF33"],
        values: [{
          name: "auto",
          description: "The range depends on the counter system."
        }, {
          name: "infinite",
          description: "If used as the first value in a range, it represents negative infinity; if used as the second value, it represents positive infinity."
        }],
        atRule: "@counter-style",
        syntax: "[ [ <integer> | infinite ]{2} ]# | auto",
        relevance: 50,
        description: "@counter-style descriptor. Defines the ranges over which the counter style is defined.",
        restrictions: ["integer", "enum"]
      }, {
        name: "resize",
        browsers: ["E79", "FF4", "S3", "C1", "CA18", "O12.1"],
        values: [{
          name: "both",
          browsers: ["E79", "FF4", "FFA4", "S3", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          },
          description: "The UA presents a bidirectional resizing mechanism to allow the user to adjust both the height and the width of the element."
        }, {
          name: "horizontal",
          browsers: ["E79", "FF4", "FFA4", "S3", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          },
          description: "The UA presents a unidirectional horizontal resizing mechanism to allow the user to adjust only the width of the element."
        }, {
          name: "none",
          browsers: ["E79", "FF4", "FFA4", "S3", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          },
          description: "The UA does not present a resizing mechanism on the element, and the user is given no direct manipulation mechanism to resize the element."
        }, {
          name: "vertical",
          browsers: ["E79", "FF4", "FFA4", "S3", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          },
          description: "The UA presents a unidirectional vertical resizing mechanism to allow the user to adjust only the height of the element."
        }],
        syntax: "none | both | horizontal | vertical | block | inline",
        relevance: 66,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies whether or not an element is resizable by the user, and if so, along which axis/axes.",
        restrictions: ["enum"]
      }, {
        name: "right",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O5"],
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
        relevance: 91,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how far an absolutely positioned box's right margin edge is offset to the left of the right edge of the box's 'containing block'.",
        restrictions: ["length", "percentage"]
      }