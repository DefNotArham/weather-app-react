import "./WeatherCard.css";

export function WeatherCard({ weatherData, unit }) {
  if (!weatherData)
    return (
      <div className="weather-card">Search for a city to see the weather!</div>
    );
  return (
    <div className="weather-card">
      <h2>
        {weatherData.name}, {weatherData.sys.country}
      </h2>
      <div className="temp">
        {Math.round(weatherData.main.temp)}°{unit === "imperial" ? "F" : "C"}
      </div>
      <div className="condition">{weatherData.weather[0].main}</div>

      <div className="details">
        <p>
          Feels like: {Math.round(weatherData.main.feels_like)}°
          {unit === "imperial" ? "F" : "C"}
        </p>
        <p>Humidity: {weatherData.main.humidity}%</p>
        <p>
          <p>
            Wind:{" "}
            {unit === "imperial"
              ? weatherData.wind.speed
              : Math.round(weatherData.wind.speed * 3.6)}{" "}
            {unit === "imperial" ? "mph" : "km/h"}
          </p>
        </p>
      </div>
    </div>
  );
}
