import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 24px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 24px;
  font-size: 32px;
  font-weight: 700;
`;

const Transactions = () => {
  return (
    <Container>
      <Title>Transactions</Title>
      <div className="card">
        <h2>Transaction History</h2>
        <p>View your transaction history and statements.</p>
        <p>This feature is under development.</p>
      </div>
    </Container>
  );
};

export default Transactions;