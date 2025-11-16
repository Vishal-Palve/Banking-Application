import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { 
  FiHome, 
  FiCreditCard, 
  FiRepeat, 
  FiDollarSign, 
  FiUser, 
  FiLogOut 
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const SidebarContainer = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 250px;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.md};
  z-index: 1000;
  
  @media (max-width: 768px) {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
`;

const Logo = styled.div`
  padding: 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
`;

const LogoText = styled.h1`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 24px;
  font-weight: 700;
`;

const NavList = styled.ul`
  list-style: none;
  padding: 20px 0;
`;

const NavItem = styled.li`
  margin-bottom: 8px;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  padding: 12px 24px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ theme }) => theme.colors.gray[50]};
    color: ${({ theme }) => theme.colors.primary};
  }
  
  &.active {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }
`;

const NavIcon = styled.div`
  margin-right: 12px;
  font-size: 18px;
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px 24px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ theme }) => theme.colors.error};
    color: white;
  }
`;

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/accounts', icon: FiCreditCard, label: 'Accounts' },
    { path: '/transfer', icon: FiRepeat, label: 'Transfer' },
    { path: '/transactions', icon: FiDollarSign, label: 'Transactions' },
    { path: '/profile', icon: FiUser, label: 'Profile' },
  ];

  return (
    <SidebarContainer>
      <Logo>
        <LogoText>Banking App</LogoText>
      </Logo>
      
      <nav>
        <NavList>
          {menuItems.map((item) => (
            <NavItem key={item.path}>
              <NavLink 
                to={item.path} 
                className={location.pathname === item.path ? 'active' : ''}
              >
                <NavIcon>
                  <item.icon />
                </NavIcon>
                {item.label}
              </NavLink>
            </NavItem>
          ))}
          
          <NavItem>
            <LogoutButton onClick={logout}>
              <NavIcon>
                <FiLogOut />
              </NavIcon>
              Logout
            </LogoutButton>
          </NavItem>
        </NavList>
      </nav>
    </SidebarContainer>
  );
};

export default Sidebar;