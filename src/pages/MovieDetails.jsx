import { useParams } from 'react-router-dom'

export default function MovieDetails() {
  const { id } = useParams()

  return (
    <section>
      <h1>Movie Details</h1>
      <p>Movie ID: {id}</p>
    </section>
  )
}
