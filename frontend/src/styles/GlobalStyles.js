import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.6;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    border: none;
    cursor: pointer;
    font-family: inherit;
  }

  input, textarea {
    font-family: inherit;
    border: none;
    outline: none;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .card {
    background: ${({ theme }) => theme.colors.white};
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 24px;
    margin-bottom: 24px;
  }

  .btn {
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 14px;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .btn-primary {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }

  .btn-primary:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-1px);
  }

  .btn-secondary {
    background: ${({ theme }) => theme.colors.secondary};
    color: white;
  }

  .btn-secondary:hover {
    background: ${({ theme }) => theme.colors.secondaryDark};
  }

  .btn-outline {
    background: transparent;
    border: 2px solid ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }

  .btn-outline:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
  }

  .form-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
    font-size: 14px;
    transition: border-color 0.2s ease;
  }

  .form-input:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  .error {
    color: ${({ theme }) => theme.colors.error};
    font-size: 12px;
    margin-top: 4px;
  }

  .success {
    color: ${({ theme }) => theme.colors.success};
    font-size: 12px;
    margin-top: 4px;
  }
`;

export default GlobalStyles;