import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeType = {
  /**
   * The name of the attribute, for example email or custom:department. In some older user pools,
   * the regex pattern for acceptable values of this parameter is [\p{L}\p{M}\p{S}\p{N}\p{P}]+.
   * Older pools will eventually be updated to use the new pattern. Affected user pools are those
   * created before May 2024 in US East (N. Virginia), US East (Ohio), US West (N. California), US
   * West (Oregon), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific
   * (Singapore), Asia Pacific (Sydney), Canada (Central), Europe (Frankfurt), Europe (Ireland),
   * Europe (London), Europe (Paris), Europe (S
   */
  name: string;
  /** The value of the attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeTypeSchema: Schema<AttributeType> = s.object<AttributeType>(
  {
    name: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
