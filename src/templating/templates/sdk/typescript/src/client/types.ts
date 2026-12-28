import type { Client as McpClient } from '@node-in-layers/mcp-client'
import { System } from '../system/types.js'

// && append all your FeaturesLayers here. This ends up being the final outputted client.
export type Client = McpClient<System['features']>
