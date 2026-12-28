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

export const ergogenPlugin = {
  rules: {
    'no-hardcoded-hex-colors': noHardcodedHexColors,
    'styled-transient-props': styledTransientProps,
  },
};
