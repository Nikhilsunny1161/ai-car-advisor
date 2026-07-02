import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-car-advisor.onrender.com/api",
});

export default api;