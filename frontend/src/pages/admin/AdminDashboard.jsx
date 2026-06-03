import { Box, Grid, Paper, Typography } from "@mui/material";

import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import Loader from "../../components/Loader";
import api from "../../services/api";

import AddStore from "./AddStore";
import AddUser from "./AddUser";
import StoresTable from "./StoresTable";
import UsersTable from "./UsersTable";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await api.get("/admin/dashboard");
      setStats(res.data);
    };

    fetchDashboard();
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #08111f 0%, #0f172a 22%, #f5f7fb 22%)" }}>
      <Navbar />
      <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>
          System Administrator
        </Typography>
        <Typography variant="h4" sx={{ color: "white", mb: 3 }}>
          Admin Dashboard
        </Typography>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Total Users</Typography>
              <Typography variant="h3" fontWeight={800}>{stats ? stats.totalUsers : <Loader />}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Total Stores</Typography>
              <Typography variant="h3" fontWeight={800}>{stats ? stats.totalStores : <Loader />}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Total Ratings</Typography>
              <Typography variant="h3" fontWeight={800}>{stats ? stats.totalRatings : <Loader />}</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} lg={6}>
            <AddUser />
          </Grid>
          <Grid item xs={12} lg={6}>
            <AddStore />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <UsersTable />
          </Grid>
          <Grid item xs={12}>
            <StoresTable />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AdminDashboard;