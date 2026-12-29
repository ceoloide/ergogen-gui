import {
  binaryTag,
  CORE_SCHEMA,
  DEFAULT_SCALAR_STYLE_RULES,
  defineMappingTag,
  defineScalarTag,
  dump,
  DUMP_SCHEMA,
  floatCoreTag,
  intCoreTag,
  legacyMapTag,
  loadAll,
  mapTag,
  mergeTag,
  NOT_RESOLVED,
  omapTag,
  pairsTag,
  SCALAR_STYLE,
  strTag,
  timestampTag,
  YAMLException,
  type ScalarStyleRule,
} from 'js-yaml';

const prefixLength = (line: string) => line.search(/[^ ?:-]|$/);

// `_` separates digits, and a number does not end with it.
const INTEGER = /^[-+]?(?:0b[01_]+|0o[0-7_]+|0x[\da-fA-F_]+|\d[\d_]*)$/;
const FLOAT =
  /^(?:[-+]?\d[\d_]*(?:\.[\d_]*)?(?:[eE][-+]?\d+)?|\.[\d_]+(?:[eE][-+]?\d+)?|[-+]?\.(?:inf|Inf|INF)|\.(?:nan|NaN|NAN))$/;

// `1_000`, `0b11`, and `-0x1F` are numbers, and `-0` is 0.
const intTag = defineScalarTag('tag:yaml.org,2002:int', {
  ...intCoreTag,
  resolve: (source, _isExplicit, tagName) => {
    if (!INTEGER.test(source) || source.endsWith('_')) return NOT_RESOLVED;
    const value = intCoreTag.resolve(source.replaceAll('_', ''), true, tagName);
    return value === 0 ? 0 : value;
  },
});

// `1_000.5` is a number, and `-.5` is text.
const floatTag = defineScalarTag('tag:yaml.org,2002:float', {
  ...floatCoreTag,
  resolve: (source, _isExplicit, tagName) =>
    FLOAT.test(source) && !source.endsWith('_')
      ? floatCoreTag.resolve(source.replaceAll('_', ''), true, tagName)
      : NOT_RESOLVED,
});

// A set is an object with null values, not a `Set`.
const setTag = defineMappingTag('tag:yaml.org,2002:set', {
  ...legacyMapTag,
  addPair: (set, key, value) =>
    value === null
      ? legacyMapTag.addPair(set, key, value)
      : 'cannot resolve a set item',
});

/**
 * The types that js-yaml 4.1 reads by default, so that a stored configuration
 * keeps the type of each value.
 */
const SCHEMA = CORE_SCHEMA.withTags(
  mergeTag,
  intTag,
  floatTag,
  timestampTag,
  binaryTag,
  omapTag,
  pairsTag,
  setTag,
  legacyMapTag
);

/**
 * Loads all documents of a text. js-yaml 5 refuses a line of a flow collection
 * or of a quoted text that is not indented deeper than its key, such as the
 * closing bracket in `points: [\n  a\n]`, which js-yaml 4.1 reads. The
 * indentation of such a line has no meaning, so indent each line that js-yaml
 * refuses and load again. js-yaml gives the same error for a tab in the line of
 * a key, such as `shift: [0,\t5]`. The indentation of that line has a meaning, so
 * that error is thrown.
 */
const loadDocuments = (text: string): unknown[] => {
  let source = text;
  let indentation = '';
  let lastStart = -1;
  for (;;) {
    try {
      return loadAll(source, { schema: SCHEMA });
    } catch (error) {
      if (
        !(error instanceof YAMLException) ||
        error.reason !== 'deficient indentation' ||
        !error.mark
      ) {
        throw error;
      }
      const start = error.mark.position - error.mark.column;
      const isContinued = /^[ \t]*$/.test(
        source.slice(start, error.mark.position)
      );
      if (!isContinued || start <= lastStart) throw error;
      lastStart = start;
      // Deeper than any key, also one after `- ` on the same line.
      indentation ||= ' '.repeat(
        1 + Math.max(...text.split(/[\r\n]/).map(prefixLength))
      );
      source = source.slice(0, start) + indentation + source.slice(start);
    }
  }
};

/**
 * Loads the one YAML document of a text, and throws when the text is not valid
 * YAML or has more documents. A text without a document loads as undefined when
 * it is empty or has only spaces, and as null when it has comments or more
 * lines, as in js-yaml 4.1.
 */
export const loadYaml = (text: string): unknown => {
  const documents = loadDocuments(text);
  if (documents.length === 0) return /^ *\n?$/.test(text) ? undefined : null;
  if (documents.length > 1) {
    throw new YAMLException(
      'expected a single document in the stream, but found more'
    );
  }
  return documents[0];
};

// Accepts class instances, such as the points of the engine.
const DUMP_ANY_OBJECT_SCHEMA = DUMP_SCHEMA.withTags(
  defineMappingTag('tag:yaml.org,2002:map', {
    ...mapTag,
    identify: (data) =>
      Object.prototype.toString.call(data) === '[object Object]',
  })
);

// Quotes text such as `-0.5cx`, which js-yaml 5 writes without quotes.
const quoteLeadingIndicator: ScalarStyleRule = (layout) => {
  if (
    layout.style === SCALAR_STYLE.PLAIN &&
    layout.node.tag === strTag.tagName &&
    /^[-?:=]/.test(layout.node.value)
  ) {
    layout.style = SCALAR_STYLE.SINGLE_QUOTED;
  }
};

const SCALAR_STYLE_RULES = [
  ...Object.values(DEFAULT_SCALAR_STYLE_RULES).filter(
    // Without this rule, spaces get single quotes.
    (rule) => rule !== DEFAULT_SCALAR_STYLE_RULES.doubleQuoteWhitespaceOnly
  ),
  quoteLeadingIndicator,
];

/** Writes a value as YAML, with text quoted as in js-yaml 4.1. */
export const dumpYaml = (value: unknown): string =>
  dump(value, {
    schema: DUMP_ANY_OBJECT_SCHEMA,
    scalarStyleRules: SCALAR_STYLE_RULES,
  });
