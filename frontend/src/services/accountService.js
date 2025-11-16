import api from './authService';

export const accountService = {
  getAllAccounts: async () => {
    const response = await api.get('/accounts');
    return response.data;
  },

  getAccountsByUserId: async (userId) => {
    const response = await api.get(`/accounts/user/${userId}`);
    return response.data;
  },

  getAccountById: async (id) => {
    const response = await api.get(`/accounts/${id}`);
    return response.data;
  },

  getAccountByNumber: async (accountNumber) => {
    const response = await api.get(`/accounts/number/${accountNumber}`);
    return response.data;
  },

  createAccount: async (accountData) => {
    const response = await api.post('/accounts', accountData);
    return response.data;
  },

  updateAccount: async (id, accountData) => {
    const response = await api.put(`/accounts/${id}`, accountData);
    return response.data;
  },

  deleteAccount: async (id) => {
    const response = await api.delete(`/accounts/${id}`);
    return response.data;
  },

  deposit: async (accountNumber, amount) => {
    const response = await api.post(`/accounts/${accountNumber}/deposit`, amount);
    return response.data;
  },

  withdraw: async (accountNumber, amount) => {
    const response = await api.post(`/accounts/${accountNumber}/withdraw`, amount);
    return response.data;
  },
};