import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApiSchema,
  type XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi,
} from "../models/xamz-target-amazon-cognito-identity-provider-user-pool-replica-api.js";
import {
  xAmzTargetDeleteUserPoolReplicaSchema,
  type XAmzTargetDeleteUserPoolReplica,
} from "../models/xamz-target-delete-user-pool-replica.js";
import {
  xAmzTargetListUserPoolReplicasSchema,
  type XAmzTargetListUserPoolReplicas,
} from "../models/xamz-target-list-user-pool-replicas.js";
import {
  xAmzTargetUpdateUserPoolReplicaSchema,
  type XAmzTargetUpdateUserPoolReplica,
} from "../models/xamz-target-update-user-pool-replica.js";
import type { Servers } from "../servers.js";

export class UserPoolReplica {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create User Pool Replica
   *
   * @remarks
   * Creates a replica of an existing user pool in a specified Amazon Web Services Region. The
   * replica enables multi-region replication for high availability and disaster recovery. To create
   * a replica, you must have permissions to create user pools in the target Region. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link UserPoolReplica.CreateUserPoolReplicaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserPoolReplica(
    request: UserPoolReplica.CreateUserPoolReplicaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolReplica.CreateUserPoolReplicaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateUserPoolReplica"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolReplica.CreateUserPoolReplicaError,
      },
      options,
    );
  }

  /**
   * Delete User Pool Replica
   *
   * @remarks
   * Deletes a secondary replica user pool. You can only delete replicas that are in the INACTIVE
   * status. This operation must be called from the primary Region. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link UserPoolReplica.DeleteUserPoolReplicaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPoolReplica(
    request: UserPoolReplica.DeleteUserPoolReplicaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolReplica.DeleteUserPoolReplicaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserPoolReplica"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserPoolReplicaSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolReplica.DeleteUserPoolReplicaError,
      },
      options,
    );
  }

  /**
   * List User Pool Replicas
   *
   * @remarks
   * Lists all replicas for a user pool, including both primary and secondary replicas. We recommend
   * using pagination to ensure that the operation returns quickly and successfully. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link UserPoolReplica.ListUserPoolReplicasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserPoolReplicas(
    request: UserPoolReplica.ListUserPoolReplicasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolReplica.ListUserPoolReplicasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserPoolReplicas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUserPoolReplicasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolReplica.ListUserPoolReplicasError,
      },
      options,
    );
  }

  /**
   * Update User Pool Replica
   *
   * @remarks
   * Updates replica-specific settings for a user pool replica. You can modify the status to
   * activate or deactivate the replica. This request can be made in both primary and secondary
   * regions of the user pool. Amazon Cognito evaluates Identity and Access Management (IAM)
   * policies in requests for this API operation. For this operation, you must use IAM credentials
   * to authorize requests, and you must grant yourself the corresponding IAM permission in a
   * policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools
   * API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link UserPoolReplica.UpdateUserPoolReplicaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserPoolReplica(
    request: UserPoolReplica.UpdateUserPoolReplicaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPoolReplica.UpdateUserPoolReplicaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateUserPoolReplica"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserPoolReplicaSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPoolReplica.UpdateUserPoolReplicaError,
      },
      options,
    );
  }
}

export namespace UserPoolReplica {
  export type CreateUserPoolReplicaRequestParams = {
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi;
  };

  export class CreateUserPoolReplicaError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserPoolReplicaError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPoolReplicaRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserPoolReplica;
  };

  export class DeleteUserPoolReplicaError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPoolReplicaError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUserPoolReplicasRequestParams = {
    xAmzTarget: XAmzTargetListUserPoolReplicas;
  };

  export class ListUserPoolReplicasError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserPoolReplicasError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserPoolReplicaRequestParams = {
    xAmzTarget: XAmzTargetUpdateUserPoolReplica;
  };

  export class UpdateUserPoolReplicaError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserPoolReplicaError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
