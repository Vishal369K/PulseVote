import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { setUserType } from '../redux/slices/userSlice';

const Container = styled.div`
  padding: 60px 40px;
  text-align: center;
`;

const Badge = styled.div`
  display: inline-block;
  background: #f3e8ff;
  color: #7c3aed;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  color: #111;
  margin-bottom: 10px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: #666;
  margin-bottom: 40px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 40px;
`;

const RoleCard = styled.div`
  border: 2px solid ${({ selected }) => (selected ? '#7c3aed' : '#e5e7eb')};
  border-radius: 12px;
  padding: 25px 30px;
  width: 400px;   /* fixed width */
  height: 130px;  /* fixed height */
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &:hover {
    border-color: #7c3aed;
  }

  h2 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 6px;
    color: #111;
  }

  p {
    font-size: 0.9rem;
    color: #555;
    line-height: 1.3;
  }
`;


const ContinueButton = styled.button`
  background: linear-gradient(90deg, #7c3aed, #3b82f6);
  color: white;
  border: none;
  padding: 12px 36px;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:disabled {
    background: #d1d5db;
    cursor: not-allowed;
  }
`;

function UserTypeSelector() {
  const dispatch = useDispatch();
  const [role, setRole] = useState('');

  const handleSelect = (type) => {
    setRole(type);
  };

  const handleContinue = () => {
    if (role) {
      dispatch(setUserType(role));
    }
  };

  return (
    <Container>
      <Badge>✦ Intervue Poll</Badge>
      <Title>
        Welcome to the <span style={{ fontWeight: '800' }}>Live Polling System</span>
      </Title>
      <Subtitle>
        Please select the role that best describes you to begin using the live polling system
      </Subtitle>

      <ButtonContainer>
        <RoleCard
          selected={role === 'student'}
          onClick={() => handleSelect('student')}
        >
          <h2>I’m a Student</h2>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
        </RoleCard>

        <RoleCard
          selected={role === 'teacher'}
          onClick={() => handleSelect('teacher')}
        >
          <h2>I’m a Teacher</h2>
          <p>Submit answers and view live poll results in real-time.</p>
        </RoleCard>
      </ButtonContainer>

      <ContinueButton onClick={handleContinue} disabled={!role}>
        Continue
      </ContinueButton>
    </Container>
  );
}

export default UserTypeSelector;