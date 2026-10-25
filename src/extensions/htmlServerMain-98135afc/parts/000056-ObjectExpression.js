{
        name: "-webkit-animation-iteration-count",
        browsers: ["C", "S5"],
        values: [{
          name: "infinite",
          description: "Causes the animation to repeat forever."
        }],
        relevance: 50,
        description: "Defines the number of times an animation cycle is played. The default value is one, meaning the animation will play from beginning to end once.",
        restrictions: ["number", "enum"]
      }, {
        name: "-webkit-animation-name",
        browsers: ["C", "S5"],
        values: [{
          name: "none",
          description: "No animation is performed"
        }],
        relevance: 50,
        description: "Defines a list of animations that apply. Each name is used to select the keyframe at-rule that provides the property values for the animation.",
        restrictions: ["identifier", "enum"]
      }, {
        name: "-webkit-animation-play-state",
        browsers: ["C", "S5"],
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
        name: "-webkit-animation-timing-function",
        browsers: ["C", "S5"],
        relevance: 50,
        description: "Describes how the animation will progress over one cycle of its duration. See the 'transition-timing-function'.",
        restrictions: ["timing-function"]
      }, {
        name: "-webkit-appearance",
        browsers: ["C", "S3"],
        values: [{
          name: "button"
        }, {
          name: "button-bevel"
        }, {
          name: "caps-lock-indicator"
        }, {
          name: "caret"
        }, {
          name: "checkbox"
        }, {
          name: "default-button"
        }, {
          name: "listbox"
        }, {
          name: "listitem"
        }, {
          name: "media-fullscreen-button"
        }, {
          name: "media-mute-button"
        }, {
          name: "media-play-button"
        }, {
          name: "media-seek-back-button"
        }, {
          name: "media-seek-forward-button"
        }, {
          name: "media-slider"
        }, {
          name: "media-sliderthumb"
        }, {
          name: "menulist"
        }, {
          name: "menulist-button"
        }, {
          name: "menulist-text"
        }, {
          name: "menulist-textfield"
        }, {
          name: "none"
        }, {
          name: "push-button"
        }, {
          name: "radio"
        }, {
          name: "scrollbarbutton-down"
        }, {
          name: "scrollbarbutton-left"
        }, {
          name: "scrollbarbutton-right"
        }, {
          name: "scrollbarbutton-up"
        }, {
          name: "scrollbargripper-horizontal"
        }, {
          name: "scrollbargripper-vertical"
        }, {
          name: "scrollbarthumb-horizontal"
        }, {
          name: "scrollbarthumb-vertical"
        }, {
          name: "scrollbartrack-horizontal"
        }, {
          name: "scrollbartrack-vertical"
        }, {
          name: "searchfield"
        }, {
          name: "searchfield-cancel-button"
        }, {
          name: "searchfield-decoration"
        }, {
          name: "searchfield-results-button"
        }, {
          name: "searchfield-results-decoration"
        }, {
          name: "slider-horizontal"
        }, {
          name: "sliderthumb-horizontal"
        }, {
          name: "sliderthumb-vertical"
        }, {
          name: "slider-vertical"
        }, {
          name: "square-button"
        }, {
          name: "textarea"
        }, {
          name: "textfield"
        }],
        status: "nonstandard",
        syntax: "none | button | button-bevel | caret | checkbox | default-button | inner-spin-button | listbox | listitem | media-controls-background | media-controls-fullscreen-background | media-current-time-display | media-enter-fullscreen-button | media-exit-fullscreen-button | media-fullscreen-button | media-mute-button | media-overlay-play-button | media-play-button | media-seek-back-button | media-seek-forward-button | media-slider | media-sliderthumb | media-time-remaining-display | media-toggle-closed-captions-button | media-volume-slider | media-volume-slider-container | media-volume-sliderthumb | menulist | menulist-button | menulist-text | menulist-textfield | meter | progress-bar | progress-bar-value | push-button | radio | searchfield | searchfield-cancel-button | searchfield-decoration | searchfield-results-button | searchfield-results-decoration | slider-horizontal | slider-vertical | sliderthumb-horizontal | sliderthumb-vertical | square-button | textarea | textfield | -apple-pay-button",
        relevance: 0,
        description: "Changes the appearance of buttons and other controls to resemble native controls.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-backdrop-filter",
        browsers: ["S9"],
        values: [{
          name: "none",
          description: "No filter effects are applied."
        }, {
          name: "blur()",
          description: "Applies a Gaussian blur to the input image."
        }, {
          name: "brightness()",
          description: "Applies a linear multiplier to input image, making it appear more or less bright."
        }, {
          name: "contrast()",
          description: "Adjusts the contrast of the input."
        }, {
          name: "drop-shadow()",
          description: "Applies a drop shadow effect to the input image."
        }, {
          name: "grayscale()",
          description: "Converts the input image to grayscale."
        }, {
          name: "hue-rotate()",
          description: "Applies a hue rotation on the input image. "
        }, {
          name: "invert()",
          description: "Inverts the samples in the input image."
        }, {
          name: "opacity()",
          description: "Applies transparency to the samples in the input image."
        }, {
          name: "saturate()",
          description: "Saturates the input image."
        }, {
          name: "sepia()",
          description: "Converts the input image to sepia."
        }, {
          name: "url()",
          description: "A filter reference to a <filter> element."
        }],
        relevance: 50,
        description: "Applies a filter effect where the first filter in the list takes the element's background image as the input image.",
        restrictions: ["enum", "url"]
      }, {
        name: "-webkit-backface-visibility",
        browsers: ["C", "S5"],
        values: [{
          name: "hidden"
        }, {
          name: "visible"
        }],
        relevance: 50,
        description: "Determines whether or not the 'back' side of a transformed element is visible when facing the viewer. With an identity transform, the front side of an element faces the viewer.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-background-clip",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Determines the background painting area.",
        restrictions: ["box"]
      }, {
        name: "-webkit-background-composite",
        browsers: ["C", "S3"],
        values: [{
          name: "border"
        }, {
          name: "padding"
        }],
        relevance: 50,
        restrictions: ["enum"]
      }, {
        name: "-webkit-background-origin",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "For elements rendered as a single box, specifies the background positioning area. For elements rendered as multiple boxes (e.g., inline boxes on several lines, boxes on several pages) specifies which boxes 'box-decoration-break' operates on to determine the background positioning area(s).",
        restrictions: ["box"]
      }, {
        name: "-webkit-border-image",
        browsers: ["C", "S5"],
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
        }, {
          name: "url()"
        }],
        relevance: 50,
        description: "Shorthand property for setting 'border-image-source', 'border-image-slice', 'border-image-width', 'border-image-outset' and 'border-image-repeat'. Omitted values are set to their initial values.",
        restrictions: ["length", "percentage", "number", "url", "enum"]
      }, {
        name: "-webkit-box-align",
        browsers: ["C", "S3"],
        values: [{
          name: "baseline",
          description: "If this box orientation is inline-axis or horizontal, all children are placed with their baselines aligned, and extra space placed before or after as necessary. For block flows, the baseline of the first non-empty line box located within the element is used. For tables, the baseline of the first cell is used."
        }, {
          name: "center",
          description: "Any extra space is divided evenly, with half placed above the child and the other half placed after the child."
        }, {
          name: "end",
          description: "For normal direction boxes, the bottom edge of each child is placed along the bottom of the box. Extra space is placed above the element. For reverse direction boxes, the top edge of each child is placed along the top of the box. Extra space is placed below the element."
        }, {
          name: "start",
          description: "For normal direction boxes, the top edge of each child is placed along the top of the box. Extra space is placed below the element. For reverse direction boxes, the bottom edge of each child is placed along the bottom of the box. Extra space is placed above the element."
        }, {
          name: "stretch",
          description: "The height of each child is adjusted to that of the containing block."
        }],
        relevance: 50,
        description: "Specifies the alignment of nested elements within an outer flexible box element.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-box-direction",
        browsers: ["C", "S3"],
        values: [{
          name: "normal",
          description: "A box with a computed value of horizontal for box-orient displays its children from left to right. A box with a computed value of vertical displays its children from top to bottom."
        }, {
          name: "reverse",
          description: "A box with a computed value of horizontal for box-orient displays its children from right to left. A box with a computed value of vertical displays its children from bottom to top."
        }],
        relevance: 50,
        description: "In webkit applications, -webkit-box-direction specifies whether a box lays out its contents normally (from the top or left edge), or in reverse (from the bottom or right edge).",
        restrictions: ["enum"]
      }, {
        name: "-webkit-box-flex",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Specifies an element's flexibility.",
        restrictions: ["number"]
      }, {
        name: "-webkit-box-flex-group",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Flexible elements can be assigned to flex groups using the 'box-flex-group' property.",
        restrictions: ["integer"]
      }, {
        name: "-webkit-box-ordinal-group",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Indicates the ordinal group the element belongs to. Elements with a lower ordinal group are displayed before those with a higher ordinal group.",
        restrictions: ["integer"]
      }, {
        name: "-webkit-box-orient",
        browsers: ["C", "S3"],
        values: [{
          name: "block-axis",
          description: "Elements are oriented along the box's axis."
        }, {
          name: "horizontal",
          description: "The box displays its children from left to right in a horizontal line."
        }, {
          name: "inline-axis",
          description: "Elements are oriented vertically."
        }, {
          name: "vertical",
          description: "The box displays its children from stacked from top to bottom vertically."
        }],
        relevance: 50,
        description: "In webkit applications, -webkit-box-orient specifies whether a box lays out its contents horizontally or vertically.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-box-pack",
        browsers: ["C", "S3"],
        values: [{
          name: "center",
          description: "The extra space is divided evenly, with half placed before the first child and the other half placed after the last child."
        }, {
          name: "end",
          description: "For normal direction boxes, the right edge of the last child is placed at the right side, with all extra space placed before the first child. For reverse direction boxes, the left edge of the first child is placed at the left side, with all extra space placed after the last child."
        }, {
          name: "justify",
          description: "The space is divided evenly in-between each child, with none of the extra space placed before the first child or after the last child. If there is only one child, treat the pack value as if it were start."
        }, {
          name: "start",
          description: "For normal direction boxes, the left edge of the first child is placed at the left side, with all extra space placed after the last child. For reverse direction boxes, the right edge of the last child is placed at the right side, with all extra space placed before the first child."
        }],
        relevance: 50,
        description: "Specifies alignment of child elements within the current element in the direction of orientation.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-box-reflect",
        browsers: ["E79", "S4", "SM3.2", "C4", "CA18", "O15"],
        values: [{
          name: "above",
          description: "The reflection appears above the border box."
        }, {
          name: "below",
          description: "The reflection appears below the border box."
        }, {
          name: "left",
          description: "The reflection appears to the left of the border box."
        }, {
          name: "right",
          description: "The reflection appears to the right of the border box."
        }],
        status: "nonstandard",
        syntax: "[ above | below | right | left ]? <length>? <image>?",
        relevance: 0,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-box-reflect"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines a reflection of a border box."
      }, {
        name: "-webkit-box-sizing",
        browsers: ["C", "S3"],
        values: [{
          name: "border-box",
          description: "The specified width and height (and respective min/max properties) on this element determine the border box of the element."
        }, {
          name: "content-box",
          description: "Behavior of width and height as specified by CSS2.1. The specified width and height (and respective min/max properties) apply to the width and height respectively of the content box of the element."
        }],
        relevance: 50,
        description: "Box Model addition in CSS3.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-break-after",
        browsers: ["S7"],
        values: [{
          name: "always",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          description: "Neither force nor forbid a page/column break before/after the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break before/after the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break before/after the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break before/after the generated box."
        }, {
          name: "avoid-region"
        }, {
          name: "column",
          description: "Always force a column break before/after the generated box."
        }, {
          name: "left",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "region"
        }, {
          name: "right",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        relevance: 50,
        description: "Describes the page/column break behavior before the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-break-before",
        browsers: ["S7"],
        values: [{
          name: "always",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          description: "Neither force nor forbid a page/column break before/after the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break before/after the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break before/after the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break before/after the generated box."
        }, {
          name: "avoid-region"
        }, {
          name: "column",
          description: "Always force a column break before/after the generated box."
        }, {
          name: "left",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "region"
        }, {
          name: "right",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        relevance: 50,
        description: "Describes the page/column break behavior before the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-break-inside",
        browsers: ["S7"],
        values: [{
          name: "auto",
          description: "Neither force nor forbid a page/column break inside the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break inside the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break inside the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break inside the generated box."
        }, {
          name: "avoid-region"
        }],
        relevance: 50,
        description: "Describes the page/column break behavior inside the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-column-break-after",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "always",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          description: "Neither force nor forbid a page/column break before/after the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break before/after the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break before/after the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break before/after the generated box."
        }, {
          name: "avoid-region"
        }, {
          name: "column",
          description: "Always force a column break before/after the generated box."
        }, {
          name: "left",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "region"
        }, {
          name: "right",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "Describes the page/column break behavior before the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-column-break-before",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "always",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "auto",
          description: "Neither force nor forbid a page/column break before/after the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break before/after the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break before/after the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break before/after the generated box."
        }, {
          name: "avoid-region"
        }, {
          name: "column",
          description: "Always force a column break before/after the generated box."
        }, {
          name: "left",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a left page."
        }, {
          name: "page",
          description: "Always force a page break before/after the generated box."
        }, {
          name: "region"
        }, {
          name: "right",
          description: "Force one or two page breaks before/after the generated box so that the next page is formatted as a right page."
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "Describes the page/column break behavior before the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-column-break-inside",
        browsers: ["E79", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "auto",
          description: "Neither force nor forbid a page/column break inside the generated box."
        }, {
          name: "avoid",
          description: "Avoid a page/column break inside the generated box."
        }, {
          name: "avoid-column",
          description: "Avoid a column break inside the generated box."
        }, {
          name: "avoid-page",
          description: "Avoid a page break inside the generated box."
        }, {
          name: "avoid-region"
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "Describes the page/column break behavior inside the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-column-count",
        browsers: ["C", "S3"],
        values: [{
          name: "auto",
          description: "Determines the number of columns by the 'column-width' property and the element width."
        }],
        relevance: 50,
        description: "Describes the optimal number of columns into which the content of the element will be flowed.",
        restrictions: ["integer"]
      }, {
        name: "-webkit-column-gap",
        browsers: ["C", "S3"],
        values: [{
          name: "normal",
          description: "User agent specific and typically equivalent to 1em."
        }],
        relevance: 50,
        description: "Sets the gap between columns. If there is a column rule between columns, it will appear in the middle of the gap.",
        restrictions: ["length"]
      }, {
        name: "-webkit-column-rule",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "This property is a shorthand for setting 'column-rule-width', 'column-rule-style', and 'column-rule-color' at the same place in the style sheet. Omitted values are set to their initial values.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "-webkit-column-rule-color",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Sets the color of the column rule",
        restrictions: ["color"]
      }, {
        name: "-webkit-column-rule-style",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Sets the style of the rule between columns of an element.",
        restrictions: ["line-style"]
      }, {
        name: "-webkit-column-rule-width",
        browsers: ["C", "S3"],
        relevance: 50,
        description: "Sets the width of the rule between columns. Negative values are not allowed.",
        restrictions: ["length", "line-width"]
      }, {
        name: "-webkit-columns",
        browsers: ["C", "S3"],
        values: [{
          name: "auto",
          description: "The width depends on the values of other properties."
        }],
        relevance: 50,
        description: "A shorthand property which sets both 'column-width' and 'column-count'.",
        restrictions: ["length", "integer"]
      }, {
        name: "-webkit-column-span",
        browsers: ["C", "S3"],
        values: [{
          name: "all",
          description: "The element spans across all columns. Content in the normal flow that appears before the element is automatically balanced across all columns before the element appear."
        }, {
          name: "none",
          description: "The element does not span multiple columns."
        }],
        relevance: 50,
        description: "Describes the page/column break behavior after the generated box.",
        restrictions: ["enum"]
      }, {
        name: "-webkit-column-width",
        browsers: ["C", "S3"],
        values: [{
          name: "auto",
          description: "The width depends on the values of other properties."
        }],
        relevance: 50,
        description: "This property describes the width of columns in multicol elements.",
        restrictions: ["length"]
      }, {
        name: "-webkit-filter",
        browsers: ["C18", "O15", "S6"],
        values: [{
          name: "none",
          description: "No filter effects are applied."
        }, {
          name: "blur()",
          description: "Applies a Gaussian blur to the input image."
        }, {
          name: "brightness()",
          description: "Applies a linear multiplier to input image, making it appear more or less bright."
        }, {
          name: "contrast()",
          description: "Adjusts the contrast of the input."
        }, {
          name: "drop-shadow()",
          description: "Applies a drop shadow effect to the input image."
        }, {
          name: "grayscale()",
          description: "Converts the input image to grayscale."
        }, {
          name: "hue-rotate()",
          description: "Applies a hue rotation on the input image. "
        }, {
          name: "invert()",
          description: "Inverts the samples in the input image."
        }, {
          name: "opacity()",
          description: "Applies transparency to the samples in the input image."
        }, {
          name: "saturate()",
          description: "Saturates the input image."
        }, {
          name: "sepia()",
          description: "Converts the input image to sepia."
        }, {
          name: "url()",
          description: "A filter reference to a <filter> element."
        }],
        relevance: 50,
        description: "Processes an element's rendering before it is displayed in the document, by applying one or more filter effects.",
        restrictions: ["enum", "url"]
      }, {
        name: "-webkit-flow-from",
        browsers: ["S6.1"],
        values: [{
          name: "none",
          description: "The block container is not a CSS Region."
        }],
        relevance: 50,
        description: "Makes a block container a region and associates it with a named flow.",
        restrictions: ["identifier"]
      }, {
        name: "-webkit-flow-into",
        browsers: ["S6.1"],
        values: [{
          name: "none",
          description: "The element is not moved to a named flow and normal CSS processing takes place."
        }],
        relevance: 50,
        description: "Places an element or its contents into a named flow.",
        restrictions: ["identifier"]
      }, {
        name: "-webkit-font-feature-settings",
        browsers: ["C16"],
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
          name: "off"
        }, {
          name: "on"
        }],
        relevance: 50,
        description: "This property provides low-level control over OpenType font features. It is intended as a way of providing access to font features that are not widely used but are needed for a particular use case.",
        restrictions: ["string", "integer"]
      }, {
        name: "-webkit-hyphens",
        browsers: ["S5.1"],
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
        name: "-webkit-line-break",
        browsers: ["C", "S3"],
        values: [{
          name: "after-white-space"
        }, {
          name: "normal"
        }],
        relevance: 50,
        description: "Specifies line-breaking rules for CJK (Chinese, Japanese, and Korean) text."
      }, {
        name: "-webkit-margin-bottom-collapse",
        browsers: ["C", "S3"],
        values: [{
          name: "collapse"
        }, {
          name: "discard"
        }, {
          name: "separate"
        }],
        relevance: 50,
        restrictions: ["enum"]
      }, {
        name: "-webkit-margin-collapse",
        browsers: ["C", "S3"],
        values: [{
          name: "collapse"
        }, {
          name: "discard"
        }, {
          name: "separate"
        }],
        relevance: 50,
        restrictions: ["enum"]
      }, {
        name: "-webkit-margin-start",
        browsers: ["C", "S3"],
        values: [{
          name: "auto"
        }],
        relevance: 50,
        restrictions: ["percentage", "length"]
      }, {
        name: "-webkit-margin-top-collapse",
        browsers: ["C", "S3"],
        values: [{
          name: "collapse"
        }, {
          name: "discard"
        }, {
          name: "separate"
        }],
        relevance: 50,
        restrictions: ["enum"]
      }, {
        name: "-webkit-mask-clip",
        browsers: ["C", "O15", "S4"],
        status: "nonstandard",
        syntax: "[ <coord-box> | no-clip | border | padding | content | text ]#",
        relevance: 0,
        description: "Determines the mask painting area, which determines the area that is affected by the mask.",
        restrictions: ["box"]
      }, {
        name: "-webkit-mask-image",
        browsers: ["C", "O15", "S4"],
        values: [{
          name: "none",
          description: "Counts as a transparent black image layer."
        }, {
          name: "url()",
          description: "Reference to a <mask element or to a CSS image."
        }],
        status: "nonstandard",
        syntax: "<mask-reference>#",
        relevance: 0,
        description: "Sets the mask layer image of an element.",
        restrictions: ["url", "image", "enum"]
      }, {
        name: "-webkit-mask-origin",
        browsers: ["C", "O15", "S4"],
        status: "nonstandard",
        syntax: "[ <coord-box> | border | padding | content ]#",
        relevance: 0,
        description: "Specifies the mask positioning area.",
        restrictions: ["box"]
      }, {
        name: "-webkit-mask-repeat",
        browsers: ["C", "O15", "S4"],
        status: "nonstandard",
        syntax: "<repeat-style>#",
        relevance: 0,
        description: "Specifies how mask layer images are tiled after they have been sized and positioned.",
        restrictions: ["repeat"]
      }, {
        name: "-webkit-mask-size",
        browsers: ["C", "O15", "S4"],
        values: [{
          name: "auto",
          description: "Resolved by using the image's intrinsic ratio and the size of the other dimension, or failing that, using the image's intrinsic size, or failing that, treating it as 100%."
        }, {
          name: "contain",
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the largest size such that both its width and its height can fit inside the background positioning area."
        }, {
          name: "cover",
          description: "Scale the image, while preserving its intrinsic aspect ratio (if any), to the smallest size such that both its width and its height can completely cover the background positioning area."
        }],
        status: "nonstandard",
        syntax: "<bg-size>#",
        relevance: 0,
        description: "Specifies the size of the mask layer images.",
        restrictions: ["length", "percentage", "enum"]
      }, {
        name: "-webkit-nbsp-mode",
        browsers: ["S4", "SM3.2"],
        values: [{
          name: "normal"
        }, {
          name: "space"
        }],
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: "Defines the behavior of nonbreaking spaces within text."
      }, {
        name: "-webkit-overflow-scrolling",
        browsers: ["C", "S5"],
        values: [{
          name: "auto"
        }, {
          name: "touch"
        }],
        status: "nonstandard",
        syntax: "auto | touch",
        relevance: 0,
        description: "Specifies whether to use native-style scrolling in an overflow:scroll element."
      }, {
        name: "-webkit-padding-start",
        browsers: ["C", "S3"],
        relevance: 50,
        restrictions: ["percentage", "length"]
      }