import { useNavigate } from 'react-router-dom'

const theatres = [
  {id:'t1', name:'City Cinema'},
  {id:'t2', name:'Star Multiplex'},
  {id:'t3', name:'Riverside Theatre'}
]

export default function Theatres(){
  const navigate = useNavigate()
  return (
    <div>
      <h2>Theatres</h2>
      <div className="grid">
        {theatres.map(t=> (
          <div key={t.id} className="card">
            <h3>{t.name}</h3>
            <button className="btn" onClick={()=>navigate('/booking?theatre='+encodeURIComponent(t.name))}>Book</button>
          </div>
        ))}
      </div>
    </div>
  )
}
