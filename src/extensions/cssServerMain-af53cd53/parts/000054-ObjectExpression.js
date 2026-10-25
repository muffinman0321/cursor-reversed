{
        name: "-ms-writing-mode",
        browsers: ["IE8"],
        values: [{
          name: "bt-lr"
        }, {
          name: "bt-rl"
        }, {
          name: "lr-bt"
        }, {
          name: "lr-tb"
        }, {
          name: "rl-bt"
        }, {
          name: "rl-tb"
        }, {
          name: "tb-lr"
        }, {
          name: "tb-rl"
        }],
        relevance: 50,
        description: "Shorthand property for both 'direction' and 'block-progression'.",
        restrictions: ["enum"]
      }, {
        name: "-ms-zoom",
        browsers: ["IE8"],
        values: [{
          name: "normal"
        }],
        relevance: 50,
        description: "Sets or retrieves the magnification scale of the object.",
        restrictions: ["enum", "integer", "number", "percentage"]
      }, {
        name: "-ms-zoom-animation",
        browsers: ["IE10"],
        values: [{
          name: "default"
        }, {
          name: "none"
        }],
        relevance: 50,
        description: "Gets or sets a value that indicates whether an animation is used when zooming.",
        restrictions: ["enum"]
      }, {
        name: "nav-down",
        browsers: ["O9.5"],
        values: [{
          name: "auto",
          description: "The user agent automatically determines which element to navigate the focus to in response to directional navigational input."
        }, {
          name: "current",
          description: "Indicates that the user agent should target the frame that the element is in."
        }, {
          name: "root",
          description: "Indicates that the user agent should target the full window."
        }],
        relevance: 50,
        description: "Provides an way to control directional focus navigation.",
        restrictions: ["enum", "identifier", "string"]
      }, {
        name: "nav-index",
        browsers: ["O9.5"],
        values: [{
          name: "auto",
          description: "The element's sequential navigation order is assigned automatically by the user agent."
        }],
        relevance: 50,
        description: "Provides an input-method-neutral way of specifying the sequential navigation order (also known as 'tabbing order').",
        restrictions: ["number"]
      }, {
        name: "nav-left",
        browsers: ["O9.5"],
        values: [{
          name: "auto",
          description: "The user agent automatically determines which element to navigate the focus to in response to directional navigational input."
        }, {
          name: "current",
          description: "Indicates that the user agent should target the frame that the element is in."
        }, {
          name: "root",
          description: "Indicates that the user agent should target the full window."
        }],
        relevance: 50,
        description: "Provides an way to control directional focus navigation.",
        restrictions: ["enum", "identifier", "string"]
      }, {
        name: "nav-right",
        browsers: ["O9.5"],
        values: [{
          name: "auto",
          description: "The user agent automatically determines which element to navigate the focus to in response to directional navigational input."
        }, {
          name: "current",
          description: "Indicates that the user agent should target the frame that the element is in."
        }, {
          name: "root",
          description: "Indicates that the user agent should target the full window."
        }],
        relevance: 50,
        description: "Provides an way to control directional focus navigation.",
        restrictions: ["enum", "identifier", "string"]
      }, {
        name: "nav-up",
        browsers: ["O9.5"],
        values: [{
          name: "auto",
          description: "The user agent automatically determines which element to navigate the focus to in response to directional navigational input."
        }, {
          name: "current",
          description: "Indicates that the user agent should target the frame that the element is in."
        }, {
          name: "root",
          description: "Indicates that the user agent should target the full window."
        }],
        relevance: 50,
        description: "Provides an way to control directional focus navigation.",
        restrictions: ["enum", "identifier", "string"]
      }, {
        name: "negative",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<symbol> <symbol>?",
        relevance: 50,
        description: "@counter-style descriptor. Defines how to alter the representation when the counter value is negative.",
        restrictions: ["image", "identifier", "string"]
      }, {
        name: "-o-animation",
        browsers: ["O12"],
        values: [{
          name: "alternate",
          description: "The animation cycle iterations that are odd counts are played in the normal direction, and the animation cycle iterations that are even counts are played in a reverse direction."
        }, {
          name: "alternate-reverse",
          description: "The animation cycle iterations that are odd counts are played in the reverse direction, and the animation cycle iterations that are even counts are played in a normal direction."
        }, {
          name: "backwards",
          description: "The beginning property value (as defined in the first @keyframes at-rule) is applied before the animation is displayed, during the period defined by 'animation-delay'."
        }, {
          name: "both",
          description: "Both forwards and backwards fill modes are applied."
        }, {
          name: "forwards",
          description: "The final property value (as defined in the last @keyframes at-rule) is maintained after the animation completes."
        }, {
          name: "infinite",
          description: "Causes the animation to repeat forever."
        }, {
          name: "none",
          description: "No animation is performed"
        }, {
          name: "normal",
          description: "Normal playback."
        }, {
          name: "reverse",
          description: "All iterations of the animation are played in the reverse direction from the way they were specified."
        }],
        relevance: 50,
        description: "Shorthand property combines six of the animation properties into a single property.",
        restrictions: ["time", "enum", "timing-function", "identifier", "number"]
      }, {
        name: "-o-animation-delay",
        browsers: ["O12"],
        relevance: 50,
        description: "Defines when the animation will start.",
        restrictions: ["time"]
      }, {
        name: "-o-animation-direction",
        browsers: ["O12"],
        values: [{
          name: "alternate",
          description: "The animation cycle iterations that are odd counts are played in the normal direction, and the animation cycle iterations that are even counts are played in a reverse direction."
        }, {
          name: "alternate-reverse",
          description: "The animation cycle iterations that are odd counts are played in the reverse direction, and the animation cycle iterations that are even counts are played in a normal direction."
        }, {
          name: "normal",
          description: "Normal playback."
        }, {
          name: "reverse",
          description: "All iterations of the animation are played in the reverse direction from the way they were specified."
        }],
        relevance: 50,
        description: "Defines whether or not the animation should play in reverse on alternate cycles.",
        restrictions: ["enum"]
      }, {
        name: "-o-animation-duration",
        browsers: ["O12"],
        relevance: 50,
        description: "Defines the length of time that an animation takes to complete one cycle.",
        restrictions: ["time"]
      }, {
        name: "-o-animation-fill-mode",
        browsers: ["O12"],
        values: [{
          name: "backwards",
          description: "The beginning property value (as defined in the first @keyframes at-rule) is applied before the animation is displayed, during the period defined by 'animation-delay'."
        }, {
          name: "both",
          description: "Both forwards and backwards fill modes are applied."
        }, {
          name: "forwards",
          description: "The final property value (as defined in the last @keyframes at-rule) is maintained after the animation completes."
        }, {
          name: "none",
          description: "There is no change to the property value between the time the animation is applied and the time the animation begins playing or after the animation completes."
        }],
        relevance: 50,
        description: "Defines what values are applied by the animation outside the time it is executing.",
        restrictions: ["enum"]
      }, {
        name: "-o-animation-iteration-count",
        browsers: ["O12"],
        values: [{
          name: "infinite",
          description: "Causes the animation to repeat forever."
        }],
        relevance: 50,
        description: "Defines the number of times an animation cycle is played. The default value is one, meaning the animation will play from beginning to end once.",
        restrictions: ["number", "enum"]
      }, {
        name: "-o-animation-name",
        browsers: ["O12"],
        values: [{
          name: "none",
          description: "No animation is performed"
        }],
        relevance: 50,
        description: "Defines a list of animations that apply. Each name is used to select the keyframe at-rule that provides the property values for the animation.",
        restrictions: ["identifier", "enum"]
      }, {
        name: "-o-animation-play-state",
        browsers: ["O12"],
        values: [{
          name: "paused",
          description: "A running animation will be paused."
        }, {
          name: "running",
          description: "Resume playback of a paused animation."
        }],
        relevance: 50,
        description: "Defines whether the animation is running or paused.",
        restrictions: ["enum"]
      }, {
        name: "-o-animation-timing-function",
        browsers: ["O12"],
        relevance: 50,
        description: "Describes how the animation will progress over one cycle of its duration. See the 'transition-timing-function'.",
        restrictions: ["timing-function"]
      }, {
        name: "object-fit",
        browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
        values: [{
          name: "contain",
          browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The replaced content is sized to maintain its aspect ratio while fitting within the element's content box: its concrete object size is resolved as a contain constraint against the element's used width and height."
        }, {
          name: "cover",
          browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The replaced content is sized to maintain its aspect ratio while filling the element's entire content box: its concrete object size is resolved as a cover constraint against the element's used width and height."
        }, {
          name: "fill",
          browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The replaced content is sized to fill the element's content box: the object's concrete object size is the element's used width and height."
        }, {
          name: "none",
          browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The replaced content is not resized to fit inside the element's content box"
        }, {
          name: "scale-down",
          browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Size the content as if 'none' or 'contain' were specified, whichever would result in a smaller concrete object size."
        }],
        syntax: "fill | contain | cover | none | scale-down",
        relevance: 76,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies how the contents of a replaced element should be scaled relative to the box established by its used height and width.",
        restrictions: ["enum"]
      }, {
        name: "object-position",
        browsers: ["E79", "FF36", "FFA36", "S10", "SM10", "C32", "CA32", "O19"],
        syntax: "<position>",
        relevance: 59,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Determines the alignment of the replaced element inside its box.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "-o-border-image",
        browsers: ["O11.6"],
        values: [{
          name: "auto",
          description: "If 'auto' is specified then the border image width is the intrinsic width or height (whichever is applicable) of the corresponding image slice. If the image does not have the required intrinsic dimension then the corresponding border-width is used instead."
        }, {
          name: "fill",
          description: "Causes the middle part of the border-image to be preserved."
        }, {
          name: "none"
        }, {
          name: "repeat",
          description: "The image is tiled (repeated) to fill the area."
        }, {
          name: "round",
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the image is rescaled so that it does."
        }, {
          name: "space",
          description: "The image is tiled (repeated) to fill the area. If it does not fill the area with a whole number of tiles, the extra space is distributed around the tiles."
        }, {
          name: "stretch",
          description: "The image is stretched to fill the area."
        }],
        relevance: 50,
        description: "Shorthand property for setting 'border-image-source', 'border-image-slice', 'border-image-width', 'border-image-outset' and 'border-image-repeat'. Omitted values are set to their initial values.",
        restrictions: ["length", "percentage", "number", "image", "enum"]
      }, {
        name: "-o-object-fit",
        browsers: ["O10.6"],
        values: [{
          name: "contain",
          description: "The replaced content is sized to maintain its aspect ratio while fitting within the element's content box: its concrete object size is resolved as a contain constraint against the element's used width and height."
        }, {
          name: "cover",
          description: "The replaced content is sized to maintain its aspect ratio while filling the element's entire content box: its concrete object size is resolved as a cover constraint against the element's used width and height."
        }, {
          name: "fill",
          description: "The replaced content is sized to fill the element's content box: the object's concrete object size is the element's used width and height."
        }, {
          name: "none",
          description: "The replaced content is not resized to fit inside the element's content box"
        }, {
          name: "scale-down",
          description: "Size the content as if 'none' or 'contain' were specified, whichever would result in a smaller concrete object size."
        }],
        relevance: 50,
        description: "Specifies how the contents of a replaced element should be scaled relative to the box established by its used height and width.",
        restrictions: ["enum"]
      }, {
        name: "-o-object-position",
        browsers: ["O10.6"],
        relevance: 50,
        description: "Determines the alignment of the replaced element inside its box.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "opacity",
        browsers: ["E12", "FF1", "FFA4", "S2", "SM1", "C1", "CA18", "IE9", "O9"],
        syntax: "<opacity-value>",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Opacity of an element's text, where 1 is opaque and 0 is entirely transparent.",
        restrictions: ["number(0-1)"]
      }, {
        name: "order",
        browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        syntax: "<integer>",
        relevance: 70,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/order"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Controls the order in which children of a flex container appear within the flex container, by assigning them to ordinal groups.",
        restrictions: ["integer"]
      }, {
        name: "orphans",
        browsers: ["E12", "S1.3", "SM1", "C25", "CA25", "IE8", "O9.2"],
        syntax: "<integer>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/orphans"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies the minimum number of line boxes in a block container that must be left in a fragment before a fragmentation break.",
        restrictions: ["integer"]
      }, {
        name: "-o-table-baseline",
        browsers: ["O9.6"],
        relevance: 50,
        description: "Determines which row of a inline-table should be used as baseline of inline-table.",
        restrictions: ["integer"]
      }, {
        name: "-o-tab-size",
        browsers: ["O10.6"],
        relevance: 50,
        description: "This property determines the width of the tab character (U+0009), in space characters (U+0020), when rendered.",
        restrictions: ["integer", "length"]
      }, {
        name: "-o-text-overflow",
        browsers: ["O10"],
        values: [{
          name: "clip",
          description: "Clip inline content that overflows. Characters may be only partially rendered."
        }, {
          name: "ellipsis",
          description: "Render an ellipsis character (U+2026) to represent clipped inline content."
        }],
        relevance: 50,
        description: "Text can overflow for example when it is prevented from wrapping",
        restrictions: ["enum"]
      }, {
        name: "-o-transform",
        browsers: ["O10.5"],
        values: [{
          name: "matrix()",
          description: "Specifies a 2D transformation in the form of a transformation matrix of six values. matrix(a,b,c,d,e,f) is equivalent to applying the transformation matrix [a b c d e f]"
        }, {
          name: "matrix3d()",
          description: "Specifies a 3D transformation as a 4x4 homogeneous matrix of 16 values in column-major order."
        }, {
          name: "none"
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
        name: "-o-transform-origin",
        browsers: ["O10.5"],
        relevance: 50,
        description: "Establishes the origin of transformation for an element.",
        restrictions: ["positon", "length", "percentage"]
      }, {
        name: "-o-transition",
        browsers: ["O11.5"],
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
        name: "-o-transition-delay",
        browsers: ["O11.5"],
        relevance: 50,
        description: "Defines when the transition will start. It allows a transition to begin execution some period of time from when it is applied.",
        restrictions: ["time"]
      }, {
        name: "-o-transition-duration",
        browsers: ["O11.5"],
        relevance: 50,
        description: "Specifies how long the transition from the old value to the new value should take.",
        restrictions: ["time"]
      }, {
        name: "-o-transition-property",
        browsers: ["O11.5"],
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
        name: "-o-transition-timing-function",
        browsers: ["O11.5"],
        relevance: 50,
        description: "Describes how the intermediate values used during a transition will be calculated.",
        restrictions: ["timing-function"]
      }, {
        name: "offset-block-end",
        browsers: ["FF41"],
        values: [{
          name: "auto",
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well."
        }],
        relevance: 50,
        description: "Logical 'bottom'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "offset-block-start",
        browsers: ["FF41"],
        values: [{
          name: "auto",
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well."
        }],
        relevance: 50,
        description: "Logical 'top'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "offset-inline-end",
        browsers: ["FF41"],
        values: [{
          name: "auto",
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well."
        }],
        relevance: 50,
        description: "Logical 'right'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "offset-inline-start",
        browsers: ["FF41"],
        values: [{
          name: "auto",
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well."
        }],
        relevance: 50,
        description: "Logical 'left'. Mapping depends on the parent element's 'writing-mode', 'direction', and 'text-orientation'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "outline",
        browsers: ["E94", "FF88", "FFA88", "S16.4", "SM16.4", "C94", "CA94", "IE8", "O80"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Permits the user agent to render a custom outline style, typically the default platform style."
        }, {
          name: "invert",
          browsers: ["E94", "FF88", "FFA88", "S16.4", "SM16.4", "C94", "CA94", "IE8", "O80"],
          description: "Performs a color inversion on the pixels on the screen."
        }],
        syntax: "<'outline-width'> || <'outline-style'> || <'outline-color'>",
        relevance: 88,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-03-27",
          baseline_high_date: "2025-09-27"
        },
        description: "Shorthand property for 'outline-style', 'outline-width', and 'outline-color'.",
        restrictions: ["length", "line-width", "line-style", "color", "enum"]
      }, {
        name: "outline-color",
        browsers: ["E12", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O7"],
        values: [{
          name: "invert",
          browsers: ["E12", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O7"],
          description: "Performs a color inversion on the pixels on the screen."
        }],
        syntax: "auto | <color>",
        relevance: 63,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The color of the outline.",
        restrictions: ["enum", "color"]
      }, {
        name: "outline-offset",
        browsers: ["E15", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "O9.5"],
        syntax: "<length>",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Offset the outline and draw it beyond the border edge.",
        restrictions: ["length"]
      }, {
        name: "outline-style",
        browsers: ["E12", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O7"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Permits the user agent to render a custom outline style, typically the default platform style."
        }],
        syntax: "auto | <outline-line-style>",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Style of the outline.",
        restrictions: ["line-style", "enum"]
      }, {
        name: "outline-width",
        browsers: ["E12", "FF1.5", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O7"],
        syntax: "<line-width>",
        relevance: 64,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Width of the outline.",
        restrictions: ["length", "line-width"]
      }, {
        name: "overflow",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The behavior of the 'auto' value is UA-dependent, but should cause a scrolling mechanism to be provided for overflowing boxes."
        }, {
          name: "hidden",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and no scrolling mechanism should be provided to view the content outside the clipping region."
        }, {
          name: "-moz-hidden-unscrollable",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Same as the standardized 'clip', except doesn't establish a block formatting context."
        }, {
          name: "scroll",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is clipped and if the user agent uses a scrolling mechanism that is visible on the screen (such as a scroll bar or a panner), that mechanism should be displayed for a box whether or not any of its content is clipped."
        }, {
          name: "visible",
          browsers: ["E12", "FF1", "FFA4", "S3", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Content is not clipped, i.e., it may be rendered outside the content box."
        }],
        syntax: "[ visible | hidden | clip | scroll | auto ]{1,2}",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand for setting 'overflow-x' and 'overflow-y'.",
        restrictions: ["enum"]
      }