import axios from "axios";

const MOCK_USER_ID = "user_67890";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "x-user-id": MOCK_USER_ID,
  },
});

export default api;
