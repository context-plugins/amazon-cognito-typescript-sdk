import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIdentityPoolsInput = {
  /** The maximum number of identities to return. */
  maxResults: number;
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityPoolsInputSchema: Schema<ListIdentityPoolsInput> = s.object<ListIdentityPoolsInput>(
  {
    maxResults: s.int(),
    nextToken: s.optional(s.string()),
    _keysMap: {
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
