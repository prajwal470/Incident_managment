import { Box } from "@mui/material";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import IssuesPage from "./pages/IssuesPage";

function App() {
  return (
    <Box display="flex">
      <Sidebar />

      <Box flex={1}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/issues" element={<IssuesPage />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;