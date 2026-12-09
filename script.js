
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async function() {
    const city = cityInput.value.trim();
localStorage.setItem("lastCity", city);
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    document.getElementById("cityName").textContent = city;
    document.getElementById("weatherCondition").textContent =
    "Loading weather...";

    try {
        const location = await getCoordinates(city);

const weather = await getWeather(
    location.latitude,
    location.longitude
);

document.getElementById("temperature").textContent =
    weather.current.temperature_2m + "°C";
    document.getElementById("humidity").textContent =
    weather.current.relative_humidity_2m + "%";

document.getElementById("windSpeed").textContent =
    weather.current.wind_speed_10m + " km/h";
    const weatherCode = weather.current.weather_code;

let condition = "";

if (weatherCode === 0) {
    condition = "Clear Sky ☀️";
} else if (weatherCode <= 3) {
    condition = "Partly Cloudy ⛅";
} else if (weatherCode <= 48) {
    condition = "Foggy 🌫️";
} else if (weatherCode <= 67) {
    condition = "Rainy 🌧️";
} else if (weatherCode <= 77) {
    condition = "Snowy ❄️";
} else if (weatherCode <= 82) {
    condition = "Rain Showers 🌦️";
} else {
    condition = "Thunderstorm ⛈️";
}

document.getElementById("weatherCondition").textContent = condition;
displayForecast(weather);
    } catch (error) {
        alert(error.message);
    }
});
async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}
function displayForecast(weather) {
    const forecastContainer = document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const dayCard = document.createElement("div");

        dayCard.classList.add("forecast-card");

        dayCard.innerHTML = `
            <h3>${weather.daily.time[i]}</h3>
            <p>Max: ${weather.daily.temperature_2m_max[i]}°C</p>
            <p>Min: ${weather.daily.temperature_2m_min[i]}°C</p>
        `;

        forecastContainer.appendChild(dayCard);
    }
}
async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    return data.results[0];
}
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function() {
    cityInput.value = "";

    document.getElementById("cityName").textContent = "City Name";
    document.getElementById("temperature").textContent = "--°C";
    document.getElementById("weatherCondition").textContent = "Weather condition";
    document.getElementById("humidity").textContent = "--%";
    document.getElementById("windSpeed").textContent = "-- km/h";

    document.getElementById("forecastContainer").innerHTML =
        "<p>Your 5-day forecast will appear here.</p>";

    localStorage.removeItem("lastCity");
});