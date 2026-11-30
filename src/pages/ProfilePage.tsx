import { useState } from "react";
import useThemeContext from "../components/contexts/useThemeContext";

import {
  Alert,
  Avatar,
  Box,
  Button,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

interface UserProfile {
  name: string;
  position: string;
  email: string;
  phone: string;
}

function ProfilePage() {
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() => {
    const user = sessionStorage.getItem("user");

    return user
      ? JSON.parse(user)
      : {
          name: "",
          position: "",
          email: "",
          phone: "",
        };
  });

  const { darkMode, setDarkMode } = useThemeContext();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Persist the profile and theme choice, then show a temporary success alert
  const handleSave = () => {
    sessionStorage.setItem("user", JSON.stringify(profile));

    localStorage.setItem("darkMode", darkMode.toString());

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Profile Settings
      </Typography>

      {saved && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Profile updated successfully.
        </Alert>
      )}

      <Paper
        sx={{
          p: 3,
          maxWidth: 700,
        }}
      >
        <Stack spacing={3}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Avatar
              sx={{
                width: 100,
                height: 100,
                fontSize: 36,
              }}
            >
              {profile.name ? profile.name.charAt(0).toUpperCase() : "?"}
            </Avatar>
          </Box>

          {/* Name, position and email are read-only; only phone can be edited */}
          <TextField
            label="Full Name"
            name="name"
            value={profile.name}
            fullWidth
            disabled
          />

          <TextField
            label="Position"
            name="position"
            value={profile.position}
            fullWidth
            disabled
          />

          <TextField
            label="Email"
            name="email"
            value={profile.email}
            fullWidth
            disabled
          />

          <TextField
            label="Phone"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            fullWidth
          />

          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
            }
            label="Dark Mode"
          />

          <Button variant="contained" onClick={handleSave}>
            Save Changes
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default ProfilePage;
