import path from 'node:path';
import { FEATURES } from '../codemods/layout.mts';

const CSS_IMPORT_RE = /\.(?:css|scss|sass|less|styl)(?:\?.*)?$/i;
const HEX_COLOR_RE =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;
const PURE_HEX_COLOR_RE =
  /^#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})$/;

const STANDARD_HTML_ATTRS = new Set([
  'alt',
  'as',
  'autoComplete',
  'autoFocus',
  'checked',
  'children',
  'className',
  'cols',
  'colSpan',
  'contentEditable',
  'dir',
  'disabled',
  'draggable',
  'enterKeyHint',
  'height',
  'hidden',
  'href',
  'htmlFor',
  'id',
  'inputMode',
  'key',
  'lang',
  'max',
  'min',
  'name',
  'placeholder',
  'readOnly',
  'ref',
  'rel',
  'required',
  'role',
  'rows',
  'rowSpan',
  'scope',
  'slot',
  'spellCheck',
  'src',
  'step',
  'style',
  'tabIndex',
  'target',
  'title',
  'value',
  'width',
]);

const COLOR_PROP_NAMES = new Set([
  'background',
  'backgroundColor',
  'borderColor',
  'color',
  'fill',
  'outlineColor',
  'stopColor',
  'stroke',
]);

const isStyledTag = (node) => {
  if (!node) return false;
  if (node.type === 'Identifier') {
    return (
      node.name === 'styled' ||
      node.name === 'createGlobalStyle' ||
      node.name === 'css'
    );
  }
  if (node.type === 'MemberExpression') {
    return isStyledTag(node.object);
  }
  if (node.type === 'CallExpression') {
    return isStyledTag(node.callee);
  }
  return false;
};

const INTRINSIC_TYPE_ATTR_TAGS = new Set([
  'button',
  'input',
  'a',
  'ol',
  'script',
  'source',
  'style',
]);

const styledIntrinsicTagName = (node) => {
  if (!node) return null;
  if (
    node.type === 'MemberExpression' &&
    !node.computed &&
    node.object.type === 'Identifier' &&
    node.object.name === 'styled' &&
    node.property.type === 'Identifier'
  ) {
    return node.property.name;
  }
  if (node.type === 'MemberExpression' && !node.computed) {
    return styledIntrinsicTagName(node.object);
  }
  if (node.type === 'CallExpression') {
    // Skip `styled(CustomComponent)` where custom props are valid component props.
    if (node.callee.type === 'Identifier' && node.callee.name === 'styled') {
      return null;
    }
    return styledIntrinsicTagName(node.callee);
  }
  return null;
};

const isAllowedDomProp = (name, tagName) =>
  name.startsWith('$') ||
  name.startsWith('aria-') ||
  name.startsWith('data-') ||
  /^on[A-Z]/.test(name) ||
  STANDARD_HTML_ATTRS.has(name) ||
  (name === 'type' && INTRINSIC_TYPE_ATTR_TAGS.has(tagName));

const propertyKeyName = (key) => {
  if (!key) return null;
  if (key.type === 'Identifier') return key.name;
  if (key.type === 'Literal' && typeof key.value === 'string') return key.value;
  return null;
};

const collectStringLiterals = (node, found = []) => {
  if (!node || typeof node !== 'object') return found;
  if (node.type === 'Literal' && typeof node.value === 'string') {
    found.push(node);
    return found;
  }
  for (const [key, value] of Object.entries(node)) {
    if (key === 'parent') continue;
    if (Array.isArray(value)) {
      for (const item of value) collectStringLiterals(item, found);
    } else if (value && typeof value === 'object' && 'type' in value) {
      collectStringLiterals(value, found);
    }
  }
  return found;
};

const noHardcodedHexColors = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Forbid hardcoded hex color literals in styled templates, JSX color props, and object palettes outside src/shared/theme/theme.ts.',
    },
    schema: [],
  },
  create(context) {
    const reportHex = (node, color) => {
      context.report({
        node,
        message: `Do not hardcode color "${color}". Read colors from src/shared/theme/theme.ts or add a token there.`,
      });
    };
    return {
      TaggedTemplateExpression(node) {
        if (!isStyledTag(node.tag)) return;
        for (const quasi of node.quasi.quasis) {
          for (const match of quasi.value.raw.matchAll(HEX_COLOR_RE)) {
            reportHex(quasi, match[0]);
          }
        }
        for (const expression of node.quasi.expressions) {
          for (const literal of collectStringLiterals(expression)) {
            if (PURE_HEX_COLOR_RE.test(literal.value.trim())) {
              reportHex(literal, literal.value.trim());
            }
          }
        }
      },
      JSXAttribute(node) {
        if (node.name.type !== 'JSXIdentifier') return;
        const attrName = node.name.name;
        if (!node.value) return;
        if (COLOR_PROP_NAMES.has(attrName)) {
          for (const literal of collectStringLiterals(node.value)) {
            if (PURE_HEX_COLOR_RE.test(literal.value.trim())) {
              reportHex(literal, literal.value.trim());
            }
          }
          return;
        }
        if (
          attrName === 'style' &&
          node.value.type === 'JSXExpressionContainer' &&
          node.value.expression.type === 'ObjectExpression'
        ) {
          for (const prop of node.value.expression.properties) {
            if (prop.type !== 'Property') continue;
            const key = propertyKeyName(prop.key);
            if (!key || !COLOR_PROP_NAMES.has(key)) continue;
            for (const literal of collectStringLiterals(prop.value)) {
              if (PURE_HEX_COLOR_RE.test(literal.value.trim())) {
                reportHex(literal, literal.value.trim());
              }
            }
          }
        }
      },
      Literal(node) {
        if (
          typeof node.value === 'string' &&
          PURE_HEX_COLOR_RE.test(node.value.trim()) &&
          node.parent?.type === 'Property'
        ) {
          reportHex(node, node.value.trim());
        }
      },
    };
  },
};

const styledTransientProps = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Require styled-only props in styled-components generics to start with "$".',
    },
    schema: [],
  },
  create(context) {
    const namedTypes = new Map();
    const pendingChecks = [];

    const checkMembers = (members, tagName, reportNode) => {
      for (const member of members) {
        if (member.type !== 'TSPropertySignature') continue;
        const name = propertyKeyName(member.key);
        if (!name || isAllowedDomProp(name, tagName)) continue;
        context.report({
          node: reportNode ?? member.key,
          message: `Prefix styled-only prop "${name}" with "$" ("$${name}") so styled-components does not forward it to the DOM.`,
        });
      }
    };

    const inspectTypeNode = (typeNode, tagName, reportNode, visited) => {
      if (!typeNode) return;
      if (typeNode.type === 'TSTypeLiteral') {
        checkMembers(typeNode.members, tagName, reportNode);
        return;
      }
      if (
        typeNode.type === 'TSIntersectionType' ||
        typeNode.type === 'TSUnionType'
      ) {
        for (const sub of typeNode.types) {
          inspectTypeNode(sub, tagName, reportNode, visited);
        }
        return;
      }
      if (
        typeNode.type === 'TSTypeReference' &&
        typeNode.typeName?.type === 'Identifier'
      ) {
        const refName = typeNode.typeName.name;
        if (visited.has(refName)) return;
        visited.add(refName);
        const decl = namedTypes.get(refName);
        if (!decl) return;
        if (decl.type === 'TSTypeAliasDeclaration') {
          inspectTypeNode(
            decl.typeAnnotation,
            tagName,
            reportNode ?? typeNode,
            visited
          );
        } else if (decl.type === 'TSInterfaceDeclaration') {
          checkMembers(decl.body.body, tagName, reportNode ?? typeNode);
        }
      }
    };

    const queueTypeArgs = (typeArgs, tagName) => {
      if (!tagName || !typeArgs?.params?.length) return;
      pendingChecks.push({ params: typeArgs.params, tagName });
    };

    return {
      TSTypeAliasDeclaration(node) {
        if (node.id?.type === 'Identifier') {
          namedTypes.set(node.id.name, node);
        }
      },
      TSInterfaceDeclaration(node) {
        if (node.id?.type === 'Identifier') {
          namedTypes.set(node.id.name, node);
        }
      },
      TaggedTemplateExpression(node) {
        const tagName = styledIntrinsicTagName(node.tag);
        queueTypeArgs(node.typeArguments ?? node.typeParameters, tagName);
      },
      CallExpression(node) {
        // Covers `styled.div.attrs<Props>(...)` and object/fn form `styled.div<Props>(...)`.
        const tagName = styledIntrinsicTagName(node.callee);
        queueTypeArgs(node.typeArguments ?? node.typeParameters, tagName);
      },
      'Program:exit'() {
        for (const { params, tagName } of pendingChecks) {
          for (const param of params) {
            inspectTypeNode(param, tagName, null, new Set());
          }
        }
      },
    };
  },
};

const TEST_ROOT_NAMES = new Set(['test', 'it', 'describe', 'suite', 'context']);
const BANNED_TEST_MODIFIERS = new Set(['skip', 'only', 'fixme']);
const BANNED_TEST_IDENTIFIERS = new Set([
  'xit',
  'xdescribe',
  'xtest',
  'fit',
  'fdescribe',
  'ftest',
]);

const rootIdentifierName = (node) => {
  let current = node;
  while (current) {
    if (current.type === 'Identifier') return current.name;
    if (current.type === 'MemberExpression') current = current.object;
    else if (current.type === 'CallExpression') current = current.callee;
    else return null;
  }
  return null;
};

const isLocalStorageObject = (node) =>
  (node.type === 'Identifier' && node.name === 'localStorage') ||
  (node.type === 'MemberExpression' &&
    !node.computed &&
    node.property.type === 'Identifier' &&
    node.property.name === 'localStorage' &&
    node.object.type === 'Identifier' &&
    (node.object.name === 'window' ||
      node.object.name === 'globalThis' ||
      node.object.name === 'self'));

/** Calls `check(node, source)` for each literal module path of a file. */
const importSourceVisitor = (check) => {
  const checkLiteral = (node) => {
    if (node?.type === 'Literal') check(node, node.value);
  };
  return {
    ImportDeclaration: (node) => checkLiteral(node.source),
    ExportNamedDeclaration: (node) => checkLiteral(node.source),
    ExportAllDeclaration: (node) => checkLiteral(node.source),
    ImportExpression: (node) => checkLiteral(node.source),
    CallExpression(node) {
      if (node.callee.type === 'Identifier' && node.callee.name === 'require') {
        checkLiteral(node.arguments[0]);
      }
    },
  };
};

const noCssImports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Forbid CSS stylesheet imports; use styled-components and src/shared/theme/theme.ts instead.',
    },
    schema: [],
  },
  create(context) {
    const checkSource = (node, source) => {
      if (typeof source === 'string' && CSS_IMPORT_RE.test(source)) {
        context.report({
          node,
          message: `Do not import CSS files ("${source}"). Style components and global styles with styled-components and tokens from src/shared/theme/theme.ts.`,
        });
      }
    };
    return importSourceVisitor(checkSource);
  },
};

const noInlineEslintConfig = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Forbid inline /* eslint ... */ and /* eslint-env ... */ rule configuration comments; put ESLint rules only in eslint.config.mjs.',
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type !== 'Block') continue;
          if (/^\s*eslint(?:-env)?\s+/.test(comment.value)) {
            context.report({
              loc: comment.loc,
              message:
                'Put ESLint rules only in eslint.config.mjs, not in inline /* eslint ... */ comments.',
            });
          }
        }
      },
    };
  },
};

const SUPPRESSION_RE =
  /^[\s*/]*(eslint-disable(?:-next-line|-line)?|@ts-(?:expect-error|ignore|nocheck))(?![\w-])/;
const TOOL_COMMENT_RE = /^[\s*/]*(?:eslint-enable|prettier-ignore)(?![\w-])/;
const INLINE_REASON_RE = /\s-{2,}\s.*[\p{L}\p{N}]/su;

const requireSuppressionReason = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Require a written reason on every eslint-disable, @ts-expect-error, @ts-ignore, and @ts-nocheck comment.',
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    // A comment after code describes that code. `{` opens a JSX comment.
    const startsItsLine = ({ loc }) =>
      /^\s*\{?\s*$/.test(
        sourceCode.lines[loc.start.line - 1].slice(0, loc.start.column)
      );
    const explains = (comment) =>
      /[\p{L}\p{N}]/u.test(comment.value) &&
      !SUPPRESSION_RE.test(comment.value) &&
      !TOOL_COMMENT_RE.test(comment.value) &&
      startsItsLine(comment);

    return {
      Program() {
        const comments = sourceCode.getAllComments();
        for (const comment of comments) {
          const directive = SUPPRESSION_RE.exec(comment.value)?.[1];
          if (!directive || INLINE_REASON_RE.test(comment.value)) continue;
          const { line } = comment.loc.start;
          const hasReasonAbove = comments.some(
            (other) => other.loc.end.line === line - 1 && explains(other)
          );
          if (hasReasonAbove) continue;
          context.report({
            // A blanket disable also hides reports at its own position. Column
            // -1 comes before that position, so the report stays.
            loc: { line, column: -1 },
            message: `Give the reason for this ${directive}: end the comment with "-- <reason>", or explain it in a comment on the line above.`,
          });
        }
      },
    };
  },
};

const noSkippedOrFocusedTests = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Forbid skipped or focused tests (.skip, .only, .fixme, xit, xdescribe, fit, fdescribe).',
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        if (
          node.callee.type === 'Identifier' &&
          BANNED_TEST_IDENTIFIERS.has(node.callee.name)
        ) {
          context.report({
            node: node.callee,
            message: `Do not skip or focus tests ("${node.callee.name}"). Fix or remove the test instead of disabling it.`,
          });
        }
      },
      MemberExpression(node) {
        if (
          !node.computed &&
          node.property.type === 'Identifier' &&
          BANNED_TEST_MODIFIERS.has(node.property.name)
        ) {
          const root = rootIdentifierName(node.object);
          if (root && TEST_ROOT_NAMES.has(root)) {
            context.report({
              node: node.property,
              message: `Do not skip or focus tests ("${root}.${node.property.name}"). Fix or remove the test instead of disabling it.`,
            });
          }
        }
      },
    };
  },
};

const journeyRules = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Enforce Playwright verification journey invariants: one static test, journey.step usage, no waitForTimeout, no localStorage mutation, and no "phone" feature name.',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename ?? '';
    let testCallCount = 0;
    let journeyStepCount = 0;
    const extraTestCalls = [];

    return {
      Program(node) {
        if (path.basename(filename) === 'phone.journey.ts') {
          context.report({
            node,
            message:
              'Do not name a journey feature "phone": reports/verify/phone/ is reserved for phone-size gallery proofs.',
          });
        }
      },
      AssignmentExpression(node) {
        if (
          node.left.type === 'MemberExpression' &&
          isLocalStorageObject(node.left.object)
        ) {
          context.report({
            node,
            message:
              'Do not mutate localStorage in a journey. Drive the real user path through the UI instead.',
          });
        }
      },
      CallExpression(node) {
        if (node.callee.type === 'Identifier' && node.callee.name === 'test') {
          testCallCount += 1;
          if (testCallCount > 1) extraTestCalls.push(node);
          const isTopLevelStatement =
            node.parent?.type === 'ExpressionStatement' &&
            node.parent.parent?.type === 'Program';
          if (!isTopLevelStatement) {
            context.report({
              node,
              message:
                'Put one static top-level test(...) per journey file (never inside loops, callbacks, or conditionals). Gallery runs each journey at desktop and phone viewports automatically.',
            });
          }
        }
        if (
          node.callee.type === 'MemberExpression' &&
          !node.callee.computed &&
          node.callee.property.type === 'Identifier'
        ) {
          const prop = node.callee.property.name;
          if (
            node.callee.object.type === 'Identifier' &&
            node.callee.object.name === 'journey' &&
            prop === 'step'
          ) {
            journeyStepCount += 1;
          }
          if (prop === 'waitForTimeout') {
            context.report({
              node,
              message:
                'Wait for an observable state with expect(...), never waitForTimeout(...).',
            });
          }
          if (
            isLocalStorageObject(node.callee.object) &&
            (prop === 'setItem' || prop === 'removeItem' || prop === 'clear')
          ) {
            context.report({
              node,
              message: `Do not call localStorage.${prop}() in a journey. Drive the real user path through the UI instead.`,
            });
          }
        }
      },
      'Program:exit'(node) {
        if (testCallCount === 0) {
          context.report({
            node,
            message: 'Put exactly one test(...) in each journey file.',
          });
        }
        for (const extra of extraTestCalls) {
          context.report({
            node: extra,
            message:
              'Put only one test(...) in a journey file. Split separate features into separate journeys.',
          });
        }
        if (journeyStepCount === 0) {
          context.report({
            node,
            message:
              'Wrap each user action and its assertion in journey.step(name, body) so screenshots and ARIA snapshots are captured.',
          });
        }
      },
    };
  },
};

const noSetStateActionTypes = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Forbid SetStateAction, also inside Dispatch, in the types that a module declares or exports. A type inside a function body is local, so it may use it.',
    },
    schema: [],
  },
  create(context) {
    const localNames = new Set(['SetStateAction']);
    return {
      ImportSpecifier(node) {
        if (node.imported.name === 'SetStateAction') {
          localNames.add(node.local.name);
        }
      },
      TSTypeReference(node) {
        const { typeName } = node;
        const isSetStateAction =
          typeName.type === 'TSQualifiedName'
            ? typeName.right.name === 'SetStateAction'
            : localNames.has(typeName.name);
        const isLocal = context.sourceCode
          .getAncestors(node)
          .some(({ type }) => type === 'BlockStatement');
        if (!isSetStateAction || isLocal) return;
        context.report({
          node,
          message:
            'Do not declare or export a type with SetStateAction, which ties the callers to useState. Type the setter by the value it takes, such as "(preview: Preview) => void".',
        });
      },
    };
  },
};

const REPOSITORY_ROOT = path.resolve(import.meta.dirname, '../..');
const TEST_FILE_RE = /\.(?:test|spec)\.tsx?$/;
const WORKER_FILE_RE = /(?:\.worker|^service-worker)\.ts$/;

/**
 * The folder of src/ that a path belongs to, with its rank in the import order:
 * src/shared and src/examples, each feature, then src/app and src/index.tsx.
 * Null for other files, such as src/emptyEngineModule.ts.
 */
const sourceFolderOf = (file) => {
  const [root, top, feature, ...rest] = path
    .relative(REPOSITORY_ROOT, file)
    .split(path.sep);
  if (root !== 'src') return null;
  if (top === 'shared' || top === 'examples') {
    return { name: `src/${top}`, rank: -1 };
  }
  if (top === 'features' && feature) {
    const order = FEATURES.indexOf(feature);
    return {
      name: `src/features/${feature}`,
      // A folder that FEATURES does not list is later than each one it lists.
      rank: order === -1 ? FEATURES.length : order,
      isInternal: !/^(?:index(?:\.[jt]s)?)?$/.test(rest.join('/')),
    };
  }
  if (top === 'app' || top === 'index' || top === 'index.tsx') {
    return {
      name: top === 'app' ? 'src/app' : 'src/index.tsx',
      rank: Infinity,
    };
  }
  return null;
};

const featureImports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Let src/ import a feature only through its index.ts, and only from the features before it in FEATURES of scripts/codemods/layout.mts. Workers import no other feature, and src/shared and src/examples import none. Type-only imports follow the same rules.',
    },
    schema: [],
  },
  create(context) {
    const { filename } = context;
    if (filename.endsWith('.d.ts')) return {};
    const importer = sourceFolderOf(filename);
    const isWorker = WORKER_FILE_RE.test(path.basename(filename));
    const isTest = TEST_FILE_RE.test(filename);
    if (!importer && !isWorker) return {};

    const findProblem = (imported) => {
      if (isWorker) {
        return imported.name === 'src/shared'
          ? null
          : `A worker must not import ${imported.name}. It imports only files of its own feature and of src/shared, so move what it needs to one of them.`;
      }
      if (imported.rank > importer.rank) {
        return `${importer.name} must not import ${imported.name}, which is later in the import order: src/shared and src/examples, the features in the order of FEATURES in scripts/codemods/layout.mts, then src/app. Move what both need to the earlier folder.`;
      }
      if (imported.isInternal && !isTest) {
        return `Import ${imported.name} only through its entry, ${imported.name}/index.ts. Export what you need there.`;
      }
      return null;
    };
    const checkSource = (node, source) => {
      if (typeof source !== 'string' || !source.startsWith('.')) return;
      const [importedPath] = source.split('?');
      const imported = sourceFolderOf(
        path.resolve(path.dirname(filename), importedPath)
      );
      if (!imported || imported.name === importer?.name) return;
      const message = findProblem(imported);
      if (message) context.report({ node, message });
    };

    return {
      ...importSourceVisitor(checkSource),
      TSImportType: (node) => checkSource(node.source, node.source.value),
    };
  },
};

export const ergogenPlugin = {
  rules: {
    'feature-imports': featureImports,
    'no-css-imports': noCssImports,
    'no-hardcoded-hex-colors': noHardcodedHexColors,
    'no-inline-eslint-config': noInlineEslintConfig,
    'no-set-state-action-types': noSetStateActionTypes,
    'no-skipped-or-focused-tests': noSkippedOrFocusedTests,
    'require-suppression-reason': requireSuppressionReason,
    'styled-transient-props': styledTransientProps,
    'journey-rules': journeyRules,
  },
};
