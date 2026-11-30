import assert from 'node:assert/strict'
import { afterEach, before, beforeEach, test } from 'node:test'

import { App } from '../src/index.ts'

let app: App
let baseUrl: string

before(async () => {
  app = new App()
  await app.init()
})

beforeEach(async () => {
  const address = await app.start(0)
  baseUrl = `http://127.0.0.1:${address.port}`
})

afterEach(async () => await app.stop())

void test('serves the home page at /', async () => {
  const response = await fetch(`${baseUrl}/`)

  assert.equal(response.status, 200)
  assert.equal(await response.text(), 'Hello from typescript-project-template')
})

void test('adds numbers at /api/add', async () => {
  const response = await fetch(`${baseUrl}/api/add`, {
    body: JSON.stringify({ a: 3, b: 13 }),
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
  })

  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { result: 16 })
})

void test('returns 404 for an unknown path', async () => {
  const response = await fetch(`${baseUrl}/not-found`)

  assert.equal(response.status, 404)
  assert.equal(await response.text(), 'Not Found')
})
