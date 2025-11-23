'use strict';

const ts = require('typescript');

function _interopDefaultCompat (e) { return e && typeof e === 'object' && 'default' in e ? e.default : e; }

const ts__default = /*#__PURE__*/_interopDefaultCompat(ts);

function transformSecuritySchemeObject(node, options) {
  const properties = [];
  for (const [key, value] of Object.entries(node)) {
    if (value !== void 0) {
      properties.push(
        ts__default.factory.createPropertySignature(void 0, key, void 0, createTypeNodeForValue(value))
      );
    }
  }
  const t = ts__default.factory.createTypeLiteralNode(properties);
  return t;
}
function createTypeNodeForValue(value, options) {
  if (typeof value === "string") {
    return ts__default.factory.createLiteralTypeNode(ts__default.factory.createStringLiteral(value));
  } else if (typeof value === "number") {
    return ts__default.factory.createLiteralTypeNode(ts__default.factory.createNumericLiteral(value));
  } else if (typeof value === "boolean") {
    return ts__default.factory.createLiteralTypeNode(value ? ts__default.factory.createTrue() : ts__default.factory.createFalse());
  } else if (Array.isArray(value)) {
    return ts__default.factory.createArrayTypeNode(
      ts__default.factory.createUnionTypeNode(value.map((item) => createTypeNodeForValue(item)))
    );
  } else if (typeof value === "object" && value !== null) {
    return transformSecuritySchemeObject(value);
  }
  return ts__default.factory.createKeywordTypeNode(ts__default.SyntaxKind.AnyKeyword);
}

module.exports = transformSecuritySchemeObject;
//# sourceMappingURL=security-scheme-object.cjs.map
