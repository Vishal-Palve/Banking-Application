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

const Profile = () => {
  return (
    <Container>
      <Title>Profile</Title>
      <div className="card">
        <h2>User Profile</h2>
        <p>Manage your personal information and account settings.</p>
        <p>This feature is under development.</p>
      </div>
    </Container>
  );
};

export default Profile;