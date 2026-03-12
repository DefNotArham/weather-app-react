export function getEmoji(weather) {
  switch (weather) {
    case "Clear":
      return "☀️"; // sunny / clear sky
    case "Clouds":
      return "☁️"; // cloudy
    case "Rain":
      return "🌧️"; // rain
    case "Drizzle":
      return "💧"; // light rain / drizzle
    case "Thunderstorm":
      return "⛈️"; // thunderstorm
    case "Snow":
      return "❄️"; // snow
    case "Mist":
      return "🌁"; // mist
    case "Smoke":
      return "💨"; // smoke
    case "Haze":
      return "🌫️"; // haze
    case "Fog":
      return "🌫️"; // fog
    case "Dust":
      return "🌪️"; // dust / sandstorm
    case "Sand":
      return "🏜️"; // sand
    case "Ash":
      return "🌋"; // volcanic ash
    case "Squall":
      return "🌬️"; // strong wind / squall
    case "Tornado":
      return "🌪️"; // tornado
    default:
      return "❔"; // unknown / anything else
  }
}
