import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AmazonCognitoIdentityProvider } from "./resources/amazon-cognito-identity-provider.js";
import { AmazonCognitoIdentity } from "./resources/amazon-cognito-identity.js";
import { Datasets } from "./resources/datasets.js";
import { ManagedLoginBranding } from "./resources/managed-login-branding.js";
import { Operations } from "./resources/operations.js";
import { Term } from "./resources/term.js";
import { UserPoolClientSecret } from "./resources/user-pool-client-secret.js";
import { UserPoolReplica } from "./resources/user-pool-replica.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Cognito Identity Provider. 23
 * operation(s).
 */
export class AmazonCognitoClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #amazonCognitoIdentity?: AmazonCognitoIdentity;
  #amazonCognitoIdentityProvider?: AmazonCognitoIdentityProvider;
  #datasets?: Datasets;
  #managedLoginBranding?: ManagedLoginBranding;
  #operations?: Operations;
  #term?: Term;
  #userPoolClientSecret?: UserPoolClientSecret;
  #userPoolReplica?: UserPoolReplica;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_COGNITO_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCognitoClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get amazonCognitoIdentity(): AmazonCognitoIdentity {
    return (this.#amazonCognitoIdentity ??= new AmazonCognitoIdentity(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get amazonCognitoIdentityProvider(): AmazonCognitoIdentityProvider {
    return (this.#amazonCognitoIdentityProvider ??= new AmazonCognitoIdentityProvider(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get datasets(): Datasets {
    return (this.#datasets ??= new Datasets(this.#rawClient, this.#servers, this.#auth));
  }

  get managedLoginBranding(): ManagedLoginBranding {
    return (this.#managedLoginBranding ??= new ManagedLoginBranding(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get term(): Term {
    return (this.#term ??= new Term(this.#rawClient, this.#servers, this.#auth));
  }

  get userPoolClientSecret(): UserPoolClientSecret {
    return (this.#userPoolClientSecret ??= new UserPoolClientSecret(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get userPoolReplica(): UserPoolReplica {
    return (this.#userPoolReplica ??= new UserPoolReplica(this.#rawClient, this.#servers, this.#auth));
  }
}
