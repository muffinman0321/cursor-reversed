{
        name: "clear",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "both",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The clearance of the generated box is set to the amount necessary to place the top border edge below the bottom outer edge of any right-floating and left-floating boxes that resulted from elements earlier in the source document."
        }, {
          name: "left",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The clearance of the generated box is set to the amount necessary to place the top border edge below the bottom outer edge of any left-floating boxes that resulted from elements earlier in the source document."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No constraint on the box's position with respect to floats."
        }, {
          name: "right",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The clearance of the generated box is set to the amount necessary to place the top border edge below the bottom outer edge of any right-floating boxes that resulted from elements earlier in the source document."
        }],
        syntax: "none | left | right | both | inline-start | inline-end",
        relevance: 81,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clear"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Indicates which sides of an element's box(es) may not be adjacent to an earlier floating box. The 'clear' property does not consider floats inside the element itself or in other block formatting contexts.",
        restrictions: ["enum"]
      }, {
        name: "clip",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          },
          description: "The element does not clip."
        }, {
          name: "rect()",
          description: "Specifies offsets from the edges of the border box."
        }],
        status: "obsolete",
        syntax: "<shape> | auto",
        relevance: 25,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip"
        }],
        baseline: {
          status: "false"
        },
        description: "Deprecated. Use the 'clip-path' property when support allows. Defines the visible portion of an element's box.",
        restrictions: ["enum"]
      }, {
        name: "clip-path",
        browsers: ["E79", "FF3.5", "FFA4", "S9.1", "SM9.3", "C55", "CA55", "IE10", "O42"],
        values: [{
          name: "none",
          description: "No clipping path gets created."
        }, {
          name: "url()",
          description: "References a <clipPath> element to create a clipping path."
        }],
        syntax: "<clip-source> | [ <basic-shape> || <geometry-box> ] | none",
        relevance: 70,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies a clipping path where everything inside the path is visible and everything outside is clipped out.",
        restrictions: ["url", "shape", "geometry-box", "enum"]
      }, {
        name: "clip-rule",
        browsers: ["E79", "FF3.5", "FFA4", "S5", "SM4.2", "C15", "CA18", "O15"],
        values: [{
          name: "evenodd",
          browsers: ["E79", "FF3.5", "FFA4", "S5", "SM4.2", "C15", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Determines the 'insideness' of a point on the canvas by drawing a ray from that point to infinity in any direction and counting the number of path segments from the given shape that the ray crosses."
        }, {
          name: "nonzero",
          browsers: ["E79", "FF3.5", "FFA4", "S5", "SM4.2", "C15", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Determines the 'insideness' of a point on the canvas by drawing a ray from that point to infinity in any direction and then examining the places where a segment of the shape crosses the ray."
        }],
        syntax: "nonzero | evenodd",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-rule"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Indicates the algorithm which is to be used to determine what parts of the canvas are included inside the shape.",
        restrictions: ["enum"]
      }, {
        name: "color",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        syntax: "<color>",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the color of an element's text",
        restrictions: ["color"]
      }, {
        name: "color-interpolation-filters",
        browsers: ["E79", "FF3", "FFA4", "S3", "SM2", "C1", "CA18", "O15"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF3", "FFA4", "S3", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Color operations are not required to occur in a particular color space."
        }, {
          name: "linearRGB",
          browsers: ["E79", "FF22", "FFA22", "S9", "SM9", "C28", "CA28", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Color operations should occur in the linearized RGB color space."
        }, {
          name: "sRGB",
          browsers: ["E79", "FF22", "FFA22", "S9", "SM9", "C28", "CA28", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Color operations should occur in the sRGB color space."
        }],
        syntax: "auto | sRGB | linearRGB",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation-filters"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies the color space for imaging operations performed via filter effects.",
        restrictions: ["enum"]
      }, {
        name: "column-count",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1.5", "FFA4", "S3", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Determines the number of columns by the 'column-width' property and the element width."
        }],
        syntax: "<integer> | auto",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-count"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "Describes the optimal number of columns into which the content of the element will be flowed.",
        restrictions: ["integer", "enum"]
      }, {
        name: "column-fill",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF17", "FFA17", "S8", "SM8", "C50", "CA50", "IE11", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-04-13",
            baseline_high_date: "2018-10-13"
          },
          description: "Fills columns sequentially."
        }, {
          name: "balance",
          browsers: ["E12", "FF17", "FFA17", "S8", "SM8", "C50", "CA50", "IE11", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-04-13",
            baseline_high_date: "2018-10-13"
          },
          description: "Balance content equally between columns, if possible."
        }],
        syntax: "auto | balance",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-fill"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "In continuous media, this property will only be consulted if the length of columns has been constrained. Otherwise, columns will automatically be balanced.",
        restrictions: ["enum"]
      }, {
        name: "column-gap",
        browsers: ["E12", "FF1.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE10", "O11.1"],
        values: [{
          name: "normal",
          browsers: ["E12", "FF1.5", "FFA4", "S3", "SM2", "C1", "CA18", "IE10", "O11.1"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "User agent specific and typically equivalent to 1em."
        }],
        syntax: "normal | <length-percentage>",
        relevance: 67,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the gap between columns. If there is a column rule between columns, it will appear in the middle of the gap.",
        restrictions: ["length", "enum"]
      }, {
        name: "column-rule",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        syntax: "<'column-rule-width'> || <'column-rule-style'> || <'column-rule-color'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "Shorthand for setting 'column-rule-width', 'column-rule-style', and 'column-rule-color' at the same place in the style sheet. Omitted values are set to their initial values.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "column-rule-color",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        syntax: "<color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "Sets the color of the column rule",
        restrictions: ["color"]
      }, {
        name: "column-rule-style",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        syntax: "<'border-style'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "Sets the style of the rule between columns of an element.",
        restrictions: ["line-style"]
      }, {
        name: "column-rule-width",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        syntax: "<'border-width'>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "Sets the width of the rule between columns. Negative values are not allowed.",
        restrictions: ["length", "line-width"]
      }, {
        name: "columns",
        browsers: ["E12", "FF52", "FFA52", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF9", "FFA22", "S3", "SM3.2", "C50", "CA50", "O37"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-04-13",
            baseline_high_date: "2018-10-13"
          },
          description: "The width depends on the values of other properties."
        }],
        syntax: "[ <'column-width'> || <'column-count'> ] [ / <'column-height'> ]?",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/columns"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-07",
          baseline_high_date: "2019-09-07"
        },
        description: "A shorthand property which sets both 'column-width' and 'column-count'.",
        restrictions: ["length", "integer", "enum"]
      }, {
        name: "column-span",
        browsers: ["E12", "FF71", "FFA79", "S9", "SM9", "C50", "CA50", "IE10", "O37"],
        values: [{
          name: "all",
          browsers: ["E12", "FF71", "FFA79", "S5.1", "SM5", "C6", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "The element spans across all columns. Content in the normal flow that appears before the element is automatically balanced across all columns before the element appear."
        }, {
          name: "none",
          browsers: ["E12", "FF71", "FFA79", "S5.1", "SM5", "C6", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "The element does not span multiple columns."
        }],
        syntax: "none | all",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "Describes the page/column break behavior after the generated box.",
        restrictions: ["enum"]
      }, {
        name: "column-width",
        browsers: ["E12", "FF50", "FFA50", "S9", "SM9", "C50", "CA50", "IE10", "O11.1"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1.5", "FFA4", "S3", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The width depends on the values of other properties."
        }],
        syntax: "auto | <length [0,\u221E]>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-11-15",
          baseline_high_date: "2019-05-15"
        },
        description: "Describes the width of columns in multicol elements.",
        restrictions: ["length", "enum"]
      }, {
        name: "contain",
        browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
        values: [{
          name: "none",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Indicates that the property has no effect."
        }, {
          name: "strict",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Turns on all forms of containment for the element."
        }, {
          name: "content",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "All containment rules except size are applied to the element."
        }, {
          name: "size",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "For properties that can have effects on more than just an element and its descendants, those effects don't escape the containing element."
        }, {
          name: "layout",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Turns on layout containment for the element."
        }, {
          name: "style",
          browsers: ["E79", "FF103", "FFA103", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-07-26",
            baseline_high_date: "2025-01-26"
          },
          description: "Turns on style containment for the element."
        }, {
          name: "paint",
          browsers: ["E79", "FF69", "FFA79", "S15.4", "SM15.4", "C52", "CA52", "O39"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Turns on paint containment for the element."
        }],
        syntax: "none | strict | content | [ [ size || inline-size ] || layout || style || paint ]",
        relevance: 59,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "Indicates that an element and its contents are, as much as possible, independent of the rest of the document tree.",
        restrictions: ["enum"]
      }, {
        name: "content",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O4"],
        values: [{
          name: "attr()",
          description: "The attr(n) function returns as a string the value of attribute n for the subject of the selector."
        }, {
          name: "counter(name)",
          description: "Counters are denoted by identifiers (see the 'counter-increment' and 'counter-reset' properties)."
        }, {
          name: "icon",
          description: "The (pseudo-)element is replaced in its entirety by the resource referenced by its 'icon' property, and treated as a replaced element."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "On elements, this inhibits the children of the element from being rendered as children of this element, as if the element was empty. On pseudo-elements it causes the pseudo-element to have no content."
        }, {
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "See http://www.w3.org/TR/css3-content/#content for computation rules."
        }, {
          name: "url()"
        }],
        syntax: "normal | none | [ <content-replacement> | <content-list> ] [ / [ <string> | <counter> | <attr()> ]+ ]?",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Determines which page-based occurrence of a given element is applied to a counter or string value.",
        restrictions: ["string", "url"]
      }, {
        name: "counter-increment",
        browsers: ["E12", "FF1", "FFA25", "S3", "SM1", "C2", "CA18", "IE8", "O9.2"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA25", "S3", "SM2", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "This element does not alter the value of any counters."
        }],
        syntax: "[ <counter-name> <integer>? ]+ | none",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-increment"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Manipulate the value of existing counters.",
        restrictions: ["identifier", "integer"]
      }, {
        name: "counter-reset",
        browsers: ["E12", "FF1", "FFA25", "S3", "SM1", "C2", "CA18", "IE8", "O9.2"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA25", "S3", "SM2", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The counter is not modified."
        }],
        syntax: "[ <counter-name> <integer>? | <reversed-counter-name> <integer>? ]+ | none",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Property accepts one or more names of counters (identifiers), each one optionally followed by an integer. The integer gives the value that the counter is set to on each occurrence of the element.",
        restrictions: ["identifier", "integer"]
      }