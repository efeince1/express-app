import { Router } from 'express'
import { usersV1Router, usersV2Router } from '../resources/users/routes'

// Version 1 of the API → mounted at /v1 in app.ts
export const v1Routes: Router = Router()

v1Routes.use('/users', usersV1Router)

// Version 2 of the API → mounted at /v2 in app.ts
export const v2Routes: Router = Router()

v2Routes.use('/users', usersV2Router)
