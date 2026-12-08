import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityPoolShortDescriptionSchema,
  type IdentityPoolShortDescription,
} from "./identity-pool-short-description.js";

export type ListIdentityPoolsResponse = {
  /** The identity pools returned by the ListIdentityPools action. */
  identityPools?: IdentityPoolShortDescription[];
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityPoolsResponseSchema: Schema<ListIdentityPoolsResponse> =
  s.object<ListIdentityPoolsResponse>(
    {
      identityPools: s.optional(s.array(s.lazy(() => identityPoolShortDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityPools: "IdentityPools",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
