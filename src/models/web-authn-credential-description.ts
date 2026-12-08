import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebAuthnCredentialDescription = {
  /** The unique identifier of the passkey credential. */
  credentialId: string;
  /** An automatically-generated friendly name for the passkey credential. */
  friendlyCredentialName: string;
  /** The relying-party ID of the provider for the passkey credential. */
  relyingPartyId: string;
  /**
   * The general category of the passkey authenticator. Can be a platform, or on-device
   * authenticator like a built-in fingerprint scanner, or a cross-platform device that's not
   * attached to the device like a Bluetooth security key.
   */
  authenticatorAttachment?: string;
  /**
   * Information about the transport methods of the passkey credential, for example USB or Bluetooth
   * Low Energy.
   */
  authenticatorTransports: string[];
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webAuthnCredentialDescriptionSchema: Schema<WebAuthnCredentialDescription> =
  s.object<WebAuthnCredentialDescription>(
    {
      credentialId: s.string(),
      friendlyCredentialName: s.string(),
      relyingPartyId: s.string(),
      authenticatorAttachment: s.optional(s.string()),
      authenticatorTransports: s.array(s.string()),
      createdAt: s.dateTime(),
      _keysMap: {
        credentialId: "CredentialId",
        friendlyCredentialName: "FriendlyCredentialName",
        relyingPartyId: "RelyingPartyId",
        authenticatorAttachment: "AuthenticatorAttachment",
        authenticatorTransports: "AuthenticatorTransports",
        createdAt: "CreatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
