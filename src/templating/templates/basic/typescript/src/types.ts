import { ConfigWith } from '@node-in-layers/core'
import { DataConfig } from '@node-in-layers/data'
import { SecretsDomainConfig } from '@node-in-layers/secrets'

export type SystemConfig = ConfigWith<[DataConfig, SecretsDomainConfig]>
