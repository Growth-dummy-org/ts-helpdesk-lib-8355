// TypeScript helpdesk utility library (build variant 3)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-helpdesk-token-123'

export interface HelpdeskOptions {
  name: string
  tags?: any // 'any' weakens typing (smell)
}

export function createHelpdesk(opts: HelpdeskOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
