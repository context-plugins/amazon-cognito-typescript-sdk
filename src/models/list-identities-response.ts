import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityDescriptionSchema, type IdentityDescription } from "./identity-description.js";

export type ListIdentitiesResponse = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId?: string;
  /** An object containing a set of identities and associated mappings. */
  identities?: IdentityDescription[];
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentitiesResponseSchema: Schema<ListIdentitiesResponse> = s.object<ListIdentitiesResponse>(
  {
    identityPoolId: s.optional(s.string()),
    identities: s.optional(s.array(s.lazy(() => identityDescriptionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      identityPoolId: "IdentityPoolId",
      identities: "Identities",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
