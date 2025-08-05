// 引入 MUI 组件库 / Import MUI Components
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
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { nanoid } from "nanoid";
import toast from "react-hot-toast";
import SettingsIcon from "@mui/icons-material/Settings";
import Swal from "sweetalert2";

function DeckListPage() {
  const decksInStorage = localStorage.getItem("decks");

  // 初始化 decks 状态 / Initialize state for decks
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  // 新卡组名的输入值 / State for new deck name input
  const [deckName, setDeckName] = useState("");

  // 设置菜单的状态 / State for settings menu
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(null);

  // 编辑对话框的状态 / State for edit dialog
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editedDeckName, setEditedDeckName] = useState("");

  // 打开设置菜单 / Open settings menu
  const handleMenuOpen = (event, deckId) => {
    setAnchorEl(event.currentTarget);
    setSelectedDeckId(deckId);
  };

  // 关闭设置菜单 / Close settings menu
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // 打开编辑对话框 / Open edit dialog
  const handleEditDialogOpen = () => {
    const deck = decks.find((d) => d.id === selectedDeckId);
    if (deck) {
      setEditedDeckName(deck.name);
      setEditDialogOpen(true);
    }
  };

  // 保存编辑结果 / Save edited deck name
  const handleEditSave = () => {
    if (editedDeckName.trim() === "") {
      toast.error("Deck name cannot be empty."); // 提示：卡组名不能为空
      return;
    }

    // 更新 decks / Update decks
    const updatedDecks = decks.map((deck) =>
      deck.id === selectedDeckId ? { ...deck, name: editedDeckName } : deck
    );

    setDecks(updatedDecks); // 更新状态
    localStorage.setItem("decks", JSON.stringify(updatedDecks)); // 保存到本地
    toast.success("Deck name updated!"); // 成功提示
    setEditDialogOpen(false); // 关闭弹窗
    setSelectedDeckId(null); // 清除选中项
  };

  // 添加新卡组 / Add new deck
  const handleAddDeck = () => {
    if (deckName.trim() === "") {
      toast.error("Please enter a deck name."); // 卡组名不能为空
      return;
    }

    const newDeck = {
      id: nanoid(), // 唯一 ID / Unique ID
      name: deckName,
      flashcards: [], // 初始卡片为空 / Initial flashcard list
    };

    const updatedDecks = [...decks, newDeck]; // 添加到 decks
    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks)); // 存储到本地
    toast.success("Deck created!"); // 创建成功提示
    setDeckName(""); // 清空输入框
  };

  // 删除卡组 / Delete deck
  const handleDelete = (id) => {
    if (!id) return;

    // 弹出确认框 / Show confirmation dialog
    Swal.fire({
      title: "Are you sure?", // 确认标题
      text: "This deck will be permanently deleted.", // 提示文字
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedDecks = decks.filter((deck) => deck.id !== id);
        setDecks(updatedDecks);
        localStorage.setItem("decks", JSON.stringify(updatedDecks)); // 更新本地数据
        toast.success("Deck deleted!"); // 删除成功提示
        setSelectedDeckId(null);
      }
    });
  };

  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      {/* 页面标题 / Page Title */}
      <Typography variant="h3" gutterBottom>
        My Flashcard Decks
      </Typography>

      {/* 创建卡组输入表单 / Form to create a new deck */}
      <Box
        component="form"
        sx={{ display: "flex", gap: 2, mb: 4 }}
        onSubmit={(e) => {
          e.preventDefault();
          handleAddDeck();
        }}
      >
        <TextField
          fullWidth
          label="New Deck Name" // 标签：新卡组名
          value={deckName}
          onChange={(e) => setDeckName(e.target.value)}
        />
        <Button
          variant="contained"
          onClick={handleAddDeck}
          sx={{ backgroundColor: " #4F9DA6" }}
        >
          Add
        </Button>
      </Box>

      {/* 显示卡组列表或无数据提示 / Display deck list or message */}
      {decks.length === 0 ? (
        <Typography>No decks yet. Start by creating one!</Typography>
      ) : (
        <Grid container spacing={3}>
          {decks.map((deck) => (
            <Grid item xs={12} sm={6} key={deck.id}>
              <Card>
                <CardContent>
                  {/* 卡组标题和设置按钮 / Deck name and settings */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      {deck.name}
                    </Typography>
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, deck.id)}
                      sx={{ color: "#1F2937" }}
                    >
                      <SettingsIcon />
                    </IconButton>
                  </Box>
                  {/* 卡片数量 / Flashcard count */}
                  <Typography variant="body2" color="text.secondary">
                    {deck.flashcards.length} card(s)
                  </Typography>

                  {/* 查看和添加按钮 / View & Add Card buttons */}
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}`}
                      variant="outlined"
                      sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
                    >
                      View Deck
                    </Button>
                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}/add`}
                      variant="contained"
                      sx={{ backgroundColor: " #4F9DA6" }}
                    >
                      Add Card
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* 设置菜单：编辑 & 删除 / Settings Menu: Edit & Delete */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            handleEditDialogOpen(); // 打开编辑对话框
            handleMenuClose(); // 关闭菜单
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleDelete(selectedDeckId); // 执行删除
            handleMenuClose(); // 关闭菜单
          }}
        >
          Delete
        </MenuItem>
      </Menu>

      {/* 编辑弹窗 / Edit Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Edit Deck Name</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Deck Name"
            value={editedDeckName}
            onChange={(e) => setEditedDeckName(e.target.value)}
            autoFocus
            margin="dense"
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
            onClick={handleEditSave}
            variant="contained"
            sx={{ backgroundColor: " #4F9DA6" }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

// 导出组件 / Export component
export default DeckListPage;
