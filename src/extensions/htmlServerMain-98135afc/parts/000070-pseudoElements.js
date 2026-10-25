pseudoElements: [{
        name: "::after",
        browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3.2", "C1", "CA18", "IE9", "O7"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents a styleable child pseudo-element immediately after the originating element's actual content."
      }, {
        name: "::backdrop",
        browsers: ["E79", "FF47", "FFA47", "S15.4", "SM15.4", "C37", "CA37", "IE11", "O24"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::backdrop"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "Used to create a backdrop that hides the underlying document for an element in a top layer (such as an element that is displayed fullscreen)."
      }, {
        name: "::before",
        browsers: ["E12", "FF1.5", "FFA4", "S4", "SM3", "C1", "CA18", "IE9", "O7"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents a styleable child pseudo-element immediately before the originating element's actual content."
      }, {
        name: "::content",
        browsers: ["C35", "O22"],
        description: "Deprecated. Matches the distribution list itself, on elements that have one. Use ::slotted for forward compatibility."
      }, {
        name: "::cue",
        browsers: ["E79", "FF55", "FFA55", "S7", "SM7", "C26", "CA26", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::cue"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "::cue",
        browsers: ["E79", "FF55", "FFA55", "S7", "SM7", "C26", "CA26", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::cue"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "::cue-region",
        browsers: ["C", "O16", "S6"]
      }, {
        name: "::cue-region",
        browsers: ["C", "O16", "S6"]
      }, {
        name: "::first-letter",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE9", "O7"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::first-letter"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents the first letter of an element, if it is not preceded by any other content (such as images or inline tables) on its line."
      }, {
        name: "::first-line",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE9", "O7"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::first-line"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Describes the contents of the first formatted line of its originating element."
      }, {
        name: "::-moz-focus-inner",
        browsers: ["FF4"]
      }, {
        name: "::-moz-focus-outer",
        browsers: ["FF4"]
      }, {
        name: "::-moz-list-bullet",
        browsers: ["FF1", "FFA4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-list-bullet"
        }],
        baseline: {
          status: "false"
        },
        description: "Used to style the bullet of a list element. Similar to the standardized ::marker."
      }, {
        name: "::-moz-list-number",
        browsers: ["FF1", "FFA4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-list-number"
        }],
        baseline: {
          status: "false"
        },
        description: "Used to style the numbers of a list element. Similar to the standardized ::marker."
      }, {
        name: "::-moz-placeholder",
        browsers: ["FF19"],
        description: "Represents placeholder text in an input field"
      }, {
        name: "::-moz-progress-bar",
        browsers: ["FF6", "FFA6"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-progress-bar"
        }],
        baseline: {
          status: "false"
        },
        description: "Represents the bar portion of a progress bar."
      }, {
        name: "::-moz-selection",
        browsers: ["FF1"],
        description: "Represents the portion of a document that has been highlighted by the user."
      }, {
        name: "::-ms-backdrop",
        browsers: ["IE11"],
        description: "Used to create a backdrop that hides the underlying document for an element in a top layer (such as an element that is displayed fullscreen)."
      }, {
        name: "::-ms-browse",
        browsers: ["E", "IE10"],
        description: "Represents the browse button of an input type=file control."
      }, {
        name: "::-ms-check",
        browsers: ["E", "IE10"],
        description: "Represents the check of a checkbox or radio button input control."
      }, {
        name: "::-ms-clear",
        browsers: ["E", "IE10"],
        description: "Represents the clear button of a text input control"
      }, {
        name: "::-ms-expand",
        browsers: ["E", "IE10"],
        description: "Represents the drop-down button of a select control."
      }, {
        name: "::-ms-fill",
        browsers: ["E", "IE10"],
        description: "Represents the bar portion of a progress bar."
      }, {
        name: "::-ms-fill-lower",
        browsers: ["E", "IE10"],
        description: "Represents the portion of the slider track from its smallest value up to the value currently selected by the thumb. In a left-to-right layout, this is the portion of the slider track to the left of the thumb."
      }, {
        name: "::-ms-fill-upper",
        browsers: ["E", "IE10"],
        description: "Represents the portion of the slider track from the value currently selected by the thumb up to the slider's largest value. In a left-to-right layout, this is the portion of the slider track to the right of the thumb."
      }, {
        name: "::-ms-reveal",
        browsers: ["E", "IE10"],
        description: "Represents the password reveal button of an input type=password control."
      }, {
        name: "::-ms-thumb",
        browsers: ["E", "IE10"],
        description: "Represents the portion of range input control (also known as a slider control) that the user drags."
      }, {
        name: "::-ms-ticks-after",
        browsers: ["E", "IE10"],
        description: "Represents the tick marks of a slider that begin just after the thumb and continue up to the slider's largest value. In a left-to-right layout, these are the ticks to the right of the thumb."
      }, {
        name: "::-ms-ticks-before",
        browsers: ["E", "IE10"],
        description: "Represents the tick marks of a slider that represent its smallest values up to the value currently selected by the thumb. In a left-to-right layout, these are the ticks to the left of the thumb."
      }, {
        name: "::-ms-tooltip",
        browsers: ["E", "IE10"],
        description: "Represents the tooltip of a slider (input type=range)."
      }, {
        name: "::-ms-track",
        browsers: ["E", "IE10"],
        description: "Represents the track of a slider."
      }, {
        name: "::-ms-value",
        browsers: ["E", "IE10"],
        description: "Represents the content of a text or password input control, or a select control."
      }, {
        name: "::selection",
        browsers: ["E12", "FF62", "FFA62", "S1.1", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::selection"
        }],
        baseline: {
          status: "false"
        },
        description: "Represents the portion of a document that has been highlighted by the user."
      }, {
        name: "::shadow",
        browsers: ["C35", "O22"],
        description: "Matches the shadow root if an element has a shadow tree."
      }, {
        name: "::-webkit-file-upload-button",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-inner-spin-button",
        browsers: ["E79", "S5", "SM4.2", "C6", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-inner-spin-button"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-input-placeholder",
        browsers: ["C", "S4"]
      }, {
        name: "::-webkit-keygen-select",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-meter-bar",
        browsers: ["E79", "S5.1", "SM5", "C12", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-meter-bar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-meter-even-less-good-value",
        browsers: ["E79", "S5.1", "SM5", "C12", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-meter-even-less-good-value"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-meter-optimum-value",
        browsers: ["E79", "S5.1", "SM5", "C12", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-meter-optimum-value"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-meter-suboptimum-value",
        browsers: ["E79", "S5.1", "SM5", "C12", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-meter-suboptimum-value"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-outer-spin-button",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-progress-bar",
        browsers: ["E79", "S7", "SM7", "C25", "CA25", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-progress-bar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-progress-inner-element",
        browsers: ["E79", "S7", "SM7", "C23", "CA25", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-progress-inner-element"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-progress-value",
        browsers: ["E79", "S7", "SM7", "C25", "CA25", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-progress-value"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-resizer",
        browsers: ["E79", "S4", "SM3.2", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar",
        browsers: ["E79", "S4", "SM3", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar-button",
        browsers: ["E79", "S4", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar-corner",
        browsers: ["E79", "S4", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar-thumb",
        browsers: ["E79", "S4", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar-track",
        browsers: ["E79", "S4", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-scrollbar-track-piece",
        browsers: ["E79", "S4", "C2", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-search-cancel-button",
        browsers: ["E79", "S3", "SM1", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-search-cancel-button"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-search-decoration",
        browsers: ["C", "S4"]
      }, {
        name: "::-webkit-search-results-button",
        browsers: ["E79", "S3", "SM1", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-search-results-button"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-search-results-decoration",
        browsers: ["C", "S4"]
      }, {
        name: "::-webkit-slider-runnable-track",
        browsers: ["E79", "S18", "SM18", "C26", "CA26", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-slider-runnable-track"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-slider-thumb",
        browsers: ["E79", "S18", "SM18", "C32", "CA32", "O19"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-slider-thumb"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-textfield-decoration-container",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble-arrow",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble-arrow-clipper",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble-heading",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble-message",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-webkit-validation-bubble-text-block",
        browsers: ["C", "O", "S6"]
      }, {
        name: "::-moz-range-progress",
        description: 'The ::-moz-range-progress CSS pseudo-element is a Mozilla extension that represents the lower portion of the track (i.e., groove) in which the indicator slides in an <input> of type="range". This portion corresponds to values lower than the value currently selected by the thumb (i.e., virtual knob).',
        status: "nonstandard",
        browsers: ["FF22", "FFA22"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-range-progress"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-moz-range-thumb",
        description: `The ::-moz-range-thumb CSS pseudo-element is a Mozilla extension that represents the thumb (i.e., virtual knob) of an <input> of type="range". The user can move the thumb along the input's track to alter its numerical value.`,
        status: "nonstandard",
        browsers: ["FF21", "FFA21"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-range-thumb"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-moz-range-track",
        description: 'The ::-moz-range-track CSS pseudo-element is a Mozilla extension that represents the track (i.e., groove) in which the indicator slides in an <input> of type="range".',
        status: "nonstandard",
        browsers: ["FF21", "FFA21"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-range-track"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::-webkit-progress-inner-value",
        description: `The ::-webkit-progress-value CSS pseudo-element represents the filled-in portion of the bar of a <progress> element. It is a child of the ::-webkit-progress-bar pseudo-element.

In order to let ::-webkit-progress-value take effect, -webkit-appearance needs to be set to none on the <progress> element.`,
        status: "nonstandard"
      }, {
        name: "::checkmark",
        description: "The ::checkmark CSS pseudo-element targets the checkmark placed inside the currently-selected option element of a customizable select element. It can be used to provide a visual indication of which option is selected.",
        browsers: ["E133", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::checkmark"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::details-content",
        description: "The ::details-content CSS pseudo-element represents the expandable/collapsible contents of a details element.",
        browsers: ["E131", "FF143", "FFA143", "S18.4", "SM18.4", "C131", "CA131", "O116"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-09-16"
        }
      }, {
        name: "::file-selector-button",
        description: 'The ::file-selector-button CSS pseudo-element represents the button of an input of type="file".',
        browsers: ["E89", "FF82", "FFA82", "S14.1", "SM14.5", "C89", "CA89", "IE10", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::file-selector-button"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        }
      }, {
        name: "::grammar-error",
        description: "The ::grammar-error CSS pseudo-element represents a text segment which the user agent has flagged as grammatically incorrect.",
        browsers: ["E121", "S17.4", "SM17.4", "C121", "CA121", "O107"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::grammar-error"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::highlight",
        description: "The ::highlight() CSS pseudo-element applies styles to a custom highlight.",
        browsers: ["E105", "S17.2", "SM17.2", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::highlight"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::marker",
        description: "The ::marker CSS pseudo-element selects the marker box of a list item, which typically contains a bullet or number. It works on any element or pseudo-element set to display: list-item, such as the <li> and <summary> elements.",
        browsers: ["E86", "FF68", "FFA68", "C86", "CA86", "O72"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::part",
        description: "The ::part CSS pseudo-element represents any element within a shadow tree that has a matching part attribute.",
        browsers: ["E79", "FF72", "FFA79", "S13.1", "SM13.4", "C73", "CA73", "O60"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::part"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        }
      }, {
        name: "::picker-icon",
        description: "The ::picker-icon CSS pseudo-element targets the picker icon inside form controls that have an icon associated with them. In the case of a customizable select element, it selects the arrow icon shown on the <select> element that points down when it is closed.",
        browsers: ["E133", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::picker-icon"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::picker",
        description: "The ::picker() CSS pseudo-element targets the picker part of an element, for example the drop-down picker of a customizable select element.",
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::picker"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::placeholder",
        description: "The ::placeholder CSS pseudo-element represents the placeholder text of a form element.",
        browsers: ["E79", "FF51", "FFA51", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::placeholder"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "::scroll-marker",
        description: "The ::scroll-marker CSS pseudo-element can be generated inside any element and represents its scroll marker. All elements can have a ::scroll-marker pseudo-element, which is placed into the ::scroll-marker-group of the nearest scroll container ancestor. A scroll marker behaves like an anchor (a element) whose scroll target is the marker's originating element \u2014 and scrolls the scroll container to that element when activated.",
        status: "experimental",
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-marker"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::scroll-marker-group",
        description: "The ::scroll-marker-group CSS pseudo-element is generated inside a scroll container and contains any ::scroll-marker pseudo-elements generated on descendants of the scroll container.",
        status: "experimental",
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-marker-group"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::slotted",
        description: "The ::slotted() CSS pseudo-element represents any element that has been placed into a slot inside an HTML template (see Using templates and slots for more information).",
        browsers: ["E79", "FF63", "FFA63", "S10", "SM10", "C50", "CA50", "O37"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::slotted"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "::spelling-error",
        description: "The ::spelling-error CSS pseudo-element represents a text segment which the user agent has flagged as incorrectly spelled.",
        browsers: ["E121", "S17.4", "SM17.4", "C121", "CA121", "O107"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::spelling-error"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "::target-text",
        description: "The ::target-text CSS pseudo-element represents the text that has been scrolled to if the browser supports scroll-to-text fragments. It allows authors to choose how to highlight that section of text.",
        browsers: ["E89", "FF131", "FFA131", "S18.2", "SM18.2", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::target-text"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        }
      }, {
        name: "::view-transition",
        description: "The ::view-transition CSS pseudo-element represents the root of the view transitions overlay, which contains all view transitions and sits over the top of all other page content.",
        browsers: ["E109", "FF144", "FFA144", "S18", "SM18", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }, {
        name: "::view-transition-group",
        description: "The ::view-transition-group CSS pseudo-element represents a single view transition snapshot group.",
        browsers: ["E109", "FF144", "FFA144", "S18", "SM18", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-group"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }, {
        name: "::view-transition-image-pair",
        description: `The ::view-transition-image-pair CSS pseudo-element represents a container for a view transition's "old" and "new" view states \u2014 before and after the transition.`,
        browsers: ["E109", "FF144", "FFA144", "S18", "SM18", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-image-pair"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }, {
        name: "::view-transition-new",
        description: 'The ::view-transition-new CSS pseudo-element represents the "new" view state of a view transition \u2014 a snapshot live representation of the state after the transition.',
        browsers: ["E109", "FF144", "FFA144", "S18", "SM18", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-new"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }, {
        name: "::view-transition-old",
        description: 'The ::view-transition-old CSS pseudo-element represents the "old" view state of a view transition \u2014 a static snapshot of the old view, before the transition.',
        browsers: ["E109", "FF144", "FFA144", "S18", "SM18", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-old"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }]