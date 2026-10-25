{
        name: ":focus-visible",
        description: "The :focus-visible pseudo-class applies while an element matches the :focus pseudo-class and the UA determines via heuristics that the focus should be made evident on the element.",
        browsers: ["E86", "FF85", "FFA85", "S15.4", "SM15.4", "C86", "CA86", "O72"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        }
      }, {
        name: ":focus-within",
        description: "The :focus-within pseudo-class applies to any element for which the :focus pseudo class applies as well as to an element whose descendant in the flat tree (including non-element nodes, such as text nodes) matches the conditions for matching :focus.",
        browsers: ["E79", "FF52", "FFA52", "S10.1", "SM10.3", "C60", "CA60", "O47"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: ":has",
        description: "The functional :has() CSS pseudo-class represents an element if any of the relative selectors that are passed as an argument match at least one element when anchored against this element. ",
        browsers: ["E105", "FF121", "FFA121", "S15.4", "SM15.4", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-19"
        }
      }, {
        name: ":has-slotted",
        description: "The :has-slotted CSS pseudo-class matches when the content of a slot element is not empty or not using the default value (see Using templates and slots for more information).",
        browsers: ["FF136", "FFA136"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has-slotted"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":is",
        description: "The :is() CSS pseudo-class function takes a selector list as its argument, and selects any element that can be selected by one of the selectors in that list. This is useful for writing large selectors in a more compact form.",
        browsers: ["E88", "FF78", "FFA79", "S14", "SM14", "C88", "CA88", "O74"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:is"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-01-21",
          baseline_high_date: "2023-07-21"
        }
      }, {
        name: ":local-link",
        description: "The :local-link CSS pseudo-class represents an link to the same document",
        status: "experimental"
      }, {
        name: ":modal",
        description: "The :modal CSS pseudo-class matches an element that is in a state in which it excludes all interaction with elements outside it until the interaction has been dismissed. Multiple elements can be selected by the :modal pseudo-class at the same time, but only one of them will be active and able to receive input.",
        browsers: ["E105", "FF103", "FFA103", "S15.6", "SM15.6", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:modal"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-02",
          baseline_high_date: "2025-03-02"
        }
      }, {
        name: ":muted",
        description: "The :muted CSS pseudo-class selector represents an element that is capable of making sound, such as audio or video, but is muted (forced silent).",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:muted"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":open",
        description: "The :open CSS pseudo-class represents an element that has open and closed states, only when it is currently in the open state.",
        browsers: ["E133", "FF136", "FFA136", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:open"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":paused",
        description: "The :paused CSS pseudo-class selector is a resource state pseudo-class that will match an audio, video, or similar resource that is capable of being \u201Cplayed\u201D or \u201Cpaused\u201D, when that element is \u201Cpaused\u201D.",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:paused"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":picture-in-picture",
        description: "The :picture-in-picture CSS pseudo-class matches the element which is currently in picture-in-picture mode.",
        browsers: ["E110", "S13.1", "SM13.4", "C110", "CA110", "O96"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:picture-in-picture"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":placeholder-shown",
        description: "The :placeholder-shown CSS pseudo-class represents any <input> or <textarea> element that is currently displaying placeholder text.",
        browsers: ["E79", "FF51", "FFA51", "S9", "SM9", "C47", "CA47", "IE10", "O34"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:placeholder-shown"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: ":playing",
        description: "The :playing CSS pseudo-class selector is a resource state pseudo-class that will match an audio, video, or similar resource that is capable of being \u201Cplayed\u201D or \u201Cpaused\u201D, when that element is \u201Cplaying\u201D. ",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:playing"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":popover-open",
        description: 'The :popover-open CSS pseudo-class represents a {{domxref("Popover API", "popover", "", "nocode")}} element (i.e. one with a popover attribute) that is in the showing state. You can use this to apply style to popover elements only when they are shown.',
        browsers: ["E114", "FF125", "FFA125", "S17", "SM17", "C114", "CA114", "O100"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:popover-open"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-04-16"
        }
      }, {
        name: ":seeking",
        description: "The :seeking CSS pseudo-class selector represents an element that is playable, such as audio or video, when the playable element is seeking a playback position in the media resource.",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:seeking"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":stalled",
        description: "The :stalled CSS pseudo-class selector represents an element that is playable, such as audio or video, when playback is stalled.",
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:stalled"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":state",
        description: "The :state() CSS pseudo-class matches custom elements that have the specified custom state.",
        browsers: ["E125", "FF126", "FFA126", "S17.4", "SM17.4", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:state"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-05-17"
        }
      }, {
        name: ":target-current",
        description: "The :target-current CSS pseudo-class selects the active scroll marker \u2014 the ::scroll-marker pseudo-element of a scroll-marker-group that is currently scrolled to. This selector can be used to style the active navigation position within a scroll marker group.",
        status: "experimental",
        browsers: ["E135", "C135", "CA135", "O120"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:target-current"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":target-within",
        description: "The :target-within CSS pseudo-class represents an element that is a target element or contains an element that is a target. A target element is a unique element with an id matching the URL's fragment.",
        status: "experimental"
      }, {
        name: ":user-invalid",
        description: "The :user-invalid CSS pseudo-class represents any validated form element whose value isn't valid based on their validation constraints, after the user has interacted with it.",
        browsers: ["E119", "FF88", "FFA88", "S16.5", "SM16.5", "C119", "CA119", "O105"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-11-02"
        }
      }, {
        name: ":user-valid",
        description: "The :user-valid CSS pseudo-class represents any validated form element whose value validates correctly based on its validation constraints. However, unlike :valid it only matches once the user has interacted with it.",
        browsers: ["E119", "FF88", "FFA88", "S16.5", "SM16.5", "C119", "CA119", "O105"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-valid"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-11-02"
        }
      }, {
        name: ":volume-locked",
        description: 'The :volume-locked CSS pseudo-class selector represents an element that is capable of making sound, such as audio or video, but the audio volume of the media element is currently "locked" by the user.',
        browsers: ["S15.4", "SM15.4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:volume-locked"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: ":where",
        description: "The :where() CSS pseudo-class function takes a selector list as its argument, and selects any element that can be selected by one of the selectors in that list.",
        browsers: ["E88", "FF78", "FFA79", "S14", "SM14", "C88", "CA88", "O74"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:where"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-01-21",
          baseline_high_date: "2023-07-21"
        }
      }, {
        name: ":xr-overlay",
        description: "",
        status: "experimental",
        browsers: ["E83", "C83", "CA83", "O69"],
        baseline: {
          status: "false"
        }
      }