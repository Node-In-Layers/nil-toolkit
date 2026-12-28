import { ConfigWith } from '@node-in-layers/core'
import { McpServerConfig } from '@node-in-layers/mcp-server'
import { DataConfig } from '@node-in-layers/data'
import { AuthCoreConfig, AuthApiConfig } from '@node-in-layers/auth'
import { SecretsDomainConfig, WithSecrets } from '@node-in-layers/secrets'

/**
 * Resolved system config after secrets globals replace `nil-secret` placeholders.
 */
export type SystemConfig = ConfigWith<
  [
    DataConfig,
    McpServerConfig,
    AuthCoreConfig,
    AuthApiConfig,
    SecretsDomainConfig,
  ]
>

/**
 * Raw config-file type. Any value may be the resolved value or a `nil-secret` placeholder.
 */
export type RawSystemConfig = WithSecrets<SystemConfig>
// Insert additional configs here
