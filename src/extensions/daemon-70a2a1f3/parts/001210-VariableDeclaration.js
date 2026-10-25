var require_tree_chunk_napi = __commonJS({
  "../tree-chunk-napi/index.js"(exports2, module2) {
    "use strict";

    var {
      createRequire: createRequire4
    } = require("node:module");
    require = createRequire4(__filename);
    var {
      readFileSync: readFileSync12
    } = require("node:fs");
    var nativeBinding = null;
    var loadErrors = [];
    var isMusl = () => {
      let musl = false;
      if (process.platform === "linux") {
        musl = isMuslFromFilesystem();
        if (musl === null) {
          musl = isMuslFromReport();
        }
        if (musl === null) {
          musl = isMuslFromChildProcess();
        }
      }
      return musl;
    };
    var isFileMusl = f2 => f2.includes("libc.musl-") || f2.includes("ld-musl-");
    var isMuslFromFilesystem = () => {
      try {
        return readFileSync12("/usr/bin/ldd", "utf-8").includes("musl");
      } catch {
        return null;
      }
    };
    var isMuslFromReport = () => {
      let report = null;
      if (typeof process.report?.getReport === "function") {
        process.report.excludeNetwork = true;
        report = process.report.getReport();
      }
      if (!report) {
        return null;
      }
      if (report.header && report.header.glibcVersionRuntime) {
        return false;
      }
      if (Array.isArray(report.sharedObjects)) {
        if (report.sharedObjects.some(isFileMusl)) {
          return true;
        }
      }
      return false;
    };
    var isMuslFromChildProcess = () => {
      try {
        return require("child_process").execSync("ldd --version", {
          encoding: "utf8"
        }).includes("musl");
      } catch (e) {
        return false;
      }
    };
    function requireNative() {
      if (process.env.NAPI_RS_NATIVE_LIBRARY_PATH) {
        try {
          return require(process.env.NAPI_RS_NATIVE_LIBRARY_PATH);
        } catch (err) {
          loadErrors.push(err);
        }
      } else if (process.platform === "android") {
        if (process.arch === "arm64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-android-arm64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-android-arm64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "arm") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-android-arm-eabi");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-android-arm-eabi/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on Android ${process.arch}`));
        }
      } else if (process.platform === "win32") {
        if (process.arch === "x64") {
          if (process.report?.getReport?.()?.header?.osName?.startsWith?.("MINGW")) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-win32-x64-gnu");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-win32-x64-gnu/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-win32-x64-msvc");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-win32-x64-msvc/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "ia32") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-win32-ia32-msvc");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-win32-ia32-msvc/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "arm64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-win32-arm64-msvc");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-win32-arm64-msvc/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on Windows: ${process.arch}`));
        }
      } else if (process.platform === "darwin") {
        try {
          return require("./tree-chunk-napi.win32-x64-msvc.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require("@anysphere/tree-chunk-napi-darwin-universal");
          const bindingPackageVersion = require("@anysphere/tree-chunk-napi-darwin-universal/package.json").version;
          if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
        if (process.arch === "x64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-darwin-x64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-darwin-x64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "arm64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-darwin-arm64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-darwin-arm64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on macOS: ${process.arch}`));
        }
      } else if (process.platform === "freebsd") {
        if (process.arch === "x64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-freebsd-x64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-freebsd-x64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "arm64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-freebsd-arm64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-freebsd-arm64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on FreeBSD: ${process.arch}`));
        }
      } else if (process.platform === "linux") {
        if (process.arch === "x64") {
          if (isMusl()) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-x64-musl");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-x64-musl/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-x64-gnu");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-x64-gnu/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "arm64") {
          if (isMusl()) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-arm64-musl");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-arm64-musl/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-arm64-gnu");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-arm64-gnu/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "arm") {
          if (isMusl()) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-arm-musleabihf");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-arm-musleabihf/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-arm-gnueabihf");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-arm-gnueabihf/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "loong64") {
          if (isMusl()) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-loong64-musl");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-loong64-musl/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-loong64-gnu");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-loong64-gnu/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "riscv64") {
          if (isMusl()) {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-riscv64-musl");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-riscv64-musl/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          } else {
            try {
              return require("./tree-chunk-napi.win32-x64-msvc.node");
            } catch (e) {
              loadErrors.push(e);
            }
            try {
              const binding = require("@anysphere/tree-chunk-napi-linux-riscv64-gnu");
              const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-riscv64-gnu/package.json").version;
              if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
                throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
              }
              return binding;
            } catch (e) {
              loadErrors.push(e);
            }
          }
        } else if (process.arch === "ppc64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-linux-ppc64-gnu");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-ppc64-gnu/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "s390x") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-linux-s390x-gnu");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-linux-s390x-gnu/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on Linux: ${process.arch}`));
        }
      } else if (process.platform === "openharmony") {
        if (process.arch === "arm64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-openharmony-arm64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-openharmony-arm64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "x64") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-openharmony-x64");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-openharmony-x64/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else if (process.arch === "arm") {
          try {
            return require("./tree-chunk-napi.win32-x64-msvc.node");
          } catch (e) {
            loadErrors.push(e);
          }
          try {
            const binding = require("@anysphere/tree-chunk-napi-openharmony-arm");
            const bindingPackageVersion = require("@anysphere/tree-chunk-napi-openharmony-arm/package.json").version;
            if (bindingPackageVersion !== "0.0.0" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
              throw new Error(`Native binding package version mismatch, expected 0.0.0 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
            }
            return binding;
          } catch (e) {
            loadErrors.push(e);
          }
        } else {
          loadErrors.push(new Error(`Unsupported architecture on OpenHarmony: ${process.arch}`));
        }
      } else {
        loadErrors.push(new Error(`Unsupported OS: ${process.platform}, architecture: ${process.arch}`));
      }
    }
    nativeBinding = requireNative();
    if (!nativeBinding || process.env.NAPI_RS_FORCE_WASI) {
      let wasiBinding = null;
      let wasiBindingError = null;
      try {
        wasiBinding = require("./tree-chunk-napi.wasi.cjs");
        nativeBinding = wasiBinding;
      } catch (err) {
        if (process.env.NAPI_RS_FORCE_WASI) {
          wasiBindingError = err;
        }
      }
      if (!nativeBinding) {
        try {
          wasiBinding = require("@anysphere/tree-chunk-napi-wasm32-wasi");
          nativeBinding = wasiBinding;
        } catch (err) {
          if (process.env.NAPI_RS_FORCE_WASI) {
            wasiBindingError.cause = err;
            loadErrors.push(err);
          }
        }
      }
      if (process.env.NAPI_RS_FORCE_WASI === "error" && !wasiBinding) {
        const error3 = new Error("WASI binding not found and NAPI_RS_FORCE_WASI is set to error");
        error3.cause = wasiBindingError;
        throw error3;
      }
    }
    if (!nativeBinding) {
      if (loadErrors.length > 0) {
        throw new Error(`Cannot find native binding. npm has a bug related to optional dependencies (https://github.com/npm/cli/issues/4828). Please try \`npm i\` again after removing both package-lock.json and node_modules directory.`, {
          cause: loadErrors.reduce((err, cur) => {
            cur.cause = err;
            return cur;
          })
        });
      }
      throw new Error(`Failed to load native binding`);
    }
    module2.exports = nativeBinding;
    module2.exports.Chunk = nativeBinding.Chunk;
    module2.exports.ChunkerRouter = nativeBinding.ChunkerRouter;
    module2.exports.CompressedFileOutline = nativeBinding.CompressedFileOutline;
    module2.exports.FileTree = nativeBinding.FileTree;
    module2.exports.PartialFileContext = nativeBinding.PartialFileContext;
  }
});
var tree_chunk_napi_exports = {};
__export(tree_chunk_napi_exports, {
  ChunkerRouter: () => import_tree_chunk_napi.ChunkerRouter
});
var import_tree_chunk_napi;
var init_tree_chunk_napi = __esm({
  "../agent/dist/tools/core/semantic-search/tree-chunk-napi.js"() {
    "use strict";

    import_tree_chunk_napi = __toESM(require_tree_chunk_napi(), 1);
  }
});
function loadTreeChunkNapi() {
  treeChunkNapiPromise ??= Promise.resolve().then(() => (init_tree_chunk_napi(), tree_chunk_napi_exports)).catch(cause => {
    const error3 = new ToolCallUnexpectedEnvironmentError("Semantic search is unavailable because its native code chunker failed to load. Use other search tools.");
    error3.cause = cause;
    throw error3;
  });
  return treeChunkNapiPromise;
}
async function recontextualizeSearchResults(files, codeResults, options2) {
  return rechunkContextualizeWithNapi(files, codeResults, options2);
}
function fitToNonWhitespaceContextElementLines(context2) {
  const text4 = context2.positionedText.text;
  const lines2 = text4.split("\n");
  let startLine = context2.positionedText.range.start.line;
  let endLine = context2.positionedText.range.end.line;
  let firstNonEmptyLineIndex = 0;
  for (let i = 0; i < lines2.length; i++) {
    if (lines2[i].trim().length > 0) {
      firstNonEmptyLineIndex = i;
      break;
    }
  }
  let lastNonEmptyLineIndex = lines2.length - 1;
  for (let i = lines2.length - 1; i >= 0; i--) {
    if (lines2[i].trim().length > 0) {
      lastNonEmptyLineIndex = i;
      break;
    }
  }
  if (firstNonEmptyLineIndex > lastNonEmptyLineIndex) {
    return {
      ...context2,
      positionedText: {
        range: {
          start: {
            line: startLine,
            column: 0,
            byte: context2.positionedText.range.start.byte
          },
          end: {
            line: startLine,
            column: 0,
            byte: context2.positionedText.range.start.byte
          }
        },
        text: ""
      }
    };
  }
  const keptLines = lines2.slice(firstNonEmptyLineIndex, lastNonEmptyLineIndex + 1);
  const trimmedText = keptLines.join("\n");
  startLine = startLine + firstNonEmptyLineIndex;
  endLine = startLine + (keptLines.length - 1);
  let leadingBytesToTrim = 0;
  for (let i = 0; i < firstNonEmptyLineIndex; i++) {
    leadingBytesToTrim += lines2[i].length + 1;
  }
  let trailingBytesToTrim = 0;
  for (let i = lastNonEmptyLineIndex + 1; i < lines2.length; i++) {
    trailingBytesToTrim += lines2[i].length + (i < lines2.length - 1 ? 1 : 0);
  }
  const startColumn = firstNonEmptyLineIndex > 0 ? 0 : context2.positionedText.range.start.column;
  const lastLine = keptLines[keptLines.length - 1] ?? "";
  const endColumn = lastLine.length;
  return {
    ...context2,
    positionedText: {
      range: {
        start: {
          line: startLine,
          column: startColumn,
          byte: (context2.positionedText.range.start.byte ?? 0) + leadingBytesToTrim
        },
        end: {
          line: endLine,
          column: endColumn,
          byte: (context2.positionedText.range.end.byte ?? 0) - trailingBytesToTrim
        }
      },
      text: trimmedText
    }
  };
}
function applyTrimToChunks(chunksUntrimmed) {
  const trimmedElements = chunksUntrimmed.elements.map(el => {
    if ("context" in el && el.context) {
      return {
        ...el,
        context: fitToNonWhitespaceContextElementLines(el.context)
      };
    }
    return el;
  });
  return {
    render: () => chunksUntrimmed.render(),
    get elements() {
      return trimmedElements;
    }
  };
}
function transformContextualizedChunksToLines(chunks) {
  if (chunks.elements.length === 0) return [[], void 0];
  const lineMap = new Map();
  let minLine = Infinity;
  let maxLine = -Infinity;
  let minColumn = Infinity;
  let maxColumn = -Infinity;
  for (const element of chunks.elements) {
    if (element.elementType === "ellipsis") continue;
    let positionedText;
    if ("text" in element && element.text) {
      positionedText = element.text;
    } else if ("context" in element && element.context) {
      positionedText = element.context.positionedText;
    }
    if (!positionedText) continue;
    const {
      text: text4,
      range: {
        start,
        end
      }
    } = positionedText;
    if (start.line < minLine || start.line === minLine && start.column < minColumn) {
      minLine = start.line;
      minColumn = start.column;
    }
    if (end.line > maxLine || end.line === maxLine && end.column > maxColumn) {
      maxLine = end.line;
      maxColumn = end.column;
    }
    if (start.line === end.line) {
      const fragments = lineMap.get(start.line + 1) || [];
      fragments.push({
        column: start.column,
        text: text4
      });
      lineMap.set(start.line + 1, fragments);
    } else {
      const lines2 = text4.split("\n");
      for (let i = 0; i < lines2.length; i++) {
        const currentLine = start.line + 1 + i;
        const lineText = lines2[i];
        const fragments = lineMap.get(currentLine) || [];
        const column = i === 0 ? start.column : 0;
        fragments.push({
          column,
          text: lineText
        });
        lineMap.set(currentLine, fragments);
      }
    }
  }
  const result = [];
  for (const [lineNumber, fragments] of lineMap) {
    fragments.sort((a, b2) => a.column - b2.column);
    const lineText = fragments.map(f2 => f2.text).join("");
    result.push(new DetailedLine({
      lineNumber,
      text: lineText,
      isSignature: false
    }));
  }
  result.sort((a, b2) => a.lineNumber - b2.lineNumber);
  return [result, new CursorRange({
    startPosition: {
      line: minLine,
      column: minColumn
    },
    endPosition: {
      line: maxLine,
      column: maxColumn
    }
  })];
}
function cullSignaturesAndTrimLines(contextualizedLinesWithSignatureInfo) {
  const out = [];
  for (let i = 0; i < contextualizedLinesWithSignatureInfo.length;) {
    const current = contextualizedLinesWithSignatureInfo[i];
    if (!current.isSignature) {
      out.push(current);
      i += 1;
      continue;
    }
    const runStart = i;
    let runEnd = i;
    while (runEnd + 1 < contextualizedLinesWithSignatureInfo.length && contextualizedLinesWithSignatureInfo[runEnd + 1].isSignature && contextualizedLinesWithSignatureInfo[runEnd + 1].lineNumber === contextualizedLinesWithSignatureInfo[runEnd].lineNumber + 1) {
      runEnd += 1;
    }
    const prev = runStart > 0 ? contextualizedLinesWithSignatureInfo[runStart - 1] : void 0;
    const next = runEnd + 1 < contextualizedLinesWithSignatureInfo.length ? contextualizedLinesWithSignatureInfo[runEnd + 1] : void 0;
    const touchesLeft = prev !== void 0 && !prev.isSignature;
    const touchesRight = next !== void 0 && !next.isSignature;
    if (touchesLeft || touchesRight) {
      for (let j2 = runStart; j2 <= runEnd; j2++) {
        out.push(contextualizedLinesWithSignatureInfo[j2]);
      }
    }
    i = runEnd + 1;
  }
  const firstNonEmpty = out.findIndex(l => l.text.length > 0);
  let lastNonEmpty = -1;
  for (let i = out.length - 1; i >= 0; i--) {
    if (out[i].text.length > 0) {
      lastNonEmpty = i;
      break;
    }
  }
  if (firstNonEmpty !== -1 && lastNonEmpty !== -1) {
    return out.slice(firstNonEmpty, lastNonEmpty + 1);
  }
  return out;
}
function getExtension2(filePath) {
  const ext2 = import_node_path91.default.extname(filePath).replace(/^\./, "");
  return ext2.length > 0 ? ext2 : void 0;
}