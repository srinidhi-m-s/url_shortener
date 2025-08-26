import React from "react";
import { Typography, Box, List, ListItem } from "@mui/material";

function UrlStats({ urls }) {
  return (
    <Box p={2}>
      <Typography variant="h5">URL Statistics</Typography>
      <List>
        {urls.map((u, i) => (
          <ListItem key={i}>
            {u.longUrl} → {u.shortUrl}
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default UrlStats;
