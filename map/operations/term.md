<!-- Generated file — do not edit; regenerated with the SDK. -->

# Term — operations

Accessor: `client.term` · Source: `src/resources/term.ts` · 6 operations · Request and error types: namespace `Term`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTerms

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createTerms(request: Term.CreateTermsRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.CreateTermsError>`
- **Wire**: `POST /#CreateTerms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.CreateTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.CreateTermsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCognitoIdentityProviderTermApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCognitoIdentityProviderTermApi` | `xAmzTargetAmazonCognitoIdentityProviderTermApiSchema` | `src/models/xamz-target-amazon-cognito-identity-provider-term-api.ts` |

### deleteTerms

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteTerms(request: Term.DeleteTermsRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.DeleteTermsError>`
- **Wire**: `POST /#DeleteTerms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.DeleteTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.DeleteTermsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTerms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTerms` | `xAmzTargetDeleteTermsSchema` | `src/models/xamz-target-delete-terms.ts` |

### describeTerms

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeTerms(request: Term.DescribeTermsRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.DescribeTermsError>`
- **Wire**: `POST /#DescribeTerms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.DescribeTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.DescribeTermsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTerms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTerms` | `xAmzTargetDescribeTermsSchema` | `src/models/xamz-target-describe-terms.ts` |

### describeTermsByClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeTermsByClient(request: Term.DescribeTermsByClientRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.DescribeTermsByClientError>`
- **Wire**: `POST /#DescribeTermsByClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.DescribeTermsByClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.DescribeTermsByClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTermsByClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTermsByClient` | `xAmzTargetDescribeTermsByClientSchema` | `src/models/xamz-target-describe-terms-by-client.ts` |

### listTerms

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTerms(request: Term.ListTermsRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.ListTermsError>`
- **Wire**: `POST /#ListTerms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.ListTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.ListTermsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTerms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTerms` | `xAmzTargetListTermsSchema` | `src/models/xamz-target-list-terms.ts` |

### updateTerms

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateTerms(request: Term.UpdateTermsRequestParams, options?: RequestOptions): ApiPromise<undefined, Term.UpdateTermsError>`
- **Wire**: `POST /#UpdateTerms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Term.UpdateTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Term.UpdateTermsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTerms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTerms` | `xAmzTargetUpdateTermsSchema` | `src/models/xamz-target-update-terms.ts` |

