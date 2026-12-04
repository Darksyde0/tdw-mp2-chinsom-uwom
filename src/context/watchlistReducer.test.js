import { describe, it, expect } from 'vitest'
import { watchlistReducer } from './watchlistReducer'

const dune = {
  id: 1,
  title: 'Dune',
  poster_path: '/dune.jpg',
  overview: 'Long text',
}
const alien = { id: 2, title: 'Alien', poster_path: '/alien.jpg' }

describe('watchlistReducer', () => {
  it('adds a movie to the front of the list', () => {
    const state = watchlistReducer([], { type: 'ADD_MOVIE', movie: dune })
    const next = watchlistReducer(state, { type: 'ADD_MOVIE', movie: alien })
    expect(next.map((movie) => movie.id)).toEqual([2, 1])
  })

  it('does not add the same movie twice', () => {
    const state = watchlistReducer([], { type: 'ADD_MOVIE', movie: dune })
    const next = watchlistReducer(state, { type: 'ADD_MOVIE', movie: dune })
    expect(next).toHaveLength(1)
    expect(next).toBe(state)
  })

  it('keeps only the fields a card needs', () => {
    const state = watchlistReducer([], { type: 'ADD_MOVIE', movie: dune })
    expect(state[0].overview).toBeUndefined()
  })

  it('removes a movie by id without changing the original list', () => {
    const state = [
      { id: 1, title: 'Dune' },
      { id: 2, title: 'Alien' },
    ]
    const next = watchlistReducer(state, { type: 'REMOVE_MOVIE', id: 1 })
    expect(next).toEqual([{ id: 2, title: 'Alien' }])
    expect(state).toHaveLength(2)
  })

  it('clears the whole list', () => {
    const next = watchlistReducer([{ id: 1 }], { type: 'CLEAR_WATCHLIST' })
    expect(next).toEqual([])
  })
})
