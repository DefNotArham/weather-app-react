const apikey = import.meta.env.VITE_API;

export async function getWeatherData(city, unit) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=${unit}`;
  const response = await fetch(url);
  const data = await response.json();

  return data;
}
