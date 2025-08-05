// 引入所需的组件和库 // Import required components and libraries
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Menu,
  MenuItem,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router";
import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SettingsIcon from "@mui/icons-material/Settings";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import ReactCardFlip from "react-card-flip";

function DeckViewPage() {
  const { deckId } = useParams();
  const decksInStorage = localStorage.getItem("decks");

  // 初始化卡组状态 // Initialize state for decks
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  const currentDeck = decks.find((deck) => deck.id === deckId);
  const [flippedCards, setFlippedCards] = useState({});

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editCardId, setEditCardId] = useState(null);
  const [editFront, setEditFront] = useState("");
  const [editBack, setEditBack] = useState("");

  // 卡片设置菜单状态 // Menu state for card settings
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState(null);

  // 翻转卡片处理函数 // Handle flip action
  const handleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // 打开卡片设置菜单 // Open card settings menu
  const handleMenuOpen = (event, cardId) => {
    setAnchorEl(event.currentTarget);
    setSelectedCardId(cardId);
  };

  // 关闭菜单 // Close card settings menu
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // 删除卡片处理函数 // Handle card deletion
  const handleDeleteCard = (cardId) => {
    Swal.fire({
      title: "Delete this card?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedDecks = decks.map((deck) => {
          if (deck.id === deckId) {
            return {
              ...deck,
              flashcards: deck.flashcards.filter((card) => card.id !== cardId),
            };
          }
          return deck;
        });

        setDecks(updatedDecks);
        localStorage.setItem("decks", JSON.stringify(updatedDecks));
        toast.success("Card deleted!"); // 删除成功提示 // Success message
      }
    });
  };

  // 编辑卡片处理函数 // Handle opening edit dialog
  const handleEditCard = (cardId) => {
    const cardToEdit = currentDeck.flashcards.find(
      (card) => card.id === cardId
    );
    if (cardToEdit) {
      setEditCardId(cardId);
      setEditFront(cardToEdit.front);
      setEditBack(cardToEdit.back);
      setEditDialogOpen(true); // 打开编辑对话框 // Open dialog
    }
  };

  // 保存编辑结果 // Save edited card
  const handleSaveEdit = () => {
    const updatedDecks = decks.map((deck) => {
      if (deck.id === deckId) {
        return {
          ...deck,
          flashcards: deck.flashcards.map((card) =>
            card.id === editCardId
              ? { ...card, front: editFront, back: editBack }
              : card
          ),
        };
      }
      return deck;
    });

    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks));
    setEditDialogOpen(false);
    toast.success("Card updated!"); // 更新成功提示 // Success message
  };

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
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* 编辑卡片对话框 // Edit Card Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Edit Card</DialogTitle>
        <DialogContent>
          <TextField
            label="Front"
            fullWidth
            margin="normal"
            value={editFront}
            onChange={(e) => setEditFront(e.target.value)}
          />
          <TextField
            label="Back"
            fullWidth
            margin="normal"
            value={editBack}
            onChange={(e) => setEditBack(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setEditDialogOpen(false)}
            sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            sx={{ backgroundColor: " #4F9DA6" }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* 页面顶部信息与返回按钮 // Header and Back Button */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography variant="h4">{currentDeck.name}</Typography>
        <Button
          component={RouterLink}
          to="/"
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
        >
          Back
        </Button>
      </Box>

      {/* 显示卡片列表 // Show flashcards or no-card message */}
      {currentDeck.flashcards.length === 0 ? (
        <Typography>No cards in this deck yet.</Typography>
      ) : (
        <Grid container spacing={3}>
          {currentDeck.flashcards.map((card) => (
            <Grid item xs={12} sm={6} md={3} key={card.id}>
              <ReactCardFlip
                isFlipped={flippedCards[card.id]}
                flipDirection="horizontal"
              >
                {/* 正面与背面卡片 // Front and back of card */}
                {[card.front, card.back].map((text, index) => (
                  <Card
                    key={index}
                    onClick={() => handleFlip(card.id)}
                    sx={{
                      height: 180,
                      width: "180px",
                      position: "relative",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      backgroundColor: index === 1 ? "#E3F2F3" : "#ffffff",
                      color: "#1F2937",
                    }}
                  >
                    <CardContent sx={{ width: "100%" }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          userSelect: "none",
                        }}
                      >
                        {text}
                      </Typography>
                    </CardContent>

                    {/* 卡片设置按钮 // Settings button */}
                    <IconButton
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 4,
                        right: 4,
                        backgroundColor: index === 1 ? "#E3F2F3" : "white",
                        ":hover": {
                          backgroundColor: index === 1 ? "#E3F2F3" : "#e0e0e0",
                        },
                      }}
                      onClick={(e) => {
                        e.stopPropagation(); // 防止触发翻转 // Prevent flip on click
                        handleMenuOpen(e, card.id);
                      }}
                    >
                      <SettingsIcon fontSize="small" />
                    </IconButton>
                  </Card>
                ))}
              </ReactCardFlip>
            </Grid>
          ))}
        </Grid>
      )}

      {/* 卡片菜单：编辑/删除 // Menu for card actions */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            handleEditCard(selectedCardId);
            handleMenuClose();
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleDeleteCard(selectedCardId);
            handleMenuClose();
          }}
        >
          Delete
        </MenuItem>
      </Menu>
    </Container>
  );
}

export default DeckViewPage;
