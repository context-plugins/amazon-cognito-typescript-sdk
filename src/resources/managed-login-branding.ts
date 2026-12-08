import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApiSchema,
  type XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi,
} from "../models/xamz-target-amazon-cognito-identity-provider-managed-login-branding-api.js";
import {
  xAmzTargetDeleteManagedLoginBrandingSchema,
  type XAmzTargetDeleteManagedLoginBranding,
} from "../models/xamz-target-delete-managed-login-branding.js";
import {
  xAmzTargetDescribeManagedLoginBrandingByClientSchema,
  type XAmzTargetDescribeManagedLoginBrandingByClient,
} from "../models/xamz-target-describe-managed-login-branding-by-client.js";
import {
  xAmzTargetDescribeManagedLoginBrandingSchema,
  type XAmzTargetDescribeManagedLoginBranding,
} from "../models/xamz-target-describe-managed-login-branding.js";
import {
  xAmzTargetUpdateManagedLoginBrandingSchema,
  type XAmzTargetUpdateManagedLoginBranding,
} from "../models/xamz-target-update-managed-login-branding.js";
import type { Servers } from "../servers.js";

export class ManagedLoginBranding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Managed Login Branding
   *
   * @remarks
   * Creates a new set of branding settings for a user pool style and associates it with an app
   * client. This operation is the programmatic option for the creation of a new style in the
   * branding editor. Provides values for UI customization in a Settings JSON object and image files
   * in an Assets array. To send the JSON object Document type parameter in Settings, you might need
   * to update to the most recent version of your Amazon Web Services SDK. To create a new style
   * with default settings, set UseCognitoProvidedValues to true and don't provide values for any
   * other options. This operation has a 2-megabyte request-size limit and include the CSS settings
   * and image assets for your app client. Your branding settings might exceed 2MB in size. Amazon
   * Cognito doesn't require that you pass all parameters in one request and preserves existing
   * style settings that you don't specify. If your request is larger than 2MB, separate it into
   * multiple requests, each with a size smaller than the limit. Amazon Cognito evaluates Identity
   * and Access Management (IAM) policies in requests for this API operation. For this operation,
   * you must use IAM credentials to authorize requests, and you must grant yourself the
   *
   * @returns Success
   *
   * @throws {@link ManagedLoginBranding.CreateManagedLoginBrandingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createManagedLoginBranding(
    request: ManagedLoginBranding.CreateManagedLoginBrandingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ManagedLoginBranding.CreateManagedLoginBrandingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateManagedLoginBranding"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ManagedLoginBranding.CreateManagedLoginBrandingError,
      },
      options,
    );
  }

  /**
   * Delete Managed Login Branding
   *
   * @remarks
   * Deletes a managed login branding style. When you delete a style, you delete the branding
   * association for an app client. When an app client doesn't have a style assigned, your managed
   * login pages for that app client are nonfunctional until you create a new style or switch the
   * domain branding version. Amazon Cognito evaluates Identity and Access Management (IAM) policies
   * in requests for this API operation. For this operation, you must use IAM credentials to
   * authorize requests, and you must grant yourself the corresponding IAM permission in a policy.
   * Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and
   * user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link ManagedLoginBranding.DeleteManagedLoginBrandingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteManagedLoginBranding(
    request: ManagedLoginBranding.DeleteManagedLoginBrandingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ManagedLoginBranding.DeleteManagedLoginBrandingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteManagedLoginBranding"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteManagedLoginBrandingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ManagedLoginBranding.DeleteManagedLoginBrandingError,
      },
      options,
    );
  }

  /**
   * Describe Managed Login Branding
   *
   * @remarks
   * Given the ID of a managed login branding style, returns detailed information about the style.
   *
   * @returns Success
   *
   * @throws {@link ManagedLoginBranding.DescribeManagedLoginBrandingError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeManagedLoginBranding(
    request: ManagedLoginBranding.DescribeManagedLoginBrandingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ManagedLoginBranding.DescribeManagedLoginBrandingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeManagedLoginBranding"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeManagedLoginBrandingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ManagedLoginBranding.DescribeManagedLoginBrandingError,
      },
      options,
    );
  }

  /**
   * Describe Managed Login Branding By Client
   *
   * @remarks
   * Given the ID of a user pool app client, returns detailed information about the style assigned
   * to the app client.
   *
   * @returns Success
   *
   * @throws {@link ManagedLoginBranding.DescribeManagedLoginBrandingByClientError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeManagedLoginBrandingByClient(
    request: ManagedLoginBranding.DescribeManagedLoginBrandingByClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ManagedLoginBranding.DescribeManagedLoginBrandingByClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeManagedLoginBrandingByClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeManagedLoginBrandingByClientSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ManagedLoginBranding.DescribeManagedLoginBrandingByClientError,
      },
      options,
    );
  }

  /**
   * Update Managed Login Branding
   *
   * @remarks
   * Configures the branding settings for a user pool style. This operation is the programmatic
   * option for the configuration of a style in the branding editor. Provides values for UI
   * customization in a Settings JSON object and image files in an Assets array. This operation has
   * a 2-megabyte request-size limit and include the CSS settings and image assets for your app
   * client. Your branding settings might exceed 2MB in size. Amazon Cognito doesn't require that
   * you pass all parameters in one request and preserves existing style settings that you don't
   * specify. If your request is larger than 2MB, separate it into multiple requests, each with a
   * size smaller than the limit. Amazon Cognito evaluates Identity and Access Management (IAM)
   * policies in requests for this API operation. For this operation, you must use IAM credentials
   * to authorize requests, and you must grant yourself the corresponding IAM permission in a
   * policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools
   * API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link ManagedLoginBranding.UpdateManagedLoginBrandingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateManagedLoginBranding(
    request: ManagedLoginBranding.UpdateManagedLoginBrandingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ManagedLoginBranding.UpdateManagedLoginBrandingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateManagedLoginBranding"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateManagedLoginBrandingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ManagedLoginBranding.UpdateManagedLoginBrandingError,
      },
      options,
    );
  }
}

export namespace ManagedLoginBranding {
  export type CreateManagedLoginBrandingRequestParams = {
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi;
  };

  export class CreateManagedLoginBrandingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateManagedLoginBrandingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteManagedLoginBrandingRequestParams = {
    xAmzTarget: XAmzTargetDeleteManagedLoginBranding;
  };

  export class DeleteManagedLoginBrandingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteManagedLoginBrandingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeManagedLoginBrandingRequestParams = {
    xAmzTarget: XAmzTargetDescribeManagedLoginBranding;
  };

  export class DescribeManagedLoginBrandingError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeManagedLoginBrandingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeManagedLoginBrandingByClientRequestParams = {
    xAmzTarget: XAmzTargetDescribeManagedLoginBrandingByClient;
  };

  export class DescribeManagedLoginBrandingByClientError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeManagedLoginBrandingByClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateManagedLoginBrandingRequestParams = {
    xAmzTarget: XAmzTargetUpdateManagedLoginBranding;
  };

  export class UpdateManagedLoginBrandingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateManagedLoginBrandingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
