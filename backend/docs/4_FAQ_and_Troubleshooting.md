# FAQ & Troubleshooting

## Table of Contents
1. [How do I book an appointment?](#faq-1)
2. [How do I edit an appointment?](#faq-2)
3. [How do I delete an appointment?](#faq-3)
4. [Why can't I save?](#faq-4)
5. [Why is doctor name required?](#faq-5)
6. [Can I book two appointments at the same time?](#faq-6)
7. [How do I search appointments?](#faq-7)
8. [How do I change appointment date?](#faq-8)
9. [What happens if I double-book a doctor?](#faq-9)
10. [Is patient name mandatory?](#faq-10)
11. [How do I change the time of my booking?](#faq-11)
12. [Can I edit the patient's name after booking?](#faq-12)
13. [What if the browser crashes while booking?](#faq-13)
14. [Why is the 'Confirm Appointment' button disabled?](#faq-14)
15. [How do I view past appointments?](#faq-15)
16. [How do I view future appointments?](#faq-16)
17. [Can I delete an appointment by accident?](#faq-17)
18. [Does the system auto-refresh after adding?](#faq-18)
19. [Can I undo a deletion?](#faq-19)
20. [Why am I getting a 400 Bad Request error?](#faq-20)
21. [How do I cancel an edit?](#faq-21)
22. [Why did the page scroll up automatically?](#faq-22)
23. [What format should the date be in?](#faq-23)
24. [What format should the time be in?](#faq-24)
25. [Is the database secure?](#faq-25)
26. [Can I access this from another computer?](#faq-26)
27. [Why is the API URL localhost?](#faq-27)
28. [How many appointments can I store?](#faq-28)
29. [What if the doctor is sick?](#faq-29)
30. [Can I print the schedule?](#faq-30)
31. [Does the app send email reminders?](#faq-31)
32. [Can I add a phone number field?](#faq-32)
33. [Why is the table empty?](#faq-33)
34. [How do I start the backend server?](#faq-34)
35. [How do I start the frontend?](#faq-35)
36. [Why did my edits disappear?](#faq-36)
37. [Can two receptionists use it at once?](#faq-37)
38. [Is there a dark mode?](#faq-38)
39. [Can I export to Excel?](#faq-39)
40. [What happens if I leave Date blank?](#faq-40)
41. [Why does Time reset to blank?](#faq-41)
42. [Is the application mobile-friendly?](#faq-42)
43. [How do I sort by Doctor?](#faq-43)
44. [What is the ID field for?](#faq-44)
45. [Why does it say 'HealthCare Plus'?](#faq-45)
46. [Can I book appointments in the past?](#faq-46)
47. [How do I fix a spelling error?](#faq-47)
48. [Why is the backend port 5000?](#faq-48)
49. [Can I deploy this to the cloud?](#faq-49)
50. [Who do I contact for support?](#faq-50)

---

## FAQ 1: How do I book an appointment?

**Problem:** Need to schedule a visit.

**Symptoms:** User wants to create a new appointment but doesn't know how.

**Cause:** Lack of familiarity with the UI.

**Resolution:** Fill out Patient Name, Doctor Name, Date, and Time in the top form, then click 'Confirm Appointment'.

**Prevention:** Read the user guide before using the app.

---

## FAQ 2: How do I edit an appointment?

**Problem:** Need to modify existing details.

**Symptoms:** User needs to change a date or time.

**Cause:** Typo or schedule change.

**Resolution:** Click the 'Edit' button next to the appointment in the table. Modify the form and click 'Update Appointment'.

**Prevention:** Double-check inputs before initial booking.

---

## FAQ 3: How do I delete an appointment?

**Problem:** Need to cancel a visit.

**Symptoms:** Slot is no longer needed.

**Cause:** Patient cancelled or doctor unavailable.

**Resolution:** Click 'Delete' on the specific row in the Recent Appointments table and confirm the prompt.

**Prevention:** Confirm with the patient before permanently deleting.

---

## FAQ 4: Why can't I save?

**Problem:** Save button does not work.

**Symptoms:** Clicking 'Confirm Appointment' does nothing.

**Cause:** Missing required fields.

**Resolution:** Ensure all four fields (Patient, Doctor, Date, Time) are completely filled out.

**Prevention:** Look for HTML validation tooltips on empty fields.

---

## FAQ 5: Why is doctor name required?

**Problem:** Cannot save without doctor name.

**Symptoms:** Form throws validation error.

**Cause:** System mandates doctor assignment to avoid orphaned appointments.

**Resolution:** Input the assigned doctor's name to proceed.

**Prevention:** Always have doctor schedules handy when booking.

---

## FAQ 6: Can I book two appointments at the same time?

**Problem:** Need overlapping appointments.

**Symptoms:** System rejects identical time slots for the same doctor.

**Cause:** Conflict prevention rule is triggered.

**Resolution:** You must choose a different time or a different doctor.

**Prevention:** Check the table for existing bookings before submitting.

---

## FAQ 7: How do I search appointments?

**Problem:** Cannot find specific appointment.

**Symptoms:** Table has too many rows.

**Cause:** No explicit search bar available currently.

**Resolution:** Use your browser's search function (Ctrl+F or Cmd+F) to find names or dates.

**Prevention:** Regularly clean up old appointments.

---

## FAQ 8: How do I change appointment date?

**Problem:** Date is incorrect.

**Symptoms:** Wrong day selected.

**Cause:** Human error during booking.

**Resolution:** Click 'Edit', select the correct date in the Date Picker, and click 'Update'.

**Prevention:** Verify dates with a calendar.

---

## FAQ 9: What happens if I double-book a doctor?

**Problem:** 400 Error on submit.

**Symptoms:** Alert says 'Slot already booked'.

**Cause:** Doctor already has an appointment at that exact date and time.

**Resolution:** Change the time by at least 15 minutes or select another doctor.

**Prevention:** Review existing schedule.

---

## FAQ 10: Is patient name mandatory?

**Problem:** Cannot book anonymously.

**Symptoms:** Form rejects empty patient name.

**Cause:** System requires identification for records.

**Resolution:** Enter the patient's full name.

**Prevention:** Gather patient details before starting.

---

## FAQ 11: How do I change the time of my booking?

**Problem:** Time is wrong.

**Symptoms:** Appointment is at the wrong hour.

**Cause:** Miscommunication.

**Resolution:** Click 'Edit', update the time field, and save.

**Prevention:** Confirm AM/PM settings.

---

## FAQ 12: Can I edit the patient's name after booking?

**Problem:** Spelling error in name.

**Symptoms:** Name looks incorrect in the table.

**Cause:** Typo during data entry.

**Resolution:** Yes, click 'Edit', fix the spelling, and click 'Update Appointment'.

**Prevention:** Ask the patient to spell their name.

---

## FAQ 13: What if the browser crashes while booking?

**Problem:** Data lost during entry.

**Symptoms:** Form is empty upon reopening.

**Cause:** Browser or OS failure.

**Resolution:** You will need to re-enter the appointment details.

**Prevention:** Save frequently or ensure stable system environment.

---

## FAQ 14: Why is the 'Confirm Appointment' button disabled?

**Problem:** Button unclickable.

**Symptoms:** Button says 'Booking...' and is greyed out.

**Cause:** A network request is currently processing.

**Resolution:** Wait for the request to finish. If stuck, refresh the page.

**Prevention:** Ensure stable network connection.

---

## FAQ 15: How do I view past appointments?

**Problem:** Need historical data.

**Symptoms:** Want to see old bookings.

**Cause:** Need to audit previous visits.

**Resolution:** Scroll down the table; all appointments are listed descending by creation time.

**Prevention:** Use database backups for deep historical audits.

---

## FAQ 16: How do I view future appointments?

**Problem:** Need upcoming schedule.

**Symptoms:** Checking availability for tomorrow.

**Cause:** Planning the workday.

**Resolution:** Look at the Recent Appointments table and check the Date column.

**Prevention:** Sort records mentally or use browser search.

---

## FAQ 17: Can I delete an appointment by accident?

**Problem:** Accidental click on Delete.

**Symptoms:** Row might disappear instantly.

**Cause:** Misclick.

**Resolution:** The system provides a confirmation prompt. Click 'Cancel' if you clicked by mistake.

**Prevention:** Read prompts carefully before clicking OK.

---

## FAQ 18: Does the system auto-refresh after adding?

**Problem:** Don't see new record.

**Symptoms:** Table didn't update.

**Cause:** Network lag or server error.

**Resolution:** Normally it auto-refreshes. If not, reload the page manually.

**Prevention:** Keep an eye on network status.

---

## FAQ 19: Can I undo a deletion?

**Problem:** Deleted wrong row.

**Symptoms:** Appointment is gone.

**Cause:** Confirmed deletion by mistake.

**Resolution:** No, deletions are permanent. You must recreate the appointment.

**Prevention:** Double-check the row before deleting.

---

## FAQ 20: Why am I getting a 400 Bad Request error?

**Problem:** Red error in console.

**Symptoms:** Alert shows up.

**Cause:** Conflict with existing slot.

**Resolution:** Change the date or time to an available slot.

**Prevention:** Consult the appointment list before booking.

---

## FAQ 21: How do I cancel an edit?

**Problem:** Stuck in edit mode.

**Symptoms:** Form shows 'Update Appointment'.

**Cause:** Clicked Edit but changed mind.

**Resolution:** Click the 'Cancel Edit' button.

**Prevention:** Use the cancel button rather than refreshing.

---

## FAQ 22: Why did the page scroll up automatically?

**Problem:** Sudden screen movement.

**Symptoms:** View jumped to the top.

**Cause:** Clicked Edit.

**Resolution:** This is a feature to show you the form has been populated with your data.

**Prevention:** Expect this behavior when editing.

---

## FAQ 23: What format should the date be in?

**Problem:** Date format confusion.

**Symptoms:** Not sure if MM/DD or DD/MM.

**Cause:** Regional differences.

**Resolution:** Use the built-in calendar picker; the browser handles the formatting.

**Prevention:** Rely on the calendar UI rather than typing.

---

## FAQ 24: What format should the time be in?

**Problem:** Time format confusion.

**Symptoms:** Not sure if AM/PM or 24h.

**Cause:** System settings vary.

**Resolution:** The time picker uses your operating system's locale settings.

**Prevention:** Set your OS to your preferred time format.

---

## FAQ 25: Is the database secure?

**Problem:** Data privacy concerns.

**Symptoms:** Worried about patient data.

**Cause:** Need to comply with local laws.

**Resolution:** Currently uses local SQLite. Ensure the host machine is secured.

**Prevention:** Implement firewall and access controls.

---

## FAQ 26: Can I access this from another computer?

**Problem:** Need remote access.

**Symptoms:** Cannot open app on phone.

**Cause:** Server is running on localhost.

**Resolution:** Access via the host's IP address (e.g., 192.168.x.x:5173).

**Prevention:** Ensure devices are on the same network.

---

## FAQ 27: Why is the API URL localhost?

**Problem:** Backend not connecting remotely.

**Symptoms:** Network error on mobile.

**Cause:** Hardcoded localhost in App.jsx.

**Resolution:** Change the API constant in App.jsx to the server's LAN IP.

**Prevention:** Configure environment variables for production.

---

## FAQ 28: How many appointments can I store?

**Problem:** Capacity limits.

**Symptoms:** System slowing down.

**Cause:** Large SQLite database.

**Resolution:** SQLite can handle millions of rows, but the UI might slow down without pagination.

**Prevention:** Implement pagination for large datasets.

---

## FAQ 29: What if the doctor is sick?

**Problem:** Need to mass cancel.

**Symptoms:** Have to delete 20 appointments.

**Cause:** Unexpected unavailability.

**Resolution:** Manually delete or edit each appointment to a new date/doctor.

**Prevention:** Plan backup schedules in advance.

---

## FAQ 30: Can I print the schedule?

**Problem:** Need physical copy.

**Symptoms:** Want to print the table.

**Cause:** Staff requires paper records.

**Resolution:** Use your browser's print function (Ctrl+P).

**Prevention:** Adjust print settings to landscape mode.

---

## FAQ 31: Does the app send email reminders?

**Problem:** Patients forgetting visits.

**Symptoms:** High no-show rate.

**Cause:** No email feature exists.

**Resolution:** Currently, email notifications are not supported. You must contact patients manually.

**Prevention:** Log phone numbers and call patients.

---

## FAQ 32: Can I add a phone number field?

**Problem:** Missing contact info.

**Symptoms:** Nowhere to put phone number.

**Cause:** Schema limitation.

**Resolution:** This requires a database and UI schema update. Please request a feature update.

**Prevention:** Use Patient Name field to store 'Name (Phone)' temporarily.

---

## FAQ 33: Why is the table empty?

**Problem:** No records showing.

**Symptoms:** App says 'No appointments found'.

**Cause:** Database is empty or backend is down.

**Resolution:** Book a new appointment. If you know they exist, check if the backend is running.

**Prevention:** Always start the backend server.

---

## FAQ 34: How do I start the backend server?

**Problem:** Backend is down.

**Symptoms:** Network errors in console.

**Cause:** Node process killed.

**Resolution:** Run 'node server.js' in the backend directory.

**Prevention:** Use PM2 or a process manager to keep it running.

---

## FAQ 35: How do I start the frontend?

**Problem:** Page not loading.

**Symptoms:** Browser says Site Cannot Be Reached.

**Cause:** Vite server is not running.

**Resolution:** Run 'npm run dev' in the frontend directory.

**Prevention:** Set up a startup script.

---

## FAQ 36: Why did my edits disappear?

**Problem:** Lost changes.

**Symptoms:** Old data still showing.

**Cause:** Did not click Update Appointment.

**Resolution:** Ensure you click the update button and wait for the table to refresh.

**Prevention:** Do not navigate away before saving.

---

## FAQ 37: Can two receptionists use it at once?

**Problem:** Concurrency issues.

**Symptoms:** Data overwritten.

**Cause:** Simultaneous edits.

**Resolution:** Yes, SQLite handles concurrent requests, but whoever saves last overwrites the data.

**Prevention:** Communicate with colleagues when editing.

---

## FAQ 38: Is there a dark mode?

**Problem:** Screen too bright.

**Symptoms:** Eyes hurting.

**Cause:** UI design preferences.

**Resolution:** The app natively uses a dark slate theme by default.

**Prevention:** Adjust monitor brightness if needed.

---

## FAQ 39: Can I export to Excel?

**Problem:** Need CSV backup.

**Symptoms:** Want to analyze data.

**Cause:** No export button.

**Resolution:** Currently unsupported natively. You can use a DB browser for SQLite to export.

**Prevention:** Use standard SQL tools for reporting.

---

## FAQ 40: What happens if I leave Date blank?

**Problem:** Validation block.

**Symptoms:** Browser highlights date field.

**Cause:** Required attribute.

**Resolution:** The form will not submit until a date is provided.

**Prevention:** Always pick a date.

---

## FAQ 41: Why does Time reset to blank?

**Problem:** Time input cleared.

**Symptoms:** Time field is empty.

**Cause:** Clicked cancel edit or form submitted.

**Resolution:** The form resets automatically after successful operations.

**Prevention:** Expected behavior.

---

## FAQ 42: Is the application mobile-friendly?

**Problem:** UI looks weird on phone.

**Symptoms:** Table requires scrolling.

**Cause:** Responsive design limits.

**Resolution:** Yes, the form scales down, and the table allows horizontal scrolling on small screens.

**Prevention:** Use landscape mode on phones.

---

## FAQ 43: How do I sort by Doctor?

**Problem:** Need to group by doctor.

**Symptoms:** List is chronological only.

**Cause:** No sort headers.

**Resolution:** Sorting by clicking headers is not currently implemented. Records are sorted by ID.

**Prevention:** Use browser search for specific doctors.

---

## FAQ 44: What is the ID field for?

**Problem:** Internal numbers.

**Symptoms:** See ID in API response.

**Cause:** Database primary key.

**Resolution:** It uniquely identifies an appointment. It's hidden in the UI but used by the system.

**Prevention:** Do not worry about the ID in daily usage.

---

## FAQ 45: Why does it say 'HealthCare Plus'?

**Problem:** Wrong branding.

**Symptoms:** Title is generic.

**Cause:** Default project name.

**Resolution:** This is the application name. It can be changed in App.jsx.

**Prevention:** Request customization from developers.

---

## FAQ 46: Can I book appointments in the past?

**Problem:** Backdating records.

**Symptoms:** Selected yesterday.

**Cause:** No strict date validation.

**Resolution:** Yes, the system allows backdating for administrative purposes.

**Prevention:** Be careful not to accidentally select past dates.

---

## FAQ 47: How do I fix a spelling error?

**Problem:** Typo in data.

**Symptoms:** Name is misspelled.

**Cause:** Fast typing.

**Resolution:** Use the Edit button to correct it.

**Prevention:** Proofread before confirming.

---

## FAQ 48: Why is the backend port 5000?

**Problem:** Port conflicts.

**Symptoms:** EADDRINUSE error.

**Cause:** Port 5000 is default.

**Resolution:** If port 5000 is used, change it in server.js and App.jsx.

**Prevention:** Ensure no other services use port 5000.

---

## FAQ 49: Can I deploy this to the cloud?

**Problem:** Need public access.

**Symptoms:** Want to use Vercel.

**Cause:** Current local setup.

**Resolution:** Yes, but you will need a persistent database like PostgreSQL instead of SQLite.

**Prevention:** Plan infrastructure before deployment.

---

## FAQ 50: Who do I contact for support?

**Problem:** System is completely broken.

**Symptoms:** Nothing works.

**Cause:** Critical failure.

**Resolution:** Contact your IT administrator or the developer who provided the system.

**Prevention:** Keep support contact info handy.

---

