import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import { AuthProvider }
from "./context/AuthContext";

import "./index.css";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
 palette: {
  primary: {
   main: "#0f4c81"
  },
  secondary: {
   main: "#d97706"
  },
  background: {
   default: "#f5f7fb",
   paper: "#ffffff"
  }
 },
 shape: {
  borderRadius: 16
 },
 typography: {
  fontFamily: '"Inter", "Manrope", system-ui, sans-serif',
  h4: { fontWeight: 800 },
  h5: { fontWeight: 800 },
  h6: { fontWeight: 700 }
 }
});

ReactDOM.createRoot(
 document.getElementById("root")
).render(

<AuthProvider>

<ThemeProvider theme={theme}>

<CssBaseline />

<App />

</ThemeProvider>

</AuthProvider>

);