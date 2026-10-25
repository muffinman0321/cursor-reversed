{
        name: "small",
        description: {
          kind: "markdown",
          value: "The small element represents side comments such as small print."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/small"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "s",
        description: {
          kind: "markdown",
          value: "The s element represents contents that are no longer accurate or no longer relevant."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/s"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "cite",
        description: {
          kind: "markdown",
          value: "The cite element represents a reference to a creative work. It must include the title of the work or the name of the author(person, people or organization) or an URL reference, or a reference in abbreviated form as per the conventions used for the addition of citation metadata."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/cite"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "q",
        description: {
          kind: "markdown",
          value: "The q element represents some phrasing content quoted from another source."
        },
        attributes: [{
          name: "cite",
          description: {
            kind: "markdown",
            value: "The value of this attribute is a URL that designates a source document or message for the information quoted. This attribute is intended to point to information explaining the context or the reference for the quote."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/q"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "dfn",
        description: {
          kind: "markdown",
          value: "The dfn element represents the defining instance of a term. The paragraph, description list group, or section that is the nearest ancestor of the dfn element must also contain the definition(s) for the term given by the dfn element."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dfn"
        }],
        browsers: ["C15", "CA18", "E12", "FF1", "FFA4", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "abbr",
        description: {
          kind: "markdown",
          value: "The abbr element represents an abbreviation or acronym, optionally with its expansion. The title attribute may be used to provide an expansion of the abbreviation. The attribute, if specified, must contain an expansion of the abbreviation, and nothing else."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/abbr"
        }],
        browsers: ["C2", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "ruby",
        description: {
          kind: "markdown",
          value: "The ruby element allows one or more spans of phrasing content to be marked with ruby annotations. Ruby annotations are short runs of text presented alongside base text, primarily used in East Asian typography as a guide for pronunciation or to include other annotations. In Japanese, this form of typography is also known as furigana. Ruby text can appear on either side, and sometimes both sides, of the base text, and it is possible to control its position using CSS. A more complete introduction to ruby can be found in the Use Cases & Exploratory Approaches for Ruby Markup document as well as in CSS Ruby Module Level 1. [RUBY-UC] [CSSRUBY]"
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/ruby"
        }],
        browsers: ["C5", "CA18", "E12", "FF38", "FFA38", "S5", "SM4.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "rb",
        description: {
          kind: "markdown",
          value: "The rb element marks the base text component of a ruby annotation. When it is the child of a ruby element, it doesn't represent anything itself, but its parent ruby element uses it as part of determining what it represents."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/rb"
        }]
      }, {
        name: "rt",
        description: {
          kind: "markdown",
          value: "The rt element marks the ruby text component of a ruby annotation. When it is the child of a ruby element or of an rtc element that is itself the child of a ruby element, it doesn't represent anything itself, but its ancestor ruby element uses it as part of determining what it represents."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/rt"
        }],
        browsers: ["C5", "CA18", "E12", "FF38", "FFA38", "S5", "SM4.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "rp",
        description: {
          kind: "markdown",
          value: "The rp element is used to provide fallback text to be shown by user agents that don't support ruby annotations. One widespread convention is to provide parentheses around the ruby text component of a ruby annotation."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/rp"
        }],
        browsers: ["C5", "CA18", "E12", "FF38", "FFA38", "S5", "SM4.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "time",
        description: {
          kind: "markdown",
          value: "The time element represents its contents, along with a machine-readable form of those contents in the datetime attribute. The kind of content is limited to various kinds of dates, times, time-zone offsets, and durations, as described below."
        },
        attributes: [{
          name: "datetime",
          description: {
            kind: "markdown",
            value: "This attribute indicates the time and/or date of the element and must be in one of the formats described below."
          },
          browsers: ["C62", "CA62", "E14", "FF22", "FFA22", "S7", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-10-24",
            baseline_high_date: "2020-04-24"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/time"
        }],
        browsers: ["C62", "CA62", "E14", "FF22", "FFA22", "S7", "SM4"],
        status: {
          baseline: "high",
          baseline_low_date: "2017-10-24",
          baseline_high_date: "2020-04-24"
        }
      }, {
        name: "code",
        description: {
          kind: "markdown",
          value: "The code element represents a fragment of computer code. This could be an XML element name, a file name, a computer program, or any other string that a computer would recognize."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/code"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "var",
        description: {
          kind: "markdown",
          value: "The var element represents a variable. This could be an actual variable in a mathematical expression or programming context, an identifier representing a constant, a symbol identifying a physical quantity, a function parameter, or just be a term used as a placeholder in prose."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/var"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "samp",
        description: {
          kind: "markdown",
          value: "The samp element represents sample or quoted output from another program or computing system."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/samp"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "kbd",
        description: {
          kind: "markdown",
          value: "The kbd element represents user input (typically keyboard input, although it may also be used to represent other input, such as voice commands)."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/kbd"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "sub",
        description: {
          kind: "markdown",
          value: "The sub element represents a subscript."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/sub"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "sup",
        description: {
          kind: "markdown",
          value: "The sup element represents a superscript."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/sup"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "i",
        description: {
          kind: "markdown",
          value: "The i element represents a span of text in an alternate voice or mood, or otherwise offset from the normal prose in a manner indicating a different quality of text, such as a taxonomic designation, a technical term, an idiomatic phrase from another language, transliteration, a thought, or a ship name in Western texts."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/i"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "b",
        description: {
          kind: "markdown",
          value: "The b element represents a span of text to which attention is being drawn for utilitarian purposes without conveying any extra importance and with no implication of an alternate voice or mood, such as key words in a document abstract, product names in a review, actionable words in interactive text-driven software, or an article lede."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/b"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "u",
        description: {
          kind: "markdown",
          value: "The u element represents a span of text with an unarticulated, though explicitly rendered, non-textual annotation, such as labeling the text as being a proper name in Chinese text (a Chinese proper name mark), or labeling the text as being misspelt."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/u"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "mark",
        description: {
          kind: "markdown",
          value: "The mark element represents a run of text in one document marked or highlighted for reference purposes, due to its relevance in another context. When used in a quotation or other block of text referred to from the prose, it indicates a highlight that was not originally present but which has been added to bring the reader's attention to a part of the text that might not have been considered important by the original author when the block was originally written, but which is now under previously unexpected scrutiny. When used in the main prose of a document, it indicates a part of the document that has been highlighted due to its likely relevance to the user's current activity."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/mark"
        }],
        browsers: ["C7", "CA18", "E12", "FF4", "FFA4", "S5.1", "SM5"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "bdi",
        description: {
          kind: "markdown",
          value: "The bdi element represents a span of text that is to be isolated from its surroundings for the purposes of bidirectional text formatting. [BIDI]"
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/bdi"
        }],
        browsers: ["C16", "CA18", "E79", "FF10", "FFA10", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "bdo",
        description: {
          kind: "markdown",
          value: "The bdo element represents explicit text directionality formatting control for its children. It allows authors to override the Unicode bidirectional algorithm by explicitly specifying a direction override. [BIDI]"
        },
        attributes: [{
          name: "dir",
          description: "The direction in which text should be rendered in this element's contents. Possible values are:\n\n*   `ltr`: Indicates that the text should go in a left-to-right direction.\n*   `rtl`: Indicates that the text should go in a right-to-left direction."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/bdo"
        }],
        browsers: ["C15", "CA18", "E12", "FF10", "FFA10", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "span",
        description: {
          kind: "markdown",
          value: "The span element doesn't mean anything on its own, but can be useful when used together with the global attributes, e.g. class, lang, or dir. It represents its children."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/span"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "br",
        description: {
          kind: "markdown",
          value: "The br element represents a line break."
        },
        void: !0,
        attributes: [{
          name: "clear",
          description: "Indicates where to begin the next line after the break.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: !1
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/br"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "wbr",
        description: {
          kind: "markdown",
          value: "The wbr element represents a line break opportunity."
        },
        void: !0,
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/wbr"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "ins",
        description: {
          kind: "markdown",
          value: "The ins element represents an addition to the document."
        },
        attributes: [{
          name: "cite",
          description: "This attribute defines the URI of a resource that explains the change, such as a link to meeting minutes or a ticket in a troubleshooting system.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "datetime",
          description: 'This attribute indicates the time and date of the change and must be a valid date with an optional time string. If the value cannot be parsed as a date with an optional time string, the element does not have an associated time stamp. For the format of the string without a time, see [Format of a valid date string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_date_string "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article."). The format of the string if it includes both date and time is covered in [Format of a valid local date and time string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_local_date_and_time_string "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.").',
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/ins"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "del",
        description: {
          kind: "markdown",
          value: "The del element represents a removal from the document."
        },
        attributes: [{
          name: "cite",
          description: {
            kind: "markdown",
            value: "A URI for a resource that explains the change (for example, meeting minutes)."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "datetime",
          description: {
            kind: "markdown",
            value: 'This attribute indicates the time and date of the change and must be a valid date string with an optional time. If the value cannot be parsed as a date with an optional time string, the element does not have an associated time stamp. For the format of the string without a time, see [Format of a valid date string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_date_string "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article."). The format of the string if it includes both date and time is covered in [Format of a valid local date and time string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_local_date_and_time_string "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats "Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.").'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/del"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "picture",
        description: {
          kind: "markdown",
          value: "The picture element is a container which provides multiple sources to its contained img element to allow authors to declaratively control or give hints to the user agent about which image resource to use, based on the screen pixel density, viewport size, image format, and other factors. It represents its children."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/picture"
        }],
        browsers: ["C38", "CA38", "E13", "FF38", "FFA38", "S9.1", "SM9.3"],
        status: {
          baseline: "high",
          baseline_low_date: "2016-03-21",
          baseline_high_date: "2018-09-21"
        }
      }