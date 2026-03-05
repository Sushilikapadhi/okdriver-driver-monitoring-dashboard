import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const socket = io("http://localhost:5000");

function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    socket.on("new_event", (data) => {
      setEvents((prev) => [data, ...prev]);
    });
  }, []);

  // Metrics
  const totalTrips = events.length;
  const liveDrivers = new Set(events.map(e => e.driver_id)).size;
  const violations = events.filter(e => e.event_type === "speeding").length;
  const riskScore = violations * 10;

  // Chart Data
  const driverCounts = {};

  events.forEach(e => {
    if (e.event_type === "speeding") {
      driverCounts[e.driver_id] =
        (driverCounts[e.driver_id] || 0) + 1;
    }
  });

  const chartData = {
    labels: Object.keys(driverCounts),
    datasets: [
      {
        label: "Speeding Violations",
        data: Object.values(driverCounts),
        backgroundColor: "orange"
      }
    ]
  };

  return (
    <div style={{ padding: "20px" }}>
      
      <h1>Driver Monitoring Dashboard</h1>

      {/* Metrics Cards */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>

        <div style={{ background: "#eee", padding: "15px" }}>
          Total Trips: {totalTrips}
        </div>

        <div style={{ background: "#eee", padding: "15px" }}>
          Live Drivers: {liveDrivers}
        </div>

        <div style={{ background: "#eee", padding: "15px" }}>
          Violations: {violations}
        </div>

        <div style={{ background: "#eee", padding: "15px" }}>
          Risk Score: {riskScore}
        </div>

      </div>

      {/* Dashcam Video */}
      <h3>Dashcam Live Feed</h3>

      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/7HaJArMDKgI"
        title="Dashcam"
        frameBorder="0"
        allowFullScreen
      ></iframe>

      {/* Chart */}
      <h3>Speeding Violations Chart</h3>
      <Bar data={chartData} />

      {/* Live Events Table */}
      <h3>Live Events</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Driver ID</th>
            <th>Speed</th>
            <th>Event</th>
          </tr>
        </thead>

        <tbody>
          {events.slice(0, 10).map((e, i) => (
            <tr
              key={i}
              style={{
                background: e.speed > 80 ? "#ffcccc" : "white"
              }}
            >
              <td>{e.driver_id}</td>
              <td>{e.speed}</td>
              <td>{e.event_type}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default App;