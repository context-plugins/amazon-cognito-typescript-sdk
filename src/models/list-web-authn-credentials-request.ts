import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWebAuthnCredentialsRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  nextToken?: string;
  /** The maximum number of the user's passkey credentials that you want to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWebAuthnCredentialsRequestSchema: Schema<ListWebAuthnCredentialsRequest> =
  s.object<ListWebAuthnCredentialsRequest>(
    {
      accessToken: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        accessToken: "AccessToken",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
