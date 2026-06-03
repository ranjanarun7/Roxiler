import { useEffect, useState } from "react";

import api from "../../services/api";

import { Alert, Button, Card, CardContent, Rating, Stack, Typography } from "@mui/material";

const StoreCard = ({ store, onSaved }) => {
  const [rating, setRating] = useState(store.userRating || 0);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setRating(store.userRating || 0);
  }, [store.userRating]);

  const submitRating = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      if (store.userRating) {
        await api.put(`/stores/rate/${store.id}`, { rating });
        setMessage("Rating updated");
      } else {
        await api.post("/stores/rate", { storeId: store.id, rating });
        setMessage("Rating submitted");
      }

      if (onSaved) {
        await onSaved();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save rating");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={1.5}>
          <Typography variant="h6">{store.name}</Typography>
          <Typography color="text.secondary">{store.address}</Typography>
          <Typography><strong>Overall Rating:</strong> {store.overallRating}</Typography>
          <Typography><strong>Your Rating:</strong> {store.userRating || "N/A"}</Typography>

          {message ? <Alert severity="success">{message}</Alert> : null}
          {error ? <Alert severity="error">{error}</Alert> : null}

          <Rating
            value={rating}
            onChange={(event, newValue) => setRating(newValue || 0)}
            size="large"
          />

          <Button fullWidth variant="contained" onClick={submitRating} disabled={saving || !rating}>
            {saving ? "Saving..." : store.userRating ? "Update Rating" : "Submit Rating"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default StoreCard;