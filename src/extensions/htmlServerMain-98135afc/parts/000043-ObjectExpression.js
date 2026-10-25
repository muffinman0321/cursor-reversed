{
        name: "flex",
        browsers: ["E12", "FF22", "FFA22", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF22", "FFA22", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Retrieves the value of the main size property as the used 'flex-basis'."
        }, {
          name: "content",
          browsers: ["E94", "FF61", "FFA61", "S15", "SM15", "C94", "CA94", "O80"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-09-24",
            baseline_high_date: "2024-03-24"
          },
          description: "Indicates automatic sizing, based on the flex item's content."
        }, {
          name: "none",
          browsers: ["E12", "FF22", "FFA22", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Expands to '0 0 auto'."
        }],
        syntax: "none | [ <'flex-grow'> <'flex-shrink'>? || <'flex-basis'> ]",
        relevance: 84,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies the components of a flexible length: the flex grow factor and flex shrink factor, and the flex basis.",
        restrictions: ["length", "number", "percentage"]
      }, {
        name: "flex-basis",
        browsers: ["E12", "FF22", "FFA22", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF22", "FFA22", "S9", "SM9", "C22", "CA25", "IE11", "O12.1"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-09-30",
            baseline_high_date: "2018-03-30"
          },
          description: "Retrieves the value of the main size property as the used 'flex-basis'."
        }, {
          name: "content",
          browsers: ["E94", "FF61", "FFA61", "S15.4", "SM15.4", "C94", "CA94", "O80"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          },
          description: "Indicates automatic sizing, based on the flex item's content."
        }],
        syntax: "content | <'width'>",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Sets the flex basis.",
        restrictions: ["length", "number", "percentage"]
      }, {
        name: "flex-direction",
        browsers: ["E12", "FF22", "FFA22", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        values: [{
          name: "column",
          browsers: ["E12", "FF22", "FFA22", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container's main axis has the same orientation as the block axis of the current writing mode."
        }, {
          name: "column-reverse",
          browsers: ["E12", "FF81", "FFA81", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-09-22",
            baseline_high_date: "2023-03-22"
          },
          description: "Same as 'column', except the main-start and main-end directions are swapped."
        }, {
          name: "row",
          browsers: ["E12", "FF22", "FFA22", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container's main axis has the same orientation as the inline axis of the current writing mode."
        }, {
          name: "row-reverse",
          browsers: ["E12", "FF81", "FFA81", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-09-22",
            baseline_high_date: "2023-03-22"
          },
          description: "Same as 'row', except the main-start and main-end directions are swapped."
        }],
        syntax: "row | row-reverse | column | column-reverse",
        relevance: 87,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies how flex items are placed in the flex container, by setting the direction of the flex container's main axis.",
        restrictions: ["enum"]
      }, {
        name: "flex-flow",
        browsers: ["E12", "FF28", "FFA28", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        values: [{
          name: "column",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container's main axis has the same orientation as the block axis of the current writing mode."
        }, {
          name: "column-reverse",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 'column', except the main-start and main-end directions are swapped."
        }, {
          name: "nowrap",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container is single-line."
        }, {
          name: "row",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container's main axis has the same orientation as the inline axis of the current writing mode."
        }, {
          name: "row-reverse",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 'row', except the main-start and main-end directions are swapped."
        }, {
          name: "wrap",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flexbox is multi-line."
        }, {
          name: "wrap-reverse",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 'wrap', except the cross-start and cross-end directions are swapped."
        }],
        syntax: "<'flex-direction'> || <'flex-wrap'>",
        relevance: 65,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies how flexbox items are placed in the flexbox.",
        restrictions: ["enum"]
      }, {
        name: "flex-grow",
        browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        syntax: "<number>",
        relevance: 79,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-grow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Sets the flex grow factor. Negative numbers are invalid.",
        restrictions: ["number"]
      }, {
        name: "flex-shrink",
        browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE10", "O12.1"],
        syntax: "<number>",
        relevance: 80,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Sets the flex shrink factor. Negative numbers are invalid.",
        restrictions: ["number"]
      }, {
        name: "flex-wrap",
        browsers: ["E12", "FF28", "FFA28", "S9", "SM9", "C29", "CA29", "IE11", "O16"],
        values: [{
          name: "nowrap",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flex container is single-line."
        }, {
          name: "wrap",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The flexbox is multi-line."
        }, {
          name: "wrap-reverse",
          browsers: ["E12", "FF28", "FFA28", "S7", "SM7", "C21", "CA25", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Same as 'wrap', except the cross-start and cross-end directions are swapped."
        }],
        syntax: "nowrap | wrap | wrap-reverse",
        relevance: 85,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Controls whether the flex container is single-line or multi-line, and the direction of the cross-axis, which determines the direction new lines are stacked in.",
        restrictions: ["enum"]
      }, {
        name: "float",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "inline-end",
          browsers: ["E118", "FF55", "FFA55", "S15", "SM15", "C118", "CA118", "O104"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-10-13"
          },
          description: "A keyword indicating that the element must float on the end side of its containing block. That is the right side with ltr scripts, and the left side with rtl scripts."
        }, {
          name: "inline-start",
          browsers: ["E118", "FF55", "FFA55", "S15", "SM15", "C118", "CA118", "O104"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-10-13"
          },
          description: "A keyword indicating that the element must float on the start side of its containing block. That is the left side with ltr scripts, and the right side with rtl scripts."
        }, {
          name: "left",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element generates a block box that is floated to the left. Content flows on the right side of the box, starting at the top (subject to the 'clear' property)."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The box is not floated."
        }, {
          name: "right",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Similar to 'left', except the box is floated to the right, and content flows on the left side of the box, starting at the top."
        }],
        syntax: "left | right | none | inline-start | inline-end",
        relevance: 87,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/float"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how a box should be floated. It may be set for any element, but only applies to elements that generate boxes that are not absolutely positioned.",
        restrictions: ["enum"]
      }, {
        name: "flood-color",
        browsers: ["E12", "FF3", "FFA4", "S6", "SM6", "C5", "CA18", "IE11", "O15"],
        syntax: "<color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Indicates what color to use to flood the current filter primitive subregion.",
        restrictions: ["color"]
      }, {
        name: "flood-opacity",
        browsers: ["E12", "FF3", "FFA4", "S6", "SM6", "C5", "CA18", "IE11", "O15"],
        syntax: "<'opacity'>",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-opacity"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Indicates what opacity to use to flood the current filter primitive subregion.",
        restrictions: ["number(0-1)", "percentage"]
      }, {
        name: "font",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "100",
          description: "Thin"
        }, {
          name: "200",
          description: "Extra Light (Ultra Light)"
        }, {
          name: "300",
          description: "Light"
        }, {
          name: "400",
          description: "Normal"
        }, {
          name: "500",
          description: "Medium"
        }, {
          name: "600",
          description: "Semi Bold (Demi Bold)"
        }, {
          name: "700",
          description: "Bold"
        }, {
          name: "800",
          description: "Extra Bold (Ultra Bold)"
        }, {
          name: "900",
          description: "Black (Heavy)"
        }, {
          name: "bold",
          description: "Same as 700"
        }, {
          name: "bolder",
          description: "Specifies the weight of the face bolder than the inherited value."
        }, {
          name: "caption",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used for captioned controls (e.g., buttons, drop-downs, etc.)."
        }, {
          name: "icon",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used to label icons."
        }, {
          name: "italic",
          description: "Selects a font that is labeled 'italic', or, if that is not available, one labeled 'oblique'."
        }, {
          name: "large"
        }, {
          name: "larger"
        }, {
          name: "lighter",
          description: "Specifies the weight of the face lighter than the inherited value."
        }, {
          name: "medium"
        }, {
          name: "menu",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used in menus (e.g., dropdown menus and menu lists)."
        }, {
          name: "message-box",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used in dialog boxes."
        }, {
          name: "normal",
          description: "Specifies a face that is not labeled as a small-caps font."
        }, {
          name: "oblique",
          description: "Selects a font that is labeled 'oblique'."
        }, {
          name: "small"
        }, {
          name: "small-caps",
          description: "Specifies a font that is labeled as a small-caps font. If a genuine small-caps font is not available, user agents should simulate a small-caps font."
        }, {
          name: "small-caption",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used for labeling small controls."
        }, {
          name: "smaller"
        }, {
          name: "status-bar",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The font used in window status bars."
        }, {
          name: "x-large"
        }, {
          name: "x-small"
        }, {
          name: "xx-large"
        }, {
          name: "xx-small"
        }],
        syntax: "[ [ <'font-style'> || <font-variant-css2> || <'font-weight'> || <font-width-css3> ]? <'font-size'> [ / <'line-height'> ]? <'font-family'># ] | <system-family-name>",
        relevance: 82,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand property for setting 'font-style', 'font-variant', 'font-weight', 'font-size', 'line-height', and 'font-family', at the same place in the style sheet. The syntax of this property is based on a traditional typographical shorthand notation to set multiple properties related to fonts.",
        restrictions: ["font"]
      }, {
        name: "font-family",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif"
        }, {
          name: "Arial, Helvetica, sans-serif"
        }, {
          name: "Cambria, Cochin, Georgia, Times, 'Times New Roman', serif"
        }, {
          name: "'Courier New', Courier, monospace"
        }, {
          name: "cursive",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "fantasy",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif"
        }, {
          name: "Georgia, 'Times New Roman', Times, serif"
        }, {
          name: "'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif"
        }, {
          name: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
        }, {
          name: "'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif"
        }, {
          name: "monospace",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "sans-serif",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }, {
          name: "serif",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "'Times New Roman', Times, serif"
        }, {
          name: "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif"
        }, {
          name: "Verdana, Geneva, Tahoma, sans-serif"
        }],
        atRule: "@font-palette-values",
        syntax: "<family-name>#",
        relevance: 94,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies a prioritized list of font family names or generic family names. A user agent iterates through the list of family names until it matches an available font that contains a glyph for the character to be rendered.",
        restrictions: ["font"]
      }