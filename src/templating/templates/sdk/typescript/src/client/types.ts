import type { AuthClient } from '@node-in-layers/auth/mcp-client/types.js'
import { System } from '../system/types.js'

// && append all your FeaturesLayers here. This ends up being the final outputted client.
export type Client = AuthClient<System['features']>
