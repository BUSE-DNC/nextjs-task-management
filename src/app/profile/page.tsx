'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Avatar, 
  Chip, 
  Button, 
  CircularProgress,
  Divider,
  useTheme
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import { logoutSuccess } from '@/store/store'; // Kendi store yoluna göre gerekirse güncelle

interface IUser {
  id: number | string;
  name?: string;
  username: string;
  email?: string;
  role?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const theme = useTheme(); // MUI tema renklerine erişim
  const isDark = theme.palette.mode === 'dark';

  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const storedRole = localStorage.getItem('userRole');

    if (!storedUser) {
      router.replace('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser({
        ...parsedUser,
        role: storedRole || parsedUser.role || 'user'
      });
    } catch {
      router.replace('/login');
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    dispatch(logoutSuccess());
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    router.replace('/login');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) return null;

  const isAdmin = user.role === 'admin' || user.username === 'admin' || user.id === 0;

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      {/* Sayfa Başlığı */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
          Kullanıcı Profili
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1rem' }}>
          Hesap bilgilerinizi ve sistem yetkilerinizi buradan görüntüleyebilirsiniz.
        </Typography>
      </Box>

      {/* Profil Kartı */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)',
          boxShadow: isDark ? '0 12px 32px rgba(0, 0, 0, 0.4)' : '0 12px 32px rgba(0, 0, 0, 0.06)',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '240px 1fr' },
          gap: 4,
          alignItems: 'center'
        }}
      >
        {/* Sol Kolon: Avatar ve İsim / Rol */}
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center',
            borderRight: { md: `1px solid ${theme.palette.divider}` },
            pr: { md: 4 }
          }}
        >
          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: isAdmin ? '#2563eb' : '#3b82f6',
              fontSize: '2.5rem',
              fontWeight: 'bold',
              boxShadow: '0 8px 20px rgba(59, 130, 246, 0.35)',
              mb: 2
            }}
          >
            {user.name ? user.name.charAt(0).toUpperCase() : user.username.charAt(0).toUpperCase()}
          </Avatar>

          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', mb: 1, wordBreak: 'break-word' }}>
            {user.name || user.username}
          </Typography>

          <Chip
            icon={isAdmin ? <AdminPanelSettingsIcon sx={{ fontSize: '18px !important', color: isDark ? '#60a5fa !important' : '#1d4ed8 !important' }} /> : <PersonIcon sx={{ fontSize: '18px !important', color: isDark ? '#cbd5e1 !important' : '#475569 !important' }} />}
            label={isAdmin ? 'Yönetici (Admin)' : 'Standart Kullanıcı'}
            size="small"
            sx={{
              bgcolor: isAdmin ? (isDark ? 'rgba(37, 99, 235, 0.25)' : 'rgba(37, 99, 235, 0.12)') : (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'),
              color: isAdmin ? (isDark ? '#93c5fd' : '#1e40af') : 'text.primary',
              fontWeight: 600,
              fontSize: '0.82rem',
              px: 1,
              py: 1.8,
              borderRadius: 2,
              border: '1px solid',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)'
            }}
          />
        </Box>

        {/* Sağ Kolon: Detay Bilgileri & Aksiyon */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          {/* Kullanıcı Adı */}
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', mb: 0.5 }}>
              Kullanıcı Adı
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 600, fontSize: '1.1rem' }}>
              @{user.username}
            </Typography>
          </Box>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* E-posta Adresi */}
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', mb: 0.5 }}>
              E-posta Adresi
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 600, fontSize: '1.1rem' }}>
              {user.email || 'Belirtilmemiş'}
            </Typography>
          </Box>

          <Divider sx={{ borderColor: 'divider' }} />

          {/* Oturum Durumu */}
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', mb: 0.5 }}>
              Oturum Durumu
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981', boxShadow: '0 0 10px #10b981' }} />
              <Typography variant="body1" sx={{ color: '#10b981', fontWeight: 700, fontSize: '1rem' }}>
                Aktif Oturum
              </Typography>
            </Box>
          </Box>

          {/* Çıkış Yap Butonu */}
          <Box sx={{ pt: 1, display: 'flex', justifyContent: { xs: 'stretch', sm: 'flex-end' } }}>
            <Button
              variant="contained"
              color="error"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                bgcolor: '#dc2626',
                '&:hover': { bgcolor: '#b91c1c' },
                borderRadius: 2.5,
                px: 3,
                py: 1.2,
                fontWeight: 'bold',
                textTransform: 'none',
                boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)'
              }}
            >
              Sistemden Çıkış Yap
            </Button>
          </Box>

        </Box>
      </Paper>
    </Container>
  );
}