import "./Header.css";
import { getCityInput } from "../functions/getCityInput";
import { useState } from "react";

export function Header({ setCity, unit, setUnit }) {
  const [searchCity, setSearchCity] = useState();
  const [error, setError] = useState();

  function handleSearch() {
    if (!searchCity) {
      setError("Please enter a city");
      return;
    }

    setError("");
    setCity(searchCity);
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
            if (e.key === "Enter") handleSearch();
          }}
        />
        <button className="searchBtn" onClick={handleSearch}>
          Search
        </button>
      </div>
      <button onClick={changeUnit} className="unitBtn">
        {unit === "imperial" ? "Imperial" : "Metric"}
      </button>
      {error && <p className="error">{error} ⚠️</p>}
    </div>
  );
}
