function createParametersSchemaLatest({
  includeEnableLineNumbers,
  includeNegativeOffset,
  useSparseReadLineNumbers
}) {
  const baseSchema = external_exports.object({
    path: external_exports.string().describe("The absolute path of the file to read."),
    offset: createOffsetSchema({
      requireInt: true,
      includeNegativeOffset
    }),
    limit: createLimitSchema({
      requireInt: true
    })
  });
  if (includeEnableLineNumbers) {
    return baseSchema.extend({
      include_line_numbers: createIncludeLineNumbersSchema(useSparseReadLineNumbers)
    });
  }
  return baseSchema;
}
function createParametersSchemaDsv3({
  includeEnableLineNumbers,
  useSparseReadLineNumbers
}) {
  const baseSchema = external_exports.object({
    target_file: external_exports.string().describe("The path of the file to read. You can use either a relative path in the workspace or an absolute path. If an absolute path is provided, it will be preserved as is."),
    offset: createOffsetSchema({
      requireInt: true
    }),
    limit: createLimitSchema({
      requireInt: true
    })
  });
  if (includeEnableLineNumbers) {
    return baseSchema.extend({
      include_line_numbers: createIncludeLineNumbersSchema(useSparseReadLineNumbers)
    });
  }
  return baseSchema;
}
function createParametersSchemaHaiku({
  includeEnableLineNumbers,
  useSparseReadLineNumbers
}) {
  const baseSchema = external_exports.object({
    path: external_exports.string().describe("The absolute path of the file to read."),
    line_range: external_exports.array(external_exports.number().int()).min(2).max(2).refine(([start, end]) => start >= 1 && end >= start, "line_range must be [start_line, end_line] with 1 <= start_line <= end_line.").optional().describe("Optional. A two-element array [start_line, end_line] specifying the range of lines to read (1-indexed, inclusive). Example: [100, 150] reads lines 100 through 150.")
  });
  if (includeEnableLineNumbers) {
    return baseSchema.extend({
      include_line_numbers: createIncludeLineNumbersSchema(useSparseReadLineNumbers)
    });
  }
  return baseSchema;
}
function getParametersSchema4({
  version: version4,
  includeEnableLineNumbers,
  includeNegativeOffset,
  useSparseReadLineNumbers
}) {
  switch (version4) {
    case "dsv3-1018":
      return createParametersSchemaDsv3({
        includeEnableLineNumbers,
        useSparseReadLineNumbers
      });
    case "cursor-0226":
      return createParametersSchemaLatest({
        includeEnableLineNumbers,
        includeNegativeOffset: true,
        useSparseReadLineNumbers
      });
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
      return createParametersSchemaLatest({
        includeEnableLineNumbers,
        includeNegativeOffset,
        useSparseReadLineNumbers
      });
    case "haiku":
      return createParametersSchemaHaiku({
        includeEnableLineNumbers,
        useSparseReadLineNumbers
      });
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
var __addDisposableResource95, __disposeResources95, logger99, pdfTextCache, sameStepReadRace, SAME_STEP_FILE_WRITER_TOOLS, SAME_STEP_READ_RACE_MAX_WAIT_MS, MAX_CONVERSATION_ID_LENGTH3, READ_LINE_NUMBER_INTERVAL, UNSUPPORTED_BINARY_EXTENSIONS, readErrorsDistribution, readTotalCounter, readSuccessCounter, readReturnedLinesHistogram, readTotalFileLinesHistogram, readFileSizeBytesHistogram, readReturnedBytesHistogram, readCoveragePercentHistogram, EXPLICIT_OFFSET_OMIT_BULLET, EXPLICIT_OFFSET_PROVIDE_BULLET, INT32_MAX3, INT32_MIN3, createReadTool;