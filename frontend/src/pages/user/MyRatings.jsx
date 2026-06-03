import { useEffect, useState } from "react";

import api from "../../services/api";

import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography
} from "@mui/material";

import Navbar from "../../components/Navbar";

const MyRatings = () => {
  const [ratings, setRatings] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("store");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    const fetchRatings = async () => {
      const res = await api.get("/stores/my-ratings");
      setRatings(res.data);
    };

    fetchRatings();
  }, []);

  const filtered = ratings.filter((item) =>
    [item.store?.name, item.store?.address, String(item.rating)]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const left = String(sortBy === "store" ? a.store?.name : a.rating).toLowerCase();
    const right = String(sortBy === "store" ? b.store?.name : b.rating).toLowerCase();
    if (left < right) return order === "asc" ? -1 : 1;
    if (left > right) return order === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #08111f 0%, #0f172a 18%, #f5f7fb 18%)" }}>
      <Navbar />
      <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>Normal User</Typography>
        <Typography variant="h4" sx={{ color: "white", mb: 3 }}>My Ratings</Typography>

        <Paper sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={5}>
                <TextField fullWidth label="Search rated stores" value={search} onChange={(e) => setSearch(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Sort By</InputLabel>
                  <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <MenuItem value="store">store</MenuItem>
                    <MenuItem value="rating">rating</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Button fullWidth variant="outlined" onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>Order: {order}</Button>
              </Grid>
            </Grid>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><TableSortLabel active={sortBy === "store"} direction={order} onClick={() => setSortBy("store")}>Store</TableSortLabel></TableCell>
                    <TableCell>Address</TableCell>
                    <TableCell><TableSortLabel active={sortBy === "rating"} direction={order} onClick={() => setSortBy("rating")}>Rating</TableSortLabel></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sorted.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell>{item.store?.name}</TableCell>
                      <TableCell>{item.store?.address || "-"}</TableCell>
                      <TableCell>{item.rating}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
};

export default MyRatings;