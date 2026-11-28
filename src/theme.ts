import { createTheme } from "@mui/material/styles";

// Custom MUI theme: teal as the main colour, amber as the accent,
// and rounded corners so the app has its own look
const theme = createTheme({
  palette: {
    primary: { main: "#0f766e" },
    secondary: { main: "#f59e0b" },
    background: { default: "#f1f5f9" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h4: { fontWeight: 700 },
  },
});

export default theme;