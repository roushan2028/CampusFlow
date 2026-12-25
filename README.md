# CampusFlow

A full-stack campus management platform designed to simplify campus resource management, facility bookings, and communication through real-time notifications.

## Features

- **Authentication:** User registration and login using JWT-based authentication and HTTP-only cookies.
- **Resource Management:** Browse campus facilities such as conference rooms, seminar halls, computer labs, and sports complexes.
- **Booking Management:** Request bookings, check availability, and manage booking statuses.
- **Role-Based Access:** Support for student, faculty, and admin roles.
- **Real-Time Notifications:** Socket.IO-powered notifications for booking status updates.
- **Responsive Interface:** React-based dashboard and application interface.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, HTTP-only cookies |
| Real-Time Communication | Socket.IO |
| HTTP Client | Axios |
| Version Control | Git, GitHub |

## Project Structure

```text
CampusFlow/
├── BackEnd/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── model/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── FrontEnd/
│   └── campus_flow/
│       ├── public/
│       ├── src/
│       ├── package.json
│       └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/roushan2028/CampusFlow.git
cd CampusFlow
```

### 2. Configure the backend

```bash
cd BackEnd
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the following variables:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
PORT=5001
```

Start the backend development server:

```bash
npm run dev
```

The backend runs on `http://localhost:5001` by default.

### 3. Configure the frontend

Open another terminal:

```bash
cd FrontEnd/campus_flow
npm install
npm run dev
```

The Vite development server runs at:

`http://localhost:5173`

### 4. Verify the backend

Visit:

`http://localhost:5001/api`

Expected response:

```json
{
  "Campus_flow": "Running"
}
```

## Screenshots

Screenshots of the CampusFlow interface will be added here.

## Future Improvements

- Enhanced authentication and authorization.
- Improved booking and resource management workflows.
- Better real-time notification synchronization.
- AI-powered campus assistance and intelligent features.

## Author

Developed as a full-stack development project.

**GitHub:** [roushan2028](https://github.com/roushan2028)