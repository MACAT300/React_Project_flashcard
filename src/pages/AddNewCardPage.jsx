// 引入所需的 MUI 组件
// Import required MUI components
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate, useParams } from "react-router";
import { useState } from "react";
import { nanoid } from "nanoid";
import toast from "react-hot-toast";

function AddNewCardPage() {
  // 获取当前 URL 中的 deckId 参数
  // Get deckId from URL params
  const { deckId } = useParams();

  // 创建导航函数用于跳转页面
  // Create navigation function
  const navigate = useNavigate();

  // 从本地存储读取卡组数据
  // Get decks from localStorage
  const decksInStorage = localStorage.getItem("decks");
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  // 查找当前卡组对象
  // Find the current deck by ID
  const currentDeck = decks.find((deck) => deck.id === deckId);

  // 表单状态：正面、背面、卡片状态
  // Form state: front side, back side, and status
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [status, setStatus] = useState("new"); // 默认状态为 new

  // 处理保存新卡片的函数
  // Handle adding a new card
  const handleAddCard = () => {
    if (front.trim() === "" || back.trim() === "") {
      alert("Please fill in both sides."); // 两面都不能为空
      return;
    }

    // 创建新卡片对象
    // Create new card object
    const newCard = {
      id: nanoid(),
      front,
      back,
      status,
    };

    // 更新卡组列表，将新卡片添加到当前卡组
    // Update the current deck with the new card
    const updatedDecks = decks.map((deck) =>
      deck.id === deckId
        ? { ...deck, flashcards: [...deck.flashcards, newCard] }
        : deck
    );

    // 更新状态和本地存储
    // Update state and localStorage
    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks));

    // 显示成功提示，清空表单，返回卡组页面
    // Show success toast, clear form, navigate back
    toast.success("Card added successfully!");
    setFront("");
    setBack("");
    setStatus("new");
    navigate(`/deck/${deckId}`);
  };

  // 如果找不到当前卡组，显示错误信息
  // Show error if deck is not found
  if (!currentDeck) {
    return (
      <Container maxWidth="md" sx={{ py: "60px" }}>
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

  // 渲染添加卡片的表单界面
  // Render the form to add a new flashcard
  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      <Typography variant="h4" gutterBottom>
        Add New Card to <b>{currentDeck.name}</b>
      </Typography>

      <Paper elevation={3} sx={{ p: "20px" }}>
        {/* 卡片正面输入框 / Front text input */}
        <TextField
          fullWidth
          label="Front (Word)"
          value={front}
          onChange={(e) => setFront(e.target.value)}
        />
        {/* 卡片背面输入框 / Back text input */}
        <TextField
          fullWidth
          label="Back (Translation)"
          value={back}
          sx={{ mt: 2 }}
          onChange={(e) => setBack(e.target.value)}
        />

        {/* 操作按钮区域 / Action buttons */}
        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}
        >
          {/* 保存按钮 / Save card */}
          <Button
            color="primary"
            variant="contained"
            onClick={handleAddCard}
            sx={{ backgroundColor: "#4F9DA6" }}
          >
            Save Card
          </Button>
          {/* 取消并返回按钮 / Cancel button */}
          <Button
            component={RouterLink}
            to="/"
            variant="outlined"
            sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
          >
            Cancel
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

// 导出组件
// Export component
export default AddNewCardPage;
