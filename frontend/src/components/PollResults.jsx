import React from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';

const ResultsContainer = styled.div`
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const ResultsTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
  text-align: center;
`;

const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ResultItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const OptionText = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const ProgressContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const ProgressBar = styled.div`
  flex: 1;
  height: 20px;
  background: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 10px;
  transition: width 0.5s ease;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

const VoteCount = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #666;
  min-width: 60px;
  text-align: right;
`;

const Percentage = styled.div`
  font-size: 0.9rem;
  color: #4facfe;
  font-weight: 600;
  min-width: 50px;
  text-align: right;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 1.1rem;
`;

const TotalVotes = styled.div`
  text-align: center;
  margin-top: 20px;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
  font-weight: 600;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
`;

function PollResults() {
  const { currentPoll, results, isActive } = useSelector(state => state.poll);

  if (!currentPoll) {
    return null;
  }

  // Calculate total votes
  const totalVotes = Object.values(results).reduce((sum, count) => sum + count, 0);

  // Sort options by vote count (descending)
  const sortedOptions = currentPoll.options
    .map(option => ({
      option,
      votes: results[option] || 0,
      percentage: totalVotes > 0 ? Math.round((results[option] || 0) / totalVotes * 100) : 0
    }))
    .sort((a, b) => b.votes - a.votes);

  return (
    <ResultsContainer>
      <ResultsTitle>
        {isActive ? 'Live Results' : 'Final Results'}
      </ResultsTitle>
      
      {totalVotes === 0 ? (
        <NoResults>
          No votes yet. {isActive ? 'Waiting for responses...' : 'No one voted on this poll.'}
        </NoResults>
      ) : (
        <>
          <ResultsList>
            {sortedOptions.map(({ option, votes, percentage }) => (
              <ResultItem key={option}>
                <OptionText>{option}</OptionText>
                <ProgressContainer>
                  <ProgressBar>
                    <ProgressFill style={{ width: `${percentage}%` }} />
                  </ProgressBar>
                  <VoteCount>{votes} vote{votes !== 1 ? 's' : ''}</VoteCount>
                  <Percentage>{percentage}%</Percentage>
                </ProgressContainer>
              </ResultItem>
            ))}
          </ResultsList>
          
          <TotalVotes>
            Total Votes: {totalVotes}
          </TotalVotes>
        </>
      )}
    </ResultsContainer>
  );
}

export default PollResults;
