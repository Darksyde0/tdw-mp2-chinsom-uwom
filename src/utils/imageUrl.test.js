import { describe, it, expect } from 'vitest'
import { imageUrl } from './imageUrl'

describe('imageUrl', () => {
  it('builds a poster address with the default size', () => {
    expect(imageUrl('/abc.jpg')).toBe('https://image.tmdb.org/t/p/w500/abc.jpg')
  })

  it('uses the size it is given', () => {
    expect(imageUrl('/abc.jpg', 'original')).toBe(
      'https://image.tmdb.org/t/p/original/abc.jpg',
    )
  })

  it('returns null when there is no image', () => {
    expect(imageUrl(null)).toBeNull()
    expect(imageUrl(undefined)).toBeNull()
  })
})
