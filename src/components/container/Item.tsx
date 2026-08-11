'use client';

import React, { memo } from 'react';
import { TextField, Paper, Typography, Box } from '@mui/material';

interface ItemProps {
  id: number;
  value: string;
  onChange: (id: number, text: string) => void;
}

// React.memo ile sarmallayarak sadece ilgili props değiştiğinde re-render olmasını sağlıyoruz
const Item = memo(function Item({ id, value, onChange }: ItemProps) {
  console.log(`Item #${id} re-render oldu!`);

  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 1.5, borderRadius: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="subtitle2" sx={{ minWidth: 80, fontWeight: 'bold' }}>
          Girdi #{id}:
        </Typography>
        <TextField
          fullWidth
          size="small"
          variant="outlined"
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder={`Girdi ${id} metnini yazın...`}
        />
      </Box>
    </Paper>
  );
});

export default Item;