{
        name: "data",
        description: {
          kind: "markdown",
          value: "The data element links a given piece of content with a machine-readable translation."
        },
        attributes: [{
          name: "value",
          description: {
            kind: "markdown",
            value: "This attribute specifies the machine-readable translation of the content of the element."
          },
          browsers: ["C62", "CA62", "E14", "FF22", "FFA22", "S10", "SM10"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-10-24",
            baseline_high_date: "2020-04-24"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/data"
        }],
        browsers: ["C62", "CA62", "E14", "FF22", "FFA22", "S10", "SM10"],
        status: {
          baseline: "high",
          baseline_low_date: "2017-10-24",
          baseline_high_date: "2020-04-24"
        }
      }, {
        name: "hgroup",
        description: {
          kind: "markdown",
          value: "The hgroup element represents a heading and related content. It groups a single h1\u2013h6 element with one or more p."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/hgroup"
        }],
        browsers: ["C5", "CA18", "E12", "FF4", "FFA4", "S5", "SM4.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "menu",
        description: {
          kind: "markdown",
          value: "The menu element represents an unordered list of interactive items."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/menu"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "search",
        description: {
          kind: "markdown",
          value: "The search element represents the parts of the document or application with form controls or other content related to performing a search or filtering operation."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/search"
        }],
        browsers: ["C118", "CA118", "E118", "FF118", "FFA118", "S17", "SM17"],
        status: {
          baseline: "low",
          baseline_low_date: "2023-10-13"
        }
      }, {
        name: "fencedframe",
        description: {
          kind: "markdown",
          value: "The fencedframe element represents a nested browsing context, embedding another HTML page into the current one."
        },
        attributes: [{
          name: "allow",
          browsers: ["C126", "CA126", "E126"],
          status: {
            baseline: !1
          }
        }, {
          name: "height",
          browsers: ["C126", "CA126", "E126"],
          status: {
            baseline: !1
          }
        }, {
          name: "width",
          browsers: ["C126", "CA126", "E126"],
          status: {
            baseline: !1
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/fencedframe"
        }],
        browsers: ["C126", "CA126", "E126"],
        status: {
          baseline: !1
        }
      }, {
        name: "selectedcontent",
        description: {
          kind: "markdown",
          value: "The selectedcontent element can be used to display the content of the currently selected option element inside of a closed select element."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/selectedcontent"
        }],
        browsers: ["C135", "CA135", "E135"],
        status: {
          baseline: !1
        }
      }