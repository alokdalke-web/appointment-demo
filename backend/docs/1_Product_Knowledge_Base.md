# Product Knowledge Base

## Table of Contents
1. [Product Overview](#product-overview)
2. [Purpose](#purpose)
3. [Target Users](#target-users)
4. [Features](#features)
5. [Application Workflow](#application-workflow)
6. [Appointment Lifecycle](#appointment-lifecycle)
7. [Navigation](#navigation)
8. [Screen Descriptions](#screen-descriptions)
9. [Field Descriptions](#field-descriptions)
10. [Button Descriptions](#button-descriptions)
11. [User Journey](#user-journey)
12. [Examples](#examples)
13. [Best Practices](#best-practices)
14. [Feature Limitations](#feature-limitations)
15. [Glossary](#glossary)

---

## Product Overview
**HealthCare Plus Appointment Booking System** is a lightweight, responsive web application designed to manage medical appointments. It enables users to book, view, edit, and delete appointments with ease, providing a clear dashboard of all scheduled medical visits.

## Purpose
The primary purpose of the application is to streamline the scheduling process between patients and healthcare providers, ensuring conflict-free booking and a centralized system for tracking appointments.

## Target Users
- **Patients**: To self-schedule their visits.
- **Receptionists / Clinic Staff**: To manage the daily schedule, enter bookings on behalf of patients, and update or cancel existing appointments.

## Features
- **Create Appointment**: Fill out a simple form to book a slot.
- **View Appointments**: See a chronological list of upcoming and past appointments.
- **Update Appointment**: Correct mistakes or change the time of an existing booking.
- **Delete Appointment**: Cancel an appointment to free up the slot.
- **Duplicate Prevention**: System rejects duplicate bookings for the same doctor, date, and time.

## Application Workflow

```mermaid
flowchart TD
    A[User Opens App] --> B{Action}
    B -->|View| C[Scroll to Recent Appointments Table]
    B -->|Book| D[Fill Booking Form]
    D --> E[Submit Form]
    E --> F{Validate Details}
    F -->|Success| G[Appointment Created]
    F -->|Conflict| H[Show Error Message]
    G --> I[Table Auto-Updates]
    B -->|Edit| J[Click Edit in Table]
    J --> K[Form Populates]
    K --> L[Change Details & Submit]
    B -->|Delete| M[Click Delete in Table]
    M --> N[Confirm Deletion]
    N --> O[Row Removed]
```

## Appointment Lifecycle

1. **Unscheduled**: No record exists.
2. **Drafted**: User is filling out the form.
3. **Confirmed**: Saved in the database and visible in the list.
4. **Modified**: Details updated via the Edit function.
5. **Cancelled**: Deleted from the system.

## Navigation
The application features a single-page architecture (SPA). Navigation is vertical:
- **Top Section**: The booking/editing form.
- **Bottom Section**: The list of recent appointments.

> [!NOTE]
> When a user clicks "Edit" on a row, the application automatically scrolls them back to the top section to modify the form.

## Screen Descriptions
- **Booking Form Panel**: A blurred glassmorphism card containing input fields for patient, doctor, date, and time.
- **Recent Appointments Panel**: A responsive data table displaying all confirmed appointments.

## Field Descriptions

| Field | Type | Required | Description |
|---|---|---|---|
| Patient Name | Text Input | Yes | Full name of the patient receiving care. |
| Doctor Name | Text Input | Yes | Name of the assigned or requested physician. |
| Date | Date Picker | Yes | The scheduled date for the appointment. |
| Time | Time Picker | Yes | The scheduled time for the appointment. |

## Button Descriptions

| Button Label | Action | State Changes |
|---|---|---|
| **Confirm Appointment** | Submits a new booking | Becomes "Booking..." while loading |
| **Update Appointment** | Saves edits to an existing booking | Visible only in Edit Mode |
| **Cancel Edit** | Aborts the editing process | Clears the form and exits Edit Mode |
| **Edit** | Loads an appointment into the form | Triggers Edit Mode |
| **Delete** | Prompts for deletion confirmation | Deletes record on confirmation |

## User Journey
1. **Landing**: The user lands on the page and sees the HealthCare Plus header.
2. **Reviewing**: The user checks the "Recent Appointments" table to see availability.
3. **Action**: The user enters their details and preferred time into the form.
4. **Confirmation**: The user clicks "Confirm Appointment".
5. **Verification**: The table updates immediately to show the newly booked slot.

## Examples
- **Standard Booking**: John Doe books Dr. Smith for 2026-06-30 at 10:00 AM.
- **Edit Workflow**: Receptionist notices John booked 10:00 AM but meant 11:00 AM. They click Edit, change 10:00 to 11:00, and click Update.

## Best Practices
> [!TIP]
> - Always double-check the chosen Date and Time before submitting.
> - Use the **Edit** feature to fix typos rather than deleting and recreating the appointment.
> - Ensure the correct AM/PM selection if your browser's time picker supports 12-hour formats.

## Feature Limitations
> [!WARNING]
> - **Past Dates**: The current UI allows selecting past dates. This is meant for back-logging entries but requires user care.
> - **Search/Pagination**: Heavy data sets will result in a long scrollable list. Explicit search filters are currently handled via browser text search (`Ctrl+F`).

## Glossary
- **Appointment**: A scheduled medical visit.
- **Edit Mode**: The state when an existing record is loaded into the form for updating.
- **Conflict**: When two patients attempt to book the same doctor at the exact same date and time.
