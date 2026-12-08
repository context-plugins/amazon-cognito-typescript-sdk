import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaVersionSchema, type LambdaVersion } from "./lambda-version.js";

export type PreTokenGenerationVersionConfigType = {
  /**
   * The user pool trigger version of the request that Amazon Cognito sends to your Lambda function.
   * Higher-numbered versions add fields that support new features.
   */
  lambdaVersion: LambdaVersion;
  /**
   * The Amazon Resource Name (ARN) of the function that you want to assign to your Lambda trigger.
   * This parameter and the PreTokenGeneration property of LambdaConfig have the same value. For new
   * instances of pre token generation triggers, set LambdaArn.
   */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preTokenGenerationVersionConfigTypeSchema: Schema<PreTokenGenerationVersionConfigType> =
  s.object<PreTokenGenerationVersionConfigType>(
    {
      lambdaVersion: lambdaVersionSchema,
      lambdaArn: s.string(),
      _keysMap: {
        lambdaVersion: "LambdaVersion",
        lambdaArn: "LambdaArn",
      },
    },
    { additionalProperties: s.json() },
  );
