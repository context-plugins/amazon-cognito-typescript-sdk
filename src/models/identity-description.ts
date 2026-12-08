import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityDescription = {
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /** The provider names. */
  logins?: string[];
  /** Date on which the identity was created. */
  creationDate?: Date;
  /** Date on which the identity was last modified. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityDescriptionSchema: Schema<IdentityDescription> = s.object<IdentityDescription>(
  {
    identityId: s.optional(s.string()),
    logins: s.optional(s.array(s.string())),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      identityId: "IdentityId",
      logins: "Logins",
      creationDate: "CreationDate",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
