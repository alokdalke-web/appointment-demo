# API Documentation

## Table of Contents
1. [Create Appointment](#create-appointment)
2. [Get All Appointments](#get-all-appointments)
3. [Get Appointment](#get-appointment)
4. [Update Appointment](#update-appointment)
5. [Delete Appointment](#delete-appointment)

---

## Create Appointment

**Purpose:** Creates a new appointment in the system.
**Endpoint:** `/appointments`
**HTTP Method:** `POST`

### Request Body
```json
{
  "patientName": "string",
  "doctorName": "string",
  "appointmentDate": "YYYY-MM-DD",
  "appointmentTime": "HH:MM"
}
```

### Response
- **200 OK:** Successfully created.
- **400 Bad Request:** Conflict (slot already booked).
- **500 Internal Server Error:** Database error.

### Validation & Error Codes
- **400 Error:** Triggered if `doctorName`, `appointmentDate`, and `appointmentTime` exactly match an existing record.

### Example Request
```http
POST /appointments HTTP/1.1
Content-Type: application/json

{
  "patientName": "John Doe",
  "doctorName": "Dr. Smith",
  "appointmentDate": "2026-06-30",
  "appointmentTime": "10:00"
}
```

### Example Response
```json
{
  "success": true,
  "id": 15
}
```

---

## Get All Appointments

**Purpose:** Retrieves a list of all scheduled appointments, ordered by newest first.
**Endpoint:** `/appointments`
**HTTP Method:** `GET`

### Request Body
*None*

### Response
- **200 OK:** Returns an array of appointment objects.
- **500 Internal Server Error:** Database error.

### Validation & Error Codes
- N/A

### Example Request
```http
GET /appointments HTTP/1.1
```

### Example Response
```json
[
  {
    "id": 15,
    "patientName": "John Doe",
    "doctorName": "Dr. Smith",
    "appointmentDate": "2026-06-30",
    "appointmentTime": "10:00",
    "createdAt": "2026-06-26 10:05:00"
  }
]
```

---

## Get Appointment

**Purpose:** Retrieves the details of a single specific appointment by its ID.
**Endpoint:** `/appointments/:id`
**HTTP Method:** `GET`

### Request Body
*None*

### Response
- **200 OK:** Returns the appointment object.
- **404 Not Found:** If the appointment ID does not exist.
- **500 Internal Server Error:** Database error.

### Validation & Error Codes
- **404 Error:** Returned if no record matches the provided `id`.

### Example Request
```http
GET /appointments/15 HTTP/1.1
```

### Example Response
```json
{
  "id": 15,
  "patientName": "John Doe",
  "doctorName": "Dr. Smith",
  "appointmentDate": "2026-06-30",
  "appointmentTime": "10:00",
  "createdAt": "2026-06-26 10:05:00"
}
```

---

## Update Appointment

**Purpose:** Modifies an existing appointment.
**Endpoint:** `/appointments/:id`
**HTTP Method:** `PUT`

### Request Body
```json
{
  "patientName": "string",
  "doctorName": "string",
  "appointmentDate": "YYYY-MM-DD",
  "appointmentTime": "HH:MM"
}
```

### Response
- **200 OK:** Successfully updated.
- **500 Internal Server Error:** Database error.

### Validation & Error Codes
- Ensure all fields are provided to prevent data nullification.

### Example Request
```http
PUT /appointments/15 HTTP/1.1
Content-Type: application/json

{
  "patientName": "John Doe",
  "doctorName": "Dr. Smith",
  "appointmentDate": "2026-06-30",
  "appointmentTime": "11:00"
}
```

### Example Response
```json
{
  "success": true,
  "changes": 1
}
```

---

## Delete Appointment

**Purpose:** Deletes an existing appointment from the database.
**Endpoint:** `/appointments/:id`
**HTTP Method:** `DELETE`

### Request Body
*None*

### Response
- **200 OK:** Successfully deleted (or 0 changes if ID was not found).
- **500 Internal Server Error:** Database error.

### Validation & Error Codes
- N/A

### Example Request
```http
DELETE /appointments/15 HTTP/1.1
```

### Example Response
```json
{
  "success": true,
  "changes": 1
}
```
