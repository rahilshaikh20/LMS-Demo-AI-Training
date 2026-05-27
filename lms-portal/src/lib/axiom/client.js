import { Logger, ConsoleTransport } from '@axiomhq/logging'
import { createUseLogger } from '@axiomhq/react'

export const logger = new Logger({
  transports: [new ConsoleTransport()],
})

export const useLogger = createUseLogger(logger)
