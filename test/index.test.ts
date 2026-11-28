import assert from 'node:assert/strict'
import { test } from 'node:test'

import { add } from '../src/index.ts'

void test('should produce correct add result', () => {
  const addResult = add(1, 2)
  assert.equal(addResult, 3)
})
