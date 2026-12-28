import { ConfigWith, CoreConfig, CoreNamespace } from '@node-in-layers/core'
import {
  ClientConfig,
  ClientConfigValue,
  McpClientNamespace,
} from '@node-in-layers/mcp-client'

export type SdkClientConfigValue = Omit<ClientConfigValue, 'domains'> &
  Readonly<{
    domains?: ClientConfigValue['domains']
  }>

export type SdkBasicConfig = Readonly<{
  /**
   * The name of the overarching system that is using this client.
   * Either a CLI, a frontend, or a backend.
   */
  systemName?: string
  environment: string
  [CoreNamespace.root]?: Partial<CoreConfig>
  [McpClientNamespace.client]: SdkClientConfigValue
  // Insert any of your additional configurations here.
}>

export type SdkConfig = ConfigWith<[ClientConfig]>
