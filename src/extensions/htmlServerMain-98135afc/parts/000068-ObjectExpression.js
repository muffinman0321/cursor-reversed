{
        name: ":active",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies while an element is being activated by the user. For example, between the times the user presses the mouse button and releases it."
      }, {
        name: ":any-link",
        browsers: ["E79", "FF50", "FFA50", "S9", "SM9", "C65", "CA65", "O52"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:any-link"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Represents an element that acts as the source anchor of a hyperlink. Applies to both visited and unvisited links."
      }, {
        name: ":checked",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:checked"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Radio and checkbox elements can be toggled by the user. Some menu items are 'checked' when the user selects them. When such elements are toggled 'on' the :checked pseudo-class applies."
      }, {
        name: ":corner-present",
        browsers: ["C", "S5"],
        description: "Non-standard. Indicates whether or not a scrollbar corner is present."
      }, {
        name: ":decrement",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Indicates whether or not the button or track piece will decrement the view's position when used."
      }, {
        name: ":default",
        browsers: ["E79", "FF4", "FFA4", "S5", "SM5", "C10", "CA18", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:default"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Applies to the one or more UI elements that are the default among a set of similar elements. Typically applies to context menu items, buttons, and select lists/menus."
      }, {
        name: ":disabled",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents user interface elements that are in a disabled state; such elements have a corresponding enabled state."
      }, {
        name: ":double-button",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Applies when both buttons are displayed together at the same end of the scrollbar."
      }, {
        name: ":empty",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:empty"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has no children at all."
      }, {
        name: ":enabled",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:enabled"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents user interface elements that are in an enabled state; such elements have a corresponding disabled state."
      }, {
        name: ":end",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Indicates whether the object is placed after the thumb."
      }, {
        name: ":first",
        browsers: ["E12", "FF116", "FFA116", "S6", "SM6", "C18", "CA18", "IE8", "O9.2"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:first"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-08-01",
          baseline_high_date: "2026-02-01"
        },
        description: "When printing double-sided documents, the page boxes on left and right pages may be different. This can be expressed through CSS pseudo-classes defined in the  page context."
      }, {
        name: ":first-child",
        browsers: ["E12", "FF3", "FFA4", "S3.1", "SM4", "C4", "CA18", "IE7", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:first-child"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Same as :nth-child(1). Represents an element that is the first child of some other element."
      }, {
        name: ":first-of-type",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:first-of-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Same as :nth-of-type(1). Represents an element that is the first sibling of its type in the list of children of its parent element."
      }, {
        name: ":focus",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies while an element has the focus (accepts keyboard or mouse events, or other forms of input)."
      }, {
        name: ":fullscreen",
        browsers: ["E12", "FF64", "FFA64", "S16.4", "C71", "CA71", "IE11", "O58"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:fullscreen"
        }],
        baseline: {
          status: "false"
        },
        description: "Matches any element that has its fullscreen flag set."
      }, {
        name: ":future",
        browsers: ["E79", "S7", "SM7", "C23", "CA25", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:future"
        }],
        baseline: {
          status: "false"
        },
        description: "Represents any element that is defined to occur entirely after a :current element."
      }, {
        name: ":horizontal",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to any scrollbar pieces that have a horizontal orientation."
      }, {
        name: ":host",
        browsers: ["E79", "FF63", "FFA63", "S10", "SM10", "C54", "CA54", "O41"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:host"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "When evaluated in the context of a shadow tree, matches the shadow tree's host element."
      }, {
        name: ":host",
        browsers: ["E79", "FF63", "FFA63", "S10", "SM10", "C54", "CA54", "O41"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:host"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "When evaluated in the context of a shadow tree, it matches the shadow tree's host element if the host element, in its normal context, matches the selector argument."
      }, {
        name: ":host-context",
        browsers: ["E79", "C54", "CA54", "O41"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:host-context"
        }],
        baseline: {
          status: "false"
        },
        description: "Tests whether there is an ancestor, outside the shadow tree, which matches a particular selector."
      }, {
        name: ":hover",
        browsers: ["E12", "FF1", "FFA4", "S2", "SM1", "C1", "CA18", "IE4", "O4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies while the user designates an element with a pointing device, but does not necessarily activate it. For example, a visual user agent could apply this pseudo-class when the cursor (mouse pointer) hovers over a box generated by the element."
      }, {
        name: ":increment",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Indicates whether or not the button or track piece will increment the view's position when used."
      }, {
        name: ":indeterminate",
        browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE10", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:indeterminate"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies to UI elements whose value is in an indeterminate state."
      }, {
        name: ":in-range",
        browsers: ["E13", "FF29", "FFA16", "S5.1", "SM5", "C10", "CA18", "O11"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:in-range"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-11-12",
          baseline_high_date: "2018-05-12"
        },
        description: "Used in conjunction with the min and max attributes, whether on a range input, a number field, or any other types that accept those attributes."
      }, {
        name: ":invalid",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM5", "C10", "CA18", "IE10", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:invalid"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "An element is :valid or :invalid when it is, respectively, valid or invalid with respect to data validity semantics defined by a different specification."
      }, {
        name: ":lang",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE8", "O8"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:lang"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that is in language specified."
      }, {
        name: ":last-child",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:last-child"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Same as :nth-last-child(1). Represents an element that is the last child of some other element."
      }, {
        name: ":last-of-type",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:last-of-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Same as :nth-last-of-type(1). Represents an element that is the last sibling of its type in the list of children of its parent element."
      }, {
        name: ":left",
        browsers: ["E12", "S5", "SM4.2", "C6", "CA18", "IE8", "O9.2"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:left"
        }],
        baseline: {
          status: "false"
        },
        description: "When printing double-sided documents, the page boxes on left and right pages may be different. This can be expressed through CSS pseudo-classes defined in the  page context."
      }, {
        name: ":link",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM3.2", "C1", "CA18", "IE3", "O3.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:link"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies to links that have not yet been visited."
      }, {
        name: ":matches",
        browsers: ["S9"],
        description: "Takes a selector list as its argument. It represents an element that is represented by its argument."
      }, {
        name: ":-moz-any",
        browsers: ["FF4"],
        description: "Represents an element that is represented by the selector list passed as its argument. Standardized as :matches()."
      }, {
        name: ":-moz-any-link",
        browsers: ["FF1"],
        description: "Represents an element that acts as the source anchor of a hyperlink. Applies to both visited and unvisited links."
      }, {
        name: ":-moz-broken",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-broken"
        }],
        baseline: {
          status: "false"
        },
        description: "Non-standard. Matches elements representing broken images."
      }, {
        name: ":-moz-drag-over",
        browsers: ["FF1"],
        description: "Non-standard. Matches elements when a drag-over event applies to it."
      }, {
        name: ":-moz-first-node",
        browsers: ["FF55", "FFA55"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-first-node"
        }],
        baseline: {
          status: "false"
        },
        description: "Non-standard. Represents an element that is the first child node of some other element."
      }, {
        name: ":-moz-focusring",
        browsers: ["FF4"],
        description: "Non-standard. Matches an element that has focus and focus ring drawing is enabled in the browser."
      }, {
        name: ":-moz-full-screen",
        browsers: ["FF9"],
        description: "Matches any element that has its fullscreen flag set. Standardized as :fullscreen."
      }, {
        name: ":-moz-last-node",
        browsers: ["FF55", "FFA55"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-last-node"
        }],
        baseline: {
          status: "false"
        },
        description: "Non-standard. Represents an element that is the last child node of some other element."
      }, {
        name: ":-moz-loading",
        browsers: ["FF3"],
        description: "Non-standard. Matches elements, such as images, that haven't started loading yet."
      }, {
        name: ":-moz-only-whitespace",
        browsers: ["FF1", "FFA4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-only-whitespace"
        }],
        baseline: {
          status: "false"
        },
        description: "The same as :empty, except that it additionally matches elements that only contain code points affected by whitespace processing. Standardized as :blank."
      }, {
        name: ":-moz-placeholder",
        browsers: ["FF4"],
        description: "Deprecated. Represents placeholder text in an input field. Use ::-moz-placeholder for Firefox 19+."
      }, {
        name: ":-moz-submit-invalid",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-submit-invalid"
        }],
        baseline: {
          status: "false"
        },
        description: "Non-standard. Represents any submit button when the contents of the associated form are not valid."
      }, {
        name: ":-moz-suppressed",
        browsers: ["FF3"],
        description: "Non-standard. Matches elements representing images that have been blocked from loading."
      }, {
        name: ":-moz-ui-invalid",
        browsers: ["FF4"],
        description: "Non-standard. Represents any validated form element whose value isn't valid "
      }, {
        name: ":-moz-ui-valid",
        browsers: ["FF4"],
        description: "Non-standard. Represents any validated form element whose value is valid "
      }, {
        name: ":-moz-user-disabled",
        browsers: ["FF3"],
        description: "Non-standard. Matches elements representing images that have been disabled due to the user's preferences."
      }, {
        name: ":-moz-window-inactive",
        browsers: ["FF4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-window-inactive"
        }],
        baseline: {
          status: "false"
        },
        description: "Non-standard. Matches elements in an inactive window."
      }, {
        name: ":-ms-fullscreen",
        browsers: ["IE11"],
        description: "Matches any element that has its fullscreen flag set."
      }, {
        name: ":-ms-input-placeholder",
        browsers: ["IE10"],
        description: "Represents placeholder text in an input field. Note: for Edge use the pseudo-element ::-ms-input-placeholder. Standardized as ::placeholder."
      }, {
        name: ":-ms-keyboard-active",
        browsers: ["IE10"],
        description: "Windows Store apps only. Applies one or more styles to an element when it has focus and the user presses the space bar."
      }, {
        name: ":-ms-lang",
        browsers: ["E", "IE10"],
        description: "Represents an element that is in the language specified. Accepts a comma separated list of language tokens."
      }, {
        name: ":no-button",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to track pieces. Applies when there is no button at that end of the track."
      }, {
        name: ":not",
        browsers: ["E12", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "The negation pseudo-class, :not(X), is a functional notation taking a simple selector (excluding the negation pseudo-class itself) as an argument. It represents an element that is not represented by its argument."
      }, {
        name: ":nth-child",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-child"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has an+b-1 siblings before it in the document tree, for any positive integer or zero value of n, and has a parent element."
      }, {
        name: ":nth-last-child",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C4", "CA18", "IE9", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-last-child"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has an+b-1 siblings after it in the document tree, for any positive integer or zero value of n, and has a parent element."
      }, {
        name: ":nth-last-of-type",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C4", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-last-of-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has an+b-1 siblings with the same expanded element name after it in the document tree, for any zero or positive integer value of n, and has a parent element."
      }, {
        name: ":nth-of-type",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-of-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has an+b-1 siblings with the same expanded element name before it in the document tree, for any zero or positive integer value of n, and has a parent element."
      }, {
        name: ":only-child",
        browsers: ["E12", "FF1.5", "FFA4", "S3.1", "SM2", "C2", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:only-child"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that has a parent element and whose parent element has no other element children. Same as :first-child:last-child or :nth-child(1):nth-last-child(1), but with a lower specificity."
      }, {
        name: ":only-of-type",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:only-of-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Matches every element that is the only child of its type, of its parent. Same as :first-of-type:last-of-type or :nth-of-type(1):nth-last-of-type(1), but with a lower specificity."
      }, {
        name: ":optional",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM5", "C10", "CA18", "IE10", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:optional"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "A form element is :required or :optional if a value for it is, respectively, required or optional before the form it belongs to is submitted. Elements that are not form elements are neither required nor optional."
      }, {
        name: ":out-of-range",
        browsers: ["E13", "FF29", "FFA16", "S5.1", "SM5", "C10", "CA18", "O11"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:out-of-range"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-11-12",
          baseline_high_date: "2018-05-12"
        },
        description: "Used in conjunction with the min and max attributes, whether on a range input, a number field, or any other types that accept those attributes."
      }, {
        name: ":past",
        browsers: ["E79", "S7", "SM7", "C23", "CA25", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:past"
        }],
        baseline: {
          status: "false"
        },
        description: "Represents any element that is defined to occur entirely prior to a :current element."
      }, {
        name: ":read-only",
        browsers: ["E13", "FF78", "FFA79", "S4", "SM3.2", "C1", "CA18", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:read-only"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "An element whose contents are not user-alterable is :read-only. However, elements whose contents are user-alterable (such as text input fields) are considered to be in a :read-write state. In typical documents, most elements are :read-only."
      }, {
        name: ":read-write",
        browsers: ["E13", "FF78", "FFA79", "S4", "SM3.2", "C1", "CA18", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:read-write"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "An element whose contents are not user-alterable is :read-only. However, elements whose contents are user-alterable (such as text input fields) are considered to be in a :read-write state. In typical documents, most elements are :read-only."
      }, {
        name: ":required",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM5", "C10", "CA18", "IE10", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:required"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "A form element is :required or :optional if a value for it is, respectively, required or optional before the form it belongs to is submitted. Elements that are not form elements are neither required nor optional."
      }, {
        name: ":right",
        browsers: ["E12", "S5", "SM4.2", "C6", "CA18", "IE8", "O9.2"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:right"
        }],
        baseline: {
          status: "false"
        },
        description: "When printing double-sided documents, the page boxes on left and right pages may be different. This can be expressed through CSS pseudo-classes defined in the  page context."
      }, {
        name: ":root",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:root"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Represents an element that is the root of the document. In HTML 4, this is always the HTML element."
      }, {
        name: ":scope",
        browsers: ["E79", "FF32", "FFA32", "S7", "SM7", "C27", "CA27", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:scope"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Represents any element that is in the contextual reference element set."
      }, {
        name: ":single-button",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Applies when both buttons are displayed separately at either end of the scrollbar."
      }, {
        name: ":start",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to buttons and track pieces. Indicates whether the object is placed before the thumb."
      }, {
        name: ":target",
        browsers: ["E12", "FF1", "FFA4", "S1.3", "SM2", "C1", "CA18", "IE9", "O9.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:target"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Some URIs refer to a location within a resource. This kind of URI ends with a 'number sign' (#) followed by an anchor identifier (called the fragment identifier)."
      }, {
        name: ":valid",
        browsers: ["E12", "FF4", "FFA4", "S5", "SM5", "C10", "CA18", "IE10", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:valid"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "An element is :valid or :invalid when it is, respectively, valid or invalid with respect to data validity semantics defined by a different specification."
      }, {
        name: ":vertical",
        browsers: ["C", "S5"],
        description: "Non-standard. Applies to any scrollbar pieces that have a vertical orientation."
      }, {
        name: ":visited",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O3.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:visited"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Applies once the link has been visited by the user."
      }, {
        name: ":-webkit-any",
        browsers: ["C", "S5"],
        description: "Represents an element that is represented by the selector list passed as its argument. Standardized as :matches()."
      }, {
        name: ":-webkit-full-screen",
        browsers: ["C", "S6"],
        description: "Matches any element that has its fullscreen flag set. Standardized as :fullscreen."
      }, {
        name: ":window-inactive",
        browsers: ["C", "S3"],
        description: "Non-standard. Applies to all scrollbar pieces. Indicates whether or not the window containing the scrollbar is currently active."
      }, {
        name: ":active-view-transition",
        description: "Matches the root element of a document when a view transition is in progress (active) and stops matching once the transition has completed.",
        browsers: ["E125", "FF144", "FFA144", "S18", "SM18", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active-view-transition"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        }
      }, {
        name: ":active-view-transition-type",
        description: "",
        browsers: ["E125", "FF147", "FFA147", "S18.2", "SM18.2", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active-view-transition-type"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        }
      }, {
        name: ":autofill",
        description: "The :autofill CSS pseudo-class matches when an input element has its value autofilled by the browser. The class stops matching if the user edits the field.",
        browsers: ["E110", "S15", "SM15", "C110", "CA110", "O96"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:autofill"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":blank",
        description: "The :blank CSS pseudo-class selects empty user input elements (eg. <input> or <textarea>).",
        status: "experimental"
      }, {
        name: ":buffering",
        description: "The :buffering CSS pseudo-class selector represents an element that is playable, such as audio or video, when the playable element is buffering a media resource.",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:buffering"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":current",
        description: "The :current CSS pseudo-class selector is a time-dimensional pseudo-class that represents the element, or an ancestor of the element, that is currently being displayed",
        status: "experimental"
      }, {
        name: ":defined",
        description: "The :defined CSS pseudo-class represents any element that has been defined. This includes any standard element built in to the browser, and custom elements that have been successfully defined (i.e. with the CustomElementRegistry.define() method).",
        browsers: ["E79", "FF63", "FFA63", "S10", "SM10", "C54", "CA54", "O41"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:defined"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: ":dir",
        description: "The :dir() CSS pseudo-class matches elements based on the directionality of the text contained in them.",
        browsers: ["E120", "FF49", "FFA49", "S16.4", "SM16.4", "C120", "CA120", "O106"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:dir"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-07"
        }
      }