import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Switch,
  FormControlLabel,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Close as CloseIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Refresh as RefreshIcon,
  Palette as PaletteIcon,
  TextFields as TextFieldsIcon,
  Language as LanguageIcon,
  Notifications as NotificationsIcon,
  Chat as ChatIcon,
  Security as SecurityIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  AutoMode as AutoModeIcon,
} from '@mui/icons-material';
import { useSettings } from '../../contexts/SettingsContext';
import { useTheme } from '../../contexts/ThemeContext';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

const SettingsDialog: React.FC<SettingsDialogProps> = ({ open, onClose }) => {
  const { settings, updateSetting, updateNestedSetting, resetSettings, exportSettings, importSettings } = useSettings();
  const { mode, setTheme } = useTheme();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleThemeChange = (theme: 'light' | 'dark' | 'auto') => {
    updateSetting('theme', theme);
    if (theme !== 'auto') {
      setTheme(theme);
    }
    showSnackbar(`Theme changed to ${theme}`);
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateSetting('fontSize', fontSize);
    showSnackbar(`Font size changed to ${fontSize}`);
  };

  const handleLanguageChange = (language: 'en' | 'es' | 'fr' | 'de') => {
    updateSetting('language', language);
    showSnackbar(`Language changed to ${language}`);
  };

  const handleNotificationChange = (key: keyof typeof settings.notifications, value: boolean) => {
    updateNestedSetting('notifications', key, value);
    showSnackbar(`${key} notifications ${value ? 'enabled' : 'disabled'}`);
  };

  const handleChatSettingChange = (key: keyof typeof settings.chat, value: any) => {
    updateNestedSetting('chat', key, value);
    showSnackbar(`${key} setting updated`);
  };

  const handlePrivacyChange = (key: keyof typeof settings.privacy, value: boolean) => {
    updateNestedSetting('privacy', key, value);
    showSnackbar(`${key} ${value ? 'enabled' : 'disabled'}`);
  };

  const handleExport = () => {
    exportSettings();
    showSnackbar('Settings exported successfully!');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedSettings = JSON.parse(e.target?.result as string);
          importSettings(importedSettings);
          showSnackbar('Settings imported successfully!');
        } catch (error) {
          showSnackbar('Failed to import settings. Invalid file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      resetSettings();
      showSnackbar('Settings reset to default!');
    }
  };

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'light': return <LightModeIcon />;
      case 'dark': return <DarkModeIcon />;
      case 'auto': return <AutoModeIcon />;
      default: return <AutoModeIcon />;
    }
  };

  const getFontSizeValue = (fontSize: string) => {
    switch (fontSize) {
      case 'small': return 12;
      case 'medium': return 14;
      case 'large': return 16;
      default: return 14;
    }
  };

  const getLanguageName = (code: string) => {
    const languages = {
      en: 'English',
      es: 'Español',
      fr: 'Français',
      de: 'Deutsch',
    };
    return languages[code as keyof typeof languages] || 'English';
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h5" fontWeight="bold">
              Settings
            </Typography>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Appearance Settings */}
            <Card>
              <CardHeader
                avatar={<PaletteIcon color="primary" />}
                title="Appearance"
                subheader="Customize the look and feel of the application"
              />
              <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {/* Theme Selection */}
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Theme
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {(['light', 'dark', 'auto'] as const).map((theme) => (
                        <Chip
                          key={theme}
                          icon={getThemeIcon(theme)}
                          label={theme.charAt(0).toUpperCase() + theme.slice(1)}
                          onClick={() => handleThemeChange(theme)}
                          color={settings.theme === theme ? 'primary' : 'default'}
                          variant={settings.theme === theme ? 'filled' : 'outlined'}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Font Size */}
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Font Size
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {(['small', 'medium', 'large'] as const).map((size) => (
                        <Chip
                          key={size}
                          icon={<TextFieldsIcon />}
                          label={size.charAt(0).toUpperCase() + size.slice(1)}
                          onClick={() => handleFontSizeChange(size)}
                          color={settings.fontSize === size ? 'primary' : 'default'}
                          variant={settings.fontSize === size ? 'filled' : 'outlined'}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Language */}
                  <Box>
                    <FormControl fullWidth>
                      <InputLabel>Language</InputLabel>
                      <Select
                        value={settings.language}
                        onChange={(e) => handleLanguageChange(e.target.value as any)}
                        label="Language"
                      >
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="es">Español</MenuItem>
                        <MenuItem value="fr">Français</MenuItem>
                        <MenuItem value="de">Deutsch</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Notifications Settings */}
            <Card>
              <CardHeader
                avatar={<NotificationsIcon color="primary" />}
                title="Notifications"
                subheader="Manage your notification preferences"
              />
              <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.notifications.email}
                        onChange={(e) => handleNotificationChange('email', e.target.checked)}
                      />
                    }
                    label="Email Notifications"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.notifications.push}
                        onChange={(e) => handleNotificationChange('push', e.target.checked)}
                      />
                    }
                    label="Push Notifications"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.notifications.sound}
                        onChange={(e) => handleNotificationChange('sound', e.target.checked)}
                      />
                    }
                    label="Sound Notifications"
                  />
                </Box>
              </CardContent>
            </Card>

            {/* Chat Settings */}
            <Card>
              <CardHeader
                avatar={<ChatIcon color="primary" />}
                title="Chat Preferences"
                subheader="Customize your chat experience"
              />
              <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.chat.autoSave}
                        onChange={(e) => handleChatSettingChange('autoSave', e.target.checked)}
                      />
                    }
                    label="Auto-save conversations"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.chat.showTimestamps}
                        onChange={(e) => handleChatSettingChange('showTimestamps', e.target.checked)}
                      />
                    }
                    label="Show message timestamps"
                  />
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Message Limit: {settings.chat.messageLimit}
                    </Typography>
                    <Slider
                      value={settings.chat.messageLimit}
                      onChange={(_, value) => handleChatSettingChange('messageLimit', value)}
                      min={100}
                      max={5000}
                      step={100}
                      marks={[
                        { value: 100, label: '100' },
                        { value: 1000, label: '1K' },
                        { value: 5000, label: '5K' },
                      ]}
                    />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      AI Response Delay: {settings.chat.aiResponseDelay}ms
                    </Typography>
                    <Slider
                      value={settings.chat.aiResponseDelay}
                      onChange={(_, value) => handleChatSettingChange('aiResponseDelay', value)}
                      min={500}
                      max={5000}
                      step={100}
                      marks={[
                        { value: 500, label: '0.5s' },
                        { value: 2000, label: '2s' },
                        { value: 5000, label: '5s' },
                      ]}
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card>
              <CardHeader
                avatar={<SecurityIcon color="primary" />}
                title="Privacy & Security"
                subheader="Control your data and privacy"
              />
              <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.privacy.saveHistory}
                        onChange={(e) => handlePrivacyChange('saveHistory', e.target.checked)}
                      />
                    }
                    label="Save chat history locally"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.privacy.analytics}
                        onChange={(e) => handlePrivacyChange('analytics', e.target.checked)}
                      />
                    }
                    label="Allow usage analytics"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.privacy.crashReports}
                        onChange={(e) => handlePrivacyChange('crashReports', e.target.checked)}
                      />
                    }
                    label="Send crash reports"
                  />
                </Box>
              </CardContent>
            </Card>

            {/* Data Management */}
            <Card>
              <CardHeader
                title="Data Management"
                subheader="Export, import, or reset your settings"
              />
              <CardContent>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    startIcon={<DownloadIcon />}
                    onClick={handleExport}
                    variant="outlined"
                  >
                    Export Settings
                  </Button>
                  <Button
                    component="label"
                    startIcon={<UploadIcon />}
                    variant="outlined"
                  >
                    Import Settings
                    <input
                      type="file"
                      accept=".json"
                      hidden
                      onChange={handleImport}
                    />
                  </Button>
                  <Button
                    startIcon={<RefreshIcon />}
                    onClick={handleReset}
                    variant="outlined"
                    color="warning"
                  >
                    Reset to Default
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>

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

export default SettingsDialog;
