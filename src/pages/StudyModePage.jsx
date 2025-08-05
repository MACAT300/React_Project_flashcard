import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";

import { useState } from "react";
import { Link as RouterLink } from "react-router";
function StudyModePage() {
  const decksInStorage = localStorage.getItem("decks");

  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      <Typography variant="h3" gutterBottom>
        Study Time
      </Typography>

      {/* 如果没有任何卡片集则显示提示信息 // Show message if no decks exist */}
      {decks.length === 0 ? (
        <Typography>No decks yet. Start by creating one!</Typography>
      ) : (
        <Grid container spacing={3}>
          {decks.map((deck) => (
            <Grid item xs={12} sm={6} key={deck.id}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {/* 显示卡片集名称 // Show deck name */}
                    <Typography variant="h6" gutterBottom>
                      {deck.name}
                    </Typography>
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, deck.id)}
                    ></IconButton>
                  </Box>

                  {/* 显示卡片数量 // Show number of flashcards */}
                  <Typography variant="body2" color="text.secondary">
                    {deck.flashcards.length} card(s)
                  </Typography>

                  {/* 跳转到学习卡片页面的按钮 // Button to navigate to study view */}
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}/studycard`}
                      variant="outlined"
                      sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
                    >
                      View Deck
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default StudyModePage;
