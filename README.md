# Compliance Marker Management System (CMMS)

## Overview
CMMS is a web application to manage and track compliance markers for documents.  
A Compliance Marker shows whether a specific legal, security, or operational requirement is satisfied.

---

## Features
- **Marker Management**: Add, view, and update compliance markers.  
- **Document Management**: Create documents and assign markers.  
- **Status Tracking**: Markers can be Pending, Approved, or Rejected.  
- **Dashboard**: Displays total markers and status breakdown dynamically.  
- **Search & Filter**: Search markers or documents easily.

---

## Technology Stack
- **Frontend**: React, Tailwind CSS, Flowbite React  
- **Backend**: Node.js, Express.js  
- **Database**: MongoDB  
- **APIs**: RESTful APIs for markers and documents  

---

## Setup & Installation

### Backend
1. **Initialize project**:
    ```bash
    npm init -y
    ```
    Creates `package.json` with project metadata.
2. **Install dependencies**:
    ```bash
    npm install express cors dotenv mongoose
    ```
    - `express` → server framework  
    - `cors` → allows frontend to call backend  
    - `dotenv` → hide sensitive info like MongoDB connection  
    - `mongoose` → connect and interact with MongoDB
3. **Configuration files**:
    - `.env` → store MongoDB URI and PORT  
    - `.gitignore` → exclude `node_modules` & `.env`
4. **Database connection**:
    ```javascript
    mongoose.connect()
    ```
    Connects backend to MongoDB.
5. **Folder structure**:
    - `models/` → define database schema  
    - `controllers/` → handle logic for requests  
    - `routes/` → define API endpoints  
    - `index.js` → main server file, import routes, cors, connect DB, define port, start server
6. **Routes**: Connect the API endpoint to the controller function.
7. **Test in Postman**: Ensure no errors and correct data is returned.

**To run backend:**
```bash
nodemon index.js


### Frontend
1. **Create the React project:**  
```bash
npm create vite@latest projectname -- --template react
2. **Install dependencies:**   
    npm install
    npm install tailwindcss flowbite-react
3. **Call backend APIs using service functions in allAPIs.js**   
4. **Display data**

**To run frontend:**
```bash
npm run dev

