import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceServerScopeTypeSchema, type ResourceServerScopeType } from "./resource-server-scope-type.js";

export type ResourceServerType = {
  /** The ID of the user pool that contains the resource server configuration. */
  userPoolId?: string;
  /**
   * A unique resource server identifier for the resource server. The identifier can be an API
   * friendly name like solar-system-data. You can also set an API URL like
   * https://solar-system-data-api.example.com as your identifier. Amazon Cognito represents scopes
   * in the access token in the format $resource-server-identifier/$scope. Longer scope-identifier
   * strings increase the size of your access tokens.
   */
  identifier?: string;
  /** The name of the resource server. */
  name?: string;
  /** A list of scopes that are defined for the resource server. */
  scopes?: ResourceServerScopeType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceServerTypeSchema: Schema<ResourceServerType> = s.object<ResourceServerType>(
  {
    userPoolId: s.optional(s.string()),
    identifier: s.optional(s.string()),
    name: s.optional(s.string()),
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
