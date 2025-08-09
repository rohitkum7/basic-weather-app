# 🌤 Weather App

A simple, static HTML/CSS/JavaScript weather application that displays the current weather for your location (or any searched location) using the Open-Meteo API and OpenStreetMap Nominatim API.
It supports automatic geolocation, manual city search, and dark mode styling for comfortable viewing.

## 🚀 Features

🌍 Auto-Detect Current Location – Fetches weather based on your device’s geolocation when the page loads.

🔍 Search by City Name – Search for weather in any city around the world.

📌 Location Details – Displays city and country name using reverse geocoding.

☁ Weather Description – Converts WMO weather codes into human-readable conditions.

🌑 Dark Mode UI – Eye-friendly dark theme for a modern look.

📱 Responsive Design – Works on desktop and mobile devices.

## 🛠️ Technologies Used

HTML5 – Structure of the app

CSS3 – Dark mode styling

Vanilla JavaScript – Core logic and DOM manipulation

Fetch API – For making API requests

Open-Meteo API – Weather data (temperature, weather codes)

OpenStreetMap Nominatim API – Geocoding and reverse geocoding for location details

WMO Weather Codes – Standardized weather interpretation mapping

## 📦 How It Works

1. On Page Load

- Uses navigator.geolocation to get the user’s coordinates.
- Fetches the current weather from Open-Meteo API.
- Fetches the location name from Nominatim reverse geocoding.

2. When Searching

- Uses Nominatim forward geocoding to convert the city name into coordinates.
- Fetches weather data for that location.

  3.Weather Code Mapping

- Converts WMO weather codes (e.g., 0 → Clear Sky, 61 → Rain: Slight) into human-readable text.

## 💻 How to Run Locally

1️⃣ Clone the repository

```
git clone https://github.com/your-username/weather-app.git
cd weather-app

```

2️⃣ Open the project
Since this is a static site:

You can open index.html directly in your browser

3️⃣ Enjoy!
The app will automatically detect your location and display the weather.

Use the search bar to check other cities.
