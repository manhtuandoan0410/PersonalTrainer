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
          {`
            /* React Big Calendar - Light and Dark Mode */
            .rbc-calendar {
              background-color: ${darkMode ? "#1e1e1e" : "#ffffff"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
            }
            .rbc-toolbar {
              background-color: ${darkMode ? "#2a2a2a" : "#f5f5f5"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              padding: 16px;
              gap: 8px;
              flex-wrap: wrap;
            }
            .rbc-toolbar button {
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              background-color: ${darkMode ? "#3a3a3a" : "#ffffff"};
              border: 1px solid ${darkMode ? "#4a4a4a" : "#d0d0d0"};
              padding: 8px 12px;
              border-radius: 4px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
            }
            .rbc-toolbar button:hover {
              background-color: ${darkMode ? "#4a4a4a" : "#e8e8e8"};
              border-color: ${darkMode ? "#5a5a5a" : "#b0b0b0"};
            }
            .rbc-toolbar button.rbc-active {
              background-color: #2196f3 !important;
              color: #ffffff !important;
              border-color: #1976d2 !important;
              font-weight: 600;
            }
            .rbc-toolbar button.rbc-active:hover {
              background-color: #1976d2 !important;
              border-color: #1565c0 !important;
            }
            .rbc-toolbar-label {
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              font-weight: 600;
              font-size: 1.1rem;
              flex-grow: 1;
              text-align: center;
            }
            .rbc-header {
              background-color: ${darkMode ? "#2a2a2a" : "#f5f5f5"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              border-color: ${darkMode ? "#3a3a3a" : "#e0e0e0"};
              padding: 12px 3px;
              font-weight: 600;
            }
            .rbc-today {
              background-color: ${darkMode ? "rgba(33, 150, 243, 0.15)" : "rgba(33, 150, 243, 0.1)"};
            }
            .rbc-off-range-bg {
              background-color: ${darkMode ? "#161616" : "#fafafa"};
            }
            .rbc-event {
              background-color: #2196f3;
              color: #fff;
              border: none;
              border-radius: 4px;
              padding: 2px 4px;
            }
            .rbc-event:hover {
              background-color: #1976d2;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
            }
            .rbc-event-label {
              color: ${darkMode ? "#e0e0e0" : "#000000"};
            }
            .rbc-event-content {
              color: #fff;
              font-size: 0.85rem;
            }
            .rbc-current-time-indicator {
              background-color: #f44336;
              height: 2px;
            }
            .rbc-time-slot {
              background-color: ${darkMode ? "#1e1e1e" : "#ffffff"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
            }
            .rbc-time-content {
              border-color: ${darkMode ? "#3a3a3a" : "#e0e0e0"};
            }
            .rbc-timeslot-group {
              border-color: ${darkMode ? "#3a3a3a" : "#e0e0e0"};
            }
            .rbc-day-bg {
              border-color: ${darkMode ? "#3a3a3a" : "#e0e0e0"};
            }
            .rbc-month-view {
              background-color: ${darkMode ? "#1e1e1e" : "#ffffff"};
              border-color: ${darkMode ? "#3a3a3a" : "#e0e0e0"};
            }
            .rbc-date-cell {
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              padding: 2px 4px;
            }
            .rbc-show-more {
              background-color: rgba(33, 150, 243, 0.1);
              color: #2196f3;
              cursor: pointer;
              border-radius: 4px;
              padding: 2px 4px;
              font-weight: 500;
            }
            .rbc-show-more:hover {
              background-color: rgba(33, 150, 243, 0.2);
              text-decoration: underline;
            }
            .rbc-overlay {
              background-color: ${darkMode ? "#2a2a2a" : "#ffffff"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              border-color: ${darkMode ? "#3a3a3a" : "#d0d0d0"};
              border-radius: 4px;
              box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
            }
            .rbc-overlay-header {
              background-color: ${darkMode ? "#3a3a3a" : "#f5f5f5"};
              color: ${darkMode ? "#e0e0e0" : "#000000"};
              font-weight: 600;
            }
          `}
        </style>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}