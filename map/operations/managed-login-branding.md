<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedLoginBranding — operations

Accessor: `client.managedLoginBranding` · Source: `src/resources/managed-login-branding.ts` · 5 operations · Request and error types: namespace `ManagedLoginBranding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createManagedLoginBranding

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createManagedLoginBranding(request: ManagedLoginBranding.CreateManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise<undefined, ManagedLoginBranding.CreateManagedLoginBrandingError>`
- **Wire**: `POST /#CreateManagedLoginBranding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `ManagedLoginBranding.CreateManagedLoginBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedLoginBranding.CreateManagedLoginBrandingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi` | `xAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApiSchema` | `src/models/xamz-target-amazon-cognito-identity-provider-managed-login-branding-api.ts` |

### deleteManagedLoginBranding

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteManagedLoginBranding(request: ManagedLoginBranding.DeleteManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise<undefined, ManagedLoginBranding.DeleteManagedLoginBrandingError>`
- **Wire**: `POST /#DeleteManagedLoginBranding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `ManagedLoginBranding.DeleteManagedLoginBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedLoginBranding.DeleteManagedLoginBrandingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteManagedLoginBranding` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteManagedLoginBranding` | `xAmzTargetDeleteManagedLoginBrandingSchema` | `src/models/xamz-target-delete-managed-login-branding.ts` |

### describeManagedLoginBranding

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeManagedLoginBranding(request: ManagedLoginBranding.DescribeManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise<undefined, ManagedLoginBranding.DescribeManagedLoginBrandingError>`
- **Wire**: `POST /#DescribeManagedLoginBranding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `ManagedLoginBranding.DescribeManagedLoginBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedLoginBranding.DescribeManagedLoginBrandingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeManagedLoginBranding` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeManagedLoginBranding` | `xAmzTargetDescribeManagedLoginBrandingSchema` | `src/models/xamz-target-describe-managed-login-branding.ts` |

### describeManagedLoginBrandingByClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeManagedLoginBrandingByClient(request: ManagedLoginBranding.DescribeManagedLoginBrandingByClientRequestParams, options?: RequestOptions): ApiPromise<undefined, ManagedLoginBranding.DescribeManagedLoginBrandingByClientError>`
- **Wire**: `POST /#DescribeManagedLoginBrandingByClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `ManagedLoginBranding.DescribeManagedLoginBrandingByClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedLoginBranding.DescribeManagedLoginBrandingByClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeManagedLoginBrandingByClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeManagedLoginBrandingByClient` | `xAmzTargetDescribeManagedLoginBrandingByClientSchema` | `src/models/xamz-target-describe-managed-login-branding-by-client.ts` |

### updateManagedLoginBranding

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateManagedLoginBranding(request: ManagedLoginBranding.UpdateManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise<undefined, ManagedLoginBranding.UpdateManagedLoginBrandingError>`
- **Wire**: `POST /#UpdateManagedLoginBranding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `ManagedLoginBranding.UpdateManagedLoginBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedLoginBranding.UpdateManagedLoginBrandingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateManagedLoginBranding` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateManagedLoginBranding` | `xAmzTargetUpdateManagedLoginBrandingSchema` | `src/models/xamz-target-update-managed-login-branding.ts` |

