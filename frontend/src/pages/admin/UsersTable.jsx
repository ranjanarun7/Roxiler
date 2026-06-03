import { useEffect, useMemo, useState } from "react";

import api from "../../services/api";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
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

const sortOptions = ["name", "email", "address", "role", "createdAt"];

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      const res = await api.get(
        `/admin/users?search=${encodeURIComponent(search)}&role=${encodeURIComponent(role)}&sortBy=${sortBy}&order=${order}`
      );

      setUsers(res.data);
    };

    loadUsers();
  }, [search, role, sortBy, order]);

  const handleViewUser = async (userId) => {
    setLoadingDetails(true);
    try {
      const res = await api.get(`/admin/user/${userId}`);
      setSelectedUser(res.data);
    } finally {
      setLoadingDetails(false);
    }
  };

  const sortLabel = useMemo(() => sortBy.toUpperCase(), [sortBy]);

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">Users</Typography>
          <Typography color="text.secondary">Search, filter by role, and sort every listing.</Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={5}>
            <TextField fullWidth label="Search by name, email, or address" value={search} onChange={(e) => setSearch(e.target.value)} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="USER">User</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
                <MenuItem value="STORE_OWNER">Store Owner</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {sortOptions.map((option) => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button fullWidth variant="outlined" onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>Order: {order}</Button>
          </Grid>
        </Grid>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel active={sortBy === "name"} direction={order} onClick={() => setSortBy("name")}>Name</TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={sortBy === "email"} direction={order} onClick={() => setSortBy("email")}>Email</TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={sortBy === "address"} direction={order} onClick={() => setSortBy("address")}>Address</TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={sortBy === "role"} direction={order} onClick={() => setSortBy("role")}>Role</TableSortLabel>
                </TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.address || "-"}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => handleViewUser(user.id)}>View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>

      <Dialog open={Boolean(selectedUser)} onClose={() => setSelectedUser(null)} fullWidth maxWidth="sm">
        <DialogTitle>User Details</DialogTitle>
        <DialogContent>
          <Stack spacing={1.5} sx={{ py: 1 }}>
            <Typography><strong>Name:</strong> {selectedUser?.name}</Typography>
            <Typography><strong>Email:</strong> {selectedUser?.email}</Typography>
            <Typography><strong>Address:</strong> {selectedUser?.address || "-"}</Typography>
            <Typography><strong>Role:</strong> {selectedUser?.role}</Typography>
            <Typography><strong>Store Name:</strong> {selectedUser?.storeName || "-"}</Typography>
            <Typography><strong>Average Rating:</strong> {selectedUser?.averageRating ?? "-"}</Typography>
            {loadingDetails ? <Typography color="text.secondary">Loading...</Typography> : null}
          </Stack>
        </DialogContent>
      </Dialog>
    </Paper>
  );
};

export default UsersTable;