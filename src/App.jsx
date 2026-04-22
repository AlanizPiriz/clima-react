import { useState } from "react"
import ClimaCard from "./climaCard"
import './App.css'
import Pronostico from "./Pronostico"

function App() {
  const [ciudad, setCiudad] = useState('')
  const [clima, setClima] = useState(null)
  const [pronostico, setPronostico] = useState(null)

  const API_KEY = '93a4e2a1be7134c345a6acade67a68c5'

  function buscar() {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`)
      .then(res => res.json())
      .then(datos => {
        
        //console.log(datos)
        setClima(datos)
      })
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`)
      .then(res => res.json())
      .then(datos => {
        const diasFiltrados = datos.list.filter(item => item.dt_txt.includes('12:00:00'))
        console.log(datos)
        setPronostico(diasFiltrados)
      })
  }
 
  return (
    <div className="container">
      <div className="buscador">
        <input 
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
        placeholder="Escribe una ciudad..."
        />
        <button onClick={buscar}>Buscar</button>
        
      </div>
      {clima && <ClimaCard clima={clima} />}
      {pronostico && <Pronostico dias={pronostico} />}
    </div>
  )
}

export default App