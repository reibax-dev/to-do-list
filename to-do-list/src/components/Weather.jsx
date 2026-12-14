
import { useState , useEffect } from "react"


export default function Weather ( )  {
    
    const [ weatherResults, setWeatherResults ] = useState ( null )
    const [weatherError, setWeatherError] = useState(false)

    useEffect(() => {
        async function loadWeather() {
            const params = new URLSearchParams({
                latitude: cities.map(city => city.latitude).join(','),
                longitude: cities.map(city => city.longitude).join(','),
                current: 'temperature_2m,weather_code',
            })

            try {
                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?${params}`
                )
                if (!response.ok) {
                    throw new Error(`Weather request failed: ${response.status}`)
                }

                const results = await response.json()
                setWeatherResults(results)
            } catch {
                setWeatherError(true)
            }
        }

        loadWeather()
    }, [])

 return (
    <div className="weather">
        <h3>Weather</h3>

      {cities.map((city, index) => 
        { const result = weatherResults ?.[index]            
          const temperature = result ?.current ?.temperature_2m
          const unit = result ?.current_units ?.temperature_2m
        return <p key = {city.cityName}>{city.cityName} 
        {Number.isFinite(temperature) && <span> {temperature} {unit}</span>}</p>})}
        {weatherResults === null && !weatherError && <p>Loading weather...</p>}
        {weatherError && <p>Weather unavailable</p>}

    </div>   
)}

const bilbao = {
    cityName: 'Bilbao',
    latitude:43.26,
    longitude: -2.9300003,
    timezone: 'Europe/Madrid',

}

const bangkok = {
    cityName: 'Bangkok',
    latitude: 13.76,
    longitude: 100.50,
    timezone: 'Asia/Bangkok',

}

const cities = [ bilbao, bangkok ]