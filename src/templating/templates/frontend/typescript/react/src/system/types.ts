import { SystemConfig } from '../types.js'
import { HomeFeaturesLayer, HomeServicesLayer } from '../home/types.js'
import { SdkServicesLayer } from '../sdk/types.js'

export type SystemContext = {
  config: SystemConfig
  services: HomeServicesLayer & SdkServicesLayer
  features: HomeFeaturesLayer
}
