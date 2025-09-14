import React, { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  History as HistoryIcon,
} from '@mui/icons-material';
import ParentSidebar from './ParentSidebar';
import ChildSidebar from './ChildSidebar';
import ChatInterface from '../chat/ChatInterface';

const MainLayout: React.FC = () => {
  const [parentSidebarOpen, setParentSidebarOpen] = useState(false);
  const [childSidebarOpen, setChildSidebarOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleParentSidebarToggle = () => {
    setParentSidebarOpen(!parentSidebarOpen);
  };

  const handleChildSidebarToggle = () => {
    setChildSidebarOpen(!childSidebarOpen);
  };

  const handleParentSidebarClose = () => {
    setParentSidebarOpen(false);
  };

  const handleChildSidebarClose = () => {
    setChildSidebarOpen(false);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Parent Sidebar */}
      <ParentSidebar
        open={parentSidebarOpen}
        onToggle={handleParentSidebarToggle}
        onClose={handleParentSidebarClose}
      />

      {/* Child Sidebar */}
      <ChildSidebar
        open={childSidebarOpen}
        onToggle={handleChildSidebarToggle}
        onClose={handleChildSidebarClose}
      />

      {/* Main Content Area */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          ml: { xs: '60px', md: '60px' }, // Always offset by parent sidebar width
          transition: 'margin-left 0.3s ease',
        }}
      >
        {/* Top App Bar */}
        <AppBar
          position="static"
          elevation={1}
          sx={{
            backgroundColor: 'white',
            color: 'text.primary',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
          }}
        >
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleParentSidebarToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            
            <IconButton
              color="inherit"
              aria-label="history"
              onClick={handleChildSidebarToggle}
              sx={{ mr: 2 }}
            >
              <HistoryIcon />
            </IconButton>

            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              AI Chat Assistant
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Chat Interface */}
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <ChatInterface />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
