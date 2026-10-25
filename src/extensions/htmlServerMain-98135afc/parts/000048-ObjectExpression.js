{
        name: "min-height",
        browsers: ["E12", "FF3", "FFA4", "S1.3", "SM1", "C1", "CA18", "IE7", "O4"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF34", "FFA34", "S7", "SM7", "C21", "CA25", "O12.1"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "fit-content",
          browsers: ["E79", "FF94", "FFA94", "S11", "SM11", "C46", "CA46", "O44"],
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
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Use the min-content inline size or min-content block size, as appropriate to the writing mode."
        }],
        syntax: "auto | <length-percentage [0,\u221E]> | min-content | max-content | fit-content | fit-content(<length-percentage [0,\u221E]>) | <calc-size()> | <anchor-size()>",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Allows authors to constrain content height to a certain range.",
        restrictions: ["length", "percentage"]
      }, {
        name: "min-inline-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        syntax: "<'min-width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Minimal size of an element in the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "min-width",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE7", "O4"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF34", "FFA34", "S7", "SM7", "C21", "CA25", "O12.1"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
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
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O33"],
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
        relevance: 88,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Allows authors to constrain content width to a certain range.",
        restrictions: ["length", "percentage"]
      }, {
        name: "mix-blend-mode",
        browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
        values: [{
          name: "normal",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Default attribute which specifies no blending"
        }, {
          name: "multiply",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The source color is multiplied by the destination color and replaces the destination."
        }, {
          name: "screen",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Multiplies the complements of the backdrop and source color values, then complements the result."
        }, {
          name: "overlay",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Multiplies or screens the colors, depending on the backdrop color value."
        }, {
          name: "darken",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Selects the darker of the backdrop and source colors."
        }, {
          name: "lighten",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Selects the lighter of the backdrop and source colors."
        }, {
          name: "color-dodge",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Brightens the backdrop color to reflect the source color."
        }, {
          name: "color-burn",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Darkens the backdrop color to reflect the source color."
        }, {
          name: "hard-light",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Multiplies or screens the colors, depending on the source color value."
        }, {
          name: "soft-light",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Darkens or lightens the colors, depending on the source color value."
        }, {
          name: "difference",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Subtracts the darker of the two constituent colors from the lighter color.."
        }, {
          name: "exclusion",
          browsers: ["E79", "FF32", "FFA32", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces an effect similar to that of the Difference mode but lower in contrast."
        }, {
          name: "hue",
          browsers: ["E79", "FF32", "FFA32", "S10", "SM10", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Creates a color with the hue of the source color and the saturation and luminosity of the backdrop color."
        }, {
          name: "saturation",
          browsers: ["E79", "FF32", "FFA32", "S10", "SM10", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Creates a color with the saturation of the source color and the hue and luminosity of the backdrop color."
        }, {
          name: "color",
          browsers: ["E79", "FF32", "FFA32", "S10", "SM10", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Creates a color with the hue and saturation of the source color and the luminosity of the backdrop color."
        }, {
          name: "luminosity",
          browsers: ["E79", "FF32", "FFA32", "S10", "SM10", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Creates a color with the luminosity of the source color and the hue and saturation of the backdrop color."
        }],
        syntax: "<blend-mode> | plus-darker | plus-lighter",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Defines the formula that must be used to mix the colors with the backdrop.",
        restrictions: ["enum"]
      }, {
        name: "motion",
        browsers: ["C46", "O33"],
        values: [{
          name: "none",
          description: "No motion path gets created."
        }, {
          name: "path()",
          description: "Defines an SVG path as a string, with optional 'fill-rule' as the first argument."
        }, {
          name: "auto",
          description: "Indicates that the object is rotated by the angle of the direction of the motion path."
        }, {
          name: "reverse",
          description: "Indicates that the object is rotated by the angle of the direction of the motion path plus 180 degrees."
        }],
        relevance: 50,
        description: "Shorthand property for setting 'motion-path', 'motion-offset' and 'motion-rotation'.",
        restrictions: ["url", "length", "percentage", "angle", "shape", "geometry-box", "enum"]
      }, {
        name: "motion-offset",
        browsers: ["C46", "O33"],
        relevance: 50,
        description: "A distance that describes the position along the specified motion path.",
        restrictions: ["length", "percentage"]
      }, {
        name: "motion-path",
        browsers: ["C46", "O33"],
        values: [{
          name: "none",
          description: "No motion path gets created."
        }, {
          name: "path()",
          description: "Defines an SVG path as a string, with optional 'fill-rule' as the first argument."
        }],
        relevance: 50,
        description: "Specifies the motion path the element gets positioned at.",
        restrictions: ["url", "shape", "geometry-box", "enum"]
      }, {
        name: "motion-rotation",
        browsers: ["C46", "O33"],
        values: [{
          name: "auto",
          description: "Indicates that the object is rotated by the angle of the direction of the motion path."
        }, {
          name: "reverse",
          description: "Indicates that the object is rotated by the angle of the direction of the motion path plus 180 degrees."
        }],
        relevance: 50,
        description: "Defines the direction of the element while positioning along the motion path.",
        restrictions: ["angle"]
      }, {
        name: "-moz-animation",
        browsers: ["FF9"],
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
        name: "-moz-animation-delay",
        browsers: ["FF9"],
        relevance: 50,
        description: "Defines when the animation will start.",
        restrictions: ["time"]
      }, {
        name: "-moz-animation-direction",
        browsers: ["FF9"],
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
        name: "-moz-animation-duration",
        browsers: ["FF9"],
        relevance: 50,
        description: "Defines the length of time that an animation takes to complete one cycle.",
        restrictions: ["time"]
      }, {
        name: "-moz-animation-iteration-count",
        browsers: ["FF9"],
        values: [{
          name: "infinite",
          description: "Causes the animation to repeat forever."
        }],
        relevance: 50,
        description: "Defines the number of times an animation cycle is played. The default value is one, meaning the animation will play from beginning to end once.",
        restrictions: ["number", "enum"]
      }, {
        name: "-moz-animation-name",
        browsers: ["FF9"],
        values: [{
          name: "none",
          description: "No animation is performed"
        }],
        relevance: 50,
        description: "Defines a list of animations that apply. Each name is used to select the keyframe at-rule that provides the property values for the animation.",
        restrictions: ["identifier", "enum"]
      }, {
        name: "-moz-animation-play-state",
        browsers: ["FF9"],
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
        name: "-moz-animation-timing-function",
        browsers: ["FF9"],
        relevance: 50,
        description: "Describes how the animation will progress over one cycle of its duration. See the 'transition-timing-function'.",
        restrictions: ["timing-function"]
      }, {
        name: "-moz-appearance",
        browsers: ["FF1"],
        values: [{
          name: "button"
        }, {
          name: "button-arrow-down"
        }, {
          name: "button-arrow-next"
        }, {
          name: "button-arrow-previous"
        }, {
          name: "button-arrow-up"
        }, {
          name: "button-bevel"
        }, {
          name: "checkbox"
        }, {
          name: "checkbox-container"
        }, {
          name: "checkbox-label"
        }, {
          name: "dialog"
        }, {
          name: "groupbox"
        }, {
          name: "listbox"
        }, {
          name: "menuarrow"
        }, {
          name: "menuimage"
        }, {
          name: "menuitem"
        }, {
          name: "menuitemtext"
        }, {
          name: "menulist"
        }, {
          name: "menulist-button"
        }, {
          name: "menulist-text"
        }, {
          name: "menulist-textfield"
        }, {
          name: "menupopup"
        }, {
          name: "menuradio"
        }, {
          name: "menuseparator"
        }, {
          name: "-moz-mac-unified-toolbar"
        }, {
          name: "-moz-win-borderless-glass"
        }, {
          name: "-moz-win-browsertabbar-toolbox"
        }, {
          name: "-moz-win-communications-toolbox"
        }, {
          name: "-moz-win-glass"
        }, {
          name: "-moz-win-media-toolbox"
        }, {
          name: "none"
        }, {
          name: "progressbar"
        }, {
          name: "progresschunk"
        }, {
          name: "radio"
        }, {
          name: "radio-container"
        }, {
          name: "radio-label"
        }, {
          name: "radiomenuitem"
        }, {
          name: "resizer"
        }, {
          name: "resizerpanel"
        }, {
          name: "scrollbarbutton-down"
        }, {
          name: "scrollbarbutton-left"
        }, {
          name: "scrollbarbutton-right"
        }, {
          name: "scrollbarbutton-up"
        }, {
          name: "scrollbar-small"
        }, {
          name: "scrollbartrack-horizontal"
        }, {
          name: "scrollbartrack-vertical"
        }, {
          name: "separator"
        }, {
          name: "spinner"
        }, {
          name: "spinner-downbutton"
        }, {
          name: "spinner-textfield"
        }, {
          name: "spinner-upbutton"
        }, {
          name: "statusbar"
        }, {
          name: "statusbarpanel"
        }, {
          name: "tab"
        }, {
          name: "tabpanels"
        }, {
          name: "tab-scroll-arrow-back"
        }, {
          name: "tab-scroll-arrow-forward"
        }, {
          name: "textfield"
        }, {
          name: "textfield-multiline"
        }, {
          name: "toolbar"
        }, {
          name: "toolbox"
        }, {
          name: "tooltip"
        }, {
          name: "treeheadercell"
        }, {
          name: "treeheadersortarrow"
        }, {
          name: "treeitem"
        }, {
          name: "treetwistyopen"
        }, {
          name: "treeview"
        }, {
          name: "treewisty"
        }, {
          name: "window"
        }],
        status: "nonstandard",
        syntax: "none | button | button-arrow-down | button-arrow-next | button-arrow-previous | button-arrow-up | button-bevel | button-focus | caret | checkbox | checkbox-container | checkbox-label | checkmenuitem | dualbutton | groupbox | listbox | listitem | menuarrow | menubar | menucheckbox | menuimage | menuitem | menuitemtext | menulist | menulist-button | menulist-text | menulist-textfield | menupopup | menuradio | menuseparator | meterbar | meterchunk | progressbar | progressbar-vertical | progresschunk | progresschunk-vertical | radio | radio-container | radio-label | radiomenuitem | range | range-thumb | resizer | resizerpanel | scale-horizontal | scalethumbend | scalethumb-horizontal | scalethumbstart | scalethumbtick | scalethumb-vertical | scale-vertical | scrollbarbutton-down | scrollbarbutton-left | scrollbarbutton-right | scrollbarbutton-up | scrollbarthumb-horizontal | scrollbarthumb-vertical | scrollbartrack-horizontal | scrollbartrack-vertical | searchfield | separator | sheet | spinner | spinner-downbutton | spinner-textfield | spinner-upbutton | splitter | statusbar | statusbarpanel | tab | tabpanel | tabpanels | tab-scroll-arrow-back | tab-scroll-arrow-forward | textfield | textfield-multiline | toolbar | toolbarbutton | toolbarbutton-dropdown | toolbargripper | toolbox | tooltip | treeheader | treeheadercell | treeheadersortarrow | treeitem | treeline | treetwisty | treetwistyopen | treeview | -moz-mac-unified-toolbar | -moz-win-borderless-glass | -moz-win-browsertabbar-toolbox | -moz-win-communicationstext | -moz-win-communications-toolbox | -moz-win-exclude-glass | -moz-win-glass | -moz-win-mediatext | -moz-win-media-toolbox | -moz-window-button-box | -moz-window-button-box-maximized | -moz-window-button-close | -moz-window-button-maximize | -moz-window-button-minimize | -moz-window-button-restore | -moz-window-frame-bottom | -moz-window-frame-left | -moz-window-frame-right | -moz-window-titlebar | -moz-window-titlebar-maximized",
        relevance: 0,
        description: "Used in Gecko (Firefox) to display an element using a platform-native styling based on the operating system's theme.",
        restrictions: ["enum"]
      }, {
        name: "-moz-backface-visibility",
        browsers: ["FF10"],
        values: [{
          name: "hidden"
        }, {
          name: "visible"
        }],
        relevance: 50,
        description: "Determines whether or not the 'back' side of a transformed element is visible when facing the viewer. With an identity transform, the front side of an element faces the viewer.",
        restrictions: ["enum"]
      }, {
        name: "-moz-background-clip",
        browsers: ["FF1-3.6"],
        values: [{
          name: "padding"
        }],
        relevance: 50,
        description: "Determines the background painting area.",
        restrictions: ["box", "enum"]
      }, {
        name: "-moz-background-inline-policy",
        browsers: ["FF1"],
        values: [{
          name: "bounding-box"
        }, {
          name: "continuous"
        }, {
          name: "each-box"
        }],
        relevance: 50,
        description: "In Gecko-based applications like Firefox, the -moz-background-inline-policy CSS property specifies how the background image of an inline element is determined when the content of the inline element wraps onto multiple lines. The choice of position has significant effects on repetition.",
        restrictions: ["enum"]
      }, {
        name: "-moz-background-origin",
        browsers: ["FF1"],
        relevance: 50,
        description: "For elements rendered as a single box, specifies the background positioning area. For elements rendered as multiple boxes (e.g., inline boxes on several lines, boxes on several pages) specifies which boxes 'box-decoration-break' operates on to determine the background positioning area(s).",
        restrictions: ["box"]
      }, {
        name: "-moz-border-bottom-colors",
        browsers: ["FF1"],
        status: "nonstandard",
        syntax: "<color>+ | none",
        relevance: 0,
        description: "Sets a list of colors for the bottom border.",
        restrictions: ["color"]
      }, {
        name: "-moz-border-image",
        browsers: ["FF3.6"],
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
        name: "-moz-border-left-colors",
        browsers: ["FF1"],
        status: "nonstandard",
        syntax: "<color>+ | none",
        relevance: 0,
        description: "Sets a list of colors for the bottom border.",
        restrictions: ["color"]
      }, {
        name: "-moz-border-right-colors",
        browsers: ["FF1"],
        status: "nonstandard",
        syntax: "<color>+ | none",
        relevance: 0,
        description: "Sets a list of colors for the bottom border.",
        restrictions: ["color"]
      }, {
        name: "-moz-border-top-colors",
        browsers: ["FF1"],
        status: "nonstandard",
        syntax: "<color>+ | none",
        relevance: 0,
        description: "Ske Firefox, -moz-border-bottom-colors sets a list of colors for the bottom border.",
        restrictions: ["color"]
      }, {
        name: "-moz-box-align",
        browsers: ["FF1"],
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
        description: "Specifies how a XUL box aligns its contents across (perpendicular to) the direction of its layout. The effect of this is only visible if there is extra space in the box.",
        restrictions: ["enum"]
      }, {
        name: "-moz-box-direction",
        browsers: ["FF1"],
        values: [{
          name: "normal",
          description: "A box with a computed value of horizontal for box-orient displays its children from left to right. A box with a computed value of vertical displays its children from top to bottom."
        }, {
          name: "reverse",
          description: "A box with a computed value of horizontal for box-orient displays its children from right to left. A box with a computed value of vertical displays its children from bottom to top."
        }],
        relevance: 50,
        description: "Specifies whether a box lays out its contents normally (from the top or left edge), or in reverse (from the bottom or right edge).",
        restrictions: ["enum"]
      }, {
        name: "-moz-box-flex",
        browsers: ["FF1"],
        relevance: 50,
        description: "Specifies how a box grows to fill the box that contains it, in the direction of the containing box's layout.",
        restrictions: ["number"]
      }, {
        name: "-moz-box-flexgroup",
        browsers: ["FF1"],
        relevance: 50,
        description: "Flexible elements can be assigned to flex groups using the 'box-flex-group' property.",
        restrictions: ["integer"]
      }, {
        name: "-moz-box-ordinal-group",
        browsers: ["FF1"],
        relevance: 50,
        description: "Indicates the ordinal group the element belongs to. Elements with a lower ordinal group are displayed before those with a higher ordinal group.",
        restrictions: ["integer"]
      }, {
        name: "-moz-box-orient",
        browsers: ["FF1"],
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
        description: "In Mozilla applications, -moz-box-orient specifies whether a box lays out its contents horizontally or vertically.",
        restrictions: ["enum"]
      }, {
        name: "-moz-box-pack",
        browsers: ["FF1"],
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
        description: "Specifies how a box packs its contents in the direction of its layout. The effect of this is only visible if there is extra space in the box.",
        restrictions: ["enum"]
      }, {
        name: "-moz-box-sizing",
        browsers: ["FF1"],
        values: [{
          name: "border-box",
          description: "The specified width and height (and respective min/max properties) on this element determine the border box of the element."
        }, {
          name: "content-box",
          description: "Behavior of width and height as specified by CSS2.1. The specified width and height (and respective min/max properties) apply to the width and height respectively of the content box of the element."
        }, {
          name: "padding-box",
          description: "The specified width and height (and respective min/max properties) on this element determine the padding box of the element."
        }],
        relevance: 50,
        description: "Box Model addition in CSS3.",
        restrictions: ["enum"]
      }, {
        name: "-moz-column-count",
        browsers: ["FF3.5"],
        values: [{
          name: "auto",
          description: "Determines the number of columns by the 'column-width' property and the element width."
        }],
        relevance: 50,
        description: "Describes the optimal number of columns into which the content of the element will be flowed.",
        restrictions: ["integer"]
      }, {
        name: "-moz-column-gap",
        browsers: ["FF3.5"],
        values: [{
          name: "normal",
          description: "User agent specific and typically equivalent to 1em."
        }],
        relevance: 50,
        description: "Sets the gap between columns. If there is a column rule between columns, it will appear in the middle of the gap.",
        restrictions: ["length"]
      }, {
        name: "-moz-column-rule",
        browsers: ["FF3.5"],
        relevance: 50,
        description: "Shorthand for setting 'column-rule-width', 'column-rule-style', and 'column-rule-color' at the same place in the style sheet. Omitted values are set to their initial values.",
        restrictions: ["length", "line-width", "line-style", "color"]
      }, {
        name: "-moz-column-rule-color",
        browsers: ["FF3.5"],
        relevance: 50,
        description: "Sets the color of the column rule",
        restrictions: ["color"]
      }, {
        name: "-moz-column-rule-style",
        browsers: ["FF3.5"],
        relevance: 50,
        description: "Sets the style of the rule between columns of an element.",
        restrictions: ["line-style"]
      }, {
        name: "-moz-column-rule-width",
        browsers: ["FF3.5"],
        relevance: 50,
        description: "Sets the width of the rule between columns. Negative values are not allowed.",
        restrictions: ["length", "line-width"]
      }