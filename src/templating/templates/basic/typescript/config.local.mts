import merge from 'lodash/merge.js'
import cloneDeep from 'lodash/cloneDeep.js'
import * as config from './config.base.mjs'
import { RawSystemConfig } from './src/types.js'

export default async (): Promise<RawSystemConfig> => {
  const instance = await config.default()
  const cloned = cloneDeep(instance)
  return merge(cloned, {
    environment: 'local',
    exampleSecret: {
      type: 'nil-secret',
      key: 'example.secret',
    },
  })
}
