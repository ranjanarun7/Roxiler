import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  MenuItem,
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
  password: "",
  role: "USER"
};

const AddUser = () => {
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
      await api.post("/admin/add-user", form);
      setSuccess("User created successfully");
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create user");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Stack component="form" spacing={2.2} onSubmit={submit}>
        <Box>
          <Typography variant="h6">Add User</Typography>
          <Typography color="text.secondary">Create normal users, admins, or store owners.</Typography>
        </Box>

        {error ? <Alert severity="error">{error}</Alert> : null}
        {success ? <Alert severity="success">{success}</Alert> : null}

        <TextField name="name" label="Name" value={form.name} onChange={handleChange} required fullWidth helperText="20-60 characters" />
        <TextField name="email" label="Email" type="email" value={form.email} onChange={handleChange} required fullWidth />
        <TextField name="address" label="Address" value={form.address} onChange={handleChange} required fullWidth multiline minRows={2} />
        <TextField name="password" label="Password" type="password" value={form.password} onChange={handleChange} required fullWidth helperText="8-16 chars, uppercase and special character" />
        <TextField name="role" label="Role" select value={form.role} onChange={handleChange} fullWidth>
          <MenuItem value="USER">Normal User</MenuItem>
          <MenuItem value="ADMIN">Admin</MenuItem>
          <MenuItem value="STORE_OWNER">Store Owner</MenuItem>
        </TextField>

        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? "Creating..." : "Add User"}
        </Button>
      </Stack>
    </Paper>
  );
};

export default AddUser;