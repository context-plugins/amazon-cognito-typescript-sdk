<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserPoolReplica — operations

Accessor: `client.userPoolReplica` · Source: `src/resources/user-pool-replica.ts` · 4 operations · Request and error types: namespace `UserPoolReplica`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUserPoolReplica

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUserPoolReplica(request: UserPoolReplica.CreateUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolReplica.CreateUserPoolReplicaError>`
- **Wire**: `POST /#CreateUserPoolReplica`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolReplica.CreateUserPoolReplicaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolReplica.CreateUserPoolReplicaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi` | `xAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApiSchema` | `src/models/xamz-target-amazon-cognito-identity-provider-user-pool-replica-api.ts` |

### deleteUserPoolReplica

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserPoolReplica(request: UserPoolReplica.DeleteUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolReplica.DeleteUserPoolReplicaError>`
- **Wire**: `POST /#DeleteUserPoolReplica`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolReplica.DeleteUserPoolReplicaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolReplica.DeleteUserPoolReplicaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserPoolReplica` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserPoolReplica` | `xAmzTargetDeleteUserPoolReplicaSchema` | `src/models/xamz-target-delete-user-pool-replica.ts` |

### listUserPoolReplicas

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserPoolReplicas(request: UserPoolReplica.ListUserPoolReplicasRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolReplica.ListUserPoolReplicasError>`
- **Wire**: `POST /#ListUserPoolReplicas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolReplica.ListUserPoolReplicasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolReplica.ListUserPoolReplicasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserPoolReplicas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserPoolReplicas` | `xAmzTargetListUserPoolReplicasSchema` | `src/models/xamz-target-list-user-pool-replicas.ts` |

### updateUserPoolReplica

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUserPoolReplica(request: UserPoolReplica.UpdateUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolReplica.UpdateUserPoolReplicaError>`
- **Wire**: `POST /#UpdateUserPoolReplica`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolReplica.UpdateUserPoolReplicaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolReplica.UpdateUserPoolReplicaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUserPoolReplica` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUserPoolReplica` | `xAmzTargetUpdateUserPoolReplicaSchema` | `src/models/xamz-target-update-user-pool-replica.ts` |

