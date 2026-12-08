import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUserPoolClientSecretsRequest = {
  /** The ID of the user pool that contains the app client. */
  userPoolId: string;
  /** The ID of the app client whose secrets you want to list. */
  clientId: string;
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolClientSecretsRequestSchema: Schema<ListUserPoolClientSecretsRequest> =
  s.object<ListUserPoolClientSecretsRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
