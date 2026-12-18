import { BrowserRouter, Routes, Route } from "react-router-dom";
import WeatherCard from "./features/weather/WeatherCard";
import ElderForm from "./features/weather/ElderForm";
import AlertFeed from "./features/weather/AlertFeed";
import ColdDayPage from "./features/weather/ColdDayPage";

function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1>FrostGuard</h1>
      <WeatherCard />
      <ElderForm />
      <AlertFeed />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/elder" element={<ColdDayPage />} />
      </Routes>
    </BrowserRouter>
  );
}