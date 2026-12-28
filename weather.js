const cityInput = document.querySelector("#search");
const searchButton = document.querySelector("#searchBtn");
const weatherForm = document.querySelector("#weather-form");
const temperatureElement = document.querySelector(".temp");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");
const conditionElement = document.querySelector(".sunny");
const conditionIcon = document.querySelector("#conditionIcon");

async function getWeather(city) {
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoUrl);
        if (!geoResponse.ok) {
            throw new Error("Unable to fetch city data");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            temperatureElement.textContent = "City not found";
            humidityElement.textContent = "-";
            windElement.textContent = "-";
            conditionElement.textContent = "-";
            return;
        }

        const place = geoData.results[0];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true&timezone=auto`;

        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data");
        }

        const weatherData = await weatherResponse.json();
        console.log("Weather API response:", weatherData);

        const currentWeather = weatherData.current_weather;
        if (currentWeather && temperatureElement) {
            temperatureElement.textContent = `${currentWeather.temperature}°C`;
        } else {
            temperatureElement.textContent = "No temperature available";
        }

        if (currentWeather && humidityElement) {
            humidityElement.textContent = `${currentWeather.relative_humidity ?? 0}%`;
        } else {
            humidityElement.textContent = "No humidity available";
        }

        if (currentWeather && windElement) {
            windElement.textContent = `${currentWeather.windspeed} km/h`;
        } else {
            windElement.textContent = "No wind available";
        }

        if (currentWeather && conditionElement) {
            const weatherCode = currentWeather.weathercode;
            let conditionText = "Unknown";
            let iconClass = "fa-cloud-sun";

            if (weatherCode === 0) {
                conditionText = "Clear";
                iconClass = "fa-sun";
            } else if (weatherCode === 1 || weatherCode === 2 || weatherCode === 3) {
                conditionText = "Partly Cloudy";
                iconClass = "fa-cloud";
            } else if (weatherCode >= 45 && weatherCode <= 48) {
                conditionText = "Fog";
                iconClass = "fa-smog";
            } else if (weatherCode >= 51 && weatherCode <= 67) {
                conditionText = "Rain";
                iconClass = "fa-cloud-rain";
            } else if (weatherCode >= 71 && weatherCode <= 77) {
                conditionText = "Snow";
                iconClass = "fa-snowflake";
            } else if (weatherCode >= 80 && weatherCode <= 82) {
                conditionText = "Showers";
                iconClass = "fa-cloud-showers-heavy";
            } else if (weatherCode >= 95) {
                conditionText = "Thunderstorm";
                iconClass = "fa-bolt";
            }

            conditionElement.textContent = conditionText;
            if (conditionIcon) {
                conditionIcon.className = `fa-solid ${iconClass} condition-icon`;
            }
        } else {
            conditionElement.textContent = "No condition available";
        }
    } catch (error) {
        console.error("Weather fetch error:", error);
        if (temperatureElement) {
            temperatureElement.textContent = "Failed to load weather";
        }
        if (humidityElement) {
            humidityElement.textContent = "-";
        }
        if (windElement) {
            windElement.textContent = "-";
        }
        if (conditionElement) {
            conditionElement.textContent = "-";
        }
    }
}

weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const inputValue = cityInput.value.trim();

    if (inputValue === "") {
        alert("Please enter the city name");
        return;
    }

    console.log("Searching for:", inputValue);
    await getWeather(inputValue);
});