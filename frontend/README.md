# 🚗 AI Car Advisor

An AI-assisted full-stack web application that helps users discover the most suitable car based on their preferences such as budget, fuel type, transmission, and buying priority (Safety, Mileage, or Performance).

Built as a take-home assignment for the **Software Engineer – AI-Native** role at **CarDekho Group**.

---

# Live Demo

Frontend: <YOUR_FRONTEND_URL>

Backend: <YOUR_BACKEND_URL>

---

# Features

- Search cars based on:
  - Budget
  - Fuel Type
  - Transmission
  - Priority (Safety, Mileage, Performance)

- Intelligent recommendation engine

- AI-generated recommendation reason for every suggested car

- Match score for each recommendation

- Displays Top 3 matching cars

- Responsive and clean UI

---

# Tech Stack

## Frontend

- React
- Vite
- Axios
- CSS

## Backend

- Node.js
- Express.js
- CORS
- Dotenv

## Data Source

- JSON Dataset (20+ Indian Cars)

---

# Project Structure

```
ai-car-advisor

frontend
│
├── src
│   ├── components
│   │   ├── CarForm.jsx
│   │   └── CarList.jsx
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
backend
│
├── controllers
│   └── recommendationController.js
│
├── routes
│   └── recommendationRoutes.js
│
├── data
│   └── cars.json
│
└── server.js
```

---

# API

## POST

```
/api/recommend
```

### Request

```json
{
  "budget": 900000,
  "fuelType": "Petrol",
  "transmission": "Manual",
  "priority": "Safety"
}
```

---

### Response

```json
{
  "success": true,
  "cars": [
    {
      "brand": "Hyundai",
      "model": "i20",
      "matchScore": 95,
      "reason": "Based on your budget and preference for safety, this car offers an excellent balance of safety, performance and value."
    }
  ]
}
```

---

# Recommendation Logic

The application follows these steps:

1. Read user preferences
2. Filter cars by
   - Budget
   - Fuel Type
   - Transmission
3. Sort matching cars according to user priority
   - Safety
   - Mileage
   - Performance
4. Select Top 3 recommendations
5. Generate an AI-style recommendation reason
6. Return recommendations with a match score

---

# AI Features

Instead of only filtering cars, the application generates:

- Personalized recommendation reason
- Match score
- Ranked shortlist

This makes the experience more conversational and closer to an AI-assisted buying assistant.

---

# What I Built

I built an AI-assisted car recommendation platform that guides users from confusion to a confident shortlist by combining filtering, ranking, and AI-generated explanations.

Instead of simply displaying matching cars, the application explains *why* each recommendation is suitable based on the user's preferences.

---

# What I Deliberately Cut

To stay within the 2–3 hour time limit, I intentionally did not implement:

- Authentication
- Database integration
- User accounts
- Favorites
- Car comparison
- Chatbot
- Voice search
- Real-time API integration

Instead, I focused on shipping a complete end-to-end MVP.

---

# AI Tool Usage

AI tools were used to:

- Plan the project architecture
- Design backend folder structure
- Generate boilerplate code
- Improve recommendation logic
- Refactor code
- Improve frontend layout
- Generate documentation

All generated code was reviewed, modified, tested, and integrated manually.

---

# Challenges

- Designing a recommendation engine within a limited time
- Structuring a scalable backend
- Keeping the UI clean while shipping quickly
- Creating realistic recommendation explanations

---

# Future Improvements

Given another 4 hours, I would add:

- MongoDB database
- Authentication
- Real car images
- LLM-powered conversational assistant
- Advanced recommendation scoring
- Car comparison
- Filters by body type, seating capacity and engine
- Wishlist functionality
- Deployment with Docker
- Unit tests

---

# Installation

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Author

**Nikhil Kumar Singh**

B.Tech – Electrical Engineering

Software Engineer | Full Stack Developer

```

## ⭐ One final suggestion

Before submitting, add these links at the top:

- ✅ GitHub Repository
- ✅ Live Frontend (Vercel)
- ✅ Live Backend (Render/Railway)
- ✅ Screen Recording (Loom/Drive)

This makes the submission look polished and easy for reviewers to evaluate.