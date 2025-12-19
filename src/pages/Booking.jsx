import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function Booking(){
  const [searchParams] = useSearchParams()
  const [movie, setMovie] = useState('')
  const [theatre, setTheatre] = useState('')
  const [date, setDate] = useState('')
  const [seats, setSeats] = useState(1)

  useEffect(()=>{
    const m = searchParams.get('movie')
    const t = searchParams.get('theatre')
    if(m) setMovie(m)
    if(t) setTheatre(t)
  },[])

  function submit(e){
    e.preventDefault()
    const booking = {movie,theatre,date,seats, id:Date.now()}
    const existing = JSON.parse(localStorage.getItem('bookings')||'[]')
    existing.push(booking)
    localStorage.setItem('bookings', JSON.stringify(existing))
    alert('Booking saved!')
  }

  return (
    <div className="card">
      <h2>Book Tickets</h2>
      <form onSubmit={submit}>
        <label>Movie</label>
        <input value={movie} onChange={e=>setMovie(e.target.value)} placeholder="Movie name" />

        <label>Theatre</label>
        <input value={theatre} onChange={e=>setTheatre(e.target.value)} placeholder="Theatre name" />

        <label>Date</label>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />

        <label>Seats</label>
        <input type="number" min="1" value={seats} onChange={e=>setSeats(Number(e.target.value))} />

        <button className="btn" type="submit">Confirm Booking</button>
      </form>
    </div>
  )
}
