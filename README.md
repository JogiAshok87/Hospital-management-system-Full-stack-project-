# Hospital Management System

A full-stack web application for managing hospital operations with role-based access control.

## Overview

This system allows hospitals to manage patients, staff, billing, and lab reports through a web interface. Different user roles have access to specific features based on their responsibilities.

## Architecture

- **Frontend**: React application with role-based dashboards
- **Backend**: Node.js/Express API with MongoDB database
- **Authentication**: JWT-based with role-based access control

## Features

### User Management
- Admin can create and manage users (doctors, receptionists, lab staff)
- Role-based access control

### Patient Management
- Register new patients
- View and update patient records
- Add medical notes and history

### Billing System
- Generate bills for services
- Track payment status
- PDF bill generation

### Lab Reports
- Upload lab reports with test results
- Associate reports with patients
- View report history

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Multer (file uploads)
- PDFKit (PDF generation)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (for local development)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd hospital-management-system
   ```

2. Install backend dependencies:
   ```bash
   cd Backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../Frontend
   npm install
   ```

### Environment Setup

1. Create `.env` file in Backend directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/hospital-management
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

2. Create `.env` file in Frontend directory:
   ```env
   VITE_API_URL=https://hospital-management-system-backend-r54o.onrender.com/api
   ```

### Running the Application

#### Option 1: Using Deployed Backend (Recommended)
The backend is deployed on Render.com. Simply run the frontend:

1. Start the frontend (from Frontend directory):
   ```bash
   npm run dev
   ```

2. Open `http://localhost:5173` in your browser

#### Option 2: Local Development
For full local development:

1. Start MongoDB

2. Seed the database (from Backend directory):
   ```bash
   npm run seed
   ```

3. Start the backend server (from Backend directory):
   ```bash
   npm run dev
   ```

4. Update Frontend `.env` to use localhost:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. Start the frontend (from Frontend directory):
   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173` in your browser

## Default Users

After seeding, you can login with:

- **Admin**: admin@hospital.com / admin123
- **Doctor**: doctor@hospital.com / doctor123
- **Receptionist**: reception@hospital.com / reception123
- **Lab Staff**: lab@hospital.com / lab123

## Project Structure

```
hospital-management-system/
├── Backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── README.md
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── README.md
└── README.md
```

## API Documentation

The backend provides RESTful APIs for all operations. See Backend/README.md for detailed API endpoints.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
