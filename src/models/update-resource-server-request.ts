import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceServerScopeTypeSchema, type ResourceServerScopeType } from "./resource-server-scope-type.js";

export type UpdateResourceServerRequest = {
  /** The ID of the user pool that contains the resource server that you want to update. */
  userPoolId: string;
  /**
   * A unique resource server identifier for the resource server. The identifier can be an API
   * friendly name like solar-system-data. You can also set an API URL like
   * https://solar-system-data-api.example.com as your identifier. Amazon Cognito represents scopes
   * in the access token in the format $resource-server-identifier/$scope. Longer scope-identifier
   * strings increase the size of your access tokens.
   */
  identifier: string;
  /** The updated name of the resource server. */
  name: string;
  /**
   * An array of updated custom scope names and descriptions that you want to associate with your
   * resource server.
   */
  scopes?: ResourceServerScopeType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateResourceServerRequestSchema: Schema<UpdateResourceServerRequest> =
  s.object<UpdateResourceServerRequest>(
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
