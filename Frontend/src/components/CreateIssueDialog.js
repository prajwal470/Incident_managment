import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { useState, useEffect } from "react";
import { createIncident, updateIncident } from "../api/incidentApi";

export default function CreateIssueDialog({ open, onClose, initialData }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    module: "",
    business_unit: "",
    environment: "",
    ERP_model: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    } else {
      setForm({
        title: "",
        description: "",
        module: "",
        business_unit: "",
        environment: "",
        ERP_model: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (initialData?.id) {
      await updateIncident(initialData.id, form);
    } else {
      await createIncident(form);
    }
    onClose();
  };

  return (
    <Dialog open={open} fullWidth maxWidth="sm">
      <DialogTitle>
        {initialData ? "Edit Issue" : "Create New Issue"}
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={2}>
          <TextField name="title" label="Title" value={form.title} onChange={handleChange} />
          <TextField
            name="description"
            label="Description"
            multiline
            rows={4}
            value={form.description}
            onChange={handleChange}
          />
          <TextField name="module" label="Module" value={form.module} onChange={handleChange} />
          <TextField name="business_unit" label="Business Unit" value={form.business_unit || ""} onChange={handleChange} />
          <TextField name="environment" label="Environment" value={form.environment || ""} onChange={handleChange} />
          <TextField name="ERP_model" label="ERP Model" value={form.ERP_model || ""} onChange={handleChange} />

          <Box display="flex" gap={2}>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>

            <Button variant="contained" onClick={handleSubmit}>
              {initialData ? "Update Issue" : "Create Issue"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}