import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customEmailLambdaVersionConfigTypeSchema,
  type CustomEmailLambdaVersionConfigType,
} from "./custom-email-lambda-version-config-type.js";
import {
  customSmsLambdaVersionConfigTypeSchema,
  type CustomSmsLambdaVersionConfigType,
} from "./custom-sms-lambda-version-config-type.js";
import {
  inboundFederationLambdaTypeSchema,
  type InboundFederationLambdaType,
} from "./inbound-federation-lambda-type.js";
import {
  preTokenGenerationVersionConfigTypeSchema,
  type PreTokenGenerationVersionConfigType,
} from "./pre-token-generation-version-config-type.js";

export type LambdaConfigType = {
  /**
   * The configuration of a pre sign-up Lambda trigger in a user pool. This trigger evaluates new
   * users and can bypass confirmation, link a federated user profile, or block sign-up requests.
   */
  preSignUp?: string;
  /**
   * A custom message Lambda trigger. This trigger is an opportunity to customize all SMS and email
   * messages from your user pool. When a custom message trigger is active, your user pool routes
   * all messages to a Lambda function that returns a runtime-customized message subject and body
   * for your user pool to deliver to a user.
   */
  customMessage?: string;
  /**
   * The configuration of a post confirmation Lambda trigger in a user pool. This trigger can take
   * custom actions after a user confirms their user account and their email address or phone
   * number.
   */
  postConfirmation?: string;
  /**
   * The configuration of a pre authentication trigger in a user pool. This trigger can evaluate and
   * modify user sign-in events.
   */
  preAuthentication?: string;
  /**
   * The configuration of a post authentication Lambda trigger in a user pool. This trigger can take
   * custom actions after a user signs in.
   */
  postAuthentication?: string;
  /**
   * The configuration of a define auth challenge Lambda trigger, one of three triggers in the
   * sequence of the custom authentication challenge triggers.
   */
  defineAuthChallenge?: string;
  /**
   * The configuration of a create auth challenge Lambda trigger, one of three triggers in the
   * sequence of the custom authentication challenge triggers.
   */
  createAuthChallenge?: string;
  /**
   * The configuration of a verify auth challenge Lambda trigger, one of three triggers in the
   * sequence of the custom authentication challenge triggers.
   */
  verifyAuthChallengeResponse?: string;
  /**
   * The legacy configuration of a pre token generation Lambda trigger in a user pool. Set this
   * parameter for legacy purposes. If you also set an ARN in PreTokenGenerationConfig, its value
   * must be identical to PreTokenGeneration. For new instances of pre token generation triggers,
   * set the LambdaArn of PreTokenGenerationConfig.
   */
  preTokenGeneration?: string;
  /**
   * The configuration of a migrate user Lambda trigger in a user pool. This trigger can create user
   * profiles when users sign in or attempt to reset their password with credentials that don't
   * exist yet.
   */
  userMigration?: string;
  preTokenGenerationConfig?: PreTokenGenerationVersionConfigType;
  customSmsSender?: CustomSmsLambdaVersionConfigType;
  customEmailSender?: CustomEmailLambdaVersionConfigType;
  /**
   * The ARN of an KMS key. Amazon Cognito uses the key to encrypt codes and temporary passwords
   * sent to custom sender Lambda triggers.
   */
  kmsKeyId?: string;
  inboundFederation?: InboundFederationLambdaType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaConfigTypeSchema: Schema<LambdaConfigType> = s.object<LambdaConfigType>(
  {
    preSignUp: s.optional(s.string()),
    customMessage: s.optional(s.string()),
    postConfirmation: s.optional(s.string()),
    preAuthentication: s.optional(s.string()),
    postAuthentication: s.optional(s.string()),
    defineAuthChallenge: s.optional(s.string()),
    createAuthChallenge: s.optional(s.string()),
    verifyAuthChallengeResponse: s.optional(s.string()),
    preTokenGeneration: s.optional(s.string()),
    userMigration: s.optional(s.string()),
    preTokenGenerationConfig: s.optional(s.lazy(() => preTokenGenerationVersionConfigTypeSchema)),
    customSmsSender: s.optional(s.lazy(() => customSmsLambdaVersionConfigTypeSchema)),
    customEmailSender: s.optional(s.lazy(() => customEmailLambdaVersionConfigTypeSchema)),
    kmsKeyId: s.optional(s.string()),
    inboundFederation: s.optional(s.lazy(() => inboundFederationLambdaTypeSchema)),
    _keysMap: {
      preSignUp: "PreSignUp",
      customMessage: "CustomMessage",
      postConfirmation: "PostConfirmation",
      preAuthentication: "PreAuthentication",
      postAuthentication: "PostAuthentication",
      defineAuthChallenge: "DefineAuthChallenge",
      createAuthChallenge: "CreateAuthChallenge",
      verifyAuthChallengeResponse: "VerifyAuthChallengeResponse",
      preTokenGeneration: "PreTokenGeneration",
      userMigration: "UserMigration",
      preTokenGenerationConfig: "PreTokenGenerationConfig",
      customSmsSender: "CustomSMSSender",
      customEmailSender: "CustomEmailSender",
      kmsKeyId: "KMSKeyID",
      inboundFederation: "InboundFederation",
    },
  },
  { additionalProperties: s.json() },
);
