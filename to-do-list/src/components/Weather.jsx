
import { useState , useEffect } from "react"


const weatherLabels = [
    { codes: [0], label: 'Clear sky' },
    { codes: [1], label: 'Mainly clear' },
    { codes: [2], label: 'Partly cloudy' },
    { codes: [3], label: 'Overcast' },
    { codes: [45], label: 'Fog' },
    { codes: [48], label: 'Freezing fog' },
    { codes: [51, 53, 55], label: 'Drizzle' },
    { codes: [56, 57], label: 'Freezing drizzle' },
    { codes: [61, 63, 65], label: 'Rain' },
    { codes: [66, 67], label: 'Freezing rain' },
    { codes: [71, 73, 75], label: 'Snow' },
    { codes: [77], label: 'Snow grains' },
    { codes: [80, 81, 82], label: 'Rain showers' },
    { codes: [85, 86], label: 'Snow showers' },
    { codes: [95], label: 'Thunderstorm' },
    { codes: [96, 99], label: 'Thunderstorm with hail' },
]

export default function Weather ( )  {
    
    const [ weatherResults, setWeatherResults ] = useState ( null )
    const [weatherError, setWeatherError] = useState(false)
    const [ now , setNow] = useState (() => new Date ())
    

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

    useEffect(() => {
        const intervalId = setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => clearInterval(intervalId)
    }, [])
    

 return (
    <div className="weather">
        <h3>Weather</h3>

      {cities.map((city, index) => 
       {const result = weatherResults ?.[index]            
        const temperature = result ?.current ?.temperature_2m
        const unit = result ?.current_units ?.temperature_2m
        const weather = result ?.current ?.weather_code
        const weatherGroup = weatherLabels.find( (group) => {
          return group.codes.includes( weather)
          })
        const formatter = new Intl.DateTimeFormat('es-ES', {
          timeZone: city.timezone,
          hour: '2-digit',
          minute: '2-digit',
        })
        const localTime = formatter.format(now)

        return (
          <p key={city.cityName}>
            {city.cityName}
            {Number.isFinite(temperature) && (
              <span>
                {' · '}{temperature} {unit}
                {Number.isFinite(weather) && (
                  <span>{' - '}{weatherGroup?.label ?? 'Unknown Conditions'}</span>
                )}
              </span>
            )}
            <span>{' - '}{localTime}</span>
          </p>
        )
      })}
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