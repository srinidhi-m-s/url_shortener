import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box, Alert } from "@mui/material";
import { Log } from "./utils/logger";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  // Simple URL validation
  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleShorten = async () => {
    if (!longUrl) {
      setError("Please enter a URL.");
      return;
    }
    if (!isValidUrl(longUrl)) {
      setError("Invalid URL format. Example: https://example.com");
      return;
    }

    setError("");

    // Generate short URL (frontend only)
    const randomCode = Math.random().toString(36).substring(2, 7);
    const short = customAlias
      ? `http://short.ly/${customAlias}`
      : `http://short.ly/${randomCode}`;

    setShortUrl(short);

    // Log events
    await Log("frontend", "info", "shorten", `User shortened URL: ${longUrl}`);
    if (customAlias) {
      await Log("frontend", "info", "custom-alias", `Custom alias used: ${customAlias}`);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        🔗 URL Shortener
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Enter Long URL"
          variant="outlined"
          fullWidth
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />
        <TextField
          label="Custom Alias (optional)"
          variant="outlined"
          fullWidth
          value={customAlias}
          onChange={(e) => setCustomAlias(e.target.value)}
        />
        <Button variant="contained" color="primary" onClick={handleShorten}>
          Shorten URL
        </Button>
      </Box>

      {shortUrl && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">Your Short URL:</Typography>
          <Typography
            variant="body1"
            sx={{ mt: 1, color: "blue", cursor: "pointer" }}
            onClick={() => window.open(longUrl, "_blank")}
          >
            {shortUrl}
          </Typography>
        </Box>
      )}
    </Container>
  );
}

export default App;
