import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LookupDeveloperIdentityInput = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /**
   * A unique ID used by your backend authentication process to identify a user. Typically, a
   * developer identity provider would issue many developer user identifiers, in keeping with the
   * number of users.
   */
  developerUserIdentifier?: string;
  /** The maximum number of identities to return. */
  maxResults?: number;
  /**
   * A pagination token. The first call you make will have NextToken set to null. After that the
   * service will return NextToken values as needed. For example, let's say you make a request with
   * MaxResults set to 10, and there are 20 matches in the database. The service will return a
   * pagination token as a part of the response. This token can be used to call the API again and
   * get results starting from the 11th match.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupDeveloperIdentityInputSchema: Schema<LookupDeveloperIdentityInput> =
  s.object<LookupDeveloperIdentityInput>(
    {
      identityPoolId: s.string(),
      identityId: s.optional(s.string()),
      developerUserIdentifier: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        identityId: "IdentityId",
        developerUserIdentifier: "DeveloperUserIdentifier",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
