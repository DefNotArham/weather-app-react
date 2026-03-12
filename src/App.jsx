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

  useEffect(() => {
    if (!city) return;
    async function fetchWeather() {
      const data = await getWeatherData(city, unit);
      setWeatherData(data);
    }

    fetchWeather();
  }, [city, unit]);

  return (
    <>
      <div className="weather-container">
        <Header setCity={setCity} unit={unit} setUnit={setUnit} />
        <WeatherCard weatherData={weatherData} unit={unit} />
        <Forecast />
      </div>
    </>
  );
}

export default App;
