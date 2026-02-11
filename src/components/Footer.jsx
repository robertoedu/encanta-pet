import { Box, Typography, Container, IconButton } from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#2c2c2c",
        color: "#fff",
        pt: { xs: 6, md: 8 },
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 4, md: 6 },
            mb: 6,
          }}
        >
          {/* Coluna 1 - Logo e Descrição */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <PetsIcon sx={{ fontSize: 36, color: "#ff6b6b" }} />
              <Typography
                sx={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#ff6b6b",
                }}
              >
                Encanta Pet
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "0.95rem",
                color: "#bbb",
                lineHeight: 1.7,
                maxWidth: "350px",
              }}
            >
              Casa de treinamento, creche e hotel para cães. Cuidamos do seu pet
              com amor, carinho e profissionalismo desde 2022.
            </Typography>

            <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
              <IconButton
                sx={{
                  backgroundColor: "#ff6b6b",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#ff5252",
                    transform: "translateY(-3px)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() => window.open("https://instagram.com", "_blank")}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "#ff6b6b",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#ff5252",
                    transform: "translateY(-3px)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() => window.open("https://facebook.com", "_blank")}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "#ff6b6b",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#ff5252",
                    transform: "translateY(-3px)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() =>
                  window.open("https://wa.me/5500000000000", "_blank")
                }
              >
                <WhatsAppIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Coluna 2 - Links Rápidos */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "1.2rem",
                fontWeight: 700,
                mb: 1,
              }}
            >
              Links Rápidos
            </Typography>

            {["Sobre", "Serviços", "Diferenciais", "Equipe", "Depoimentos"].map(
              (item) => (
                <Typography
                  key={item}
                  sx={{
                    fontSize: "0.95rem",
                    color: "#bbb",
                    cursor: "pointer",
                    "&:hover": {
                      color: "#ff6b6b",
                    },
                    transition: "color 0.3s ease",
                  }}
                  onClick={() => {
                    const element = document.getElementById(item.toLowerCase());
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {item}
                </Typography>
              ),
            )}
          </Box>

          {/* Coluna 3 - Contato */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: "1.2rem",
                fontWeight: 700,
                mb: 1,
              }}
            >
              Contato
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
              }}
            >
              <LocationOnIcon sx={{ color: "#ff6b6b", fontSize: 22 }} />
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  color: "#bbb",
                  lineHeight: 1.6,
                }}
              >
                Rua das Flores, 123
                <br />
                Jardim Encantado - São Paulo, SP
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <PhoneIcon sx={{ color: "#ff6b6b", fontSize: 22 }} />
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  color: "#bbb",
                }}
              >
                (11) 9 1234-5678
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <EmailIcon sx={{ color: "#ff6b6b", fontSize: 22 }} />
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  color: "#bbb",
                }}
              >
                contato@encantapet.com.br
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "0.9rem",
                color: "#bbb",
                mt: 1,
              }}
            >
              <strong>Horário de Funcionamento:</strong>
              <br />
              Segunda a Sexta: 7h às 19h
              <br />
              Sábado: 8h às 14h
            </Typography>
          </Box>
        </Box>

        {/* Linha Separadora */}
        <Box
          sx={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            pt: 3,
            mt: 4,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.9rem",
              color: "#bbb",
              textAlign: "center",
            }}
          >
            © {currentYear} Encanta Pet. Todos os direitos reservados. Feito com{" "}
            <Box component="span" sx={{ color: "#ff6b6b" }}>
              ❤
            </Box>{" "}
            para seu pet.
          </Typography>
        </Box>
      </Container>

      {/* Botão Flutuante WhatsApp */}
      <IconButton
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          backgroundColor: "#25D366",
          color: "#fff",
          width: 60,
          height: 60,
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.5)",
          "&:hover": {
            backgroundColor: "#20BA5A",
            transform: "scale(1.1)",
          },
          transition: "all 0.3s ease",
          zIndex: 1000,
        }}
        onClick={() => window.open("https://wa.me/5500000000000", "_blank")}
      >
        <WhatsAppIcon sx={{ fontSize: 30 }} />
      </IconButton>
    </Box>
  );
};

export default Footer;
