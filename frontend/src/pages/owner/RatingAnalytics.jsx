import { useEffect, useState } from "react";

import api from "../../services/api";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Paper, Typography } from "@mui/material";

const RatingAnalytics = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const res = await api.get("/owner/analytics");
      setData([
        { rating: "1", count: res.data.rating1 },
        { rating: "2", count: res.data.rating2 },
        { rating: "3", count: res.data.rating3 },
        { rating: "4", count: res.data.rating4 },
        { rating: "5", count: res.data.rating5 }
      ]);
    };

    fetchAnalytics();
  }, []);

  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Rating Distribution</Typography>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <XAxis dataKey="rating" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#0f4c81" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RatingAnalytics;