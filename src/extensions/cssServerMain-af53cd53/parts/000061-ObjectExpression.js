{
        name: "-webkit-line-clamp",
        syntax: "none | <integer>",
        relevance: 50,
        description: "The -webkit-line-clamp CSS property allows limiting of the contents of a block container to the specified number of lines."
      }, {
        name: "-webkit-mask",
        status: "nonstandard",
        syntax: "[ <mask-reference> || <position> [ / <bg-size> ]? || <repeat-style> || [ <visual-box> | border | padding | content | text ] || [ <visual-box> | border | padding | content ] ]#",
        relevance: 0,
        description: "The mask CSS property alters the visibility of an element by either partially or fully hiding it. This is accomplished by either masking or clipping the image at specific points."
      }, {
        name: "-webkit-mask-attachment",
        status: "nonstandard",
        syntax: "<attachment>#",
        relevance: 0,
        description: "If a -webkit-mask-image is specified, -webkit-mask-attachment determines whether the mask image's position is fixed within the viewport, or scrolls along with its containing block."
      }, {
        name: "-webkit-mask-composite",
        status: "nonstandard",
        syntax: "<composite-style>#",
        relevance: 0,
        browsers: ["E18", "S3.1", "SM2", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-mask-composite"
        }],
        baseline: {
          status: "false"
        },
        description: "The -webkit-mask-composite property specifies the manner in which multiple mask images applied to the same element are composited with one another. Mask images are composited in the opposite order that they are declared with the -webkit-mask-image property."
      }, {
        name: "-webkit-mask-position",
        status: "nonstandard",
        syntax: "<position>#",
        relevance: 0,
        description: "The mask-position CSS property sets the initial position, relative to the mask position layer defined by mask-origin, for each defined mask image."
      }, {
        name: "-webkit-mask-position-x",
        status: "nonstandard",
        syntax: "[ <length-percentage> | left | center | right ]#",
        relevance: 0,
        browsers: ["E18", "FF49", "FFA49", "S3.1", "SM2", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-mask-position-x"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2018-10-02",
          baseline_high_date: "2021-04-02"
        },
        description: "The -webkit-mask-position-x CSS property sets the initial horizontal position of a mask image."
      }, {
        name: "-webkit-mask-position-y",
        status: "nonstandard",
        syntax: "[ <length-percentage> | top | center | bottom ]#",
        relevance: 0,
        browsers: ["E18", "FF49", "FFA49", "S3.1", "SM2", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-mask-position-y"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2018-10-02",
          baseline_high_date: "2021-04-02"
        },
        description: "The -webkit-mask-position-y CSS property sets the initial vertical position of a mask image."
      }, {
        name: "-webkit-mask-repeat-x",
        status: "nonstandard",
        syntax: "repeat | no-repeat | space | round",
        values: [{
          name: "repeat"
        }, {
          name: "no-repeat"
        }, {
          name: "space"
        }, {
          name: "round"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-x"
        }],
        baseline: {
          status: "false"
        },
        description: "The -webkit-mask-repeat-x property specifies whether and how a mask image is repeated (tiled) horizontally."
      }, {
        name: "-webkit-mask-repeat-y",
        status: "nonstandard",
        syntax: "repeat | no-repeat | space | round",
        values: [{
          name: "repeat"
        }, {
          name: "no-repeat"
        }, {
          name: "space"
        }, {
          name: "round"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-mask-repeat-y"
        }],
        baseline: {
          status: "false"
        },
        description: "The -webkit-mask-repeat-y property specifies whether and how a mask image is repeated (tiled) vertically."
      }, {
        name: "accent-color",
        syntax: "auto | <color>",
        relevance: 51,
        browsers: ["E93", "FF92", "FFA92", "C93", "O79"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color"
        }],
        baseline: {
          status: "false"
        },
        description: "Sets the color of the elements accent"
      }, {
        name: "align-tracks",
        status: "nonstandard",
        syntax: "[ normal | <baseline-position> | <content-distribution> | <overflow-position>? <content-position> ]#",
        relevance: 0,
        description: "The align-tracks CSS property sets the alignment in the masonry axis for grid containers that have masonry in their block axis."
      }, {
        name: "alignment-baseline",
        syntax: "baseline | alphabetic | ideographic | middle | central | mathematical | text-before-edge | text-after-edge",
        values: [{
          name: "baseline",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "alphabetic",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "ideographic",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "middle",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "central",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "mathematical",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "text-before-edge",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }, {
          name: "text-after-edge",
          browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E79", "S5.1", "SM5", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/alignment-baseline"
        }],
        baseline: {
          status: "false"
        },
        description: "The alignment-baseline CSS property specifies the specific baseline used to align the box's text and inline-level contents. Baseline alignment is the relationship among the baselines of multiple alignment subjects within an alignment context. When performing baseline alignment, the alignment-baseline property value specifies which baseline of the box is aligned to the corresponding baseline of its alignment context."
      }, {
        name: "anchor-name",
        syntax: "none | <dashed-ident>#",
        relevance: 50,
        browsers: ["E125", "FF147", "FFA147", "S26", "SM26", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "The anchor-name property declares that an element is an anchor element, and gives it a list of anchor names to be targeted by."
      }, {
        name: "anchor-scope",
        syntax: "none | all | <dashed-ident>#",
        relevance: 50,
        browsers: ["E131", "FF147", "FFA147", "S26", "SM26", "C131", "CA131", "O116"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        },
        description: "This property scopes the specified anchor names, and lookups for these anchor names, to this element\u2019s subtree"
      }, {
        name: "animation-composition",
        syntax: "<single-animation-composition>#",
        relevance: 50,
        browsers: ["E112", "FF115", "FFA115", "S16", "SM16", "C112", "CA112", "O98"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-composition"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-07-04",
          baseline_high_date: "2026-01-04"
        },
        description: "The composite operation to use when multiple animations affect the same property."
      }, {
        name: "animation-range",
        syntax: "[ <'animation-range-start'> <'animation-range-end'>? ]#",
        relevance: 51,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range"
        }],
        baseline: {
          status: "false"
        },
        description: "The animation-range CSS shorthand property is used to set the start and end of an animation's attachment range along its timeline, i.e. where along the timeline an animation will start and end."
      }, {
        name: "animation-range-end",
        syntax: "[ normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-end"
        }],
        baseline: {
          status: "false"
        },
        description: "The animation-range-end CSS property is used to set the end of an animation's attachment range along its timeline, i.e. where along the timeline an animation will end."
      }, {
        name: "animation-range-start",
        syntax: "[ normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-start"
        }],
        baseline: {
          status: "false"
        },
        description: "The animation-range-start CSS property is used to set the start of an animation's attachment range along its timeline, i.e. where along the timeline an animation will start."
      }, {
        name: "animation-timeline",
        syntax: "<single-animation-timeline>#",
        relevance: 51,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies the names of one or more @scroll-timeline at-rules to describe the element's scroll animations."
      }, {
        name: "animation-trigger",
        syntax: "[ none | [ <dashed-ident> <animation-action>+ ]+ ]#",
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "appearance",
        syntax: "none | auto | <compat-auto> | <compat-special>",
        relevance: 73,
        browsers: ["E84", "FF80", "FFA80", "S15.4", "SM15.4", "C84", "CA84", "O70"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "Changes the appearance of buttons and other controls to resemble native controls."
      }, {
        name: "aspect-ratio",
        syntax: "auto || <ratio>",
        relevance: 67,
        browsers: ["E88", "FF89", "FFA89", "S15", "SM15", "C88", "CA88", "O74"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The aspect-ratio   CSS property sets a preferred aspect ratio for the box, which will be used in the calculation of auto sizes and some other layout functions."
      }, {
        name: "backdrop-filter",
        syntax: "none | <filter-value-list>",
        relevance: 66,
        browsers: ["E79", "FF103", "FFA103", "S18", "SM18", "C76", "CA76", "O63"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-09-16"
        },
        description: "The backdrop-filter CSS property lets you apply graphical effects such as blurring or color shifting to the area behind an element. Because it applies to everything behind the element, to see the effect you must make the element or its background at least partially transparent."
      }, {
        name: "baseline-shift",
        syntax: "<length-percentage> | sub | super | baseline",
        relevance: 50,
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift"
        }],
        baseline: {
          status: "false"
        },
        description: "Allows repositioning of the dominant-baseline relative to the dominant-baseline of the parent text content element. The shifted object might be a sub- or superscript."
      }, {
        name: "baseline-source",
        syntax: "auto | first | last",
        values: [{
          name: "auto",
          browsers: ["E111", "FF115", "FFA115", "C111", "CA111", "O97"],
          baseline: {
            status: "false"
          }
        }, {
          name: "first",
          browsers: ["E111", "FF115", "FFA115", "C111", "CA111", "O97"],
          baseline: {
            status: "false"
          }
        }, {
          name: "last",
          browsers: ["E111", "FF115", "FFA115", "C111", "CA111", "O97"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E111", "FF115", "FFA115", "C111", "CA111", "O97"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-source"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "border-block",
        syntax: "<'border-block-start'>",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-block CSS property is a shorthand property for setting the individual logical block border property values in a single place in the style sheet."
      }, {
        name: "border-block-color",
        syntax: "<'border-top-color'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-block-color CSS property defines the color of the logical block borders of an element, which maps to a physical border color depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-color and border-bottom-color, or border-right-color and border-left-color property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-block-style",
        syntax: "<'border-top-style'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-block-style CSS property defines the style of the logical block borders of an element, which maps to a physical border style depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-style and border-bottom-style, or border-left-style and border-right-style properties depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-block-width",
        syntax: "<'border-top-width'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-block-width CSS property defines the width of the logical block borders of an element, which maps to a physical border width depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-width and border-bottom-width, or border-left-width, and border-right-width property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-end-end-radius",
        syntax: "<'border-top-left-radius'>",
        relevance: 56,
        browsers: ["E89", "FF66", "FFA66", "S15", "SM15", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The border-end-end-radius CSS property defines a logical border radius on an element, which maps to a physical border radius that depends on on the element's writing-mode, direction, and text-orientation."
      }, {
        name: "border-end-start-radius",
        syntax: "<'border-top-left-radius'>",
        relevance: 56,
        browsers: ["E89", "FF66", "FFA66", "S15", "SM15", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The border-end-start-radius CSS property defines a logical border radius on an element, which maps to a physical border radius depending on the element's writing-mode, direction, and text-orientation."
      }, {
        name: "border-inline",
        syntax: "<'border-block-start'>",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-inline CSS property is a shorthand property for setting the individual logical inline border property values in a single place in the style sheet."
      }, {
        name: "border-inline-color",
        syntax: "<'border-top-color'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-inline-color CSS property defines the color of the logical inline borders of an element, which maps to a physical border color depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-color and border-bottom-color, or border-right-color and border-left-color property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-inline-style",
        syntax: "<'border-top-style'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-inline-style CSS property defines the style of the logical inline borders of an element, which maps to a physical border style depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-style and border-bottom-style, or border-left-style and border-right-style properties depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-inline-width",
        syntax: "<'border-top-width'>{1,2}",
        relevance: 50,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The border-inline-width CSS property defines the width of the logical inline borders of an element, which maps to a physical border width depending on the element's writing mode, directionality, and text orientation. It corresponds to the border-top-width and border-bottom-width, or border-left-width, and border-right-width property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "border-start-end-radius",
        syntax: "<'border-top-left-radius'>",
        relevance: 56,
        browsers: ["E89", "FF66", "FFA66", "S15", "SM15", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The border-start-end-radius CSS property defines a logical border radius on an element, which maps to a physical border radius depending on the element's writing-mode, direction, and text-orientation."
      }, {
        name: "border-start-start-radius",
        syntax: "<'border-top-left-radius'>",
        relevance: 56,
        browsers: ["E89", "FF66", "FFA66", "S15", "SM15", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-09-20",
          baseline_high_date: "2024-03-20"
        },
        description: "The border-start-start-radius CSS property defines a logical border radius on an element, which maps to a physical border radius that depends on the element's writing-mode, direction, and text-orientation."
      }, {
        name: "box-align",
        status: "obsolete",
        syntax: "start | center | end | baseline | stretch",
        values: [{
          name: "start"
        }, {
          name: "center"
        }, {
          name: "end"
        }, {
          name: "baseline"
        }, {
          name: "stretch"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-align"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-align CSS property specifies how an element aligns its contents across its layout in a perpendicular direction. The effect of the property is only visible if there is extra space in the box."
      }, {
        name: "box-direction",
        status: "obsolete",
        syntax: "normal | reverse | inherit",
        values: [{
          name: "normal"
        }, {
          name: "reverse"
        }, {
          name: "inherit"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-direction"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-direction CSS property specifies whether a box lays out its contents normally (from the top or left edge), or in reverse (from the bottom or right edge)."
      }, {
        name: "box-flex",
        status: "obsolete",
        syntax: "<number>",
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-flex"
        }],
        baseline: {
          status: "false"
        },
        description: "The -moz-box-flex and -webkit-box-flex CSS properties specify how a -moz-box or -webkit-box grows to fill the box that contains it, in the direction of the containing box's layout."
      }, {
        name: "box-flex-group",
        status: "obsolete",
        syntax: "<integer>",
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-flex-group"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-flex-group CSS property assigns the flexbox's child elements to a flex group."
      }, {
        name: "box-lines",
        status: "obsolete",
        syntax: "single | multiple",
        values: [{
          name: "single"
        }, {
          name: "multiple"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-lines"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-lines CSS property determines whether the box may have a single or multiple lines (rows for horizontally oriented boxes, columns for vertically oriented boxes)."
      }, {
        name: "box-ordinal-group",
        status: "obsolete",
        syntax: "<integer>",
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-ordinal-group"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-ordinal-group CSS property assigns the flexbox's child elements to an ordinal group."
      }, {
        name: "box-orient",
        status: "obsolete",
        syntax: "horizontal | vertical | inline-axis | block-axis | inherit",
        values: [{
          name: "horizontal"
        }, {
          name: "vertical"
        }, {
          name: "inline-axis"
        }, {
          name: "block-axis"
        }, {
          name: "inherit"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-orient"
        }],
        baseline: {
          status: "false"
        },
        description: "The box-orient CSS property specifies whether an element lays out its contents horizontally or vertically."
      }, {
        name: "box-pack",
        status: "obsolete",
        syntax: "start | center | end | justify",
        values: [{
          name: "start"
        }, {
          name: "center"
        }, {
          name: "end"
        }, {
          name: "justify"
        }],
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-pack"
        }],
        baseline: {
          status: "false"
        },
        description: "The -moz-box-pack and -webkit-box-pack CSS properties specify how a -moz-box or -webkit-box packs its contents in the direction of its layout. The effect of this is only visible if there is extra space in the box."
      }, {
        name: "caret",
        syntax: "<'caret-color'> || <'caret-animation'> || <'caret-shape'>",
        relevance: 50,
        description: "Shorthand for setting caret-color and caret-shape."
      }, {
        name: "caret-animation",
        syntax: "auto | manual",
        values: [{
          name: "auto",
          browsers: ["E140", "C140", "CA140", "O124"],
          baseline: {
            status: "false"
          }
        }, {
          name: "manual",
          browsers: ["E140", "C140", "CA140", "O124"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E140", "C140", "CA140", "O124"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-animation"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "caret-shape",
        syntax: "auto | bar | block | underscore",
        values: [{
          name: "auto",
          browsers: ["E144", "C144", "CA144"],
          baseline: {
            status: "false"
          }
        }, {
          name: "bar",
          browsers: ["E144", "C144", "CA144"],
          baseline: {
            status: "false"
          }
        }, {
          name: "block",
          browsers: ["E144", "C144", "CA144"],
          baseline: {
            status: "false"
          }
        }, {
          name: "underscore",
          browsers: ["E144", "C144", "CA144"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E144", "C144", "CA144"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-shape"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies the desired shape of the text insertion caret."
      }, {
        name: "color-scheme",
        syntax: "normal | [ light | dark | <custom-ident> ]+ && only?",
        relevance: 58,
        browsers: ["E81", "FF96", "FFA96", "S13", "SM13", "C81", "CA81", "O68"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-01-11",
          baseline_high_date: "2024-07-11"
        },
        description: "The color-scheme CSS property allows an element to indicate which color schemes it can comfortably be rendered in."
      }, {
        name: "column-height",
        syntax: "auto | <length [0,\u221E]>",
        relevance: 50,
        browsers: ["E145", "C145", "CA145"],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "column-wrap",
        syntax: "auto | nowrap | wrap",
        values: [{
          name: "auto",
          browsers: ["E145", "C145", "CA145"],
          baseline: {
            status: "false"
          }
        }, {
          name: "nowrap",
          browsers: ["E145", "C145", "CA145"],
          baseline: {
            status: "false"
          }
        }, {
          name: "wrap",
          browsers: ["E145", "C145", "CA145"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E145", "C145", "CA145"],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "contain-intrinsic-block-size",
        syntax: "auto? [ none | <length> ]",
        relevance: 50,
        browsers: ["E95", "FF107", "FFA107", "S17", "SM17", "C95", "CA95", "O81"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-block-size"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Block size of an element when the element is subject to size containment."
      }, {
        name: "contain-intrinsic-height",
        syntax: "auto? [ none | <length> ]",
        relevance: 50,
        browsers: ["E95", "FF107", "FFA107", "S17", "SM17", "C95", "CA95", "O81"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-height"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Height of an element when the element is subject to size containment."
      }, {
        name: "contain-intrinsic-inline-size",
        syntax: "auto? [ none | <length> ]",
        relevance: 50,
        browsers: ["E95", "FF107", "FFA107", "S17", "SM17", "C95", "CA95", "O81"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-inline-size"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Inline size of an element when the element is subject to size containment."
      }