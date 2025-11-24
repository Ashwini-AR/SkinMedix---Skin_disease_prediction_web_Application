import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
  IconButton,
  TextField,
  Rating,
  Paper,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import LogoutIcon from "@mui/icons-material/Logout";
import FeedbackIcon from "@mui/icons-material/Feedback";

export default function Feedback({ setLoggedInUser }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [comments, setComments] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // === Teal Theme Colors ===
  const primaryTeal = "#009999";
  const accentTeal = "#00b3b3";
  const textTeal = "#004d4d";

  const moods = [
    { label: "Happy", icon: <SentimentVerySatisfiedIcon fontSize="large" /> },
    { label: "Neutral", icon: <SentimentSatisfiedIcon fontSize="large" /> },
    { label: "Sad", icon: <SentimentDissatisfiedIcon fontSize="large" /> },
  ];

  const handleMoodSelect = (label) => setSelectedMood(label);

  const handleSubmit = async () => {
    if (!selectedMood || rating === 0) return;

    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
      alert("Please log in first!");
      navigate("/login");
      return;
    }

    const feedbackData = {
      user_name: user.name || "Anonymous",
      user_email: user.email || "unknown@example.com",
      mood: selectedMood,
      rating,
      comments,
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/submit_feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData),
      });

      const result = await response.json();

      if (response.ok) {
        console.log("✅ Feedback submitted:", result);
        setSnackbarOpen(true);
        setSelectedMood(null);
        setComments("");
        setRating(0);
        setError(null);
      } else {
        console.error("❌ Error:", result);
        setError(result.error || "Failed to submit feedback");
      }
    } catch (err) {
      console.error("⚠️ Network error:", err);
      setError("Server not reachable. Please check backend connection.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 5,
          borderRadius: "10px",
          maxWidth: 600,
          width: "100%",
          bgcolor: "white",
          color: textTeal,
          textAlign: "center",
          boxShadow: "0 8px 25px rgba(0, 153, 153, 0.2)",
        }}
      >
        {/* Header */}
        <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
          <FeedbackIcon sx={{ color: primaryTeal, fontSize: 36, mr: 1 }} />
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ color: primaryTeal }}
          >
            Feedback
          </Typography>
        </Box>

        <Typography
          variant="body1"
          mb={3}
          sx={{ color: "#006666", fontWeight: 500 }}
        >
          We value your thoughts! Rate your experience and help us improve.
        </Typography>

        {/* Mood Selector */}
        <Stack
          direction="row"
          justifyContent="space-around"
          alignItems="center"
          mb={4}
        >
          {moods.map(({ label, icon }) => (
            <Box key={label} sx={{ textAlign: "center" }}>
              <IconButton
                onClick={() => handleMoodSelect(label)}
                sx={{
                  color: selectedMood === label ? primaryTeal : "#99cccc",
                  border:
                    selectedMood === label
                      ? `2px solid ${primaryTeal}`
                      : "2px solid transparent",
                  borderRadius: "50%",
                  p: 2,
                  transition: "all 0.3s ease",
                  transform: selectedMood === label ? "scale(1.15)" : "scale(1)",
                  "&:hover": { transform: "scale(1.2)", color: accentTeal },
                }}
              >
                {icon}
              </IconButton>
              <Typography
                variant="subtitle2"
                sx={{
                  mt: 1,
                  fontWeight: 500,
                  color: selectedMood === label ? primaryTeal : "#006666",
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Stack>

        {/* Rating */}
        <Box mb={3}>
          <Typography variant="h6" mb={1} sx={{ color: textTeal }}>
            Star Rating
          </Typography>
          <Rating
            value={rating}
            onChange={(e, newValue) => setRating(newValue)}
            precision={1}
            size="large"
            sx={{ color: primaryTeal }}
          />
        </Box>

        {/* Comments */}
        <TextField
          fullWidth
          multiline
          minRows={4}
          variant="outlined"
          placeholder="Share your comments..."
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          InputProps={{ style: { color: textTeal } }}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#b2dfdb" },
              "&:hover fieldset": { borderColor: primaryTeal },
              "&.Mui-focused fieldset": { borderColor: accentTeal },
            },
            "& .MuiInputBase-input::placeholder": { color: "#00b3b3" },
          }}
        />

        {/* Submit Button */}
        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={!selectedMood || rating === 0}
          sx={{
            mb: 2,
            background: "linear-gradient(90deg, #009999, #00b3b3)",
            color: "white",
            fontWeight: "bold",
            borderRadius: "10px",
            py: 1.2,
            "&:hover": {
              opacity: 0.9,
              boxShadow: "0 0 12px rgba(0, 179, 179, 0.4)",
            },
          }}
        >
          Submit Feedback
        </Button>

        {/* Logout Button */}
        <Button
          variant="outlined"
          fullWidth
          onClick={handleLogout}
          startIcon={<LogoutIcon />}
          sx={{
            color: primaryTeal,
            borderColor: primaryTeal,
            borderRadius: "10px",
            "&:hover": {
              borderColor: accentTeal,
              color: accentTeal,
            },
          }}
        >
          Logout
        </Button>

        {/* Snackbar for Success */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3500}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
            Thank you for your feedback! 🌟
          </Alert>
        </Snackbar>

        {/* Snackbar for Error */}
        <Snackbar
          open={!!error}
          autoHideDuration={4000}
          onClose={() => setError(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="error" variant="filled" sx={{ width: "100%" }}>
            {error}
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
}
