import { expect, it } from 'vitest'
import { previewSpec } from './local-spec'

it('previews only normalized paper and quantity', () => {
  expect(previewSpec({ paper:'铜版纸', count:500, contact:'ignore' })).toBe('铜版纸 · 500 份')
})
it('rejects foreign or malformed local drafts', () => {
  for (const count of [0, -1, 1.1, '24', Infinity, 1000001]) {
    expect(previewSpec({paper:'铜版纸',count})).toBeNull()
  }
  expect(previewSpec(null)).toBeNull()
  expect(previewSpec({paper:'x',count:1})).toBeNull()
})
