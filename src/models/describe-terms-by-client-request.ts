import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTermsByClientRequest = {
  /** The ID of the app client that the terms documents are associated with. */
  clientId: string;
  /** The ID of the user pool that contains the terms documents that you want to describe. */
  userPoolId: string;
  /** The name of the terms documents that you want to describe. */
  termsName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTermsByClientRequestSchema: Schema<DescribeTermsByClientRequest> =
  s.object<DescribeTermsByClientRequest>(
    {
      clientId: s.string(),
      userPoolId: s.string(),
      termsName: s.string(),
      _keysMap: {
        clientId: "ClientId",
        userPoolId: "UserPoolId",
        termsName: "TermsName",
      },
    },
    { additionalProperties: s.json() },
  );
