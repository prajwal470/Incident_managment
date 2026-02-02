import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export default function Header({ onCreate }) {
  return (
    <AppBar position="static" sx={{ background: "#1976d2" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Issue Tracker
        </Typography>
        <Button
          variant="contained"
          sx={{ background: "#ff1744" }}
          onClick={onCreate}
        >
          + CREATE ISSUE
        </Button>
      </Toolbar>
    </AppBar>
  );
}
