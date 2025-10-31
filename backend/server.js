import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import { startReminderScheduler } from "./utils/scheduler.js";
import { sendEmail } from "./utils/emailService.js"; // ✅ Add this line

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/reminders", reminderRoutes);

// ✅ Test email route
app.get("/test-email", async (req, res) => {
  try {
    await sendEmail(
      "your_email@gmail.com", // replace with your Gmail to test
      "Test Reminder Email",
      "<p>This is a test email from Smart Reminder System!</p>"
    );
    res.json({ message: "✅ Test email sent successfully" });
  } catch (error) {
    console.error("❌ Email test failed:", error.message);
    res.status(500).json({ error: "❌ Failed to send test email" });
  }
});

// ✅ Start the reminder scheduler
startReminderScheduler();

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
