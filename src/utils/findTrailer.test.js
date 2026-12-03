import { describe, it, expect } from 'vitest'
import { findTrailer } from './findTrailer'

describe('findTrailer', () => {
  it('prefers an official YouTube trailer', () => {
    const videos = [
      { key: 'a', site: 'YouTube', type: 'Teaser', official: true },
      { key: 'b', site: 'YouTube', type: 'Trailer', official: false },
      { key: 'c', site: 'YouTube', type: 'Trailer', official: true },
    ]
    expect(findTrailer(videos).key).toBe('c')
  })

  it('ignores videos that are not on YouTube', () => {
    const videos = [
      { key: 'v', site: 'Vimeo', type: 'Trailer', official: true },
    ]
    expect(findTrailer(videos)).toBeNull()
  })

  it('returns null when there are no videos', () => {
    expect(findTrailer()).toBeNull()
  })
})
