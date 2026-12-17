import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Progress } from './Progress'

describe('Progress bounds', () => {
  afterEach(cleanup)

  it.each([
    { value: 15, max: 10, expectedNow: 10, expectedMax: 10, width: '100%' },
    { value: -1, max: 10, expectedNow: 0, expectedMax: 10, width: '0%' },
    { value: 5, max: 10, expectedNow: 5, expectedMax: 10, width: '50%' },
    { value: Number.NaN, max: 10, expectedNow: 0, expectedMax: 10, width: '0%' },
    { value: Infinity, max: 10, expectedNow: 0, expectedMax: 10, width: '0%' },
    { value: 5, max: 0, expectedNow: 0, expectedMax: 1, width: '0%' },
    { value: 5, max: Infinity, expectedNow: 0, expectedMax: 1, width: '0%' },
  ])('keeps the visual and accessible ranges valid (%j)', ({ value, max, expectedNow, expectedMax, width }) => {
    render(<Progress value={value} max={max} />)

    const progress = screen.getByRole('progressbar', { name: 'Прогресс' })
    expect(progress.getAttribute('aria-valuemin')).toBe('0')
    expect(progress.getAttribute('aria-valuemax')).toBe(String(expectedMax))
    expect(progress.getAttribute('aria-valuenow')).toBe(String(expectedNow))
    expect((progress.firstElementChild as HTMLElement).style.width).toBe(width)
  })
})
