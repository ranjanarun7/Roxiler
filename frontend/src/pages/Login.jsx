import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data);

      if (res.data.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (res.data.role === "STORE_OWNER") {
        navigate("/owner", { replace: true });
      } else {
        navigate("/stores", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", px: 2, py: 6 }}>
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            overflow: "hidden",
            borderRadius: 5,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.05fr .95fr" }
          }}
        >
          <Box sx={{ p: { xs: 4, md: 6 }, background: "linear-gradient(160deg, #0f172a, #1d4ed8 55%, #d97706)", color: "white" }}>
            <Typography variant="overline" sx={{ letterSpacing: 3, opacity: 0.85 }}>
              Ratings Platform
            </Typography>
            <Typography variant="h3" fontWeight={800} sx={{ mt: 1, lineHeight: 1.05 }}>
              One login.
              <br />
              Three roles.
              <br />
              Full control.
            </Typography>
            <Typography sx={{ mt: 2, maxWidth: 420, opacity: 0.92 }}>
              Sign in as admin, store owner, or normal user. Manage stores, rate them, and track results from a responsive dashboard.
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleLogin} sx={{ p: { xs: 3, md: 5 }, background: "rgba(255,255,255,0.95)" }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h4" fontWeight={800}>Login</Typography>
                <Typography color="text.secondary">Use your email and password to continue.</Typography>
              </Box>

              {error ? <Alert severity="error">{error}</Alert> : null}

              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button type="submit" fullWidth variant="contained" size="large" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </Button>

              <Divider />

              <Typography color="text.secondary" sx={{ textAlign: "center" }}>
                New user? <Link to="/signup">Create an account</Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;