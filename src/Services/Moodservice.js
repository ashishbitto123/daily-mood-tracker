// src/services/moodService.js
import axios from "axios";

const BASE_URL = "http://localhost:3001/moods";

// GET all moods
export const getMoods = () => axios.get(BASE_URL);

// POST a new mood
export const addMood = (data) => axios.post(BASE_URL, data);

// DELETE a mood 
export const deleteMood = (id) => axios.delete(`${BASE_URL}/${id}`);

// UPDATE a mood 
export const updateMood = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
