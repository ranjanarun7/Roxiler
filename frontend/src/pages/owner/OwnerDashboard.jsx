import { Box, Grid, Paper, Typography } from "@mui/material";

import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import Loader from "../../components/Loader";
import api from "../../services/api";

import RatingAnalytics from "./RatingAnalytics";
import UsersRatedTable from "./UsersRatedTable";

const OwnerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await api.get("/owner/dashboard");
      setDashboard(res.data);
    };

    fetchDashboard();
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #08111f 0%, #0f172a 20%, #f5f7fb 20%)" }}>
      <Navbar />
      <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>
          Store Owner
        </Typography>
        <Typography variant="h4" sx={{ color: "white", mb: 3 }}>
          Store Dashboard
        </Typography>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Store</Typography>
              <Typography variant="h5" fontWeight={800}>{dashboard ? dashboard.storeName : <Loader />}</Typography>
              <Typography color="text.secondary">{dashboard?.storeAddress || ""}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Average Rating</Typography>
              <Typography variant="h3" fontWeight={800}>{dashboard ? dashboard.averageRating : <Loader />}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">Total Ratings</Typography>
              <Typography variant="h3" fontWeight={800}>{dashboard ? dashboard.totalRatings : <Loader />}</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={5}>
            <RatingAnalytics />
          </Grid>
          <Grid item xs={12} lg={7}>
            <UsersRatedTable />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default OwnerDashboard;