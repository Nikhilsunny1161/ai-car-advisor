import { useState } from "react";
import CarForm from "./components/CarForm";
import CarList from "./components/CarList";
import api from "./services/api";
import "./App.css";

function App() {
  const [cars, setCars] = useState([]);

  const handleSubmit = async (data) => {
    try {
      const response = await api.post("/recommend", data);
      setCars(response.data.cars);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  return (
  <div className="container">

    <div className="header">
      <h1>🚗 AI Car Advisor</h1>
      <p>
        Find your perfect car based on your budget and preferences.
      </p>
    </div>

    <div className="form-card">
      <CarForm onSubmit={handleSubmit} />
    </div>

    <h2 className="section-title">
      Recommended Cars
    </h2>

    <CarList cars={cars} />

  </div>
);}
export default App;