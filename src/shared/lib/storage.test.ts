import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readJson, writeJson } from './storage'

describe('JSON storage', () => {
  beforeEach(() => localStorage.clear())

  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('round-trips a JSON value', () => {
    const value = { completed: true, count: 3 }
    writeJson('test-value', value)
    expect(readJson('test-value', {})).toEqual(value)
  })

  it('returns the fallback for an absent key', () => {
    expect(readJson('missing', [1])).toEqual([1])
  })

  it('returns the fallback for malformed JSON', () => {
    localStorage.setItem('broken', '{invalid')
    expect(readJson('broken', 42)).toBe(42)
  })

  it('returns the fallback when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })
    expect(readJson('blocked', false)).toBe(false)
  })

  it('does not throw when the storage quota is exceeded', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Full', 'QuotaExceededError')
    })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => writeJson('full', 1)).not.toThrow()
    expect(warn).toHaveBeenCalledOnce()
  })
})
