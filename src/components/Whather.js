import City from './City'

function Wather({ cities, deleteWeather, editWeather }) {
  const content = cities.length === 0 ? (
    <p>Пока еще нет городов</p>
  ) : (
    <div>
      {cities.map(el => (
        <City
          key={el.name}
          city={el}
          deleteWeather={deleteWeather}
          editWeather={editWeather}  
        />
      ))}
    </div>
  )

  return (
    <div>
      <h2>Все города</h2>
      {content}
    </div>
  )
}

export default Wather
