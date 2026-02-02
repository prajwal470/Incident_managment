import {
  Box,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Button,
  Typography,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function Filters({ filters, setFilters }) {
  const handleClear = () => {
    setFilters({
      status: "",
      severity: "",
    });
  };

  return (
    <Box
      sx={{
        backgroundColor: "#f8f9fb",
        padding: "12px 16px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        gap: 2,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      {/* Filter Icon + Title */}
      <Box display="flex" alignItems="center" gap={1}>
        <FilterListIcon fontSize="small" />
        <Typography variant="subtitle2" fontWeight={600}>
          Filters
        </Typography>
      </Box>

      {/* Status Filter */}
      <FormControl
        size="small"
        sx={{
          minWidth: 140,
          transition: "all 0.2s ease",
          "&:hover": {
            transform: "translateY(-1px)",
          },
        }}
      >
        <InputLabel>Status</InputLabel>
        <Select
          value={filters.status}
          label="Status"
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="OPEN">Open</MenuItem>
          <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
          <MenuItem value="RESOLVED">Resolved</MenuItem>
          <MenuItem value="CLOSED">Closed</MenuItem>
        </Select>
      </FormControl>

      {/* Severity Filter */}
      <FormControl
        size="small"
        sx={{
          minWidth: 140,
          transition: "all 0.2s ease",
          "&:hover": {
            transform: "translateY(-1px)",
          },
        }}
      >
        <InputLabel>Severity</InputLabel>
        <Select
          value={filters.severity}
          label="Severity"
          onChange={(e) =>
            setFilters({ ...filters, severity: e.target.value })
          }
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="P1">P1</MenuItem>
          <MenuItem value="P2">P2</MenuItem>
          <MenuItem value="P3">P3</MenuItem>
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </Select>
      </FormControl>

      {/* Clear Filters Button */}
      <Button
        size="small"
        variant="outlined"
        onClick={handleClear}
        sx={{
          textTransform: "none",
          borderRadius: "20px",
          transition: "all 0.2s ease",
          "&:hover": {
            backgroundColor: "#e3e8ff",
          },
        }}
      >
        Clear Filters
      </Button>
    </Box>
  );
}