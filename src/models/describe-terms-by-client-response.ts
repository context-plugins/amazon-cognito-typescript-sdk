import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termsTypeSchema, type TermsType } from "./terms-type.js";

export type DescribeTermsByClientResponse = {
  terms?: TermsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTermsByClientResponseSchema: Schema<DescribeTermsByClientResponse> =
  s.object<DescribeTermsByClientResponse>(
    {
      terms: s.optional(s.lazy(() => termsTypeSchema)),
      _keysMap: {
        terms: "Terms",
      },
    },
    { additionalProperties: s.json() },
  );
