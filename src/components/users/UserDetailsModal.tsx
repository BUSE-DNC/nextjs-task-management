'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  TextField,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Divider,
  Alert,
  IconButton
} from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';
import CloseIcon from '@mui/icons-material/Close';

export interface IUser {
  id?: number;
  name: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  website?: string;
  address?: {
    street?: string;
    suite?: string;
    city?: string;
    zipcode?: string;
  };
  company?: {
    name?: string;
  };
  adminPermissions?: {
    canDeleteUsers: boolean;
    canManageRoles: boolean;
  };
}

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  onUserAdded: (user: IUser) => void;
}

const initialFormState = {
  name: '',
  username: '',
  email: '',
  phone: '',
  website: '',
  street: '',
  suite: '',
  city: '',
  zipcode: '',
  companyName: ''
};

export default function UserAddModal({ open, onClose, onUserAdded }: UserModalProps) {
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [formData, setFormData] = useState(initialFormState);
  const [permissions, setPermissions] = useState({
    canDeleteUsers: false,
    canManageRoles: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setRole('user');
    setPermissions({ canDeleteUsers: false, canManageRoles: false });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.email.trim()) {
      alert('Kullanıcı adı ve E-posta alanları zorunludur!');
      return;
    }

    const newUser: IUser = {
      id: Date.now(),
      name: formData.name,
      username: formData.username,
      email: formData.email,
      role: role,
      phone: formData.phone,
      website: formData.website,
      address: {
        street: formData.street,
        suite: formData.suite,
        city: formData.city,
        zipcode: formData.zipcode
      },
      company: {
        name: formData.companyName
      },
      ...(role === 'admin' && { adminPermissions: permissions })
    };

    onUserAdded(newUser);
    handleClose();
  };

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      color: '#f9fafb',
      backgroundColor: 'rgba(17, 24, 39, 0.6)',
      transition: 'all 0.2s ease-in-out',
      '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.15)' },
      '&:hover fieldset': { borderColor: '#3b82f6' },
      '&.Mui-focused fieldset': { borderColor: '#3b82f6', borderWidth: '1.5px' }
    },
    '& .MuiInputLabel-root': { color: '#9ca3af', fontSize: '0.875rem' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#3b82f6' }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#111827',
            backgroundImage: 'none',
            color: '#f9fafb',
            borderRadius: 3,
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }
        }
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)', pb: 2, pt: 2.5, px: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
              Yeni Kullanıcı Ekle
            </Typography>
            <Chip
              icon={role === 'admin' ? <AdminPanelSettingsIcon sx={{ color: '#60a5fa !important' }} /> : <PersonIcon sx={{ color: '#9ca3af !important' }} />}
              label={role === 'admin' ? 'ADMIN HESABI' : 'STANDART KULLANICI'}
              size="small"
              sx={{
                backgroundColor: role === 'admin' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(156, 163, 175, 0.15)',
                color: role === 'admin' ? '#60a5fa' : '#d1d5db',
                fontWeight: 700,
                border: `1px solid ${role === 'admin' ? 'rgba(59, 130, 246, 0.4)' : 'rgba(156, 163, 175, 0.3)'}`
              }}
            />
          </Box>
          <IconButton onClick={handleClose} sx={{ color: '#9ca3af', '&:hover': { color: '#f3f4f6' } }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </DialogTitle>

      <form onSubmit={handleSave}>
        <DialogContent sx={{ p: 3, maxHeight: '75vh', overflowY: 'auto' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            
            {/* ROL SEÇİM ALANI */}
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.02)', p: 2, borderRadius: 2.5, border: '1px solid rgba(255,255,255,0.06)' }}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ color: '#9ca3af', '&.Mui-focused': { color: '#3b82f6' } }}>Kullanıcı Rolü</InputLabel>
                <Select
                  value={role}
                  label="Kullanıcı Rolü"
                  onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                  sx={{
                    color: 'white',
                    borderRadius: 2,
                    '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.15)' },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' },
                    '.MuiSvgIcon-root': { color: '#9ca3af' }
                  }}
                >
                  <MenuItem value="user">Standart Kullanıcı</MenuItem>
                  <MenuItem value="admin">Sistem Yöneticisi (Admin)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* ADMIN ÖZEL YETKİ ALANI */}
            {role === 'admin' && (
              <Alert 
                icon={<SecurityIcon fontSize="inherit" />} 
                severity="info" 
                sx={{ 
                  backgroundColor: 'rgba(59, 130, 246, 0.12)', 
                  color: '#93c5fd', 
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: 2,
                  '.MuiAlert-icon': { color: '#60a5fa' }
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Yönetici Yetki Ayarları
                </Typography>
                <Box sx={{ mt: 1, display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={permissions.canDeleteUsers} 
                        onChange={(e) => setPermissions({ ...permissions, canDeleteUsers: e.target.checked })} 
                        color="primary" 
                      />
                    }
                    label={<Typography variant="body2" sx={{ color: '#e5e7eb' }}>Kullanıcı Silme Yetkisi</Typography>}
                  />
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={permissions.canManageRoles} 
                        onChange={(e) => setPermissions({ ...permissions, canManageRoles: e.target.checked })} 
                        color="primary" 
                      />
                    }
                    label={<Typography variant="body2" sx={{ color: '#e5e7eb' }}>Rol Yönetim Yetkisi</Typography>}
                  />
                </Box>
              </Alert>
            )}

            {/* 1. TEMEL BİLGİLER */}
            <Typography variant="caption" sx={{ color: '#3b82f6', fontWeight: 700, letterSpacing: '0.05em' }}>
              1. TEMEL BİLGİLER
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth label="Ad Soyad" name="name" value={formData.name} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth required label="Kullanıcı Adı" name="username" value={formData.username} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth required type="email" label="E-posta" name="email" value={formData.email} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth label="Telefon" name="phone" value={formData.phone} onChange={handleChange} sx={textFieldStyles} />
              </Box>
            </Box>

            {/* 2. ADRES VE DETAYLAR */}
            <Typography variant="caption" sx={{ color: '#3b82f6', fontWeight: 700, letterSpacing: '0.05em' }}>
              2. ADRES VE DETAYLAR
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth label="Sokak / Cadde" name="street" value={formData.street} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(50% - 8px)', minWidth: '240px' }}>
                <TextField fullWidth label="Daire / Apt" name="suite" value={formData.suite} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(33.333% - 11px)', minWidth: '180px' }}>
                <TextField fullWidth label="Şehir" name="city" value={formData.city} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(33.333% - 11px)', minWidth: '180px' }}>
                <TextField fullWidth label="Posta Kodu" name="zipcode" value={formData.zipcode} onChange={handleChange} sx={textFieldStyles} />
              </Box>
              <Box sx={{ flex: '1 1 calc(33.333% - 11px)', minWidth: '180px' }}>
                <TextField fullWidth label="Şirket Adı" name="companyName" value={formData.companyName} onChange={handleChange} sx={textFieldStyles} />
              </Box>
            </Box>

          </Box>
        </DialogContent>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={handleClose} sx={{ color: '#9ca3af', textTransform: 'none', fontWeight: 600 }}>
            İptal
          </Button>
          <Button 
            type="submit"
            variant="contained" 
            sx={{ 
              backgroundColor: role === 'admin' ? '#2563eb' : '#3b82f6', 
              borderRadius: 2, 
              px: 3, 
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': { backgroundColor: role === 'admin' ? '#1d4ed8' : '#2563eb' }
            }}
          >
            Kaydet ve Ekle
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}