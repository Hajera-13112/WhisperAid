# WhisperAid Project

## Overview
WhisperAid is a privacy-first web and mobile application that allows individuals to request help silently and discreetly, without speaking or drawing attention to themselves.

## Project Structure

```
WhisperAid/
├── frontend/                 # React web application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/           # Screen components
│   │   │   ├── FeelingScreen.js
│   │   │   ├── HelpTypeScreen.js
│   │   │   ├── ConfirmationScreen.js
│   │   │   └── CheckInScreen.js
│   │   ├── App.js           # Main app component
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles
│   └── package.json
│
└── backend/                  # Node.js/Express server
    ├── models/              # MongoDB schemas
    │   ├── Request.js       # Help request model
    │   ├── Helper.js        # Helper/staff model
    │   └── Session.js       # Anonymous session model
    ├── routes/              # API routes
    │   ├── requests.js      # Help request endpoints
    │   ├── helpers.js       # Helper management endpoints
    │   └── sessions.js      # Session management endpoints
    ├── server.js            # Main server file
    ├── package.json
    └── .env.example         # Environment variables template
```

## Features Implemented

### Frontend
- **Feeling Screen**: Gentle entry point asking how the user is feeling
- **Help Type Selection**: Options for different types of assistance
- **Confirmation Screen**: Reassurance and status updates
- **Check-In Screen**: Emotional well-being follow-up
- **Responsive Design**: Mobile-first approach with smooth animations

### Backend
- **Help Request Management**: Create, track, and update help requests
- **Helper Network**: Register and manage verified helpers
- **Session Management**: Anonymous session handling with auto-expiration
- **Socket.io Integration**: Real-time notifications support
- **RESTful API**: Clean endpoints for all operations

## Getting Started

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
The app will run on `http://localhost:3000`

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and other config
npm install -g nodemon
npm run dev
```
The server will run on `http://localhost:5000`

### Prerequisites
- Node.js (v14+)
- MongoDB installed and running locally OR MongoDB Atlas URI
- npm or yarn

## API Endpoints

### Requests
- `POST /api/requests` - Create a help request
- `GET /api/requests/:id` - Get request details
- `PUT /api/requests/:id/status` - Update request status

### Helpers
- `POST /api/helpers/register` - Register a new helper
- `GET /api/helpers/available/:location` - Get available helpers
- `PUT /api/helpers/:id/status` - Update helper status

### Sessions
- `POST /api/sessions/create` - Create anonymous session
- `POST /api/sessions/:sessionId/checkin` - Submit emotional check-in
- `DELETE /api/sessions/:sessionId` - Clear session data

## Technology Stack
- **Frontend**: React 18, Axios, Socket.io Client
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Real-time**: Socket.io
- **Authentication**: JWT (ready to implement)

## Privacy & Security
- Anonymous session IDs (no personal data required)
- Auto-expiring sessions (24 hours default)
- Automatic data deletion after session ends
- No tracking or profiling
- End-to-end privacy focus

## Next Steps
1. Connect frontend to running backend
2. Implement JWT authentication for helpers
3. Add geolocation for helper routing
4. Implement real-time notifications with Socket.io
5. Create helper dashboard
6. Add unit and integration tests
7. Deploy to production

## Contributing
This project is focused on user safety and dignity. All contributions should maintain these core values.

## License
MIT
