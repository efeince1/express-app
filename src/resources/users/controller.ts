import { Request, Response, NextFunction } from 'express'
import { CreateUserV1Input, CreateUserV2Input } from './validation'

// Hardcoded users (no database in this assignment)
const users = [
  { username: 'john_doe', email: 'john.doe@example.com', createdAt: '2026-01-10T09:00:00.000Z' },
  { username: 'jane_doe', email: 'jane.doe@example.com', createdAt: '2026-02-14T12:30:00.000Z' },
  { username: 'john_smith', email: 'john.smith@example.com', createdAt: '2026-03-21T08:15:00.000Z' },
  { username: 'jane_smith', email: 'jane.smith@example.com', createdAt: '2026-04-05T17:45:00.000Z' },
]

const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json(users)
  } catch (error) {
    next(error)
  }
}

// POST /v1/users: body is already validated and cleaned by the validate middleware
const createUserV1 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, email } = req.body as CreateUserV1Input

    // In a real app the user would be saved to the database here
    const user = {
      username,
      email,
      createdAt: new Date().toISOString(),
    }

    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
}

// POST /v2/users: body is already validated and cleaned by the validate middleware
const createUserV2 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, surname, email } = req.body as CreateUserV2Input

    // In a real app the user would be saved to the database here
    const user = {
      name,
      surname,
      email,
      createdAt: new Date().toISOString(),
    }

    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
}

export default {
  getAll,
  createUserV1,
  createUserV2,
}
