import merge from 'lodash/merge.js'
import omit from 'lodash/omit.js'
import { CoreNamespace } from '@node-in-layers/core'
import {
  CreateClientConfig,
  McpClientNamespace,
} from '@node-in-layers/mcp-client'
import * as mcpClientDomain from '@node-in-layers/mcp-client/client/index.js'
import * as mcpDataDomain from '@node-in-layers/mcp-client/data/index.js'
import * as mcpDomain from '@node-in-layers/mcp-client/mcp/index.js'
import pkg from '../package.json' with { type: 'json' }
import * as client from './client/index.js'
import * as health from './health/index.js'
import { SdkBasicConfig } from './types.js'

export const create = async (
  config: SdkBasicConfig
): Promise<CreateClientConfig> => {
  const {
    domains: extraDomains = [],
    version,
    ...clientSlice
  } = config[McpClientNamespace.client]

  const restConfig = omit(config, McpClientNamespace.client)
  const baseConfig = restConfig[CoreNamespace.root]
    ? {
        ...restConfig,
        [CoreNamespace.root]: omit(restConfig[CoreNamespace.root], 'domains'),
      }
    : restConfig

  const clientConfig: CreateClientConfig = merge({}, baseConfig, {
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
  })

  return clientConfig
}

