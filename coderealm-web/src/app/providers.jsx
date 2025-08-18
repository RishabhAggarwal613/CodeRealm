"use client";

import { useMemo, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient());

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: "dark",
          primary: { main: "#7C4DFF" },      // indigo
          secondary: { main: "#00E5FF" },    // cyan
          success: { main: "#00F5D4" },      // aqua-lime
          error: { main: "#FF3D71" },
          warning: { main: "#FFB020" },
          divider: "rgba(255,255,255,0.08)",
          background: {
            default: "hsl(var(--background))",
            paper: "hsl(var(--muted))",
          },
          text: {
            primary: "hsl(var(--foreground))",
            secondary: "hsl(var(--muted-foreground))",
          },
        },
        shape: { borderRadius: 16 },
        typography: {
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji"',
          button: { textTransform: "none", fontWeight: 600, letterSpacing: 0.2 },
        },
        shadows: [
          "none",
          "0 0 12px rgba(124,77,255,0.18)",
          "0 0 14px rgba(0,229,255,0.16)",
          "0 0 18px rgba(255,61,113,0.16)",
          ...Array(22).fill("0 0 20px rgba(0,0,0,0.35)"),
        ],
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              "*, *::before, *::after": { boxSizing: "border-box" },
              html: { colorScheme: "dark" },
              body: {
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
                backgroundColor: "hsl(var(--background))",
                color: "hsl(var(--foreground))",
              },
              "::selection": {
                background: "rgba(124,77,255,0.35)",
                color: "#fff",
              },
              // subtle, slim scrollbars
              "*::-webkit-scrollbar": { height: 10, width: 10 },
              "*::-webkit-scrollbar-thumb": {
                background: "rgba(255,255,255,0.16)",
                borderRadius: 8,
                border: "2px solid transparent",
                backgroundClip: "content-box",
              },
              "*:focus-visible": {
                outline: "2px solid rgba(0,229,255,0.7)",
                outlineOffset: "2px",
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.06)",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                border: "1px solid rgba(255,255,255,0.06)",
                backgroundColor: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(10px)",
              },
            },
          },
          MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
              root: {
                borderRadius: 14,
                paddingInline: "18px",
                paddingBlock: "10px",
              },
              containedPrimary: {
                color: "#fff",
                backgroundImage: "linear-gradient(90deg,#7C4DFF, #00E5FF)",
                boxShadow: "0 0 24px rgba(0,229,255,0.15)",
                "&:hover": {
                  filter: "brightness(1.05)",
                  boxShadow: "0 0 28px rgba(0,229,255,0.22)",
                },
              },
              outlined: {
                borderColor: "rgba(255,255,255,0.14)",
                "&:hover": { borderColor: "rgba(255,255,255,0.28)" },
              },
            },
          },
          MuiTextField: {
            defaultProps: { size: "small", variant: "outlined" },
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                backgroundColor: "rgba(255,255,255,0.05)",
                "& fieldset": { borderColor: "rgba(255,255,255,0.10)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.22)" },
                "&.Mui-focused fieldset": { borderColor: "#00E5FF" },
              },
              input: { paddingBlock: 12 },
            },
          },
          MuiTooltip: {
            styleOverrides: {
              tooltip: {
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(255,255,255,0.08)",
                backgroundColor: "rgba(20,20,24,0.9)",
              },
            },
          },
          MuiDivider: {
            styleOverrides: {
              root: {
                borderColor: "rgba(255,255,255,0.08)",
              },
            },
          },
        },
      }),
    []
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
