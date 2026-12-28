import { createClient as createAuthMcpClient } from '@node-in-layers/auth/mcp-client/index.js'
import { System } from '../system/types.js'

export const createClient = createAuthMcpClient<System['features']>
