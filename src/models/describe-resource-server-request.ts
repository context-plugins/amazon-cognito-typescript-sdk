import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeResourceServerRequest = {
  /** The ID of the user pool that hosts the resource server. */
  userPoolId: string;
  /**
   * A unique resource server identifier for the resource server. The identifier can be an API
   * friendly name like solar-system-data. You can also set an API URL like
   * https://solar-system-data-api.example.com as your identifier. Amazon Cognito represents scopes
   * in the access token in the format $resource-server-identifier/$scope. Longer scope-identifier
   * strings increase the size of your access tokens.
   */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourceServerRequestSchema: Schema<DescribeResourceServerRequest> =
  s.object<DescribeResourceServerRequest>(
    {
      userPoolId: s.string(),
      identifier: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        identifier: "Identifier",
      },
    },
    { additionalProperties: s.json() },
  );
