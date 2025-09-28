import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userType: null, // 'teacher' or 'student'
  name: '',
  hasAnswered: false,
  answer: null,
  isJoined: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserType: (state, action) => {
      state.userType = action.payload;
    },
    setName: (state, action) => {
      state.name = action.payload;
    },
    setJoined: (state, action) => {
      state.isJoined = action.payload;
    },
    setAnswered: (state, action) => {
      state.hasAnswered = action.payload;
    },
    setAnswer: (state, action) => {
      state.answer = action.payload;
    },
    resetUser: (state) => {
      state.userType = null;
      state.name = '';
      state.hasAnswered = false;
      state.answer = null;
      state.isJoined = false;
    },
  },
});

export const {
  setUserType,
  setName,
  setJoined,
  setAnswered,
  setAnswer,
  resetUser,
} = userSlice.actions;

export default userSlice.reducer;
