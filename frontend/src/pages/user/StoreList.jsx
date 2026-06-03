import { useEffect, useState } from "react";

import api from "../../services/api";

import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import Navbar from "../../components/Navbar";
import StoreCard from "./StoreCard";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    const loadStores = async () => {
      const res = await api.get(
        `/stores?search=${encodeURIComponent(search)}&sortBy=${sortBy}&order=${order}`
      );

      setStores(res.data);
    };

    loadStores();
  }, [search, sortBy, order]);

  const refreshStores = async () => {
    const res = await api.get(`/stores?search=${encodeURIComponent(search)}&sortBy=${sortBy}&order=${order}`);
    setStores(res.data);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #08111f 0%, #0f172a 18%, #f5f7fb 18%)" }}>
      <Navbar />
      <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>Normal User</Typography>
        <Typography variant="h4" sx={{ color: "white", mb: 3 }}>Store Listings</Typography>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
          <TextField fullWidth label="Search by name or address" value={search} onChange={(e) => setSearch(e.target.value)} />
          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Sort By</InputLabel>
            <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <MenuItem value="name">name</MenuItem>
              <MenuItem value="address">address</MenuItem>
              <MenuItem value="overallRating">overall rating</MenuItem>
              <MenuItem value="userRating">my rating</MenuItem>
            </Select>
          </FormControl>
          <Button variant="outlined" onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>Order: {order}</Button>
        </Stack>

        <Grid container spacing={3}>
          {stores.map((store) => (
            <Grid item xs={12} md={6} lg={4} key={store.id}>
              <StoreCard store={store} onSaved={refreshStores} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default StoreList;