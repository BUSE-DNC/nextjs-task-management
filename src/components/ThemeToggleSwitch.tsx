"use client";

import React from "react";
import { IconButton, Tooltip, useTheme } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useDispatch } from "react-redux";
import { toggleThemeMode } from "../store/slices/themeSlice";

export default function ThemeToggleSwitch() {
  const theme = useTheme();
  const dispatch = useDispatch();

  const isDarkMode = theme.palette.mode === "dark";

  return (
    <Tooltip title={isDarkMode ? "Aydınlık Mod" : "Karanlık Mod"}>
      <IconButton
        onClick={() => dispatch(toggleThemeMode())}
        color="inherit"
        sx={{
          bgcolor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
          "&:hover": {
            bgcolor: isDarkMode ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)",
          },
          transition: "all 0.3s ease",
        }}
      >
        {isDarkMode ? (
          <Brightness7Icon sx={{ color: "#ffb74d" }} />
        ) : (
          <Brightness4Icon sx={{ color: "#5c6bc0" }} />
        )}
      </IconButton>
    </Tooltip>
  );
}