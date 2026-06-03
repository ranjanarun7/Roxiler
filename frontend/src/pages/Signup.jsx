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

import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/auth/register", form);
      setSuccess("Account created successfully. Redirecting to login...");
      setTimeout(() => navigate("/"), 900);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", px: 2, py: 6 }}>
      <Container maxWidth="md">
        <Paper elevation={10} sx={{ overflow: "hidden", borderRadius: 5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.05fr" } }}>
          <Box sx={{ p: { xs: 4, md: 6 }, background: "linear-gradient(160deg, #d97706, #0f172a 65%)", color: "white" }}>
            <Typography variant="overline" sx={{ letterSpacing: 3, opacity: 0.85 }}>Register</Typography>
            <Typography variant="h3" fontWeight={800} sx={{ mt: 1, lineHeight: 1.05 }}>
              Start rating
              <br />
              stores with
              <br />
              a normal user account.
            </Typography>
            <Typography sx={{ mt: 2, maxWidth: 420, opacity: 0.92 }}>
              Your name must be 20-60 characters. Passwords need an uppercase letter and a special character.
            </Typography>
          </Box>

          <Box component="form" onSubmit={submit} sx={{ p: { xs: 3, md: 5 } }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h4" fontWeight={800}>Sign Up</Typography>
                <Typography color="text.secondary">Create a normal user account.</Typography>
              </Box>

              {error ? <Alert severity="error">{error}</Alert> : null}
              {success ? <Alert severity="success">{success}</Alert> : null}

              <TextField name="name" label="Name" value={form.name} onChange={handleChange} required fullWidth helperText="20-60 characters" />
              <TextField name="email" label="Email" type="email" value={form.email} onChange={handleChange} required fullWidth />
              <TextField name="address" label="Address" value={form.address} onChange={handleChange} required fullWidth multiline minRows={3} helperText="Up to 400 characters" />
              <TextField name="password" label="Password" type="password" value={form.password} onChange={handleChange} required fullWidth helperText="8-16 chars, uppercase and special character" />

              <Button type="submit" fullWidth variant="contained" size="large" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
              </Button>

              <Typography color="text.secondary" sx={{ textAlign: "center" }}>
                Already registered? <Link to="/">Back to login</Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Signup;