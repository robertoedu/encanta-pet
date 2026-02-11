import { Box, Typography, Container, Button } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const CTA = () => {
  return (
    <Box
      component="section"
      id="cta"
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 4,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "3rem" },
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.3,
              maxWidth: "800px",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            Seu Pet Merece o Melhor Cuidado. Agende uma Visita!
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              color: "#fff",
              opacity: 0.95,
              maxWidth: "600px",
              lineHeight: 1.7,
            }}
          >
            Venha conhecer nossa estrutura, conversar com nossa equipe e ver de
            perto como cuidamos dos nossos amiguinhos de quatro patas
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              mt: 2,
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
                fontSize: { xs: "1rem", md: "1.2rem" },
                py: 2,
                px: 5,
                borderRadius: "30px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                },
                transition: "all 0.3s ease",
              }}
              onClick={() =>
                window.open(
                  "https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma avaliação para meu pet.",
                  "_blank",
                )
              }
            >
              Agendar Avaliação Gratuita
            </Button>

            <Button
              variant="outlined"
              size="large"
              startIcon={<WhatsAppIcon />}
              sx={{
                color: "#fff",
                borderColor: "#fff",
                fontWeight: 600,
                fontSize: { xs: "1rem", md: "1.2rem" },
                py: 2,
                px: 5,
                borderRadius: "30px",
                borderWidth: 2,
                "&:hover": {
                  borderColor: "#fff",
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  borderWidth: 2,
                  transform: "translateY(-3px)",
                },
                transition: "all 0.3s ease",
              }}
              onClick={() =>
                window.open("https://wa.me/5500000000000", "_blank")
              }
            >
              Fale Conosco
            </Button>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 4, sm: 6 },
              mt: 4,
              color: "#fff",
              alignItems: { xs: "center", sm: "flex-start" },
            }}
          >
            <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <Typography
                sx={{
                  fontSize: { xs: "3.5rem", sm: "2.5rem", md: "2rem" },
                  fontWeight: 800,
                }}
              >
                100%
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                  opacity: 0.9,
                }}
              >
                Clientes Satisfeitos
              </Typography>
            </Box>

            <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <Typography
                sx={{
                  fontSize: { xs: "3.5rem", sm: "2.5rem", md: "2rem" },
                  fontWeight: 800,
                }}
              >
                2022
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                  opacity: 0.9,
                }}
              >
                Fundada com Amor
              </Typography>
            </Box>

            <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <Typography
                sx={{
                  fontSize: { xs: "3.5rem", sm: "2.5rem", md: "2rem" },
                  fontWeight: 800,
                }}
              >
                500+
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                  opacity: 0.9,
                }}
              >
                Pets Atendidos
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Elementos Decorativos */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 200,
          height: 200,
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 250,
          height: 250,
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          zIndex: 0,
        }}
      />
    </Box>
  );
};

export default CTA;
