import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedLoginBrandingTypeSchema,
  type ManagedLoginBrandingType,
} from "./managed-login-branding-type.js";

export type CreateManagedLoginBrandingResponse = {
  managedLoginBranding?: ManagedLoginBrandingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedLoginBrandingResponseSchema: Schema<CreateManagedLoginBrandingResponse> =
  s.object<CreateManagedLoginBrandingResponse>(
    {
      managedLoginBranding: s.optional(s.lazy(() => managedLoginBrandingTypeSchema)),
      _keysMap: {
        managedLoginBranding: "ManagedLoginBranding",
      },
    },
    { additionalProperties: s.json() },
  );
