import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleLogin = () => {
    if (!username.trim()) {
      setError(
        "Please enter a username."
      );
      return;
    }

    if (!password.trim()) {
      setError(
        "Please enter a password."
      );
      return;
    }

    setError("");

    const sessionToken = crypto.randomUUID();

    sessionStorage.setItem(
      "sessionToken",
      sessionToken
    );

    sessionStorage.setItem(
      "user",
      JSON.stringify({
        name:
          import.meta.env
            .VITE_TRAINER_NAME,
        position:
          import.meta.env
            .VITE_TRAINER_POSITION,
        email:
          import.meta.env
            .VITE_TRAINER_EMAIL,
        phone:
          import.meta.env
            .VITE_TRAINER_PHONE,
      }),
    );

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#fafafa",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: 420,
          p: 4,
          bgcolor: "#ffffff",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              bgcolor:
                "primary.main",
            }}
          >
            <FitnessCenterIcon
              fontSize="large"
            />
          </Avatar>

          <Typography
            variant="h4"
            gutterBottom
          >
            Your Personal Trainer
          </Typography>

          <Typography
            color="text.secondary"
          >
            Sign in to continue
          </Typography>
        </Box>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
          >
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          margin="normal"
          label="Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value,
            )
          }
        />

        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value,
            )
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter"
            ) {
              handleLogin();
            }
          }}
        />

        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{ mt: 3 }}
          onClick={handleLogin}
        >
          Sign In
        </Button>
      </Paper>
    </Box>
  );
}