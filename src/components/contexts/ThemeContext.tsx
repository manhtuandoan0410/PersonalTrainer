import {
  createContext,
  useMemo,
  useState,
} from "react";

import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";

interface ThemeContextType {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export const ThemeContext =
  createContext<ThemeContextType | null>(
    null,
  );

interface Props {
  children: React.ReactNode;
}

export default function ThemeContextProvider({
  children,
}: Props) {
  const [darkMode, setDarkMode] =
    useState(
      localStorage.getItem(
        "darkMode",
      ) === "true",
    );

  const updateDarkMode = (
    value: boolean,
  ) => {
    setDarkMode(value);

    localStorage.setItem(
      "darkMode",
      value.toString(),
    );
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode
            ? "dark"
            : "light",
          background: {
            default: darkMode ? "#121212" : "#fafafa",
            paper: darkMode ? "#1e1e1e" : "#ffffff",
          },
        },
      }),
    [darkMode],
  );

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        setDarkMode:
          updateDarkMode,
      }}
    >
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        <style>
          {darkMode ? `
            /* React Big Calendar Dark Mode */
            .rbc-calendar {
              background-color: #1e1e1e;
              color: #e0e0e0;
            }
            .rbc-toolbar {
              background-color: #2a2a2a;
              color: #e0e0e0;
            }
            .rbc-toolbar button {
              color: #e0e0e0;
              background-color: #3a3a3a;
              border-color: #4a4a4a;
            }
            .rbc-toolbar button:hover {
              background-color: #4a4a4a;
            }
            .rbc-toolbar-label {
              color: #e0e0e0;
            }
            .rbc-header {
              background-color: #2a2a2a;
              color: #e0e0e0;
              border-color: #3a3a3a;
              padding: 12px 3px;
            }
            .rbc-today {
              background-color: rgba(33, 150, 243, 0.1);
            }
            .rbc-off-range-bg {
              background-color: #161616;
            }
            .rbc-event {
              background-color: #2196f3;
              color: #fff;
            }
            .rbc-event-label {
              color: #e0e0e0;
            }
            .rbc-event-content {
              color: #fff;
            }
            .rbc-current-time-indicator {
              background-color: #f44336;
            }
            .rbc-time-slot {
              background-color: #1e1e1e;
              color: #e0e0e0;
            }
            .rbc-time-content {
              border-color: #3a3a3a;
            }
            .rbc-timeslot-group {
              border-color: #3a3a3a;
            }
            .rbc-day-bg {
              border-color: #3a3a3a;
            }
            .rbc-month-view {
              background-color: #1e1e1e;
              border-color: #3a3a3a;
            }
            .rbc-date-cell {
              color: #e0e0e0;
            }
            .rbc-show-more {
              background-color: rgba(33, 150, 243, 0.1);
              color: #2196f3;
            }
            .rbc-show-more:hover {
              background-color: rgba(33, 150, 243, 0.2);
            }
            .rbc-overlay {
              background-color: #2a2a2a;
              color: #e0e0e0;
              border-color: #3a3a3a;
            }
            .rbc-overlay-header {
              background-color: #3a3a3a;
              color: #e0e0e0;
            }
          ` : ""}
        </style>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}