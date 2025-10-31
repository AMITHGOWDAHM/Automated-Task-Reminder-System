import React, { useState } from "react";
import { addReminder } from "../services/api";
import { toast } from "react-toastify";

const ReminderForm = ({ onReminderAdded }) => {
  const [formData, setFormData] = useState({
    userEmail: "",
    title: "",
    type: "EMI",
    dueDate: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.userEmail || !formData.title || !formData.dueDate) {
      toast.warning("⚠️ Please fill all required fields!");
      return;
    }

    try {
      setLoading(true);
      await addReminder(formData);
      toast.success("✅ Reminder added successfully!");
      onReminderAdded?.(); // optional chaining
      setFormData({
        userEmail: "",
        title: "",
        type: "EMI",
        dueDate: "",
        description: "",
      });
    } catch (err) {
      console.error("❌ Failed to add reminder:", err);
      toast.error("❌ Failed to add reminder! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="reminder-form" onSubmit={handleSubmit}>
      <h2>Add New Reminder</h2>

      <input
        type="email"
        name="userEmail"
        placeholder="Your Email"
        value={formData.userEmail}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="title"
        placeholder="Reminder Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <select name="type" value={formData.type} onChange={handleChange}>
        <option value="EMI">EMI</option>
        <option value="Health">Health</option>
        <option value="BikeInsurance">Bike Insurance</option>
        <option value="CarInsurance">Car Insurance</option>
        <option value="Company">Company</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Reminder"}
      </button>
    </form>
  );
};

export default ReminderForm;
