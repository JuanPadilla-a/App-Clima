const API_KEY = "c9f6a3f183dc3ac5716169848578091b";

const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");

const errorMessage = document.getElementById("error-message");
const weatherCard = document.getElementById("weather-result");

const cityNameEl = document.getElementById("city-name");
const tempEl = document.getElementById("temp");
const descriptionEl = document.getElementById("description");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const iconEl = document.getElementById("weather-icon");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  errorMessage.classList.add("hidden");
  weatherCard.classList.add("hidden");
  errorMessage.textContent = "";

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric&lang=es`;

    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error("Ciudad no encontrada. Verifica el nombre.");
      } else {
        throw new Error("Ocurrió un error al obtener el clima.");
      }
    }

    const data = await res.json();
    renderWeather(data);
    cityInput.value = "";
  } catch (err) {
    errorMessage.textContent = err.message;
    errorMessage.classList.remove("hidden");
  }
});

function renderWeather(data) {
  const cityName = `${data.name}, ${data.sys.country}`;
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const humidity = data.main.humidity;
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon; // ej: "10d"
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  cityNameEl.textContent = cityName;
  tempEl.textContent = temp;
  feelsLikeEl.textContent = feelsLike;
  humidityEl.textContent = humidity;
  descriptionEl.textContent = description.charAt(0).toUpperCase() + description.slice(1);
  iconEl.src = iconUrl;

  weatherCard.classList.remove("hidden");
}