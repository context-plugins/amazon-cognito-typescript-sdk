import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateIdentityPoolSchema,
  type XAmzTargetCreateIdentityPool,
} from "../models/xamz-target-create-identity-pool.js";
import {
  xAmzTargetDeleteIdentitiesSchema,
  type XAmzTargetDeleteIdentities,
} from "../models/xamz-target-delete-identities.js";
import {
  xAmzTargetDeleteIdentityPoolSchema,
  type XAmzTargetDeleteIdentityPool,
} from "../models/xamz-target-delete-identity-pool.js";
import {
  xAmzTargetDescribeIdentityPoolSchema,
  type XAmzTargetDescribeIdentityPool,
} from "../models/xamz-target-describe-identity-pool.js";
import {
  xAmzTargetDescribeIdentitySchema,
  type XAmzTargetDescribeIdentity,
} from "../models/xamz-target-describe-identity.js";
import {
  xAmzTargetGetCredentialsForIdentitySchema,
  type XAmzTargetGetCredentialsForIdentity,
} from "../models/xamz-target-get-credentials-for-identity.js";
import { xAmzTargetGetIdSchema, type XAmzTargetGetId } from "../models/xamz-target-get-id.js";
import {
  xAmzTargetGetIdentityPoolRolesSchema,
  type XAmzTargetGetIdentityPoolRoles,
} from "../models/xamz-target-get-identity-pool-roles.js";
import {
  xAmzTargetGetOpenIdTokenForDeveloperIdentitySchema,
  type XAmzTargetGetOpenIdTokenForDeveloperIdentity,
} from "../models/xamz-target-get-open-id-token-for-developer-identity.js";
import {
  xAmzTargetGetOpenIdTokenSchema,
  type XAmzTargetGetOpenIdToken,
} from "../models/xamz-target-get-open-id-token.js";
import {
  xAmzTargetGetPrincipalTagAttributeMapSchema,
  type XAmzTargetGetPrincipalTagAttributeMap,
} from "../models/xamz-target-get-principal-tag-attribute-map.js";
import {
  xAmzTargetListIdentitiesSchema,
  type XAmzTargetListIdentities,
} from "../models/xamz-target-list-identities.js";
import {
  xAmzTargetListIdentityPoolsSchema,
  type XAmzTargetListIdentityPools,
} from "../models/xamz-target-list-identity-pools.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetMergeDeveloperIdentitiesSchema,
  type XAmzTargetMergeDeveloperIdentities,
} from "../models/xamz-target-merge-developer-identities.js";
import {
  xAmzTargetSetIdentityPoolRolesSchema,
  type XAmzTargetSetIdentityPoolRoles,
} from "../models/xamz-target-set-identity-pool-roles.js";
import {
  xAmzTargetSetPrincipalTagAttributeMapSchema,
  type XAmzTargetSetPrincipalTagAttributeMap,
} from "../models/xamz-target-set-principal-tag-attribute-map.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUnlinkDeveloperIdentitySchema,
  type XAmzTargetUnlinkDeveloperIdentity,
} from "../models/xamz-target-unlink-developer-identity.js";
import {
  xAmzTargetUnlinkIdentitySchema,
  type XAmzTargetUnlinkIdentity,
} from "../models/xamz-target-unlink-identity.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateIdentityPoolSchema,
  type XAmzTargetUpdateIdentityPool,
} from "../models/xamz-target-update-identity-pool.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AmazonCognitoIdentity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Identity Pool
   *
   * @remarks
   * Creates a new identity pool. The identity pool is a store of user identity information that is
   * specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as
   * follows: Facebook: graph.facebook.com Google: accounts.google.com Sign in With Apple:
   * appleid.apple.com Amazon: www.amazon.com Twitter: api.twitter.com Digits: www.digits.com If you
   * don't provide a value for a parameter, Amazon Cognito sets it to its default value. You must
   * use Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.CreateIdentityPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIdentityPool(
    request: AmazonCognitoIdentity.CreateIdentityPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.CreateIdentityPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateIdentityPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateIdentityPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.CreateIdentityPoolError,
      },
      options,
    );
  }

  /**
   * Delete Identities
   *
   * @remarks
   * Deletes identities from an identity pool. You can specify a list of 1-60 identities that you
   * want to delete. You must use Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.DeleteIdentitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIdentities(
    request: AmazonCognitoIdentity.DeleteIdentitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.DeleteIdentitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIdentities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIdentitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.DeleteIdentitiesError,
      },
      options,
    );
  }

  /**
   * Delete Identity Pool
   *
   * @remarks
   * Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with
   * the pool. You must use Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.DeleteIdentityPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIdentityPool(
    request: AmazonCognitoIdentity.DeleteIdentityPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.DeleteIdentityPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIdentityPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIdentityPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.DeleteIdentityPoolError,
      },
      options,
    );
  }

  /**
   * Describe Identity
   *
   * @remarks
   * Returns metadata related to the given identity, including when the identity was created and any
   * associated linked logins. You must use Amazon Web Services developer credentials to call this
   * operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.DescribeIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentity(
    request: AmazonCognitoIdentity.DescribeIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.DescribeIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeIdentitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.DescribeIdentityError,
      },
      options,
    );
  }

  /**
   * Describe Identity Pool
   *
   * @remarks
   * Gets details about a particular identity pool, including the pool name, ID description,
   * creation date, and current number of users. You must use Amazon Web Services developer
   * credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.DescribeIdentityPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentityPool(
    request: AmazonCognitoIdentity.DescribeIdentityPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.DescribeIdentityPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeIdentityPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeIdentityPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.DescribeIdentityPoolError,
      },
      options,
    );
  }

  /**
   * Get Credentials For Identity
   *
   * @remarks
   * Returns credentials for the provided identity ID. Any provided logins will be validated against
   * supported login providers. If the token is for cognito-identity.amazonaws.com, it will be
   * passed through to Security Token Service with the appropriate role for the token. This is a
   * public API. You do not need any credentials to call this API.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetCredentialsForIdentityError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialsForIdentity(
    request: AmazonCognitoIdentity.GetCredentialsForIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetCredentialsForIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCredentialsForIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCredentialsForIdentitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetCredentialsForIdentityError,
      },
      options,
    );
  }

  /**
   * Get Id
   *
   * @remarks
   * Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked
   * account. This is a public API. You do not need any credentials to call this API.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getId(
    request: AmazonCognitoIdentity.GetIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetIdError,
      },
      options,
    );
  }

  /**
   * Get Identity Pool Roles
   *
   * @remarks
   * Gets the roles for an identity pool. You must use Amazon Web Services developer credentials to
   * call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetIdentityPoolRolesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityPoolRoles(
    request: AmazonCognitoIdentity.GetIdentityPoolRolesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetIdentityPoolRolesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetIdentityPoolRoles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIdentityPoolRolesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetIdentityPoolRolesError,
      },
      options,
    );
  }

  /**
   * Get Open Id Token
   *
   * @remarks
   * Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You
   * can optionally add additional logins for the identity. Supplying multiple logins creates an
   * implicit link. The OpenID token is valid for 10 minutes. This is a public API. You do not need
   * any credentials to call this API.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetOpenIdTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOpenIdToken(
    request: AmazonCognitoIdentity.GetOpenIdTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetOpenIdTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOpenIdToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOpenIdTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetOpenIdTokenError,
      },
      options,
    );
  }

  /**
   * Get Open Id Token For Developer Identity
   *
   * @remarks
   * Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user
   * authenticated by your backend authentication process. Supplying multiple logins will create an
   * implicit linked account. You can only specify one developer provider as part of the Logins map,
   * which is linked to the identity pool. The developer provider is the "domain" by which Cognito
   * will refer to your users. You can use GetOpenIdTokenForDeveloperIdentity to create a new
   * identity and to link new logins (that is, user credentials issued by a public provider or
   * developer provider) to an existing identity. When you want to create a new identity, the
   * IdentityId should be null. When you want to associate a new login with an existing
   * authenticated/unauthenticated identity, you can do so by providing the existing IdentityId.
   * This API will create the identity in the specified IdentityPoolId. You must use Amazon Web
   * Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOpenIdTokenForDeveloperIdentity(
    request: AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOpenIdTokenForDeveloperIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetOpenIdTokenForDeveloperIdentitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetOpenIdTokenForDeveloperIdentityError,
      },
      options,
    );
  }

  /**
   * Get Principal Tag Attribute Map
   *
   * @remarks
   * Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.GetPrincipalTagAttributeMapError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPrincipalTagAttributeMap(
    request: AmazonCognitoIdentity.GetPrincipalTagAttributeMapRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.GetPrincipalTagAttributeMapError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPrincipalTagAttributeMap"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPrincipalTagAttributeMapSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.GetPrincipalTagAttributeMapError,
      },
      options,
    );
  }

  /**
   * List Identities
   *
   * @remarks
   * Lists the identities in an identity pool. You must use Amazon Web Services developer
   * credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.ListIdentitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdentities(
    request: AmazonCognitoIdentity.ListIdentitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.ListIdentitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIdentities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIdentitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.ListIdentitiesError,
      },
      options,
    );
  }

  /**
   * List Identity Pools
   *
   * @remarks
   * Lists all of the Cognito identity pools registered for your account. You must use Amazon Web
   * Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.ListIdentityPoolsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdentityPools(
    request: AmazonCognitoIdentity.ListIdentityPoolsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.ListIdentityPoolsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIdentityPools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIdentityPoolsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.ListIdentityPoolsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see
   * Tagging resources.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.ListTagsForResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: AmazonCognitoIdentity.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListTagsForResource"),
        auth: this.#auth.sigv4CognitoIdp,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Lookup Developer Identity
   *
   * @remarks
   * Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of
   * DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either
   * IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values,
   * the other value will be searched in the database and returned as a part of the response. If you
   * supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are
   * verified against the database, the response returns both values and is the same as the request.
   * Otherwise, a ResourceConflictException is thrown. LookupDeveloperIdentity is intended for
   * low-throughput control plane operations: for example, to enable customer service to locate an
   * identity ID by username. If you are using it for higher-volume operations such as user
   * authentication, your requests are likely to be throttled. GetOpenIdTokenForDeveloperIdentity is
   * a better option for higher-volume operations for user authentication. You must use Amazon Web
   * Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.LookupDeveloperIdentityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lookupDeveloperIdentity(
    request: AmazonCognitoIdentity.LookupDeveloperIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.LookupDeveloperIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#LookupDeveloperIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.LookupDeveloperIdentityError,
      },
      options,
    );
  }

  /**
   * Merge Developer Identities
   *
   * @remarks
   * Merges two users having different IdentityIds, existing in the same identity pool, and
   * identified by the same developer provider. You can use this action to request that discrete
   * users be merged and identified as a single user in the Cognito environment. Cognito associates
   * the given source user (SourceUserIdentifier) with the IdentityId of the
   * DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be
   * merged are associated with the same public provider, but as two different users, an exception
   * will be thrown. The number of linked logins is limited to 20. So, the number of linked logins
   * for the source user, SourceUserIdentifier, and the destination user, DestinationUserIdentifier,
   * together should not be larger than 20. Otherwise, an exception will be thrown. You must use
   * Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.MergeDeveloperIdentitiesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mergeDeveloperIdentities(
    request: AmazonCognitoIdentity.MergeDeveloperIdentitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.MergeDeveloperIdentitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergeDeveloperIdentities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergeDeveloperIdentitiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.MergeDeveloperIdentitiesError,
      },
      options,
    );
  }

  /**
   * Set Identity Pool Roles
   *
   * @remarks
   * Sets the roles for an identity pool. These roles are used when making calls to
   * GetCredentialsForIdentity action. You must use Amazon Web Services developer credentials to
   * call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.SetIdentityPoolRolesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setIdentityPoolRoles(
    request: AmazonCognitoIdentity.SetIdentityPoolRolesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.SetIdentityPoolRolesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetIdentityPoolRoles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetIdentityPoolRolesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.SetIdentityPoolRolesError,
      },
      options,
    );
  }

  /**
   * Set Principal Tag Attribute Map
   *
   * @remarks
   * You can use this operation to use default (username and clientID) attribute or custom attribute
   * mappings.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.SetPrincipalTagAttributeMapError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setPrincipalTagAttributeMap(
    request: AmazonCognitoIdentity.SetPrincipalTagAttributeMapRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.SetPrincipalTagAttributeMapError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetPrincipalTagAttributeMap"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetPrincipalTagAttributeMapSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.SetPrincipalTagAttributeMapError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to
   * categorize and manage user pools in different ways, such as by purpose, owner, environment, or
   * other criteria. Each tag consists of a key and value, both of which you define. A key is a
   * general category for more specific values. For example, if you have two versions of a user
   * pool, one for testing and another for production, you might assign an Environment tag key to
   * both user pools. The value of this key might be Test for one user pool, and Production for the
   * other. Tags are useful for cost tracking and access control. You can activate your tags so that
   * they appear on the Billing and Cost Management console, where you can track the costs
   * associated with your user pools. In an Identity and Access Management policy, you can constrain
   * permissions for user pools based on specific tags or tag values. You can use this action up to
   * 5 times per second, per account. A user pool can have as many as 50 tags.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.TagResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: AmazonCognitoIdentity.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#TagResource"),
        auth: this.#auth.sigv4CognitoIdp,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.TagResourceError,
      },
      options,
    );
  }

  /**
   * Unlink Developer Identity
   *
   * @remarks
   * Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be
   * considered new identities next time they are seen. If, for a given Cognito identity, you remove
   * all federated identities as well as the developer user identifier, the Cognito identity becomes
   * inaccessible. You must use Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.UnlinkDeveloperIdentityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unlinkDeveloperIdentity(
    request: AmazonCognitoIdentity.UnlinkDeveloperIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.UnlinkDeveloperIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnlinkDeveloperIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUnlinkDeveloperIdentitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.UnlinkDeveloperIdentityError,
      },
      options,
    );
  }

  /**
   * Unlink Identity
   *
   * @remarks
   * Unlinks a federated identity from an existing account. Unlinked logins will be considered new
   * identities next time they are seen. Removing the last linked login will make this identity
   * inaccessible. This is a public API. You do not need any credentials to call this API.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.UnlinkIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unlinkIdentity(
    request: AmazonCognitoIdentity.UnlinkIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.UnlinkIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnlinkIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnlinkIdentitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.UnlinkIdentityError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Given tag IDs that you previously assigned to a user pool, removes them.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.UntagResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: AmazonCognitoIdentity.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UntagResource"),
        auth: this.#auth.sigv4CognitoIdp,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Identity Pool
   *
   * @remarks
   * Updates the configuration of an identity pool. If you don't provide a value for a parameter,
   * Amazon Cognito sets it to its default value. You must use Amazon Web Services developer
   * credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentity.UpdateIdentityPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIdentityPool(
    request: AmazonCognitoIdentity.UpdateIdentityPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentity.UpdateIdentityPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateIdentityPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateIdentityPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentity.UpdateIdentityPoolError,
      },
      options,
    );
  }
}

export namespace AmazonCognitoIdentity {
  export type CreateIdentityPoolRequest = {
    xAmzTarget: XAmzTargetCreateIdentityPool;
  };

  export class CreateIdentityPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdentityPoolError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIdentitiesRequest = {
    xAmzTarget: XAmzTargetDeleteIdentities;
  };

  export class DeleteIdentitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdentitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIdentityPoolRequest = {
    xAmzTarget: XAmzTargetDeleteIdentityPool;
  };

  export class DeleteIdentityPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdentityPoolError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIdentityRequest = {
    xAmzTarget: XAmzTargetDescribeIdentity;
  };

  export class DescribeIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIdentityPoolRequest = {
    xAmzTarget: XAmzTargetDescribeIdentityPool;
  };

  export class DescribeIdentityPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityPoolError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetCredentialsForIdentityRequest = {
    xAmzTarget: XAmzTargetGetCredentialsForIdentity;
  };

  export class GetCredentialsForIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialsForIdentityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetIdRequest = {
    xAmzTarget: XAmzTargetGetId;
  };

  export class GetIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetIdentityPoolRolesRequest = {
    xAmzTarget: XAmzTargetGetIdentityPoolRoles;
  };

  export class GetIdentityPoolRolesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityPoolRolesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetOpenIdTokenRequest = {
    xAmzTarget: XAmzTargetGetOpenIdToken;
  };

  export class GetOpenIdTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenIdTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetOpenIdTokenForDeveloperIdentityRequest = {
    xAmzTarget: XAmzTargetGetOpenIdTokenForDeveloperIdentity;
  };

  export class GetOpenIdTokenForDeveloperIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenIdTokenForDeveloperIdentityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetPrincipalTagAttributeMapRequest = {
    xAmzTarget: XAmzTargetGetPrincipalTagAttributeMap;
  };

  export class GetPrincipalTagAttributeMapError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPrincipalTagAttributeMapError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListIdentitiesRequest = {
    xAmzTarget: XAmzTargetListIdentities;
  };

  export class ListIdentitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListIdentityPoolsRequest = {
    xAmzTarget: XAmzTargetListIdentityPools;
  };

  export class ListIdentityPoolsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentityPoolsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type LookupDeveloperIdentityRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class LookupDeveloperIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<LookupDeveloperIdentityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type MergeDeveloperIdentitiesRequest = {
    xAmzTarget: XAmzTargetMergeDeveloperIdentities;
  };

  export class MergeDeveloperIdentitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MergeDeveloperIdentitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetIdentityPoolRolesRequest = {
    xAmzTarget: XAmzTargetSetIdentityPoolRoles;
  };

  export class SetIdentityPoolRolesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetIdentityPoolRolesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetPrincipalTagAttributeMapRequest = {
    xAmzTarget: XAmzTargetSetPrincipalTagAttributeMap;
  };

  export class SetPrincipalTagAttributeMapError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetPrincipalTagAttributeMapError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UnlinkDeveloperIdentityRequest = {
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity;
  };

  export class UnlinkDeveloperIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnlinkDeveloperIdentityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UnlinkIdentityRequest = {
    xAmzTarget: XAmzTargetUnlinkIdentity;
  };

  export class UnlinkIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnlinkIdentityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIdentityPoolRequest = {
    xAmzTarget: XAmzTargetUpdateIdentityPool;
  };

  export class UpdateIdentityPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdentityPoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
