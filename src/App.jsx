import { Box, CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Differentials from "./components/Differentials";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

// Tema customizado com as cores da Encanta Pet
const theme = createTheme({
  palette: {
    primary: {
      main: "#ff6b6b",
    },
    secondary: {
      main: "#8B4513",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        <Box component="main">
          <Hero />
          <About />
          <Services />
          <Differentials />
          <Team />
          <Testimonials />
          <CTA />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
