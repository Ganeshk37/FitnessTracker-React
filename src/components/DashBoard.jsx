import React from "react";
import Navbar from "./Navbar";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const progressData = [
    { day: "Mon", steps: 7500, water: 5, calories: 1500 },
    { day: "Tue", steps: 8200, water: 6, calories: 1600 },
    { day: "Wed", steps: 9100, water: 7, calories: 1700 },
    { day: "Thu", steps: 10000, water: 6, calories: 1800 },
    { day: "Fri", steps: 6500, water: 4, calories: 1400 },
    { day: "Sat", steps: 8700, water: 7, calories: 1750 },
    { day: "Sun", steps: 9200, water: 8, calories: 1850 },
  ];

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div
        className="bg-dark text-light d-flex flex-column justify-content-between p-3"
        style={{ minHeight: "100vh", width: "220px" }}
      >
        <div>
          <h4 className="text-center mb-4">Menu</h4>
          <ul className="nav flex-column">
            <li className="nav-item">
              <a href="#overview" className="nav-link text-light">
                📊 Overview
              </a>
            </li>
            <li className="nav-item">
              <a href="#progress" className="nav-link text-light">
                ✅ Progress
              </a>
            </li>
            <li className="nav-item">
              <a href="#foods" className="nav-link text-light">
                🍽️ Foods
              </a>
            </li>
            <li className="nav-item">
              <a href="#settings" className="nav-link text-light">
                ⚙️ Settings
              </a>
            </li>
          </ul>
        </div>

        <div>
          <a href="#help" className="nav-link text-light">
            ❓ Help
          </a>
          <a href="#logout" className="nav-link text-light">
            🚪 Logout
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1">
        <Navbar />

        <div className="container my-4">
          <h2 id="overview" className="mb-4">
            📊 Progress Overview
          </h2>

          {/* Progress Cards */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-3 text-center">
                <h5>🏃 Steps</h5>
                <div style={{ width: 100, height: 100, margin: "0 auto" }}>
                  <CircularProgressbar
                    value={(8500 / 10000) * 100}
                    text={`85%`}
                    styles={buildStyles({
                      textColor: "#000",
                      pathColor: "#28a745",
                      trailColor: "#eee",
                    })}
                  />
                </div>
                <p className="mt-2">8,500 / 10,000</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-3 text-center">
                <h5>💧 Water</h5>
                <div style={{ width: 100, height: 100, margin: "0 auto" }}>
                  <CircularProgressbar
                    value={(6 / 8) * 100}
                    text={`75%`}
                    styles={buildStyles({
                      textColor: "#000",
                      pathColor: "#007bff",
                      trailColor: "#eee",
                    })}
                  />
                </div>
                <p className="mt-2">6 / 8 Glasses</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-3 text-center">
                <h5>🔥 Calories</h5>
                <div style={{ width: 100, height: 100, margin: "0 auto" }}>
                  <CircularProgressbar
                    value={(1200 / 1800) * 100}
                    text={`67%`}
                    styles={buildStyles({
                      textColor: "#000",
                      pathColor: "#dc3545",
                      trailColor: "#eee",
                    })}
                  />
                </div>
                <p className="mt-2">1,200 / 1,800 kcal</p>
              </div>
            </div>
          </div>

          {/* Side by Side Section */}
          <div className="row mt-5">
            {/* Progress Analysis */}
            <div className="col-md-8 mb-3">
              <h3>📈 Progress Analysis</h3>
              <div className="card shadow-sm p-3">
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="steps" stroke="#28a745" />
                    <Line type="monotone" dataKey="water" stroke="#007bff" />
                    <Line type="monotone" dataKey="calories" stroke="#dc3545" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recommended Foods */}
            <div className="col-md-4 mb-3">
              <h3>🍽️ Recommended Foods</h3>
              <div className="row">
                <div className="col-12 mb-3">
                  <div className="card shadow-sm p-3 text-center">🥗 Salad</div>
                </div>
                <div className="col-12 mb-3">
                  <div className="card shadow-sm p-3 text-center">🍎 Apple</div>
                </div>
                <div className="col-12 mb-3">
                  <div className="card shadow-sm p-3 text-center">🥛 Milk</div>
                </div>
                <div className="col-12 mb-3">
                  <div className="card shadow-sm p-3 text-center">🥚 Egg</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
};

export default Dashboard;
