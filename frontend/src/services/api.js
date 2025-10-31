import axios from "axios";

// Base API configuration
const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// 🟢 Add a new reminder
export const addReminder = (data) => API.post("/reminders", data);

// 🟡 Get all reminders
export const getReminders = () => API.get("/reminders");

// 🔴 Delete a reminder by ID
export const deleteReminder = (id) => API.delete(`/reminders/${id}`);
