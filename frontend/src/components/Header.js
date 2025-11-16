import React from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';

const HeaderContainer = styled.header`
  background: ${({ theme }) => theme.colors.white};
  padding: 16px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const WelcomeText = styled.div`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 14px;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 16px;
`;

const Header = () => {
  const { user } = useAuth();

  return (
    <HeaderContainer>
      <WelcomeText>
        Welcome back, {user?.username || 'User'}
      </WelcomeText>
      
      <UserInfo>
        <span>{user?.email}</span>
        <Avatar>
          {user?.username?.charAt(0).toUpperCase()}
        </Avatar>
      </UserInfo>
    </HeaderContainer>
  );
};

export default Header;