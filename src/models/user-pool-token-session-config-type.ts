import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserPoolTokenSessionConfigType = {
  /**
   * The maximum number of active token sessions that a user can have across the user pool. The
   * minimum value is 1 and the maximum value is 100. The default is 20. When a user reaches this
   * limit, the next successful authentication automatically evicts that user's least recently used
   * token session before it creates the new session. Lowering this value doesn't evict existing
   * sessions on its own; the user is brought back within the limit on their next sign-in.
   */
  maxPerUser: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolTokenSessionConfigTypeSchema: Schema<UserPoolTokenSessionConfigType> =
  s.object<UserPoolTokenSessionConfigType>(
    {
      maxPerUser: s.int(),
      _keysMap: {
        maxPerUser: "MaxPerUser",
      },
    },
    { additionalProperties: s.json() },
  );
