import { useState } from 'react'
import Form from './components/Form'
import Wather from './components/Whather'  
import sun from './img/sun.svg'
import axios from 'axios'

function App() {
  const [cities, setCities] = useState([])

  function editWeather(oldName, newName) {
  if (!newName) return;

  const API = "efe099da6adbb8e07b1f27cf1ea5590b";
  const q = newName.trim();
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${API}&units=metric`;

  axios.get(url)
    .then(res => {
      setCities(prev =>
        prev.map(c =>
          c.name === oldName
            ? {
                ...c,
                name: q,
                temp: res.data.main.temp,
                feels: res.data.main.feels_like,
              }
            : c
        )
      );
    })
    .catch(console.error);
}

  const getWeather = (city) => {
    if (!city) return
    const API = 'efe099da6adbb8e07b1f27cf1ea5590b'
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`
    axios.get(url)
      .then(res => {
        setCities(curr => [{
          name: city,
          temp: res.data.main.temp,
          feels: res.data.main.feels_like
        }, ...curr])
      })
      .catch(console.error)
  }

  const deleteWeather = (city) => {
    setCities(prev => prev.filter(el => el.name !== city))
  }

  return (
    <div className='main'>
      <img src={sun} className='sun' />
      <Form getWeather={getWeather} />
      <Wather
        cities={cities}
        deleteWeather={deleteWeather}
        editWeather={editWeather}  
      />
    </div>
  )
}

export default App
