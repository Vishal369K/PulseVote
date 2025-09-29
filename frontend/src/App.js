import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { setConnection, setError, clearError } from './redux/slices/pollSlice';
import { resetUser } from './redux/slices/userSlice';
import socketService from './services/socket';
import TeacherPanel from './components/TeacherPanel';
import StudentPanel from './components/StudentPanel';
import UserTypeSelector from './components/UserTypeSelector';

const AppContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  // box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 80vh;
`;

const ErrorMessage = styled.div`
  background: #ff6b6b;
  color: white;
  padding: 15px 20px;
  text-align: center;
  font-weight: 500;
  position: relative;
  
  button {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    padding: 5px;
  }
`;

function App() {
  const dispatch = useDispatch();
  const { userType, isJoined } = useSelector(state => state.user);
  const { error, isConnected } = useSelector(state => state.poll);

  useEffect(() => {
    // Initialize socket connection
    const socket = socketService.connect();
    
    socket.on('connect', () => {
      dispatch(setConnection(true));
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      dispatch(setConnection(false));
      console.log('Disconnected from server');
    });

    socket.on('error', (errorMessage) => {
      dispatch(setError(errorMessage));
    });

    // Cleanup on unmount
    return () => {
      socketService.removeAllListeners();
      socketService.disconnect();
      dispatch(resetUser());
    };
  }, [dispatch]);

  const handleCloseError = () => {
    dispatch(clearError());
  };

  return (
    <AppContainer>
      {error && (
        <ErrorMessage>
          {error}
          <button onClick={handleCloseError}>&times;</button>
        </ErrorMessage>
      )}
      
      {!isConnected && (
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2>Connecting to server...</h2>
          <p>Please wait while we establish connection.</p>
        </div>
      )}

      {isConnected && !userType && <UserTypeSelector />}
      {isConnected && userType === 'teacher' && <TeacherPanel />}
      {isConnected && userType === 'student' && !isJoined && <StudentPanel />}
      {isConnected && userType === 'student' && isJoined && <StudentPanel />}
    </AppContainer>
  );
}

export default App;