import { describe, expect, it } from 'vitest'
import { returnPath, intentLabel } from './return-path'

describe('login return path', () => {
  it('distinguishes the two publishing journeys', () => {
    expect(intentLabel('/orders/publish')).toBe('发布需求')
    expect(intentLabel('/orders/publish-capacity')).toBe('发布供给')
    expect(returnPath('/orders/123')).toBe('/orders/123')
  })
  it('returns home for an absent or external target', () => {
    for (const value of [undefined, ['a'], 'https://example.org', '//example.org', '/login']) {
      expect(returnPath(value)).toBe('/')
    }
  })
})
