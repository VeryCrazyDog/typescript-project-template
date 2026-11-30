import assert from 'node:assert/strict'
import { test } from 'node:test'

import { handle } from './add.ts'

void test('should return the result for two input numbers', async () => {
  const reqBody = JSON.stringify({ a: 1, b: 2 })

  const respBody = await handle(reqBody)

  assert.deepEqual(JSON.parse(respBody), { result: 3 })
})
