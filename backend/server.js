const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory store for polls and students
const polls = new Map();
const students = new Map();
const activePoll = null;

// Store to track poll state
let currentPoll = null;
let pollTimer = null;

// Routes
app.get('/api/status', (req, res) => {
  res.json({
    activePoll: currentPoll ? {
      id: currentPoll.id,
      question: currentPoll.question,
      options: currentPoll.options,
      timeLeft: currentPoll.timeLeft,
      isActive: currentPoll.isActive
    } : null,
    totalStudents: students.size,
    totalPolls: polls.size
  });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Teacher joins
  socket.on('teacher-join', () => {
    socket.join('teachers');
    socket.emit('poll-status', currentPoll);
    console.log('Teacher joined');
  });

  // Student joins
  socket.on('student-join', (studentName) => {
    if (!studentName || studentName.trim() === '') {
      socket.emit('error', 'Student name is required');
      return;
    }

    // Check if name is already taken
    const existingStudent = Array.from(students.values()).find(s => s.name === studentName);
    if (existingStudent && existingStudent.socketId !== socket.id) {
      socket.emit('error', 'Student name already taken');
      return;
    }

    students.set(socket.id, {
      id: socket.id,
      name: studentName,
      socketId: socket.id,
      hasAnswered: false,
      answer: null
    });

    socket.join('students');
    socket.emit('joined-successfully', { name: studentName });
    
    // Notify teacher about new student
    io.to('teachers').emit('student-joined', {
      id: socket.id,
      name: studentName,
      totalStudents: students.size
    });

    // Send current poll status to new student
    if (currentPoll && currentPoll.isActive) {
      socket.emit('poll-started', currentPoll);
    }

    console.log(`Student joined: ${studentName}`);
  });

  // Teacher creates poll
  socket.on('create-poll', (pollData) => {
    if (!socket.rooms.has('teachers')) {
      socket.emit('error', 'Only teachers can create polls');
      return;
    }

    // Check if we can create a new poll
    if (currentPoll && currentPoll.isActive) {
      const allStudentsAnswered = Array.from(students.values()).every(s => s.hasAnswered);
      if (!allStudentsAnswered) {
        socket.emit('error', 'Cannot create new poll until all students have answered the current one');
        return;
      }
    }

    // Reset all students' answer status
    students.forEach(student => {
      student.hasAnswered = false;
      student.answer = null;
    });

    // Create new poll
    const pollId = uuidv4();
    const timeLimit = pollData.timeLimit || 60; // Default 60 seconds

    currentPoll = {
      id: pollId,
      question: pollData.question,
      options: pollData.options,
      timeLeft: timeLimit,
      isActive: true,
      results: {},
      createdAt: new Date()
    };

    // Initialize results
    pollData.options.forEach(option => {
      currentPoll.results[option] = 0;
    });

    // Store poll
    polls.set(pollId, currentPoll);

    // Start timer
    pollTimer = setInterval(() => {
      if (currentPoll && currentPoll.isActive) {
        currentPoll.timeLeft--;
        
        // Broadcast time update
        io.emit('time-update', currentPoll.timeLeft);
        
        if (currentPoll.timeLeft <= 0) {
          // Time's up - close poll
          currentPoll.isActive = false;
          clearInterval(pollTimer);
          pollTimer = null;
          
          // Broadcast poll closed
          io.emit('poll-closed', currentPoll);
          console.log('Poll closed due to timeout');
        }
      }
    }, 1000);

    // Broadcast new poll to all clients
    io.emit('poll-started', currentPoll);
    console.log('New poll created:', pollData.question);
  });

  // Student submits answer
  socket.on('submit-answer', (answer) => {
    const student = students.get(socket.id);
    if (!student) {
      socket.emit('error', 'Student not found');
      return;
    }

    if (!currentPoll || !currentPoll.isActive) {
      socket.emit('error', 'No active poll');
      return;
    }

    if (student.hasAnswered) {
      socket.emit('error', 'You have already answered this poll');
      return;
    }

    // Validate answer
    if (!currentPoll.options.includes(answer)) {
      socket.emit('error', 'Invalid answer option');
      return;
    }

    // Update student's answer
    student.hasAnswered = true;
    student.answer = answer;

    // Update poll results
    if (currentPoll.results[answer] !== undefined) {
      currentPoll.results[answer]++;
    }

    // Check if all students have answered
    const allStudentsAnswered = Array.from(students.values()).every(s => s.hasAnswered);
    
    if (allStudentsAnswered) {
      // All students answered - close poll
      currentPoll.isActive = false;
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
      io.emit('poll-closed', currentPoll);
      console.log('Poll closed - all students answered');
    }

    // Broadcast updated results
    io.emit('poll-results', currentPoll);
    socket.emit('answer-submitted', { answer, results: currentPoll.results });
    
    console.log(`Student ${student.name} answered: ${answer}`);
  });

  // Teacher closes poll manually
  socket.on('close-poll', () => {
    if (!socket.rooms.has('teachers')) {
      socket.emit('error', 'Only teachers can close polls');
      return;
    }

    if (currentPoll && currentPoll.isActive) {
      currentPoll.isActive = false;
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
      io.emit('poll-closed', currentPoll);
      console.log('Poll closed manually by teacher');
    }
  });

  // Student disconnects
  socket.on('disconnect', () => {
    const student = students.get(socket.id);
    if (student) {
      students.delete(socket.id);
      io.to('teachers').emit('student-left', {
        id: socket.id,
        name: student.name,
        totalStudents: students.size
      });
      console.log(`Student disconnected: ${student.name}`);
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
