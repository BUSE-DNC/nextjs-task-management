'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import {
  Container,
  Typography,
  Paper,
  Box,
  Tabs,
  Tab,
  CircularProgress,
  Button,
  Checkbox,
  TextField,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Pagination,
  Tooltip,
} from '@mui/material';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArticleIcon from '@mui/icons-material/Article';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BusinessIcon from '@mui/icons-material/Business';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';

// İkon İthalatları (Beğeni, Büyütme, Kapatma)
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import CloseIcon from '@mui/icons-material/Close';

// Global Tipi Import Ediyoruz
import { IUser } from '@/types';

import { useGetUsersQuery } from '@/services/userSlice';
import { 
  useGetTodosQuery, 
  useCreateTodoMutation, 
  useUpdateTodoMutation, 
  useDeleteTodoMutation 
} from '@/services/todoSlice';
import { 
  useGetPostsByUserIdQuery, 
  useGetCommentsByPostIdQuery, 
  useDeleteCommentMutation, 
  IPost, 
  IComment 
} from '@/store/slices/postSlice';

import { 
  useGetAlbumsByUserIdQuery, 
  useGetPhotosByAlbumIdQuery, 
  IAlbum, 
  IPhoto 
} from '@/store/slices/albumSlice';

// Yorum Ekleme Form Bileşeni Import
import AddCommentForm from '@/components/users/AddCommentForm';

interface IToDo { id: number; userId: number; title: string; completed: boolean; }

// Yorum Bileşeni (userName prop'u eklenmiş)
function PostComments({ postId, userEmail, userName }: { postId: number; userEmail: string; userName?: string }) {
  const { data: comments = [], isLoading } = useGetCommentsByPostIdQuery(postId);
  const [deleteComment] = useDeleteCommentMutation();

  const [commentToDelete, setCommentToDelete] = useState<number | null>(null);

  const handleConfirmDelete = async () => {
    if (!commentToDelete) return;
    try {
      await deleteComment({ id: commentToDelete, postId }).unwrap();
      setCommentToDelete(null);
    } catch (err) {
      console.error('Yorum silinirken hata oluştu:', err);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <AddCommentForm postId={postId} userEmail={userEmail} userName={userName} />

      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 'bold', display: 'block', mb: 1, mt: 2 }}>
        Yorumlar ({comments.length}):
      </Typography>

      {isLoading ? (
        <CircularProgress size={20} sx={{ mt: 1, color: 'primary.main' }} />
      ) : comments.length === 0 ? (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>Henüz yorum yapılmamış.</Typography>
      ) : (
        [...comments].reverse().map((comment: IComment) => (
          <Paper 
            key={comment.id} 
            elevation={0}
            sx={{ 
              p: 1.5, 
              bgcolor: 'action.hover', 
              color: 'text.primary', 
              mb: 1, 
              borderRadius: 1.5,
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Box sx={{ flex: 1, pr: 2 }}>
              <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold', display: 'block' }}>
                {comment.name || comment.email?.split('@')[0] || 'Kullanıcı'}
              </Typography>
              {comment.email && (
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', display: 'block', mb: 0.5 }}>
                  {comment.email}
                </Typography>
              )}
              <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary', wordBreak: 'break-word' }}>
                💬 {comment.body}
              </Typography>
            </Box>

            <IconButton 
              size="small" 
              onClick={() => comment.id && setCommentToDelete(comment.id)}
              sx={{ color: 'error.main', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)' } }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Paper>
        ))
      )}

      {/* Yorum Silme Onay Modalı */}
      <Dialog 
        open={Boolean(commentToDelete)} 
        onClose={() => setCommentToDelete(null)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: 'background.paper',
              color: 'text.primary',
              borderRadius: 2
            }
          }
        }}
      >
        <DialogTitle sx={{ pb: 1, fontWeight: 'bold' }}>
          Yorumu Sil
        </DialogTitle>
        <DialogContent sx={{ color: 'text.secondary', pt: '8px !important' }}>
          <Typography variant="body2">
            Bu yorumu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button 
            onClick={() => setCommentToDelete(null)} 
            sx={{ color: 'text.secondary' }}
          >
            İptal
          </Button>
          <Button 
            onClick={handleConfirmDelete} 
            variant="contained" 
            color="error"
            sx={{ fontWeight: 'bold' }}
          >
            Sil
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();

  const loggedInUser = useSelector((state: any) => state.auth?.user);
  const isAdmin = loggedInUser?.role === 'Admin' || loggedInUser?.isAdmin || loggedInUser?.role === 'admin';

  const rawId = params?.id;
  const userId = typeof rawId === 'string' ? parseInt(rawId, 10) : 0;

  const [tabValue, setTabValue] = useState<number>(0);
  const [openAddModal, setOpenAddModal] = useState<boolean>(false);
  const [newTodoTitle, setNewTodoTitle] = useState<string>('');
  const [editingTodo, setEditingTodo] = useState<IToDo | null>(null);

  const [selectedAlbumId, setSelectedAlbumId] = useState<number | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<IPhoto | null>(null); // Görsel önizleme state'i

  // Beğenilen fotoğrafların durumunu tutan state
  const [likedPhotos, setLikedPhotos] = useState<Record<number, boolean>>({});
  // Modal tam ekran modu
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const [page, setPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 12;

  const { data: users = [] } = useGetUsersQuery();
  const { data: todos = [], isLoading: isTodosLoading } = useGetTodosQuery(userId, { skip: !userId });
  const { data: posts = [], isLoading: isPostsLoading } = useGetPostsByUserIdQuery(userId, { skip: !userId });

  const { data: albums = [], isLoading: isAlbumsLoading } = useGetAlbumsByUserIdQuery(userId, { skip: !userId });
  const { data: photos = [], isLoading: isPhotosLoading } = useGetPhotosByAlbumIdQuery(selectedAlbumId!, { skip: !selectedAlbumId });

  const [createTodo] = useCreateTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const currentUser: IUser | undefined = users.find((u: IUser) => u.id === userId);

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
  const displayedPhotos = photos.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleToggleLike = (photoId: number) => {
    setLikedPhotos((prev) => ({
      ...prev,
      [photoId]: !prev[photoId]
    }));
  };

  const handleAddTodo = async () => {
    if (!newTodoTitle.trim()) return;
    try {
      await createTodo({ id: Date.now(), userId, title: newTodoTitle, completed: false }).unwrap();
      setNewTodoTitle('');
      setOpenAddModal(false);
    } catch (err) { console.error(err); }
  };

  const handleToggleComplete = async (todo: IToDo) => {
    try {
      await updateTodo({ id: todo.id, todo: { ...todo, completed: !todo.completed } }).unwrap();
    } catch (err) { console.error(err); }
  };

  const handleSaveEdit = async () => {
    if (!editingTodo || !editingTodo.title.trim()) return;
    try {
      await updateTodo({ id: editingTodo.id, todo: editingTodo }).unwrap();
      setEditingTodo(null);
    } catch (err) { console.error(err); }
  };

  const handleDeleteTodo = async (todo: IToDo) => {
    try { await deleteTodo(todo).unwrap(); } catch (err) { console.error(err); }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, color: 'text.primary', overflow: 'hidden' }}>
      {/* Admin Geri Dön Butonu */}
      {isAdmin && (
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />} 
          onClick={() => router.push('/users')} 
          sx={{ 
            mb: 3, 
            borderRadius: 2,
            textTransform: 'none',
            borderColor: 'divider',
            color: 'text.primary',
            '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
          }}
        >
          Kullanıcılara Dön
        </Button>
      )}

      {/* Profil Kartı */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          mb: 4, 
          bgcolor: 'background.paper', 
          color: 'text.primary', 
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, fontSize: 28, fontWeight: 'bold' }}>
            {currentUser?.name ? currentUser.name[0] : 'U'}
          </Avatar>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{currentUser?.name || 'Kullanıcı Detayı'}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {currentUser?.username ? `@${currentUser.username} • ` : ''}{currentUser?.email}
            </Typography>
            {currentUser?.phone && (
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                📞 {currentUser.phone} {currentUser?.website ? `| 🌐 ${currentUser.website}` : ''}
              </Typography>
            )}
          </Box>
        </Box>

        {(currentUser?.company || currentUser?.address) && <Divider sx={{ my: 2, borderColor: 'divider' }} />}

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {currentUser?.company && (
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, bgcolor: 'action.hover', p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <BusinessIcon sx={{ color: 'warning.main', mt: 0.5 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ color: 'warning.main', fontWeight: 'bold' }}>
                  Şirket Bilgisi
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                  {currentUser.company.name}
                </Typography>
                {currentUser.company.catchPhrase && (
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontStyle: 'italic' }}>
                    "{currentUser.company.catchPhrase}"
                  </Typography>
                )}
              </Box>
            </Box>
          )}

          {currentUser?.address && (
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, bgcolor: 'action.hover', p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <HomeIcon sx={{ color: 'success.main', mt: 0.5 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                  Adres Bilgisi
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary' }}>
                  {currentUser.address.street}, {currentUser.address.suite}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  {currentUser.address.city} / {currentUser.address.zipcode}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Paper>

      {/* Tab Navigasyon */}
      <Paper 
        elevation={0} 
        sx={{ 
          bgcolor: 'background.paper', 
          border: '1px solid', 
          borderColor: 'divider', 
          borderRadius: 3, 
          p: 2,
          boxShadow: 2 
        }}
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} textColor="primary" indicatorColor="primary">
            <Tab icon={<CheckCircleIcon />} iconPosition="start" label={`GÖREVLER (${todos.length})`} sx={{ fontWeight: 'bold' }} />
            <Tab icon={<ArticleIcon />} iconPosition="start" label={`GÖNDERİLER (${posts.length})`} sx={{ fontWeight: 'bold' }} />
            <Tab icon={<PhotoLibraryIcon />} iconPosition="start" label={`ALBÜMLER (${albums.length})`} sx={{ fontWeight: 'bold' }} />
          </Tabs>

          {tabValue === 0 && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenAddModal(true)} sx={{ fontWeight: 'bold', borderRadius: 2 }}>
              Yeni Görev Ekle
            </Button>
          )}
        </Box>

        {/* 1. SEKMELER: GÖREVLER */}
        {tabValue === 0 && (
          <Box sx={{ py: 3 }}>
            {isTodosLoading ? (
              <CircularProgress sx={{ display: 'block', mx: 'auto' }} />
            ) : todos.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 5 }}>
                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 2 }}>Bu kullanıcı için henüz görev bulunmuyor.</Typography>
                <Button variant="outlined" startIcon={<AddIcon />} onClick={() => setOpenAddModal(true)}>
                  İlk Görevi Ekle
                </Button>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {todos.map((todo: IToDo) => (
                  <Paper 
                    key={todo.id} 
                    elevation={0}
                    sx={{ 
                      p: 2, 
                      bgcolor: 'action.hover', 
                      color: 'text.primary', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between', 
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider'
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                      <Checkbox checked={todo.completed} onChange={() => handleToggleComplete(todo)} color="success" />
                      <Typography sx={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'text.secondary' : 'text.primary', flex: 1, wordBreak: 'break-word' }}>
                        {todo.title}
                      </Typography>
                      <Chip label={todo.completed ? 'Tamamlandı' : 'Devam Ediyor'} size="small" color={todo.completed ? 'success' : 'warning'} sx={{ fontWeight: 'bold' }} />
                    </Box>
                    <Box sx={{ ml: 2, display: 'flex', gap: 1 }}>
                      <IconButton onClick={() => setEditingTodo(todo)} sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}><EditIcon fontSize="small" /></IconButton>
                      <IconButton onClick={() => handleDeleteTodo(todo)} color="error"><DeleteIcon fontSize="small" /></IconButton>
                    </Box>
                  </Paper>
                ))}
              </Box>
            )}
          </Box>
        )}

        {/* 2. SEKMELER: GÖNDERİLER & YORUMLAR */}
        {tabValue === 1 && (
          <Box sx={{ py: 3 }}>
            {isPostsLoading ? (
              <CircularProgress sx={{ display: 'block', mx: 'auto' }} />
            ) : posts.length === 0 ? (
              <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>Bu kullanıcıya ait gönderi bulunamadı.</Typography>
            ) : (
              posts.map((post: IPost) => (
                <Accordion 
                  key={post.id} 
                  elevation={0}
                  sx={{ 
                    bgcolor: 'action.hover', 
                    color: 'text.primary', 
                    mb: 2, 
                    borderRadius: '8px !important',
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:before': { display: 'none' }
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'text.primary' }} />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      {post.title}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      {post.body}
                    </Typography>
                    
                    <PostComments 
                      postId={post.id} 
                      userEmail={currentUser?.email || ''} 
                      userName={currentUser?.name || ''} 
                    />
                  </AccordionDetails>
                </Accordion>
              ))
            )}
          </Box>
        )}

        {/* 3. SEKMELER: ALBÜMLER & FOTOĞRAFLAR */}
        {tabValue === 2 && (
          <Box sx={{ py: 3 }}>
            {!selectedAlbumId ? (
              isAlbumsLoading ? (
                <CircularProgress sx={{ display: 'block', mx: 'auto' }} />
              ) : albums.length === 0 ? (
                <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>Bu kullanıcıya ait albüm bulunamadı.</Typography>
              ) : (
                <Box 
                  sx={{ 
                    display: 'grid', 
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fill, minmax(280px, 1fr))' }, 
                    gap: 2,
                    width: '100%' 
                  }}
                >
                  {albums.map((album: IAlbum) => (
                    <Paper
                      key={album.id}
                      elevation={0}
                      onClick={() => {
                        setSelectedAlbumId(album.id);
                        setPage(1);
                      }}
                      sx={{
                        p: 2.5,
                        bgcolor: 'action.hover',
                        color: 'text.primary',
                        cursor: 'pointer',
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        minWidth: 0,
                        transition: 'all 0.2s',
                        '&:hover': { bgcolor: 'action.selected', borderColor: 'primary.main', transform: 'translateY(-2px)' },
                      }}
                    >
                      <FolderIcon sx={{ color: 'warning.main', fontSize: 32, flexShrink: 0 }} />
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontWeight: 'bold', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          wordBreak: 'break-word'
                        }}
                      >
                        {album.title}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              )
            ) : (
              <>
                <Button
                  variant="outlined"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => setSelectedAlbumId(null)}
                  sx={{ mb: 3, color: 'text.primary', borderColor: 'divider' }}
                >
                  Albümlere Dön
                </Button>

                {isPhotosLoading ? (
                  <CircularProgress sx={{ display: 'block', mx: 'auto' }} />
                ) : photos.length === 0 ? (
                  <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>Bu albümde fotoğraf bulunmuyor.</Typography>
                ) : (
                  <>
                    <Box 
                      sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fill, minmax(240px, 1fr))' }, 
                        gap: 2,
                        width: '100%' 
                      }}
                    >
                      {displayedPhotos.map((photo: IPhoto) => {
                        const isLiked = likedPhotos[photo.id];
                        return (
                          <Paper 
                            key={photo.id} 
                            elevation={0}
                            onClick={() => setPreviewPhoto(photo)}
                            sx={{ 
                              position: 'relative',
                              p: 2, 
                              bgcolor: 'action.hover', 
                              color: 'text.primary', 
                              textAlign: 'center', 
                              borderRadius: 2,
                              border: '1px solid',
                              borderColor: 'divider',
                              minWidth: 0,
                              cursor: 'pointer',
                              overflow: 'hidden',
                              transition: 'all 0.2s ease-in-out',
                              '&:hover': {
                                transform: 'scale(1.02)',
                                borderColor: 'primary.main',
                                boxShadow: 3,
                                '& .photo-overlay': { opacity: 1 }
                              }
                            }}
                          >
                            <Box sx={{ position: 'relative' }}>
                              <Box 
                                component="img" 
                                src={photo.thumbnailUrl} 
                                alt={photo.title} 
                                sx={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 1, mb: 1, display: 'block' }} 
                              />

                              {/* Fotoğraf Üstü Hover İkon Alanı */}
                              <Box
                                className="photo-overlay"
                                sx={{
                                  position: 'absolute',
                                  inset: 0,
                                  bgcolor: 'rgba(0, 0, 0, 0.4)',
                                  borderRadius: 1,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 1.5,
                                  opacity: 0,
                                  transition: 'opacity 0.2s ease-in-out'
                                }}
                              >
                                <Tooltip title="Büyüt">
                                  <IconButton sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.2)' }}>
                                    <ZoomInIcon />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title={isLiked ? 'Beğeniyi Kaldır' : 'Beğen'}>
                                  <IconButton
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggleLike(photo.id);
                                    }}
                                    sx={{ color: isLiked ? '#ef4444' : '#fff', bgcolor: 'rgba(255,255,255,0.2)' }}
                                  >
                                    {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </Box>

                            <Typography 
                              variant="body2" 
                              sx={{ 
                                fontWeight: 'bold', 
                                overflow: 'hidden', 
                                textOverflow: 'ellipsis', 
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                wordBreak: 'break-word'
                              }}
                            >
                              {photo.title}
                            </Typography>
                          </Paper>
                        );
                      })}
                    </Box>

                    {totalPages > 1 && (
                      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                        <Pagination 
                          count={totalPages} 
                          page={page} 
                          onChange={(_, value) => setPage(value)} 
                          color="primary"
                        />
                      </Box>
                    )}
                  </>
                )}
              </>
            )}
          </Box>
        )}
      </Paper>

      {/* MODALLAR */}

      {/* Görsel Büyütme (Lightbox) Modalı - BEĞENİ VE BÜYÜTME İKONLARI EKLENDİ */}
      <Dialog
        open={Boolean(previewPhoto)}
        onClose={() => {
          setPreviewPhoto(null);
          setIsZoomed(false);
        }}
        maxWidth={isZoomed ? 'lg' : 'md'}
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: 'background.paper',
              borderRadius: 3,
              p: 1.5,
              overflow: 'hidden'
            }
          }
        }}
      >
        {previewPhoto && (
          <Box sx={{ position: 'relative', textAlign: 'center' }}>
            {/* Modal Üst Kontrol İkon Paneli */}
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                display: 'flex',
                gap: 1,
                bgcolor: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(4px)',
                borderRadius: 2,
                p: 0.5
              }}
            >
              <Tooltip title={likedPhotos[previewPhoto.id] ? 'Beğeniyi Kaldır' : 'Beğen'}>
                <IconButton
                  onClick={() => handleToggleLike(previewPhoto.id)}
                  sx={{ color: likedPhotos[previewPhoto.id] ? '#ef4444' : '#fff' }}
                >
                  {likedPhotos[previewPhoto.id] ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
              </Tooltip>

              <Tooltip title={isZoomed ? 'Küçült' : 'Tam Ekran Büyüt'}>
                <IconButton onClick={() => setIsZoomed(!isZoomed)} sx={{ color: '#fff' }}>
                  <ZoomInIcon />
                </IconButton>
              </Tooltip>

              <Tooltip title="Kapat">
                <IconButton 
                  onClick={() => {
                    setPreviewPhoto(null);
                    setIsZoomed(false);
                  }} 
                  sx={{ color: '#fff' }}
                >
                  <CloseIcon />
                </IconButton>
              </Tooltip>
            </Box>

            <Box
              component="img"
              src={previewPhoto.url}
              alt={previewPhoto.title}
              sx={{
                width: '100%',
                maxHeight: isZoomed ? '85vh' : '550px',
                objectFit: 'contain',
                borderRadius: 2,
                display: 'block',
                transition: 'max-height 0.3s ease-in-out'
              }}
            />
            <Typography variant="body1" sx={{ pt: 2, pb: 1, fontWeight: 'bold', color: 'text.primary' }}>
              {previewPhoto.title}
            </Typography>
          </Box>
        )}
      </Dialog>

      {/* Görev Ekleme Modalı */}
      <Dialog 
        open={openAddModal} 
        onClose={() => setOpenAddModal(false)} 
        fullWidth 
        maxWidth="xs"
        slotProps={{ paper: { sx: { bgcolor: 'background.paper', color: 'text.primary', borderRadius: 2 } } }}
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Yeni Görev Ekle</DialogTitle>
        <DialogContent sx={{ pt: '16px !important' }}>
          <TextField 
            fullWidth 
            label="Görev Başlığı" 
            value={newTodoTitle} 
            onChange={(e) => setNewTodoTitle(e.target.value)} 
            sx={{
              '& .MuiOutlinedInput-root': { color: 'text.primary' },
              '& .MuiInputLabel-root': { color: 'text.secondary' }
            }} 
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenAddModal(false)} sx={{ color: 'text.secondary' }}>İptal</Button>
          <Button onClick={handleAddTodo} variant="contained" sx={{ borderRadius: 1.5 }}>Ekle</Button>
        </DialogActions>
      </Dialog>

      {/* Görev Düzenleme Modalı */}
      <Dialog 
        open={Boolean(editingTodo)} 
        onClose={() => setEditingTodo(null)} 
        fullWidth 
        maxWidth="xs"
        slotProps={{ paper: { sx: { bgcolor: 'background.paper', color: 'text.primary', borderRadius: 2 } } }}
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Görevi Düzenle</DialogTitle>
        <DialogContent sx={{ pt: '16px !important' }}>
          <TextField 
            fullWidth 
            label="Görev Başlığı" 
            value={editingTodo?.title || ''} 
            onChange={(e) => setEditingTodo(prev => prev ? { ...prev, title: e.target.value } : null)} 
            sx={{
              '& .MuiOutlinedInput-root': { color: 'text.primary' },
              '& .MuiInputLabel-root': { color: 'text.secondary' }
            }} 
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEditingTodo(null)} sx={{ color: 'text.secondary' }}>İptal</Button>
          <Button onClick={handleSaveEdit} variant="contained" sx={{ borderRadius: 1.5 }}>Kaydet</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}