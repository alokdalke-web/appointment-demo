# Business Rules & Workflow

## Table of Contents
1. [Appointment Creation](#appointment-creation)
2. [Appointment Editing](#appointment-editing)
3. [Appointment Deletion](#appointment-deletion)
4. [Search Appointment](#search-appointment)

---

## Appointment Creation

### Required Fields
- **Patient Name**: Must be provided.
- **Doctor Name**: Must be provided.
- **Date**: Must be provided in a valid date format.
- **Time**: Must be provided in a valid time format.

### Validation & Business Rules
- **No Double Booking**: A single doctor cannot be booked for two appointments on the exact same date and time.
- All four inputs must be completely filled out before the submission button behaves normally (HTML5 required validation).

### Workflow
```mermaid
flowchart TD
    Start --> FillForm[Fill Form]
    FillForm --> ValidateHTML[HTML Validation]
    ValidateHTML --> |Passed| Submit[Submit API Request]
    ValidateHTML --> |Failed| Stop[Prompt User to fill fields]
    Submit --> CheckConflict{Check Doctor/Date/Time}
    CheckConflict --> |Exists| ConflictError[Return 400 Conflict Error]
    CheckConflict --> |Does Not Exist| Save[Save to Database]
    Save --> Success[Success & Auto-Refresh]
```

### Success Flow
1. User enters valid information.
2. User clicks "Confirm Appointment".
3. System saves the record.
4. Form is cleared.
5. Table refreshes to display the new record at the top.

### Failure Flow
1. User enters a doctor, date, and time that is already taken.
2. User clicks "Confirm Appointment".
3. API responds with a 400 Bad Request error.
4. An alert pops up displaying the error: "Slot already booked for this doctor, date and time."
5. Data is not saved; form retains inputs so the user can change the time.

---

## Appointment Editing

### Editable Fields
- All primary fields are editable: **Patient Name, Doctor Name, Date, Time**.

### Restrictions
- An appointment cannot be edited to conflict with another existing appointment for the same doctor, date, and time (though the current backend API blindly updates; this is a known edge case, but users should be advised against it).

### Validation
- Standard required field validations apply. Form cannot be submitted empty.

### Workflow
```mermaid
flowchart TD
    Start --> ClickEdit[Click Edit on Row]
    ClickEdit --> Scroll[Scroll to Top]
    Scroll --> Populate[Populate Form Data]
    Populate --> ChangeValues[Change desired fields]
    ChangeValues --> SubmitUpdate[Submit Update]
    SubmitUpdate --> SaveEdit[Save changes to Database]
    SaveEdit --> ClearForm[Clear Form & Exit Edit Mode]
    ClearForm --> Refresh[Refresh Table Data]
```

---

## Appointment Deletion

### Confirmation Process
- When a user clicks the "Delete" button, a native browser confirmation dialog appears: `"Are you sure you want to delete this appointment?"`

### Rules
- If the user clicks **Cancel**, the deletion is aborted, and no network request is sent.
- If the user clicks **OK**, the record is permanently removed from the database.
- Deletions are irreversible.

### Workflow
```mermaid
flowchart TD
    Start --> ClickDelete[Click Delete on Row]
    ClickDelete --> Prompt{Confirm Deletion?}
    Prompt --> |Cancel| Abort[Abort Process]
    Prompt --> |OK| APIRequest[Send DELETE Request]
    APIRequest --> Remove[Remove from Database]
    Remove --> Refresh[Refresh Table Data]
```

---

## Search Appointment

### Supported Search Filters
Currently, the application displays a unified list of all appointments. Users can perform searching operations using the following methods:

- **Browser Search**: Use `Ctrl+F` (Windows) or `Cmd+F` (Mac) to filter by:
  - Patient Name
  - Doctor Name
  - Date
  - Time

*Note: Future iterations are planned to include native dropdowns and text filters directly above the data table for granular searching.*
