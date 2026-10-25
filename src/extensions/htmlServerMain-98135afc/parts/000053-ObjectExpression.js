{
        name: "ruby-align",
        browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
        values: [{
          name: "auto",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          description: "The user agent determines how the ruby contents are aligned. This is the initial value."
        }, {
          name: "center",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          },
          description: "The ruby content is centered within its box."
        }, {
          name: "distribute-letter",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          description: "If the width of the ruby text is smaller than that of the base, then the ruby text contents are evenly distributed across the width of the base, with the first and last ruby text glyphs lining up with the corresponding first and last base glyphs. If the width of the ruby text is at least the width of the base, then the letters of the base are evenly distributed across the width of the ruby text."
        }, {
          name: "distribute-space",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          description: "If the width of the ruby text is smaller than that of the base, then the ruby text contents are evenly distributed across the width of the base, with a certain amount of white space preceding the first and following the last character in the ruby text. That amount of white space is normally equal to half the amount of inter-character space of the ruby text."
        }, {
          name: "left",
          description: "The ruby text content is aligned with the start edge of the base."
        }, {
          name: "line-edge",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          description: "If the ruby text is not adjacent to a line edge, it is aligned as in 'auto'. If it is adjacent to a line edge, then it is still aligned as in auto, but the side of the ruby text that touches the end of the line is lined up with the corresponding edge of the base."
        }, {
          name: "right",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          description: "The ruby text content is aligned with the end edge of the base."
        }, {
          name: "start",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          },
          description: "The ruby text content is aligned with the start edge of the base."
        }, {
          name: "space-between",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          },
          description: "The ruby content expands as defined for normal text justification (as defined by 'text-justify'),"
        }, {
          name: "space-around",
          browsers: ["E128", "FF38", "FFA38", "S18.2", "SM18.2", "C128", "CA128", "O114"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          },
          description: "As for 'space-between' except that there exists an extra justification opportunities whose space is distributed half before and half after the ruby content."
        }],
        syntax: "start | center | space-between | space-around",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        },
        description: "Specifies how text is distributed within the various ruby boxes when their contents do not exactly fill their respective boxes.",
        restrictions: ["enum"]
      }, {
        name: "ruby-overhang",
        browsers: ["S18.2", "SM18.2"],
        values: [{
          name: "auto",
          browsers: ["S18.2", "SM18.2"],
          baseline: {
            status: "false"
          },
          description: "The ruby text can overhang text adjacent to the base on either side. This is the initial value."
        }, {
          name: "end",
          description: "The ruby text can overhang the text that follows it."
        }, {
          name: "none",
          browsers: ["S18.2", "SM18.2"],
          baseline: {
            status: "false"
          },
          description: "The ruby text cannot overhang any text adjacent to its base, only its own base."
        }, {
          name: "start",
          description: "The ruby text can overhang the text that precedes it."
        }],
        syntax: "auto | none",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-overhang"
        }],
        baseline: {
          status: "false"
        },
        description: "Determines whether, and on which side, ruby text is allowed to partially overhang any adjacent text in addition to its own base, when the ruby text is wider than the ruby base.",
        restrictions: ["enum"]
      }, {
        name: "ruby-position",
        browsers: ["E84", "FF38", "FFA38", "S18.2", "SM18.2", "C84", "CA84", "O70"],
        values: [{
          name: "after",
          description: "The ruby text appears after the base. This is a relatively rare setting used in ideographic East Asian writing systems, most easily found in educational text."
        }, {
          name: "before",
          description: "The ruby text appears before the base. This is the most common setting used in ideographic East Asian writing systems."
        }, {
          name: "inline"
        }, {
          name: "right",
          description: "The ruby text appears on the right of the base. Unlike 'before' and 'after', this value is not relative to the text flow direction."
        }],
        syntax: "[ alternate || [ over | under ] ] | inter-character",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        },
        description: "Used by the parent of elements with display: ruby-text to control the position of the ruby text with respect to its base.",
        restrictions: ["enum"]
      }, {
        name: "ruby-span",
        browsers: ["FF10"],
        values: [{
          name: "attr(x)",
          description: "The value of attribute 'x' is a string value. The string value is evaluated as a <number> to determine the number of ruby base elements to be spanned by the annotation element."
        }, {
          name: "none",
          description: "No spanning. The computed value is '1'."
        }],
        relevance: 50,
        description: "Determines whether, and on which side, ruby text is allowed to partially overhang any adjacent text in addition to its own base, when the ruby text is wider than the ruby base.",
        restrictions: ["enum"]
      }, {
        name: "scrollbar-3dlight-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the top and left edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-arrow-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the arrow elements of a scroll arrow.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-base-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the main elements of a scroll bar, which include the scroll box, track, and scroll arrows.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-darkshadow-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the gutter of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-face-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-highlight-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the top and left edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-shadow-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the bottom and right edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scrollbar-track-color",
        browsers: ["IE6"],
        relevance: 50,
        description: "Determines the color of the track element of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "scroll-behavior",
        browsers: ["E79", "FF36", "FFA36", "S15.4", "SM15.4", "C61", "CA61", "O48"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF36", "FFA36", "S15.4", "SM15.4", "C61", "CA61", "O48"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Scrolls in an instant fashion."
        }, {
          name: "smooth",
          browsers: ["E79", "FF36", "FFA36", "S15.4", "SM15.4", "C61", "CA61", "O48"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Scrolls in a smooth fashion using a user-agent-defined timing function and time period."
        }],
        syntax: "auto | smooth",
        relevance: 60,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "Specifies the scrolling behavior for a scrolling box, when scrolling happens due to navigation or CSSOM scrolling APIs.",
        restrictions: ["enum"]
      }, {
        name: "scroll-snap-coordinate",
        browsers: ["FF39"],
        values: [{
          name: "none",
          description: "Specifies that this element does not contribute a snap point."
        }],
        status: "obsolete",
        syntax: "none | <position>#",
        relevance: 0,
        description: "Defines the x and y coordinate within the element which will align with the nearest ancestor scroll container's snap-destination for the respective axis.",
        restrictions: ["position", "length", "percentage", "enum"]
      }, {
        name: "scroll-snap-destination",
        browsers: ["FF39"],
        status: "obsolete",
        syntax: "<position>",
        relevance: 0,
        description: "Define the x and y coordinate within the scroll container's visual viewport which element snap points will align with.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "scroll-snap-points-x",
        browsers: ["FF39"],
        values: [{
          name: "none",
          description: "No snap points are defined by this scroll container."
        }, {
          name: "repeat()",
          description: "Defines an interval at which snap points are defined, starting from the container's relevant start edge."
        }],
        status: "obsolete",
        syntax: "none | repeat( <length-percentage> )",
        relevance: 0,
        description: "Defines the positioning of snap points along the x axis of the scroll container it is applied to.",
        restrictions: ["enum"]
      }, {
        name: "scroll-snap-points-y",
        browsers: ["FF39"],
        values: [{
          name: "none",
          description: "No snap points are defined by this scroll container."
        }, {
          name: "repeat()",
          description: "Defines an interval at which snap points are defined, starting from the container's relevant start edge."
        }],
        status: "obsolete",
        syntax: "none | repeat( <length-percentage> )",
        relevance: 0,
        description: "Defines the positioning of snap points along the y axis of the scroll container it is applied to.",
        restrictions: ["enum"]
      }, {
        name: "scroll-snap-type",
        browsers: ["E79", "FF99", "FFA68", "S11", "SM11", "C69", "CA69", "IE10", "O56"],
        values: [{
          name: "none",
          browsers: ["E79", "FF39", "FFA39", "S11", "SM11", "C69", "CA69", "O56"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The visual viewport of this scroll container must ignore snap points, if any, when scrolled."
        }, {
          name: "mandatory",
          description: "The visual viewport of this scroll container is guaranteed to rest on a snap point when there are no active scrolling operations."
        }, {
          name: "proximity",
          description: "The visual viewport of this scroll container may come to rest on a snap point at the termination of a scroll at the discretion of the UA given the parameters of the scroll."
        }],
        syntax: "none | [ x | y | block | inline | both ] [ mandatory | proximity ]?",
        relevance: 58,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-04-05",
          baseline_high_date: "2024-10-05"
        },
        description: "Defines how strictly snap points are enforced on the scroll container.",
        restrictions: ["enum"]
      }, {
        name: "shape-image-threshold",
        browsers: ["E79", "FF62", "FFA62", "S10.1", "SM10.3", "C37", "CA37", "O24"],
        syntax: "<opacity-value>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-image-threshold"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Defines the alpha channel threshold used to extract the shape using an image. A value of 0.5 means that the shape will enclose all the pixels that are more than 50% opaque.",
        restrictions: ["number"]
      }, {
        name: "shape-margin",
        browsers: ["E79", "FF62", "FFA62", "S10.1", "SM10.3", "C37", "CA37", "O24"],
        syntax: "<length-percentage>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-margin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Adds a margin to a 'shape-outside'. This defines a new shape that is the smallest contour that includes all the points that are the 'shape-margin' distance outward in the perpendicular direction from a point on the underlying shape.",
        restrictions: ["url", "length", "percentage"]
      }, {
        name: "shape-outside",
        browsers: ["E79", "FF62", "FFA62", "S10.1", "SM10.3", "C37", "CA37", "O24"],
        values: [{
          name: "margin-box",
          browsers: ["E79", "FF62", "FFA62", "S10.1", "SM10.3", "C37", "CA37", "O24"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The background is painted within (clipped to) the margin box."
        }, {
          name: "none",
          browsers: ["E79", "FF62", "FFA62", "S10.1", "SM10.3", "C37", "CA37", "O24"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The float area is unaffected."
        }],
        syntax: "none | [ <shape-box> || <basic-shape> ] | <image>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies an orthogonal rotation to be applied to an image before it is laid out.",
        restrictions: ["image", "box", "shape", "enum"]
      }, {
        name: "shape-rendering",
        browsers: ["E79", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Suppresses aural rendering."
        }, {
          name: "crispEdges",
          browsers: ["E79", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Emphasize the contrast between clean edges of artwork over rendering speed and geometric precision."
        }, {
          name: "geometricPrecision",
          browsers: ["E79", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Emphasize geometric precision over speed and crisp edges."
        }, {
          name: "optimizeSpeed",
          browsers: ["E79", "FF50", "FFA50", "S4", "SM3.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Emphasize rendering speed over geometric precision and crisp edges."
        }],
        syntax: "auto | optimizeSpeed | crispEdges | geometricPrecision",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-rendering"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Provides hints about what tradeoffs to make as it renders vector graphics elements such as <path> elements and basic shapes such as circles and rectangles.",
        restrictions: ["enum"]
      }, {
        name: "size",
        browsers: ["C", "O8"],
        atRule: "@page",
        syntax: "<length [0,\u221E]>{1,2} | auto | [ <page-size> || [ portrait | landscape ] ]",
        relevance: 53,
        description: "The size CSS at-rule descriptor, used with the @page at-rule, defines the size and orientation of the box which is used to represent a page. Most of the time, this size corresponds to the target size of the printed page if applicable.",
        restrictions: ["length"]
      }, {
        name: "src",
        values: [{
          name: "url()",
          description: "Reference font by URL"
        }, {
          name: "format()",
          description: "Optional hint describing the format of the font resource."
        }, {
          name: "local()",
          description: "Format-specific string that identifies a locally available copy of a given font."
        }],
        atRule: "@font-face",
        syntax: "[ <url> [ format( <string># ) ]? | local( <family-name> ) ]#",
        relevance: 85,
        description: "@font-face descriptor. Specifies the resource containing font data. It is required, whether the font is downloadable or locally installed.",
        restrictions: ["enum", "url", "identifier"]
      }, {
        name: "stop-color",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<'color'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Indicates what color to use at that gradient stop.",
        restrictions: ["color"]
      }, {
        name: "stop-opacity",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<'opacity'>",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-opacity"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Defines the opacity of a given gradient stop.",
        restrictions: ["number(0-1)"]
      }, {
        name: "stroke",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "url()",
          description: "A URL reference to a paint server element, which is an element that defines a paint server: 'hatch', 'linearGradient', 'mesh', 'pattern', 'radialGradient' and 'solidcolor'."
        }, {
          name: "none",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "No paint is applied in this layer."
        }],
        syntax: "<paint>",
        relevance: 69,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Paints along the outline of the given graphical element.",
        restrictions: ["color", "enum", "url"]
      }, {
        name: "stroke-dasharray",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "none",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that no dashing is used."
        }],
        syntax: "none | <dasharray>",
        relevance: 63,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Controls the pattern of dashes and gaps used to stroke paths.",
        restrictions: ["length", "percentage", "number", "enum"]
      }, {
        name: "stroke-dashoffset",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<length-percentage> | <number>",
        relevance: 64,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dashoffset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the distance into the dash pattern to start the dash.",
        restrictions: ["percentage", "length"]
      }, {
        name: "stroke-linecap",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "butt",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that the stroke for each subpath does not extend beyond its two endpoints."
        }, {
          name: "round",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that at each end of each subpath, the shape representing the stroke will be extended by a half circle with a radius equal to the stroke width."
        }, {
          name: "square",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that at the end of each subpath, the shape representing the stroke will be extended by a rectangle with the same width as the stroke width and whose length is half of the stroke width."
        }],
        syntax: "butt | round | square",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the shape to be used at the end of open subpaths when they are stroked.",
        restrictions: ["enum"]
      }, {
        name: "stroke-linejoin",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "bevel",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that a bevelled corner is to be used to join path segments."
        }, {
          name: "miter",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that a sharp corner is to be used to join path segments."
        }, {
          name: "round",
          browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Indicates that a round corner is to be used to join path segments."
        }],
        syntax: "miter | miter-clip | round | bevel | arcs",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the shape to be used at the corners of paths or basic shapes when they are stroked.",
        restrictions: ["enum"]
      }, {
        name: "stroke-miterlimit",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<number>",
        relevance: 54,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-miterlimit"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "When two line segments meet at a sharp angle and miter joins have been specified for 'stroke-linejoin', it is possible for the miter to extend far beyond the thickness of the line stroking the path.",
        restrictions: ["number"]
      }, {
        name: "stroke-opacity",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<'opacity'>",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-opacity"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the opacity of the painting operation used to stroke the current object.",
        restrictions: ["number(0-1)"]
      }, {
        name: "stroke-width",
        browsers: ["E15", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<length-percentage> | <number>",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the width of the stroke on the current object.",
        restrictions: ["percentage", "length"]
      }, {
        name: "suffix",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<symbol>",
        relevance: 50,
        description: "@counter-style descriptor. Specifies a <symbol> that is appended to the marker representation.",
        restrictions: ["image", "string", "identifier"]
      }, {
        name: "system",
        browsers: ["FF33"],
        values: [{
          name: "additive",
          description: 'Represents "sign-value" numbering systems, which, rather than using reusing digits in different positions to change their value, define additional digits with much larger values, so that the value of the number can be obtained by adding all the digits together.'
        }, {
          name: "alphabetic",
          description: 'Interprets the list of counter symbols as digits to an alphabetic numbering system, similar to the default lower-alpha counter style, which wraps from "a", "b", "c", to "aa", "ab", "ac".'
        }, {
          name: "cyclic",
          description: "Cycles repeatedly through its provided symbols, looping back to the beginning when it reaches the end of the list."
        }, {
          name: "extends",
          description: "Use the algorithm of another counter style, but alter other aspects."
        }, {
          name: "fixed",
          description: "Runs through its list of counter symbols once, then falls back."
        }, {
          name: "numeric",
          description: `interprets the list of counter symbols as digits to a "place-value" numbering system, similar to the default 'decimal' counter style.`
        }, {
          name: "symbolic",
          description: "Cycles repeatedly through its provided symbols, doubling, tripling, etc. the symbols on each successive pass through the list."
        }],
        atRule: "@counter-style",
        syntax: "cyclic | numeric | alphabetic | symbolic | additive | [ fixed <integer>? ] | [ extends <counter-style-name> ]",
        relevance: 50,
        description: "@counter-style descriptor. Specifies which algorithm will be used to construct the counter's representation based on the counter value.",
        restrictions: ["enum", "integer"]
      }, {
        name: "symbols",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<symbol>+",
        relevance: 50,
        description: "@counter-style descriptor. Specifies the symbols used by the marker-construction algorithm specified by the system descriptor.",
        restrictions: ["image", "string", "identifier"]
      }, {
        name: "table-layout",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM3", "C14", "CA18", "IE5", "O7"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM3", "C14", "CA18", "IE5", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Use any automatic table layout algorithm."
        }, {
          name: "fixed",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM3", "C14", "CA18", "IE5", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Use the fixed table layout algorithm."
        }],
        syntax: "auto | fixed",
        relevance: 59,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Controls the algorithm used to lay out the table cells, rows, and columns.",
        restrictions: ["enum"]
      }, {
        name: "tab-size",
        browsers: ["E79", "FF91", "FFA91", "S7", "SM7", "C21", "CA25", "O15"],
        syntax: "<integer> | <length>",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/tab-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-08-10",
          baseline_high_date: "2024-02-10"
        },
        description: "Determines the width of the tab character (U+0009), in space characters (U+0020), when rendered.",
        restrictions: ["integer", "length"]
      }