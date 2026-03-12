import "./Forecast.css";

export function Forecast() {
  return (
    <div className="forecast">
      <div className="text">
        <h3>7 Day Forecast</h3>
        <div className="scroll-arrow">↓ Scroll</div>
      </div>

      <div className="days">
        <div className="day">
          <span>Mon</span>
          <span>☀️</span>
          <span>74° / 60°</span>
        </div>

        <div className="day">
          <span>Tue</span>
          <span>🌧</span>
          <span>68° / 58°</span>
        </div>

        <div className="day">
          <span>Wed</span>
          <span>☁️</span>
          <span>70° / 61°</span>
        </div>

        <div className="day">
          <span>Thu</span>
          <span>☀️</span>
          <span>75° / 63°</span>
        </div>
        <div className="day">
          <span>Fri</span>
          <span>☀️</span>
          <span>75° / 63°</span>
        </div>
        <div className="day">
          <span>Sat</span>
          <span>☀️</span>
          <span>75° / 63°</span>
        </div>
        <div className="day">
          <span>Sun</span>
          <span>☀️</span>
          <span>75° / 63°</span>
        </div>
      </div>
    </div>
  );
}
