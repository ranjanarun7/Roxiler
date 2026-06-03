import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import Navbar from "../components/Navbar";
import api from "../services/api";

const ChangePassword = () => {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await api.put("/auth/change-password", form);
      setMessage(response.data.message);
      setForm({ oldPassword: "", newPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #08111f, #0f172a 45%, #f3f4f6 45%)" }}>
      <Navbar />
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 4 }}>
          <Stack spacing={3} component="form" onSubmit={handleSubmit}>
            <Box>
              <Typography variant="overline" color="text.secondary">Account</Typography>
              <Typography variant="h4" fontWeight={800}>Change Password</Typography>
            </Box>

            {message ? <Alert severity="success">{message}</Alert> : null}
            {error ? <Alert severity="error">{error}</Alert> : null}

            <TextField
              name="oldPassword"
              label="Current Password"
              type="password"
              value={form.oldPassword}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              name="newPassword"
              label="New Password"
              type="password"
              value={form.newPassword}
              onChange={handleChange}
              helperText="8-16 chars, one uppercase letter, one special character"
              required
              fullWidth
            />

            <Button type="submit" variant="contained" size="large" disabled={saving}>
              {saving ? "Updating..." : "Update Password"}
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default ChangePassword;
