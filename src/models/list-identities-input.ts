import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIdentitiesInput = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** The maximum number of identities to return. */
  maxResults: number;
  /** A pagination token. */
  nextToken?: string;
  /**
   * An optional boolean parameter that allows you to hide disabled identities. If omitted, the
   * ListIdentities API will include disabled identities in the response.
   */
  hideDisabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentitiesInputSchema: Schema<ListIdentitiesInput> = s.object<ListIdentitiesInput>(
  {
    identityPoolId: s.string(),
    maxResults: s.int(),
    nextToken: s.optional(s.string()),
    hideDisabled: s.optional(s.boolean()),
    _keysMap: {
      identityPoolId: "IdentityPoolId",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      hideDisabled: "HideDisabled",
    },
  },
  { additionalProperties: s.json() },
);
