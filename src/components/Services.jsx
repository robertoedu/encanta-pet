import { Box, Typography, Container, Card, CardContent } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import HotelIcon from "@mui/icons-material/Hotel";
import SpaIcon from "@mui/icons-material/Spa";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const Services = () => {
  const services = [
    {
      icon: <SchoolIcon sx={{ fontSize: 50 }} />,
      title: "Adestramento",
      description:
        "Adestramento personalizado com técnicas modernas e eficazes para melhorar a comunicação e fortalecer o vínculo entre tutor e cão.",
    },
    {
      icon: <ChildCareIcon sx={{ fontSize: 50 }} />,
      title: "Creche Canina",
      description:
        "Socialização guiada, atividades físicas, cognitivas e enriquecimento ambiental. Seu pet feliz e estimulado o dia todo.",
    },
    {
      icon: <HotelIcon sx={{ fontSize: 50 }} />,
      title: "Hotel Pet",
      description:
        "Hospedagem segura com supervisão constante, rotina planejada e muito carinho. Seu pet em boas mãos enquanto você viaja.",
    },
    {
      icon: <LocalHospitalIcon sx={{ fontSize: 50 }} />,
      title: "Pet Sitter",
      description:
        "Visitas programadas para cuidar do seu pet no conforto do lar. Alimentação, medicação e companhia quando você precisa.",
    },
    {
      icon: <FitnessCenterIcon sx={{ fontSize: 50 }} />,
      title: "Recreação",
      description:
        "Atividades físicas e mentais supervisionadas para manter seu pet ativo, saudável e socializado.",
    },
    {
      icon: <SpaIcon sx={{ fontSize: 50 }} />,
      title: "Socialização",
      description:
        "Interação controlada com outros cães em ambiente seguro, promovendo comportamento equilibrado e confiante.",
    },
  ];

  return (
    <Box
      component="section"
      id="serviços"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#f9f9f9",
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
            Nossos Serviços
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
            Tudo que Seu Pet Precisa em Um Só Lugar
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#666",
              maxWidth: "600px",
            }}
          >
            Oferecemos uma gama completa de serviços para cuidar do bem-estar e
            felicidade do seu melhor amigo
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
          {services.map((service, index) => (
            <Card
              key={index}
              sx={{
                width: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(33.333% - 16px)",
                },
                minWidth: { xs: "100%", sm: "280px" },
                maxWidth: { xs: "100%", sm: "400px" },
                display: "flex",
                flexDirection: "column",
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 40px rgba(255,107,107,0.2)",
                },
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 2,
                  p: 4,
                }}
              >
                <Box
                  sx={{
                    color: "#ff6b6b",
                    backgroundColor: "rgba(255,107,107,0.1)",
                    borderRadius: "50%",
                    width: 80,
                    height: 80,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {service.icon}
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: "#333",
                    fontSize: "1.3rem",
                  }}
                >
                  {service.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#666",
                    lineHeight: 1.7,
                    fontSize: "0.95rem",
                  }}
                >
                  {service.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
