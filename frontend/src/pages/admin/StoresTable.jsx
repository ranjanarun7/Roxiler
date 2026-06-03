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

const StoresTable = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    const loadStores = async () => {
      const res = await api.get(
        `/admin/stores?search=${encodeURIComponent(search)}&sortBy=${sortBy}&order=${order}`
      );

      setStores(res.data);
    };

    loadStores();
  }, [search, sortBy, order]);

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">Stores</Typography>
          <Typography color="text.secondary">Search and sort store listings with live ratings.</Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Search by name or address" value={search} onChange={(e) => setSearch(e.target.value)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="name">name</MenuItem>
                <MenuItem value="email">email</MenuItem>
                <MenuItem value="address">address</MenuItem>
                <MenuItem value="rating">rating</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button fullWidth variant="outlined" onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>Order: {order}</Button>
          </Grid>
        </Grid>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell><TableSortLabel active={sortBy === "name"} direction={order} onClick={() => setSortBy("name")}>Name</TableSortLabel></TableCell>
                <TableCell><TableSortLabel active={sortBy === "email"} direction={order} onClick={() => setSortBy("email")}>Email</TableSortLabel></TableCell>
                <TableCell><TableSortLabel active={sortBy === "address"} direction={order} onClick={() => setSortBy("address")}>Address</TableSortLabel></TableCell>
                <TableCell><TableSortLabel active={sortBy === "rating"} direction={order} onClick={() => setSortBy("rating")}>Rating</TableSortLabel></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {stores.map((store) => (
                <TableRow key={store.id} hover>
                  <TableCell>{store.name}</TableCell>
                  <TableCell>{store.email}</TableCell>
                  <TableCell>{store.address || "-"}</TableCell>
                  <TableCell>{store.rating}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Paper>
  );
};

export default StoresTable;