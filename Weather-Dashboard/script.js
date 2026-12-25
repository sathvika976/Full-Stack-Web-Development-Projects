
// Get HTML elements
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherSection = document.getElementById("weatherSection");
const forecastSection = document.getElementById("forecastSection");
const forecastContainer = document.getElementById("forecastContainer");

const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");

// Weather code descriptions and icons
function getWeatherInfo(code) {

    const weatherCodes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Fog", "🌫️"],
        48: ["Rime Fog", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Drizzle", "🌦️"],
        55: ["Heavy Drizzle", "🌧️"],
        61: ["Light Rain", "🌧️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Light Snow", "🌨️"],
        73: ["Snow", "❄️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌦️"],
        81: ["Heavy Showers", "🌧️"],
        82: ["Violent Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with Hail", "⛈️"],
        99: ["Heavy Thunderstorm", "⛈️"]
    };

    return weatherCodes[code] || ["Unknown Weather", "🌡️"];
}


// Search City
searchForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    // Validate input
    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    await getWeather(city);

});


// Display error
function showError(message) {

    errorMessage.textContent = message;
    loading.textContent = "";

    weatherSection.classList.add("hidden");
    forecastSection.classList.add("hidden");
}


// Fetch Weather Data
async function getWeather(city) {

    try {

        errorMessage.textContent = "";
        loading.textContent = "Loading weather data...";

        searchBtn.disabled = true;
        searchBtn.textContent = "Loading...";

        weatherSection.classList.add("hidden");
        forecastSection.classList.add("hidden");

        // Step 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please enter a valid city name.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather information
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather information.");
        }

        const weatherData = await weatherResponse.json();

        // Step 3: Display weather
        displayWeather(location, weatherData);

        loading.textContent = "";

    } catch (error) {

        showError(error.message);

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

}


// Display Current Weather
function displayWeather(location, data) {

    const current = data.current;

    const [description, icon] =
        getWeatherInfo(current.weather_code);

    document.getElementById("cityName").textContent =
        location.name + ", " + (location.country || "");

    document.getElementById("weatherIcon").textContent =
        current.is_day ? icon : "🌙";

    document.getElementById("weatherDescription").textContent =
        description;

    document.getElementById("temperature").textContent =
        current.temperature_2m + "°C";

    document.getElementById("humidity").textContent =
        current.relative_humidity_2m + "%";

    document.getElementById("windSpeed").textContent =
        current.wind_speed_10m + " km/h";

    document.getElementById("feelsLike").textContent =
        current.apparent_temperature + "°C";

    weatherSection.classList.remove("hidden");

    // Display five-day forecast
    displayForecast(data.daily);

}


// Display Five Day Forecast
function displayForecast(daily) {

    forecastContainer.innerHTML = "";

    for (let i = 0; i < daily.time.length; i++) {

        const date = new Date(daily.time[i] + "T12:00:00");

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const [description, icon] =
            getWeatherInfo(daily.weather_code[i]);

        const card = document.createElement("div");

        card.className = "forecast-card";

        const heading = document.createElement("h3");
        heading.textContent = day;

        const weatherIcon = document.createElement("div");
        weatherIcon.className = "icon";
        weatherIcon.textContent = icon;

        const condition = document.createElement("p");
        condition.textContent = description;

        const temperature = document.createElement("p");
        temperature.className = "temp";
        temperature.textContent =
            daily.temperature_2m_max[i] + "°C / " +
            daily.temperature_2m_min[i] + "°C";

        const rain = document.createElement("p");
        rain.textContent =
            "Rain: " +
            (daily.precipitation_probability_max[i] ?? "--") + "%";

        card.append(
            heading,
            weatherIcon,
            condition,
            temperature,
            rain
        );

        forecastContainer.appendChild(card);

    }

    forecastSection.classList.remove("hidden");

}
