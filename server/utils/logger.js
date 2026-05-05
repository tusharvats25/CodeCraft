const { createLogger, format, transports } = require('winston')

const { combine, timestamp, printf, colorize, errors } = format

// Custom log format
const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`
})

const logger = createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    process.env.NODE_ENV !== 'production' ? colorize() : format.uncolorize(),
    logFormat,
  ),
  transports: [
    new transports.Console(),
    // In production you'd add a file or remote transport here
  ],
})

module.exports = logger
