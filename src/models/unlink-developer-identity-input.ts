import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnlinkDeveloperIdentityInput = {
  /** A unique identifier in the format REGION:GUID. */
  identityId: string;
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** The "domain" by which Cognito will refer to your users. */
  developerProviderName: string;
  /** A unique ID used by your backend authentication process to identify a user. */
  developerUserIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unlinkDeveloperIdentityInputSchema: Schema<UnlinkDeveloperIdentityInput> =
  s.object<UnlinkDeveloperIdentityInput>(
    {
      identityId: s.string(),
      identityPoolId: s.string(),
      developerProviderName: s.string(),
      developerUserIdentifier: s.string(),
      _keysMap: {
        identityId: "IdentityId",
        identityPoolId: "IdentityPoolId",
        developerProviderName: "DeveloperProviderName",
        developerUserIdentifier: "DeveloperUserIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
