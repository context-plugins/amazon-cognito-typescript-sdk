import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApiSchema,
  type XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi,
} from "../models/xamz-target-amazon-cognito-identity-provider-user-pool-client-secret-api.js";
import {
  xAmzTargetDeleteUserPoolClientSecretSchema,
  type XAmzTargetDeleteUserPoolClientSecret,
} from "../models/xamz-target-delete-user-pool-client-secret.js";
import {
  xAmzTargetListUserPoolClientSecretsSchema,
  type XAmzTargetListUserPoolClientSecrets,
} from "../models/xamz-target-list-user-pool-client-secrets.js";
import type { Servers } from "../servers.js";

export class UserPoolClientSecret {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add User Pool Client Secret
   *
   * @remarks
   * Creates a new client secret for an existing confidential user pool app client. Supports up to 2
   * active secrets per app client for zero-downtime credential rotation workflows.
   *
   * @returns Success
   *
   * @throws {@link UserPoolClientSecret.AddUserPoolClientSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addUserPoolClientSecret(
    request: UserPoolClientSecret.AddUserPoolClientSecretRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolClientSecret.AddUserPoolClientSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AddUserPoolClientSecret"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolClientSecret.AddUserPoolClientSecretError,
      },
      options,
    );
  }

  /**
   * Delete User Pool Client Secret
   *
   * @remarks
   * Deletes a specific client secret from a user pool app client. You cannot delete the last
   * remaining secret for an app client.
   *
   * @returns Success
   *
   * @throws {@link UserPoolClientSecret.DeleteUserPoolClientSecretError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPoolClientSecret(
    request: UserPoolClientSecret.DeleteUserPoolClientSecretRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolClientSecret.DeleteUserPoolClientSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserPoolClientSecret"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteUserPoolClientSecretSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolClientSecret.DeleteUserPoolClientSecretError,
      },
      options,
    );
  }

  /**
   * List User Pool Client Secrets
   *
   * @remarks
   * Lists all client secrets associated with a user pool app client. Returns metadata about the
   * secrets. The response does not include pagination tokens as there are only 2 secrets at any
   * given time and we return both with every ListUserPoolClientSecrets call. For security reasons,
   * the response never reveals the actual secret value in ClientSecretValue.
   *
   * @returns Success
   *
   * @throws {@link UserPoolClientSecret.ListUserPoolClientSecretsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserPoolClientSecrets(
    request: UserPoolClientSecret.ListUserPoolClientSecretsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolClientSecret.ListUserPoolClientSecretsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserPoolClientSecrets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListUserPoolClientSecretsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolClientSecret.ListUserPoolClientSecretsError,
      },
      options,
    );
  }
}

export namespace UserPoolClientSecret {
  export type AddUserPoolClientSecretRequestParams = {
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi;
  };

  export class AddUserPoolClientSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddUserPoolClientSecretError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPoolClientSecretRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserPoolClientSecret;
  };

  export class DeleteUserPoolClientSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPoolClientSecretError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUserPoolClientSecretsRequestParams = {
    xAmzTarget: XAmzTargetListUserPoolClientSecrets;
  };

  export class ListUserPoolClientSecretsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserPoolClientSecretsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
