import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState(null);

  const crops = [
    {
      name: "Wheat",
      fertilizer: "Urea",
      season: "Winter"
    },
    {
      name: "Rice",
      fertilizer: "NPK",
      season: "Monsoon"
    },
    {
      name: "Cotton",
      fertilizer: "Potash",
      season: "Summer"
    }
  ];

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather?q=Jaipur&appid=PASTE_YOUR_API_KEY_HERE&units=metric"

      );

      setWeather(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Smart Agriculture Platform</h1>

      {weather && (
        <div>
          <h2>Weather Information</h2>
          <p>City: {weather.name}</p>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      )}

      <hr />

      <h2>Crop Recommendations</h2>

      {crops.map((crop, index) => (
        <div key={index}>
          <h3>{crop.name}</h3>
          <p>Season: {crop.season}</p>
          <p>Fertilizer: {crop.fertilizer}</p>
        </div>
      ))}

      <hr />

      <h2>Farming Tips</h2>

      <ul>
        <li>Use quality seeds.</li>
        <li>Monitor soil moisture regularly.</li>
        <li>Apply fertilizers in recommended amounts.</li>
        <li>Check weather forecasts before irrigation.</li>
      </ul>
    </div>
  );
}

export default App;