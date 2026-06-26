const fs = require('fs');

const faqs = [
  { q: "How do I book an appointment?", p: "Need to schedule a visit.", s: "User wants to create a new appointment but doesn't know how.", c: "Lack of familiarity with the UI.", r: "Fill out Patient Name, Doctor Name, Date, and Time in the top form, then click 'Confirm Appointment'.", prev: "Read the user guide before using the app." },
  { q: "How do I edit an appointment?", p: "Need to modify existing details.", s: "User needs to change a date or time.", c: "Typo or schedule change.", r: "Click the 'Edit' button next to the appointment in the table. Modify the form and click 'Update Appointment'.", prev: "Double-check inputs before initial booking." },
  { q: "How do I delete an appointment?", p: "Need to cancel a visit.", s: "Slot is no longer needed.", c: "Patient cancelled or doctor unavailable.", r: "Click 'Delete' on the specific row in the Recent Appointments table and confirm the prompt.", prev: "Confirm with the patient before permanently deleting." },
  { q: "Why can't I save?", p: "Save button does not work.", s: "Clicking 'Confirm Appointment' does nothing.", c: "Missing required fields.", r: "Ensure all four fields (Patient, Doctor, Date, Time) are completely filled out.", prev: "Look for HTML validation tooltips on empty fields." },
  { q: "Why is doctor name required?", p: "Cannot save without doctor name.", s: "Form throws validation error.", c: "System mandates doctor assignment to avoid orphaned appointments.", r: "Input the assigned doctor's name to proceed.", prev: "Always have doctor schedules handy when booking." },
  { q: "Can I book two appointments at the same time?", p: "Need overlapping appointments.", s: "System rejects identical time slots for the same doctor.", c: "Conflict prevention rule is triggered.", r: "You must choose a different time or a different doctor.", prev: "Check the table for existing bookings before submitting." },
  { q: "How do I search appointments?", p: "Cannot find specific appointment.", s: "Table has too many rows.", c: "No explicit search bar available currently.", r: "Use your browser's search function (Ctrl+F or Cmd+F) to find names or dates.", prev: "Regularly clean up old appointments." },
  { q: "How do I change appointment date?", p: "Date is incorrect.", s: "Wrong day selected.", c: "Human error during booking.", r: "Click 'Edit', select the correct date in the Date Picker, and click 'Update'.", prev: "Verify dates with a calendar." },
  { q: "What happens if I double-book a doctor?", p: "400 Error on submit.", s: "Alert says 'Slot already booked'.", c: "Doctor already has an appointment at that exact date and time.", r: "Change the time by at least 15 minutes or select another doctor.", prev: "Review existing schedule." },
  { q: "Is patient name mandatory?", p: "Cannot book anonymously.", s: "Form rejects empty patient name.", c: "System requires identification for records.", r: "Enter the patient's full name.", prev: "Gather patient details before starting." },
  { q: "How do I change the time of my booking?", p: "Time is wrong.", s: "Appointment is at the wrong hour.", c: "Miscommunication.", r: "Click 'Edit', update the time field, and save.", prev: "Confirm AM/PM settings." },
  { q: "Can I edit the patient's name after booking?", p: "Spelling error in name.", s: "Name looks incorrect in the table.", c: "Typo during data entry.", r: "Yes, click 'Edit', fix the spelling, and click 'Update Appointment'.", prev: "Ask the patient to spell their name." },
  { q: "What if the browser crashes while booking?", p: "Data lost during entry.", s: "Form is empty upon reopening.", c: "Browser or OS failure.", r: "You will need to re-enter the appointment details.", prev: "Save frequently or ensure stable system environment." },
  { q: "Why is the 'Confirm Appointment' button disabled?", p: "Button unclickable.", s: "Button says 'Booking...' and is greyed out.", c: "A network request is currently processing.", r: "Wait for the request to finish. If stuck, refresh the page.", prev: "Ensure stable network connection." },
  { q: "How do I view past appointments?", p: "Need historical data.", s: "Want to see old bookings.", c: "Need to audit previous visits.", r: "Scroll down the table; all appointments are listed descending by creation time.", prev: "Use database backups for deep historical audits." },
  { q: "How do I view future appointments?", p: "Need upcoming schedule.", s: "Checking availability for tomorrow.", c: "Planning the workday.", r: "Look at the Recent Appointments table and check the Date column.", prev: "Sort records mentally or use browser search." },
  { q: "Can I delete an appointment by accident?", p: "Accidental click on Delete.", s: "Row might disappear instantly.", c: "Misclick.", r: "The system provides a confirmation prompt. Click 'Cancel' if you clicked by mistake.", prev: "Read prompts carefully before clicking OK." },
  { q: "Does the system auto-refresh after adding?", p: "Don't see new record.", s: "Table didn't update.", c: "Network lag or server error.", r: "Normally it auto-refreshes. If not, reload the page manually.", prev: "Keep an eye on network status." },
  { q: "Can I undo a deletion?", p: "Deleted wrong row.", s: "Appointment is gone.", c: "Confirmed deletion by mistake.", r: "No, deletions are permanent. You must recreate the appointment.", prev: "Double-check the row before deleting." },
  { q: "Why am I getting a 400 Bad Request error?", p: "Red error in console.", s: "Alert shows up.", c: "Conflict with existing slot.", r: "Change the date or time to an available slot.", prev: "Consult the appointment list before booking." },
  { q: "How do I cancel an edit?", p: "Stuck in edit mode.", s: "Form shows 'Update Appointment'.", c: "Clicked Edit but changed mind.", r: "Click the 'Cancel Edit' button.", prev: "Use the cancel button rather than refreshing." },
  { q: "Why did the page scroll up automatically?", p: "Sudden screen movement.", s: "View jumped to the top.", c: "Clicked Edit.", r: "This is a feature to show you the form has been populated with your data.", prev: "Expect this behavior when editing." },
  { q: "What format should the date be in?", p: "Date format confusion.", s: "Not sure if MM/DD or DD/MM.", c: "Regional differences.", r: "Use the built-in calendar picker; the browser handles the formatting.", prev: "Rely on the calendar UI rather than typing." },
  { q: "What format should the time be in?", p: "Time format confusion.", s: "Not sure if AM/PM or 24h.", c: "System settings vary.", r: "The time picker uses your operating system's locale settings.", prev: "Set your OS to your preferred time format." },
  { q: "Is the database secure?", p: "Data privacy concerns.", s: "Worried about patient data.", c: "Need to comply with local laws.", r: "Currently uses local SQLite. Ensure the host machine is secured.", prev: "Implement firewall and access controls." },
  { q: "Can I access this from another computer?", p: "Need remote access.", s: "Cannot open app on phone.", c: "Server is running on localhost.", r: "Access via the host's IP address (e.g., 192.168.x.x:5173).", prev: "Ensure devices are on the same network." },
  { q: "Why is the API URL localhost?", p: "Backend not connecting remotely.", s: "Network error on mobile.", c: "Hardcoded localhost in App.jsx.", r: "Change the API constant in App.jsx to the server's LAN IP.", prev: "Configure environment variables for production." },
  { q: "How many appointments can I store?", p: "Capacity limits.", s: "System slowing down.", c: "Large SQLite database.", r: "SQLite can handle millions of rows, but the UI might slow down without pagination.", prev: "Implement pagination for large datasets." },
  { q: "What if the doctor is sick?", p: "Need to mass cancel.", s: "Have to delete 20 appointments.", c: "Unexpected unavailability.", r: "Manually delete or edit each appointment to a new date/doctor.", prev: "Plan backup schedules in advance." },
  { q: "Can I print the schedule?", p: "Need physical copy.", s: "Want to print the table.", c: "Staff requires paper records.", r: "Use your browser's print function (Ctrl+P).", prev: "Adjust print settings to landscape mode." },
  { q: "Does the app send email reminders?", p: "Patients forgetting visits.", s: "High no-show rate.", c: "No email feature exists.", r: "Currently, email notifications are not supported. You must contact patients manually.", prev: "Log phone numbers and call patients." },
  { q: "Can I add a phone number field?", p: "Missing contact info.", s: "Nowhere to put phone number.", c: "Schema limitation.", r: "This requires a database and UI schema update. Please request a feature update.", prev: "Use Patient Name field to store 'Name (Phone)' temporarily." },
  { q: "Why is the table empty?", p: "No records showing.", s: "App says 'No appointments found'.", c: "Database is empty or backend is down.", r: "Book a new appointment. If you know they exist, check if the backend is running.", prev: "Always start the backend server." },
  { q: "How do I start the backend server?", p: "Backend is down.", s: "Network errors in console.", c: "Node process killed.", r: "Run 'node server.js' in the backend directory.", prev: "Use PM2 or a process manager to keep it running." },
  { q: "How do I start the frontend?", p: "Page not loading.", s: "Browser says Site Cannot Be Reached.", c: "Vite server is not running.", r: "Run 'npm run dev' in the frontend directory.", prev: "Set up a startup script." },
  { q: "Why did my edits disappear?", p: "Lost changes.", s: "Old data still showing.", c: "Did not click Update Appointment.", r: "Ensure you click the update button and wait for the table to refresh.", prev: "Do not navigate away before saving." },
  { q: "Can two receptionists use it at once?", p: "Concurrency issues.", s: "Data overwritten.", c: "Simultaneous edits.", r: "Yes, SQLite handles concurrent requests, but whoever saves last overwrites the data.", prev: "Communicate with colleagues when editing." },
  { q: "Is there a dark mode?", p: "Screen too bright.", s: "Eyes hurting.", c: "UI design preferences.", r: "The app natively uses a dark slate theme by default.", prev: "Adjust monitor brightness if needed." },
  { q: "Can I export to Excel?", p: "Need CSV backup.", s: "Want to analyze data.", c: "No export button.", r: "Currently unsupported natively. You can use a DB browser for SQLite to export.", prev: "Use standard SQL tools for reporting." },
  { q: "What happens if I leave Date blank?", p: "Validation block.", s: "Browser highlights date field.", c: "Required attribute.", r: "The form will not submit until a date is provided.", prev: "Always pick a date." },
  { q: "Why does Time reset to blank?", p: "Time input cleared.", s: "Time field is empty.", c: "Clicked cancel edit or form submitted.", r: "The form resets automatically after successful operations.", prev: "Expected behavior." },
  { q: "Is the application mobile-friendly?", p: "UI looks weird on phone.", s: "Table requires scrolling.", c: "Responsive design limits.", r: "Yes, the form scales down, and the table allows horizontal scrolling on small screens.", prev: "Use landscape mode on phones." },
  { q: "How do I sort by Doctor?", p: "Need to group by doctor.", s: "List is chronological only.", c: "No sort headers.", r: "Sorting by clicking headers is not currently implemented. Records are sorted by ID.", prev: "Use browser search for specific doctors." },
  { q: "What is the ID field for?", p: "Internal numbers.", s: "See ID in API response.", c: "Database primary key.", r: "It uniquely identifies an appointment. It's hidden in the UI but used by the system.", prev: "Do not worry about the ID in daily usage." },
  { q: "Why does it say 'HealthCare Plus'?", p: "Wrong branding.", s: "Title is generic.", c: "Default project name.", r: "This is the application name. It can be changed in App.jsx.", prev: "Request customization from developers." },
  { q: "Can I book appointments in the past?", p: "Backdating records.", s: "Selected yesterday.", c: "No strict date validation.", r: "Yes, the system allows backdating for administrative purposes.", prev: "Be careful not to accidentally select past dates." },
  { q: "How do I fix a spelling error?", p: "Typo in data.", s: "Name is misspelled.", c: "Fast typing.", r: "Use the Edit button to correct it.", prev: "Proofread before confirming." },
  { q: "Why is the backend port 5000?", p: "Port conflicts.", s: "EADDRINUSE error.", c: "Port 5000 is default.", r: "If port 5000 is used, change it in server.js and App.jsx.", prev: "Ensure no other services use port 5000." },
  { q: "Can I deploy this to the cloud?", p: "Need public access.", s: "Want to use Vercel.", c: "Current local setup.", r: "Yes, but you will need a persistent database like PostgreSQL instead of SQLite.", prev: "Plan infrastructure before deployment." },
  { q: "Who do I contact for support?", p: "System is completely broken.", s: "Nothing works.", c: "Critical failure.", r: "Contact your IT administrator or the developer who provided the system.", prev: "Keep support contact info handy." }
];

let md = "# FAQ & Troubleshooting\n\n## Table of Contents\n";
faqs.forEach((f, i) => {
  md += `${i+1}. [${f.q}](#faq-${i+1})\n`;
});

md += "\n---\n\n";

faqs.forEach((f, i) => {
  md += `## FAQ ${i+1}: ${f.q}\n\n`;
  md += `**Problem:** ${f.p}\n\n`;
  md += `**Symptoms:** ${f.s}\n\n`;
  md += `**Cause:** ${f.c}\n\n`;
  md += `**Resolution:** ${f.r}\n\n`;
  md += `**Prevention:** ${f.prev}\n\n`;
  md += `---\n\n`;
});

fs.writeFileSync('e:/tasks/demo/docs/4_FAQ_and_Troubleshooting.md', md);
console.log("FAQ generated.");
