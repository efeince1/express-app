import { Router } from 'express'
import userController from './controller'
import validate from '../../middlewares/validate'
import { createUserV1Schema, createUserV2Schema } from './validation'

// v1: a user has a username and an email
export const usersV1Router: Router = Router()

usersV1Router.route('/').get(userController.getAll).post(validate(createUserV1Schema), userController.createUserV1)

// v2: a user has a name, a surname and an email
export const usersV2Router: Router = Router()

usersV2Router.route('/').post(validate(createUserV2Schema), userController.createUserV2)
