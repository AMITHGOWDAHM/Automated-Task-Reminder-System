import Reminder from "../models/Reminder.js";

// ➕ Add a new reminder
export const addReminder = async (req, res) => {
  try {
    const reminder = await Reminder.create(req.body);
    res.status(201).json(reminder); // 201 = created successfully
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📋 Get all reminders (sorted by due date)
export const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ dueDate: 1 });
    res.status(200).json(reminders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔍 Get a single reminder by ID
export const getReminderById = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);
    if (!reminder) return res.status(404).json({ message: "Reminder not found" });
    res.status(200).json(reminder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ Update a reminder
export const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return updated document
      runValidators: true,
    });
    if (!reminder) return res.status(404).json({ message: "Reminder not found" });
    res.status(200).json(reminder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 🗑️ Delete a reminder
export const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndDelete(req.params.id);
    if (!reminder) return res.status(404).json({ message: "Reminder not found" });
    res.status(200).json({ message: "🗑️ Reminder deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
