import { createGlobalStyle } from 'styled-components';

export const theme = {
  colors: {
    primary: '#3B5BDB',
    primaryHover: '#2f4abf',
    danger: '#e05c5c',
    dangerHover: '#c94e4e',
    income: '#74c69d',
    incomeBg: '#d3f9d8',
    expenseBg: '#ffd5d5',
    incomeText: '#2f9e44',
    expenseText: '#c92a2a',
    white: '#ffffff',
    bgPage: '#f5f5f5',
    bgGray: '#f0f0f0',
    textDark: '#111111',
    textMid: '#444444',
    textLight: '#888888',
    border: '#dddddd',
    cardGray: '#e8e8e8',
    cardGreen: '#d4edda',
    cardBlue: '#b8e4f0',
  },
};

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: Arial, sans-serif;
    background: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.textDark};
    min-height: 100vh;
    font-size: 14px;
  }

  #root {
    min-height: 100vh;
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
    font-size: 14px;
  }

  input {
    font-family: inherit;
    outline: none;
    font-size: 14px;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
`;
