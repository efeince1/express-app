import { Request, Response, NextFunction } from 'express'

const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // use dummy data for now
    const users = ['John Doe', 'Jane Doe', 'John Smith', 'Jane Smith']
    res.status(200).json(users)
  } catch (error) {
    next(error)
  }
}

// TODO (step 4): validate username + email and return createdAt
const createUserV1 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(501).json({ error: 'POST /v1/users is not implemented yet' })
  } catch (error) {
    next(error)
  }
}

// TODO (step 4): validate name + surname + email and return createdAt
const createUserV2 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(501).json({ error: 'POST /v2/users is not implemented yet' })
  } catch (error) {
    next(error)
  }
}

export default {
  getAll,
  createUserV1,
  createUserV2,
}
