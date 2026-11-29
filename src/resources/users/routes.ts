import { Router } from 'express'
import userController from './controller'

// v1: a user has a username and an email
export const usersV1Router: Router = Router()

usersV1Router.route('/').get(userController.getAll).post(userController.createUserV1)

// v2: a user has a name, a surname and an email
export const usersV2Router: Router = Router()

usersV2Router.route('/').post(userController.createUserV2)
