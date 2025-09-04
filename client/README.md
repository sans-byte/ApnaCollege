# MERN Stack DSA Sheet Application

A comprehensive Data Structures and Algorithms tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Progress Tracking**: Mark problems as completed and track your progress
- **Organized Topics**: Problems organized by categories (Arrays, Linked Lists, Trees, etc.)
- **Resource Links**: Direct links to YouTube explanations, practice problems, and articles
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Real-time Updates**: Instant progress updates with smooth animations

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for development and building

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Installation

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory with:
   ```
   MONGODB_URI=mongodb://localhost:27017/dsa-sheet
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Seed the database:**
   ```bash
   npm run seed
   ```

5. **Start the backend server:**
   ```bash
   npm run server
   ```

6. **Start the frontend development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173` with the backend API running on `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### DSA Sheet
- `GET /api/sheet` - Get all topics and user progress (protected)

### Progress
- `POST /api/progress/toggle` - Toggle problem completion status (protected)

## Project Structure

```
├── server/
│   ├── models/
│   │   ├── User.js          # User schema with authentication
│   │   └── Topic.js         # Topic and Problem schemas
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── sheet.js         # DSA sheet data routes
│   │   └── progress.js      # Progress tracking routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── seedData.js          # Database seeding script
│   └── server.js            # Main server file
├── src/
│   ├── components/
│   │   ├── DSASheetPage.tsx # Main sheet page component
│   │   ├── Header.tsx       # Application header
│   │   ├── LoginPage.tsx    # Authentication page
│   │   ├── ProblemRow.tsx   # Individual problem row
│   │   └── TopicAccordion.tsx # Collapsible topic section
│   ├── context/
│   │   └── AuthContext.tsx  # Authentication context
│   ├── services/
│   │   └── api.ts           # API service layer
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   └── App.tsx              # Main application component
└── README.md
```

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Topics**: Explore different DSA topics in the accordion interface
3. **Track Progress**: Click checkboxes to mark problems as completed
4. **Access Resources**: Use the provided links for YouTube videos, practice problems, and articles
5. **Monitor Progress**: View your completion percentage for each topic and overall

## Development

- **Frontend Development**: `npm run dev`
- **Backend Development**: `npm run server`
- **Database Seeding**: `npm run seed`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.