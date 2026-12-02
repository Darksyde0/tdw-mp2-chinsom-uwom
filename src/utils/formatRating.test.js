import { describe, it, expect } from 'vitest'
import { formatRating } from './formatRating'

describe('formatRating', () => {
  it('rounds a movie rating to one decimal place', () => {
    expect(formatRating(7.663)).toBe('7.7')
  })

  it('formats a whole number rating', () => {
    expect(formatRating(8)).toBe('8.0')
  })

  it('formats a zero rating', () => {
    expect(formatRating(0)).toBe('0.0')
  })
})
