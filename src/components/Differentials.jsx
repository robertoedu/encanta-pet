import { Box, Typography, Container } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SecurityIcon from "@mui/icons-material/Security";
import GroupsIcon from "@mui/icons-material/Groups";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const Differentials = () => {
  const differentials = [
    {
      icon: <VerifiedIcon sx={{ fontSize: 40 }} />,
      title: "Equipe Certificada",
      description:
        "Profissionais qualificados com certificação em comportamento canino e técnicas modernas",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: "Ambiente Seguro",
      description:
        "Instalações projetadas para máxima segurança, conforto e bem-estar dos pets",
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 40 }} />,
      title: "Grupos Pequenos",
      description:
        "Atendimento personalizado com no máximo 8 pets por grupo para atenção individual",
    },
    {
      icon: <FavoriteIcon sx={{ fontSize: 40 }} />,
      title: "Método Positivo",
      description:
        "Treinamento baseado em reforço positivo, respeitando limites e necessidades",
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: 40 }} />,
      title: "Supervisão Constante",
      description:
        "Acompanhamento atento durante todas as atividades para máxima segurança",
    },
    {
      icon: <CameraAltIcon sx={{ fontSize: 40 }} />,
      title: "Relatórios Diários",
      description:
        "Fotos e vídeos do seu pet para você acompanhar a rotina e evolução",
    },
  ];

  return (
    <Box
      component="section"
      id="diferenciais"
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
            Nossos Diferenciais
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
            Por Que Escolher a Encanta Pet?
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#666",
              maxWidth: "600px",
            }}
          >
            Comprometimento com excelência e bem-estar animal em cada detalhe
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 3,
          }}
        >
          {differentials.map((item, index) => (
            <Box
              key={index}
              sx={{
                width: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(33.333% - 16px)",
                },
                minWidth: { xs: "100%", sm: "250px" },
                maxWidth: { xs: "100%", sm: "350px" },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 2,
                p: 3,
                borderRadius: "16px",
                backgroundColor: "#f9f9f9",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#fff",
                  boxShadow: "0 8px 30px rgba(255,107,107,0.15)",
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Box
                sx={{
                  color: "#ff6b6b",
                  backgroundColor: "#fff",
                  borderRadius: "50%",
                  width: 70,
                  height: 70,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 15px rgba(255,107,107,0.2)",
                }}
              >
                {item.icon}
              </Box>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "#333",
                  fontSize: "1.2rem",
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  color: "#666",
                  lineHeight: 1.6,
                  fontSize: "0.95rem",
                }}
              >
                {item.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Differentials;
