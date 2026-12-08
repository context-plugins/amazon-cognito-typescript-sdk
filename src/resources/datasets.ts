import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  cognitoSyncInternalErrorExceptionSchema,
  type CognitoSyncInternalErrorException,
} from "../models/cognito-sync-internal-error-exception.js";
import {
  cognitoSyncInvalidParameterExceptionSchema,
  type CognitoSyncInvalidParameterException,
} from "../models/cognito-sync-invalid-parameter-exception.js";
import {
  cognitoSyncNotAuthorizedExceptionSchema,
  type CognitoSyncNotAuthorizedException,
} from "../models/cognito-sync-not-authorized-exception.js";
import {
  cognitoSyncResourceConflictExceptionSchema,
  type CognitoSyncResourceConflictException,
} from "../models/cognito-sync-resource-conflict-exception.js";
import {
  cognitoSyncResourceNotFoundExceptionSchema,
  type CognitoSyncResourceNotFoundException,
} from "../models/cognito-sync-resource-not-found-exception.js";
import {
  cognitoSyncTooManyRequestsExceptionSchema,
  type CognitoSyncTooManyRequestsException,
} from "../models/cognito-sync-too-many-requests-exception.js";
import {
  deleteDatasetResponseSchema,
  type DeleteDatasetResponse,
} from "../models/delete-dataset-response.js";
import {
  describeDatasetResponseSchema,
  type DescribeDatasetResponse,
} from "../models/describe-dataset-response.js";
import {
  identitypoolsIdentitiesDatasetsDatasetNameRequestSchema,
  type IdentitypoolsIdentitiesDatasetsDatasetNameRequest,
} from "../models/identitypools-identities-datasets-dataset-name-request.js";
import {
  invalidLambdaFunctionOutputExceptionSchema,
  type InvalidLambdaFunctionOutputException,
} from "../models/invalid-lambda-function-output-exception.js";
import {
  lambdaThrottledExceptionSchema,
  type LambdaThrottledException,
} from "../models/lambda-throttled-exception.js";
import { listDatasetsResponseSchema, type ListDatasetsResponse } from "../models/list-datasets-response.js";
import {
  updateRecordsResponseSchema,
  type UpdateRecordsResponse,
} from "../models/update-records-response.js";
import type { Servers } from "../servers.js";

export class Datasets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Dataset
   *
   * @remarks
   * Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be
   * undone. Datasets that this dataset was merged with will no longer report the merge. Any
   * subsequent operation on this dataset will result in a ResourceNotFoundException. This API can
   * be called with temporary user credentials provided by Cognito Identity or with developer
   * credentials.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DeleteDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataset(
    request: Datasets.DeleteDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDatasetResponseSchema },
        errorFactory: Datasets.DeleteDatasetError,
      },
      options,
    );
  }

  /**
   * Describe Dataset
   *
   * @remarks
   * Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each
   * identity has access only to its own data. Thus, the credentials used to make this API call need
   * to have access to the identity data. This API can be called with temporary user credentials
   * provided by Cognito Identity or with developer credentials. You should use Cognito Identity
   * credentials to make this API call.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DescribeDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataset(
    request: Datasets.DescribeDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDatasetResponseSchema },
        errorFactory: Datasets.DescribeDatasetError,
      },
      options,
    );
  }

  /**
   * List Datasets
   *
   * @remarks
   * Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its
   * own data. Thus, the credentials used to make this API call need to have access to the identity
   * data. ListDatasets can be called with temporary user credentials provided by Cognito Identity
   * or with developer credentials. You should use the Cognito Identity credentials to make this API
   * call. ListDatasets The following examples have been edited for readability. POST / HTTP/1.1
   * CONTENT-TYPE: application/json X-AMZN-REQUESTID: 15225768-209f-4078-aaed-7494ace9f2db
   * X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListDatasets HOST:
   * cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T215640Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#ListDatasets", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID", "MaxResults": "3" } } 1.1 200 OK
   * x-amzn-requestid: 15225768-209f-4078-aaed-7494ace9f2db, 15225768-209f-4078-aaed-7494ace9f2db
   * content-type: app
   *
   * @returns Success
   *
   * @throws {@link Datasets.ListDatasetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatasets(
    request: Datasets.ListDatasetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetsResponseSchema },
        errorFactory: Datasets.ListDatasetsError,
      },
      options,
    );
  }

  /**
   * Update Records
   *
   * @remarks
   * Posts updates to records and adds and deletes records for a dataset and user. The sync count in
   * the record patch is your last known sync count for that record. The server will reject an
   * UpdateRecords request with a ResourceConflictException if you try to patch a record with a new
   * value but a stale sync count.For example, if the sync count on the server is 5 for a key called
   * highScore and you try and submit a new highScore with sync count of 4, the request will be
   * rejected. To obtain the current sync count for a record, call ListRecords. On a successful
   * update of the record, the response returns the new sync count for that record. You should
   * present that sync count the next time you try to update that same record. When the record does
   * not exist, specify the sync count as 0. This API can be called with temporary user credentials
   * provided by Cognito Identity or with developer credentials.
   *
   * @returns Success
   *
   * @throws {@link Datasets.UpdateRecordsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRecords(
    request: Datasets.UpdateRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRecordsResponse, Datasets.UpdateRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "x-amz-Client-Context", value: request.xAmzClientContext, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitypoolsIdentitiesDatasetsDatasetNameRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRecordsResponseSchema },
        errorFactory: Datasets.UpdateRecordsError,
      },
      options,
    );
  }
}

export namespace Datasets {
  export type DeleteDatasetRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
    /**
     * A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-'
     * (dash), and '.' (dot).
     */
    datasetName: string;
  };

  export class DeleteDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceConflictException", CognitoSyncResourceConflictException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 409,
        kind: "cognitoSyncResourceConflictException",
        decode: { kind: "json", schema: cognitoSyncResourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DescribeDatasetRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
    /**
     * A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-'
     * (dash), and '.' (dot).
     */
    datasetName: string;
  };

  export class DescribeDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListDatasetsRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
    /** A pagination token for obtaining the next page of results. */
    nextToken?: string;
    /** The maximum number of results to be returned. */
    maxResults?: number;
  };

  export class ListDatasetsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateRecordsRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
    /**
     * A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-'
     * (dash), and '.' (dot).
     */
    datasetName: string;
    /**
     * Intended to supply a device ID that will populate the lastModifiedBy field referenced in
     * other methods. The ClientContext field is not yet implemented.
     */
    xAmzClientContext?: string;
    body?: IdentitypoolsIdentitiesDatasetsDatasetNameRequest;
  };

  export class UpdateRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"invalidLambdaFunctionOutputException", InvalidLambdaFunctionOutputException>
      | Declared<"lambdaThrottledException", LambdaThrottledException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceConflictException", CognitoSyncResourceConflictException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRecordsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidLambdaFunctionOutputException",
        decode: { kind: "json", schema: invalidLambdaFunctionOutputExceptionSchema },
      },
      {
        on: 429,
        kind: "lambdaThrottledException",
        decode: { kind: "json", schema: lambdaThrottledExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 409,
        kind: "cognitoSyncResourceConflictException",
        decode: { kind: "json", schema: cognitoSyncResourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
    ];
  }
}
