import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PetsIcon from "@mui/icons-material/Pets";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    "Sobre",
    "Serviços",
    "Diferenciais",
    "Equipe",
    "Depoimentos",
  ];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  const drawer = (
    <Box sx={{ width: 250, pt: 2 }}>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton onClick={() => scrollToSection(item)}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: scrolled
            ? "rgba(255, 255, 255, 0.98)"
            : "transparent",
          boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.1)" : "none",
          transition: "all 0.3s ease",
          color: scrolled ? "#333" : "#fff",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1200px",
            width: "100%",
            margin: "0 auto",
            px: { xs: 2, sm: 3 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <PetsIcon sx={{ fontSize: 32, color: "#ff6b6b" }} />
            <Box
              sx={{
                fontSize: { xs: "1.3rem", sm: "1.5rem" },
                fontWeight: 700,
                color: scrolled ? "#ff6b6b" : "#fff",
              }}
            >
              Encanta Pet
            </Box>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            {menuItems.map((item) => (
              <Button
                key={item}
                onClick={() => scrollToSection(item)}
                sx={{
                  color: scrolled ? "#333" : "#fff",
                  fontWeight: 500,
                  "&:hover": {
                    backgroundColor: scrolled
                      ? "rgba(255, 107, 107, 0.1)"
                      : "rgba(255, 255, 255, 0.2)",
                  },
                }}
              >
                {item}
              </Button>
            ))}
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#ff6b6b",
                color: "#fff",
                fontWeight: 600,
                borderRadius: "20px",
                px: 3,
                "&:hover": {
                  backgroundColor: "#ff5252",
                },
              }}
              onClick={() =>
                window.open("https://wa.me/5500000000000", "_blank")
              }
            >
              Contato
            </Button>
          </Box>

          <IconButton
            sx={{
              display: { xs: "flex", md: "none" },
              color: scrolled ? "#ff6b6b" : "#fff",
            }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 250 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
