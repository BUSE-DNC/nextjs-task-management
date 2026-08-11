'use client';

import React from 'react';
import { useGetAllTodosQuery } from '../../services/todoSlice'; 
import { useGetUsersQuery } from '../../services/userSlice';
import { IToDo } from '../../types';

import { 
  Container, 
  Card, 
  CardContent, 
  Typography, 
  CircularProgress, 
  Box
} from '@mui/material';

import PeopleIcon from '@mui/icons-material/People';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import CheckCircleIcon from '@mui/icons-material/CheckCircle'; 
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

export default function DashboardPage() {
  const { data: todos = [], isLoading: todosLoading } = useGetAllTodosQuery();
  const { data: users = [], isLoading: usersLoading } = useGetUsersQuery(undefined);

  const totalUsers = users?.length || 0;
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo: IToDo) => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  const isLoading = todosLoading || usersLoading;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        {/* FIX: color: 'white' yerine 'text.primary' yapıldı */}
       <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
  Yönetim Paneli
</Typography>
        <Typography variant="body1" color="text.secondary">
          Sistemdeki güncel kullanıcı ve görev istatistikleri.
        </Typography>
      </Box>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box 
          sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 3,
            '& > *': {
              flex: '1 1 calc(25% - 24px)',
              minWidth: '240px'
            }
          }}
        >
          {/* Toplam Kullanıcı */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography color="text.secondary" gutterBottom variant="overline">
                  Toplam Kullanıcı
                </Typography>
                <PeopleIcon color="primary" />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', my: 1, color: 'text.primary' }}>
                {totalUsers}
              </Typography>
            </CardContent>
          </Card>

          {/* Toplam Görev */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography color="text.secondary" gutterBottom variant="overline">
                  Toplam Görev
                </Typography>
                <PlaylistAddCheckIcon color="secondary" />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', my: 1, color: 'text.primary' }}>
                {totalTodos}
              </Typography>
            </CardContent>
          </Card>

          {/* Tamamlanan Görevler */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography color="text.secondary" gutterBottom variant="overline">
                  Tamamlanan
                </Typography>
                <CheckCircleIcon color="success" />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', my: 1, color: 'success.main' }}>
                {completedTodos}
              </Typography>
            </CardContent>
          </Card>

          {/* Bekleyen Görevler */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography color="text.secondary" gutterBottom variant="overline">
                  Bekleyen
                </Typography>
                <HourglassEmptyIcon color="warning" />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', my: 1, color: 'warning.main' }}>
                {pendingTodos}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      )}
    </Container>
  );
}