'use strict';

const ts = require('typescript');
const ts$1 = require('../lib/ts.cjs');

function _interopDefaultCompat (e) { return e && typeof e === 'object' && 'default' in e ? e.default : e; }

const ts__default = /*#__PURE__*/_interopDefaultCompat(ts);

function transformSecurityArray(securityArray, options) {
  const type = [];
  if (securityArray.length === 0) {
    type.push(
      ts__default.factory.createPropertySignature(
        ts$1.tsModifiers({ readonly: options.ctx.immutable }),
        ts$1.tsPropertyIndex("security"),
        ts$1.QUESTION_TOKEN,
        ts__default.factory.createKeywordTypeNode(ts__default.SyntaxKind.NeverKeyword)
      )
    );
    return type;
  }
  const securityTypes = securityArray.map((securityRequirement) => {
    const properties = Object.entries(securityRequirement).map(([schemeName, scopes]) => {
      const securitySchemeType = ts__default.factory.createIndexedAccessTypeNode(
        ts__default.factory.createTypeReferenceNode("components['securitySchemes']", void 0),
        ts__default.factory.createLiteralTypeNode(ts__default.factory.createStringLiteral(schemeName))
      );
      const scopesType = ts__default.factory.createTupleTypeNode(
        scopes.map((scope) => ts__default.factory.createLiteralTypeNode(ts__default.factory.createStringLiteral(scope)))
      );
      return ts__default.factory.createPropertySignature(
        void 0,
        ts__default.factory.createStringLiteral(schemeName),
        void 0,
        ts__default.factory.createIntersectionTypeNode([
          securitySchemeType,
          ts__default.factory.createTypeLiteralNode([
            ts__default.factory.createPropertySignature(void 0, ts__default.factory.createIdentifier("scopes"), void 0, scopesType)
          ])
        ])
      );
    });
    return ts__default.factory.createTypeLiteralNode(properties);
  });
  const securityType = securityTypes.length > 1 ? ts__default.factory.createUnionTypeNode(securityTypes) : securityTypes[0];
  type.push(
    ts__default.factory.createPropertySignature(
      ts$1.tsModifiers({ readonly: options.ctx.immutable }),
      ts$1.tsPropertyIndex("security"),
      void 0,
      securityType
    )
  );
  return type;
}

module.exports = transformSecurityArray;
//# sourceMappingURL=security-array.cjs.map
