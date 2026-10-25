{
        name: "-ms-layout-grid",
        browsers: ["E", "IE10"],
        values: [{
          name: "char",
          description: "Any of the range of character values available to the -ms-layout-grid-char property."
        }, {
          name: "line",
          description: "Any of the range of line values available to the -ms-layout-grid-line property."
        }, {
          name: "mode",
          description: "Any of the range of mode values available to the -ms-layout-grid-mode property."
        }, {
          name: "type",
          description: "Any of the range of type values available to the -ms-layout-grid-type property."
        }],
        relevance: 50,
        description: "Sets or retrieves the composite document grid properties that specify the layout of text characters."
      }, {
        name: "-ms-layout-grid-char",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "Largest character in the font of the element is used to set the character grid."
        }, {
          name: "none",
          description: "Default. No character grid is set."
        }],
        relevance: 50,
        description: "Sets or retrieves the size of the character grid used for rendering the text content of an element.",
        restrictions: ["enum", "length", "percentage"]
      }, {
        name: "-ms-layout-grid-line",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "Largest character in the font of the element is used to set the character grid."
        }, {
          name: "none",
          description: "Default. No grid line is set."
        }],
        relevance: 50,
        description: "Sets or retrieves the gridline value used for rendering the text content of an element.",
        restrictions: ["length"]
      }, {
        name: "-ms-layout-grid-mode",
        browsers: ["E", "IE10"],
        values: [{
          name: "both",
          description: "Default. Both the char and line grid modes are enabled. This setting is necessary to fully enable the layout grid on an element."
        }, {
          name: "char",
          description: "Only a character grid is used. This is recommended for use with block-level elements, such as a blockquote, where the line grid is intended to be disabled."
        }, {
          name: "line",
          description: "Only a line grid is used. This is recommended for use with inline elements, such as a span, to disable the horizontal grid on runs of text that act as a single entity in the grid layout."
        }, {
          name: "none",
          description: "No grid is used."
        }],
        relevance: 50,
        description: "Gets or sets whether the text layout grid uses two dimensions.",
        restrictions: ["enum"]
      }, {
        name: "-ms-layout-grid-type",
        browsers: ["E", "IE10"],
        values: [{
          name: "fixed",
          description: "Grid used for monospaced layout. All noncursive characters are treated as equal; every character is centered within a single grid space by default."
        }, {
          name: "loose",
          description: "Default. Grid used for Japanese and Korean characters."
        }, {
          name: "strict",
          description: "Grid used for Chinese, as well as Japanese (Genko) and Korean characters. Only the ideographs, kanas, and wide characters are snapped to the grid."
        }],
        relevance: 50,
        description: "Sets or retrieves the type of grid used for rendering the text content of an element.",
        restrictions: ["enum"]
      }, {
        name: "-ms-line-break",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "The UA determines the set of line-breaking restrictions to use for CJK scripts, and it may vary the restrictions based on the length of the line; e.g., use a less restrictive set of line-break rules for short lines."
        }, {
          name: "keep-all",
          description: "Sequences of CJK characters can no longer break on implied break points. This option should only be used where the presence of word separator characters still creates line-breaking opportunities, as in Korean."
        }, {
          name: "newspaper",
          description: "Breaks CJK scripts using the least restrictive set of line-breaking rules. Typically used for short lines, such as in newspapers."
        }, {
          name: "normal",
          description: "Breaks CJK scripts using a normal set of line-breaking rules."
        }, {
          name: "strict",
          description: "Breaks CJK scripts using a more restrictive set of line-breaking rules than 'normal'."
        }],
        relevance: 50,
        description: "Specifies what set of line breaking restrictions are in effect within the element.",
        restrictions: ["enum"]
      }, {
        name: "-ms-overflow-style",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "No preference, UA should use the first scrolling method in the list that it supports."
        }, {
          name: "-ms-autohiding-scrollbar",
          description: "Indicates the element displays auto-hiding scrollbars during mouse interactions and panning indicators during touch and keyboard interactions."
        }, {
          name: "none",
          description: "Indicates the element does not display scrollbars or panning indicators, even when its content overflows."
        }, {
          name: "scrollbar",
          description: 'Scrollbars are typically narrow strips inserted on one or two edges of an element and which often have arrows to click on and a "thumb" to drag up and down (or left and right) to move the contents of the element.'
        }],
        status: "nonstandard",
        syntax: "auto | none | scrollbar | -ms-autohiding-scrollbar",
        relevance: 0,
        description: "Specify whether content is clipped when it overflows the element's content area.",
        restrictions: ["enum"]
      }, {
        name: "-ms-perspective",
        browsers: ["IE10"],
        values: [{
          name: "none",
          description: "No perspective transform is applied."
        }],
        relevance: 50,
        description: "Applies the same transform as the perspective(<number>) transform function, except that it applies only to the positioned or transformed children of the element, not to the transform on the element itself.",
        restrictions: ["length"]
      }, {
        name: "-ms-perspective-origin",
        browsers: ["IE10"],
        relevance: 50,
        description: "Establishes the origin for the perspective property. It effectively sets the X and Y position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "-ms-perspective-origin-x",
        browsers: ["IE10"],
        relevance: 50,
        description: "Establishes the origin for the perspective property. It effectively sets the X  position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "-ms-perspective-origin-y",
        browsers: ["IE10"],
        relevance: 50,
        description: "Establishes the origin for the perspective property. It effectively sets the Y position at which the viewer appears to be looking at the children of the element.",
        restrictions: ["position", "percentage", "length"]
      }, {
        name: "-ms-progress-appearance",
        browsers: ["IE10"],
        values: [{
          name: "bar"
        }, {
          name: "ring"
        }],
        relevance: 50,
        description: "Gets or sets a value that specifies whether a progress control displays as a bar or a ring.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scrollbar-3dlight-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the top and left edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-arrow-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the arrow elements of a scroll arrow.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-base-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the main elements of a scroll bar, which include the scroll box, track, and scroll arrows.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-darkshadow-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the gutter of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-face-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-highlight-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the top and left edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-shadow-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the bottom and right edges of the scroll box and scroll arrows of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scrollbar-track-color",
        browsers: ["IE8"],
        status: "nonstandard",
        syntax: "<color>",
        relevance: 0,
        description: "Determines the color of the track element of a scroll bar.",
        restrictions: ["color"]
      }, {
        name: "-ms-scroll-chaining",
        browsers: ["E", "IE10"],
        values: [{
          name: "chained"
        }, {
          name: "none"
        }],
        status: "nonstandard",
        syntax: "chained | none",
        relevance: 0,
        description: "Gets or sets a value that indicates the scrolling behavior that occurs when a user hits the content boundary during a manipulation.",
        restrictions: ["enum", "length"]
      }, {
        name: "-ms-scroll-limit",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto"
        }],
        status: "nonstandard",
        syntax: "<'-ms-scroll-limit-x-min'> <'-ms-scroll-limit-y-min'> <'-ms-scroll-limit-x-max'> <'-ms-scroll-limit-y-max'>",
        relevance: 0,
        description: "Gets or sets a shorthand value that sets values for the -ms-scroll-limit-x-min, -ms-scroll-limit-y-min, -ms-scroll-limit-x-max, and -ms-scroll-limit-y-max properties.",
        restrictions: ["length"]
      }, {
        name: "-ms-scroll-limit-x-max",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto"
        }],
        status: "nonstandard",
        syntax: "auto | <length>",
        relevance: 0,
        description: "Gets or sets a value that specifies the maximum value for the scrollLeft property.",
        restrictions: ["length"]
      }, {
        name: "-ms-scroll-limit-x-min",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<length>",
        relevance: 0,
        description: "Gets or sets a value that specifies the minimum value for the scrollLeft property.",
        restrictions: ["length"]
      }, {
        name: "-ms-scroll-limit-y-max",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto"
        }],
        status: "nonstandard",
        syntax: "auto | <length>",
        relevance: 0,
        description: "Gets or sets a value that specifies the maximum value for the scrollTop property.",
        restrictions: ["length"]
      }, {
        name: "-ms-scroll-limit-y-min",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<length>",
        relevance: 0,
        description: "Gets or sets a value that specifies the minimum value for the scrollTop property.",
        restrictions: ["length"]
      }, {
        name: "-ms-scroll-rails",
        browsers: ["E", "IE10"],
        values: [{
          name: "none"
        }, {
          name: "railed"
        }],
        status: "nonstandard",
        syntax: "none | railed",
        relevance: 0,
        description: "Gets or sets a value that indicates whether or not small motions perpendicular to the primary axis of motion will result in either changes to both the scrollTop and scrollLeft properties or a change to the primary axis (for instance, either the scrollTop or scrollLeft properties will change, but not both).",
        restrictions: ["enum", "length"]
      }, {
        name: "-ms-scroll-snap-points-x",
        browsers: ["E", "IE10"],
        values: [{
          name: "snapInterval(100%, 100%)"
        }, {
          name: "snapList()"
        }],
        status: "nonstandard",
        syntax: "snapInterval( <length-percentage>, <length-percentage> ) | snapList( <length-percentage># )",
        relevance: 0,
        description: "Gets or sets a value that defines where snap-points will be located along the x-axis.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scroll-snap-points-y",
        browsers: ["E", "IE10"],
        values: [{
          name: "snapInterval(100%, 100%)"
        }, {
          name: "snapList()"
        }],
        status: "nonstandard",
        syntax: "snapInterval( <length-percentage>, <length-percentage> ) | snapList( <length-percentage># )",
        relevance: 0,
        description: "Gets or sets a value that defines where snap-points will be located along the y-axis.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scroll-snap-type",
        browsers: ["E", "IE10"],
        values: [{
          name: "none",
          description: "The visual viewport of this scroll container must ignore snap points, if any, when scrolled."
        }, {
          name: "mandatory",
          description: "The visual viewport of this scroll container is guaranteed to rest on a snap point when there are no active scrolling operations."
        }, {
          name: "proximity",
          description: "The visual viewport of this scroll container may come to rest on a snap point at the termination of a scroll at the discretion of the UA given the parameters of the scroll."
        }],
        status: "nonstandard",
        syntax: "none | proximity | mandatory",
        relevance: 0,
        description: "Gets or sets a value that defines what type of snap-point should be used for the current element. There are two type of snap-points, with the primary difference being whether or not the user is guaranteed to always stop on a snap-point.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scroll-snap-x",
        browsers: ["E", "IE10"],
        values: [{
          name: "mandatory"
        }, {
          name: "none"
        }, {
          name: "proximity"
        }, {
          name: "snapInterval(100%, 100%)"
        }, {
          name: "snapList()"
        }],
        status: "nonstandard",
        syntax: "<'-ms-scroll-snap-type'> <'-ms-scroll-snap-points-x'>",
        relevance: 0,
        description: "Gets or sets a shorthand value that sets values for the -ms-scroll-snap-type and -ms-scroll-snap-points-x properties.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scroll-snap-y",
        browsers: ["E", "IE10"],
        values: [{
          name: "mandatory"
        }, {
          name: "none"
        }, {
          name: "proximity"
        }, {
          name: "snapInterval(100%, 100%)"
        }, {
          name: "snapList()"
        }],
        status: "nonstandard",
        syntax: "<'-ms-scroll-snap-type'> <'-ms-scroll-snap-points-y'>",
        relevance: 0,
        description: "Gets or sets a shorthand value that sets values for the -ms-scroll-snap-type and -ms-scroll-snap-points-y properties.",
        restrictions: ["enum"]
      }, {
        name: "-ms-scroll-translation",
        browsers: ["E", "IE10"],
        values: [{
          name: "none"
        }, {
          name: "vertical-to-horizontal"
        }],
        status: "nonstandard",
        syntax: "none | vertical-to-horizontal",
        relevance: 0,
        description: "Gets or sets a value that specifies whether vertical-to-horizontal scroll wheel translation occurs on the specified element.",
        restrictions: ["enum"]
      }, {
        name: "-ms-text-align-last",
        browsers: ["E", "IE8"],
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
        name: "-ms-text-autospace",
        browsers: ["E", "IE8"],
        values: [{
          name: "ideograph-alpha",
          description: "Creates 1/4em extra spacing between runs of ideographic letters and non-ideographic letters, such as Latin-based, Cyrillic, Greek, Arabic or Hebrew."
        }, {
          name: "ideograph-numeric",
          description: "Creates 1/4em extra spacing between runs of ideographic letters and numeric glyphs."
        }, {
          name: "ideograph-parenthesis",
          description: "Creates extra spacing between normal (non wide) parenthesis and ideographs."
        }, {
          name: "ideograph-space",
          description: "Extends the width of the space character while surrounded by ideographs."
        }, {
          name: "none",
          description: "No extra space is created."
        }, {
          name: "punctuation",
          description: "Creates extra non-breaking spacing around punctuation as required by language-specific typographic conventions."
        }],
        status: "nonstandard",
        syntax: "none | ideograph-alpha | ideograph-numeric | ideograph-parenthesis | ideograph-space",
        relevance: 0,
        description: "Determines whether or not a full-width punctuation mark character should be trimmed if it appears at the beginning of a line, so that its 'ink' lines up with the first glyph in the line above and below.",
        restrictions: ["enum"]
      }, {
        name: "-ms-text-combine-horizontal",
        browsers: ["E", "IE11"],
        values: [{
          name: "all",
          description: "Attempt to typeset horizontally all consecutive characters within the box such that they take up the space of a single character within the vertical line box."
        }, {
          name: "digits",
          description: "Attempt to typeset horizontally each maximal sequence of consecutive ASCII digits (U+0030-U+0039) that has as many or fewer characters than the specified integer such that it takes up the space of a single character within the vertical line box."
        }, {
          name: "none",
          description: "No special processing."
        }],
        relevance: 50,
        description: "This property specifies the combination of multiple characters into the space of a single character.",
        restrictions: ["enum", "integer"]
      }, {
        name: "-ms-text-justify",
        browsers: ["E", "IE8"],
        values: [{
          name: "auto",
          description: "The UA determines the justification algorithm to follow, based on a balance between performance and adequate presentation quality."
        }, {
          name: "distribute",
          description: "Justification primarily changes spacing both at word separators and at grapheme cluster boundaries in all scripts except those in the connected and cursive groups. This value is sometimes used in e.g. Japanese, often with the 'text-align-last' property."
        }, {
          name: "inter-cluster",
          description: "Justification primarily changes spacing at word separators and at grapheme cluster boundaries in clustered scripts. This value is typically used for Southeast Asian scripts such as Thai."
        }, {
          name: "inter-ideograph",
          description: "Justification primarily changes spacing at word separators and at inter-graphemic boundaries in scripts that use no word spaces. This value is typically used for CJK languages."
        }, {
          name: "inter-word",
          description: "Justification primarily changes spacing at word separators. This value is typically used for languages that separate words using spaces, like English or (sometimes) Korean."
        }, {
          name: "kashida",
          description: "Justification primarily stretches Arabic and related scripts through the use of kashida or other calligraphic elongation."
        }],
        relevance: 50,
        description: "Selects the justification algorithm used when 'text-align' is set to 'justify'. The property applies to block containers, but the UA may (but is not required to) also support it on inline elements.",
        restrictions: ["enum"]
      }, {
        name: "-ms-text-kashida-space",
        browsers: ["E", "IE10"],
        relevance: 50,
        description: "Sets or retrieves the ratio of kashida expansion to white space expansion when justifying lines of text in the object.",
        restrictions: ["percentage"]
      }, {
        name: "-ms-text-overflow",
        browsers: ["IE10"],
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
        name: "-ms-text-size-adjust",
        browsers: ["E", "IE10"],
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
        name: "-ms-text-underline-position",
        browsers: ["E", "IE10"],
        values: [{
          name: "alphabetic",
          description: "The underline is aligned with the alphabetic baseline. In this case the underline is likely to cross some descenders."
        }, {
          name: "auto",
          description: "The user agent may use any algorithm to determine the underline's position. In horizontal line layout, the underline should be aligned as for alphabetic. In vertical line layout, if the language is set to Japanese or Korean, the underline should be aligned as for over."
        }, {
          name: "over",
          description: "The underline is aligned with the 'top' (right in vertical writing) edge of the element's em-box. In this mode, an overline also switches sides."
        }, {
          name: "under",
          description: "The underline is aligned with the 'bottom' (left in vertical writing) edge of the element's em-box. In this case the underline usually does not cross the descenders. This is sometimes called 'accounting' underline."
        }],
        relevance: 50,
        description: "Sets the position of an underline specified on the same element: it does not affect underlines specified by ancestor elements.This property is typically used in vertical writing contexts such as in Japanese documents where it often desired to have the underline appear 'over' (to the right of) the affected run of text",
        restrictions: ["enum"]
      }, {
        name: "-ms-touch-action",
        browsers: ["IE10"],
        values: [{
          name: "auto",
          description: "The element is a passive element, with several exceptions."
        }, {
          name: "double-tap-zoom",
          description: "The element will zoom on double-tap."
        }, {
          name: "manipulation",
          description: "The element is a manipulation-causing element."
        }, {
          name: "none",
          description: "The element is a manipulation-blocking element."
        }, {
          name: "pan-x",
          description: "The element permits touch-driven panning on the horizontal axis. The touch pan is performed on the nearest ancestor with horizontally scrollable content."
        }, {
          name: "pan-y",
          description: "The element permits touch-driven panning on the vertical axis. The touch pan is performed on the nearest ancestor with vertically scrollable content."
        }, {
          name: "pinch-zoom",
          description: "The element permits pinch-zooming. The pinch-zoom is performed on the nearest ancestor with zoomable content."
        }],
        relevance: 50,
        description: "Gets or sets a value that indicates whether and how a given region can be manipulated by the user.",
        restrictions: ["enum"]
      }, {
        name: "-ms-touch-select",
        browsers: ["E", "IE10"],
        values: [{
          name: "grippers",
          description: "Grippers are always on."
        }, {
          name: "none",
          description: "Grippers are always off."
        }],
        status: "nonstandard",
        syntax: "grippers | none",
        relevance: 0,
        description: "Gets or sets a value that toggles the 'gripper' visual elements that enable touch text selection.",
        restrictions: ["enum"]
      }, {
        name: "-ms-transform",
        browsers: ["IE9-9"],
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
        name: "-ms-transform-origin",
        browsers: ["IE9-9"],
        relevance: 50,
        description: "Establishes the origin of transformation for an element.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "-ms-transform-origin-x",
        browsers: ["IE10"],
        relevance: 50,
        description: "The x coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-ms-transform-origin-y",
        browsers: ["IE10"],
        relevance: 50,
        description: "The y coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-ms-transform-origin-z",
        browsers: ["IE10"],
        relevance: 50,
        description: "The z coordinate of the origin for transforms applied to an element with respect to its border box.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-ms-user-select",
        browsers: ["E", "IE10"],
        values: [{
          name: "element"
        }, {
          name: "none"
        }, {
          name: "text"
        }],
        status: "nonstandard",
        syntax: "none | element | text",
        relevance: 0,
        description: "Controls the appearance of selection.",
        restrictions: ["enum"]
      }, {
        name: "-ms-word-break",
        browsers: ["IE8"],
        values: [{
          name: "break-all",
          description: "Lines may break between any two grapheme clusters for non-CJK scripts."
        }, {
          name: "keep-all",
          description: "Block characters can no longer create implied break points."
        }, {
          name: "normal",
          description: "Breaks non-CJK scripts according to their own rules."
        }],
        relevance: 50,
        description: "Specifies line break opportunities for non-CJK scripts.",
        restrictions: ["enum"]
      }, {
        name: "-ms-word-wrap",
        browsers: ["IE8"],
        values: [{
          name: "break-word",
          description: "An unbreakable 'word' may be broken at an arbitrary point if there are no otherwise-acceptable break points in the line."
        }, {
          name: "normal",
          description: "Lines may break only at allowed break points."
        }],
        relevance: 50,
        description: "Specifies whether the UA may break within a word to prevent overflow when an otherwise-unbreakable string is too long to fit.",
        restrictions: ["enum"]
      }, {
        name: "-ms-wrap-flow",
        browsers: ["E", "IE10"],
        values: [{
          name: "auto",
          description: "For floats an exclusion is created, for all other elements an exclusion is not created."
        }, {
          name: "both",
          description: "Inline flow content can flow on all sides of the exclusion."
        }, {
          name: "clear",
          description: "Inline flow content can only wrap on top and bottom of the exclusion and must leave the areas to the start and end edges of the exclusion box empty."
        }, {
          name: "end",
          description: "Inline flow content can wrap on the end side of the exclusion area but must leave the area to the start edge of the exclusion area empty."
        }, {
          name: "maximum",
          description: "Inline flow content can wrap on the side of the exclusion with the largest available space for the given line, and must leave the other side of the exclusion empty."
        }, {
          name: "minimum",
          description: "Inline flow content can flow around the edge of the exclusion with the smallest available space within the flow content's containing block, and must leave the other edge of the exclusion empty."
        }, {
          name: "start",
          description: "Inline flow content can wrap on the start edge of the exclusion area but must leave the area to end edge of the exclusion area empty."
        }],
        status: "nonstandard",
        syntax: "auto | both | start | end | maximum | clear",
        relevance: 0,
        description: "An element becomes an exclusion when its 'wrap-flow' property has a computed value other than 'auto'.",
        restrictions: ["enum"]
      }, {
        name: "-ms-wrap-margin",
        browsers: ["E", "IE10"],
        status: "nonstandard",
        syntax: "<length>",
        relevance: 0,
        description: "Gets or sets a value that is used to offset the inner wrap shape from other shapes.",
        restrictions: ["length", "percentage"]
      }, {
        name: "-ms-wrap-through",
        browsers: ["E", "IE10"],
        values: [{
          name: "none",
          description: "The exclusion element does not inherit its parent node's wrapping context. Its descendants are only subject to exclusion shapes defined inside the element."
        }, {
          name: "wrap",
          description: "The exclusion element inherits its parent node's wrapping context. Its descendant inline content wraps around exclusions defined outside the element."
        }],
        status: "nonstandard",
        syntax: "wrap | none",
        relevance: 0,
        description: "Specifies if an element inherits its parent wrapping context. In other words if it is subject to the exclusions defined outside the element.",
        restrictions: ["enum"]
      }