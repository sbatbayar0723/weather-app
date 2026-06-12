import { useState } from "react";

const API_KEY = "3a81087d25c42f1ac1f2adb2ff01b5f2";

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;
    setError("");

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    if (data.name) {
      setWeather(data);
      fetchForecast(data.coord.lat, data.coord.lon);
    } else {
      setError("Хот олдсонгүй!");
      setWeather(null);
      setForecast([]);
    }
  };

  const fetchForecast = async (lat, lon) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    const daily = {};
    data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];
      if (!daily[date]) {
      daily[date] = { ...item, temp_max: item.main.temp_max, temp_min: item.main.temp_min };
    } else {
      daily[date].temp_max = Math.max(daily[date].temp_max, item.main.temp_max);
      daily[date].temp_min = Math.min(daily[date].temp_min, item.main.temp_min);
    }
    });

    setForecast(Object.values(daily).slice(1, 6));
  };

  const getIcon = (main) => weatherIcons[main] || "🌡️";

  const formatDay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("mn-MN", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #060b14; color: #e2e8f0; font-family: 'Segoe UI', sans-serif; min-height: 100vh; }
        .container { max-width: 480px; margin: 0 auto; padding: 3rem 1.5rem; }
        h1 { font-size: 1.8rem; font-weight: 800; color: #a78bfa; margin-bottom: 1.5rem; text-align: center; letter-spacing: -0.5px; }
        .search { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
        input { flex: 1; background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 0.85rem 1rem; color: #e2e8f0; font-size: 1rem; outline: none; transition: border-color 0.2s; }
        input:focus { border-color: #6366f1; }
        button { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; border-radius: 12px; padding: 0.85rem 1.4rem; font-size: 1rem; cursor: pointer; transition: opacity 0.2s; }
        button:hover { opacity: 0.85; }
        .error { color: #f87171; text-align: center; margin-bottom: 1rem; }
        .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 20px; padding: 2rem; margin-bottom: 1.5rem; text-align: center; }
        .city-name { font-size: 1.5rem; font-weight: 700; color: #f1f5f9; margin-bottom: 0.3rem; }
        .weather-icon { font-size: 4rem; margin: 1rem 0; }
        .temp { font-size: 2rem; font-weight: 800; color: #a78bfa; padding: 0.5rem 0; }
        .desc { color: #94a3b8; text-transform: capitalize; margin-bottom: 1.2rem; }
        .details { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; margin-top: 1.2rem; }
        .detail-item { background: #060b14; border-radius: 12px; padding: 0.8rem; }
        .detail-label { color: #475569; font-size: 0.75rem; margin-bottom: 0.2rem; }
        .detail-value { color: #e2e8f0; font-size: 1rem; font-weight: 600; }
        .forecast-title { color: #64748b; font-size: 0.8rem; letter-spacing: 0.1em; margin-bottom: 0.8rem; }
        .forecast-grid { display: flex; flex-direction: column; gap: 0.6rem; }
        .forecast-item { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 0.8rem 1.2rem; display: flex; justify-content: space-between; align-items: center; }
        .forecast-day { color: #94a3b8; font-size: 0.85rem; }
        .forecast-icon { font-size: 1.3rem; }
        .forecast-temp { color: #a78bfa; font-weight: 700; }
      `}</style>

      <div className="container">
        <h1>🌤️ Цаг агаар</h1>

        <div className="search">
          <input
            placeholder="Хот нэр оруулах..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />
          <button onClick={fetchWeather}>Хайх</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="card">
            <div className="city-name">{weather.name}, {weather.sys.country}</div>
            <div className="weather-icon">{getIcon(weather.weather[0].main)}</div>
            <div className="temp">{Math.round(weather.main.temp)}°C</div>
            <div className="desc">{weather.weather[0].description}</div>
            <div className="details">
              <div className="detail-item">
                <div className="detail-label">💧 Чийглэг</div>
                <div className="detail-value">{weather.main.humidity}%</div>
              </div>
              <div className="detail-item">
                <div className="detail-label">💨 Салхи</div>
                <div className="detail-value">{weather.wind.speed} m/s</div>
              </div>
              <div className="detail-item">
                <div className="detail-label">🌡️ Мэдрэгдэх</div>
                <div className="detail-value">{Math.round(weather.main.feels_like)}°C</div>
              </div>
              <div className="detail-item">
                <div className="detail-label">👁️ Харагдах</div>
                <div className="detail-value">{(weather.visibility / 1000).toFixed(1)} km</div>
              </div>
            </div>
          </div>
        )}

        {forecast.length > 0 && (
          <div>
            <p className="forecast-title">5 ӨДРИЙН УРЬДЧИЛСАН МЭДЭЭ</p>
            <div className="forecast-grid">
              {forecast.map((item) => (
                <div className="forecast-item" key={item.dt}>
                  <span className="forecast-day">{formatDay(item.dt_txt)}</span>
                  <span className="forecast-icon">{getIcon(item.weather[0].main)}</span>
                  <span className="forecast-temp"> {Math.round(item.temp_max)}° / {Math.round(item.temp_min)}°</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;