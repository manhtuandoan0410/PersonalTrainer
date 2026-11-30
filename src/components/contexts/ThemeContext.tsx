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
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}