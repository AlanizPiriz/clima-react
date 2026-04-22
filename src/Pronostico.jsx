import './Pronostico.css'

function Pronostico({dias}) {
    return (
    <div className="pronostico">
    {dias.map((item, index) =>{
    const iconoUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
    const fecha = new Date(item.dt_txt)
    const fechaFormateada = fecha.toLocaleDateString('es-ES')
    return (
            <div key={index} className='tarjetas'>
                <p>{fechaFormateada}</p>
                <p>{item.main.temp} °C</p>
                <img src={iconoUrl}/>
            </div>
    )
            })}
    </div>
    )
}
export default Pronostico