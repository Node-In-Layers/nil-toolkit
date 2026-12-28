import merge from 'lodash/merge.js'
import omit from 'lodash/omit.js'
import type { AuthMcpClientConfig } from '@node-in-layers/auth/mcp-client/types.js'
import { CoreNamespace } from '@node-in-layers/core'
import { McpClientNamespace } from '@node-in-layers/mcp-client'
import * as mcpClientDomain from '@node-in-layers/mcp-client/client/index.js'
import * as mcpDataDomain from '@node-in-layers/mcp-client/data/index.js'
import * as mcpDomain from '@node-in-layers/mcp-client/mcp/index.js'
import pkg from '../package.json' with { type: 'json' }
import * as client from './client/index.js'
import * as health from './health/index.js'
import { RawSdkConfig, SdkBasicConfig } from './types.js'

const _isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null
}

const _clientSliceFromRawConfig = (
  config: RawSdkConfig
): SdkBasicConfig[typeof McpClientNamespace.client] => {
  const clientSlice = config[McpClientNamespace.client]
  if (!_isRecord(clientSlice) || !('mcp' in clientSlice)) {
    throw new Error(
      `Missing required ${McpClientNamespace.client} configuration`
    )
  }
  return clientSlice as SdkBasicConfig[typeof McpClientNamespace.client]
}

const _coreSliceFromRawConfig = (config: RawSdkConfig) => {
  const coreSlice = config[CoreNamespace.root]
  if (!_isRecord(coreSlice)) {
    return undefined
  }
  return coreSlice
}

export const create = async (
  config: RawSdkConfig
): Promise<AuthMcpClientConfig> => {
  const {
    domains: extraDomains = [],
    version,
    ...clientSlice
  } = _clientSliceFromRawConfig(config)

  const restConfig = omit(config, McpClientNamespace.client)
  const coreSlice = _coreSliceFromRawConfig(config)
  const baseConfig = coreSlice
    ? {
        ...restConfig,
        [CoreNamespace.root]: omit(coreSlice, 'domains'),
      }
    : restConfig

  const clientConfig = merge({}, baseConfig, {
    ...(config.systemName ? { systemName: config.systemName } : {}),
    environment: config.environment,
    [McpClientNamespace.client]: {
      ...clientSlice,
      domains: [
        mcpClientDomain,
        client,
        mcpDataDomain,
        mcpDomain,
        health,
        ...extraDomains,
      ],
      version: version ?? pkg.version,
    },
  }) as AuthMcpClientConfig

  return clientConfig
}
