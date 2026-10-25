var main_exports3 = {};
    __export(main_exports3, {
      config: () => config2,
      t: () => t8
    });
    module.exports = __toCommonJS(main_exports3);
    var import_fs = __require("fs");
    var import_promises = __require("fs/promises");
    var import_request_light = __toESM2(require_main7());
    async function readFileFromUri(uri2) {
      if (uri2.protocol === "file:") {
        return await (0, import_promises.readFile)(uri2, "utf8");
      }
      if (uri2.protocol === "http:" || uri2.protocol === "https:") {
        try {
          const res = await (0, import_request_light.xhr)({
            url: uri2.toString(),
            followRedirects: 5,
            headers: {
              "Accept-Encoding": "gzip, deflate",
              "Accept": "application/json"
            }
          });
          const decoded = new TextDecoder().decode(res.body);
          return decoded;
        } catch (e) {
          throw new Error(e.responseText ?? (0, import_request_light.getErrorStatusDescription)(e.status) ?? e.toString());
        }
      }
      throw new Error("Unsupported protocol");
    }
    function readFileFromFsPath(fsPath) {
      return (0, import_fs.readFileSync)(fsPath, "utf8");
    }
    var bundle;
    function config2(config22) {
      if ("contents" in config22) {
        if (typeof config22.contents === "string") {
          bundle = JSON.parse(config22.contents);
        } else {
          bundle = config22.contents;
        }
        return;
      }
      if ("fsPath" in config22) {
        const fileContent = readFileFromFsPath(config22.fsPath);
        const content = JSON.parse(fileContent);
        bundle = isBuiltinExtension(content) ? content.contents.bundle : content;
        return;
      }
      if (config22.uri) {
        let uri2 = config22.uri;
        if (typeof config22.uri === "string") {
          uri2 = new URL(config22.uri);
        }
        return new Promise((resolve2, reject) => {
          const p = readFileFromUri(uri2).then(uriContent => {
            try {
              const content = JSON.parse(uriContent);
              bundle = isBuiltinExtension(content) ? content.contents.bundle : content;
            } catch (err) {
              reject(err);
            }
          }).catch(err => {
            reject(err);
          });
          resolve2(p);
        });
      }
    }
    function t8(...args) {
      const firstArg = args[0];
      let key;
      let message;
      let formatArgs;
      if (typeof firstArg === "string") {
        key = firstArg;
        message = firstArg;
        args.splice(0, 1);
        formatArgs = !args || typeof args[0] !== "object" ? args : args[0];
      } else {
        message = firstArg.message;
        key = message;
        if (firstArg.comment && firstArg.comment.length > 0) {
          key += `/${Array.isArray(firstArg.comment) ? firstArg.comment.join() : firstArg.comment}`;
        }
        formatArgs = firstArg.args ?? {};
      }
      if (!bundle) {
        return format(message, formatArgs);
      }
      const messageFromBundle = bundle[key];
      if (!messageFromBundle) {
        return format(message, formatArgs);
      }
      if (typeof messageFromBundle === "string") {
        return format(messageFromBundle, formatArgs);
      }
      if (messageFromBundle.comment) {
        return format(messageFromBundle.message, formatArgs);
      }
      return format(message, formatArgs);
    }
    var _format2Regexp = /{([^}]+)}/g;
    function format(template, values) {
      return template.replace(_format2Regexp, (match, group) => values[group] ?? match);
    }
    function isBuiltinExtension(json) {
      return !!(typeof json?.contents?.bundle === "object" && typeof json?.version === "string");
    }