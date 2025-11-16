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

const Transfer = () => {
  return (
    <Container>
      <Title>Transfer Money</Title>
      <div className="card">
        <h2>Fund Transfer</h2>
        <p>Transfer money between accounts or to other users.</p>
        <p>This feature is under development.</p>
      </div>
    </Container>
  );
};

export default Transfer;