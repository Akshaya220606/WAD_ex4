import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import './App.css';

function App() {

  const [weather, setWeather] = useState([]);

  async function getWeather() {

    const apiKey = "7c8959a654f145bbeef7778419497599";
    const city = "Hyderabad";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    setWeather(data.list);
  }

  useEffect(() => {
    getWeather();
  }, []);

  const chartData = {
    labels: weather.map(item => item.dt_txt),
    datasets: [
      {
        label: "Temperature (°C)",
        data: weather.map(item => item.main.temp),
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="container">

      <h1>Weather Dashboard</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>Temperature</th>
            <th>Weather</th>
            <th>Humidity</th>
          </tr>
        </thead>

        <tbody>
          {weather.map((item, index) => (
            <tr key={index}>
              <td>{item.dt_txt}</td>
              <td>{item.main.temp}</td>
              <td>{item.weather[0].description}</td>
              <td>{item.main.humidity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ width: "700px", margin: "20px auto" }}>
        {weather.length > 0 && <Line data={chartData} />}
      </div>

    </div>
  );
}

export default App;