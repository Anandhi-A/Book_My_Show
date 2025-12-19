import { Link, useNavigate } from 'react-router-dom'

export default function Navbar({ user, setUser }){
  const navigate = useNavigate()
  function signOut(){
    localStorage.removeItem('user')
    if (setUser) setUser(null)
    navigate('/signin')
  }
  return (
    <header className="nav">
      <div className="nav-left">
        <Link to="/movies" className="logo">BookMyShow</Link>
      </div>
      <nav className="nav-right">
        <Link to="/movies">Movies</Link>
        <Link to="/theatres">Theatres</Link>
        {user ? (
          <>
            <span className="user">{user}</span>
            <button className="btn" onClick={signOut}>Sign out</button>
          </>
        ) : (
          <Link to="/signin">Sign in</Link>
        )}
      </nav>
    </header>
  )
}
