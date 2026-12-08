import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webAuthnCredentialDescriptionSchema,
  type WebAuthnCredentialDescription,
} from "./web-authn-credential-description.js";

export type ListWebAuthnCredentialsResponse = {
  /** A list of registered passkeys for a user. */
  credentials: WebAuthnCredentialDescription[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWebAuthnCredentialsResponseSchema: Schema<ListWebAuthnCredentialsResponse> =
  s.object<ListWebAuthnCredentialsResponse>(
    {
      credentials: s.array(s.lazy(() => webAuthnCredentialDescriptionSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        credentials: "Credentials",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
