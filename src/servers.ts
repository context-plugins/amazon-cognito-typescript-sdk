import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  defaultAmazonCognitoIdentityProviderDatasetsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cognito-identity.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cognito-idp.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCognitoIdentityProviderDatasetsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cognito-sync.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
    defaultAmazonCognitoIdentityProviderDatasetsApi: resolveBaseUrl(
      defaultAmazonCognitoIdentityProviderDatasetsApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    defaultAmazonCognitoIdentityProviderDatasetsApi: (subPath) => ({
      baseUrl: base.defaultAmazonCognitoIdentityProviderDatasetsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function defaultAmazonCognitoIdentityProviderDatasetsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCognitoIdentityProviderDatasetsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCognitoIdentityProviderDatasetsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCognitoIdentityProviderDatasetsApi.region.decode(
        options.serverOptions?.defaultAmazonCognitoIdentityProviderDatasetsApi?.region,
      ),
    },
  };
}
