import axios from "axios";

const MOCK_USER_ID = "user_abc_123_vibes";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
    "x-user-id": MOCK_USER_ID,
  },
});

export default api;
