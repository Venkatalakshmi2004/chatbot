import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  SmartToy as BotIcon,
  Home as HomeIcon,
  Article as BlogIcon,
  ContactMail as ContactIcon,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #e94560 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
          `,
          animation: 'float 6s ease-in-out infinite',
        },
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: 200,
          height: 200,
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
          borderRadius: '50%',
          opacity: 0.1,
          animation: 'pulse 4s ease-in-out infinite',
          '@keyframes pulse': {
            '0%, 100%': { transform: 'scale(1)', opacity: 0.1 },
            '50%': { transform: 'scale(1.1)', opacity: 0.2 },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: 150,
          height: 150,
          background: 'linear-gradient(45deg, #a8e6cf, #ffd3a5)',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          opacity: 0.1,
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />

      {/* Navigation */}
      <Box
        sx={{
          position: 'absolute',
          top: 20,
          left: 20,
          display: 'flex',
          gap: 3,
          zIndex: 10,
        }}
      >
        {[
          { label: 'HOME', icon: <HomeIcon /> },
          { label: 'BLOG', icon: <BlogIcon /> },
          { label: 'CONTACTS', icon: <ContactIcon /> },
        ].map((item, index) => (
          <Typography
            key={index}
            variant="body2"
            sx={{
              color: 'white',
              fontWeight: 600,
              letterSpacing: 2,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              '&:hover': {
                color: '#ff6b6b',
                transition: 'color 0.3s ease',
              },
            }}
          >
            {item.icon}
            {item.label}
          </Typography>
        ))}
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 5 }}>
        <Grid container spacing={4} sx={{ minHeight: '100vh', alignItems: 'center' }}>
          {/* Left Side - Login Form */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                minHeight: '100vh',
                py: 4,
              }}
            >
              {/* Main Title */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
                  fontWeight: 900,
                  color: 'white',
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                  mb: 2,
                  textShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
                  background: 'linear-gradient(45deg, #fff, #ff6b6b, #4ecdc4)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                CHAT BOT
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  mb: 4,
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                Welcome to the future of AI conversation. Experience intelligent, 
                responsive, and engaging chat interactions like never before.
              </Typography>

              {/* Login Form */}
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  maxWidth: 500,
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <LoginIcon sx={{ fontSize: 40, color: '#ff6b6b', mr: 2 }} />
                    <Typography variant="h4" fontWeight="bold" color="white">
                      Welcome Back
                    </Typography>
                  </Box>

                  {error && (
                    <Alert 
                      severity="error" 
                      sx={{ 
                        mb: 3, 
                        background: 'rgba(244, 67, 54, 0.1)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: 'white',
                      }}
                    >
                      {error}
                    </Alert>
                  )}

                  <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      id="email"
                      label="Email Address"
                      name="email"
                      autoComplete="email"
                      autoFocus
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#ff6b6b' }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        mb: 3,
                        '& .MuiOutlinedInput-root': {
                          color: 'white',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#ff6b6b',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#ff6b6b',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(255, 255, 255, 0.7)',
                          '&.Mui-focused': {
                            color: '#ff6b6b',
                          },
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      name="password"
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: '#ff6b6b' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleTogglePassword}
                              edge="end"
                              sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        mb: 4,
                        '& .MuiOutlinedInput-root': {
                          color: 'white',
                          '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#ff6b6b',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#ff6b6b',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(255, 255, 255, 0.7)',
                          '&.Mui-focused': {
                            color: '#ff6b6b',
                          },
                        },
                      }}
                    />
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      disabled={loading}
                      sx={{
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        borderRadius: 2,
                        background: 'linear-gradient(45deg, #ff6b6b 30%, #4ecdc4 90%)',
                        boxShadow: '0 4px 20px rgba(255, 107, 107, 0.4)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #ff5252 30%, #26c6da 90%)',
                          boxShadow: '0 6px 25px rgba(255, 107, 107, 0.6)',
                          transform: 'translateY(-2px)',
                        },
                        '&:disabled': {
                          background: 'rgba(255, 255, 255, 0.2)',
                          color: 'rgba(255, 255, 255, 0.5)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {loading ? <CircularProgress size={24} color="inherit" /> : 'SIGN IN'}
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => navigate('/register')}
                      sx={{
                        mt: 2,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 500,
                        borderRadius: 2,
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        color: 'white',
                        '&:hover': {
                          borderColor: '#ff6b6b',
                          backgroundColor: 'rgba(255, 107, 107, 0.1)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Don't have an account? SIGN UP
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Grid>

          {/* Right Side - Robot Character */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                position: 'relative',
              }}
            >
              {/* Robot Character */}
              <Box
                sx={{
                  position: 'relative',
                  animation: 'float 6s ease-in-out infinite',
                }}
              >
                <BotIcon
                  sx={{
                    fontSize: { xs: 200, md: 300, lg: 400 },
                    color: 'white',
                    filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))',
                  }}
                />
                
                {/* Glowing Eyes */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 20,
                    height: 20,
                    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px #ff6b6b, 0 0 40px #ff6b6b',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: '20%',
                    right: '30%',
                    width: 20,
                    height: 20,
                    background: 'linear-gradient(45deg, #4ecdc4, #ff6b6b)',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px #4ecdc4, 0 0 40px #4ecdc4',
                    animation: 'pulse 2s ease-in-out infinite 0.5s',
                  }}
                />
              </Box>

              {/* Data Visualization Elements */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '10%',
                  right: '10%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                {[1, 2, 3, 4, 5].map((height, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: 4,
                      height: height * 20,
                      background: `linear-gradient(45deg, #ff6b6b, #4ecdc4)`,
                      borderRadius: 2,
                      animation: `pulse ${1 + index * 0.2}s ease-in-out infinite`,
                      opacity: 0.8,
                    }}
                  />
                ))}
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  bottom: '20%',
                  left: '10%',
                  display: 'flex',
                  gap: 1,
                }}
              >
                {[1, 2, 3, 4].map((width, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: width * 15,
                      height: 4,
                      background: `linear-gradient(45deg, #4ecdc4, #ff6b6b)`,
                      borderRadius: 2,
                      animation: `pulse ${1.5 + index * 0.3}s ease-in-out infinite`,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </Box>

              {/* Floating Particles */}
              {[...Array(8)].map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    position: 'absolute',
                    width: 6,
                    height: 6,
                    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                    borderRadius: '50%',
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                    opacity: 0.6,
                  }}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LoginPage;
