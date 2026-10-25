{
        name: "overscroll-behavior-y",
        syntax: "contain | none | auto",
        values: [{
          name: "contain",
          browsers: ["E18", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "auto",
          browsers: ["E18", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }],
        relevance: 55,
        browsers: ["E18", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-y"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The overscroll-behavior-y CSS property is allows you to control the browser's scroll overflow behavior \u2014 what happens when the boundary of a scrolling area is reached \u2014 in the y axis direction."
      }, {
        name: "padding-block",
        syntax: "<'padding-top'>{1,2}",
        relevance: 59,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The padding-block CSS property defines the logical block start and end padding of an element, which maps to physical padding properties depending on the element's writing mode, directionality, and text orientation."
      }, {
        name: "padding-inline",
        syntax: "<'padding-top'>{1,2}",
        relevance: 61,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The padding-inline CSS property defines the logical inline start and end padding of an element, which maps to physical padding properties depending on the element's writing mode, directionality, and text orientation."
      }, {
        name: "page",
        syntax: "auto | <custom-ident>",
        relevance: 50,
        browsers: ["E85", "FF110", "FFA110", "S1", "SM1", "C85", "CA85", "O71"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-02-14",
          baseline_high_date: "2025-08-14"
        },
        description: "The page CSS property is used to specify the named page, a specific type of page defined by the @page at-rule."
      }, {
        name: "place-content",
        syntax: "<'align-content'> <'justify-content'>?",
        relevance: 57,
        browsers: ["E79", "FF45", "FFA45", "S9", "SM9", "C59", "CA59", "O46"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The place-content CSS shorthand property sets both the align-content and justify-content properties."
      }, {
        name: "place-items",
        syntax: "<'align-items'> <'justify-items'>?",
        relevance: 58,
        browsers: ["E79", "FF45", "FFA45", "S11", "SM11", "C59", "CA59", "O46"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The CSS place-items shorthand property sets both the align-items and justify-items properties. The first value is the align-items property value, the second the justify-items one. If the second value is not present, the first value is also used for it."
      }, {
        name: "place-self",
        syntax: "<'align-self'> <'justify-self'>?",
        relevance: 51,
        browsers: ["E79", "FF45", "FFA45", "S11", "SM11", "C59", "CA59", "O46"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The place-self CSS property is a shorthand property sets both the align-self and justify-self properties. The first value is the align-self property value, the second the justify-self one. If the second value is not present, the first value is also used for it."
      }, {
        name: "position-anchor",
        syntax: "auto | none | <anchor-name>",
        relevance: 50,
        browsers: ["E125", "FF147", "FFA147", "S26", "SM26", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-anchor"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "The position-anchor property defines the default anchor specifier for all anchor functions on the element, allowing multiple elements to use the same set of anchor functions (and position options lists!) while changing which anchor element each is referring to."
      }, {
        name: "position-area",
        syntax: "none | <position-area>",
        relevance: 50,
        browsers: ["E129", "FF147", "FFA147", "S26", "SM26", "C129", "CA129", "O115"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "The position-area CSS property enables an anchor-positioned element to be positioned relative to the edges of its associated anchor element by placing the positioned element on one or more tiles of an implicit 3x3 grid, where the anchoring element is the center cell."
      }, {
        name: "position-try",
        syntax: "<'position-try-order'>? <'position-try-fallbacks'>",
        relevance: 50,
        browsers: ["E125", "FF147", "FFA147", "S26", "SM26", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "This shorthand sets both position-try-options and position-try-order. If <'position-try-order'> is omitted, it\u2019s set to the property\u2019s initial value."
      }, {
        name: "position-try-fallbacks",
        syntax: "none | [ [<dashed-ident> || <try-tactic>] | <'position-area'> ]#",
        relevance: 50,
        browsers: ["E128", "FF147", "FFA147", "S26", "SM26", "C128", "CA128", "O114"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "The position-try-fallbacks CSS property enables you to specify a list of one or more alternative position try fallback options for anchor-positioned elements to be placed relative to their associated anchor elements. When the element would otherwise overflow its inset-modified containing block, the browser will try placing the positioned element in these different fallback positions, in the order provided, until it finds a value that stops it from overflowing its container or the viewport."
      }, {
        name: "position-try-order",
        syntax: "normal | <try-size>",
        relevance: 50,
        browsers: ["E125", "S26", "SM26", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-order"
        }],
        baseline: {
          status: "false"
        },
        description: "This property specifies the order in which the position options list will be tried."
      }, {
        name: "position-visibility",
        syntax: "always | [ anchors-valid || anchors-visible || no-overflow ]",
        relevance: 50,
        browsers: ["E125", "FF147", "FFA147", "S26.2", "SM26.2", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-visibility"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "There are times when an element\u2019s anchors are not appropriate for positioning the element with, and it would be better to simply not display the element at all. position-visibility provides several conditions where this could be the case."
      }, {
        name: "print-color-adjust",
        syntax: "economy | exact",
        values: [{
          name: "economy",
          browsers: ["E136", "FF97", "FFA97", "S6", "SM6", "C136", "CA136", "O121"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-05-01"
          }
        }, {
          name: "exact",
          browsers: ["E136", "FF97", "FFA97", "S6", "SM6", "C136", "CA136", "O121"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-05-01"
          }
        }],
        relevance: 51,
        browsers: ["E136", "FF97", "FFA97", "S15.4", "SM15.4", "C136", "CA136", "O121"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-05-01"
        },
        description: "Defines what optimization the user agent is allowed to do when adjusting the appearance for an output device."
      }, {
        name: "r",
        syntax: "<length> | <percentage>",
        relevance: 52,
        browsers: ["E79", "FF69", "FFA79", "S9", "SM9", "C43", "CA43", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/r"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "The r CSS property defines the radius of a circle. It can only be used with the SVG circle element. If present, it overrides the circle's r attribute."
      }, {
        name: "reading-flow",
        syntax: "normal | source-order | flex-visual | flex-flow | grid-rows | grid-columns | grid-order",
        values: [{
          name: "normal",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "source-order",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "flex-visual",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "flex-flow",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "grid-rows",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "grid-columns",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }, {
          name: "grid-order",
          browsers: ["E137", "C137", "CA137", "O121"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E137", "C137", "CA137", "O121"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "reading-order",
        syntax: "<integer>",
        relevance: 50,
        browsers: ["E137", "C137", "CA137", "O121"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-order"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "rotate",
        syntax: "none | <angle> | [ x | y | z | <number>{3} ] && <angle>",
        relevance: 54,
        browsers: ["E104", "FF72", "FFA79", "S14.1", "SM14.5", "C104", "CA104", "O90"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-08-05",
          baseline_high_date: "2025-02-05"
        },
        description: "The rotate CSS property allows you to specify rotation transforms individually and independently of the transform property. This maps better to typical user interface usage, and saves having to remember the exact order of transform functions to specify in the transform value."
      }, {
        name: "row-gap",
        syntax: "normal | <length-percentage>",
        relevance: 63,
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C47", "CA47", "O34"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "The row-gap CSS property specifies the gutter between grid rows."
      }, {
        name: "ruby-merge",
        status: "experimental",
        syntax: "separate | collapse | auto",
        values: [{
          name: "separate"
        }, {
          name: "collapse"
        }, {
          name: "auto"
        }],
        relevance: 50,
        description: "This property controls how ruby annotation boxes should be rendered when there are more than one in a ruby container box: whether each pair should be kept separate, the annotations should be collapsed and rendered as a group, or the separation should be determined based on the space available."
      }, {
        name: "rx",
        syntax: "<length> | <percentage>",
        relevance: 50,
        browsers: ["E79", "FF69", "FFA79", "S17.4", "SM17.4", "C43", "CA43", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rx"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-03-05"
        },
        description: "The rx CSS property defines the x-axis, or horizontal, radius of an SVG ellipse and the horizontal curve of the corners of an SVG rect rectangle. If present, it overrides the shape's rx attribute."
      }, {
        name: "ry",
        syntax: "<length> | <percentage>",
        relevance: 50,
        browsers: ["E79", "FF69", "FFA79", "S17.4", "SM17.4", "C43", "CA43", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ry"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-03-05"
        },
        description: "The ry CSS property defines the y-axis, or vertical, radius of an SVG ellipse and the vertical curve of the corners of an SVG rect rectangle. If present, it overrides the shape's ry attribute."
      }, {
        name: "scale",
        syntax: "none | [ <number> | <percentage> ]{1,3}",
        relevance: 57,
        browsers: ["E104", "FF72", "FFA79", "S14.1", "SM14.5", "C104", "CA104", "O90"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-08-05",
          baseline_high_date: "2025-02-05"
        },
        description: "The scale CSS property allows you to specify scale transforms individually and independently of the transform property. This maps better to typical user interface usage, and saves having to remember the exact order of transform functions to specify in the transform value."
      }, {
        name: "scroll-initial-target",
        status: "experimental",
        syntax: "none | nearest",
        values: [{
          name: "none",
          browsers: ["E133", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }, {
          name: "nearest",
          browsers: ["E133", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E133", "C133", "CA133", "O118"],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "scroll-margin",
        syntax: "<length>{1,4}",
        relevance: 51,
        browsers: ["E79", "FF90", "FFA90", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-07-13",
          baseline_high_date: "2024-01-13"
        },
        description: "The scroll-margin property is a shorthand property which sets all of the scroll-margin longhands, assigning values much like the margin property does for the margin-* longhands."
      }, {
        name: "scroll-margin-block",
        syntax: "<length>{1,2}",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-block property is a shorthand property which sets the scroll-margin longhands in the block dimension."
      }, {
        name: "scroll-margin-block-end",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-block-end property defines the margin of the scroll snap area at the end of the block dimension that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-block-start",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-block-start property defines the margin of the scroll snap area at the start of the block dimension that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-bottom",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-margin-bottom property defines the bottom margin of the scroll snap area that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-inline",
        syntax: "<length>{1,2}",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-inline property is a shorthand property which sets the scroll-margin longhands in the inline dimension."
      }, {
        name: "scroll-margin-inline-end",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-inline-end property defines the margin of the scroll snap area at the end of the inline dimension that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-inline-start",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-margin-inline-start property defines the margin of the scroll snap area at the start of the inline dimension that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-left",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-margin-left property defines the left margin of the scroll snap area that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-right",
        syntax: "<length>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-margin-right property defines the right margin of the scroll snap area that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-margin-top",
        syntax: "<length>",
        relevance: 52,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-margin-top property defines the top margin of the scroll snap area that is used for snapping this box to the snapport. The scroll snap area is determined by taking the transformed border box, finding its rectangular bounding box (axis-aligned in the scroll container\u2019s coordinate space), then adding the specified outsets."
      }, {
        name: "scroll-marker-group",
        syntax: "none | before | after",
        values: [{
          name: "none",
          browsers: ["E135", "C135", "CA135", "O120"],
          baseline: {
            status: "false"
          }
        }, {
          name: "before",
          browsers: ["E135", "C135", "CA135", "O120"],
          baseline: {
            status: "false"
          }
        }, {
          name: "after",
          browsers: ["E135", "C135", "CA135", "O120"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "scroll-padding",
        syntax: "[ auto | <length-percentage> ]{1,4}",
        relevance: 53,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-padding property is a shorthand property which sets all of the scroll-padding longhands, assigning values much like the padding property does for the padding-* longhands."
      }, {
        name: "scroll-padding-block",
        syntax: "[ auto | <length-percentage> ]{1,2}",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-block property is a shorthand property which sets the scroll-padding longhands for the block dimension."
      }, {
        name: "scroll-padding-block-end",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-block-end property defines offsets for the end edge in the block dimension of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-block-start",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-block-start property defines offsets for the start edge in the block dimension of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-bottom",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-bottom"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-padding-bottom property defines offsets for the bottom of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-inline",
        syntax: "[ auto | <length-percentage> ]{1,2}",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-inline property is a shorthand property which sets the scroll-padding longhands for the inline dimension."
      }, {
        name: "scroll-padding-inline-end",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-inline-end property defines offsets for the end edge in the inline dimension of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-inline-start",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S15", "SM15", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The scroll-padding-inline-start property defines offsets for the start edge in the inline dimension of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-left",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-padding-left property defines offsets for the left of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }