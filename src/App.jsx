import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Theatres from './pages/Theatres'
import Movies from './pages/Movies'
import Booking from './pages/Booking'
import Navbar from './components/Navbar'

function App() {
  const [user, setUser] = useState(localStorage.getItem('user'))
  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <main className="container">
        <Routes>
          <Route path="/" element={user ? <Navigate to="/movies" /> : <SignIn setUser={setUser} />} />
          <Route path="/signin" element={<SignIn setUser={setUser} />} />
          <Route path="/movies" element={user ? <Movies /> : <Navigate to="/signin" />} />
          <Route path="/theatres" element={user ? <Theatres /> : <Navigate to="/signin" />} />
          <Route path="/booking" element={user ? <Booking /> : <Navigate to="/signin" />} />
        </Routes>
      </main>
    </>
  )
}

export default App
