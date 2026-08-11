'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';
import { DataGrid } from '@mui/x-data-grid';
import { IUser, IAlbum, IPhoto } from '@/types/datagrid';

// Mock Veriler (Senin JSON dosyandaki mimariyle birebir aynı)
const mockUsers: IUser[] = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz' },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'Shanna@melissa.tv' },
];

const mockAlbums: IAlbum[] = [
  { userId: 1, id: 1, title: 'quidem molestiae enim' },
  { userId: 1, id: 2, title: 'sunt qui excepturi placeat culpa' },
  { userId: 2, id: 3, title: 'omnis laborum odio' },
];

const mockPhotos: IPhoto[] = [
  { albumId: 1, id: 1, title: 'accusamus ea aliquid', url: 'https://via.placeholder.com/600/92c952', thumbnailUrl: 'https://via.placeholder.com/150/92c952' },
  { albumId: 1, id: 2, title: 'reprehenderit vitae', url: 'https://via.placeholder.com/600/771796', thumbnailUrl: 'https://via.placeholder.com/150/771796' },
  { albumId: 2, id: 3, title: 'officia porro iure', url: 'https://via.placeholder.com/600/24f355', thumbnailUrl: 'https://via.placeholder.com/150/24f355' },
];

export default function RelationalDataGrid() {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(1);
  const [selectedAlbumId, setSelectedAlbumId] = useState<number | null>(1);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // İlişkisel Filtrelemeler
  const filteredAlbums = mockAlbums.filter((album) => album.userId === selectedUserId);
  const filteredPhotos = mockPhotos.filter((photo) => photo.albumId === selectedAlbumId);

  // Kolon Tanımları
  const userColumns = [
    { field: 'id', headerName: 'User ID', width: 90 },
    { field: 'name', headerName: 'Ad Soyad', flex: 1 },
    { field: 'email', headerName: 'E-Posta', flex: 1 },
  ];

  const albumColumns = [
    { field: 'id', headerName: 'Album ID', width: 90 },
    { field: 'userId', headerName: 'User ID', width: 90 },
    { field: 'title', headerName: 'Albüm Başlığı', flex: 1 },
  ];

  const photoColumns = [
    { field: 'id', headerName: 'Photo ID', width: 90 },
    { field: 'albumId', headerName: 'Album ID', width: 90 },
    { field: 'title', headerName: 'Fotoğraf Başlığı', flex: 1 },
  ];

  if (!isMounted) return null;

  const GridComp = Grid as any;

  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
        {'İlişkisel DataGrid (User -> Album -> Photo)'}
      </Typography>

      <GridComp container spacing={3}>
        {/* 1. TABLO: KULLANICILAR */}
        <GridComp item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" color="primary" sx={{ mb: 1, fontWeight: 'bold' }}>
              {'1. Kullanıcılar'}
            </Typography>
            <DataGrid
              rows={mockUsers}
              columns={userColumns}
              pageSizeOptions={[5]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              {...({
                rowSelectionModel: selectedUserId !== null ? [selectedUserId] : [],
                onRowSelectionModelChange: (newSelection: any) => {
                  if (newSelection && newSelection.length > 0) {
                    const userId = Number(newSelection[0]);
                    setSelectedUserId(userId);
                    // Kullanıcı değişince o kullanıcının ilk albümünü otomatik seç
                    const firstAlbum = mockAlbums.find((a) => a.userId === userId);
                    setSelectedAlbumId(firstAlbum ? firstAlbum.id : null);
                  }
                },
              } as any)}
              sx={{ border: 'none' }}
            />
          </Paper>
        </GridComp>

        {/* 2. TABLO: ALBÜMLER */}
        <GridComp item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" color="secondary" sx={{ mb: 1, fontWeight: 'bold' }}>
              {`2. Albümler (User ID: ${selectedUserId ?? '-'})`}
            </Typography>
            <DataGrid
              rows={filteredAlbums}
              columns={albumColumns}
              pageSizeOptions={[5]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              {...({
                rowSelectionModel: selectedAlbumId !== null ? [selectedAlbumId] : [],
                onRowSelectionModelChange: (newSelection: any) => {
                  if (newSelection && newSelection.length > 0) {
                    setSelectedAlbumId(Number(newSelection[0]));
                  }
                },
              } as any)}
              sx={{ border: 'none' }}
            />
          </Paper>
        </GridComp>

        {/* 3. TABLO: FOTOĞRAFLAR */}
        <GridComp item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" color="success.main" sx={{ mb: 1, fontWeight: 'bold' }}>
              {`3. Fotoğraflar (Album ID: ${selectedAlbumId ?? '-'})`}
            </Typography>
            <DataGrid
              rows={filteredPhotos}
              columns={photoColumns}
              pageSizeOptions={[5]}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              sx={{ border: 'none' }}
            />
          </Paper>
        </GridComp>
      </GridComp>
    </Box>
  );
}