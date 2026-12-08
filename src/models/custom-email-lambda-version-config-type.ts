import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomEmailLambdaVersionConfigType = {
  /**
   * The user pool trigger version of the request that Amazon Cognito sends to your Lambda function.
   * Higher-numbered versions add fields that support new features. You must use a LambdaVersion of
   * V1_0 with a custom sender function.
   *
   * @default "V1_0"
   */
  lambdaVersion?: "V1_0";
  /**
   * The Amazon Resource Name (ARN) of the function that you want to assign to your Lambda trigger.
   */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customEmailLambdaVersionConfigTypeSchema: Schema<CustomEmailLambdaVersionConfigType> =
  s.object<CustomEmailLambdaVersionConfigType>(
    {
      lambdaVersion: s.defaulted(s.literal("V1_0"), "V1_0"),
      lambdaArn: s.string(),
      _keysMap: {
        lambdaVersion: "LambdaVersion",
        lambdaArn: "LambdaArn",
      },
    },
    { additionalProperties: s.json() },
  );
