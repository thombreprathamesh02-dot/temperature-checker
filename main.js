
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="weather-card">
    <h1>🌤️ Weather Checker</h1>
    <p>Discover the weather in your city</p>

    <div class="search-box">
      <input type="text" id="city" placeholder="Enter city name">
      <button id="searchBtn">Search</button>
    </div>

    <div class="weather-info">
      <div class="weather-icon">🌤️</div>
      <h2 id="cityName">Welcome!</h2>
      <h1 id="temperature">--°C</h1>
      <p id="condition">Search your city</p>

      <div class="details">
        <div>
          <h3 id="humidity">--%</h3>
          <p>Humidity</p>
        </div>
        <div>
          <h3 id="wind">--</h3>
          <p>Wind Speed</p>
        </div>
      </div>
    </div>

    <p id="error"></p>
  </div>
`

const API_KEY = 'YOUR_API_KEY'

async function checkWeather() {
  const city = document.querySelector('#city').value.trim()
  const error = document.querySelector('#error')

  if (!city) {
    error.textContent = 'Please enter a city name!'
    return
  }

  if (API_KEY === 'YOUR_API_KEY') {
    error.textContent = 'Weather API key is required!'
    return
  }

  error.textContent = 'Loading...'

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'City not found')
    }

    document.querySelector('#cityName').textContent = data.name
    document.querySelector('#temperature').textContent =
      Math.round(data.main.temp) + '°C'

    document.querySelector('#condition').textContent =
      data.weather[0].description

    document.querySelector('#humidity').textContent =
      data.main.humidity + '%'

    document.querySelector('#wind').textContent =
      data.wind.speed + ' m/s'

    error.textContent = ''
  } catch (err) {
    error.textContent = err.message
  }
}

document.querySelector('#searchBtn').addEventListener('click', checkWeather)

document.querySelector('#city').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkWeather()
})
