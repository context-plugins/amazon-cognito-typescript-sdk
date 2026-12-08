import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleMappingSchema, type RoleMapping } from "./role-mapping.js";

export type GetIdentityPoolRolesResponse = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId?: string;
  /**
   * The map of roles associated with this pool. Currently only authenticated and unauthenticated
   * roles are supported.
   */
  roles?: Record<string, string>;
  /**
   * How users for a specific identity provider are to mapped to roles. This is a
   * String-to-RoleMapping object map. The string identifies the identity provider, for example,
   * graph.facebook.com or cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id.
   */
  roleMappings?: Record<string, RoleMapping>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityPoolRolesResponseSchema: Schema<GetIdentityPoolRolesResponse> =
  s.object<GetIdentityPoolRolesResponse>(
    {
      identityPoolId: s.optional(s.string()),
      roles: s.optional(s.record(s.string(), s.string())),
      roleMappings: s.optional(
        s.record(
          s.string(),
          s.lazy(() => roleMappingSchema),
        ),
      ),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        roles: "Roles",
        roleMappings: "RoleMappings",
      },
    },
    { additionalProperties: s.json() },
  );
