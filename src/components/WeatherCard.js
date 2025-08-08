import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  return (
    <div className="weather-card">
      <h2>{weather.city}</h2>
      <img
        src={require(`../assets/weather-icons/${weather.icon}`)}
        alt={weather.description}
        className="weather-icon"
      />
      <p>{weather.description}</p>
      <p>Temperature: {weather.temperature}°C</p>
      <p>Humidity: {weather.humidity}%</p>
      <p>Wind Speed: {weather.windSpeed} km/h</p>
    </div>
  );
};

export default WeatherCard;
