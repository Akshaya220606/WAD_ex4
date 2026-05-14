import { useEffect, useState } from 'react'
import logo from './assets/logo.png'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
import './App.css'

function App() {
  const [users, setUsers] = useState([]);

  const chartData = {
  labels: users.map(e => e.dt_txt),
  datasets: [
    {
      label: "Temperature (Celsius)",
      data: users.map(e => e.main.temp),
      borderWidth: 2,
      tension: 0.3
    }
  ]
};
async function getData(){
    const apiKey = "7c8959a654f145bbeef7778419497599"
    const city = "Hyderabad"
    let res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
    let data = await res.json();
    console.log(data);
    setUsers(data.list);
  }
  useEffect(()=>{
    getData();
  },[])
  return (
    <>
      <div className="container">
        <nav>
          <img src={logo} alt="logo" />
        </nav>
        <hr />
        <table className='table table-bordered table-striped'>
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Temperature</th>
              <th>Weather</th>
              <th>Humidity</th>
              <th>Wind Speed</th>
            </tr>
          </thead>
          <tbody>
            {users.map((e,i) => 
              (<tr key={i}>
                <td>{e.dt_txt}</td>
                <td>{e.main.temp}</td>
                <td>{e.weather[0].description}</td>
                <td>{e.main.humidity}</td>
                <td>{e.wind.speed}</td>
              </tr>)
            )}
          </tbody>
        </table>
        <div style={{ width: "700px", margin: "30px auto" }}>
          {users.length > 0 && <Line data={chartData} />}
        </div>
      </div>
    </>
  )
}

export default App
