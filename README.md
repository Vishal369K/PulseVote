# Real-time Polling Application

A real-time polling application built with React frontend and Node.js backend using Socket.io for live updates.

## Features

### 👨‍🏫 Teacher Features
- Create polls with custom questions and options
- Set custom time limits (default 60 seconds)
- View live poll results in real-time
- See connected student count
- Close polls manually or automatically when all students answer

### 👩‍🎓 Student Features
- Join with a unique name
- Answer polls in real-time
- View live results after submission
- 60-second time limit with auto-close
- See final results when poll closes

### 🔄 Real-time Updates
- Live poll results via Socket.io
- Real-time student count updates
- Automatic poll closure when time expires
- Instant updates when all students answer

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, Styled Components
- **Backend**: Node.js, Express.js, Socket.io
- **State Management**: Redux with RTK
- **Real-time Communication**: Socket.io
- **Styling**: Styled Components with modern UI design

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start both frontend and backend:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

### Manual Setup

If you prefer to set up manually:

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   ```

4. **Start backend:**
   ```bash
   cd backend
   npm run dev
   ```

5. **Start frontend (in a new terminal):**
   ```bash
   cd frontend
   npm start
   ```

## Usage

1. **Open the application** in your browser at `http://localhost:3000`

2. **Choose your role:**
   - **Teacher**: Create polls and view results
   - **Student**: Answer polls and see live results

3. **For Teachers:**
   - Enter a question and multiple options
   - Set a custom time limit (10-300 seconds)
   - Click "Start Poll" to begin
   - View live results as students answer
   - Close poll manually or wait for auto-close

4. **For Students:**
   - Enter your name to join
   - Wait for a poll to appear
   - Select your answer and submit
   - View live results after submission

## Project Structure

```
├── backend/
│   ├── server.js              # Express server with Socket.io
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TeacherPanel.jsx
│   │   │   ├── StudentPanel.jsx
│   │   │   ├── PollResults.jsx
│   │   │   └── UserTypeSelector.jsx
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── pollSlice.js
│   │   │       └── userSlice.js
│   │   ├── services/
│   │   │   └── socket.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/status` - Get current poll status and student count

## Socket Events

### Client to Server
- `teacher-join` - Teacher joins the session
- `student-join` - Student joins with name
- `create-poll` - Teacher creates a new poll
- `submit-answer` - Student submits answer
- `close-poll` - Teacher closes poll manually

### Server to Client
- `poll-started` - New poll is created
- `poll-closed` - Poll is closed
- `poll-results` - Updated poll results
- `time-update` - Time remaining update
- `student-joined` - New student joined
- `student-left` - Student disconnected
- `error` - Error message

## Features Implemented

✅ **Must-Have Features:**
- Teacher can create polls and view results
- Students can answer polls and see results
- Real-time updates via Socket.io
- Modern, responsive UI design
- 60-second timer with auto-close

✅ **Good-to-Have Features:**
- Custom time limit configuration
- Clean, responsive UI
- Real-time student count
- Live poll results with progress bars

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start  # React development server
```

## Production Build

1. **Build frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start production server:**
   ```bash
   cd backend
   npm start
   ```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License
