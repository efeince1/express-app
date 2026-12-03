import supertest from 'supertest'
import app from '../../src/app'

const request = supertest(app)

// Checks that a value is an ISO 8601 date-time string, e.g. 2026-11-29T16:42:05.123Z
const expectIsoDate = (value: unknown) => {
  expect(typeof value).toBe('string')
  expect(new Date(value as string).toISOString()).toBe(value)
}

describe('GET /v1/users', () => {
  test('returns the hardcoded list of users', async () => {
    const response = await request.get('/v1/users')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    expect(response.body.length).toBeGreaterThan(0)

    for (const user of response.body) {
      expect(user).toEqual({
        username: expect.any(String),
        email: expect.any(String),
        createdAt: expect.any(String),
      })
    }
  })
})

describe('POST /v1/users', () => {
  test('creates a user and adds the current time as createdAt', async () => {
    const before = Date.now()
    const response = await request.post('/v1/users').send({ username: 'efeince', email: 'efe@test.com' })
    const after = Date.now()

    expect(response.status).toBe(201)
    expect(response.body).toEqual({
      username: 'efeince',
      email: 'efe@test.com',
      createdAt: expect.any(String),
    })
    expectIsoDate(response.body.createdAt)

    const createdAt = new Date(response.body.createdAt).getTime()
    expect(createdAt).toBeGreaterThanOrEqual(before)
    expect(createdAt).toBeLessThanOrEqual(after)
  })

  test('trims the values and lowercases the email', async () => {
    const response = await request.post('/v1/users').send({ username: '  efeince ', email: ' EFE@Test.COM ' })

    expect(response.status).toBe(201)
    expect(response.body.username).toBe('efeince')
    expect(response.body.email).toBe('efe@test.com')
  })

  test('ignores extra fields and a createdAt sent by the client', async () => {
    const response = await request.post('/v1/users').send({
      username: 'efeince',
      email: 'efe@test.com',
      isAdmin: true,
      createdAt: '1999-01-01T00:00:00.000Z',
    })

    expect(response.status).toBe(201)
    expect(response.body).not.toHaveProperty('isAdmin')
    expect(response.body.createdAt).not.toBe('1999-01-01T00:00:00.000Z')
  })

  test.each([
    ['username is missing', { email: 'efe@test.com' }, 'username'],
    ['username is too short', { username: 'ef', email: 'efe@test.com' }, 'username'],
    ['username has invalid characters', { username: 'efe ince!', email: 'efe@test.com' }, 'username'],
    ['username is not a string', { username: 123, email: 'efe@test.com' }, 'username'],
    ['email is missing', { username: 'efeince' }, 'email'],
    ['email is invalid', { username: 'efeince', email: 'not-an-email' }, 'email'],
  ])('returns 400 when %s', async (_case, body, field) => {
    const response = await request.post('/v1/users').send(body)

    expect(response.status).toBe(400)
    expect(response.body.error).toBe('Validation failed')
    expect(response.body.details).toHaveProperty(field)
  })
})

describe('POST /v2/users', () => {
  test('creates a user with letters from any language', async () => {
    const response = await request
      .post('/v2/users')
      .send({ name: 'Ayşe Nur', surname: 'Çelik-Öztürk', email: 'ayse@test.com' })

    expect(response.status).toBe(201)
    expect(response.body).toEqual({
      name: 'Ayşe Nur',
      surname: 'Çelik-Öztürk',
      email: 'ayse@test.com',
      createdAt: expect.any(String),
    })
    expectIsoDate(response.body.createdAt)
  })

  test('trims the values and lowercases the email', async () => {
    const response = await request.post('/v2/users').send({ name: '  Efe ', surname: ' İnce', email: 'EFE@TEST.COM' })

    expect(response.status).toBe(201)
    expect(response.body.name).toBe('Efe')
    expect(response.body.surname).toBe('İnce')
    expect(response.body.email).toBe('efe@test.com')
  })

  test.each([
    ['name is missing', { surname: 'İnce', email: 'efe@test.com' }, 'name'],
    ['name contains digits', { name: 'Efe2', surname: 'İnce', email: 'efe@test.com' }, 'name'],
    ['surname is too short', { name: 'Efe', surname: 'I', email: 'efe@test.com' }, 'surname'],
    ['surname is too long', { name: 'Efe', surname: 'a'.repeat(51), email: 'efe@test.com' }, 'surname'],
    ['email is missing', { name: 'Efe', surname: 'İnce' }, 'email'],
    ['email is invalid', { name: 'Efe', surname: 'İnce', email: 'efe@' }, 'email'],
  ])('returns 400 when %s', async (_case, body, field) => {
    const response = await request.post('/v2/users').send(body)

    expect(response.status).toBe(400)
    expect(response.body.error).toBe('Validation failed')
    expect(response.body.details).toHaveProperty(field)
  })

  test('returns 400 when the body is not an object', async () => {
    const response = await request.post('/v2/users').send(['not', 'an', 'object'])

    expect(response.status).toBe(400)
    expect(response.body.details).toHaveProperty('body')
  })

  test('has no GET route', async () => {
    const response = await request.get('/v2/users')

    expect(response.status).toBe(404)
  })
})
