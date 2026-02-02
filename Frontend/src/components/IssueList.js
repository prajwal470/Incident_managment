import {
  Paper,
  Typography,
  Chip,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  getIncidents,
  updateIncidentStatus,
} from "../api/incidentApi";
import CreateIssueDialog from "./CreateIssueDialog";

export default function IssueList({ filters }) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const severityColor = {
    P1: "error",
    P2: "warning",
    P3: "info",
    High: "error",
    Medium: "warning",
    Low: "success",
  };

  const fetchIssues = async () => {
    const res = await getIncidents(filters);
    setIssues((prev) =>
      JSON.stringify(prev) === JSON.stringify(res.data) ? prev : res.data
    );
    setLoading(false);
  };

  useEffect(() => {
    setLoading(true);
    fetchIssues();
    const interval = setInterval(fetchIssues, 5000);
    return () => clearInterval(interval);
  }, [filters]);

  if (loading) return <CircularProgress sx={{ m: 4 }} />;

  return (
    <>
      {issues.map((item) => (
        <Paper
          key={item.id}
          sx={{
            margin: "16px 24px",
            padding: 2,
            borderRadius: 2,
          }}
        >
          {/* Title */}
          <Typography variant="h6" fontWeight={700}>
            {item.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            {item.description}
          </Typography>

          {/* Summary */}
          {item.summary && (
            <Box
              sx={{
                backgroundColor: "#f8fafc",
                padding: 1.5,
                borderRadius: 1,
                mt: 2,
              }}
            >
              <Typography variant="subtitle2" fontWeight={600}>
                AI Summary
              </Typography>
              <Typography variant="body2">{item.summary}</Typography>
            </Box>
          )}

          {/* Tags */}
          <Box sx={{ mt: 2 }}>
            <Chip label={item.status} sx={{ mr: 1 }} />
            <Chip
              label={item.severity}
              color={severityColor[item.severity] || "default"}
            />
          </Box>

          {/* Actions */}
          <Box sx={{ mt: 2 }}>
            <Button
              size="small"
              onClick={() =>
                updateIncidentStatus(item.id, "RESOLVED")
              }
            >
              Mark Resolved
            </Button>

            <Button
              size="small"
              sx={{ ml: 2 }}
              onClick={() => {
                setSelectedIssue(item);
                setEditOpen(true);
              }}
            >
              Edit
            </Button>
          </Box>
        </Paper>
      ))}

      <CreateIssueDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        initialData={selectedIssue}
      />
    </>
  );
}