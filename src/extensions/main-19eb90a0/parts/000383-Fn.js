function Fn(e) {
        return function (e) {
          return Un(e, ["input tokens exceed the configured limit", "your messages resulted in", "tokens"]);
        }(e) || function (e) {
          return e.includes("input token count") && e.includes("exceeds the maximum number of tokens allowed");
        }(e) || function (e) {
          return Un(e, ["input token count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return Un(e, ["maximum prompt length", "request contains", "tokens"]);
        }(e) || function (e) {
          return e.includes("prompt is too long");
        }(e) || function (e) {
          return Un(e, ["input", "token", "longer than", "context length"]);
        }(e) || function (e) {
          return Un(e, ["input token count", "plus", "requested output count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return Un(e, ["input exceeds", "context window"]);
        }(e) || function (e) {
          return e.includes("input is too long for requested model");
        }(e) || function (e) {
          return Un(e, ["input length", "exceeds the maximum allowed input length"]);
        }(e) || function (e) {
          return Un(e, ["request size cannot exceed", "bytes", "please shorten the request"]);
        }(e) || function (e) {
          return Un(e, ["input length", "max_tokens", "exceed context limit"]);
        }(e) || function (e) {
          return e.includes("input is too long");
        }(e) || function (e) {
          return e.includes("request size exceeds model context window");
        }(e) || function (e) {
          return Un(e, ["message size", "bytes", "exceeds", "mb limit"]);
        }(e) || function (e) {
          return e.includes("context_length_exceeded");
        }(e) || function (e) {
          return e.includes("payload too large");
        }(e) || function (e) {
          return /max tokens of \d+ exceeded/.test(e);
        }(e);
      }
      function $n(e) {
        return Fn(e.toLowerCase());
      }
      function Ln(e) {
        return function (e) {
          return e.toLowerCase().includes("exceeded max output tokens");
        }(e) ? new Fr(e) : $n(e) || e.toLowerCase().includes("input token limit exceeded") ? new $r(e) : void 0;
      }