function expandString(value, envLookup) {
  return value.replace(ENV_VAR_PATTERN2, (match2, envPrefixVar, plainVar, defaultValue) => {
    if (envPrefixVar !== void 0) {
      const envValue2 = envLookup(envPrefixVar);
      return envValue2 !== void 0 ? envValue2 : match2;
    }
    const envValue = envLookup(plainVar);
    if (envValue !== void 0) {
      return envValue;
    }
    if (defaultValue !== void 0) {
      return defaultValue;
    }
    return match2;
  });
}
function expandEnvVarsWithLookup2(obj, envLookup) {
  if (typeof obj === "string") {
    return expandString(obj, envLookup);
  }
  if (Array.isArray(obj)) {
    return obj.map(item => expandEnvVarsWithLookup2(item, envLookup));
  }
  if (obj !== null && typeof obj === "object") {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      result[key] = expandEnvVarsWithLookup2(value, envLookup);
    }
    return result;
  }
  return obj;
}
var ENV_VAR_PATTERN2;
var init_env_expansion2 = __esm({
  "../mcp-agent-exec/dist/env-expansion.js"() {
    "use strict";

    ENV_VAR_PATTERN2 = /\$\{(?:env:([A-Za-z_][A-Za-z0-9_]*)|([^:}]+)(?::-([^}]*))?)\}/g;
  }
});
async function getMcpConfig(configPath, envLookup = key => process.env[key]) {
  try {
    const configString = await (0, import_promises28.readFile)(configPath, "utf8");
    const raw = parse6(configString);
    const expanded = expandEnvVarsWithLookup2(raw, envLookup);
    return mcpConfigSchema2.parse(expanded);
  } catch {
    return {
      mcpServers: {}
    };
  }
}
var import_promises28;
var init_config = __esm({
  "../mcp-agent-exec/dist/config.js"() {
    "use strict";

    import_promises28 = require("node:fs/promises");
    init_mcp_config_schema();
    init_main();
    init_env_expansion2();
    init_mcp_config_schema();
  }
});
var init_elicitation = __esm({
  "../mcp-agent-exec/dist/elicitation.js"() {
    "use strict";
  }
});
var init_in_memory_token_storage = __esm({
  "../mcp-agent-exec/dist/in-memory-token-storage.js"() {
    "use strict";
  }
});
function parseArgsStringToArgv(value, env, file) {
  var myRegexp = /([^\s'"]([^\s'"]*(['"])([^\3]*?)\3)+[^\s'"]*)|[^\s'"]+|(['"])([^\5]*?)\5/gi;
  var myString = value;
  var myArray = [];
  if (env) {
    myArray.push(env);
  }
  if (file) {
    myArray.push(file);
  }
  var match2;
  do {
    match2 = myRegexp.exec(myString);
    if (match2 !== null) {
      myArray.push(firstString2(match2[1], match2[6], match2[0]));
    }
  } while (match2 !== null);
  return myArray;
}
function firstString2() {
  var args = [];
  for (var _i2 = 0; _i2 < arguments.length; _i2++) {
    args[_i2] = arguments[_i2];
  }
  for (var i = 0; i < args.length; i++) {
    var arg = args[i];
    if (typeof arg === "string") {
      return arg;
    }
  }
}
var init_string_argv = __esm({
  "../../node_modules/.pnpm/string-argv@0.3.2/node_modules/string-argv/index.js"() {}
});
function isZ4Schema(s3) {
  const schema2 = s3;
  return !!schema2._zod;
}
function safeParse3(schema2, data) {
  if (isZ4Schema(schema2)) {
    const result2 = safeParse(schema2, data);
    return result2;
  }
  const v3Schema = schema2;
  const result = v3Schema.safeParse(data);
  return result;
}
function getObjectShape(schema2) {
  if (!schema2) return void 0;
  let rawShape;
  if (isZ4Schema(schema2)) {
    const v4Schema = schema2;
    rawShape = v4Schema._zod?.def?.shape;
  } else {
    const v3Schema = schema2;
    rawShape = v3Schema.shape;
  }
  if (!rawShape) return void 0;
  if (typeof rawShape === "function") {
    try {
      return rawShape();
    } catch {
      return void 0;
    }
  }
  return rawShape;
}
function getLiteralValue(schema2) {
  if (isZ4Schema(schema2)) {
    const v4Schema = schema2;
    const def2 = v4Schema._zod?.def;
    if (def2) {
      if (def2.value !== void 0) return def2.value;
      if (Array.isArray(def2.values) && def2.values.length > 0) {
        return def2.values[0];
      }
    }
  }
  const v3Schema = schema2;
  const def = v3Schema._def;
  if (def) {
    if (def.value !== void 0) return def.value;
    if (Array.isArray(def.values) && def.values.length > 0) {
      return def.values[0];
    }
  }
  const directValue = schema2.value;
  if (directValue !== void 0) return directValue;
  return void 0;
}
var init_zod_compat = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/server/zod-compat.js"() {
    init_v4_mini();
  }
});
function isTerminal(status) {
  return status === "completed" || status === "failed" || status === "cancelled";
}
var init_interfaces = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/experimental/tasks/interfaces.js"() {}
});
function getMethodLiteral(schema2) {
  const shape = getObjectShape(schema2);
  const methodSchema = shape?.method;
  if (!methodSchema) {
    throw new Error("Schema is missing a method literal");
  }
  const value = getLiteralValue(methodSchema);
  if (typeof value !== "string") {
    throw new Error("Schema method literal must be a string");
  }
  return value;
}
function parseWithCompat(schema2, data) {
  const result = safeParse3(schema2, data);
  if (!result.success) {
    throw result.error;
  }
  return result.data;
}
var init_zod_json_schema_compat = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/server/zod-json-schema-compat.js"() {
    init_zod_compat();
    init_esm5();
  }
});
function isPlainObject2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function mergeCapabilities(base, additional) {
  const result = {
    ...base
  };
  for (const key in additional) {
    const k2 = key;
    const addValue = additional[k2];
    if (addValue === void 0) continue;
    const baseValue = result[k2];
    if (isPlainObject2(baseValue) && isPlainObject2(addValue)) {
      result[k2] = {
        ...baseValue,
        ...addValue
      };
    } else {
      result[k2] = addValue;
    }
  }
  return result;
}
var DEFAULT_REQUEST_TIMEOUT_MSEC, Protocol;