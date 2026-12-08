import { describe, expect, it } from 'vitest'
import { questSchema } from './types'

const formSchema = questSchema.pick({ title: true, category: true })

describe('quest text fields', () => {
  it.each(['', ' ', '\t\n'])('rejects a blank title (%j)', (title) => {
    expect(formSchema.safeParse({ title, category: 'Work' }).success).toBe(false)
  })

  it.each(['', ' ', '\t\n'])('rejects a blank category (%j)', (category) => {
    expect(formSchema.safeParse({ title: 'Read', category }).success).toBe(false)
  })

  it('preserves nonblank input without silently trimming it', () => {
    const fields = { title: ' Read ', category: ' Work ' }
    expect(formSchema.parse(fields)).toEqual(fields)
  })
})
