import assert from 'node:assert/strict'
import test from 'node:test'

// The slice reads the persisted list once when the module loads.
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: { getItem: () => '[]' },
})
const { default: reducer, addTodo, updateTodo, removeTodo } =
  await import('../src/Redux/Features/Todoslice.js')

test('editing and removing a task preserves other tasks and earlier state', () => {
  const first = reducer(undefined, addTodo('Read'))
  const second = reducer(first, addTodo('Review'))
  const id = first.todos[0].id
  const edited = reducer(second, updateTodo({ id, text: 'Read chapter 1' }))
  assert.equal(first.todos[0].text, 'Read')
  assert.equal(edited.todos[0].text, 'Read chapter 1')
  assert.deepEqual(reducer(edited, removeTodo(id)).todos, [second.todos[1]])
})

test('an edit with an unknown ID leaves the list unchanged', () => {
  const state = reducer(undefined, addTodo('Study'))
  assert.deepEqual(reducer(state, updateTodo({ id: 'missing', text: 'Other' })), state)
})
