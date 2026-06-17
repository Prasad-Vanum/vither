import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [chatOpen, setChatOpen] = useState(false);

  // 🌤 WEATHER
  const getWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8f0a6e23cf5e679f7790d7b49dd10f57&units=metric`
    );

    const data = await res.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    setWeather(data);
    setHistory((prev) => [...prev, city]);

    const res2 = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=8f0a6e23cf5e679f7790d7b49dd10f57&units=metric`
    );

    const data2 = await res2.json();
    setForecast(data2);
  };

  // 🤖 CHATBOT (SMART WEATHER QUESTIONS)
  const handleChat = () => {
    const msg = message.toLowerCase();
    let reply = "";

    if (!weather) {
      reply = "First search a city 🌍";
    }

    // 🌡 Temperature
    else if (msg.includes("temperature") || msg.includes("temp")) {
      reply = `🌡 Temperature is ${weather.main.temp}°C`;
    }

    // 🌤 Weather condition
    else if (msg.includes("weather") || msg.includes("how is")) {
      reply = `🌤 Weather is ${weather.weather[0].main}`;
    }

    // 🌧 Rain check
    else if (msg.includes("rain")) {
      const condition = weather.weather[0].main.toLowerCase();
      reply =
        condition.includes("rain")
          ? "🌧 Yes, it may rain"
          : "☀️ No rain expected";
    }

    // 💨 Wind
    else if (msg.includes("wind")) {
      reply = `💨 Wind speed is ${weather.wind.speed} m/s`;
    }

    // 📅 Tomorrow
    else if (msg.includes("tomorrow")) {
      reply = forecast
        ? `📅 Tomorrow temp is ${forecast.list[8].main.temp}°C`
        : "No forecast data";
    }

    // 📜 History
    else if (msg.includes("history")) {
      reply = history.length
        ? history.join(", ")
        : "No history yet";
    }

    // ❓ Default
    else {
      reply =
        "Ask: temperature, weather, rain, wind, tomorrow, history";
    }

    setChat((prev) => [...prev, `You: ${message}`, `Bot: ${reply}`]);
    setMessage("");
  };

  return (
    <div className="app">

      {/* WEATHER CARD */}
      <div className="card">

        <h1>🌤 Weather App</h1>

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />

        <button onClick={getWeather}>Search</button>

        {weather && (
          <div>
            <h2>{weather.name}</h2>
            <h1>{weather.main.temp}°C</h1>
            <p>{weather.weather[0].main}</p>
          </div>
        )}

        {forecast && (
          <div>
            <h3>Tomorrow</h3>
            <p>{forecast.list[8].main.temp}°C</p>
          </div>
        )}

        <h3>History</h3>
        {history.map((h, i) => (
          <p key={i}>{h}</p>
        ))}

      </div>

      {/* 🤖 CHAT ICON (BOTTOM RIGHT) */}
      <div
        className="chat-icon"
        onClick={() => setChatOpen(!chatOpen)}
      >
        🤖
      </div>

      {/* 💬 CHAT PANEL */}
      {chatOpen && (
        <div className="chat-panel">

          <div className="chat-header">
            <h3>Weather Bot 🤖</h3>
            <span onClick={() => setChatOpen(false)}>❌</span>
          </div>

          <div className="chat-body">
            {chat.map((c, i) => (
              <p key={i}>{c}</p>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask: temp, rain, wind..."
            />

            <button onClick={handleChat}>Send</button>
          </div>

        </div>
      )}

    </div>
  );
}

export default App;