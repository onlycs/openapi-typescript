import ts from 'typescript';
import { tsModifiers, tsPropertyIndex, QUESTION_TOKEN } from '../lib/ts.mjs';

function transformSecurityArray(securityArray, options) {
  const type = [];
  if (securityArray.length === 0) {
    type.push(
      ts.factory.createPropertySignature(
        tsModifiers({ readonly: options.ctx.immutable }),
        tsPropertyIndex("security"),
        QUESTION_TOKEN,
        ts.factory.createKeywordTypeNode(ts.SyntaxKind.NeverKeyword)
      )
    );
    return type;
  }
  const securityTypes = securityArray.map((securityRequirement) => {
    const properties = Object.entries(securityRequirement).map(([schemeName, scopes]) => {
      const securitySchemeType = ts.factory.createIndexedAccessTypeNode(
        ts.factory.createTypeReferenceNode("components['securitySchemes']", void 0),
        ts.factory.createLiteralTypeNode(ts.factory.createStringLiteral(schemeName))
      );
      const scopesType = ts.factory.createTupleTypeNode(
        scopes.map((scope) => ts.factory.createLiteralTypeNode(ts.factory.createStringLiteral(scope)))
      );
      return ts.factory.createPropertySignature(
        void 0,
        ts.factory.createStringLiteral(schemeName),
        void 0,
        ts.factory.createIntersectionTypeNode([
          securitySchemeType,
          ts.factory.createTypeLiteralNode([
            ts.factory.createPropertySignature(void 0, ts.factory.createIdentifier("scopes"), void 0, scopesType)
          ])
        ])
      );
    });
    return ts.factory.createTypeLiteralNode(properties);
  });
  const securityType = securityTypes.length > 1 ? ts.factory.createUnionTypeNode(securityTypes) : securityTypes[0];
  type.push(
    ts.factory.createPropertySignature(
      tsModifiers({ readonly: options.ctx.immutable }),
      tsPropertyIndex("security"),
      void 0,
      securityType
    )
  );
  return type;
}

export { transformSecurityArray as default };
//# sourceMappingURL=security-array.mjs.map
