

export default function Weather ( )  {

 return (
    <div className="weather">
        <h3>Weather</h3>
      {cities.map((city) => {return <p>{city.cityName}</p>})}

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