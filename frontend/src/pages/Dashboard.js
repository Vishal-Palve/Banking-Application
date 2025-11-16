import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiDollarSign, FiCreditCard, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { accountService } from '../services/accountService';
import { transactionService } from '../services/transactionService';

const DashboardContainer = styled.div`
  padding: 24px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 24px;
  font-size: 32px;
  font-weight: 700;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: ${({ theme }) => theme.shadows.md};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatInfo = styled.div`
  flex: 1;
`;

const StatLabel = styled.div`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 14px;
  margin-bottom: 8px;
`;

const StatValue = styled.div`
  color: ${({ theme }) => theme.colors.text};
  font-size: 24px;
  font-weight: 700;
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  background: ${({ color }) => color};
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 24px;
`;

const CardTitle = styled.h2`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 600;
`;

const RecentTransaction = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  
  &:last-child {
    border-bottom: none;
  }
`;

const TransactionInfo = styled.div`
  flex: 1;
`;

const TransactionType = styled.div`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

const TransactionDate = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const TransactionAmount = styled.div`
  font-weight: 600;
  color: ${({ type }) => type === 'credit' ? '#10b981' : '#ef4444'};
`;

const Dashboard = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;
    
    try {
      const [accountsData, transactionsData] = await Promise.all([
        accountService.getAccountsByUserId(user.id),
        transactionService.getTransactionsByUserId(user.id, { page: 0, size: 5 })
      ]);
      
      setAccounts(accountsData);
      setTransactions(transactionsData.content || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = accounts.reduce((sum, account) => sum + parseFloat(account.balance), 0);
  const totalAccounts = accounts.length;
  const recentTransactions = transactions.slice(0, 5);

  if (loading) {
    return (
      <DashboardContainer>
        <div>Loading...</div>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <Title>Dashboard</Title>
      
      <StatsGrid>
        <StatCard>
          <StatInfo>
            <StatLabel>Total Balance</StatLabel>
            <StatValue>${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</StatValue>
          </StatInfo>
          <StatIcon color="#10b981">
            <FiDollarSign />
          </StatIcon>
        </StatCard>
        
        <StatCard>
          <StatInfo>
            <StatLabel>Total Accounts</StatLabel>
            <StatValue>{totalAccounts}</StatValue>
          </StatInfo>
          <StatIcon color="#3b82f6">
            <FiCreditCard />
          </StatIcon>
        </StatCard>
        
        <StatCard>
          <StatInfo>
            <StatLabel>Monthly Income</StatLabel>
            <StatValue>$5,240.00</StatValue>
          </StatInfo>
          <StatIcon color="#10b981">
            <FiTrendingUp />
          </StatIcon>
        </StatCard>
        
        <StatCard>
          <StatInfo>
            <StatLabel>Monthly Expenses</StatLabel>
            <StatValue>$3,180.00</StatValue>
          </StatInfo>
          <StatIcon color="#ef4444">
            <FiTrendingDown />
          </StatIcon>
        </StatCard>
      </StatsGrid>
      
      <ContentGrid>
        <Card>
          <CardTitle>Recent Transactions</CardTitle>
          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction, index) => (
              <RecentTransaction key={index}>
                <TransactionInfo>
                  <TransactionType>{transaction.transactionType}</TransactionType>
                  <TransactionDate>
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </TransactionDate>
                </TransactionInfo>
                <TransactionAmount type={transaction.fromAccountNumber ? 'debit' : 'credit'}>
                  {transaction.fromAccountNumber ? '-' : '+'}
                  ${parseFloat(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TransactionAmount>
              </RecentTransaction>
            ))
          ) : (
            <div>No recent transactions</div>
          )}
        </Card>
        
        <Card>
          <CardTitle>Quick Actions</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              Transfer Money
            </button>
            <button className="btn btn-outline" style={{ width: '100%' }}>
              View Accounts
            </button>
            <button className="btn btn-secondary" style={{ width: '100%' }}>
              Pay Bills
            </button>
          </div>
        </Card>
      </ContentGrid>
    </DashboardContainer>
  );
};

export default Dashboard;