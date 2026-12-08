import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceServerScopeTypeSchema, type ResourceServerScopeType } from "./resource-server-scope-type.js";

export type CreateResourceServerRequest = {
  /** The ID of the user pool where you want to create a resource server. */
  userPoolId: string;
  /**
   * A unique resource server identifier for the resource server. The identifier can be an API
   * friendly name like solar-system-data. You can also set an API URL like
   * https://solar-system-data-api.example.com as your identifier. Amazon Cognito represents scopes
   * in the access token in the format $resource-server-identifier/$scope. Longer scope-identifier
   * strings increase the size of your access tokens.
   */
  identifier: string;
  /** A friendly name for the resource server. */
  name: string;
  /**
   * A list of custom scopes. Each scope is a key-value map with the keys ScopeName and
   * ScopeDescription. The name of a custom scope is a combination of ScopeName and the resource
   * server Name in this request, for example MyResourceServerName/MyScopeName.
   */
  scopes?: ResourceServerScopeType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResourceServerRequestSchema: Schema<CreateResourceServerRequest> =
  s.object<CreateResourceServerRequest>(
    {
      userPoolId: s.string(),
      identifier: s.string(),
      name: s.string(),
      scopes: s.optional(s.array(s.lazy(() => resourceServerScopeTypeSchema))),
      _keysMap: {
        userPoolId: "UserPoolId",
        identifier: "Identifier",
        name: "Name",
        scopes: "Scopes",
      },
    },
    { additionalProperties: s.json() },
  );
