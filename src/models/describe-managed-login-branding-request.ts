import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeManagedLoginBrandingRequest = {
  /**
   * The ID of the user pool that contains the managed login branding style that you want to get
   * information about.
   */
  userPoolId: string;
  /** The ID of the managed login branding style that you want to get more information about. */
  managedLoginBrandingId: string;
  /**
   * When true, returns values for branding options that are unchanged from Amazon Cognito defaults.
   * When false or when you omit this parameter, returns only values that you customized in your
   * branding style.
   */
  returnMergedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeManagedLoginBrandingRequestSchema: Schema<DescribeManagedLoginBrandingRequest> =
  s.object<DescribeManagedLoginBrandingRequest>(
    {
      userPoolId: s.string(),
      managedLoginBrandingId: s.string(),
      returnMergedResources: s.optional(s.boolean()),
      _keysMap: {
        userPoolId: "UserPoolId",
        managedLoginBrandingId: "ManagedLoginBrandingId",
        returnMergedResources: "ReturnMergedResources",
      },
    },
    { additionalProperties: s.json() },
  );
