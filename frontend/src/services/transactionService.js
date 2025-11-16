import api from './authService';

export const transactionService = {
  getAllTransactions: async () => {
    const response = await api.get('/transactions');
    return response.data;
  },

  getTransactionsByAccountNumber: async (accountNumber) => {
    const response = await api.get(`/transactions/account/${accountNumber}`);
    return response.data;
  },

  getTransactionsByUserId: async (userId, pageable = {}) => {
    const response = await api.get(`/transactions/user/${userId}`, {
      params: pageable
    });
    return response.data;
  },

  getTransactionById: async (id) => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  transferFunds: async (transferData) => {
    const response = await api.post('/transactions/transfer', transferData);
    return response.data;
  },

  createTransaction: async (transactionData) => {
    const response = await api.post('/transactions', transactionData);
    return response.data;
  },
};