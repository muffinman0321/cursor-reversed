{
        name: "inset-inline",
        syntax: "<'top'>{1,2}",
        relevance: 55,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-inline CSS property defines the logical block start and end offsets of an element, which maps to physical offsets depending on the element's writing mode, directionality, and text orientation. It corresponds to the top and bottom, or right and left properties depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "inset-inline-end",
        syntax: "<'top'>",
        relevance: 57,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-inline-end CSS property defines the logical inline end inset of an element, which maps to a physical inset depending on the element's writing mode, directionality, and text orientation. It corresponds to the top, right, bottom, or left property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "inset-inline-start",
        syntax: "<'top'>",
        relevance: 58,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-inline-start CSS property defines the logical inline start inset of an element, which maps to a physical offset depending on the element's writing mode, directionality, and text orientation. It corresponds to the top, right, bottom, or left property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "interpolate-size",
        status: "experimental",
        syntax: "numeric-only | allow-keywords",
        values: [{
          name: "numeric-only",
          browsers: ["E129", "C129", "CA129", "O115"],
          baseline: {
            status: "false"
          }
        }, {
          name: "allow-keywords",
          browsers: ["E129", "C129", "CA129", "O115"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 51,
        browsers: ["E129", "C129", "CA129", "O115"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size"
        }],
        baseline: {
          status: "false"
        },
        description: "The interpolate-size CSS property allows you to enable animations and transitions between a <length-percentage> value and an intrinsic size value such as auto, fit-content, or max-content."
      }, {
        name: "interactivity",
        syntax: "auto | inert",
        values: [{
          name: "auto",
          browsers: ["E135", "C135", "CA135", "O120"],
          baseline: {
            status: "false"
          }
        }, {
          name: "inert",
          browsers: ["E135", "C135", "CA135", "O120"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interactivity"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "interest-delay",
        syntax: "<'interest-delay-start'>{1,2}",
        relevance: 50,
        browsers: ["E142", "C142", "CA142"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "interest-delay-end",
        syntax: "normal | <time>",
        relevance: 50,
        browsers: ["E142", "C142", "CA142"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-end"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "interest-delay-start",
        syntax: "normal | <time>",
        relevance: 50,
        browsers: ["E142", "C142", "CA142"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-start"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "justify-tracks",
        status: "nonstandard",
        syntax: "[ normal | <content-distribution> | <overflow-position>? [ <content-position> | left | right ] ]#",
        relevance: 0,
        description: "The justify-tracks CSS property sets the alignment in the masonry axis for grid containers that have masonry in their inline axis"
      }, {
        name: "line-clamp",
        syntax: "none | <integer>",
        relevance: 50,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp"
        }],
        baseline: {
          status: "false"
        },
        description: "The line-clamp property allows limiting the contents of a block container to the specified number of lines; remaining content is fragmented away and neither rendered nor measured. Optionally, it also allows inserting content into the last line box to indicate the continuity of truncated/interrupted content."
      }, {
        name: "line-height-step",
        status: "experimental",
        syntax: "<length>",
        relevance: 50,
        description: "The line-height-step CSS property defines the step units for line box heights. When the step unit is positive, line box heights are rounded up to the closest multiple of the unit. Negative values are invalid."
      }, {
        name: "margin-block",
        syntax: "<'margin-top'>{1,2}",
        relevance: 57,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The margin-block CSS property defines the logical block start and end margins of an element, which maps to physical margins depending on the element's writing mode, directionality, and text orientation."
      }, {
        name: "margin-inline",
        syntax: "<'margin-top'>{1,2}",
        relevance: 58,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The margin-inline CSS property defines the logical inline start and end margins of an element, which maps to physical margins depending on the element's writing mode, directionality, and text orientation."
      }, {
        name: "margin-trim",
        status: "experimental",
        syntax: "none | in-flow | all",
        values: [{
          name: "none",
          browsers: ["S16.4", "SM16.4"],
          baseline: {
            status: "false"
          }
        }, {
          name: "in-flow"
        }, {
          name: "all"
        }],
        relevance: 50,
        browsers: ["S16.4", "SM16.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim"
        }],
        baseline: {
          status: "false"
        },
        description: "The margin-trim property allows the container to trim the margins of its children where they adjoin the container\u2019s edges."
      }, {
        name: "mask",
        syntax: "<mask-layer>#",
        relevance: 60,
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "The mask CSS property alters the visibility of an element by either partially or fully hiding it. This is accomplished by either masking or clipping the image at specific points."
      }, {
        name: "mask-border",
        syntax: "<'mask-border-source'> || <'mask-border-slice'> [ / <'mask-border-width'>? [ / <'mask-border-outset'> ]? ]? || <'mask-border-repeat'> || <'mask-border-mode'>",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border"
        }],
        baseline: {
          status: "false"
        },
        description: `The mask-border CSS property lets you create a mask along the edge of an element's border.

This property is a shorthand for mask-border-source, mask-border-slice, mask-border-width, mask-border-outset, mask-border-repeat, and mask-border-mode. As with all shorthand properties, any omitted sub-values will be set to their initial value.`
      }, {
        name: "mask-border-mode",
        syntax: "luminance | alpha",
        values: [{
          name: "luminance"
        }, {
          name: "alpha"
        }],
        relevance: 50,
        description: "The mask-border-mode CSS property specifies the blending mode used in a mask border."
      }, {
        name: "mask-border-outset",
        syntax: "[ <length> | <number> ]{1,4}",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-outset"
        }],
        baseline: {
          status: "false"
        },
        description: "The mask-border-outset CSS property specifies the distance by which an element's mask border is set out from its border box."
      }, {
        name: "mask-border-repeat",
        syntax: "[ stretch | repeat | round | space ]{1,2}",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-repeat"
        }],
        baseline: {
          status: "false"
        },
        description: "The mask-border-repeat CSS property defines how the edge regions of a source image are adjusted to fit the dimensions of an element's mask border."
      }, {
        name: "mask-border-slice",
        syntax: "<number-percentage>{1,4} fill?",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-slice"
        }],
        baseline: {
          status: "false"
        },
        description: "The mask-border-slice CSS property divides the image specified by mask-border-source into regions. These regions are used to form the components of an element's mask border."
      }, {
        name: "mask-border-source",
        syntax: "none | <image>",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-source"
        }],
        baseline: {
          status: "false"
        },
        description: `The mask-border-source CSS property specifies the source image used to create an element's mask border.

The mask-border-slice property is used to divide the source image into regions, which are then dynamically applied to the final mask border.`
      }, {
        name: "mask-border-width",
        syntax: "[ <length-percentage> | <number> | auto ]{1,4}",
        relevance: 50,
        browsers: ["S17.2", "SM17.2", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-width"
        }],
        baseline: {
          status: "false"
        },
        description: "The mask-border-width CSS property specifies the width of an element's mask border."
      }, {
        name: "mask-clip",
        syntax: "[ <coord-box> | no-clip ]#",
        relevance: 50,
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-clip"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "The mask-clip CSS property determines the area, which is affected by a mask. The painted content of an element must be restricted to this area."
      }, {
        name: "mask-composite",
        syntax: "<compositing-operator>#",
        relevance: 55,
        browsers: ["E120", "FF53", "FFA53", "S15.4", "SM15.4", "C120", "CA120", "O106"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-composite"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        },
        description: "The mask-composite CSS property represents a compositing operation used on the current mask layer with the mask layers below it."
      }, {
        name: "masonry-auto-flow",
        status: "nonstandard",
        syntax: "[ pack | next ] || [ definite-first | ordered ]",
        relevance: 0,
        description: "The masonry-auto-flow CSS property modifies how items are placed when using masonry in CSS Grid Layout."
      }, {
        name: "math-depth",
        syntax: "auto-add | add(<integer>) | <integer>",
        relevance: 50,
        browsers: ["E109", "FF117", "FFA117", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-depth"
        }],
        baseline: {
          status: "false"
        },
        description: 'Describe a notion of "depth" for each element of a mathematical formula, with respect to the top-level container of that formula.'
      }, {
        name: "math-shift",
        syntax: "normal | compact",
        values: [{
          name: "normal",
          browsers: ["E109", "FF146", "FFA146", "S26.2", "SM26.2", "C109", "CA109", "O95"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          }
        }, {
          name: "compact",
          browsers: ["E109", "FF146", "FFA146", "S26.2", "SM26.2", "C109", "CA109", "O95"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          }
        }],
        relevance: 50,
        browsers: ["E109", "FF146", "FFA146", "S26.2", "SM26.2", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-shift"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-12-12"
        },
        description: "Used for positioning superscript during the layout of MathML scripted elements."
      }, {
        name: "math-style",
        syntax: "normal | compact",
        values: [{
          name: "normal",
          browsers: ["E109", "FF117", "FFA117", "S14.1", "SM14.5", "C109", "CA109", "O95"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-08-29"
          }
        }, {
          name: "compact",
          browsers: ["E109", "FF117", "FFA117", "S14.1", "SM14.5", "C109", "CA109", "O95"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-08-29"
          }
        }],
        relevance: 50,
        browsers: ["E109", "FF117", "FFA117", "S14.1", "SM14.5", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-style"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-08-29"
        },
        description: "The math-style property indicates whether MathML equations should render with normal or compact height."
      }, {
        name: "max-lines",
        status: "experimental",
        syntax: "none | <integer>",
        relevance: 50,
        description: "The max-lines property forces a break after a set number of lines"
      }, {
        name: "object-view-box",
        status: "experimental",
        syntax: "none | <basic-shape-rect>",
        relevance: 50,
        browsers: ["E104", "C104", "CA104", "O90"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-view-box"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines a rectangle as a viewable area (viewbox) within a replaced element, enabling the content of the replaced element to be zoomed or panned."
      }, {
        name: "offset",
        syntax: "[ <'offset-position'>? [ <'offset-path'> [ <'offset-distance'> || <'offset-rotate'> ]? ]? ]! [ / <'offset-anchor'> ]?",
        relevance: 50,
        browsers: ["E79", "FF72", "FFA79", "S16", "SM16", "C55", "CA55", "O42"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The offset CSS property is a shorthand property for animating an element along a defined path."
      }, {
        name: "offset-anchor",
        syntax: "auto | <position>",
        relevance: 50,
        browsers: ["E116", "FF72", "FFA79", "S16", "SM16", "C116", "CA116", "O102"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-08-21"
        },
        description: "Defines an anchor point of the box positioned along the path. The anchor point specifies the point of the box which is to be considered as the point that is moved along the path."
      }, {
        name: "offset-distance",
        syntax: "<length-percentage>",
        relevance: 51,
        browsers: ["E79", "FF72", "FFA79", "S16", "SM16", "C55", "CA55", "O42"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-distance"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The offset-distance CSS property specifies a position along an offset-path."
      }, {
        name: "offset-path",
        syntax: "none | <offset-path> || <coord-box>",
        relevance: 50,
        browsers: ["E79", "FF72", "FFA79", "S15.4", "SM15.4", "C55", "CA55", "O45"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: `The offset-path CSS property specifies the offset path where the element gets positioned. The exact element\u2019s position on the offset path is determined by the offset-distance property. An offset path is either a specified path with one or multiple sub-paths or the geometry of a not-styled basic shape. Each shape or path must define an initial position for the computed value of "0" for offset-distance and an initial direction which specifies the rotation of the object to the initial position.

In this specification, a direction (or rotation) of 0 degrees is equivalent to the direction of the positive x-axis in the object\u2019s local coordinate system. In other words, a rotation of 0 degree points to the right side of the UA if the object and its ancestors have no transformation applied.`
      }, {
        name: "offset-position",
        syntax: "normal | auto | <position>",
        relevance: 50,
        browsers: ["E116", "FF122", "FFA122", "S16", "SM16", "C116", "CA116", "O102"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-01-23"
        },
        description: "Specifies the initial position of the offset path. If position is specified with static, offset-position would be ignored."
      }, {
        name: "offset-rotate",
        syntax: "[ auto | reverse ] || <angle>",
        relevance: 50,
        browsers: ["E79", "FF72", "FFA79", "S16", "SM16", "C56", "CA56", "O43"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The offset-rotate CSS property defines the direction of the element while positioning along the offset path."
      }, {
        name: "overflow-anchor",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["E79", "FF66", "FFA66", "C56", "CA56", "O43"],
          baseline: {
            status: "false"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF66", "FFA66", "C56", "CA56", "O43"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 54,
        browsers: ["E79", "FF66", "FFA66", "Spreview", "C56", "CA56", "O43"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor"
        }],
        baseline: {
          status: "false"
        },
        description: "The overflow-anchor CSS property provides a way to opt out browser scroll anchoring behavior which adjusts scroll position to minimize content shifts."
      }, {
        name: "overflow-block",
        syntax: "visible | hidden | clip | scroll | auto",
        values: [{
          name: "visible",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "hidden",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "clip",
          browsers: ["E135", "FF81", "FFA81", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "scroll",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "auto",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }],
        relevance: 50,
        browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-block"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-09-15"
        },
        description: "The overflow-block CSS media feature can be used to test how the output device handles content that overflows the initial containing block along the block axis."
      }, {
        name: "overflow-clip-box",
        status: "nonstandard",
        syntax: "padding-box | content-box",
        values: [{
          name: "padding-box"
        }, {
          name: "content-box"
        }],
        relevance: 0,
        description: "The overflow-clip-box CSS property specifies relative to which box the clipping happens when there is an overflow. It is short hand for the overflow-clip-box-inline and overflow-clip-box-block properties."
      }, {
        name: "overflow-clip-margin",
        syntax: "<visual-box> || <length [0,\u221E]>",
        relevance: 50,
        browsers: ["O76"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin"
        }],
        baseline: {
          status: "false"
        },
        description: "The overflow-clip-margin CSS property determines how far outside its bounds an element with overflow: clip may be painted before being clipped."
      }, {
        name: "overflow-inline",
        syntax: "visible | hidden | clip | scroll | auto",
        values: [{
          name: "visible",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "hidden",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "clip",
          browsers: ["E135", "FF81", "FFA81", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "scroll",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "auto",
          browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }],
        relevance: 50,
        browsers: ["E135", "FF69", "FFA79", "S26", "SM26", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-09-15"
        },
        description: "The overflow-inline CSS media feature can be used to test how the output device handles content that overflows the initial containing block along the inline axis."
      }, {
        name: "overlay",
        status: "experimental",
        syntax: "none | auto",
        values: [{
          name: "none",
          browsers: ["E117", "C117", "CA117", "O103"],
          baseline: {
            status: "false"
          }
        }, {
          name: "auto",
          browsers: ["E117", "C117", "CA117", "O103"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E117", "C117", "CA117", "O103"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overlay"
        }],
        baseline: {
          status: "false"
        },
        description: 'The overlay CSS property specifies whether an element appearing in the top layer (for example, a shown popover or modal {{htmlelement("dialog")}} element) is actually rendered in the top layer. This property is only relevant within a list of transition-property values, and only if allow-discrete is set as the transition-behavior.'
      }, {
        name: "overscroll-behavior",
        syntax: "[ contain | none | auto ]{1,2}",
        relevance: 58,
        browsers: ["E18", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The overscroll-behavior CSS property is shorthand for the overscroll-behavior-x and overscroll-behavior-y properties, which allow you to control the browser's scroll overflow behavior \u2014 what happens when the boundary of a scrolling area is reached."
      }, {
        name: "overscroll-behavior-block",
        syntax: "contain | none | auto",
        values: [{
          name: "contain",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "auto",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }],
        relevance: 50,
        browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The overscroll-behavior-block CSS property sets the browser's behavior when the block direction boundary of a scrolling area is reached."
      }, {
        name: "overscroll-behavior-inline",
        syntax: "contain | none | auto",
        values: [{
          name: "contain",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "auto",
          browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }],
        relevance: 50,
        browsers: ["E79", "FF73", "FFA79", "S16", "SM16", "C77", "CA77", "O64"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The overscroll-behavior-inline CSS property sets the browser's behavior when the inline direction boundary of a scrolling area is reached."
      }, {
        name: "overscroll-behavior-x",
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
        relevance: 54,
        browsers: ["E18", "FF59", "FFA59", "S16", "SM16", "C63", "CA63", "O50"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "The overscroll-behavior-x CSS property is allows you to control the browser's scroll overflow behavior \u2014 what happens when the boundary of a scrolling area is reached \u2014 in the x axis direction."
      }