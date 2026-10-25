const __webpack_module_cache__ = {};
  /******/
  /******/ // The require function
  /******/
  function __webpack_require__(moduleId) {
    /******/ // Check if module is in cache
    /******/const cachedModule = __webpack_module_cache__[moduleId];
    /******/
    if (cachedModule !== undefined) {
      /******/return cachedModule.exports;
      /******/
    }
    /******/ // Create a new module (and put it into the cache)
    /******/
    const module = __webpack_module_cache__[moduleId] = {
      /******/ // no module.id needed
      /******/ // no module.loaded needed
      /******/exports: {}
      /******/
    };
    /******/
    /******/ // Execute the module function
    /******/
    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
    /******/
    /******/ // Return the exports of the module
    /******/
    return module.exports;
    /******/
  }
  /******/
  /************************************************************************/
  /******/ /* webpack/runtime/compat get default export */
  /******/
  (() => {
    /******/ // getDefaultExport function for compatibility with non-harmony modules
    /******/__webpack_require__.n = module => {
      /******/const getter = module && module.__esModule ? /******/() => module['default'] : /******/() => module;
      /******/
      __webpack_require__.d(getter, {
        a: getter
      });
      /******/
      return getter;
      /******/
    };
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/define property getters */
  /******/
  (() => {
    /******/ // define getter/value functions for harmony exports
    /******/__webpack_require__.d = (exports, definition) => {
      /******/if (Array.isArray(definition)) {
        /******/var i = 0;
        /******/
        while (i < definition.length) {
          /******/var key = definition[i++];
          /******/
          var binding = definition[i++];
          /******/
          if (!__webpack_require__.o(exports, key)) {
            /******/if (binding === 0) {
              /******/Object.defineProperty(exports, key, {
                enumerable: true,
                value: definition[i++]
              });
              /******/
            } else {
              /******/Object.defineProperty(exports, key, {
                enumerable: true,
                get: binding
              });
              /******/
            }
            /******/
          } else if (binding === 0) {
            i++;
          }
          /******/
        }
        /******/
      } else {
        /******/for (var key in definition) {
          /******/if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
            /******/Object.defineProperty(exports, key, {
              enumerable: true,
              get: definition[key]
            });
            /******/
          }
          /******/
        }
        /******/
      }
      /******/
    };
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/hasOwnProperty shorthand */
  /******/
  (() => {
    /******/__webpack_require__.o = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/make namespace object */
  /******/
  (() => {
    /******/ // define __esModule on exports
    /******/__webpack_require__.r = exports => {
      /******/if (Symbol.toStringTag) {
        /******/Object.defineProperty(exports, Symbol.toStringTag, {
          value: 'Module'
        });
        /******/
      }
      /******/
      Object.defineProperty(exports, '__esModule', {
        value: true
      });
      /******/
    };
    /******/
  })();
  /******/
  /************************************************************************/
  let __webpack_exports__ = {};
  // This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
  (() => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */activate: () => (/* binding */activate),
      /* harmony export */deactivate: () => (/* binding */deactivate)
      /* harmony export */
    });
    /* harmony import */
    var vscode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
    /* harmony import */
    var vscode__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vscode__WEBPACK_IMPORTED_MODULE_0__);
    /* harmony import */
    var _backgroundComposerRemoteAuthorityResolver_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2);
    function activate(context) {
      const outputChannel = vscode__WEBPACK_IMPORTED_MODULE_0__.window.createOutputChannel("Cursor Resolver");
      context.subscriptions.push(outputChannel);
      const isNode = typeof process !== "undefined" && !!process.versions?.node;
      outputChannel.appendLine(`[cursor-resolver] Running in ${isNode ? "Node.js" : "web-worker"} extension host`);
      const remoteAuthorityResolver = new _backgroundComposerRemoteAuthorityResolver_js__WEBPACK_IMPORTED_MODULE_1__.BackgroundComposerAuthorityResolver(vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.connectionTokenProvider, outputChannel);
      context.subscriptions.push(vscode__WEBPACK_IMPORTED_MODULE_0__.workspace.registerRemoteAuthorityResolver("background-composer", remoteAuthorityResolver));
    }
    function deactivate() {}
  })();
  const __webpack_export_target__ = exports;
  for (var __webpack_i__ in __webpack_exports__) __webpack_export_target__[__webpack_i__] = __webpack_exports__[__webpack_i__];
  if (__webpack_exports__.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", {
    value: true
  });