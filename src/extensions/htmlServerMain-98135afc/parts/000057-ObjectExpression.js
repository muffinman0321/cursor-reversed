{
        name: "-webkit-perspective",
        browsers: ["C", "S4"],
        values: [{
          name: "none",
          description: "No perspective transform is applied."
        }],
        relevance: 50,
        description: "Applies the same transform as the perspective(<number>) transform function, except that it applies only to the positioned or transformed children of the element, not to the transform on the element itself.",
        restrictions: ["length"]
      }, {
        name: "-webkit-perspective-origin",
        browsers: ["C", "S4"],
        relevance: 50,
        description: "Establishes the origin for the perspective property. It effectively sets the X and Y position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "-webkit-region-fragment",
        browsers: ["S7"],
        values: [{
          name: "auto",
          description: "Content flows as it would in a regular content box."
        }, {
          name: "break",
          description: "If the content fits within the CSS Region, then this property has no effect."
        }],
        relevance: 50,
        description: "The 'region-fragment' property controls the behavior of the last region associated with a named flow.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-tap-highlight-color",
        browsers: ["E12", "SM4", "C16", "CA18", "O15"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color"
        }],
        baseline: {
          status: "false"
        },
        restrictions: ["color"]
      }, {
        name: "-webkit-text-fill-color",
        browsers: ["E12", "FF49", "FFA49", "S3", "SM2", "C1", "CA18", "O15"],
        syntax: "<color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-fill-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-09-20",
          baseline_high_date: "2019-03-20"
        },
        restrictions: ["color"]
      }, {
        name: "-webkit-text-size-adjust",
        browsers: ["E", "C", "S3"],
        values: [{
          name: "auto",
          description: "Renderers must use the default size adjustment when displaying on a small device."
        }, {
          name: "none",
          description: "Renderers must not do size adjustment when displaying on a small device."
        }],
        relevance: 50,
        description: "Specifies a size adjustment for displaying text content in mobile browsers.",
        restrictions: ["percentage"]
      }, {
        name: "-webkit-text-stroke",
        browsers: ["E15", "FF49", "FFA49", "S3", "SM2", "C4", "CA18", "O15"],
        syntax: "<length> || <color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-stroke"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        restrictions: ["length", "line-width", "color", "percentage"]
      }, {
        name: "-webkit-text-stroke-color",
        browsers: ["E15", "FF49", "FFA49", "S3", "SM2", "C1", "CA18", "O15"],
        syntax: "<color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        restrictions: ["color"]
      }, {
        name: "-webkit-text-stroke-width",
        browsers: ["E15", "FF49", "FFA49", "S3", "SM2", "C1", "CA18", "O15"],
        syntax: "<length>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        restrictions: ["length", "line-width", "percentage"]
      }, {
        name: "-webkit-touch-callout",
        browsers: ["SM2"],
        values: [{
          name: "none"
        }],
        status: "nonstandard",
        syntax: "default | none",
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-touch-callout"
        }],
        baseline: {
          status: "false"
        },
        restrictions: ["enum"]
      }, {
        name: "-webkit-transform",
        browsers: ["C", "O12", "S3.1"],
        values: [{
          name: "matrix()",
          description: "Specifies a 2D transformation in the form of a transformation matrix of six values. matrix(a,b,c,d,e,f) is equivalent to applying the transformation matrix [a b c d e f]"
        }, {
          name: "matrix3d()",
          description: "Specifies a 3D transformation as a 4x4 homogeneous matrix of 16 values in column-major order."
        }, {
          name: "none"
        }, {
          name: "perspective()",
          description: "Specifies a perspective projection matrix."
        }, {
          name: "rotate()",
          description: "Specifies a 2D rotation by the angle specified in the parameter about the origin of the element, as defined by the transform-origin property."
        }, {
          name: "rotate3d()",
          description: "Specifies a clockwise 3D rotation by the angle specified in last parameter about the [x,y,z] direction vector described by the first 3 parameters."
        }, {
          name: "rotateX('angle')",
          description: "Specifies a clockwise rotation by the given angle about the X axis."
        }, {
          name: "rotateY('angle')",
          description: "Specifies a clockwise rotation by the given angle about the Y axis."
        }, {
          name: "rotateZ('angle')",
          description: "Specifies a clockwise rotation by the given angle about the Z axis."
        }, {
          name: "scale()",
          description: "Specifies a 2D scale operation by the [sx,sy] scaling vector described by the 2 parameters. If the second parameter is not provided, it is takes a value equal to the first."
        }, {
          name: "scale3d()",
          description: "Specifies a 3D scale operation by the [sx,sy,sz] scaling vector described by the 3 parameters."
        }, {
          name: "scaleX()",
          description: "Specifies a scale operation using the [sx,1] scaling vector, where sx is given as the parameter."
        }, {
          name: "scaleY()",
          description: "Specifies a scale operation using the [sy,1] scaling vector, where sy is given as the parameter."
        }, {
          name: "scaleZ()",
          description: "Specifies a scale operation using the [1,1,sz] scaling vector, where sz is given as the parameter."
        }, {
          name: "skew()",
          description: "Specifies a skew transformation along the X and Y axes. The first angle parameter specifies the skew on the X axis. The second angle parameter specifies the skew on the Y axis. If the second parameter is not given then a value of 0 is used for the Y angle (ie: no skew on the Y axis)."
        }, {
          name: "skewX()",
          description: "Specifies a skew transformation along the X axis by the given angle."
        }, {
          name: "skewY()",
          description: "Specifies a skew transformation along the Y axis by the given angle."
        }, {
          name: "translate()",
          description: "Specifies a 2D translation by the vector [tx, ty], where tx is the first translation-value parameter and ty is the optional second translation-value parameter."
        }, {
          name: "translate3d()",
          description: "Specifies a 3D translation by the vector [tx,ty,tz], with tx, ty and tz being the first, second and third translation-value parameters respectively."
        }, {
          name: "translateX()",
          description: "Specifies a translation by the given amount in the X direction."
        }, {
          name: "translateY()",
          description: "Specifies a translation by the given amount in the Y direction."
        }, {
          name: "translateZ()",
          description: "Specifies a translation by the given amount in the Z direction. Note that percentage values are not allowed in the translateZ translation-value, and if present are evaluated as 0."
        }],
        relevance: 50,
        description: "A two-dimensional transformation is applied to an element through the 'transform' property. This property contains a list of transform functions similar to those allowed by SVG.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-transform-origin",
        browsers: ["C", "O15", "S3.1"],
        relevance: 50,
        description: "Establishes the origin of transformation for an element.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "-webkit-transform-origin-x",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "The x coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-webkit-transform-origin-y",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "The y coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-webkit-transform-origin-z",
        browsers: ["E79", "S4", "SM3.2", "C2", "CA18", "O15"],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "The z coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-webkit-transform-style",
        browsers: ["C", "S4"],
        values: [{
          name: "flat",
          description: "All children of this element are rendered flattened into the 2D plane of the element."
        }],
        relevance: 50,
        description: "Defines how nested elements are rendered in 3D space.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-transition",
        browsers: ["C", "O12", "S5"],
        values: [{
          name: "all",
          description: "Every property that is able to undergo a transition will do so."
        }, {
          name: "none",
          description: "No property will transition."
        }],
        relevance: 50,
        description: "Shorthand property combines four of the transition properties into a single property.",
        restrictions: ["time", "property", "timing-function", "enum"]
      }, {
        name: "-webkit-transition-delay",
        browsers: ["C", "O12", "S5"],
        relevance: 50,
        description: "Defines when the transition will start. It allows a transition to begin execution some period of time from when it is applied.",
        restrictions: ["time"]
      }, {
        name: "-webkit-transition-duration",
        browsers: ["C", "O12", "S5"],
        relevance: 50,
        description: "Specifies how long the transition from the old value to the new value should take.",
        restrictions: ["time"]
      }, {
        name: "-webkit-transition-property",
        browsers: ["C", "O12", "S5"],
        values: [{
          name: "all",
          description: "Every property that is able to undergo a transition will do so."
        }, {
          name: "none",
          description: "No property will transition."
        }],
        relevance: 50,
        description: "Specifies the name of the CSS property to which the transition is applied.",
        restrictions: ["property"]
      }, {
        name: "-webkit-transition-timing-function",
        browsers: ["C", "O12", "S5"],
        relevance: 50,
        description: "Describes how the intermediate values used during a transition will be calculated.",
        restrictions: ["timing-function"]
      }, {
        name: "-webkit-user-drag",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "auto"
        }, {
          name: "element"
        }, {
          name: "none"
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        restrictions: ["enum"]
      }, {
        name: "-webkit-user-modify",
        browsers: ["C", "S3"],
        values: [{
          name: "read-only"
        }, {
          name: "read-write"
        }, {
          name: "read-write-plaintext-only"
        }],
        status: "nonstandard",
        syntax: "read-only | read-write | read-write-plaintext-only",
        relevance: 0,
        description: "Determines whether a user can edit the content of an element.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-user-select",
        browsers: ["C", "S3"],
        values: [{
          name: "auto"
        }, {
          name: "none"
        }, {
          name: "text"
        }],
        status: "nonstandard",
        syntax: "auto | text | none | all",
        relevance: 0,
        description: "Controls the appearance of selection.",
        restrictions: ["enum"]
      }, {
        name: "widows",
        browsers: ["E12", "S1.3", "SM1", "C25", "CA25", "IE8", "O9.2"],
        syntax: "<integer>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/widows"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies the minimum number of line boxes of a block container that must be left in a fragment after a break.",
        restrictions: ["integer"]
      }, {
        name: "width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The width depends on the values of other properties."
        }, {
          name: "fit-content",
          browsers: ["E79", "FF94", "FFA94", "S11", "SM11", "C46", "CA46", "O33"],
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
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O33"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the min-content inline size or min-content block size, as appropriate to the writing mode."
        }],
        syntax: "auto | <length-percentage [0,\u221E]> | min-content | max-content | fit-content | fit-content(<length-percentage [0,\u221E]>) | <calc-size()> | <anchor-size()>",
        relevance: 96,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the width of the content area, padding area or border area (depending on 'box-sizing') of certain boxes.",
        restrictions: ["length", "percentage"]
      }, {
        name: "will-change",
        browsers: ["E79", "FF36", "FFA36", "S9.1", "SM9.3", "C36", "CA36", "O23"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF36", "FFA36", "S9.1", "SM9.3", "C36", "CA36", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Expresses no particular intent."
        }, {
          name: "contents",
          browsers: ["E79", "FF36", "FFA36", "S9.1", "SM9.3", "C36", "CA36", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the author expects to animate or change something about the element's contents in the near future."
        }, {
          name: "scroll-position",
          browsers: ["E79", "FF36", "FFA36", "S9.1", "SM9.3", "C36", "CA36", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the author expects to animate or change the scroll position of the element in the near future."
        }],
        syntax: "auto | <animateable-feature>#",
        relevance: 68,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Provides a rendering hint to the user agent, stating what kinds of changes the author expects to perform on the element.",
        restrictions: ["enum", "identifier"]
      }, {
        name: "word-break",
        browsers: ["E12", "FF15", "FFA15", "S3", "SM2", "C1", "CA18", "IE5.5", "O15"],
        values: [{
          name: "break-all",
          browsers: ["E12", "FF15", "FFA15", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lines may break between any two grapheme clusters for non-CJK scripts."
        }, {
          name: "keep-all",
          browsers: ["E12", "FF15", "FFA15", "S9", "SM9", "C44", "CA44", "IE5.5", "O31"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-09-30",
            baseline_high_date: "2018-03-30"
          },
          description: "Block characters can no longer create implied break points."
        }, {
          name: "normal",
          browsers: ["E12", "FF15", "FFA15", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Breaks non-CJK scripts according to their own rules."
        }],
        syntax: "normal | break-all | keep-all | break-word | auto-phrase",
        relevance: 78,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies line break opportunities for non-CJK scripts.",
        restrictions: ["enum"]
      }, {
        name: "word-spacing",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
        values: [{
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O3.5"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No additional spacing is applied. Computes to zero."
        }],
        syntax: "normal | <length>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: 'Specifies additional spacing between "words".',
        restrictions: ["length", "percentage"]
      }, {
        name: "word-wrap",
        values: [{
          name: "break-word",
          description: "An otherwise unbreakable sequence of characters may be broken at an arbitrary point if there are no otherwise-acceptable break points in the line."
        }, {
          name: "normal",
          description: "Lines may break only at allowed break points."
        }],
        syntax: "normal | break-word",
        relevance: 50,
        description: "Specifies whether the UA may break within a word to prevent overflow when an otherwise-unbreakable string is too long to fit.",
        restrictions: ["enum"]
      }, {
        name: "writing-mode",
        browsers: ["E12", "FF41", "FFA41", "S10.1", "SM10.3", "C48", "CA48", "IE9", "O35"],
        values: [{
          name: "horizontal-tb",
          browsers: ["E12", "FF43", "FFA43", "S9", "SM9", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-01-26",
            baseline_high_date: "2018-07-26"
          },
          description: "Top-to-bottom block flow direction. The writing mode is horizontal."
        }, {
          name: "sideways-lr",
          browsers: ["E132", "FF43", "FFA43", "S18.4", "SM18.4", "C132", "CA132", "O117"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-03-31"
          },
          description: "Left-to-right block flow direction. The writing mode is vertical, while the typographic mode is horizontal."
        }, {
          name: "sideways-rl",
          browsers: ["E132", "FF43", "FFA43", "S18.4", "SM18.4", "C132", "CA132", "O117"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-03-31"
          },
          description: "Right-to-left block flow direction. The writing mode is vertical, while the typographic mode is horizontal."
        }, {
          name: "vertical-lr",
          browsers: ["E12", "FF43", "FFA43", "S9", "SM9", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-01-26",
            baseline_high_date: "2018-07-26"
          },
          description: "Left-to-right block flow direction. The writing mode is vertical."
        }, {
          name: "vertical-rl",
          browsers: ["E12", "FF43", "FFA43", "S9", "SM9", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-01-26",
            baseline_high_date: "2018-07-26"
          },
          description: "Right-to-left block flow direction. The writing mode is vertical."
        }],
        syntax: "horizontal-tb | vertical-rl | vertical-lr | sideways-rl | sideways-lr",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-03-27",
          baseline_high_date: "2019-09-27"
        },
        description: "This is a shorthand property for both 'direction' and 'block-progression'.",
        restrictions: ["enum"]
      }, {
        name: "z-index",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The stack level of the generated box in the current stacking context is 0. The box does not establish a new stacking context unless it is the root element."
        }],
        syntax: "auto | <integer>",
        relevance: 92,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "For a positioned box, the 'z-index' property specifies the stack level of the box in the current stacking context and whether the box establishes a local stacking context.",
        restrictions: ["integer"]
      }, {
        name: "zoom",
        browsers: ["E12", "FF126", "FFA126", "S3.1", "SM3", "C1", "CA18", "IE5.5", "O15"],
        values: [{
          name: "normal"
        }],
        syntax: "normal | reset | <number [0,\u221E]> || <percentage [0,\u221E]>",
        relevance: 63,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/zoom"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-05-14"
        },
        description: "Non-standard. Specifies the magnification scale of the object. See 'transform: scale()' for a standards-based alternative.",
        restrictions: ["enum", "integer", "number", "percentage"]
      }, {
        name: "-ms-ime-align",
        status: "nonstandard",
        syntax: "auto | after",
        values: [{
          name: "auto"
        }, {
          name: "after"
        }],
        relevance: 0,
        description: "Aligns the Input Method Editor (IME) candidate window box relative to the element on which the IME composition is active."
      }, {
        name: "-moz-binding",
        status: "nonstandard",
        syntax: "<url> | none",
        relevance: 0,
        description: "The -moz-binding CSS property is used by Mozilla-based applications to attach an XBL binding to a DOM element."
      }, {
        name: "-moz-context-properties",
        status: "nonstandard",
        syntax: "none | [ fill | fill-opacity | stroke | stroke-opacity ]#",
        relevance: 0,
        description: `If you reference an SVG image in a webpage (such as with the <img> element or as a background image), the SVG image can coordinate with the embedding element (its context) to have the image adopt property values set on the embedding element. To do this the embedding element needs to list the properties that are to be made available to the image by listing them as values of the -moz-context-properties property, and the image needs to opt in to using those properties by using values such as the context-fill value.

This feature is available since Firefox 55, but is only currently supported with SVG images loaded via chrome:// or resource:// URLs. To experiment with the feature in SVG on the Web it is necessary to set the svg.context-properties.content.enabled pref to true.`
      }, {
        name: "-moz-float-edge",
        status: "obsolete",
        syntax: "border-box | content-box | margin-box | padding-box",
        values: [{
          name: "border-box"
        }, {
          name: "content-box"
        }, {
          name: "margin-box"
        }, {
          name: "padding-box"
        }],
        relevance: 0,
        browsers: ["FF1", "FFA4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-float-edge"
        }],
        baseline: {
          status: "false"
        },
        description: "The non-standard -moz-float-edge CSS property specifies whether the height and width properties of the element include the margin, border, or padding thickness."
      }, {
        name: "-moz-force-broken-image-icon",
        status: "obsolete",
        syntax: "0 | 1",
        values: [{
          name: "0"
        }, {
          name: "1"
        }],
        relevance: 0,
        browsers: ["FF1", "FFA4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-force-broken-image-icon"
        }],
        baseline: {
          status: "false"
        },
        description: "The -moz-force-broken-image-icon extended CSS property can be used to force the broken image icon to be shown even when a broken image has an alt attribute."
      }, {
        name: "-moz-orient",
        status: "nonstandard",
        syntax: "inline | block | horizontal | vertical",
        values: [{
          name: "inline",
          browsers: ["FF40", "FFA40"],
          baseline: {
            status: "false"
          }
        }, {
          name: "block",
          browsers: ["FF40", "FFA40"],
          baseline: {
            status: "false"
          }
        }, {
          name: "horizontal"
        }, {
          name: "vertical"
        }],
        relevance: 0,
        browsers: ["FF6", "FFA6"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-orient"
        }],
        baseline: {
          status: "false"
        },
        description: "The -moz-orient CSS property specifies the orientation of the element to which it's applied."
      }, {
        name: "-moz-outline-radius",
        status: "nonstandard",
        syntax: "<outline-radius>{1,4} [ / <outline-radius>{1,4} ]?",
        relevance: 0,
        description: "In Mozilla applications like Firefox, the -moz-outline-radius CSS property can be used to give an element's outline rounded corners."
      }, {
        name: "-moz-outline-radius-bottomleft",
        status: "nonstandard",
        syntax: "<outline-radius>",
        relevance: 0,
        description: "In Mozilla applications, the -moz-outline-radius-bottomleft CSS property can be used to round the bottom-left corner of an element's outline."
      }, {
        name: "-moz-outline-radius-bottomright",
        status: "nonstandard",
        syntax: "<outline-radius>",
        relevance: 0,
        description: "In Mozilla applications, the -moz-outline-radius-bottomright CSS property can be used to round the bottom-right corner of an element's outline."
      }, {
        name: "-moz-outline-radius-topleft",
        status: "nonstandard",
        syntax: "<outline-radius>",
        relevance: 0,
        description: "In Mozilla applications, the -moz-outline-radius-topleft CSS property can be used to round the top-left corner of an element's outline."
      }, {
        name: "-moz-outline-radius-topright",
        status: "nonstandard",
        syntax: "<outline-radius>",
        relevance: 0,
        description: "In Mozilla applications, the -moz-outline-radius-topright CSS property can be used to round the top-right corner of an element's outline."
      }, {
        name: "-moz-stack-sizing",
        status: "nonstandard",
        syntax: "ignore | stretch-to-fit",
        values: [{
          name: "ignore"
        }, {
          name: "stretch-to-fit"
        }],
        relevance: 0,
        description: "-moz-stack-sizing is an extended CSS property. Normally, a stack will change its size so that all of its child elements are completely visible. For example, moving a child of the stack far to the right will widen the stack so the child remains visible."
      }, {
        name: "-moz-text-blink",
        status: "nonstandard",
        syntax: "none | blink",
        values: [{
          name: "none"
        }, {
          name: "blink"
        }],
        relevance: 0,
        description: "The -moz-text-blink non-standard Mozilla CSS extension specifies the blink mode."
      }, {
        name: "-moz-user-input",
        status: "obsolete",
        syntax: "auto | none | enabled | disabled",
        values: [{
          name: "auto",
          baseline: {
            status: "false"
          }
        }, {
          name: "none",
          baseline: {
            status: "false"
          }
        }, {
          name: "enabled"
        }, {
          name: "disabled"
        }],
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-user-input"
        }],
        baseline: {
          status: "false"
        },
        description: "In Mozilla applications, -moz-user-input determines if an element will accept user input."
      }, {
        name: "-moz-user-modify",
        status: "nonstandard",
        syntax: "read-only | read-write | write-only",
        values: [{
          name: "read-only"
        }, {
          name: "read-write"
        }, {
          name: "write-only"
        }],
        relevance: 0,
        description: "The -moz-user-modify property has no effect. It was originally planned to determine whether or not the content of an element can be edited by a user."
      }, {
        name: "-moz-window-dragging",
        status: "nonstandard",
        syntax: "drag | no-drag",
        values: [{
          name: "drag"
        }, {
          name: "no-drag"
        }],
        relevance: 0,
        description: "The -moz-window-dragging CSS property specifies whether a window is draggable or not. It only works in Chrome code, and only on Mac OS X."
      }, {
        name: "-moz-window-shadow",
        status: "nonstandard",
        syntax: "default | menu | tooltip | sheet | none",
        values: [{
          name: "default"
        }, {
          name: "menu"
        }, {
          name: "tooltip"
        }, {
          name: "sheet"
        }, {
          name: "none"
        }],
        relevance: 0,
        description: "The -moz-window-shadow CSS property specifies whether a window will have a shadow. It only works on Mac OS X."
      }, {
        name: "-webkit-border-before",
        status: "nonstandard",
        syntax: "<'border-width'> || <'border-style'> || <color>",
        relevance: 0,
        browsers: ["E79", "S5.1", "SM5", "C8", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-border-before"
        }],
        baseline: {
          status: "false"
        },
        description: "The -webkit-border-before CSS property is a shorthand property for setting the individual logical block start border property values in a single place in the style sheet."
      }, {
        name: "-webkit-border-before-color",
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "The -webkit-border-before-color CSS property sets the color of the individual logical block start border in a single place in the style sheet."
      }, {
        name: "-webkit-border-before-style",
        status: "nonstandard",
        syntax: "<'border-style'>",
        relevance: 0,
        description: "The -webkit-border-before-style CSS property sets the style of the individual logical block start border in a single place in the style sheet."
      }, {
        name: "-webkit-border-before-width",
        status: "nonstandard",
        syntax: "<'border-width'>",
        relevance: 0,
        description: "The -webkit-border-before-width CSS property sets the width of the individual logical block start border in a single place in the style sheet."
      }