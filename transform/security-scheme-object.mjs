import ts from 'typescript';

function transformSecuritySchemeObject(node, options) {
  const properties = [];
  for (const [key, value] of Object.entries(node)) {
    if (value !== void 0) {
      properties.push(
        ts.factory.createPropertySignature(void 0, key, void 0, createTypeNodeForValue(value))
      );
    }
  }
  const t = ts.factory.createTypeLiteralNode(properties);
  return t;
}
function createTypeNodeForValue(value, options) {
  if (typeof value === "string") {
    return ts.factory.createLiteralTypeNode(ts.factory.createStringLiteral(value));
  } else if (typeof value === "number") {
    return ts.factory.createLiteralTypeNode(ts.factory.createNumericLiteral(value));
  } else if (typeof value === "boolean") {
    return ts.factory.createLiteralTypeNode(value ? ts.factory.createTrue() : ts.factory.createFalse());
  } else if (Array.isArray(value)) {
    return ts.factory.createArrayTypeNode(
      ts.factory.createUnionTypeNode(value.map((item) => createTypeNodeForValue(item)))
    );
  } else if (typeof value === "object" && value !== null) {
    return transformSecuritySchemeObject(value);
  }
  return ts.factory.createKeywordTypeNode(ts.SyntaxKind.AnyKeyword);
}

export { transformSecuritySchemeObject as default };
//# sourceMappingURL=security-scheme-object.mjs.map
