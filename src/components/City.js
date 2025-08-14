import sun from '../img/only-sun.svg'
import clouds from '../img/clouds.svg'
import Edit from './Edit'

function City({ city, deleteWeather, editWeather }) {
  return (
    <div className="city">
      <h3>{city.name}</h3>
      <p>Температура: {city.temp}</p>
      <p>Ощущается: {city.feels}</p>
      {city.temp >= 10 ? <img src={sun} /> : <img src={clouds} />}
      <button onClick={() => deleteWeather(city.name)}>Удалить</button>

       
      <Edit oldName={city.name} editWeather={editWeather} />
    </div>
  )
}

export default City
