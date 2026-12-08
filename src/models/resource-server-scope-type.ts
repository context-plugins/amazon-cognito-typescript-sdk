import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceServerScopeType = {
  /**
   * The name of the scope. Amazon Cognito renders custom scopes in the format
   * resourceServerIdentifier/ScopeName. For example, if this parameter is exampleScope in the
   * resource server with the identifier exampleResourceServer, you request and receive the scope
   * exampleResourceServer/exampleScope.
   */
  scopeName: string;
  /** A friendly description of a custom scope. */
  scopeDescription: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceServerScopeTypeSchema: Schema<ResourceServerScopeType> =
  s.object<ResourceServerScopeType>(
    {
      scopeName: s.string(),
      scopeDescription: s.string(),
      _keysMap: {
        scopeName: "ScopeName",
        scopeDescription: "ScopeDescription",
      },
    },
    { additionalProperties: s.json() },
  );
