<!-- Generated file — do not edit; regenerated with the SDK. -->

# Datasets — operations

Accessor: `client.datasets` · Source: `src/resources/datasets.ts` · 4 operations · Request and error types: namespace `Datasets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDataset

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError>`
- **Wire**: `DELETE /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDatasetResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Datasets.DeleteDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceConflictException"` [409] `CognitoSyncResourceConflictException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DeleteDatasetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDatasetResponse` | `deleteDatasetResponseSchema` | `src/models/delete-dataset-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceConflictException` | `cognitoSyncResourceConflictExceptionSchema` | `src/models/cognito-sync-resource-conflict-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### describeDataset

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDatasetResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Datasets.DescribeDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DescribeDatasetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDatasetResponse` | `describeDatasetResponseSchema` | `src/models/describe-dataset-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### listDatasets

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDatasets(request: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetsResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Datasets.ListDatasetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.ListDatasetsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetsResponse` | `listDatasetsResponseSchema` | `src/models/list-datasets-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### updateRecords

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRecords(request: Datasets.UpdateRecordsRequest, options?: RequestOptions): ApiPromise<UpdateRecordsResponse, Datasets.UpdateRecordsError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRecordsResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Datasets.UpdateRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"invalidLambdaFunctionOutputException"` [400] `InvalidLambdaFunctionOutputException` · `"lambdaThrottledException"` [429] `LambdaThrottledException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceConflictException"` [409] `CognitoSyncResourceConflictException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.UpdateRecordsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |
| `xAmzClientContext` | `header` | `x-amz-Client-Context` | `string` | no |
| `body` | `body` | — | `IdentitypoolsIdentitiesDatasetsDatasetNameRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitypoolsIdentitiesDatasetsDatasetNameRequest` | `identitypoolsIdentitiesDatasetsDatasetNameRequestSchema` | `src/models/identitypools-identities-datasets-dataset-name-request.ts` |
| `UpdateRecordsResponse` | `updateRecordsResponseSchema` | `src/models/update-records-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `InvalidLambdaFunctionOutputException` | `invalidLambdaFunctionOutputExceptionSchema` | `src/models/invalid-lambda-function-output-exception.ts` |
| `LambdaThrottledException` | `lambdaThrottledExceptionSchema` | `src/models/lambda-throttled-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceConflictException` | `cognitoSyncResourceConflictExceptionSchema` | `src/models/cognito-sync-resource-conflict-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |

