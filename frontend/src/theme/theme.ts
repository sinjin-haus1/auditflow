import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00d9ff',
      light: '#5ce6ff',
      dark: '#00a8cc',
    },
    secondary: {
      main: '#ff6b35',
      light: '#ff9966',
      dark: '#cc4400',
    },
    background: {
      default: '#0a0f1a',
      paper: '#111827',
    },
    success: {
      main: '#00e676',
    },
    warning: {
      main: '#ffab00',
    },
    error: {
      main: '#ff5252',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500 },
  },
});
