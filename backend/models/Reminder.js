import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["EMI", "Health", "BikeInsurance", "CarInsurance", "Company"], required: true },
  dueDate: { type: Date, required: true },
  description: String,
  notified: { type: Boolean, default: false }
});

export default mongoose.model("Reminder", reminderSchema);
