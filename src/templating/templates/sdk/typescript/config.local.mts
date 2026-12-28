// This really is only used for examples, as well as for the shell. (local cli)
import merge from 'lodash/merge.js'
import cloneDeep from 'lodash/cloneDeep.js'
import { AuthNamespace } from '@node-in-layers/auth'
import { McpClientNamespace } from '@node-in-layers/mcp-client'
import {
  config as secretsConfig,
} from '@node-in-layers/secrets'
import { RawSdkConfig } from './src/types.js'
import * as baseConfig from './config.base.mjs'

export default (): RawSdkConfig => {
  const cloned = cloneDeep(baseConfig.default())
  return merge(cloned, {
    environment: 'local',
    [McpClientNamespace.client]: {
      domains: [secretsConfig],
    },
    [AuthNamespace.Client]: {
      credentials: {
        sharedSecretAuth: {
          secret: {
            type: 'nil-secret',
            key: 'SHARED_SECRET',
          },
        },
      },
    },
  })
}