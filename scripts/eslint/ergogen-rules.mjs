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

const isStyledComponentTag = (node) => {
  if (!node) return false;
  if (node.type === 'Identifier') return node.name === 'styled';
  if (node.type === 'MemberExpression')
    return isStyledComponentTag(node.object);
  if (node.type === 'CallExpression') return isStyledComponentTag(node.callee);
  return false;
};

const isAllowedDomProp = (name) =>
  name.startsWith('$') ||
  name.startsWith('aria-') ||
  name.startsWith('data-') ||
  /^on[A-Z]/.test(name) ||
  STANDARD_HTML_ATTRS.has(name);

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
        'Forbid hardcoded hex color literals in styled templates, JSX color props, and object palettes outside src/theme/theme.ts.',
    },
    schema: [],
  },
  create(context) {
    const reportHex = (node, color) => {
      context.report({
        node,
        message: `Do not hardcode color "${color}". Read colors from src/theme/theme.ts or add a token there.`,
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
    return {
      TaggedTemplateExpression(node) {
        if (!isStyledComponentTag(node.tag)) return;
        const typeArgs = node.typeArguments ?? node.typeParameters;
        if (!typeArgs?.params?.length) return;
        for (const param of typeArgs.params) {
          if (param.type !== 'TSTypeLiteral') continue;
          for (const member of param.members) {
            if (member.type !== 'TSPropertySignature') continue;
            const name = propertyKeyName(member.key);
            if (!name || isAllowedDomProp(name)) continue;
            context.report({
              node: member.key,
              message: `Prefix styled-only prop "${name}" with "$" ("$${name}") so styled-components does not forward it to the DOM.`,
            });
          }
        }
      },
    };
  },
};

export const ergogenPlugin = {
  rules: {
    'no-hardcoded-hex-colors': noHardcodedHexColors,
    'styled-transient-props': styledTransientProps,
  },
};
