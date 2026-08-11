'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
  Container,
  Typography,
  Paper,
  Box,
  Tabs,
  Tab,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  Button,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// API Hook'ları ve Tipler
import { 
  useGetUsersQuery, 
  useGetPostsByUserIdQuery,
  IUser,
  IPost 
} from '@/services/api';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`user-tabpanel-${index}`}
      aria-labelledby={`user-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = Number(params?.id);

  const [tabValue, setTabValue] = useState(0);

  // 1. Tüm kullanıcıları API'den çekiyoruz
  const { data: users, isLoading: isUserLoading } = useGetUsersQuery();
  const { data: posts, isLoading: isPostsLoading } = useGetPostsByUserIdQuery(userId, {
    skip: !userId || isNaN(userId),
  });

  // 2. Redux Store'dan Albüm verileri
  const allAlbums = useSelector((state: RootState) => (state as any).album?.albums || (state as any).albums?.albums || []);

  const currentUser = users?.find((u: IUser) => u.id === userId);
  const userAlbums = allAlbums.filter((album: any) => Number(album.userId) === userId);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  if (isUserLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Kullanıcı Bulunamadıysa Gösterilecek Alan
  if (!currentUser) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, bgcolor: '#121212', color: '#fff', borderRadius: 2 }}>
          <Typography variant="h6" color="error" gutterBottom sx={{ fontWeight: 'bold' }}>
            Kullanıcı bulunamadı.
          </Typography>
          <Typography variant="body2" sx={{ color: '#aaa', mb: 3 }}>
            Aradığınız kullanıcı silinmiş veya geçersiz bir ID girilmiş olabilir.
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<ArrowBackIcon />} 
            onClick={() => router.push('/users')} // 👈 Garanti Kullanıcı Listesine Yönlendirme
            sx={{ bgcolor: '#0070f3', '&:hover': { bgcolor: '#0051a2' } }}
          >
            Kullanıcı Listesine Dön
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Geri Dön Butonu */}
      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push('/users')} // 👈 Garanti Kullanıcı Listesine Yönlendirme
        sx={{ mb: 3, color: '#0070f3', borderColor: '#0070f3' }}
      >
        Kullanıcılara Dön
      </Button>

      {/* Kullanıcı Bilgileri Kartı */}
      <Paper elevation={3} sx={{ p: 3, mb: 4, bgcolor: '#121212', color: '#fff', border: '1px solid #222' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#0070f3' }}>
          {currentUser.name}
        </Typography>
        <Typography variant="subtitle1" sx={{ color: '#aaa' }}>
          @{currentUser.username} | {currentUser.email}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: '#888' }}>
          🏢 {currentUser.company?.name || 'Şirket Belirtilmemiş'} — 🌐 {currentUser.website || 'Websitesi Yok'}
        </Typography>
      </Paper>

      {/* Sekmeler (Tabs) */}
      <Paper elevation={2} sx={{ bgcolor: '#121212', color: '#fff', border: '1px solid #222' }}>
        <Box sx={{ borderBottom: 1, borderColor: '#222' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            variant="fullWidth"
            textColor="primary"
            indicatorColor="primary"
            sx={{ '& .MuiTab-root': { color: '#aaa' }, '& .Mui-selected': { color: '#0070f3' } }}
          >
            <Tab label={`Gönderiler (${posts?.length || 0})`} />
            <Tab label={`Albümler (${userAlbums.length})`} />
          </Tabs>
        </Box>

        {/* TAB 1: POSTS */}
        <CustomTabPanel value={tabValue} index={0}>
          {isPostsLoading ? (
            <CircularProgress size={24} sx={{ color: '#0070f3' }} />
          ) : posts && posts.length > 0 ? (
            <Grid container spacing={2}>
              {posts.map((post: IPost) => (
                <Grid key={post.id} {...({ item: true, xs: 12 } as any)}>
                  <Card variant="outlined" sx={{ bgcolor: '#1a1a1a', borderColor: '#333', color: '#fff' }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ color: '#0070f3', mb: 1 }}>
                        {post.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#ccc' }}>
                        {post.body}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography sx={{ color: '#aaa' }}>Bu kullanıcıya ait gönderi bulunamadı.</Typography>
          )}
        </CustomTabPanel>

        {/* TAB 2: ALBUMS */}
        <CustomTabPanel value={tabValue} index={1}>
          {userAlbums.length > 0 ? (
            <Grid container spacing={2}>
              {userAlbums.map((album: any) => (
                <Grid key={album.id} {...({ item: true, xs: 12, sm: 6, md: 4 } as any)}>
                  <Card variant="outlined" sx={{ height: '100%', bgcolor: '#1a1a1a', borderColor: '#333', color: '#fff' }}>
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                        📁 {album.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#777' }}>
                        Album ID: {album.id}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography sx={{ color: '#aaa' }}>Bu kullanıcıya ait albüm bulunamadı.</Typography>
          )}
        </CustomTabPanel>
      </Paper>
    </Container>
  );
}