# DUA Hospital Website

A professional, modern, and highly interactive multi-specialty hospital website designed for **DUA Hospital**, Sangareddy, Telangana.

---

## 🌟 Key Features

1. **🏥 Interactive Appointment Booking (CRUD)**
   - Step-by-step registration form for patient visits.
   - Saves appointments locally on the browser (`localStorage`).
   - Displays real-time validation and confirmations.

2. **📊 Tabular Booked Patients Log (Dashboard)**
   - A dedicated dashboard panel displaying all booked appointments in a structured table.
   - **Sorting:** Click on column headers (ID, Name, Specialty, Doctor, Date) to sort the data dynamically.
   - **Searching & Filtering:** Instantly search by name, phone, or doctor, and filter records by medical department.
   - **Edit & Cancel Action Controls:** Easily modify appointment timings or cancel visits.
   - **CSV Exporter:** Download the current patient list directly as a `.csv` file for external administration.

3. **🗺️ Live Interactive Map Integration**
   - Built using **Leaflet.js** and **OpenStreetMap**.
   - Pinpoints the exact coordinate location of DUA Hospital in Sangareddy (`17.595287, 78.067467`).
   - Fully draggable and zoomable map (with direct directions links).

4. **💬 Virtual Assistant Chatbot**
   - Floating AI-like chatbot widget in the bottom-right corner.
   - Instantly handles Frequently Asked Questions (hospital timings, doctor list, emergency numbers, accessibility facilities).
   - Allows users to click quick-response suggestion chips or type natural language questions.

5. **🌓 Light & Dark Theme Toggle**
   - Clean, medical Light theme and high-contrast, futuristic Dark theme.
   - Remembers the user's preference across browser refreshes via `localStorage`.

6. **♿ Accessibility Focus**
   - Dedicated information detailing wheelchair-accessible entrance, exit, parking, and washroom configurations.

---

## 📁 File Structure

- [index.html](file:///c:/Users/rohan.__/OneDrive/Desktop/DUA/index.html) - Structural markup and metadata.
- [style.css](file:///c:/Users/rohan.__/OneDrive/Desktop/DUA/style.css) - Design systems, colors, responsive grids, table formatting, and animations.
- [app.js](file:///c:/Users/rohan.__/OneDrive/Desktop/DUA/app.js) - Theme toggle, Leaflet initialization, filter lists, booking database actions, and chatbot logic.
- [package.json](file:///c:/Users/rohan.__/OneDrive/Desktop/DUA/package.json) - Local server startup commands.

---

## 🚀 How to Run the Website

### Option 1: Direct File Launch (No Server Required)
Simply navigate to the project directory and double-click the [index.html](file:///c:/Users/rohan.__/OneDrive/Desktop/DUA/index.html) file. It will load instantly in any modern web browser.

### Option 2: Local HTTP Server (Recommended)
If you have [Node.js](https://nodejs.org/) installed:
1. Open a terminal/command prompt in this folder.
2. Run the start command:
   ```bash
   npm start
   ```
3. Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)
