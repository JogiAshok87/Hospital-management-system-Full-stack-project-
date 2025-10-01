# Hospital Management System - Frontend

A React frontend for a hospital management system with role-based dashboards.

## Features

- **Role-based Dashboards**: Different interfaces for Admin, Doctor, Receptionist, and Lab Staff
- **Patient Management**: Register and view patient information
- **Billing System**: Create and manage bills
- **Lab Reports**: Upload and view lab reports
- **User Management**: Admin can manage users
- **Authentication**: Secure login with JWT tokens

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router
- **State Management**: React Context
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

## Installation

1. Clone the repository
2. Navigate to the frontend directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=https://hospital-management-system-backend-r54o.onrender.com/api
```

Note: The backend is deployed on Render.com. For local development, you can change this to `http://localhost:5000/api`.

## Running the Application

1. Start the backend server first
2. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## User Roles and Dashboards

### Admin Dashboard
- Manage users (create, edit, delete)
- View all patients, bills, and reports
- Full system access

### Doctor Dashboard
- View assigned patients
- Update patient records and add notes
- View lab reports for patients

### Receptionist Dashboard
- Register new patients
- View patient list
- Create and manage bills

### Lab Dashboard
- Upload lab reports for patients
- View lab reports

## Default Users

- **Admin**: admin@hospital.com / admin123
- **Doctor**: doctor@hospital.com / doctor123
- **Receptionist**: reception@hospital.com / reception123
- **Lab Staff**: lab@hospital.com / lab123

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── AdminDashboard.jsx
│   ├── DoctorDashboard.jsx
│   ├── LabDashboard.jsx
│   ├── Login.jsx
│   └── ReceptionDashboard.jsx
├── utils/
│   └── api.js
├── App.jsx
└── main.jsx
```

## Key Components

- **AuthContext**: Manages authentication state and user roles
- **ProtectedRoute**: Guards routes based on user roles
- **API Utils**: Centralized API calls with axios

## Development

- Uses Vite for fast development and building
- Tailwind CSS for styling
- ESLint for code linting
- Hot module replacement for development

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.
