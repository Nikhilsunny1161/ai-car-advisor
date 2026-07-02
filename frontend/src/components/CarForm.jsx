import { useState } from "react";

function CarForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    budget: "",
    fuelType: "",
    transmission: "",
    priority: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        name="budget"
        placeholder="Enter Budget"
        onChange={handleChange}
      />

      <select name="fuelType" onChange={handleChange}>
        <option value="">Fuel Type</option>
        <option>Petrol</option>
        <option>Diesel</option>
        <option>Electric</option>
      </select>

      <select name="transmission" onChange={handleChange}>
        <option value="">Transmission</option>
        <option>Manual</option>
        <option>Automatic</option>
      </select>

      <select name="priority" onChange={handleChange}>
        <option value="">Priority</option>
        <option>Safety</option>
        <option>Mileage</option>
        <option>Performance</option>
      </select>

      <button type="submit">Get Recommendations</button>
    </form>
  );
}

export default CarForm;