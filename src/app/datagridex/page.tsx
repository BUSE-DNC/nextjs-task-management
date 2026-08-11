'use client';

import React, { useState } from 'react';
import { Container, Typography, Paper, Grid } from '@mui/material';
import { DataGrid, GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';

// Store Slice Importları
import { useGetUsersQuery } from '../../store/slices/userSlice';
import { 
  useGetPostsByUserIdQuery, 
  useGetCommentsByPostIdQuery 
} from '../../store/slices/postSlice';

export default function DataGridExPage() {
  const [selectedUserId, setSelectedUserId] = useState<number | undefined>(undefined);
  const [selectedPostId, setSelectedPostId] = useState<number | undefined>(undefined);

  // Veri Çekme İşlemleri
  const { data: users = [], isLoading: isLoadingUsers } = useGetUsersQuery(undefined);
  const { data: posts = [], isLoading: isLoadingPosts } = useGetPostsByUserIdQuery(selectedUserId, {
    skip: !selectedUserId,
  });
  const { data: comments = [], isLoading: isLoadingComments } = useGetCommentsByPostIdQuery(selectedPostId, {
    skip: !selectedPostId,
  });

  // 1. Grid: Kullanıcılar
  const userColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Ad Soyad', flex: 1 },
    { field: 'email', headerName: 'E-posta', flex: 1 },
  ];

  // 2. Grid: Postlar
  const postColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'title', headerName: 'Başlık', flex: 1 },
  ];

  // 3. Grid: Yorumlar
  const commentColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Yorum Yapan', width: 150 },
    { field: 'body', headerName: 'Yorum İçeriği', flex: 1 },
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        İlişkili DataGrid Yönetimi (3'lü Grid)
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Bir kullanıcı seçerek postlarını, bir post seçerek ona yapılan yorumları listeleyin.
      </Typography>

      <Grid container spacing={2}>
        {/* 1. KULLANICILAR GRID */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 2, height: 500 }}>
            <Typography variant="h6" gutterBottom color="primary">
              1. Kullanıcılar
            </Typography>
            <DataGrid
              rows={users}
              columns={userColumns}
              loading={isLoadingUsers}
              onRowSelectionModelChange={(newSelection: GridRowSelectionModel) => {
                const selectedId =
                  Array.isArray(newSelection) && newSelection.length > 0
                    ? Number(newSelection[0])
                    : undefined;
                setSelectedUserId(selectedId);
                setSelectedPostId(undefined);
              }}
              pageSizeOptions={[5, 10]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
            />
          </Paper>
        </Grid>

        {/* 2. POSTLAR GRID */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 2, height: 500 }}>
            <Typography variant="h6" gutterBottom color="secondary">
              2. Gönderiler (Posts) {selectedUserId ? `#User ${selectedUserId}` : ''}
            </Typography>
            <DataGrid
              rows={selectedUserId ? posts : []}
              columns={postColumns}
              loading={isLoadingPosts}
              onRowSelectionModelChange={(newSelection: GridRowSelectionModel) => {
                const selectedId =
                  Array.isArray(newSelection) && newSelection.length > 0
                    ? Number(newSelection[0])
                    : undefined;
                setSelectedPostId(selectedId);
              }}
              pageSizeOptions={[5, 10]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              localeText={{
                noRowsLabel: selectedUserId
                  ? 'Bu kullanıcının postu yok.'
                  : 'Lütfen soldan bir kullanıcı seçin.',
              }}
            />
          </Paper>
        </Grid>

        {/* 3. YORUMLAR GRID */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 2, height: 500 }}>
            <Typography variant="h6" gutterBottom sx={{ color: '#00e676' }}>
              3. Yorumlar (Comments) {selectedPostId ? `#Post ${selectedPostId}` : ''}
            </Typography>
            <DataGrid
              rows={selectedPostId ? comments : []}
              columns={commentColumns}
              loading={isLoadingComments}
              pageSizeOptions={[5, 10]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              localeText={{
                noRowsLabel: selectedPostId
                  ? 'Bu posta yapılan yorum yok.'
                  : 'Lütfen ortadan bir post seçin.',
              }}
            />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}