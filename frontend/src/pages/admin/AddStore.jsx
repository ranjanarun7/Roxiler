import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import api from "../../services/api";

const initialForm = {
  name: "",
  email: "",
  address: "",
  ownerId: ""
};

const AddStore = () => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/admin/add-store", form);
      setSuccess("Store created successfully");
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create store");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Stack component="form" spacing={2.2} onSubmit={submit}>
        <Box>
          <Typography variant="h6">Add Store</Typography>
          <Typography color="text.secondary">Attach a store to an existing store owner account.</Typography>
        </Box>

        {error ? <Alert severity="error">{error}</Alert> : null}
        {success ? <Alert severity="success">{success}</Alert> : null}

        <TextField name="name" label="Store Name" value={form.name} onChange={handleChange} required fullWidth helperText="20-60 characters" />
        <TextField name="email" label="Store Email" type="email" value={form.email} onChange={handleChange} required fullWidth />
        <TextField name="address" label="Address" value={form.address} onChange={handleChange} required fullWidth multiline minRows={2} />
        <TextField name="ownerId" label="Store Owner User ID" value={form.ownerId} onChange={handleChange} required fullWidth helperText="Use a user with role STORE_OWNER" />

        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? "Creating..." : "Add Store"}
        </Button>
      </Stack>
    </Paper>
  );
};

export default AddStore;