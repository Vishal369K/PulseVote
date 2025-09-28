import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { setPoll, updateResults, updateTimeLeft, setPollClosed, setError, clearError } from '../redux/slices/pollSlice';
import { setName, setJoined, setAnswered, setAnswer } from '../redux/slices/userSlice';
import socketService from '../services/socket';
import PollResults from './PollResults';

const Container = styled.div`
  padding: 30px;
  min-height: 80vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f0f0;
`;

const Title = styled.h1`
  color: #333;
  font-size: 2rem;
  font-weight: 700;
`;

const StudentInfo = styled.div`
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 600;
  box-shadow: 0 5px 15px rgba(250, 112, 154, 0.3);
`;

const JoinSection = styled.div`
  background: #f8f9fa;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
`;

const JoinTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 1.8rem;
`;

const JoinForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const NameInput = styled.input`
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1.1rem;
  text-align: center;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #fa709a;
  }
`;

const JoinButton = styled.button`
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(250, 112, 154, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(250, 112, 154, 0.4);
  }
`;

const PollSection = styled.div`
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  margin-bottom: 30px;
`;

const PollQuestion = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
  line-height: 1.4;
`;

const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
`;

const OptionButton = styled.button`
  background: white;
  border: 2px solid #e0e0e0;
  padding: 15px 20px;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;

  &:hover {
    border-color: #fa709a;
    background: #fff5f8;
  }

  &.selected {
    border-color: #fa709a;
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
    color: white;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const SubmitAnswerButton = styled.button`
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(250, 112, 154, 0.3);
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(250, 112, 154, 0.4);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Timer = styled.div`
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
  color: white;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 20px;
  box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
`;

const WaitingMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 1.2rem;
`;

function StudentPanel() {
  const dispatch = useDispatch();
  const { userType, name, isJoined, hasAnswered, answer } = useSelector(state => state.user);
  const { currentPoll, timeLeft, isActive, error } = useSelector(state => state.poll);
  
  const [studentName, setStudentName] = useState('');
  const [selectedOption, setSelectedOption] = useState('');

  useEffect(() => {
    // Set up event listeners
    socketService.onJoinedSuccessfully((data) => {
      dispatch(setName(data.name));
      dispatch(setJoined(true));
    });

    socketService.onPollStarted((poll) => {
      dispatch(setPoll(poll));
      dispatch(setAnswered(false));
      dispatch(setAnswer(null));
      setSelectedOption('');
    });

    socketService.onPollClosed((poll) => {
      dispatch(setPollClosed());
    });

    socketService.onPollResults((poll) => {
      dispatch(updateResults(poll.results));
    });

    socketService.onTimeUpdate((timeLeft) => {
      dispatch(updateTimeLeft(timeLeft));
    });

    socketService.onAnswerSubmitted((data) => {
      dispatch(setAnswered(true));
      dispatch(setAnswer(data.answer));
    });

    socketService.onError((errorMessage) => {
      dispatch(setError(errorMessage));
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [dispatch]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!studentName.trim()) {
      dispatch(setError('Please enter your name'));
      return;
    }
    socketService.studentJoin(studentName.trim());
  };

  const handleOptionSelect = (option) => {
    if (!hasAnswered && isActive) {
      setSelectedOption(option);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedOption && !hasAnswered && isActive) {
      socketService.submitAnswer(selectedOption);
    }
  };

  if (!isJoined) {
    return (
      <Container>
        <JoinSection>
          <JoinTitle>Join as Student</JoinTitle>
          <JoinForm onSubmit={handleJoin}>
            <NameInput
              type="text"
              placeholder="Enter your name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              maxLength={20}
            />
            <JoinButton type="submit">Join Session</JoinButton>
          </JoinForm>
        </JoinSection>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Student Dashboard</Title>
        <StudentInfo>👩‍🎓 {name}</StudentInfo>
      </Header>

      {isActive && currentPoll && (
        <PollSection>
          <PollQuestion>{currentPoll.question}</PollQuestion>
          
          {timeLeft > 0 && (
            <Timer>⏰ {timeLeft} seconds remaining</Timer>
          )}

          {!hasAnswered ? (
            <>
              <OptionsList>
                {currentPoll.options.map((option, index) => (
                  <OptionButton
                    key={index}
                    onClick={() => handleOptionSelect(option)}
                    className={selectedOption === option ? 'selected' : ''}
                    disabled={timeLeft <= 0}
                  >
                    {option}
                  </OptionButton>
                ))}
              </OptionsList>

              <SubmitAnswerButton
                onClick={handleSubmitAnswer}
                disabled={!selectedOption || timeLeft <= 0}
              >
                {timeLeft <= 0 ? 'Time\'s Up!' : 'Submit Answer'}
              </SubmitAnswerButton>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <h3 style={{ color: '#4caf50', marginBottom: '10px' }}>
                ✅ Answer Submitted!
              </h3>
              <p style={{ color: '#666' }}>
                You answered: <strong>{answer}</strong>
              </p>
            </div>
          )}
        </PollSection>
      )}

      {!isActive && !currentPoll && (
        <WaitingMessage>
          <h3>Waiting for a poll...</h3>
          <p>The teacher will start a poll soon.</p>
        </WaitingMessage>
      )}

      {currentPoll && <PollResults />}
    </Container>
  );
}

export default StudentPanel;
