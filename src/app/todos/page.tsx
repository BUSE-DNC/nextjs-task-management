'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { openDialog, RootState } from '../../store/store'; 
import { 
  useGetTodosQuery, 
  useCreateTodoMutation, 
  useUpdateTodoMutation 
} from '../../services/todoSlice'; 
import { useGetUsersQuery } from '../../services/userSlice';
import { IToDo, IUser } from '../../types';

import { 
  Container, 
  Typography, 
  CircularProgress, 
  Box,
  Card,
  CardContent,
  IconButton,
  TextField,
  Button,
  Checkbox,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function TodosPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  // 🔹 URL parametresi yerine Redux Store'dan seçili kullanıcı ID'sini okuyoruz
  const selectedUserId = useSelector((state: RootState) => state.kullanici.selectedUserId);
  const targetUserId = selectedUserId ? Number(selectedUserId) : 0;

  // Düzenleme State'leri
  const [editingTodoId, setEditingTodoId] = useState<number | string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [newTodoText, setNewTodoText] = useState<string>('');
  
  // Lokal Ekleme Diyaloğu State'i
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);

  // RTK Query Akışları
  const { data: todos = [], isLoading: todosLoading } = useGetTodosQuery(targetUserId, {
    skip: !targetUserId,
  });
  const { data: users = [] } = useGetUsersQuery(undefined); 
  
  const [createTodo] = useCreateTodoMutation(); 
  const [updateTodo] = useUpdateTodoMutation();

  const targetUser = users.find((u: IUser) => u.id === targetUserId);
  
  const filteredTodos = todos.filter(
    (todoItem: IToDo) => todoItem.userId === targetUserId
  );

  const handleStartEdit = (id: number | string, currentText: string) => {
    setEditingTodoId(id);
    setEditingText(currentText);
  };

  const handleSaveEdit = async (todoItem: IToDo) => {
    if (!editingText.trim()) return;
    try {
      await updateTodo({
        id: Number(todoItem.id),
        todo: {
          ...todoItem,
          title: editingText.trim(),
        }
      }).unwrap();
      setEditingTodoId(null);
    } catch (err) {
      console.error('Görev güncellenirken hata oluştu:', err);
    }
  };

  const handleToggleComplete = async (todoItem: IToDo) => {
    try {
      await updateTodo({
        id: Number(todoItem.id),
        todo: {
          ...todoItem,
          completed: !todoItem.completed
        }
      }).unwrap();
    } catch (err) {
      console.error('Görev durumu güncellenirken hata oluştu:', err);
    }
  };

  const handleDeleteClick = (todoItem: IToDo) => {
  const todoTitle = todoItem.title || 'Bu görevi';
  dispatch(
    openDialog({
      title: 'Görevi sil',
      message: `"${todoTitle}" başlıklı görevi silmek istediğinize emin misiniz?`,
      onConfirmKey: 'delete_todo',
      targetId: String(todoItem.id), // String dönüşümü tür hatasını çözer
    })
  );
};

  // Butona basıldığında yerel diyaloğu açan tetikleyici
  const handleOpenAddDialog = () => {
    if (!newTodoText.trim() || !targetUserId) return;
    setIsAddDialogOpen(true);
  };

  const isLoading = todosLoading;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      {/* Geri Dön Butonu ve Kullanıcı Başlığı */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
        <IconButton onClick={() => router.push('/users')} sx={{ color: 'white' }}>
          <ArrowBackIcon />
        </IconButton>
        <Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold', color: 'white' }}>
            {targetUser ? `${targetUser.name} - Görev Listesi` : 'Görev Listesi'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Kullanıcıya ait yapılacaklar listesini buradan yönetebilirsiniz.
          </Typography>
        </Box>
      </Box>

      {/* Kontrollü Yeni Görev Ekleme Alanı */}
      <Card variant="outlined" sx={{ mb: 3, borderRadius: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              variant="outlined"
              size="small"
              placeholder="Yeni bir görev yazın..."
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleOpenAddDialog();
                }
              }}
            />
            <Button 
              variant="contained" 
              color="primary" 
              onClick={() => {
                console.log('Yeni görev ekleme formu gönderildi. Onay bekleniyor...');
                handleOpenAddDialog();
              }}
              sx={{ px: 3, textTransform: 'none', fontWeight: 'bold' }}
            >
              Ekle
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Görevlerin Listelenmesi */}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
          <CircularProgress />
        </Box>
      ) : filteredTodos.length === 0 ? (
        <Card variant="outlined" sx={{ py: 4, textAlign: 'center', borderRadius: 2 }}>
          <Typography color="text.secondary">Bu kullanıcıya ait görev bulunamadı.</Typography>
        </Card>
      ) : (
        <Card variant="outlined" sx={{ borderRadius: 2 }}>
          <List disablePadding>
            {filteredTodos.map((todoItem: IToDo, index) => {
              const isEditing = editingTodoId === todoItem.id;
              return (
                <React.Fragment key={todoItem.id}>
                  <ListItem 
                    divider={index !== filteredTodos.length - 1}
                    sx={{ py: 1.5 }}
                  >
                    <Checkbox
                      edge="start"
                      checked={todoItem.completed}
                      onChange={() => handleToggleComplete(todoItem)}
                      disableRipple
                    />
                    
                    {isEditing ? (
                      <TextField
                        fullWidth
                        variant="outlined"
                        size="small"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        sx={{ mr: 8 }}
                      />
                    ) : (
                      <ListItemText
                        primary={todoItem.title}
                        sx={{
                          textDecoration: todoItem.completed ? 'line-through' : 'none',
                          color: todoItem.completed ? 'text.secondary' : 'text.primary',
                        }}
                      />
                    )}

                    <ListItemSecondaryAction>
                      {isEditing ? (
                        <>
                          <IconButton edge="end" color="success" onClick={() => handleSaveEdit(todoItem)} sx={{ mr: 1 }}>
                            <SaveIcon />
                          </IconButton>
                          <IconButton edge="end" color="error" onClick={() => setEditingTodoId(null)}>
                            <CancelIcon />
                          </IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton edge="end" color="primary" onClick={() => handleStartEdit(todoItem.id, todoItem.title)} sx={{ mr: 1 }}>
                            <EditIcon />
                          </IconButton>
                          <IconButton edge="end" color="error" onClick={() => handleDeleteClick(todoItem)}>
                            <DeleteIcon />
                          </IconButton>
                        </>
                      )}
                    </ListItemSecondaryAction>
                  </ListItem>
                </React.Fragment>
              );
            })}
          </List>
        </Card>
      )}

      {/* 🔹 BU SAYFAYA ÖZEL YENİ GÖREV EKLEME ONAY DİYALOĞU */}
      <Dialog 
        open={isAddDialogOpen} 
        onClose={() => setIsAddDialogOpen(false)}
        slotProps={{
          paper: {
            sx: { bgcolor: '#121212', color: '#fff', borderRadius: 2, border: '1px solid #222' }
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Yeni Görev Ekle</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#aaa' }}>
            "{newTodoText.trim()}" başlıklı görevi bu kullanıcıya eklemek istediğinize emin misiniz?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setIsAddDialogOpen(false)} sx={{ color: '#aaa', textTransform: 'none' }}>
            Vazgeç
          </Button>
          
          <Button 
            onClick={async () => {
              try {
                await createTodo({
                  id: Date.now(),
                  userId: targetUserId,
                  title: newTodoText.trim(),
                  completed: false
                }).unwrap();

                setNewTodoText(''); // Input'u temizle
                setIsAddDialogOpen(false); // Diyaloğu kapat
                console.log('Görev başarıyla eklendi.');
              } catch (err) {
                console.error('Yeni görev eklenirken hata oluştu:', err);
              }
            }} 
            color="primary" 
            variant="contained" 
            autoFocus
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            Ekle
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
}