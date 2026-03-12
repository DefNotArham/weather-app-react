import "./WeatherCard.css";
import { getEmoji } from "../functions/getEmoji";

export function WeatherCard({ weatherData, unit }) {
  if (!weatherData)
    return (
      <div className="weather-card">Search for a city to see the weather!</div>
    );

  return (
    <div className="weather-card">
      <h2>
        {weatherData.name}
        {weatherData.sys ? `, ${weatherData.sys.country}` : ""}
      </h2>

      <div className="temp">
        {Math.round(weatherData.main?.temp ?? 0)}°
        {unit === "imperial" ? "F" : "C"}
      </div>

      <div className="condition">
        {getEmoji(weatherData.weather[0]?.main)}
        {weatherData.weather[0]?.main}
      </div>

      <div className="details">
        <p>
          Feels like: {Math.round(weatherData.main?.feels_like ?? 0)}°
          {unit === "imperial" ? "F" : "C"}
        </p>
        <p>Humidity: {weatherData.main?.humidity ?? "N/A"}%</p>
        <p>
          Wind:{" "}
          {unit === "imperial"
            ? (weatherData.wind?.speed ?? 0)
            : Math.round((weatherData.wind?.speed ?? 0) * 3.6)}{" "}
          {unit === "imperial" ? "mph" : "km/h"}
        </p>
      </div>
    </div>
  );
}
