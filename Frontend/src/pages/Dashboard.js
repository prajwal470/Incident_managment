import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
} from "@mui/material";
import { getIncidents } from "../api/incidentApi";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f97316"];

export default function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getIncidents({});
    setIssues(res.data);
    setLoading(false);
  };

  if (loading) return <CircularProgress sx={{ m: 5 }} />;

  // ---- KPI Metrics ----
  const total = issues.length;
  const open = issues.filter((i) => i.status === "OPEN").length;
  const resolved = issues.filter((i) => i.status === "RESOLVED").length;
  const p1 = issues.filter((i) => i.severity === "P1").length;
  const p2 = issues.filter((i) => i.severity === "P2").length;

  // ---- Chart Data ----
  const statusData = [
    { name: "Open", value: open },
    { name: "Resolved", value: resolved },
  ];

  const severityData = [
    { name: "P1", value: p1 },
    { name: "P2", value: p2 },
    {
      name: "Others",
      value: total - p1 - p2,
    },
  ];

  const trendData = issues.map((_, index) => ({
    name: `#${index + 1}`,
    issues: index + 1,
  }));

  return (
    <Box sx={{ padding: 4, backgroundColor: "#f1f5f9", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>

      {/* KPI Cards */}
      <Grid container spacing={3} mb={4}>
        <KpiCard title="Total Issues" value={total} />
        <KpiCard title="Open" value={open} color="#dc2626" />
        <KpiCard title="Resolved" value={resolved} color="#16a34a" />
        <KpiCard title="P1 Critical" value={p1} color="#f97316" />
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3}>
        {/* Status Donut */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: 320 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Status Distribution
            </Typography>

            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Severity Bar */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: 320 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Severity Breakdown
            </Typography>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={severityData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Issue Trend */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: 320 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Issue Trend
            </Typography>

            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={trendData}>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="issues"
                  stroke="#2563eb"
                  fill="#bfdbfe"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

// KPI Card Component
function KpiCard({ title, value, color = "#2563eb" }) {
  return (
    <Grid item xs={12} md={3}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{ color }}
        >
          {value}
        </Typography>
      </Paper>
    </Grid>
  );
}