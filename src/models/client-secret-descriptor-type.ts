import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientSecretDescriptorType = {
  /** The unique identifier for the client secret. This identifier follows the format --. */
  clientSecretId?: string;
  /**
   * The actual secret value. This is only returned when creating a new secret and only if Amazon
   * Cognito generated the secret. For custom secrets that you provide, this field is not included
   * in the response.
   */
  clientSecretValue?: string;
  /** The date and time when the client secret was created. */
  clientSecretCreateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientSecretDescriptorTypeSchema: Schema<ClientSecretDescriptorType> =
  s.object<ClientSecretDescriptorType>(
    {
      clientSecretId: s.optional(s.string()),
      clientSecretValue: s.optional(s.string()),
      clientSecretCreateDate: s.optional(s.dateTime()),
      _keysMap: {
        clientSecretId: "ClientSecretId",
        clientSecretValue: "ClientSecretValue",
        clientSecretCreateDate: "ClientSecretCreateDate",
      },
    },
    { additionalProperties: s.json() },
  );
