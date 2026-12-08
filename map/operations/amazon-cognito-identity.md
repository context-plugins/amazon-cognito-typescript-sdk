<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonCognitoIdentity — operations

Accessor: `client.amazonCognitoIdentity` · Source: `src/resources/amazon-cognito-identity.ts` · 23 operations · Request and error types: namespace `AmazonCognitoIdentity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdentityPool

- **Signature**: `createIdentityPool(request: AmazonCognitoIdentity.CreateIdentityPoolRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.CreateIdentityPoolError>`
- **Wire**: `POST /#CreateIdentityPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.CreateIdentityPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.CreateIdentityPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateIdentityPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateIdentityPool` | `xAmzTargetCreateIdentityPoolSchema` | `src/models/xamz-target-create-identity-pool.ts` |

### deleteIdentities

- **Signature**: `deleteIdentities(request: AmazonCognitoIdentity.DeleteIdentitiesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.DeleteIdentitiesError>`
- **Wire**: `POST /#DeleteIdentities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.DeleteIdentitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.DeleteIdentitiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIdentities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIdentities` | `xAmzTargetDeleteIdentitiesSchema` | `src/models/xamz-target-delete-identities.ts` |

### deleteIdentityPool

- **Signature**: `deleteIdentityPool(request: AmazonCognitoIdentity.DeleteIdentityPoolRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.DeleteIdentityPoolError>`
- **Wire**: `POST /#DeleteIdentityPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.DeleteIdentityPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.DeleteIdentityPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIdentityPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIdentityPool` | `xAmzTargetDeleteIdentityPoolSchema` | `src/models/xamz-target-delete-identity-pool.ts` |

### describeIdentity

- **Signature**: `describeIdentity(request: AmazonCognitoIdentity.DescribeIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.DescribeIdentityError>`
- **Wire**: `POST /#DescribeIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.DescribeIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.DescribeIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeIdentity` | `xAmzTargetDescribeIdentitySchema` | `src/models/xamz-target-describe-identity.ts` |

### describeIdentityPool

- **Signature**: `describeIdentityPool(request: AmazonCognitoIdentity.DescribeIdentityPoolRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.DescribeIdentityPoolError>`
- **Wire**: `POST /#DescribeIdentityPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.DescribeIdentityPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.DescribeIdentityPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeIdentityPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeIdentityPool` | `xAmzTargetDescribeIdentityPoolSchema` | `src/models/xamz-target-describe-identity-pool.ts` |

### getCredentialsForIdentity

- **Signature**: `getCredentialsForIdentity(request: AmazonCognitoIdentity.GetCredentialsForIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetCredentialsForIdentityError>`
- **Wire**: `POST /#GetCredentialsForIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetCredentialsForIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetCredentialsForIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCredentialsForIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCredentialsForIdentity` | `xAmzTargetGetCredentialsForIdentitySchema` | `src/models/xamz-target-get-credentials-for-identity.ts` |

### getId

- **Signature**: `getId(request: AmazonCognitoIdentity.GetIdRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetIdError>`
- **Wire**: `POST /#GetId`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetIdRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetId` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetId` | `xAmzTargetGetIdSchema` | `src/models/xamz-target-get-id.ts` |

### getIdentityPoolRoles

- **Signature**: `getIdentityPoolRoles(request: AmazonCognitoIdentity.GetIdentityPoolRolesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetIdentityPoolRolesError>`
- **Wire**: `POST /#GetIdentityPoolRoles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetIdentityPoolRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetIdentityPoolRolesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIdentityPoolRoles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIdentityPoolRoles` | `xAmzTargetGetIdentityPoolRolesSchema` | `src/models/xamz-target-get-identity-pool-roles.ts` |

### getOpenIdToken

- **Signature**: `getOpenIdToken(request: AmazonCognitoIdentity.GetOpenIdTokenRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetOpenIdTokenError>`
- **Wire**: `POST /#GetOpenIdToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetOpenIdTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetOpenIdTokenRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOpenIdToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOpenIdToken` | `xAmzTargetGetOpenIdTokenSchema` | `src/models/xamz-target-get-open-id-token.ts` |

### getOpenIdTokenForDeveloperIdentity

- **Signature**: `getOpenIdTokenForDeveloperIdentity(request: AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError>`
- **Wire**: `POST /#GetOpenIdTokenForDeveloperIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOpenIdTokenForDeveloperIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOpenIdTokenForDeveloperIdentity` | `xAmzTargetGetOpenIdTokenForDeveloperIdentitySchema` | `src/models/xamz-target-get-open-id-token-for-developer-identity.ts` |

### getPrincipalTagAttributeMap

- **Signature**: `getPrincipalTagAttributeMap(request: AmazonCognitoIdentity.GetPrincipalTagAttributeMapRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.GetPrincipalTagAttributeMapError>`
- **Wire**: `POST /#GetPrincipalTagAttributeMap`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.GetPrincipalTagAttributeMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.GetPrincipalTagAttributeMapRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPrincipalTagAttributeMap` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPrincipalTagAttributeMap` | `xAmzTargetGetPrincipalTagAttributeMapSchema` | `src/models/xamz-target-get-principal-tag-attribute-map.ts` |

### listIdentities

- **Signature**: `listIdentities(request: AmazonCognitoIdentity.ListIdentitiesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.ListIdentitiesError>`
- **Wire**: `POST /#ListIdentities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.ListIdentitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.ListIdentitiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIdentities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIdentities` | `xAmzTargetListIdentitiesSchema` | `src/models/xamz-target-list-identities.ts` |

### listIdentityPools

- **Signature**: `listIdentityPools(request: AmazonCognitoIdentity.ListIdentityPoolsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.ListIdentityPoolsError>`
- **Wire**: `POST /#ListIdentityPools`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.ListIdentityPoolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.ListIdentityPoolsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIdentityPools` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIdentityPools` | `xAmzTargetListIdentityPoolsSchema` | `src/models/xamz-target-list-identity-pools.ts` |

### listTagsForResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request: AmazonCognitoIdentity.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4CognitoIdp`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### lookupDeveloperIdentity

- **Signature**: `lookupDeveloperIdentity(request: AmazonCognitoIdentity.LookupDeveloperIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.LookupDeveloperIdentityError>`
- **Wire**: `POST /#LookupDeveloperIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.LookupDeveloperIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.LookupDeveloperIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### mergeDeveloperIdentities

- **Signature**: `mergeDeveloperIdentities(request: AmazonCognitoIdentity.MergeDeveloperIdentitiesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.MergeDeveloperIdentitiesError>`
- **Wire**: `POST /#MergeDeveloperIdentities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.MergeDeveloperIdentitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.MergeDeveloperIdentitiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergeDeveloperIdentities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergeDeveloperIdentities` | `xAmzTargetMergeDeveloperIdentitiesSchema` | `src/models/xamz-target-merge-developer-identities.ts` |

### setIdentityPoolRoles

- **Signature**: `setIdentityPoolRoles(request: AmazonCognitoIdentity.SetIdentityPoolRolesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.SetIdentityPoolRolesError>`
- **Wire**: `POST /#SetIdentityPoolRoles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.SetIdentityPoolRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.SetIdentityPoolRolesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetIdentityPoolRoles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetIdentityPoolRoles` | `xAmzTargetSetIdentityPoolRolesSchema` | `src/models/xamz-target-set-identity-pool-roles.ts` |

### setPrincipalTagAttributeMap

- **Signature**: `setPrincipalTagAttributeMap(request: AmazonCognitoIdentity.SetPrincipalTagAttributeMapRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.SetPrincipalTagAttributeMapError>`
- **Wire**: `POST /#SetPrincipalTagAttributeMap`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.SetPrincipalTagAttributeMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.SetPrincipalTagAttributeMapRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetPrincipalTagAttributeMap` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetPrincipalTagAttributeMap` | `xAmzTargetSetPrincipalTagAttributeMapSchema` | `src/models/xamz-target-set-principal-tag-attribute-map.ts` |

### tagResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: AmazonCognitoIdentity.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4CognitoIdp`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### unlinkDeveloperIdentity

- **Signature**: `unlinkDeveloperIdentity(request: AmazonCognitoIdentity.UnlinkDeveloperIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.UnlinkDeveloperIdentityError>`
- **Wire**: `POST /#UnlinkDeveloperIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.UnlinkDeveloperIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.UnlinkDeveloperIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnlinkDeveloperIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnlinkDeveloperIdentity` | `xAmzTargetUnlinkDeveloperIdentitySchema` | `src/models/xamz-target-unlink-developer-identity.ts` |

### unlinkIdentity

- **Signature**: `unlinkIdentity(request: AmazonCognitoIdentity.UnlinkIdentityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.UnlinkIdentityError>`
- **Wire**: `POST /#UnlinkIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.UnlinkIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.UnlinkIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnlinkIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnlinkIdentity` | `xAmzTargetUnlinkIdentitySchema` | `src/models/xamz-target-unlink-identity.ts` |

### untagResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: AmazonCognitoIdentity.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4CognitoIdp`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateIdentityPool

- **Signature**: `updateIdentityPool(request: AmazonCognitoIdentity.UpdateIdentityPoolRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentity.UpdateIdentityPoolError>`
- **Wire**: `POST /#UpdateIdentityPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentity.UpdateIdentityPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentity.UpdateIdentityPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateIdentityPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateIdentityPool` | `xAmzTargetUpdateIdentityPoolSchema` | `src/models/xamz-target-update-identity-pool.ts` |

