import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SignIn({ setUser }){
  const [name,setName] = useState('')
  const navigate = useNavigate()
  function submit(e){
    e.preventDefault()
    if(!name) return alert('Enter a name')
    localStorage.setItem('user', name)
    if (setUser) setUser(name)
    navigate('/movies')
  }
  return (
    <div className="card">
      <h2>Sign in</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
        <button className="btn" type="submit">Sign in</button>
      </form>
    </div>
  )
}
