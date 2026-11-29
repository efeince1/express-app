// Load env variables first
import '../common/env'

import mongoose from 'mongoose'
import logger from '../common/logger'

const DB_URI = process.env.MONGO_URI || process.env.LOCAL_CONNECTION_STRING

if (!DB_URI) {
  logger.fatal('MONGO_URI is not set. Copy .env.example to .env and fill it in.')
  process.exit(1)
}

mongoose.connect(DB_URI).catch((err) => {
  logger.fatal({ err }, 'Could not connect to the database')
  process.exit(1)
})

// Get current connected Database
const db = mongoose.connection

// Notify on error or success. Never log DB_URI: it contains the password!
db.on('error', (err) => logger.error({ err }, 'Database connection error'))
db.on('close', () => logger.info('Connection to the database closed'))
db.once('open', () => logger.info(`Connected to the database "${db.name}"`))

export default {
  Connection: db,
}
