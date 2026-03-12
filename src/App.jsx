import "./App.css";
import { Header } from "./components/Header";
import { WeatherCard } from "./components/WeatherCard";
import { Forecast } from "./components/Forecast";
import { useEffect, useState } from "react";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [unit, setUnit] = useState("imperial");

  useEffect(() => {
    if (weatherData) {
      console.log(weatherData);
    }
  }, [weatherData]);

  return (
    <>
      <div className="weather-container">
        <Header setWeatherData={setWeatherData} unit={unit} setUnit={setUnit} />
        <WeatherCard weatherData={weatherData} unit={unit} />
        <Forecast />
      </div>
    </>
  );
}

export default App;
