import { ConfigWith } from '@node-in-layers/core'
import { DataConfig } from '@node-in-layers/data'
import { SecretsDomainConfig, WithSecrets } from '@node-in-layers/secrets'

/**
 * Resolved system config after secrets globals replace `nil-secret` placeholders.
 */
export type SystemConfig = ConfigWith<[DataConfig, SecretsDomainConfig]>
/**
 * Raw config-file type. Any value may be the resolved value or a `nil-secret` placeholder.
 */
export type RawSystemConfig = WithSecrets<SystemConfig>
