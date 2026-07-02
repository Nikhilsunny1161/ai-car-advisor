import cars from "../data/cars.json" with { type: "json" };

export const getRecommendations = (req, res) => {
  const { budget, fuelType, transmission, priority } = req.body;

  let filteredCars = cars;

  if (budget) {
    filteredCars = filteredCars.filter(
      (car) => car.price <= Number(budget)
    );
  }

  if (fuelType) {
    filteredCars = filteredCars.filter(
      (car) =>
        car.fuelType.toLowerCase() === fuelType.toLowerCase()
    );
  }

  if (transmission) {
    filteredCars = filteredCars.filter(
      (car) =>
        car.transmission.toLowerCase() === transmission.toLowerCase()
    );
  }

  if (priority) {
    switch (priority.toLowerCase()) {
      case "safety":
        filteredCars.sort((a, b) => b.safety - a.safety);
        break;

      case "mileage":
        filteredCars.sort((a, b) => b.mileage - a.mileage);
        break;

      case "performance":
        filteredCars.sort((a, b) => b.performance - a.performance);
        break;

      default:
        break;
    }
  }

  const recommendations = filteredCars.slice(0, 3).map((car) => {
  let reason = "";
  let matchScore = 85;

  if (priority?.toLowerCase() === "safety") {
    reason = `Based on your ₹${Number(budget).toLocaleString()} budget and preference for Safety, the ${car.brand} ${car.model} ${car.variant} is an excellent choice. It offers a ${car.safety}/5 safety rating while staying within your budget.`;
    matchScore = 90 + car.safety;
  }

  else if (priority?.toLowerCase() === "mileage") {
    reason = `The ${car.brand} ${car.model} delivers an impressive mileage of ${car.mileage} km/l, making it an economical option for daily driving.`;
    matchScore = 88 + Math.floor(car.mileage / 5);
  }

  else if (priority?.toLowerCase() === "performance") {
    reason = `If performance matters most, the ${car.brand} ${car.model} stands out with a performance score of ${car.performance}/10 and responsive driving dynamics.`;
    matchScore = 90 + car.performance;
  }

  else {
    reason = `This vehicle matches your selected budget and preferences and is one of the best available options.`;
    matchScore = 89;
  }

  return {
    ...car,
    matchScore: Math.min(matchScore, 99),
    reason,
  };
});
console.log(recommendations);
  res.json({
    success: true,
    totalCars: recommendations.length,
    cars: recommendations,
  });
};