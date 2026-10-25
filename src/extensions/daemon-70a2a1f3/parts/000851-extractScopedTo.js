function extractScopedTo(parsed) {
  return parseStringListFrontmatter(parsed.data?.metadata?.scopedTo ?? parsed.data?.["metadata.scopedTo"]) ?? [];
}
function parseStringListFrontmatter(value) {
  if (Array.isArray(value)) {
    const normalized = value.filter(entry => typeof entry === "string" && entry.length > 0);
    return normalized.length === 0 ? void 0 : normalized;
  }
  if (typeof value === "string") {
    const normalized = value.split(",").map(entry => entry.trim()).filter(entry => entry.length > 0);
    return normalized.length === 0 ? void 0 : normalized;
  }
  return void 0;
}
function extractSurfaces(parsed) {
  const surfaces = parsed.data?.metadata?.surfaces;
  if (Array.isArray(surfaces)) {
    return surfaces;
  }
  if (typeof surfaces === "string") {
    return surfaces.split(",").map(s3 => s3.trim()).filter(Boolean);
  }
  return [];
}
function isExcludedBySurface(parsed, surface) {
  const surfaces = extractSurfaces(parsed);
  return surfaces.length > 0 && !surfaces.includes(surface);
}
function truncateRuleOrSkillDescription(description3) {
  return description3.slice(0, MAX_RULE_OR_SKILL_DESCRIPTION_LENGTH);
}
function truncateRuleMarkdownFile({
  content,
  filename
}) {
  const bytes = Buffer.from(content, "utf8");
  let end = MAX_RULE_MARKDOWN_FILE_BYTES;
  while ((bytes.readUInt8(end) & 192) === 128) {
    end--;
  }
  const sizeKb = Math.round(bytes.length / 1024);
  const keptKb = MAX_RULE_MARKDOWN_FILE_BYTES / 1024;
  const marker17 = `[truncated: ${filename} is ${sizeKb} KB; only the first ${keptKb} KB is included]`;
  return `${bytes.subarray(0, end).toString("utf8")}

${marker17}`;
}
function buildSkillFrontmatter(parsed) {
  return grayMatterFrontmatter(parsed);
}
async function readAndParseSkillFile(skillFilePath) {
  const content = await readText(skillFilePath);
  const parsed = grayMatter(content);
  return {
    skillFilePath,
    content,
    parsed
  };
}
function isAlwaysApplySkillParsed(parsed) {
  return parsed.data?.alwaysApply === true;
}
function disablesModelInvocation(parsed) {
  return parsed.data?.["disable-model-invocation"] === true;
}
function buildCursorRuleFromParsed({
  skillFilePath,
  content,
  parsed
}) {
  const frontmatter = buildSkillFrontmatter(parsed);
  const warnings = skillWarnings({
    fullPath: skillFilePath,
    name: typeof parsed.data?.name === "string" ? parsed.data.name : void 0,
    description: typeof parsed.data?.description === "string" ? parsed.data.description : void 0,
    body: parsed.content
  });
  if (isAlwaysApplySkillParsed(parsed)) {
    return new CursorRule({
      fullPath: skillFilePath,
      content,
      frontmatter,
      type: new CursorRuleType({
        type: {
          case: "global",
          value: new CursorRuleTypeGlobal()
        }
      }),
      environments: extractEnvironments(parsed),
      disabledEnvironments: extractDisabledEnvironments(parsed),
      scopedTo: extractScopedTo(parsed),
      warnings
    });
  }
  const description3 = typeof parsed.data?.description === "string" ? truncateRuleOrSkillDescription(parsed.data.description) : void 0;
  const parseError = skillDescriptionError(description3, disablesModelInvocation(parsed));
  if (parseError) {
    return new CursorRule({
      fullPath: skillFilePath,
      parseError,
      frontmatter,
      scopedTo: extractScopedTo(parsed),
      type: new CursorRuleType({
        type: {
          case: "agentFetched",
          value: new CursorRuleTypeAgentFetched()
        }
      })
    });
  }
  return new CursorRule({
    fullPath: skillFilePath,
    content,
    frontmatter,
    type: new CursorRuleType({
      type: {
        case: "agentFetched",
        value: new CursorRuleTypeAgentFetched({
          description: description3
        })
      }
    }),
    environments: extractEnvironments(parsed),
    disabledEnvironments: extractDisabledEnvironments(parsed),
    scopedTo: extractScopedTo(parsed),
    warnings
  });
}
function buildAgentSkillFromParsed({
  skillFilePath,
  content,
  parsed
}) {
  const description3 = typeof parsed.data?.description === "string" ? truncateRuleOrSkillDescription(parsed.data.description) : "";
  const globs = parseGlobs(parsed.data?.paths ?? parsed.data?.globs);
  const disableModelInvocation = disablesModelInvocation(parsed);
  return new AgentSkill({
    fullPath: skillFilePath,
    content,
    description: description3,
    globs: globs ?? [],
    parseError: skillDescriptionError(description3, disableModelInvocation),
    environments: extractEnvironments(parsed),
    disabledEnvironments: extractDisabledEnvironments(parsed),
    scopedTo: extractScopedTo(parsed),
    disableModelInvocation
  });
}
function buildErrorCursorRule({
  skillFilePath,
  errorMessage: errorMessage4
}) {
  return new CursorRule({
    fullPath: skillFilePath,
    parseError: errorMessage4,
    type: new CursorRuleType({
      type: {
        case: "agentFetched",
        value: new CursorRuleTypeAgentFetched()
      }
    })
  });
}
function buildErrorAgentSkill({
  skillFilePath,
  errorMessage: errorMessage4
}) {
  return new AgentSkill({
    fullPath: skillFilePath,
    parseError: errorMessage4
  });
}
function addSkillError({
  rules,
  agentSkills,
  skillFilePath,
  errorMessage: errorMessage4
}) {
  rules.push(buildErrorCursorRule({
    skillFilePath,
    errorMessage: errorMessage4
  }));
  agentSkills.push(buildErrorAgentSkill({
    skillFilePath,
    errorMessage: errorMessage4
  }));
}
function applyParsedSkillToLoaded(target, result, surface) {
  if ("error" in result) {
    target.realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
    addSkillError({
      rules: target.rules,
      agentSkills: target.agentSkills,
      skillFilePath: result.skillFilePath,
      errorMessage: result.error
    });
    return;
  }
  if (isExcludedBySurface(result.parsed, surface)) {
    return;
  }
  target.realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
  target.rules.push(buildCursorRuleFromParsed(result));
  if (!isAlwaysApplySkillParsed(result.parsed)) {
    target.agentSkills.push(buildAgentSkillFromParsed(result));
  }
}
function cloneLoadedWithoutPaths(loaded, skillFilePaths) {
  const realSkillFilePathsByFullPath = new Map(loaded.realSkillFilePathsByFullPath);
  for (const skillFilePath of skillFilePaths) {
    realSkillFilePathsByFullPath.delete(skillFilePath);
  }
  return {
    rules: loaded.rules.filter(rule => !skillFilePaths.has(rule.fullPath)),
    agentSkills: loaded.agentSkills.filter(skill => !skillFilePaths.has(skill.fullPath)),
    realSkillFilePathsByFullPath
  };
}
function emptyAgentSkillsLoadResult() {
  return {
    rules: [],
    agentSkills: [],
    realSkillFilePathsByFullPath: new Map()
  };
}
function orEmptyCatalog(what) {
  return error3 => {
    skillsLog("%s: %O", what, error3);
    return emptyAgentSkillsLoadResult();
  };
}
function agentStoreCatalogKey(surface, roots) {
  return agentSkillsCatalogCacheKey({
    kind: "agent-store",
    surface,
    roots: [...roots].sort()
  });
}
function haveSameRoots(a, b2) {
  return a.length === b2.length && a.every((root, index) => root === b2[index]);
}
function isUnderSkillRoot(fullPath, root) {
  const normalizedRoot = root.replace(/\\/g, "/").replace(/\/+$/, "");
  if (normalizedRoot === "") {
    return false;
  }
  return fullPath.replace(/\\/g, "/").startsWith(`${normalizedRoot}/`);
}
function parseCursorRulesScalarValue(rawValue) {
  const value = rawValue.trim();
  if (value === "true") return true;
  if (value === "false") return false;
  if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1);
  }
  return value;
}
function parseCursorRulesMdcContent(content) {
  const trimmedContent = content.trimStart();
  if (!trimmedContent.startsWith("---")) {
    return null;
  }
  const parts = trimmedContent.split("---").filter(Boolean);
  if (parts.length < 2) return null;
  const frontmatterText = parts[0].trim();
  const body = parts.slice(1).join("---").trim();
  const frontmatter = {};
  let currentParent = null;
  let parsingArrayKey = null;
  for (const rawLine of frontmatterText.split("\n")) {
    const line = rawLine.replace(/\r$/, "");
    const arrayItemMatch = line.match(/^\s+-\s+(.*)$/);
    if (arrayItemMatch && parsingArrayKey) {
      let item = arrayItemMatch[1].trim();
      if (item.startsWith('"') && item.endsWith('"') || item.startsWith("'") && item.endsWith("'")) {
        item = item.slice(1, -1);
      }
      const arr = frontmatter[parsingArrayKey];
      if (Array.isArray(arr)) {
        arr.push(item);
      }
      continue;
    }
    const isIndented = line.startsWith("  ") || line.startsWith("	");
    if (currentParent && isIndented) {
      const trimmed = line.trim();
      const colonIndex = trimmed.indexOf(":");
      if (colonIndex === -1) continue;
      const childKey = trimmed.slice(0, colonIndex).trim();
      const value2 = trimmed.slice(colonIndex + 1).trim();
      const parsedValue2 = parseCursorRulesScalarValue(value2);
      const flatKey = `${currentParent}.${childKey}`;
      if (value2 === "") {
        frontmatter[flatKey] = [];
        parsingArrayKey = flatKey;
      } else if (flatKey === "metadata.environments" || flatKey === "metadata.disabledEnvironments" || flatKey === "metadata.scopedTo") {
        frontmatter[flatKey] = String(parsedValue2).split(",").map(s3 => s3.trim()).filter(Boolean);
        parsingArrayKey = null;
      } else {
        frontmatter[flatKey] = parsedValue2;
        parsingArrayKey = null;
      }
      continue;
    }
    currentParent = null;
    parsingArrayKey = null;
    const i = line.indexOf(":");
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    const value = line.slice(i + 1).trim();
    if (value === "" && key === "metadata") {
      currentParent = key;
      continue;
    }
    if (key === "globs" && value === "") {
      frontmatter.globs = [];
      parsingArrayKey = "globs";
      continue;
    }
    const parsedValue = parseCursorRulesScalarValue(value);
    if (key === "metadata.environments" || key === "metadata.disabledEnvironments" || key === "metadata.scopedTo") {
      frontmatter[key] = String(parsedValue).split(",").map(s3 => s3.trim()).filter(Boolean);
      continue;
    }
    frontmatter[key] = parsedValue;
  }
  const rawFrontmatter = `---
${frontmatterText}
---`;
  return {
    frontmatter,
    rawFrontmatter,
    body
  };
}
function cursorRuleFromParsedMdc(rule) {
  let type2;
  if (rule.frontmatter.alwaysApply === true) {
    type2 = {
      case: "global",
      value: new CursorRuleTypeGlobal()
    };
  } else {
    const globs = parseGlobs(rule.frontmatter.globs);
    if (globs && globs.length > 0) {
      type2 = {
        case: "fileGlobbed",
        value: new CursorRuleTypeFileGlobs({
          globs
        })
      };
    } else if (typeof rule.frontmatter.description === "string" && rule.frontmatter.description.trim().length > 0) {
      type2 = {
        case: "agentFetched",
        value: new CursorRuleTypeAgentFetched({
          description: truncateRuleOrSkillDescription(rule.frontmatter.description)
        })
      };
    } else {
      type2 = {
        case: "manuallyAttached",
        value: new CursorRuleTypeManuallyAttached()
      };
    }
  }
  const envValue = rule.frontmatter["metadata.environments"];
  const environments = Array.isArray(envValue) ? envValue : [];
  const disabledEnvValue = rule.frontmatter["metadata.disabledEnvironments"];
  const disabledEnvironments = Array.isArray(disabledEnvValue) ? disabledEnvValue : [];
  const scopedToValue = rule.frontmatter["metadata.scopedTo"];
  const scopedTo = Array.isArray(scopedToValue) ? scopedToValue : [];
  return new CursorRule({
    fullPath: rule.path,
    content: rule.body,
    type: new CursorRuleType({
      type: type2
    }),
    environments,
    disabledEnvironments,
    scopedTo,
    frontmatter: rule.rawFrontmatter ?? ""
  });
}
function mapTranslatedRuleToCursorRule(r) {
  let ruleType;
  switch (r.type) {
    case "global":
      ruleType = new CursorRuleType({
        type: {
          case: "global",
          value: new CursorRuleTypeGlobal()
        }
      });
      break;
    case "fileGlobbed":
      ruleType = new CursorRuleType({
        type: {
          case: "fileGlobbed",
          value: new CursorRuleTypeFileGlobs({
            globs: r.globs ?? []
          })
        }
      });
      break;
    case "agentFetched":
      ruleType = new CursorRuleType({
        type: {
          case: "agentFetched",
          value: new CursorRuleTypeAgentFetched({
            description: truncateRuleOrSkillDescription(r.description ?? "")
          })
        }
      });
      break;
    case "manuallyAttached":
      ruleType = new CursorRuleType({
        type: {
          case: "manuallyAttached",
          value: new CursorRuleTypeManuallyAttached()
        }
      });
      break;
    default:
      {
        const _2 = r.type;
        ruleType = new CursorRuleType({
          type: {
            case: "manuallyAttached",
            value: new CursorRuleTypeManuallyAttached()
          }
        });
      }
  }
  return new CursorRule({
    fullPath: r.fullPath,
    content: r.content,
    type: ruleType,
    gitRemoteOrigin: r.gitRemoteOrigin,
    plugin: r.plugin,
    marketplace: r.marketplace,
    pluginId: r.pluginId,
    marketplaceId: r.marketplaceId,
    environments: r.environments ?? [],
    disabledEnvironments: r.disabledEnvironments ?? [],
    scopedTo: []
  });
}
var import_promises22, import_node_os14, import_node_path47, import_node_util5, __addDisposableResource29, __disposeResources29, rulesLogger, MAX_RULE_OR_SKILL_DESCRIPTION_LENGTH, MAX_RULE_MARKDOWN_FILE_BYTES, AGENT_STORE_SKILLS_WALK_TIMEOUT_MS, rulesDiscoveryRespectsCursorIgnore, skillsLog, AGENT_STORE_SEED_WAIT_MS, MergedCursorRulesService, LocalCursorRulesService, AgentSkillsCursorRulesService, PLUGIN_LOAD_WAIT_MS, CursorPluginsAgentSkillsService;