import { Box, Typography, Container } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const About = () => {
  return (
    <Box
      component="section"
      id="sobre"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: { xs: 4, md: 6 },
          }}
        >
          {/* Imagem */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=600&fit=crop"
              alt="Equipe da Encanta Pet cuidando de cães com carinho e profissionalismo"
              sx={{
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                borderRadius: "20px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                objectFit: "cover",
              }}
            />
          </Box>

          {/* Texto */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <FavoriteIcon sx={{ color: "#ff6b6b", fontSize: 32 }} />
              <Typography
                variant="overline"
                sx={{
                  color: "#ff6b6b",
                  fontSize: "1rem",
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                Sobre Nós
              </Typography>
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.8rem", md: "2.5rem" },
                fontWeight: 700,
                color: "#333",
                lineHeight: 1.3,
              }}
            >
              Amor, Confiança e Felicidade para Seu Pet
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.05rem", md: "1.15rem" },
                color: "#666",
                lineHeight: 1.8,
              }}
            >
              Desde 2022, criamos uma <strong>relação única</strong> entre cães
              e tutores através de técnicas modernas e cuidado personalizado.
              Cada pet é especial e merece atenção individual.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                mt: 1,
              }}
            >
              {[
                "Equipe certificada e apaixonada por pets",
                "Método positivo de treinamento",
                "Grupos pequenos para atenção individual",
                "Relatórios com fotos e vídeos diários",
              ].map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  <CheckCircleIcon
                    sx={{
                      color: "#ff6b6b",
                      fontSize: 24,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: { xs: "0.95rem", md: "1rem" },
                      color: "#555",
                      fontWeight: 500,
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 5, sm: 4 },
                mt: 2,
                alignItems: { xs: "center", sm: "flex-start" },
              }}
            >
              <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  sx={{
                    fontSize: { xs: "4rem", sm: "3rem", md: "2.5rem" },
                    fontWeight: 800,
                    color: "#ff6b6b",
                  }}
                >
                  2022
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                    color: "#666",
                    fontWeight: 500,
                  }}
                >
                  Fundada com Amor
                </Typography>
              </Box>

              <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  sx={{
                    fontSize: { xs: "4rem", sm: "3rem", md: "2.5rem" },
                    fontWeight: 800,
                    color: "#ff6b6b",
                  }}
                >
                  500+
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                    color: "#666",
                    fontWeight: 500,
                  }}
                >
                  Pets Atendidos
                </Typography>
              </Box>

              <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  sx={{
                    fontSize: { xs: "4rem", sm: "3rem", md: "2.5rem" },
                    fontWeight: 800,
                    color: "#ff6b6b",
                  }}
                >
                  100%
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1.1rem", sm: "1rem", md: "0.95rem" },
                    color: "#666",
                    fontWeight: 500,
                  }}
                >
                  Amor e Dedicação
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
