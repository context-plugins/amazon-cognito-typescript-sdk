import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTermsRequest = {
  /** The ID of the terms documents that you want to delete. */
  termsId: string;
  /** The ID of the user pool that contains the terms documents that you want to delete. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTermsRequestSchema: Schema<DeleteTermsRequest> = s.object<DeleteTermsRequest>(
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
