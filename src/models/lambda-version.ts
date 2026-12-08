import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user pool trigger version of the request that Amazon Cognito sends to your Lambda function.
 * Higher-numbered versions add fields that support new features.
 */
export const LambdaVersion = {
  V10: "V1_0",
  V20: "V2_0",
  V30: "V3_0",
} as const;
export type LambdaVersion = (typeof LambdaVersion)[keyof typeof LambdaVersion] | (string & {});

export const lambdaVersionSchema: EnumSchema<LambdaVersion> = s.enumOf<LambdaVersion>(LambdaVersion);
