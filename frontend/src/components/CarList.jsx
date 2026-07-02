function CarList({ cars }) {
  if (cars.length === 0) {
    return <h3>No recommendations found.</h3>;
  }

  return (
    <div>
      <h2>Recommended Cars</h2>

      {cars.map((car) => (
        <div
          key={car.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <h3>
            {car.brand} {car.model}
          </h3>

          <p>
            <strong>Price:</strong> ₹{car.price.toLocaleString()}
          </p>

          <p>
            <strong>Fuel:</strong> {car.fuelType}
          </p>

          <p>
            <strong>Transmission:</strong> {car.transmission}
          </p>

          <p>
            <strong>Mileage:</strong> {car.mileage} km/l
          </p>

          <p>
            <strong>Safety:</strong> ⭐ {car.safety}/5
          </p>

          <p>
            <strong>Performance:</strong> {car.performance}/10
          </p>

          <p style={{ color: "green", fontWeight: "bold" }}>
            {car.reason}
          </p>
        </div>
      ))}
    </div>
  );
}

export default CarList;