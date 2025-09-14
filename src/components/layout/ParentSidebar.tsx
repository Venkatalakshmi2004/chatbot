import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Info as InfoIcon,
  Person as PersonIcon,
  Email as EmailIcon,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import SettingsDialog from '../settings/SettingsDialog';

interface ParentSidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const ParentSidebar: React.FC<ParentSidebarProps> = ({ open, onToggle, onClose }) => {
  const { user, logout } = useAuth();
  const [isHovered, setIsHovered] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleLogout = () => {
    logout();
    showSnackbar('Successfully logged out!');
  };

  const menuItems = [
    { 
      text: 'Settings', 
      icon: <SettingsIcon />, 
      action: () => setSettingsOpen(true),
      tooltip: 'Manage your preferences and customize the app'
    },
    { 
      text: 'Help & Support', 
      icon: <HelpIcon />, 
      action: () => setHelpOpen(true),
      tooltip: 'Get help and support'
    },
    { 
      text: 'About', 
      icon: <InfoIcon />, 
      action: () => setAboutOpen(true),
      tooltip: 'About this application'
    },
  ];

  return (
    <>
      <Drawer
        variant="permanent"
        anchor="left"
        open={true}
        sx={{
          '& .MuiDrawer-paper': {
            width: isHovered ? 280 : 60,
            background: 'linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)',
            color: 'white',
            borderRight: '1px solid rgba(255, 255, 255, 0.1)',
            transition: 'width 0.3s ease',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1200,
          },
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <IconButton
              onClick={onToggle}
              sx={{ color: 'white', mr: isHovered ? 1 : 0 }}
            >
              <MenuIcon />
            </IconButton>
            {isHovered && (
              <Typography variant="h6" fontWeight="bold" sx={{ opacity: isHovered ? 1 : 0, transition: 'opacity 0.3s ease' }}>
                ChatBot
              </Typography>
            )}
          </Box>
          
          {isHovered && (
            <>
              <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', mb: 2 }} />
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="rgba(255, 255, 255, 0.7)" sx={{ mb: 1 }}>
                  Welcome back,
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {user?.name || 'User'}
                </Typography>
                <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                  {user?.email}
                </Typography>
              </Box>
            </>
          )}
        </Box>

        {isHovered && (
          <>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.2)' }} />

            <List sx={{ flex: 1, pt: 2 }}>
              {menuItems.map((item, index) => (
                <ListItem key={index} disablePadding>
                  <Tooltip title={isHovered ? '' : item.tooltip} placement="right">
                    <ListItemButton
                      onClick={item.action}
                      sx={{
                        mx: 1,
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                        {item.icon}
                      </ListItemIcon>
                      {isHovered && (
                        <ListItemText 
                          primary={item.text}
                          primaryTypographyProps={{
                            fontSize: '0.95rem',
                            fontWeight: 500,
                          }}
                        />
                      )}
                    </ListItemButton>
                  </Tooltip>
                </ListItem>
              ))}
            </List>

            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.2)' }} />

            <Box sx={{ p: 2 }}>
              <Tooltip title={isHovered ? '' : 'Logout'} placement="right">
                <ListItemButton
                  onClick={handleLogout}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                    <LogoutIcon />
                  </ListItemIcon>
                  {isHovered && (
                    <ListItemText 
                      primary="Logout"
                      primaryTypographyProps={{
                        fontSize: '0.95rem',
                        fontWeight: 600,
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </Box>
          </>
        )}
      </Drawer>

      {/* Settings Dialog */}
      <SettingsDialog 
        open={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
      />

      {/* Help Dialog */}
      <Dialog open={helpOpen} onClose={() => setHelpOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Help & Support</DialogTitle>
        <DialogContent>
          <Typography variant="h6" gutterBottom>Getting Started</Typography>
          <Typography variant="body1" paragraph>
            Welcome to ChatBot! Here's how to use the application:
          </Typography>
          <ul>
            <li><strong>Start a new chat:</strong> Click the "+" button in the history sidebar</li>
            <li><strong>Send messages:</strong> Type in the input field and press Enter or click Send</li>
            <li><strong>View history:</strong> Hover over the history sidebar to see your past conversations</li>
            <li><strong>Clear history:</strong> Use the clear button to remove all chat history</li>
          </ul>
          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Features</Typography>
          <ul>
            <li>Real-time AI responses</li>
            <li>Persistent chat history</li>
            <li>Responsive design</li>
            <li>Modern Material-UI interface</li>
          </ul>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHelpOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* About Dialog */}
      <Dialog open={aboutOpen} onClose={() => setAboutOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>About ChatBot</DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h4" color="primary" gutterBottom>🤖</Typography>
            <Typography variant="h5" gutterBottom>ChatBot Application</Typography>
            <Typography variant="body1" color="text.secondary">
              Version 1.0.0
            </Typography>
          </Box>
          <Typography variant="body1" paragraph>
            A modern, ChatGPT-like application built with React, TypeScript, and Material-UI.
            This application demonstrates modern web development practices and provides
            a beautiful, responsive user interface for AI-powered conversations.
          </Typography>
          <Typography variant="h6" gutterBottom>Technologies Used</Typography>
          <Typography variant="body2" color="text.secondary">
            React • TypeScript • Material-UI • React Router • Context API
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAboutOpen(false)}>Close</Button>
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

export default ParentSidebar;
