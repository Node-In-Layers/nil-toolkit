import type { AuthClientDomainConfig } from '@node-in-layers/auth'
import { Config, ConfigWith, CoreNamespace } from '@node-in-layers/core'
import {
  ClientConfigValue,
  McpClientNamespace,
} from '@node-in-layers/mcp-client'

type OmitNested<T, K1 extends keyof T, K2 extends keyof T[K1]> = Omit<T, K1> & {
  [P in K1]: Omit<T[K1], K2>
}

export type FrontendClientConfig = Readonly<{
  useOAuth2?: boolean
  authUser?: Readonly<{
    access_token?: string
  }>
  [McpClientNamespace.client]: Omit<ClientConfigValue, 'domains'> &
    Readonly<{
      domains?: ClientConfigValue['domains']
    }>
}> &
  AuthClientDomainConfig

/**
 * The configuration that comes directly from the source code. (Much of the config
 * is provided elsewhere.)
 */
export type LocalConfig = OmitNested<Config, CoreNamespace.root, 'domains'> &
  FrontendClientConfig

/**
 * The loaded system configuration. Use this throughout the frontend.
 */
export type SystemConfig = ConfigWith<[FrontendClientConfig]>
