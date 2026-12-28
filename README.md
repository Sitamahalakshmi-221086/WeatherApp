# WeatherApp

WeatherApp is a responsive weather dashboard built with HTML, CSS, and vanilla JavaScript. It uses Open-Meteo APIs to find city coordinates and display current weather details and a five-day forecast.

**Live deployment:** [https://sitamahalakshmi-221086.github.io/WeatherApp/](https://sitamahalakshmi-221086.github.io/WeatherApp/)

## Features

- Search for weather by city name
- Use browser geolocation to fetch weather for the current location
- View current temperature, apparent temperature, and weather condition
- View humidity, wind speed, precipitation, and cloud cover
- View a five-day forecast with daily high and low temperatures
- See weather-specific icons and condition labels
- Receive loading, success, and error messages
- Use a responsive layout on desktop and mobile screens

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and accessible weather dashboard markup |
| CSS3 | Responsive layout, cards, gradients, and mobile styles |
| JavaScript | API requests, geolocation, DOM updates, and forecast rendering |
| Open-Meteo Geocoding API | Converts a city name into geographic coordinates |
| Open-Meteo Forecast API | Provides current weather and daily forecast data |
| Font Awesome | Weather, search, location, and detail icons |
| Google Fonts | Loads the Inter typeface |

No package manager or build step is required.

## How the Application Works

1. The user enters a city name or selects **Use my current location**.
2. For a city search, the application calls the Open-Meteo Geocoding API and takes the first matching result.
3. The application sends the returned latitude and longitude to the Open-Meteo Forecast API.
4. For browser geolocation, the application sends the device coordinates directly to the Forecast API.
5. The forecast response is processed and rendered in the current-weather and five-day forecast sections.
6. Open-Meteo weather codes are mapped to readable condition names and Font Awesome icons.
7. Loading, success, and error messages are shown in the status area.

The application requests the following current values:

- Temperature
- Apparent temperature
- Relative humidity
- Weather code
- Day/night indicator
- Precipitation
- Cloud cover
- Wind speed

The daily forecast requests weather codes plus maximum and minimum temperatures.

## Project Folder Structure

```text
WeatherApp/
├── index.html       # Application markup and page structure
├── weather.css      # Styling and responsive layout
├── weather.js       # API calls, geolocation, and UI rendering
└── README.md        # Project documentation
```

## Installation and Execution

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Sitamahalakshmi-221086/WeatherApp.git
   cd WeatherApp
   ```

2. Open `index.html` directly in a modern browser, or serve the folder with a local static server:

   ```bash
   # Python 3
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000` if using the local server.

The application uses browser APIs and external CDN resources, so an internet connection is required to retrieve weather data and load the fonts/icons.

### Browser Location Permission

The **Use my current location** button requires browser geolocation permission. If permission is denied, unavailable, or timed out, the application displays an appropriate error message.

## API Usage and Attribution

WeatherApp uses the following Open-Meteo services:

| API | Purpose | Example request shape |
| --- | --- | --- |
| [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | Search for a city and obtain coordinates | `https://geocoding-api.open-meteo.com/v1/search?name=CITY&count=1&language=en&format=json` |
| [Open-Meteo Forecast API](https://open-meteo.com/en/docs) | Retrieve current weather and forecast data | `https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON` |

The application requests data with `timezone=auto` and `forecast_days=5`. It does not use an API key.

Weather data is provided by [Open-Meteo](https://open-meteo.com/). Open-Meteo data is subject to its [terms and attribution requirements](https://open-meteo.com/en/licence).

## Screenshots

Add screenshots of the application here when available.

```markdown
![WeatherApp desktop view](screenshots/weatherapp-desktop.png)
![WeatherApp mobile view](screenshots/weatherapp-mobile.png)
```

## Future Improvements

- Add saved or recently searched locations
- Add unit selection for Celsius and Fahrenheit
- Add a loading animation or skeleton state
- Improve accessibility and keyboard interaction
- Add automated tests for weather-code mapping and API error handling
- Add a configurable backend or proxy if API usage requirements change

## License

No license has been specified for this repository.
