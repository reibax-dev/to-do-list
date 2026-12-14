
import { useState , useEffect } from "react"
import styles from "./Weather.module.css"


/**
 * Configuración de una ciudad para la consulta y el reloj local.
 * @typedef {object} WeatherCity
 * @property {string} cityName Nombre que se muestra en el widget.
 * @property {number} latitude Latitud en grados decimales.
 * @property {number} longitude Longitud en grados decimales.
 * @property {string} timezone Identificador de zona horaria IANA.
 */

/**
 * Campos de la respuesta de Open-Meteo que utiliza el widget.
 * @typedef {object} WeatherResult
 * @property {{temperature_2m: number, weather_code: number}} current Temperatura y código meteorológico actuales.
 * @property {{temperature_2m: string}} current_units Unidad de la temperatura.
 */

/**
 * Agrupa los códigos meteorológicos que se muestran con la misma descripción.
 * @type {{codes: number[], label: string, icon: string}[]}
 */
const weatherLabels = [
    { codes: [0], label: 'Clear sky', icon: '☀️' },
    { codes: [1], label: 'Mainly clear', icon: '🌤️' },
    { codes: [2], label: 'Partly cloudy', icon: '⛅' },
    { codes: [3], label: 'Overcast', icon: '☁️' },
    { codes: [45], label: 'Fog', icon: '🌫️' },
    { codes: [48], label: 'Freezing fog', icon: '🌫️' },
    { codes: [51, 53, 55], label: 'Drizzle', icon: '🌦️' },
    { codes: [56, 57], label: 'Freezing drizzle', icon: '🌧️' },
    { codes: [61, 63, 65], label: 'Rain', icon: '🌧️' },
    { codes: [66, 67], label: 'Freezing rain', icon: '🌧️' },
    { codes: [71, 73, 75], label: 'Snow', icon: '❄️' },
    { codes: [77], label: 'Snow grains', icon: '❄️' },
    { codes: [80, 81, 82], label: 'Rain showers', icon: '🌧️' },
    { codes: [85, 86], label: 'Snow showers', icon: '🌨️' },
    { codes: [95], label: 'Thunderstorm', icon: '⛈️' },
    { codes: [96, 99], label: 'Thunderstorm with hail', icon: '⛈️' },
]

/**
 * Muestra la temperatura, el estado del cielo y la hora local de cada ciudad.
 * La hora procede del reloj del dispositivo y se formatea según la zona de la ciudad.
 * @returns {import('react').ReactElement} Widget con las ciudades y el estado de la consulta.
 */
export default function Weather ( )  {
    
    /** @type {[WeatherResult[] | null, import('react').Dispatch<import('react').SetStateAction<WeatherResult[] | null>>]} */
    const [ weatherResults, setWeatherResults ] = useState ( null )
    const [weatherError, setWeatherError] = useState(false)
    const [ now , setNow] = useState (() => new Date ())
    

    useEffect(() => {
        /**
         * Consulta ambas ciudades en una sola petición y guarda los resultados en el orden de cities.
         * Activa el mensaje de error si la consulta o la lectura de la respuesta falla.
         * @returns {Promise<void>}
         */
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

    /** Actualiza el reloj cada segundo y detiene el intervalo al desmontar el widget. */
    useEffect(() => {
        const intervalId = setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => clearInterval(intervalId)
    }, [])
    

    return (
        <section className={styles.weather} aria-label="Weather">
            <h3>Weather</h3>
            <div className={styles.cities}>
                {cities.map((city, index) => {
                    const result = weatherResults?.[index]
                    const temperature = result?.current?.temperature_2m
                    const unit = result?.current_units?.temperature_2m
                    const weather = result?.current?.weather_code
                    const weatherGroup = weatherLabels.find(group => group.codes.includes(weather))
                    const localTime = new Intl.DateTimeFormat('es-ES', {
                        timeZone: city.timezone,
                        hour: '2-digit',
                        minute: '2-digit',
                    }).format(now)

                    return (
                        <article key={city.cityName} className={styles.city}>
                            <div className={styles.cityHeader}>
                                <h4>{city.cityName}</h4>
                                <span className={styles.clock} aria-label={`Local time: ${localTime}`}>{localTime}</span>
                            </div>
                            {Number.isFinite(temperature) && (
                                <div className={styles.conditions}>
                                    <strong>{temperature} {unit}</strong>
                                    {Number.isFinite(weather) && (
                                        <span>
                                            {weatherGroup && <span aria-hidden="true">{weatherGroup.icon} </span>}
                                            {weatherGroup?.label ?? 'Unknown conditions'}
                                        </span>
                                    )}
                                </div>
                            )}
                        </article>
                    )
                })}
            </div>
            {weatherResults === null && !weatherError && <p role="status">Loading weather...</p>}
            {weatherError && <p role="status">Weather unavailable</p>}
        </section>
    )
}

/** @type {WeatherCity} */
const bilbao = {
    cityName: 'Bilbao',
    latitude:43.26,
    longitude: -2.9300003,
    timezone: 'Europe/Madrid',

}

/** @type {WeatherCity} */
const bangkok = {
    cityName: 'Bangkok',
    latitude: 13.76,
    longitude: 100.50,
    timezone: 'Asia/Bangkok',

}


/**
 * Orden compartido por las coordenadas enviadas y las filas del widget.
 * @type {WeatherCity[]}
 */
const cities = [ bilbao, bangkok ]