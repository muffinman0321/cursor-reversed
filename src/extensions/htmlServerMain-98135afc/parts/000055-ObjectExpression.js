{
        name: "transform",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C36", "CA36", "IE10", "O23"],
        values: [{
          name: "matrix()",
          description: "Specifies a 2D transformation in the form of a transformation matrix of six values. matrix(a,b,c,d,e,f) is equivalent to applying the transformation matrix [a b c d e f]"
        }, {
          name: "matrix3d()",
          description: "Specifies a 3D transformation as a 4x4 homogeneous matrix of 16 values in column-major order."
        }, {
          name: "none",
          browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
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
        syntax: "none | <transform-list>",
        relevance: 92,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "A two-dimensional transformation is applied to an element through the 'transform' property. This property contains a list of transform functions similar to those allowed by SVG.",
        restrictions: ["enum"]
      }, {
        name: "transform-origin",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C36", "CA36", "IE10", "O23"],
        syntax: "[ <length-percentage> | left | center | right | top | bottom ] | [ [ <length-percentage> | left | center | right ] && [ <length-percentage> | top | center | bottom ] ] <length>?",
        relevance: 77,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Establishes the origin of transformation for an element.",
        restrictions: ["position", "length", "percentage"]
      }, {
        name: "transform-style",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C36", "CA36", "O23"],
        values: [{
          name: "flat",
          browsers: ["E12", "FF10", "FFA10", "S4", "SM3.2", "C12", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "All children of this element are rendered flattened into the 2D plane of the element."
        }, {
          name: "preserve-3d",
          browsers: ["E12", "FF10", "FFA10", "S4", "SM3.2", "C12", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Flattening is not performed, so children maintain their position in 3D space."
        }],
        syntax: "flat | preserve-3d",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Defines how nested elements are rendered in 3D space.",
        restrictions: ["enum"]
      }, {
        name: "transition",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C26", "CA26", "IE10", "O12.1"],
        values: [{
          name: "all",
          browsers: ["E12", "FF4", "FFA4", "S3.1", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Every property that is able to undergo a transition will do so."
        }, {
          name: "none",
          browsers: ["E12", "FF4", "FFA4", "S3.1", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No property will transition."
        }],
        syntax: "<single-transition>#",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Shorthand property combines four of the transition properties into a single property.",
        restrictions: ["time", "property", "timing-function", "enum"]
      }, {
        name: "transition-delay",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C26", "CA26", "IE10", "O12.1"],
        syntax: "<time>#",
        relevance: 64,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-delay"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Defines when the transition will start. It allows a transition to begin execution some period of time from when it is applied.",
        restrictions: ["time"]
      }, {
        name: "transition-duration",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C26", "CA26", "IE10", "O12.1"],
        syntax: "<time>#",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies how long the transition from the old value to the new value should take.",
        restrictions: ["time"]
      }, {
        name: "transition-property",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C26", "CA26", "IE10", "O12.1"],
        values: [{
          name: "all",
          browsers: ["E12", "FF4", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Every property that is able to undergo a transition will do so."
        }, {
          name: "none",
          browsers: ["E12", "FF4", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No property will transition."
        }],
        syntax: "none | <single-transition-property>#",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Specifies the name of the CSS property to which the transition is applied.",
        restrictions: ["property"]
      }, {
        name: "transition-timing-function",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C26", "CA26", "IE10", "O12.1"],
        syntax: "<easing-function>#",
        relevance: 69,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Describes how the intermediate values used during a transition will be calculated.",
        restrictions: ["timing-function"]
      }, {
        name: "unicode-bidi",
        browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C2", "CA18", "IE5.5", "O9.2"],
        values: [{
          name: "bidi-override",
          browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Inside the element, reordering is strictly in sequence according to the 'direction' property; the implicit part of the bidirectional algorithm is ignored."
        }, {
          name: "embed",
          browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "If the element is inline-level, this value opens an additional level of embedding with respect to the bidirectional algorithm. The direction of this embedding level is given by the 'direction' property."
        }, {
          name: "isolate",
          browsers: ["E79", "FF50", "FFA50", "S11", "SM11", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The contents of the element are considered to be inside a separate, independent paragraph."
        }, {
          name: "isolate-override",
          browsers: ["E79", "FF50", "FFA50", "S11", "SM11", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "This combines the isolation behavior of 'isolate' with the directional override behavior of 'bidi-override'"
        }, {
          name: "normal",
          browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element does not open an additional level of embedding with respect to the bidirectional algorithm. For inline-level elements, implicit reordering works across element boundaries."
        }, {
          name: "plaintext",
          browsers: ["E79", "FF50", "FFA50", "S11", "SM11", "C48", "CA48", "O35"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "For the purposes of the Unicode bidirectional algorithm, the base directionality of each bidi paragraph for which the element forms the containing block is determined not by the element's computed 'direction'."
        }],
        syntax: "normal | embed | isolate | bidi-override | isolate-override | plaintext",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The level of embedding with respect to the bidirectional algorithm.",
        restrictions: ["enum"]
      }, {
        name: "unicode-range",
        values: [{
          name: "U+26",
          description: "Ampersand."
        }, {
          name: "U+20-24F, U+2B0-2FF, U+370-4FF, U+1E00-1EFF, U+2000-20CF, U+2100-23FF, U+2500-26FF, U+E000-F8FF, U+FB00-FB4F",
          description: "WGL4 character set (Pan-European)."
        }, {
          name: "U+20-17F, U+2B0-2FF, U+2000-206F, U+20A0-20CF, U+2100-21FF, U+2600-26FF",
          description: "The Multilingual European Subset No. 1. Latin. Covers ~44 languages."
        }, {
          name: "U+20-2FF, U+370-4FF, U+1E00-20CF, U+2100-23FF, U+2500-26FF, U+FB00-FB4F, U+FFF0-FFFD",
          description: "The Multilingual European Subset No. 2. Latin, Greek, and Cyrillic. Covers ~128 language."
        }, {
          name: "U+20-4FF, U+530-58F, U+10D0-10FF, U+1E00-23FF, U+2440-245F, U+2500-26FF, U+FB00-FB4F, U+FE20-FE2F, U+FFF0-FFFD",
          description: "The Multilingual European Subset No. 3. Covers all characters belonging to European scripts."
        }, {
          name: "U+00-7F",
          description: "Basic Latin (ASCII)."
        }, {
          name: "U+80-FF",
          description: "Latin-1 Supplement. Accented characters for Western European languages, common punctuation characters, multiplication and division signs."
        }, {
          name: "U+100-17F",
          description: "Latin Extended-A. Accented characters for for Czech, Dutch, Polish, and Turkish."
        }, {
          name: "U+180-24F",
          description: "Latin Extended-B. Croatian, Slovenian, Romanian, Non-European and historic latin, Khoisan, Pinyin, Livonian, Sinology."
        }, {
          name: "U+1E00-1EFF",
          description: "Latin Extended Additional. Vietnamese, German captial sharp s, Medievalist, Latin general use."
        }, {
          name: "U+250-2AF",
          description: "International Phonetic Alphabet Extensions."
        }, {
          name: "U+370-3FF",
          description: "Greek and Coptic."
        }, {
          name: "U+1F00-1FFF",
          description: "Greek Extended. Accented characters for polytonic Greek."
        }, {
          name: "U+400-4FF",
          description: "Cyrillic."
        }, {
          name: "U+500-52F",
          description: "Cyrillic Supplement. Extra letters for Komi, Khanty, Chukchi, Mordvin, Kurdish, Aleut, Chuvash, Abkhaz, Azerbaijani, and Orok."
        }, {
          name: "U+00-52F, U+1E00-1FFF, U+2200-22FF",
          description: "Latin, Greek, Cyrillic, some punctuation and symbols."
        }, {
          name: "U+530-58F",
          description: "Armenian."
        }, {
          name: "U+590-5FF",
          description: "Hebrew."
        }, {
          name: "U+600-6FF",
          description: "Arabic."
        }, {
          name: "U+750-77F",
          description: "Arabic Supplement. Additional letters for African languages, Khowar, Torwali, Burushaski, and early Persian."
        }, {
          name: "U+8A0-8FF",
          description: "Arabic Extended-A. Additional letters for African languages, European and Central Asian languages, Rohingya, Tamazight, Arwi, and Koranic annotation signs."
        }, {
          name: "U+700-74F",
          description: "Syriac."
        }, {
          name: "U+900-97F",
          description: "Devanagari."
        }, {
          name: "U+980-9FF",
          description: "Bengali."
        }, {
          name: "U+A00-A7F",
          description: "Gurmukhi."
        }, {
          name: "U+A80-AFF",
          description: "Gujarati."
        }, {
          name: "U+B00-B7F",
          description: "Oriya."
        }, {
          name: "U+B80-BFF",
          description: "Tamil."
        }, {
          name: "U+C00-C7F",
          description: "Telugu."
        }, {
          name: "U+C80-CFF",
          description: "Kannada."
        }, {
          name: "U+D00-D7F",
          description: "Malayalam."
        }, {
          name: "U+D80-DFF",
          description: "Sinhala."
        }, {
          name: "U+118A0-118FF",
          description: "Warang Citi."
        }, {
          name: "U+E00-E7F",
          description: "Thai."
        }, {
          name: "U+1A20-1AAF",
          description: "Tai Tham."
        }, {
          name: "U+AA80-AADF",
          description: "Tai Viet."
        }, {
          name: "U+E80-EFF",
          description: "Lao."
        }, {
          name: "U+F00-FFF",
          description: "Tibetan."
        }, {
          name: "U+1000-109F",
          description: "Myanmar (Burmese)."
        }, {
          name: "U+10A0-10FF",
          description: "Georgian."
        }, {
          name: "U+1200-137F",
          description: "Ethiopic."
        }, {
          name: "U+1380-139F",
          description: "Ethiopic Supplement. Extra Syllables for Sebatbeit, and Tonal marks"
        }, {
          name: "U+2D80-2DDF",
          description: "Ethiopic Extended. Extra Syllables for Me'en, Blin, and Sebatbeit."
        }, {
          name: "U+AB00-AB2F",
          description: "Ethiopic Extended-A. Extra characters for Gamo-Gofa-Dawro, Basketo, and Gumuz."
        }, {
          name: "U+1780-17FF",
          description: "Khmer."
        }, {
          name: "U+1800-18AF",
          description: "Mongolian."
        }, {
          name: "U+1B80-1BBF",
          description: "Sundanese."
        }, {
          name: "U+1CC0-1CCF",
          description: "Sundanese Supplement. Punctuation."
        }, {
          name: "U+4E00-9FD5",
          description: "CJK (Chinese, Japanese, Korean) Unified Ideographs. Most common ideographs for modern Chinese and Japanese."
        }, {
          name: "U+3400-4DB5",
          description: "CJK Unified Ideographs Extension A. Rare ideographs."
        }, {
          name: "U+2F00-2FDF",
          description: "Kangxi Radicals."
        }, {
          name: "U+2E80-2EFF",
          description: "CJK Radicals Supplement. Alternative forms of Kangxi Radicals."
        }, {
          name: "U+1100-11FF",
          description: "Hangul Jamo."
        }, {
          name: "U+AC00-D7AF",
          description: "Hangul Syllables."
        }, {
          name: "U+3040-309F",
          description: "Hiragana."
        }, {
          name: "U+30A0-30FF",
          description: "Katakana."
        }, {
          name: "U+A5, U+4E00-9FFF, U+30??, U+FF00-FF9F",
          description: "Japanese Kanji, Hiragana and Katakana characters plus Yen/Yuan symbol."
        }, {
          name: "U+A4D0-A4FF",
          description: "Lisu."
        }, {
          name: "U+A000-A48F",
          description: "Yi Syllables."
        }, {
          name: "U+A490-A4CF",
          description: "Yi Radicals."
        }, {
          name: "U+2000-206F",
          description: "General Punctuation."
        }, {
          name: "U+3000-303F",
          description: "CJK Symbols and Punctuation."
        }, {
          name: "U+2070-209F",
          description: "Superscripts and Subscripts."
        }, {
          name: "U+20A0-20CF",
          description: "Currency Symbols."
        }, {
          name: "U+2100-214F",
          description: "Letterlike Symbols."
        }, {
          name: "U+2150-218F",
          description: "Number Forms."
        }, {
          name: "U+2190-21FF",
          description: "Arrows."
        }, {
          name: "U+2200-22FF",
          description: "Mathematical Operators."
        }, {
          name: "U+2300-23FF",
          description: "Miscellaneous Technical."
        }, {
          name: "U+E000-F8FF",
          description: "Private Use Area."
        }, {
          name: "U+FB00-FB4F",
          description: "Alphabetic Presentation Forms. Ligatures for latin, Armenian, and Hebrew."
        }, {
          name: "U+FB50-FDFF",
          description: "Arabic Presentation Forms-A. Contextual forms / ligatures for Persian, Urdu, Sindhi, Central Asian languages, etc, Arabic pedagogical symbols, word ligatures."
        }, {
          name: "U+1F600-1F64F",
          description: "Emoji: Emoticons."
        }, {
          name: "U+2600-26FF",
          description: "Emoji: Miscellaneous Symbols."
        }, {
          name: "U+1F300-1F5FF",
          description: "Emoji: Miscellaneous Symbols and Pictographs."
        }, {
          name: "U+1F900-1F9FF",
          description: "Emoji: Supplemental Symbols and Pictographs."
        }, {
          name: "U+1F680-1F6FF",
          description: "Emoji: Transport and Map Symbols."
        }],
        atRule: "@font-face",
        syntax: "<unicode-range-token>#",
        relevance: 72,
        description: "@font-face descriptor. Defines the set of Unicode codepoints that may be supported by the font face for which it is declared.",
        restrictions: ["unicode-range"]
      }, {
        name: "user-select",
        browsers: ["E79", "FF69", "FFA79", "C54", "CA54", "IE10", "O41"],
        values: [{
          name: "all",
          browsers: ["E79", "FF1", "FFA4", "S16", "SM16", "C53", "CA53", "O40"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "The content of the element must be selected atomically"
        }, {
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S2", "SM3", "C1", "CA18", "IE10", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "contain",
          description: "UAs must not allow a selection which is started in this element to be extended outside of this element."
        }, {
          name: "none",
          browsers: ["E12", "FF21", "FFA21", "S2", "SM3", "C1", "CA18", "IE10", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The UA must not allow selections to be started in this element."
        }, {
          name: "text",
          browsers: ["E12", "FF1", "FFA4", "S2", "SM3", "C1", "CA18", "IE10", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element imposes no constraint on the selection."
        }],
        syntax: "auto | text | none | all",
        relevance: 83,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select"
        }],
        baseline: {
          status: "false"
        },
        description: "Controls the appearance of selection.",
        restrictions: ["enum"]
      }, {
        name: "vertical-align",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
        values: [{
          name: "auto",
          description: "Align the dominant baseline of the parent box with the equivalent, or heuristically reconstructed, baseline of the element inline box."
        }, {
          name: "baseline",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the 'alphabetic' baseline of the element with the 'alphabetic' baseline of the parent element."
        }, {
          name: "bottom",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the after edge of the extended inline box with the after-edge of the line box."
        }, {
          name: "middle",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the 'middle' baseline of the inline element with the middle baseline of the parent."
        }, {
          name: "sub",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Lower the baseline of the box to the proper position for subscripts of the parent's box. (This value has no effect on the font size of the element's text.)"
        }, {
          name: "super",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Raise the baseline of the box to the proper position for superscripts of the parent's box. (This value has no effect on the font size of the element's text.)"
        }, {
          name: "text-bottom",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the bottom of the box with the after-edge of the parent element's font."
        }, {
          name: "text-top",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the top of the box with the before-edge of the parent element's font."
        }, {
          name: "top",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Align the before edge of the extended inline box with the before-edge of the line box."
        }, {
          name: "-webkit-baseline-middle",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"]
        }],
        syntax: "baseline | sub | super | text-top | text-bottom | middle | top | bottom | <percentage> | <length>",
        relevance: 90,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Affects the vertical positioning of the inline boxes generated by an inline-level element inside a line box.",
        restrictions: ["percentage", "length"]
      }, {
        name: "visibility",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O4"],
        values: [{
          name: "collapse",
          browsers: ["E12", "FF1", "FFA4", "S1.3", "SM1", "C1", "CA18", "IE10", "O4"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Table-specific. If used on elements other than rows, row groups, columns, or column groups, 'collapse' has the same meaning as 'hidden'."
        }, {
          name: "hidden",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The generated box is invisible (fully transparent, nothing is drawn), but still affects layout."
        }, {
          name: "visible",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The generated box is visible."
        }],
        syntax: "visible | hidden | collapse",
        relevance: 87,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies whether the boxes generated by an element are rendered. Invisible boxes still affect layout (set the 'display' property to 'none' to suppress box generation altogether).",
        restrictions: ["enum"]
      }, {
        name: "-webkit-animation",
        browsers: ["C", "S5"],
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
        name: "-webkit-animation-delay",
        browsers: ["C", "S5"],
        relevance: 50,
        description: "Defines when the animation will start.",
        restrictions: ["time"]
      }, {
        name: "-webkit-animation-direction",
        browsers: ["C", "S5"],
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
        name: "-webkit-animation-duration",
        browsers: ["C", "S5"],
        relevance: 50,
        description: "Defines the length of time that an animation takes to complete one cycle.",
        restrictions: ["time"]
      }, {
        name: "-webkit-animation-fill-mode",
        browsers: ["C", "S5"],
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
      }