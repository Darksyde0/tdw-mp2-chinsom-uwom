import { describe, it, expect } from 'vitest'
import { formatRuntime } from './formatRuntime'

describe('formatRuntime', () => {
  it('shows hours and minutes', () => {
    expect(formatRuntime(142)).toBe('2h 22m')
  })

  it('leaves out zero minutes', () => {
    expect(formatRuntime(120)).toBe('2h')
  })

  it('shows minutes alone for short films', () => {
    expect(formatRuntime(45)).toBe('45m')
  })

  it('returns null when the runtime is missing', () => {
    expect(formatRuntime(0)).toBeNull()
    expect(formatRuntime(null)).toBeNull()
  })
})
