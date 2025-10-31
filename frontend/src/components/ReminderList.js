import React, { useEffect, useState } from "react";
import { getReminders, deleteReminder } from "../services/api";
import { toast } from "react-toastify";

const ReminderList = () => {
  const [reminders, setReminders] = useState([]);

  // Fetch reminders from backend
  const fetchReminders = async () => {
    try {
      const res = await getReminders();
      // Sort reminders by dueDate (nearest first)
      const sorted = res.data.sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
      );
      setReminders(sorted);
    } catch (err) {
      console.error("❌ Error fetching reminders:", err);
      toast.error("Failed to load reminders!");
    }
  };

  // Delete reminder by ID
  const handleDelete = async (id) => {
    if (!window.confirm("🗑️ Are you sure you want to delete this reminder?")) return;

    try {
      await deleteReminder(id);
      toast.success("✅ Reminder deleted successfully!");
      setReminders(reminders.filter((r) => r._id !== id));
    } catch (err) {
      console.error("❌ Error deleting reminder:", err);
      toast.error("Failed to delete reminder!");
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  return (
    <div className="reminder-list">
      <h2>Upcoming Reminders</h2>

      {reminders.length === 0 ? (
        <p>No reminders added yet.</p>
      ) : (
        reminders.map((r) => (
          <div className="reminder-item" key={r._id}>
            <h3>{r.title}</h3>
            <p>📅 <b>Due:</b> {new Date(r.dueDate).toDateString()}</p>
            <p>📧 <b>Email:</b> {r.userEmail}</p>
            <p>📂 <b>Type:</b> {r.type}</p>
            <p>{r.description}</p>
            <p>Status: {r.notified ? "✅ Notified" : "⏳ Pending"}</p>

            <button
              onClick={() => handleDelete(r._id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ReminderList;
