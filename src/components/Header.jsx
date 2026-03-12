import "./Header.css";
import { getWeatherData } from "../api/weather";
import { getCityInput } from "../functions/getCityInput";
import { useState } from "react";

export function Header({ setWeatherData, unit, setUnit }) {
  const [searchCity, setSearchCity] = useState();
  const [error, setError] = useState();

  async function setWeather() {
    if (!searchCity) {
      setError("Please enter a city");
      setWeatherData(null);
      return;
    }

    const data = await getWeatherData(searchCity, unit);

    if (data.cod === "404") {
      setError("City not found");
      setWeatherData(null);
    } else {
      setError("");
      setWeatherData(data);
    }
  }

  function changeUnit() {
    setUnit(unit === "imperial" ? "metric" : "imperial");
  }

  return (
    <div className="input-container">
      <h2 className="title">Weather now</h2>
      <div className="search-container">
        <input
          className="search"
          type="text"
          placeholder="Search city..."
          onChange={(e) => {
            getCityInput(setSearchCity, e);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") setWeather();
          }}
        />
        <button className="searchBtn" onClick={setWeather}>
          Search
        </button>
        <button onClick={changeUnit}>
          {unit === "imperial" ? "°F" : "°C"}
        </button>
      </div>
      {error && <p className="error">{error} ⚠️</p>}
    </div>
  );
}
