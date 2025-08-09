function getWeatherDescription(code) {
  const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Drizzle: Light",
    53: "Drizzle: Moderate",
    55: "Drizzle: Dense intensity",
    56: "Freezing Drizzle: Light",
    57: "Freezing Drizzle: Dense intensity",
    61: "Rain: Slight",
    63: "Rain: Moderate",
    65: "Rain: Heavy intensity",
    66: "Freezing Rain: Light",
    67: "Freezing Rain: Heavy intensity",
    71: "Snow fall: Slight",
    73: "Snow fall: Moderate",
    75: "Snow fall: Heavy intensity",
    77: "Snow grains",
    80: "Rain showers: Slight",
    81: "Rain showers: Moderate",
    82: "Rain showers: Violent",
    85: "Snow showers Slight",
    86: "Snow showers Heavy",
    95: "Thunderstorm: Slight",
    96: "Thunderstorm: Moderate",
    99: "Thunderstorm with slight and heavy hail",
  };

  return weatherCodes[code] || "Unknown weather code";
}

// DOM Elements
const cityName = document.querySelector("#location");
const temp = document.querySelector("#temp");
const description = document.querySelector("#description");
const country = document.querySelector("#country");
const searchBtn = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#cityInput");

// Fetch weather by coordinates
const fetchWeather = function (lat, lon) {
  fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
  )
    .then((res) => res.json())
    .then((data) => {
      temp.textContent = `${data.current.temperature_2m}${data.current_units.temperature_2m}`;
      description.textContent = getWeatherDescription(
        data.current.weather_code
      );
    })
    .catch((err) => console.error("Weather fetch error:", err));
};

// Fetch weather by city name
const getWeatherOfLocation = function (city) {
  fetch(
    `https://nominatim.openstreetmap.org/search.php?q=${city}&format=json&addressdetails=1`
  )
    .then((res) => res.json())
    .then((data) => {
      let lat = data[0].lat;
      let lon = data[0].lon;
      fetchWeather(lat, lon);
      cityName.textContent =
        data[0].address.city ||
        data[0].address.town ||
        data[0].address.village ||
        city;
      country.textContent = data[0].address.country;
    })
    .catch((err) => console.error("Location fetch error:", err));
};

// Search button click
searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) {
    getWeatherOfLocation(city);
    searchInput.value = "";
  }
});

const fetchYourLocation = function (lat = 28.63, lon = 77.21) {
  fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&zoom=18&format=jsonv2`
  )
    .then((res) => res.json())
    .then((data) => {
      cityName.textContent = data.address.city;
      country.textContent = data.address.country;
    })
    .catch((err) => console.error("Location fetch error:", err));
};

// On page load → get current location weather
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;
        fetchWeather(lat, lon);
        fetchYourLocation(lat, lon);
      },
      (error) => {
        console.error("Geolocation error:", error);
        getWeatherOfLocation("Delhi"); // fallback
      }
    );
  } else {
    getWeatherOfLocation("Delhi"); // fallback
  }
});
