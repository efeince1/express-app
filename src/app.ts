// Load env variables before anything else
import './common/env'

import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import { v1Routes, v2Routes } from './common/routes'
import unknownEndpoint from './middlewares/unknownEndpoint'
import errorHandler from './middlewares/errorHandler'

const app: Application = express()

// middleware
app.disable('x-powered-by')
app.use(cors())
app.use(helmet())
app.use(compression())
app.use(
  express.urlencoded({
    extended: true,
    limit: process.env.REQUEST_LIMIT || '100kb',
  }),
)
app.use(express.json())

// health check
app.get('/ping', (req: Request, res: Response) => {
  res.status(200).send('pong')
})

// API versions
app.use('/v1', v1Routes)
app.use('/v2', v2Routes)

// Handle unknown endpoints
app.use('*', unknownEndpoint)

// Handle errors (must be the last middleware)
app.use(errorHandler)

export default app
