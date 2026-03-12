import "./App.css";
import { Header } from "./components/Header";
import { WeatherCard } from "./components/WeatherCard";
import { Forecast } from "./components/Forecast";
import { useEffect, useState } from "react";
import { getWeatherData } from "./api/weather";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [unit, setUnit] = useState("imperial");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;

    async function fetchWeather() {
      try {
        const data = await getWeatherData(city, unit);
        if (data.cod === "404") {
          setError("City not found"); // invalid city
          setWeatherData(null);
        } else {
          setError(""); // reset error if successful
          setWeatherData(data);
        }
      } catch {
        setError("Failed to fetch weather"); // network or other errors
        setWeatherData(null);
      }
    }

    fetchWeather();
  }, [city, unit]);

  return (
    <>
      <div className="weather-container">
        <Header setCity={setCity} unit={unit} setUnit={setUnit} />
        {error && <p className="error">{error} ⚠️</p>}
        <WeatherCard weatherData={weatherData} unit={unit} />
        <Forecast />
      </div>
    </>
  );
}

export default App;
