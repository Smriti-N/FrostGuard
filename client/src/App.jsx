import WeatherCard from "./features/weather/WeatherCard";
import ElderForm from "./features/weather/ElderForm";

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <h1>FrostGuard</h1>
      <WeatherCard />
      <ElderForm />
    </div>
  );
}