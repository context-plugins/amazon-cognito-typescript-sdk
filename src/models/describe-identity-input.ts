import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIdentityInput = {
  /** A unique identifier in the format REGION:GUID. */
  identityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityInputSchema: Schema<DescribeIdentityInput> = s.object<DescribeIdentityInput>(
  {
    identityId: s.string(),
    _keysMap: {
      identityId: "IdentityId",
    },
  },
  { additionalProperties: s.json() },
);
