'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/store'; 
import { 
  Container, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  InputAdornment, 
  IconButton,
  Alert
} from '@mui/material';
import { 
  PersonOutlined, 
  LockOutlined, 
  Visibility, 
  VisibilityOff 
} from '@mui/icons-material';

export interface IUser {
  id: number;
  name: string;
  username: string;
  email?: string;
  role?: string;
  password?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }

    setLoading(true);

    try {
      // 1. ÖZEL ADMİN KONTROLÜ (admin / 123456)
      if (username === 'admin' && password === '123456') {
        const adminUser: IUser = {
          id: 0,
          name: 'Sistem Yöneticisi',
          username: 'admin',
          email: 'admin@gmail.com',
          role: 'admin',
        };

        dispatch(loginSuccess(adminUser as any));
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        localStorage.setItem('userRole', 'admin');

        router.push('/users');
        return;
      }

      // 2. NORMAL KULLANICI VEYA VERİTABANINDAKİ USER KONTROLÜ
      const response = await fetch(`http://localhost:3004/users?username=${username}`);
      
      if (!response.ok) {
        throw new Error('Sunucu hatası oluştu.');
      }

      const users: IUser[] = await response.json();

      if (users && users.length > 0) {
        const user = users[0];

        if (user.password && user.password !== password) {
          setError('Şifre hatalı!');
          setLoading(false);
          return;
        }

        const isAdmin = user.email === 'admin@gmail.com' || user.role === 'admin' || user.username === 'admin' || user.id === 0;
        const role = isAdmin ? 'admin' : 'user';
        const userData = { ...user, role };

        dispatch(loginSuccess(userData as any));
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('userRole', role);

        if (isAdmin) {
          router.push('/users');
        } else {
          router.push(`/users/${user.id}`);
        }
      } else {
        setError('Kullanıcı bulunamadı veya bilgiler hatalı!');
      }
    } catch (err) {
      setError('Giriş yapılırken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  // TextField Stilleri
  const customTextFieldStyles = {
    mb: 2.5,
    '& .MuiInputLabel-root': { 
      color: '#cbd5e1', 
      fontWeight: 500,
      '&.Mui-focused': { color: '#60a5fa' } 
    },
    '& .MuiOutlinedInput-root': {
      color: '#ffffff',
      borderRadius: 2.5,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
      '&:hover fieldset': { borderColor: '#60a5fa' },
      '&.Mui-focused fieldset': { borderColor: '#3b82f6', borderWidth: '2px' },
    },
    '& .MuiInputBase-input::placeholder': { color: '#94a3b8', opacity: 1 }
  };

  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 30%, #1e293b 0%, #0f172a 60%, #020617 100%)',
        px: 2
      }}
    >
      {/* Form Kartı */}
      <Container maxWidth="xs" sx={{ zIndex: 2 }}>
        <Paper 
          elevation={12} 
          sx={{ 
            p: { xs: 3, sm: 4 }, 
            borderRadius: 4, 
            backdropFilter: 'blur(16px)',
            backgroundColor: 'rgba(30, 41, 59, 0.82)', 
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Box 
              sx={{ 
                width: 64, 
                height: 64, 
                borderRadius: '50%', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(96, 165, 250, 0.4)',
                background: 'rgba(59, 130, 246, 0.15)',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
              }}
            >
              <LockOutlined sx={{ fontSize: 32, color: '#60a5fa' }} />
            </Box>
          </Box>

          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#ffffff', mb: 0.5, fontSize: '1.75rem' }}>
            Sisteme Giriş Yap
          </Typography>
          <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3, fontSize: '0.9rem' }}>
            Lütfen kimlik bilgilerinizle oturum açın.
          </Typography>

          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mb: 3, 
                borderRadius: 2, 
                textAlign: 'left',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                color: '#fca5a5',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                '& .MuiAlert-icon': { color: '#f87171' }
              }}
            >
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleLogin} noValidate>
            <TextField
  margin="normal"
  required
  fullWidth // <-- 'W' harfi büyük
  id="username"
  label="Kullanıcı Adı"
  name="username"
  autoComplete="username"
  autoFocus
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  slotProps={{
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <PersonOutlined sx={{ color: '#94a3b8' }} />
        </InputAdornment>
      ),
    },
  }}
  sx={customTextFieldStyles}
/>
            
            <TextField
  margin="normal"
  required
  fullWidth // <-- 'W' harfi büyük
  name="password"
  label="Şifre"
  type={showPassword ? 'text' : 'password'}
  id="password"
  autoComplete="current-password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  slotProps={{
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <LockOutlined sx={{ color: '#94a3b8' }} />
        </InputAdornment>
      ),
      endAdornment: (
        <InputAdornment position="end">
          <IconButton onClick={handleTogglePassword} edge="end" sx={{ color: '#94a3b8' }}>
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      ),
    },
  }}
  sx={customTextFieldStyles}
/>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 2,
                mb: 1,
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 'bold',
                fontSize: '1rem',
                textTransform: 'none',
                background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)',
                boxShadow: '0 4px 20px 0 rgba(59, 130, 246, 0.4)',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  background: 'linear-gradient(90deg, #2563eb 0%, #1e40af 100%)',
                  boxShadow: '0 6px 24px 0 rgba(59, 130, 246, 0.6)',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}