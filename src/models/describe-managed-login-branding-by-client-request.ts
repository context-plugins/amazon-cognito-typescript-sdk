import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeManagedLoginBrandingByClientRequest = {
  /**
   * The ID of the user pool that contains the app client where you want more information about the
   * managed login branding style.
   */
  userPoolId: string;
  /** The app client that's assigned to the branding style that you want more information about. */
  clientId: string;
  /**
   * When true, returns values for branding options that are unchanged from Amazon Cognito defaults.
   * When false or when you omit this parameter, returns only values that you customized in your
   * branding style.
   */
  returnMergedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeManagedLoginBrandingByClientRequestSchema: Schema<DescribeManagedLoginBrandingByClientRequest> =
  s.object<DescribeManagedLoginBrandingByClientRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      returnMergedResources: s.optional(s.boolean()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        returnMergedResources: "ReturnMergedResources",
      },
    },
    { additionalProperties: s.json() },
  );
