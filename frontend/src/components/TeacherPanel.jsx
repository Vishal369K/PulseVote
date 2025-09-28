import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { setPoll, updateResults, updateTimeLeft, setPollClosed, setTotalStudents } from '../redux/slices/pollSlice';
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

const StudentCount = styled.div`
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 600;
  box-shadow: 0 5px 15px rgba(79, 172, 254, 0.3);
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CreatePollSection = styled.div`
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const SectionTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Input = styled.input`
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #4facfe;
  }
`;

const TextArea = styled.textarea`
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #4facfe;
  }
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const OptionInput = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
`;

const OptionField = styled.input`
  flex: 1;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #4facfe;
  }
`;

const RemoveButton = styled.button`
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: background 0.3s ease;

  &:hover {
    background: #ff5252;
  }
`;

const AddOptionButton = styled.button`
  background: #4caf50;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: #45a049;
  }
`;

const TimeLimitContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
`;

const TimeLimitLabel = styled.label`
  font-weight: 600;
  color: #333;
`;

const TimeLimitInput = styled.input`
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  width: 100px;
  text-align: center;

  &:focus {
    outline: none;
    border-color: #4facfe;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(79, 172, 254, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(79, 172, 254, 0.4);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ClosePollButton = styled.button`
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
  margin-top: 20px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 107, 107, 0.4);
  }
`;

function TeacherPanel() {
  const dispatch = useDispatch();
  const { currentPoll, totalStudents, isActive } = useSelector(state => state.poll);
  
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [timeLimit, setTimeLimit] = useState(60);

  useEffect(() => {
    // Join as teacher
    socketService.teacherJoin();

    // Set up event listeners
    socketService.onPollStarted((poll) => {
      dispatch(setPoll(poll));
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

    socketService.onStudentJoined((data) => {
      dispatch(setTotalStudents(data.totalStudents));
    });

    socketService.onStudentLeft((data) => {
      dispatch(setTotalStudents(data.totalStudents));
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [dispatch]);

  const addOption = () => {
    setOptions([...options, '']);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    const validOptions = options.filter(opt => opt.trim() !== '');
    if (validOptions.length < 2) {
      alert('Please enter at least 2 options');
      return;
    }

    const pollData = {
      question: question.trim(),
      options: validOptions,
      timeLimit: parseInt(timeLimit) || 60
    };

    socketService.createPoll(pollData);
    
    // Reset form
    setQuestion('');
    setOptions(['', '']);
    setTimeLimit(60);
  };

  const handleClosePoll = () => {
    socketService.closePoll();
  };

  return (
    <Container>
      <Header>
        <Title>Teacher Dashboard</Title>
        <StudentCount>
          👥 {totalStudents} Student{totalStudents !== 1 ? 's' : ''} Connected
        </StudentCount>
      </Header>

      <Content>
        <CreatePollSection>
          <SectionTitle>Create New Poll</SectionTitle>
          <Form onSubmit={handleSubmit}>
            <TextArea
              placeholder="Enter your question here..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={isActive}
            />
            
            <OptionsContainer>
              <label style={{ fontWeight: '600', color: '#333' }}>Options:</label>
              {options.map((option, index) => (
                <OptionInput key={index}>
                  <OptionField
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    disabled={isActive}
                  />
                  {options.length > 2 && (
                    <RemoveButton
                      type="button"
                      onClick={() => removeOption(index)}
                      disabled={isActive}
                    >
                      ×
                    </RemoveButton>
                  )}
                </OptionInput>
              ))}
              <AddOptionButton
                type="button"
                onClick={addOption}
                disabled={isActive}
              >
                + Add Option
              </AddOptionButton>
            </OptionsContainer>

            <TimeLimitContainer>
              <TimeLimitLabel>Time Limit (seconds):</TimeLimitLabel>
              <TimeLimitInput
                type="number"
                min="10"
                max="300"
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                disabled={isActive}
              />
            </TimeLimitContainer>

            <SubmitButton type="submit" disabled={isActive}>
              {isActive ? 'Poll Active' : 'Start Poll'}
            </SubmitButton>

            {isActive && (
              <ClosePollButton type="button" onClick={handleClosePoll}>
                Close Poll
              </ClosePollButton>
            )}
          </Form>
        </CreatePollSection>

        <PollResults />
      </Content>
    </Container>
  );
}

export default TeacherPanel;
