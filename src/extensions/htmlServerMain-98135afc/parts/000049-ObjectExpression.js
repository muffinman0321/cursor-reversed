{
        name: "-moz-columns",
        browsers: ["FF9"],
        values: [{
          name: "auto",
          description: "The width depends on the values of other properties."
        }],
        relevance: 50,
        description: "A shorthand property which sets both 'column-width' and 'column-count'.",
        restrictions: ["length", "integer"]
      }, {
        name: "-moz-column-width",
        browsers: ["FF3.5"],
        values: [{
          name: "auto",
          description: "The width depends on the values of other properties."
        }],
        relevance: 50,
        description: "This property describes the width of columns in multicol elements.",
        restrictions: ["length"]
      }, {
        name: "-moz-font-feature-settings",
        browsers: ["FF4"],
        values: [{
          name: '"c2cs"'
        }, {
          name: '"dlig"'
        }, {
          name: '"kern"'
        }, {
          name: '"liga"'
        }, {
          name: '"lnum"'
        }, {
          name: '"onum"'
        }, {
          name: '"smcp"'
        }, {
          name: '"swsh"'
        }, {
          name: '"tnum"'
        }, {
          name: "normal",
          description: "No change in glyph substitution or positioning occurs."
        }, {
          name: "off",
          browsers: ["FF4"]
        }, {
          name: "on",
          browsers: ["FF4"]
        }],
        relevance: 50,
        description: "Provides low-level control over OpenType font features. It is intended as a way of providing access to font features that are not widely used but are needed for a particular use case.",
        restrictions: ["string", "integer"]
      }, {
        name: "-moz-hyphens",
        browsers: ["FF9"],
        values: [{
          name: "auto",
          description: "Conditional hyphenation characters inside a word, if present, take priority over automatic resources when determining hyphenation points within the word."
        }, {
          name: "manual",
          description: "Words are only broken at line breaks where there are characters inside the word that suggest line break opportunities"
        }, {
          name: "none",
          description: "Words are not broken at line breaks, even if characters inside the word suggest line break points."
        }],
        relevance: 50,
        description: "Controls whether hyphenation is allowed to create more break opportunities within a line of text.",
        restrictions: ["enum"]
      }, {
        name: "-moz-perspective",
        browsers: ["FF10"],
        values: [{
          name: "none",
          description: "No perspective transform is applied."
        }],
        relevance: 50,
        description: "Applies the same transform as the perspective(<number>) transform function, except that it applies only to the positioned or transformed children of the element, not to the transform on the element itself.",
        restrictions: ["length"]
      }, {
        name: "-moz-perspective-origin",
        browsers: ["FF10"],
        relevance: 50,
        description: "Establishes the origin for the perspective property. It effectively sets the X and Y position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "-moz-text-align-last",
        browsers: ["FF12"],
        values: [{
          name: "auto"
        }, {
          name: "center",
          description: "The inline contents are centered within the line box."
        }, {
          name: "justify",
          description: "The text is justified according to the method specified by the 'text-justify' property."
        }, {
          name: "left",
          description: "The inline contents are aligned to the left edge of the line box. In vertical text, 'left' aligns to the edge of the line box that would be the start edge for left-to-right text."
        }, {
          name: "right",
          description: "The inline contents are aligned to the right edge of the line box. In vertical text, 'right' aligns to the edge of the line box that would be the end edge for left-to-right text."
        }],
        relevance: 50,
        description: "Describes how the last line of a block or a line right before a forced line break is aligned when 'text-align' is set to 'justify'.",
        restrictions: ["enum"]
      }, {
        name: "-moz-text-decoration-color",
        browsers: ["FF6"],
        relevance: 50,
        description: "Specifies the color of text decoration (underlines overlines, and line-throughs) set on the element with text-decoration-line.",
        restrictions: ["color"]
      }, {
        name: "-moz-text-decoration-line",
        browsers: ["FF6"],
        values: [{
          name: "line-through",
          description: "Each line of text has a line through the middle."
        }, {
          name: "none",
          description: "Neither produces nor inhibits text decoration."
        }, {
          name: "overline",
          description: "Each line of text has a line above it."
        }, {
          name: "underline",
          description: "Each line of text is underlined."
        }],
        relevance: 50,
        description: "Specifies what line decorations, if any, are added to the element.",
        restrictions: ["enum"]
      }, {
        name: "-moz-text-decoration-style",
        browsers: ["FF6"],
        values: [{
          name: "dashed",
          description: "Produces a dashed line style."
        }, {
          name: "dotted",
          description: "Produces a dotted line."
        }, {
          name: "double",
          description: "Produces a double line."
        }, {
          name: "none",
          description: "Produces no line."
        }, {
          name: "solid",
          description: "Produces a solid line."
        }, {
          name: "wavy",
          description: "Produces a wavy line."
        }],
        relevance: 50,
        description: "Specifies the line style for underline, line-through and overline text decoration.",
        restrictions: ["enum"]
      }, {
        name: "-moz-text-size-adjust",
        browsers: ["FF"],
        values: [{
          name: "auto",
          description: "Renderers must use the default size adjustment when displaying on a small device."
        }, {
          name: "none",
          description: "Renderers must not do size adjustment when displaying on a small device."
        }],
        relevance: 50,
        description: "Specifies a size adjustment for displaying text content in mobile browsers.",
        restrictions: ["enum", "percentage"]
      }, {
        name: "-moz-transform",
        browsers: ["FF3.5"],
        values: [{
          name: "matrix()",
          description: "Specifies a 2D transformation in the form of a transformation matrix of six values. matrix(a,b,c,d,e,f) is equivalent to applying the transformation matrix [a b c d e f]"
        }, {
          name: "matrix3d()",
          description: "Specifies a 3D transformation as a 4x4 homogeneous matrix of 16 values in column-major order."
        }, {
          name: "none"
        }, {
          name: "perspective",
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
        name: "-moz-transform-origin",
        browsers: ["FF3.5"],
        relevance: 50,
        description: "Establishes the origin of transformation for an element.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "-moz-transition",
        browsers: ["FF4"],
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
        name: "-moz-transition-delay",
        browsers: ["FF4"],
        relevance: 50,
        description: "Defines when the transition will start. It allows a transition to begin execution some period of time from when it is applied.",
        restrictions: ["time"]
      }, {
        name: "-moz-transition-duration",
        browsers: ["FF4"],
        relevance: 50,
        description: "Specifies how long the transition from the old value to the new value should take.",
        restrictions: ["time"]
      }, {
        name: "-moz-transition-property",
        browsers: ["FF4"],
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
        name: "-moz-transition-timing-function",
        browsers: ["FF4"],
        relevance: 50,
        description: "Describes how the intermediate values used during a transition will be calculated.",
        restrictions: ["timing-function"]
      }, {
        name: "-moz-user-focus",
        values: [{
          name: "ignore"
        }, {
          name: "normal"
        }],
        status: "obsolete",
        syntax: "ignore | normal | select-after | select-before | select-menu | select-same | select-all | none",
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-user-focus"
        }],
        baseline: {
          status: "false"
        },
        description: "Used to indicate whether the element can have focus."
      }, {
        name: "-moz-user-select",
        browsers: ["FF1.5"],
        values: [{
          name: "all"
        }, {
          name: "element"
        }, {
          name: "elements"
        }, {
          name: "-moz-all"
        }, {
          name: "-moz-none"
        }, {
          name: "none"
        }, {
          name: "text"
        }, {
          name: "toggle"
        }],
        relevance: 50,
        description: "Controls the appearance of selection.",
        restrictions: ["enum"]
      }, {
        name: "-ms-accelerator",
        browsers: ["E", "IE10"],
        values: [{
          name: "false",
          description: "The element does not contain an accelerator key sequence."
        }, {
          name: "true",
          description: "The element contains an accelerator key sequence."
        }],
        status: "nonstandard",
        syntax: "false | true",
        relevance: 0,
        description: "IE only. Has the ability to turn off its system underlines for accelerator keys until the ALT key is pressed",
        restrictions: ["enum"]
      }, {
        name: "-ms-behavior",
        browsers: ["IE8"],
        relevance: 50,
        description: "IE only. Used to extend behaviors of the browser",
        restrictions: ["url"]
      }, {
        name: "-ms-block-progression",
        browsers: ["IE8"],
        values: [{
          name: "bt",
          description: "Bottom-to-top block flow. Layout is horizontal."
        }, {
          name: "lr",
          description: "Left-to-right direction. The flow orientation is vertical."
        }, {
          name: "rl",
          description: "Right-to-left direction. The flow orientation is vertical."
        }, {
          name: "tb",
          description: "Top-to-bottom direction. The flow orientation is horizontal."
        }],
        status: "nonstandard",
        syntax: "tb | rl | bt | lr",
        relevance: 0,
        description: "Sets the block-progression value and the flow orientation",
        restrictions: ["enum"]
      }, {
        name: "-ms-content-zoom-chaining",
        browsers: ["E", "IE10"],
        values: [{
          name: "chained",
          description: "The nearest zoomable parent element begins zooming when the user hits a zoom limit during a manipulation. No bounce effect is shown."
        }, {
          name: "none",
          description: "A bounce effect is shown when the user hits a zoom limit during a manipulation."
        }],
        status: "nonstandard",
        syntax: "none | chained",
        relevance: 0,
        description: "Specifies the zoom behavior that occurs when a user hits the zoom limit during a manipulation."
      }, {
        name: "-ms-content-zooming",
        browsers: ["E", "IE10"],
        values: [{
          name: "none",
          description: "The element is not zoomable."
        }, {
          name: "zoom",
          description: "The element is zoomable."
        }],
        status: "nonstandard",
        syntax: "none | zoom",
        relevance: 0,
        description: "Specifies whether zooming is enabled.",
        restrictions: ["enum"]
      }, {
        name: "-ms-content-zoom-limit",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<'-ms-content-zoom-limit-min'> <'-ms-content-zoom-limit-max'>",
        relevance: 0,
        description: "Shorthand property for the -ms-content-zoom-limit-min and -ms-content-zoom-limit-max properties.",
        restrictions: ["percentage"]
      }, {
        name: "-ms-content-zoom-limit-max",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<percentage>",
        relevance: 0,
        description: "Specifies the maximum zoom factor.",
        restrictions: ["percentage"]
      }, {
        name: "-ms-content-zoom-limit-min",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<percentage>",
        relevance: 0,
        description: "Specifies the minimum zoom factor.",
        restrictions: ["percentage"]
      }, {
        name: "-ms-content-zoom-snap",
        browsers: ["E", "IE10"],
        values: [{
          name: "mandatory",
          description: "Indicates that the motion of the content after the contact is picked up is always adjusted so that it lands on a snap-point."
        }, {
          name: "none",
          description: "Indicates that zooming is unaffected by any defined snap-points."
        }, {
          name: "proximity",
          description: 'Indicates that the motion of the content after the contact is picked up may be adjusted if the content would normally stop "close enough" to a snap-point.'
        }, {
          name: "snapInterval(100%, 100%)",
          description: "Specifies where the snap-points will be placed."
        }, {
          name: "snapList()",
          description: "Specifies the position of individual snap-points as a comma-separated list of zoom factors."
        }],
        status: "nonstandard",
        syntax: "<'-ms-content-zoom-snap-type'> || <'-ms-content-zoom-snap-points'>",
        relevance: 0,
        description: "Shorthand property for the -ms-content-zoom-snap-type and -ms-content-zoom-snap-points properties."
      }, {
        name: "-ms-content-zoom-snap-points",
        browsers: ["E", "IE10"],
        values: [{
          name: "snapInterval(100%, 100%)",
          description: "Specifies where the snap-points will be placed."
        }, {
          name: "snapList()",
          description: "Specifies the position of individual snap-points as a comma-separated list of zoom factors."
        }],
        status: "nonstandard",
        syntax: "snapInterval( <percentage>, <percentage> ) | snapList( <percentage># )",
        relevance: 0,
        description: "Defines where zoom snap-points are located."
      }, {
        name: "-ms-content-zoom-snap-type",
        browsers: ["E", "IE10"],
        values: [{
          name: "mandatory",
          description: "Indicates that the motion of the content after the contact is picked up is always adjusted so that it lands on a snap-point."
        }, {
          name: "none",
          description: "Indicates that zooming is unaffected by any defined snap-points."
        }, {
          name: "proximity",
          description: 'Indicates that the motion of the content after the contact is picked up may be adjusted if the content would normally stop "close enough" to a snap-point.'
        }],
        status: "nonstandard",
        syntax: "none | proximity | mandatory",
        relevance: 0,
        description: "Specifies how zooming is affected by defined snap-points.",
        restrictions: ["enum"]
      }, {
        name: "-ms-filter",
        browsers: ["IE8-9"],
        status: "nonstandard",
        syntax: "<string>",
        relevance: 0,
        description: "IE only. Used to produce visual effects.",
        restrictions: ["string"]
      }, {
        name: "-ms-flex",
        browsers: ["IE10"],
        values: [{
          name: "auto",
          description: "Retrieves the value of the main size property as the used 'flex-basis'."
        }, {
          name: "none",
          description: "Expands to '0 0 auto'."
        }],
        relevance: 50,
        description: "specifies the parameters of a flexible length: the positive and negative flexibility, and the preferred size.",
        restrictions: ["length", "number", "percentage"]
      }, {
        name: "-ms-flex-align",
        browsers: ["IE10"],
        values: [{
          name: "baseline",
          description: "If the flex item's inline axis is the same as the cross axis, this value is identical to 'flex-start'. Otherwise, it participates in baseline alignment."
        }, {
          name: "center",
          description: "The flex item's margin box is centered in the cross axis within the line."
        }, {
          name: "end",
          description: "The cross-end margin edge of the flex item is placed flush with the cross-end edge of the line."
        }, {
          name: "start",
          description: "The cross-start margin edge of the flexbox item is placed flush with the cross-start edge of the line."
        }, {
          name: "stretch",
          description: "If the cross size property of the flexbox item is anything other than 'auto', this value is identical to 'start'."
        }],
        relevance: 50,
        description: "Aligns flex items along the cross axis of the current line of the flex container.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-direction",
        browsers: ["IE10"],
        values: [{
          name: "column",
          description: "The flex container's main axis has the same orientation as the block axis of the current writing mode."
        }, {
          name: "column-reverse",
          description: "Same as 'column', except the main-start and main-end directions are swapped."
        }, {
          name: "row",
          description: "The flex container's main axis has the same orientation as the inline axis of the current writing mode."
        }, {
          name: "row-reverse",
          description: "Same as 'row', except the main-start and main-end directions are swapped."
        }],
        relevance: 50,
        description: "Specifies how flex items are placed in the flex container, by setting the direction of the flex container's main axis.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-flow",
        browsers: ["IE10"],
        values: [{
          name: "column",
          description: "The flex container's main axis has the same orientation as the block axis of the current writing mode."
        }, {
          name: "column-reverse",
          description: "Same as 'column', except the main-start and main-end directions are swapped."
        }, {
          name: "nowrap",
          description: "The flex container is single-line."
        }, {
          name: "row",
          description: "The flex container's main axis has the same orientation as the inline axis of the current writing mode."
        }, {
          name: "wrap",
          description: "The flexbox is multi-line."
        }, {
          name: "wrap-reverse",
          description: "Same as 'wrap', except the cross-start and cross-end directions are swapped."
        }],
        relevance: 50,
        description: "Specifies how flexbox items are placed in the flexbox.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-item-align",
        browsers: ["IE10"],
        values: [{
          name: "auto",
          description: "Computes to the value of 'align-items' on the element's parent, or 'stretch' if the element has no parent. On absolutely positioned elements, it computes to itself."
        }, {
          name: "baseline",
          description: "If the flex item's inline axis is the same as the cross axis, this value is identical to 'flex-start'. Otherwise, it participates in baseline alignment."
        }, {
          name: "center",
          description: "The flex item's margin box is centered in the cross axis within the line."
        }, {
          name: "end",
          description: "The cross-end margin edge of the flex item is placed flush with the cross-end edge of the line."
        }, {
          name: "start",
          description: "The cross-start margin edge of the flex item is placed flush with the cross-start edge of the line."
        }, {
          name: "stretch",
          description: "If the cross size property of the flex item computes to auto, and neither of the cross-axis margins are auto, the flex item is stretched."
        }],
        relevance: 50,
        description: "Allows the default alignment along the cross axis to be overridden for individual flex items.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-line-pack",
        browsers: ["IE10"],
        values: [{
          name: "center",
          description: "Lines are packed toward the center of the flex container."
        }, {
          name: "distribute",
          description: "Lines are evenly distributed in the flex container, with half-size spaces on either end."
        }, {
          name: "end",
          description: "Lines are packed toward the end of the flex container."
        }, {
          name: "justify",
          description: "Lines are evenly distributed in the flex container."
        }, {
          name: "start",
          description: "Lines are packed toward the start of the flex container."
        }, {
          name: "stretch",
          description: "Lines stretch to take up the remaining space."
        }],
        relevance: 50,
        description: "Aligns a flex container's lines within the flex container when there is extra space in the cross-axis, similar to how 'justify-content' aligns individual items within the main-axis.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-order",
        browsers: ["IE10"],
        relevance: 50,
        description: "Controls the order in which children of a flex container appear within the flex container, by assigning them to ordinal groups.",
        restrictions: ["integer"]
      }, {
        name: "-ms-flex-pack",
        browsers: ["IE10"],
        values: [{
          name: "center",
          description: "Flex items are packed toward the center of the line."
        }, {
          name: "distribute",
          description: "Flex items are evenly distributed in the line, with half-size spaces on either end."
        }, {
          name: "end",
          description: "Flex items are packed toward the end of the line."
        }, {
          name: "justify",
          description: "Flex items are evenly distributed in the line."
        }, {
          name: "start",
          description: "Flex items are packed toward the start of the line."
        }],
        relevance: 50,
        description: "Aligns flex items along the main axis of the current line of the flex container.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flex-wrap",
        browsers: ["IE10"],
        values: [{
          name: "nowrap",
          description: "The flex container is single-line."
        }, {
          name: "wrap",
          description: "The flexbox is multi-line."
        }, {
          name: "wrap-reverse",
          description: "Same as 'wrap', except the cross-start and cross-end directions are swapped."
        }],
        relevance: 50,
        description: "Controls whether the flex container is single-line or multi-line, and the direction of the cross-axis, which determines the direction new lines are stacked in.",
        restrictions: ["enum"]
      }, {
        name: "-ms-flow-from",
        browsers: ["E", "IE10"],
        values: [{
          name: "none",
          description: "The block container is not a CSS Region."
        }],
        status: "nonstandard",
        syntax: "[ none | <custom-ident> ]#",
        relevance: 0,
        description: "Makes a block container a region and associates it with a named flow.",
        restrictions: ["identifier"]
      }, {
        name: "-ms-flow-into",
        browsers: ["E", "IE10"],
        values: [{
          name: "none",
          description: "The element is not moved to a named flow and normal CSS processing takes place."
        }],
        status: "nonstandard",
        syntax: "[ none | <custom-ident> ]#",
        relevance: 0,
        description: "Places an element or its contents into a named flow.",
        restrictions: ["identifier"]
      }, {
        name: "-ms-grid-column",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto"
        }, {
          name: "end"
        }, {
          name: "start"
        }],
        relevance: 50,
        description: "Used to place grid items and explicitly defined grid cells in the Grid.",
        restrictions: ["integer", "string", "enum"]
      }, {
        name: "-ms-grid-column-align",
        browsers: ["E", "IE10"],
        values: [{
          name: "center",
          description: "Places the center of the Grid Item's margin box at the center of the Grid Item's column."
        }, {
          name: "end",
          description: "Aligns the end edge of the Grid Item's margin box to the end edge of the Grid Item's column."
        }, {
          name: "start",
          description: "Aligns the starting edge of the Grid Item's margin box to the starting edge of the Grid Item's column."
        }, {
          name: "stretch",
          description: "Ensures that the Grid Item's margin box is equal to the size of the Grid Item's column."
        }],
        relevance: 50,
        description: "Aligns the columns in a grid.",
        restrictions: ["enum"]
      }, {
        name: "-ms-grid-columns",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "none | <track-list> | <auto-track-list>",
        relevance: 0,
        description: "Lays out the columns of the grid."
      }, {
        name: "-ms-grid-column-span",
        browsers: ["E", "IE10"],
        relevance: 50,
        description: "Specifies the number of columns to span.",
        restrictions: ["integer"]
      }, {
        name: "-ms-grid-layer",
        browsers: ["E", "IE10"],
        relevance: 50,
        description: "Grid-layer is similar in concept to z-index, but avoids overloading the meaning of the z-index property, which is applicable only to positioned elements.",
        restrictions: ["integer"]
      }, {
        name: "-ms-grid-row",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto"
        }, {
          name: "end"
        }, {
          name: "start"
        }],
        relevance: 50,
        description: "grid-row is used to place grid items and explicitly defined grid cells in the Grid.",
        restrictions: ["integer", "string", "enum"]
      }, {
        name: "-ms-grid-row-align",
        browsers: ["E", "IE10"],
        values: [{
          name: "center",
          description: "Places the center of the Grid Item's margin box at the center of the Grid Item's row."
        }, {
          name: "end",
          description: "Aligns the end edge of the Grid Item's margin box to the end edge of the Grid Item's row."
        }, {
          name: "start",
          description: "Aligns the starting edge of the Grid Item's margin box to the starting edge of the Grid Item's row."
        }, {
          name: "stretch",
          description: "Ensures that the Grid Item's margin box is equal to the size of the Grid Item's row."
        }],
        relevance: 50,
        description: "Aligns the rows in a grid.",
        restrictions: ["enum"]
      }, {
        name: "-ms-grid-rows",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "none | <track-list> | <auto-track-list>",
        relevance: 0,
        description: "Lays out the columns of the grid."
      }, {
        name: "-ms-grid-row-span",
        browsers: ["E", "IE10"],
        relevance: 50,
        description: "Specifies the number of rows to span.",
        restrictions: ["integer"]
      }, {
        name: "-ms-high-contrast-adjust",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "Properties will be adjusted as applicable."
        }, {
          name: "none",
          description: "No adjustments will be applied."
        }],
        status: "nonstandard",
        syntax: "auto | none",
        relevance: 0,
        description: "Specifies if properties should be adjusted in high contrast mode.",
        restrictions: ["enum"]
      }, {
        name: "-ms-hyphenate-limit-chars",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "The user agent chooses a value that adapts to the current layout."
        }],
        status: "nonstandard",
        syntax: "auto | <integer>{1,3}",
        relevance: 0,
        description: "Specifies the minimum number of characters in a hyphenated word.",
        restrictions: ["integer"]
      }, {
        name: "-ms-hyphenate-limit-lines",
        browsers: ["E", "IE10"],
        values: [{
          name: "no-limit",
          description: "There is no limit."
        }],
        status: "nonstandard",
        syntax: "no-limit | <integer>",
        relevance: 0,
        description: "Indicates the maximum number of successive hyphenated lines in an element.",
        restrictions: ["integer"]
      }, {
        name: "-ms-hyphenate-limit-zone",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<percentage> | <length>",
        relevance: 0,
        description: "Specifies the maximum amount of unfilled space (before justification) that may be left in the line box before hyphenation is triggered to pull part of a word from the next line back up into the current line.",
        restrictions: ["percentage", "length"]
      }, {
        name: "-ms-hyphens",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "Conditional hyphenation characters inside a word, if present, take priority over automatic resources when determining hyphenation points within the word."
        }, {
          name: "manual",
          description: "Words are only broken at line breaks where there are characters inside the word that suggest line break opportunities"
        }, {
          name: "none",
          description: "Words are not broken at line breaks, even if characters inside the word suggest line break points."
        }],
        relevance: 50,
        description: "Controls whether hyphenation is allowed to create more break opportunities within a line of text.",
        restrictions: ["enum"]
      }, {
        name: "-ms-ime-mode",
        browsers: ["IE10"],
        values: [{
          name: "active",
          description: "The input method editor is initially active; text entry is performed using it unless the user specifically dismisses it."
        }, {
          name: "auto",
          description: "No change is made to the current input method editor state. This is the default."
        }, {
          name: "disabled",
          description: "The input method editor is disabled and may not be activated by the user."
        }, {
          name: "inactive",
          description: "The input method editor is initially inactive, but the user may activate it if they wish."
        }, {
          name: "normal",
          description: "The IME state should be normal; this value can be used in a user style sheet to override the page setting."
        }],
        relevance: 50,
        description: "Controls the state of the input method editor for text fields.",
        restrictions: ["enum"]
      }, {
        name: "-ms-interpolation-mode",
        browsers: ["IE7"],
        values: [{
          name: "bicubic"
        }, {
          name: "nearest-neighbor"
        }],
        relevance: 50,
        description: "Gets or sets the interpolation (resampling) method used to stretch images.",
        restrictions: ["enum"]
      }