import merge from 'lodash/merge.js'
import cloneDeep from 'lodash/cloneDeep.js'
import { AuthNamespace, LoginApproachServiceName } from '@node-in-layers/auth'
import * as config from './config.base.mjs'
import { RawSystemConfig } from './src/types.js'

export default async (): RawSystemConfig => {
  const instance = config.default()
  const cloned = cloneDeep(instance)
  const existingApproaches =
    cloned[AuthNamespace.Api]?.authentication?.loginApproaches ?? []
  return merge(cloned, {
    environment: 'local',
    exampleSecret: {
      type: 'nil-secret',
      key: 'example.secret',
    },
    [AuthNamespace.Api]: {
      authentication: {
        loginApproaches: [
          LoginApproachServiceName.SharedSecretAuthLogin,
          ...existingApproaches,
        ],
        sharedSecret: {
          secret: {
            type: 'nil-secret',
            key: 'SHARED_SECRET',
          },
          autoProvision: true,
        },
        skipAllAuthentication: false,
      },
    },
  })
}
