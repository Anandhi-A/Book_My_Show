import { useNavigate } from 'react-router-dom'

const movies = [
  {
    id: 'm1',
    title: 'Kaantha',
    duration: '2h 10m',
    image: 'https://upload.wikimedia.org/wikipedia/en/9/91/Kaantha.jpg'
  },
  {
    id: 'm2',
    title: 'The Girlfriend',
    duration: '1h 50m',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD0a5Yea9ktwgD9uQmyIabu-H9Dvk8TeCcqg&s'
  },
  {
    id: 'm3',
    title: 'Eleven',
    duration: '1h 40m',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/f3/Eleven_film_poster.jpg'
  }
]

export default function Movies() {
  const navigate = useNavigate()

  function book(movie) {
    navigate('/booking?movie=' + encodeURIComponent(movie.title))
  }

  return (
    <div>
      <h2>Movies</h2>

      <div className="grid">
        {movies.map(m => (
          <div key={m.id} className="card">
            
            {/* Movie Image */}
            <img
              src={m.image}
              alt={m.title}
              className="movie-img"
            />

            <h3>{m.title}</h3>
            <p>{m.duration}</p>

            <button className="btn" onClick={() => book(m)}>
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
