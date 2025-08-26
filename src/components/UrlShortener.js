import React, { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { Log } from "../utils/logger";

function UrlShortener({ onShortened }) {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = async () => {
    try {
      if (!longUrl.startsWith("http")) {
        await Log("frontend", "warn", "page", "Invalid URL entered");
        return alert("Invalid URL. Must start with http");
      }

      // Simulate backend shortener API
      const generated = "http://short.ly/" + Math.random().toString(36).substring(7);
      setShortUrl(generated);
      onShortened({ longUrl, shortUrl: generated });

      await Log("frontend", "info", "api", `Generated short URL: ${generated}`);
    } catch (err) {
      await Log("frontend", "error", "api", "Error shortening URL: " + err.message);
    }
  };

  return (
    <Box p={2}>
      <Typography variant="h5">URL Shortener</Typography>
      <TextField
        label="Enter Long URL"
        fullWidth
        margin="normal"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />
      <Button variant="contained" onClick={handleShorten}>Shorten</Button>

      {shortUrl && (
        <Typography mt={2}>
          Short URL: <a href={shortUrl}>{shortUrl}</a>
        </Typography>
      )}
    </Box>
  );
}

export default UrlShortener;
