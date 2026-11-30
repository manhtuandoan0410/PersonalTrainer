import { Link, useNavigate } from "react-router-dom";

import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";

import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";

import { useState } from "react";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MailIcon from "@mui/icons-material/Mail";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import { IconButton } from "@mui/material";

const drawerWidth = 240;

export default function Sidebar() {
  const [openLogoutDialog, setOpenLogoutDialog] =
    useState(false);

  const navigate = useNavigate();

  const user = JSON.parse(
    sessionStorage.getItem("user") || "{}",
  );

  const handleLogout = () => {
    sessionStorage.clear();

    navigate("/login", {
      replace: true,
    });
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard",
    },
    {
      text: "Customers",
      icon: <PeopleIcon />,
      path: "/customers",
    },
    {
      text: "Trainings",
      icon: <FitnessCenterIcon />,
      path: "/trainings",
    },
    {
      text: "Calendar",
      icon: <CalendarMonthIcon />,
      path: "/calendar",
    },
    {
      text: "Inbox",
      icon: <MailIcon />,
      path: "/inbox",
    },
  ];

  return (
    <>
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: drawerWidth,
          flexShrink: 0,

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            bgcolor: "#1e293b",
            color: "white",
          },
        }}
      >
        {/* Profile section */}

        <Box
          sx={{
            p: 3,
            bgcolor: "#334155",
          }}
        >
          <Avatar
            sx={{
              width: 72,
              height: 72,
              mx: "auto",
              mb: 2,
              bgcolor: "#2563eb",
            }}
          >
            {user.name
              ? user.name
                  .charAt(0)
                  .toUpperCase()
              : "?"}
          </Avatar>

          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
            >
              {user.name}
            </Typography>

            <IconButton
              component={Link}
              to="/profile"
              size="small"
              sx={{
                color: "white",
              }}
            >
              <SettingsIcon />
            </IconButton>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: "#cbd5e1",
            }}
          >
            {user.position}
          </Typography>
        </Box>

        <Divider />

        {/* Navigation */}

        <List>
          {menuItems.map(
            (item) => (
              <ListItem
                key={item.text}
                disablePadding
              >
                <ListItemButton
                  component={Link}
                  to={item.path}
                >
                  <ListItemIcon
                    sx={{
                      color:
                        "white",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>

                  <ListItemText
                    primary={
                      item.text
                    }
                  />
                </ListItemButton>
              </ListItem>
            ),
          )}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        <Divider />

        {/* Logout */}

        <List>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() =>
                setOpenLogoutDialog(
                  true,
                )
              }
            >
              <ListItemIcon
                sx={{
                  color:
                    "#ef4444",
                }}
              >
                <LogoutIcon />
              </ListItemIcon>

              <ListItemText
                primary="Logout"
                sx={{
                  color:
                    "#ef4444",
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      <Dialog
        open={
          openLogoutDialog
        }
        onClose={() =>
          setOpenLogoutDialog(
            false,
          )
        }
      >
        <DialogTitle>
          Are you sure you want
          to log out?
        </DialogTitle>

        <DialogActions>
          <Button
            onClick={() =>
              setOpenLogoutDialog(
                false,
              )
            }
          >
            Cancel
          </Button>

          <Button
            color="error"
            onClick={
              handleLogout
            }
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}