import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTermsRequest = {
  /** The ID of the terms documents that you want to describe. */
  termsId: string;
  /** The ID of the user pool that contains the terms documents that you want to describe. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTermsRequestSchema: Schema<DescribeTermsRequest> = s.object<DescribeTermsRequest>(
  {
    termsId: s.string(),
    userPoolId: s.string(),
    _keysMap: {
      termsId: "TermsId",
      userPoolId: "UserPoolId",
    },
  },
  { additionalProperties: s.json() },
);
