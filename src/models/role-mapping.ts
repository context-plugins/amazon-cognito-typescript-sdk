import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ambiguousRoleResolutionSchema, type AmbiguousRoleResolution } from "./ambiguous-role-resolution.js";
import { rulesConfigurationTypeSchema, type RulesConfigurationType } from "./rules-configuration-type.js";
import { typeSchema, type Type } from "./type.js";

export type RoleMapping = {
  /**
   * The role mapping type. Token will use cognito:roles and cognito:preferred_role claims from the
   * Cognito identity provider token to map groups to roles. Rules will attempt to match claims from
   * the token to map to a role.
   */
  type: Type;
  /**
   * If you specify Token or Rules as the Type, AmbiguousRoleResolution is required. Specifies the
   * action to be taken if either no rules match the claim value for the Rules type, or there is no
   * cognito:preferred_role claim and there are multiple cognito:roles matches for the Token type.
   */
  ambiguousRoleResolution?: AmbiguousRoleResolution;
  rulesConfiguration?: RulesConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleMappingSchema: Schema<RoleMapping> = s.object<RoleMapping>(
  {
    type: typeSchema,
    ambiguousRoleResolution: s.optional(s.lazy(() => ambiguousRoleResolutionSchema)),
    rulesConfiguration: s.optional(s.lazy(() => rulesConfigurationTypeSchema)),
    _keysMap: {
      type: "Type",
      ambiguousRoleResolution: "AmbiguousRoleResolution",
      rulesConfiguration: "RulesConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
