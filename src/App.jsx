import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState(null);
  const [recommendedCrop, setRecommendedCrop] = useState("");

  const crops = [
    {
      name: "Wheat",
      fertilizer: "Urea",
      season: "Winter",
    },
    {
      name: "Rice",
      fertilizer: "NPK",
      season: "Monsoon",
    },
    {
      name: "Cotton",
      fertilizer: "Potash",
      season: "Summer",
    },
  ];

useEffect(() => {
  setWeather({
    name: "Jaipur",
    main: {
      temp: 32,
      humidity: 60,
    },
    weather: [{ main: "Clear" }],
    wind: {
      speed: 5,
    },
  });

  setRecommendedCrop("🌿 Cotton");
}, []);
  const getCropRecommendation = (temp) => {
    if (temp < 20) {
      setRecommendedCrop("🌾 Wheat");
    } else if (temp >= 20 && temp <= 30) {
      setRecommendedCrop("Rice");
    } else {
      setRecommendedCrop(" Cotton");
    }
  };

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather?q=Jaipur&appid=139e1b4ee803d681c34716e2b3a9b410&units=metric"
      );

      setWeather(response.data);
      getCropRecommendation(response.data.main.temp);
    } catch (error) {
      console.log("Error fetching weather:", error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <h1>🌱 Smart Agriculture Platform</h1>

      {weather && (
        <div
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          <h2>🌤 Current Weather</h2>
          <p><strong>City:</strong> {weather.name}</p>
          <p><strong>Temperature:</strong> {weather.main.temp}°C</p>
          <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
          <p><strong>Condition:</strong> {weather.weather[0].main}</p>
          <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
        </div>
      )}

      <div
        style={{
          background: "#f0f8f0",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h2>🚜 Recommended Crop</h2>
        <h3>{recommendedCrop}</h3>
        <p>
          Based on the current weather conditions, this crop is recommended for cultivation.
        </p>
      </div>

      <h2>🌾 Crop Information</h2>

      {crops.map((crop, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{crop.name}</h3>
          <p><strong>Season:</strong> {crop.season}</p>
          <p><strong>Fertilizer:</strong> {crop.fertilizer}</p>
        </div>
      ))}

      <h2>💡 Farming Tips</h2>
      <ul>
        <li>Use high-quality seeds.</li>
        <li>Monitor soil moisture regularly.</li>
        <li>Apply fertilizers in recommended quantities.</li>
        <li>Check weather forecasts before irrigation.</li>
        <li>Protect crops from pests and diseases.</li>
      </ul>
    </div>
  );
}

export default App;