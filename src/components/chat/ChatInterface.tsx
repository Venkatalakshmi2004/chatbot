import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  TextField,
  IconButton,
  Paper,
  Typography,
  Avatar,
  CircularProgress,
  Fade,
  Divider,
} from '@mui/material';
import {
  Send as SendIcon,
  Person as PersonIcon,
  SmartToy as BotIcon,
} from '@mui/icons-material';
import { useChat } from '../../contexts/ChatContext';
import { ChatMessage } from '../../types';

const ChatInterface: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const { messages, sendMessage, isLoading, currentChat } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === 'user';
    
    return (
      <Fade in={true} timeout={300}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: isUser ? 'flex-end' : 'flex-start',
            mb: 2,
            px: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              maxWidth: '70%',
              flexDirection: isUser ? 'row-reverse' : 'row',
            }}
          >
            <Avatar
              sx={{
                bgcolor: isUser ? 'primary.main' : 'secondary.main',
                width: 32,
                height: 32,
                mx: 1,
                mt: 0.5,
              }}
            >
              {isUser ? <PersonIcon /> : <BotIcon />}
            </Avatar>
            <Paper
              elevation={2}
              sx={{
                p: 2,
                backgroundColor: isUser ? 'primary.main' : (theme) => 
                  theme.palette.mode === 'dark' ? 'grey.700' : 'grey.100',
                color: isUser ? 'white' : 'text.primary',
                borderRadius: 3,
                borderTopLeftRadius: isUser ? 3 : 0.5,
                borderTopRightRadius: isUser ? 0.5 : 3,
                wordBreak: 'break-word',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  [isUser ? 'right' : 'left']: -8,
                  width: 0,
                  height: 0,
                  borderTop: '8px solid transparent',
                  borderBottom: '8px solid transparent',
                  [isUser ? 'borderLeft' : 'borderRight']: (theme) => 
                    `8px solid ${
                      isUser 
                        ? '#1976d2' 
                        : theme.palette.mode === 'dark' ? '#424242' : '#f5f5f5'
                    }`,
                },
              }}
            >
              <Typography 
                variant="body1" 
                sx={{ 
                  whiteSpace: 'pre-wrap',
                  color: isUser ? 'white' : 'text.primary',
                  fontWeight: isUser ? 400 : 500,
                }}
              >
                {message.content}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 1,
                  opacity: isUser ? 0.7 : 0.8,
                  fontSize: '0.75rem',
                  color: isUser ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary',
                }}
              >
                {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Fade>
    );
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      {/* Header */}
      <Paper
        elevation={1}
        sx={{
          p: 2,
          backgroundColor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="h6" fontWeight="bold" color="text.primary">
          {currentChat?.title || 'Chat Assistant'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {currentChat ? `${currentChat.messages.length} messages` : 'Start a conversation'}
        </Typography>
      </Paper>

      {/* Messages Area */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          py: 2,
          background: (theme) => 
            theme.palette.mode === 'dark' 
              ? 'linear-gradient(180deg, #121212 0%, #1e1e1e 100%)'
              : 'linear-gradient(180deg, #fafafa 0%, #f5f5f5 100%)',
        }}
      >
        {messages.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              textAlign: 'center',
              px: 4,
            }}
          >
            <BotIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2, opacity: 0.7 }} />
            <Typography variant="h5" fontWeight="bold" color="text.primary" gutterBottom>
              Welcome to ChatBot!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400 }}>
              Start a conversation by typing a message below. I'm here to help you with any questions or tasks you might have.
            </Typography>
          </Box>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        )}
        
        {isLoading && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              mb: 2,
              px: 2,
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                maxWidth: '70%',
                flexDirection: 'row',
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'secondary.main',
                  width: 32,
                  height: 32,
                  mx: 1,
                  mt: 0.5,
                }}
              >
                <BotIcon />
              </Avatar>
              <Paper
                elevation={2}
                sx={{
                  p: 2,
                  backgroundColor: (theme) => 
                    theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                  borderRadius: 3,
                  borderTopLeftRadius: 0.5,
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: -8,
                    width: 0,
                    height: 0,
                    borderTop: '8px solid transparent',
                    borderBottom: '8px solid transparent',
                    borderRight: (theme) => 
                      `8px solid ${theme.palette.mode === 'dark' ? '#424242' : '#f5f5f5'}`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {[0, 1, 2].map((index) => (
                      <Box
                        key={index}
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: 'primary.main',
                          animation: 'typing 1.4s infinite ease-in-out',
                          animationDelay: `${index * 0.2}s`,
                          '@keyframes typing': {
                            '0%, 60%, 100%': { 
                              transform: 'translateY(0)',
                              opacity: 0.4,
                            },
                            '30%': { 
                              transform: 'translateY(-8px)',
                              opacity: 1,
                            },
                          },
                        }}
                      />
                    ))}
                  </Box>
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ 
                      fontWeight: 500,
                      fontStyle: 'italic',
                    }}
                  >
                    AI is typing...
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
        )}
        <div ref={messagesEndRef} />
      </Box>

      <Divider />

      {/* Input Area */}
      <Paper
        elevation={3}
        sx={{
          p: 2,
          backgroundColor: 'background.paper',
          borderRadius: 0,
          borderTop: '1px solid',
          borderColor: 'divider',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 1,
            maxWidth: '100%',
          }}
        >
          <TextField
            ref={inputRef}
            fullWidth
            multiline
            maxRows={4}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            variant="outlined"
            disabled={isLoading}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                backgroundColor: 'background.paper',
                color: 'text.primary',
                position: 'relative',
                zIndex: 1,
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
                '&.Mui-focused': {
                  backgroundColor: 'background.paper',
                },
                '& fieldset': {
                  borderColor: 'divider',
                },
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'primary.main',
                },
                '& input': {
                  position: 'relative',
                  zIndex: 2,
                },
              },
              '& .MuiInputLabel-root': {
                color: 'text.secondary',
                '&.Mui-focused': {
                  color: 'primary.main',
                },
              },
            }}
          />
          <IconButton
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              width: 48,
              height: 48,
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
              '&:disabled': {
                backgroundColor: 'grey.300',
                color: 'grey.500',
              },
            }}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Paper>
    </Box>
  );
};

export default ChatInterface;
