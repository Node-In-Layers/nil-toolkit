import { ConfigWith } from '@node-in-layers/core'
import { McpServerConfig } from '@node-in-layers/mcp-server'
import { DataConfig } from '@node-in-layers/data'
import { AuthCoreConfig, AuthApiConfig } from '@node-in-layers/auth'
import { SecretsDomainConfig } from '@node-in-layers/secrets'

export type SystemConfig = ConfigWith<
  [
    DataConfig,
    McpServerConfig,
    AuthCoreConfig,
    AuthApiConfig,
    SecretsDomainConfig,
  ]
>
// Insert additional configs here