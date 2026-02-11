import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

const Team = () => {
  const team = [
    {
      name: "Dra. Ana Silva",
      role: "Veterinária e Fundadora",
      image: "https://i.pravatar.cc/300?img=1",
      description:
        "Médica veterinária com especialização em comportamento animal",
    },
    {
      name: "Carlos Santos",
      role: "Especialista em Adestramento",
      image: "https://i.pravatar.cc/300?img=12",
      description: "Certificação internacional em treinamento canino positivo",
    },
    {
      name: "Marina Costa",
      role: "Cuidadora Sênior",
      image: "https://i.pravatar.cc/300?img=5",
      description: "Especialista em socialização e recreação canina",
    },
    {
      name: "Pedro Alves",
      role: "Coordenador de Hotelaria",
      image: "https://i.pravatar.cc/300?img=13",
      description: "Responsável pelo bem-estar e conforto dos hóspedes",
    },
  ];

  return (
    <Box
      component="section"
      id="equipe"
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
            Nossa Equipe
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
            Profissionais Apaixonados por Pets
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#666",
              maxWidth: "600px",
            }}
          >
            Conheça os especialistas que cuidam do seu melhor amigo com amor e
            dedicação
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
          {team.map((member, index) => (
            <Card
              key={index}
              sx={{
                width: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(25% - 18px)",
                },
                minWidth: { xs: "100%", sm: "250px" },
                maxWidth: { xs: "100%", sm: "300px" },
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
                <Avatar
                  src={member.image}
                  alt={`Foto de ${member.name}, ${member.role} da Encanta Pet`}
                  sx={{
                    width: 120,
                    height: 120,
                    border: "4px solid #ff6b6b",
                    boxShadow: "0 4px 20px rgba(255,107,107,0.3)",
                  }}
                />

                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "#333",
                      fontSize: "1.2rem",
                      mb: 0.5,
                    }}
                  >
                    {member.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#ff6b6b",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      mb: 1.5,
                    }}
                  >
                    {member.role}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#666",
                      lineHeight: 1.6,
                      fontSize: "0.9rem",
                    }}
                  >
                    {member.description}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Team;
