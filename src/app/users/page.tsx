'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Box, 
  CircularProgress, 
  Container, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Button, 
  Avatar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Divider,
  Snackbar,
  Alert,
  Checkbox,
  FormControlLabel
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';

export interface IUser {
  id: number | string;
  name: string;
  username: string;
  email: string;
  password?: string;
  role?: string;
  phone?: string;
  website?: string;
  address?: {
    street?: string;
    suite?: string;
    city?: string;
    zipcode?: string;
    geo?: { lat?: string; lng?: string; };
  };
  company?: {
    name?: string;
    catchPhrase?: string;
    bs?: string;
  };
}

const getInitialUserState = () => ({
  name: '',
  username: '',
  email: '',
  password: '',
  role: 'user',
  phone: '',
  website: '',
  address: { 
    street: '', 
    suite: '', 
    city: '', 
    zipcode: '', 
    geo: { lat: '0', lng: '0' } 
  },
  company: { name: '', catchPhrase: '', bs: '' }
});

export default function UsersListPage() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [currentUserId, setCurrentUserId] = useState<number | string | null>(null);
  const [users, setUsers] = useState<IUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState<boolean>(true);

  const [openAddModal, setOpenAddModal] = useState<boolean>(false);
  const [newUser, setNewUser] = useState(getInitialUserState());
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [userToDelete, setUserToDelete] = useState<IUser | null>(null);

  const [toast, setToast] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const storedRole = localStorage.getItem('userRole');

    if (!storedUser) {
      router.replace('/login');
      return;
    }

    try {
      const user = JSON.parse(storedUser);
      setCurrentUserId(user.id);

      const isAdmin = storedRole === 'admin' || user.role === 'admin';

      if (!isAdmin) {
        router.replace(`/users/${user.id}`);
      } else {
        setIsAuthorized(true);
        fetchUsers();
      }
    } catch {
      router.replace('/login');
    }
  }, [router]);

  const showToast = (message: string, severity: 'success' | 'error') => {
    setToast({ open: true, message, severity });
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:3004/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else {
        showToast('Kullanıcı listesi alınamadı.', 'error');
      }
    } catch {
      showToast('Sunucu ile bağlantı kurulamadı.', 'error');
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleCloseAddModal = () => {
    setOpenAddModal(false);
    setNewUser(getInitialUserState());
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.username.trim()) return;

    try {
      const response = await fetch('http://localhost:3004/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });

      if (response.ok) {
        const addedUser = await response.json();
        setUsers((prev) => [...prev, addedUser]);
        handleCloseAddModal();
        showToast(`Yeni ${newUser.role === 'admin' ? 'Admin' : 'Kullanıcı'} başarıyla eklendi.`, 'success');
      } else {
        showToast('Ekleme işlemi başarısız.', 'error');
      }
    } catch {
      showToast('Sunucu hatası oluştu.', 'error');
    }
  };

  const handleOpenDeleteModal = (user: IUser) => {
    // Aktif oturumdaki kullanıcı kendini silemez
    if (String(user.id) === String(currentUserId)) {
      showToast('Kendi hesabınızı bu panelden silemezsiniz!', 'error');
      return;
    }

    // Admin rolündeki diğer kullanıcıların silinmesini engelleme
    if (user.role === 'admin') {
      showToast('Admin rolündeki kullanıcılar silinemez!', 'error');
      return;
    }

    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;

    try {
      const response = await fetch(`http://localhost:3004/users/${userToDelete.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUsers((prev) => prev.filter((u) => String(u.id) !== String(userToDelete.id)));
        showToast('Kullanıcı silindi.', 'success');
      } else {
        showToast('Silme işlemi başarısız.', 'error');
      }
    } catch {
      showToast('Silme işlemi sırasında hata oluştu.', 'error');
    } finally {
      setDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  if (!isAuthorized) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      color: 'text.primary',
      backgroundColor: 'action.hover',
      '& fieldset': { borderColor: 'divider' },
      '&:hover fieldset': { borderColor: 'primary.main' },
      '&.Mui-focused fieldset': { borderColor: 'primary.main' }
    },
    '& .MuiInputLabel-root': { color: 'text.secondary' },
    '& .MuiInputLabel-root.Mui-focused': { color: 'primary.main' }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
            Kullanıcı & Admin Yönetimi
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Sistemdeki admin ve standart kullanıcı hesaplarını buradan yönetebilirsiniz.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAddModal(true)}
          sx={{
            background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)',
            fontWeight: 'bold',
            borderRadius: 2.5,
            px: 3,
            py: 1,
            textTransform: 'none',
            boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
          }}
        >
          Yeni Hesap Ekle
        </Button>
      </Box>

      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: 3, 
          backgroundColor: 'background.paper', 
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: 3
        }}
      >
        {loadingUsers ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <CircularProgress size={30} />
          </Box>
        ) : (
          <Table>
            <TableHead sx={{ backgroundColor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold' }}>KULLANICI</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold' }}>KULLANICI ADI</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold' }}>E-POSTA</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold' }}>ROL</TableCell>
                <TableCell align="right" sx={{ color: 'text.secondary', fontWeight: 'bold' }}>EYLEM</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => {
                const isAdminRole = u.role === 'admin';
                const isCurrentUser = String(u.id) === String(currentUserId);

                return (
                  <TableRow 
                    key={u.id}
                    sx={{ 
                      '&:last-child td, &:last-child th': { border: 0 },
                      '&:hover': { backgroundColor: 'action.hover' }
                    }}
                  >
                    <TableCell sx={{ color: 'text.primary', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: isAdminRole ? 'primary.main' : 'text.disabled', width: 38, height: 38 }}>
                        {u.name ? u.name.charAt(0).toUpperCase() : u.username ? u.username.charAt(0).toUpperCase() : '?'}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                          {u.name || u.username}
                        </Typography>
                        {isCurrentUser && (
                          <Typography variant="caption" sx={{ color: 'primary.main', display: 'block', fontWeight: 'bold' }}>
                            (Siz - Aktif Oturum)
                          </Typography>
                        )}
                      </Box>
                    </TableCell>

                    <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      @{u.username}
                    </TableCell>

                    <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {u.email || '-'}
                    </TableCell>

                    <TableCell>
                      <Chip 
                        icon={isAdminRole ? <AdminPanelSettingsIcon sx={{ fontSize: '16px !important', color: 'primary.main !important' }} /> : <PersonIcon sx={{ fontSize: '16px !important', color: 'text.secondary !important' }} />}
                        label={isAdminRole ? 'Admin' : 'Kullanıcı'} 
                        size="small"
                        sx={{ 
                          bgcolor: isAdminRole ? 'action.selected' : 'action.hover',
                          color: isAdminRole ? 'primary.main' : 'text.secondary',
                          fontWeight: 'bold',
                          fontSize: '0.75rem'
                        }}
                      />
                    </TableCell>

                    <TableCell align="right">
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<VisibilityIcon />}
                          onClick={() => router.push(`/users/${u.id}`)}
                          sx={{ 
                            borderRadius: 2, 
                            textTransform: 'none',
                            borderColor: 'divider',
                            color: 'text.primary',
                            '&:hover': {
                              borderColor: 'primary.main',
                              backgroundColor: 'action.hover'
                            }
                          }}
                        >
                          Detay
                        </Button>

                        {!isAdminRole && !isCurrentUser && (
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleOpenDeleteModal(u)}
                            sx={{ 
                              border: '1px solid',
                              borderColor: 'error.light',
                              borderRadius: 2,
                              '&:hover': { backgroundColor: 'action.hover' }
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* YENİ KULLANICI / ADMIN EKLEME MODALI */}
      <Dialog 
        open={openAddModal} 
        onClose={handleCloseAddModal}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'background.paper',
              color: 'text.primary',
              borderRadius: 3,
              p: 1
            }
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', pb: 1, color: 'text.primary' }}>Yeni Hesap Oluştur</DialogTitle>
        <form onSubmit={handleAddUser}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxHeight: '75vh' }}>
            <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              1. Temel Bilgiler & Rol
            </Typography>
            
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Ad Soyad"
                fullWidth
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                sx={textFieldStyles}
              />
              <TextField
                label="Kullanıcı Adı *"
                required
                fullWidth
                value={newUser.username}
                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                sx={textFieldStyles}
              />
              <TextField
                label="E-posta"
                type="email"
                fullWidth
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                sx={textFieldStyles}
              />
              <TextField
                label="Şifre"
                type="password"
                fullWidth
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                sx={textFieldStyles}
              />
              <TextField
                label="Telefon"
                fullWidth
                value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                sx={textFieldStyles}
              />
              <TextField
                label="Web Sitesi"
                fullWidth
                value={newUser.website}
                onChange={(e) => setNewUser({ ...newUser, website: e.target.value })}
                sx={textFieldStyles}
              />
            </Box>

            <Box sx={{ mt: 1, p: 2, bgcolor: 'action.hover', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newUser.role === 'admin'}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        role: e.target.checked ? 'admin' : 'user'
                      })
                    }
                    sx={{
                      color: 'primary.main',
                      '&.Mui-checked': { color: 'primary.main' }
                    }}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
                      Bu hesaba Admin (Yönetici) yetkisi ver
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      İşaretlenirse bu kullanıcı yönetim paneline erişebilir ve diğer kullanıcıları görüntüleyebilir.
                    </Typography>
                  </Box>
                }
              />
            </Box>

            <Divider sx={{ borderColor: 'divider' }} />

            <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              2. Adres Bilgileri
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Sokak / Cadde"
                fullWidth
                value={newUser.address.street}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  address: { ...newUser.address, street: e.target.value } 
                })}
                sx={textFieldStyles}
              />
              <TextField
                label="Daire / Apt"
                fullWidth
                value={newUser.address.suite}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  address: { ...newUser.address, suite: e.target.value } 
                })}
                sx={textFieldStyles}
              />
              <TextField
                label="Şehir"
                fullWidth
                value={newUser.address.city}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  address: { ...newUser.address, city: e.target.value } 
                })}
                sx={textFieldStyles}
              />
              <TextField
                label="Posta Kodu"
                fullWidth
                value={newUser.address.zipcode}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  address: { ...newUser.address, zipcode: e.target.value } 
                })}
                sx={textFieldStyles}
              />
            </Box>

            <Divider sx={{ borderColor: 'divider' }} />

            <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              3. Şirket Bilgileri
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Şirket Adı"
                fullWidth
                value={newUser.company.name}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  company: { ...newUser.company, name: e.target.value } 
                })}
                sx={textFieldStyles}
              />
              <TextField
                label="Slogan"
                fullWidth
                value={newUser.company.catchPhrase}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  company: { ...newUser.company, catchPhrase: e.target.value } 
                })}
                sx={textFieldStyles}
              />
              <TextField
                label="Sektör"
                fullWidth
                value={newUser.company.bs}
                onChange={(e) => setNewUser({ 
                  ...newUser, 
                  company: { ...newUser.company, bs: e.target.value } 
                })}
                sx={textFieldStyles}
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseAddModal} sx={{ color: 'text.secondary', textTransform: 'none' }}>
              İptal
            </Button>
            <Button type="submit" variant="contained" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold', px: 3 }}>
              Kaydet
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* SİLME ONAY MODALI */}
      <Dialog
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'background.paper',
              color: 'text.primary',
              borderRadius: 3,
              width: '100%',
              maxWidth: 400,
              p: 1
            }
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', color: 'error.main' }}>
          Kullanıcıyı Sil
        </DialogTitle>
        
        <DialogContent>
          <Typography variant="body1" sx={{ color: 'text.primary' }}>
            <strong>{userToDelete?.name || userToDelete?.username}</strong> isimli kullanıcıyı silmek istediğinize emin misiniz?
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
            Bu işlem geri alınamaz.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button 
            onClick={() => setDeleteModalOpen(false)} 
            sx={{ color: 'text.secondary', textTransform: 'none' }}
          >
            İptal
          </Button>
          <Button 
            onClick={handleConfirmDelete} 
            variant="contained" 
            color="error"
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Evet, Sil
          </Button>
        </DialogActions>
      </Dialog>

      {/* BİLDİRİM TOAST (SNACKBAR) */}
      <Snackbar 
        open={toast.open} 
        autoHideDuration={4000} 
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={toast.severity} sx={{ width: '100%', borderRadius: 2 }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}