import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedIdentityIdSchema, type UnprocessedIdentityId } from "./unprocessed-identity-id.js";

export type DeleteIdentitiesResponse = {
  /**
   * An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.
   */
  unprocessedIdentityIds?: UnprocessedIdentityId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIdentitiesResponseSchema: Schema<DeleteIdentitiesResponse> =
  s.object<DeleteIdentitiesResponse>(
    {
      unprocessedIdentityIds: s.optional(s.array(s.lazy(() => unprocessedIdentityIdSchema))),
      _keysMap: {
        unprocessedIdentityIds: "UnprocessedIdentityIds",
      },
    },
    { additionalProperties: s.json() },
  );
