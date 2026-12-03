// Picks the best YouTube trailer from TMDB's list of videos
export function findTrailer(videos = []) {
  const youtube = videos.filter((video) => video.site === 'YouTube')

  return (
    youtube.find((video) => video.type === 'Trailer' && video.official) ??
    youtube.find((video) => video.type === 'Trailer') ??
    youtube.find((video) => video.type === 'Teaser') ??
    null
  )
}
