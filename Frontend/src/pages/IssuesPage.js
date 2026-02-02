import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";

import Filters from "../components/Filters";
import IssueList from "../components/IssueList";
import CreateIssueDialog from "../components/CreateIssueDialog";

export default function IssuesPage() {
  const [open, setOpen] = useState(false);

  const [filters, setFilters] = useState({
    status: "",
    severity: "",
  });

  return (
    <Box sx={{ padding: 4, backgroundColor: "#f1f5f9", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Issues
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Filters filters={filters} setFilters={setFilters} />

        <Button
          variant="contained"
          onClick={() => setOpen(true)}
        >
          + CREATE ISSUE
        </Button>
      </Box>

      <IssueList filters={filters} />

      <CreateIssueDialog
        open={open}
        onClose={() => setOpen(false)}
      />
    </Box>
  );
}