import React, { useState } from "react";
import "./Weather.css"

const Weather = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = import.meta.env.VITE_APP_ID; 
  const fetchWeather = async () => {
    const formattedCity = city.trim();
    if (!formattedCity) {
      alert("Please enter a city name!");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${formattedCity}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeatherData({
        name: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        description: data.weather[0].description,
      });
    } catch (error) {
      alert(error.message);
      setWeatherData(null);
    }
  };

  return (
    <div className="weather-container">
      <h1 className="title">Weather App</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          
        />

        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {weatherData && (
        <div className="weather-result">
          <h2>{weatherData.name}</h2>
          <p>Temperature: {weatherData.temp}°C</p>
          <p>Humidity: {weatherData.humidity}%</p>
          <p>Condition: {weatherData.description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
