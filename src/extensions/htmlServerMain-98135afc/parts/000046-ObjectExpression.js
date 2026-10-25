{
        name: "grid-template",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Sets all three properties to their initial values."
        }, {
          name: "min-content",
          description: "Represents the largest min-content contribution of the grid items occupying the grid track."
        }, {
          name: "max-content",
          description: "Represents the largest max-content contribution of the grid items occupying the grid track."
        }, {
          name: "auto",
          description: "As a maximum, identical to 'max-content'. As a minimum, represents the largest minimum size (as specified by min-width/min-height) of the grid items occupying the grid track."
        }, {
          name: "subgrid",
          description: "Sets 'grid-template-rows' and 'grid-template-columns' to 'subgrid', and 'grid-template-areas' to its initial value."
        }, {
          name: "minmax()",
          description: "Defines a size range greater than or equal to min and less than or equal to max."
        }, {
          name: "repeat()",
          description: "Represents a repeated fragment of the track list, allowing a large number of columns or rows that exhibit a recurring pattern to be written in a more compact form."
        }],
        syntax: "none | [ <'grid-template-rows'> / <'grid-template-columns'> ] | [ <line-names>? <string> <track-size>? <line-names>? ]+ [ / <explicit-track-list> ]?",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Shorthand for setting grid-template-columns, grid-template-rows, and grid-template-areas in a single declaration.",
        restrictions: ["identifier", "length", "percentage", "string", "enum"]
      }, {
        name: "grid-template-areas",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The grid container doesn't define any named grid areas."
        }],
        syntax: "none | <string>+",
        relevance: 58,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "Specifies named grid areas, which are not associated with any particular grid item, but can be referenced from the grid-placement properties.",
        restrictions: ["string"]
      }, {
        name: "grid-template-columns",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "IE10", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "There is no explicit grid; any rows/columns will be implicitly generated."
        }, {
          name: "min-content",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Represents the largest min-content contribution of the grid items occupying the grid track."
        }, {
          name: "max-content",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Represents the largest max-content contribution of the grid items occupying the grid track."
        }, {
          name: "auto",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "As a maximum, identical to 'max-content'. As a minimum, represents the largest minimum size (as specified by min-width/min-height) of the grid items occupying the grid track."
        }, {
          name: "subgrid",
          browsers: ["E117", "FF71", "FFA79", "S16", "SM16", "C117", "CA117", "O103"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-15"
          },
          description: "Indicates that the grid will align to its parent grid in that axis."
        }, {
          name: "minmax()",
          description: "Defines a size range greater than or equal to min and less than or equal to max."
        }, {
          name: "repeat()",
          description: "Represents a repeated fragment of the track list, allowing a large number of columns or rows that exhibit a recurring pattern to be written in a more compact form."
        }],
        syntax: "none | <track-list> | <auto-track-list> | subgrid <line-name-list>?",
        relevance: 72,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "specifies, as a space-separated track list, the line names and track sizing functions of the grid.",
        restrictions: ["identifier", "length", "percentage", "enum"]
      }, {
        name: "grid-template-rows",
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "IE10", "O44"],
        values: [{
          name: "none",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "There is no explicit grid; any rows/columns will be implicitly generated."
        }, {
          name: "min-content",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Represents the largest min-content contribution of the grid items occupying the grid track."
        }, {
          name: "max-content",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Represents the largest max-content contribution of the grid items occupying the grid track."
        }, {
          name: "auto",
          browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "As a maximum, identical to 'max-content'. As a minimum, represents the largest minimum size (as specified by min-width/min-height) of the grid items occupying the grid track."
        }, {
          name: "subgrid",
          browsers: ["E117", "FF71", "FFA79", "S16", "SM16", "C117", "CA117", "O103"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-15"
          },
          description: "Indicates that the grid will align to its parent grid in that axis."
        }, {
          name: "minmax()",
          description: "Defines a size range greater than or equal to min and less than or equal to max."
        }, {
          name: "repeat()",
          description: "Represents a repeated fragment of the track list, allowing a large number of columns or rows that exhibit a recurring pattern to be written in a more compact form."
        }],
        syntax: "none | <track-list> | <auto-track-list> | subgrid <line-name-list>?",
        relevance: 63,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "specifies, as a space-separated track list, the line names and track sizing functions of the grid.",
        restrictions: ["identifier", "length", "percentage", "string", "enum"]
      }, {
        name: "height",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The height depends on the values of other properties."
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
          browsers: ["E79", "FF66", "FFA66", "S11", "SM11", "C46", "CA46", "O44"],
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
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the height of the content area, padding area or border area (depending on 'box-sizing') of certain boxes.",
        restrictions: ["length", "percentage"]
      }, {
        name: "hyphens",
        browsers: ["E79", "FF43", "FFA43", "S17", "SM17", "C55", "CA55", "IE10", "O42"],
        values: [{
          name: "auto",
          browsers: ["E88", "FF6", "FFA6", "S5.1", "SM4.2", "C88", "CA55", "O74"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-01-21",
            baseline_high_date: "2023-07-21"
          },
          description: "Conditional hyphenation characters inside a word, if present, take priority over automatic resources when determining hyphenation points within the word."
        }, {
          name: "manual",
          browsers: ["E88", "FF6", "FFA6", "S5.1", "SM4.2", "C88", "CA55", "O74"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-01-21",
            baseline_high_date: "2023-07-21"
          },
          description: "Words are only broken at line breaks where there are characters inside the word that suggest line break opportunities"
        }, {
          name: "none",
          browsers: ["E88", "FF6", "FFA6", "S5.1", "SM4.2", "C88", "CA55", "O74"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-01-21",
            baseline_high_date: "2023-07-21"
          },
          description: "Words are not broken at line breaks, even if characters inside the word suggest line break points."
        }],
        syntax: "none | manual | auto",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Controls whether hyphenation is allowed to create more break opportunities within a line of text.",
        restrictions: ["enum"]
      }, {
        name: "image-orientation",
        browsers: ["E81", "FF26", "FFA26", "S13.1", "SM13.4", "C81", "CA81", "O67"],
        values: [{
          name: "flip",
          description: "After rotating by the precededing angle, the image is flipped horizontally. Defaults to 0deg if the angle is ommitted."
        }, {
          name: "from-image",
          browsers: ["E81", "FF26", "FFA26", "S13.1", "SM13.4", "C81", "CA81", "O68"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-04-13",
            baseline_high_date: "2022-10-13"
          },
          description: "If the image has an orientation specified in its metadata, such as EXIF, this value computes to the angle that the metadata specifies is necessary to correctly orient the image."
        }],
        syntax: "from-image | <angle> | [ <angle>? flip ]",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-04-13",
          baseline_high_date: "2022-10-13"
        },
        description: "Specifies an orthogonal rotation to be applied to an image before it is laid out.",
        restrictions: ["angle"]
      }, {
        name: "image-rendering",
        browsers: ["E79", "FF3.6", "FFA4", "S6", "SM6", "C13", "CA18", "O15"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF3.6", "FFA4", "S6", "SM6", "C13", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The image should be scaled with an algorithm that maximizes the appearance of the image."
        }, {
          name: "crisp-edges",
          browsers: ["FF65", "FFA65", "S7", "SM7", "O15"],
          baseline: {
            status: "false"
          },
          description: "The image must be scaled with an algorithm that preserves contrast and edges in the image, and which does not smooth colors or introduce blur to the image in the process."
        }, {
          name: "-moz-crisp-edges",
          browsers: ["E79", "FF3.6", "FFA4", "S6", "SM6", "C13", "CA18", "O15"]
        }, {
          name: "optimizeQuality",
          browsers: ["FF3.6", "FFA4", "S7", "SM7"],
          baseline: {
            status: "false"
          },
          description: "Deprecated."
        }, {
          name: "optimizeSpeed",
          browsers: ["FF3.6", "FFA4", "S7", "SM7"],
          baseline: {
            status: "false"
          },
          description: "Deprecated."
        }, {
          name: "pixelated",
          browsers: ["E79", "FF93", "FFA93", "S10", "SM10", "C41", "CA41", "O26"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-10-05",
            baseline_high_date: "2024-04-05"
          },
          description: "When scaling the image up, the 'nearest neighbor' or similar algorithm must be used, so that the image appears to be simply composed of very large pixels."
        }],
        syntax: "auto | crisp-edges | pixelated | smooth",
        relevance: 53,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Provides a hint to the user-agent about what aspects of an image are most important to preserve when the image is scaled, to aid the user-agent in the choice of an appropriate scaling algorithm.",
        restrictions: ["enum"]
      }, {
        name: "ime-mode",
        browsers: ["FF3", "FFA4", "IE5"],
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
        status: "obsolete",
        syntax: "auto | normal | active | inactive | disabled",
        relevance: 0,
        baseline: {
          status: "false"
        },
        description: "Controls the state of the input method editor for text fields.",
        restrictions: ["enum"]
      }, {
        name: "inline-size",
        browsers: ["E79", "FF41", "FFA41", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF41", "FFA41", "S5.1", "SM5", "C8", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Depends on the values of other properties."
        }],
        syntax: "<'width'>",
        relevance: 55,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Size of an element in the direction specified by 'writing-mode'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "isolation",
        browsers: ["E79", "FF36", "FFA36", "S8", "SM8", "C41", "CA41", "O28"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF36", "FFA36", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Elements are not isolated unless an operation is applied that causes the creation of a stacking context."
        }, {
          name: "isolate",
          browsers: ["E79", "FF36", "FFA36", "S8", "SM8", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "In CSS will turn the element into a stacking context."
        }],
        syntax: "auto | isolate",
        relevance: 57,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "In CSS setting to 'isolate' will turn the element into a stacking context. In SVG, it defines whether an element is isolated or not.",
        restrictions: ["enum"]
      }, {
        name: "justify-content",
        browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE11", "O12.1"],
        values: [{
          name: "center",
          description: "Flex items are packed toward the center of the line."
        }, {
          name: "start",
          description: "The items are packed flush to each other toward the start edge of the alignment container in the main axis."
        }, {
          name: "end",
          description: "The items are packed flush to each other toward the end edge of the alignment container in the main axis."
        }, {
          name: "left",
          browsers: ["E79", "FF20", "FFA20", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The items are packed flush to each other toward the left edge of the alignment container in the main axis."
        }, {
          name: "right",
          browsers: ["E79", "FF20", "FFA20", "S7", "SM7", "C21", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The items are packed flush to each other toward the right edge of the alignment container in the main axis."
        }, {
          name: "safe",
          description: "If the size of the item overflows the alignment container, the item is instead aligned as if the alignment mode were start."
        }, {
          name: "unsafe",
          description: "Regardless of the relative sizes of the item and alignment container, the given alignment value is honored."
        }, {
          name: "stretch",
          description: "If the combined size of the alignment subjects is less than the size of the alignment container, any auto-sized alignment subjects have their size increased equally (not proportionally), while still respecting the constraints imposed by max-height/max-width (or equivalent functionality), so that the combined size exactly fills the alignment container."
        }, {
          name: "space-evenly",
          description: "The items are evenly distributed within the alignment container along the main axis."
        }, {
          name: "flex-end",
          description: "Flex items are packed toward the end of the line."
        }, {
          name: "flex-start",
          description: "Flex items are packed toward the start of the line."
        }, {
          name: "space-around",
          description: "Flex items are evenly distributed in the line, with half-size spaces on either end."
        }, {
          name: "space-between",
          description: "Flex items are evenly distributed in the line."
        }, {
          name: "baseline",
          description: "Specifies participation in first-baseline alignment."
        }, {
          name: "first baseline",
          description: "Specifies participation in first-baseline alignment."
        }, {
          name: "last baseline",
          description: "Specifies participation in last-baseline alignment."
        }],
        syntax: "normal | <content-distribution> | <overflow-position>? [ <content-position> | left | right ]",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Aligns flex items along the main axis of the current line of the flex container.",
        restrictions: ["enum"]
      }, {
        name: "kerning",
        values: [{
          name: "auto",
          description: "Indicates that the user agent should adjust inter-glyph spacing based on kerning tables that are included in the font that will be used."
        }],
        relevance: 50,
        description: "Indicates whether the user agent should adjust inter-glyph spacing based on kerning tables that are included in the relevant font or instead disable auto-kerning and set inter-character spacing to a specific length.",
        restrictions: ["length", "enum"]
      }, {
        name: "left",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O5"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well"
        }],
        syntax: "auto | <length-percentage> | <anchor()> | <anchor-size()>",
        relevance: 94,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how far an absolutely positioned box's left margin edge is offset to the right of the left edge of the box's 'containing block'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "letter-spacing",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        values: [{
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The spacing is the normal spacing for the current font. It is typically zero-length."
        }],
        syntax: "normal | <length>",
        relevance: 83,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the minimum, maximum, and optimal spacing between grapheme clusters.",
        restrictions: ["length"]
      }, {
        name: "lighting-color",
        browsers: ["E12", "FF3", "FFA4", "S6", "SM6", "C5", "CA18", "IE11", "O15"],
        syntax: "<color>",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/lighting-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines the color of the light source for filter primitives 'feDiffuseLighting' and 'feSpecularLighting'.",
        restrictions: ["color"]
      }, {
        name: "line-break",
        browsers: ["E14", "FF69", "FFA79", "S11", "SM11", "C58", "CA58", "IE5.5", "O45"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF69", "FFA79", "S7", "SM7", "C25", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "The UA determines the set of line-breaking restrictions to use for CJK scripts, and it may vary the restrictions based on the length of the line; e.g., use a less restrictive set of line-break rules for short lines."
        }, {
          name: "loose",
          browsers: ["E79", "FF69", "FFA79", "S8", "SM8", "C25", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "Breaks text using the least restrictive set of line-breaking rules. Typically used for short lines, such as in newspapers."
        }, {
          name: "normal",
          browsers: ["E79", "FF69", "FFA79", "S2", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "Breaks text using the most common set of line-breaking rules."
        }, {
          name: "strict",
          browsers: ["E79", "FF69", "FFA79", "S8", "SM8", "C25", "CA25", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "Breaks CJK scripts using a more restrictive set of line-breaking rules than 'normal'."
        }, {
          name: "anywhere",
          browsers: ["E83", "FF69", "FFA79", "S13", "SM13", "C83", "CA83", "O69"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "There is a soft wrap opportunity around every typographic character unit, including around any punctuation character or preserved white spaces, or in the middle of words, disregarding any prohibition against line breaks, even those introduced by characters with the GL, WJ, or ZWJ line breaking classes or mandated by the word-break property."
        }],
        syntax: "auto | loose | normal | strict | anywhere",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "Specifies what set of line breaking restrictions are in effect within the element.",
        restrictions: ["enum"]
      }, {
        name: "line-height",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Tells user agents to set the computed value to a 'reasonable' value based on the font size of the element."
        }],
        syntax: "normal | <number> | <length> | <percentage>",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Determines the block-progression dimension of the text content area of an inline box.",
        restrictions: ["number", "length", "percentage"]
      }, {
        name: "list-style",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "armenian"
        }, {
          name: "circle",
          description: "A hollow circle."
        }, {
          name: "decimal"
        }, {
          name: "decimal-leading-zero"
        }, {
          name: "disc",
          description: "A filled circle."
        }, {
          name: "georgian"
        }, {
          name: "inside",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The marker box is outside the principal block box, as described in the section on the ::marker pseudo-element below."
        }, {
          name: "lower-alpha"
        }, {
          name: "lower-greek"
        }, {
          name: "lower-latin"
        }, {
          name: "lower-roman"
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "outside",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The ::marker pseudo-element is an inline element placed immediately before all ::before pseudo-elements in the principal block box, after which the element's content flows."
        }, {
          name: "square",
          description: "A filled square."
        }, {
          name: "symbols()",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Allows a counter style to be defined inline."
        }, {
          name: "upper-alpha"
        }, {
          name: "upper-latin"
        }, {
          name: "upper-roman"
        }, {
          name: "url()"
        }],
        syntax: "<'list-style-type'> || <'list-style-position'> || <'list-style-image'>",
        relevance: 83,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Shorthand for setting 'list-style-type', 'list-style-position' and 'list-style-image'",
        restrictions: ["image", "enum", "url"]
      }, {
        name: "list-style-image",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The default contents of the of the list item's marker are given by 'list-style-type' instead."
        }],
        syntax: "<image> | none",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Sets the image that will be used as the list item marker. When the image is available, it will replace the marker set with the 'list-style-type' marker.",
        restrictions: ["image"]
      }