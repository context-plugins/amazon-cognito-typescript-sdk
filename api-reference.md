# Reference

> Source: [AmazonCognitoClient](src/client.ts)

## AmazonCognitoIdentity

> Source: [AmazonCognitoIdentity](src/resources/amazon-cognito-identity.ts)

<details>
<summary><code>createIdentityPool(request: AmazonCognitoIdentity.CreateIdentityPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.CreateIdentityPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new identity pool. The identity pool is a store of user identity information that is specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as follows: Facebook: graph.facebook.com Google: accounts.google.com Sign in With Apple: appleid.apple.com Amazon: www.amazon.com Twitter: api.twitter.com Digits: www.digits.com If you don't provide a value for a parameter, Amazon Cognito sets it to its default value. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.createIdentityPool({
    xAmzTarget: XAmzTargetCreateIdentityPool.AwsCognitoIdentityServiceCreateIdentityPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.CreateIdentityPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .createIdentityPool({
    xAmzTarget: XAmzTargetCreateIdentityPool.AwsCognitoIdentityServiceCreateIdentityPool,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateIdentityPool](src/models/xamz-target-create-identity-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.createIdentityPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.CreateIdentityPoolError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.createIdentityPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.CreateIdentityPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdentities(request: AmazonCognitoIdentity.DeleteIdentitiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.DeleteIdentitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.deleteIdentities({
    xAmzTarget: XAmzTargetDeleteIdentities.AwsCognitoIdentityServiceDeleteIdentities,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.DeleteIdentitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .deleteIdentities({ xAmzTarget: XAmzTargetDeleteIdentities.AwsCognitoIdentityServiceDeleteIdentities })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIdentities](src/models/xamz-target-delete-identities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.deleteIdentities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.DeleteIdentitiesError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.deleteIdentities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.DeleteIdentitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdentityPool(request: AmazonCognitoIdentity.DeleteIdentityPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.DeleteIdentityPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.deleteIdentityPool({
    xAmzTarget: XAmzTargetDeleteIdentityPool.AwsCognitoIdentityServiceDeleteIdentityPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.DeleteIdentityPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .deleteIdentityPool({
    xAmzTarget: XAmzTargetDeleteIdentityPool.AwsCognitoIdentityServiceDeleteIdentityPool,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIdentityPool](src/models/xamz-target-delete-identity-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.deleteIdentityPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.DeleteIdentityPoolError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.deleteIdentityPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.DeleteIdentityPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIdentity(request: AmazonCognitoIdentity.DescribeIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.DescribeIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns metadata related to the given identity, including when the identity was created and any associated linked logins. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.describeIdentity({
    xAmzTarget: XAmzTargetDescribeIdentity.AwsCognitoIdentityServiceDescribeIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.DescribeIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .describeIdentity({ xAmzTarget: XAmzTargetDescribeIdentity.AwsCognitoIdentityServiceDescribeIdentity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeIdentity](src/models/xamz-target-describe-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.describeIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.DescribeIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.describeIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.DescribeIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIdentityPool(request: AmazonCognitoIdentity.DescribeIdentityPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.DescribeIdentityPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.describeIdentityPool({
    xAmzTarget: XAmzTargetDescribeIdentityPool.AwsCognitoIdentityServiceDescribeIdentityPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.DescribeIdentityPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .describeIdentityPool({
    xAmzTarget: XAmzTargetDescribeIdentityPool.AwsCognitoIdentityServiceDescribeIdentityPool,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeIdentityPool](src/models/xamz-target-describe-identity-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.describeIdentityPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.DescribeIdentityPoolError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.describeIdentityPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.DescribeIdentityPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialsForIdentity(request: AmazonCognitoIdentity.GetCredentialsForIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetCredentialsForIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to Security Token Service with the appropriate role for the token. This is a public API. You do not need any credentials to call this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getCredentialsForIdentity({
    xAmzTarget: XAmzTargetGetCredentialsForIdentity.AwsCognitoIdentityServiceGetCredentialsForIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetCredentialsForIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getCredentialsForIdentity({
    xAmzTarget: XAmzTargetGetCredentialsForIdentity.AwsCognitoIdentityServiceGetCredentialsForIdentity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCredentialsForIdentity](src/models/xamz-target-get-credentials-for-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getCredentialsForIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetCredentialsForIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getCredentialsForIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetCredentialsForIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getId(request: AmazonCognitoIdentity.GetIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked account. This is a public API. You do not need any credentials to call this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getId({ xAmzTarget: XAmzTargetGetId.AwsCognitoIdentityServiceGetId });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getId({ xAmzTarget: XAmzTargetGetId.AwsCognitoIdentityServiceGetId })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetId](src/models/xamz-target-get-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetIdError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityPoolRoles(request: AmazonCognitoIdentity.GetIdentityPoolRolesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetIdentityPoolRolesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the roles for an identity pool. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getIdentityPoolRoles({
    xAmzTarget: XAmzTargetGetIdentityPoolRoles.AwsCognitoIdentityServiceGetIdentityPoolRoles,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetIdentityPoolRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getIdentityPoolRoles({
    xAmzTarget: XAmzTargetGetIdentityPoolRoles.AwsCognitoIdentityServiceGetIdentityPoolRoles,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIdentityPoolRoles](src/models/xamz-target-get-identity-pool-roles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getIdentityPoolRoles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetIdentityPoolRolesError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getIdentityPoolRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetIdentityPoolRolesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenIdToken(request: AmazonCognitoIdentity.GetOpenIdTokenRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetOpenIdTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link. The OpenID token is valid for 10 minutes. This is a public API. You do not need any credentials to call this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getOpenIdToken({
    xAmzTarget: XAmzTargetGetOpenIdToken.AwsCognitoIdentityServiceGetOpenIdToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetOpenIdTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getOpenIdToken({ xAmzTarget: XAmzTargetGetOpenIdToken.AwsCognitoIdentityServiceGetOpenIdToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOpenIdToken](src/models/xamz-target-get-open-id-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getOpenIdToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetOpenIdTokenError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getOpenIdToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetOpenIdTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenIdTokenForDeveloperIdentity(request: AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the Logins map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users. You can use GetOpenIdTokenForDeveloperIdentity to create a new identity and to link new logins (that is, user credentials issued by a public provider or developer provider) to an existing identity. When you want to create a new identity, the IdentityId should be null. When you want to associate a new login with an existing authenticated/unauthenticated identity, you can do so by providing the existing IdentityId. This API will create the identity in the specified IdentityPoolId. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getOpenIdTokenForDeveloperIdentity({
    xAmzTarget:
      XAmzTargetGetOpenIdTokenForDeveloperIdentity.AwsCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getOpenIdTokenForDeveloperIdentity({
    xAmzTarget:
      XAmzTargetGetOpenIdTokenForDeveloperIdentity.AwsCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOpenIdTokenForDeveloperIdentity](src/models/xamz-target-get-open-id-token-for-developer-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getOpenIdTokenForDeveloperIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getOpenIdTokenForDeveloperIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPrincipalTagAttributeMap(request: AmazonCognitoIdentity.GetPrincipalTagAttributeMapRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.GetPrincipalTagAttributeMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.getPrincipalTagAttributeMap({
    xAmzTarget: XAmzTargetGetPrincipalTagAttributeMap.AwsCognitoIdentityServiceGetPrincipalTagAttributeMap,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.GetPrincipalTagAttributeMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .getPrincipalTagAttributeMap({
    xAmzTarget: XAmzTargetGetPrincipalTagAttributeMap.AwsCognitoIdentityServiceGetPrincipalTagAttributeMap,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPrincipalTagAttributeMap](src/models/xamz-target-get-principal-tag-attribute-map.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.getPrincipalTagAttributeMap(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.GetPrincipalTagAttributeMapError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.getPrincipalTagAttributeMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.GetPrincipalTagAttributeMapError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentities(request: AmazonCognitoIdentity.ListIdentitiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.ListIdentitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the identities in an identity pool. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.listIdentities({
    xAmzTarget: XAmzTargetListIdentities.AwsCognitoIdentityServiceListIdentities,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.ListIdentitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .listIdentities({ xAmzTarget: XAmzTargetListIdentities.AwsCognitoIdentityServiceListIdentities })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIdentities](src/models/xamz-target-list-identities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.listIdentities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.ListIdentitiesError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.listIdentities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.ListIdentitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentityPools(request: AmazonCognitoIdentity.ListIdentityPoolsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.ListIdentityPoolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the Cognito identity pools registered for your account. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.listIdentityPools({
    xAmzTarget: XAmzTargetListIdentityPools.AwsCognitoIdentityServiceListIdentityPools,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.ListIdentityPoolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .listIdentityPools({ xAmzTarget: XAmzTargetListIdentityPools.AwsCognitoIdentityServiceListIdentityPools })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIdentityPools](src/models/xamz-target-list-identity-pools.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.listIdentityPools(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.ListIdentityPoolsError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.listIdentityPools(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.ListIdentityPoolsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AmazonCognitoIdentity.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see Tagging resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCognitoIdentityProviderServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCognitoIdentityProviderServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.ListTagsForResourceError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>lookupDeveloperIdentity(request: AmazonCognitoIdentity.LookupDeveloperIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.LookupDeveloperIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. LookupDeveloperIdentity is intended for low-throughput control plane operations: for example, to enable customer service to locate an identity ID by username. If you are using it for higher-volume operations such as user authentication, your requests are likely to be throttled. GetOpenIdTokenForDeveloperIdentity is a better option for higher-volume operations for user authentication. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.lookupDeveloperIdentity({
    xAmzTarget: XAmzTarget.AwsCognitoIdentityServiceLookupDeveloperIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.LookupDeveloperIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .lookupDeveloperIdentity({ xAmzTarget: XAmzTarget.AwsCognitoIdentityServiceLookupDeveloperIdentity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.lookupDeveloperIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.LookupDeveloperIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.lookupDeveloperIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.LookupDeveloperIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergeDeveloperIdentities(request: AmazonCognitoIdentity.MergeDeveloperIdentitiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.MergeDeveloperIdentitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. The number of linked logins is limited to 20. So, the number of linked logins for the source user, SourceUserIdentifier, and the destination user, DestinationUserIdentifier, together should not be larger than 20. Otherwise, an exception will be thrown. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.mergeDeveloperIdentities({
    xAmzTarget: XAmzTargetMergeDeveloperIdentities.AwsCognitoIdentityServiceMergeDeveloperIdentities,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.MergeDeveloperIdentitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .mergeDeveloperIdentities({
    xAmzTarget: XAmzTargetMergeDeveloperIdentities.AwsCognitoIdentityServiceMergeDeveloperIdentities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergeDeveloperIdentities](src/models/xamz-target-merge-developer-identities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.mergeDeveloperIdentities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.MergeDeveloperIdentitiesError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.mergeDeveloperIdentities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.MergeDeveloperIdentitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setIdentityPoolRoles(request: AmazonCognitoIdentity.SetIdentityPoolRolesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.SetIdentityPoolRolesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the roles for an identity pool. These roles are used when making calls to GetCredentialsForIdentity action. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.setIdentityPoolRoles({
    xAmzTarget: XAmzTargetSetIdentityPoolRoles.AwsCognitoIdentityServiceSetIdentityPoolRoles,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.SetIdentityPoolRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .setIdentityPoolRoles({
    xAmzTarget: XAmzTargetSetIdentityPoolRoles.AwsCognitoIdentityServiceSetIdentityPoolRoles,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetIdentityPoolRoles](src/models/xamz-target-set-identity-pool-roles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.setIdentityPoolRoles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.SetIdentityPoolRolesError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.setIdentityPoolRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.SetIdentityPoolRolesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setPrincipalTagAttributeMap(request: AmazonCognitoIdentity.SetPrincipalTagAttributeMapRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.SetPrincipalTagAttributeMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use this operation to use default (username and clientID) attribute or custom attribute mappings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.setPrincipalTagAttributeMap({
    xAmzTarget: XAmzTargetSetPrincipalTagAttributeMap.AwsCognitoIdentityServiceSetPrincipalTagAttributeMap,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.SetPrincipalTagAttributeMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .setPrincipalTagAttributeMap({
    xAmzTarget: XAmzTargetSetPrincipalTagAttributeMap.AwsCognitoIdentityServiceSetPrincipalTagAttributeMap,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetPrincipalTagAttributeMap](src/models/xamz-target-set-principal-tag-attribute-map.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.setPrincipalTagAttributeMap(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.SetPrincipalTagAttributeMapError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.setPrincipalTagAttributeMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.SetPrincipalTagAttributeMapError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AmazonCognitoIdentity.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria. Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of a user pool, one for testing and another for production, you might assign an Environment tag key to both user pools. The value of this key might be Test for one user pool, and Production for the other. Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your user pools. In an Identity and Access Management policy, you can constrain permissions for user pools based on specific tags or tag values. You can use this action up to 5 times per second, per account. A user pool can have as many as 50 tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.tagResource({
    xAmzTarget: XAmzTargetTagResource.AwsCognitoIdentityProviderServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsCognitoIdentityProviderServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.TagResourceError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unlinkDeveloperIdentity(request: AmazonCognitoIdentity.UnlinkDeveloperIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.UnlinkDeveloperIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.unlinkDeveloperIdentity({
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity.AwsCognitoIdentityServiceUnlinkDeveloperIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.UnlinkDeveloperIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .unlinkDeveloperIdentity({
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity.AwsCognitoIdentityServiceUnlinkDeveloperIdentity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnlinkDeveloperIdentity](src/models/xamz-target-unlink-developer-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.unlinkDeveloperIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.UnlinkDeveloperIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.unlinkDeveloperIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.UnlinkDeveloperIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unlinkIdentity(request: AmazonCognitoIdentity.UnlinkIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.UnlinkIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. This is a public API. You do not need any credentials to call this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.unlinkIdentity({
    xAmzTarget: XAmzTargetUnlinkIdentity.AwsCognitoIdentityServiceUnlinkIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.UnlinkIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .unlinkIdentity({ xAmzTarget: XAmzTargetUnlinkIdentity.AwsCognitoIdentityServiceUnlinkIdentity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnlinkIdentity](src/models/xamz-target-unlink-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.unlinkIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.UnlinkIdentityError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.unlinkIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.UnlinkIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AmazonCognitoIdentity.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given tag IDs that you previously assigned to a user pool, removes them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AwsCognitoIdentityProviderServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsCognitoIdentityProviderServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.UntagResourceError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdentityPool(request: AmazonCognitoIdentity.UpdateIdentityPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentity.UpdateIdentityPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an identity pool. If you don't provide a value for a parameter, Amazon Cognito sets it to its default value. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentity.updateIdentityPool({
    xAmzTarget: XAmzTargetUpdateIdentityPool.AwsCognitoIdentityServiceUpdateIdentityPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentity.UpdateIdentityPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentity
  .updateIdentityPool({
    xAmzTarget: XAmzTargetUpdateIdentityPool.AwsCognitoIdentityServiceUpdateIdentityPool,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateIdentityPool](src/models/xamz-target-update-identity-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentity.updateIdentityPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentity.UpdateIdentityPoolError](src/resources/amazon-cognito-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentity.updateIdentityPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentity.UpdateIdentityPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AmazonCognitoIdentityProvider

> Source: [AmazonCognitoIdentityProvider](src/resources/amazon-cognito-identity-provider.ts)

<details>
<summary><code>addCustomAttributes(request: AmazonCognitoIdentityProvider.AddCustomAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AddCustomAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds additional user attributes to the user pool schema. Custom attributes can be mutable or immutable and have a custom: or dev: prefix. For more information, see Custom attributes. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.addCustomAttributes({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi.AwsCognitoIdentityProviderServiceAddCustomAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AddCustomAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .addCustomAttributes({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi.AwsCognitoIdentityProviderServiceAddCustomAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi](src/models/xamz-target-amazon-cognito-identity-provider-amazon-cognito-identity-provider-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.addCustomAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AddCustomAttributesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.addCustomAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AddCustomAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminAddUserToGroup(request: AmazonCognitoIdentityProvider.AdminAddUserToGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminAddUserToGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a user to a group. A user who is in a group can present a preferred-role claim to an identity pool, and populates a cognito:groups claim to their access and identity tokens. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminAddUserToGroup({
    xAmzTarget: XAmzTargetAdminAddUserToGroup.AwsCognitoIdentityProviderServiceAdminAddUserToGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminAddUserToGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminAddUserToGroup({
    xAmzTarget: XAmzTargetAdminAddUserToGroup.AwsCognitoIdentityProviderServiceAdminAddUserToGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminAddUserToGroup](src/models/xamz-target-admin-add-user-to-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminAddUserToGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminAddUserToGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminAddUserToGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminAddUserToGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminConfirmSignUp(request: AmazonCognitoIdentityProvider.AdminConfirmSignUpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminConfirmSignUpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms user sign-up as an administrator. This request sets a user account active in a user pool that requires confirmation of new user accounts before they can sign in. You can configure your user pool to not send confirmation codes to new users and instead confirm them with this API operation on the back end. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints To configure your user pool to require administrative confirmation of users, set AllowAdminCreateUserOnly to true in a CreateUserPool or UpdateUserPool request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminConfirmSignUp({
    xAmzTarget: XAmzTargetAdminConfirmSignUp.AwsCognitoIdentityProviderServiceAdminConfirmSignUp,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminConfirmSignUpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminConfirmSignUp({
    xAmzTarget: XAmzTargetAdminConfirmSignUp.AwsCognitoIdentityProviderServiceAdminConfirmSignUp,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminConfirmSignUp](src/models/xamz-target-admin-confirm-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminConfirmSignUp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminConfirmSignUpError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminConfirmSignUp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminConfirmSignUpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminCreateUser(request: AmazonCognitoIdentityProvider.AdminCreateUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminCreateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new user in the specified user pool. If MessageAction isn't set, the default is to send a welcome message via email or phone (SMS). This message is based on a template that you configured in your call to create or update a user pool. This template includes your custom sign-up instructions and placeholders for user name and temporary password. Alternatively, you can call AdminCreateUser with SUPPRESS for the MessageAction parameter, and Amazon Cognito won't send any email. In either case, if the user has a password, they will be in the FORCE_CHANGE_PASSWORD state until they sign in and set their password. Your invitation message template must have the {####} password placeholder if your users have passwords. If your template doesn't have this placeholder, Amazon Cognito doesn't deliver the invitation message. In this case, you must update your message template and resend the password with a new AdminCreateUser request with a MessageAction value of RESEND. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text mess

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminCreateUser({
    xAmzTarget: XAmzTargetAdminCreateUser.AwsCognitoIdentityProviderServiceAdminCreateUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminCreateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminCreateUser({ xAmzTarget: XAmzTargetAdminCreateUser.AwsCognitoIdentityProviderServiceAdminCreateUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminCreateUser](src/models/xamz-target-admin-create-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminCreateUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminCreateUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminCreateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminCreateUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDeleteUser(request: AmazonCognitoIdentityProvider.AdminDeleteUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminDeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user profile in your user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminDeleteUser({
    xAmzTarget: XAmzTargetAdminDeleteUser.AwsCognitoIdentityProviderServiceAdminDeleteUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminDeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminDeleteUser({ xAmzTarget: XAmzTargetAdminDeleteUser.AwsCognitoIdentityProviderServiceAdminDeleteUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDeleteUser](src/models/xamz-target-admin-delete-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminDeleteUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminDeleteUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminDeleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminDeleteUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDeleteUserAttributes(request: AmazonCognitoIdentityProvider.AdminDeleteUserAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes attribute values from a user. This operation doesn't affect tokens for existing user sessions. The next ID token that the user receives will no longer have the deleted attributes. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminDeleteUserAttributes({
    xAmzTarget:
      XAmzTargetAdminDeleteUserAttributes.AwsCognitoIdentityProviderServiceAdminDeleteUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminDeleteUserAttributes({
    xAmzTarget:
      XAmzTargetAdminDeleteUserAttributes.AwsCognitoIdentityProviderServiceAdminDeleteUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDeleteUserAttributes](src/models/xamz-target-admin-delete-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminDeleteUserAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminDeleteUserAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDisableProviderForUser(request: AmazonCognitoIdentityProvider.AdminDisableProviderForUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminDisableProviderForUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked DestinationUser, the user must create a new user account. The value of ProviderName must match the name of a user pool IdP. To deactivate a local user, set ProviderName to Cognito and the ProviderAttributeName to Cognito_Subject. The ProviderAttributeValue must be user's local username. The ProviderAttributeName must always be Cognito_Subject for social IdPs. The ProviderAttributeValue must always be the exact subject that was used when the user was originally linked as a source user. For de-linking a SAML identity, there are two scenarios. If the linked identity has not yet been used to sign in, the ProviderAttributeName and ProviderAttributeValue must be the same values that were used for the SourceUser when the identities

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminDisableProviderForUser({
    xAmzTarget:
      XAmzTargetAdminDisableProviderForUser.AwsCognitoIdentityProviderServiceAdminDisableProviderForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminDisableProviderForUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminDisableProviderForUser({
    xAmzTarget:
      XAmzTargetAdminDisableProviderForUser.AwsCognitoIdentityProviderServiceAdminDisableProviderForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDisableProviderForUser](src/models/xamz-target-admin-disable-provider-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminDisableProviderForUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminDisableProviderForUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminDisableProviderForUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminDisableProviderForUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDisableUser(request: AmazonCognitoIdentityProvider.AdminDisableUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminDisableUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to ListUsers API requests. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminDisableUser({
    xAmzTarget: XAmzTargetAdminDisableUser.AwsCognitoIdentityProviderServiceAdminDisableUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminDisableUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminDisableUser({
    xAmzTarget: XAmzTargetAdminDisableUser.AwsCognitoIdentityProviderServiceAdminDisableUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDisableUser](src/models/xamz-target-admin-disable-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminDisableUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminDisableUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminDisableUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminDisableUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminEnableUser(request: AmazonCognitoIdentityProvider.AdminEnableUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminEnableUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates sign-in for a user profile that previously had sign-in access disabled. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminEnableUser({
    xAmzTarget: XAmzTargetAdminEnableUser.AwsCognitoIdentityProviderServiceAdminEnableUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminEnableUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminEnableUser({ xAmzTarget: XAmzTargetAdminEnableUser.AwsCognitoIdentityProviderServiceAdminEnableUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminEnableUser](src/models/xamz-target-admin-enable-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminEnableUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminEnableUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminEnableUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminEnableUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminForgetDevice(request: AmazonCognitoIdentityProvider.AdminForgetDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminForgetDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Forgets, or deletes, a remembered device from a user's profile. After you forget the device, the user can no longer complete device authentication with that device and when applicable, must submit MFA codes again. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminForgetDevice({
    xAmzTarget: XAmzTargetAdminForgetDevice.AwsCognitoIdentityProviderServiceAdminForgetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminForgetDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminForgetDevice({
    xAmzTarget: XAmzTargetAdminForgetDevice.AwsCognitoIdentityProviderServiceAdminForgetDevice,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminForgetDevice](src/models/xamz-target-admin-forget-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminForgetDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminForgetDeviceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminForgetDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminForgetDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminGetDevice(request: AmazonCognitoIdentityProvider.AdminGetDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminGetDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the device key, returns details for a user's device. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminGetDevice({
    xAmzTarget: XAmzTargetAdminGetDevice.AwsCognitoIdentityProviderServiceAdminGetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminGetDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminGetDevice({ xAmzTarget: XAmzTargetAdminGetDevice.AwsCognitoIdentityProviderServiceAdminGetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminGetDevice](src/models/xamz-target-admin-get-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminGetDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminGetDeviceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminGetDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminGetDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminGetUser(request: AmazonCognitoIdentityProvider.AdminGetUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminGetUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a username, returns details about a user profile in a user pool. You can specify alias attributes in the Username request parameter. This operation contributes to your monthly active user (MAU) count for the purpose of billing. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminGetUser({
    xAmzTarget: XAmzTargetAdminGetUser.AwsCognitoIdentityProviderServiceAdminGetUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminGetUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminGetUser({ xAmzTarget: XAmzTargetAdminGetUser.AwsCognitoIdentityProviderServiceAdminGetUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminGetUser](src/models/xamz-target-admin-get-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminGetUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminGetUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminGetUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminGetUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminInitiateAuth(request: AmazonCognitoIdentityProvider.AdminInitiateAuthRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminInitiateAuthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts sign-in for applications with a server-side component, for example a traditional web application. This operation specifies the authentication flow that you'd like to begin. The authentication flow that you specify must be supported in your app client configuration. For more information about authentication flows, see Authentication flows. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminInitiateAuth({
    xAmzTarget: XAmzTargetAdminInitiateAuth.AwsCognitoIdentityProviderServiceAdminInitiateAuth,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminInitiateAuthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminInitiateAuth({
    xAmzTarget: XAmzTargetAdminInitiateAuth.AwsCognitoIdentityProviderServiceAdminInitiateAuth,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminInitiateAuth](src/models/xamz-target-admin-initiate-auth.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminInitiateAuth(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminInitiateAuthError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminInitiateAuth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminInitiateAuthError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminLinkProviderForUser(request: AmazonCognitoIdentityProvider.AdminLinkProviderForUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminLinkProviderForUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Links an existing user account in a user pool, or DestinationUser, to an identity from an external IdP, or SourceUser, based on a specified attribute name and value from the external IdP. This operation connects a local user profile with a user identity who hasn't yet signed in from their third-party IdP. When the user signs in with their IdP, they get access-control configuration from the local user profile. Linked local users can also sign in with SDK-based API operations like InitiateAuth after they sign in at least once through their IdP. For more information, see Linking federated users. The maximum number of federated identities linked to a user is five. Because this API allows a user with an external federated identity to sign in as a local user, it is critical that it only be used with external IdPs and linked attributes that you trust. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools AP

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminLinkProviderForUser({
    xAmzTarget: XAmzTargetAdminLinkProviderForUser.AwsCognitoIdentityProviderServiceAdminLinkProviderForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminLinkProviderForUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminLinkProviderForUser({
    xAmzTarget: XAmzTargetAdminLinkProviderForUser.AwsCognitoIdentityProviderServiceAdminLinkProviderForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminLinkProviderForUser](src/models/xamz-target-admin-link-provider-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminLinkProviderForUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminLinkProviderForUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminLinkProviderForUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminLinkProviderForUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListDevices(request: AmazonCognitoIdentityProvider.AdminListDevicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminListDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists a user's registered devices. Remembered devices are used in authentication services where you offer a "Remember me" option for users who you want to permit to sign in without MFA from a trusted device. Users can bypass MFA while your application performs device SRP authentication on the back end. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminListDevices({
    xAmzTarget: XAmzTargetAdminListDevices.AwsCognitoIdentityProviderServiceAdminListDevices,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminListDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminListDevices({
    xAmzTarget: XAmzTargetAdminListDevices.AwsCognitoIdentityProviderServiceAdminListDevices,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListDevices](src/models/xamz-target-admin-list-devices.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminListDevices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminListDevicesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminListDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminListDevicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListGroupsForUser(request: AmazonCognitoIdentityProvider.AdminListGroupsForUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminListGroupsForUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the groups that a user belongs to. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminListGroupsForUser({
    xAmzTarget: XAmzTargetAdminListGroupsForUser.AwsCognitoIdentityProviderServiceAdminListGroupsForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminListGroupsForUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminListGroupsForUser({
    xAmzTarget: XAmzTargetAdminListGroupsForUser.AwsCognitoIdentityProviderServiceAdminListGroupsForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListGroupsForUser](src/models/xamz-target-admin-list-groups-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminListGroupsForUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminListGroupsForUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminListGroupsForUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminListGroupsForUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListUserAuthEvents(request: AmazonCognitoIdentityProvider.AdminListUserAuthEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminListUserAuthEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests a history of user activity and any risks detected as part of Amazon Cognito threat protection. For more information, see Viewing user event history. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminListUserAuthEvents({
    xAmzTarget: XAmzTargetAdminListUserAuthEvents.AwsCognitoIdentityProviderServiceAdminListUserAuthEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminListUserAuthEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminListUserAuthEvents({
    xAmzTarget: XAmzTargetAdminListUserAuthEvents.AwsCognitoIdentityProviderServiceAdminListUserAuthEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListUserAuthEvents](src/models/xamz-target-admin-list-user-auth-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminListUserAuthEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminListUserAuthEventsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminListUserAuthEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminListUserAuthEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminRemoveUserFromGroup(request: AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a username and a group name, removes them from the group. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminRemoveUserFromGroup({
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup.AwsCognitoIdentityProviderServiceAdminRemoveUserFromGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminRemoveUserFromGroup({
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup.AwsCognitoIdentityProviderServiceAdminRemoveUserFromGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminRemoveUserFromGroup](src/models/xamz-target-admin-remove-user-from-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminRemoveUserFromGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminRemoveUserFromGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminResetUserPassword(request: AmazonCognitoIdentityProvider.AdminResetUserPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminResetUserPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED status, and sends them a password-reset code. Your user pool also sends the user a notification with a reset code and the information that their password has been reset. At sign-in, your application or the managed login session receives a challenge to complete the reset by confirming the code and setting a new password. To use this API operation, your user pool must have self-service account recovery configured. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you ca

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminResetUserPassword({
    xAmzTarget: XAmzTargetAdminResetUserPassword.AwsCognitoIdentityProviderServiceAdminResetUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminResetUserPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminResetUserPassword({
    xAmzTarget: XAmzTargetAdminResetUserPassword.AwsCognitoIdentityProviderServiceAdminResetUserPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminResetUserPassword](src/models/xamz-target-admin-reset-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminResetUserPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminResetUserPasswordError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminResetUserPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminResetUserPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminRespondToAuthChallenge(request: AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. An AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. For more information about custom authentication challenges, see Custom authentication challenge Lambda triggers. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , yo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminRespondToAuthChallenge({
    xAmzTarget:
      XAmzTargetAdminRespondToAuthChallenge.AwsCognitoIdentityProviderServiceAdminRespondToAuthChallenge,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminRespondToAuthChallenge({
    xAmzTarget:
      XAmzTargetAdminRespondToAuthChallenge.AwsCognitoIdentityProviderServiceAdminRespondToAuthChallenge,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminRespondToAuthChallenge](src/models/xamz-target-admin-respond-to-auth-challenge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminRespondToAuthChallenge(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminRespondToAuthChallenge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserMfaPreference(request: AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminSetUserMfaPreference({
    xAmzTarget:
      XAmzTargetAdminSetUserMfaPreference.AwsCognitoIdentityProviderServiceAdminSetUserMfaPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminSetUserMfaPreference({
    xAmzTarget:
      XAmzTargetAdminSetUserMfaPreference.AwsCognitoIdentityProviderServiceAdminSetUserMfaPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserMfaPreference](src/models/xamz-target-admin-set-user-mfa-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminSetUserMfaPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminSetUserMfaPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserPassword(request: AmazonCognitoIdentityProvider.AdminSetUserPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the specified user's password in a user pool. This operation administratively sets a temporary or permanent password for a user. With this operation, you can bypass self-service password changes and permit immediate sign-in with the password that you set. To do this, set Permanent to true. You can also set a new temporary password in this request, send it to a user, and require them to choose a new password on their next sign-in. To do this, set Permanent to false. If the password is temporary, the user's Status becomes FORCE_CHANGE_PASSWORD. When the user next tries to sign in, the InitiateAuth or AdminInitiateAuth response includes the NEW_PASSWORD_REQUIRED challenge. If the user doesn't sign in before the temporary password expires, they can no longer sign in and you must repeat this operation to set a temporary or permanent password for them. After the user sets a new password, or if you set a permanent password, their status becomes Confirmed. AdminSetUserPassword can set a password for the user profile that Amazon Cognito creates for third-party federated users. When you set a password, the federated user's status changes from EXTERNAL_PROVIDER to CONFIRMED. A user in th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminSetUserPassword({
    xAmzTarget: XAmzTargetAdminSetUserPassword.AwsCognitoIdentityProviderServiceAdminSetUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminSetUserPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminSetUserPassword({
    xAmzTarget: XAmzTargetAdminSetUserPassword.AwsCognitoIdentityProviderServiceAdminSetUserPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserPassword](src/models/xamz-target-admin-set-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminSetUserPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminSetUserPasswordError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminSetUserPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserSettings(request: AmazonCognitoIdentityProvider.AdminSetUserSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminSetUserSettings({
    xAmzTarget: XAmzTargetAdminSetUserSettings.AwsCognitoIdentityProviderServiceAdminSetUserSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminSetUserSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminSetUserSettings({
    xAmzTarget: XAmzTargetAdminSetUserSettings.AwsCognitoIdentityProviderServiceAdminSetUserSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserSettings](src/models/xamz-target-admin-set-user-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminSetUserSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminSetUserSettingsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminSetUserSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminSetUserSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateAuthEventFeedback(request: AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the feedback for an authentication event generated by threat protection features. Your response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. To train the threat-protection model to recognize trusted and untrusted sign-in characteristics, configure threat protection in audit-only mode and provide a mechanism for users or administrators to submit feedback. Your feedback can tell Amazon Cognito that a risk rating was assigned at a level you don't agree with. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminUpdateAuthEventFeedback({
    xAmzTarget:
      XAmzTargetAdminUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminUpdateAuthEventFeedback({
    xAmzTarget:
      XAmzTargetAdminUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateAuthEventFeedback](src/models/xamz-target-admin-update-auth-event-feedback.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminUpdateAuthEventFeedback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminUpdateAuthEventFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateDeviceStatus(request: AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminUpdateDeviceStatus({
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus.AwsCognitoIdentityProviderServiceAdminUpdateDeviceStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminUpdateDeviceStatus({
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus.AwsCognitoIdentityProviderServiceAdminUpdateDeviceStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateDeviceStatus](src/models/xamz-target-admin-update-device-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminUpdateDeviceStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminUpdateDeviceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateUserAttributes(request: AmazonCognitoIdentityProvider.AdminUpdateUserAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified user's attributes. To delete an attribute from your user, submit the attribute in your API request with a blank value. For custom attributes, you must add a custom: prefix to the attribute name, for example custom:department. This operation can set a user's email address or phone number as verified and permit immediate sign-in in user pools that require verification of these attributes. To do this, set the email_verified or phone_number_verified attribute to true. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered numbe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminUpdateUserAttributes({
    xAmzTarget:
      XAmzTargetAdminUpdateUserAttributes.AwsCognitoIdentityProviderServiceAdminUpdateUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminUpdateUserAttributes({
    xAmzTarget:
      XAmzTargetAdminUpdateUserAttributes.AwsCognitoIdentityProviderServiceAdminUpdateUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateUserAttributes](src/models/xamz-target-admin-update-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminUpdateUserAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminUpdateUserAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUserGlobalSignOut(request: AmazonCognitoIdentityProvider.AdminUserGlobalSignOutRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation with your administrative credentials when your user signs out of your app. This results in the following behavior. Amazon Cognito no longer accepts token-authorized user operations that you authorize with a signed-out user's access tokens. For more information, see Using the Amazon Cognito user pools API and user pool endpoints. Amazon Cognito returns an Access Token has been revoked error when your app attempts to authorize a user pools API request with a revoked access token that contains the scope aws.cognito.signin.user.admin. Amazon Cognito no longer accepts a signed-out user's ID token in a GetId request to an identity pool with ServerSideTokenCheck enabled for its user pool IdP configuration in CognitoIdentityProvider. Amazon Cognito no longer accepts a signed-out user's refresh tokens in refresh requests. Other requests might be valid until your user's token expires. This operation doesn't clear the managed login session cookie. To clear the session for a user who signed in with managed login or the classic hosted UI, direct their browser session to the logout endp

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.adminUserGlobalSignOut({
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut.AwsCognitoIdentityProviderServiceAdminUserGlobalSignOut,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .adminUserGlobalSignOut({
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut.AwsCognitoIdentityProviderServiceAdminUserGlobalSignOut,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUserGlobalSignOut](src/models/xamz-target-admin-user-global-sign-out.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.adminUserGlobalSignOut(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.adminUserGlobalSignOut(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateSoftwareToken(request: AmazonCognitoIdentityProvider.AssociateSoftwareTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.AssociateSoftwareTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an AssociateSoftwareToken request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.associateSoftwareToken({
    xAmzTarget: XAmzTargetAssociateSoftwareToken.AwsCognitoIdentityProviderServiceAssociateSoftwareToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.AssociateSoftwareTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .associateSoftwareToken({
    xAmzTarget: XAmzTargetAssociateSoftwareToken.AwsCognitoIdentityProviderServiceAssociateSoftwareToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateSoftwareToken](src/models/xamz-target-associate-software-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.associateSoftwareToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.AssociateSoftwareTokenError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.associateSoftwareToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.AssociateSoftwareTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>changePassword(request: AmazonCognitoIdentityProvider.ChangePasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ChangePasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the password for the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.changePassword({
    xAmzTarget: XAmzTargetChangePassword.AwsCognitoIdentityProviderServiceChangePassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ChangePasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .changePassword({ xAmzTarget: XAmzTargetChangePassword.AwsCognitoIdentityProviderServiceChangePassword })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetChangePassword](src/models/xamz-target-change-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.changePassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ChangePasswordError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.changePassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ChangePasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmDevice(request: AmazonCognitoIdentityProvider.ConfirmDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ConfirmDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms a device that a user wants to remember. A remembered device is a "Remember me on this device" option for user pools that perform authentication with the device key of a trusted device in the back end, instead of a user-provided MFA code. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.confirmDevice({
    xAmzTarget: XAmzTargetConfirmDevice.AwsCognitoIdentityProviderServiceConfirmDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ConfirmDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .confirmDevice({ xAmzTarget: XAmzTargetConfirmDevice.AwsCognitoIdentityProviderServiceConfirmDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmDevice](src/models/xamz-target-confirm-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.confirmDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ConfirmDeviceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.confirmDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ConfirmDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmForgotPassword(request: AmazonCognitoIdentityProvider.ConfirmForgotPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ConfirmForgotPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This public API operation accepts a confirmation code that Amazon Cognito sent to a user and accepts a new password for that user. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.confirmForgotPassword({
    xAmzTarget: XAmzTargetConfirmForgotPassword.AwsCognitoIdentityProviderServiceConfirmForgotPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ConfirmForgotPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .confirmForgotPassword({
    xAmzTarget: XAmzTargetConfirmForgotPassword.AwsCognitoIdentityProviderServiceConfirmForgotPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmForgotPassword](src/models/xamz-target-confirm-forgot-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.confirmForgotPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ConfirmForgotPasswordError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.confirmForgotPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ConfirmForgotPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmSignUp(request: AmazonCognitoIdentityProvider.ConfirmSignUpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ConfirmSignUpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms the account of a new user. This public API operation submits a code that Amazon Cognito sent to your user when they signed up in your user pool. After your user enters their code, they confirm ownership of the email address or phone number that they provided, and their user account becomes active. Depending on your user pool configuration, your users will receive their confirmation code in an email or SMS message. Local users who signed up in your user pool are the only type of user who can confirm sign-up with a code. Users who federate through an external identity provider (IdP) have already been confirmed by their IdP. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.confirmSignUp({
    xAmzTarget: XAmzTargetConfirmSignUp.AwsCognitoIdentityProviderServiceConfirmSignUp,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ConfirmSignUpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .confirmSignUp({ xAmzTarget: XAmzTargetConfirmSignUp.AwsCognitoIdentityProviderServiceConfirmSignUp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmSignUp](src/models/xamz-target-confirm-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.confirmSignUp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ConfirmSignUpError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.confirmSignUp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ConfirmSignUpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGroup(request: AmazonCognitoIdentityProvider.CreateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new group in the specified user pool. For more information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createGroup({
    xAmzTarget: XAmzTargetCreateGroup.AwsCognitoIdentityProviderServiceCreateGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createGroup({ xAmzTarget: XAmzTargetCreateGroup.AwsCognitoIdentityProviderServiceCreateGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGroup](src/models/xamz-target-create-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIdentityProvider(request: AmazonCognitoIdentityProvider.CreateIdentityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createIdentityProvider({
    xAmzTarget: XAmzTargetCreateIdentityProvider.AwsCognitoIdentityProviderServiceCreateIdentityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createIdentityProvider({
    xAmzTarget: XAmzTargetCreateIdentityProvider.AwsCognitoIdentityProviderServiceCreateIdentityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateIdentityProvider](src/models/xamz-target-create-identity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createIdentityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateIdentityProviderError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateIdentityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createResourceServer(request: AmazonCognitoIdentityProvider.CreateResourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateResourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new OAuth2.0 resource server and defines custom scopes within it. Resource servers are associated with custom scopes and machine-to-machine (M2M) authorization. For more information, see Access control with resource servers. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createResourceServer({
    xAmzTarget: XAmzTargetCreateResourceServer.AwsCognitoIdentityProviderServiceCreateResourceServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateResourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createResourceServer({
    xAmzTarget: XAmzTargetCreateResourceServer.AwsCognitoIdentityProviderServiceCreateResourceServer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateResourceServer](src/models/xamz-target-create-resource-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createResourceServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateResourceServerError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createResourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateResourceServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUserImportJob(request: AmazonCognitoIdentityProvider.CreateUserImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateUserImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a user import job. You can import users into user pools from a comma-separated values (CSV) file without adding Amazon Cognito MAU costs to your Amazon Web Services bill. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createUserImportJob({
    xAmzTarget: XAmzTargetCreateUserImportJob.AwsCognitoIdentityProviderServiceCreateUserImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateUserImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createUserImportJob({
    xAmzTarget: XAmzTargetCreateUserImportJob.AwsCognitoIdentityProviderServiceCreateUserImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUserImportJob](src/models/xamz-target-create-user-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createUserImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateUserImportJobError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createUserImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateUserImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUserPool(request: AmazonCognitoIdentityProvider.CreateUserPoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon Cognito user pool. This operation sets basic and advanced configuration options. If you don't provide a value for an attribute, Amazon Cognito sets it to its default value. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see SMS message settings for Amazon Cognito user pools in the Amazon Cognito Developer Guide. Amazon Cognito evaluates Identity and 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createUserPool({
    xAmzTarget: XAmzTargetCreateUserPool.AwsCognitoIdentityProviderServiceCreateUserPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateUserPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createUserPool({ xAmzTarget: XAmzTargetCreateUserPool.AwsCognitoIdentityProviderServiceCreateUserPool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUserPool](src/models/xamz-target-create-user-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createUserPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateUserPoolError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createUserPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUserPoolClient(request: AmazonCognitoIdentityProvider.CreateUserPoolClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an app client in a user pool. This operation sets basic and advanced configuration options. Unlike app clients created in the console, Amazon Cognito doesn't automatically assign a branding style to app clients that you configure with this API operation. Managed login and classic hosted UI pages aren't available for your client until after you apply a branding style. If you don't provide a value for an attribute, Amazon Cognito sets it to its default value. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createUserPoolClient({
    xAmzTarget: XAmzTargetCreateUserPoolClient.AwsCognitoIdentityProviderServiceCreateUserPoolClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateUserPoolClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createUserPoolClient({
    xAmzTarget: XAmzTargetCreateUserPoolClient.AwsCognitoIdentityProviderServiceCreateUserPoolClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUserPoolClient](src/models/xamz-target-create-user-pool-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createUserPoolClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateUserPoolClientError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createUserPoolClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUserPoolDomain(request: AmazonCognitoIdentityProvider.CreateUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation creates a new user pool prefix domain or custom domain and sets the managed login branding version. Set the branding version to 1 for hosted UI (classic) or 2 for managed login. When you choose a custom domain, you must provide an SSL certificate in the US East (N. Virginia) Amazon Web Services Region in your request. Your prefix domain might take up to one minute to take effect. Your custom domain is online within five minutes, but it can take up to one hour to distribute your SSL certificate. For more information about adding a custom domain to your user pool, see Configuring a user pool domain. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.createUserPoolDomain({
    xAmzTarget: XAmzTargetCreateUserPoolDomain.AwsCognitoIdentityProviderServiceCreateUserPoolDomain,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.CreateUserPoolDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .createUserPoolDomain({
    xAmzTarget: XAmzTargetCreateUserPoolDomain.AwsCognitoIdentityProviderServiceCreateUserPoolDomain,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUserPoolDomain](src/models/xamz-target-create-user-pool-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.createUserPoolDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.CreateUserPoolDomainError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.createUserPoolDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.CreateUserPoolDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: AmazonCognitoIdentityProvider.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a group from the specified user pool. When you delete a group, that group no longer contributes to users' cognito:preferred_group or cognito:groups claims, and no longer influence access-control decision that are based on group membership. For more information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteGroup({
    xAmzTarget: XAmzTargetDeleteGroup.AwsCognitoIdentityProviderServiceDeleteGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteGroup({ xAmzTarget: XAmzTargetDeleteGroup.AwsCognitoIdentityProviderServiceDeleteGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGroup](src/models/xamz-target-delete-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdentityProvider(request: AmazonCognitoIdentityProvider.DeleteIdentityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user pool identity provider (IdP). After you delete an IdP, users can no longer sign in to your user pool through that IdP. For more information about user pool IdPs, see Third-party IdP sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteIdentityProvider({
    xAmzTarget: XAmzTargetDeleteIdentityProvider.AwsCognitoIdentityProviderServiceDeleteIdentityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteIdentityProvider({
    xAmzTarget: XAmzTargetDeleteIdentityProvider.AwsCognitoIdentityProviderServiceDeleteIdentityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIdentityProvider](src/models/xamz-target-delete-identity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteIdentityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteIdentityProviderError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteIdentityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourceServer(request: AmazonCognitoIdentityProvider.DeleteResourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteResourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource server. After you delete a resource server, users can no longer generate access tokens with scopes that are associate with that resource server. Resource servers are associated with custom scopes and machine-to-machine (M2M) authorization. For more information, see Access control with resource servers. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteResourceServer({
    xAmzTarget: XAmzTargetDeleteResourceServer.AwsCognitoIdentityProviderServiceDeleteResourceServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteResourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteResourceServer({
    xAmzTarget: XAmzTargetDeleteResourceServer.AwsCognitoIdentityProviderServiceDeleteResourceServer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteResourceServer](src/models/xamz-target-delete-resource-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteResourceServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteResourceServerError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteResourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteResourceServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUser(request: AmazonCognitoIdentityProvider.DeleteUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the profile of the currently signed-in user. A deleted user profile can no longer be used to sign in and can't be restored. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteUser({
    xAmzTarget: XAmzTargetDeleteUser.AwsCognitoIdentityProviderServiceDeleteUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteUser({ xAmzTarget: XAmzTargetDeleteUser.AwsCognitoIdentityProviderServiceDeleteUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUser](src/models/xamz-target-delete-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserAttributes(request: AmazonCognitoIdentityProvider.DeleteUserAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes attributes from the currently signed-in user. For example, your application can submit a request to this operation when a user wants to remove their birthdate attribute value. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteUserAttributes({
    xAmzTarget: XAmzTargetDeleteUserAttributes.AwsCognitoIdentityProviderServiceDeleteUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteUserAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteUserAttributes({
    xAmzTarget: XAmzTargetDeleteUserAttributes.AwsCognitoIdentityProviderServiceDeleteUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserAttributes](src/models/xamz-target-delete-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteUserAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteUserAttributesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteUserAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPool(request: AmazonCognitoIdentityProvider.DeleteUserPoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user pool. After you delete a user pool, users can no longer sign in to any associated applications. When you delete a user pool, it's no longer visible or operational in your Amazon Web Services account. Amazon Cognito retains deleted user pools in an inactive state for 14 days, then begins a cleanup process that fully removes them from Amazon Web Services systems. In case of accidental deletion, contact Amazon Web Services Support within 14 days for restoration assistance. Amazon Cognito begins full deletion of all resources from deleted user pools after 14 days. In the case of large user pools, the cleanup process might take significant additional time before all user data is permanently deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteUserPool({
    xAmzTarget: XAmzTargetDeleteUserPool.AwsCognitoIdentityProviderServiceDeleteUserPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteUserPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteUserPool({ xAmzTarget: XAmzTargetDeleteUserPool.AwsCognitoIdentityProviderServiceDeleteUserPool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserPool](src/models/xamz-target-delete-user-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteUserPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteUserPoolError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteUserPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPoolClient(request: AmazonCognitoIdentityProvider.DeleteUserPoolClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user pool app client. After you delete an app client, users can no longer sign in to the associated application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteUserPoolClient({
    xAmzTarget: XAmzTargetDeleteUserPoolClient.AwsCognitoIdentityProviderServiceDeleteUserPoolClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteUserPoolClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteUserPoolClient({
    xAmzTarget: XAmzTargetDeleteUserPoolClient.AwsCognitoIdentityProviderServiceDeleteUserPoolClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserPoolClient](src/models/xamz-target-delete-user-pool-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteUserPoolClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteUserPoolClientError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteUserPoolClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPoolDomain(request: AmazonCognitoIdentityProvider.DeleteUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID and domain identifier, deletes a user pool domain. After you delete a user pool domain, your managed login pages and authorization server are no longer available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.deleteUserPoolDomain({
    xAmzTarget: XAmzTargetDeleteUserPoolDomain.AwsCognitoIdentityProviderServiceDeleteUserPoolDomain,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DeleteUserPoolDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .deleteUserPoolDomain({
    xAmzTarget: XAmzTargetDeleteUserPoolDomain.AwsCognitoIdentityProviderServiceDeleteUserPoolDomain,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserPoolDomain](src/models/xamz-target-delete-user-pool-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.deleteUserPoolDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DeleteUserPoolDomainError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.deleteUserPoolDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DeleteUserPoolDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIdentityProvider(request: AmazonCognitoIdentityProvider.DescribeIdentityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID and identity provider (IdP) name, returns details about the IdP.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeIdentityProvider({
    xAmzTarget: XAmzTargetDescribeIdentityProvider.AwsCognitoIdentityProviderServiceDescribeIdentityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeIdentityProvider({
    xAmzTarget: XAmzTargetDescribeIdentityProvider.AwsCognitoIdentityProviderServiceDescribeIdentityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeIdentityProvider](src/models/xamz-target-describe-identity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeIdentityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeIdentityProviderError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeIdentityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeResourceServer(request: AmazonCognitoIdentityProvider.DescribeResourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeResourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a resource server. For more information about resource servers, see Access control with resource servers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeResourceServer({
    xAmzTarget: XAmzTargetDescribeResourceServer.AwsCognitoIdentityProviderServiceDescribeResourceServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeResourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeResourceServer({
    xAmzTarget: XAmzTargetDescribeResourceServer.AwsCognitoIdentityProviderServiceDescribeResourceServer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeResourceServer](src/models/xamz-target-describe-resource-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeResourceServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeResourceServerError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeResourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeResourceServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRiskConfiguration(request: AmazonCognitoIdentityProvider.DescribeRiskConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeRiskConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given an app client or user pool ID where threat protection is configured, describes the risk configuration. This operation returns details about adaptive authentication, compromised credentials, and IP-address allow- and denylists. For more information about threat protection, see Threat protection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeRiskConfiguration({
    xAmzTarget:
      XAmzTargetDescribeRiskConfiguration.AwsCognitoIdentityProviderServiceDescribeRiskConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeRiskConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeRiskConfiguration({
    xAmzTarget:
      XAmzTargetDescribeRiskConfiguration.AwsCognitoIdentityProviderServiceDescribeRiskConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRiskConfiguration](src/models/xamz-target-describe-risk-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeRiskConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeRiskConfigurationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeRiskConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeRiskConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUserImportJob(request: AmazonCognitoIdentityProvider.DescribeUserImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a user import job. For more information about user CSV import, see Importing users from a CSV file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeUserImportJob({
    xAmzTarget: XAmzTargetDescribeUserImportJob.AwsCognitoIdentityProviderServiceDescribeUserImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeUserImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeUserImportJob({
    xAmzTarget: XAmzTargetDescribeUserImportJob.AwsCognitoIdentityProviderServiceDescribeUserImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUserImportJob](src/models/xamz-target-describe-user-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeUserImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeUserImportJobError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeUserImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUserPool(request: AmazonCognitoIdentityProvider.DescribeUserPoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns configuration information. This operation is useful when you want to inspect an existing user pool and programmatically replicate the configuration to another user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeUserPool({
    xAmzTarget: XAmzTargetDescribeUserPool.AwsCognitoIdentityProviderServiceDescribeUserPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeUserPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeUserPool({
    xAmzTarget: XAmzTargetDescribeUserPool.AwsCognitoIdentityProviderServiceDescribeUserPool,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUserPool](src/models/xamz-target-describe-user-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeUserPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeUserPoolError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeUserPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUserPoolClient(request: AmazonCognitoIdentityProvider.DescribeUserPoolClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given an app client ID, returns configuration information. This operation is useful when you want to inspect an existing app client and programmatically replicate the configuration to another app client. For more information about app clients, see App clients. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeUserPoolClient({
    xAmzTarget: XAmzTargetDescribeUserPoolClient.AwsCognitoIdentityProviderServiceDescribeUserPoolClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeUserPoolClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeUserPoolClient({
    xAmzTarget: XAmzTargetDescribeUserPoolClient.AwsCognitoIdentityProviderServiceDescribeUserPoolClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUserPoolClient](src/models/xamz-target-describe-user-pool-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeUserPoolClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeUserPoolClientError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeUserPoolClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUserPoolDomain(request: AmazonCognitoIdentityProvider.DescribeUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool domain name, returns information about the domain configuration. This operation doesn't return results when you query a prefix domain in a secondary Region. Prefix domains are Region-specific and can only be described in the Region where they were created. To describe a prefix domain for a replica user pool, make the request to the primary Region's endpoint. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.describeUserPoolDomain({
    xAmzTarget: XAmzTargetDescribeUserPoolDomain.AwsCognitoIdentityProviderServiceDescribeUserPoolDomain,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.DescribeUserPoolDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .describeUserPoolDomain({
    xAmzTarget: XAmzTargetDescribeUserPoolDomain.AwsCognitoIdentityProviderServiceDescribeUserPoolDomain,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUserPoolDomain](src/models/xamz-target-describe-user-pool-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.describeUserPoolDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.DescribeUserPoolDomainError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.describeUserPoolDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.DescribeUserPoolDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>forgetDevice(request: AmazonCognitoIdentityProvider.ForgetDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ForgetDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a device key, deletes a remembered device as the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.forgetDevice({
    xAmzTarget: XAmzTargetForgetDevice.AwsCognitoIdentityProviderServiceForgetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ForgetDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .forgetDevice({ xAmzTarget: XAmzTargetForgetDevice.AwsCognitoIdentityProviderServiceForgetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetForgetDevice](src/models/xamz-target-forget-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.forgetDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ForgetDeviceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.forgetDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ForgetDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>forgotPassword(request: AmazonCognitoIdentityProvider.ForgotPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ForgotPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a password-reset confirmation code to the email address or phone number of the requested username. The message delivery method is determined by the user's available attributes and the AccountRecoverySetting configuration of the user pool. For the Username parameter, you can use the username or an email, phone, or preferred username alias. If neither a verified phone number nor a verified email exists, Amazon Cognito responds with an InvalidParameterException error . If your app client has a client secret and you don't provide a SECRET_HASH parameter, this API returns NotAuthorizedException. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.forgotPassword({
    xAmzTarget: XAmzTargetForgotPassword.AwsCognitoIdentityProviderServiceForgotPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ForgotPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .forgotPassword({ xAmzTarget: XAmzTargetForgotPassword.AwsCognitoIdentityProviderServiceForgotPassword })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetForgotPassword](src/models/xamz-target-forgot-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.forgotPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ForgotPasswordError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.forgotPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ForgotPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCsvHeader(request: AmazonCognitoIdentityProvider.GetCsvHeaderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetCsvHeaderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, generates a comma-separated value (CSV) list populated with available user attributes in the user pool. This list is the header for the CSV file that determines the users in a user import job. Save the content of CSVHeader in the response as a .csv file and populate it with the usernames and attributes of users that you want to import. For more information about CSV user import, see Importing users from a CSV file. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getCsvHeader({
    xAmzTarget: XAmzTargetGetCsvHeader.AwsCognitoIdentityProviderServiceGetCsvHeader,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetCsvHeaderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getCsvHeader({ xAmzTarget: XAmzTargetGetCsvHeader.AwsCognitoIdentityProviderServiceGetCsvHeader })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCsvHeader](src/models/xamz-target-get-csv-header.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getCsvHeader(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetCsvHeaderError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getCsvHeader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetCsvHeaderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevice(request: AmazonCognitoIdentityProvider.GetDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a device key, returns information about a remembered device for the current user. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getDevice({
    xAmzTarget: XAmzTargetGetDevice.AwsCognitoIdentityProviderServiceGetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getDevice({ xAmzTarget: XAmzTargetGetDevice.AwsCognitoIdentityProviderServiceGetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDevice](src/models/xamz-target-get-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetDeviceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroup(request: AmazonCognitoIdentityProvider.GetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID and a group name, returns information about the user group. For more information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getGroup({
    xAmzTarget: XAmzTargetGetGroup.AwsCognitoIdentityProviderServiceGetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getGroup({ xAmzTarget: XAmzTargetGetGroup.AwsCognitoIdentityProviderServiceGetGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetGroup](src/models/xamz-target-get-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityProviderByIdentifier(request: AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the identifier of an identity provider (IdP), for example examplecorp, returns information about the user pool configuration for that IdP. For more information about IdPs, see Third-party IdP sign-in.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getIdentityProviderByIdentifier({
    xAmzTarget:
      XAmzTargetGetIdentityProviderByIdentifier.AwsCognitoIdentityProviderServiceGetIdentityProviderByIdentifier,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getIdentityProviderByIdentifier({
    xAmzTarget:
      XAmzTargetGetIdentityProviderByIdentifier.AwsCognitoIdentityProviderServiceGetIdentityProviderByIdentifier,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIdentityProviderByIdentifier](src/models/xamz-target-get-identity-provider-by-identifier.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getIdentityProviderByIdentifier(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getIdentityProviderByIdentifier(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogDeliveryConfiguration(request: AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns the logging configuration. User pools can export message-delivery error and threat-protection activity logs to external Amazon Web Services services. For more information, see Exporting user pool logs. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getLogDeliveryConfiguration({
    xAmzTarget:
      XAmzTargetGetLogDeliveryConfiguration.AwsCognitoIdentityProviderServiceGetLogDeliveryConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getLogDeliveryConfiguration({
    xAmzTarget:
      XAmzTargetGetLogDeliveryConfiguration.AwsCognitoIdentityProviderServiceGetLogDeliveryConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogDeliveryConfiguration](src/models/xamz-target-get-log-delivery-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getLogDeliveryConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getLogDeliveryConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSigningCertificate(request: AmazonCognitoIdentityProvider.GetSigningCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetSigningCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns the signing certificate for SAML 2.0 federation. Issued certificates are valid for 10 years from the date of issue. Amazon Cognito issues and assigns a new signing certificate annually. This renewal process returns a new value in the response to GetSigningCertificate, but doesn't invalidate the original certificate. For more information, see Signing SAML requests. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getSigningCertificate({
    xAmzTarget: XAmzTargetGetSigningCertificate.AwsCognitoIdentityProviderServiceGetSigningCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetSigningCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getSigningCertificate({
    xAmzTarget: XAmzTargetGetSigningCertificate.AwsCognitoIdentityProviderServiceGetSigningCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSigningCertificate](src/models/xamz-target-get-signing-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getSigningCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetSigningCertificateError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getSigningCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetSigningCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUiCustomization(request: AmazonCognitoIdentityProvider.GetUiCustomizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetUiCustomizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID or app client, returns information about classic hosted UI branding that you applied, if any. Returns user-pool level branding information if no app client branding is applied, or if you don't specify an app client ID. Returns an empty object if you haven't applied hosted UI branding to either the client or the user pool. For more information, see Hosted UI (classic) branding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getUiCustomization({
    xAmzTarget: XAmzTargetGetUiCustomization.AwsCognitoIdentityProviderServiceGetUiCustomization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetUiCustomizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getUiCustomization({
    xAmzTarget: XAmzTargetGetUiCustomization.AwsCognitoIdentityProviderServiceGetUiCustomization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUiCustomization](src/models/xamz-target-get-ui-customization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getUiCustomization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetUiCustomizationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getUiCustomization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetUiCustomizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUser(request: AmazonCognitoIdentityProvider.GetUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets user attributes and and MFA settings for the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getUser({
    xAmzTarget: XAmzTargetGetUser.AwsCognitoIdentityProviderServiceGetUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getUser({ xAmzTarget: XAmzTargetGetUser.AwsCognitoIdentityProviderServiceGetUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUser](src/models/xamz-target-get-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetUserError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserAttributeVerificationCode(request: AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given an attribute name, sends a user attribute verification code for the specified attribute name to the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getUserAttributeVerificationCode({
    xAmzTarget:
      XAmzTargetGetUserAttributeVerificationCode.AwsCognitoIdentityProviderServiceGetUserAttributeVerificationCode,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getUserAttributeVerificationCode({
    xAmzTarget:
      XAmzTargetGetUserAttributeVerificationCode.AwsCognitoIdentityProviderServiceGetUserAttributeVerificationCode,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserAttributeVerificationCode](src/models/xamz-target-get-user-attribute-verification-code.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getUserAttributeVerificationCode(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getUserAttributeVerificationCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserPoolMfaConfig(request: AmazonCognitoIdentityProvider.GetUserPoolMfaConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns configuration for sign-in with WebAuthn authenticators and for multi-factor authentication (MFA). This operation describes the following: The WebAuthn relying party (RP) ID and user-verification settings. The required, optional, or disabled state of MFA for all user pool users. The message templates for email and SMS MFA. The enabled or disabled state of time-based one-time password (TOTP) MFA. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.getUserPoolMfaConfig({
    xAmzTarget: XAmzTargetGetUserPoolMfaConfig.AwsCognitoIdentityProviderServiceGetUserPoolMfaConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .getUserPoolMfaConfig({
    xAmzTarget: XAmzTargetGetUserPoolMfaConfig.AwsCognitoIdentityProviderServiceGetUserPoolMfaConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserPoolMfaConfig](src/models/xamz-target-get-user-pool-mfa-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.getUserPoolMfaConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.getUserPoolMfaConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>globalSignOut(request: AmazonCognitoIdentityProvider.GlobalSignOutRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.GlobalSignOutError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation when your user signs out of your app. This results in the following behavior. Amazon Cognito no longer accepts token-authorized user operations that you authorize with a signed-out user's access tokens. For more information, see Using the Amazon Cognito user pools API and user pool endpoints. Amazon Cognito returns an Access Token has been revoked error when your app attempts to authorize a user pools API request with a revoked access token that contains the scope aws.cognito.signin.user.admin. Amazon Cognito no longer accepts a signed-out user's ID token in a GetId request to an identity pool with ServerSideTokenCheck enabled for its user pool IdP configuration in CognitoIdentityProvider. Amazon Cognito no longer accepts a signed-out user's refresh tokens in refresh requests. Other requests might be valid until your user's token expires. This operation doesn't clear the managed login session cookie. To clear the session for a user who signed in with managed login or the classic hosted UI, direct their browser session to the logout endpoint. Authorize this action with a si

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.globalSignOut({
    xAmzTarget: XAmzTargetGlobalSignOut.AwsCognitoIdentityProviderServiceGlobalSignOut,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.GlobalSignOutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .globalSignOut({ xAmzTarget: XAmzTargetGlobalSignOut.AwsCognitoIdentityProviderServiceGlobalSignOut })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGlobalSignOut](src/models/xamz-target-global-sign-out.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.globalSignOut(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.GlobalSignOutError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.globalSignOut(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.GlobalSignOutError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initiateAuth(request: AmazonCognitoIdentityProvider.InitiateAuthRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.InitiateAuthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult that contains the outcome of a successful authentication. You can't sign in a user with a federated IdP with InitiateAuth. For more information, see Authentication. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.initiateAuth({
    xAmzTarget: XAmzTargetInitiateAuth.AwsCognitoIdentityProviderServiceInitiateAuth,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.InitiateAuthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .initiateAuth({ xAmzTarget: XAmzTargetInitiateAuth.AwsCognitoIdentityProviderServiceInitiateAuth })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInitiateAuth](src/models/xamz-target-initiate-auth.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.initiateAuth(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.InitiateAuthError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.initiateAuth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.InitiateAuthError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevices(request: AmazonCognitoIdentityProvider.ListDevicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the devices that Amazon Cognito has registered to the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listDevices({
    xAmzTarget: XAmzTargetListDevices.AwsCognitoIdentityProviderServiceListDevices,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listDevices({ xAmzTarget: XAmzTargetListDevices.AwsCognitoIdentityProviderServiceListDevices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDevices](src/models/xamz-target-list-devices.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listDevices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListDevicesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListDevicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request: AmazonCognitoIdentityProvider.ListGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns user pool groups and their details. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listGroups({
    xAmzTarget: XAmzTargetListGroups.AwsCognitoIdentityProviderServiceListGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listGroups({ xAmzTarget: XAmzTargetListGroups.AwsCognitoIdentityProviderServiceListGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGroups](src/models/xamz-target-list-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListGroupsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentityProviders(request: AmazonCognitoIdentityProvider.ListIdentityProvidersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListIdentityProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns information about configured identity providers (IdPs). For more information about IdPs, see Third-party IdP sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listIdentityProviders({
    xAmzTarget: XAmzTargetListIdentityProviders.AwsCognitoIdentityProviderServiceListIdentityProviders,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListIdentityProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listIdentityProviders({
    xAmzTarget: XAmzTargetListIdentityProviders.AwsCognitoIdentityProviderServiceListIdentityProviders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIdentityProviders](src/models/xamz-target-list-identity-providers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listIdentityProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListIdentityProvidersError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listIdentityProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListIdentityProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceServers(request: AmazonCognitoIdentityProvider.ListResourceServersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListResourceServersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns all resource servers and their details. For more information about resource servers, see Access control with resource servers. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listResourceServers({
    xAmzTarget: XAmzTargetListResourceServers.AwsCognitoIdentityProviderServiceListResourceServers,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListResourceServersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listResourceServers({
    xAmzTarget: XAmzTargetListResourceServers.AwsCognitoIdentityProviderServiceListResourceServers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceServers](src/models/xamz-target-list-resource-servers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listResourceServers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListResourceServersError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listResourceServers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListResourceServersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource2(request: AmazonCognitoIdentityProvider.ListTagsForResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListTagsForResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see Tagging resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listTagsForResource2({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCognitoIdentityProviderServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListTagsForResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listTagsForResource2({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCognitoIdentityProviderServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listTagsForResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListTagsForResource2Error](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listTagsForResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListTagsForResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserImportJobs(request: AmazonCognitoIdentityProvider.ListUserImportJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListUserImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns user import jobs and their details. Import jobs are retained in user pool configuration so that you can stage, stop, start, review, and delete them. For more information about user import, see Importing users from a CSV file. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listUserImportJobs({
    xAmzTarget: XAmzTargetListUserImportJobs.AwsCognitoIdentityProviderServiceListUserImportJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListUserImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listUserImportJobs({
    xAmzTarget: XAmzTargetListUserImportJobs.AwsCognitoIdentityProviderServiceListUserImportJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserImportJobs](src/models/xamz-target-list-user-import-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listUserImportJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListUserImportJobsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listUserImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListUserImportJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserPoolClients(request: AmazonCognitoIdentityProvider.ListUserPoolClientsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListUserPoolClientsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, lists app clients. App clients are sets of rules for the access that you want a user pool to grant to one application. For more information, see App clients. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listUserPoolClients({
    xAmzTarget: XAmzTargetListUserPoolClients.AwsCognitoIdentityProviderServiceListUserPoolClients,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListUserPoolClientsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listUserPoolClients({
    xAmzTarget: XAmzTargetListUserPoolClients.AwsCognitoIdentityProviderServiceListUserPoolClients,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserPoolClients](src/models/xamz-target-list-user-pool-clients.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listUserPoolClients(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListUserPoolClientsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listUserPoolClients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListUserPoolClientsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserPools(request: AmazonCognitoIdentityProvider.ListUserPoolsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListUserPoolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists user pools and their details in the current Amazon Web Services account. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listUserPools({
    xAmzTarget: XAmzTargetListUserPools.AwsCognitoIdentityProviderServiceListUserPools,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListUserPoolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listUserPools({ xAmzTarget: XAmzTargetListUserPools.AwsCognitoIdentityProviderServiceListUserPools })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserPools](src/models/xamz-target-list-user-pools.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listUserPools(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListUserPoolsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listUserPools(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListUserPoolsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsers(request: AmazonCognitoIdentityProvider.ListUsersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID, returns a list of users and their basic details in a user pool. This operation is eventually consistent. You might experience a delay before results are up-to-date. To validate the existence or configuration of an individual user, use AdminGetUser. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listUsers({
    xAmzTarget: XAmzTargetListUsers.AwsCognitoIdentityProviderServiceListUsers,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listUsers({ xAmzTarget: XAmzTargetListUsers.AwsCognitoIdentityProviderServiceListUsers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUsers](src/models/xamz-target-list-users.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listUsers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListUsersError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListUsersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsersInGroup(request: AmazonCognitoIdentityProvider.ListUsersInGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ListUsersInGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool ID and a group name, returns a list of users in the group. For more information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.listUsersInGroup({
    xAmzTarget: XAmzTargetListUsersInGroup.AwsCognitoIdentityProviderServiceListUsersInGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ListUsersInGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .listUsersInGroup({
    xAmzTarget: XAmzTargetListUsersInGroup.AwsCognitoIdentityProviderServiceListUsersInGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUsersInGroup](src/models/xamz-target-list-users-in-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.listUsersInGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ListUsersInGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.listUsersInGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ListUsersInGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resendConfirmationCode(request: AmazonCognitoIdentityProvider.ResendConfirmationCodeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.ResendConfirmationCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resends the code that confirms a new account for a user who has signed up in your user pool. Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes property of your user pool. When you prompt new users for the confirmation code, include a "Resend code" option that generates a call to this API operation. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.resendConfirmationCode({
    xAmzTarget: XAmzTargetResendConfirmationCode.AwsCognitoIdentityProviderServiceResendConfirmationCode,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.ResendConfirmationCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .resendConfirmationCode({
    xAmzTarget: XAmzTargetResendConfirmationCode.AwsCognitoIdentityProviderServiceResendConfirmationCode,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResendConfirmationCode](src/models/xamz-target-resend-confirmation-code.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.resendConfirmationCode(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.ResendConfirmationCodeError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.resendConfirmationCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.ResendConfirmationCodeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>respondToAuthChallenge(request: AmazonCognitoIdentityProvider.RespondToAuthChallengeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.RespondToAuthChallengeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. A RespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. For more information about custom authentication challenges, see Custom authentication challenge Lambda triggers. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.respondToAuthChallenge({
    xAmzTarget: XAmzTargetRespondToAuthChallenge.AwsCognitoIdentityProviderServiceRespondToAuthChallenge,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.RespondToAuthChallengeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .respondToAuthChallenge({
    xAmzTarget: XAmzTargetRespondToAuthChallenge.AwsCognitoIdentityProviderServiceRespondToAuthChallenge,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRespondToAuthChallenge](src/models/xamz-target-respond-to-auth-challenge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.respondToAuthChallenge(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.RespondToAuthChallengeError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.respondToAuthChallenge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.RespondToAuthChallengeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeToken(request: AmazonCognitoIdentityProvider.RevokeTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.RevokeTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.revokeToken({
    xAmzTarget: XAmzTargetRevokeToken.AwsCognitoIdentityProviderServiceRevokeToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.RevokeTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .revokeToken({ xAmzTarget: XAmzTargetRevokeToken.AwsCognitoIdentityProviderServiceRevokeToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRevokeToken](src/models/xamz-target-revoke-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.revokeToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.RevokeTokenError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.revokeToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.RevokeTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setLogDeliveryConfiguration(request: AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets up or modifies the logging configuration of a user pool. User pools can export user notification logs and, when threat protection is active, user-activity logs. For more information, see Exporting user pool logs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setLogDeliveryConfiguration({
    xAmzTarget:
      XAmzTargetSetLogDeliveryConfiguration.AwsCognitoIdentityProviderServiceSetLogDeliveryConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setLogDeliveryConfiguration({
    xAmzTarget:
      XAmzTargetSetLogDeliveryConfiguration.AwsCognitoIdentityProviderServiceSetLogDeliveryConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetLogDeliveryConfiguration](src/models/xamz-target-set-log-delivery-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setLogDeliveryConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setLogDeliveryConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setRiskConfiguration(request: AmazonCognitoIdentityProvider.SetRiskConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetRiskConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures threat protection for a user pool or app client. Sets configuration for the following. Responses to risks with adaptive authentication Responses to vulnerable passwords with compromised-credentials detection Notifications to users who have had risky activity detected IP-address denylist and allowlist To set the risk configuration for the user pool to defaults, send this request with only the UserPoolId parameter. To reset the threat protection settings of an app client to be inherited from the user pool, send UserPoolId and ClientId parameters only. To change threat protection to audit-only or off, update the value of UserPoolAddOns in an UpdateUserPool request. To activate this setting, your user pool must be on the Plus tier. In secondary regions for user pools with multi-region replication, only the SourceARN and From attributes of NotifyConfiguration can be modified to configure region-specific SES integration. All other risk configuration settings must match the existing values to maintain consistency across replicas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setRiskConfiguration({
    xAmzTarget: XAmzTargetSetRiskConfiguration.AwsCognitoIdentityProviderServiceSetRiskConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetRiskConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setRiskConfiguration({
    xAmzTarget: XAmzTargetSetRiskConfiguration.AwsCognitoIdentityProviderServiceSetRiskConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetRiskConfiguration](src/models/xamz-target-set-risk-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setRiskConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetRiskConfigurationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setRiskConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetRiskConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUiCustomization(request: AmazonCognitoIdentityProvider.SetUiCustomizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetUiCustomizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures UI branding settings for domains with the hosted UI (classic) branding version. Your user pool must have a domain. Configure a domain with . Set the default configuration for all clients with a ClientId of ALL. When the ClientId value is an app client ID, the settings you pass in this request apply to that app client and override the default ALL configuration. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setUiCustomization({
    xAmzTarget: XAmzTargetSetUiCustomization.AwsCognitoIdentityProviderServiceSetUiCustomization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetUiCustomizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setUiCustomization({
    xAmzTarget: XAmzTargetSetUiCustomization.AwsCognitoIdentityProviderServiceSetUiCustomization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUiCustomization](src/models/xamz-target-set-ui-customization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setUiCustomization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetUiCustomizationError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setUiCustomization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetUiCustomizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUserMfaPreference(request: AmazonCognitoIdentityProvider.SetUserMfaPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetUserMfaPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito us

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setUserMfaPreference({
    xAmzTarget: XAmzTargetSetUserMfaPreference.AwsCognitoIdentityProviderServiceSetUserMfaPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetUserMfaPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setUserMfaPreference({
    xAmzTarget: XAmzTargetSetUserMfaPreference.AwsCognitoIdentityProviderServiceSetUserMfaPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUserMfaPreference](src/models/xamz-target-set-user-mfa-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setUserMfaPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetUserMfaPreferenceError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setUserMfaPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetUserMfaPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUserPoolMfaConfig(request: AmazonCognitoIdentityProvider.SetUserPoolMfaConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets user pool multi-factor authentication (MFA) and passkey configuration. For more information about user pool MFA, see Adding MFA. For more information about WebAuthn passkeys see Authentication flows. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see SMS message settings for Amazon Cognito user pools in the Amazon Cognito Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setUserPoolMfaConfig({
    xAmzTarget: XAmzTargetSetUserPoolMfaConfig.AwsCognitoIdentityProviderServiceSetUserPoolMfaConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setUserPoolMfaConfig({
    xAmzTarget: XAmzTargetSetUserPoolMfaConfig.AwsCognitoIdentityProviderServiceSetUserPoolMfaConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUserPoolMfaConfig](src/models/xamz-target-set-user-pool-mfa-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setUserPoolMfaConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setUserPoolMfaConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUserSettings(request: AmazonCognitoIdentityProvider.SetUserSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SetUserSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token or email MFA. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.setUserSettings({
    xAmzTarget: XAmzTargetSetUserSettings.AwsCognitoIdentityProviderServiceSetUserSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SetUserSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .setUserSettings({ xAmzTarget: XAmzTargetSetUserSettings.AwsCognitoIdentityProviderServiceSetUserSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUserSettings](src/models/xamz-target-set-user-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.setUserSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SetUserSettingsError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.setUserSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SetUserSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>signUp(request: AmazonCognitoIdentityProvider.SignUpRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.SignUpError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a user with an app client and requests a user name, password, and user attributes in the user pool. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to v

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.signUp({
    xAmzTarget: XAmzTargetSignUp.AwsCognitoIdentityProviderServiceSignUp,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.SignUpError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .signUp({ xAmzTarget: XAmzTargetSignUp.AwsCognitoIdentityProviderServiceSignUp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSignUp](src/models/xamz-target-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.signUp(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.SignUpError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.signUp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.SignUpError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startUserImportJob(request: AmazonCognitoIdentityProvider.StartUserImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.StartUserImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Instructs your user pool to start importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.startUserImportJob({
    xAmzTarget: XAmzTargetStartUserImportJob.AwsCognitoIdentityProviderServiceStartUserImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.StartUserImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .startUserImportJob({
    xAmzTarget: XAmzTargetStartUserImportJob.AwsCognitoIdentityProviderServiceStartUserImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartUserImportJob](src/models/xamz-target-start-user-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.startUserImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.StartUserImportJobError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.startUserImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.StartUserImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopUserImportJob(request: AmazonCognitoIdentityProvider.StopUserImportJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.StopUserImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Instructs your user pool to stop a running job that's importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.stopUserImportJob({
    xAmzTarget: XAmzTargetStopUserImportJob.AwsCognitoIdentityProviderServiceStopUserImportJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.StopUserImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .stopUserImportJob({
    xAmzTarget: XAmzTargetStopUserImportJob.AwsCognitoIdentityProviderServiceStopUserImportJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopUserImportJob](src/models/xamz-target-stop-user-import-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.stopUserImportJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.StopUserImportJobError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.stopUserImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.StopUserImportJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: AmazonCognitoIdentityProvider.TagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria. Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of a user pool, one for testing and another for production, you might assign an Environment tag key to both user pools. The value of this key might be Test for one user pool, and Production for the other. Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your user pools. In an Identity and Access Management policy, you can constrain permissions for user pools based on specific tags or tag values. You can use this action up to 5 times per second, per account. A user pool can have as many as 50 tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.tagResource2({
    xAmzTarget: XAmzTargetTagResource.AwsCognitoIdentityProviderServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .tagResource2({ xAmzTarget: XAmzTargetTagResource.AwsCognitoIdentityProviderServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.tagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.TagResource2Error](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.TagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: AmazonCognitoIdentityProvider.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given tag IDs that you previously assigned to a user pool, removes them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.untagResource2({
    xAmzTarget: XAmzTargetUntagResource.AwsCognitoIdentityProviderServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .untagResource2({ xAmzTarget: XAmzTargetUntagResource.AwsCognitoIdentityProviderServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.untagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UntagResource2Error](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UntagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAuthEventFeedback(request: AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the feedback for an authentication event generated by threat protection features. The user's response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. This operation requires a FeedbackToken that Amazon Cognito generates and adds to notification emails when users have potentially suspicious authentication events. Users invoke this operation when they select the link that corresponds to {one-click-link-valid} or {one-click-link-invalid} in your notification template. Because FeedbackToken is a required parameter, you can't make requests to UpdateAuthEventFeedback without the contents of the notification email message. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amaz

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateAuthEventFeedback({
    xAmzTarget: XAmzTargetUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceUpdateAuthEventFeedback,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateAuthEventFeedback({
    xAmzTarget: XAmzTargetUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceUpdateAuthEventFeedback,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAuthEventFeedback](src/models/xamz-target-update-auth-event-feedback.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateAuthEventFeedback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateAuthEventFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeviceStatus(request: AmazonCognitoIdentityProvider.UpdateDeviceStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateDeviceStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a the currently signed-in user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateDeviceStatus({
    xAmzTarget: XAmzTargetUpdateDeviceStatus.AwsCognitoIdentityProviderServiceUpdateDeviceStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateDeviceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateDeviceStatus({
    xAmzTarget: XAmzTargetUpdateDeviceStatus.AwsCognitoIdentityProviderServiceUpdateDeviceStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDeviceStatus](src/models/xamz-target-update-device-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateDeviceStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateDeviceStatusError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateDeviceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateDeviceStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroup(request: AmazonCognitoIdentityProvider.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the name of a user pool group, updates any of the properties for precedence, IAM role, or description. For more information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateGroup({
    xAmzTarget: XAmzTargetUpdateGroup.AwsCognitoIdentityProviderServiceUpdateGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateGroup({ xAmzTarget: XAmzTargetUpdateGroup.AwsCognitoIdentityProviderServiceUpdateGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGroup](src/models/xamz-target-update-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateGroupError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdentityProvider(request: AmazonCognitoIdentityProvider.UpdateIdentityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateIdentityProvider({
    xAmzTarget: XAmzTargetUpdateIdentityProvider.AwsCognitoIdentityProviderServiceUpdateIdentityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateIdentityProvider({
    xAmzTarget: XAmzTargetUpdateIdentityProvider.AwsCognitoIdentityProviderServiceUpdateIdentityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateIdentityProvider](src/models/xamz-target-update-identity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateIdentityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateIdentityProviderError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateIdentityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResourceServer(request: AmazonCognitoIdentityProvider.UpdateResourceServerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateResourceServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name and scopes of a resource server. All other fields are read-only. For more information about resource servers, see Access control with resource servers. If you don't provide a value for an attribute, it is set to the default value. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateResourceServer({
    xAmzTarget: XAmzTargetUpdateResourceServer.AwsCognitoIdentityProviderServiceUpdateResourceServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateResourceServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateResourceServer({
    xAmzTarget: XAmzTargetUpdateResourceServer.AwsCognitoIdentityProviderServiceUpdateResourceServer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateResourceServer](src/models/xamz-target-update-resource-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateResourceServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateResourceServerError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateResourceServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateResourceServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserAttributes(request: AmazonCognitoIdentityProvider.UpdateUserAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the currently signed-in user's attributes. To delete an attribute from the user, submit the attribute in your API request with a blank value. For custom attributes, you must add a custom: prefix to the attribute name, for example custom:department. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activ

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateUserAttributes({
    xAmzTarget: XAmzTargetUpdateUserAttributes.AwsCognitoIdentityProviderServiceUpdateUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateUserAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateUserAttributes({
    xAmzTarget: XAmzTargetUpdateUserAttributes.AwsCognitoIdentityProviderServiceUpdateUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUserAttributes](src/models/xamz-target-update-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateUserAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateUserAttributesError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateUserAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserPool(request: AmazonCognitoIdentityProvider.UpdateUserPoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of a user pool. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your user pool, modified to include the changes that you want to make. If you don't provide a value for an attribute, Amazon Cognito sets it to its default value. In secondary regions for user pools with multi-region replication, regional configurations for email, SMS, Lambda functions, and tags can be updated. Both global and regional settings must be provided as inputs, with global settings required to match existing values to maintain consistency across replicas. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateUserPool({
    xAmzTarget: XAmzTargetUpdateUserPool.AwsCognitoIdentityProviderServiceUpdateUserPool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateUserPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateUserPool({ xAmzTarget: XAmzTargetUpdateUserPool.AwsCognitoIdentityProviderServiceUpdateUserPool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUserPool](src/models/xamz-target-update-user-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateUserPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateUserPoolError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateUserPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserPoolClient(request: AmazonCognitoIdentityProvider.UpdateUserPoolClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a user pool app client ID, updates the configuration. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your app client, modified to include the changes that you want to make. If you don't provide a value for an attribute, Amazon Cognito sets it to its default value. Unlike app clients created in the console, Amazon Cognito doesn't automatically assign a branding style to app clients that you configure with this API operation. Managed login and classic hosted UI pages aren't available for your client until after you apply a branding style. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateUserPoolClient({
    xAmzTarget: XAmzTargetUpdateUserPoolClient.AwsCognitoIdentityProviderServiceUpdateUserPoolClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateUserPoolClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateUserPoolClient({
    xAmzTarget: XAmzTargetUpdateUserPoolClient.AwsCognitoIdentityProviderServiceUpdateUserPoolClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUserPoolClient](src/models/xamz-target-update-user-pool-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateUserPoolClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateUserPoolClientError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateUserPoolClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserPoolDomain(request: AmazonCognitoIdentityProvider.UpdateUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation updates the branding version for user pool domains between 1 for hosted UI (classic) and 2 for managed login. It also updates the SSL certificate for user pool custom domains. Changes to the domain branding version take up to one minute to take effect for a prefix domain and up to five minutes for a custom domain. This operation doesn't change the name of your user pool domain. To change your domain, delete it with DeleteUserPoolDomain and create a new domain with CreateUserPoolDomain. You can pass the ARN of a new Certificate Manager certificate in this request. Typically, ACM certificates automatically renew and you user pool can continue to use the same ARN. But if you generate a new certificate for your custom domain name, replace the original configuration with the new ARN in this request. ACM certificates for custom domains must be in the US East (N. Virginia) Amazon Web Services Region. After you submit your request, Amazon Cognito requires up to 1 hour to distribute your new certificate to your custom domain. For more information about adding

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.updateUserPoolDomain({
    xAmzTarget: XAmzTargetUpdateUserPoolDomain.AwsCognitoIdentityProviderServiceUpdateUserPoolDomain,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.UpdateUserPoolDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .updateUserPoolDomain({
    xAmzTarget: XAmzTargetUpdateUserPoolDomain.AwsCognitoIdentityProviderServiceUpdateUserPoolDomain,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUserPoolDomain](src/models/xamz-target-update-user-pool-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.updateUserPoolDomain(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.UpdateUserPoolDomainError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.updateUserPoolDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.UpdateUserPoolDomainError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifySoftwareToken(request: AmazonCognitoIdentityProvider.VerifySoftwareTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.VerifySoftwareTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers the current user's time-based one-time password (TOTP) authenticator with a code generated in their authenticator app from a private key that's supplied by your user pool. Marks the user's software token MFA status as "verified" if successful. The request takes an access token or a session string, but not both. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.verifySoftwareToken({
    xAmzTarget: XAmzTargetVerifySoftwareToken.AwsCognitoIdentityProviderServiceVerifySoftwareToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.VerifySoftwareTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .verifySoftwareToken({
    xAmzTarget: XAmzTargetVerifySoftwareToken.AwsCognitoIdentityProviderServiceVerifySoftwareToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifySoftwareToken](src/models/xamz-target-verify-software-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.verifySoftwareToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.VerifySoftwareTokenError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.verifySoftwareToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.VerifySoftwareTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyUserAttribute(request: AmazonCognitoIdentityProvider.VerifyUserAttributeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCognitoIdentityProvider.VerifyUserAttributeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a verification code for a signed-in user who has added or changed a value of an auto-verified attribute. When successful, the user's attribute becomes verified and the attribute email_verified or phone_number_verified becomes true. If your user pool requires verification before Amazon Cognito updates the attribute value, this operation updates the affected attribute to its pending value. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCognitoIdentityProvider.verifyUserAttribute({
    xAmzTarget: XAmzTargetVerifyUserAttribute.AwsCognitoIdentityProviderServiceVerifyUserAttribute,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCognitoIdentityProvider.VerifyUserAttributeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCognitoIdentityProvider
  .verifyUserAttribute({
    xAmzTarget: XAmzTargetVerifyUserAttribute.AwsCognitoIdentityProviderServiceVerifyUserAttribute,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyUserAttribute](src/models/xamz-target-verify-user-attribute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCognitoIdentityProvider.verifyUserAttribute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCognitoIdentityProvider.VerifyUserAttributeError](src/resources/amazon-cognito-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCognitoIdentityProvider.verifyUserAttribute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCognitoIdentityProvider.VerifyUserAttributeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Datasets

> Source: [Datasets](src/resources/datasets.ts)

<details>
<summary><code>deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException. This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.deleteDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DeleteDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets
  .deleteDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>datasetName</code> | <code>string</code> | A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.deleteDataset(request)`

- **OnSuccess**: <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DeleteDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.deleteDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code>, with `result.value` of type <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.describeDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DescribeDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets
  .describeDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>datasetName</code> | <code>string</code> | A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.describeDataset(request)`

- **OnSuccess**: <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DescribeDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.describeDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code>, with `result.value` of type <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasets(request: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. ListDatasets can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use the Cognito Identity credentials to make this API call. ListDatasets The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 15225768-209f-4078-aaed-7494ace9f2db X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListDatasets HOST: cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T215640Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= { "Operation": "com.amazonaws.cognito.sync.model#ListDatasets", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID", "MaxResults": "3" } } 1.1 200 OK x-amzn-requestid: 15225768-209f-4078-aaed-7494ace9f2db, 15225768-209f-4078-aaed-7494ace9f2db content-type: app

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.listDatasets({
    identityPoolId: "some example string",
    identityId: "some example string",
  });
  // TODO: Handle 'response' of type ListDatasetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.ListDatasetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets
  .listDatasets({ identityPoolId: "some example string", identityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>nextToken?</code> | <code>string</code> | A pagination token for obtaining the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.listDatasets(request)`

- **OnSuccess**: <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: throws <code>[Datasets.ListDatasetsError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.listDatasets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code>, with `result.value` of type <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRecords(request: Datasets.UpdateRecordsRequest, options?: RequestOptions): ApiPromise&lt;UpdateRecordsResponse, Datasets.UpdateRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts updates to records and adds and deletes records for a dataset and user. The sync count in the record patch is your last known sync count for that record. The server will reject an UpdateRecords request with a ResourceConflictException if you try to patch a record with a new value but a stale sync count.For example, if the sync count on the server is 5 for a key called highScore and you try and submit a new highScore with sync count of 4, the request will be rejected. To obtain the current sync count for a record, call ListRecords. On a successful update of the record, the response returns the new sync count for that record. You should present that sync count the next time you try to update that same record. When the record does not exist, specify the sync count as 0. This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.updateRecords({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRecordsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.UpdateRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets
  .updateRecords({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRecordsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>datasetName</code> | <code>string</code> | A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot). |
| <code>xAmzClientContext?</code> | <code>string</code> | Intended to supply a device ID that will populate the lastModifiedBy field referenced in other methods. The ClientContext field is not yet implemented. |
| <code>body?</code> | <code>[IdentitypoolsIdentitiesDatasetsDatasetNameRequest](src/models/identitypools-identities-datasets-dataset-name-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.updateRecords(request)`

- **OnSuccess**: <code>[UpdateRecordsResponse](src/models/update-records-response.ts)</code>
- **OnError**: throws <code>[Datasets.UpdateRecordsError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.updateRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRecordsResponse, Datasets.UpdateRecordsError&gt;</code>, with `result.value` of type <code>[UpdateRecordsResponse](src/models/update-records-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ManagedLoginBranding

> Source: [ManagedLoginBranding](src/resources/managed-login-branding.ts)

<details>
<summary><code>createManagedLoginBranding(request: ManagedLoginBranding.CreateManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ManagedLoginBranding.CreateManagedLoginBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new set of branding settings for a user pool style and associates it with an app client. This operation is the programmatic option for the creation of a new style in the branding editor. Provides values for UI customization in a Settings JSON object and image files in an Assets array. To send the JSON object Document type parameter in Settings, you might need to update to the most recent version of your Amazon Web Services SDK. To create a new style with default settings, set UseCognitoProvidedValues to true and don't provide values for any other options. This operation has a 2-megabyte request-size limit and include the CSS settings and image assets for your app client. Your branding settings might exceed 2MB in size. Amazon Cognito doesn't require that you pass all parameters in one request and preserves existing style settings that you don't specify. If your request is larger than 2MB, separate it into multiple requests, each with a size smaller than the limit. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedLoginBranding.createManagedLoginBranding({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi.AwsCognitoIdentityProviderServiceCreateManagedLoginBranding,
  });
} catch (err) {
  // TODO: Handle 'err' of type ManagedLoginBranding.CreateManagedLoginBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedLoginBranding
  .createManagedLoginBranding({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi.AwsCognitoIdentityProviderServiceCreateManagedLoginBranding,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi](src/models/xamz-target-amazon-cognito-identity-provider-managed-login-branding-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedLoginBranding.createManagedLoginBranding(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ManagedLoginBranding.CreateManagedLoginBrandingError](src/resources/managed-login-branding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedLoginBranding.createManagedLoginBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ManagedLoginBranding.CreateManagedLoginBrandingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteManagedLoginBranding(request: ManagedLoginBranding.DeleteManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ManagedLoginBranding.DeleteManagedLoginBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a managed login branding style. When you delete a style, you delete the branding association for an app client. When an app client doesn't have a style assigned, your managed login pages for that app client are nonfunctional until you create a new style or switch the domain branding version. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedLoginBranding.deleteManagedLoginBranding({
    xAmzTarget:
      XAmzTargetDeleteManagedLoginBranding.AwsCognitoIdentityProviderServiceDeleteManagedLoginBranding,
  });
} catch (err) {
  // TODO: Handle 'err' of type ManagedLoginBranding.DeleteManagedLoginBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedLoginBranding
  .deleteManagedLoginBranding({
    xAmzTarget:
      XAmzTargetDeleteManagedLoginBranding.AwsCognitoIdentityProviderServiceDeleteManagedLoginBranding,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteManagedLoginBranding](src/models/xamz-target-delete-managed-login-branding.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedLoginBranding.deleteManagedLoginBranding(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ManagedLoginBranding.DeleteManagedLoginBrandingError](src/resources/managed-login-branding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedLoginBranding.deleteManagedLoginBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ManagedLoginBranding.DeleteManagedLoginBrandingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeManagedLoginBranding(request: ManagedLoginBranding.DescribeManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ManagedLoginBranding.DescribeManagedLoginBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the ID of a managed login branding style, returns detailed information about the style.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedLoginBranding.describeManagedLoginBranding({
    xAmzTarget:
      XAmzTargetDescribeManagedLoginBranding.AwsCognitoIdentityProviderServiceDescribeManagedLoginBranding,
  });
} catch (err) {
  // TODO: Handle 'err' of type ManagedLoginBranding.DescribeManagedLoginBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedLoginBranding
  .describeManagedLoginBranding({
    xAmzTarget:
      XAmzTargetDescribeManagedLoginBranding.AwsCognitoIdentityProviderServiceDescribeManagedLoginBranding,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeManagedLoginBranding](src/models/xamz-target-describe-managed-login-branding.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedLoginBranding.describeManagedLoginBranding(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ManagedLoginBranding.DescribeManagedLoginBrandingError](src/resources/managed-login-branding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedLoginBranding.describeManagedLoginBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ManagedLoginBranding.DescribeManagedLoginBrandingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeManagedLoginBrandingByClient(request: ManagedLoginBranding.DescribeManagedLoginBrandingByClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ManagedLoginBranding.DescribeManagedLoginBrandingByClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the ID of a user pool app client, returns detailed information about the style assigned to the app client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedLoginBranding.describeManagedLoginBrandingByClient({
    xAmzTarget:
      XAmzTargetDescribeManagedLoginBrandingByClient.AwsCognitoIdentityProviderServiceDescribeManagedLoginBrandingByClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type ManagedLoginBranding.DescribeManagedLoginBrandingByClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedLoginBranding
  .describeManagedLoginBrandingByClient({
    xAmzTarget:
      XAmzTargetDescribeManagedLoginBrandingByClient.AwsCognitoIdentityProviderServiceDescribeManagedLoginBrandingByClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeManagedLoginBrandingByClient](src/models/xamz-target-describe-managed-login-branding-by-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedLoginBranding.describeManagedLoginBrandingByClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ManagedLoginBranding.DescribeManagedLoginBrandingByClientError](src/resources/managed-login-branding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedLoginBranding.describeManagedLoginBrandingByClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ManagedLoginBranding.DescribeManagedLoginBrandingByClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateManagedLoginBranding(request: ManagedLoginBranding.UpdateManagedLoginBrandingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ManagedLoginBranding.UpdateManagedLoginBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures the branding settings for a user pool style. This operation is the programmatic option for the configuration of a style in the branding editor. Provides values for UI customization in a Settings JSON object and image files in an Assets array. This operation has a 2-megabyte request-size limit and include the CSS settings and image assets for your app client. Your branding settings might exceed 2MB in size. Amazon Cognito doesn't require that you pass all parameters in one request and preserves existing style settings that you don't specify. If your request is larger than 2MB, separate it into multiple requests, each with a size smaller than the limit. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedLoginBranding.updateManagedLoginBranding({
    xAmzTarget:
      XAmzTargetUpdateManagedLoginBranding.AwsCognitoIdentityProviderServiceUpdateManagedLoginBranding,
  });
} catch (err) {
  // TODO: Handle 'err' of type ManagedLoginBranding.UpdateManagedLoginBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedLoginBranding
  .updateManagedLoginBranding({
    xAmzTarget:
      XAmzTargetUpdateManagedLoginBranding.AwsCognitoIdentityProviderServiceUpdateManagedLoginBranding,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateManagedLoginBranding](src/models/xamz-target-update-managed-login-branding.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedLoginBranding.updateManagedLoginBranding(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ManagedLoginBranding.UpdateManagedLoginBrandingError](src/resources/managed-login-branding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedLoginBranding.updateManagedLoginBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ManagedLoginBranding.UpdateManagedLoginBrandingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>adminAddUserToGroup2(request: Operations.AdminAddUserToGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminAddUserToGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a user to a group. A user who is in a group can present a preferred-role claim to an identity pool, and populates a cognito:groups claim to their access and identity tokens. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminAddUserToGroup2({
    xAmzTarget: XAmzTargetAdminAddUserToGroup.AwsCognitoIdentityProviderServiceAdminAddUserToGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminAddUserToGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminAddUserToGroup2({
    xAmzTarget: XAmzTargetAdminAddUserToGroup.AwsCognitoIdentityProviderServiceAdminAddUserToGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminAddUserToGroup](src/models/xamz-target-admin-add-user-to-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminAddUserToGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminAddUserToGroup2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminAddUserToGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminAddUserToGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminConfirmSignUp2(request: Operations.AdminConfirmSignUp2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminConfirmSignUp2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms user sign-up as an administrator. This request sets a user account active in a user pool that requires confirmation of new user accounts before they can sign in. You can configure your user pool to not send confirmation codes to new users and instead confirm them with this API operation on the back end. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints To configure your user pool to require administrative confirmation of users, set AllowAdminCreateUserOnly to true in a CreateUserPool or UpdateUserPool request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminConfirmSignUp2({
    xAmzTarget: XAmzTargetAdminConfirmSignUp.AwsCognitoIdentityProviderServiceAdminConfirmSignUp,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminConfirmSignUp2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminConfirmSignUp2({
    xAmzTarget: XAmzTargetAdminConfirmSignUp.AwsCognitoIdentityProviderServiceAdminConfirmSignUp,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminConfirmSignUp](src/models/xamz-target-admin-confirm-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminConfirmSignUp2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminConfirmSignUp2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminConfirmSignUp2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminConfirmSignUp2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminCreateUser2(request: Operations.AdminCreateUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminCreateUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new user in the specified user pool. If MessageAction isn't set, the default is to send a welcome message via email or phone (SMS). This message is based on a template that you configured in your call to create or update a user pool. This template includes your custom sign-up instructions and placeholders for user name and temporary password. Alternatively, you can call AdminCreateUser with SUPPRESS for the MessageAction parameter, and Amazon Cognito won't send any email. In either case, if the user has a password, they will be in the FORCE_CHANGE_PASSWORD state until they sign in and set their password. Your invitation message template must have the {####} password placeholder if your users have passwords. If your template doesn't have this placeholder, Amazon Cognito doesn't deliver the invitation message. In this case, you must update your message template and resend the password with a new AdminCreateUser request with a MessageAction value of RESEND. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text mess

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminCreateUser2({
    xAmzTarget: XAmzTargetAdminCreateUser.AwsCognitoIdentityProviderServiceAdminCreateUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminCreateUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminCreateUser2({
    xAmzTarget: XAmzTargetAdminCreateUser.AwsCognitoIdentityProviderServiceAdminCreateUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminCreateUser](src/models/xamz-target-admin-create-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminCreateUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminCreateUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminCreateUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminCreateUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDeleteSoftwareToken(request: Operations.AdminDeleteSoftwareTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminDeleteSoftwareTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user's registered time-based one-time password (TOTP) multi-factor authentication (MFA) factor, also known as a software token. After this operation, the user can no longer sign in with TOTP MFA, and can register a new TOTP factor with AssociateSoftwareToken. Use this operation when a user loses access to their TOTP-generating device, for example, a lost or reset phone, and needs to register a new one. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminDeleteSoftwareToken({
    xAmzTarget: XAmzTargetAdminDeleteSoftwareToken.AwsCognitoIdentityProviderServiceAdminDeleteSoftwareToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminDeleteSoftwareTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminDeleteSoftwareToken({
    xAmzTarget: XAmzTargetAdminDeleteSoftwareToken.AwsCognitoIdentityProviderServiceAdminDeleteSoftwareToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDeleteSoftwareToken](src/models/xamz-target-admin-delete-software-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminDeleteSoftwareToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminDeleteSoftwareTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminDeleteSoftwareToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminDeleteSoftwareTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDeleteUser2(request: Operations.AdminDeleteUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminDeleteUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user profile in your user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminDeleteUser2({
    xAmzTarget: XAmzTargetAdminDeleteUser.AwsCognitoIdentityProviderServiceAdminDeleteUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminDeleteUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminDeleteUser2({
    xAmzTarget: XAmzTargetAdminDeleteUser.AwsCognitoIdentityProviderServiceAdminDeleteUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDeleteUser](src/models/xamz-target-admin-delete-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminDeleteUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminDeleteUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminDeleteUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminDeleteUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDeleteUserAttributes2(request: Operations.AdminDeleteUserAttributes2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminDeleteUserAttributes2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes attribute values from a user. This operation doesn't affect tokens for existing user sessions. The next ID token that the user receives will no longer have the deleted attributes. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminDeleteUserAttributes2({
    xAmzTarget:
      XAmzTargetAdminDeleteUserAttributes.AwsCognitoIdentityProviderServiceAdminDeleteUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminDeleteUserAttributes2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminDeleteUserAttributes2({
    xAmzTarget:
      XAmzTargetAdminDeleteUserAttributes.AwsCognitoIdentityProviderServiceAdminDeleteUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDeleteUserAttributes](src/models/xamz-target-admin-delete-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminDeleteUserAttributes2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminDeleteUserAttributes2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminDeleteUserAttributes2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminDeleteUserAttributes2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDisableProviderForUser2(request: Operations.AdminDisableProviderForUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminDisableProviderForUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked DestinationUser, the user must create a new user account. The value of ProviderName must match the name of a user pool IdP. To deactivate a local user, set ProviderName to Cognito and the ProviderAttributeName to Cognito_Subject. The ProviderAttributeValue must be user's local username. The ProviderAttributeName must always be Cognito_Subject for social IdPs. The ProviderAttributeValue must always be the exact subject that was used when the user was originally linked as a source user. For de-linking a SAML identity, there are two scenarios. If the linked identity has not yet been used to sign in, the ProviderAttributeName and ProviderAttributeValue must be the same values that were used for the SourceUser when the identities

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminDisableProviderForUser2({
    xAmzTarget:
      XAmzTargetAdminDisableProviderForUser.AwsCognitoIdentityProviderServiceAdminDisableProviderForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminDisableProviderForUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminDisableProviderForUser2({
    xAmzTarget:
      XAmzTargetAdminDisableProviderForUser.AwsCognitoIdentityProviderServiceAdminDisableProviderForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDisableProviderForUser](src/models/xamz-target-admin-disable-provider-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminDisableProviderForUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminDisableProviderForUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminDisableProviderForUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminDisableProviderForUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminDisableUser2(request: Operations.AdminDisableUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminDisableUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to ListUsers API requests. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminDisableUser2({
    xAmzTarget: XAmzTargetAdminDisableUser.AwsCognitoIdentityProviderServiceAdminDisableUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminDisableUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminDisableUser2({
    xAmzTarget: XAmzTargetAdminDisableUser.AwsCognitoIdentityProviderServiceAdminDisableUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminDisableUser](src/models/xamz-target-admin-disable-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminDisableUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminDisableUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminDisableUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminDisableUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminEnableUser2(request: Operations.AdminEnableUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminEnableUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates sign-in for a user profile that previously had sign-in access disabled. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminEnableUser2({
    xAmzTarget: XAmzTargetAdminEnableUser.AwsCognitoIdentityProviderServiceAdminEnableUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminEnableUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminEnableUser2({
    xAmzTarget: XAmzTargetAdminEnableUser.AwsCognitoIdentityProviderServiceAdminEnableUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminEnableUser](src/models/xamz-target-admin-enable-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminEnableUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminEnableUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminEnableUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminEnableUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminForgetDevice2(request: Operations.AdminForgetDevice2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminForgetDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Forgets, or deletes, a remembered device from a user's profile. After you forget the device, the user can no longer complete device authentication with that device and when applicable, must submit MFA codes again. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminForgetDevice2({
    xAmzTarget: XAmzTargetAdminForgetDevice.AwsCognitoIdentityProviderServiceAdminForgetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminForgetDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminForgetDevice2({
    xAmzTarget: XAmzTargetAdminForgetDevice.AwsCognitoIdentityProviderServiceAdminForgetDevice,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminForgetDevice](src/models/xamz-target-admin-forget-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminForgetDevice2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminForgetDevice2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminForgetDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminForgetDevice2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminGetDevice2(request: Operations.AdminGetDevice2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminGetDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given the device key, returns details for a user's device. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminGetDevice2({
    xAmzTarget: XAmzTargetAdminGetDevice.AwsCognitoIdentityProviderServiceAdminGetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminGetDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminGetDevice2({ xAmzTarget: XAmzTargetAdminGetDevice.AwsCognitoIdentityProviderServiceAdminGetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminGetDevice](src/models/xamz-target-admin-get-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminGetDevice2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminGetDevice2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminGetDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminGetDevice2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminGetUser2(request: Operations.AdminGetUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminGetUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a username, returns details about a user profile in a user pool. You can specify alias attributes in the Username request parameter. This operation contributes to your monthly active user (MAU) count for the purpose of billing. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminGetUser2({
    xAmzTarget: XAmzTargetAdminGetUser.AwsCognitoIdentityProviderServiceAdminGetUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminGetUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminGetUser2({ xAmzTarget: XAmzTargetAdminGetUser.AwsCognitoIdentityProviderServiceAdminGetUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminGetUser](src/models/xamz-target-admin-get-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminGetUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminGetUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminGetUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminGetUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminGetUserAuthFactors(request: Operations.AdminGetUserAuthFactorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminGetUserAuthFactorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the authentication options for a user in a user pool. Returns the following: The user's multi-factor authentication (MFA) preferences. The user's options for choice-based authentication with the USER_AUTH flow. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminGetUserAuthFactors({
    xAmzTarget: XAmzTargetAdminGetUserAuthFactors.AwsCognitoIdentityProviderServiceAdminGetUserAuthFactors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminGetUserAuthFactorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminGetUserAuthFactors({
    xAmzTarget: XAmzTargetAdminGetUserAuthFactors.AwsCognitoIdentityProviderServiceAdminGetUserAuthFactors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminGetUserAuthFactors](src/models/xamz-target-admin-get-user-auth-factors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminGetUserAuthFactors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminGetUserAuthFactorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminGetUserAuthFactors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminGetUserAuthFactorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminInitiateAuth2(request: Operations.AdminInitiateAuth2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminInitiateAuth2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts sign-in for applications with a server-side component, for example a traditional web application. This operation specifies the authentication flow that you'd like to begin. The authentication flow that you specify must be supported in your app client configuration. For more information about authentication flows, see Authentication flows. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminInitiateAuth2({
    xAmzTarget: XAmzTargetAdminInitiateAuth.AwsCognitoIdentityProviderServiceAdminInitiateAuth,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminInitiateAuth2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminInitiateAuth2({
    xAmzTarget: XAmzTargetAdminInitiateAuth.AwsCognitoIdentityProviderServiceAdminInitiateAuth,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminInitiateAuth](src/models/xamz-target-admin-initiate-auth.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminInitiateAuth2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminInitiateAuth2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminInitiateAuth2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminInitiateAuth2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminLinkProviderForUser2(request: Operations.AdminLinkProviderForUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminLinkProviderForUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Links an existing user account in a user pool, or DestinationUser, to an identity from an external IdP, or SourceUser, based on a specified attribute name and value from the external IdP. This operation connects a local user profile with a user identity who hasn't yet signed in from their third-party IdP. When the user signs in with their IdP, they get access-control configuration from the local user profile. Linked local users can also sign in with SDK-based API operations like InitiateAuth after they sign in at least once through their IdP. For more information, see Linking federated users. The maximum number of federated identities linked to a user is five. Because this API allows a user with an external federated identity to sign in as a local user, it is critical that it only be used with external IdPs and linked attributes that you trust. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools AP

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminLinkProviderForUser2({
    xAmzTarget: XAmzTargetAdminLinkProviderForUser.AwsCognitoIdentityProviderServiceAdminLinkProviderForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminLinkProviderForUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminLinkProviderForUser2({
    xAmzTarget: XAmzTargetAdminLinkProviderForUser.AwsCognitoIdentityProviderServiceAdminLinkProviderForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminLinkProviderForUser](src/models/xamz-target-admin-link-provider-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminLinkProviderForUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminLinkProviderForUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminLinkProviderForUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminLinkProviderForUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListDevices2(request: Operations.AdminListDevices2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminListDevices2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists a user's registered devices. Remembered devices are used in authentication services where you offer a "Remember me" option for users who you want to permit to sign in without MFA from a trusted device. Users can bypass MFA while your application performs device SRP authentication on the back end. For more information, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminListDevices2({
    xAmzTarget: XAmzTargetAdminListDevices.AwsCognitoIdentityProviderServiceAdminListDevices,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminListDevices2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminListDevices2({
    xAmzTarget: XAmzTargetAdminListDevices.AwsCognitoIdentityProviderServiceAdminListDevices,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListDevices](src/models/xamz-target-admin-list-devices.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminListDevices2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminListDevices2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminListDevices2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminListDevices2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListGroupsForUser2(request: Operations.AdminListGroupsForUser2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminListGroupsForUser2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the groups that a user belongs to. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminListGroupsForUser2({
    xAmzTarget: XAmzTargetAdminListGroupsForUser.AwsCognitoIdentityProviderServiceAdminListGroupsForUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminListGroupsForUser2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminListGroupsForUser2({
    xAmzTarget: XAmzTargetAdminListGroupsForUser.AwsCognitoIdentityProviderServiceAdminListGroupsForUser,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListGroupsForUser](src/models/xamz-target-admin-list-groups-for-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminListGroupsForUser2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminListGroupsForUser2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminListGroupsForUser2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminListGroupsForUser2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListUserAuthEvents2(request: Operations.AdminListUserAuthEvents2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminListUserAuthEvents2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests a history of user activity and any risks detected as part of Amazon Cognito threat protection. For more information, see Viewing user event history. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminListUserAuthEvents2({
    xAmzTarget: XAmzTargetAdminListUserAuthEvents.AwsCognitoIdentityProviderServiceAdminListUserAuthEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminListUserAuthEvents2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminListUserAuthEvents2({
    xAmzTarget: XAmzTargetAdminListUserAuthEvents.AwsCognitoIdentityProviderServiceAdminListUserAuthEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListUserAuthEvents](src/models/xamz-target-admin-list-user-auth-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminListUserAuthEvents2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminListUserAuthEvents2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminListUserAuthEvents2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminListUserAuthEvents2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminListUserSessions(request: Operations.AdminListUserSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminListUserSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the active sessions for a specified user as an administrator. The response includes both token sessions and SSO sessions. Only active sessions are returned; revoked and expired sessions aren't included. Amazon Cognito returns all of a user's sessions in a single page of up to 125 sessions. The results are eventually consistent, and new sessions are typically included within a few seconds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminListUserSessions({
    xAmzTarget: XAmzTargetAdminListUserSessions.AwsCognitoIdentityProviderServiceAdminListUserSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminListUserSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminListUserSessions({
    xAmzTarget: XAmzTargetAdminListUserSessions.AwsCognitoIdentityProviderServiceAdminListUserSessions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminListUserSessions](src/models/xamz-target-admin-list-user-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminListUserSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminListUserSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminListUserSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminListUserSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminRemoveUserFromGroup2(request: Operations.AdminRemoveUserFromGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminRemoveUserFromGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a username and a group name, removes them from the group. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminRemoveUserFromGroup2({
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup.AwsCognitoIdentityProviderServiceAdminRemoveUserFromGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminRemoveUserFromGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminRemoveUserFromGroup2({
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup.AwsCognitoIdentityProviderServiceAdminRemoveUserFromGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminRemoveUserFromGroup](src/models/xamz-target-admin-remove-user-from-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminRemoveUserFromGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminRemoveUserFromGroup2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminRemoveUserFromGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminRemoveUserFromGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminResetUserPassword2(request: Operations.AdminResetUserPassword2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminResetUserPassword2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED status, and sends them a password-reset code. Your user pool also sends the user a notification with a reset code and the information that their password has been reset. At sign-in, your application or the managed login session receives a challenge to complete the reset by confirming the code and setting a new password. To use this API operation, your user pool must have self-service account recovery configured. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you ca

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminResetUserPassword2({
    xAmzTarget: XAmzTargetAdminResetUserPassword.AwsCognitoIdentityProviderServiceAdminResetUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminResetUserPassword2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminResetUserPassword2({
    xAmzTarget: XAmzTargetAdminResetUserPassword.AwsCognitoIdentityProviderServiceAdminResetUserPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminResetUserPassword](src/models/xamz-target-admin-reset-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminResetUserPassword2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminResetUserPassword2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminResetUserPassword2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminResetUserPassword2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminRespondToAuthChallenge2(request: Operations.AdminRespondToAuthChallenge2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminRespondToAuthChallenge2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. An AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. For more information about custom authentication challenges, see Custom authentication challenge Lambda triggers. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , yo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminRespondToAuthChallenge2({
    xAmzTarget:
      XAmzTargetAdminRespondToAuthChallenge.AwsCognitoIdentityProviderServiceAdminRespondToAuthChallenge,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminRespondToAuthChallenge2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminRespondToAuthChallenge2({
    xAmzTarget:
      XAmzTargetAdminRespondToAuthChallenge.AwsCognitoIdentityProviderServiceAdminRespondToAuthChallenge,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminRespondToAuthChallenge](src/models/xamz-target-admin-respond-to-auth-challenge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminRespondToAuthChallenge2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminRespondToAuthChallenge2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminRespondToAuthChallenge2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminRespondToAuthChallenge2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminRevokeUserSession(request: Operations.AdminRevokeUserSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminRevokeUserSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes a specific user session as an administrator. Amazon Cognito revokes all refresh and access tokens that are associated with the session and deletes the session record. You can revoke either a token session or an SSO session, and you can optionally cascade the revocation to linked sessions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminRevokeUserSession({
    xAmzTarget: XAmzTargetAdminRevokeUserSession.AwsCognitoIdentityProviderServiceAdminRevokeUserSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminRevokeUserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminRevokeUserSession({
    xAmzTarget: XAmzTargetAdminRevokeUserSession.AwsCognitoIdentityProviderServiceAdminRevokeUserSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminRevokeUserSession](src/models/xamz-target-admin-revoke-user-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminRevokeUserSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminRevokeUserSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminRevokeUserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminRevokeUserSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserMfaPreference2(request: Operations.AdminSetUserMfaPreference2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminSetUserMfaPreference2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminSetUserMfaPreference2({
    xAmzTarget:
      XAmzTargetAdminSetUserMfaPreference.AwsCognitoIdentityProviderServiceAdminSetUserMfaPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminSetUserMfaPreference2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminSetUserMfaPreference2({
    xAmzTarget:
      XAmzTargetAdminSetUserMfaPreference.AwsCognitoIdentityProviderServiceAdminSetUserMfaPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserMfaPreference](src/models/xamz-target-admin-set-user-mfa-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminSetUserMfaPreference2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminSetUserMfaPreference2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminSetUserMfaPreference2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminSetUserMfaPreference2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserPassword2(request: Operations.AdminSetUserPassword2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminSetUserPassword2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the specified user's password in a user pool. This operation administratively sets a temporary or permanent password for a user. With this operation, you can bypass self-service password changes and permit immediate sign-in with the password that you set. To do this, set Permanent to true. You can also set a new temporary password in this request, send it to a user, and require them to choose a new password on their next sign-in. To do this, set Permanent to false. If the password is temporary, the user's Status becomes FORCE_CHANGE_PASSWORD. When the user next tries to sign in, the InitiateAuth or AdminInitiateAuth response includes the NEW_PASSWORD_REQUIRED challenge. If the user doesn't sign in before the temporary password expires, they can no longer sign in and you must repeat this operation to set a temporary or permanent password for them. After the user sets a new password, or if you set a permanent password, their status becomes Confirmed. AdminSetUserPassword can set a password for the user profile that Amazon Cognito creates for third-party federated users. When you set a password, the federated user's status changes from EXTERNAL_PROVIDER to CONFIRMED. A user in th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminSetUserPassword2({
    xAmzTarget: XAmzTargetAdminSetUserPassword.AwsCognitoIdentityProviderServiceAdminSetUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminSetUserPassword2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminSetUserPassword2({
    xAmzTarget: XAmzTargetAdminSetUserPassword.AwsCognitoIdentityProviderServiceAdminSetUserPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserPassword](src/models/xamz-target-admin-set-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminSetUserPassword2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminSetUserPassword2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminSetUserPassword2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminSetUserPassword2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminSetUserSettings2(request: Operations.AdminSetUserSettings2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminSetUserSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminSetUserSettings2({
    xAmzTarget: XAmzTargetAdminSetUserSettings.AwsCognitoIdentityProviderServiceAdminSetUserSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminSetUserSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminSetUserSettings2({
    xAmzTarget: XAmzTargetAdminSetUserSettings.AwsCognitoIdentityProviderServiceAdminSetUserSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminSetUserSettings](src/models/xamz-target-admin-set-user-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminSetUserSettings2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminSetUserSettings2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminSetUserSettings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminSetUserSettings2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateAuthEventFeedback2(request: Operations.AdminUpdateAuthEventFeedback2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminUpdateAuthEventFeedback2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the feedback for an authentication event generated by threat protection features. Your response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. To train the threat-protection model to recognize trusted and untrusted sign-in characteristics, configure threat protection in audit-only mode and provide a mechanism for users or administrators to submit feedback. Your feedback can tell Amazon Cognito that a risk rating was assigned at a level you don't agree with. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminUpdateAuthEventFeedback2({
    xAmzTarget:
      XAmzTargetAdminUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminUpdateAuthEventFeedback2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminUpdateAuthEventFeedback2({
    xAmzTarget:
      XAmzTargetAdminUpdateAuthEventFeedback.AwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateAuthEventFeedback](src/models/xamz-target-admin-update-auth-event-feedback.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminUpdateAuthEventFeedback2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminUpdateAuthEventFeedback2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminUpdateAuthEventFeedback2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminUpdateAuthEventFeedback2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateDeviceStatus2(request: Operations.AdminUpdateDeviceStatus2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminUpdateDeviceStatus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminUpdateDeviceStatus2({
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus.AwsCognitoIdentityProviderServiceAdminUpdateDeviceStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminUpdateDeviceStatus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminUpdateDeviceStatus2({
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus.AwsCognitoIdentityProviderServiceAdminUpdateDeviceStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateDeviceStatus](src/models/xamz-target-admin-update-device-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminUpdateDeviceStatus2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminUpdateDeviceStatus2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminUpdateDeviceStatus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminUpdateDeviceStatus2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUpdateUserAttributes2(request: Operations.AdminUpdateUserAttributes2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminUpdateUserAttributes2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified user's attributes. To delete an attribute from your user, submit the attribute in your API request with a blank value. For custom attributes, you must add a custom: prefix to the attribute name, for example custom:department. This operation can set a user's email address or phone number as verified and permit immediate sign-in in user pools that require verification of these attributes. To do this, set the email_verified or phone_number_verified attribute to true. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered numbe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminUpdateUserAttributes2({
    xAmzTarget:
      XAmzTargetAdminUpdateUserAttributes.AwsCognitoIdentityProviderServiceAdminUpdateUserAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminUpdateUserAttributes2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminUpdateUserAttributes2({
    xAmzTarget:
      XAmzTargetAdminUpdateUserAttributes.AwsCognitoIdentityProviderServiceAdminUpdateUserAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUpdateUserAttributes](src/models/xamz-target-admin-update-user-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminUpdateUserAttributes2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminUpdateUserAttributes2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminUpdateUserAttributes2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminUpdateUserAttributes2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>adminUserGlobalSignOut2(request: Operations.AdminUserGlobalSignOut2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AdminUserGlobalSignOut2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation with your administrative credentials when your user signs out of your app. This results in the following behavior. Amazon Cognito no longer accepts token-authorized user operations that you authorize with a signed-out user's access tokens. For more information, see Using the Amazon Cognito user pools API and user pool endpoints. Amazon Cognito returns an Access Token has been revoked error when your app attempts to authorize a user pools API request with a revoked access token that contains the scope aws.cognito.signin.user.admin. Amazon Cognito no longer accepts a signed-out user's ID token in a GetId request to an identity pool with ServerSideTokenCheck enabled for its user pool IdP configuration in CognitoIdentityProvider. Amazon Cognito no longer accepts a signed-out user's refresh tokens in refresh requests. Other requests might be valid until your user's token expires. This operation doesn't clear the managed login session cookie. To clear the session for a user who signed in with managed login or the classic hosted UI, direct their browser session to the logout endp

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.adminUserGlobalSignOut2({
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut.AwsCognitoIdentityProviderServiceAdminUserGlobalSignOut,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AdminUserGlobalSignOut2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .adminUserGlobalSignOut2({
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut.AwsCognitoIdentityProviderServiceAdminUserGlobalSignOut,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAdminUserGlobalSignOut](src/models/xamz-target-admin-user-global-sign-out.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.adminUserGlobalSignOut2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AdminUserGlobalSignOut2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.adminUserGlobalSignOut2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AdminUserGlobalSignOut2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkPublish(request: Operations.BulkPublishRequest, options?: RequestOptions): ApiPromise&lt;BulkPublishResponse, Operations.BulkPublishError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.bulkPublish({ identityPoolId: "some example string" });
  // TODO: Handle 'response' of type BulkPublishResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BulkPublishError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.bulkPublish({ identityPoolId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BulkPublishResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.bulkPublish(request)`

- **OnSuccess**: <code>[BulkPublishResponse](src/models/bulk-publish-response.ts)</code>
- **OnError**: throws <code>[Operations.BulkPublishError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.bulkPublish(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BulkPublishResponse, Operations.BulkPublishError&gt;</code>, with `result.value` of type <code>[BulkPublishResponse](src/models/bulk-publish-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>changePassword2(request: Operations.ChangePassword2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ChangePassword2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the password for the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.changePassword2({
    xAmzTarget: XAmzTargetChangePassword.AwsCognitoIdentityProviderServiceChangePassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ChangePassword2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .changePassword2({ xAmzTarget: XAmzTargetChangePassword.AwsCognitoIdentityProviderServiceChangePassword })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetChangePassword](src/models/xamz-target-change-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.changePassword2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ChangePassword2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.changePassword2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ChangePassword2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>completeWebAuthnRegistration(request: Operations.CompleteWebAuthnRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CompleteWebAuthnRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Completes registration of a passkey authenticator for the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.completeWebAuthnRegistration({
    xAmzTarget:
      XAmzTargetCompleteWebAuthnRegistration.AwsCognitoIdentityProviderServiceCompleteWebAuthnRegistration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CompleteWebAuthnRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .completeWebAuthnRegistration({
    xAmzTarget:
      XAmzTargetCompleteWebAuthnRegistration.AwsCognitoIdentityProviderServiceCompleteWebAuthnRegistration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCompleteWebAuthnRegistration](src/models/xamz-target-complete-web-authn-registration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.completeWebAuthnRegistration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CompleteWebAuthnRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.completeWebAuthnRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CompleteWebAuthnRegistrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmDevice2(request: Operations.ConfirmDevice2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ConfirmDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms a device that a user wants to remember. A remembered device is a "Remember me on this device" option for user pools that perform authentication with the device key of a trusted device in the back end, instead of a user-provided MFA code. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.confirmDevice2({
    xAmzTarget: XAmzTargetConfirmDevice.AwsCognitoIdentityProviderServiceConfirmDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ConfirmDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .confirmDevice2({ xAmzTarget: XAmzTargetConfirmDevice.AwsCognitoIdentityProviderServiceConfirmDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmDevice](src/models/xamz-target-confirm-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.confirmDevice2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ConfirmDevice2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.confirmDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ConfirmDevice2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmForgotPassword2(request: Operations.ConfirmForgotPassword2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ConfirmForgotPassword2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This public API operation accepts a confirmation code that Amazon Cognito sent to a user and accepts a new password for that user. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.confirmForgotPassword2({
    xAmzTarget: XAmzTargetConfirmForgotPassword.AwsCognitoIdentityProviderServiceConfirmForgotPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ConfirmForgotPassword2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .confirmForgotPassword2({
    xAmzTarget: XAmzTargetConfirmForgotPassword.AwsCognitoIdentityProviderServiceConfirmForgotPassword,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmForgotPassword](src/models/xamz-target-confirm-forgot-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.confirmForgotPassword2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ConfirmForgotPassword2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.confirmForgotPassword2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ConfirmForgotPassword2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmSignUp2(request: Operations.ConfirmSignUp2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ConfirmSignUp2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms the account of a new user. This public API operation submits a code that Amazon Cognito sent to your user when they signed up in your user pool. After your user enters their code, they confirm ownership of the email address or phone number that they provided, and their user account becomes active. Depending on your user pool configuration, your users will receive their confirmation code in an email or SMS message. Local users who signed up in your user pool are the only type of user who can confirm sign-up with a code. Users who federate through an external identity provider (IdP) have already been confirmed by their IdP. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.confirmSignUp2({
    xAmzTarget: XAmzTargetConfirmSignUp.AwsCognitoIdentityProviderServiceConfirmSignUp,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ConfirmSignUp2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .confirmSignUp2({ xAmzTarget: XAmzTargetConfirmSignUp.AwsCognitoIdentityProviderServiceConfirmSignUp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConfirmSignUp](src/models/xamz-target-confirm-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.confirmSignUp2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ConfirmSignUp2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.confirmSignUp2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ConfirmSignUp2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebAuthnCredential(request: Operations.DeleteWebAuthnCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteWebAuthnCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a registered passkey, or WebAuthn, authenticator for the currently signed-in user. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteWebAuthnCredential({
    xAmzTarget: XAmzTargetDeleteWebAuthnCredential.AwsCognitoIdentityProviderServiceDeleteWebAuthnCredential,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteWebAuthnCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteWebAuthnCredential({
    xAmzTarget: XAmzTargetDeleteWebAuthnCredential.AwsCognitoIdentityProviderServiceDeleteWebAuthnCredential,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteWebAuthnCredential](src/models/xamz-target-delete-web-authn-credential.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteWebAuthnCredential(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteWebAuthnCredentialError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteWebAuthnCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteWebAuthnCredentialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIdentityPoolUsage(request: Operations.DescribeIdentityPoolUsageRequest, options?: RequestOptions): ApiPromise&lt;DescribeIdentityPoolUsageResponse, Operations.DescribeIdentityPoolUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets usage details (for example, data storage) about a particular identity pool. This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity. DescribeIdentityPoolUsage The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 8dc0e749-c8cd-48bd-8520-da6be00d528b X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.DescribeIdentityPoolUsage HOST: cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T205737Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= { "Operation": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsage", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "IDENTITY_POOL_ID" } } 1.1 200 OK x-amzn-requestid: 8dc0e749-c8cd-48bd-8520-da6be00d528b content-type: application/json content-length: 271 date: Tue, 11 Nov 2014 20:57:37 GMT { "Output": { "__type": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsageResponse", "IdentityPoolUsage": { "DataStorage": 0, 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeIdentityPoolUsage({
    identityPoolId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeIdentityPoolUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeIdentityPoolUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeIdentityPoolUsage({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeIdentityPoolUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeIdentityPoolUsage(request)`

- **OnSuccess**: <code>[DescribeIdentityPoolUsageResponse](src/models/describe-identity-pool-usage-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeIdentityPoolUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeIdentityPoolUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeIdentityPoolUsageResponse, Operations.DescribeIdentityPoolUsageError&gt;</code>, with `result.value` of type <code>[DescribeIdentityPoolUsageResponse](src/models/describe-identity-pool-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIdentityUsage(request: Operations.DescribeIdentityUsageRequest, options?: RequestOptions): ApiPromise&lt;DescribeIdentityUsageResponse, Operations.DescribeIdentityUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets usage information for an identity, including number of datasets and data usage. This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials. DescribeIdentityUsage The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 33f9b4e4-a177-4aad-a3bb-6edb7980b283 X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.DescribeIdentityUsage HOST: cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T215129Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= { "Operation": "com.amazonaws.cognito.sync.model#DescribeIdentityUsage", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID" } } 1.1 200 OK x-amzn-requestid: 33f9b4e4-a177-4aad-a3bb-6edb7980b283 content-type: application/json content-length: 318 date: Tue, 11 Nov 2014 21:51:29 GMT { "Output": { "__type": "com.amazonaws.cognito.sync.model#DescribeIdentityUsageResponse", "IdentityUsage": { "DataStorage": 16, "DatasetCount": 1,

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeIdentityUsage({
    identityPoolId: "some example string",
    identityId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeIdentityUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeIdentityUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeIdentityUsage({ identityPoolId: "some example string", identityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeIdentityUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeIdentityUsage(request)`

- **OnSuccess**: <code>[DescribeIdentityUsageResponse](src/models/describe-identity-usage-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeIdentityUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeIdentityUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeIdentityUsageResponse, Operations.DescribeIdentityUsageError&gt;</code>, with `result.value` of type <code>[DescribeIdentityUsageResponse](src/models/describe-identity-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>forgetDevice2(request: Operations.ForgetDevice2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ForgetDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a device key, deletes a remembered device as the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.forgetDevice2({
    xAmzTarget: XAmzTargetForgetDevice.AwsCognitoIdentityProviderServiceForgetDevice,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ForgetDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .forgetDevice2({ xAmzTarget: XAmzTargetForgetDevice.AwsCognitoIdentityProviderServiceForgetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetForgetDevice](src/models/xamz-target-forget-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.forgetDevice2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ForgetDevice2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.forgetDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ForgetDevice2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>forgotPassword2(request: Operations.ForgotPassword2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ForgotPassword2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a password-reset confirmation code to the email address or phone number of the requested username. The message delivery method is determined by the user's available attributes and the AccountRecoverySetting configuration of the user pool. For the Username parameter, you can use the username or an email, phone, or preferred username alias. If neither a verified phone number nor a verified email exists, Amazon Cognito responds with an InvalidParameterException error . If your app client has a client secret and you don't provide a SECRET_HASH parameter, this API returns NotAuthorizedException. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.forgotPassword2({
    xAmzTarget: XAmzTargetForgotPassword.AwsCognitoIdentityProviderServiceForgotPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ForgotPassword2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .forgotPassword2({ xAmzTarget: XAmzTargetForgotPassword.AwsCognitoIdentityProviderServiceForgotPassword })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetForgotPassword](src/models/xamz-target-forgot-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.forgotPassword2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ForgotPassword2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.forgotPassword2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ForgotPassword2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBulkPublishDetails(request: Operations.GetBulkPublishDetailsRequest, options?: RequestOptions): ApiPromise&lt;GetBulkPublishDetailsResponse, Operations.GetBulkPublishDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the status of the last BulkPublish operation for an identity pool.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getBulkPublishDetails({ identityPoolId: "some example string" });
  // TODO: Handle 'response' of type GetBulkPublishDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBulkPublishDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBulkPublishDetails({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBulkPublishDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBulkPublishDetails(request)`

- **OnSuccess**: <code>[GetBulkPublishDetailsResponse](src/models/get-bulk-publish-details-response.ts)</code>
- **OnError**: throws <code>[Operations.GetBulkPublishDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBulkPublishDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBulkPublishDetailsResponse, Operations.GetBulkPublishDetailsError&gt;</code>, with `result.value` of type <code>[GetBulkPublishDetailsResponse](src/models/get-bulk-publish-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientToken(request: Operations.GetClientTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetClientTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Issues an access token for machine-to-machine (M2M) authorization. Your app client provides its client ID and secret, and receives an access token that authorizes requests to your resource servers. To use this operation, you must configure the app client with a client secret and enable the ALLOW_CLIENT_TOKEN_AUTH authentication flow. The ALLOW_CLIENT_TOKEN_AUTH flow is mutually exclusive with user authentication flows. It must be the only authentication flow that you configure for the app client. For more information, see Scopes, M2M, and resource servers. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getClientToken({
    xAmzTarget: XAmzTargetGetClientToken.AwsCognitoIdentityProviderServiceGetClientToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetClientTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getClientToken({ xAmzTarget: XAmzTargetGetClientToken.AwsCognitoIdentityProviderServiceGetClientToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetClientToken](src/models/xamz-target-get-client-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getClientToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetClientTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getClientToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetClientTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCognitoEvents(request: Operations.GetCognitoEventsRequest, options?: RequestOptions): ApiPromise&lt;GetCognitoEventsResponse, Operations.GetCognitoEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the events and the corresponding Lambda functions associated with an identity pool.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCognitoEvents({ identityPoolId: "some example string" });
  // TODO: Handle 'response' of type GetCognitoEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCognitoEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCognitoEvents({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCognitoEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | The Cognito Identity Pool ID for the request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCognitoEvents(request)`

- **OnSuccess**: <code>[GetCognitoEventsResponse](src/models/get-cognito-events-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCognitoEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCognitoEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCognitoEventsResponse, Operations.GetCognitoEventsError&gt;</code>, with `result.value` of type <code>[GetCognitoEventsResponse](src/models/get-cognito-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityPoolConfiguration(request: Operations.GetIdentityPoolConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetIdentityPoolConfigurationResponse, Operations.GetIdentityPoolConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the configuration settings of an identity pool.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity. GetIdentityPoolConfiguration The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: b1cfdd4b-f620-4fe4-be0f-02024a1d33da X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.GetIdentityPoolConfiguration HOST: cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195722Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= { "Operation": "com.amazonaws.cognito.sync.model#GetIdentityPoolConfiguration", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "ID_POOL_ID" } } 1.1 200 OK x-amzn-requestid: b1cfdd4b-f620-4fe4-be0f-02024a1d33da date: Sat, 04 Oct 2014 19:57:22 GMT content-type: application/json content-length: 332 { "Output": { "__type": "com.amazonaws.cognito.sync.model#GetIdentityPoolConfigurationResponse", "IdentityPoolId": "ID_POOL_ID", "PushSync": { "ApplicationArns": ["PLA

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getIdentityPoolConfiguration({
    identityPoolId: "some example string",
  });
  // TODO: Handle 'response' of type GetIdentityPoolConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetIdentityPoolConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getIdentityPoolConfiguration({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdentityPoolConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. This is the ID of the pool for which to return a configuration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getIdentityPoolConfiguration(request)`

- **OnSuccess**: <code>[GetIdentityPoolConfigurationResponse](src/models/get-identity-pool-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetIdentityPoolConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getIdentityPoolConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdentityPoolConfigurationResponse, Operations.GetIdentityPoolConfigurationError&gt;</code>, with `result.value` of type <code>[GetIdentityPoolConfigurationResponse](src/models/get-identity-pool-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProvisionedLimit(request: Operations.GetProvisionedLimitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetProvisionedLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current provisioned limit for a specific API category. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getProvisionedLimit({
    xAmzTarget: XAmzTargetGetProvisionedLimit.AwsCognitoIdentityProviderServiceGetProvisionedLimit,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetProvisionedLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getProvisionedLimit({
    xAmzTarget: XAmzTargetGetProvisionedLimit.AwsCognitoIdentityProviderServiceGetProvisionedLimit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProvisionedLimit](src/models/xamz-target-get-provisioned-limit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getProvisionedLimit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetProvisionedLimitError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getProvisionedLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetProvisionedLimitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTokensFromRefreshToken(request: Operations.GetTokensFromRefreshTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTokensFromRefreshTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given a refresh token, issues new ID, access, and optionally refresh tokens for the user who owns the submitted token. This operation issues a new refresh token and invalidates the original refresh token after an optional grace period when refresh token rotation is enabled. If refresh token rotation is disabled, issues new ID and access tokens only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTokensFromRefreshToken({
    xAmzTarget:
      XAmzTargetGetTokensFromRefreshToken.AwsCognitoIdentityProviderServiceGetTokensFromRefreshToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTokensFromRefreshTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTokensFromRefreshToken({
    xAmzTarget:
      XAmzTargetGetTokensFromRefreshToken.AwsCognitoIdentityProviderServiceGetTokensFromRefreshToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTokensFromRefreshToken](src/models/xamz-target-get-tokens-from-refresh-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTokensFromRefreshToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTokensFromRefreshTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTokensFromRefreshToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTokensFromRefreshTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserAuthFactors(request: Operations.GetUserAuthFactorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetUserAuthFactorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the authentication options for the currently signed-in user. Returns the following: The user's multi-factor authentication (MFA) preferences. The user's options for choice-based authentication with the USER_AUTH flow. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getUserAuthFactors({
    xAmzTarget: XAmzTargetGetUserAuthFactors.AwsCognitoIdentityProviderServiceGetUserAuthFactors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetUserAuthFactorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getUserAuthFactors({
    xAmzTarget: XAmzTargetGetUserAuthFactors.AwsCognitoIdentityProviderServiceGetUserAuthFactors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserAuthFactors](src/models/xamz-target-get-user-auth-factors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getUserAuthFactors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetUserAuthFactorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getUserAuthFactors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetUserAuthFactorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserPoolClientSessionConfiguration(request: Operations.GetUserPoolClientSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetUserPoolClientSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the session configuration for a user pool app client. If you have never called SetUserPoolClientSessionConfiguration for the app client, this operation returns the default SSO session maximum validity of 60 minutes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getUserPoolClientSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetUserPoolClientSessionConfiguration.AwsCognitoIdentityProviderServiceGetUserPoolClientSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetUserPoolClientSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getUserPoolClientSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetUserPoolClientSessionConfiguration.AwsCognitoIdentityProviderServiceGetUserPoolClientSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserPoolClientSessionConfiguration](src/models/xamz-target-get-user-pool-client-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getUserPoolClientSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetUserPoolClientSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getUserPoolClientSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetUserPoolClientSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserPoolSessionConfiguration(request: Operations.GetUserPoolSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetUserPoolSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the session tracking configuration for a user pool, including whether session tracking is enabled and the pool-wide maximum number of active token sessions for each user. If you have never called SetUserPoolSessionConfiguration for the user pool, this operation returns the default values: UserSessionTracking as DISABLED and a MaxPerUser value of 20.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getUserPoolSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetUserPoolSessionConfiguration.AwsCognitoIdentityProviderServiceGetUserPoolSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetUserPoolSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getUserPoolSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetUserPoolSessionConfiguration.AwsCognitoIdentityProviderServiceGetUserPoolSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserPoolSessionConfiguration](src/models/xamz-target-get-user-pool-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getUserPoolSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetUserPoolSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getUserPoolSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetUserPoolSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>globalSignOut2(request: Operations.GlobalSignOut2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GlobalSignOut2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation when your user signs out of your app. This results in the following behavior. Amazon Cognito no longer accepts token-authorized user operations that you authorize with a signed-out user's access tokens. For more information, see Using the Amazon Cognito user pools API and user pool endpoints. Amazon Cognito returns an Access Token has been revoked error when your app attempts to authorize a user pools API request with a revoked access token that contains the scope aws.cognito.signin.user.admin. Amazon Cognito no longer accepts a signed-out user's ID token in a GetId request to an identity pool with ServerSideTokenCheck enabled for its user pool IdP configuration in CognitoIdentityProvider. Amazon Cognito no longer accepts a signed-out user's refresh tokens in refresh requests. Other requests might be valid until your user's token expires. This operation doesn't clear the managed login session cookie. To clear the session for a user who signed in with managed login or the classic hosted UI, direct their browser session to the logout endpoint. Authorize this action with a si

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.globalSignOut2({
    xAmzTarget: XAmzTargetGlobalSignOut.AwsCognitoIdentityProviderServiceGlobalSignOut,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GlobalSignOut2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .globalSignOut2({ xAmzTarget: XAmzTargetGlobalSignOut.AwsCognitoIdentityProviderServiceGlobalSignOut })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGlobalSignOut](src/models/xamz-target-global-sign-out.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.globalSignOut2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GlobalSignOut2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.globalSignOut2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GlobalSignOut2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initiateAuth2(request: Operations.InitiateAuth2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.InitiateAuth2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult that contains the outcome of a successful authentication. You can't sign in a user with a federated IdP with InitiateAuth. For more information, see Authentication. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.initiateAuth2({
    xAmzTarget: XAmzTargetInitiateAuth.AwsCognitoIdentityProviderServiceInitiateAuth,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.InitiateAuth2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .initiateAuth2({ xAmzTarget: XAmzTargetInitiateAuth.AwsCognitoIdentityProviderServiceInitiateAuth })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInitiateAuth](src/models/xamz-target-initiate-auth.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.initiateAuth2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.InitiateAuth2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.initiateAuth2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.InitiateAuth2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentityPoolUsage(request?: Operations.ListIdentityPoolUsageRequest, options?: RequestOptions): ApiPromise&lt;ListIdentityPoolUsageResponse, Operations.ListIdentityPoolUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of identity pools registered with Cognito. ListIdentityPoolUsage can only be called with developer credentials. You cannot make this API call with the temporary user credentials provided by Cognito Identity. ListIdentityPoolUsage The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 9be7c425-ef05-48c0-aef3-9f0ff2fe17d3 X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListIdentityPoolUsage HOST: cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T211414Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= { "Operation": "com.amazonaws.cognito.sync.model#ListIdentityPoolUsage", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "MaxResults": "2" } } 1.1 200 OK x-amzn-requestid: 9be7c425-ef05-48c0-aef3-9f0ff2fe17d3 content-type: application/json content-length: 519 date: Tue, 11 Nov 2014 21:14:14 GMT { "Output": { "__type": "com.amazonaws.cognito.sync.model#ListIdentityPoolUsageResponse", "Count": 2, "IdentityPoolUsages": [ { "DataStorage": 0, "IdentityPoolId": "IDENTITY_

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listIdentityPoolUsage();
  // TODO: Handle 'response' of type ListIdentityPoolUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListIdentityPoolUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listIdentityPoolUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdentityPoolUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token for obtaining the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listIdentityPoolUsage(request)`

- **OnSuccess**: <code>[ListIdentityPoolUsageResponse](src/models/list-identity-pool-usage-response.ts)</code>
- **OnError**: throws <code>[Operations.ListIdentityPoolUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listIdentityPoolUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdentityPoolUsageResponse, Operations.ListIdentityPoolUsageError&gt;</code>, with `result.value` of type <code>[ListIdentityPoolUsageResponse](src/models/list-identity-pool-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecords(request: Operations.ListRecordsRequest, options?: RequestOptions): ApiPromise&lt;ListRecordsResponse, Operations.ListRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. ListRecords can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call. ListRecords The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: b3d2e31e-d6b7-4612-8e84-c9ba288dab5d X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListRecords HOST: cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T183230Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= { "Operation": "com.amazonaws.cognito.sync.model#ListRecords", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "newDataSet" } } 1.1 200 OK x-amzn-requestid: b3d2e31e-d6b7-4612-8e

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRecords({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  });
  // TODO: Handle 'response' of type ListRecordsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRecords({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRecordsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>identityId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region. |
| <code>datasetName</code> | <code>string</code> | A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot). |
| <code>lastSyncCount?</code> | <code>number</code> | The last server sync count for this record. |
| <code>nextToken?</code> | <code>string</code> | A pagination token for obtaining the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned. |
| <code>syncSessionToken?</code> | <code>string</code> | A token containing a session ID, identity ID, and expiration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRecords(request)`

- **OnSuccess**: <code>[ListRecordsResponse](src/models/list-records-response.ts)</code>
- **OnError**: throws <code>[Operations.ListRecordsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRecordsResponse, Operations.ListRecordsError&gt;</code>, with `result.value` of type <code>[ListRecordsResponse](src/models/list-records-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserSessions(request: Operations.ListUserSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListUserSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the active sessions for the currently signed-in user. Amazon Cognito authorizes this operation with the user's access token and returns all of the user's active sessions across every app client in the user pool, including both token sessions and SSO sessions. The IsCurrentSession field identifies the session that the calling access token belongs to. The results are eventually consistent, and new sessions are typically included within a few seconds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listUserSessions({
    xAmzTarget: XAmzTargetListUserSessions.AwsCognitoIdentityProviderServiceListUserSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListUserSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listUserSessions({
    xAmzTarget: XAmzTargetListUserSessions.AwsCognitoIdentityProviderServiceListUserSessions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserSessions](src/models/xamz-target-list-user-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listUserSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListUserSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listUserSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListUserSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebAuthnCredentials(request: Operations.ListWebAuthnCredentialsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListWebAuthnCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a list of the currently signed-in user's registered passkey, or WebAuthn, credentials. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listWebAuthnCredentials({
    xAmzTarget: XAmzTargetListWebAuthnCredentials.AwsCognitoIdentityProviderServiceListWebAuthnCredentials,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListWebAuthnCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listWebAuthnCredentials({
    xAmzTarget: XAmzTargetListWebAuthnCredentials.AwsCognitoIdentityProviderServiceListWebAuthnCredentials,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListWebAuthnCredentials](src/models/xamz-target-list-web-authn-credentials.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listWebAuthnCredentials(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListWebAuthnCredentialsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listWebAuthnCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListWebAuthnCredentialsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>lookupDeveloperIdentity2(request: Operations.LookupDeveloperIdentity2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.LookupDeveloperIdentity2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. LookupDeveloperIdentity is intended for low-throughput control plane operations: for example, to enable customer service to locate an identity ID by username. If you are using it for higher-volume operations such as user authentication, your requests are likely to be throttled. GetOpenIdTokenForDeveloperIdentity is a better option for higher-volume operations for user authentication. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.lookupDeveloperIdentity2({
    xAmzTarget: XAmzTargetLookupDeveloperIdentity.AwsCognitoIdentityServiceLookupDeveloperIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.LookupDeveloperIdentity2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .lookupDeveloperIdentity2({
    xAmzTarget: XAmzTargetLookupDeveloperIdentity.AwsCognitoIdentityServiceLookupDeveloperIdentity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetLookupDeveloperIdentity](src/models/xamz-target-lookup-developer-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.lookupDeveloperIdentity2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.LookupDeveloperIdentity2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.lookupDeveloperIdentity2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.LookupDeveloperIdentity2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergeDeveloperIdentities2(request: Operations.MergeDeveloperIdentities2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergeDeveloperIdentities2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. The number of linked logins is limited to 20. So, the number of linked logins for the source user, SourceUserIdentifier, and the destination user, DestinationUserIdentifier, together should not be larger than 20. Otherwise, an exception will be thrown. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergeDeveloperIdentities2({
    xAmzTarget: XAmzTargetMergeDeveloperIdentities.AwsCognitoIdentityServiceMergeDeveloperIdentities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergeDeveloperIdentities2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergeDeveloperIdentities2({
    xAmzTarget: XAmzTargetMergeDeveloperIdentities.AwsCognitoIdentityServiceMergeDeveloperIdentities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergeDeveloperIdentities](src/models/xamz-target-merge-developer-identities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergeDeveloperIdentities2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergeDeveloperIdentities2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergeDeveloperIdentities2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergeDeveloperIdentities2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerDevice(request: Operations.RegisterDeviceRequest, options?: RequestOptions): ApiPromise&lt;RegisterDeviceResponse, Operations.RegisterDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a device to receive push sync notifications.This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials. RegisterDevice The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 368f9200-3eca-449e-93b3-7b9c08d8e185 X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.RegisterDevice HOST: cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T194643Z X-AMZ-SECURITY-TOKEN: AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= { "Operation": "com.amazonaws.cognito.sync.model#RegisterDevice", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "Platform": "GCM", "Token": "PUSH_TOKEN" } } 1.1 200 OK x-amzn-requestid: 368f9200-3eca-449e-93b3-7b9c08d8e185 date: Sat, 04 Oct 2014 19:46:44 GMT content-type: application/json content-length: 145 { "Output": { "__type": "com.amazonaws.cognito.sync.model#RegisterDeviceResponse", "DeviceId": "5cd28fbe-dd83-47ab-9f83-190

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.registerDevice({
    identityPoolId: "some example string",
    identityId: "some example string",
  });
  // TODO: Handle 'response' of type RegisterDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .registerDevice({ identityPoolId: "some example string", identityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. Here, the ID of the pool that the identity belongs to. |
| <code>identityId</code> | <code>string</code> | The unique ID for this identity. |
| <code>body?</code> | <code>[IdentitypoolsIdentityDeviceRequest](src/models/identitypools-identity-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerDevice(request)`

- **OnSuccess**: <code>[RegisterDeviceResponse](src/models/register-device-response.ts)</code>
- **OnError**: throws <code>[Operations.RegisterDeviceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterDeviceResponse, Operations.RegisterDeviceError&gt;</code>, with `result.value` of type <code>[RegisterDeviceResponse](src/models/register-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resendConfirmationCode2(request: Operations.ResendConfirmationCode2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ResendConfirmationCode2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resends the code that confirms a new account for a user who has signed up in your user pool. Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes property of your user pool. When you prompt new users for the confirmation code, include a "Resend code" option that generates a call to this API operation. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.resendConfirmationCode2({
    xAmzTarget: XAmzTargetResendConfirmationCode.AwsCognitoIdentityProviderServiceResendConfirmationCode,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResendConfirmationCode2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resendConfirmationCode2({
    xAmzTarget: XAmzTargetResendConfirmationCode.AwsCognitoIdentityProviderServiceResendConfirmationCode,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResendConfirmationCode](src/models/xamz-target-resend-confirmation-code.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resendConfirmationCode2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ResendConfirmationCode2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resendConfirmationCode2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ResendConfirmationCode2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>respondToAuthChallenge2(request: Operations.RespondToAuthChallenge2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RespondToAuthChallenge2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. A RespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. For more information about custom authentication challenges, see Custom authentication challenge Lambda triggers. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.respondToAuthChallenge2({
    xAmzTarget: XAmzTargetRespondToAuthChallenge.AwsCognitoIdentityProviderServiceRespondToAuthChallenge,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RespondToAuthChallenge2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .respondToAuthChallenge2({
    xAmzTarget: XAmzTargetRespondToAuthChallenge.AwsCognitoIdentityProviderServiceRespondToAuthChallenge,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRespondToAuthChallenge](src/models/xamz-target-respond-to-auth-challenge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.respondToAuthChallenge2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RespondToAuthChallenge2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.respondToAuthChallenge2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RespondToAuthChallenge2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeUserSession(request: Operations.RevokeUserSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RevokeUserSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes a specific session for the currently signed-in user. Amazon Cognito authorizes this operation with the user's access token, revokes all refresh and access tokens that are associated with the session, and deletes the session record. You can't revoke the session that the calling access token belongs to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.revokeUserSession({
    xAmzTarget: XAmzTargetRevokeUserSession.AwsCognitoIdentityProviderServiceRevokeUserSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RevokeUserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .revokeUserSession({
    xAmzTarget: XAmzTargetRevokeUserSession.AwsCognitoIdentityProviderServiceRevokeUserSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRevokeUserSession](src/models/xamz-target-revoke-user-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.revokeUserSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RevokeUserSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.revokeUserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RevokeUserSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setCognitoEvents(request: Operations.SetCognitoEventsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.SetCognitoEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.setCognitoEvents({ identityPoolId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetCognitoEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setCognitoEvents({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | The Cognito Identity Pool to use when configuring Cognito Events |
| <code>body?</code> | <code>[IdentitypoolsEventsRequest](src/models/identitypools-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setCognitoEvents(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.SetCognitoEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setCognitoEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.SetCognitoEventsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setIdentityPoolConfiguration(request: Operations.SetIdentityPoolConfigurationRequest, options?: RequestOptions): ApiPromise&lt;SetIdentityPoolConfigurationResponse, Operations.SetIdentityPoolConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the necessary configuration for push sync.This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity. SetIdentityPoolConfiguration The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: a46db021-f5dd-45d6-af5b-7069fa4a211b X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.SetIdentityPoolConfiguration HOST: cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T200006Z AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= { "Operation": "com.amazonaws.cognito.sync.model#SetIdentityPoolConfiguration", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "ID_POOL_ID", "PushSync": { "ApplicationArns": ["PLATFORMARN1", "PLATFORMARN2"], "RoleArn": "ROLEARN" } } } 1.1 200 OK x-amzn-requestid: a46db021-f5dd-45d6-af5b-7069fa4a211b date: Sat, 04 Oct 2014 20:00:06 GMT content-type: application/json content-length: 332 { "Output": { "__type": "com.amazonaws.cognito.sync.model#SetIdentityPoolConfigur

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.setIdentityPoolConfiguration({
    identityPoolId: "some example string",
  });
  // TODO: Handle 'response' of type SetIdentityPoolConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetIdentityPoolConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setIdentityPoolConfiguration({ identityPoolId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SetIdentityPoolConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. This is the ID of the pool to modify. |
| <code>body?</code> | <code>[IdentitypoolsConfigurationRequest](src/models/identitypools-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setIdentityPoolConfiguration(request)`

- **OnSuccess**: <code>[SetIdentityPoolConfigurationResponse](src/models/set-identity-pool-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.SetIdentityPoolConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setIdentityPoolConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SetIdentityPoolConfigurationResponse, Operations.SetIdentityPoolConfigurationError&gt;</code>, with `result.value` of type <code>[SetIdentityPoolConfigurationResponse](src/models/set-identity-pool-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUserPoolClientSessionConfiguration(request: Operations.SetUserPoolClientSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetUserPoolClientSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the session configuration for a user pool app client. The configurable client-level setting is the maximum validity period for silent reuse of an SSO session. This operation performs a full replacement of the client-level session configuration; every request parameter is required, and session tracking must be enabled for the user pool. The user pool must be in the Essentials or Plus tier. Otherwise, this operation returns a FeatureUnavailableInTierException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setUserPoolClientSessionConfiguration({
    xAmzTarget:
      XAmzTargetSetUserPoolClientSessionConfiguration.AwsCognitoIdentityProviderServiceSetUserPoolClientSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetUserPoolClientSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setUserPoolClientSessionConfiguration({
    xAmzTarget:
      XAmzTargetSetUserPoolClientSessionConfiguration.AwsCognitoIdentityProviderServiceSetUserPoolClientSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUserPoolClientSessionConfiguration](src/models/xamz-target-set-user-pool-client-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setUserPoolClientSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetUserPoolClientSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setUserPoolClientSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetUserPoolClientSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUserPoolSessionConfiguration(request: Operations.SetUserPoolSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetUserPoolSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables or disables session tracking for a user pool, and sets the pool-wide maximum number of active token sessions that each user can have. This operation performs a full replacement of the pool-level session configuration; every request parameter is required. The user pool must be in the Essentials or Plus tier. Otherwise, this operation returns a FeatureUnavailableInTierException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setUserPoolSessionConfiguration({
    xAmzTarget:
      XAmzTargetSetUserPoolSessionConfiguration.AwsCognitoIdentityProviderServiceSetUserPoolSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetUserPoolSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setUserPoolSessionConfiguration({
    xAmzTarget:
      XAmzTargetSetUserPoolSessionConfiguration.AwsCognitoIdentityProviderServiceSetUserPoolSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUserPoolSessionConfiguration](src/models/xamz-target-set-user-pool-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setUserPoolSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetUserPoolSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setUserPoolSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetUserPoolSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>signUp2(request: Operations.SignUp2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SignUp2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a user with an app client and requests a user name, password, and user attributes in the user pool. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , you can send messages only to v

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.signUp2({ xAmzTarget: XAmzTargetSignUp.AwsCognitoIdentityProviderServiceSignUp });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SignUp2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .signUp2({ xAmzTarget: XAmzTargetSignUp.AwsCognitoIdentityProviderServiceSignUp })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSignUp](src/models/xamz-target-sign-up.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.signUp2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SignUp2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.signUp2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SignUp2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startWebAuthnRegistration(request: Operations.StartWebAuthnRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartWebAuthnRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests credential creation options from your user pool for the currently signed-in user. Returns information about the user pool, the user profile, and authentication requirements. Users must provide this information in their request to enroll your application with their passkey provider. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startWebAuthnRegistration({
    xAmzTarget:
      XAmzTargetStartWebAuthnRegistration.AwsCognitoIdentityProviderServiceStartWebAuthnRegistration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartWebAuthnRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startWebAuthnRegistration({
    xAmzTarget:
      XAmzTargetStartWebAuthnRegistration.AwsCognitoIdentityProviderServiceStartWebAuthnRegistration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartWebAuthnRegistration](src/models/xamz-target-start-web-authn-registration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startWebAuthnRegistration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartWebAuthnRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startWebAuthnRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartWebAuthnRegistrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>subscribeToDataset(request: Operations.SubscribeToDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.SubscribeToDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscribes to receive notifications when a dataset is modified by another device.This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials. SubscribeToDataset The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 8b9932b7-201d-4418-a960-0a470e11de9f X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.SubscribeToDataset HOST: cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195350Z X-AMZ-SECURITY-TOKEN: AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= { "Operation": "com.amazonaws.cognito.sync.model#SubscribeToDataset", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "Rufus", "DeviceId": "5cd28fbe-dd83-47ab-9f83-19093a5fb014" } } 1.1 200 OK x-amzn-requestid: 8b9932b7-201d-4418-a960-0a470e11de9f date: Sat, 04 Oct 2014 19:53:50 GMT content-type: application/json content-length: 99 { "Output": { "__type": "com.amazonaws.cognito.sync

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.subscribeToDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
    deviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubscribeToDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .subscribeToDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
    deviceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. The ID of the pool to which the identity belongs. |
| <code>identityId</code> | <code>string</code> | Unique ID for this identity. |
| <code>datasetName</code> | <code>string</code> | The name of the dataset to subcribe to. |
| <code>deviceId</code> | <code>string</code> | The unique ID generated for this device by Cognito. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.subscribeToDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.SubscribeToDatasetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.subscribeToDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.SubscribeToDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unlinkDeveloperIdentity2(request: Operations.UnlinkDeveloperIdentity2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UnlinkDeveloperIdentity2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. You must use Amazon Web Services developer credentials to call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.unlinkDeveloperIdentity2({
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity.AwsCognitoIdentityServiceUnlinkDeveloperIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnlinkDeveloperIdentity2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unlinkDeveloperIdentity2({
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity.AwsCognitoIdentityServiceUnlinkDeveloperIdentity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnlinkDeveloperIdentity](src/models/xamz-target-unlink-developer-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unlinkDeveloperIdentity2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UnlinkDeveloperIdentity2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unlinkDeveloperIdentity2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UnlinkDeveloperIdentity2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unlinkIdentity2(request: Operations.UnlinkIdentity2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UnlinkIdentity2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. This is a public API. You do not need any credentials to call this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.unlinkIdentity2({
    xAmzTarget: XAmzTargetUnlinkIdentity.AwsCognitoIdentityServiceUnlinkIdentity,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnlinkIdentity2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unlinkIdentity2({ xAmzTarget: XAmzTargetUnlinkIdentity.AwsCognitoIdentityServiceUnlinkIdentity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnlinkIdentity](src/models/xamz-target-unlink-identity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unlinkIdentity2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UnlinkIdentity2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unlinkIdentity2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UnlinkIdentity2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsubscribeFromDataset(request: Operations.UnsubscribeFromDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UnsubscribeFromDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unsubscribes from receiving notifications when a dataset is modified by another device.This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials. UnsubscribeFromDataset The following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZ-REQUESTSUPERTRACE: true X-AMZN-REQUESTID: 676896d6-14ca-45b1-8029-6d36b10a077e X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.UnsubscribeFromDataset HOST: cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195446Z X-AMZ-SECURITY-TOKEN: AUTHORIZATION: AWS4-HMAC-SHA256 Credential=, SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= { "Operation": "com.amazonaws.cognito.sync.model#UnsubscribeFromDataset", "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId": "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "Rufus", "DeviceId": "5cd28fbe-dd83-47ab-9f83-19093a5fb014" } } 1.1 200 OK x-amzn-requestid: 676896d6-14ca-45b1-8029-6d36b10a077e date: Sat, 04 Oct 2014 19:54:46 GMT content-type: application/json content-length: 103 { 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.unsubscribeFromDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
    deviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnsubscribeFromDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unsubscribeFromDataset({
    identityPoolId: "some example string",
    identityId: "some example string",
    datasetName: "some example string",
    deviceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityPoolId</code> | <code>string</code> | A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. The ID of the pool to which this identity belongs. |
| <code>identityId</code> | <code>string</code> | Unique ID for this identity. |
| <code>datasetName</code> | <code>string</code> | The name of the dataset from which to unsubcribe. |
| <code>deviceId</code> | <code>string</code> | The unique ID generated for this device by Cognito. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unsubscribeFromDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UnsubscribeFromDatasetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unsubscribeFromDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UnsubscribeFromDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProvisionedLimit(request: Operations.UpdateProvisionedLimitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateProvisionedLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the provisioned limit for a specific API category. The value must be between the default limit and your account-level maximum limit in Service Quotas. Managed login user pools don't support adjustments to the UserAuthentication or UserFederation categories. To increase these limits, submit a Service Quotas increase request. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateProvisionedLimit({
    xAmzTarget: XAmzTargetUpdateProvisionedLimit.AwsCognitoIdentityProviderServiceUpdateProvisionedLimit,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateProvisionedLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateProvisionedLimit({
    xAmzTarget: XAmzTargetUpdateProvisionedLimit.AwsCognitoIdentityProviderServiceUpdateProvisionedLimit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProvisionedLimit](src/models/xamz-target-update-provisioned-limit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateProvisionedLimit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateProvisionedLimitError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateProvisionedLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateProvisionedLimitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifySoftwareToken2(request: Operations.VerifySoftwareToken2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.VerifySoftwareToken2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers the current user's time-based one-time password (TOTP) authenticator with a code generated in their authenticator app from a private key that's supplied by your user pool. Marks the user's software token MFA status as "verified" if successful. The request takes an access token or a session string, but not both. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verifySoftwareToken2({
    xAmzTarget: XAmzTargetVerifySoftwareToken.AwsCognitoIdentityProviderServiceVerifySoftwareToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.VerifySoftwareToken2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verifySoftwareToken2({
    xAmzTarget: XAmzTargetVerifySoftwareToken.AwsCognitoIdentityProviderServiceVerifySoftwareToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifySoftwareToken](src/models/xamz-target-verify-software-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verifySoftwareToken2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.VerifySoftwareToken2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verifySoftwareToken2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.VerifySoftwareToken2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyUserAttribute2(request: Operations.VerifyUserAttribute2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.VerifyUserAttribute2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a verification code for a signed-in user who has added or changed a value of an auto-verified attribute. When successful, the user's attribute becomes verified and the attribute email_verified or phone_number_verified becomes true. If your user pool requires verification before Amazon Cognito updates the attribute value, this operation updates the affected attribute to its pending value. Authorize this action with a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verifyUserAttribute2({
    xAmzTarget: XAmzTargetVerifyUserAttribute.AwsCognitoIdentityProviderServiceVerifyUserAttribute,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.VerifyUserAttribute2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verifyUserAttribute2({
    xAmzTarget: XAmzTargetVerifyUserAttribute.AwsCognitoIdentityProviderServiceVerifyUserAttribute,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyUserAttribute](src/models/xamz-target-verify-user-attribute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verifyUserAttribute2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.VerifyUserAttribute2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verifyUserAttribute2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.VerifyUserAttribute2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Term

> Source: [Term](src/resources/term.ts)

<details>
<summary><code>createTerms(request: Term.CreateTermsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.CreateTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. You can provide URLs for terms documents in the languages that are supported by managed login localization. Amazon Cognito directs users to the terms documents for their current language, with fallback to default if no document exists for the language. Each request accepts one type of terms document and a map of language-to-link for that document type. You must provide both types of terms documents in at least one language before Amazon Cognito displays your terms documents. Supply each type in separate requests. For more information, see Terms documents. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.createTerms({
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderTermApi.AwsCognitoIdentityProviderServiceCreateTerms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Term.CreateTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .createTerms({
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderTermApi.AwsCognitoIdentityProviderServiceCreateTerms,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCognitoIdentityProviderTermApi](src/models/xamz-target-amazon-cognito-identity-provider-term-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.createTerms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.CreateTermsError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.createTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.CreateTermsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTerms(request: Term.DeleteTermsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.DeleteTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the terms documents with the requested ID from your app client. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.deleteTerms({
    xAmzTarget: XAmzTargetDeleteTerms.AwsCognitoIdentityProviderServiceDeleteTerms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Term.DeleteTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .deleteTerms({ xAmzTarget: XAmzTargetDeleteTerms.AwsCognitoIdentityProviderServiceDeleteTerms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTerms](src/models/xamz-target-delete-terms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.deleteTerms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.DeleteTermsError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.deleteTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.DeleteTermsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTerms(request: Term.DescribeTermsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.DescribeTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for the requested terms documents ID. For more information, see Terms documents. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.describeTerms({
    xAmzTarget: XAmzTargetDescribeTerms.AwsCognitoIdentityProviderServiceDescribeTerms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Term.DescribeTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .describeTerms({ xAmzTarget: XAmzTargetDescribeTerms.AwsCognitoIdentityProviderServiceDescribeTerms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTerms](src/models/xamz-target-describe-terms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.describeTerms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.DescribeTermsError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.describeTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.DescribeTermsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTermsByClient(request: Term.DescribeTermsByClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.DescribeTermsByClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for the terms documents that are associated with an app client, identified by the app client ID, user pool ID, and terms name. For more information, see Terms documents. To call DescribeTermsByClient, you must have the cognito-idp:DescribeTermsByClient Identity and Access Management (IAM) permission. An IAM policy that denies cognito-idp:DescribeTerms also denies requests to DescribeTermsByClient. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.describeTermsByClient({
    xAmzTarget: XAmzTargetDescribeTermsByClient.AwsCognitoIdentityProviderServiceDescribeTermsByClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type Term.DescribeTermsByClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .describeTermsByClient({
    xAmzTarget: XAmzTargetDescribeTermsByClient.AwsCognitoIdentityProviderServiceDescribeTermsByClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTermsByClient](src/models/xamz-target-describe-terms-by-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.describeTermsByClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.DescribeTermsByClientError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.describeTermsByClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.DescribeTermsByClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTerms(request: Term.ListTermsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.ListTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about all terms documents for the requested user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.listTerms({ xAmzTarget: XAmzTargetListTerms.AwsCognitoIdentityProviderServiceListTerms });
} catch (err) {
  // TODO: Handle 'err' of type Term.ListTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .listTerms({ xAmzTarget: XAmzTargetListTerms.AwsCognitoIdentityProviderServiceListTerms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTerms](src/models/xamz-target-list-terms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.listTerms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.ListTermsError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.listTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.ListTermsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTerms(request: Term.UpdateTermsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Term.UpdateTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies existing terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. You can provide URLs for terms documents in the languages that are supported by managed login localization. Amazon Cognito directs users to the terms documents for their current language, with fallback to default if no document exists for the language. Each request accepts one type of terms document and a map of language-to-link for that document type. You must provide both types of terms documents in at least one language before Amazon Cognito displays your terms documents. Supply each type in separate requests. For more information, see Terms documents. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.term.updateTerms({
    xAmzTarget: XAmzTargetUpdateTerms.AwsCognitoIdentityProviderServiceUpdateTerms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Term.UpdateTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.term
  .updateTerms({ xAmzTarget: XAmzTargetUpdateTerms.AwsCognitoIdentityProviderServiceUpdateTerms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTerms](src/models/xamz-target-update-terms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.term.updateTerms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Term.UpdateTermsError](src/resources/term.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.term.updateTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Term.UpdateTermsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UserPoolClientSecret

> Source: [UserPoolClientSecret](src/resources/user-pool-client-secret.ts)

<details>
<summary><code>addUserPoolClientSecret(request: UserPoolClientSecret.AddUserPoolClientSecretRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolClientSecret.AddUserPoolClientSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new client secret for an existing confidential user pool app client. Supports up to 2 active secrets per app client for zero-downtime credential rotation workflows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolClientSecret.addUserPoolClientSecret({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi.AwsCognitoIdentityProviderServiceAddUserPoolClientSecret,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolClientSecret.AddUserPoolClientSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolClientSecret
  .addUserPoolClientSecret({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi.AwsCognitoIdentityProviderServiceAddUserPoolClientSecret,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi](src/models/xamz-target-amazon-cognito-identity-provider-user-pool-client-secret-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolClientSecret.addUserPoolClientSecret(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolClientSecret.AddUserPoolClientSecretError](src/resources/user-pool-client-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolClientSecret.addUserPoolClientSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolClientSecret.AddUserPoolClientSecretError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPoolClientSecret(request: UserPoolClientSecret.DeleteUserPoolClientSecretRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolClientSecret.DeleteUserPoolClientSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific client secret from a user pool app client. You cannot delete the last remaining secret for an app client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolClientSecret.deleteUserPoolClientSecret({
    xAmzTarget:
      XAmzTargetDeleteUserPoolClientSecret.AwsCognitoIdentityProviderServiceDeleteUserPoolClientSecret,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolClientSecret.DeleteUserPoolClientSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolClientSecret
  .deleteUserPoolClientSecret({
    xAmzTarget:
      XAmzTargetDeleteUserPoolClientSecret.AwsCognitoIdentityProviderServiceDeleteUserPoolClientSecret,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserPoolClientSecret](src/models/xamz-target-delete-user-pool-client-secret.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolClientSecret.deleteUserPoolClientSecret(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolClientSecret.DeleteUserPoolClientSecretError](src/resources/user-pool-client-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolClientSecret.deleteUserPoolClientSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolClientSecret.DeleteUserPoolClientSecretError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserPoolClientSecrets(request: UserPoolClientSecret.ListUserPoolClientSecretsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolClientSecret.ListUserPoolClientSecretsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all client secrets associated with a user pool app client. Returns metadata about the secrets. The response does not include pagination tokens as there are only 2 secrets at any given time and we return both with every ListUserPoolClientSecrets call. For security reasons, the response never reveals the actual secret value in ClientSecretValue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolClientSecret.listUserPoolClientSecrets({
    xAmzTarget:
      XAmzTargetListUserPoolClientSecrets.AwsCognitoIdentityProviderServiceListUserPoolClientSecrets,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolClientSecret.ListUserPoolClientSecretsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolClientSecret
  .listUserPoolClientSecrets({
    xAmzTarget:
      XAmzTargetListUserPoolClientSecrets.AwsCognitoIdentityProviderServiceListUserPoolClientSecrets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserPoolClientSecrets](src/models/xamz-target-list-user-pool-client-secrets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolClientSecret.listUserPoolClientSecrets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolClientSecret.ListUserPoolClientSecretsError](src/resources/user-pool-client-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolClientSecret.listUserPoolClientSecrets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolClientSecret.ListUserPoolClientSecretsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UserPoolReplica

> Source: [UserPoolReplica](src/resources/user-pool-replica.ts)

<details>
<summary><code>createUserPoolReplica(request: UserPoolReplica.CreateUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolReplica.CreateUserPoolReplicaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a replica of an existing user pool in a specified Amazon Web Services Region. The replica enables multi-region replication for high availability and disaster recovery. To create a replica, you must have permissions to create user pools in the target Region. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolReplica.createUserPoolReplica({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi.AwsCognitoIdentityProviderServiceCreateUserPoolReplica,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolReplica.CreateUserPoolReplicaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolReplica
  .createUserPoolReplica({
    xAmzTarget:
      XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi.AwsCognitoIdentityProviderServiceCreateUserPoolReplica,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi](src/models/xamz-target-amazon-cognito-identity-provider-user-pool-replica-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolReplica.createUserPoolReplica(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolReplica.CreateUserPoolReplicaError](src/resources/user-pool-replica.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolReplica.createUserPoolReplica(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolReplica.CreateUserPoolReplicaError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPoolReplica(request: UserPoolReplica.DeleteUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolReplica.DeleteUserPoolReplicaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a secondary replica user pool. You can only delete replicas that are in the INACTIVE status. This operation must be called from the primary Region. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolReplica.deleteUserPoolReplica({
    xAmzTarget: XAmzTargetDeleteUserPoolReplica.AwsCognitoIdentityProviderServiceDeleteUserPoolReplica,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolReplica.DeleteUserPoolReplicaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolReplica
  .deleteUserPoolReplica({
    xAmzTarget: XAmzTargetDeleteUserPoolReplica.AwsCognitoIdentityProviderServiceDeleteUserPoolReplica,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUserPoolReplica](src/models/xamz-target-delete-user-pool-replica.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolReplica.deleteUserPoolReplica(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolReplica.DeleteUserPoolReplicaError](src/resources/user-pool-replica.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolReplica.deleteUserPoolReplica(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolReplica.DeleteUserPoolReplicaError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserPoolReplicas(request: UserPoolReplica.ListUserPoolReplicasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolReplica.ListUserPoolReplicasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all replicas for a user pool, including both primary and secondary replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolReplica.listUserPoolReplicas({
    xAmzTarget: XAmzTargetListUserPoolReplicas.AwsCognitoIdentityProviderServiceListUserPoolReplicas,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolReplica.ListUserPoolReplicasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolReplica
  .listUserPoolReplicas({
    xAmzTarget: XAmzTargetListUserPoolReplicas.AwsCognitoIdentityProviderServiceListUserPoolReplicas,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUserPoolReplicas](src/models/xamz-target-list-user-pool-replicas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolReplica.listUserPoolReplicas(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolReplica.ListUserPoolReplicasError](src/resources/user-pool-replica.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolReplica.listUserPoolReplicas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolReplica.ListUserPoolReplicasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserPoolReplica(request: UserPoolReplica.UpdateUserPoolReplicaRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPoolReplica.UpdateUserPoolReplicaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates replica-specific settings for a user pool replica. You can modify the status to activate or deactivate the replica. This request can be made in both primary and secondary regions of the user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPoolReplica.updateUserPoolReplica({
    xAmzTarget: XAmzTargetUpdateUserPoolReplica.AwsCognitoIdentityProviderServiceUpdateUserPoolReplica,
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPoolReplica.UpdateUserPoolReplicaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPoolReplica
  .updateUserPoolReplica({
    xAmzTarget: XAmzTargetUpdateUserPoolReplica.AwsCognitoIdentityProviderServiceUpdateUserPoolReplica,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUserPoolReplica](src/models/xamz-target-update-user-pool-replica.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPoolReplica.updateUserPoolReplica(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPoolReplica.UpdateUserPoolReplicaError](src/resources/user-pool-replica.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPoolReplica.updateUserPoolReplica(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPoolReplica.UpdateUserPoolReplicaError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCognitoError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

