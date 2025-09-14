import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  History as HistoryIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  ClearAll as ClearAllIcon,
  Chat as ChatIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { useChat } from '../../contexts/ChatContext';
import { formatDistanceToNow } from 'date-fns';

interface ChildSidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const ChildSidebar: React.FC<ChildSidebarProps> = ({ open, onToggle, onClose }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const { 
    chatHistory, 
    currentChat, 
    createNewChat, 
    selectChat, 
    clearHistory, 
    deleteChat 
  } = useChat();

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleNewChat = () => {
    createNewChat();
    showSnackbar('New chat created!');
  };

  const handleSelectChat = (chatId: string) => {
    selectChat(chatId);
  };

  const handleDeleteChat = (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    deleteChat(chatId);
    showSnackbar('Chat deleted!');
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
      clearHistory();
      showSnackbar('All chat history cleared!');
    }
  };

  return (
    <>
      <Drawer
        variant="permanent"
        anchor="left"
        open={true}
        sx={{
          '& .MuiDrawer-paper': {
            width: isHovered ? 300 : 60,
            background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRight: '1px solid rgba(0, 0, 0, 0.1)',
            ml: '60px', // Offset by parent sidebar width
            transition: 'width 0.3s ease',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1100,
          },
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <HistoryIcon sx={{ mr: isHovered ? 1 : 0, color: 'primary.main' }} />
              {isHovered && (
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  Chat History
                </Typography>
              )}
            </Box>
            {isHovered && (
              <IconButton
                onClick={onToggle}
                size="small"
                sx={{ color: 'text.secondary' }}
              >
                <HistoryIcon />
              </IconButton>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Tooltip title={isHovered ? '' : 'New Chat'} placement="right">
              <IconButton
                onClick={handleNewChat}
                size="small"
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                }}
              >
                <AddIcon />
              </IconButton>
            </Tooltip>
            
            {isHovered && chatHistory.length > 0 && (
              <>
                <Tooltip title="Search Chats">
                  <IconButton
                    onClick={() => setSearchOpen(true)}
                    size="small"
                    sx={{
                      backgroundColor: 'info.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'info.dark',
                      },
                    }}
                  >
                    <SearchIcon />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Filter Chats">
                  <IconButton
                    onClick={() => setFilterOpen(true)}
                    size="small"
                    sx={{
                      backgroundColor: 'warning.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'warning.dark',
                      },
                    }}
                  >
                    <FilterIcon />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Clear All History">
                  <IconButton
                    onClick={handleClearHistory}
                    size="small"
                    sx={{
                      backgroundColor: 'error.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'error.dark',
                      },
                    }}
                  >
                    <ClearAllIcon />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>

          {isHovered && (
            <>
              <Divider sx={{ mb: 2 }} />

              {chatHistory.length === 0 ? (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 4,
                    color: 'text.secondary',
                  }}
                >
                  <ChatIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                  <Typography variant="body2">
                    No chat history yet.
                    <br />
                    Start a new conversation!
                  </Typography>
                </Box>
              ) : (
                <List sx={{ flex: 1, overflow: 'auto' }}>
                  {chatHistory.map((chat) => (
                    <ListItem key={chat.id} disablePadding sx={{ mb: 1 }}>
                      <ListItemButton
                        onClick={() => handleSelectChat(chat.id)}
                        selected={currentChat?.id === chat.id}
                        sx={{
                          borderRadius: 2,
                          mx: 0.5,
                          '&.Mui-selected': {
                            backgroundColor: 'primary.main',
                            color: 'white',
                            '&:hover': {
                              backgroundColor: 'primary.dark',
                            },
                          },
                          '&:hover': {
                            backgroundColor: 'rgba(0, 0, 0, 0.04)',
                          },
                        }}
                      >
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <Typography
                                variant="body2"
                                fontWeight={currentChat?.id === chat.id ? 600 : 500}
                                sx={{
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  flex: 1,
                                  mr: 1,
                                }}
                              >
                                {chat.title}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Chip
                                  label={chat.messages.length}
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.7rem',
                                    backgroundColor: currentChat?.id === chat.id 
                                      ? 'rgba(255, 255, 255, 0.2)' 
                                      : 'rgba(0, 0, 0, 0.1)',
                                    color: currentChat?.id === chat.id 
                                      ? 'white' 
                                      : 'text.secondary',
                                  }}
                                />
                                <IconButton
                                  size="small"
                                  onClick={(e) => handleDeleteChat(e, chat.id)}
                                  sx={{
                                    opacity: 0.7,
                                    '&:hover': {
                                      opacity: 1,
                                      backgroundColor: 'error.main',
                                      color: 'white',
                                    },
                                  }}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Box>
                            </Box>
                          }
                          secondary={
                            <Typography
                              variant="caption"
                              color={currentChat?.id === chat.id ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary'}
                              sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {formatDistanceToNow(chat.updatedAt, { addSuffix: true })}
                            </Typography>
                          }
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              )}
            </>
          )}
        </Box>
      </Drawer>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onClose={() => setSearchOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Search Chats</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Search functionality will be implemented here. You'll be able to search through your chat history by keywords, dates, or other criteria.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSearchOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Filter Dialog */}
      <Dialog open={filterOpen} onClose={() => setFilterOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Filter Chats</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Filter functionality will be implemented here. You'll be able to filter your chat history by date range, message count, or other criteria.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ChildSidebar;
