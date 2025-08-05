import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router";
import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DoneIcon from "@mui/icons-material/Done";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import ReactCardFlip from "react-card-flip";

function StudyModeCardPage() {
  const { deckId } = useParams(); // 获取 URL 中的 deckId 参数 // Get the deckId from the URL

  // 从 localStorage 中获取所有卡组 // Get all decks from localStorage
  const decksInStorage = localStorage.getItem("decks");
  const [decks] = useState(decksInStorage ? JSON.parse(decksInStorage) : []);
  const currentDeck = decks.find((deck) => deck.id === deckId); // 找到当前卡组 // Find the current deck

  const [flippedCards, setFlippedCards] = useState({}); // 控制每张卡是否翻转 // Track flip state of each card

  // 从 localStorage 获取卡片学习状态 // Load card status from localStorage
  const savedStatus = localStorage.getItem(`cardStatus-${deckId}`);
  const [cardStatus, setCardStatus] = useState(
    savedStatus ? JSON.parse(savedStatus) : {}
  );

  // 从 localStorage 获取当前筛选器状态 // Load filter status from localStorage
  const savedFilter = localStorage.getItem(`cardStatusFilter-${deckId}`);
  const [statusFilter, setStatusFilter] = useState(
    savedFilter ? savedFilter : "new"
  );

  // 设置卡片学习状态（new, learning, mastered） // Update individual card's status
  const handleSetStatus = (id, status) => {
    const updatedStatus = {
      ...cardStatus,
      [id]: status,
    };
    setCardStatus(updatedStatus);
    localStorage.setItem(`cardStatus-${deckId}`, JSON.stringify(updatedStatus));
  };

  // 设置当前筛选器（用于筛选卡片） // Update the current filter
  const handleSetFilter = (filter) => {
    setStatusFilter(filter);
    localStorage.setItem(`cardStatusFilter-${deckId}`, filter);
  };

  // 控制卡片翻转状态 // Toggle card flip state
  const handleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // 根据筛选器返回符合状态的卡片 // Filter cards based on current status
  const filteredCards = currentDeck?.flashcards.filter((card) => {
    const status = cardStatus[card.id];
    if (statusFilter === "new") return !status;
    return status === statusFilter;
  });

  // 如果找不到卡组 // If deck not found
  if (!currentDeck) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h5">Deck not found.</Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Back to Decks
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* 顶部导航与标题 Top navigation and title */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h4">{currentDeck.name}</Typography>
        <Button
          component={RouterLink}
          to={`/deck/${deckId}/study`}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
        >
          Back
        </Button>
      </Box>

      {/* 状态筛选按钮 Card status filter buttons */}
      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <Button
          variant={statusFilter === "new" ? "contained" : "outlined"}
          onClick={() => handleSetFilter("new")}
        >
          New
        </Button>
        <Button
          variant={statusFilter === "learning" ? "contained" : "outlined"}
          color="warning"
          onClick={() => handleSetFilter("learning")}
        >
          Learning
        </Button>
        <Button
          variant={statusFilter === "mastered" ? "contained" : "outlined"}
          color="success"
          onClick={() => handleSetFilter("mastered")}
        >
          Mastered
        </Button>
      </Box>

      {/* 如果没有符合筛选条件的卡片 No matching cards */}
      {filteredCards.length === 0 ? (
        <Typography>No cards found for this filter.</Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredCards.map((card) => {
            const status = cardStatus[card.id];
            const isFlipped = flippedCards[card.id];

            // 状态图标 Status Chip icon
            const StatusChip = status ? (
              <Chip
                icon={
                  status === "mastered" ? (
                    <DoneAllIcon color="success" />
                  ) : (
                    <DoneIcon />
                  )
                }
                label=""
                size="small"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                }}
              />
            ) : null;

            // 卡片底部状态按钮 Buttons to mark card status
            const StatusButtons = (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 8,
                  left: 8,
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                }}
                onClick={(e) => e.stopPropagation()} // 阻止点击翻转 Prevent flip on button click
              >
                {!status && (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="warning"
                      onClick={() => handleSetStatus(card.id, "learning")}
                    >
                      Learning
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => handleSetStatus(card.id, "mastered")}
                    >
                      Mastered
                    </Button>
                  </>
                )}
                {status === "learning" && (
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    onClick={() => handleSetStatus(card.id, "mastered")}
                  >
                    Mastered
                  </Button>
                )}
              </Box>
            );

            // 渲染每张卡片 Render each card
            return (
              <Grid item xs={12} sm={6} md={3} key={card.id}>
                <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
                  {/* 卡片正反面 front and back side */}
                  {["front", "back"].map((side) => (
                    <Card
                      key={side}
                      onClick={() => handleFlip(card.id)}
                      sx={{
                        height: 180,
                        width: 180,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        p: 2,
                        position: "relative",
                        backgroundColor:
                          side === "back" ? "#E3F2F3" : "#ffffff",
                        color: side === "back" ? "#1F2937" : "#1F2937",
                      }}
                    >
                      <CardContent sx={{ textAlign: "center" }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ userSelect: "none" }}
                        >
                          {side === "front" ? card.front : card.back}
                        </Typography>
                        {StatusButtons}
                      </CardContent>
                      {StatusChip}
                    </Card>
                  ))}
                </ReactCardFlip>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Container>
  );
}

export default StudyModeCardPage;
