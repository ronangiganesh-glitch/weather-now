import React from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';
import mockWeatherData from './data/mockWeatherData';

function App() {
  return (
    <div className="App">
      <h1>Weather Now</h1>
      <WeatherCard weather={mockWeatherData} />
    </div>
  );
}

export default App;
