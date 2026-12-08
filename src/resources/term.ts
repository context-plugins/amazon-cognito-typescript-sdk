import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCognitoIdentityProviderTermApiSchema,
  type XAmzTargetAmazonCognitoIdentityProviderTermApi,
} from "../models/xamz-target-amazon-cognito-identity-provider-term-api.js";
import {
  xAmzTargetDeleteTermsSchema,
  type XAmzTargetDeleteTerms,
} from "../models/xamz-target-delete-terms.js";
import {
  xAmzTargetDescribeTermsByClientSchema,
  type XAmzTargetDescribeTermsByClient,
} from "../models/xamz-target-describe-terms-by-client.js";
import {
  xAmzTargetDescribeTermsSchema,
  type XAmzTargetDescribeTerms,
} from "../models/xamz-target-describe-terms.js";
import { xAmzTargetListTermsSchema, type XAmzTargetListTerms } from "../models/xamz-target-list-terms.js";
import {
  xAmzTargetUpdateTermsSchema,
  type XAmzTargetUpdateTerms,
} from "../models/xamz-target-update-terms.js";
import type { Servers } from "../servers.js";

export class Term {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Terms
   *
   * @remarks
   * Creates terms documents for the requested app client. When Terms and conditions and Privacy
   * policy documents are configured, the app client displays links to them in the sign-up page of
   * managed login for the app client. You can provide URLs for terms documents in the languages
   * that are supported by managed login localization. Amazon Cognito directs users to the terms
   * documents for their current language, with fallback to default if no document exists for the
   * language. Each request accepts one type of terms document and a map of language-to-link for
   * that document type. You must provide both types of terms documents in at least one language
   * before Amazon Cognito displays your terms documents. Supply each type in separate requests. For
   * more information, see Terms documents. Amazon Cognito evaluates Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you must use IAM
   * credentials to authorize requests, and you must grant yourself the corresponding IAM permission
   * in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user
   * pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.CreateTermsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTerms(
    request: Term.CreateTermsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.CreateTermsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateTerms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCognitoIdentityProviderTermApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.CreateTermsError,
      },
      options,
    );
  }

  /**
   * Delete Terms
   *
   * @remarks
   * Deletes the terms documents with the requested ID from your app client. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.DeleteTermsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTerms(
    request: Term.DeleteTermsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.DeleteTermsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteTerms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTermsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.DeleteTermsError,
      },
      options,
    );
  }

  /**
   * Describe Terms
   *
   * @remarks
   * Returns details for the requested terms documents ID. For more information, see Terms
   * documents. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests
   * for this API operation. For this operation, you must use IAM credentials to authorize requests,
   * and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing
   * Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool
   * endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.DescribeTermsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTerms(
    request: Term.DescribeTermsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.DescribeTermsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeTerms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTermsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.DescribeTermsError,
      },
      options,
    );
  }

  /**
   * Describe Terms By Client
   *
   * @remarks
   * Returns details for the terms documents that are associated with an app client, identified by
   * the app client ID, user pool ID, and terms name. For more information, see Terms documents. To
   * call DescribeTermsByClient, you must have the cognito-idp:DescribeTermsByClient Identity and
   * Access Management (IAM) permission. An IAM policy that denies cognito-idp:DescribeTerms also
   * denies requests to DescribeTermsByClient. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.DescribeTermsByClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTermsByClient(
    request: Term.DescribeTermsByClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.DescribeTermsByClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeTermsByClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTermsByClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.DescribeTermsByClientError,
      },
      options,
    );
  }

  /**
   * List Terms
   *
   * @remarks
   * Returns details about all terms documents for the requested user pool. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.ListTermsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTerms(
    request: Term.ListTermsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.ListTermsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListTerms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTermsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.ListTermsError,
      },
      options,
    );
  }

  /**
   * Update Terms
   *
   * @remarks
   * Modifies existing terms documents for the requested app client. When Terms and conditions and
   * Privacy policy documents are configured, the app client displays links to them in the sign-up
   * page of managed login for the app client. You can provide URLs for terms documents in the
   * languages that are supported by managed login localization. Amazon Cognito directs users to the
   * terms documents for their current language, with fallback to default if no document exists for
   * the language. Each request accepts one type of terms document and a map of language-to-link for
   * that document type. You must provide both types of terms documents in at least one language
   * before Amazon Cognito displays your terms documents. Supply each type in separate requests. For
   * more information, see Terms documents. Amazon Cognito evaluates Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you must use IAM
   * credentials to authorize requests, and you must grant yourself the corresponding IAM permission
   * in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user
   * pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Term.UpdateTermsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTerms(
    request: Term.UpdateTermsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Term.UpdateTermsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateTerms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTermsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Term.UpdateTermsError,
      },
      options,
    );
  }
}

export namespace Term {
  export type CreateTermsRequestParams = {
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderTermApi;
  };

  export class CreateTermsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTermsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTermsRequestParams = {
    xAmzTarget: XAmzTargetDeleteTerms;
  };

  export class DeleteTermsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTermsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTermsRequestParams = {
    xAmzTarget: XAmzTargetDescribeTerms;
  };

  export class DescribeTermsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTermsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTermsByClientRequestParams = {
    xAmzTarget: XAmzTargetDescribeTermsByClient;
  };

  export class DescribeTermsByClientError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTermsByClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTermsRequestParams = {
    xAmzTarget: XAmzTargetListTerms;
  };

  export class ListTermsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTermsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTermsRequestParams = {
    xAmzTarget: XAmzTargetUpdateTerms;
  };

  export class UpdateTermsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTermsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
