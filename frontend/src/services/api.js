import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-car-advisor.onrender.com/",
});

export default api;