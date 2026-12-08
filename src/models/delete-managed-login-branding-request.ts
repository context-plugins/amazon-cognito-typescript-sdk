import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteManagedLoginBrandingRequest = {
  /** The ID of the managed login branding style that you want to delete. */
  managedLoginBrandingId: string;
  /**
   * The ID of the user pool that contains the managed login branding style that you want to delete.
   */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteManagedLoginBrandingRequestSchema: Schema<DeleteManagedLoginBrandingRequest> =
  s.object<DeleteManagedLoginBrandingRequest>(
    {
      managedLoginBrandingId: s.string(),
      userPoolId: s.string(),
      _keysMap: {
        managedLoginBrandingId: "ManagedLoginBrandingId",
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
