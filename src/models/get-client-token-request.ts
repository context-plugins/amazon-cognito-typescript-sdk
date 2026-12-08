import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetClientTokenRequest = {
  /**
   * The ID of the app client that requests the access token. The app client must have a client
   * secret and the ALLOW_CLIENT_TOKEN_AUTH authentication flow.
   */
  clientId: string;
  /** An active secret for the app client. */
  secret: string;
  /**
   * The custom scopes to authorize in the access token, in the format
   * resource-server-identifier/scope-name. Each scope must belong to a resource server in your user
   * pool. If you don't specify any scopes, Amazon Cognito authorizes the scopes that are configured
   * for the app client.
   */
  scopes?: string[];
  /**
   * A map of custom key-value pairs that you can provide as input for any custom workflows that
   * this action triggers. You create custom workflows by assigning Lambda functions to user pool
   * triggers. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which
   * the function receives as input. This payload contains a clientMetadata attribute that provides
   * the data that you assigned to the ClientMetadata parameter in your request. In your function
   * code, you can process the clientMetadata value to enhance your workflow for your specific
   * needs. To review the Lambda trigger types t
   */
  clientMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClientTokenRequestSchema: Schema<GetClientTokenRequest> = s.object<GetClientTokenRequest>(
  {
    clientId: s.string(),
    secret: s.string(),
    scopes: s.optional(s.array(s.string())),
    clientMetadata: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clientId: "ClientId",
      secret: "Secret",
      scopes: "Scopes",
      clientMetadata: "ClientMetadata",
    },
  },
  { additionalProperties: s.json() },
);
