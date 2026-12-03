import express from 'express'
import supertest from 'supertest'
import app from '../../src/app'
import errorHandler from '../../src/middlewares/errorHandler'

const request = supertest(app)

describe('Error handling', () => {
  test('returns 400 JSON (not HTML) for a broken JSON body', async () => {
    const response = await request
      .post('/v1/users')
      .set('Content-Type', 'application/json')
      .send('{ "username": "efeince",')

    expect(response.status).toBe(400)
    expect(response.headers['content-type']).toMatch(/application\/json/)
    expect(response.body).toEqual({ error: 'Request body is not valid JSON' })
  })

  test('returns 413 for a body that is too large', async () => {
    const response = await request.post('/v1/users').send({ username: 'a'.repeat(200 * 1024), email: 'efe@test.com' })

    expect(response.status).toBe(413)
    expect(response.body).toEqual({ error: 'Request body is too large' })
  })

  test('returns 500 without leaking error details', async () => {
    // A tiny app with a route that crashes, to test the error handler on its own
    const testApp = express()
    testApp.get('/boom', () => {
      throw new Error('secret internal details')
    })
    testApp.use(errorHandler)

    const response = await supertest(testApp).get('/boom')

    expect(response.status).toBe(500)
    expect(response.body).toEqual({ error: 'Internal server error' })
    expect(JSON.stringify(response.body)).not.toContain('secret')
  })
})
