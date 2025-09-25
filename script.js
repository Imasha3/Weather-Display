const weatherDisplay = document.getElementById('weatherDisplay');
const forecastDisplay = document.getElementById('forecastDisplay');
const countrySelect = document.getElementById('countrySelect');
const useLocationBtn = document.getElementById('useLocation');
const toggleMode = document.getElementById('toggleMode');

const countryCoords = {
  'LK': { name: 'Sri Lanka', lat: 7.8731, lon: 80.7718 },
  'US': { name: 'USA', lat: 38.8951, lon: -77.0364 },
  'IN': { name: 'India', lat: 28.6139, lon: 77.2090 },
  'JP': { name: 'Japan', lat: 35.6895, lon: 139.6917 },
  'GB': { name: 'UK', lat: 51.5074, lon: -0.1278 }
};

function getWeatherIcon(code) {
  const icons = {
    0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️",
    45: "🌫️", 48: "🌫️",
    51: "🌦️", 53: "🌧️", 55: "🌧️",
    61: "🌧️", 63: "🌧️", 65: "🌧️",
    71: "❄️", 73: "❄️", 75: "❄️",
    80: "🌦️", 81: "🌧️", 82: "🌧️",
    95: "⛈️", 96: "⛈️", 99: "⛈️"
  };
  return icons[code] || "🌈";
}

function fetchWeather(lat, lon, place = "Your Location") {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const weather = data.current_weather;
      const forecast = data.daily;

      weatherDisplay.innerHTML = `
        <h3>${getWeatherIcon(weather.weathercode)} Weather in ${place}</h3>
        <p><strong>Temperature:</strong> ${weather.temperature} °C</p>
        <p><strong>Wind Speed:</strong> ${weather.windspeed} km/h</p>
      `;

      let forecastHTML = `<h4>📅 3-Day Forecast</h4>`;
      for (let i = 0; i < 3; i++) {
        forecastHTML += `
          <p>${forecast.time[i]} — ${getWeatherIcon(forecast.weathercode[i])} 
          Min: ${forecast.temperature_2m_min[i]}°C, Max: ${forecast.temperature_2m_max[i]}°C</p>`;
      }
      forecastDisplay.innerHTML = forecastHTML;
    })
    .catch(err => {
      console.error(err);
      weatherDisplay.innerHTML = `<p>⚠️ Failed to get weather data.</p>`;
    });
}

countrySelect.addEventListener('change', () => {
  const code = countrySelect.value;
  const data = countryCoords[code];
  if (data) fetchWeather(data.lat, data.lon, data.name);
});

useLocationBtn.addEventListener('click', () => {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(latitude, longitude);
      },
      err => {
        console.error(err);
        alert("Location access denied.");
      }
    );
  } else {
    alert("Geolocation not supported.");
  }
});

toggleMode.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
