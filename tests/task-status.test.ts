import assert from 'node:assert/strict'
import test from 'node:test'

import {todoLineIsChecked} from '../src/utils/task-status'

test('recognizes Tasks plugin in-progress status as an open task', () => {
  const line = '- [/] Implement the project workflow'

  assert.equal(todoLineIsChecked(line), false)
})

test('treats done and cancelled statuses as terminal', () => {
  assert.equal(todoLineIsChecked('- [x] Finished'), true)
  assert.equal(todoLineIsChecked('- [X] Finished'), true)
  assert.equal(todoLineIsChecked('- [-] Cancelled'), true)
})

test('keeps ordinary todo status open', () => {
  assert.equal(todoLineIsChecked('- [ ] Ready'), false)
})
