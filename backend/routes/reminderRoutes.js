import express from "express";
import {
  addReminder,
  getReminders,
  deleteReminder,
  updateReminder,
  getReminderById
} from "../controllers/reminderController.js";

const router = express.Router();

// ➕ Add a new reminder
router.post("/", addReminder);

// 📋 Get all reminders
router.get("/", getReminders);

// 🔍 Get a single reminder by ID
router.get("/:id", getReminderById);

// ✏️ Update a reminder by ID
router.put("/:id", updateReminder);

// 🗑️ Delete a reminder by ID
router.delete("/:id", deleteReminder);

export default router;
