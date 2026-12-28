



const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#search");
const searchButton = document.querySelector("#searchBtn");
const locationButton = document.querySelector("#locationBtn");

const messageElement = document.querySelector("#message");
const weatherContent = document.querySelector("#weather-content");

const cityNameElement = document.querySelector("#cityName");
const localTimeElement = document.querySelector("#localTime");
const temperatureElement = document.querySelector("#temperature");
const conditionElement = document.querySelector("#condition");
const mainIcon = document.querySelector("#mainIcon");
const feelsLikeElement = document.querySelector("#feelsLike");

const humidityElement = document.querySelector("#humidity");
const windElement = document.querySelector("#wind");
const precipitationElement = document.querySelector("#precipitation");
const cloudCoverElement = document.querySelector("#cloudCover");

const forecastElement = document.querySelector("#forecast");
const weatherBadge = document.querySelector("#weatherBadge");


// Convert weather codes into descriptions and icons
function getWeatherInfo(code, isDay = 1) {
  if (code === 0) {
    return {
      text: "Clear sky",
      icon: isDay ? "fa-sun" : "fa-moon",
    };
  }

  if ([1, 2, 3].includes(code)) {
    return {
      text: "Partly cloudy",
      icon: "fa-cloud-sun",
    };
  }

  if ([45, 48].includes(code)) {
    return {
      text: "Fog",
      icon: "fa-smog",
    };
  }

  if (code >= 51 && code <= 67) {
    return {
      text: "Rain",
      icon: "fa-cloud-rain",
    };
  }

  if (code >= 71 && code <= 77) {
    return {
      text: "Snow",
      icon: "fa-snowflake",
    };
  }

  if (code >= 80 && code <= 82) {
    return {
      text: "Rain showers",
      icon: "fa-cloud-showers-heavy",
    };
  }

  if (code >= 85 && code <= 86) {
    return {
      text: "Snow showers",
      icon: "fa-snowflake",
    };
  }

  if (code >= 95) {
    return {
      text: "Thunderstorm",
      icon: "fa-bolt",
    };
  }

  return {
    text: "Unknown condition",
    icon: "fa-cloud",
  };
}


// Display loading and error messages
function showMessage(message, type = "info") {
  messageElement.textContent = message;

  messageElement.style.color =
    type === "error" ? "#fca5a5" : "#fbbf24";
}


// Get city coordinates using geocoding API
async function getCoordinates(city) {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to search for this city.");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Please check the spelling.");
  }

  return data.results[0];
}


// Get weather using latitude and longitude
async function getWeather(latitude, longitude, locationName) {
  try {
    searchButton.disabled = true;
    locationButton.disabled = true;

    showMessage("Fetching weather information...");

    const url = new URL("https://api.open-meteo.com/v1/forecast");

    url.search = new URLSearchParams({
      latitude,
      longitude,
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "precipitation",
        "weather_code",
        "cloud_cover",
        "wind_speed_10m",
      ].join(","),
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
      ].join(","),
      timezone: "auto",
      forecast_days: "5",
    });

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch weather information.");
    }

    const data = await response.json();

    if (!data.current || !data.daily) {
      throw new Error("Weather information is unavailable.");
    }

    displayWeather(data, locationName);

    showMessage("Weather updated successfully.");

  } catch (error) {
    console.error("Weather error:", error);

    showMessage(error.message, "error");

    weatherContent.hidden = true;

  } finally {
    searchButton.disabled = false;
    locationButton.disabled = false;
  }
}


// Display current weather
function displayWeather(data, locationName) {
  const current = data.current;

  const weatherInfo = getWeatherInfo(
    current.weather_code,
    current.is_day
  );

  cityNameElement.textContent = locationName;

  localTimeElement.textContent =
    `Local time: ${current.time.replace("T", " ")}`;

  temperatureElement.textContent =
    `${Math.round(current.temperature_2m)}°C`;

  conditionElement.textContent = weatherInfo.text;

  mainIcon.className =
    `fa-solid ${weatherInfo.icon} main-icon`;

  feelsLikeElement.textContent =
    `Feels like ${Math.round(current.apparent_temperature)}°C`;

  humidityElement.textContent =
    `${current.relative_humidity_2m}%`;

  windElement.textContent =
    `${current.wind_speed_10m} km/h`;

  precipitationElement.textContent =
    `${current.precipitation} mm`;

  cloudCoverElement.textContent =
    `${current.cloud_cover}%`;

  weatherBadge.textContent = weatherInfo.text;

  displayForecast(data.daily);

  weatherContent.hidden = false;
}


// Display five-day forecast
function displayForecast(daily) {
  forecastElement.innerHTML = "";

  daily.time.forEach((date, index) => {
    const info = getWeatherInfo(daily.weather_code[index]);

    const dateObject = new Date(`${date}T12:00:00`);

    const dayName = dateObject.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const card = document.createElement("article");
    card.className = "forecast-card";

    const day = document.createElement("p");
    day.textContent = dayName;

    const icon = document.createElement("i");
    icon.className = `fa-solid ${info.icon}`;
    icon.setAttribute("aria-label", info.text);

    const high = document.createElement("strong");
    high.textContent =
      `${Math.round(daily.temperature_2m_max[index])}°`;

    const low = document.createElement("p");
    low.textContent =
      `${Math.round(daily.temperature_2m_min[index])}° low`;

    card.append(day, icon, high, low);

    forecastElement.appendChild(card);
  });
}


// Search city form
weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    showMessage("Please enter a city name.", "error");
    return;
  }

  try {
    searchButton.disabled = true;

    showMessage("Searching for city...");

    const place = await getCoordinates(city);

    const locationName = [
      place.name,
      place.admin1,
      place.country,
    ].filter(Boolean).join(", ");

    await getWeather(
      place.latitude,
      place.longitude,
      locationName
    );

  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
    weatherContent.hidden = true;
    searchButton.disabled = false;
  }
});


// Get current location using browser geolocation
locationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showMessage(
      "Geolocation is not supported by your browser.",
      "error"
    );
    return;
  }

  showMessage("Getting your location...");

  locationButton.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      await getWeather(
        latitude,
        longitude,
        "Your Current Location"
      );
    },

    (error) => {
      console.error("Location error:", error);

      let errorMessage = "Unable to get your location.";

      if (error.code === 1) {
        errorMessage = "Please allow location access in your browser.";
      } else if (error.code === 2) {
        errorMessage = "Your location is currently unavailable.";
      } else if (error.code === 3) {
        errorMessage = "Location request timed out. Try again.";
      }

      showMessage(errorMessage, "error");
      locationButton.disabled = false;
    },

    {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000,
    }
  );
});
