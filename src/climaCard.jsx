import './climaCard.css'


function ClimaCard({clima}) {
    const iconoUrl = `https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`
    return (
        <div className='climaCard'>
            <h2>{clima.name}</h2>
            <p>Temperatura: {clima.main.temp} ºC</p>
            <p>{clima.weather[0].description}</p>
            <p>Humedad: {clima.main.humidity}%</p>
            <img src={iconoUrl}></img>
        </div>
    )
}

export default ClimaCard