'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Paper,
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import { useGetAlbumsQuery } from '@/store/slices/albumSlice';

export default function AlbumsPage() {
  const router = useRouter();
  const { data: albums, isLoading } = useGetAlbumsQuery();

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h4" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
          📁 Albüm Galerisi
        </Typography>
        <Typography variant="body1" color="text.secondary">
          İçindeki fotoğrafları görüntülemek istediğiniz albüme tıklayın.
        </Typography>
      </Paper>

      {albums && albums.length > 0 ? (
        <Grid container spacing={3}>
          {albums.map((album: any) => (
            <Grid key={album.id} {...({ item: true, xs: 12, sm: 6, md: 4 } as any)}>
              <Card variant="outlined" sx={{ height: '100%', transition: '0.2s', '&:hover': { boxShadow: 4 } }}>
                <CardActionArea onClick={() => router.push(`/albums/${album.id}`)} sx={{ height: '100%', p: 1 }}>
                  <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <FolderIcon color="primary" sx={{ fontSize: 40 }} />
                    <Box>
                      <Typography variant="h6" gutterBottom sx={{ fontSize: '1rem', fontWeight: 'bold' }}>
                        {album.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Albüm ID: #{album.id} | Kullanıcı ID: #{album.userId}
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography>Hiç albüm bulunamadı.</Typography>
      )}
    </Container>
  );
}