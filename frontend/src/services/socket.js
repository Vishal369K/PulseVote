import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect() {
    this.socket = io('http://localhost:5000');
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    return this.socket;
  }

  // Teacher methods
  teacherJoin() {
    if (this.socket) {
      this.socket.emit('teacher-join');
    }
  }

  createPoll(pollData) {
    if (this.socket) {
      this.socket.emit('create-poll', pollData);
    }
  }

  closePoll() {
    if (this.socket) {
      this.socket.emit('close-poll');
    }
  }

  // Student methods
  studentJoin(name) {
    if (this.socket) {
      this.socket.emit('student-join', name);
    }
  }

  submitAnswer(answer) {
    if (this.socket) {
      this.socket.emit('submit-answer', answer);
    }
  }

  // Event listeners
  onPollStarted(callback) {
    if (this.socket) {
      this.socket.on('poll-started', callback);
    }
  }

  onPollClosed(callback) {
    if (this.socket) {
      this.socket.on('poll-closed', callback);
    }
  }

  onPollResults(callback) {
    if (this.socket) {
      this.socket.on('poll-results', callback);
    }
  }

  onTimeUpdate(callback) {
    if (this.socket) {
      this.socket.on('time-update', callback);
    }
  }

  onAnswerSubmitted(callback) {
    if (this.socket) {
      this.socket.on('answer-submitted', callback);
    }
  }

  onJoinedSuccessfully(callback) {
    if (this.socket) {
      this.socket.on('joined-successfully', callback);
    }
  }

  onStudentJoined(callback) {
    if (this.socket) {
      this.socket.on('student-joined', callback);
    }
  }

  onStudentLeft(callback) {
    if (this.socket) {
      this.socket.on('student-left', callback);
    }
  }

  onError(callback) {
    if (this.socket) {
      this.socket.on('error', callback);
    }
  }

  onPollStatus(callback) {
    if (this.socket) {
      this.socket.on('poll-status', callback);
    }
  }

  onConnect(callback) {
    if (this.socket) {
      this.socket.on('connect', callback);
    }
  }

  onDisconnect(callback) {
    if (this.socket) {
      this.socket.on('disconnect', callback);
    }
  }

  // Remove all listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }
}

export default new SocketService();
