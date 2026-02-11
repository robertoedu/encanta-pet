import { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  IconButton,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Cliente",
      pet: "Pet",
      image: "https://i.pravatar.cc/150?img=10",
      text: "Prof, queria entender melhor o milagre que foi feito! Agora ele, mesmo sem coleira e sem comando verbal já logo deita!",
      rating: 5,
    },
    {
      name: "Cliente",
      pet: "Pet",
      image: "https://i.pravatar.cc/150?img=9",
      text: "Fiquei impressionada e tive que te mandar a gravação! Não foram só nesses momentos que ele fez isso! Antes das aulas eu tava tentando ensinar ele a deitar, mas sem sucesso nenhum.",
      rating: 5,
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <Box
      component="section"
      id="depoimentos"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            mb: 6,
            textAlign: "center",
          }}
        >
          <Typography
            variant="overline"
            sx={{
              color: "#ff6b6b",
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            Depoimentos
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              fontWeight: 700,
              color: "#333",
              maxWidth: "700px",
            }}
          >
            O Que Nossos Clientes Dizem
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#666",
              maxWidth: "600px",
            }}
          >
            Histórias reais de tutores satisfeitos e pets felizes
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            position: "relative",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <Card
            sx={{
              width: "100%",
              borderRadius: "20px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
              transition: "all 0.5s ease",
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 3,
                p: { xs: 4, md: 6 },
                position: "relative",
              }}
            >
              <FormatQuoteIcon
                sx={{
                  fontSize: 60,
                  color: "rgba(255, 107, 107, 0.2)",
                  position: "absolute",
                  top: 20,
                  left: 20,
                }}
              />

              <Avatar
                src={testimonials[currentIndex].image}
                alt={`Foto de ${testimonials[currentIndex].name}, tutor(a) de ${testimonials[currentIndex].pet}`}
                sx={{
                  width: 100,
                  height: 100,
                  border: "4px solid #ff6b6b",
                  boxShadow: "0 4px 20px rgba(255,107,107,0.3)",
                }}
              />

              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                  color: "#333",
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  maxWidth: "650px",
                  px: { xs: 2, md: 4 },
                }}
              >
                "{testimonials[currentIndex].text}"
              </Typography>

              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#333",
                    fontSize: "1.2rem",
                  }}
                >
                  {testimonials[currentIndex].name}
                </Typography>

                <Typography
                  sx={{
                    color: "#ff6b6b",
                    fontWeight: 600,
                    fontSize: "1rem",
                  }}
                >
                  Tutor(a) do {testimonials[currentIndex].pet}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 0.5 }}>
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Box
                    key={i}
                    sx={{
                      color: "#FFD700",
                      fontSize: "1.5rem",
                    }}
                  >
                    ★
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            <IconButton
              onClick={handlePrev}
              sx={{
                backgroundColor: "#ff6b6b",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#ff5252",
                  transform: "scale(1.1)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <ArrowBackIosNewIcon />
            </IconButton>

            <Box sx={{ display: "flex", gap: 1 }}>
              {testimonials.map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor:
                      index === currentIndex ? "#ff6b6b" : "#ddd",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </Box>

            <IconButton
              onClick={handleNext}
              sx={{
                backgroundColor: "#ff6b6b",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#ff5252",
                  transform: "scale(1.1)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <ArrowForwardIosIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
