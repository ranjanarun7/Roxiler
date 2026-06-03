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

const UsersRatedTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await api.get("/owner/users");
      setUsers(res.data);
    };

    fetchUsers();
  }, []);

  const filtered = users.filter((user) =>
    [user.name, user.email, user.address, String(user.rating)]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const left = String(a[sortBy] ?? "").toLowerCase();
    const right = String(b[sortBy] ?? "").toLowerCase();
    if (left < right) return order === "asc" ? -1 : 1;
    if (left > right) return order === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">Users Who Rated</Typography>
          <Typography color="text.secondary">Inspect who rated your store and what they submitted.</Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={5}>
            <TextField fullWidth label="Search users" value={search} onChange={(e) => setSearch(e.target.value)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="name">name</MenuItem>
                <MenuItem value="email">email</MenuItem>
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
                <TableCell><TableSortLabel active={sortBy === "name"} direction={order} onClick={() => setSortBy("name")}>Name</TableSortLabel></TableCell>
                <TableCell><TableSortLabel active={sortBy === "email"} direction={order} onClick={() => setSortBy("email")}>Email</TableSortLabel></TableCell>
                <TableCell><TableSortLabel active={sortBy === "rating"} direction={order} onClick={() => setSortBy("rating")}>Rating</TableSortLabel></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sorted.map((user) => (
                <TableRow key={user.userId} hover>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.rating}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Paper>
  );
};

export default UsersRatedTable;