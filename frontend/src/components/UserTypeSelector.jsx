import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { setUserType } from '../redux/slices/userSlice';

const Container = styled.div`
  padding: 60px 40px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 50px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
`;

const UserTypeButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 20px 40px;
  border-radius: 15px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4);
  }

  &:active {
    transform: translateY(-2px);
  }
`;

const TeacherButton = styled(UserTypeButton)`
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  box-shadow: 0 10px 20px rgba(79, 172, 254, 0.3);

  &:hover {
    box-shadow: 0 15px 30px rgba(79, 172, 254, 0.4);
  }
`;

const StudentButton = styled(UserTypeButton)`
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  box-shadow: 0 10px 20px rgba(250, 112, 154, 0.3);

  &:hover {
    box-shadow: 0 15px 30px rgba(250, 112, 154, 0.4);
  }
`;

const Icon = styled.div`
  font-size: 3rem;
  margin-bottom: 15px;
`;

function UserTypeSelector() {
  const dispatch = useDispatch();

  const handleTeacherSelect = () => {
    dispatch(setUserType('teacher'));
  };

  const handleStudentSelect = () => {
    dispatch(setUserType('student'));
  };

  return (
    <Container>
      <Title>Real-time Polling App</Title>
      <Subtitle>Choose your role to get started</Subtitle>
      
      <ButtonContainer>
        <TeacherButton onClick={handleTeacherSelect}>
          <Icon>👨‍🏫</Icon>
          Teacher
          <div style={{ fontSize: '0.9rem', marginTop: '5px', opacity: 0.9 }}>
            Create polls and view results
          </div>
        </TeacherButton>
        
        <StudentButton onClick={handleStudentSelect}>
          <Icon>👩‍🎓</Icon>
          Student
          <div style={{ fontSize: '0.9rem', marginTop: '5px', opacity: 0.9 }}>
            Answer polls and see results
          </div>
        </StudentButton>
      </ButtonContainer>
    </Container>
  );
}

export default UserTypeSelector;
