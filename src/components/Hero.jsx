import { Box, Typography, Button, Container } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const Hero = () => {
  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)",
        position: "relative",
        overflow: "hidden",
        pt: { xs: 8, md: 0 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: { xs: 4, md: 6 },
            py: { xs: 6, md: 8 },
          }}
        >
          {/* Conteúdo de Texto */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              textAlign: { xs: "center", md: "left" },
              color: "#fff",
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.5rem" },
                fontWeight: 800,
                lineHeight: 1.2,
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              Cuidado e Amor para seu Melhor Amigo
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
                fontWeight: 400,
                lineHeight: 1.6,
                opacity: 0.95,
              }}
            >
              Adestramento personalizado, creche divertida e hotel aconchegante.
              Técnicas modernas para fortalecer o vínculo com seu pet!
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                mt: 2,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<CalendarMonthIcon />}
                sx={{
                  backgroundColor: "#fff",
                  color: "#ff6b6b",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  py: 1.5,
                  px: 4,
                  borderRadius: "30px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  "&:hover": {
                    backgroundColor: "#f5f5f5",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() =>
                  window.scrollTo({
                    top: document.getElementById("cta")?.offsetTop || 0,
                    behavior: "smooth",
                  })
                }
              >
                Agendar Avaliação
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<WhatsAppIcon />}
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  py: 1.5,
                  px: 4,
                  borderRadius: "30px",
                  borderWidth: 2,
                  "&:hover": {
                    borderColor: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    borderWidth: 2,
                    transform: "translateY(-2px)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() =>
                  window.open("https://wa.me/5500000000000", "_blank")
                }
              >
                WhatsApp
              </Button>
            </Box>
          </Box>

          {/* Imagem Ilustrativa */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=600&fit=crop"
              alt="Cão feliz correndo em um ambiente acolhedor da Encanta Pet"
              sx={{
                width: "100%",
                maxWidth: { xs: "350px", md: "500px" },
                height: "auto",
                borderRadius: "20px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                objectFit: "cover",
              }}
            />
          </Box>
        </Box>
      </Container>

      {/* Elemento Decorativo */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "100px",
          background: "#fff",
          clipPath: "ellipse(100% 100% at 50% 100%)",
        }}
      />
    </Box>
  );
};

export default Hero;
