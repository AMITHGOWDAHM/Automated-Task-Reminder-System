import cron from "node-cron";
import Reminder from "../models/Reminder.js";
import { sendEmail } from "./emailService.js";

export const startReminderScheduler = () => {
  console.log("✅ Reminder scheduler initialized...");
// Runs every minute (for testing)
// Change to "* * * * *" for every minute 
  // Run every day at 9 AM
  // Change to "0 9 * * *" for every day at 9 AM
  cron.schedule("0 9 * * *", async () => {
    console.log("⏰ Checking reminders due tomorrow...");

    const today = new Date();

    // Get tomorrow's date (start and end of the day)
    const tomorrowStart = new Date(today);
    tomorrowStart.setDate(today.getDate() + 1);
    tomorrowStart.setHours(0, 0, 0, 0);

    const tomorrowEnd = new Date(tomorrowStart);
    tomorrowEnd.setHours(23, 59, 59, 999);

    try {
      // ✅ Find reminders that are due exactly tomorrow and not notified yet
      const reminders = await Reminder.find({
        dueDate: { $gte: tomorrowStart, $lte: tomorrowEnd },
        notified: false,
      });

      if (reminders.length === 0) {
        console.log("✅ No reminders due tomorrow.");
        return;
      }

      for (const r of reminders) {
        const subject = `Reminder: ${r.title} is due tomorrow!`;
        const message = `
          <p>Hi,</p>
          <p>Your <b>${r.type}</b> reminder "<b>${r.title}</b>" is due on 
          <b>${new Date(r.dueDate).toDateString()}</b>.</p>
          <p>This is a gentle reminder to take action before the due date.</p>
          <p>— Smart Reminder System</p>
        `;

        await sendEmail(r.userEmail, subject, message);
        r.notified = true; // ✅ mark as notified
        await r.save();

        console.log(`📧 Email sent to ${r.userEmail} for "${r.title}"`);
      }

      console.log(`📬 ${reminders.length} reminder(s) sent successfully.`);
    } catch (err) {
      console.error("❌ Error running cron job:", err.message);
    }
  });
};
