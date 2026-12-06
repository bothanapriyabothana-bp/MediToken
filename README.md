# MediToken – Smart Hospital Token & Waiting System

## 1. Project Overview

MediToken is a frontend demo of a hospital appointment, token, and waiting-time system. It provides sample workflows for patients and receptionists, including appointment booking and queue tracking.

The project uses sample data and the browser's `LocalStorage` to demonstrate how the pages can share information. It does not connect to a real hospital system.

## 2. Problem Statement

Patients often have limited information about appointment availability, their place in a queue, and how long they may need to wait. Reception staff may also need a simple way to view appointments and manage a sample queue.

MediToken demonstrates a clear, accessible interface for these tasks, with readable text, large controls, and English and Tamil language options.

## 3. Key Features

- Responsive pages for desktop and mobile screens.
- English and Tamil language options.
- Demo patient login using a one-time password (OTP).
- Patient registration with sample profile details.
- Doctor selection, appointment dates, fixed time slots, and token generation.
- Booking receipt with browser print support.
- Token tracking with sample queue status and waiting-time estimates.
- Receptionist tools for doctor status, walk-in registration, and queue updates.
- LocalStorage persistence for demo appointments, profiles, doctor status, and queue state.

## 4. Patient Dashboard Features

- Welcome message and sample patient profile.
- Doctor list with specialization, scheduled arrival, weekly availability, and arrival status.
- Appointment booking and appointment summary.
- Current token, patients ahead, estimated waiting time, and queue tracking link.
- Links to appointment booking and available time slots.

## 5. Receptionist Dashboard Features

- Sample overview of patients, appointments, completed consultations, and waiting patients.
- Doctor status controls for Available, Not Arrived, Consulting, and On Break.
- Doctor management form for sample doctor details and schedules.
- Walk-in patient registration with token generation.
- Queue controls to update the current token and mark consultations complete.
- Shared sample queue state saved in LocalStorage for the tracking page.

## 6. Technologies Used

- **HTML** – page structure and forms.
- **CSS** – layout, visual theme, and responsive styling.
- **JavaScript** – page interactions, demo workflows, and language switching.
- **LocalStorage** – sample data persistence in the browser.

## 7. Demo Login Credentials

### Patient Login

- Enter any valid 10-digit mobile number.
- Use demo OTP: `123456`.

### Receptionist Login

- Email: [receptionist@meditoken.demo](mailto:receptionist@meditoken.demo)
- Password: `demo1234`

These are demo credentials for this frontend project. They do not authenticate against a real account or service.

## 8. How to Run the Project Locally

1. Install Python 3, or use an editor extension that serves static websites (for example, Live Server in Visual Studio Code).
2. Open PowerShell or a terminal in the MediToken project folder.
3. Start Python's built-in local web server:

   ```powershell
   py -m http.server 8000 --bind 127.0.0.1
   ```

   If the `py` command is unavailable, try:

   ```powershell
   python -m http.server 8000 --bind 127.0.0.1
   ```

4. Keep the terminal open and visit [http://localhost:8000/index.html](http://localhost:8000/index.html) in your browser.
5. Stop the server with `Ctrl+C` in the terminal when you are finished.

No package installation or build step is required.

## 9. Future Enhancements

- Connect a real backend and database for shared, persistent hospital data.
- Add secure authentication and role-based access.
- Provide real-time appointment and queue updates across devices.
- Add appointment reminders and notifications.
- Improve reporting and support for additional languages.
- Conduct usability and accessibility testing with patients and hospital staff.

## 10. Project Note

MediToken is a **frontend demo project**. It uses sample data and browser LocalStorage to demonstrate the workflows. It has **no real backend or database**, and its demo login is not secure authentication. Do not use it to store real patient information or manage real appointments.
