import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPoll: null,
  results: {},
  timeLeft: 0,
  isActive: false,
  isConnected: false,
  error: null,
  totalStudents: 0,
};

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    setConnection: (state, action) => {
      state.isConnected = action.payload;
    },
    setPoll: (state, action) => {
      state.currentPoll = action.payload;
      state.isActive = action.payload?.isActive || false;
      state.results = action.payload?.results || {};
      state.timeLeft = action.payload?.timeLeft || 0;
    },
    updateResults: (state, action) => {
      state.results = action.payload;
    },
    updateTimeLeft: (state, action) => {
      state.timeLeft = action.payload;
    },
    setPollClosed: (state) => {
      state.isActive = false;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setTotalStudents: (state, action) => {
      state.totalStudents = action.payload;
    },
  },
});

export const {
  setConnection,
  setPoll,
  updateResults,
  updateTimeLeft,
  setPollClosed,
  setError,
  clearError,
  setTotalStudents,
} = pollSlice.actions;

export default pollSlice.reducer;
