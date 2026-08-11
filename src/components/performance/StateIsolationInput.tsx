'use client';

import React, { useState } from 'react';
import { TextField, Box, Typography, Paper } from '@mui/material';

export default function StateIsolationInput() {
  const [text, setText] = useState('');

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3, bgcolor: 'action.hover' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
        {'🟢 İzole Edilmiş State (Arama/Girdi Alanı)'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {'Buraya yazı yazdığınızda sadece bu alan re-render olur. Sayfanın kalanı veya ExpensiveList bundan etkilenmez.'}
      </Typography>
      <TextField
        fullWidth
        label="Hızlı Değişen Input (State Isolation)"
        variant="outlined"
        value={text}
        onChange={(e) => setText(e.target.value)}
        size="small"
      />
      <Box sx={{ mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {`Anlık Değer: ${text}`}
        </Typography>
      </Box>
    </Paper>
  );
}