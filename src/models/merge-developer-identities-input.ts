import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeDeveloperIdentitiesInput = {
  /** User identifier for the source user. The value should be a DeveloperUserIdentifier. */
  sourceUserIdentifier: string;
  /** User identifier for the destination user. The value should be a DeveloperUserIdentifier. */
  destinationUserIdentifier: string;
  /**
   * The "domain" by which Cognito will refer to your users. This is a (pseudo) domain name that you
   * provide while creating an identity pool. This name acts as a placeholder that allows your
   * backend and the Cognito service to communicate about the developer provider. For the
   * DeveloperProviderName, you can use letters as well as period (.), underscore (_), and dash (-).
   */
  developerProviderName: string;
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeDeveloperIdentitiesInputSchema: Schema<MergeDeveloperIdentitiesInput> =
  s.object<MergeDeveloperIdentitiesInput>(
    {
      sourceUserIdentifier: s.string(),
      destinationUserIdentifier: s.string(),
      developerProviderName: s.string(),
      identityPoolId: s.string(),
      _keysMap: {
        sourceUserIdentifier: "SourceUserIdentifier",
        destinationUserIdentifier: "DestinationUserIdentifier",
        developerProviderName: "DeveloperProviderName",
        identityPoolId: "IdentityPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
