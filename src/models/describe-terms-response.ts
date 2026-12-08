import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termsTypeSchema, type TermsType } from "./terms-type.js";

export type DescribeTermsResponse = {
  terms?: TermsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTermsResponseSchema: Schema<DescribeTermsResponse> = s.object<DescribeTermsResponse>(
  {
    terms: s.optional(s.lazy(() => termsTypeSchema)),
    _keysMap: {
      terms: "Terms",
    },
  },
  { additionalProperties: s.json() },
);
