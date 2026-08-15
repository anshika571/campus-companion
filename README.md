# Campus Companion

Campus Companion is a comprehensive web application designed to help students and administrators manage university life. It provides features like viewing timetables, tracking attendance, checking university notices, managing personal reminders, and sharing study materials.

## Features

- **Role-Based Access Control**: Separate dashboards and permissions for `student` and `admin` roles.
- **Timetable Management**: View weekly class schedules based on department and year.
- **Attendance Tracking**: Students can view their attendance percentage across different subjects.
- **Notices & Announcements**: Admins can post important updates, and students can stay informed.
- **Personal Reminders**: A built-in to-do list for students to track assignments and tasks.
- **Study Materials**: A central repository for uploading and downloading educational resources (PDFs, PPTs, etc.).

## Tech Stack

The application is split into a frontend and a backend, both written in TypeScript.

### Frontend
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: React Router DOM
- **API Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens) & bcrypt for password hashing
- **File Uploads**: Multer (stores files locally in the `/uploads` directory)

---

## How to Start the Project

To run this project locally, you need to start both the backend server and the frontend development server.

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (running locally on port `27017` or a MongoDB Atlas URI)

### 1. Starting the Backend Server

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables. Ensure the `.env` file exists in the `backend` folder with the following variables:
   ```env
   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/campus-companion
   JWT_SECRET=super_secret_jwt_key_replace_me_in_production
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:5001`. You should see `MongoDB Connected` in the console.*

### 2. Starting the Frontend Application

1. Open a new terminal and navigate to the root directory of the project:
   ```bash
   # Make sure you are in the project root, not inside the backend folder
   ```
2. Install frontend dependencies (if you haven't already):
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The application will be accessible at the local URL provided by Vite in the terminal.*

## Usage & Testing

Once both servers are running:
1. Open your browser and navigate to the frontend URL.
2. Click on **Register** to create a new user account. You can choose to register as a `student` or `admin`.
3. Log in with your new credentials.
4. Explore the dashboard!

> **Note on File Uploads**: Study materials uploaded via the admin dashboard will be saved in the `backend/uploads` directory. The backend automatically serves this folder as static files.
# campus-companion
# campus-companion
# campus-companion
# campus-companion
