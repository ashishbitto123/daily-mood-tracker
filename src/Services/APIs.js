import axios from "axios";
import api from "../api";

export default axios.create({
  baseURL: "http://localhost:3001"
});


api.get("/moods")
api.post("/moods", moodData)
