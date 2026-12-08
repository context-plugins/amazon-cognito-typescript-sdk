import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LookupDeveloperIdentityResponse = {
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /**
   * This is the list of developer user identifiers associated with an identity ID. Cognito supports
   * the association of multiple developer user identifiers with an identity ID.
   */
  developerUserIdentifierList?: string[];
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

export const lookupDeveloperIdentityResponseSchema: Schema<LookupDeveloperIdentityResponse> =
  s.object<LookupDeveloperIdentityResponse>(
    {
      identityId: s.optional(s.string()),
      developerUserIdentifierList: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityId: "IdentityId",
        developerUserIdentifierList: "DeveloperUserIdentifierList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
