import { Box, Typography, Divider } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkStyle = {
    textDecoration: "none",
    color: "#fff",
    display: "block",
    padding: "8px 0",
    opacity: 0.8,
  };

  const activeStyle = {
    opacity: 1,
    fontWeight: 600,
  };

  return (
    <Box
      sx={{
        width: 220,
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "#fff",
        padding: 2,
      }}
    >
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Issue Tracker
      </Typography>

      <Divider sx={{ background: "#334155", mb: 2 }} />

      <NavLink
        to="/dashboard"
        style={({ isActive }) =>
          isActive ? { ...linkStyle, ...activeStyle } : linkStyle
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/issues"
        style={({ isActive }) =>
          isActive ? { ...linkStyle, ...activeStyle } : linkStyle
        }
      >
        Issues
      </NavLink>
    </Box>
  );
}